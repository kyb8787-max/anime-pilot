import * as T from 'three';
const V=()=>new T.Vector3(), Q=()=>new T.Quaternion();
type Capsule={a:T.Object3D,b:T.Object3D,aLocal:T.Vector3,bLocal:T.Vector3,r:number,region:string,recoil:T.Object3D};
export class TouchReaction {
 private capsules:Capsule[]=[];
 private impulse?:{bone:T.Object3D,axis:T.Vector3,start:T.Quaternion,t:number,amount:number,applied:boolean};
 private ray=new T.Raycaster();
 constructor(private root:T.Object3D){
  const b=(n:string)=>root.getObjectByName(n)!;
  const add=(a:string,z:string,r:number,region:string,recoil=a,offsetA=V(),offsetB=V())=>{this.capsules.push({a:b(a),b:b(z),aLocal:offsetA,bLocal:offsetB,r,region,recoil:b(recoil)})};
  const head=b('Head'),center=head.worldToLocal(new T.Vector3(0,1.56,.015));
  add('Head','Head',.119,'head','Head',center,center.clone());
  add('spine_01','spine_03',.146,'body','spine_03');add('pelvis','spine_01',.143,'body','pelvis');
  for(const s of ['l','r']){add('upperarm_'+s,'lowerarm_'+s,.06,'limb','upperarm_'+s);add('lowerarm_'+s,'hand_'+s,.055,'limb','upperarm_'+s);add('hand_'+s,'hand_'+s,.07,'limb','upperarm_'+s);add('thigh_'+s,'calf_'+s,.092,'limb','thigh_'+s);add('calf_'+s,'foot_'+s,.075,'limb','thigh_'+s);add('foot_'+s,'ball_'+s,.08,'limb','thigh_'+s)}
 }
 hit(ndc:T.Vector2,camera:T.PerspectiveCamera){
  this.ray.setFromCamera(ndc,camera);const ray=this.ray.ray,p=V(),s=V();let nearest=Infinity,best:Capsule|undefined;
  for(const c of this.capsules){const a=c.a.localToWorld(c.aLocal.clone()),b=c.b.localToWorld(c.bLocal.clone()),r=c.r;const distance=ray.distanceSqToSegment(a,b,p,s);
   if(distance>r*r)continue;const depth=p.distanceTo(ray.origin)-Math.sqrt(Math.max(0,r*r-distance));if(depth<nearest){nearest=depth;best=c}}
  if(!best)return;return {region:best.region,bone:best.recoil,point:ray.at(nearest,V()),direction:ray.direction.clone()};
 }
 trigger(hit:NonNullable<ReturnType<TouchReaction['hit']>>,amount=1){
  this.restore();const axis=V().set(0,1,0).cross(hit.direction);if(axis.lengthSq()<.01)axis.set(1,0,0);axis.normalize().applyQuaternion(hit.bone.getWorldQuaternion(Q()).invert());
  this.impulse={bone:hit.bone,axis,start:hit.bone.quaternion.clone(),t:0,amount:amount*(hit.region==='head'?.11:hit.region==='limb'?.10:.065),applied:false};
 }
 restore(){const i=this.impulse;if(i?.applied){i.bone.quaternion.copy(i.start);i.applied=false}}
 update(dt:number){const i=this.impulse;if(!i)return;i.t+=dt;if(i.t>.72){this.impulse=undefined;return}i.start.copy(i.bone.quaternion);const a=i.amount*Math.exp(-7*i.t)*Math.sin(i.t*21);i.bone.quaternion.multiply(Q().setFromAxisAngle(i.axis,a));i.applied=true}
}
type Chain={a:T.Object3D,b:T.Object3D,end:T.Object3D,arm:boolean,handle:HTMLDivElement};
export class PoseEditor {
 active=false;private chains:Chain[]=[];private original=new Map<T.Object3D,T.Quaternion>();private drag?:{chain:Chain,plane:T.Plane,offset:T.Vector3,pole:T.Vector3};private ray=new T.Raycaster();
 constructor(private root:T.Object3D,private host:HTMLElement){
  for(const side of ['l','r'])for(const arm of [true,false]){
   const [a,b,end]=(arm?['upperarm','lowerarm','hand']:['thigh','calf','foot']).map(n=>root.getObjectByName(n+'_'+side)!);const handle=document.createElement('div');handle.className='pose-handle';handle.hidden=true;handle.setAttribute('aria-hidden','true');host.appendChild(handle);this.chains.push({a,b,end,arm,handle});
  }
 }
 setActive(active:boolean){this.active=active;this.drag=undefined;
  if(active){this.original.clear();for(const c of this.chains)for(const b of [c.a,c.b,c.end])this.original.set(b,b.quaternion.clone())}
  else {this.reset();this.original.clear()}
  for(const c of this.chains)c.handle.hidden=!active;
 }
 reset(){for(const [bone,q] of this.original)bone.quaternion.copy(q);this.root.updateMatrixWorld(true);this.drag=undefined}
 update(camera:T.PerspectiveCamera){if(!this.active)return;const w=this.host.clientWidth,h=this.host.clientHeight;for(const c of this.chains){const v=c.end.getWorldPosition(V()).project(camera);c.handle.hidden=v.z<-1||v.z>1||Math.abs(v.x)>1.1||Math.abs(v.y)>1.1;c.handle.style.left=(v.x*.5+.5)*w+'px';c.handle.style.top=(.5-v.y*.5)*h+'px';c.handle.classList.toggle('held',this.drag?.chain===c)}}
 begin(ndc:T.Vector2,camera:T.PerspectiveCamera){
  if(!this.active)return false;let best:Chain|undefined,d=Math.max(44,Math.min(58,this.host.clientWidth*.14));
  const w=this.host.clientWidth,h=this.host.clientHeight;
  for(const c of this.chains){const p=c.end.getWorldPosition(V()).project(camera),dist=Math.hypot((p.x-ndc.x)*w*.5,(p.y-ndc.y)*h*.5);if(dist<d){best=c;d=dist}}
  if(!best){const point=new T.Vector2(ndc.x*w*.5,ndc.y*h*.5);d=30;
   for(const c of this.chains){const nodes=[c.a,c.b,c.end].map(n=>n.getWorldPosition(V()).project(camera)).map(p=>new T.Vector2(p.x*w*.5,p.y*h*.5));
    for(let i=0;i<2;i++){const a=nodes[i],v=nodes[i+1].clone().sub(a),t=T.MathUtils.clamp(point.clone().sub(a).dot(v)/Math.max(.0001,v.lengthSq()),.18,1),distance=point.distanceTo(a.clone().addScaledVector(v,t));if(distance<d){d=distance;best=c}}}}
  if(!best)return false;const a=best.a.getWorldPosition(V()),b=best.b.getWorldPosition(V()),e=best.end.getWorldPosition(V()),plane=new T.Plane().setFromNormalAndCoplanarPoint(camera.getWorldDirection(V()),e);
  this.ray.setFromCamera(ndc,camera);const hit=this.ray.ray.intersectPlane(plane,V());if(!hit)return false;
  const line=e.clone().sub(a).normalize(),pole=b.clone().sub(a).addScaledVector(line,-b.clone().sub(a).dot(line));
  if(pole.length()<.025){pole.set(0,0,best.arm?-1:1).addScaledVector(line,-(best.arm?-1:1)*line.z);if(pole.lengthSq()<.01)pole.set(1,0,0).addScaledVector(line,-line.x)}
  this.drag={chain:best,plane,offset:e.clone().sub(hit),pole:pole.normalize()};return true;
 }
 move(ndc:T.Vector2,camera:T.PerspectiveCamera){const d=this.drag;if(!d)return false;this.ray.setFromCamera(ndc,camera);const p=this.ray.ray.intersectPlane(d.plane,V());if(p)this.solve(d.chain,p.add(d.offset),d.pole);return true}
 end(){const held=!!this.drag;this.drag=undefined;return held}
 private aim(joint:T.Object3D,child:T.Object3D,target:T.Vector3){
  const origin=joint.getWorldPosition(V()),from=child.getWorldPosition(V()).sub(origin).normalize(),to=target.clone().sub(origin).normalize();if(from.lengthSq()<.001||to.lengthSq()<.001)return;
  const world=joint.getWorldQuaternion(Q()),next=Q().setFromUnitVectors(from,to).multiply(world),parent=joint.parent!.getWorldQuaternion(Q()).invert();joint.quaternion.copy(parent.multiply(next)).normalize();joint.updateMatrixWorld(true);
 }
 private solve(c:Chain,target:T.Vector3,pole:T.Vector3){
  const a=c.a.getWorldPosition(V()),b=c.b.getWorldPosition(V()),end=c.end.getWorldPosition(V()),l1=a.distanceTo(b),l2=b.distanceTo(end),dir=target.clone().sub(a);let distance=dir.length();if(distance<.0001)return;
  dir.normalize();distance=T.MathUtils.clamp(distance,Math.abs(l1-l2)+.025,(l1+l2)*.997);
  const along=(l1*l1-l2*l2+distance*distance)/(2*distance),rise=Math.sqrt(Math.max(0,l1*l1-along*along)),side=pole.clone().addScaledVector(dir,-pole.dot(dir));
  if(side.lengthSq()<.001){side.set(0,0,c.arm?-1:1).addScaledVector(dir,-(c.arm?-1:1)*dir.z);if(side.lengthSq()<.001)side.set(1,0,0).addScaledVector(dir,-dir.x)}
  side.normalize();const elbow=a.clone().addScaledVector(dir,along).addScaledVector(side,rise),goal=a.clone().addScaledVector(dir,distance);
  const endRot=c.end.getWorldQuaternion(Q());this.aim(c.a,c.b,elbow);this.aim(c.b,c.end,goal);c.end.quaternion.copy(c.end.parent!.getWorldQuaternion(Q()).invert().multiply(endRot));c.end.updateMatrixWorld(true);
 }
}
