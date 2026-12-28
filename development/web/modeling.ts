// Minimal browser/Three.js geometry adapter for the MIT Anime Pilot source.
// Clay modeling coordinates (x,y,z) -> engine coordinates (x,z,-y).
import * as T from 'three';
import {ConvexGeometry} from 'three/addons/geometries/ConvexGeometry.js';
import {Brush,Evaluator,INTERSECTION,SUBTRACTION} from 'three-bvh-csg';
const C=new T.Matrix4().makeRotationX(-Math.PI/2);
const CI=C.clone().invert();
const v=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
export class Profile { constructor(public points:T.Vector2[],public holes:T.Vector2[][]=[]){ } }
export class Path { constructor(public points:T.Vector3[],public closed=false){} }
export type Part={name:string,mesh:T.Mesh};
export type ModelWithAnimations={root:T.Object3D,animations:T.AnimationClip[]};
const material=new T.MeshStandardMaterial();
function part(name:string,geometry:T.BufferGeometry):Part{
  geometry.applyMatrix4(C);if(!geometry.getAttribute('normal'))geometry.computeVertexNormals();
  if(!geometry.getAttribute('uv'))geometry.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(geometry.getAttribute('position').count*2),2));
  return {name,mesh:new T.Mesh(geometry,material)};
}
export function units(_:any){}
export function detail(_:any,fn?:()=>void){if(fn)fn()}
export function remove(_:any){}
export function poly(p:T.Vector2[],round=0){return new Profile(p.map(a=>a.clone()))}
export function rect(w:number,h:number,r=0){if(!r)return poly([new T.Vector2(-w/2,-h/2),new T.Vector2(w/2,-h/2),new T.Vector2(w/2,h/2),new T.Vector2(-w/2,h/2)]);r=Math.min(r,w/2,h/2);const p:T.Vector2[]=[];for(let k=0;k<4;k++){const a=k*Math.PI/2,cx=Math.sign(Math.cos(a+Math.PI/4))*(w/2-r),cy=Math.sign(Math.sin(a+Math.PI/4))*(h/2-r);for(let j=0;j<=5;j++){let t=a+j*Math.PI/10;p.push(new T.Vector2(cx+r*Math.cos(t),cy+r*Math.sin(t)))}}return poly(p)}
export function ellipse(w:number,h:number){return poly(Array.from({length:32},(_,i)=>new T.Vector2(w/2*Math.cos(i*Math.PI/16),h/2*Math.sin(i*Math.PI/16))))}
export function circle(w:number){return ellipse(w,w)}
export function atProfile(p:Profile,t:any){const f=(q:T.Vector2[])=>q.map(x=>x.clone().rotateAround(new T.Vector2(),(t.rz||0)*Math.PI/180).add(new T.Vector2(t.x||0,t.y||0)));return new Profile(f(p.points),p.holes.map(f))}
export function offset(p:Profile,n:number){const f=(q:T.Vector2[])=>{const m=q.reduce((a,b)=>a.add(b),new T.Vector2()).multiplyScalar(1/q.length);return q.map(x=>x.clone().add(x.clone().sub(m).normalize().multiplyScalar(n)))};return new Profile(f(p.points),p.holes)}
export function subtractProfiles(a:Profile,b:Profile){return new Profile(a.points,[...a.holes,b.points])}
export function addProfiles(a:Profile,b:Profile){return new Profile([...a.points,...b.points])}
function shape(p:Profile){const s=new T.Shape(p.points);for(const h of p.holes)s.holes.push(new T.Path(h));return s}
export function extrude(name:string,p:Profile,d:number,opts:any={}){const g=new T.ExtrudeGeometry(shape(p),{depth:d,bevelEnabled:false,curveSegments:12});if(opts.both)g.translate(0,0,-d/2);return part(name,g)}
export function box(name:string,x:number,y:number,z:number){return part(name,new T.BoxGeometry(x,y,z).translate(0,0,z/2))}
export function cylinder(name:string,d:number,h:number){return part(name,new T.CylinderGeometry(d/2,d/2,h,24).rotateX(Math.PI/2).translate(0,0,h/2))}
export function torus(name:string,d:number,thick:number){return part(name,new T.TorusGeometry((d-thick)/2,thick/2,8,28))}
export function tube(name:string,d:number,inner:number,h:number){return extrude(name,subtractProfiles(circle(d),circle(inner)),h)}
export function revolve(name:string,points:T.Vector2[]){return part(name,new T.LatheGeometry(points,28).rotateX(Math.PI/2))}
export function hull(name:string,pts:T.Vector3[]){return part(name,new ConvexGeometry(pts))}
export function spline(points:T.Vector3[],closed=false){return closed?poly(points.map(p=>new T.Vector2(p.x,p.y))):new Path(points,closed)}
export function at(p:Part,t:any){const rot=new T.Matrix4().makeRotationFromEuler(new T.Euler(...([t.rx||0,t.ry||0,t.rz||0].map(n=>n*Math.PI/180) as [number,number,number]),'XYZ'));rot.setPosition(t.x||0,t.y||0,t.z||0);p.mesh.geometry.applyMatrix4(C.clone().multiply(rot).multiply(CI));return p}
const evaluator=new Evaluator(); evaluator.attributes=['position','normal','uv']; evaluator.useGroups=false;
function boolean(a:Part,b:Part,op:number){try{const aa=new Brush(a.mesh.geometry),bb=new Brush(b.mesh.geometry);aa.updateMatrixWorld(true);bb.updateMatrixWorld(true);const g=evaluator.evaluate(aa,bb,op).geometry;if(g.getAttribute('position')?.count)return {name:a.name,mesh:new T.Mesh(g,material)}}catch(e){console.warn('geometry fallback',a.name,String(e))}return a}
export const intersect=(a:Part,b:Part)=>boolean(a,b,INTERSECTION);
export function cut(a:Part,...bs:Part[]){for(const b of bs)a.mesh.geometry=boolean(a,b,SUBTRACTION).mesh.geometry;return a}
export const chamfer=(p:Part,..._:any[])=>p, chamferEdges=chamfer, fillet=chamfer, shade=chamfer, soften=chamfer;
export function sweep(name:string,p:Profile,path:Path,opt:any={}){
 const curve=new T.CatmullRomCurve3(path.points, path.closed),n=Math.max(12,path.points.length*5), frames=curve.computeFrenetFrames(n,path.closed);const pos:number[]=[],uv:number[]=[],idx:number[]=[];const m=p.points.length;
 for(let i=0;i<=n;i++){const t=i/n,center=curve.getPointAt(t),scale=1+(Number(opt.scale??1)-1)*t;for(let j=0;j<=m;j++){const q=p.points[j%m],r=center.clone().addScaledVector(frames.normals[i],q.x*scale).addScaledVector(frames.binormals[i],q.y*scale);pos.push(...r.toArray());uv.push(j/m,t);if(i<n&&j<m){let k=i*(m+1)+j;idx.push(k,k+1,k+m+1,k+1,k+m+2,k+m+1)}}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();return part(name,g)
}
export function wire(name:string,path:Path,opt:any){if(opt.closed)path.closed=true;return sweep(name,circle(opt.diameter),path)}
export function station(z:number,w:number,d:number,x=0,y=0,power=2){return {z,w,d,x,y,power}}
export function loft(name:string,rows:any[]){let pos:number[]=[],idx:number[]=[];const n=32;for(let i=0;i<rows.length;i++){let r=rows[i];for(let j=0;j<n;j++){let t=j/n*Math.PI*2,cs=Math.cos(t),sn=Math.sin(t);pos.push(r.x+Math.sign(cs)*Math.pow(Math.abs(cs),2/r.power)*r.w/2,r.y+Math.sign(sn)*Math.pow(Math.abs(sn),2/r.power)*r.d/2,r.z);if(i<rows.length-1){let a=i*n+j,b=i*n+(j+1)%n;idx.push(a,b,a+n,b,b+n,a+n)}}}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();return part(name,g)}
export function body(name:string,plan:T.Vector2[],top:T.Vector2[],low:T.Vector2[]){return loft(name,plan.map((p,i)=>station(p.x,p.y*2,Math.max(.005,top[i].y-low[i].y),0,(top[i].y+low[i].y)/2)))}
