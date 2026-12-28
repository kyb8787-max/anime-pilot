/** CPU counterparts of the original MIT-licensed shader paint.  The hair artwork
 * uses the original patch coordinates; no replacement images or guessed highlights. */
import {CROWN,MIDDLE,LOW,BROW,LOCK,WEDGES,BROW_WEDGES,STREAKS} from '../src/player/paint/hair';
const clamp=(v:number,a=0,b=1)=>Math.max(a,Math.min(b,v));
export const smooth=(a:number,b:number,v:number)=>{const t=clamp((v-a)/(b-a));return t*t*(3-2*t)};
const mix=(a:number,b:number,t:number)=>a+(b-a)*t;
const within=(v:number,a:number,b:number,w:number)=>clamp((Math.min(v+w/2,b)-Math.max(v-w/2,a))/w);
const fract=(x:number)=>x-Math.floor(x);
const comb=(x:number)=>{const k=x*14+.4*Math.sin(x*37),h=fract(Math.sin(Math.floor(k)*91.7)*437.5);return h*h*Math.max(0,1-Math.abs(fract(k)-.5)*3.4)};
function patch(x:number,y:number,rows:number[][],wx:number,wy:number){let p=0;for(const row of rows){const [x0,x1,a,b,c,d,e,f]=row;if(x<x0-wx||x>x1+wx)continue;const t=clamp((x-x0)/(x1-x0))*2-1,k=Math.pow(Math.abs(t),1.8),top=mix(b,t<0?a:c,k)+5*comb(x),lo=mix(e,t<0?d:f,k)-5*comb(x+.31);p=Math.max(p,within(x,x0,x1,wx)*within(y,lo,top,wy))}return p}
function wedges(x:number,y:number,rows:number[][],wx:number){let p=0;for(const [x0,y0,x1,y1,wide] of rows){const t=(y-y0)/(y1-y0);if(t<=0||t>=1)continue;const a=mix(x0,x1,t),h=2*t*(1-t)*wide;p=Math.max(p,within(x,a-h,a+h,wx))}return p}
const lutW=400,lutH=680;let paleMaps:Float32Array[]|undefined,darkMaps:Float32Array[]|undefined;
/** The shader's fine authored brushwork, tabulated for software rasterization. */
function maps(){if(paleMaps)return;paleMaps=[];darkMaps=[];for(let part=0;part<3;part++){const pale=new Float32Array(lutW*lutH),dark=new Float32Array(pale.length);const xmax=part===0?1.85:part===1?.8:1;
for(let iy=0;iy<lutH;iy++){const y=1020+iy;for(let ix=0;ix<lutW;ix++){const x=(ix/(lutW-1)*2-1)*xmax,wx=2*xmax/(lutW-1)*1.5,wy=1.8;let p=0,d=0;if(part===0){p=y>1580?patch(x,y,CROWN,wx,wy):y>1490?.5*patch(x,y,MIDDLE,wx,wy):y>1225&&y<1335?.45*patch(x,y,LOW,wx,wy):0;d=wedges(x,y,WEDGES,wx);
const hem=1436+(x>.007?(x-.007)*309.9:(.007-x)*225.8)-26*Math.max(0,.25-Math.abs(x-.007))*Math.abs(x-.007)*16;
const l=y>1450?mix(.229,.252,clamp((y-1450)/50.5)):y>1393.9?mix(.172,.229,(y-1393.9)/56.1):y>1365.9?mix(.106,.172,(y-1365.9)/28):mix(0,.106,clamp((y-1309.8)/56.1));
const r=y>1450?mix(-.264,-.275,clamp((y-1450)/40.1)):y>1418?mix(-.253,-.264,(y-1418)/32):y>1385.9?mix(-.205,-.253,(y-1385.9)/32.1):mix(-.059,-.205,clamp((y-1333.9)/52));
d=Math.max(d,within(x,r,l,wx)*within(y,1310,hem,wy)*smooth(1372,1418,y+60*Math.abs(x))*1.12);
}else if(part===1){p=patch(x,y,BROW,wx,wy);d=wedges(x,y,BROW_WEDGES,wx);d=Math.max(d,1.1*within(Math.abs(x),.145+.0676*Math.sqrt(Math.max(0,1671-y))+.012*Math.max(0,y-1671),.192+.025*smooth(1620,1650,y)+.0591*Math.sqrt(Math.max(0,1675-y)),wx))}else p=Math.max(patch(x,y,LOCK,wx,wy),.75*wedges(x,y,STREAKS,wx));
pale[iy*lutW+ix]=p;dark[iy*lutW+ix]=d;
}}paleMaps.push(pale);darkMaps.push(dark)}}
export function initHairPaint(){maps()}
function at(map:Float32Array,part:number,x:number,y:number){const range=part===0?1.85:part===1?.8:1;return map[clamp(Math.round(y-1020),0,lutH-1)*lutW+clamp(Math.round((x/range+1)*.5*(lutW-1)),0,lutW-1)]}
/** Output linear-light RGB in the same palette as hair.ts. */
export function paintHair(out:number[],u:number,v:number,ac:number,aw:number,ao:number,lit:number,facing:number,slide:number){
 const part=Math.floor(u/10),x=u-part*10-5,y=v*1000,c=ac*50,wide=aw*2000,own=ao*50,inside=(1-Math.abs(c))*wide;
 let edge=within(inside,-1,.95*smooth(0,.15,own),Math.max(.75,wide*.035))*smooth(0,.04,own),pale=0,dark=0,ink=0,r=.0385,g=.049,b=mix(.118,.1215,smooth(1520,1260,y)),lr=.005,lg=.006,lb=.016;
 if(part<3&&(part!==2||x<1.5)){const xx=part===2?c:x;pale=at(paleMaps![part],part,xx,y-slide);dark=at(darkMaps![part],part,xx,y);
 if(part===0){const left=1-Math.pow(clamp((own+.20)/1.02),4.5);dark=Math.max(dark,.92*within(Math.abs(c-.16*Math.sign(x)*(Math.abs(x)>=.1?1:0)*smooth(-.2,.3,own))*wide,left*wide,1e4,Math.max(.75,wide*.035)));pale*=1-.8*dark}
 if(part===1){edge*=Math.abs(x)<=.72?1:0;dark=Math.max(dark,.8*smooth(0,.04,own)*within((1-c*Math.sign(x))*wide,-1,3*smooth(-.02,.25,own)*smooth(1,.4,own),Math.max(.75,wide*.035)));pale*=1-clamp(dark)}
 if(part===2){edge=c<0?within(inside,-1,1,.9)*smooth(.02,.05,own):within(inside,-1,1,.9)*Math.max(within(y,1683,1697,2)*smooth(1682,1689,y),smooth(.10,.17,own));dark=Math.max(dark,.8*(c>=0?1:0)*smooth(1505,1495,y)*within(inside,-1,2.6*smooth(1500,1420,y)*smooth(1240,1300,y),.9));pale*=1-clamp(dark)}
 }else if([3,6,8].includes(part)){r=.0205*.85;g=.0275*.85;b=.074*.85;edge=0}
 else if(part>3.5&&!(part===7&&x>1.5)){const s=smooth(1440,1490,y),t=part===7?smooth(1452,1470,y):smooth(1510,1535,y);r=mix(mix(.05,.03,s),.0205,t);g=mix(mix(.123,.061,s),.0275,t);b=mix(mix(.47,.205,s),.074,t);const k=x*6,i=Math.floor(k),h=fract(Math.sin(i*57.3)*311.7);ink=.85*within(fract(k),.5,.5+.055*smooth(0,40,y-1100-160*h)*(h>=.45?1:0),.018);lr=.010;lg=.022;lb=.085}
 const e=clamp(Math.max(edge,ink)),d=clamp(dark),p=clamp(pale);r=mix(mix(mix(r,.0205,d),.088,p),lr,e);g=mix(mix(mix(g,.0275,d),.105,p),lg,e);b=mix(mix(mix(b,.074,d),.23,p),lb,e);
 // Hair is very flat in the source. Finish compensates the lighting in shadow.
 const rim=smooth(.60,.80,1-facing);
 out[0]=r*(.94+.06*lit)-.006*rim;out[1]=g*(.94+.06*lit)-.007*rim;out[2]=b*(.94+.06*lit)-.010*rim;
}
/** Pen strokes and large folds in torso.ts, on its original sheet coordinates. */
export function torsoPaint(out:number[],u:number,v:number,r:number,g:number,b:number,lit:number){
 const sheet=Math.floor(u+.5),x=(u-sheet)*1000,y=v*1000,ax=Math.abs(x);
 if(u<-.5){out[0]=r;out[1]=g;out[2]=b;return}
 const bow=(a:number,ay:number,m:number,my:number,z:number,zy:number,w:number)=>{const dx=z-a,dy=zy-ay,t=clamp(((x-a)*dx+(y-ay)*dy)/(dx*dx+dy*dy)),ox=m-(a+z)/2,oy=my-(ay+zy)/2,proj=(ox*dx+oy*dy)/(dx*dx+dy*dy),d=Math.hypot(x-a-dx*t-(ox-dx*proj)*4*t*(1-t),y-ay-dy*t-(oy-dy*proj)*4*t*(1-t));return clamp(.5+(w*.5*Math.sqrt(4*t*(1-t))-d)/1.7)}
 if(sheet<2){const bones=1375+5*smooth(0,12,ax)+7*smooth(10,26,ax)+5*smooth(24,66,ax),wave=1252+8*Math.exp(-Math.pow((ax-45)/26,2))-10*smooth(70,98,ax);let shade=Math.max(smooth(bones-2,bones+2,y),smooth(wave+2,wave-2,y));if(sheet===0){shade=Math.max(shade,.7*smooth(0,2,Math.min(1321.5-y,y-1310-.55*ax)),.7*bow(-38,1264.5,-2,1262.2,32,1262,6));}const pen=sheet===0?Math.max(bow(0,1224,20,1214.5,43,1209,1.5),bow(-104,1224,-6,1200,106,1226,1.7)):0;const tone=mix(.45,1.07,lit*(1-clamp(shade)))*(1-.72*pen);out[0]=r*tone;out[1]=g*tone;out[2]=b*tone*1.025;return}
 if(sheet===2&&ax<150){let warm=0;let pen=0;if(y<1200&&ax<130){warm=.42*bow(-1.2,1087,-1.4,1074,-1.2,1063,4.6);pen=bow(-1.2,1088.5,1.3,1074,-1.4,1061.5,1.7);warm=Math.max(warm,.20*smooth(1167,1161,y)*smooth(1151,1163,y));warm=Math.max(warm,.14*smooth(3,0,Math.abs(x+1+.8*Math.sin(y*.05)))*smooth(1134,1158,y));}out[0]=mix(r*(1-.08*warm),.120,pen*.9);out[1]=mix(g*(1-.40*warm),.040,pen*.9);out[2]=mix(b*(1-.45*warm),.034,pen*.9);return}
 out[0]=r;out[1]=g;out[2]=b;
}
