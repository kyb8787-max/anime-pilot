import * as T from 'three';
type Part='Torso'|'Legs'|'Coat';
type Palette={top:string,legs:string,coat:string};
const palettes:Record<string,Palette>={
 navy:{top:'#415779',legs:'#24334a',coat:'#6889b3'},
 olive:{top:'#48584e',legs:'#333d32',coat:'#7f9269'},
 ivory:{top:'#dfd3c1',legs:'#b7a99c',coat:'#e5d9c7'},
 black:{top:'#282c36',legs:'#242733',coat:'#424856'}
};
export function installOutfits(root:T.Object3D){
 const parts:Part[]=['Torso','Legs','Coat'];const meshes=parts.map(name=>root.getObjectByName(name) as T.SkinnedMesh);
 const colors=meshes.map(m=>m.geometry.getAttribute('color') as T.BufferAttribute);
 const bases=colors.map(a=>new Float32Array(a.array as Float32Array));
 const select=document.getElementById('outfitPreset') as HTMLSelectElement;
 const toggle=document.getElementById('coatToggle') as HTMLInputElement;
 const inputs=['topColor','pantsColor','coatColor'].map(id=>document.getElementById(id) as HTMLInputElement);
 const apply=(n:number,hex:string|null)=>{const attr=colors[n],base=bases[n],array=attr.array as Float32Array;if(!hex){array.set(base);attr.needsUpdate=true;return}const color=new T.Color(hex);
  for(let i=0;i<base.length;i+=4){if(Math.floor(Math.min(.999,base[i+3])*4)!==1)continue;const light=Math.max(.24,Math.min(1.15,(base[i]+base[i+1]+base[i+2])/3*.75+.36));array[i]=color.r*light;array[i+1]=color.g*light;array[i+2]=color.b*light}attr.needsUpdate=true};
 select.onchange=()=>{if(select.value==='original'){parts.forEach((_,i)=>apply(i,null));inputs.forEach((input,i)=>input.value=['#3e424e','#454c60','#e6e6e9'][i]);return}
  const palette=palettes[select.value];if(palette){[palette.top,palette.legs,palette.coat].forEach((hex,i)=>{inputs[i].value=hex;apply(i,hex)})}};
 inputs.forEach((input,i)=>input.oninput=()=>{select.value='custom';apply(i,input.value)});
 toggle.onchange=()=>{meshes[2].visible=toggle.checked;const outline=root.getObjectByName('Coat outline');if(outline)outline.visible=toggle.checked};
}
