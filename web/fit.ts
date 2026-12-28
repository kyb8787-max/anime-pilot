import * as T from 'three';
import type {Point} from './recognize';
import {bustDefaults,bustLabels,bustRanges,bustPresets,makeBustDisplacement,buildBustReference,bustSection,type BustKey} from './bust-shape';
type Mode='face'|'body'|'all';
const groups=[
 {name:'얼굴 윤곽',mode:'face',keys:{faceWidth:'얼굴 폭',faceLength:'얼굴 길이',forehead:'이마 폭',cheek:'광대 폭',jaw:'턱 폭',chin:'턱 길이'}},
 {name:'눈 · 코 · 입',mode:'face',keys:{eyeSpacing:'눈 사이 간격',eyeWidth:'눈 가로',eyeHeight:'눈 세로',eyeLift:'눈 높이',noseWidth:'코 폭',noseLength:'코 길이',mouthWidth:'입 폭',mouthLift:'입 높이'}},
 {name:'골격 · 몸통',mode:'body',keys:{height:'키',shoulder:'어깨 폭',neckWidth:'목 굵기',chestWidth:'가슴 폭',chestDepth:'가슴 두께',waist:'허리 폭',waistDepth:'허리 두께',hip:'골반 폭',hipDepth:'골반 두께'}},
 {name:'팔 · 다리',mode:'body',keys:{upperArm:'위팔 굵기',forearm:'아래팔 굵기',wrist:'손목 굵기',thigh:'허벅지 굵기',calf:'종아리 굵기',ankle:'발목 굵기'}}
] as const;
type Key=BustKey|keyof typeof groups[0]['keys']|keyof typeof groups[1]['keys']|keyof typeof groups[2]['keys']|keyof typeof groups[3]['keys'];
type Params=Record<Key,number>;
const defaults={...Object.fromEntries(groups.flatMap(g=>Object.keys(g.keys).map(k=>[k,1]))),...bustDefaults} as Params;
const points:Record<string,string>={top:'이마 중앙',chin:'턱끝',cheekL:'사진 왼쪽 볼',cheekR:'사진 오른쪽 볼',shoulderL:'사진 왼쪽 어깨',shoulderR:'사진 오른쪽 어깨',waistL:'사진 왼쪽 허리',waistR:'사진 오른쪽 허리',hipL:'사진 왼쪽 골반',hipR:'사진 오른쪽 골반',floor:'발끝 높이'};
const facePoints=['top','chin','cheekL','cheekR'],bodyPoints=['top','shoulderL','shoulderR','waistL','waistR','hipL','hipR','floor'];
const faceOutline=[10,338,297,332,284,251,389,356,454,323,361,288,397,365,379,378,400,377,152,148,176,149,150,136,172,58,132,93,234,127,162,21,54,103,67,109,10];
const poseLines=[[11,12],[11,13],[13,15],[12,14],[14,16],[11,23],[12,24],[23,24],[23,25],[25,27],[24,26],[26,28],[27,31],[28,32]];
const clamp=(x:number,a=.70,b=1.30)=>Math.max(a,Math.min(b,x));
const smooth=(x:number,a:number,b:number)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)};
const band=(y:number,a:number,b:number,c:number,d:number)=>smooth(y,a,b)*(1-smooth(y,c,d));
const blend=(a:number,b:number,t:number)=>a+(b-a)*t;
const ranges=(k:Key)=>k in bustRanges?bustRanges[k as BustKey]:k==='height'?[85,120]:['eyeLift','mouthLift'].includes(k)?[80,120]:['eyeWidth','eyeHeight','noseWidth','noseLength','mouthWidth','eyeSpacing'].includes(k)?[70,130]:[70,135];
type SavedMesh={mesh:T.SkinnedMesh,p:Float32Array,n:Float32Array,u:Float32Array,name:string,limb:Uint8Array,strength:Float32Array,radial:Float32Array};
const limbKeys:Key[]=['upperArm','forearm','wrist','thigh','calf','ankle'];
function prepare(mesh:T.SkinnedMesh):SavedMesh{
 const a=mesh.geometry.attributes,p=new Float32Array(a.position.array as Float32Array),n=new Float32Array(a.normal.array as Float32Array),u=new Float32Array(a.uv.array as Float32Array),limb=new Uint8Array(a.position.count),strength=new Float32Array(a.position.count),radial=new Float32Array(p.length);
 const bones=mesh.skeleton.bones, origins=bones.map((b,i)=>new T.Vector3().setFromMatrixPosition(mesh.skeleton.boneInverses[i].clone().invert()));
 const axes=new Map<number,{id:number,a:T.Vector3,d:T.Vector3}>();
 const segs=[['upperarm','lowerarm',0],['lowerarm','hand',1],['hand','middle_01',2],['thigh','calf',3],['calf','foot',4],['foot','ball',5]] as const;
 for(const side of ['l','r'])for(const [start,end,id] of segs){const j=bones.findIndex(b=>b.name===start+'_'+side),k=bones.findIndex(b=>b.name===end+'_'+side);if(j>=0&&k>=0)axes.set(j,{id,a:origins[j],d:origins[k].clone().sub(origins[j]).normalize()})}
 const joint=a.skinIndex.array as Uint16Array,weights=a.skinWeight.array as Float32Array;
 for(let v=0;v<a.position.count;v++){let winner=-1,w=0,total=0;for(let j=0;j<4;j++){const b=joint[v*4+j],q=weights[v*4+j];if(axes.has(b)){total+=q;if(q>w){w=q;winner=b}}}if(winner<0)continue;const s=axes.get(winner)!,i=v*3;const x=p[i]-s.a.x,y=p[i+1]-s.a.y,z=p[i+2]-s.a.z,d=x*s.d.x+y*s.d.y+z*s.d.z;limb[v]=s.id+1;strength[v]=Math.min(1,total);radial[i]=x-d*s.d.x;radial[i+1]=y-d*s.d.y;radial[i+2]=z-d*s.d.z}
 return {mesh,p,n,u,name:mesh.name,limb,strength,radial};
}
export function installFit(root:T.Object3D,onShape?:()=>void,topIndices?:Uint32Array,onInspect?:(enabled:boolean)=>void,onView?:(side:boolean)=>void){
 const host=document.getElementById('photoFit');if(!host)return;
 const top=root.getObjectByName('Torso') as T.SkinnedMesh;const bustReference=topIndices?buildBustReference(top.geometry,topIndices):undefined;
 const saved:SavedMesh[]=[];root.traverse(o=>{if(o instanceof T.SkinnedMesh&&!o.name.includes('outline'))saved.push(prepare(o))});
 let mode:Mode='face',data:Params={...defaults},img:HTMLImageElement|undefined,marks:Record<string,Point>={},chosen='',objectURL='',bounds={x:0,y:0,w:1,h:1},faceMarks:Point[]|undefined,poseMarks:Point[]|undefined,manual=false,generation=0,shapePending=false;
 host.innerHTML=`<div class="section-heading"><div><h2>사진 피팅</h2><p>얼굴과 체형을 독립적으로 조정합니다.</p></div><button type="button" id="fitReset" class="fit-small">초기화</button></div>
 <details class="fit-group bust-group" open><summary>가슴 형태 조절</summary><div class="fit-group-content" id="bustControls"></div></details>
 <div class="fit-modes" role="group" aria-label="피팅 범위"><button data-fitmode="face" class="active">얼굴만</button><button data-fitmode="body">몸만</button><button data-fitmode="all">전체</button></div>
 <label class="fit-upload"><input type="file" accept="image/*" id="fitPhoto"><span>＋ 기준 사진 선택</span></label><p class="fit-info">정면 사진 권장 · 사진 자체는 기기 밖으로 전송하지 않습니다.</p>
 <p class="fit-info fit-status" id="fitStatus" role="status">사진을 선택하면 자동으로 얼굴과 체형을 분석합니다.</p>
 <div class="fit-image-wrap" id="fitImageWrap" hidden><canvas id="fitPhotoCanvas" width="480" height="360" aria-label="사진 인식 기준점 표시"></canvas><div class="fit-instructions"><span id="fitStep"></span><button type="button" id="fitUndo" class="fit-small" hidden>이전 점</button></div><div class="fit-actions"><button type="button" id="fitAuto">자동 인식</button><button type="button" id="fitManual">수동 지정</button><button type="button" id="fitClear">사진 지우기</button></div><div class="fit-actions" id="fitManualActions" hidden><button type="button" id="fitApply" disabled>수동 비율 적용</button></div></div>
 <div id="fitSliders" class="fit-sliders"></div><details class="fit-group"><summary>GNM 모델 연동 (고급)</summary><p class="fit-info">Google GNM에서 내보낸 중립 자세의 기준 OBJ와 조정된 OBJ를 선택하면 두 메시의 비율 차이를 캐릭터에 옮깁니다. GNM 형상 계산은 외부에서 수행합니다.</p><div class="gnm-inputs"><label>기준 OBJ <input type="file" id="gnmBase" accept=".obj"></label><label>조정 OBJ <input type="file" id="gnmShape" accept=".obj"></label><button id="gnmApply" type="button">GNM 비율 적용</button></div><p class="fit-info">동일 토폴로지, Y축 위, 같은 단위, 정면 중립 자세 권장. <a href="https://google.github.io/GNM/" target="_blank" rel="noopener">Google GNM 원본</a></p></details>
 <p class="fit-info">사진은 캐릭터의 형태와 비율을 추정하며, 실제 피부·헤어·3D 신체 깊이를 그대로 복원하지는 않습니다.</p>`;
 const $=<E extends HTMLElement=HTMLElement>(id:string)=>document.getElementById(id) as E;
 const canvas=$<HTMLCanvasElement>('fitPhotoCanvas'),ctx=canvas.getContext('2d')!,file=$<HTMLInputElement>('fitPhoto'),wrap=$('fitImageWrap'),step=$('fitStep'),apply=$<HTMLButtonElement>('fitApply'),status=$('fitStatus'),sliders=$('fitSliders'),auto=$<HTMLButtonElement>('fitAuto');
 const keys=()=>mode==='face'?facePoints:mode==='body'?bodyPoints:[...facePoints,...bodyPoints.filter(k=>!facePoints.includes(k))];
 function shape(){
  shapePending=false;root.scale.y=data.height;const H=data.height,bustWarp=makeBustDisplacement(data,bustPresetId,bustReference);
  for(const {mesh,p,n,u,name,limb,strength,radial} of saved){const pos=mesh.geometry.attributes.position,normal=mesh.geometry.attributes.normal,uv=mesh.geometry.attributes.uv,pa=pos.array as Float32Array,na=normal.array as Float32Array,ua=uv.array as Float32Array;
   const headMesh=name==='Face'||name==='Hair',bustMesh=name==='Torso'||name==='Mannequin'||name.startsWith('Shirt ')||name.startsWith('Coat');
   for(let i=0,v=0;i<p.length;i+=3,v++){const x=p[i],y=p[i+1],z=p[i+2];let sx=1,sy=1,sz=1,ny=y,dx=0,dy=0,dz=0;
    if(headMesh){const head=smooth(y,1.38,1.46),lower=band(y,1.38,1.43,1.475,1.52),cheek=band(y,1.425,1.48,1.515,1.56),forehead=band(y,1.49,1.56,1.63,1.76),chin=band(y,1.38,1.42,1.44,1.48);sx=blend(1,data.faceWidth,head)*blend(1,data.jaw,lower)*blend(1,data.cheek,cheek)*blend(1,data.forehead,forehead);sy=blend(1,data.faceLength/H,head);ny=1.443+(y-1.443)*sy+(y-1.47)*(data.chin-1)*chin;}
    else {const arm=limb[v]>0&&limb[v]<4?strength[v]:0,leg=limb[v]>=4?strength[v]:0,waist=band(y,.88,1.04,1.12,1.24),hip=band(y,.68,.90,.98,1.09),shoulder=band(y,1.12,1.29,1.37,1.45),neck=band(y,1.30,1.37,1.42,1.47),chest=band(y,1.06,1.20,1.31,1.40);
      const body=1-Math.max(arm,leg)*.85;
      sx=1+body*((data.waist-1)*waist+(data.hip-1)*hip+(data.shoulder-1)*shoulder*.82+(data.chestWidth-1)*chest*.75+(data.neckWidth-1)*neck);
      sz=1+body*((data.waistDepth-1)*waist+(data.hipDepth-1)*hip+(data.chestDepth-1)*chest+(data.neckWidth-1)*neck);
      if(arm)dx+=Math.sign(x)*(data.shoulder-1)*.105*arm;
      if(limb[v]){const a=(data[limbKeys[limb[v]-1]]-1)*strength[v];dx+=radial[i]*a;dy+=radial[i+1]*a;dz+=radial[i+2]*a;}
      sx=clamp(sx,.45,1.65);sz=clamp(sz,.5,1.6);
    }
    let nx=n[i]/sx,nn=n[i+1]/sy,nz=n[i+2]/sz;
    if(bustWarp&&bustMesh&&y>1.135&&y<1.405&&Math.abs(x)<.158&&z>.005){
      // Transform normals by inverse transpose of the local depth-warp Jacobian.
      // A shared spatial field keeps the shirt and outer layers in register.
      const h=.0005,w=bustWarp(x,y,z),gx=(bustWarp(x+h,y,z)-bustWarp(x-h,y,z))/(2*h),gy=(bustWarp(x,y+h,z)-bustWarp(x,y-h,z))/(2*h),gz=(bustWarp(x,y,z+h)-bustWarp(x,y,z-h))/(2*h);
      dz+=w*sz;nz/=Math.max(.25,1+gz);nx-=gx*nz*sz/sx;nn-=gy*nz*sz/sy;
    }
    pa[i]=x*sx+dx;pa[i+1]=ny+dy;pa[i+2]=z*sz+dz;
    const l=Math.hypot(nx,nn,nz)||1;na[i]=nx/l;na[i+1]=nn/l;na[i+2]=nz/l;
   }
   if(name==='Face'){for(let i=0;i<u.length;i+=2){const x=u[i],y=u[i+1];let nx=x,ny=y;if(Math.abs(x)<95&&y>1415&&y<1550){const a=Math.abs(x),sign=Math.sign(x),ex=36.8*data.eyeSpacing,ey=1489.2+(data.eyeLift-1)*36,w=band(a,3,14,57,76)*(1-smooth(Math.abs(y-ey),23,38));nx=blend(nx,sign*(36.8+(a-ex)/data.eyeWidth),w);ny=blend(ny,1489.2+(y-ey)/data.eyeHeight,w);
      const nose=(1-smooth(a,9,24))*(1-smooth(Math.abs(y-1462),8,22));nx=blend(nx,x/data.noseWidth,nose);ny=blend(ny,1462+(y-1462)/data.noseLength,nose);
      const my=1434+(data.mouthLift-1)*25,mouth=(1-smooth(a,13,28))*(1-smooth(Math.abs(y-my),5,15));nx=blend(nx,x/data.mouthWidth,mouth);ny=blend(ny,y-my+1434,mouth);}
      ua[i]=nx;ua[i+1]=ny;}uv.needsUpdate=true}
   pos.needsUpdate=true;normal.needsUpdate=true;
  }root.updateMatrixWorld(true);onShape?.()
 }
 function queueShape(){if(!shapePending){shapePending=true;requestAnimationFrame(shape)}}
 let bustPresetId='original',inspecting=false;
 const bustHost=$('bustControls');
 function drawSections(){
  const draw=(id:string,axis:'horizontal'|'vertical')=>{const points=bustSection(bustPresetId,data,axis),base=bustSection('original',bustDefaults,axis),line=(p:number[][])=>p.map(([t,z])=>[8+(t+1)*61,67-z*570].join(',')).join(' ');
   $(id).innerHTML='<svg viewBox="0 0 138 77" role="img" aria-label="'+(axis==='vertical'?'측면 세로 단면':'가로 단면')+'"><path d="M8 67H130" stroke="#66768c" stroke-width="1" fill="none"/><polyline points="'+line(base)+'" fill="none" stroke="#8492a5" stroke-dasharray="3 3" stroke-width="1.4"/><polyline points="'+line(points)+'" fill="none" stroke="#8fcfff" stroke-width="2.2"/></svg>';
  };draw('bustVertical','vertical');draw('bustHorizontal','horizontal');
 }
 function showBust(){
  const preset=bustPresets.find(p=>p.id===bustPresetId)||bustPresets[0];
  bustHost.innerHTML='<label class="bust-preset"><span>형태 유형</span><select id="bustPreset" aria-label="가슴 형태 프리셋">'+bustPresets.map(p=>'<option value="'+p.id+'">'+p.label+'</option>').join('')+'</select></label><p class="fit-info">'+preset.description+'</p><div class="bust-preview"><div><span>세로 단면</span><div id="bustVertical"></div></div><div><span>가로 단면</span><div id="bustHorizontal"></div></div></div><p class="fit-info">실선: 선택형 · 점선: 원본 기준 곡선 (개념도)</p><div class="bust-review"><button type="button" id="bustInspect" aria-pressed="'+inspecting+'">'+(inspecting?'검토 모드 끄기':'피팅복으로 검토')+'</button><button type="button" id="bustFront">정면</button><button type="button" id="bustSide">측면</button></div><div class="fit-sliders bust-sliders" id="bustSliders"></div><button type="button" id="bustReset" class="fit-small">가슴 형태만 초기화</button><p class="fit-info">곡면 안정화 적용 · 슬라이더는 선택 유형 안에서 조정합니다. <a href="https://society.kisti.re.kr/sv/SV_svpsbs03V.do?cn1=JAKO201630765903147&amp;method=download" target="_blank" rel="noopener">연구 참고</a></p>';
  const select=$<HTMLSelectElement>('bustPreset');select.value=bustPresetId;
  select.onchange=()=>{const p=bustPresets.find(p=>p.id===select.value);if(!p)return;bustPresetId=p.id;Object.assign(data,p.params);queueShape();showBust()};
  $('bustInspect').onclick=()=>{inspecting=!inspecting;onInspect?.(inspecting);showBust()};
  $('bustFront').onclick=()=>onView?.(false);$('bustSide').onclick=()=>onView?.(true);
  for(const [key,name] of Object.entries(bustLabels) as [BustKey,string][]){const label=document.createElement('label'),caption=document.createElement('span'),num=document.createElement('b'),input=document.createElement('input'),[min,max]=bustRanges[key];caption.textContent=name;num.textContent=Math.round(data[key]*100)+'%';input.type='range';input.min=String(min);input.max=String(max);input.step='1';input.value=String(Math.round(data[key]*100));input.setAttribute('aria-label',name);input.oninput=()=>{data[key]=Number(input.value)/100;num.textContent=input.value+'%';queueShape();drawSections()};label.append(caption,input,num);$('bustSliders').append(label)}
  $('bustReset').onclick=()=>{Object.assign(data,bustDefaults);bustPresetId='original';queueShape();showBust()};
  drawSections();
 }
 function showSliders(){const open=new Set([...sliders.querySelectorAll('details[open]')].map(x=>x.getAttribute('data-group')));sliders.replaceChildren();const visible=groups.filter(g=>mode==='all'||mode===g.mode);for(const [i,g] of visible.entries()){const details=document.createElement('details'),summary=document.createElement('summary'),content=document.createElement('div');details.className='fit-group';details.dataset.group=g.name;details.open=open.has(g.name)||(!open.size&&i===0);summary.textContent=g.name;content.className='fit-group-content';for(const [key,name] of Object.entries(g.keys) as [Key,string][]){const label=document.createElement('label'),caption=document.createElement('span'),num=document.createElement('b'),input=document.createElement('input'),[min,max]=ranges(key);caption.textContent=name;num.textContent=Math.round(data[key]*100)+'%';input.type='range';input.min=String(min);input.max=String(max);input.step='1';input.value=String(Math.round(data[key]*100));input.setAttribute('aria-label',name);input.oninput=()=>{data[key]=Number(input.value)/100;num.textContent=input.value+'%';queueShape();status.textContent='3D 캐릭터에 적용 중 · 원본 움직임 유지'};label.append(caption,input,num);content.append(label)}details.append(summary,content);sliders.append(details)}}
 const line=(a:Point,b:Point)=>Math.hypot((a.x-b.x)*bounds.w,(a.y-b.y)*bounds.h);
 const mid=(a:Point,b:Point)=>({x:(a.x+b.x)/2,y:(a.y+b.y)/2});
 function calcFace(f:Point[]){const width=line(f[234],f[454]),height=line(f[10],f[152]);if(width<10||height<10)return false;const ratio=width/height,change=clamp(Math.sqrt(ratio/.78)),set=(k:Key,r:number,base:number,str=.75)=>{const [a,b]=ranges(k);data[k]=clamp(1+(r/base-1)*str,a/100,b/100)};
  data.faceWidth=change;data.faceLength=clamp(1/change);set('jaw',line(f[172],f[397])/width,.70);set('forehead',line(f[127],f[356])/width,.92);set('cheek',line(f[93],f[323])/width,.92);set('chin',line(f[17],f[152])/height,.17);
  const ew=(line(f[33],f[133])+line(f[263],f[362]))/2,eh=(line(f[159],f[145])+line(f[386],f[374]))/2;
  set('eyeWidth',ew/width,.22,.65);set('eyeHeight',eh/Math.max(1,ew),.35,.45);set('eyeSpacing',line(mid(f[33],f[133]),mid(f[263],f[362]))/width,.45);set('eyeLift',line(mid(f[33],f[263]),f[10])/height,.43,-.5);
  set('noseWidth',line(f[98],f[327])/width,.25);set('noseLength',line(f[168],f[1])/height,.27);set('mouthWidth',line(f[61],f[291])/width,.33);set('mouthLift',line(f[13],f[152])/height,.19,.55);return true
 }
 function calcPose(p:Point[]){const seen=(...ids:number[])=>ids.every(i=>p[i]&&(p[i].visibility??1)>.5&&p[i].y>=0&&p[i].y<=1);if(!seen(11,12,23,24))return false;const sh=mid(p[11],p[12]),hip=mid(p[23],p[24]),torso=line(sh,hip),sw=line(p[11],p[12]),hw=line(p[23],p[24]);if(torso<12||sw<10||hw<10)return false;
  data.shoulder=clamp(1+(sw/torso/.91-1)*.45);data.hip=clamp(1+(hw/sw/.77-1)*.65);
  if(seen(27,28)&&faceMarks){const full=line(faceMarks[10],mid(p[27],p[28])),head=line(faceMarks[10],faceMarks[152]);if(full>50&&head>10)data.height=clamp((full/head)/6.65,.85,1.2)}
  return true
 }
 function draw(){if(!img)return;const ratio=img.naturalWidth/img.naturalHeight;canvas.width=480;canvas.height=Math.round(clamp(480/ratio,240,580));const scale=Math.min(canvas.width/img.naturalWidth,canvas.height/img.naturalHeight),w=img.naturalWidth*scale,h=img.naturalHeight*scale,x=(canvas.width-w)/2,y=(canvas.height-h)/2;bounds={x,y,w,h};ctx.fillStyle='#111827';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(img,x,y,w,h);
  const drawLine=(a:Point,b:Point,color='#84e9ff')=>{ctx.strokeStyle=color;ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(x+a.x*w,y+a.y*h);ctx.lineTo(x+b.x*w,y+b.y*h);ctx.stroke()};
  if(!manual){if(faceMarks){const f=faceMarks;ctx.fillStyle='#74e6efcc';for(const p of f){ctx.beginPath();ctx.arc(x+p.x*w,y+p.y*h,1.05,0,Math.PI*2);ctx.fill()}for(let i=1;i<faceOutline.length;i++)drawLine(f[faceOutline[i-1]],f[faceOutline[i]])}
   if(poseMarks){const p=poseMarks;for(const [a,b] of poseLines){if((p[a].visibility??1)>.5&&(p[b].visibility??1)>.5)drawLine(p[a],p[b],'#f9ec94')}ctx.fillStyle='#f9ec94';for(const m of p.filter(m=>(m.visibility??1)>.5)){ctx.beginPath();ctx.arc(x+m.x*w,y+m.y*h,3,0,Math.PI*2);ctx.fill()}}
   step.textContent=[faceMarks?'얼굴 기준점 '+faceMarks.length+'개':'',poseMarks?'신체 기준점 '+poseMarks.length+'개':''].filter(Boolean).join(' · ')||'자동 인식 결과 대기';return;}
  for(const [a,b] of [['cheekL','cheekR'],['shoulderL','shoulderR'],['waistL','waistR'],['hipL','hipR'],['top','chin'],['top','floor']])if(marks[a]&&marks[b]&&keys().includes(a)&&keys().includes(b))drawLine(marks[a],marks[b]);
  const active=keys();for(let i=0;i<active.length;i++){const m=marks[active[i]];if(!m)continue;ctx.beginPath();ctx.arc(x+m.x*w,y+m.y*h,7,0,Math.PI*2);ctx.fillStyle='#60a5fa';ctx.fill();ctx.strokeStyle='#fff';ctx.stroke();ctx.font='bold 12px sans-serif';ctx.textAlign='center';ctx.fillStyle='#101827';ctx.fillText(String(i+1),x+m.x*w,y+m.y*h+4)}
  chosen=active.find(k=>!marks[k])||'';const count=active.filter(k=>marks[k]).length;step.textContent=chosen?`${count+1}/${active.length} · ${points[chosen]} 위치를 터치하세요`:`${count}/${active.length} 완료 · 사진 비율 적용`;apply.disabled=!!chosen;
 }
 function manualMode(on:boolean){manual=on;$('fitUndo').hidden=!on;$('fitManualActions').hidden=!on;draw()}
 async function recognize(){if(!img)return;const token=++generation,image=img,requested=mode;faceMarks=undefined;poseMarks=undefined;manualMode(false);auto.disabled=true;status.textContent='AI 인식 모델을 불러오는 중… 처음에는 시간이 걸릴 수 있어요.';let successes:string[]=[],errors:string[]=[],lib:typeof import('./recognize')|undefined;
  // Let the status paint before the synchronous single-photo inference.
  const pause=()=>new Promise(r=>setTimeout(r,30));
  try{lib=await import('./recognize')}catch(e){console.error(e);errors.push('인식 엔진을 불러오지 못했습니다.')}
  if(lib&&requested!=='body'){try{status.textContent='얼굴 기준점을 찾는 중…';await pause();const f=await lib.detectFace(image);if(token!==generation)return;if(f){faceMarks=f;if(calcFace(f))successes.push('얼굴 '+f.length+'개 기준점')}else errors.push('얼굴을 찾지 못했습니다.')}catch(e){console.error(e);errors.push('얼굴 인식 모델 연결 실패')}}
  if(lib&&requested!=='face'&&token===generation){try{status.textContent='신체 관절을 찾는 중…';await pause();const p=await lib.detectBody(image);if(token!==generation)return;if(p){poseMarks=p;if(calcPose(p))successes.push('신체 비율')}else errors.push('신체를 찾지 못했습니다.')}catch(e){console.error(e);errors.push('신체 인식 모델 연결 실패')}}
  if(token!==generation)return;auto.disabled=false;draw();if(successes.length){queueShape();showSliders();status.textContent=successes.join(' · ')+' 적용 완료. '+(errors.length?errors.join(' · '):'슬라이더로 미세 조정하세요.')}else{status.textContent=errors.join(' · ')+' 정면 사진으로 다시 시도하거나 수동 지정을 사용하세요.';}
 }
 file.onchange=()=>{const f=file.files?.[0];if(!f)return;generation++;if(objectURL)URL.revokeObjectURL(objectURL);objectURL=URL.createObjectURL(f);const image=new Image(),token=generation;image.onload=()=>{if(token!==generation)return;img=image;marks={};wrap.hidden=false;draw();void recognize()};image.onerror=()=>{status.textContent='이 사진을 읽을 수 없습니다. JPG 또는 PNG로 선택해 주세요.'};image.src=objectURL;file.value=''};
 auto.onclick=()=>void recognize();$('fitManual').onclick=()=>{generation++;auto.disabled=false;marks={};manualMode(true);status.textContent='사진 위의 기준점을 순서대로 지정하세요.'};
 canvas.addEventListener('pointerup',event=>{if(!img||!manual)return;const rect=canvas.getBoundingClientRect(),x=(event.clientX-rect.left)*canvas.width/rect.width,y=(event.clientY-rect.top)*canvas.height/rect.height;if(x<bounds.x||x>bounds.x+bounds.w||y<bounds.y||y>bounds.y+bounds.h)return;const p={x:(x-bounds.x)/bounds.w,y:(y-bounds.y)/bounds.h};if(chosen)marks[chosen]=p;else{let near='',best=100;for(const k of keys()){const m=marks[k];if(m){const d=line(m,p);if(d<best){near=k;best=d}}}if(near&&best<45)marks[near]=p}draw()});
 const ml=(a:string,b:string)=>line(marks[a],marks[b]);
 apply.onclick=()=>{if(apply.disabled)return;const head=mode==='body'?0:ml('top','chin'),full=mode==='face'?0:ml('top','floor');if((mode!=='body'&&head<15)||(mode!=='face'&&full<30)){status.textContent='기준점 간 거리가 너무 짧습니다. 다시 지정해 주세요.';return}
  if(mode!=='body'){const c=clamp(Math.sqrt(ml('cheekL','cheekR')/head/.78));data.faceWidth=c;data.faceLength=clamp(1/c)}
  if(mode!=='face'){data.shoulder=clamp(ml('shoulderL','shoulderR')/full/.176);data.waist=clamp(ml('waistL','waistR')/full/.110);data.hip=clamp(ml('hipL','hipR')/full/.151);if(mode==='all')data.height=clamp(full/head/7.32,.85,1.2)}
  queueShape();showSliders();status.textContent='수동 비율 적용 완료. 슬라이더로 세부 조정할 수 있습니다.'};
 $('fitUndo').onclick=()=>{const ordered=keys().filter(k=>marks[k]);if(ordered.length)delete marks[ordered.at(-1)!];draw()};
 $('fitClear').onclick=()=>{generation++;auto.disabled=false;if(objectURL)URL.revokeObjectURL(objectURL);objectURL='';img=undefined;faceMarks=undefined;poseMarks=undefined;marks={};file.value='';wrap.hidden=true;status.textContent='사진을 제거했습니다. 기존 피팅 값은 유지됩니다.'};
 $('fitReset').onclick=()=>{generation++;auto.disabled=false;data={...defaults};bustPresetId='original';queueShape();showSliders();showBust();status.textContent='원본 형태로 돌아갔습니다.'};
 host.querySelectorAll<HTMLButtonElement>('[data-fitmode]').forEach(b=>b.onclick=()=>{const next=b.dataset.fitmode as Mode;if(next===mode)return;mode=next;host.querySelectorAll('[data-fitmode]').forEach(x=>x.classList.toggle('active',x===b));showSliders();if(img)void recognize()});
 $('gnmApply').onclick=async()=>{const a=$<HTMLInputElement>('gnmBase').files?.[0],b=$<HTMLInputElement>('gnmShape').files?.[0];if(!a||!b){status.textContent='기준 OBJ와 조정 OBJ를 모두 선택해 주세요.';return}status.textContent='GNM 메시를 비교하는 중…';try{const {measureGNM}=await import('./gnm');const changed=measureGNM(await a.text(),await b.text(),mode);for(const [k,v] of Object.entries(changed) as [Key,number][]){if(k in defaults){const [min,max]=ranges(k);data[k]=clamp(v,min/100,max/100)}}queueShape();showSliders();status.textContent='GNM 메시 비율 '+Object.keys(changed).length+'개 적용 완료. 원본 애니메이션 스타일과 뼈대는 유지합니다.'}catch(e){status.textContent=e instanceof Error?e.message:'GNM OBJ를 비교하지 못했습니다.'}};
 showSliders();showBust();
}
