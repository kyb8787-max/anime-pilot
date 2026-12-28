/** Apparel fitting surface. Original, authored spline profiles; shape family
 * labels inspired by Sohn & Kwon (2016), not measured population averages.
 * No third-party scan meshes or licensed medical models are included. */
import type {BufferGeometry} from 'three';
export const bustLabels={bustProjection:'앞쪽 돌출량',bustWidth:'개별 가슴 폭',bustLength:'세로 길이',bustSpacing:'좌우 간격',bustLift:'가슴 높이',bustFullness:'상하 볼륨 분포',bustBalance:'좌우 크기 차이'} as const;
export type BustKey=keyof typeof bustLabels;
export type BustParams=Record<BustKey,number>;
export const bustDefaults:BustParams={bustProjection:1,bustWidth:1,bustLength:1,bustSpacing:1,bustLift:1,bustFullness:1,bustBalance:1};
export const bustRanges:Record<BustKey,[number,number]>={bustProjection:[55,150],bustWidth:[75,130],bustLength:[75,130],bustSpacing:[75,130],bustLift:[75,125],bustFullness:[70,130],bustBalance:[80,120]};
type Curve=readonly [number,number,number,number,number];
type Form={center:number; apex:number; peak:number; inner:number;outer:number;up:number;down:number; curves:readonly [Curve,Curve,Curve,Curve]};
const C=(a:number,b:number,c:number):Curve=>[1,a,b,c,0];
const round=C(.96,.78,.45),cone=C(.88,.60,.28),flat=C(.94,.66,.22),project=C(.99,.88,.58),slope=C(.88,.57,.20),lower=C(.99,.89,.55);
const forms:Record<string,Form>={
 original:{center:.051,apex:1.258,peak:.048,inner:.049,outer:.066,up:.091,down:.073,curves:[round,round,slope,round]},
 flat:{center:.061,apex:1.267,peak:.024,inner:.065,outer:.085,up:.082,down:.083,curves:[flat,flat,flat,flat]},
 hemisphere:{center:.053,apex:1.267,peak:.055,inner:.052,outer:.066,up:.072,down:.072,curves:[round,round,round,round]},
 cone:{center:.053,apex:1.257,peak:.066,inner:.049,outer:.063,up:.082,down:.073,curves:[cone,cone,cone,cone]},
 projected:{center:.050,apex:1.253,peak:.074,inner:.042,outer:.055,up:.073,down:.070,curves:[project,project,round,project]},
 ptotic:{center:.054,apex:1.224,peak:.062,inner:.049,outer:.065,up:.119,down:.046,curves:[round,round,slope,lower]},
 lowered:{center:.064,apex:1.215,peak:.049,inner:.058,outer:.081,up:.130,down:.046,curves:[flat,round,slope,lower]},
};
export const bustPresets=[
 {id:'original',label:'원본',description:'원래 캐릭터의 실루엣을 유지합니다.',params:{...bustDefaults}},
 {id:'flat',label:'납작형',description:'넓은 기저와 완만한 측면 곡선',params:{...bustDefaults}},
 {id:'hemisphere',label:'반구형',description:'상하 곡률이 비슷한 둥근 단면',params:{...bustDefaults}},
 {id:'cone',label:'원추형',description:'기저에서 최전방까지 비교적 직선적으로 좁아지는 단면',params:{...bustDefaults}},
 {id:'projected',label:'돌출형',description:'좁은 기저와 깊은 전방 돌출, 둥근 측면',params:{...bustDefaults}},
 {id:'ptotic',label:'하수형',description:'낮은 중심과 길게 이어지는 상부 곡선, 짧은 하부 곡선',params:{...bustDefaults}},
 {id:'lowered',label:'하수체형 (해석형)',description:'낮은 중심과 넓은 기저를 가진 구현 예시',params:{...bustDefaults}},
] as const;
const smooth=(v:number,a:number,b:number)=>{const t=Math.max(0,Math.min(1,(v-a)/(b-a)));return t*t*(3-2*t)};
const clamp=(x:number,a:number,b:number)=>Math.max(a,Math.min(b,x));
const X0=-.16,Y0=1.13,STEP=.002,NX=161,NY=141;
// Separable Gaussian filtering on a 2 mm grid. Blends triangle seams and
// numerical discontinuities over a small physical distance.
function blur(grid:Float32Array,passes=2){
 const temp=new Float32Array(grid.length),out=grid.slice(),weights=[1,4,6,4,1];
 for(let p=0;p<passes;p++){
  for(let j=0;j<NY;j++)for(let i=0;i<NX;i++){let s=0;for(let k=-2;k<=2;k++)s+=weights[k+2]*out[j*NX+clamp(i+k,0,NX-1)];temp[j*NX+i]=s/16;}
  for(let j=0;j<NY;j++)for(let i=0;i<NX;i++){let s=0;for(let k=-2;k<=2;k++)s+=weights[k+2]*temp[clamp(j+k,0,NY-1)*NX+i];out[j*NX+i]=s/16;}
 }
 return out;
}
const cubic=(a:number,b:number,c:number,d:number,t:number)=>b+.5*t*(c-a+t*(2*a-5*b+4*c-d+t*(3*(b-c)+d-a)));
const sample=(grid:Float32Array,x:number,y:number)=>{
 const tx=clamp((x-X0)/STEP,0,NX-1.00001),ty=clamp((y-Y0)/STEP,0,NY-1.00001),i=Math.floor(tx),j=Math.floor(ty),u=tx-i,v=ty-j;
 const at=(r:number,c:number)=>grid[clamp(r,0,NY-1)*NX+clamp(c,0,NX-1)];
 const row=(r:number)=>cubic(at(r,i-1),at(r,i),at(r,i+1),at(r,i+2),u);
 return cubic(row(j-1),row(j),row(j+1),row(j+2),v);
};
/** Monotonic cubic Hermite splines using five normalized radial control points.
 * Zero derivative at the apex and root; no oscillation between samples. */
