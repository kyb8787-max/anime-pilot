import {installFit} from './fit';
import {TouchReaction,PoseEditor} from './interaction';
import {installOutfits,loadWardrobe} from './outfit';
import {BodyElasticity, type ElasticSettings} from './body-elasticity';
import * as T from 'three';
import {SoftwareRenderer} from './software';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {paintPilot} from '../src/player/look';
import {Knees} from '../src/player/knees';
import {Limb, Springs} from '../src/player/springs';
import {updateToon} from '../src/player/toon';
import {light,KEY} from '../src/world/light';
import {GAITS} from '../models/gaits';
const $=<E extends HTMLElement=HTMLElement>(id:string)=>document.getElementById(id) as E;
const q=(s:string)=>Array.from(document.querySelectorAll<HTMLButtonElement>(s));
const viewport=$('viewport'), stage=$('stage'), status=$('engineStatus'), loading=$('loading');
const requestedQuality=new URLSearchParams(location.search).get('quality')||'auto';
const quality=(globalThis as any).__PILOT_QUALITY||(['ultra','lite','high'].includes(requestedQuality)?requestedQuality:(matchMedia('(pointer:coarse)').matches||innerWidth<900?'ultra':'high'));
(globalThis as any).__PILOT_QUALITY=quality;
const ultra=quality==='ultra',lite=quality!=='high';
const qualityLabel=ultra?'초경량':lite?'균형':'고화질';
const qualitySelect=$<HTMLSelectElement>('qualitySelect');
if(qualitySelect){qualitySelect.value=['auto','ultra','lite','high'].includes(requestedQuality)?requestedQuality:'auto';qualitySelect.onchange=()=>{const url=new URL(location.href);if(qualitySelect.value==='auto')url.searchParams.delete('quality');else url.searchParams.set('quality',qualitySelect.value);location.href=url.href}}
let visible=true,gpuScale=Math.min(devicePixelRatio,ultra?1.65:lite?1.8:2),frameAverage=ultra?33.3:16.7,sampleCount=0,lastAdjust=0;
new IntersectionObserver(e=>{visible=e[0].isIntersecting},{rootMargin:'60px'}).observe(viewport);

