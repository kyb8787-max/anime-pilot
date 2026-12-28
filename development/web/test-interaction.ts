import fs from 'node:fs';
import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {TouchReaction,PoseEditor} from './interaction';
import {BodyElasticity} from './body-elasticity';
import {installOutfits} from './outfit';
const controls:Record<string,any>={};
(globalThis as any).document={createElement:()=>({className:'',hidden:true,style:{},setAttribute(){},classList:{toggle(){}}}),getElementById:(id:string)=>controls[id]??(controls[id]={value:'',checked:true})};
for(const path of ['dist/pilot-ultra.glb','dist/pilot-lite.glb','dist/pilot.glb']){
 const bytes=fs.readFileSync(path),g=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'');
 const root=g.scene;root.updateMatrixWorld(true);const touch=new TouchReaction(root),elastic=new BodyElasticity(root);
 const camera=new T.PerspectiveCamera(28,390/560,.05,40);camera.position.set(0,.95,4.25);camera.lookAt(0,.88,0);camera.updateMatrixWorld();
 const head=new T.Vector3(0,1.56,.02).project(camera),hit=touch.hit(new T.Vector2(head.x,head.y),camera);
 if(hit?.region!=='head')throw Error('Head touch target not found: '+hit?.region);
 const q=hit.bone.quaternion.clone();touch.trigger(hit);touch.update(.05);if(q.angleTo(hit.bone.quaternion)<.01)throw Error('Recoil not moving');touch.restore();if(q.angleTo(hit.bone.quaternion)>.001)throw Error('Touch accumulated');
 const chest=new T.Vector3(.05,1.26,.08).project(camera),body=touch.hit(new T.Vector2(chest.x,chest.y),camera);
 if(body?.region!=='body')throw Error('Body touch target not found: '+body?.region);
 elastic.update(1/30);elastic.touch(body.point,body.direction);elastic.update(1/30);if(!elastic.diagnostics().regions.some(p=>Math.hypot(...p)>.0001))throw Error('Touch not driving spring');
 const host={appendChild(){},clientWidth:390,clientHeight:560} as any,editor=new PoseEditor(root,host);
 editor.setActive(true);editor.update(camera);
 for(const limb of ['hand_l','foot_r']){
  const e=root.getObjectByName(limb)!,pos=e.getWorldPosition(new T.Vector3()),projected=pos.clone().project(camera);
  if(!editor.begin(new T.Vector2(projected.x,projected.y),camera))throw Error('No handle for '+limb);
  editor.move(new T.Vector2(projected.x+.15,projected.y+.2),camera);editor.end();
  const end=e.getWorldPosition(new T.Vector3());if(end.distanceTo(pos)<.025||!Number.isFinite(end.length()))throw Error('IK did not move '+limb);console.log(limb,'moved',end.distanceTo(pos).toFixed(3));editor.reset();
  if(e.getWorldPosition(new T.Vector3()).distanceTo(pos)>.0002)throw Error('IK reset failed');
 }
 editor.setActive(false);
 installOutfits(root);const coat=root.getObjectByName('Coat') as T.SkinnedMesh,attr=coat.geometry.getAttribute('color'),base=new Float32Array(attr.array as Float32Array);controls.outfitPreset.value='olive';controls.outfitPreset.onchange();
 if(base.every((v,i)=>v===attr.array[i]))throw Error('Color unchanged');
 for(let i=0;i<base.length;i+=4)if(base[i+3]!==attr.array[i+3])throw Error('Material alpha changed');
 controls.outfitPreset.value='original';controls.outfitPreset.onchange();if(!base.every((v,i)=>v===attr.array[i]))throw Error('Color reset failed');controls.coatToggle.checked=false;controls.coatToggle.onchange();if(coat.visible)throw Error('Coat toggle failed');
 console.log(path,'touch, spring, pose, outfit PASS');
}
