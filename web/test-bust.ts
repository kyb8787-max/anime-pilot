import {bustDefaults,bustPresets,bustRanges,makeBustDisplacement,buildBustReference,bustSection,type BustKey} from './bust-shape';
import fs from 'node:fs';
import {wardrobeParts} from './wardrobe-parts';
import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
if(makeBustDisplacement(bustDefaults))throw Error('Default warp must be identity');
const profiles=new Set<string>();
for(const preset of bustPresets.slice(1)){
 const warp=makeBustDisplacement(preset.params,preset.id)!;let peak=0,minJac=1;
 for(let x=-.16;x<=.16;x+=.005)for(let y=1.13;y<=1.41;y+=.005)for(let z=.005;z<=.17;z+=.005){
  const w=warp(x,y,z);if(!Number.isFinite(w))throw Error('Nonfinite warp');peak=Math.max(peak,Math.abs(w));minJac=Math.min(minJac,1+(warp(x,y,z+.0005)-warp(x,y,z-.0005))/.001);
 }
 if(peak<.009||minJac<.12)throw Error('Weak or folding preset '+preset.id+' '+peak+' '+minJac);
 if(warp(.05,1.25,-.08)||warp(.3,1.25,.1)||warp(.05,1.45,.1))throw Error('Outside mask changed');
 profiles.add([warp(.05,1.22,.13),warp(.05,1.30,.13),warp(-.05,1.26,.13),warp(.10,1.26,.13)].map(x=>x.toFixed(5)).join(','));
 console.log(preset.id,'peak mm',Math.round(peak*1000),'min Jacobian',minJac.toFixed(3));
}
if(profiles.size!==bustPresets.length-1)throw Error('Duplicate presets');
for(const path of ['dist/pilot-ultra.glb','dist/pilot-lite.glb','dist/pilot.glb']){
 const bytes=fs.readFileSync(path),g=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'');
 const mesh=g.scene.getObjectByName('Torso') as T.SkinnedMesh,p=mesh.geometry.attributes.position;
 const groups=Object.values(wardrobeParts).find(q=>q.Torso.count===mesh.geometry.index!.count/3)!.Torso;const ix=mesh.geometry.index!.array,indices:number[]=[];let start=0;for(let i=0;i<groups.runs.length;i+=2){const n=groups.runs[i+1]*3;if(groups.parts[groups.runs[i]]==='top')for(let k=start;k<start+n;k++)indices.push(ix[k]);start+=n}const ref=buildBustReference(mesh.geometry,Uint32Array.from(indices));
 const warp=makeBustDisplacement(bustPresets[3].params,'cone',ref)!;
 for(const type of bustPresets.slice(1)){const w=makeBustDisplacement(type.params,type.id,ref)!;if(!Number.isFinite(w(.05,1.26,.13)))throw Error(type.id+' invalid ref');}

 let changed=0,peak=0;for(let i=0;i<p.count;i++){const d=warp(p.getX(i),p.getY(i),p.getZ(i));if(Math.abs(d)>.001)changed++;peak=Math.max(peak,Math.abs(d))}
 if(changed<20||peak<.01)throw Error('Mesh not visibly affected: '+path);
 console.log(path,changed,'affected vertices',Math.round(peak*1000),'mm peak');
}
