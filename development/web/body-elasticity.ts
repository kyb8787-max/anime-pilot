/** Local, damped secondary motion. It uses a few spring anchors on the animated
 * skeleton and a sparse, smooth displacement mask on the clothed model.
 * The same geometry is consumed by both the GPU and software renderers. */
import * as T from 'three';

const clamp=(v:number,a:number,b:number)=>Math.min(b,Math.max(a,v));
const smooth=(a:number,b:number,v:number)=>{const t=clamp((v-a)/(b-a),0,1);return t*t*(3-2*t)};
const band=(v:number,a:number,b:number,c:number,d:number)=>smooth(a,b,v)*(1-smooth(c,d,v));

export type ElasticSettings={chest:number,hips:number,firmness:number,damping:number,cloth:number};
type Anchor={bone:T.Object3D,local:T.Vector3,previous:T.Vector3,velocity:T.Vector3,acceleration:T.Vector3,position:T.Vector3,speed:T.Vector3,point:T.Vector3,prior:T.Vector3,ready:boolean,hip:boolean};
type Patch={cloth:boolean,attribute:T.BufferAttribute,index:Uint32Array,weight:Float32Array,area:Uint8Array,base:Float32Array,first:number,last:number,fullUpdate:boolean};
const offsets=[new T.Vector3(),new T.Vector3(),new T.Vector3(),new T.Vector3()];

function anchorWeight(name:string,x:number,y:number,z:number):{id:number,w:number}|undefined{
 const ax=Math.abs(x),side=x>=0?0:1;
 // Match the original torso/clothing construction (models/figure.ts, torso.ts).
 if(name==='Torso'){
  const w=band(ax,0.006,.033,.092,.139)*band(y,1.183,1.233,1.285,1.344)*smooth(.013,.085,z);
  if(w>.008)return {id:side,w};
 }
 // Back of the pelvis and proximal upper leg. The narrow falloff avoids the
 // belt, thighs and hard equipment outside this volume.
 if(name==='Legs'||name==='Coat'){
  const w=band(ax,.011,.058,.115,.178)*band(y,.772,.835,.906,.977)*(1-smooth(-.085,-.018,z))*(name==='Coat'?.55:1);
  if(w>.008)return {id:2+side,w};
 }
 // Cloth near the torso follows at reduced strength to avoid intersections.
 if(name==='Coat'){
  const w=band(ax,.028,.060,.12,.17)*band(y,1.18,1.235,1.29,1.35)*smooth(.015,.075,z)*.50;
  if(w>.008)return {id:side,w};
 }
}