function spline(c:Curve,t:number){
 if(t>=1)return 0;if(t<=0)return 1;
 const f=t*4,i=Math.floor(f),u=f-i,d=c[i+1]-c[i];
 const tangent=(k:number)=>{if(k<=0||k>=4)return 0;const a=c[k]-c[k-1],b=c[k+1]-c[k];return a*b>0?2*a*b/(a+b):0};
 const m0=tangent(i),m1=tangent(i+1),u2=u*u,u3=u2*u;
 return (2*u3-3*u2+1)*c[i]+(u3-2*u2+u)*m0+(-2*u3+3*u2)*c[i+1]+(u3-u2)*m1;
}
/** Four separate boundary directions and their spline profiles are blended
 * around the local apex, giving independent front/side sections. */
function profile(x:number,y:number,p:BustParams,f:Form){
 const cx=f.center*p.bustSpacing,cy=f.apex+(p.bustLift-1)*.086;
 let d0=0,d1=0;
 for(const sign of [-1,1]){
  const dx=x*sign-cx,dy=y-cy,rx=dx/((dx<0?f.inner:f.outer)*p.bustWidth),ry=dy/((dy>0?f.up*p.bustFullness:f.down*(2-p.bustFullness))*p.bustLength);
  const r=Math.hypot(rx,ry);if(r>=1)continue;
  const q=rx*rx/(r*r||1),h=spline(f.curves[dx<0?0:1],r),v=spline(f.curves[dy>0?2:3],r);
  const d=f.peak*p.bustProjection*(q*h+(1-q)*v)*(1+sign*(p.bustBalance-1));if(sign===1)d0=d;else d1=d;
 }
 return Math.hypot(d0,d1);
}
// Rest torso cross sections from the user's existing original model figure.ts.
// Elliptical chest wall is only a geometric reference, not a nude mesh.
const wallRows=[[1.13,.087,.077,.031],[1.17,.089,.079,.029],[1.21,.100,.079,.024],[1.26,.110,.079,.016],[1.31,.1075,.072,.006],[1.35,.086,.060,-.006],[1.385,.053,.044,-.015],[1.405,.032,.032,-.016]];
function wall(x:number,y:number){
 let i=0;while(i<wallRows.length-2&&y>wallRows[i+1][0])i++;const a=wallRows[i],b=wallRows[i+1],t=clamp((y-a[0])/(b[0]-a[0]),0,1),mix=(j:number)=>a[j]+(b[j]-a[j])*t,w=mix(1);
 return mix(3)+mix(2)*Math.sqrt(Math.max(0,1-(x/w)**2))+.003;
}
export type BustReference=Float32Array;
/** Rasterize the existing fitted top only (not accessories) into a reference
 * depth grid. Garment surfaces all use the same mapping, preserving layering. */
