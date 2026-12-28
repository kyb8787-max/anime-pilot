import * as T from 'three';
import {dress} from '../src/player/toon';
import {wardrobeParts} from './wardrobe-parts';
type Part='Torso'|'Legs'|'Coat';
type Palette={top:string,legs:string,coat:string};
const palettes:Record<string,Palette>={navy:{top:'#415779',legs:'#24334a',coat:'#6889b3'},olive:{top:'#48584e',legs:'#333d32',coat:'#7f9269'},ivory:{top:'#dfd3c1',legs:'#b7a99c',coat:'#e5d9c7'},black:{top:'#282c36',legs:'#242733',coat:'#424856'}};
type Groups=Record<string,Uint32Array>;
function group(mesh:T.SkinnedMesh):Groups{
 const ix=mesh.geometry.index!.array,quality=(Object.keys(wardrobeParts) as (keyof typeof wardrobeParts)[]).find(q=>wardrobeParts[q][mesh.name as Part].count===ix.length/3);
 if(!quality)throw Error('Wardrobe mesh mismatch: '+mesh.name);const data=wardrobeParts[quality][mesh.name as Part],parts:Groups={};let start=0;
 for(let i=0;i<data.runs.length;i+=2){const name=data.parts[data.runs[i]],end=start+data.runs[i+1]*3;parts[name]=Uint32Array.from(ix.slice(start,end));start=end}return parts;
}
function setParts(mesh:T.SkinnedMesh,g:Groups,show:(name:string)=>boolean){const on=Object.entries(g).filter(([n])=>show(n)).map(([,v])=>v),total=on.reduce((n,p)=>n+p.length,0);const C=mesh.geometry.attributes.position.count>65535?Uint32Array:Uint16Array,buf=new C(total);let at=0;for(const p of on){buf.set(p,at);at+=p.length}mesh.geometry.setIndex(new T.BufferAttribute(buf,1))}
function visibility(root:T.Object3D,mesh:T.SkinnedMesh,on:boolean){mesh.visible=on;const ink=root.getObjectByName(mesh.name+' outline');if(ink)ink.visible=on}
function duplicate(root:T.Object3D,original:T.SkinnedMesh,name:string,geometry:T.BufferGeometry){
 const mesh=new T.SkinnedMesh(geometry,original.material);mesh.name=name;mesh.frustumCulled=false;mesh.position.copy(original.position);mesh.quaternion.copy(original.quaternion);mesh.scale.copy(original.scale);original.parent!.add(mesh);mesh.bind(original.skeleton,original.bindMatrix);dress(mesh,original.material);visibility(root,mesh,false);return mesh;
}
function shortCoat(root:T.Object3D,coat:T.SkinnedMesh,groups:Groups){
 const g=coat.geometry.clone(),p=g.attributes.position,n=g.attributes.normal,j=g.attributes.skinIndex,w=g.attributes.skinWeight,pelvis=coat.skeleton.bones.findIndex(b=>b.name==='pelvis'),seen=new Set<number>(groups.body);
 for(const i of seen){const y=p.getY(i);if(y>=1.015)continue;const t=T.MathUtils.clamp((1.015-y)/.78,0,1),scale=1-.24*t;p.setXYZ(i,p.getX(i)*scale,1.015+(y-1.015)*.19,p.getZ(i)*scale);
  const nn=new T.Vector3(n.getX(i)/scale,n.getY(i)/.19,n.getZ(i)/scale).normalize();n.setXYZ(i,nn.x,nn.y,nn.z);if(y<.97){j.setXYZW(i,pelvis,0,0,0);w.setXYZW(i,1,0,0,0)}}
 return duplicate(root,coat,'Coat Jacket',g);
}
function decode(str:string,code:string){const b=Uint8Array.from(atob(str),c=>c.charCodeAt(0));return code==='u16'?new Uint16Array(b.buffer):new Float32Array(b.buffer)}
async function loadAsset(path:string){try{const response=await fetch(path);if(!response.ok||!response.body)throw Error('Wardrobe download');const stream=response.body.pipeThrough(new DecompressionStream('gzip'));return await new Response(stream).json()}catch(error){console.warn('Optional shirt assets unavailable',error);return {}}}
export async function loadWardrobe(){const [wardrobe,body]=await Promise.all([loadAsset('./wardrobe.json.gz'),loadAsset('./mannequin.json.gz?v=10')]);return {...wardrobe,...(body.attributes?{Mannequin:body}:{})}}
type ClothingData=Record<string,{attributes:Record<string,{size:number,code:string,data:string}>,indices:string}>;
export function installOutfits(root:T.Object3D,data:ClothingData={},onShape?:()=>void){
 const parts:Part[]=['Torso','Legs','Coat'],meshes=parts.map(n=>root.getObjectByName(n) as T.SkinnedMesh),[torso,legs,coat]=meshes,[tg,lg,cg]=meshes.map(group);
 const jacket=shortCoat(root,coat,cg),shirts:Record<string,T.SkinnedMesh>={};
 let mannequin:T.SkinnedMesh|undefined;
 for(const [name,d] of Object.entries(data)){const g=new T.BufferGeometry();for(const [attribute,v] of Object.entries(d.attributes))g.setAttribute(attribute,new T.BufferAttribute(decode(v.data,v.code),v.size));g.setIndex(new T.BufferAttribute(decode(d.indices,'u16'),1));if(name==='Mannequin')mannequin=duplicate(root,torso,'Mannequin',g);else shirts[name]=name==='Skirt'?duplicate(root,legs,'Skirt',g):duplicate(root,torso,'Shirt '+name,g)}
 const $=<E extends HTMLElement=HTMLElement>(id:string)=>document.getElementById(id) as E;
 const select=$<HTMLSelectElement>('outfitPreset'),outer=$<HTMLSelectElement>('outerStyle'),top=$<HTMLSelectElement>('topStyle'),bottom=$<HTMLSelectElement>('bottomStyle');
 const toggle=$<HTMLInputElement>('coatToggle'),checks=['harness','belt','holster','pads','gloves'].map(n=>$<HTMLInputElement>(n+'Toggle'));
 const inputs=['topColor','pantsColor','coatColor'].map(id=>$<HTMLInputElement>(id)),all=[...meshes,jacket,...Object.values(shirts)],base=new Map(all.map(m=>[m,new Float32Array(m.geometry.attributes.color.array as Float32Array)])),uv0=new Float32Array(torso.geometry.attributes.uv.array as Float32Array),glove=new Set(tg.gloves),topVertices=new Set(tg.top),pantsVertices=new Set(lg.pants);
 const coatVertices=new Set(cg.body);for(const p of [cg.collar,cg.sleeves,cg.markings,cg.zip])for(const i of p)coatVertices.add(i);
 const selectedColors:(string|null)[]=[null,null,null];let inspection=false,bodyView=false;const bodyToggle=$<HTMLInputElement>('bodyMeshToggle');if(bodyToggle)bodyToggle.disabled=!mannequin;
 function color(mesh:T.SkinnedMesh,hex:string|null,vertices?:Set<number>){const a=mesh.geometry.attributes.color,b=base.get(mesh)!,arr=a.array as Float32Array;arr.set(b);if(hex){const c=new T.Color(hex);for(let i=0;i<b.length;i+=4){if(vertices&&!vertices.has(i/4)||Math.floor(Math.min(.999,b[i+3])*4)!==1)continue;const shade=Math.max(.24,Math.min(1.15,(b[i]+b[i+1]+b[i+2])/3*.75+.36));arr[i]=c.r*shade;arr[i+1]=c.g*shade;arr[i+2]=c.b*shade}}a.needsUpdate=true}
 function recolor(){color(torso,inspection?'#aebbc8':selectedColors[0],topVertices);color(legs,inspection?'#7c8898':selectedColors[1],pantsVertices);color(coat,selectedColors[2],coatVertices);color(jacket,selectedColors[2],coatVertices);for(const [name,m] of Object.entries(shirts))color(m,selectedColors[name==='Skirt'?1:0]);const a=torso.geometry.attributes.color,uv=torso.geometry.attributes.uv;const skin=new T.Color('#fcdccb');
  for(const i of glove){uv.setXY(i,uv0[i*2],uv0[i*2+1]);if(inspection||!checks[4].checked){a.setXYZW(i,skin.r,skin.g,skin.b,.125);uv.setXY(i,-1,-1)}}a.needsUpdate=true;uv.needsUpdate=true;
 }
 const allowed=()=>{const [h,b,o,p]=checks;setParts(torso,tg,n=>n!=='harness'||(!inspection&&h.checked));setParts(legs,lg,n=>n==='pants'||n==='boots'||(!inspection&&((n==='belt'&&b.checked)||(n==='holster'&&o.checked)||(n==='pads'&&p.checked))));
  const style=!inspection&&toggle.checked?outer.value:'none';visibility(root,coat,style==='long');visibility(root,jacket,style==='jacket'||style==='vest');if(style==='vest')setParts(jacket,cg,n=>n==='body'||n==='collar');else setParts(jacket,cg,()=>true);
  for(const [n,m] of Object.entries(shirts))visibility(root,m,!inspection&&(n==='Skirt'?bottom.value==='skirt':top.value===n));if(mannequin){visibility(root,mannequin,bodyView);visibility(root,torso,!bodyView);visibility(root,legs,!bodyView);if(bodyView){visibility(root,coat,false);visibility(root,jacket,false);for(const m of Object.values(shirts))visibility(root,m,false)}}for(const m of all)m.updateMatrixWorld(true);recolor();
 };
 // Fitting rewrites the position attributes; garment selection only changes
 // triangle visibility, so the body slider and current pose remain intact.
 select.onchange=()=>{if(select.value==='original'){selectedColors.fill(null);inputs.forEach((input,i)=>input.value=['#3e424e','#454c60','#e6e6e9'][i]);recolor();return}const p=palettes[select.value];if(p){[p.top,p.legs,p.coat].forEach((hex,i)=>{selectedColors[i]=hex;inputs[i].value=hex});recolor()}};
 inputs.forEach((input,i)=>input.oninput=()=>{select.value='custom';selectedColors[i]=input.value;recolor()});
 toggle.onchange=()=>{if(toggle.checked&&outer.value==='none')outer.value='long';allowed()};outer.onchange=()=>{toggle.checked=outer.value!=='none';allowed()};
 top.onchange=()=>{if(top.value!=='base')checks[0].checked=false;allowed()};
 // A casual lower outfit is the trousers without independently removable equipment.
 bottom.onchange=()=>{const combat=bottom.value==='utility';for(const c of checks.slice(1,4))c.checked=combat;allowed()};
 checks.forEach(c=>c.onchange=allowed);if(bodyToggle)bodyToggle.onchange=()=>{bodyView=bodyToggle.checked;allowed()};
 if(!shirts.Skirt){const option=Array.from(bottom.options).find(o=>o.value==='skirt');if(option)option.disabled=true}if(!shirts.Tee||!shirts.LongSleeve){for(const o of Array.from(top.options))if(o.value!=='base')o.disabled=true}
 $('wardrobeReset').onclick=()=>{bodyView=false;if(bodyToggle)bodyToggle.checked=false;select.value='original';select.onchange?.(new Event('change'));top.value='base';outer.value='long';bottom.value='utility';toggle.checked=true;checks.forEach(c=>c.checked=true);allowed()};
 allowed();return {setInspection(enabled:boolean){inspection=enabled;allowed()},groups:{Torso:tg,Legs:lg,Coat:cg},jacket,shirts};
}