const clipLabels:Record<string,string>={Idle_Loop:'대기',Stroll_Loop:'산책',Walk_Loop:'걷기',Trot_Loop:'속보',Jog_Loop:'조깅',Run_Loop:'달리기',Sprint_Loop:'전력 질주',Idle_Look:'뒤돌아보기',Idle_Glove:'장갑 점검',Jump_Start:'점프',Jump_Land:'착지',Helm_Loop:'조종'};
const paces=['Idle_Loop',...GAITS.map(g=>g.name)];
let software:SoftwareRenderer|undefined, shaderFailed=false;
let elasticity:BodyElasticity|undefined,touchReaction:TouchReaction|undefined,poseEditor:PoseEditor|undefined;let contactWind=0;const elasticSettings:ElasticSettings={chest:1,hips:1,firmness:.6,damping:.37,cloth:1};
let renderer:T.WebGLRenderer, model:T.Object3D|undefined, mixer:T.AnimationMixer|undefined, painted:ReturnType<typeof paintPilot>|undefined, knees:Knees|undefined,springs:Springs|undefined;
let clips:T.AnimationClip[]=[], action:T.AnimationAction|undefined, current='Idle_Loop', basePace='Idle_Loop', targetSpeed=0, actualSpeed=0, speedFactor=1, gust=0, orbit=false, loaded=false, queuedFace='neutral', speechOn=false, jumping=0, gestureTimer=0;
let yaw=0.12,elevation=0.04,dist=4.25,targetDist=dist,view='full',centerMode=false;
const center=new T.Vector3(0,.88,0),targetCenter=center.clone(),camRight=new T.Vector3(),camUp=new T.Vector3();
const scene=new T.Scene(), camera=new T.PerspectiveCamera(28,1,.05,40);
camera.position.set(0,1,4.25);
const ambient=new T.HemisphereLight(0xffffff,0x6b7a9c,2);scene.add(ambient);
const sun=new T.DirectionalLight(0xffffff,2.2);sun.position.copy(KEY).multiplyScalar(8);scene.add(sun);
let floor=new T.Group();scene.add(floor);
const base=new T.Mesh(new T.CylinderGeometry(.67,.70,.022,96),new T.MeshStandardMaterial({color:0x263b58,metalness:.2,roughness:.55,transparent:true,opacity:.78}));base.position.y=-.018;floor.add(base);
const ring=new T.Mesh(new T.RingGeometry(.665,.669,96),new T.MeshBasicMaterial({color:0x80baff,transparent:true,opacity:.8,side:T.DoubleSide}));ring.rotation.x=-Math.PI/2;ring.position.y=-.004;floor.add(ring);
const c=document.createElement('canvas');c.width=c.height=128;const ctx=c.getContext('2d')!;const grad=ctx.createRadialGradient(64,64,2,64,64,61);grad.addColorStop(0,'rgba(0,0,0,.65)');grad.addColorStop(.45,'rgba(0,0,0,.35)');grad.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=grad;ctx.fillRect(0,0,128,128);const shadow=new T.Mesh(new T.PlaneGeometry(.85,.63),new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true,depthWrite:false}));shadow.rotation.x=-Math.PI/2;shadow.position.y=-.002;floor.add(shadow);
function bone(name:string){return model!.getObjectByName(name)!}
function chains(name:string){const names:string[]=[];model!.traverse(o=>{if(o instanceof T.Bone&&o.name.startsWith(name)&&o.name.endsWith('_0'))names.push(o.name.slice(0,-2))});return names}
function limb(a:string,b:string,r:number,tip:number):Limb{return {a:bone(a),b:bone(b),r,tip}}
function resize(){if(!renderer&&!software)return;const w=viewport.clientWidth,h=viewport.clientHeight;if(w&&h){if(renderer){const ratio=ultra?Math.min(gpuScale,Math.sqrt(520000/(w*h))):gpuScale;if(Math.abs(renderer.getPixelRatio()-ratio)>.01)renderer.setPixelRatio(ratio);renderer.setSize(w,h,false);}else software?.setSize(w,h);camera.aspect=w/h;camera.updateProjectionMatrix()}}
function setReady(){loaded=true;loading.hidden=true;status.textContent='3D '+qualityLabel+(software?' · 호환':'');document.body.classList.add('ready')}
function fail(err:any){console.error(err);$('loadProgress').textContent='3D 모델을 불러오지 못했습니다. 새로고침하거나 WebGL 지원 브라우저를 사용해 주세요.';loading.querySelector('.loader')?.remove();status.textContent='모델 연결 실패'}
function activateSoftware(){if(software)return;renderer?.domElement.remove();try{renderer?.dispose()}catch{};renderer=undefined as any;software=new SoftwareRenderer(viewport,lite,ultra);resize();if(model)software.setModel(model);if(loaded)status.textContent="3D "+qualityLabel+" · 호환";}
function setup(){
 const wardrobeData=loadWardrobe();
 try{
 try{renderer=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:'high-performance'});renderer.setPixelRatio(gpuScale);renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.NoToneMapping;renderer.setClearColor(0x000000,0);viewport.appendChild(renderer.domElement);renderer.domElement.tabIndex=0;renderer.domElement.setAttribute('aria-label','드래그하여 캐릭터 회전');renderer.debug.onShaderError=(gl,program,vs,fs)=>{console.error('Shader fallback',gl.getProgramInfoLog(program),gl.getShaderInfoLog(vs),gl.getShaderInfoLog(fs));shaderFailed=true};renderer.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();activateSoftware()});}
 catch(e){console.warn('WebGL unavailable: using CPU renderer');activateSoftware();}
 new ResizeObserver(resize).observe(viewport);resize();
 new GLTFLoader().load((globalThis as any).__PILOT_ASSETS?.['pilot.glb']||(ultra?'./pilot-ultra.glb':lite?'./pilot-lite.glb':'./pilot.glb'),async g=>{
 try{
 model=g.scene;clips=g.animations;scene.add(model);model.updateMatrixWorld(true);
 // The original source's faces, paint, cloth and hair controllers operate on the baked mesh.
 painted=paintPilot(model);const wardrobe=installOutfits(model,await wardrobeData);elasticity=new BodyElasticity(model);elasticity.setSettings(elasticSettings);software?.setModel(model);installFit(model,()=>elasticity?.refreshBase(),wardrobe.groups.Torso.top,(on)=>{wardrobe.setInspection(on);stage.classList.toggle('fitting-inspection',on);if(on){orbit=false;$('orbitToggle').classList.remove('selected');yaw=0;elevation=0;setView('bust');targetCenter.y=1.27;targetDist=1.30}else{setView('full')}resize()},(side)=>{orbit=false;$('orbitToggle').classList.remove('selected');yaw=side?Math.PI/2:0;elevation=0;setView('bust');targetCenter.y=1.27;targetDist=1.30;if(!stage.classList.contains('fitting-inspection'))stage.scrollIntoView({block:'start',behavior:'smooth'})});touchReaction=new TouchReaction(model);poseEditor=new PoseEditor(model,viewport);knees=new Knees(model);const locks=['hair7','hair8'];
 springs=new Springs(model,[
 {chains:chains('coat'),stiff:15,loose:9,damping:.50,air:1.15,inertia:.29,weight:5,limit:.19,clear:.026,open:true,inside:[limb('thigh_l','calf_l',.080,.062),limb('thigh_r','calf_r',.080,.062),limb('calf_l','foot_l',.066,.059),limb('calf_r','foot_r',.066,.059)]},
 {chains:chains('hair').filter(n=>!locks.includes(n)),stiff:17,loose:9,damping:.60,air:1.35,inertia:.32,weight:18,limit:.26,guide:{depth:[-.142,-.196,-.176,-.148]}},
 {chains:locks,stiff:25,loose:15,damping:.68,air:.78,inertia:.15,weight:6,limit:.19,lies:{on:bone('Torso') as T.Mesh,hold:[.15,.70,1,1],loose:[.014,.008,.006,.006],aside:[.030,.022,.018,.018]}}
 ],bone('spine_03'));
 mixer=new T.AnimationMixer(model);setReady();play(current,0);face(queuedFace);requestAnimationFrame(frame);
 }catch(e){fail(e)}
 },evt=>{if(evt.total) $('loadProgress').textContent='3D 모델 '+Math.round(evt.loaded/evt.total*100)+'% 불러오는 중';},fail);
 }catch(e){fail(e)}
}
function play(name:string,speed=0,once=false){current=name;targetSpeed=speed;if(!mixer)return;const clip=clips.find(c=>c.name===name);if(!clip)return;const next=mixer.clipAction(clip);if(action===next&&!once){if(!next.isRunning())next.reset().play();}else{const prev=action;next.reset().setEffectiveTimeScale(1).setEffectiveWeight(1);next.setLoop(once?T.LoopOnce:T.LoopRepeat,once?1:Infinity);next.clampWhenFinished=once;next.play();if(prev&&prev!==next)next.crossFadeFrom(prev,.22,true);action=next;} $('motionState').textContent=clipLabels[name]||name; $('velocity').textContent=String(Math.round(speed*100)/100)}
function move(name:string){if(poseEditor?.active)togglePose(false);basePace=name;gestureTimer=0;jumping=0;if(model)model.position.y=0;const speed=GAITS.find(g=>g.name===name)?.speed||0;play(name,speed);q('.motion').forEach(b=>b.classList.toggle('active',b.dataset.clip===name));q('[data-gesture]').forEach(b=>b.classList.remove('active'))}
function gesture(name:string){if(!loaded)return;if(poseEditor?.active)togglePose(false);gestureTimer=0;jumping=0;if(model)model.position.y=0;q('[data-gesture]').forEach(b=>b.classList.toggle('active',b.dataset.gesture===name));if(name==='Jump_Start'){jumping=.001;play(name,0,true);return}if(name==='Helm_Loop'){play(name,0);gestureTimer=5.8;return}play(name,0,true);gestureTimer=(clips.find(c=>c.name===name)?.duration||3)+.22}
function face(name:string){if(name!=='blink')queuedFace=name;const f=painted?.face;if(f){if(name==='blink'){f.asleep=false;f.blink()}else{f.asleep=name==='sleep';f.mood=name==='smile'?1:0;if(name!=='sleep')f.blinkNow()}}if(name!=='blink')q('[data-face]').forEach(b=>b.classList.toggle('active',b.dataset.face===name))}
function setView(name:string){view=name;const preset:Record<string,[number,number]>={full:[4.25,.88],bust:[1.98,1.35],face:[.89,1.57]};targetDist=preset[name][0];targetCenter.set(0,preset[name][1],0);q('[data-view]').forEach(b=>b.classList.toggle('selected',b.dataset.view===name))}
function reset(){centerMode=false;$('centerDot').hidden=true;$('centerToggle').classList.remove('selected');$('centerToggle').setAttribute('aria-pressed','false');updateHint();yaw=.12;elevation=.04;orbit=false;$('orbitToggle').classList.remove('selected');setView('full')}
let last=0,clock=0;const vel=new T.Vector3(),feet=new T.Vector3();
function frame(now:number){if(!loaded)return;requestAnimationFrame(frame);const ms=last?now-last:16.7;const minFrame=renderer?(ultra?29:lite?14:0):(ultra?29:lite?45:65);if(last&&ms<minFrame)return;last=now;if(!visible||document.hidden)return;const dt=Math.min(.16,ms/1000);clock+=dt;
 if(renderer&&lite){frameAverage=frameAverage*.96+Math.min(ms,100)*.04;sampleCount++;if(sampleCount>40&&now-lastAdjust>2200&&frameAverage>(ultra?43:33)&&gpuScale>1){gpuScale=Math.max(1,gpuScale-.12);resize();lastAdjust=now;frameAverage=ultra?33:25}}

 if(orbit)yaw+=dt*.35;dist=T.MathUtils.lerp(dist,targetDist,1-Math.exp(-8*dt));center.lerp(targetCenter,1-Math.exp(-10*dt)); const aspectAdjust=Math.max(1,.72/camera.aspect),d=dist*aspectAdjust;
 camera.position.set(Math.sin(yaw)*Math.cos(elevation)*d,Math.sin(elevation)*d,Math.cos(yaw)*Math.cos(elevation)*d).add(center);camera.lookAt(center);camera.updateMatrixWorld(true);
 touchReaction?.restore();if(mixer&&!poseEditor?.active){mixer.update(dt*speedFactor);if(gestureTimer>0){gestureTimer-=dt*speedFactor;if(gestureTimer<=0)move(basePace)}
 if(jumping>0){jumping+=dt*speedFactor;const t=jumping;if(model)model.position.y=t<.75?.31*Math.sin(Math.PI*t/.75):0;if(t>=.75&&current!=='Jump_Land')play('Jump_Land',0,true);if(t>1.9){jumping=0;move(basePace)}}}
 if(!poseEditor?.active)touchReaction?.update(dt);model?.updateMatrixWorld(true);knees?.update();actualSpeed+= ((poseEditor?.active?0:targetSpeed*speedFactor)-actualSpeed)*(1-Math.exp(-5*dt));vel.set(0,0,actualSpeed);
 if(model&&springs)springs.update(bone('pelvis').getWorldPosition(feet),vel,gust+contactWind,clock,dt);contactWind*=Math.exp(-8*dt);model?.updateMatrixWorld(true);elasticity?.update(dt);painted?.face.update(camera,dt);updateToon(camera);poseEditor?.update(camera);
 if(renderer){try{renderer.render(scene,camera)}catch(e){console.warn(e);shaderFailed=true}if(shaderFailed)activateSoftware()}if(!renderer&&painted)software?.render(camera,painted.face,stage.dataset.scene||"day",now);
}
const pointers=new Map<number,{x:number,y:number}>();let down={x:0,y:0},pinch=0,mid={x:0,y:0},wasMulti=false,dragged=false,poseDrag=false;
const poseBtn=$('poseToggle'),poseReset=$('poseReset'),hint=$('dragTip'),centerBtn=$('centerToggle'),centerDot=$('centerDot');
function updateHint(){hint.textContent=poseEditor?.active?'손·발의 점 또는 팔다리를 끌어 자세 변경':centerMode?'드래그로 중심 이동 · 캐릭터를 탭해 중심 선택':'터치 반응 · 드래그 회전 · 두 손가락 이동/확대'}
function togglePose(active:boolean){if(!poseEditor)return;touchReaction?.restore();poseEditor.setActive(active);poseBtn.classList.toggle('selected',active);poseBtn.setAttribute('aria-pressed',String(active));poseReset.hidden=!active;viewport.classList.toggle('posing',active);if(active){centerMode=false;centerBtn.classList.remove('selected');centerBtn.setAttribute('aria-pressed','false');orbit=false;$('orbitToggle').classList.remove('selected');setView('full')}centerDot.hidden=!centerMode;updateHint();poseEditor.update(camera)}
poseBtn.onclick=()=>togglePose(!poseEditor?.active);poseReset.onclick=()=>poseEditor?.reset();
centerBtn.onclick=()=>{if(poseEditor?.active)togglePose(false);centerMode=!centerMode;centerBtn.classList.toggle('selected',centerMode);centerBtn.setAttribute('aria-pressed',String(centerMode));centerDot.hidden=!centerMode;updateHint()};
$('centerReset').onclick=()=>{setView('full');updateHint()};
function ndc(x:number,y:number){const r=viewport.getBoundingClientRect();return new T.Vector2((x-r.left)/r.width*2-1,1-(y-r.top)/r.height*2)}
function pan(dx:number,dy:number){const scale=2*camera.position.distanceTo(center)*Math.tan(camera.fov*Math.PI/360)/Math.max(1,viewport.clientHeight);
 camRight.setFromMatrixColumn(camera.matrixWorld,0);camUp.setFromMatrixColumn(camera.matrixWorld,1);targetCenter.addScaledVector(camRight,-dx*scale).addScaledVector(camUp,dy*scale);targetCenter.x=T.MathUtils.clamp(targetCenter.x,-1.5,1.5);targetCenter.y=T.MathUtils.clamp(targetCenter.y,-.35,2.1);targetCenter.z=T.MathUtils.clamp(targetCenter.z,-1.3,1.3)}
