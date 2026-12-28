/** Software fallback for browsers without WebGL. Real skinned mesh projection + depth-tested triangles. */
import * as T from 'three';
import type {Face} from '../src/player/face';
import {initHairPaint,paintHair,torsoPaint,smooth} from './software-paint';
type Art={data:Uint8ClampedArray,w:number,h:number};
const clamp=(x:number,a:number,b:number)=>Math.max(a,Math.min(b,x));
const srgb=(x:number)=>Math.round(255*clamp(x<=.0031308?12.92*x:1.055*Math.pow(x,1/2.4)-.055,0,1));
const lut=Array.from({length:2049},(_,i)=>srgb(i/2048));
const gamma=(n:number)=>lut[clamp(Math.round(n*2048),0,2048)];
const linear=Array.from({length:256},(_,i)=>{const v=i/255;return v<=.04045?v/12.92:Math.pow((v+.055)/1.055,2.4)});
const mix=(a:number,b:number,t:number)=>a+(b-a)*t;
function loadArt(src:string,ready:(a:Art)=>void){const i=new Image();i.onload=()=>{const c=document.createElement('canvas');c.width=i.naturalWidth;c.height=i.naturalHeight;const x=c.getContext('2d',{willReadFrequently:true})!;x.drawImage(i,0,0);ready({data:x.getImageData(0,0,c.width,c.height).data,w:c.width,h:c.height})};i.src=(globalThis as any).__PILOT_ASSETS?.[src]||src}
const fx=(n:number)=>(n+80)*3.2, fy=(n:number)=>(1540-n)*3.2;
class FaceArt {
 canvas=document.createElement('canvas');ctx:CanvasRenderingContext2D; pixels:Uint8ClampedArray;last='';
 constructor(){this.canvas.width=512;this.canvas.height=400;this.ctx=this.canvas.getContext('2d',{willReadFrequently:true})!;this.pixels=new Uint8ClampedArray(512*400*4)}
 update(face:Face){const close=face.uniforms.uClosed.value, mood=face.mood, slant=face.uniforms.uSlant.value,side=face.uniforms.uSide.value;const key=[Math.round(close*18),Math.round(mood*8),Math.round(slant.x*4),Math.round(slant.y*4),Math.round(side*5)].join(':');if(key===this.last)return;this.last=key;const ctx=this.ctx,curves=face.uniforms.uCurve.value;ctx.clearRect(0,0,512,400);
 const line=(start:number,len:number,sign:number,ox=0,oy=0,closePath=false)=>{ctx.beginPath();for(let i=0;i<len;i++){const p=curves[start+i],x=fx(sign*(p.x+ox)),y=fy(p.y+oy);if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y)}if(closePath)ctx.closePath()};
 for(const sign of [-1,1]){
 line(0,32,sign,36.8,1489.2,true);if(close<.92){ctx.save();ctx.clip();ctx.fillStyle='#fbfdff';ctx.fillRect(0,0,512,400);ctx.fillStyle='#b9b8c8';ctx.fillRect(0,0,512,fy(1490.6+4.4*Math.max(0,sign*side)));
 const cx=fx(sign*36.8+slant.x*3.3),cy=fy(1490.6+slant.y*1.6),rx=10.4*3.2*(1-.37*Math.abs(side)),ry=13.1*3.2;
 ctx.beginPath();ctx.ellipse(cx,cy,rx,ry,0,0,Math.PI*2);const g=ctx.createLinearGradient(cx,cy-ry,cx,cy+ry);g.addColorStop(0,'#303f8c');g.addColorStop(.44,'#43549f');g.addColorStop(.48,'#628fe2');g.addColorStop(.66,'#628fe2');g.addColorStop(.70,'#8cc6f5');g.addColorStop(1,'#b4e2fd');ctx.fillStyle=g;ctx.fill();ctx.lineWidth=3;ctx.strokeStyle='#1f2c59';ctx.stroke();
 ctx.fillStyle='#1a1f3c';ctx.beginPath();ctx.ellipse(cx,cy+6.4,2.8*3.2,3.6*3.2,0,0,Math.PI*2);ctx.fill();ctx.fillStyle='#c2ebff';for(const s of [-1,1]){ctx.beginPath();ctx.ellipse(cx+s*5.3*3.2,cy+18,5.4,3.2,0,0,Math.PI*2);ctx.fill()}ctx.fillStyle='#fff';ctx.beginPath();ctx.ellipse(cx-6.3*3.2+slant.x*6,cy-2.2*3.2-slant.y*6,7.2,5.9,0,0,Math.PI*2);ctx.fill();ctx.fillStyle='#e8f6ff';ctx.beginPath();ctx.ellipse(cx+5.6*3.2,cy+5.2*3.2,3.6,3.6,0,0,Math.PI*2);ctx.fill();
 ctx.restore();line(16,16,sign,36.8,1489.2);ctx.strokeStyle='#7d5254';ctx.lineWidth=2.6;ctx.stroke();}
 line(32,43,sign,36.8,1489.2,true);ctx.fillStyle='#251b24';ctx.fill();for(let n=0;n<3;n++){line(75+n*5,5,sign,36.8,1489.2);ctx.lineWidth=3.5;ctx.strokeStyle='#221921';ctx.lineCap='round';ctx.stroke()}
 if(close<.8){ctx.strokeStyle='#2c1d1b';ctx.lineWidth=2.7;for(const [x,y,x1,y1] of [[8.8,-10.8,10,-12.5],[11.7,-9.4,13.5,-10.8],[14.7,-6.9,16.3,-7.9]]){ctx.beginPath();ctx.moveTo(fx(sign*(36.8+x)),fy(1489.2+y));ctx.lineTo(fx(sign*(36.8+x1)),fy(1489.2+y1));ctx.stroke()}line(90,8,sign,36.8,1489.2);ctx.strokeStyle='#5d413a';ctx.lineWidth=2.1;ctx.stroke()}
 line(98,12,sign);ctx.lineWidth=5;ctx.strokeStyle='#322127';ctx.lineCap='round';ctx.stroke();
 line(110,8,sign);ctx.lineWidth=2.8;ctx.strokeStyle='#825854';ctx.lineCap='round';ctx.stroke();
 }
 line(118,8,1,0,0,true);ctx.fillStyle='#efbfb8';ctx.fill();ctx.beginPath();ctx.moveTo(fx(-1.4),fy(1457.7));ctx.lineTo(fx(-.2),fy(1455));ctx.strokeStyle='#9b6863';ctx.lineWidth=2.4;ctx.stroke();
 this.pixels=ctx.getImageData(0,0,512,400).data;
 }
}
type MeshData={mesh:T.SkinnedMesh,p:Float32Array,n:Float32Array,uv:Float32Array,col:Float32Array,weights:Float32Array,joints:Uint16Array|Float32Array,indices:Uint32Array|Uint16Array,xyq:Float32Array,rgb:Float32Array,light:Float32Array,kind:number,id:number,world:Float32Array};
export class SoftwareRenderer {
 canvas=document.createElement('canvas');ctx:CanvasRenderingContext2D;w=0;h=0;faceArt=new FaceArt();coat?:Art;legs?:Art;meshes:MeshData[]=[];frame=0;last=0;pixel!:ImageData;depth!:Float32Array;surface!:Uint8Array;post!:Uint8ClampedArray;private cssW=0;private cssH=0;private rasterScale=1;private renderAverage=30;private slowFrames=0;private resizePending=false;
 constructor(host:HTMLElement,private lite=false,private ultra=false){initHairPaint();this.canvas.setAttribute('aria-label','소프트웨어 3D 캐릭터 뷰어');this.canvas.tabIndex=0;host.appendChild(this.canvas);this.ctx=this.canvas.getContext('2d',{alpha:true})!;loadArt(this.ultra?'assets/textures/coat-mobile.png':'assets/textures/coat.png',a=>this.coat=a);loadArt(this.ultra?'assets/textures/legs-mobile.png':'assets/textures/legs.png',a=>this.legs=a)}
 setSize(w:number,h:number){this.cssW=w;this.cssH=h;const s=(this.ultra?Math.min(1.2,760/w,760/h,Math.sqrt(330000/(w*h))):this.lite?Math.min(1.4,900/w,900/h,Math.sqrt(480000/(w*h))):Math.min(1.25,900/w,820/h))*this.rasterScale;this.w=Math.round(w*s);this.h=Math.round(h*s);this.canvas.width=this.w;this.canvas.height=this.h;this.pixel=this.ctx.createImageData(this.w,this.h);this.depth=new Float32Array(this.w*this.h);this.surface=new Uint8Array(this.w*this.h);this.post=new Uint8ClampedArray(this.pixel.data.length)}
 setModel(root:T.Object3D){this.meshes=[];root.traverse(o=>{if(!(o instanceof T.SkinnedMesh)||o.name.includes('outline'))return;const a=o.geometry.attributes;const n=a.position.count;this.meshes.push({mesh:o,p:a.position.array as Float32Array,n:a.normal.array as Float32Array,uv:a.uv.array as Float32Array,col:a.color.array as Float32Array,weights:a.skinWeight.array as Float32Array,joints:a.skinIndex.array as any,indices:o.geometry.index!.array as any,xyq:new Float32Array(n*3),rgb:new Float32Array(n*3),light:new Float32Array(n*3),kind:o.name==='Face'?1:o.name==='Hair'?2:o.name.startsWith('Coat')?3:o.name==='Legs'||o.name==='Skirt'?4:0,id:this.meshes.length+1,world:new Float32Array(o.skeleton.bones.length*16)})})}
 render(camera:T.PerspectiveCamera,face:Face,sceneName:string,now:number){if(!this.w||now-this.last<(this.ultra?29:this.lite?45:65))return;this.last=now;if(this.resizePending){this.resizePending=false;this.setSize(this.cssW,this.cssH)}const begin=performance.now();const {w,h,depth,surface,pixel}=this,rgba=pixel.data;rgba.fill(0);depth.fill(-Infinity);surface.fill(0);this.faceArt.update(face);const vm=new T.Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);const m=new T.Matrix4(),tail=new T.Matrix4();
 const tint=sceneName==='sunset'?[1,.89,.95]:sceneName==='day'?[1,1,1]:[.93,.96,1.03];
 const cam=camera.position, ahead=face.uniforms.uAhead.value,mid=face.uniforms.uMiddle.value,side=face.uniforms.uSide.value;const forward=ahead.lengthSq(),grown=Math.sqrt(forward);const ve=vm.elements,paint=[0,0,0];
 for(const d of this.meshes){
 const mesh=d.mesh;if(!mesh.visible)continue;const sk=mesh.skeleton;tail.multiplyMatrices(mesh.matrixWorld,mesh.bindMatrixInverse);
 for(let j=0;j<sk.bones.length;j++){m.copy(tail).multiply(sk.bones[j].matrixWorld).multiply(sk.boneInverses[j]).multiply(mesh.bindMatrix);d.world.set(m.elements,j*16)}
 const {p,n,uv,col,weights,joints,xyq,rgb,world,kind}=d;const lighting=d.light;
 for(let i=0,j=0,k=0;i<p.length;i+=3,j+=4,k+=2){
 let cx=0,cy=0,cw=0,nx=0,ny=0,nz=0,wx=0,wy=0,wz=0;const x=p[i],y=p[i+1],z=p[i+2],a=n[i],b=n[i+1],c=n[i+2];
 for(let l=0;l<4;l++){const wt=weights[j+l];if(wt<.0001)continue;const s=joints[j+l]*16;wx+=wt*(world[s]*x+world[s+4]*y+world[s+8]*z+world[s+12]);wy+=wt*(world[s+1]*x+world[s+5]*y+world[s+9]*z+world[s+13]);wz+=wt*(world[s+2]*x+world[s+6]*y+world[s+10]*z+world[s+14]);nx+=wt*(world[s]*a+world[s+4]*b+world[s+8]*c);ny+=wt*(world[s+1]*a+world[s+5]*b+world[s+9]*c);nz+=wt*(world[s+2]*a+world[s+6]*b+world[s+10]*c)}
 // Match the source's view-dependent cheek and fringe deformation in software.
 if(kind===1&&side!==0&&forward>0){
 const u=uv[k],v=uv[k+1];
 if(v>=1424&&v<=1590&&Math.abs(u)<=90){let x=u*Math.sign(side),part=Math.abs(side)*(x<0?smooth(.86,1,Math.abs(side)):1);x=Math.abs(x);const o=x-19.4,m=x-14,eye=70.8-(o<0?1.6*o:.356*o+.0089*o*o),mouth=68.7-(m<0?.98*m:.45*m+.008*m*m)+2*Math.max(0,6-x),most=mix(mouth,eye,smooth(1438,1462,v))+1.1*Math.max(0,v-1516),a=((wx-mid.x)*ahead.x+(wy-mid.y)*ahead.y+(wz-mid.z)*ahead.z)/forward-6,mm=part*Math.max(0,a-most)*smooth(1424,1431,v);wx-=ahead.x*mm;wy-=ahead.y*mm;wz-=ahead.z*mm}
 }else if(kind===2&&forward>0){const held=Math.floor(col[j+3]),near=Math.max(0,side*((held%2)*2-1)),moved=Math.floor(held*.5);if(near){const len=Math.hypot(cam.x-wx,cam.y-wy,cam.z-wz)||1,ex=(cam.x-wx)/len*grown,ey=(cam.y-wy)/len*grown,ez=(cam.z-wz)/len*grown,lock=(Math.floor(uv[k]/10)%5>=2?1:0)*smooth(1.645,1.570,uv[k+1]),t=lock*smooth(0,-.22,(ex*ahead.x+ey*ahead.y+ez*ahead.z)/forward),a=Math.floor(moved/512),b=(moved%512)/8,sign=Math.sign(side);wx+=near*(mix(ahead.z*sign,ex,t)*a-ahead.x*b);wy+=near*(ey*t*a-ahead.y*b);wz+=near*(mix(-ahead.x*sign,ez,t)*a-ahead.z*b)}}
 cx=ve[0]*wx+ve[4]*wy+ve[8]*wz+ve[12];cy=ve[1]*wx+ve[5]*wy+ve[9]*wz+ve[13];cw=ve[3]*wx+ve[7]*wy+ve[11]*wz+ve[15];
 const q=1/cw;xyq[i]=(cx*q*.5+.5)*w;xyq[i+1]=(.5-cy*q*.5)*h;xyq[i+2]=q;
 const norm=Math.hypot(nx,ny,nz)||1;nx/=norm;ny/=norm;nz/=norm;
 const vx=cam.x-wx,vy=cam.y-wy,vz=cam.z-wz,vl=Math.hypot(vx,vy,vz)||1,fx=vx/vl,fy=vy/vl,fz=vz/vl,facing=Math.max(0,nx*fx+ny*fy+nz*fz),lam=(.34*nx+.86*ny+.46*nz)/1.031;
 let r=col[j],g=col[j+1],b0=col[j+2],alpha=col[j+3],code=clamp(alpha,0,.999)*4,material=Math.floor(code),open=code-material,skin=material===0,cloth=material===1,gear=material===2;
 const turned=lam*.5+.5+(open-.5)*(cloth?.45:.9),deep=smooth(.5,.08,open);let lit=smooth(cloth?.495:.47,cloth?.525:.57,turned)*(1-(cloth?.75:0)*deep);
 if(skin&&open>=.76)lit=Math.max(lit,.92);const dark=smooth(.30,.10,.2126*r+.7152*g+.0722*b0),edge=smooth(.60,.80,1-facing);
 lighting[i]=lit;lighting[i+1]=facing;lighting[i+2]=clamp(fy,-.6,.8)*16;
 if(kind===1){const under=smooth(.79,.77,open);r=r*1.24*mix(1,.80,under);g=g*1.22*mix(.985,.65,under);b0=b0*1.24*mix(.97,.65,under)}
 else if(kind===2){/* Hair is evaluated per pixel below, with original strand coordinates. */}
 else if(kind===3){
 const ll=Math.hypot(fx,.30,fz)||1,lx=.34*.8+fx/ll,ly=.86*.8+.30/ll,lz=.46*.8+fz/ll,ln=Math.hypot(lx,ly,lz)||1;let day=smooth(.605,.63,(nx*lx+ny*ly+nz*lz)/ln*.5+.5);if(uv[k+1]<-2||(uv[k]>=.507&&uv[k+1]>=.187&&uv[k+1]<=.3047))day=0;lighting[i]=day;
 r*=mix(.655,1,day);g*=mix(.662,.985,day);b0*=mix(.75,.97,day);
 }else{
 const lightTone=cloth?mix(.64,.5,dark):gear?.52:.93,gl=cloth?mix(.62,.5,dark):gear?.52:.76,bl=cloth?mix(.78,.62,dark):gear?.64:.73;
 if(kind!==0||Math.floor(uv[k]+.5)>=2||uv[k]<-.5){r*=mix(lightTone,1,lit);g*=mix(gl,.985,lit);b0*=mix(bl,.97,lit);if(skin){r*=1.14;g*=1.17;b0*=1.19}}
 if(gear||cloth){r+=edge*(r*(.10+.3*lit)+.020*dark);g+=edge*(g*(.10+.3*lit)+.024*dark);b0+=edge*(b0*(.10+.3*lit)+.036*dark)}
 }
 rgb[i]=r;rgb[i+1]=g;rgb[i+2]=b0;
 }
 const ind=d.mesh.geometry.index!.array,facePix=this.faceArt.pixels,art=kind===3?this.coat:kind===4?this.legs:undefined;
 for(let t=0;t<ind.length;t+=3){
 const v0=ind[t],v1=ind[t+1],v2=ind[t+2],a=v0*3,b=v1*3,c=v2*3;
 const x0=xyq[a],y0=xyq[a+1],x1=xyq[b],y1=xyq[b+1],x2=xyq[c],y2=xyq[c+1],q0=xyq[a+2],q1=xyq[b+2],q2=xyq[c+2];if(q0<=0||q1<=0||q2<=0||!Number.isFinite(x0+x1+x2+y0+y1+y2))continue;
 const dx1=x1-x0,dy1=y1-y0,dx2=x2-x0,dy2=y2-y0,area=dx1*dy2-dy1*dx2;if(Math.abs(area)<.025)continue;
 // Front surfaces use clockwise screen winding. Drawing both sides also preserves thin cloth and flipped detail patches.
 const minx=Math.max(0,Math.ceil(Math.min(x0,x1,x2)-.5)),maxx=Math.min(w-1,Math.floor(Math.max(x0,x1,x2)-.5)),miny=Math.max(0,Math.ceil(Math.min(y0,y1,y2)-.5)),maxy=Math.min(h-1,Math.floor(Math.max(y0,y1,y2)-.5));if(minx>maxx||miny>maxy)continue;
 const inv=1/area,ibx=dy2*inv,iby=-dx2*inv,icx=-dy1*inv,icy=dx1*inv;
 const p0=v0*2,p1=v1*2,p2=v2*2;const u0=uv[p0],u1=uv[p1],u2=uv[p2],z0=uv[p0+1],z1=uv[p1+1],z2=uv[p2+1];
 for(let yy=miny;yy<=maxy;yy++){let bb=(minx+.5-x0)*ibx+(yy+.5-y0)*iby,cc=(minx+.5-x0)*icx+(yy+.5-y0)*icy,idx=yy*w+minx;
 for(let xx=minx;xx<=maxx;xx++,idx++,bb+=ibx,cc+=icx){const aa=1-bb-cc;if(aa<-.002||bb<-.002||cc<-.002)continue;const q=q0*aa+q1*bb+q2*cc;if(q<=depth[idx])continue;
 depth[idx]=q;surface[idx]=d.id;const off=idx*4;
 const pa=aa*q0/q,pb=bb*q1/q,pc=cc*q2/q;
 let r=rgb[a]*pa+rgb[b]*pb+rgb[c]*pc,g=rgb[a+1]*pa+rgb[b+1]*pb+rgb[c+1]*pc,b0=rgb[a+2]*pa+rgb[b+2]*pb+rgb[c+2]*pc;
 const u=u0*pa+u1*pb+u2*pc,v=z0*pa+z1*pb+z2*pc,lit=lighting[a]*pa+lighting[b]*pb+lighting[c]*pc;
 if(kind===2){const va=v0*4,vb=v1*4,vc=v2*4;paintHair(paint,u,v,col[va]*pa+col[vb]*pb+col[vc]*pc,col[va+1]*pa+col[vb+1]*pb+col[vc+1]*pc,col[va+2]*pa+col[vb+2]*pb+col[vc+2]*pc,lit,lighting[a+1]*pa+lighting[b+1]*pb+lighting[c+1]*pc,lighting[a+2]*pa+lighting[b+2]*pb+lighting[c+2]*pc);[r,g,b0]=paint}
 else if(kind===0){torsoPaint(paint,u,v,r,g,b0,lit);[r,g,b0]=paint}
 else if(art&&u>=0&&u<=1&&v>=0&&v<=1){const fi=(Math.min(art.h-1,Math.floor((1-v)*art.h))*art.w+Math.min(art.w-1,Math.floor(u*art.w)))*4;
 if(kind===4){const op=art.data[fi+3]/255;r=mix(r,linear[art.data[fi]]*mix(.56,1,lit),op);g=mix(g,linear[art.data[fi+1]]*mix(.56,.985,lit),op);b0=mix(b0,linear[art.data[fi+2]]*mix(.70,.97,lit),op)}
 else{const fold=smooth(.46,.54,art.data[fi]/255),depth=art.data[fi+1]/255,print=smooth(.46,.54,art.data[fi+2]/255),fr=mix(.82,.655,depth),fg=mix(.838,.662,depth),fb=mix(.862,.75,depth);r*=mix(1,mix(.90,fr,lit),fold);g*=mix(1,mix(.90,fg,lit),fold);b0*=mix(1,mix(.90,fb,lit),fold);const dark=1-smooth(.08,.16,.2126*r+.7152*g+.0722*b0);r=mix(r,mix(r*.33,.80,dark),print);g=mix(g,mix(g*.33,.81,dark),print);b0=mix(b0,mix(b0*.42,.86,dark),print)}}
 r=gamma(r*tint[0]);g=gamma(g*tint[1]);b0=gamma(b0*tint[2]);
 if(kind===1){
 const fxi=Math.floor(fx(u)),fyi=Math.floor(fy(v));if(fxi>=0&&fxi<512&&fyi>=0&&fyi<400){const fi=(fyi*512+fxi)*4,op=facePix[fi+3]/255;r=mix(r,facePix[fi],op);g=mix(g,facePix[fi+1],op);b0=mix(b0,facePix[fi+2],op)}
 }
 rgba[off]=r;rgba[off+1]=g;rgba[off+2]=b0;rgba[off+3]=255;
 }}}
 }
 // A thin dark outline at silhouettes gives the software view the same graphic style.
 this.post.set(rgba);const out=this.post;
 for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){const i=y*w+x,o=i*4;if(surface[i]){if(!surface[i-1]||!surface[i+1]||!surface[i-w]||!surface[i+w]){out[o]*=.78;out[o+1]*=.77;out[o+2]*=.82;out[o+3]=224}else if((surface[i]!==surface[i+1]&&depth[i]-depth[i+1]>depth[i]*.007)||(surface[i]!==surface[i+w]&&depth[i]-depth[i+w]>depth[i]*.007)){out[o]*=.74;out[o+1]*=.74;out[o+2]*=.78}}else if(surface[i-1]||surface[i+1]||surface[i-w]||surface[i+w]){out[o]=14;out[o+1]=19;out[o+2]=32;out[o+3]=96}}
 rgba.set(out);this.ctx.putImageData(pixel,0,0);
 const ctx=this.ctx;const ground=new T.Vector3(0,0,0).project(camera),edge=new T.Vector3(.71,0,0).project(camera);const gx=(ground.x*.5+.5)*w,gy=(.5-ground.y*.5)*h,rx=Math.abs(edge.x-ground.x)*w*.5;ctx.save();ctx.globalCompositeOperation='destination-over';if(Number.isFinite(rx)&&rx>1){ctx.fillStyle=sceneName==='day'?'#667a9090':sceneName==='sunset'?'#b27f9a45':'#365a915a';ctx.strokeStyle=sceneName==='sunset'?'#ffc0c499':'#9ac7ff99';ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(gx,gy,rx,Math.max(9,rx*.19),0,0,Math.PI*2);ctx.stroke();ctx.fill()}ctx.restore();
 if(this.ultra||this.lite){const time=performance.now()-begin;this.renderAverage=this.renderAverage*.91+time*.09;if(this.renderAverage>65)this.slowFrames++;else this.slowFrames=0;if(this.slowFrames>18&&this.rasterScale>.78){this.rasterScale=Math.max(.78,this.rasterScale-.10);this.resizePending=true;this.slowFrames=0;this.renderAverage=40}}
 }
}