export class BodyElasticity {
 private anchors:Anchor[]=[];
 private patches:Patch[]=[];
 private offsets=offsets.map(v=>v.clone());
 private lastOffsets=offsets.map(v=>v.clone());
 private clothOffsets=offsets.map(v=>v.clone());
 private lastClothOffsets=offsets.map(v=>v.clone());
 private settings:ElasticSettings={chest:1,hips:1,firmness:.60,damping:.37,cloth:1};
 private needsApply=false;
 constructor(root:T.Object3D){
  root.updateMatrixWorld(true);
  for(const [boneName,x,y,z,hip] of [['spine_03',.051,1.258,.070,false],['spine_03',-.051,1.258,.070,false],['pelvis',.080,.882,-.057,true],['pelvis',-.080,.882,-.057,true]] as const){
   const bone=root.getObjectByName(boneName);if(!bone)throw Error('Missing body spring bone: '+boneName);
   const local=bone.worldToLocal(new T.Vector3(x,y,z));
   this.anchors.push({bone,local,previous:new T.Vector3(),velocity:new T.Vector3(),acceleration:new T.Vector3(),position:new T.Vector3(),speed:new T.Vector3(),point:new T.Vector3(),prior:new T.Vector3(),ready:false,hip});
  }
  root.traverse(o=>{
   if(!(o instanceof T.SkinnedMesh)||!['Torso','Legs','Coat'].includes(o.name)&&!o.name.startsWith('Coat ')&&!o.name.startsWith('Shirt '))return;
   const attribute=o.geometry.getAttribute('position') as T.BufferAttribute,arr=attribute.array as Float32Array,indices:number[]=[],weights:number[]=[],areas:number[]=[],base:number[]=[];
   for(let i=0;i<arr.length;i+=3){const region=anchorWeight(o.name.startsWith('Coat')?'Coat':o.name.startsWith('Shirt')?'Torso':o.name,arr[i],arr[i+1],arr[i+2]);if(region){indices.push(i);weights.push(region.w);areas.push(region.id);base.push(arr[i],arr[i+1],arr[i+2])}}
   if(!indices.length)return;
   attribute.setUsage(T.DynamicDrawUsage);
   this.patches.push({cloth:o.name.startsWith('Coat')||o.name.startsWith('Shirt'),attribute,index:Uint32Array.from(indices),weight:Float32Array.from(weights),area:Uint8Array.from(areas),base:Float32Array.from(base),first:indices[0],last:indices[indices.length-1]+3,fullUpdate:false});
  });
 }
 /** A brief, local load from a pointer contact. The same damped oscillator
  * as walking receives the impulse, and the clothing follows afterward. */
 touch(point:T.Vector3,direction:T.Vector3,strength=1){
  for(const a of this.anchors){const center=a.local.clone().applyMatrix4(a.bone.matrixWorld),w=Math.max(0,1-center.distanceTo(point)/.22),scale=a.hip?this.settings.hips:this.settings.chest;
   if(w<=0||scale<=0)continue;const impulse=direction.clone().multiplyScalar(.42*w*w*scale*strength);
   a.speed.add(impulse).clampLength(0,.85);this.needsApply=true;
  }
 }
 setSettings(next:Partial<ElasticSettings>){Object.assign(this.settings,next);this.needsApply=true}
 /** Fitting overwrites the rest positions in-place. Capture that new shape once,
  * and clear the spring history so editing never generates a false impulse. */
 refreshBase(){
  for(const p of this.patches){const a=p.attribute.array as Float32Array;for(let k=0;k<p.index.length;k++){const i=p.index[k],j=k*3;p.base[j]=a[i];p.base[j+1]=a[i+1];p.base[j+2]=a[i+2]}p.attribute.clearUpdateRanges();p.fullUpdate=true}
  this.anchors.forEach(a=>{a.ready=false;a.position.set(0,0,0);a.speed.set(0,0,0);a.acceleration.set(0,0,0);a.velocity.set(0,0,0)});
  for(const group of [this.lastOffsets,this.offsets,this.clothOffsets,this.lastClothOffsets])group.forEach(o=>o.set(0,0,0));this.needsApply=true;
 }
 update(dt:number){
  if(!Number.isFinite(dt)||dt<=0)return;
  const interval=clamp(dt,1/240,.16),substeps=Math.max(1,Math.ceil(interval*120)),h=interval/substeps;
  let changed=this.needsApply;this.needsApply=false;
  for(let j=0;j<this.anchors.length;j++){
   const a=this.anchors[j],scale=a.hip?this.settings.hips:this.settings.chest;
   a.point.copy(a.local).applyMatrix4(a.bone.matrixWorld);
   if(!a.ready){a.previous.copy(a.point);a.velocity.set(0,0,0);a.ready=true;}
   const raw=a.prior.copy(a.point).sub(a.previous).multiplyScalar(1/interval);
   // Limit and smooth accelerations to remain stable through low frame rates,
   // animation blending, model fitting and browser tab suspension.
   const ax=clamp((raw.x-a.velocity.x)/interval,-32,32),ay=clamp((raw.y-a.velocity.y)/interval,-38,38),az=clamp((raw.z-a.velocity.z)/interval,-32,32);
   const filter=1-Math.exp(-20*interval);
   a.acceleration.x+=(ax-a.acceleration.x)*filter;a.acceleration.y+=(ay-a.acceleration.y)*filter;a.acceleration.z+=(az-a.acceleration.z)*filter;
   a.previous.copy(a.point);a.velocity.copy(raw);
   const omega=(a.hip?22:18)+clamp(this.settings.firmness,0,1)*16,damping=2*omega*(.30+.60*clamp(this.settings.damping,0,1)+(a.hip?.04:0)),k=omega*omega;
   // Small, physically plausible movement, with a distinct response for the
   // different masses. High strength softens/strengthens without changing rig.
   const targetX=-a.acceleration.x*(a.hip?.00048:.00050)*scale;
   const targetY=-a.acceleration.y*(a.hip?.00067:.00086)*scale;
   const targetZ=-a.acceleration.z*(a.hip?.00040:.00047)*scale;
   const bound=(a.hip?.019:.024)*scale;
   for(let s=0;s<substeps;s++){
    a.speed.x+=(k*(targetX-a.position.x)-damping*a.speed.x)*h;
    a.speed.y+=(k*(targetY-a.position.y)-damping*a.speed.y)*h;
    a.speed.z+=(k*(targetZ-a.position.z)-damping*a.speed.z)*h;
    a.position.x=clamp(a.position.x+a.speed.x*h,-bound,bound);
    a.position.y=clamp(a.position.y+a.speed.y*h,-bound,bound);
    a.position.z=clamp(a.position.z+a.speed.z*h,-bound,bound);
   }
   const o=this.offsets[j];o.copy(a.position);
   if(scale===0||o.lengthSq()<1e-10)o.set(0,0,0);
   if(o.distanceToSquared(this.lastOffsets[j])>6.4e-9||(!o.lengthSq()&&this.lastOffsets[j].lengthSq()>0))changed=true;
   // Local clothing follows the underlying shape with a small delay, separate
   // from the original coat chain's spring simulation.
   const c=this.clothOffsets[j],gain=clamp(this.settings.cloth,0,1.6),follow=1-Math.exp(-(a.hip?14:18)*interval);
   c.set(c.x+(o.x*gain-c.x)*follow,c.y+(o.y*gain-c.y)*follow,c.z+(o.z*gain-c.z)*follow);
   if(scale===0||gain===0||c.lengthSq()<1e-10)c.set(0,0,0);
   if(c.distanceToSquared(this.lastClothOffsets[j])>6.4e-9||(!c.lengthSq()&&this.lastClothOffsets[j].lengthSq()>0))changed=true;
  }
  if(!changed)return;
  for(const p of this.patches){
   const a=p.attribute.array as Float32Array;
   for(let k=0;k<p.index.length;k++){
    const i=p.index[k],j=k*3,o=(p.cloth?this.clothOffsets:this.offsets)[p.area[k]],w=p.weight[k];
    a[i]=p.base[j]+o.x*w;a[i+1]=p.base[j+1]+o.y*w;a[i+2]=p.base[j+2]+o.z*w;
   }
   if(p.fullUpdate){p.attribute.clearUpdateRanges();p.fullUpdate=false;}else{p.attribute.clearUpdateRanges();p.attribute.addUpdateRange(p.first,p.last-p.first)}
   p.attribute.needsUpdate=true;
  }
  this.offsets.forEach((o,i)=>this.lastOffsets[i].copy(o));this.clothOffsets.forEach((o,i)=>this.lastClothOffsets[i].copy(o));
 }
 /** Explicit visibility for unit/geometry verification without a renderer. */
 diagnostics(){return {vertices:this.patches.reduce((n,p)=>n+p.index.length,0),regions:this.offsets.map(v=>v.toArray()),cloth:this.clothOffsets.map(v=>v.toArray()),parts:this.patches.map(p=>p.index.length)}}
}