function tap(x:number,y:number){if(!touchReaction||poseEditor?.active)return;const hit=touchReaction.hit(ndc(x,y),camera);if(!hit)return;if(centerMode){targetCenter.copy(hit.point);return}touchReaction.trigger(hit);elasticity?.touch(hit.point,hit.direction);contactWind=Math.min(.45,contactWind+.22);face('smile');painted?.face.blink();const dot=document.createElement('span');dot.className='contact-dot';const r=viewport.getBoundingClientRect();dot.style.left=(x-r.left)+'px';dot.style.top=(y-r.top)+'px';viewport.appendChild(dot);setTimeout(()=>dot.remove(),440)}
function inputStart(id:number,x:number,y:number){pointers.set(id,{x,y});if(pointers.size===1){down={x,y};wasMulti=false;dragged=false;poseDrag=poseEditor?.begin(ndc(x,y),camera)||false}else if(pointers.size===2){wasMulti=true;poseEditor?.end();poseDrag=false;const a=[...pointers.values()];pinch=Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y);mid={x:(a[0].x+a[1].x)/2,y:(a[0].y+a[1].y)/2}}orbit=false;$('orbitToggle').classList.remove('selected')}
function inputMove(id:number,x:number,y:number){const p=pointers.get(id);if(!p)return;const dx=x-p.x,dy=y-p.y;p.x=x;p.y=y;
 if(pointers.size===1){if(wasMulti)return;if(Math.hypot(x-down.x,y-down.y)>4)dragged=true;if(poseDrag){poseEditor?.move(ndc(x,y),camera);return}if(!dragged)return;if(centerMode)pan(dx,dy);else{yaw-=dx*.008;elevation=T.MathUtils.clamp(elevation+dy*.005,-1.1,1.1)}}
 else if(pointers.size===2){const a=[...pointers.values()],n=Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y),m={x:(a[0].x+a[1].x)/2,y:(a[0].y+a[1].y)/2};if(n&&pinch)targetDist=T.MathUtils.clamp(targetDist*pinch/n,.48,9);pan(m.x-mid.x,m.y-mid.y);mid=m;pinch=n}
}
function inputEnd(id:number,x:number,y:number,cancel=false){if(poseDrag){if(!cancel)poseEditor?.move(ndc(x,y),camera);poseEditor?.end();poseDrag=false}else if(!cancel&&!wasMulti&&!dragged&&pointers.size===1&&Math.hypot(x-down.x,y-down.y)<10&&loaded)tap(x,y);pointers.delete(id);pinch=0}
// Explicit touch events avoid mobile Safari's pointer-capture and scrolling
// inconsistencies. Mouse and pen retain Pointer Events without duplication.
viewport.addEventListener('touchstart',e=>{e.preventDefault();for(const t of Array.from(e.changedTouches))inputStart(t.identifier,t.clientX,t.clientY)},{passive:false});
viewport.addEventListener('touchmove',e=>{e.preventDefault();for(const t of Array.from(e.changedTouches))inputMove(t.identifier,t.clientX,t.clientY)},{passive:false});
viewport.addEventListener('touchend',e=>{e.preventDefault();for(const t of Array.from(e.changedTouches))inputEnd(t.identifier,t.clientX,t.clientY)},{passive:false});
viewport.addEventListener('touchcancel',e=>{for(const t of Array.from(e.changedTouches))inputEnd(t.identifier,t.clientX,t.clientY,true)},{passive:false});
viewport.addEventListener('pointerdown',e=>{if(e.pointerType==='touch')return;e.preventDefault();try{viewport.setPointerCapture(e.pointerId)}catch{}inputStart(e.pointerId,e.clientX,e.clientY)});
viewport.addEventListener('pointermove',e=>{if(e.pointerType!=='touch')inputMove(e.pointerId,e.clientX,e.clientY)});
viewport.addEventListener('pointerup',e=>{if(e.pointerType!=='touch')inputEnd(e.pointerId,e.clientX,e.clientY)});
viewport.addEventListener('pointercancel',e=>{if(e.pointerType!=='touch')inputEnd(e.pointerId,e.clientX,e.clientY,true)});
viewport.addEventListener('wheel',e=>{e.preventDefault();if(e.shiftKey||centerMode)pan(e.deltaX,e.deltaY);else targetDist=T.MathUtils.clamp(targetDist*Math.exp(e.deltaY*.001),.48,9)},{passive:false});
q('.motion').forEach(b=>b.onclick=()=>move(b.dataset.clip!));q('[data-gesture]').forEach(b=>b.onclick=()=>gesture(b.dataset.gesture!));q('[data-face]').forEach(b=>b.onclick=()=>face(b.dataset.face!));q('[data-view]').forEach(b=>b.onclick=()=>setView(b.dataset.view!));$('resetView').onclick=reset;
$('orbitToggle').onclick=()=>{orbit=!orbit;$('orbitToggle').classList.toggle('selected',orbit)};
$<HTMLInputElement>('wind').oninput=e=>{const n=Number((e.target as HTMLInputElement).value);gust=n*.008;$('windValue').textContent=n+'%'};
for(const [key,id] of [['chest','chestBounce'],['hips','hipBounce'],['firmness','elasticFirmness'],['damping','elasticDamping'],['cloth','clothFollow']] as const){const input=$<HTMLInputElement>(id);if(input){input.oninput=()=>{const v=Number(input.value);elasticSettings[key]=v/100;$(id+'Value').textContent=v+'%';elasticity?.setSettings({[key]:v/100})}}}
$<HTMLInputElement>('rate').oninput=e=>{speedFactor=Number((e.target as HTMLInputElement).value)/100;$('rateValue').textContent=speedFactor.toFixed(2).replace(/0$/,'')+'×'};
document.addEventListener('keydown',e=>{if((e.target as HTMLElement)?.tagName?.match(/INPUT|TEXTAREA|BUTTON/))return;let i=paces.indexOf(basePace);if(e.key==='ArrowRight'){move(paces[(i+1)%paces.length]);e.preventDefault()}if(e.key==='ArrowLeft'){move(paces[(i+paces.length-1)%paces.length]);e.preventDefault()}if(e.code==='Space'&&loaded){gesture('Jump_Start');e.preventDefault()}});
q('[data-scene]').forEach(b=>b.onclick=()=>{const n=b.dataset.scene!;stage.dataset.scene=n;q('[data-scene]').forEach(x=>x.classList.toggle('active',x===b));const sets:Record<string,[number,number,number,number]>={night:[0x7799cd,0xb0c9fa,0x263b58,0x80baff],day:[0xffffff,0xffffff,0x788a9c,0xdbe8f7],sunset:[0xffd1c5,0xb7a2cf,0x563c57,0xffb4b4]};const [air,dusk,baseColor,ringColor]=sets[n];light.uAir.value.set(air).lerp(new T.Color(0xffffff),.62);light.uDusk.value.set(dusk).lerp(new T.Color(0xffffff),.4);base.material.color.set(baseColor);ring.material.color.set(ringColor)});
let bubbleTimer=0;const chat=$('chat');
function showSpeech(text:string){const b=$('speechBubble');b.textContent=text;b.hidden=false;clearTimeout(bubbleTimer);bubbleTimer=window.setTimeout(()=>b.hidden=true,4300)}
function say(text:string){append('pilot',text);showSpeech(text);if(speechOn&&'speechSynthesis' in window){window.speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang='ko-KR';u.rate=.99;u.pitch=1.13;const voice=window.speechSynthesis.getVoices().find(v=>v.lang.startsWith('ko'));if(voice)u.voice=voice;window.speechSynthesis.speak(u)}}
function append(who:string,text:string){const msg=document.createElement('div');msg.className='msg '+who;if(who==='pilot'){const avatar=document.createElement('div');avatar.className='mini';avatar.textContent='AP';msg.appendChild(avatar)}const bubble=document.createElement('div');bubble.className='bubble';bubble.textContent=text;msg.appendChild(bubble);chat.appendChild(msg);chat.scrollTop=chat.scrollHeight}
function reply(text:string){const t=text.toLowerCase().replace(/\s/g,''); if(/안녕|hello|hi[!?.]*$/.test(t)){face('smile');return '안녕! 만나서 반가워. 같이 움직임을 확인해 볼까?'}
 if(/일어나|눈떠|wake/.test(t)){face('neutral');return '눈 떴어. 다시 준비됐어.'}if(/눈감|자라|잠|sleep/.test(t)){face('sleep');return '잠깐 눈을 감을게.'}
 if(/웃|미소|smile/.test(t)){face('smile');return '이렇게? 기분이 조금 좋아진 것 같아.'}if(/깜빡|blink/.test(t)){face('blink');return '이렇게 눈을 깜빡이면 되지?'}
 if(/멈춰|정지|가만|stop|대기/.test(t)){move('Idle_Loop');return '알았어. 여기서 잠시 기다릴게.'}
 if(/전력|질주|sprint/.test(t)){move('Sprint_Loop');return '최대 속도로 가볼게!'}if(/달리|뛰어|run/.test(t)){move('Run_Loop');return '좋아, 달려볼게.'}
 if(/조깅|jog/.test(t)){move('Jog_Loop');return '가볍게 조깅할게.'}if(/산책|stroll/.test(t)){move('Stroll_Loop');return '천천히 산책해 보자.'}
 if(/걷|걸어|walk/.test(t)){move('Walk_Loop');return '좋아. 보행 동작을 보여줄게.'}
 if(/점프|jump/.test(t)){gesture('Jump_Start');return '하나, 둘! 점프!'}if(/뒤돌|돌아봐|look/.test(t)){gesture('Idle_Look');return '뒤를 확인해 볼게.'}if(/장갑/.test(t)){gesture('Idle_Glove');return '장갑 상태를 확인할게.'}
 if(/조종|helm/.test(t)){gesture('Helm_Loop');return '조종석에 있는 것처럼 움직여 볼게.'}if(/얼굴|가까이|확대|close/.test(t)){setView('face');return '가까이에서 봐도 괜찮아.'}
 if(/전신|멀리/.test(t)){setView('full');return '전신이 보이도록 할게.'}if(/고마워|thanks/.test(t)){face('smile');return '나도 고마워. 또 함께하자!'}
 if(/이름|누구|소개/.test(t))return '나는 PILOT이야. 코드로 만들어진 3D 캐릭터야. 움직임과 표정으로 대답할 수 있어.';
 return '그 말은 아직 잘 모르겠어. “웃어줘”, “걸어봐”, “점프해”, “얼굴 보여줘” 같은 말에는 반응할 수 있어.'}
