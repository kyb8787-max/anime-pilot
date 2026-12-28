import fs from 'node:fs';
import {MeshoptSimplifier as simplifier} from 'meshoptimizer';
await simplifier.ready;
import {Color,Vector3} from 'three';
import {skeleton} from '../models/bones';
import {buildRig,kneeChains} from '../models/rig';
import {coatChains} from '../models/coat';
import {hairChains} from '../models/hair';
import {figureOf,flesh} from '../models/figure';
import {Sculpt} from '../models/sculpt';
import {clothOf} from '../models/torso';
import {carve,shell} from '../models/form';
import {trousersOf} from '../models/trousers';
import {cut,hem} from '../models/seams';
import {attach,plain,Hang} from '../models/kit';
import {CLOTH} from '../src/player/toon';
import * as s from 'clay/modeling';
s.units('m');const {root,bones}=skeleton(),rig=buildRig(root,bones,[...coatChains(),...hairChains(),...kneeChains()]),fig=figureOf(rig),carry=flesh(rig,fig),cloth=clothOf(fig);
const hang:Hang=(x,y,z,_u,_v,load)=>carry(x,y,z,(b,w)=>load.add(b,w));
const field=(x:number,y:number,z:number)=>cloth(x,y,z)-.0085;
const whole=await carve(field,new Vector3(-.46,.90,-.15),new Vector3(.46,1.46,.17),.012);
const output:any={};
for(const [name,length] of [['Tee',.155],['LongSleeve',.422],['Skirt',0]] as const){
 const sculpt=new Sculpt(rig.segments);
 if(name==='Skirt'){
  const t=trousersOf(rig,fig),pelvis=rig.id.get('pelvis')!;
  const skin=shell(56,16,(u,v)=>{const a=-u*Math.PI*2,waist=t.hip(a,1.015,.012),pleat=.008*Math.sin(a*12)*v*v,sin=Math.sin(a),cos=Math.cos(a),rx=.22+pleat,rz=.165+pleat;
    return new Vector3(waist.x*(1-v)+sin*rx*v,1.016-.345*v+.004*Math.cos(a*12)*v,.01+(waist.z-.01)*(1-v)+cos*rz*v)},.0028,true);
  const weight:Hang=(x,y,z,_u,_v,load)=>{const drop=Math.max(0,Math.min(1,(1.016-y)/.345)),side=Math.atan2(x,z-.01)/(Math.PI*2),f=(side<0?side+1:side)*10,j=Math.floor(f),k=f-j;
   const left=rig.id.get('coat'+j+'_0')??pelvis,right=rig.id.get('coat'+Math.min(j+1,10)+'_0')??pelvis;load.add(pelvis,1-drop*.80);load.add(left,drop*.80*(1-k));load.add(right,drop*.80*k)};
  attach(sculpt,skin,new Color(0x536176),weight,plain(CLOTH));
 }else{
  const {left,edges}=cut(whole,(x,y,z)=>{const arm=fig.arm(x,y,z),isArm=arm.gap<.030&&Math.abs(x)>.12;return Math.min(1.418-y,isArm?length-arm.down:y-1.020)});
  attach(sculpt,left,new Color(0x64738a),hang,plain(CLOTH));for(const edge of edges)attach(sculpt,hem(edge,.0018,.009,4),new Color(0x536176),hang,plain(CLOTH));
 }
 const g=sculpt.geometry(true),a=g.attributes,n=a.position.count;
 const weights=a.skinWeight.array as Float32Array,normal=a.normal.array as Float32Array,attrs=new Float32Array(n*7);
 for(let i=0;i<n;i++){attrs.set(normal.subarray(i*3,i*3+3),i*7);attrs.set(weights.subarray(i*4,i*4+4),i*7+3)}
 const [ix]=simplifier.simplifyWithAttributes(new Uint32Array(g.index!.array),a.position.array as Float32Array,3,attrs,7,[.25,.25,.25,.12,.12,.12,.12],null,Math.floor(g.index!.count/3*.29)*3,.018,['Regularize']);
 const remap=new Int32Array(n).fill(-1),order:number[]=[],indices=new Uint16Array(ix.length);for(let i=0;i<ix.length;i++){const id=ix[i];if(remap[id]<0){remap[id]=order.length;order.push(id)}indices[i]=remap[id]}
 const encode=(v:ArrayBufferView)=>Buffer.from(v.buffer,v.byteOffset,v.byteLength).toString('base64');
 output[name]={attributes:Object.fromEntries(Object.entries(a).map(([name,a])=>{const arr=a.array as Float32Array|Uint16Array,buf=arr instanceof Uint16Array?new Uint16Array(order.length*a.itemSize):new Float32Array(order.length*a.itemSize);for(let i=0;i<order.length;i++)buf.set(arr.subarray(order[i]*a.itemSize,(order[i]+1)*a.itemSize),i*a.itemSize);return [name,{size:a.itemSize,code:buf instanceof Uint16Array?'u16':'f32',data:encode(buf)}]})),indices:encode(indices)};
 console.log(name,ix.length/3,'triangles',order.length,'vertices');
}
fs.writeFileSync('dist/wardrobe.json',JSON.stringify(output));
