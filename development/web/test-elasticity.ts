import fs from 'node:fs';
import * as T from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { BodyElasticity } from './body-elasticity';
for (const file of ['dist/pilot-ultra.glb','dist/pilot-lite.glb','dist/pilot.glb']) {
 const b=fs.readFileSync(file);
 const gltf=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'');
 const root=gltf.scene;
 const elasticity=new BodyElasticity(root);
 const mixer=new T.AnimationMixer(root);
 const samples:Record<string,number[]>={};
 const simulate=(name:string,seconds:number,dt:number)=>{
  mixer.stopAllAction();
  mixer.clipAction(gltf.animations.find(a=>a.name===name)!).reset().play();
  let maxima=[0,0,0,0];
  for(let i=0;i<seconds/dt;i++){
   mixer.update(dt);root.updateMatrixWorld(true);elasticity.update(dt);
   elasticity.diagnostics().regions.forEach((p,j)=>{maxima[j]=Math.max(maxima[j],Math.hypot(...p));if(p.some(v=>!Number.isFinite(v)))throw Error('Unstable offset')});
  }
  samples[name+' '+Math.round(1/dt)+'fps']=maxima.map(x=>Math.round(x*10000)/10);
 };
 simulate('Idle_Loop',2,1/60);simulate('Walk_Loop',2,1/60);simulate('Run_Loop',2,1/60);simulate('Sprint_Loop',2,1/20);simulate('Jump_Start',2,1/20);
 elasticity.setSettings({damping:0,cloth:1.6});simulate('Run_Loop',1,1/30);elasticity.setSettings({damping:1,cloth:0});simulate('Run_Loop',1,1/30);if(elasticity.diagnostics().cloth.some(a=>a.some(x=>x!==0)))throw Error('Cloth did not turn off');elasticity.setSettings({chest:0,hips:0});simulate('Run_Loop',.5,1/20);
 if(elasticity.diagnostics().regions.some(a=>a.some(x=>x!==0)))throw Error('Motion did not turn off');
 // New fitted geometry must become the baseline without accumulating displacement.
 const mesh=root.getObjectByName('Torso') as T.Mesh;
 const p=mesh.geometry.attributes.position.array as Float32Array;for(let i=0;i<p.length;i+=3)p[i]+=.01;
 const rest=new Float32Array(p);elasticity.refreshBase();elasticity.update(1/30);
 if(p.some((x,i)=>Math.abs(x-rest[i])>1e-6))throw Error('Fit baseline drift');
 console.log(file,JSON.stringify({animations:gltf.animations.length,vertices:elasticity.diagnostics().vertices,parts:elasticity.diagnostics().parts,maxOffsetMillimeters:samples}));
}
