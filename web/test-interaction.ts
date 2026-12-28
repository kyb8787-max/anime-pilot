import fs from 'node:fs';
import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {TouchReaction,PoseEditor} from './interaction';
import {BodyElasticity} from './body-elasticity';
import {installOutfits} from './outfit';
const controls:Record<string,any>={};
(globalThis as any).document={createElement:()=>({className:'',hidden:true,style:{},setAttribute(){},classList:{toggle(){}}}),getElementById:(id:string)=>controls[id]??(controls[id]={value:id==='outerStyle'?'long':id==='topStyle'?'base':id==='bottomStyle'?'utility':'original',checked:true,options:[]})};
for(const path of ['dist/pilot-ultra.glb','dist/pilot-lite.glb','dist/pilot.glb']){
 const bytes=fs.readFileSync(path),g=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'');
 for(const key of Object.keys(controls))delete controls[key];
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
 const wardrobe=installOutfits(root,JSON.parse(fs.readFileSync('dist/wardrobe.json','utf8')));const coat=root.getObjectByName('Coat') as T.SkinnedMesh,torso=root.getObjectByName('Torso') as T.SkinnedMesh,legs=root.getObjectByName('Legs') as T.SkinnedMesh;
 const attr=coat.geometry.getAttribute('color'),base=new Float32Array(attr.array as Float32Array);controls.outfitPreset.value='olive';controls.outfitPreset.onchange();
 if(base.every((v,i)=>v===attr.array[i]))throw Error('Color unchanged');
 for(let i=0;i<base.length;i+=4)if(base[i+3]!==attr.array[i+3])throw Error('Material alpha changed');
 controls.outfitPreset.value='original';controls.outfitPreset.onchange();if(!base.every((v,i)=>v===attr.array[i]))throw Error('Color reset failed');
 for(const [id,mesh,part] of [['harnessToggle',torso,'harness'],['beltToggle',legs,'belt'],['holsterToggle',legs,'holster'],['padsToggle',legs,'pads']] as const){const n=mesh.geometry.index!.count;controls[id].checked=false;controls[id].onchange();const expected=n-(wardrobe.groups as any)[mesh.name][part].length;if(mesh.geometry.index!.count!==expected)throw Error('Incorrect removal: '+id);controls[id].checked=true;controls[id].onchange();if(mesh.geometry.index!.count!==n)throw Error('Restore failed')}
 controls.glovesToggle.checked=false;controls.glovesToggle.onchange();const glove=wardrobe.groups.Torso.gloves[0];if(torso.geometry.attributes.color.getW(glove)>=.25)throw Error('Bare hand failed');controls.glovesToggle.checked=true;controls.glovesToggle.onchange();
 controls.outerStyle.value='jacket';controls.outerStyle.onchange();if(coat.visible||!wardrobe.jacket.visible)throw Error('Jacket not selected');
 const full=wardrobe.jacket.geometry.index!.count;controls.outerStyle.value='vest';controls.outerStyle.onchange();if(wardrobe.jacket.geometry.index!.count>=full)throw Error('Vest sleeves not removed');
 controls.coatToggle.checked=false;controls.coatToggle.onchange();if(coat.visible||wardrobe.jacket.visible)throw Error('Coat toggle failed');
 controls.topStyle.value='Tee';controls.topStyle.onchange();if(!wardrobe.shirts.Tee.visible||wardrobe.shirts.LongSleeve.visible)throw Error('Tee invalid');
 controls.topStyle.value='LongSleeve';controls.topStyle.onchange();if(!wardrobe.shirts.LongSleeve.visible||wardrobe.shirts.Tee.visible)throw Error('Long sleeve invalid');
 controls.bottomStyle.value='skirt';controls.bottomStyle.onchange();if(!wardrobe.shirts.Skirt.visible)throw Error('Skirt invalid');
 const beforeInspect=[torso.geometry.index!.count,legs.geometry.index!.count];
 wardrobe.setInspection(true);if(coat.visible||wardrobe.jacket.visible||Object.values(wardrobe.shirts).some(m=>m.visible))throw Error('Inspection clothing not hidden');
 if(controls.topStyle.value!=='LongSleeve'||controls.bottomStyle.value!=='skirt')throw Error('Inspection overwrote selections');
 wardrobe.setInspection(false);if(!wardrobe.shirts.LongSleeve.visible||!wardrobe.shirts.Skirt.visible||torso.geometry.index!.count!==beforeInspect[0]||legs.geometry.index!.count!==beforeInspect[1])throw Error('Inspection restore failed');
 const newElasticity=new BodyElasticity(root);for(let i=0;i<20;i++){root.updateMatrixWorld(true);newElasticity.update(1/30)}
 for(const m of [wardrobe.jacket,...Object.values(wardrobe.shirts)]){const a=m.geometry.attributes;if(!Array.from(a.position.array).every(Number.isFinite))throw Error('Invalid garment vertices');for(let i=0;i<a.skinWeight.count;i++){let total=a.skinWeight.getX(i)+a.skinWeight.getY(i)+a.skinWeight.getZ(i)+a.skinWeight.getW(i);if(Math.abs(total-1)>.01)throw Error('Invalid weights '+m.name)}}
 console.log(path,'touch, spring, pose, all wardrobe parts PASS');
}