function submit(text:string){text=text.trim();if(!text)return;append('user',text);const r=reply(text);setTimeout(()=>say(r),220)}
$('chatForm').addEventListener('submit',e=>{e.preventDefault();const input=$<HTMLInputElement>('chatInput');submit(input.value);input.value='';input.focus()});q('[data-prompt]').forEach(b=>b.onclick=()=>submit(b.dataset.prompt!));
function initial(){chat.replaceChildren();append('pilot','안녕, 나는 파일럿이야. 움직임이나 표정을 요청해 줘!');append('pilot','드래그해서 내 모습을 돌려보거나 아래 버튼으로 직접 조작할 수도 있어.')}
$('clearChat').onclick=()=>{window.speechSynthesis?.cancel();initial();$('speechBubble').hidden=true};
$('soundToggle').onclick=()=>{if(!('speechSynthesis' in window)){alert('이 브라우저에서는 음성 읽기가 지원되지 않습니다.');return}speechOn=!speechOn;if(!speechOn)window.speechSynthesis.cancel();$('soundToggle').classList.toggle('active',speechOn);$('soundToggle').querySelector('.btn-text')!.textContent=speechOn?'음성 ON':'음성 OFF';$('soundIcon').textContent=speechOn?'♪':'♩';$('soundToggle').setAttribute('aria-pressed',String(speechOn))};
initial();q('[data-scene="day"]')[0]?.click();setup();