export function buildBustReference(geometry:BufferGeometry,top:Uint32Array):BustReference{
 const zbuf=new Float32Array(NX*NY).fill(-Infinity),pos=geometry.attributes.position;
 for(let i=0;i<top.length;i+=3){
  const a=top[i],b=top[i+1],c=top[i+2],ax=pos.getX(a),ay=pos.getY(a),az=pos.getZ(a),bx=pos.getX(b),by=pos.getY(b),bz=pos.getZ(b),cx=pos.getX(c),cy=pos.getY(c),cz=pos.getZ(c);
  if(Math.max(az,bz,cz)<.025||Math.max(ay,by,cy)<Y0||Math.min(ay,by,cy)>Y0+(NY-1)*STEP)continue;
  const den=(by-cy)*(ax-cx)+(cx-bx)*(ay-cy);if(Math.abs(den)<1e-10)continue;
  const x0=Math.max(0,Math.ceil((Math.min(ax,bx,cx)-X0)/STEP)),x1=Math.min(NX-1,Math.floor((Math.max(ax,bx,cx)-X0)/STEP)),y0=Math.max(0,Math.ceil((Math.min(ay,by,cy)-Y0)/STEP)),y1=Math.min(NY-1,Math.floor((Math.max(ay,by,cy)-Y0)/STEP));
  for(let j=y0;j<=y1;j++)for(let k=x0;k<=x1;k++){const x=X0+k*STEP,y=Y0+j*STEP,u=((by-cy)*(x-cx)+(cx-bx)*(y-cy))/den,v=((cy-ay)*(x-cx)+(ax-cx)*(y-cy))/den,w=1-u-v;if(u>=-1e-6&&v>=-1e-6&&w>=-1e-6)zbuf[j*NX+k]=Math.max(zbuf[j*NX+k],u*az+v*bz+w*cz)}
 }
 const ref=new Float32Array(NX*NY);
 for(let j=0;j<NY;j++)for(let i=0;i<NX;i++){
  const k=j*NX+i,x=X0+i*STEP,y=Y0+j*STEP,raw=zbuf[k],prior=profile(x,y,bustDefaults,forms.original);
  // Rasterized clothes include hems and seams. Trust only a bounded deviation
  // from the smooth baseline, with a gradual transition to uncovered regions.
  const gate=(1-smooth(Math.abs(x),.080,.108))*smooth(y,1.19,1.22)*(1-smooth(y,1.31,1.35));
  ref[k]=prior+(Number.isFinite(raw)&&raw>.025?clamp(raw-wall(x,y)-prior,-.013,.013)*.65*gate:0);
 }
 return blur(ref,4);
}
export function makeBustDisplacement(params:BustParams,id='original',reference?:BustReference){
 const p={...params},f=forms[id]||forms.original,original=f===forms.original;
 if(original&&Object.keys(bustDefaults).every(k=>p[k as BustKey]===1))return undefined;
 const field=new Float32Array(NX*NY);
 for(let j=0;j<NY;j++)for(let i=0;i<NX;i++){const x=X0+i*STEP,y=Y0+j*STEP,k=j*NX+i;
  const base=original?profile(x,y,bustDefaults,forms.original):reference?.[k]??profile(x,y,bustDefaults,forms.original);
  const delta=profile(x,y,p,f)-base;
  field[k]=clamp(delta,-.034,.048)*smooth(y,1.135,1.190)*(1-smooth(y,1.333,1.405))*(1-smooth(Math.abs(x),.109,.158));
 }
 const filtered=blur(field,5);
 // Bound depth slope so coarse mobile triangles do not fold or wedge.
 let slope=0;for(let j=1;j<NY-1;j++)for(let i=1;i<NX-1;i++){const k=j*NX+i;slope=Math.max(slope,Math.hypot(filtered[k+1]-filtered[k-1],filtered[k+NX]-filtered[k-NX])/(2*STEP));}
 const gain=Math.min(1,.85/Math.max(.001,slope));
 return (x:number,y:number,z:number)=>y<=1.135||y>=1.405||Math.abs(x)>=.158||z<=.005?0:gain*sample(filtered,x,y)*smooth(z,.005,.105)*smooth(y,1.135,1.146)*(1-smooth(y,1.394,1.405))*(1-smooth(Math.abs(x),.146,.158));
}
/** A dimensionless outline for the two schematic cross-section charts. */
export function bustSection(id:string,params:BustParams,axis:'vertical'|'horizontal'){
 const f=forms[id]||forms.original,points:number[][]=[];
 for(let i=0;i<=40;i++){const t=-1+2*i/40,x=f.center*params.bustSpacing,y=f.apex+(params.bustLift-1)*.086;
  points.push([t,axis==='vertical'?profile(x,1.258+t*.105,params,f):profile(x+t*.085,y,params,f)])}
 return points;
}
