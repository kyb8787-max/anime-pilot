/** Neutral fitting mannequin derived from the original project's geometric
 * figure and rig. Smooth simplified extremities; no intimate surface details. */
import fs from 'node:fs';
import {MeshoptSimplifier as simplifier} from 'meshoptimizer';
await simplifier.ready;
import {gzipSync} from 'node:zlib';
import {Color,Vector3} from 'three';
import {skeleton} from '../models/bones';
import {buildRig,kneeChains} from '../models/rig';
import {coatChains} from '../models/coat';
import {hairChains} from '../models/hair';
import {figureOf,flesh,LEG} from '../models/figure';
import {Sculpt,smoothstep} from '../models/sculpt';
import {carve,melt,ball,table} from '../models/form';
import {trousersOf} from '../models/trousers';
import {attach,plain,Hang} from '../models/kit';
import {CLOTH} from '../src/player/toon';
import * as s from 'clay/modeling';
s.units('m');const {root,bones}=skeleton(),rig=buildRig(root,bones,[...coatChains(),...hairChains(),...kneeChains()]),fig=figureOf(rig),carry=flesh(rig,fig),trousers=trousersOf(rig,fig);
const clamp=(v:number,a:number,b:number)=>Math.max(a,Math.min(b,v));
const palm=fig.wrist.clone().addScaledVector(fig.wrist.clone().sub(fig.elbow).normalize(),.038);
const field=(x:number,y:number,z:number)=>{
 const ax=Math.abs(x),yy=clamp(y,.10,.92),c=fig.bone(1,yy),rx=table(LEG,yy,1),rz=table(LEG,yy,z>c.z?2:3),cx=c.x+table(LEG,yy,4);
 const leg=(Math.hypot((ax-cx)/rx,(z-c.z)/rz)-1)*Math.min(rx,rz);
 const cap=Math.hypot(Math.max(0,leg),y-yy)+Math.min(0,leg);
 const foot=ball(ax,y,z,.063,.051,.034,.032,.043,.094);
 const hand=ball(ax,y,z,palm.x,palm.y,palm.z,.027,.053,.018);
 return melt(melt(fig.body(x,y,z),melt(cap,foot,.022),.035),hand,.012);
};
const hang:Hang=(x,y,z,u,v,load)=>{
 const side=x>=0?'l':'r';
 if(y<.17){const w=smoothstep(.17,.105,y);trousers.hang(x,y,z,u,v,{add:(b:number,a:number)=>load.add(b,a*(1-w))} as any);load.add(rig.id.get('foot_'+side)!,w);return;}
 if(Math.abs(x)>.24&&y<1.01&&Math.hypot(Math.abs(x)-palm.x,y-palm.y,z-palm.z)<.09){load.add(rig.id.get('hand_'+side)!,1);return;}
 if(y<.99){trousers.hang(x,y,z,u,v,load);return;}
 carry(x,y,z,(b,w)=>load.add(b,w));
};
const sculpt=new Sculpt(rig.segments);
const shape=await carve(field,new Vector3(-.46,-.02,-.17),new Vector3(.46,1.49,.18),.008);
attach(sculpt,shape,new Color(0xaeb9c5),hang,plain(CLOTH));
const g=sculpt.geometry(true),a=g.attributes;
const n=a.position.count, attrs=new Float32Array(n*7);
for(let i=0;i<n;i++){attrs.set(a.normal.array.slice(i*3,i*3+3),i*7);attrs.set(a.skinWeight.array.slice(i*4,i*4+4),i*7+3);}
const [ix]=simplifier.simplifyWithAttributes(new Uint32Array(g.index!.array),a.position.array as Float32Array,3,attrs,7,[.4,.4,.4,.2,.2,.2,.2],null,Math.floor(g.index!.count*.48/3)*3,.009,['Regularize']);
const remap=new Int32Array(n).fill(-1),order:number[]=[],indices=new Uint16Array(ix.length);
for(let i=0;i<ix.length;i++){const id=ix[i];if(remap[id]<0){remap[id]=order.length;order.push(id);}indices[i]=remap[id];}
const encode=(v:ArrayBufferView)=>Buffer.from(v.buffer,v.byteOffset,v.byteLength).toString('base64');
const output={attributes:Object.fromEntries(Object.entries(a).map(([name,a])=>{
 const raw=a.array,buf=raw instanceof Uint16Array?new Uint16Array(order.length*a.itemSize):new Float32Array(order.length*a.itemSize);
 for(let i=0;i<order.length;i++)buf.set(raw.slice(order[i]*a.itemSize,(order[i]+1)*a.itemSize),i*a.itemSize);
 return [name,{size:a.itemSize,code:buf instanceof Uint16Array?'u16':'f32',data:encode(buf)}];
})),indices:encode(indices)};
if(order.length>65535)throw Error('Mannequin exceeds 16-bit indices');
fs.writeFileSync('dist/mannequin.json.gz',gzipSync(JSON.stringify(output),{level:9}));
console.log(order.length,'vertices',ix.length/3,'triangles',fs.statSync('dist/mannequin.json.gz').size,'bytes');
