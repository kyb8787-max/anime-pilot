/** Clothed torso shape editor. Parameters are artistic relative values, not
 * clinical measurements or a statistically fitted human body model.
 * The same smooth world-rest-space displacement applies to all garment layers. */
export const bustLabels={bustProjection:'앞쪽 돌출량',bustWidth:'개별 가슴 폭',bustLength:'세로 길이',bustSpacing:'좌우 간격',bustLift:'가슴 높이',bustFullness:'상하 볼륨 분포',bustBalance:'좌우 크기 차이'} as const;
export type BustKey=keyof typeof bustLabels;
export type BustParams=Record<BustKey,number>;
export const bustDefaults:BustParams={bustProjection:1,bustWidth:1,bustLength:1,bustSpacing:1,bustLift:1,bustFullness:1,bustBalance:1};
export const bustRanges:Record<BustKey,[number,number]>={bustProjection:[40,165],bustWidth:[75,130],bustLength:[75,130],bustSpacing:[70,135],bustLift:[70,130],bustFullness:[65,135],bustBalance:[75,125]};
const preset=(p:Partial<BustParams>):BustParams=>({...bustDefaults,...p});
export const bustPresets=[
 {id:'original',label:'원본',params:preset({})},
 {id:'shallow',label:'낮은 돌출형',params:preset({bustProjection:.52,bustWidth:1.1,bustLength:.93})},
 {id:'round',label:'둥근형',params:preset({bustProjection:1.24,bustWidth:1.10,bustLength:1.04,bustFullness:1.12})},
 {id:'teardrop',label:'물방울형 · 하부 볼륨',params:preset({bustProjection:1.18,bustFullness:.67,bustLift:.90,bustLength:1.12})},
 {id:'upper',label:'상부 볼륨형',params:preset({bustProjection:1.19,bustFullness:1.32,bustLift:1.12})},
 {id:'wide',label:'넓고 완만한 형',params:preset({bustProjection:.83,bustWidth:1.27,bustSpacing:1.30})},
 {id:'narrow',label:'좁고 돌출된 형',params:preset({bustProjection:1.55,bustWidth:.79,bustSpacing:.86})},
 {id:'long',label:'세로형',params:preset({bustProjection:1.05,bustLength:1.28,bustWidth:.88,bustLift:.78})},
 {id:'asymmetric',label:'좌우 비대칭형',params:preset({bustBalance:1.20,bustProjection:1.12})},
] as const;
const smooth=(v:number,a:number,b:number)=>{const t=Math.max(0,Math.min(1,(v-a)/(b-a)));return t*t*(3-2*t)};
const sq=(x:number)=>x*x;
/** Baseline from the original trunk landmarks in models/figure.ts. Replace the
 * local baseline curvature by two independently parameterized soft lobes. */
function profile(x:number,y:number,p:BustParams){
 const cx=.051*p.bustSpacing,cy=1.263+(p.bustLift-1)*.088;
 const wy=.059*p.bustLength,wx=.050*p.bustWidth;
 const v=(y-cy)/wy;
 // Larger fullness preferentially expands the upper region, smaller fullness
 // expands the lower region, with smoothly changing vertical curvature.
 const fullness=1+(p.bustFullness-1)*Math.tanh(v*1.8);
 const vert=Math.exp(-sq(v/fullness));
 const l=Math.exp(-sq((x-cx)/wx))*(1+(p.bustBalance-1));
 const r=Math.exp(-sq((x+cx)/wx))*(1-(p.bustBalance-1));
 return .061*p.bustProjection*vert*(l+r);
}
export function makeBustDisplacement(params:BustParams){
 const p={...params};if(Object.keys(bustDefaults).every(k=>p[k as BustKey]===1))return undefined;
 return (x:number,y:number,z:number)=>{
  if(y<=1.135||y>=1.405||Math.abs(x)>=.158||z<=.005)return 0;
  const mask=smooth(y,1.135,1.206)*(1-smooth(y,1.333,1.405))*(1-smooth(Math.abs(x),.108,.158))*smooth(z,.005,.098);
  return (profile(x,y,p)-profile(x,y,bustDefaults))*mask;
 };
}
