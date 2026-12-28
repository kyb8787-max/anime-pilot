import{a as St,b as ug}from"./chunk-APCGEOZB.js";function Jn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ln[s&255]+ln[s>>8&255]+ln[s>>16&255]+ln[s>>24&255]+"-"+ln[e&255]+ln[e>>8&255]+"-"+ln[e>>16&15|64]+ln[e>>24&255]+"-"+ln[t&63|128]+ln[t>>8&255]+"-"+ln[t>>16&255]+ln[t>>24&255]+ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]).toLowerCase()}function Qe(s,e,t){return Math.max(e,Math.min(t,s))}function yu(s,e){return(s%e+e)%e}function dg(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function fg(s,e,t){return s!==e?(t-s)/(e-s):0}function Ao(s,e,t){return(1-t)*s+t*e}function pg(s,e,t,n){return Ao(s,e,1-Math.exp(-t*n))}function mg(s,e=1){return e-Math.abs(yu(s,e*2)-e)}function gg(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function xg(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function yg(s,e){return s+Math.floor(Math.random()*(e-s+1))}function _g(s,e){return s+Math.random()*(e-s)}function vg(s){return s*(.5-Math.random())}function bg(s){s!==void 0&&(xf=s);let e=xf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Mg(s){return s*To}function Sg(s){return s*Fs}function wg(s){return(s&s-1)===0&&s!==0}function Tg(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Ag(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Eg(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),p=r((n-e)/2),g=o((n-e)/2);switch(i){case"XYX":s.set(a*h,c*u,c*d,a*l);break;case"YZY":s.set(c*d,a*h,c*u,a*l);break;case"ZXZ":s.set(c*u,c*d,a*h,a*l);break;case"XZX":s.set(a*h,c*g,c*p,a*l);break;case"YXY":s.set(c*p,a*h,c*g,a*l);break;case"ZYZ":s.set(c*g,c*p,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Zn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ut(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}function _u(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Er(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Wp(){let s=Er("canvas");return s.style.display="block",s}function Rr(s){s in _f||(_f[s]=!0,console.warn(s))}function Xp(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Rg(){let s={enabled:!0,workingColorSpace:nn,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===dt&&(i.r=Bi(i.r),i.g=Bi(i.g),i.b=Bi(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===dt&&(i.r=wr(i.r),i.g=wr(i.g),i.b=wr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Xi?Ro:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return Rr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return Rr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[nn]:{primaries:e,whitePoint:n,transfer:Ro,toXYZ:vf,fromXYZ:bf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Pt},outputColorSpaceConfig:{drawingBufferColorSpace:Pt}},[Pt]:{primaries:e,whitePoint:n,transfer:dt,toXYZ:vf,fromXYZ:bf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Pt}}}),s}function Bi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function wr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}function _h(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?il.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function bh(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){As.fromArray(s,r);let a=i.x*Math.abs(As.x)+i.y*Math.abs(As.y)+i.z*Math.abs(As.z),c=e.dot(As),l=t.dot(As),h=n.dot(As);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}function Nh(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}function Vg(s,e,t,n,i,r,o,a){let c;if(e.side===rn?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,e.side===Qn,a),c===null)return null;Ga.copy(a),Ga.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(Ga);return l<t.near||l>t.far?null:{distance:l,point:Ga.clone(),object:s}}function Wa(s,e,t,n,i,r,o,a,c,l){s.getVertexPosition(a,ka),s.getVertexPosition(c,za),s.getVertexPosition(l,Va);let h=Vg(s,e,t,n,ka,za,Va,Lf);if(h){let u=new I;ss.getBarycoord(Lf,ka,za,Va,u),i&&(h.uv=ss.getInterpolatedAttribute(i,a,c,l,u,new Oe)),r&&(h.uv1=ss.getInterpolatedAttribute(r,a,c,l,u,new Oe)),o&&(h.normal=ss.getInterpolatedAttribute(o,a,c,l,u,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new I,materialIndex:0};ss.getNormal(ka,za,Va,d.normal),h.face=d,h.barycoord=u}return h}function Ys(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function un(s){let e={};for(let t=0;t<s.length;t++){let n=Ys(s[t]);for(let i in n)e[i]=n[i]}return e}function Hg(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function vu(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}function $a(s,e,t,n,i,r,o){let a=s.geometry.attributes.position;if(ll.fromBufferAttribute(a,i),cl.fromBufferAttribute(a,r),t.distanceSqToSegment(ll,cl,zh,Wf)>n)return;zh.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(zh);if(!(l<e.near||l>e.far))return{distance:l,point:Wf.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}function Kf(s,e,t,n,i,r,o){let a=qh.distanceSqToPoint(s);if(a<t){let c=new I;qh.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}function Ja(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Jg(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Qg(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function $f(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)i[o++]=s[a+c]}return i}function Kp(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}function ex(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return gi;case"vector":case"vector2":case"vector3":case"vector4":return yi;case"color":return Ko;case"quaternion":return xi;case"bool":case"boolean":return Vi;case"string":return Hi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function tx(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=ex(s.type);if(s.times===void 0){let t=[],n=[];Kp(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}function ep(s,e){return s.distance-e.distance}function Jh(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)Jh(r[o],e,t,!0)}}function Su(s,e,t,n){let i=ux(n);switch(t){case hu:return s*e;case Dl:return s*e/i.components*i.byteLength;case Nl:return s*e/i.components*i.byteLength;case du:return s*e*2/i.components*i.byteLength;case Ul:return s*e*2/i.components*i.byteLength;case uu:return s*e*3/i.components*i.byteLength;case Nn:return s*e*4/i.components*i.byteLength;case Fl:return s*e*4/i.components*i.byteLength;case na:case ia:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case sa:case ra:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Bl:case zl:return Math.max(s,16)*Math.max(e,8)/4;case Ol:case kl:return Math.max(s,8)*Math.max(e,8)/2;case Vl:case Hl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Gl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Wl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Xl:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case ql:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Yl:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Kl:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case $l:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Zl:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case jl:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Jl:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Ql:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case ec:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case tc:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case nc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case ic:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case sc:case rc:case oc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case ac:case lc:return Math.ceil(s/4)*Math.ceil(e/4)*8;case cc:case hc:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ux(s){switch(s){case ii:case ou:return{byteLength:1,components:1};case Vr:case au:case Hr:return{byteLength:2,components:1};case Pl:case Ll:return{byteLength:2,components:4};case hs:case Il:case zn:return{byteLength:4,components:1};case lu:case cu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}var tp,Qh,np,eu,ip,vi,Qn,rn,An,Wi,Ls,tu,nu,iu,sp,rs,rp,op,ap,lp,cp,hp,up,dp,el,tl,fp,pp,mp,gp,xp,yp,_p,vp,bp,vl,bl,Ml,Ds,Sl,wl,Tl,Al,su,Mp,Sp,ti,wp,Tp,Ap,Ep,Rp,Cp,Ip,Wh,Pp,ru,Ws,Xs,El,Rl,ta,os,di,Tr,tn,Cl,qs,xn,zr,ni,ii,ou,au,Vr,Il,hs,zn,Hr,Pl,Ll,Gr,lu,cu,hu,uu,Nn,Ar,Wr,Dl,Nl,du,Ul,Fl,na,ia,sa,ra,Ol,Bl,kl,zl,Vl,Hl,Gl,Wl,Xl,ql,Yl,Kl,$l,Zl,jl,Jl,Ql,ec,tc,nc,ic,sc,rc,oc,ac,lc,cc,hc,uc,dc,Lp,Ns,Us,Qa,Is,Ps,Eo,fc,Dp,fu,oa,Xr,Np,Up,pu,Fp,Xi,Pt,nn,Ro,dt,Cs,Xh,Op,Bp,kp,mu,zp,Vp,Hp,Gp,nl,gu,xu,jn,Co,pi,ln,xf,To,Fs,_t,Oe,st,I,xh,yf,Ye,yh,_f,vf,bf,it,hr,il,Cg,Cr,Ig,vh,$t,lt,sl,mi,Io,rl,Dn,Li,Yn,Ca,ur,dr,fr,Ji,Qi,Ts,xo,Ia,Pa,As,Pg,yo,Mh,bn,Di,Sh,La,es,wh,Da,Th,as,We,pr,Kn,Lg,Dg,ts,Na,In,Mf,Sf,ei,Ir,Ng,wf,mr,Ni,Ua,_o,Ug,Fg,Tf,Af,Ef,Rf,Og,gr,Ah,At,$n,Ui,Eh,Fi,xr,yr,Cf,Rh,Ch,Ih,Ph,Lh,Dh,ss,qp,ns,Fa,Pe,cn,Bg,Mn,Sn,Gt,Oa,kg,Tt,Po,Lo,Kt,zg,Bn,Uh,_r,Pn,vo,Jt,sn,If,Es,Ba,Pf,ka,za,Va,Fh,Ha,Lf,Ga,wt,Pr,Yp,Gg,Wg,yn,Do,is,Df,Nf,Wt,vr,br,ol,No,al,Ln,Xg,Lr,Uo,Dr,gn,Nr,Uf,Ff,Of,qg,Bf,Xa,Oh,kf,Bh,hn,ls,Fo,zf,Yg,Oo,cs,Mr,Vf,qa,Hf,Kg,bo,Mo,Bo,kh,$g,Zg,kn,Rs,jg,Ya,Ur,Fr,ll,cl,Gf,So,Ka,zh,Wf,Os,Xf,qf,ko,zo,Or,Yf,qh,Za,ja,Vo,Ho,Go,Wo,Xo,Bs,qo,ki,wn,hl,ul,zi,dl,Yo,fl,Tn,Vi,Ko,gi,pl,xi,Hi,yi,ks,fi,ml,$p,_i,Oi,Yh,Br,Sr,gl,zs,Vs,$o,Vh,Zf,jf,Zo,Kh,jo,Jf,wo,Hh,$h,Jo,Hs,Zh,Gs,Gi,Gh,Qo,xl,yl,bu,nx,Mu,ix,sx,rx,ox,ax,lx,cx,jh,gt,_l,hx,ea,Qf,kr,wu=St(()=>{tp=0,Qh=1,np=2,eu=1,ip=2,vi=3,Qn=0,rn=1,An=2,Wi=0,Ls=1,tu=2,nu=3,iu=4,sp=5,rs=100,rp=101,op=102,ap=103,lp=104,cp=200,hp=201,up=202,dp=203,el=204,tl=205,fp=206,pp=207,mp=208,gp=209,xp=210,yp=211,_p=212,vp=213,bp=214,vl=0,bl=1,Ml=2,Ds=3,Sl=4,wl=5,Tl=6,Al=7,su=0,Mp=1,Sp=2,ti=0,wp=1,Tp=2,Ap=3,Ep=4,Rp=5,Cp=6,Ip=7,Wh="attached",Pp="detached",ru=300,Ws=301,Xs=302,El=303,Rl=304,ta=306,os=1e3,di=1001,Tr=1002,tn=1003,Cl=1004,qs=1005,xn=1006,zr=1007,ni=1008,ii=1009,ou=1010,au=1011,Vr=1012,Il=1013,hs=1014,zn=1015,Hr=1016,Pl=1017,Ll=1018,Gr=1020,lu=35902,cu=35899,hu=1021,uu=1022,Nn=1023,Ar=1026,Wr=1027,Dl=1028,Nl=1029,du=1030,Ul=1031,Fl=1033,na=33776,ia=33777,sa=33778,ra=33779,Ol=35840,Bl=35841,kl=35842,zl=35843,Vl=36196,Hl=37492,Gl=37496,Wl=37808,Xl=37809,ql=37810,Yl=37811,Kl=37812,$l=37813,Zl=37814,jl=37815,Jl=37816,Ql=37817,ec=37818,tc=37819,nc=37820,ic=37821,sc=36492,rc=36494,oc=36495,ac=36283,lc=36284,cc=36285,hc=36286,uc=2200,dc=2201,Lp=2202,Ns=2300,Us=2301,Qa=2302,Is=2400,Ps=2401,Eo=2402,fc=2500,Dp=2501,fu=0,oa=1,Xr=2,Np=3200,Up=3201,pu=0,Fp=1,Xi="",Pt="srgb",nn="srgb-linear",Ro="linear",dt="srgb",Cs=7680,Xh=519,Op=512,Bp=513,kp=514,mu=515,zp=516,Vp=517,Hp=518,Gp=519,nl=35044,gu=35048,xu="300 es",jn=2e3,Co=2001,pi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xf=1234567,To=Math.PI/180,Fs=180/Math.PI;_t={DEG2RAD:To,RAD2DEG:Fs,generateUUID:Jn,clamp:Qe,euclideanModulo:yu,mapLinear:dg,inverseLerp:fg,lerp:Ao,damp:pg,pingpong:mg,smoothstep:gg,smootherstep:xg,randInt:yg,randFloat:_g,randFloatSpread:vg,seededRandom:bg,degToRad:Mg,radToDeg:Sg,isPowerOfTwo:wg,ceilPowerOfTwo:Tg,floorPowerOfTwo:Ag,setQuaternionFromProperEuler:Eg,normalize:ut,denormalize:Zn},Oe=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},st=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],d=r[o+0],p=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=x;return}if(u!==x||c!==d||l!==p||h!==g){let m=1-a,f=c*d+l*p+h*g+u*x,v=f>=0?1:-1,w=1-f*f;if(w>Number.EPSILON){let E=Math.sqrt(w),A=Math.atan2(E,f*v);m=Math.sin(m*A)/E,a=Math.sin(a*A)/E}let _=a*v;if(c=c*m+d*_,l=l*m+p*_,h=h*m+g*_,u=u*m+x*_,m===1-a){let E=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=E,l*=E,h*=E,u*=E}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[o],d=r[o+1],p=r[o+2],g=r[o+3];return e[t]=a*g+h*u+c*p-l*d,e[t+1]=c*g+h*d+l*u-a*p,e[t+2]=l*g+h*p+a*d-c*u,e[t+3]=h*g-a*u-c*d-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),u=a(r/2),d=c(n/2),p=c(i/2),g=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u+d*p*g;break;case"YZX":this._x=d*h*u+l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u-d*p*g;break;case"XZY":this._x=d*h*u-l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(o-i)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(h-c)/p,this._x=.25*p,this._y=(i+o)/p,this._z=(r+l)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(r-l)/p,this._x=(i+o)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(o-i)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*i+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(yf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(yf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),h=2*(a*t-r*i),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=i+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return xh.copy(this).projectOnVector(e),this.sub(xh)}reflect(e){return this.sub(xh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xh=new I,yf=new st,Ye=class s{constructor(e,t,n,i,r,o,a,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l)}set(e,t,n,i,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],p=n[5],g=n[8],x=i[0],m=i[3],f=i[6],v=i[1],w=i[4],_=i[7],E=i[2],A=i[5],C=i[8];return r[0]=o*x+a*v+c*E,r[3]=o*m+a*w+c*A,r[6]=o*f+a*_+c*C,r[1]=l*x+h*v+u*E,r[4]=l*m+h*w+u*A,r[7]=l*f+h*_+u*C,r[2]=d*x+p*v+g*E,r[5]=d*m+p*w+g*A,r[8]=d*f+p*_+g*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,d=a*c-h*r,p=l*r-o*c,g=t*u+n*d+i*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(i*l-h*n)*x,e[2]=(a*n-i*o)*x,e[3]=d*x,e[4]=(h*t-i*c)*x,e[5]=(i*r-a*t)*x,e[6]=p*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(yh.makeScale(e,t)),this}rotate(e){return this.premultiply(yh.makeRotation(-e)),this}translate(e,t){return this.premultiply(yh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},yh=new Ye;_f={};vf=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bf=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);it=Rg();il=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{hr===void 0&&(hr=Er("canvas")),hr.width=e.width,hr.height=e.height;let i=hr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=hr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Er("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Bi(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Bi(t[n]/255)*255):t[n]=Bi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Cg=0,Cr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Cg++}),this.uuid=Jn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(_h(i[o].image)):r.push(_h(i[o]))}else r=_h(i);n.url=r}return t||(e.images[this.uuid]=n),n}};Ig=0,vh=new I,$t=class s extends pi{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=di,i=di,r=xn,o=ni,a=Nn,c=ii,l=s.DEFAULT_ANISOTROPY,h=Xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ig++}),this.uuid=Jn(),this.name="",this.source=new Cr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Oe(0,0),this.repeat=new Oe(1,1),this.center=new Oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(vh).x}get height(){return this.source.getSize(vh).y}get depth(){return this.source.getSize(vh).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ru)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case os:e.x=e.x-Math.floor(e.x);break;case di:e.x=e.x<0?0:1;break;case Tr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case os:e.y=e.y-Math.floor(e.y);break;case di:e.y=e.y<0?0:1;break;case Tr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};$t.DEFAULT_IMAGE=null;$t.DEFAULT_MAPPING=ru;$t.DEFAULT_ANISOTROPY=1;lt=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],p=c[5],g=c[9],x=c[2],m=c[6],f=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(l+1)/2,_=(p+1)/2,E=(f+1)/2,A=(h+d)/4,C=(u+x)/4,P=(g+m)/4;return w>_&&w>E?w<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(w),i=A/n,r=C/n):_>E?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=A/i,r=P/i):E<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(E),n=C/r,i=P/r),this.set(n,i,r,t),this}let v=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(u-x)/v,this.z=(d-h)/v,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this.w=Qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this.w=Qe(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},sl=class extends pi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t);let i={width:e,height:t,depth:n.depth},r=new $t(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:xn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Cr(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},mi=class extends sl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Io=class extends $t{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=tn,this.minFilter=tn,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},rl=class extends $t{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=tn,this.minFilter=tn,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Dn=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Yn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Yn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Yn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Yn):Yn.fromBufferAttribute(r,o),Yn.applyMatrix4(e.matrixWorld),this.expandByPoint(Yn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ca.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ca.copy(n.boundingBox)),Ca.applyMatrix4(e.matrixWorld),this.union(Ca)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Yn),Yn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(xo),Ia.subVectors(this.max,xo),ur.subVectors(e.a,xo),dr.subVectors(e.b,xo),fr.subVectors(e.c,xo),Ji.subVectors(dr,ur),Qi.subVectors(fr,dr),Ts.subVectors(ur,fr);let t=[0,-Ji.z,Ji.y,0,-Qi.z,Qi.y,0,-Ts.z,Ts.y,Ji.z,0,-Ji.x,Qi.z,0,-Qi.x,Ts.z,0,-Ts.x,-Ji.y,Ji.x,0,-Qi.y,Qi.x,0,-Ts.y,Ts.x,0];return!bh(t,ur,dr,fr,Ia)||(t=[1,0,0,0,1,0,0,0,1],!bh(t,ur,dr,fr,Ia))?!1:(Pa.crossVectors(Ji,Qi),t=[Pa.x,Pa.y,Pa.z],bh(t,ur,dr,fr,Ia))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Yn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Yn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Li),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Li=[new I,new I,new I,new I,new I,new I,new I,new I],Yn=new I,Ca=new Dn,ur=new I,dr=new I,fr=new I,Ji=new I,Qi=new I,Ts=new I,xo=new I,Ia=new I,Pa=new I,As=new I;Pg=new Dn,yo=new I,Mh=new I,bn=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Pg.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;yo.subVectors(e,this.center);let t=yo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(yo,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Mh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(yo.copy(e.center).add(Mh)),this.expandByPoint(yo.copy(e.center).sub(Mh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Di=new I,Sh=new I,La=new I,es=new I,wh=new I,Da=new I,Th=new I,as=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Di)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Di.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Di.copy(this.origin).addScaledVector(this.direction,t),Di.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Sh.copy(e).add(t).multiplyScalar(.5),La.copy(t).sub(e).normalize(),es.copy(this.origin).sub(Sh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(La),a=es.dot(this.direction),c=-es.dot(La),l=es.lengthSq(),h=Math.abs(1-o*o),u,d,p,g;if(h>0)if(u=o*c-a,d=o*a-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,p=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Sh).addScaledVector(La,d),p}intersectSphere(e,t){Di.subVectors(e.center,this.origin);let n=Di.dot(this.direction),i=Di.dot(Di)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Di)!==null}intersectTriangle(e,t,n,i,r){wh.subVectors(t,e),Da.subVectors(n,e),Th.crossVectors(wh,Da);let o=this.direction.dot(Th),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;es.subVectors(this.origin,e);let c=a*this.direction.dot(Da.crossVectors(es,Da));if(c<0)return null;let l=a*this.direction.dot(wh.cross(es));if(l<0||c+l>o)return null;let h=-a*es.dot(Th);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},We=class s{constructor(e,t,n,i,r,o,a,c,l,h,u,d,p,g,x,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l,h,u,d,p,g,x,m)}set(e,t,n,i,r,o,a,c,l,h,u,d,p,g,x,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=i,f[1]=r,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=x,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/pr.setFromMatrixColumn(e,0).length(),r=1/pr.setFromMatrixColumn(e,1).length(),o=1/pr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,p=o*u,g=a*h,x=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=p+g*l,t[5]=d-x*l,t[9]=-a*c,t[2]=x-d*l,t[6]=g+p*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*h,p=c*u,g=l*h,x=l*u;t[0]=d+x*a,t[4]=g*a-p,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=p*a-g,t[6]=x+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*h,p=c*u,g=l*h,x=l*u;t[0]=d-x*a,t[4]=-o*u,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*h,t[9]=x-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*h,p=o*u,g=a*h,x=a*u;t[0]=c*h,t[4]=g*l-p,t[8]=d*l+x,t[1]=c*u,t[5]=x*l+d,t[9]=p*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,p=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=x-d*u,t[8]=g*u+p,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=p*u+g,t[10]=d-x*u}else if(e.order==="XZY"){let d=o*c,p=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+x,t[5]=o*h,t[9]=p*u-g,t[2]=g*u-p,t[6]=a*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Lg,e,Dg)}lookAt(e,t,n){let i=this.elements;return In.subVectors(e,t),In.lengthSq()===0&&(In.z=1),In.normalize(),ts.crossVectors(n,In),ts.lengthSq()===0&&(Math.abs(n.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),ts.crossVectors(n,In)),ts.normalize(),Na.crossVectors(In,ts),i[0]=ts.x,i[4]=Na.x,i[8]=In.x,i[1]=ts.y,i[5]=Na.y,i[9]=In.y,i[2]=ts.z,i[6]=Na.z,i[10]=In.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],p=n[13],g=n[2],x=n[6],m=n[10],f=n[14],v=n[3],w=n[7],_=n[11],E=n[15],A=i[0],C=i[4],P=i[8],M=i[12],S=i[1],D=i[5],k=i[9],Y=i[13],Z=i[2],K=i[6],F=i[10],H=i[14],z=i[3],ce=i[7],ne=i[11],ae=i[15];return r[0]=o*A+a*S+c*Z+l*z,r[4]=o*C+a*D+c*K+l*ce,r[8]=o*P+a*k+c*F+l*ne,r[12]=o*M+a*Y+c*H+l*ae,r[1]=h*A+u*S+d*Z+p*z,r[5]=h*C+u*D+d*K+p*ce,r[9]=h*P+u*k+d*F+p*ne,r[13]=h*M+u*Y+d*H+p*ae,r[2]=g*A+x*S+m*Z+f*z,r[6]=g*C+x*D+m*K+f*ce,r[10]=g*P+x*k+m*F+f*ne,r[14]=g*M+x*Y+m*H+f*ae,r[3]=v*A+w*S+_*Z+E*z,r[7]=v*C+w*D+_*K+E*ce,r[11]=v*P+w*k+_*F+E*ne,r[15]=v*M+w*Y+_*H+E*ae,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],p=e[14],g=e[3],x=e[7],m=e[11],f=e[15];return g*(+r*c*u-i*l*u-r*a*d+n*l*d+i*a*p-n*c*p)+x*(+t*c*p-t*l*d+r*o*d-i*o*p+i*l*h-r*c*h)+m*(+t*l*u-t*a*p-r*o*u+n*o*p+r*a*h-n*l*h)+f*(-i*a*h-t*c*u+t*a*d+i*o*u-n*o*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],p=e[11],g=e[12],x=e[13],m=e[14],f=e[15],v=u*m*l-x*d*l+x*c*p-a*m*p-u*c*f+a*d*f,w=g*d*l-h*m*l-g*c*p+o*m*p+h*c*f-o*d*f,_=h*x*l-g*u*l+g*a*p-o*x*p-h*a*f+o*u*f,E=g*u*c-h*x*c-g*a*d+o*x*d+h*a*m-o*u*m,A=t*v+n*w+i*_+r*E;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/A;return e[0]=v*C,e[1]=(x*d*r-u*m*r-x*i*p+n*m*p+u*i*f-n*d*f)*C,e[2]=(a*m*r-x*c*r+x*i*l-n*m*l-a*i*f+n*c*f)*C,e[3]=(u*c*r-a*d*r-u*i*l+n*d*l+a*i*p-n*c*p)*C,e[4]=w*C,e[5]=(h*m*r-g*d*r+g*i*p-t*m*p-h*i*f+t*d*f)*C,e[6]=(g*c*r-o*m*r-g*i*l+t*m*l+o*i*f-t*c*f)*C,e[7]=(o*d*r-h*c*r+h*i*l-t*d*l-o*i*p+t*c*p)*C,e[8]=_*C,e[9]=(g*u*r-h*x*r-g*n*p+t*x*p+h*n*f-t*u*f)*C,e[10]=(o*x*r-g*a*r+g*n*l-t*x*l-o*n*f+t*a*f)*C,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*p-t*a*p)*C,e[12]=E*C,e[13]=(h*x*i-g*u*i+g*n*d-t*x*d-h*n*m+t*u*m)*C,e[14]=(g*a*i-o*x*i-g*n*c+t*x*c+o*n*m-t*a*m)*C,e[15]=(o*u*i-h*a*i+h*n*c-t*u*c-o*n*d+t*a*d)*C,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,d=r*l,p=r*h,g=r*u,x=o*h,m=o*u,f=a*u,v=c*l,w=c*h,_=c*u,E=n.x,A=n.y,C=n.z;return i[0]=(1-(x+f))*E,i[1]=(p+_)*E,i[2]=(g-w)*E,i[3]=0,i[4]=(p-_)*A,i[5]=(1-(d+f))*A,i[6]=(m+v)*A,i[7]=0,i[8]=(g+w)*C,i[9]=(m-v)*C,i[10]=(1-(d+x))*C,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=pr.set(i[0],i[1],i[2]).length(),o=pr.set(i[4],i[5],i[6]).length(),a=pr.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Kn.copy(this);let l=1/r,h=1/o,u=1/a;return Kn.elements[0]*=l,Kn.elements[1]*=l,Kn.elements[2]*=l,Kn.elements[4]*=h,Kn.elements[5]*=h,Kn.elements[6]*=h,Kn.elements[8]*=u,Kn.elements[9]*=u,Kn.elements[10]*=u,t.setFromRotationMatrix(Kn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=jn,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-i),d=(t+e)/(t-e),p=(n+i)/(n-i),g,x;if(c)g=r/(o-r),x=o*r/(o-r);else if(a===jn)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Co)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=jn,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-i),d=-(t+e)/(t-e),p=-(n+i)/(n-i),g,x;if(c)g=1/(o-r),x=o/(o-r);else if(a===jn)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===Co)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},pr=new I,Kn=new We,Lg=new I(0,0,0),Dg=new I(1,1,1),ts=new I,Na=new I,In=new I,Mf=new We,Sf=new st,ei=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],u=i[2],d=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Qe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Qe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Mf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Mf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Sf.setFromEuler(this),this.setFromQuaternion(Sf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ei.DEFAULT_ORDER="XYZ";Ir=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ng=0,wf=new I,mr=new st,Ni=new We,Ua=new I,_o=new I,Ug=new I,Fg=new st,Tf=new I(1,0,0),Af=new I(0,1,0),Ef=new I(0,0,1),Rf={type:"added"},Og={type:"removed"},gr={type:"childadded",child:null},Ah={type:"childremoved",child:null},At=class s extends pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ng++}),this.uuid=Jn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new I,t=new ei,n=new st,i=new I(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new We},normalMatrix:{value:new Ye}}),this.matrix=new We,this.matrixWorld=new We,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ir,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return mr.setFromAxisAngle(e,t),this.quaternion.multiply(mr),this}rotateOnWorldAxis(e,t){return mr.setFromAxisAngle(e,t),this.quaternion.premultiply(mr),this}rotateX(e){return this.rotateOnAxis(Tf,e)}rotateY(e){return this.rotateOnAxis(Af,e)}rotateZ(e){return this.rotateOnAxis(Ef,e)}translateOnAxis(e,t){return wf.copy(e).applyQuaternion(this.quaternion),this.position.add(wf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Tf,e)}translateY(e){return this.translateOnAxis(Af,e)}translateZ(e){return this.translateOnAxis(Ef,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ni.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ua.copy(e):Ua.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),_o.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ni.lookAt(_o,Ua,this.up):Ni.lookAt(Ua,_o,this.up),this.quaternion.setFromRotationMatrix(Ni),i&&(Ni.extractRotation(i.matrixWorld),mr.setFromRotationMatrix(Ni),this.quaternion.premultiply(mr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Rf),gr.child=e,this.dispatchEvent(gr),gr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Og),Ah.child=e,this.dispatchEvent(Ah),Ah.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ni.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ni.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ni),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Rf),gr.child=e,this.dispatchEvent(gr),gr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_o,e,Ug),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_o,Fg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};At.DEFAULT_UP=new I(0,1,0);At.DEFAULT_MATRIX_AUTO_UPDATE=!0;At.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;$n=new I,Ui=new I,Eh=new I,Fi=new I,xr=new I,yr=new I,Cf=new I,Rh=new I,Ch=new I,Ih=new I,Ph=new lt,Lh=new lt,Dh=new lt,ss=class s{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),$n.subVectors(e,t),i.cross($n);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){$n.subVectors(i,t),Ui.subVectors(n,t),Eh.subVectors(e,t);let o=$n.dot($n),a=$n.dot(Ui),c=$n.dot(Eh),l=Ui.dot(Ui),h=Ui.dot(Eh),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(l*c-a*h)*d,g=(o*h-a*c)*d;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Fi)===null?!1:Fi.x>=0&&Fi.y>=0&&Fi.x+Fi.y<=1}static getInterpolation(e,t,n,i,r,o,a,c){return this.getBarycoord(e,t,n,i,Fi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Fi.x),c.addScaledVector(o,Fi.y),c.addScaledVector(a,Fi.z),c)}static getInterpolatedAttribute(e,t,n,i,r,o){return Ph.setScalar(0),Lh.setScalar(0),Dh.setScalar(0),Ph.fromBufferAttribute(e,t),Lh.fromBufferAttribute(e,n),Dh.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Ph,r.x),o.addScaledVector(Lh,r.y),o.addScaledVector(Dh,r.z),o}static isFrontFacing(e,t,n,i){return $n.subVectors(n,t),Ui.subVectors(e,t),$n.cross(Ui).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return $n.subVectors(this.c,this.b),Ui.subVectors(this.a,this.b),$n.cross(Ui).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;xr.subVectors(i,n),yr.subVectors(r,n),Rh.subVectors(e,n);let c=xr.dot(Rh),l=yr.dot(Rh);if(c<=0&&l<=0)return t.copy(n);Ch.subVectors(e,i);let h=xr.dot(Ch),u=yr.dot(Ch);if(h>=0&&u<=h)return t.copy(i);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(xr,o);Ih.subVectors(e,r);let p=xr.dot(Ih),g=yr.dot(Ih);if(g>=0&&p<=g)return t.copy(r);let x=p*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(yr,a);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return Cf.subVectors(r,i),a=(u-h)/(u-h+(p-g)),t.copy(i).addScaledVector(Cf,a);let f=1/(m+x+d);return o=x*f,a=d*f,t.copy(n).addScaledVector(xr,o).addScaledVector(yr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},qp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ns={h:0,s:0,l:0},Fa={h:0,s:0,l:0};Pe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=it.workingColorSpace){return this.r=e,this.g=t,this.b=n,it.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=it.workingColorSpace){if(e=yu(e,1),t=Qe(t,0,1),n=Qe(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Nh(o,r,e+1/3),this.g=Nh(o,r,e),this.b=Nh(o,r,e-1/3)}return it.colorSpaceToWorking(this,i),this}setStyle(e,t=Pt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Pt){let n=qp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Bi(e.r),this.g=Bi(e.g),this.b=Bi(e.b),this}copyLinearToSRGB(e){return this.r=wr(e.r),this.g=wr(e.g),this.b=wr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Pt){return it.workingToColorSpace(cn.copy(this),e),Math.round(Qe(cn.r*255,0,255))*65536+Math.round(Qe(cn.g*255,0,255))*256+Math.round(Qe(cn.b*255,0,255))}getHexString(e=Pt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace(cn.copy(this),t);let n=cn.r,i=cn.g,r=cn.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace(cn.copy(this),t),e.r=cn.r,e.g=cn.g,e.b=cn.b,e}getStyle(e=Pt){it.workingToColorSpace(cn.copy(this),e);let t=cn.r,n=cn.g,i=cn.b;return e!==Pt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(ns),this.setHSL(ns.h+e,ns.s+t,ns.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ns),e.getHSL(Fa);let n=Ao(ns.h,Fa.h,t),i=Ao(ns.s,Fa.s,t),r=Ao(ns.l,Fa.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},cn=new Pe;Pe.NAMES=qp;Bg=0,Mn=class extends pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bg++}),this.uuid=Jn(),this.name="",this.type="Material",this.blending=Ls,this.side=Qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=el,this.blendDst=tl,this.blendEquation=rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pe(0,0,0),this.blendAlpha=0,this.depthFunc=Ds,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Cs,this.stencilZFail=Cs,this.stencilZPass=Cs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ls&&(n.blending=this.blending),this.side!==Qn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==el&&(n.blendSrc=this.blendSrc),this.blendDst!==tl&&(n.blendDst=this.blendDst),this.blendEquation!==rs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ds&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Xh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Cs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Cs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Cs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Sn=class extends Mn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.combine=su,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Gt=new I,Oa=new Oe,kg=0,Tt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:kg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=nl,this.updateRanges=[],this.gpuType=zn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Oa.fromBufferAttribute(this,t),Oa.applyMatrix3(e),this.setXY(t,Oa.x,Oa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix3(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Zn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ut(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Zn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Zn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Zn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Zn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array),i=ut(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array),i=ut(i,this.array),r=ut(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==nl&&(e.usage=this.usage),e}},Po=class extends Tt{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Lo=class extends Tt{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Kt=class extends Tt{constructor(e,t,n){super(new Float32Array(e),t,n)}},zg=0,Bn=new We,Uh=new At,_r=new I,Pn=new Dn,vo=new Dn,Jt=new I,sn=class s extends pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zg++}),this.uuid=Jn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(_u(e)?Lo:Po)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ye().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Bn.makeRotationFromQuaternion(e),this.applyMatrix4(Bn),this}rotateX(e){return Bn.makeRotationX(e),this.applyMatrix4(Bn),this}rotateY(e){return Bn.makeRotationY(e),this.applyMatrix4(Bn),this}rotateZ(e){return Bn.makeRotationZ(e),this.applyMatrix4(Bn),this}translate(e,t,n){return Bn.makeTranslation(e,t,n),this.applyMatrix4(Bn),this}scale(e,t,n){return Bn.makeScale(e,t,n),this.applyMatrix4(Bn),this}lookAt(e){return Uh.lookAt(e),Uh.updateMatrix(),this.applyMatrix4(Uh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_r).negate(),this.translate(_r.x,_r.y,_r.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Kt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Dn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Pn.setFromBufferAttribute(r),this.morphTargetsRelative?(Jt.addVectors(this.boundingBox.min,Pn.min),this.boundingBox.expandByPoint(Jt),Jt.addVectors(this.boundingBox.max,Pn.max),this.boundingBox.expandByPoint(Jt)):(this.boundingBox.expandByPoint(Pn.min),this.boundingBox.expandByPoint(Pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let n=this.boundingSphere.center;if(Pn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];vo.setFromBufferAttribute(a),this.morphTargetsRelative?(Jt.addVectors(Pn.min,vo.min),Pn.expandByPoint(Jt),Jt.addVectors(Pn.max,vo.max),Pn.expandByPoint(Jt)):(Pn.expandByPoint(vo.min),Pn.expandByPoint(vo.max))}Pn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Jt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Jt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Jt.fromBufferAttribute(a,l),c&&(_r.fromBufferAttribute(e,l),Jt.add(_r)),i=Math.max(i,n.distanceToSquared(Jt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Tt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let P=0;P<n.count;P++)a[P]=new I,c[P]=new I;let l=new I,h=new I,u=new I,d=new Oe,p=new Oe,g=new Oe,x=new I,m=new I;function f(P,M,S){l.fromBufferAttribute(n,P),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,S),d.fromBufferAttribute(r,P),p.fromBufferAttribute(r,M),g.fromBufferAttribute(r,S),h.sub(l),u.sub(l),p.sub(d),g.sub(d);let D=1/(p.x*g.y-g.x*p.y);isFinite(D)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(D),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(D),a[P].add(x),a[M].add(x),a[S].add(x),c[P].add(m),c[M].add(m),c[S].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let P=0,M=v.length;P<M;++P){let S=v[P],D=S.start,k=S.count;for(let Y=D,Z=D+k;Y<Z;Y+=3)f(e.getX(Y+0),e.getX(Y+1),e.getX(Y+2))}let w=new I,_=new I,E=new I,A=new I;function C(P){E.fromBufferAttribute(i,P),A.copy(E);let M=a[P];w.copy(M),w.sub(E.multiplyScalar(E.dot(M))).normalize(),_.crossVectors(A,M);let D=_.dot(c[P])<0?-1:1;o.setXYZW(P,w.x,w.y,w.z,D)}for(let P=0,M=v.length;P<M;++P){let S=v[P],D=S.start,k=S.count;for(let Y=D,Z=D+k;Y<Z;Y+=3)C(e.getX(Y+0)),C(e.getX(Y+1)),C(e.getX(Y+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Tt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let i=new I,r=new I,o=new I,a=new I,c=new I,l=new I,h=new I,u=new I;if(e)for(let d=0,p=e.count;d<p;d+=3){let g=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,p=t.count;d<p;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Jt.fromBufferAttribute(e,t),Jt.normalize(),e.setXYZ(t,Jt.x,Jt.y,Jt.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),p=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?p=c[x]*a.data.stride+a.offset:p=c[x]*h;for(let f=0;f<h;f++)d[g++]=l[p++]}return new Tt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],p=e(d,n);c.push(p)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let p=l[u];h.push(p.toJSON(e.data))}h.length>0&&(i[c]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},If=new We,Es=new as,Ba=new bn,Pf=new I,ka=new I,za=new I,Va=new I,Fh=new I,Ha=new I,Lf=new I,Ga=new I,wt=class extends At{constructor(e=new sn,t=new Sn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){Ha.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Fh.fromBufferAttribute(u,e),o?Ha.addScaledVector(Fh,h):Ha.addScaledVector(Fh.sub(t),h))}t.add(Ha)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ba.copy(n.boundingSphere),Ba.applyMatrix4(r),Es.copy(e.ray).recast(e.near),!(Ba.containsPoint(Es.origin)===!1&&(Es.intersectSphere(Ba,Pf)===null||Es.origin.distanceToSquared(Pf)>(e.far-e.near)**2))&&(If.copy(r).invert(),Es.copy(e.ray).applyMatrix4(If),!(n.boundingBox!==null&&Es.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Es)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],f=o[m.materialIndex],v=Math.max(m.start,p.start),w=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let _=v,E=w;_<E;_+=3){let A=a.getX(_),C=a.getX(_+1),P=a.getX(_+2);i=Wa(this,f,e,n,l,h,u,A,C,P),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){let v=a.getX(m),w=a.getX(m+1),_=a.getX(m+2);i=Wa(this,o,e,n,l,h,u,v,w,_),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],f=o[m.materialIndex],v=Math.max(m.start,p.start),w=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let _=v,E=w;_<E;_+=3){let A=_,C=_+1,P=_+2;i=Wa(this,f,e,n,l,h,u,A,C,P),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,p.start),x=Math.min(c.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){let v=m,w=m+1,_=m+2;i=Wa(this,o,e,n,l,h,u,v,w,_),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};Pr=class s extends sn{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,p=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new Kt(l,3)),this.setAttribute("normal",new Kt(h,3)),this.setAttribute("uv",new Kt(u,2));function g(x,m,f,v,w,_,E,A,C,P,M){let S=_/C,D=E/P,k=_/2,Y=E/2,Z=A/2,K=C+1,F=P+1,H=0,z=0,ce=new I;for(let ne=0;ne<F;ne++){let ae=ne*D-Y;for(let ze=0;ze<K;ze++){let qe=ze*S-k;ce[x]=qe*v,ce[m]=ae*w,ce[f]=Z,l.push(ce.x,ce.y,ce.z),ce[x]=0,ce[m]=0,ce[f]=A>0?1:-1,h.push(ce.x,ce.y,ce.z),u.push(ze/C),u.push(1-ne/P),H+=1}}for(let ne=0;ne<P;ne++)for(let ae=0;ae<C;ae++){let ze=d+ae+K*ne,qe=d+ae+K*(ne+1),Ve=d+(ae+1)+K*(ne+1),X=d+(ae+1)+K*ne;c.push(ze,qe,X),c.push(qe,Ve,X),z+=6}a.addGroup(p,z,M),p+=z,d+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};Yp={clone:Ys,merge:un},Gg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,yn=class extends Mn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gg,this.fragmentShader=Wg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ys(e.uniforms),this.uniformsGroups=Hg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Do=class extends At{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new We,this.projectionMatrix=new We,this.projectionMatrixInverse=new We,this.coordinateSystem=jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},is=new I,Df=new Oe,Nf=new Oe,Wt=class extends Do{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Fs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(To*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Fs*2*Math.atan(Math.tan(To*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){is.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(is.x,is.y).multiplyScalar(-e/is.z),is.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(is.x,is.y).multiplyScalar(-e/is.z)}getViewSize(e,t){return this.getViewBounds(e,Df,Nf),t.subVectors(Nf,Df)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(To*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},vr=-90,br=1,ol=class extends At{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Wt(vr,br,e,t);i.layers=this.layers,this.add(i);let r=new Wt(vr,br,e,t);r.layers=this.layers,this.add(r);let o=new Wt(vr,br,e,t);o.layers=this.layers,this.add(o);let a=new Wt(vr,br,e,t);a.layers=this.layers,this.add(a);let c=new Wt(vr,br,e,t);c.layers=this.layers,this.add(c);let l=new Wt(vr,br,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===jn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Co)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},No=class extends $t{constructor(e=[],t=Ws,n,i,r,o,a,c,l,h){super(e,t,n,i,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},al=class extends mi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new No(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new Pr(5,5,5),r=new yn({name:"CubemapFromEquirect",uniforms:Ys(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:Wi});r.uniforms.tEquirect.value=t;let o=new wt(i,r),a=t.minFilter;return t.minFilter===ni&&(t.minFilter=xn),new ol(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},Ln=class extends At{constructor(){super(),this.isGroup=!0,this.type="Group"}},Xg={type:"move"},Lr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ln,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ln,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ln,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),f=this._getHandJoint(l,x);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;l.inputState.pinching&&d>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Xg)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ln;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Uo=class extends At{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ei,this.environmentIntensity=1,this.environmentRotation=new ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Dr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=nl,this.updateRanges=[],this.version=0,this.uuid=Jn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Jn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Jn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},gn=new I,Nr=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.applyMatrix4(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.applyNormalMatrix(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.transformDirection(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Zn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ut(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Zn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Zn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Zn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Zn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array),i=ut(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array),i=ut(i,this.array),r=ut(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Tt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Uf=new I,Ff=new lt,Of=new lt,qg=new I,Bf=new We,Xa=new I,Oh=new bn,kf=new We,Bh=new as,hn=class extends wt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Wh,this.bindMatrix=new We,this.bindMatrixInverse=new We,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Dn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Xa),this.boundingBox.expandByPoint(Xa)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new bn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Xa),this.boundingSphere.expandByPoint(Xa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Oh.copy(this.boundingSphere),Oh.applyMatrix4(i),e.ray.intersectsSphere(Oh)!==!1&&(kf.copy(i).invert(),Bh.copy(e.ray).applyMatrix4(kf),!(this.boundingBox!==null&&Bh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Bh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new lt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Wh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Pp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Ff.fromBufferAttribute(i.attributes.skinIndex,e),Of.fromBufferAttribute(i.attributes.skinWeight,e),Uf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Of.getComponent(r);if(o!==0){let a=Ff.getComponent(r);Bf.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(qg.copy(Uf).applyMatrix4(Bf),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},ls=class extends At{constructor(){super(),this.isBone=!0,this.type="Bone"}},Fo=class extends $t{constructor(e=null,t=1,n=1,i,r,o,a,c,l=tn,h=tn,u,d){super(null,o,a,c,l,h,i,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},zf=new We,Yg=new We,Oo=class s{constructor(e=[],t=[]){this.uuid=Jn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new We)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new We;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Yg;zf.multiplyMatrices(a,t[r]),zf.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Fo(t,e,e,Nn,zn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new ls),this.bones.push(o),this.boneInverses.push(new We().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},cs=class extends Tt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Mr=new We,Vf=new We,qa=[],Hf=new Dn,Kg=new We,bo=new wt,Mo=new bn,Bo=class extends wt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new cs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Kg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Dn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Mr),Hf.copy(e.boundingBox).applyMatrix4(Mr),this.boundingBox.union(Hf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new bn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Mr),Mo.copy(e.boundingSphere).applyMatrix4(Mr),this.boundingSphere.union(Mo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(bo.geometry=this.geometry,bo.material=this.material,bo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Mo.copy(this.boundingSphere),Mo.applyMatrix4(n),e.ray.intersectsSphere(Mo)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Mr),Vf.multiplyMatrices(n,Mr),bo.matrixWorld=Vf,bo.raycast(e,qa);for(let o=0,a=qa.length;o<a;o++){let c=qa[o];c.instanceId=r,c.object=this,t.push(c)}qa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new cs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Fo(new Float32Array(i*this.count),i,this.count,Dl,zn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},kh=new I,$g=new I,Zg=new Ye,kn=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=kh.subVectors(n,t).cross($g.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(kh),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Zg.getNormalMatrix(e),i=this.coplanarPoint(kh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Rs=new bn,jg=new Oe(.5,.5),Ya=new I,Ur=class{constructor(e=new kn,t=new kn,n=new kn,i=new kn,r=new kn,o=new kn){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=jn,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],p=r[7],g=r[8],x=r[9],m=r[10],f=r[11],v=r[12],w=r[13],_=r[14],E=r[15];if(i[0].setComponents(l-o,p-h,f-g,E-v).normalize(),i[1].setComponents(l+o,p+h,f+g,E+v).normalize(),i[2].setComponents(l+a,p+u,f+x,E+w).normalize(),i[3].setComponents(l-a,p-u,f-x,E-w).normalize(),n)i[4].setComponents(c,d,m,_).normalize(),i[5].setComponents(l-c,p-d,f-m,E-_).normalize();else if(i[4].setComponents(l-c,p-d,f-m,E-_).normalize(),t===jn)i[5].setComponents(l+c,p+d,f+m,E+_).normalize();else if(t===Co)i[5].setComponents(c,d,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Rs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Rs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Rs)}intersectsSprite(e){Rs.center.set(0,0,0);let t=jg.distanceTo(e.center);return Rs.radius=.7071067811865476+t,Rs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Rs)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Ya.x=i.normal.x>0?e.max.x:e.min.x,Ya.y=i.normal.y>0?e.max.y:e.min.y,Ya.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Ya)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Fr=class extends Mn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Pe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ll=new I,cl=new I,Gf=new We,So=new as,Ka=new bn,zh=new I,Wf=new I,Os=class extends At{constructor(e=new sn,t=new Fr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)ll.fromBufferAttribute(t,i-1),cl.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=ll.distanceTo(cl);e.setAttribute("lineDistance",new Kt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ka.copy(n.boundingSphere),Ka.applyMatrix4(i),Ka.radius+=r,e.ray.intersectsSphere(Ka)===!1)return;Gf.copy(i).invert(),So.copy(e.ray).applyMatrix4(Gf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let p=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=p,m=g-1;x<m;x+=l){let f=h.getX(x),v=h.getX(x+1),w=$a(this,e,So,c,f,v,x);w&&t.push(w)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(p),f=$a(this,e,So,c,x,m,g-1);f&&t.push(f)}}else{let p=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let x=p,m=g-1;x<m;x+=l){let f=$a(this,e,So,c,x,x+1,x);f&&t.push(f)}if(this.isLineLoop){let x=$a(this,e,So,c,g-1,p,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};Xf=new I,qf=new I,ko=class extends Os{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Xf.fromBufferAttribute(t,i),qf.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Xf.distanceTo(qf);e.setAttribute("lineDistance",new Kt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},zo=class extends Os{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Or=class extends Mn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Pe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Yf=new We,qh=new as,Za=new bn,ja=new I,Vo=class extends At{constructor(e=new sn,t=new Or){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Za.copy(n.boundingSphere),Za.applyMatrix4(i),Za.radius+=r,e.ray.intersectsSphere(Za)===!1)return;Yf.copy(i).invert(),qh.copy(e.ray).applyMatrix4(Yf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),p=Math.min(l.count,o.start+o.count);for(let g=d,x=p;g<x;g++){let m=l.getX(g);ja.fromBufferAttribute(u,m),Kf(ja,m,c,i,e,t,this)}}else{let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let g=d,x=p;g<x;g++)ja.fromBufferAttribute(u,g),Kf(ja,g,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};Ho=class extends $t{constructor(e,t,n,i,r,o,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Go=class extends $t{constructor(e,t,n=hs,i,r,o,a=tn,c=tn,l,h=Ar,u=1){if(h!==Ar&&h!==Wr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,i,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Cr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Wo=class extends $t{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Xo=class s extends sn{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],p=[],g=0,x=[],m=n/2,f=0;v(),o===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new Kt(u,3)),this.setAttribute("normal",new Kt(d,3)),this.setAttribute("uv",new Kt(p,2));function v(){let _=new I,E=new I,A=0,C=(t-e)/n;for(let P=0;P<=r;P++){let M=[],S=P/r,D=S*(t-e)+e;for(let k=0;k<=i;k++){let Y=k/i,Z=Y*c+a,K=Math.sin(Z),F=Math.cos(Z);E.x=D*K,E.y=-S*n+m,E.z=D*F,u.push(E.x,E.y,E.z),_.set(K,C,F).normalize(),d.push(_.x,_.y,_.z),p.push(Y,1-S),M.push(g++)}x.push(M)}for(let P=0;P<i;P++)for(let M=0;M<r;M++){let S=x[M][P],D=x[M+1][P],k=x[M+1][P+1],Y=x[M][P+1];(e>0||M!==0)&&(h.push(S,D,Y),A+=3),(t>0||M!==r-1)&&(h.push(D,k,Y),A+=3)}l.addGroup(f,A,0),f+=A}function w(_){let E=g,A=new Oe,C=new I,P=0,M=_===!0?e:t,S=_===!0?1:-1;for(let k=1;k<=i;k++)u.push(0,m*S,0),d.push(0,S,0),p.push(.5,.5),g++;let D=g;for(let k=0;k<=i;k++){let Z=k/i*c+a,K=Math.cos(Z),F=Math.sin(Z);C.x=M*F,C.y=m*S,C.z=M*K,u.push(C.x,C.y,C.z),d.push(0,S,0),A.x=K*.5+.5,A.y=F*.5*S+.5,p.push(A.x,A.y),g++}for(let k=0;k<i;k++){let Y=E+k,Z=D+k;_===!0?h.push(Z,Z+1,Y):h.push(Z+1,Z,Y),P+=3}l.addGroup(f,P,_===!0?1:2),f+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Bs=class s extends sn{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,u=e/a,d=t/c,p=[],g=[],x=[],m=[];for(let f=0;f<h;f++){let v=f*d-o;for(let w=0;w<l;w++){let _=w*u-r;g.push(_,-v,0),x.push(0,0,1),m.push(w/a),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let v=0;v<a;v++){let w=v+l*f,_=v+l*(f+1),E=v+1+l*(f+1),A=v+1+l*f;p.push(w,_,A),p.push(_,E,A)}this.setIndex(p),this.setAttribute("position",new Kt(g,3)),this.setAttribute("normal",new Kt(x,3)),this.setAttribute("uv",new Kt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},qo=class s extends sn{constructor(e=.5,t=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],c=[],l=[],h=[],u=e,d=(t-e)/i,p=new I,g=new Oe;for(let x=0;x<=i;x++){for(let m=0;m<=n;m++){let f=r+m/n*o;p.x=u*Math.cos(f),p.y=u*Math.sin(f),c.push(p.x,p.y,p.z),l.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let x=0;x<i;x++){let m=x*(n+1);for(let f=0;f<n;f++){let v=f+m,w=v,_=v+n+1,E=v+n+2,A=v+1;a.push(w,_,A),a.push(_,E,A)}}this.setIndex(a),this.setAttribute("position",new Kt(c,3)),this.setAttribute("normal",new Kt(l,3)),this.setAttribute("uv",new Kt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},ki=class extends Mn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pu,this.normalScale=new Oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},wn=class extends ki{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Oe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Qe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Pe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Pe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Pe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},hl=class extends Mn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Np,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ul=class extends Mn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};zi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},dl=class extends zi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Is,endingEnd:Is}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ps:r=e,a=2*t-n;break;case Eo:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ps:o=e,c=2*n-t;break;case Eo:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(n-t)/(i-t),x=g*g,m=x*g,f=-d*m+2*d*x-d*g,v=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,w=(-1-p)*m+(1.5+p)*x+.5*g,_=p*m-p*x;for(let E=0;E!==a;++E)r[E]=f*o[h+E]+v*o[l+E]+w*o[c+E]+_*o[u+E];return r}},Yo=class extends zi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},fl=class extends zi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Tn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ja(t,this.TimeBufferType),this.values=Ja(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ja(e.times,Array),values:Ja(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new fl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Yo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new dl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ns:t=this.InterpolantFactoryMethodDiscrete;break;case Us:t=this.InterpolantFactoryMethodLinear;break;case Qa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ns;case this.InterpolantFactoryMethodLinear:return Us;case this.InterpolantFactoryMethodSmooth:return Qa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&Jg(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Qa,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(i)c=!0;else{let u=a*n,d=u-n,p=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[d+g]||x!==t[p+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let p=0;p!==n;++p)t[d+p]=t[u+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Tn.prototype.ValueTypeName="";Tn.prototype.TimeBufferType=Float32Array;Tn.prototype.ValueBufferType=Float32Array;Tn.prototype.DefaultInterpolation=Us;Vi=class extends Tn{constructor(e,t,n){super(e,t,n)}};Vi.prototype.ValueTypeName="bool";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=Ns;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;Ko=class extends Tn{constructor(e,t,n,i){super(e,t,n,i)}};Ko.prototype.ValueTypeName="color";gi=class extends Tn{constructor(e,t,n,i){super(e,t,n,i)}};gi.prototype.ValueTypeName="number";pl=class extends zi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t),l=e*a;for(let h=l+a;l!==h;l+=4)st.slerpFlat(r,0,o,l-a,o,l,c);return r}},xi=class extends Tn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new pl(this.times,this.values,this.getValueSize(),e)}};xi.prototype.ValueTypeName="quaternion";xi.prototype.InterpolantFactoryMethodSmooth=void 0;Hi=class extends Tn{constructor(e,t,n){super(e,t,n)}};Hi.prototype.ValueTypeName="string";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=Ns;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;yi=class extends Tn{constructor(e,t,n,i){super(e,t,n,i)}};yi.prototype.ValueTypeName="vector";ks=class{constructor(e="",t=-1,n=[],i=fc){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Jn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(tx(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Tn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=Qg(c);c=$f(c,1,h),l=$f(l,1,h),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new gi(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],h=l.name.match(r);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(l)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,p,g,x){if(p.length!==0){let m=[],f=[];Kp(p,m,f,g),m.length!==0&&x.push(new u(d,m,f))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let d=l[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let p={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let x=0;x<d[g].morphTargets.length;x++)p[d[g].morphTargets[x]]=-1;for(let x in p){let m=[],f=[];for(let v=0;v!==d[g].morphTargets.length;++v){let w=d[g];m.push(w.time),f.push(w.morphTarget===x?1:0)}i.push(new gi(".morphTargetInfluence["+x+"]",m,f))}c=p.length*o}else{let p=".bones["+t[u].name+"]";n(yi,p+".position",d,"pos",i),n(xi,p+".quaternion",d,"rot",i),n(yi,p+".scale",d,"scl",i)}}return i.length===0?null:new this(r,c,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};fi={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},ml=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let p=l[u],g=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},$p=new ml,_i=class{constructor(e){this.manager=e!==void 0?e:$p,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};_i.DEFAULT_MATERIAL_NAME="__DEFAULT";Oi={},Yh=class extends Error{constructor(e,t){super(e),this.response=t}},Br=class extends _i{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=fi.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Oi[e]!==void 0){Oi[e].push({onLoad:t,onProgress:n,onError:i});return}Oi[e]=[],Oi[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Oi[e],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),p=d?parseInt(d):0,g=p!==0,x=0,m=new ReadableStream({start(f){v();function v(){u.read().then(({done:w,value:_})=>{if(w)f.close();else{x+=_.byteLength;let E=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:p});for(let A=0,C=h.length;A<C;A++){let P=h[A];P.onProgress&&P.onProgress(E)}f.enqueue(_),v()}},w=>{f.error(w)})}}});return new Response(m)}else throw new Yh(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,p=new TextDecoder(d);return l.arrayBuffer().then(g=>p.decode(g))}}}).then(l=>{fi.add(`file:${e}`,l);let h=Oi[e];delete Oi[e];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onLoad&&p.onLoad(l)}}).catch(l=>{let h=Oi[e];if(h===void 0)throw this.manager.itemError(e),l;delete Oi[e];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onError&&p.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Sr=new WeakMap,gl=class extends _i{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=fi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=Sr.get(o);u===void 0&&(u=[],Sr.set(o,u)),u.push({onLoad:t,onError:i})}return o}let a=Er("img");function c(){h(),t&&t(this);let u=Sr.get(this)||[];for(let d=0;d<u.length;d++){let p=u[d];p.onLoad&&p.onLoad(this)}Sr.delete(this),r.manager.itemEnd(e)}function l(u){h(),i&&i(u),fi.remove(`image:${e}`);let d=Sr.get(this)||[];for(let p=0;p<d.length;p++){let g=d[p];g.onError&&g.onError(u)}Sr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),fi.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}},zs=class extends _i{constructor(e){super(e)}load(e,t,n,i){let r=new $t,o=new gl(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},Vs=class extends At{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Pe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},$o=class extends Vs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Vh=new We,Zf=new I,jf=new I,Zo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Oe(512,512),this.mapType=ii,this.map=null,this.mapPass=null,this.matrix=new We,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ur,this._frameExtents=new Oe(1,1),this._viewportCount=1,this._viewports=[new lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Zf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Zf),jf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(jf),t.updateMatrixWorld(),Vh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vh,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Vh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Kh=class extends Zo{constructor(){super(new Wt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Fs*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},jo=class extends Vs{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Kh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Jf=new We,wo=new I,Hh=new I,$h=class extends Zo{constructor(){super(new Wt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Oe(4,2),this._viewportCount=6,this._viewports=[new lt(2,1,1,1),new lt(0,1,1,1),new lt(3,1,1,1),new lt(1,1,1,1),new lt(3,0,1,1),new lt(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),wo.setFromMatrixPosition(e.matrixWorld),n.position.copy(wo),Hh.copy(n.position),Hh.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Hh),n.updateMatrixWorld(),i.makeTranslation(-wo.x,-wo.y,-wo.z),Jf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jf,n.coordinateSystem,n.reversedDepth)}},Jo=class extends Vs{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new $h}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Hs=class extends Do{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Zh=class extends Zo{constructor(){super(new Hs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Gs=class extends Vs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.shadow=new Zh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Gi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Gh=new WeakMap,Qo=class extends _i{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=fi.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{if(Gh.has(o)===!0)i&&i(Gh.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return fi.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),Gh.set(c,l),fi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});fi.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},xl=class extends Wt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},yl=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,r,o;switch(t){case"quaternion":i=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,r=e*i+i,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[r+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,r,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let c=t*this._origIndex;this._mixBufferRegion(n,i,c,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){a.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let r=n,o=i;r!==o;++r)t[r]=t[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,r){if(i>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,i){st.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,r){let o=this._workIndex*r;st.multiplyQuaternionsFlat(e,o,e,t,e,n),st.slerpFlat(e,t,e,t,e,o,i)}_lerp(e,t,n,i,r){let o=1-i;for(let a=0;a!==r;++a){let c=t+a;e[c]=e[c]*o+e[n+a]*i}}_lerpAdditive(e,t,n,i,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[n+o]*i}}},bu="\\[\\]\\.:\\/",nx=new RegExp("["+bu+"]","g"),Mu="[^"+bu+"]",ix="[^"+bu.replace("\\.","")+"]",sx=/((?:WC+[\/:])*)/.source.replace("WC",Mu),rx=/(WCOD+)?/.source.replace("WCOD",ix),ox=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Mu),ax=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Mu),lx=new RegExp("^"+sx+rx+ox+ax+"$"),cx=["material","materials","bones","map"],jh=class{constructor(e,t,n){let i=n||gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},gt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(nx,"")}static parseTrackName(e){let t=lx.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);cx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[i];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};gt.Composite=jh;gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};gt.prototype.GetterByBindingType=[gt.prototype._getValue_direct,gt.prototype._getValue_array,gt.prototype._getValue_arrayElement,gt.prototype._getValue_toArray];gt.prototype.SetterByBindingTypeAndVersioning=[[gt.prototype._setValue_direct,gt.prototype._setValue_direct_setNeedsUpdate,gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_array,gt.prototype._setValue_array_setNeedsUpdate,gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_arrayElement,gt.prototype._setValue_arrayElement_setNeedsUpdate,gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_fromArray,gt.prototype._setValue_fromArray_setNeedsUpdate,gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];_l=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let r=t.tracks,o=r.length,a=new Array(o),c={endingStart:Is,endingEnd:Is};for(let l=0;l!==o;++l){let h=r[l].createInterpolant(null);a[l]=h,h.settings=c}this._interpolantSettings=c,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=dc,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let i=this._clip.duration,r=e._clip.duration,o=r/i,a=i/r;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,r=i.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);let c=a.parameterPositions,l=a.sampleValues;return c[0]=r,c[1]=r+n,l[0]=e/o,l[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let c=(e-r)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case Dp:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(o),l[h].accumulateAdditive(a);break;case fc:default:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(o),l[h].accumulate(i,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,r=this._loopCount,o=n===Lp;if(e===0)return r===-1?i:o&&(r&1)===1?t-i:i;if(n===uc){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=t||i<0){let a=Math.floor(i/t);i-=t*a,r+=Math.abs(a);let c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let l=e<0;this._setEndings(l,!l,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(o&&(r&1)===1)return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings;n?(i.endingStart=Ps,i.endingEnd=Ps):(e?i.endingStart=this.zeroSlopeAtStart?Ps:Is:i.endingStart=Eo,t?i.endingEnd=this.zeroSlopeAtEnd?Ps:Is:i.endingEnd=Eo)}_scheduleFading(e,t,n){let i=this._mixer,r=i.time,o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,c=o.sampleValues;return a[0]=r,c[0]=t,a[1]=r+e,c[1]=n,this}},hx=new Float32Array(1),ea=class extends pi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,r=i.length,o=e._propertyBindings,a=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName,h=l[c];h===void 0&&(h={},l[c]=h);for(let u=0;u!==r;++u){let d=i[u],p=d.name,g=h[p];if(g!==void 0)++g.referenceCount,o[u]=g;else{if(g=o[u],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,c,p));continue}let x=t&&t._propertyBindings[u].binding.parsedPath;g=new yl(gt.create(n,p,x),d.ValueTypeName,d.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,c,p),o[u]=g}a[u].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,r=this._actionsByClip[i];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,r=this._actionsByClip,o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=i.length,i.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o[r],c=a.knownActions,l=c[c.length-1],h=e._byClipCacheIndex;l._byClipCacheIndex=h,c[h]=l,c.pop(),e._byClipCacheIndex=null;let u=a.actionByRoot,d=(e._localRoot||this._root).uuid;delete u[d],c.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,r=this._bindings,o=i[t];o===void 0&&(o={},i[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[i],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[i]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new Yo(new Float32Array(2),new Float32Array(2),1,hx),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,r=t[i];e.__cacheIndex=i,t[i]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let i=t||this._root,r=i.uuid,o=typeof e=="string"?ks.findByName(i,e):e,a=o!==null?o.uuid:e,c=this._actionsByClip[a],l=null;if(n===void 0&&(o!==null?n=o.blendMode:n=fc),c!==void 0){let u=c.actionByRoot[r];if(u!==void 0&&u.blendMode===n)return u;l=c.knownActions[0],o===null&&(o=l._clip)}if(o===null)return null;let h=new _l(this,o,t,n);return this._bindAction(h,l),this._addInactiveAction(h,a,r),h}existingAction(e,t){let n=t||this._root,i=n.uuid,r=typeof e=="string"?ks.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(i,e,r,o);let a=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)a[l].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){let o=r.knownActions;for(let a=0,c=o.length;a!==c;++a){let l=o[a];this._deactivateAction(l);let h=l._cacheIndex,u=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(l)}delete i[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,c=a[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}let i=this._bindingsByRootAndName,r=i[t];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},Qf=new We,kr=class{constructor(e,t,n=0,i=1/0){this.ray=new as(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Ir,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Qf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Qf),this}intersectObject(e,t=!0,n=[]){return Jh(e,this,n,t),n.sort(ep),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)Jh(e[i],this,n,t);return n.sort(ep),n}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180")});function _m(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function fx(s){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,l,h),a.onUploadCallback();let p;if(l instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=s.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=s.HALF_FLOAT:p=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=s.SHORT;else if(l instanceof Uint32Array)p=s.UNSIGNED_INT;else if(l instanceof Int32Array)p=s.INT;else if(l instanceof Int8Array)p=s.BYTE;else if(l instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(s.bindBuffer(l,a),u.length===0)s.bufferSubData(l,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){let g=u[d],x=u[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){let x=u[p];s.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(s.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}function K_(s,e,t,n,i,r,o){let a=new Pe(0),c=r===!0?0:1,l,h,u=null,d=0,p=null;function g(w){let _=w.isScene===!0?w.background:null;return _&&_.isTexture&&(_=(w.backgroundBlurriness>0?t:e).get(_)),_}function x(w){let _=!1,E=g(w);E===null?f(a,c):E&&E.isColor&&(f(E,1),_=!0);let A=s.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(w,_){let E=g(_);E&&(E.isCubeTexture||E.mapping===ta)?(h===void 0&&(h=new wt(new Pr(1,1,1),new yn({name:"BackgroundCubeMaterial",uniforms:Ys(bi.backgroundCube.uniforms),vertexShader:bi.backgroundCube.vertexShader,fragmentShader:bi.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,C,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Ks.copy(_.backgroundRotation),Ks.x*=-1,Ks.y*=-1,Ks.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Ks.y*=-1,Ks.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Y_.makeRotationFromEuler(Ks)),h.material.toneMapped=it.getTransfer(E.colorSpace)!==dt,(u!==E||d!==E.version||p!==s.toneMapping)&&(h.material.needsUpdate=!0,u=E,d=E.version,p=s.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new wt(new Bs(2,2),new yn({name:"BackgroundMaterial",uniforms:Ys(bi.background.uniforms),vertexShader:bi.background.vertexShader,fragmentShader:bi.background.fragmentShader,side:Qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=it.getTransfer(E.colorSpace)!==dt,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||d!==E.version||p!==s.toneMapping)&&(l.material.needsUpdate=!0,u=E,d=E.version,p=s.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function f(w,_){w.getRGB(pc,vu(s)),n.buffers.color.setClear(pc.r,pc.g,pc.b,_,o)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(w,_=1){a.set(w),c=_,f(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(w){c=w,f(a,c)},render:x,addToRenderList:m,dispose:v}}function $_(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,o=!1;function a(S,D,k,Y,Z){let K=!1,F=u(Y,k,D);r!==F&&(r=F,l(r.object)),K=p(S,Y,k,Z),K&&g(S,Y,k,Z),Z!==null&&e.update(Z,s.ELEMENT_ARRAY_BUFFER),(K||o)&&(o=!1,_(S,D,k,Y),Z!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(Z).buffer))}function c(){return s.createVertexArray()}function l(S){return s.bindVertexArray(S)}function h(S){return s.deleteVertexArray(S)}function u(S,D,k){let Y=k.wireframe===!0,Z=n[S.id];Z===void 0&&(Z={},n[S.id]=Z);let K=Z[D.id];K===void 0&&(K={},Z[D.id]=K);let F=K[Y];return F===void 0&&(F=d(c()),K[Y]=F),F}function d(S){let D=[],k=[],Y=[];for(let Z=0;Z<t;Z++)D[Z]=0,k[Z]=0,Y[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:k,attributeDivisors:Y,object:S,attributes:{},index:null}}function p(S,D,k,Y){let Z=r.attributes,K=D.attributes,F=0,H=k.getAttributes();for(let z in H)if(H[z].location>=0){let ne=Z[z],ae=K[z];if(ae===void 0&&(z==="instanceMatrix"&&S.instanceMatrix&&(ae=S.instanceMatrix),z==="instanceColor"&&S.instanceColor&&(ae=S.instanceColor)),ne===void 0||ne.attribute!==ae||ae&&ne.data!==ae.data)return!0;F++}return r.attributesNum!==F||r.index!==Y}function g(S,D,k,Y){let Z={},K=D.attributes,F=0,H=k.getAttributes();for(let z in H)if(H[z].location>=0){let ne=K[z];ne===void 0&&(z==="instanceMatrix"&&S.instanceMatrix&&(ne=S.instanceMatrix),z==="instanceColor"&&S.instanceColor&&(ne=S.instanceColor));let ae={};ae.attribute=ne,ne&&ne.data&&(ae.data=ne.data),Z[z]=ae,F++}r.attributes=Z,r.attributesNum=F,r.index=Y}function x(){let S=r.newAttributes;for(let D=0,k=S.length;D<k;D++)S[D]=0}function m(S){f(S,0)}function f(S,D){let k=r.newAttributes,Y=r.enabledAttributes,Z=r.attributeDivisors;k[S]=1,Y[S]===0&&(s.enableVertexAttribArray(S),Y[S]=1),Z[S]!==D&&(s.vertexAttribDivisor(S,D),Z[S]=D)}function v(){let S=r.newAttributes,D=r.enabledAttributes;for(let k=0,Y=D.length;k<Y;k++)D[k]!==S[k]&&(s.disableVertexAttribArray(k),D[k]=0)}function w(S,D,k,Y,Z,K,F){F===!0?s.vertexAttribIPointer(S,D,k,Z,K):s.vertexAttribPointer(S,D,k,Y,Z,K)}function _(S,D,k,Y){x();let Z=Y.attributes,K=k.getAttributes(),F=D.defaultAttributeValues;for(let H in K){let z=K[H];if(z.location>=0){let ce=Z[H];if(ce===void 0&&(H==="instanceMatrix"&&S.instanceMatrix&&(ce=S.instanceMatrix),H==="instanceColor"&&S.instanceColor&&(ce=S.instanceColor)),ce!==void 0){let ne=ce.normalized,ae=ce.itemSize,ze=e.get(ce);if(ze===void 0)continue;let qe=ze.buffer,Ve=ze.type,X=ze.bytesPerElement,L=Ve===s.INT||Ve===s.UNSIGNED_INT||ce.gpuType===Il;if(ce.isInterleavedBufferAttribute){let V=ce.data,Q=V.stride,he=ce.offset;if(V.isInstancedInterleavedBuffer){for(let te=0;te<z.locationSize;te++)f(z.location+te,V.meshPerAttribute);S.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let te=0;te<z.locationSize;te++)m(z.location+te);s.bindBuffer(s.ARRAY_BUFFER,qe);for(let te=0;te<z.locationSize;te++)w(z.location+te,ae/z.locationSize,Ve,ne,Q*X,(he+ae/z.locationSize*te)*X,L)}else{if(ce.isInstancedBufferAttribute){for(let V=0;V<z.locationSize;V++)f(z.location+V,ce.meshPerAttribute);S.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let V=0;V<z.locationSize;V++)m(z.location+V);s.bindBuffer(s.ARRAY_BUFFER,qe);for(let V=0;V<z.locationSize;V++)w(z.location+V,ae/z.locationSize,Ve,ne,ae*X,ae/z.locationSize*V*X,L)}}else if(F!==void 0){let ne=F[H];if(ne!==void 0)switch(ne.length){case 2:s.vertexAttrib2fv(z.location,ne);break;case 3:s.vertexAttrib3fv(z.location,ne);break;case 4:s.vertexAttrib4fv(z.location,ne);break;default:s.vertexAttrib1fv(z.location,ne)}}}}v()}function E(){P();for(let S in n){let D=n[S];for(let k in D){let Y=D[k];for(let Z in Y)h(Y[Z].object),delete Y[Z];delete D[k]}delete n[S]}}function A(S){if(n[S.id]===void 0)return;let D=n[S.id];for(let k in D){let Y=D[k];for(let Z in Y)h(Y[Z].object),delete Y[Z];delete D[k]}delete n[S.id]}function C(S){for(let D in n){let k=n[D];if(k[S.id]===void 0)continue;let Y=k[S.id];for(let Z in Y)h(Y[Z].object),delete Y[Z];delete k[S.id]}}function P(){M(),o=!0,r!==i&&(r=i,l(r.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:P,resetDefaultState:M,dispose:E,releaseStatesOfGeometry:A,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function Z_(s,e,t){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];t.update(p,n,1)}function c(l,h,u,d){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)o(l[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];t.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function j_(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(C){return!(C!==Nn&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let P=C===Hr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==ii&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==zn&&!P)}function c(C){if(C==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),f=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),w=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,A=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:v,maxVaryings:w,maxFragmentUniforms:_,vertexTextures:E,maxSamples:A}}function J_(s){let e=this,t=null,n=0,i=!1,r=!1,o=new kn,a=new Ye,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||i;return i=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,p){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,f=s.get(u);if(!i||g===null||g.length===0||r&&!m)r?h(null):l();else{let v=r?0:n,w=v*4,_=f.clippingState||null;c.value=_,_=h(g,d,w,p);for(let E=0;E!==w;++E)_[E]=t[E];f.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,p,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let f=p+x*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<f)&&(m=new Float32Array(f));for(let w=0,_=p;w!==x;++w,_+=4)o.copy(u[w]).applyMatrix4(v,a),o.normal.toArray(m,_),m[_+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function Q_(s){let e=new WeakMap;function t(o,a){return a===El?o.mapping=Ws:a===Rl&&(o.mapping=Xs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===El||a===Rl)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new al(c.height);return l.fromEquirectangularTexture(s,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}function tv(s){let e=[],t=[],n=[],i=s,r=s-Yr+1+Zp.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);t.push(a);let c=1/a;o>s-Yr?c=Zp[o-s+Yr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,x=3,m=2,f=1,v=new Float32Array(x*g*p),w=new Float32Array(m*g*p),_=new Float32Array(f*g*p);for(let A=0;A<p;A++){let C=A%3*2/3-1,P=A>2?0:-1,M=[C,P,0,C+2/3,P,0,C+2/3,P+1,0,C,P,0,C+2/3,P+1,0,C,P+1,0];v.set(M,x*g*A),w.set(d,m*g*A);let S=[A,A,A,A,A,A];_.set(S,f*g*A)}let E=new sn;E.setAttribute("position",new Tt(v,x)),E.setAttribute("uv",new Tt(w,m)),E.setAttribute("faceIndex",new Tt(_,f)),e.push(E),i>Yr&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Qp(s,e,t){let n=new mi(s,e,t);return n.texture.mapping=ta,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function mc(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function nv(s,e,t){let n=new Float32Array(js),i=new I(0,1,0);return new yn({name:"SphericalGaussianBlur",defines:{n:js,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:ku(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function em(){return new yn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ku(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function tm(){return new yn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ku(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function ku(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function iv(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===El||c===Rl,h=c===Ws||c===Xs;if(l||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new xc(s)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let p=a.image;return l&&p&&p.height>0||h&&p&&i(p)?(t===null&&(t=new xc(s)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function sv(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Rr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function rv(s,e,t,n){let i={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete i[d.id];let p=r.get(d);p&&(e.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let p in d)e.update(d[p],s.ARRAY_BUFFER)}function l(u){let d=[],p=u.index,g=u.attributes.position,x=0;if(p!==null){let v=p.array;x=p.version;for(let w=0,_=v.length;w<_;w+=3){let E=v[w+0],A=v[w+1],C=v[w+2];d.push(E,A,A,C,C,E)}}else if(g!==void 0){let v=g.array;x=g.version;for(let w=0,_=v.length/3-1;w<_;w+=3){let E=w+0,A=w+1,C=w+2;d.push(E,A,A,C,C,E)}}else return;let m=new(_u(d)?Lo:Po)(d,1);m.version=x;let f=r.get(u);f&&e.remove(f),r.set(u,m)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function ov(s,e,t){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,p){s.drawElements(n,p,r,d*o),t.update(p,n,1)}function l(d,p,g){g!==0&&(s.drawElementsInstanced(n,p,r,d*o,g),t.update(p,n,g))}function h(d,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];t.update(m,n,1)}function u(d,p,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)l(d[f]/o,p[f],x[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,x,0,g);let f=0;for(let v=0;v<g;v++)f+=p[v]*x[v];t.update(f,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function av(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function lv(s,e,t){let n=new WeakMap,i=new lt;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let M=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],w=0;p===!0&&(w=1),g===!0&&(w=2),x===!0&&(w=3);let _=a.attributes.position.count*w,E=1;_>e.maxTextureSize&&(E=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let A=new Float32Array(_*E*4*u),C=new Io(A,_,E,u);C.type=zn,C.needsUpdate=!0;let P=w*4;for(let S=0;S<u;S++){let D=m[S],k=f[S],Y=v[S],Z=_*E*4*S;for(let K=0;K<D.count;K++){let F=K*P;p===!0&&(i.fromBufferAttribute(D,K),A[Z+F+0]=i.x,A[Z+F+1]=i.y,A[Z+F+2]=i.z,A[Z+F+3]=0),g===!0&&(i.fromBufferAttribute(k,K),A[Z+F+4]=i.x,A[Z+F+5]=i.y,A[Z+F+6]=i.z,A[Z+F+7]=0),x===!0&&(i.fromBufferAttribute(Y,K),A[Z+F+8]=i.x,A[Z+F+9]=i.y,A[Z+F+10]=i.z,A[Z+F+11]=Y.itemSize===4?i.w:1)}}d={count:u,texture:C,size:new Oe(_,E)},n.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let p=0;for(let x=0;x<l.length;x++)p+=l[x];let g=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(s,"morphTargetBaseInfluence",g),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function cv(s,e,t,n){let i=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(i.get(u)!==l&&(e.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return u}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}function $r(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=im[i];if(r===void 0&&(r=new Float32Array(i),im[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Zt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function jt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function _c(s,e){let t=sm[e];t===void 0&&(t=new Int32Array(e),sm[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function hv(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function uv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;s.uniform2fv(this.addr,e),jt(t,e)}}function dv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Zt(t,e))return;s.uniform3fv(this.addr,e),jt(t,e)}}function fv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;s.uniform4fv(this.addr,e),jt(t,e)}}function pv(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),jt(t,e)}else{if(Zt(t,n))return;am.set(n),s.uniformMatrix2fv(this.addr,!1,am),jt(t,n)}}function mv(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),jt(t,e)}else{if(Zt(t,n))return;om.set(n),s.uniformMatrix3fv(this.addr,!1,om),jt(t,n)}}function gv(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),jt(t,e)}else{if(Zt(t,n))return;rm.set(n),s.uniformMatrix4fv(this.addr,!1,rm),jt(t,n)}}function xv(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function yv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;s.uniform2iv(this.addr,e),jt(t,e)}}function _v(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;s.uniform3iv(this.addr,e),jt(t,e)}}function vv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;s.uniform4iv(this.addr,e),jt(t,e)}}function bv(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Mv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;s.uniform2uiv(this.addr,e),jt(t,e)}}function Sv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;s.uniform3uiv(this.addr,e),jt(t,e)}}function wv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;s.uniform4uiv(this.addr,e),jt(t,e)}}function Tv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(nm.compareFunction=mu,r=nm):r=vm,t.setTexture2D(e||r,i)}function Av(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Mm,i)}function Ev(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Sm,i)}function Rv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||bm,i)}function Cv(s){switch(s){case 5126:return hv;case 35664:return uv;case 35665:return dv;case 35666:return fv;case 35674:return pv;case 35675:return mv;case 35676:return gv;case 5124:case 35670:return xv;case 35667:case 35671:return yv;case 35668:case 35672:return _v;case 35669:case 35673:return vv;case 5125:return bv;case 36294:return Mv;case 36295:return Sv;case 36296:return wv;case 35678:case 36198:case 36298:case 36306:case 35682:return Tv;case 35679:case 36299:case 36307:return Av;case 35680:case 36300:case 36308:case 36293:return Ev;case 36289:case 36303:case 36311:case 36292:return Rv}}function Iv(s,e){s.uniform1fv(this.addr,e)}function Pv(s,e){let t=$r(e,this.size,2);s.uniform2fv(this.addr,t)}function Lv(s,e){let t=$r(e,this.size,3);s.uniform3fv(this.addr,t)}function Dv(s,e){let t=$r(e,this.size,4);s.uniform4fv(this.addr,t)}function Nv(s,e){let t=$r(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Uv(s,e){let t=$r(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Fv(s,e){let t=$r(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Ov(s,e){s.uniform1iv(this.addr,e)}function Bv(s,e){s.uniform2iv(this.addr,e)}function kv(s,e){s.uniform3iv(this.addr,e)}function zv(s,e){s.uniform4iv(this.addr,e)}function Vv(s,e){s.uniform1uiv(this.addr,e)}function Hv(s,e){s.uniform2uiv(this.addr,e)}function Gv(s,e){s.uniform3uiv(this.addr,e)}function Wv(s,e){s.uniform4uiv(this.addr,e)}function Xv(s,e,t){let n=this.cache,i=e.length,r=_c(t,i);Zt(n,r)||(s.uniform1iv(this.addr,r),jt(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||vm,r[o])}function qv(s,e,t){let n=this.cache,i=e.length,r=_c(t,i);Zt(n,r)||(s.uniform1iv(this.addr,r),jt(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Mm,r[o])}function Yv(s,e,t){let n=this.cache,i=e.length,r=_c(t,i);Zt(n,r)||(s.uniform1iv(this.addr,r),jt(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||Sm,r[o])}function Kv(s,e,t){let n=this.cache,i=e.length,r=_c(t,i);Zt(n,r)||(s.uniform1iv(this.addr,r),jt(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||bm,r[o])}function $v(s){switch(s){case 5126:return Iv;case 35664:return Pv;case 35665:return Lv;case 35666:return Dv;case 35674:return Nv;case 35675:return Uv;case 35676:return Fv;case 5124:case 35670:return Ov;case 35667:case 35671:return Bv;case 35668:case 35672:return kv;case 35669:case 35673:return zv;case 5125:return Vv;case 36294:return Hv;case 36295:return Gv;case 36296:return Wv;case 35678:case 36198:case 36298:case 36306:case 35682:return Xv;case 35679:case 36299:case 36307:return qv;case 35680:case 36300:case 36308:case 36293:return Yv;case 36289:case 36303:case 36311:case 36292:return Kv}}function lm(s,e){s.seq.push(e),s.map[e.id]=e}function Zv(s,e,t){let n=s.name,i=n.length;for(Iu.lastIndex=0;;){let r=Iu.exec(n),o=Iu.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){lm(t,l===void 0?new Pu(a,s,e):new Lu(a,s,e));break}else{let u=t.map[a];u===void 0&&(u=new Du(a),lm(t,u)),t=u}}}function cm(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}function Qv(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function e1(s){it._getMatrix(hm,it.workingColorSpace,s);let e=`mat3( ${hm.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(s)){case Ro:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function um(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Qv(s.getShaderSource(e),a)}else return r}function t1(s,e){let t=e1(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function n1(s,e){let t;switch(e){case wp:t="Linear";break;case Tp:t="Reinhard";break;case Ap:t="Cineon";break;case Ep:t="ACESFilmic";break;case Cp:t="AgX";break;case Ip:t="Neutral";break;case Rp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function i1(){it.getLuminanceCoefficients(gc);let s=gc.x.toFixed(4),e=gc.y.toFixed(4),t=gc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function s1(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(aa).join(`
`)}function r1(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function o1(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function aa(s){return s!==""}function dm(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function fm(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Nu(s){return s.replace(a1,c1)}function c1(s,e){let t=$e[e];if(t===void 0){let n=l1.get(e);if(n!==void 0)t=$e[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Nu(t)}function pm(s){return s.replace(h1,u1)}function u1(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function mm(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function d1(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===eu?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===ip?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===vi&&(e="SHADOWMAP_TYPE_VSM"),e}function f1(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Ws:case Xs:e="ENVMAP_TYPE_CUBE";break;case ta:e="ENVMAP_TYPE_CUBE_UV";break}return e}function p1(s){let e="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===Xs&&(e="ENVMAP_MODE_REFRACTION"),e}function m1(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case su:e="ENVMAP_BLENDING_MULTIPLY";break;case Mp:e="ENVMAP_BLENDING_MIX";break;case Sp:e="ENVMAP_BLENDING_ADD";break}return e}function g1(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function x1(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=d1(t),l=f1(t),h=p1(t),u=m1(t),d=g1(t),p=s1(t),g=r1(r),x=i.createProgram(),m,f,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(aa).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(aa).join(`
`),f.length>0&&(f+=`
`)):(m=[mm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(aa).join(`
`),f=[mm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ti?"#define TONE_MAPPING":"",t.toneMapping!==ti?$e.tonemapping_pars_fragment:"",t.toneMapping!==ti?n1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,t1("linearToOutputTexel",t.outputColorSpace),i1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(aa).join(`
`)),o=Nu(o),o=dm(o,t),o=fm(o,t),a=Nu(a),a=dm(a,t),a=fm(a,t),o=pm(o),a=pm(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===xu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===xu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let w=v+m+o,_=v+f+a,E=cm(i,i.VERTEX_SHADER,w),A=cm(i,i.FRAGMENT_SHADER,_);i.attachShader(x,E),i.attachShader(x,A),t.index0AttributeName!==void 0?i.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function C(D){if(s.debug.checkShaderErrors){let k=i.getProgramInfoLog(x)||"",Y=i.getShaderInfoLog(E)||"",Z=i.getShaderInfoLog(A)||"",K=k.trim(),F=Y.trim(),H=Z.trim(),z=!0,ce=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,E,A);else{let ne=um(i,E,"vertex"),ae=um(i,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+K+`
`+ne+`
`+ae)}else K!==""?console.warn("THREE.WebGLProgram: Program Info Log:",K):(F===""||H==="")&&(ce=!1);ce&&(D.diagnostics={runnable:z,programLog:K,vertexShader:{log:F,prefix:m},fragmentShader:{log:H,prefix:f}})}i.deleteShader(E),i.deleteShader(A),P=new Kr(i,x),M=o1(i,x)}let P;this.getUniforms=function(){return P===void 0&&C(this),P};let M;this.getAttributes=function(){return M===void 0&&C(this),M};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=i.getProgramParameter(x,jv)),S},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Jv++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=A,this}function _1(s,e,t,n,i,r,o){let a=new Ir,c=new Uu,l=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,p=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,S,D,k,Y){let Z=k.fog,K=Y.geometry,F=M.isMeshStandardMaterial?k.environment:null,H=(M.isMeshStandardMaterial?t:e).get(M.envMap||F),z=H&&H.mapping===ta?H.image.height:null,ce=g[M.type];M.precision!==null&&(p=i.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));let ne=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,ae=ne!==void 0?ne.length:0,ze=0;K.morphAttributes.position!==void 0&&(ze=1),K.morphAttributes.normal!==void 0&&(ze=2),K.morphAttributes.color!==void 0&&(ze=3);let qe,Ve,X,L;if(ce){let rt=bi[ce];qe=rt.vertexShader,Ve=rt.fragmentShader}else qe=M.vertexShader,Ve=M.fragmentShader,c.update(M),X=c.getVertexShaderID(M),L=c.getFragmentShaderID(M);let V=s.getRenderTarget(),Q=s.state.buffers.depth.getReversed(),he=Y.isInstancedMesh===!0,te=Y.isBatchedMesh===!0,de=!!M.map,le=!!M.matcap,R=!!H,_e=!!M.aoMap,me=!!M.lightMap,ve=!!M.bumpMap,fe=!!M.normalMap,Be=!!M.displacementMap,ye=!!M.emissiveMap,Le=!!M.metalnessMap,tt=!!M.roughnessMap,Ze=M.anisotropy>0,T=M.clearcoat>0,y=M.dispersion>0,O=M.iridescence>0,G=M.sheen>0,j=M.transmission>0,$=Ze&&!!M.anisotropyMap,we=T&&!!M.clearcoatMap,se=T&&!!M.clearcoatNormalMap,Se=T&&!!M.clearcoatRoughnessMap,Te=O&&!!M.iridescenceMap,ie=O&&!!M.iridescenceThicknessMap,ge=G&&!!M.sheenColorMap,Ie=G&&!!M.sheenRoughnessMap,Ee=!!M.specularMap,pe=!!M.specularColorMap,Ue=!!M.specularIntensityMap,N=j&&!!M.transmissionMap,re=j&&!!M.thicknessMap,oe=!!M.gradientMap,xe=!!M.alphaMap,ee=M.alphaTest>0,J=!!M.alphaHash,Re=!!M.extensions,De=ti;M.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(De=s.toneMapping);let Je={shaderID:ce,shaderType:M.type,shaderName:M.name,vertexShader:qe,fragmentShader:Ve,defines:M.defines,customVertexShaderID:X,customFragmentShaderID:L,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:te,batchingColor:te&&Y._colorsTexture!==null,instancing:he,instancingColor:he&&Y.instanceColor!==null,instancingMorph:he&&Y.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:V===null?s.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:nn,alphaToCoverage:!!M.alphaToCoverage,map:de,matcap:le,envMap:R,envMapMode:R&&H.mapping,envMapCubeUVHeight:z,aoMap:_e,lightMap:me,bumpMap:ve,normalMap:fe,displacementMap:d&&Be,emissiveMap:ye,normalMapObjectSpace:fe&&M.normalMapType===Fp,normalMapTangentSpace:fe&&M.normalMapType===pu,metalnessMap:Le,roughnessMap:tt,anisotropy:Ze,anisotropyMap:$,clearcoat:T,clearcoatMap:we,clearcoatNormalMap:se,clearcoatRoughnessMap:Se,dispersion:y,iridescence:O,iridescenceMap:Te,iridescenceThicknessMap:ie,sheen:G,sheenColorMap:ge,sheenRoughnessMap:Ie,specularMap:Ee,specularColorMap:pe,specularIntensityMap:Ue,transmission:j,transmissionMap:N,thicknessMap:re,gradientMap:oe,opaque:M.transparent===!1&&M.blending===Ls&&M.alphaToCoverage===!1,alphaMap:xe,alphaTest:ee,alphaHash:J,combine:M.combine,mapUv:de&&x(M.map.channel),aoMapUv:_e&&x(M.aoMap.channel),lightMapUv:me&&x(M.lightMap.channel),bumpMapUv:ve&&x(M.bumpMap.channel),normalMapUv:fe&&x(M.normalMap.channel),displacementMapUv:Be&&x(M.displacementMap.channel),emissiveMapUv:ye&&x(M.emissiveMap.channel),metalnessMapUv:Le&&x(M.metalnessMap.channel),roughnessMapUv:tt&&x(M.roughnessMap.channel),anisotropyMapUv:$&&x(M.anisotropyMap.channel),clearcoatMapUv:we&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:se&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Te&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:Ie&&x(M.sheenRoughnessMap.channel),specularMapUv:Ee&&x(M.specularMap.channel),specularColorMapUv:pe&&x(M.specularColorMap.channel),specularIntensityMapUv:Ue&&x(M.specularIntensityMap.channel),transmissionMapUv:N&&x(M.transmissionMap.channel),thicknessMapUv:re&&x(M.thicknessMap.channel),alphaMapUv:xe&&x(M.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(fe||Ze),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:Y.isPoints===!0&&!!K.attributes.uv&&(de||xe),fog:!!Z,useFog:M.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Q,skinning:Y.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:ae,morphTextureStride:ze,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&D.length>0,shadowMapType:s.shadowMap.type,toneMapping:De,decodeVideoTexture:de&&M.map.isVideoTexture===!0&&it.getTransfer(M.map.colorSpace)===dt,decodeVideoTextureEmissive:ye&&M.emissiveMap.isVideoTexture===!0&&it.getTransfer(M.emissiveMap.colorSpace)===dt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===An,flipSided:M.side===rn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Re&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Re&&M.extensions.multiDraw===!0||te)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Je.vertexUv1s=l.has(1),Je.vertexUv2s=l.has(2),Je.vertexUv3s=l.has(3),l.clear(),Je}function f(M){let S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(let D in M.defines)S.push(D),S.push(M.defines[D]);return M.isRawShaderMaterial===!1&&(v(S,M),w(S,M),S.push(s.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function v(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapCubeUVHeight),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.morphAttributeCount),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function w(M,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),M.push(a.mask)}function _(M){let S=g[M.type],D;if(S){let k=bi[S];D=Yp.clone(k.uniforms)}else D=M.uniforms;return D}function E(M,S){let D;for(let k=0,Y=h.length;k<Y;k++){let Z=h[k];if(Z.cacheKey===S){D=Z,++D.usedTimes;break}}return D===void 0&&(D=new x1(s,S,M,r),h.push(D)),D}function A(M){if(--M.usedTimes===0){let S=h.indexOf(M);h[S]=h[h.length-1],h.pop(),M.destroy()}}function C(M){c.remove(M)}function P(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:_,acquireProgram:E,releaseProgram:A,releaseShaderCache:C,programs:h,dispose:P}}function v1(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function b1(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function gm(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function xm(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(u,d,p,g,x,m){let f=s[e];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},s[e]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=x,f.group=m),e++,f}function a(u,d,p,g,x,m){let f=o(u,d,p,g,x,m);p.transmission>0?n.push(f):p.transparent===!0?i.push(f):t.push(f)}function c(u,d,p,g,x,m){let f=o(u,d,p,g,x,m);p.transmission>0?n.unshift(f):p.transparent===!0?i.unshift(f):t.unshift(f)}function l(u,d){t.length>1&&t.sort(u||b1),n.length>1&&n.sort(d||gm),i.length>1&&i.sort(d||gm)}function h(){for(let u=e,d=s.length;u<d;u++){let p=s[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:h,sort:l}}function M1(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new xm,s.set(n,[o])):i>=r.length?(o=new xm,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function S1(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new Pe};break;case"SpotLight":t={position:new I,direction:new I,color:new Pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Pe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Pe,groundColor:new Pe};break;case"RectAreaLight":t={color:new Pe,position:new I,halfWidth:new I,halfHeight:new I};break}return s[e.id]=t,t}}}function w1(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}function A1(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function E1(s){let e=new S1,t=w1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new I);let i=new I,r=new We,o=new We;function a(l){let h=0,u=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let p=0,g=0,x=0,m=0,f=0,v=0,w=0,_=0,E=0,A=0,C=0;l.sort(A1);for(let M=0,S=l.length;M<S;M++){let D=l[M],k=D.color,Y=D.intensity,Z=D.distance,K=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=k.r*Y,u+=k.g*Y,d+=k.b*Y;else if(D.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(D.sh.coefficients[F],Y);C++}else if(D.isDirectionalLight){let F=e.get(D);if(F.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let H=D.shadow,z=t.get(D);z.shadowIntensity=H.intensity,z.shadowBias=H.bias,z.shadowNormalBias=H.normalBias,z.shadowRadius=H.radius,z.shadowMapSize=H.mapSize,n.directionalShadow[p]=z,n.directionalShadowMap[p]=K,n.directionalShadowMatrix[p]=D.shadow.matrix,v++}n.directional[p]=F,p++}else if(D.isSpotLight){let F=e.get(D);F.position.setFromMatrixPosition(D.matrixWorld),F.color.copy(k).multiplyScalar(Y),F.distance=Z,F.coneCos=Math.cos(D.angle),F.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),F.decay=D.decay,n.spot[x]=F;let H=D.shadow;if(D.map&&(n.spotLightMap[E]=D.map,E++,H.updateMatrices(D),D.castShadow&&A++),n.spotLightMatrix[x]=H.matrix,D.castShadow){let z=t.get(D);z.shadowIntensity=H.intensity,z.shadowBias=H.bias,z.shadowNormalBias=H.normalBias,z.shadowRadius=H.radius,z.shadowMapSize=H.mapSize,n.spotShadow[x]=z,n.spotShadowMap[x]=K,_++}x++}else if(D.isRectAreaLight){let F=e.get(D);F.color.copy(k).multiplyScalar(Y),F.halfWidth.set(D.width*.5,0,0),F.halfHeight.set(0,D.height*.5,0),n.rectArea[m]=F,m++}else if(D.isPointLight){let F=e.get(D);if(F.color.copy(D.color).multiplyScalar(D.intensity),F.distance=D.distance,F.decay=D.decay,D.castShadow){let H=D.shadow,z=t.get(D);z.shadowIntensity=H.intensity,z.shadowBias=H.bias,z.shadowNormalBias=H.normalBias,z.shadowRadius=H.radius,z.shadowMapSize=H.mapSize,z.shadowCameraNear=H.camera.near,z.shadowCameraFar=H.camera.far,n.pointShadow[g]=z,n.pointShadowMap[g]=K,n.pointShadowMatrix[g]=D.shadow.matrix,w++}n.point[g]=F,g++}else if(D.isHemisphereLight){let F=e.get(D);F.skyColor.copy(D.color).multiplyScalar(Y),F.groundColor.copy(D.groundColor).multiplyScalar(Y),n.hemi[f]=F,f++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=be.LTC_FLOAT_1,n.rectAreaLTC2=be.LTC_FLOAT_2):(n.rectAreaLTC1=be.LTC_HALF_1,n.rectAreaLTC2=be.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let P=n.hash;(P.directionalLength!==p||P.pointLength!==g||P.spotLength!==x||P.rectAreaLength!==m||P.hemiLength!==f||P.numDirectionalShadows!==v||P.numPointShadows!==w||P.numSpotShadows!==_||P.numSpotMaps!==E||P.numLightProbes!==C)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=_+E-A,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=C,P.directionalLength=p,P.pointLength=g,P.spotLength=x,P.rectAreaLength=m,P.hemiLength=f,P.numDirectionalShadows=v,P.numPointShadows=w,P.numSpotShadows=_,P.numSpotMaps=E,P.numLightProbes=C,n.version=T1++)}function c(l,h){let u=0,d=0,p=0,g=0,x=0,m=h.matrixWorldInverse;for(let f=0,v=l.length;f<v;f++){let w=l[f];if(w.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(w.matrixWorld),i.setFromMatrixPosition(w.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),u++}else if(w.isSpotLight){let _=n.spot[p];_.position.setFromMatrixPosition(w.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(w.matrixWorld),i.setFromMatrixPosition(w.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),p++}else if(w.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(w.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(w.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(w.width*.5,0,0),_.halfHeight.set(0,w.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(w.isPointLight){let _=n.point[d];_.position.setFromMatrixPosition(w.matrixWorld),_.position.applyMatrix4(m),d++}else if(w.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(w.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:n}}function ym(s){let e=new E1(s),t=[],n=[];function i(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function R1(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new ym(s),e.set(i,[a])):r>=o.length?(a=new ym(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}function P1(s,e,t){let n=new Ur,i=new Oe,r=new Oe,o=new lt,a=new hl({depthPacking:Up}),c=new ul,l={},h=t.maxTextureSize,u={[Qn]:rn,[rn]:Qn,[An]:An},d=new yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Oe},radius:{value:4}},vertexShader:C1,fragmentShader:I1}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new sn;g.setAttribute("position",new Tt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new wt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=eu;let f=this.type;this.render=function(A,C,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let M=s.getRenderTarget(),S=s.getActiveCubeFace(),D=s.getActiveMipmapLevel(),k=s.state;k.setBlending(Wi),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let Y=f!==vi&&this.type===vi,Z=f===vi&&this.type!==vi;for(let K=0,F=A.length;K<F;K++){let H=A[K],z=H.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",H,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;i.copy(z.mapSize);let ce=z.getFrameExtents();if(i.multiply(ce),r.copy(z.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/ce.x),i.x=r.x*ce.x,z.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/ce.y),i.y=r.y*ce.y,z.mapSize.y=r.y)),z.map===null||Y===!0||Z===!0){let ae=this.type!==vi?{minFilter:tn,magFilter:tn}:{};z.map!==null&&z.map.dispose(),z.map=new mi(i.x,i.y,ae),z.map.texture.name=H.name+".shadowMap",z.camera.updateProjectionMatrix()}s.setRenderTarget(z.map),s.clear();let ne=z.getViewportCount();for(let ae=0;ae<ne;ae++){let ze=z.getViewport(ae);o.set(r.x*ze.x,r.y*ze.y,r.x*ze.z,r.y*ze.w),k.viewport(o),z.updateMatrices(H,ae),n=z.getFrustum(),_(C,P,z.camera,H,this.type)}z.isPointLightShadow!==!0&&this.type===vi&&v(z,P),z.needsUpdate=!1}f=this.type,m.needsUpdate=!1,s.setRenderTarget(M,S,D)};function v(A,C){let P=e.update(x);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new mi(i.x,i.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,s.setRenderTarget(A.mapPass),s.clear(),s.renderBufferDirect(C,null,P,d,x,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,s.setRenderTarget(A.map),s.clear(),s.renderBufferDirect(C,null,P,p,x,null)}function w(A,C,P,M){let S=null,D=P.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(D!==void 0)S=D;else if(S=P.isPointLight===!0?c:a,s.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let k=S.uuid,Y=C.uuid,Z=l[k];Z===void 0&&(Z={},l[k]=Z);let K=Z[Y];K===void 0&&(K=S.clone(),Z[Y]=K,C.addEventListener("dispose",E)),S=K}if(S.visible=C.visible,S.wireframe=C.wireframe,M===vi?S.side=C.shadowSide!==null?C.shadowSide:C.side:S.side=C.shadowSide!==null?C.shadowSide:u[C.side],S.alphaMap=C.alphaMap,S.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,S.map=C.map,S.clipShadows=C.clipShadows,S.clippingPlanes=C.clippingPlanes,S.clipIntersection=C.clipIntersection,S.displacementMap=C.displacementMap,S.displacementScale=C.displacementScale,S.displacementBias=C.displacementBias,S.wireframeLinewidth=C.wireframeLinewidth,S.linewidth=C.linewidth,P.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let k=s.properties.get(S);k.light=P}return S}function _(A,C,P,M,S){if(A.visible===!1)return;if(A.layers.test(C.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&S===vi)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,A.matrixWorld);let Y=e.update(A),Z=A.material;if(Array.isArray(Z)){let K=Y.groups;for(let F=0,H=K.length;F<H;F++){let z=K[F],ce=Z[z.materialIndex];if(ce&&ce.visible){let ne=w(A,ce,M,S);A.onBeforeShadow(s,A,C,P,Y,ne,z),s.renderBufferDirect(P,null,Y,ne,A,z),A.onAfterShadow(s,A,C,P,Y,ne,z)}}}else if(Z.visible){let K=w(A,Z,M,S);A.onBeforeShadow(s,A,C,P,Y,K,null),s.renderBufferDirect(P,null,Y,K,A,null),A.onAfterShadow(s,A,C,P,Y,K,null)}}let k=A.children;for(let Y=0,Z=k.length;Y<Z;Y++)_(k[Y],C,P,M,S)}function E(A){A.target.removeEventListener("dispose",E);for(let P in l){let M=l[P],S=A.target.uuid;S in M&&(M[S].dispose(),delete M[S])}}}function D1(s,e){function t(){let N=!1,re=new lt,oe=null,xe=new lt(0,0,0,0);return{setMask:function(ee){oe!==ee&&!N&&(s.colorMask(ee,ee,ee,ee),oe=ee)},setLocked:function(ee){N=ee},setClear:function(ee,J,Re,De,Je){Je===!0&&(ee*=De,J*=De,Re*=De),re.set(ee,J,Re,De),xe.equals(re)===!1&&(s.clearColor(ee,J,Re,De),xe.copy(re))},reset:function(){N=!1,oe=null,xe.set(-1,0,0,0)}}}function n(){let N=!1,re=!1,oe=null,xe=null,ee=null;return{setReversed:function(J){if(re!==J){let Re=e.get("EXT_clip_control");J?Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.ZERO_TO_ONE_EXT):Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.NEGATIVE_ONE_TO_ONE_EXT),re=J;let De=ee;ee=null,this.setClear(De)}},getReversed:function(){return re},setTest:function(J){J?V(s.DEPTH_TEST):Q(s.DEPTH_TEST)},setMask:function(J){oe!==J&&!N&&(s.depthMask(J),oe=J)},setFunc:function(J){if(re&&(J=L1[J]),xe!==J){switch(J){case vl:s.depthFunc(s.NEVER);break;case bl:s.depthFunc(s.ALWAYS);break;case Ml:s.depthFunc(s.LESS);break;case Ds:s.depthFunc(s.LEQUAL);break;case Sl:s.depthFunc(s.EQUAL);break;case wl:s.depthFunc(s.GEQUAL);break;case Tl:s.depthFunc(s.GREATER);break;case Al:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}xe=J}},setLocked:function(J){N=J},setClear:function(J){ee!==J&&(re&&(J=1-J),s.clearDepth(J),ee=J)},reset:function(){N=!1,oe=null,xe=null,ee=null,re=!1}}}function i(){let N=!1,re=null,oe=null,xe=null,ee=null,J=null,Re=null,De=null,Je=null;return{setTest:function(rt){N||(rt?V(s.STENCIL_TEST):Q(s.STENCIL_TEST))},setMask:function(rt){re!==rt&&!N&&(s.stencilMask(rt),re=rt)},setFunc:function(rt,Ht,en){(oe!==rt||xe!==Ht||ee!==en)&&(s.stencilFunc(rt,Ht,en),oe=rt,xe=Ht,ee=en)},setOp:function(rt,Ht,en){(J!==rt||Re!==Ht||De!==en)&&(s.stencilOp(rt,Ht,en),J=rt,Re=Ht,De=en)},setLocked:function(rt){N=rt},setClear:function(rt){Je!==rt&&(s.clearStencil(rt),Je=rt)},reset:function(){N=!1,re=null,oe=null,xe=null,ee=null,J=null,Re=null,De=null,Je=null}}}let r=new t,o=new n,a=new i,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,p=[],g=null,x=!1,m=null,f=null,v=null,w=null,_=null,E=null,A=null,C=new Pe(0,0,0),P=0,M=!1,S=null,D=null,k=null,Y=null,Z=null,K=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,H=0,z=s.getParameter(s.VERSION);z.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(z)[1]),F=H>=1):z.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),F=H>=2);let ce=null,ne={},ae=s.getParameter(s.SCISSOR_BOX),ze=s.getParameter(s.VIEWPORT),qe=new lt().fromArray(ae),Ve=new lt().fromArray(ze);function X(N,re,oe,xe){let ee=new Uint8Array(4),J=s.createTexture();s.bindTexture(N,J),s.texParameteri(N,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(N,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Re=0;Re<oe;Re++)N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY?s.texImage3D(re,0,s.RGBA,1,1,xe,0,s.RGBA,s.UNSIGNED_BYTE,ee):s.texImage2D(re+Re,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ee);return J}let L={};L[s.TEXTURE_2D]=X(s.TEXTURE_2D,s.TEXTURE_2D,1),L[s.TEXTURE_CUBE_MAP]=X(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),L[s.TEXTURE_2D_ARRAY]=X(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),L[s.TEXTURE_3D]=X(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),V(s.DEPTH_TEST),o.setFunc(Ds),ve(!1),fe(Qh),V(s.CULL_FACE),_e(Wi);function V(N){h[N]!==!0&&(s.enable(N),h[N]=!0)}function Q(N){h[N]!==!1&&(s.disable(N),h[N]=!1)}function he(N,re){return u[N]!==re?(s.bindFramebuffer(N,re),u[N]=re,N===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=re),N===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=re),!0):!1}function te(N,re){let oe=p,xe=!1;if(N){oe=d.get(re),oe===void 0&&(oe=[],d.set(re,oe));let ee=N.textures;if(oe.length!==ee.length||oe[0]!==s.COLOR_ATTACHMENT0){for(let J=0,Re=ee.length;J<Re;J++)oe[J]=s.COLOR_ATTACHMENT0+J;oe.length=ee.length,xe=!0}}else oe[0]!==s.BACK&&(oe[0]=s.BACK,xe=!0);xe&&s.drawBuffers(oe)}function de(N){return g!==N?(s.useProgram(N),g=N,!0):!1}let le={[rs]:s.FUNC_ADD,[rp]:s.FUNC_SUBTRACT,[op]:s.FUNC_REVERSE_SUBTRACT};le[ap]=s.MIN,le[lp]=s.MAX;let R={[cp]:s.ZERO,[hp]:s.ONE,[up]:s.SRC_COLOR,[el]:s.SRC_ALPHA,[xp]:s.SRC_ALPHA_SATURATE,[mp]:s.DST_COLOR,[fp]:s.DST_ALPHA,[dp]:s.ONE_MINUS_SRC_COLOR,[tl]:s.ONE_MINUS_SRC_ALPHA,[gp]:s.ONE_MINUS_DST_COLOR,[pp]:s.ONE_MINUS_DST_ALPHA,[yp]:s.CONSTANT_COLOR,[_p]:s.ONE_MINUS_CONSTANT_COLOR,[vp]:s.CONSTANT_ALPHA,[bp]:s.ONE_MINUS_CONSTANT_ALPHA};function _e(N,re,oe,xe,ee,J,Re,De,Je,rt){if(N===Wi){x===!0&&(Q(s.BLEND),x=!1);return}if(x===!1&&(V(s.BLEND),x=!0),N!==sp){if(N!==m||rt!==M){if((f!==rs||_!==rs)&&(s.blendEquation(s.FUNC_ADD),f=rs,_=rs),rt)switch(N){case Ls:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case tu:s.blendFunc(s.ONE,s.ONE);break;case nu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case iu:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Ls:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case tu:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case nu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case iu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}v=null,w=null,E=null,A=null,C.set(0,0,0),P=0,m=N,M=rt}return}ee=ee||re,J=J||oe,Re=Re||xe,(re!==f||ee!==_)&&(s.blendEquationSeparate(le[re],le[ee]),f=re,_=ee),(oe!==v||xe!==w||J!==E||Re!==A)&&(s.blendFuncSeparate(R[oe],R[xe],R[J],R[Re]),v=oe,w=xe,E=J,A=Re),(De.equals(C)===!1||Je!==P)&&(s.blendColor(De.r,De.g,De.b,Je),C.copy(De),P=Je),m=N,M=!1}function me(N,re){N.side===An?Q(s.CULL_FACE):V(s.CULL_FACE);let oe=N.side===rn;re&&(oe=!oe),ve(oe),N.blending===Ls&&N.transparent===!1?_e(Wi):_e(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let xe=N.stencilWrite;a.setTest(xe),xe&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),ye(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?V(s.SAMPLE_ALPHA_TO_COVERAGE):Q(s.SAMPLE_ALPHA_TO_COVERAGE)}function ve(N){S!==N&&(N?s.frontFace(s.CW):s.frontFace(s.CCW),S=N)}function fe(N){N!==tp?(V(s.CULL_FACE),N!==D&&(N===Qh?s.cullFace(s.BACK):N===np?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Q(s.CULL_FACE),D=N}function Be(N){N!==k&&(F&&s.lineWidth(N),k=N)}function ye(N,re,oe){N?(V(s.POLYGON_OFFSET_FILL),(Y!==re||Z!==oe)&&(s.polygonOffset(re,oe),Y=re,Z=oe)):Q(s.POLYGON_OFFSET_FILL)}function Le(N){N?V(s.SCISSOR_TEST):Q(s.SCISSOR_TEST)}function tt(N){N===void 0&&(N=s.TEXTURE0+K-1),ce!==N&&(s.activeTexture(N),ce=N)}function Ze(N,re,oe){oe===void 0&&(ce===null?oe=s.TEXTURE0+K-1:oe=ce);let xe=ne[oe];xe===void 0&&(xe={type:void 0,texture:void 0},ne[oe]=xe),(xe.type!==N||xe.texture!==re)&&(ce!==oe&&(s.activeTexture(oe),ce=oe),s.bindTexture(N,re||L[N]),xe.type=N,xe.texture=re)}function T(){let N=ne[ce];N!==void 0&&N.type!==void 0&&(s.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function y(){try{s.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function O(){try{s.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function G(){try{s.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function j(){try{s.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function $(){try{s.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function we(){try{s.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function se(){try{s.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Se(){try{s.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Te(){try{s.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ie(){try{s.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ge(N){qe.equals(N)===!1&&(s.scissor(N.x,N.y,N.z,N.w),qe.copy(N))}function Ie(N){Ve.equals(N)===!1&&(s.viewport(N.x,N.y,N.z,N.w),Ve.copy(N))}function Ee(N,re){let oe=l.get(re);oe===void 0&&(oe=new WeakMap,l.set(re,oe));let xe=oe.get(N);xe===void 0&&(xe=s.getUniformBlockIndex(re,N.name),oe.set(N,xe))}function pe(N,re){let xe=l.get(re).get(N);c.get(re)!==xe&&(s.uniformBlockBinding(re,xe,N.__bindingPointIndex),c.set(re,xe))}function Ue(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},ce=null,ne={},u={},d=new WeakMap,p=[],g=null,x=!1,m=null,f=null,v=null,w=null,_=null,E=null,A=null,C=new Pe(0,0,0),P=0,M=!1,S=null,D=null,k=null,Y=null,Z=null,qe.set(0,0,s.canvas.width,s.canvas.height),Ve.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:V,disable:Q,bindFramebuffer:he,drawBuffers:te,useProgram:de,setBlending:_e,setMaterial:me,setFlipSided:ve,setCullFace:fe,setLineWidth:Be,setPolygonOffset:ye,setScissorTest:Le,activeTexture:tt,bindTexture:Ze,unbindTexture:T,compressedTexImage2D:y,compressedTexImage3D:O,texImage2D:Te,texImage3D:ie,updateUBOMapping:Ee,uniformBlockBinding:pe,texStorage2D:se,texStorage3D:Se,texSubImage2D:G,texSubImage3D:j,compressedTexSubImage2D:$,compressedTexSubImage3D:we,scissor:ge,viewport:Ie,reset:Ue}}function N1(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Oe,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,y){return p?new OffscreenCanvas(T,y):Er("canvas")}function x(T,y,O){let G=1,j=Ze(T);if((j.width>O||j.height>O)&&(G=O/Math.max(j.width,j.height)),G<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let $=Math.floor(G*j.width),we=Math.floor(G*j.height);u===void 0&&(u=g($,we));let se=y?g($,we):u;return se.width=$,se.height=we,se.getContext("2d").drawImage(T,0,0,$,we),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+$+"x"+we+")."),se}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),T;return T}function m(T){return T.generateMipmaps}function f(T){s.generateMipmap(T)}function v(T){return T.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?s.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function w(T,y,O,G,j=!1){if(T!==null){if(s[T]!==void 0)return s[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let $=y;if(y===s.RED&&(O===s.FLOAT&&($=s.R32F),O===s.HALF_FLOAT&&($=s.R16F),O===s.UNSIGNED_BYTE&&($=s.R8)),y===s.RED_INTEGER&&(O===s.UNSIGNED_BYTE&&($=s.R8UI),O===s.UNSIGNED_SHORT&&($=s.R16UI),O===s.UNSIGNED_INT&&($=s.R32UI),O===s.BYTE&&($=s.R8I),O===s.SHORT&&($=s.R16I),O===s.INT&&($=s.R32I)),y===s.RG&&(O===s.FLOAT&&($=s.RG32F),O===s.HALF_FLOAT&&($=s.RG16F),O===s.UNSIGNED_BYTE&&($=s.RG8)),y===s.RG_INTEGER&&(O===s.UNSIGNED_BYTE&&($=s.RG8UI),O===s.UNSIGNED_SHORT&&($=s.RG16UI),O===s.UNSIGNED_INT&&($=s.RG32UI),O===s.BYTE&&($=s.RG8I),O===s.SHORT&&($=s.RG16I),O===s.INT&&($=s.RG32I)),y===s.RGB_INTEGER&&(O===s.UNSIGNED_BYTE&&($=s.RGB8UI),O===s.UNSIGNED_SHORT&&($=s.RGB16UI),O===s.UNSIGNED_INT&&($=s.RGB32UI),O===s.BYTE&&($=s.RGB8I),O===s.SHORT&&($=s.RGB16I),O===s.INT&&($=s.RGB32I)),y===s.RGBA_INTEGER&&(O===s.UNSIGNED_BYTE&&($=s.RGBA8UI),O===s.UNSIGNED_SHORT&&($=s.RGBA16UI),O===s.UNSIGNED_INT&&($=s.RGBA32UI),O===s.BYTE&&($=s.RGBA8I),O===s.SHORT&&($=s.RGBA16I),O===s.INT&&($=s.RGBA32I)),y===s.RGB&&(O===s.UNSIGNED_INT_5_9_9_9_REV&&($=s.RGB9_E5),O===s.UNSIGNED_INT_10F_11F_11F_REV&&($=s.R11F_G11F_B10F)),y===s.RGBA){let we=j?Ro:it.getTransfer(G);O===s.FLOAT&&($=s.RGBA32F),O===s.HALF_FLOAT&&($=s.RGBA16F),O===s.UNSIGNED_BYTE&&($=we===dt?s.SRGB8_ALPHA8:s.RGBA8),O===s.UNSIGNED_SHORT_4_4_4_4&&($=s.RGBA4),O===s.UNSIGNED_SHORT_5_5_5_1&&($=s.RGB5_A1)}return($===s.R16F||$===s.R32F||$===s.RG16F||$===s.RG32F||$===s.RGBA16F||$===s.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function _(T,y){let O;return T?y===null||y===hs||y===Gr?O=s.DEPTH24_STENCIL8:y===zn?O=s.DEPTH32F_STENCIL8:y===Vr&&(O=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===hs||y===Gr?O=s.DEPTH_COMPONENT24:y===zn?O=s.DEPTH_COMPONENT32F:y===Vr&&(O=s.DEPTH_COMPONENT16),O}function E(T,y){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==tn&&T.minFilter!==xn?Math.log2(Math.max(y.width,y.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?y.mipmaps.length:1}function A(T){let y=T.target;y.removeEventListener("dispose",A),P(y),y.isVideoTexture&&h.delete(y)}function C(T){let y=T.target;y.removeEventListener("dispose",C),S(y)}function P(T){let y=n.get(T);if(y.__webglInit===void 0)return;let O=T.source,G=d.get(O);if(G){let j=G[y.__cacheKey];j.usedTimes--,j.usedTimes===0&&M(T),Object.keys(G).length===0&&d.delete(O)}n.remove(T)}function M(T){let y=n.get(T);s.deleteTexture(y.__webglTexture);let O=T.source,G=d.get(O);delete G[y.__cacheKey],o.memory.textures--}function S(T){let y=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let G=0;G<6;G++){if(Array.isArray(y.__webglFramebuffer[G]))for(let j=0;j<y.__webglFramebuffer[G].length;j++)s.deleteFramebuffer(y.__webglFramebuffer[G][j]);else s.deleteFramebuffer(y.__webglFramebuffer[G]);y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer[G])}else{if(Array.isArray(y.__webglFramebuffer))for(let G=0;G<y.__webglFramebuffer.length;G++)s.deleteFramebuffer(y.__webglFramebuffer[G]);else s.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&s.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let G=0;G<y.__webglColorRenderbuffer.length;G++)y.__webglColorRenderbuffer[G]&&s.deleteRenderbuffer(y.__webglColorRenderbuffer[G]);y.__webglDepthRenderbuffer&&s.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let O=T.textures;for(let G=0,j=O.length;G<j;G++){let $=n.get(O[G]);$.__webglTexture&&(s.deleteTexture($.__webglTexture),o.memory.textures--),n.remove(O[G])}n.remove(T)}let D=0;function k(){D=0}function Y(){let T=D;return T>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+i.maxTextures),D+=1,T}function Z(T){let y=[];return y.push(T.wrapS),y.push(T.wrapT),y.push(T.wrapR||0),y.push(T.magFilter),y.push(T.minFilter),y.push(T.anisotropy),y.push(T.internalFormat),y.push(T.format),y.push(T.type),y.push(T.generateMipmaps),y.push(T.premultiplyAlpha),y.push(T.flipY),y.push(T.unpackAlignment),y.push(T.colorSpace),y.join()}function K(T,y){let O=n.get(T);if(T.isVideoTexture&&Le(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&O.__version!==T.version){let G=T.image;if(G===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(G.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{L(O,T,y);return}}else T.isExternalTexture&&(O.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,O.__webglTexture,s.TEXTURE0+y)}function F(T,y){let O=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&O.__version!==T.version){L(O,T,y);return}t.bindTexture(s.TEXTURE_2D_ARRAY,O.__webglTexture,s.TEXTURE0+y)}function H(T,y){let O=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&O.__version!==T.version){L(O,T,y);return}t.bindTexture(s.TEXTURE_3D,O.__webglTexture,s.TEXTURE0+y)}function z(T,y){let O=n.get(T);if(T.version>0&&O.__version!==T.version){V(O,T,y);return}t.bindTexture(s.TEXTURE_CUBE_MAP,O.__webglTexture,s.TEXTURE0+y)}let ce={[os]:s.REPEAT,[di]:s.CLAMP_TO_EDGE,[Tr]:s.MIRRORED_REPEAT},ne={[tn]:s.NEAREST,[Cl]:s.NEAREST_MIPMAP_NEAREST,[qs]:s.NEAREST_MIPMAP_LINEAR,[xn]:s.LINEAR,[zr]:s.LINEAR_MIPMAP_NEAREST,[ni]:s.LINEAR_MIPMAP_LINEAR},ae={[Op]:s.NEVER,[Gp]:s.ALWAYS,[Bp]:s.LESS,[mu]:s.LEQUAL,[kp]:s.EQUAL,[Hp]:s.GEQUAL,[zp]:s.GREATER,[Vp]:s.NOTEQUAL};function ze(T,y){if(y.type===zn&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===xn||y.magFilter===zr||y.magFilter===qs||y.magFilter===ni||y.minFilter===xn||y.minFilter===zr||y.minFilter===qs||y.minFilter===ni)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(T,s.TEXTURE_WRAP_S,ce[y.wrapS]),s.texParameteri(T,s.TEXTURE_WRAP_T,ce[y.wrapT]),(T===s.TEXTURE_3D||T===s.TEXTURE_2D_ARRAY)&&s.texParameteri(T,s.TEXTURE_WRAP_R,ce[y.wrapR]),s.texParameteri(T,s.TEXTURE_MAG_FILTER,ne[y.magFilter]),s.texParameteri(T,s.TEXTURE_MIN_FILTER,ne[y.minFilter]),y.compareFunction&&(s.texParameteri(T,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(T,s.TEXTURE_COMPARE_FUNC,ae[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===tn||y.minFilter!==qs&&y.minFilter!==ni||y.type===zn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let O=e.get("EXT_texture_filter_anisotropic");s.texParameterf(T,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,i.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function qe(T,y){let O=!1;T.__webglInit===void 0&&(T.__webglInit=!0,y.addEventListener("dispose",A));let G=y.source,j=d.get(G);j===void 0&&(j={},d.set(G,j));let $=Z(y);if($!==T.__cacheKey){j[$]===void 0&&(j[$]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,O=!0),j[$].usedTimes++;let we=j[T.__cacheKey];we!==void 0&&(j[T.__cacheKey].usedTimes--,we.usedTimes===0&&M(y)),T.__cacheKey=$,T.__webglTexture=j[$].texture}return O}function Ve(T,y,O){return Math.floor(Math.floor(T/O)/y)}function X(T,y,O,G){let $=T.updateRanges;if($.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,y.width,y.height,O,G,y.data);else{$.sort((ie,ge)=>ie.start-ge.start);let we=0;for(let ie=1;ie<$.length;ie++){let ge=$[we],Ie=$[ie],Ee=ge.start+ge.count,pe=Ve(Ie.start,y.width,4),Ue=Ve(ge.start,y.width,4);Ie.start<=Ee+1&&pe===Ue&&Ve(Ie.start+Ie.count-1,y.width,4)===pe?ge.count=Math.max(ge.count,Ie.start+Ie.count-ge.start):(++we,$[we]=Ie)}$.length=we+1;let se=s.getParameter(s.UNPACK_ROW_LENGTH),Se=s.getParameter(s.UNPACK_SKIP_PIXELS),Te=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,y.width);for(let ie=0,ge=$.length;ie<ge;ie++){let Ie=$[ie],Ee=Math.floor(Ie.start/4),pe=Math.ceil(Ie.count/4),Ue=Ee%y.width,N=Math.floor(Ee/y.width),re=pe,oe=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Ue),s.pixelStorei(s.UNPACK_SKIP_ROWS,N),t.texSubImage2D(s.TEXTURE_2D,0,Ue,N,re,oe,O,G,y.data)}T.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,se),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Se),s.pixelStorei(s.UNPACK_SKIP_ROWS,Te)}}function L(T,y,O){let G=s.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(G=s.TEXTURE_2D_ARRAY),y.isData3DTexture&&(G=s.TEXTURE_3D);let j=qe(T,y),$=y.source;t.bindTexture(G,T.__webglTexture,s.TEXTURE0+O);let we=n.get($);if($.version!==we.__version||j===!0){t.activeTexture(s.TEXTURE0+O);let se=it.getPrimaries(it.workingColorSpace),Se=y.colorSpace===Xi?null:it.getPrimaries(y.colorSpace),Te=y.colorSpace===Xi||se===Se?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);let ie=x(y.image,!1,i.maxTextureSize);ie=tt(y,ie);let ge=r.convert(y.format,y.colorSpace),Ie=r.convert(y.type),Ee=w(y.internalFormat,ge,Ie,y.colorSpace,y.isVideoTexture);ze(G,y);let pe,Ue=y.mipmaps,N=y.isVideoTexture!==!0,re=we.__version===void 0||j===!0,oe=$.dataReady,xe=E(y,ie);if(y.isDepthTexture)Ee=_(y.format===Wr,y.type),re&&(N?t.texStorage2D(s.TEXTURE_2D,1,Ee,ie.width,ie.height):t.texImage2D(s.TEXTURE_2D,0,Ee,ie.width,ie.height,0,ge,Ie,null));else if(y.isDataTexture)if(Ue.length>0){N&&re&&t.texStorage2D(s.TEXTURE_2D,xe,Ee,Ue[0].width,Ue[0].height);for(let ee=0,J=Ue.length;ee<J;ee++)pe=Ue[ee],N?oe&&t.texSubImage2D(s.TEXTURE_2D,ee,0,0,pe.width,pe.height,ge,Ie,pe.data):t.texImage2D(s.TEXTURE_2D,ee,Ee,pe.width,pe.height,0,ge,Ie,pe.data);y.generateMipmaps=!1}else N?(re&&t.texStorage2D(s.TEXTURE_2D,xe,Ee,ie.width,ie.height),oe&&X(y,ie,ge,Ie)):t.texImage2D(s.TEXTURE_2D,0,Ee,ie.width,ie.height,0,ge,Ie,ie.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){N&&re&&t.texStorage3D(s.TEXTURE_2D_ARRAY,xe,Ee,Ue[0].width,Ue[0].height,ie.depth);for(let ee=0,J=Ue.length;ee<J;ee++)if(pe=Ue[ee],y.format!==Nn)if(ge!==null)if(N){if(oe)if(y.layerUpdates.size>0){let Re=Su(pe.width,pe.height,y.format,y.type);for(let De of y.layerUpdates){let Je=pe.data.subarray(De*Re/pe.data.BYTES_PER_ELEMENT,(De+1)*Re/pe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ee,0,0,De,pe.width,pe.height,1,ge,Je)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ee,0,0,0,pe.width,pe.height,ie.depth,ge,pe.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ee,Ee,pe.width,pe.height,ie.depth,0,pe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?oe&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ee,0,0,0,pe.width,pe.height,ie.depth,ge,Ie,pe.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ee,Ee,pe.width,pe.height,ie.depth,0,ge,Ie,pe.data)}else{N&&re&&t.texStorage2D(s.TEXTURE_2D,xe,Ee,Ue[0].width,Ue[0].height);for(let ee=0,J=Ue.length;ee<J;ee++)pe=Ue[ee],y.format!==Nn?ge!==null?N?oe&&t.compressedTexSubImage2D(s.TEXTURE_2D,ee,0,0,pe.width,pe.height,ge,pe.data):t.compressedTexImage2D(s.TEXTURE_2D,ee,Ee,pe.width,pe.height,0,pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?oe&&t.texSubImage2D(s.TEXTURE_2D,ee,0,0,pe.width,pe.height,ge,Ie,pe.data):t.texImage2D(s.TEXTURE_2D,ee,Ee,pe.width,pe.height,0,ge,Ie,pe.data)}else if(y.isDataArrayTexture)if(N){if(re&&t.texStorage3D(s.TEXTURE_2D_ARRAY,xe,Ee,ie.width,ie.height,ie.depth),oe)if(y.layerUpdates.size>0){let ee=Su(ie.width,ie.height,y.format,y.type);for(let J of y.layerUpdates){let Re=ie.data.subarray(J*ee/ie.data.BYTES_PER_ELEMENT,(J+1)*ee/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,J,ie.width,ie.height,1,ge,Ie,Re)}y.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,ge,Ie,ie.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Ee,ie.width,ie.height,ie.depth,0,ge,Ie,ie.data);else if(y.isData3DTexture)N?(re&&t.texStorage3D(s.TEXTURE_3D,xe,Ee,ie.width,ie.height,ie.depth),oe&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,ge,Ie,ie.data)):t.texImage3D(s.TEXTURE_3D,0,Ee,ie.width,ie.height,ie.depth,0,ge,Ie,ie.data);else if(y.isFramebufferTexture){if(re)if(N)t.texStorage2D(s.TEXTURE_2D,xe,Ee,ie.width,ie.height);else{let ee=ie.width,J=ie.height;for(let Re=0;Re<xe;Re++)t.texImage2D(s.TEXTURE_2D,Re,Ee,ee,J,0,ge,Ie,null),ee>>=1,J>>=1}}else if(Ue.length>0){if(N&&re){let ee=Ze(Ue[0]);t.texStorage2D(s.TEXTURE_2D,xe,Ee,ee.width,ee.height)}for(let ee=0,J=Ue.length;ee<J;ee++)pe=Ue[ee],N?oe&&t.texSubImage2D(s.TEXTURE_2D,ee,0,0,ge,Ie,pe):t.texImage2D(s.TEXTURE_2D,ee,Ee,ge,Ie,pe);y.generateMipmaps=!1}else if(N){if(re){let ee=Ze(ie);t.texStorage2D(s.TEXTURE_2D,xe,Ee,ee.width,ee.height)}oe&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ge,Ie,ie)}else t.texImage2D(s.TEXTURE_2D,0,Ee,ge,Ie,ie);m(y)&&f(G),we.__version=$.version,y.onUpdate&&y.onUpdate(y)}T.__version=y.version}function V(T,y,O){if(y.image.length!==6)return;let G=qe(T,y),j=y.source;t.bindTexture(s.TEXTURE_CUBE_MAP,T.__webglTexture,s.TEXTURE0+O);let $=n.get(j);if(j.version!==$.__version||G===!0){t.activeTexture(s.TEXTURE0+O);let we=it.getPrimaries(it.workingColorSpace),se=y.colorSpace===Xi?null:it.getPrimaries(y.colorSpace),Se=y.colorSpace===Xi||we===se?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);let Te=y.isCompressedTexture||y.image[0].isCompressedTexture,ie=y.image[0]&&y.image[0].isDataTexture,ge=[];for(let J=0;J<6;J++)!Te&&!ie?ge[J]=x(y.image[J],!0,i.maxCubemapSize):ge[J]=ie?y.image[J].image:y.image[J],ge[J]=tt(y,ge[J]);let Ie=ge[0],Ee=r.convert(y.format,y.colorSpace),pe=r.convert(y.type),Ue=w(y.internalFormat,Ee,pe,y.colorSpace),N=y.isVideoTexture!==!0,re=$.__version===void 0||G===!0,oe=j.dataReady,xe=E(y,Ie);ze(s.TEXTURE_CUBE_MAP,y);let ee;if(Te){N&&re&&t.texStorage2D(s.TEXTURE_CUBE_MAP,xe,Ue,Ie.width,Ie.height);for(let J=0;J<6;J++){ee=ge[J].mipmaps;for(let Re=0;Re<ee.length;Re++){let De=ee[Re];y.format!==Nn?Ee!==null?N?oe&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,Re,0,0,De.width,De.height,Ee,De.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,Re,Ue,De.width,De.height,0,De.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?oe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,Re,0,0,De.width,De.height,Ee,pe,De.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,Re,Ue,De.width,De.height,0,Ee,pe,De.data)}}}else{if(ee=y.mipmaps,N&&re){ee.length>0&&xe++;let J=Ze(ge[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,xe,Ue,J.width,J.height)}for(let J=0;J<6;J++)if(ie){N?oe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,ge[J].width,ge[J].height,Ee,pe,ge[J].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Ue,ge[J].width,ge[J].height,0,Ee,pe,ge[J].data);for(let Re=0;Re<ee.length;Re++){let Je=ee[Re].image[J].image;N?oe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,Re+1,0,0,Je.width,Je.height,Ee,pe,Je.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,Re+1,Ue,Je.width,Je.height,0,Ee,pe,Je.data)}}else{N?oe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Ee,pe,ge[J]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Ue,Ee,pe,ge[J]);for(let Re=0;Re<ee.length;Re++){let De=ee[Re];N?oe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,Re+1,0,0,Ee,pe,De.image[J]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,Re+1,Ue,Ee,pe,De.image[J])}}}m(y)&&f(s.TEXTURE_CUBE_MAP),$.__version=j.version,y.onUpdate&&y.onUpdate(y)}T.__version=y.version}function Q(T,y,O,G,j,$){let we=r.convert(O.format,O.colorSpace),se=r.convert(O.type),Se=w(O.internalFormat,we,se,O.colorSpace),Te=n.get(y),ie=n.get(O);if(ie.__renderTarget=y,!Te.__hasExternalTextures){let ge=Math.max(1,y.width>>$),Ie=Math.max(1,y.height>>$);j===s.TEXTURE_3D||j===s.TEXTURE_2D_ARRAY?t.texImage3D(j,$,Se,ge,Ie,y.depth,0,we,se,null):t.texImage2D(j,$,Se,ge,Ie,0,we,se,null)}t.bindFramebuffer(s.FRAMEBUFFER,T),ye(y)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,G,j,ie.__webglTexture,0,Be(y)):(j===s.TEXTURE_2D||j>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,G,j,ie.__webglTexture,$),t.bindFramebuffer(s.FRAMEBUFFER,null)}function he(T,y,O){if(s.bindRenderbuffer(s.RENDERBUFFER,T),y.depthBuffer){let G=y.depthTexture,j=G&&G.isDepthTexture?G.type:null,$=_(y.stencilBuffer,j),we=y.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,se=Be(y);ye(y)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,se,$,y.width,y.height):O?s.renderbufferStorageMultisample(s.RENDERBUFFER,se,$,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,$,y.width,y.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,we,s.RENDERBUFFER,T)}else{let G=y.textures;for(let j=0;j<G.length;j++){let $=G[j],we=r.convert($.format,$.colorSpace),se=r.convert($.type),Se=w($.internalFormat,we,se,$.colorSpace),Te=Be(y);O&&ye(y)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Te,Se,y.width,y.height):ye(y)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Te,Se,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,Se,y.width,y.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function te(T,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,T),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let G=n.get(y.depthTexture);G.__renderTarget=y,(!G.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),K(y.depthTexture,0);let j=G.__webglTexture,$=Be(y);if(y.depthTexture.format===Ar)ye(y)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,j,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,j,0);else if(y.depthTexture.format===Wr)ye(y)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,j,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function de(T){let y=n.get(T),O=T.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==T.depthTexture){let G=T.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),G){let j=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,G.removeEventListener("dispose",j)};G.addEventListener("dispose",j),y.__depthDisposeCallback=j}y.__boundDepthTexture=G}if(T.depthTexture&&!y.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");let G=T.texture.mipmaps;G&&G.length>0?te(y.__webglFramebuffer[0],T):te(y.__webglFramebuffer,T)}else if(O){y.__webglDepthbuffer=[];for(let G=0;G<6;G++)if(t.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[G]),y.__webglDepthbuffer[G]===void 0)y.__webglDepthbuffer[G]=s.createRenderbuffer(),he(y.__webglDepthbuffer[G],T,!1);else{let j=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,$=y.__webglDepthbuffer[G];s.bindRenderbuffer(s.RENDERBUFFER,$),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,$)}}else{let G=T.texture.mipmaps;if(G&&G.length>0?t.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=s.createRenderbuffer(),he(y.__webglDepthbuffer,T,!1);else{let j=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,$=y.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,$),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,$)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function le(T,y,O){let G=n.get(T);y!==void 0&&Q(G.__webglFramebuffer,T,T.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),O!==void 0&&de(T)}function R(T){let y=T.texture,O=n.get(T),G=n.get(y);T.addEventListener("dispose",C);let j=T.textures,$=T.isWebGLCubeRenderTarget===!0,we=j.length>1;if(we||(G.__webglTexture===void 0&&(G.__webglTexture=s.createTexture()),G.__version=y.version,o.memory.textures++),$){O.__webglFramebuffer=[];for(let se=0;se<6;se++)if(y.mipmaps&&y.mipmaps.length>0){O.__webglFramebuffer[se]=[];for(let Se=0;Se<y.mipmaps.length;Se++)O.__webglFramebuffer[se][Se]=s.createFramebuffer()}else O.__webglFramebuffer[se]=s.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){O.__webglFramebuffer=[];for(let se=0;se<y.mipmaps.length;se++)O.__webglFramebuffer[se]=s.createFramebuffer()}else O.__webglFramebuffer=s.createFramebuffer();if(we)for(let se=0,Se=j.length;se<Se;se++){let Te=n.get(j[se]);Te.__webglTexture===void 0&&(Te.__webglTexture=s.createTexture(),o.memory.textures++)}if(T.samples>0&&ye(T)===!1){O.__webglMultisampledFramebuffer=s.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let se=0;se<j.length;se++){let Se=j[se];O.__webglColorRenderbuffer[se]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,O.__webglColorRenderbuffer[se]);let Te=r.convert(Se.format,Se.colorSpace),ie=r.convert(Se.type),ge=w(Se.internalFormat,Te,ie,Se.colorSpace,T.isXRRenderTarget===!0),Ie=Be(T);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ie,ge,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+se,s.RENDERBUFFER,O.__webglColorRenderbuffer[se])}s.bindRenderbuffer(s.RENDERBUFFER,null),T.depthBuffer&&(O.__webglDepthRenderbuffer=s.createRenderbuffer(),he(O.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if($){t.bindTexture(s.TEXTURE_CUBE_MAP,G.__webglTexture),ze(s.TEXTURE_CUBE_MAP,y);for(let se=0;se<6;se++)if(y.mipmaps&&y.mipmaps.length>0)for(let Se=0;Se<y.mipmaps.length;Se++)Q(O.__webglFramebuffer[se][Se],T,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+se,Se);else Q(O.__webglFramebuffer[se],T,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);m(y)&&f(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(we){for(let se=0,Se=j.length;se<Se;se++){let Te=j[se],ie=n.get(Te),ge=s.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ge=T.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ge,ie.__webglTexture),ze(ge,Te),Q(O.__webglFramebuffer,T,Te,s.COLOR_ATTACHMENT0+se,ge,0),m(Te)&&f(ge)}t.unbindTexture()}else{let se=s.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(se=T.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(se,G.__webglTexture),ze(se,y),y.mipmaps&&y.mipmaps.length>0)for(let Se=0;Se<y.mipmaps.length;Se++)Q(O.__webglFramebuffer[Se],T,y,s.COLOR_ATTACHMENT0,se,Se);else Q(O.__webglFramebuffer,T,y,s.COLOR_ATTACHMENT0,se,0);m(y)&&f(se),t.unbindTexture()}T.depthBuffer&&de(T)}function _e(T){let y=T.textures;for(let O=0,G=y.length;O<G;O++){let j=y[O];if(m(j)){let $=v(T),we=n.get(j).__webglTexture;t.bindTexture($,we),f($),t.unbindTexture()}}}let me=[],ve=[];function fe(T){if(T.samples>0){if(ye(T)===!1){let y=T.textures,O=T.width,G=T.height,j=s.COLOR_BUFFER_BIT,$=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,we=n.get(T),se=y.length>1;if(se)for(let Te=0;Te<y.length;Te++)t.bindFramebuffer(s.FRAMEBUFFER,we.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Te,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,we.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Te,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer);let Se=T.texture.mipmaps;Se&&Se.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,we.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let Te=0;Te<y.length;Te++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(j|=s.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(j|=s.STENCIL_BUFFER_BIT)),se){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,we.__webglColorRenderbuffer[Te]);let ie=n.get(y[Te]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ie,0)}s.blitFramebuffer(0,0,O,G,0,0,O,G,j,s.NEAREST),c===!0&&(me.length=0,ve.length=0,me.push(s.COLOR_ATTACHMENT0+Te),T.depthBuffer&&T.resolveDepthBuffer===!1&&(me.push($),ve.push($),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,ve)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,me))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),se)for(let Te=0;Te<y.length;Te++){t.bindFramebuffer(s.FRAMEBUFFER,we.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Te,s.RENDERBUFFER,we.__webglColorRenderbuffer[Te]);let ie=n.get(y[Te]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,we.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Te,s.TEXTURE_2D,ie,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&c){let y=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[y])}}}function Be(T){return Math.min(i.maxSamples,T.samples)}function ye(T){let y=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Le(T){let y=o.render.frame;h.get(T)!==y&&(h.set(T,y),T.update())}function tt(T,y){let O=T.colorSpace,G=T.format,j=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||O!==nn&&O!==Xi&&(it.getTransfer(O)===dt?(G!==Nn||j!==ii)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),y}function Ze(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(l.width=T.naturalWidth||T.width,l.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(l.width=T.displayWidth,l.height=T.displayHeight):(l.width=T.width,l.height=T.height),l}this.allocateTextureUnit=Y,this.resetTextureUnits=k,this.setTexture2D=K,this.setTexture2DArray=F,this.setTexture3D=H,this.setTextureCube=z,this.rebindTextures=le,this.setupRenderTarget=R,this.updateRenderTargetMipmap=_e,this.updateMultisampleRenderTarget=fe,this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=Q,this.useMultisampledRTT=ye}function U1(s,e){function t(n,i=Xi){let r,o=it.getTransfer(i);if(n===ii)return s.UNSIGNED_BYTE;if(n===Pl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Ll)return s.UNSIGNED_SHORT_5_5_5_1;if(n===lu)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===cu)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===ou)return s.BYTE;if(n===au)return s.SHORT;if(n===Vr)return s.UNSIGNED_SHORT;if(n===Il)return s.INT;if(n===hs)return s.UNSIGNED_INT;if(n===zn)return s.FLOAT;if(n===Hr)return s.HALF_FLOAT;if(n===hu)return s.ALPHA;if(n===uu)return s.RGB;if(n===Nn)return s.RGBA;if(n===Ar)return s.DEPTH_COMPONENT;if(n===Wr)return s.DEPTH_STENCIL;if(n===Dl)return s.RED;if(n===Nl)return s.RED_INTEGER;if(n===du)return s.RG;if(n===Ul)return s.RG_INTEGER;if(n===Fl)return s.RGBA_INTEGER;if(n===na||n===ia||n===sa||n===ra)if(o===dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===na)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===na)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ra)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ol||n===Bl||n===kl||n===zl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ol)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Bl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===kl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===zl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Vl||n===Hl||n===Gl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Vl||n===Hl)return o===dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Gl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Wl||n===Xl||n===ql||n===Yl||n===Kl||n===$l||n===Zl||n===jl||n===Jl||n===Ql||n===ec||n===tc||n===nc||n===ic)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Wl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Xl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ql)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Yl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Kl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===$l)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Zl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===jl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Jl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ql)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ec)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===tc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===nc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ic)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===sc||n===rc||n===oc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===sc)return o===dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===rc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===oc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ac||n===lc||n===cc||n===hc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ac)return r.COMPRESSED_RED_RGTC1_EXT;if(n===lc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===cc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===hc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Gr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}function k1(s,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,vu(s)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function i(m,f,v,w,_){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,_)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),x(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?c(m,f,v,w):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===rn&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===rn&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let v=e.get(f),w=v.envMap,_=v.envMapRotation;w&&(m.envMap.value=w,$s.copy(_),$s.x*=-1,$s.y*=-1,$s.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&($s.y*=-1,$s.z*=-1),m.envMapRotation.value.setFromMatrix4(B1.makeRotationFromEuler($s)),m.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,v,w){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*v,m.scale.value=w*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,v){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===rn&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function x(m,f){let v=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function z1(s,e,t,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,w){let _=w.program;n.uniformBlockBinding(v,_)}function l(v,w){let _=i[v.id];_===void 0&&(g(v),_=h(v),i[v.id]=_,v.addEventListener("dispose",m));let E=w.program;n.updateUBOMapping(v,E);let A=e.render.frame;r[v.id]!==A&&(d(v),r[v.id]=A)}function h(v){let w=u();v.__bindingPointIndex=w;let _=s.createBuffer(),E=v.__size,A=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,E,A),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,w,_),_}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let w=i[v.id],_=v.uniforms,E=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,w);for(let A=0,C=_.length;A<C;A++){let P=Array.isArray(_[A])?_[A]:[_[A]];for(let M=0,S=P.length;M<S;M++){let D=P[M];if(p(D,A,M,E)===!0){let k=D.__offset,Y=Array.isArray(D.value)?D.value:[D.value],Z=0;for(let K=0;K<Y.length;K++){let F=Y[K],H=x(F);typeof F=="number"||typeof F=="boolean"?(D.__data[0]=F,s.bufferSubData(s.UNIFORM_BUFFER,k+Z,D.__data)):F.isMatrix3?(D.__data[0]=F.elements[0],D.__data[1]=F.elements[1],D.__data[2]=F.elements[2],D.__data[3]=0,D.__data[4]=F.elements[3],D.__data[5]=F.elements[4],D.__data[6]=F.elements[5],D.__data[7]=0,D.__data[8]=F.elements[6],D.__data[9]=F.elements[7],D.__data[10]=F.elements[8],D.__data[11]=0):(F.toArray(D.__data,Z),Z+=H.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,k,D.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function p(v,w,_,E){let A=v.value,C=w+"_"+_;if(E[C]===void 0)return typeof A=="number"||typeof A=="boolean"?E[C]=A:E[C]=A.clone(),!0;{let P=E[C];if(typeof A=="number"||typeof A=="boolean"){if(P!==A)return E[C]=A,!0}else if(P.equals(A)===!1)return P.copy(A),!0}return!1}function g(v){let w=v.uniforms,_=0,E=16;for(let C=0,P=w.length;C<P;C++){let M=Array.isArray(w[C])?w[C]:[w[C]];for(let S=0,D=M.length;S<D;S++){let k=M[S],Y=Array.isArray(k.value)?k.value:[k.value];for(let Z=0,K=Y.length;Z<K;Z++){let F=Y[Z],H=x(F),z=_%E,ce=z%H.boundary,ne=z+ce;_+=ce,ne!==0&&E-ne<H.storage&&(_+=E-ne),k.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=_,_+=H.storage}}}let A=_%E;return A>0&&(_+=E-A),v.__size=_,v.__cache={},this}function x(v){let w={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(w.boundary=4,w.storage=4):v.isVector2?(w.boundary=8,w.storage=8):v.isVector3||v.isColor?(w.boundary=16,w.storage=12):v.isVector4?(w.boundary=16,w.storage=16):v.isMatrix3?(w.boundary=48,w.storage=48):v.isMatrix4?(w.boundary=64,w.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),w}function m(v){let w=v.target;w.removeEventListener("dispose",m);let _=o.indexOf(w.__bindingPointIndex);o.splice(_,1),s.deleteBuffer(i[w.id]),delete i[w.id],delete r[w.id]}function f(){for(let v in i)s.deleteBuffer(i[v]);o=[],i={},r={}}return{bind:c,update:l,dispose:f}}var px,mx,gx,xx,yx,_x,vx,bx,Mx,Sx,wx,Tx,Ax,Ex,Rx,Cx,Ix,Px,Lx,Dx,Nx,Ux,Fx,Ox,Bx,kx,zx,Vx,Hx,Gx,Wx,Xx,qx,Yx,Kx,$x,Zx,jx,Jx,Qx,ey,ty,ny,iy,sy,ry,oy,ay,ly,cy,hy,uy,dy,fy,py,my,gy,xy,yy,_y,vy,by,My,Sy,wy,Ty,Ay,Ey,Ry,Cy,Iy,Py,Ly,Dy,Ny,Uy,Fy,Oy,By,ky,zy,Vy,Hy,Gy,Wy,Xy,qy,Yy,Ky,$y,Zy,jy,Jy,Qy,e_,t_,n_,i_,s_,r_,o_,a_,l_,c_,h_,u_,d_,f_,p_,m_,g_,x_,y_,__,v_,b_,M_,S_,w_,T_,A_,E_,R_,C_,I_,P_,L_,D_,N_,U_,F_,O_,B_,k_,z_,V_,H_,G_,W_,X_,q_,$e,be,bi,pc,Ks,Y_,Yr,Zp,js,Tu,jp,Au,Eu,Ru,Cu,Zs,qr,Jp,ev,xc,vm,nm,bm,Mm,Sm,im,sm,rm,om,am,Pu,Lu,Du,Iu,Kr,jv,Jv,hm,gc,a1,l1,h1,y1,Uu,Fu,T1,C1,I1,L1,F1,O1,Ou,Bu,$s,B1,yc,dn=St(()=>{wu();wu();px=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mx=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,gx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_x=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vx=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,bx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mx=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Sx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Tx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ax=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Ex=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Rx=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Cx=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Ix=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Px=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Dx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Nx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ux=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Fx=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Ox=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Bx=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,kx=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,zx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Hx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Yx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Kx=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,$x=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,jx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ey=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ty=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,ny=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,iy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,sy=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ry=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,oy=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,ay=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ly=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hy=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,uy=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,dy=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,fy=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,py=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,my=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,gy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_y=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,by=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,My=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Sy=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ty=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ay=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ey=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ry=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cy=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Iy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Py=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Ly=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Dy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ny=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Uy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Fy=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Oy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,By=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ky=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Hy=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Gy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Wy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Yy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ky=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$y=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Zy=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,jy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Jy=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Qy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,e_=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,t_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,n_=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,i_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,s_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,r_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,o_=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,a_=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,l_=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,c_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,h_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,u_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,d_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,f_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,p_=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,m_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,g_=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,x_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,y_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,__=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,v_=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,b_=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,M_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,S_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,w_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,T_=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,A_=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,E_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,R_=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,C_=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,I_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,P_=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,L_=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,D_=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,N_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,U_=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,F_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,O_=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,B_=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,k_=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,z_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,V_=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,H_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,G_=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,W_=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,X_=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,q_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,$e={alphahash_fragment:px,alphahash_pars_fragment:mx,alphamap_fragment:gx,alphamap_pars_fragment:xx,alphatest_fragment:yx,alphatest_pars_fragment:_x,aomap_fragment:vx,aomap_pars_fragment:bx,batching_pars_vertex:Mx,batching_vertex:Sx,begin_vertex:wx,beginnormal_vertex:Tx,bsdfs:Ax,iridescence_fragment:Ex,bumpmap_pars_fragment:Rx,clipping_planes_fragment:Cx,clipping_planes_pars_fragment:Ix,clipping_planes_pars_vertex:Px,clipping_planes_vertex:Lx,color_fragment:Dx,color_pars_fragment:Nx,color_pars_vertex:Ux,color_vertex:Fx,common:Ox,cube_uv_reflection_fragment:Bx,defaultnormal_vertex:kx,displacementmap_pars_vertex:zx,displacementmap_vertex:Vx,emissivemap_fragment:Hx,emissivemap_pars_fragment:Gx,colorspace_fragment:Wx,colorspace_pars_fragment:Xx,envmap_fragment:qx,envmap_common_pars_fragment:Yx,envmap_pars_fragment:Kx,envmap_pars_vertex:$x,envmap_physical_pars_fragment:oy,envmap_vertex:Zx,fog_vertex:jx,fog_pars_vertex:Jx,fog_fragment:Qx,fog_pars_fragment:ey,gradientmap_pars_fragment:ty,lightmap_pars_fragment:ny,lights_lambert_fragment:iy,lights_lambert_pars_fragment:sy,lights_pars_begin:ry,lights_toon_fragment:ay,lights_toon_pars_fragment:ly,lights_phong_fragment:cy,lights_phong_pars_fragment:hy,lights_physical_fragment:uy,lights_physical_pars_fragment:dy,lights_fragment_begin:fy,lights_fragment_maps:py,lights_fragment_end:my,logdepthbuf_fragment:gy,logdepthbuf_pars_fragment:xy,logdepthbuf_pars_vertex:yy,logdepthbuf_vertex:_y,map_fragment:vy,map_pars_fragment:by,map_particle_fragment:My,map_particle_pars_fragment:Sy,metalnessmap_fragment:wy,metalnessmap_pars_fragment:Ty,morphinstance_vertex:Ay,morphcolor_vertex:Ey,morphnormal_vertex:Ry,morphtarget_pars_vertex:Cy,morphtarget_vertex:Iy,normal_fragment_begin:Py,normal_fragment_maps:Ly,normal_pars_fragment:Dy,normal_pars_vertex:Ny,normal_vertex:Uy,normalmap_pars_fragment:Fy,clearcoat_normal_fragment_begin:Oy,clearcoat_normal_fragment_maps:By,clearcoat_pars_fragment:ky,iridescence_pars_fragment:zy,opaque_fragment:Vy,packing:Hy,premultiplied_alpha_fragment:Gy,project_vertex:Wy,dithering_fragment:Xy,dithering_pars_fragment:qy,roughnessmap_fragment:Yy,roughnessmap_pars_fragment:Ky,shadowmap_pars_fragment:$y,shadowmap_pars_vertex:Zy,shadowmap_vertex:jy,shadowmask_pars_fragment:Jy,skinbase_vertex:Qy,skinning_pars_vertex:e_,skinning_vertex:t_,skinnormal_vertex:n_,specularmap_fragment:i_,specularmap_pars_fragment:s_,tonemapping_fragment:r_,tonemapping_pars_fragment:o_,transmission_fragment:a_,transmission_pars_fragment:l_,uv_pars_fragment:c_,uv_pars_vertex:h_,uv_vertex:u_,worldpos_vertex:d_,background_vert:f_,background_frag:p_,backgroundCube_vert:m_,backgroundCube_frag:g_,cube_vert:x_,cube_frag:y_,depth_vert:__,depth_frag:v_,distanceRGBA_vert:b_,distanceRGBA_frag:M_,equirect_vert:S_,equirect_frag:w_,linedashed_vert:T_,linedashed_frag:A_,meshbasic_vert:E_,meshbasic_frag:R_,meshlambert_vert:C_,meshlambert_frag:I_,meshmatcap_vert:P_,meshmatcap_frag:L_,meshnormal_vert:D_,meshnormal_frag:N_,meshphong_vert:U_,meshphong_frag:F_,meshphysical_vert:O_,meshphysical_frag:B_,meshtoon_vert:k_,meshtoon_frag:z_,points_vert:V_,points_frag:H_,shadow_vert:G_,shadow_frag:W_,sprite_vert:X_,sprite_frag:q_},be={common:{diffuse:{value:new Pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new Oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new Pe(16777215)},opacity:{value:1},center:{value:new Oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},bi={basic:{uniforms:un([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:un([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Pe(0)}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:un([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Pe(0)},specular:{value:new Pe(1118481)},shininess:{value:30}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:un([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new Pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:un([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new Pe(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:un([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:un([be.points,be.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:un([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:un([be.common,be.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:un([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:un([be.sprite,be.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distanceRGBA:{uniforms:un([be.common,be.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distanceRGBA_vert,fragmentShader:$e.distanceRGBA_frag},shadow:{uniforms:un([be.lights,be.fog,{color:{value:new Pe(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};bi.physical={uniforms:un([bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new Oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new Pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new Oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new Pe(0)},specularColor:{value:new Pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new Oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};pc={r:0,b:0,g:0},Ks=new ei,Y_=new We;Yr=4,Zp=[.125,.215,.35,.446,.526,.582],js=20,Tu=new Hs,jp=new Pe,Au=null,Eu=0,Ru=0,Cu=!1,Zs=(1+Math.sqrt(5))/2,qr=1/Zs,Jp=[new I(-Zs,qr,0),new I(Zs,qr,0),new I(-qr,0,Zs),new I(qr,0,Zs),new I(0,Zs,-qr),new I(0,Zs,qr),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],ev=new I,xc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=ev}=r;Au=this._renderer.getRenderTarget(),Eu=this._renderer.getActiveCubeFace(),Ru=this._renderer.getActiveMipmapLevel(),Cu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,i,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=em(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Au,Eu,Ru),this._renderer.xr.enabled=Cu,e.scissorTest=!1,mc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ws||e.mapping===Xs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Au=this._renderer.getRenderTarget(),Eu=this._renderer.getActiveCubeFace(),Ru=this._renderer.getActiveMipmapLevel(),Cu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:xn,minFilter:xn,generateMipmaps:!1,type:Hr,format:Nn,colorSpace:nn,depthBuffer:!1},i=Qp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Qp(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=tv(r)),this._blurMaterial=nv(r,e,t)}return i}_compileMaterial(e){let t=new wt(this._lodPlanes[0],e);this._renderer.compile(t,Tu)}_sceneToCubeUV(e,t,n,i,r){let c=new Wt(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,p=u.toneMapping;u.getClearColor(jp),u.toneMapping=ti,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));let x=new Sn({name:"PMREM.Background",side:rn,depthWrite:!1,depthTest:!1}),m=new wt(new Pr,x),f=!1,v=e.background;v?v.isColor&&(x.color.copy(v),e.background=null,f=!0):(x.color.copy(jp),f=!0);for(let w=0;w<6;w++){let _=w%3;_===0?(c.up.set(0,l[w],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[w],r.y,r.z)):_===1?(c.up.set(0,0,l[w]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[w],r.z)):(c.up.set(0,l[w],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[w]));let E=this._cubeSize;mc(i,_*E,w>2?E:0,E,E),u.setRenderTarget(i),f&&u.render(m,c),u.render(e,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=p,u.autoClear=d,e.background=v}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Ws||e.mapping===Xs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=tm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=em());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new wt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;mc(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Tu)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Jp[(i-r-1)%Jp.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new wt(this._lodPlanes[i],l),d=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*js-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):js;m>js&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${js}`);let f=[],v=0;for(let C=0;C<js;++C){let P=C/x,M=Math.exp(-P*P/2);f.push(M),C===0?v+=M:C<m&&(v+=2*M)}for(let C=0;C<f.length;C++)f[C]=f[C]/v;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:w}=this;d.dTheta.value=g,d.mipInt.value=w-n;let _=this._sizeLods[i],E=3*_*(i>w-Yr?i-w+Yr:0),A=4*(this._cubeSize-_);mc(t,E,A,3*_,2*_),c.setRenderTarget(t),c.render(u,Tu)}};vm=new $t,nm=new Go(1,1),bm=new Io,Mm=new rl,Sm=new No,im=[],sm=[],rm=new Float32Array(16),om=new Float32Array(9),am=new Float32Array(4);Pu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Cv(t.type)}},Lu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=$v(t.type)}},Du=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},Iu=/(\w+)(\])?(\[|\.)?/g;Kr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);Zv(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};jv=37297,Jv=0;hm=new Ye;gc=new I;a1=/^[ \t]*#include +<([\w\d./]+)>/gm;l1=new Map;h1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;y1=0,Uu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Fu(e),t.set(e,n)),n}},Fu=class{constructor(e){this.id=y1++,this.code=e,this.usedTimes=0}};T1=0;C1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,I1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;L1={[vl]:bl,[Ml]:Tl,[Sl]:Al,[Ds]:wl,[bl]:vl,[Tl]:Ml,[Al]:Sl,[wl]:Ds};F1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,O1=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Ou=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Wo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new yn({vertexShader:F1,fragmentShader:O1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new wt(new Bs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bu=class extends pi{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,p=null,g=null,x=typeof XRWebGLBinding<"u",m=new Ou,f={},v=t.getContextAttributes(),w=null,_=null,E=[],A=[],C=new Oe,P=null,M=new Wt;M.viewport=new lt;let S=new Wt;S.viewport=new lt;let D=[M,S],k=new xl,Y=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(L){let V=E[L];return V===void 0&&(V=new Lr,E[L]=V),V.getTargetRaySpace()},this.getControllerGrip=function(L){let V=E[L];return V===void 0&&(V=new Lr,E[L]=V),V.getGripSpace()},this.getHand=function(L){let V=E[L];return V===void 0&&(V=new Lr,E[L]=V),V.getHandSpace()};function K(L){let V=A.indexOf(L.inputSource);if(V===-1)return;let Q=E[V];Q!==void 0&&(Q.update(L.inputSource,L.frame,l||o),Q.dispatchEvent({type:L.type,data:L.inputSource}))}function F(){i.removeEventListener("select",K),i.removeEventListener("selectstart",K),i.removeEventListener("selectend",K),i.removeEventListener("squeeze",K),i.removeEventListener("squeezestart",K),i.removeEventListener("squeezeend",K),i.removeEventListener("end",F),i.removeEventListener("inputsourceschange",H);for(let L=0;L<E.length;L++){let V=A[L];V!==null&&(A[L]=null,E[L].disconnect(V))}Y=null,Z=null,m.reset();for(let L in f)delete f[L];e.setRenderTarget(w),p=null,d=null,u=null,i=null,_=null,X.stop(),n.isPresenting=!1,e.setPixelRatio(P),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(L){r=L,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(L){a=L,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(L){l=L},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(L){if(i=L,i!==null){if(w=e.getRenderTarget(),i.addEventListener("select",K),i.addEventListener("selectstart",K),i.addEventListener("selectend",K),i.addEventListener("squeeze",K),i.addEventListener("squeezestart",K),i.addEventListener("squeezeend",K),i.addEventListener("end",F),i.addEventListener("inputsourceschange",H),v.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(C),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Q=null,he=null,te=null;v.depth&&(te=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Q=v.stencil?Wr:Ar,he=v.stencil?Gr:hs);let de={colorFormat:t.RGBA8,depthFormat:te,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(de),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new mi(d.textureWidth,d.textureHeight,{format:Nn,type:ii,depthTexture:new Go(d.textureWidth,d.textureHeight,he,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let Q={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,t,Q),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new mi(p.framebufferWidth,p.framebufferHeight,{format:Nn,type:ii,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),X.setContext(i),X.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function H(L){for(let V=0;V<L.removed.length;V++){let Q=L.removed[V],he=A.indexOf(Q);he>=0&&(A[he]=null,E[he].disconnect(Q))}for(let V=0;V<L.added.length;V++){let Q=L.added[V],he=A.indexOf(Q);if(he===-1){for(let de=0;de<E.length;de++)if(de>=A.length){A.push(Q),he=de;break}else if(A[de]===null){A[de]=Q,he=de;break}if(he===-1)break}let te=E[he];te&&te.connect(Q)}}let z=new I,ce=new I;function ne(L,V,Q){z.setFromMatrixPosition(V.matrixWorld),ce.setFromMatrixPosition(Q.matrixWorld);let he=z.distanceTo(ce),te=V.projectionMatrix.elements,de=Q.projectionMatrix.elements,le=te[14]/(te[10]-1),R=te[14]/(te[10]+1),_e=(te[9]+1)/te[5],me=(te[9]-1)/te[5],ve=(te[8]-1)/te[0],fe=(de[8]+1)/de[0],Be=le*ve,ye=le*fe,Le=he/(-ve+fe),tt=Le*-ve;if(V.matrixWorld.decompose(L.position,L.quaternion,L.scale),L.translateX(tt),L.translateZ(Le),L.matrixWorld.compose(L.position,L.quaternion,L.scale),L.matrixWorldInverse.copy(L.matrixWorld).invert(),te[10]===-1)L.projectionMatrix.copy(V.projectionMatrix),L.projectionMatrixInverse.copy(V.projectionMatrixInverse);else{let Ze=le+Le,T=R+Le,y=Be-tt,O=ye+(he-tt),G=_e*R/T*Ze,j=me*R/T*Ze;L.projectionMatrix.makePerspective(y,O,G,j,Ze,T),L.projectionMatrixInverse.copy(L.projectionMatrix).invert()}}function ae(L,V){V===null?L.matrixWorld.copy(L.matrix):L.matrixWorld.multiplyMatrices(V.matrixWorld,L.matrix),L.matrixWorldInverse.copy(L.matrixWorld).invert()}this.updateCamera=function(L){if(i===null)return;let V=L.near,Q=L.far;m.texture!==null&&(m.depthNear>0&&(V=m.depthNear),m.depthFar>0&&(Q=m.depthFar)),k.near=S.near=M.near=V,k.far=S.far=M.far=Q,(Y!==k.near||Z!==k.far)&&(i.updateRenderState({depthNear:k.near,depthFar:k.far}),Y=k.near,Z=k.far),k.layers.mask=L.layers.mask|6,M.layers.mask=k.layers.mask&3,S.layers.mask=k.layers.mask&5;let he=L.parent,te=k.cameras;ae(k,he);for(let de=0;de<te.length;de++)ae(te[de],he);te.length===2?ne(k,M,S):k.projectionMatrix.copy(M.projectionMatrix),ze(L,k,he)};function ze(L,V,Q){Q===null?L.matrix.copy(V.matrixWorld):(L.matrix.copy(Q.matrixWorld),L.matrix.invert(),L.matrix.multiply(V.matrixWorld)),L.matrix.decompose(L.position,L.quaternion,L.scale),L.updateMatrixWorld(!0),L.projectionMatrix.copy(V.projectionMatrix),L.projectionMatrixInverse.copy(V.projectionMatrixInverse),L.isPerspectiveCamera&&(L.fov=Fs*2*Math.atan(1/L.projectionMatrix.elements[5]),L.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(L){c=L,d!==null&&(d.fixedFoveation=L),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=L)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(k)},this.getCameraTexture=function(L){return f[L]};let qe=null;function Ve(L,V){if(h=V.getViewerPose(l||o),g=V,h!==null){let Q=h.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let he=!1;Q.length!==k.cameras.length&&(k.cameras.length=0,he=!0);for(let R=0;R<Q.length;R++){let _e=Q[R],me=null;if(p!==null)me=p.getViewport(_e);else{let fe=u.getViewSubImage(d,_e);me=fe.viewport,R===0&&(e.setRenderTargetTextures(_,fe.colorTexture,fe.depthStencilTexture),e.setRenderTarget(_))}let ve=D[R];ve===void 0&&(ve=new Wt,ve.layers.enable(R),ve.viewport=new lt,D[R]=ve),ve.matrix.fromArray(_e.transform.matrix),ve.matrix.decompose(ve.position,ve.quaternion,ve.scale),ve.projectionMatrix.fromArray(_e.projectionMatrix),ve.projectionMatrixInverse.copy(ve.projectionMatrix).invert(),ve.viewport.set(me.x,me.y,me.width,me.height),R===0&&(k.matrix.copy(ve.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),he===!0&&k.cameras.push(ve)}let te=i.enabledFeatures;if(te&&te.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let R=u.getDepthInformation(Q[0]);R&&R.isValid&&R.texture&&m.init(R,i.renderState)}if(te&&te.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let R=0;R<Q.length;R++){let _e=Q[R].camera;if(_e){let me=f[_e];me||(me=new Wo,f[_e]=me);let ve=u.getCameraImage(_e);me.sourceTexture=ve}}}}for(let Q=0;Q<E.length;Q++){let he=A[Q],te=E[Q];he!==null&&te!==void 0&&te.update(he,V,l||o)}qe&&qe(L,V),V.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:V}),g=null}let X=new _m;X.setAnimationLoop(Ve),this.setAnimationLoop=function(L){qe=L},this.dispose=function(){}}},$s=new ei,B1=new We;yc=class{constructor(e={}){let{canvas:t=Wp(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,f=null,v=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,E=!1;this._outputColorSpace=Pt;let A=0,C=0,P=null,M=-1,S=null,D=new lt,k=new lt,Y=null,Z=new Pe(0),K=0,F=t.width,H=t.height,z=1,ce=null,ne=null,ae=new lt(0,0,F,H),ze=new lt(0,0,F,H),qe=!1,Ve=new Ur,X=!1,L=!1,V=new We,Q=new I,he=new lt,te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},de=!1;function le(){return P===null?z:1}let R=n;function _e(b,U){return t.getContext(b,U)}try{let b={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",oe,!1),t.addEventListener("webglcontextrestored",xe,!1),t.addEventListener("webglcontextcreationerror",ee,!1),R===null){let U="webgl2";if(R=_e(U,b),R===null)throw _e(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let me,ve,fe,Be,ye,Le,tt,Ze,T,y,O,G,j,$,we,se,Se,Te,ie,ge,Ie,Ee,pe,Ue;function N(){me=new sv(R),me.init(),Ee=new U1(R,me),ve=new j_(R,me,e,Ee),fe=new D1(R,me),ve.reversedDepthBuffer&&d&&fe.buffers.depth.setReversed(!0),Be=new av(R),ye=new v1,Le=new N1(R,me,fe,ye,ve,Ee,Be),tt=new Q_(_),Ze=new iv(_),T=new fx(R),pe=new $_(R,T),y=new rv(R,T,Be,pe),O=new cv(R,y,T,Be),ie=new lv(R,ve,Le),se=new J_(ye),G=new _1(_,tt,Ze,me,ve,pe,se),j=new k1(_,ye),$=new M1,we=new R1(me),Te=new K_(_,tt,Ze,fe,O,p,c),Se=new P1(_,O,ve),Ue=new z1(R,Be,ve,fe),ge=new Z_(R,me,Be),Ie=new ov(R,me,Be),Be.programs=G.programs,_.capabilities=ve,_.extensions=me,_.properties=ye,_.renderLists=$,_.shadowMap=Se,_.state=fe,_.info=Be}N();let re=new Bu(_,R);this.xr=re,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let b=me.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=me.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(b){b!==void 0&&(z=b,this.setSize(F,H,!1))},this.getSize=function(b){return b.set(F,H)},this.setSize=function(b,U,W=!0){if(re.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=b,H=U,t.width=Math.floor(b*z),t.height=Math.floor(U*z),W===!0&&(t.style.width=b+"px",t.style.height=U+"px"),this.setViewport(0,0,b,U)},this.getDrawingBufferSize=function(b){return b.set(F*z,H*z).floor()},this.setDrawingBufferSize=function(b,U,W){F=b,H=U,z=W,t.width=Math.floor(b*W),t.height=Math.floor(U*W),this.setViewport(0,0,b,U)},this.getCurrentViewport=function(b){return b.copy(D)},this.getViewport=function(b){return b.copy(ae)},this.setViewport=function(b,U,W,q){b.isVector4?ae.set(b.x,b.y,b.z,b.w):ae.set(b,U,W,q),fe.viewport(D.copy(ae).multiplyScalar(z).round())},this.getScissor=function(b){return b.copy(ze)},this.setScissor=function(b,U,W,q){b.isVector4?ze.set(b.x,b.y,b.z,b.w):ze.set(b,U,W,q),fe.scissor(k.copy(ze).multiplyScalar(z).round())},this.getScissorTest=function(){return qe},this.setScissorTest=function(b){fe.setScissorTest(qe=b)},this.setOpaqueSort=function(b){ce=b},this.setTransparentSort=function(b){ne=b},this.getClearColor=function(b){return b.copy(Te.getClearColor())},this.setClearColor=function(){Te.setClearColor(...arguments)},this.getClearAlpha=function(){return Te.getClearAlpha()},this.setClearAlpha=function(){Te.setClearAlpha(...arguments)},this.clear=function(b=!0,U=!0,W=!0){let q=0;if(b){let B=!1;if(P!==null){let ue=P.texture.format;B=ue===Fl||ue===Ul||ue===Nl}if(B){let ue=P.texture.type,Me=ue===ii||ue===hs||ue===Vr||ue===Gr||ue===Pl||ue===Ll,Ce=Te.getClearColor(),Ae=Te.getClearAlpha(),ke=Ce.r,He=Ce.g,Ne=Ce.b;Me?(g[0]=ke,g[1]=He,g[2]=Ne,g[3]=Ae,R.clearBufferuiv(R.COLOR,0,g)):(x[0]=ke,x[1]=He,x[2]=Ne,x[3]=Ae,R.clearBufferiv(R.COLOR,0,x))}else q|=R.COLOR_BUFFER_BIT}U&&(q|=R.DEPTH_BUFFER_BIT),W&&(q|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",oe,!1),t.removeEventListener("webglcontextrestored",xe,!1),t.removeEventListener("webglcontextcreationerror",ee,!1),Te.dispose(),$.dispose(),we.dispose(),ye.dispose(),tt.dispose(),Ze.dispose(),O.dispose(),pe.dispose(),Ue.dispose(),G.dispose(),re.dispose(),re.removeEventListener("sessionstart",en),re.removeEventListener("sessionend",ui),fn.stop()};function oe(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function xe(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let b=Be.autoReset,U=Se.enabled,W=Se.autoUpdate,q=Se.needsUpdate,B=Se.type;N(),Be.autoReset=b,Se.enabled=U,Se.autoUpdate=W,Se.needsUpdate=q,Se.type=B}function ee(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function J(b){let U=b.target;U.removeEventListener("dispose",J),Re(U)}function Re(b){De(b),ye.remove(b)}function De(b){let U=ye.get(b).programs;U!==void 0&&(U.forEach(function(W){G.releaseProgram(W)}),b.isShaderMaterial&&G.releaseShaderCache(b))}this.renderBufferDirect=function(b,U,W,q,B,ue){U===null&&(U=te);let Me=B.isMesh&&B.matrixWorld.determinant()<0,Ce=pt(b,U,W,q,B);fe.setMaterial(q,Me);let Ae=W.index,ke=1;if(q.wireframe===!0){if(Ae=y.getWireframeAttribute(W),Ae===void 0)return;ke=2}let He=W.drawRange,Ne=W.attributes.position,nt=He.start*ke,mt=(He.start+He.count)*ke;ue!==null&&(nt=Math.max(nt,ue.start*ke),mt=Math.min(mt,(ue.start+ue.count)*ke)),Ae!==null?(nt=Math.max(nt,0),mt=Math.min(mt,Ae.count)):Ne!=null&&(nt=Math.max(nt,0),mt=Math.min(mt,Ne.count));let Ut=mt-nt;if(Ut<0||Ut===1/0)return;pe.setup(B,q,Ce,W,Ae);let Mt,xt=ge;if(Ae!==null&&(Mt=T.get(Ae),xt=Ie,xt.setIndex(Mt)),B.isMesh)q.wireframe===!0?(fe.setLineWidth(q.wireframeLinewidth*le()),xt.setMode(R.LINES)):xt.setMode(R.TRIANGLES);else if(B.isLine){let Fe=q.linewidth;Fe===void 0&&(Fe=1),fe.setLineWidth(Fe*le()),B.isLineSegments?xt.setMode(R.LINES):B.isLineLoop?xt.setMode(R.LINE_LOOP):xt.setMode(R.LINE_STRIP)}else B.isPoints?xt.setMode(R.POINTS):B.isSprite&&xt.setMode(R.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)Rr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),xt.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(me.get("WEBGL_multi_draw"))xt.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Fe=B._multiDrawStarts,Ct=B._multiDrawCounts,at=B._multiDrawCount,Rn=Ae?T.get(Ae).bytesPerElement:1,cr=ye.get(q).currentProgram.getUniforms();for(let Cn=0;Cn<at;Cn++)cr.setValue(R,"_gl_DrawID",Cn),xt.render(Fe[Cn]/Rn,Ct[Cn])}else if(B.isInstancedMesh)xt.renderInstances(nt,Ut,B.count);else if(W.isInstancedBufferGeometry){let Fe=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Ct=Math.min(W.instanceCount,Fe);xt.renderInstances(nt,Ut,Ct)}else xt.render(nt,Ut)};function Je(b,U,W){b.transparent===!0&&b.side===An&&b.forceSinglePass===!1?(b.side=rn,b.needsUpdate=!0,Ge(b,U,W),b.side=Qn,b.needsUpdate=!0,Ge(b,U,W),b.side=An):Ge(b,U,W)}this.compile=function(b,U,W=null){W===null&&(W=b),f=we.get(W),f.init(U),w.push(f),W.traverseVisible(function(B){B.isLight&&B.layers.test(U.layers)&&(f.pushLight(B),B.castShadow&&f.pushShadow(B))}),b!==W&&b.traverseVisible(function(B){B.isLight&&B.layers.test(U.layers)&&(f.pushLight(B),B.castShadow&&f.pushShadow(B))}),f.setupLights();let q=new Set;return b.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let ue=B.material;if(ue)if(Array.isArray(ue))for(let Me=0;Me<ue.length;Me++){let Ce=ue[Me];Je(Ce,W,B),q.add(Ce)}else Je(ue,W,B),q.add(ue)}),f=w.pop(),q},this.compileAsync=function(b,U,W=null){let q=this.compile(b,U,W);return new Promise(B=>{function ue(){if(q.forEach(function(Me){ye.get(Me).currentProgram.isReady()&&q.delete(Me)}),q.size===0){B(b);return}setTimeout(ue,10)}me.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let rt=null;function Ht(b){rt&&rt(b)}function en(){fn.stop()}function ui(){fn.start()}let fn=new _m;fn.setAnimationLoop(Ht),typeof self<"u"&&fn.setContext(self),this.setAnimationLoop=function(b){rt=b,re.setAnimationLoop(b),b===null?fn.stop():fn.start()},re.addEventListener("sessionstart",en),re.addEventListener("sessionend",ui),this.render=function(b,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(re.cameraAutoUpdate===!0&&re.updateCamera(U),U=re.getCamera()),b.isScene===!0&&b.onBeforeRender(_,b,U,P),f=we.get(b,w.length),f.init(U),w.push(f),V.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Ve.setFromProjectionMatrix(V,jn,U.reversedDepth),L=this.localClippingEnabled,X=se.init(this.clippingPlanes,L),m=$.get(b,v.length),m.init(),v.push(m),re.enabled===!0&&re.isPresenting===!0){let ue=_.xr.getDepthSensingMesh();ue!==null&&Yt(ue,U,-1/0,_.sortObjects)}Yt(b,U,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(ce,ne),de=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,de&&Te.addToRenderList(m,b),this.info.render.frame++,X===!0&&se.beginShadows();let W=f.state.shadowsArray;Se.render(W,b,U),X===!0&&se.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=m.opaque,B=m.transmissive;if(f.setupLights(),U.isArrayCamera){let ue=U.cameras;if(B.length>0)for(let Me=0,Ce=ue.length;Me<Ce;Me++){let Ae=ue[Me];Pi(q,B,b,Ae)}de&&Te.render(b);for(let Me=0,Ce=ue.length;Me<Ce;Me++){let Ae=ue[Me];pn(m,b,Ae,Ae.viewport)}}else B.length>0&&Pi(q,B,b,U),de&&Te.render(b),pn(m,b,U);P!==null&&C===0&&(Le.updateMultisampleRenderTarget(P),Le.updateRenderTargetMipmap(P)),b.isScene===!0&&b.onAfterRender(_,b,U),pe.resetDefaultState(),M=-1,S=null,w.pop(),w.length>0?(f=w[w.length-1],X===!0&&se.setGlobalState(_.clippingPlanes,f.state.camera)):f=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function Yt(b,U,W,q){if(b.visible===!1)return;if(b.layers.test(U.layers)){if(b.isGroup)W=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(U);else if(b.isLight)f.pushLight(b),b.castShadow&&f.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||Ve.intersectsSprite(b)){q&&he.setFromMatrixPosition(b.matrixWorld).applyMatrix4(V);let Me=O.update(b),Ce=b.material;Ce.visible&&m.push(b,Me,Ce,W,he.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||Ve.intersectsObject(b))){let Me=O.update(b),Ce=b.material;if(q&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),he.copy(b.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),he.copy(Me.boundingSphere.center)),he.applyMatrix4(b.matrixWorld).applyMatrix4(V)),Array.isArray(Ce)){let Ae=Me.groups;for(let ke=0,He=Ae.length;ke<He;ke++){let Ne=Ae[ke],nt=Ce[Ne.materialIndex];nt&&nt.visible&&m.push(b,Me,nt,W,he.z,Ne)}}else Ce.visible&&m.push(b,Me,Ce,W,he.z,null)}}let ue=b.children;for(let Me=0,Ce=ue.length;Me<Ce;Me++)Yt(ue[Me],U,W,q)}function pn(b,U,W,q){let B=b.opaque,ue=b.transmissive,Me=b.transparent;f.setupLightsView(W),X===!0&&se.setGlobalState(_.clippingPlanes,W),q&&fe.viewport(D.copy(q)),B.length>0&&ht(B,U,W),ue.length>0&&ht(ue,U,W),Me.length>0&&ht(Me,U,W),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function Pi(b,U,W,q){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[q.id]===void 0&&(f.state.transmissionRenderTarget[q.id]=new mi(1,1,{generateMipmaps:!0,type:me.has("EXT_color_buffer_half_float")||me.has("EXT_color_buffer_float")?Hr:ii,minFilter:ni,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:it.workingColorSpace}));let ue=f.state.transmissionRenderTarget[q.id],Me=q.viewport||D;ue.setSize(Me.z*_.transmissionResolutionScale,Me.w*_.transmissionResolutionScale);let Ce=_.getRenderTarget(),Ae=_.getActiveCubeFace(),ke=_.getActiveMipmapLevel();_.setRenderTarget(ue),_.getClearColor(Z),K=_.getClearAlpha(),K<1&&_.setClearColor(16777215,.5),_.clear(),de&&Te.render(W);let He=_.toneMapping;_.toneMapping=ti;let Ne=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),f.setupLightsView(q),X===!0&&se.setGlobalState(_.clippingPlanes,q),ht(b,W,q),Le.updateMultisampleRenderTarget(ue),Le.updateRenderTargetMipmap(ue),me.has("WEBGL_multisampled_render_to_texture")===!1){let nt=!1;for(let mt=0,Ut=U.length;mt<Ut;mt++){let Mt=U[mt],xt=Mt.object,Fe=Mt.geometry,Ct=Mt.material,at=Mt.group;if(Ct.side===An&&xt.layers.test(q.layers)){let Rn=Ct.side;Ct.side=rn,Ct.needsUpdate=!0,ot(xt,W,q,Fe,Ct,at),Ct.side=Rn,Ct.needsUpdate=!0,nt=!0}}nt===!0&&(Le.updateMultisampleRenderTarget(ue),Le.updateRenderTargetMipmap(ue))}_.setRenderTarget(Ce,Ae,ke),_.setClearColor(Z,K),Ne!==void 0&&(q.viewport=Ne),_.toneMapping=He}function ht(b,U,W){let q=U.isScene===!0?U.overrideMaterial:null;for(let B=0,ue=b.length;B<ue;B++){let Me=b[B],Ce=Me.object,Ae=Me.geometry,ke=Me.group,He=Me.material;He.allowOverride===!0&&q!==null&&(He=q),Ce.layers.test(W.layers)&&ot(Ce,U,W,Ae,He,ke)}}function ot(b,U,W,q,B,ue){b.onBeforeRender(_,U,W,q,B,ue),b.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),B.onBeforeRender(_,U,W,q,b,ue),B.transparent===!0&&B.side===An&&B.forceSinglePass===!1?(B.side=rn,B.needsUpdate=!0,_.renderBufferDirect(W,U,q,B,b,ue),B.side=Qn,B.needsUpdate=!0,_.renderBufferDirect(W,U,q,B,b,ue),B.side=An):_.renderBufferDirect(W,U,q,B,b,ue),b.onAfterRender(_,U,W,q,B,ue)}function Ge(b,U,W){U.isScene!==!0&&(U=te);let q=ye.get(b),B=f.state.lights,ue=f.state.shadowsArray,Me=B.state.version,Ce=G.getParameters(b,B.state,ue,U,W),Ae=G.getProgramCacheKey(Ce),ke=q.programs;q.environment=b.isMeshStandardMaterial?U.environment:null,q.fog=U.fog,q.envMap=(b.isMeshStandardMaterial?Ze:tt).get(b.envMap||q.environment),q.envMapRotation=q.environment!==null&&b.envMap===null?U.environmentRotation:b.envMapRotation,ke===void 0&&(b.addEventListener("dispose",J),ke=new Map,q.programs=ke);let He=ke.get(Ae);if(He!==void 0){if(q.currentProgram===He&&q.lightsStateVersion===Me)return bt(b,Ce),He}else Ce.uniforms=G.getUniforms(b),b.onBeforeCompile(Ce,_),He=G.acquireProgram(Ce,Ae),ke.set(Ae,He),q.uniforms=Ce.uniforms;let Ne=q.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ne.clippingPlanes=se.uniform),bt(b,Ce),q.needsLights=Bt(b),q.lightsStateVersion=Me,q.needsLights&&(Ne.ambientLightColor.value=B.state.ambient,Ne.lightProbe.value=B.state.probe,Ne.directionalLights.value=B.state.directional,Ne.directionalLightShadows.value=B.state.directionalShadow,Ne.spotLights.value=B.state.spot,Ne.spotLightShadows.value=B.state.spotShadow,Ne.rectAreaLights.value=B.state.rectArea,Ne.ltc_1.value=B.state.rectAreaLTC1,Ne.ltc_2.value=B.state.rectAreaLTC2,Ne.pointLights.value=B.state.point,Ne.pointLightShadows.value=B.state.pointShadow,Ne.hemisphereLights.value=B.state.hemi,Ne.directionalShadowMap.value=B.state.directionalShadowMap,Ne.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Ne.spotShadowMap.value=B.state.spotShadowMap,Ne.spotLightMatrix.value=B.state.spotLightMatrix,Ne.spotLightMap.value=B.state.spotLightMap,Ne.pointShadowMap.value=B.state.pointShadowMap,Ne.pointShadowMatrix.value=B.state.pointShadowMatrix),q.currentProgram=He,q.uniformsList=null,He}function Et(b){if(b.uniformsList===null){let U=b.currentProgram.getUniforms();b.uniformsList=Kr.seqWithValue(U.seq,b.uniforms)}return b.uniformsList}function bt(b,U){let W=ye.get(b);W.outputColorSpace=U.outputColorSpace,W.batching=U.batching,W.batchingColor=U.batchingColor,W.instancing=U.instancing,W.instancingColor=U.instancingColor,W.instancingMorph=U.instancingMorph,W.skinning=U.skinning,W.morphTargets=U.morphTargets,W.morphNormals=U.morphNormals,W.morphColors=U.morphColors,W.morphTargetsCount=U.morphTargetsCount,W.numClippingPlanes=U.numClippingPlanes,W.numIntersection=U.numClipIntersection,W.vertexAlphas=U.vertexAlphas,W.vertexTangents=U.vertexTangents,W.toneMapping=U.toneMapping}function pt(b,U,W,q,B){U.isScene!==!0&&(U=te),Le.resetTextureUnits();let ue=U.fog,Me=q.isMeshStandardMaterial?U.environment:null,Ce=P===null?_.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:nn,Ae=(q.isMeshStandardMaterial?Ze:tt).get(q.envMap||Me),ke=q.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,He=!!W.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ne=!!W.morphAttributes.position,nt=!!W.morphAttributes.normal,mt=!!W.morphAttributes.color,Ut=ti;q.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Ut=_.toneMapping);let Mt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,xt=Mt!==void 0?Mt.length:0,Fe=ye.get(q),Ct=f.state.lights;if(X===!0&&(L===!0||b!==S)){let mn=b===S&&q.id===M;se.setState(q,b,mn)}let at=!1;q.version===Fe.__version?(Fe.needsLights&&Fe.lightsStateVersion!==Ct.state.version||Fe.outputColorSpace!==Ce||B.isBatchedMesh&&Fe.batching===!1||!B.isBatchedMesh&&Fe.batching===!0||B.isBatchedMesh&&Fe.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Fe.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Fe.instancing===!1||!B.isInstancedMesh&&Fe.instancing===!0||B.isSkinnedMesh&&Fe.skinning===!1||!B.isSkinnedMesh&&Fe.skinning===!0||B.isInstancedMesh&&Fe.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Fe.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Fe.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Fe.instancingMorph===!1&&B.morphTexture!==null||Fe.envMap!==Ae||q.fog===!0&&Fe.fog!==ue||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==se.numPlanes||Fe.numIntersection!==se.numIntersection)||Fe.vertexAlphas!==ke||Fe.vertexTangents!==He||Fe.morphTargets!==Ne||Fe.morphNormals!==nt||Fe.morphColors!==mt||Fe.toneMapping!==Ut||Fe.morphTargetsCount!==xt)&&(at=!0):(at=!0,Fe.__version=q.version);let Rn=Fe.currentProgram;at===!0&&(Rn=Ge(q,U,B));let cr=!1,Cn=!1,go=!1,It=Rn.getUniforms(),Fn=Fe.uniforms;if(fe.useProgram(Rn.program)&&(cr=!0,Cn=!0,go=!0),q.id!==M&&(M=q.id,Cn=!0),cr||S!==b){fe.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),It.setValue(R,"projectionMatrix",b.projectionMatrix),It.setValue(R,"viewMatrix",b.matrixWorldInverse);let vn=It.map.cameraPosition;vn!==void 0&&vn.setValue(R,Q.setFromMatrixPosition(b.matrixWorld)),ve.logarithmicDepthBuffer&&It.setValue(R,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&It.setValue(R,"isOrthographic",b.isOrthographicCamera===!0),S!==b&&(S=b,Cn=!0,go=!0)}if(B.isSkinnedMesh){It.setOptional(R,B,"bindMatrix"),It.setOptional(R,B,"bindMatrixInverse");let mn=B.skeleton;mn&&(mn.boneTexture===null&&mn.computeBoneTexture(),It.setValue(R,"boneTexture",mn.boneTexture,Le))}B.isBatchedMesh&&(It.setOptional(R,B,"batchingTexture"),It.setValue(R,"batchingTexture",B._matricesTexture,Le),It.setOptional(R,B,"batchingIdTexture"),It.setValue(R,"batchingIdTexture",B._indirectTexture,Le),It.setOptional(R,B,"batchingColorTexture"),B._colorsTexture!==null&&It.setValue(R,"batchingColorTexture",B._colorsTexture,Le));let On=W.morphAttributes;if((On.position!==void 0||On.normal!==void 0||On.color!==void 0)&&ie.update(B,W,Rn),(Cn||Fe.receiveShadow!==B.receiveShadow)&&(Fe.receiveShadow=B.receiveShadow,It.setValue(R,"receiveShadow",B.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(Fn.envMap.value=Ae,Fn.flipEnvMap.value=Ae.isCubeTexture&&Ae.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&U.environment!==null&&(Fn.envMapIntensity.value=U.environmentIntensity),Cn&&(It.setValue(R,"toneMappingExposure",_.toneMappingExposure),Fe.needsLights&&Nt(Fn,go),ue&&q.fog===!0&&j.refreshFogUniforms(Fn,ue),j.refreshMaterialUniforms(Fn,q,z,H,f.state.transmissionRenderTarget[b.id]),Kr.upload(R,Et(Fe),Fn,Le)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Kr.upload(R,Et(Fe),Fn,Le),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&It.setValue(R,"center",B.center),It.setValue(R,"modelViewMatrix",B.modelViewMatrix),It.setValue(R,"normalMatrix",B.normalMatrix),It.setValue(R,"modelMatrix",B.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let mn=q.uniformsGroups;for(let vn=0,gh=mn.length;vn<gh;vn++){let ws=mn[vn];Ue.update(ws,Rn),Ue.bind(ws,Rn)}}return Rn}function Nt(b,U){b.ambientLightColor.needsUpdate=U,b.lightProbe.needsUpdate=U,b.directionalLights.needsUpdate=U,b.directionalLightShadows.needsUpdate=U,b.pointLights.needsUpdate=U,b.pointLightShadows.needsUpdate=U,b.spotLights.needsUpdate=U,b.spotLightShadows.needsUpdate=U,b.rectAreaLights.needsUpdate=U,b.hemisphereLights.needsUpdate=U}function Bt(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(b,U,W){let q=ye.get(b);q.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),ye.get(b.texture).__webglTexture=U,ye.get(b.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:W,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,U){let W=ye.get(b);W.__webglFramebuffer=U,W.__useDefaultFramebuffer=U===void 0};let Rt=R.createFramebuffer();this.setRenderTarget=function(b,U=0,W=0){P=b,A=U,C=W;let q=!0,B=null,ue=!1,Me=!1;if(b){let Ae=ye.get(b);if(Ae.__useDefaultFramebuffer!==void 0)fe.bindFramebuffer(R.FRAMEBUFFER,null),q=!1;else if(Ae.__webglFramebuffer===void 0)Le.setupRenderTarget(b);else if(Ae.__hasExternalTextures)Le.rebindTextures(b,ye.get(b.texture).__webglTexture,ye.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Ne=b.depthTexture;if(Ae.__boundDepthTexture!==Ne){if(Ne!==null&&ye.has(Ne)&&(b.width!==Ne.image.width||b.height!==Ne.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Le.setupDepthRenderbuffer(b)}}let ke=b.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(Me=!0);let He=ye.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(He[U])?B=He[U][W]:B=He[U],ue=!0):b.samples>0&&Le.useMultisampledRTT(b)===!1?B=ye.get(b).__webglMultisampledFramebuffer:Array.isArray(He)?B=He[W]:B=He,D.copy(b.viewport),k.copy(b.scissor),Y=b.scissorTest}else D.copy(ae).multiplyScalar(z).floor(),k.copy(ze).multiplyScalar(z).floor(),Y=qe;if(W!==0&&(B=Rt),fe.bindFramebuffer(R.FRAMEBUFFER,B)&&q&&fe.drawBuffers(b,B),fe.viewport(D),fe.scissor(k),fe.setScissorTest(Y),ue){let Ae=ye.get(b.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+U,Ae.__webglTexture,W)}else if(Me){let Ae=U;for(let ke=0;ke<b.textures.length;ke++){let He=ye.get(b.textures[ke]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+ke,He.__webglTexture,W,Ae)}}else if(b!==null&&W!==0){let Ae=ye.get(b.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Ae.__webglTexture,W)}M=-1},this.readRenderTargetPixels=function(b,U,W,q,B,ue,Me,Ce=0){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=ye.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Me!==void 0&&(Ae=Ae[Me]),Ae){fe.bindFramebuffer(R.FRAMEBUFFER,Ae);try{let ke=b.textures[Ce],He=ke.format,Ne=ke.type;if(!ve.textureFormatReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ve.textureTypeReadable(Ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=b.width-q&&W>=0&&W<=b.height-B&&(b.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Ce),R.readPixels(U,W,q,B,Ee.convert(He),Ee.convert(Ne),ue))}finally{let ke=P!==null?ye.get(P).__webglFramebuffer:null;fe.bindFramebuffer(R.FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(b,U,W,q,B,ue,Me,Ce=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=ye.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Me!==void 0&&(Ae=Ae[Me]),Ae)if(U>=0&&U<=b.width-q&&W>=0&&W<=b.height-B){fe.bindFramebuffer(R.FRAMEBUFFER,Ae);let ke=b.textures[Ce],He=ke.format,Ne=ke.type;if(!ve.textureFormatReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ve.textureTypeReadable(Ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let nt=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,nt),R.bufferData(R.PIXEL_PACK_BUFFER,ue.byteLength,R.STREAM_READ),b.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Ce),R.readPixels(U,W,q,B,Ee.convert(He),Ee.convert(Ne),0);let mt=P!==null?ye.get(P).__webglFramebuffer:null;fe.bindFramebuffer(R.FRAMEBUFFER,mt);let Ut=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Xp(R,Ut,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,nt),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,ue),R.deleteBuffer(nt),R.deleteSync(Ut),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,U=null,W=0){let q=Math.pow(2,-W),B=Math.floor(b.image.width*q),ue=Math.floor(b.image.height*q),Me=U!==null?U.x:0,Ce=U!==null?U.y:0;Le.setTexture2D(b,0),R.copyTexSubImage2D(R.TEXTURE_2D,W,0,0,Me,Ce,B,ue),fe.unbindTexture()};let _n=R.createFramebuffer(),an=R.createFramebuffer();this.copyTextureToTexture=function(b,U,W=null,q=null,B=0,ue=null){ue===null&&(B!==0?(Rr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ue=B,B=0):ue=0);let Me,Ce,Ae,ke,He,Ne,nt,mt,Ut,Mt=b.isCompressedTexture?b.mipmaps[ue]:b.image;if(W!==null)Me=W.max.x-W.min.x,Ce=W.max.y-W.min.y,Ae=W.isBox3?W.max.z-W.min.z:1,ke=W.min.x,He=W.min.y,Ne=W.isBox3?W.min.z:0;else{let On=Math.pow(2,-B);Me=Math.floor(Mt.width*On),Ce=Math.floor(Mt.height*On),b.isDataArrayTexture?Ae=Mt.depth:b.isData3DTexture?Ae=Math.floor(Mt.depth*On):Ae=1,ke=0,He=0,Ne=0}q!==null?(nt=q.x,mt=q.y,Ut=q.z):(nt=0,mt=0,Ut=0);let xt=Ee.convert(U.format),Fe=Ee.convert(U.type),Ct;U.isData3DTexture?(Le.setTexture3D(U,0),Ct=R.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Le.setTexture2DArray(U,0),Ct=R.TEXTURE_2D_ARRAY):(Le.setTexture2D(U,0),Ct=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,U.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,U.unpackAlignment);let at=R.getParameter(R.UNPACK_ROW_LENGTH),Rn=R.getParameter(R.UNPACK_IMAGE_HEIGHT),cr=R.getParameter(R.UNPACK_SKIP_PIXELS),Cn=R.getParameter(R.UNPACK_SKIP_ROWS),go=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,Mt.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Mt.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,ke),R.pixelStorei(R.UNPACK_SKIP_ROWS,He),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Ne);let It=b.isDataArrayTexture||b.isData3DTexture,Fn=U.isDataArrayTexture||U.isData3DTexture;if(b.isDepthTexture){let On=ye.get(b),mn=ye.get(U),vn=ye.get(On.__renderTarget),gh=ye.get(mn.__renderTarget);fe.bindFramebuffer(R.READ_FRAMEBUFFER,vn.__webglFramebuffer),fe.bindFramebuffer(R.DRAW_FRAMEBUFFER,gh.__webglFramebuffer);for(let ws=0;ws<Ae;ws++)It&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ye.get(b).__webglTexture,B,Ne+ws),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ye.get(U).__webglTexture,ue,Ut+ws)),R.blitFramebuffer(ke,He,Me,Ce,nt,mt,Me,Ce,R.DEPTH_BUFFER_BIT,R.NEAREST);fe.bindFramebuffer(R.READ_FRAMEBUFFER,null),fe.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(B!==0||b.isRenderTargetTexture||ye.has(b)){let On=ye.get(b),mn=ye.get(U);fe.bindFramebuffer(R.READ_FRAMEBUFFER,_n),fe.bindFramebuffer(R.DRAW_FRAMEBUFFER,an);for(let vn=0;vn<Ae;vn++)It?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,On.__webglTexture,B,Ne+vn):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,On.__webglTexture,B),Fn?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,mn.__webglTexture,ue,Ut+vn):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,mn.__webglTexture,ue),B!==0?R.blitFramebuffer(ke,He,Me,Ce,nt,mt,Me,Ce,R.COLOR_BUFFER_BIT,R.NEAREST):Fn?R.copyTexSubImage3D(Ct,ue,nt,mt,Ut+vn,ke,He,Me,Ce):R.copyTexSubImage2D(Ct,ue,nt,mt,ke,He,Me,Ce);fe.bindFramebuffer(R.READ_FRAMEBUFFER,null),fe.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else Fn?b.isDataTexture||b.isData3DTexture?R.texSubImage3D(Ct,ue,nt,mt,Ut,Me,Ce,Ae,xt,Fe,Mt.data):U.isCompressedArrayTexture?R.compressedTexSubImage3D(Ct,ue,nt,mt,Ut,Me,Ce,Ae,xt,Mt.data):R.texSubImage3D(Ct,ue,nt,mt,Ut,Me,Ce,Ae,xt,Fe,Mt):b.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,ue,nt,mt,Me,Ce,xt,Fe,Mt.data):b.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,ue,nt,mt,Mt.width,Mt.height,xt,Mt.data):R.texSubImage2D(R.TEXTURE_2D,ue,nt,mt,Me,Ce,xt,Fe,Mt);R.pixelStorei(R.UNPACK_ROW_LENGTH,at),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Rn),R.pixelStorei(R.UNPACK_SKIP_PIXELS,cr),R.pixelStorei(R.UNPACK_SKIP_ROWS,Cn),R.pixelStorei(R.UNPACK_SKIP_IMAGES,go),ue===0&&U.generateMipmaps&&R.generateMipmap(Ct),fe.unbindTexture()},this.initRenderTarget=function(b){ye.get(b).__webglFramebuffer===void 0&&Le.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Le.setTextureCube(b,0):b.isData3DTexture?Le.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Le.setTexture2DArray(b,0):Le.setTexture2D(b,0),fe.unbindTexture()},this.resetState=function(){A=0,C=0,P=null,fe.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}}});function wm(s,e,t){let n=.051*t.bustSpacing,i=1.263+(t.bustLift-1)*.088,r=.059*t.bustLength,o=.05*t.bustWidth,a=(e-i)/r,c=1+(t.bustFullness-1)*Math.tanh(a*1.8),l=Math.exp(-zu(a/c)),h=Math.exp(-zu((s-n)/o))*(1+(t.bustBalance-1)),u=Math.exp(-zu((s+n)/o))*(1-(t.bustBalance-1));return .061*t.bustProjection*l*(h+u)}function Am(s){let e={...s};if(!Object.keys(jr).every(t=>e[t]===1))return(t,n,i)=>{if(n<=1.135||n>=1.405||Math.abs(t)>=.158||i<=.005)return 0;let r=vc(n,1.135,1.206)*(1-vc(n,1.333,1.405))*(1-vc(Math.abs(t),.108,.158))*vc(i,.005,.098);return(wm(t,n,e)-wm(t,n,jr))*r}}var Tm,jr,bc,qi,Vu,vc,zu,Em=St(()=>{Tm={bustProjection:"\uC55E\uCABD \uB3CC\uCD9C\uB7C9",bustWidth:"\uAC1C\uBCC4 \uAC00\uC2B4 \uD3ED",bustLength:"\uC138\uB85C \uAE38\uC774",bustSpacing:"\uC88C\uC6B0 \uAC04\uACA9",bustLift:"\uAC00\uC2B4 \uB192\uC774",bustFullness:"\uC0C1\uD558 \uBCFC\uB968 \uBD84\uD3EC",bustBalance:"\uC88C\uC6B0 \uD06C\uAE30 \uCC28\uC774"},jr={bustProjection:1,bustWidth:1,bustLength:1,bustSpacing:1,bustLift:1,bustFullness:1,bustBalance:1},bc={bustProjection:[40,165],bustWidth:[75,130],bustLength:[75,130],bustSpacing:[70,135],bustLift:[70,130],bustFullness:[65,135],bustBalance:[75,125]},qi=s=>({...jr,...s}),Vu=[{id:"original",label:"\uC6D0\uBCF8",params:qi({})},{id:"shallow",label:"\uB0AE\uC740 \uB3CC\uCD9C\uD615",params:qi({bustProjection:.52,bustWidth:1.1,bustLength:.93})},{id:"round",label:"\uB465\uADFC\uD615",params:qi({bustProjection:1.24,bustWidth:1.1,bustLength:1.04,bustFullness:1.12})},{id:"teardrop",label:"\uBB3C\uBC29\uC6B8\uD615 \xB7 \uD558\uBD80 \uBCFC\uB968",params:qi({bustProjection:1.18,bustFullness:.67,bustLift:.9,bustLength:1.12})},{id:"upper",label:"\uC0C1\uBD80 \uBCFC\uB968\uD615",params:qi({bustProjection:1.19,bustFullness:1.32,bustLift:1.12})},{id:"wide",label:"\uB113\uACE0 \uC644\uB9CC\uD55C \uD615",params:qi({bustProjection:.83,bustWidth:1.27,bustSpacing:1.3})},{id:"narrow",label:"\uC881\uACE0 \uB3CC\uCD9C\uB41C \uD615",params:qi({bustProjection:1.55,bustWidth:.79,bustSpacing:.86})},{id:"long",label:"\uC138\uB85C\uD615",params:qi({bustProjection:1.05,bustLength:1.28,bustWidth:.88,bustLift:.78})},{id:"asymmetric",label:"\uC88C\uC6B0 \uBE44\uB300\uCE6D\uD615",params:qi({bustBalance:1.2,bustProjection:1.12})}],vc=(s,e,t)=>{let n=Math.max(0,Math.min(1,(s-e)/(t-e)));return n*n*(3-2*n)},zu=s=>s*s});function W1(s){let e=s.geometry.attributes,t=new Float32Array(e.position.array),n=new Float32Array(e.normal.array),i=new Float32Array(e.uv.array),r=new Uint8Array(e.position.count),o=new Float32Array(e.position.count),a=new Float32Array(t.length),c=s.skeleton.bones,l=c.map((g,x)=>new I().setFromMatrixPosition(s.skeleton.boneInverses[x].clone().invert())),h=new Map,u=[["upperarm","lowerarm",0],["lowerarm","hand",1],["hand","middle_01",2],["thigh","calf",3],["calf","foot",4],["foot","ball",5]];for(let g of["l","r"])for(let[x,m,f]of u){let v=c.findIndex(_=>_.name===x+"_"+g),w=c.findIndex(_=>_.name===m+"_"+g);v>=0&&w>=0&&h.set(v,{id:f,a:l[v],d:l[w].clone().sub(l[v]).normalize()})}let d=e.skinIndex.array,p=e.skinWeight.array;for(let g=0;g<e.position.count;g++){let x=-1,m=0,f=0;for(let P=0;P<4;P++){let M=d[g*4+P],S=p[g*4+P];h.has(M)&&(f+=S,S>m&&(m=S,x=M))}if(x<0)continue;let v=h.get(x),w=g*3,_=t[w]-v.a.x,E=t[w+1]-v.a.y,A=t[w+2]-v.a.z,C=_*v.d.x+E*v.d.y+A*v.d.z;r[g]=v.id+1,o[g]=Math.min(1,f),a[w]=_-C*v.d.x,a[w+1]=E-C*v.d.y,a[w+2]=A-C*v.d.z}return{mesh:s,p:t,n,u:i,name:s.name,limb:r,strength:o,radial:a}}function Im(s,e){let t=document.getElementById("photoFit");if(!t)return;let n=[];s.traverse(X=>{X instanceof hn&&!X.name.includes("outline")&&n.push(W1(X))});let i="face",r={...Hu},o,a={},c="",l="",h={x:0,y:0,w:1,h:1},u,d,p=!1,g=0,x=!1;t.innerHTML=`<div class="section-heading"><div><h2>\uC0AC\uC9C4 \uD53C\uD305</h2><p>\uC5BC\uAD74\uACFC \uCCB4\uD615\uC744 \uB3C5\uB9BD\uC801\uC73C\uB85C \uC870\uC815\uD569\uB2C8\uB2E4.</p></div><button type="button" id="fitReset" class="fit-small">\uCD08\uAE30\uD654</button></div>
 <details class="fit-group bust-group" open><summary>\uAC00\uC2B4 \uD615\uD0DC \uC870\uC808</summary><div class="fit-group-content" id="bustControls"></div></details>
 <div class="fit-modes" role="group" aria-label="\uD53C\uD305 \uBC94\uC704"><button data-fitmode="face" class="active">\uC5BC\uAD74\uB9CC</button><button data-fitmode="body">\uBAB8\uB9CC</button><button data-fitmode="all">\uC804\uCCB4</button></div>
 <label class="fit-upload"><input type="file" accept="image/*" id="fitPhoto"><span>\uFF0B \uAE30\uC900 \uC0AC\uC9C4 \uC120\uD0DD</span></label><p class="fit-info">\uC815\uBA74 \uC0AC\uC9C4 \uAD8C\uC7A5 \xB7 \uC0AC\uC9C4 \uC790\uCCB4\uB294 \uAE30\uAE30 \uBC16\uC73C\uB85C \uC804\uC1A1\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.</p>
 <p class="fit-info fit-status" id="fitStatus" role="status">\uC0AC\uC9C4\uC744 \uC120\uD0DD\uD558\uBA74 \uC790\uB3D9\uC73C\uB85C \uC5BC\uAD74\uACFC \uCCB4\uD615\uC744 \uBD84\uC11D\uD569\uB2C8\uB2E4.</p>
 <div class="fit-image-wrap" id="fitImageWrap" hidden><canvas id="fitPhotoCanvas" width="480" height="360" aria-label="\uC0AC\uC9C4 \uC778\uC2DD \uAE30\uC900\uC810 \uD45C\uC2DC"></canvas><div class="fit-instructions"><span id="fitStep"></span><button type="button" id="fitUndo" class="fit-small" hidden>\uC774\uC804 \uC810</button></div><div class="fit-actions"><button type="button" id="fitAuto">\uC790\uB3D9 \uC778\uC2DD</button><button type="button" id="fitManual">\uC218\uB3D9 \uC9C0\uC815</button><button type="button" id="fitClear">\uC0AC\uC9C4 \uC9C0\uC6B0\uAE30</button></div><div class="fit-actions" id="fitManualActions" hidden><button type="button" id="fitApply" disabled>\uC218\uB3D9 \uBE44\uC728 \uC801\uC6A9</button></div></div>
 <div id="fitSliders" class="fit-sliders"></div><details class="fit-group"><summary>GNM \uBAA8\uB378 \uC5F0\uB3D9 (\uACE0\uAE09)</summary><p class="fit-info">Google GNM\uC5D0\uC11C \uB0B4\uBCF4\uB0B8 \uC911\uB9BD \uC790\uC138\uC758 \uAE30\uC900 OBJ\uC640 \uC870\uC815\uB41C OBJ\uB97C \uC120\uD0DD\uD558\uBA74 \uB450 \uBA54\uC2DC\uC758 \uBE44\uC728 \uCC28\uC774\uB97C \uCE90\uB9AD\uD130\uC5D0 \uC62E\uAE41\uB2C8\uB2E4. GNM \uD615\uC0C1 \uACC4\uC0B0\uC740 \uC678\uBD80\uC5D0\uC11C \uC218\uD589\uD569\uB2C8\uB2E4.</p><div class="gnm-inputs"><label>\uAE30\uC900 OBJ <input type="file" id="gnmBase" accept=".obj"></label><label>\uC870\uC815 OBJ <input type="file" id="gnmShape" accept=".obj"></label><button id="gnmApply" type="button">GNM \uBE44\uC728 \uC801\uC6A9</button></div><p class="fit-info">\uB3D9\uC77C \uD1A0\uD3F4\uB85C\uC9C0, Y\uCD95 \uC704, \uAC19\uC740 \uB2E8\uC704, \uC815\uBA74 \uC911\uB9BD \uC790\uC138 \uAD8C\uC7A5. <a href="https://google.github.io/GNM/" target="_blank" rel="noopener">Google GNM \uC6D0\uBCF8</a></p></details>
 <p class="fit-info">\uC0AC\uC9C4\uC740 \uCE90\uB9AD\uD130\uC758 \uD615\uD0DC\uC640 \uBE44\uC728\uC744 \uCD94\uC815\uD558\uBA70, \uC2E4\uC81C \uD53C\uBD80\xB7\uD5E4\uC5B4\xB73D \uC2E0\uCCB4 \uAE4A\uC774\uB97C \uADF8\uB300\uB85C \uBCF5\uC6D0\uD558\uC9C0\uB294 \uC54A\uC2B5\uB2C8\uB2E4.</p>`;let m=X=>document.getElementById(X),f=m("fitPhotoCanvas"),v=f.getContext("2d"),w=m("fitPhoto"),_=m("fitImageWrap"),E=m("fitStep"),A=m("fitApply"),C=m("fitStatus"),P=m("fitSliders"),M=m("fitAuto"),S=()=>i==="face"?Gu:i==="body"?Rm:[...Gu,...Rm.filter(X=>!Gu.includes(X))];function D(){x=!1,s.scale.y=r.height;let X=r.height,L=Am(r);for(let{mesh:V,p:Q,n:he,u:te,name:de,limb:le,strength:R,radial:_e}of n){let me=V.geometry.attributes.position,ve=V.geometry.attributes.normal,fe=V.geometry.attributes.uv,Be=me.array,ye=ve.array,Le=fe.array,tt=de==="Face"||de==="Hair",Ze=de==="Torso"||de.startsWith("Shirt ")||de.startsWith("Coat");for(let T=0,y=0;T<Q.length;T+=3,y++){let O=Q[T],G=Q[T+1],j=Q[T+2],$=1,we=1,se=1,Se=G,Te=0,ie=0,ge=0;if(tt){let N=us(G,1.38,1.46),re=Mi(G,1.38,1.43,1.475,1.52),oe=Mi(G,1.425,1.48,1.515,1.56),xe=Mi(G,1.49,1.56,1.63,1.76),ee=Mi(G,1.38,1.42,1.44,1.48);$=si(1,r.faceWidth,N)*si(1,r.jaw,re)*si(1,r.cheek,oe)*si(1,r.forehead,xe),we=si(1,r.faceLength/X,N),Se=1.443+(G-1.443)*we+(G-1.47)*(r.chin-1)*ee}else{let N=le[y]>0&&le[y]<4?R[y]:0,re=le[y]>=4?R[y]:0,oe=Mi(G,.88,1.04,1.12,1.24),xe=Mi(G,.68,.9,.98,1.09),ee=Mi(G,1.12,1.29,1.37,1.45),J=Mi(G,1.3,1.37,1.42,1.47),Re=Mi(G,1.06,1.2,1.31,1.4),De=1-Math.max(N,re)*.85;if($=1+De*((r.waist-1)*oe+(r.hip-1)*xe+(r.shoulder-1)*ee*.82+(r.chestWidth-1)*Re*.75+(r.neckWidth-1)*J),se=1+De*((r.waistDepth-1)*oe+(r.hipDepth-1)*xe+(r.chestDepth-1)*Re+(r.neckWidth-1)*J),N&&(Te+=Math.sign(O)*(r.shoulder-1)*.105*N),le[y]){let Je=(r[G1[le[y]-1]]-1)*R[y];Te+=_e[T]*Je,ie+=_e[T+1]*Je,ge+=_e[T+2]*Je}$=on($,.45,1.65),se=on(se,.5,1.6)}let Ie=he[T]/$,Ee=he[T+1]/we,pe=he[T+2]/se;if(L&&Ze&&G>1.135&&G<1.405&&Math.abs(O)<.158&&j>.005){let re=L(O,G,j),oe=(L(O+5e-4,G,j)-L(O-5e-4,G,j))/(2*5e-4),xe=(L(O,G+5e-4,j)-L(O,G-5e-4,j))/(2*5e-4),ee=(L(O,G,j+5e-4)-L(O,G,j-5e-4))/(2*5e-4);ge+=re*se,pe/=Math.max(.25,1+ee),Ie-=oe*pe*se/$,Ee-=xe*pe*se/we}Be[T]=O*$+Te,Be[T+1]=Se+ie,Be[T+2]=j*se+ge;let Ue=Math.hypot(Ie,Ee,pe)||1;ye[T]=Ie/Ue,ye[T+1]=Ee/Ue,ye[T+2]=pe/Ue}if(de==="Face"){for(let T=0;T<te.length;T+=2){let y=te[T],O=te[T+1],G=y,j=O;if(Math.abs(y)<95&&O>1415&&O<1550){let $=Math.abs(y),we=Math.sign(y),se=36.8*r.eyeSpacing,Se=1489.2+(r.eyeLift-1)*36,Te=Mi($,3,14,57,76)*(1-us(Math.abs(O-Se),23,38));G=si(G,we*(36.8+($-se)/r.eyeWidth),Te),j=si(j,1489.2+(O-Se)/r.eyeHeight,Te);let ie=(1-us($,9,24))*(1-us(Math.abs(O-1462),8,22));G=si(G,y/r.noseWidth,ie),j=si(j,1462+(O-1462)/r.noseLength,ie);let ge=1434+(r.mouthLift-1)*25,Ie=(1-us($,13,28))*(1-us(Math.abs(O-ge),5,15));G=si(G,y/r.mouthWidth,Ie),j=si(j,O-ge+1434,Ie)}Le[T]=G,Le[T+1]=j}fe.needsUpdate=!0}me.needsUpdate=!0,ve.needsUpdate=!0}s.updateMatrixWorld(!0),e?.()}function k(){x||(x=!0,requestAnimationFrame(D))}let Y="original",Z=m("bustControls");function K(){Z.innerHTML='<label class="bust-preset"><span>\uD615\uD0DC \uD504\uB9AC\uC14B</span><select id="bustPreset" aria-label="\uAC00\uC2B4 \uD615\uD0DC \uD504\uB9AC\uC14B">'+Vu.map(L=>'<option value="'+L.id+'">'+L.label+"</option>").join("")+'<option value="custom">\uC9C1\uC811 \uC870\uC808</option></select></label><div class="fit-sliders bust-sliders" id="bustSliders"></div><button type="button" id="bustReset" class="fit-small">\uAC00\uC2B4 \uD615\uD0DC\uB9CC \uCD08\uAE30\uD654</button><p class="fit-info">\uBCFC\uB968 \uBD84\uD3EC: \uB0AE\uC744\uC218\uB85D \uD558\uBD80, \uB192\uC744\uC218\uB85D \uC0C1\uBD80. \uC88C\uC6B0 \uCC28\uC774: 100%\uAC00 \uB300\uCE6D \uAE30\uC900.</p>';let X=m("bustPreset");X.value=Y,X.onchange=()=>{let L=Vu.find(V=>V.id===X.value);L&&(Y=L.id,Object.assign(r,L.params),k(),K())};for(let[L,V]of Object.entries(Tm)){let Q=document.createElement("label"),he=document.createElement("span"),te=document.createElement("b"),de=document.createElement("input"),[le,R]=bc[L];he.textContent=V,te.textContent=Math.round(r[L]*100)+"%",de.type="range",de.min=String(le),de.max=String(R),de.step="1",de.value=String(Math.round(r[L]*100)),de.setAttribute("aria-label",V),de.oninput=()=>{r[L]=Number(de.value)/100,te.textContent=de.value+"%",Y="custom",X.value="custom",k()},Q.append(he,de,te),m("bustSliders").append(Q)}m("bustReset").onclick=()=>{Object.assign(r,jr),Y="original",k(),K()}}function F(){let X=new Set([...P.querySelectorAll("details[open]")].map(V=>V.getAttribute("data-group")));P.replaceChildren();let L=Cm.filter(V=>i==="all"||i===V.mode);for(let[V,Q]of L.entries()){let he=document.createElement("details"),te=document.createElement("summary"),de=document.createElement("div");he.className="fit-group",he.dataset.group=Q.name,he.open=X.has(Q.name)||!X.size&&V===0,te.textContent=Q.name,de.className="fit-group-content";for(let[le,R]of Object.entries(Q.keys)){let _e=document.createElement("label"),me=document.createElement("span"),ve=document.createElement("b"),fe=document.createElement("input"),[Be,ye]=Xu(le);me.textContent=R,ve.textContent=Math.round(r[le]*100)+"%",fe.type="range",fe.min=String(Be),fe.max=String(ye),fe.step="1",fe.value=String(Math.round(r[le]*100)),fe.setAttribute("aria-label",R),fe.oninput=()=>{r[le]=Number(fe.value)/100,ve.textContent=fe.value+"%",k(),C.textContent="3D \uCE90\uB9AD\uD130\uC5D0 \uC801\uC6A9 \uC911 \xB7 \uC6D0\uBCF8 \uC6C0\uC9C1\uC784 \uC720\uC9C0"},_e.append(me,fe,ve),de.append(_e)}he.append(te,de),P.append(he)}}let H=(X,L)=>Math.hypot((X.x-L.x)*h.w,(X.y-L.y)*h.h),z=(X,L)=>({x:(X.x+L.x)/2,y:(X.y+L.y)/2});function ce(X){let L=H(X[234],X[454]),V=H(X[10],X[152]);if(L<10||V<10)return!1;let Q=L/V,he=on(Math.sqrt(Q/.78)),te=(R,_e,me,ve=.75)=>{let[fe,Be]=Xu(R);r[R]=on(1+(_e/me-1)*ve,fe/100,Be/100)};r.faceWidth=he,r.faceLength=on(1/he),te("jaw",H(X[172],X[397])/L,.7),te("forehead",H(X[127],X[356])/L,.92),te("cheek",H(X[93],X[323])/L,.92),te("chin",H(X[17],X[152])/V,.17);let de=(H(X[33],X[133])+H(X[263],X[362]))/2,le=(H(X[159],X[145])+H(X[386],X[374]))/2;return te("eyeWidth",de/L,.22,.65),te("eyeHeight",le/Math.max(1,de),.35,.45),te("eyeSpacing",H(z(X[33],X[133]),z(X[263],X[362]))/L,.45),te("eyeLift",H(z(X[33],X[263]),X[10])/V,.43,-.5),te("noseWidth",H(X[98],X[327])/L,.25),te("noseLength",H(X[168],X[1])/V,.27),te("mouthWidth",H(X[61],X[291])/L,.33),te("mouthLift",H(X[13],X[152])/V,.19,.55),!0}function ne(X){let L=(...le)=>le.every(R=>X[R]&&(X[R].visibility??1)>.5&&X[R].y>=0&&X[R].y<=1);if(!L(11,12,23,24))return!1;let V=z(X[11],X[12]),Q=z(X[23],X[24]),he=H(V,Q),te=H(X[11],X[12]),de=H(X[23],X[24]);if(he<12||te<10||de<10)return!1;if(r.shoulder=on(1+(te/he/.91-1)*.45),r.hip=on(1+(de/te/.77-1)*.65),L(27,28)&&u){let le=H(u[10],z(X[27],X[28])),R=H(u[10],u[152]);le>50&&R>10&&(r.height=on(le/R/6.65,.85,1.2))}return!0}function ae(){if(!o)return;let X=o.naturalWidth/o.naturalHeight;f.width=480,f.height=Math.round(on(480/X,240,580));let L=Math.min(f.width/o.naturalWidth,f.height/o.naturalHeight),V=o.naturalWidth*L,Q=o.naturalHeight*L,he=(f.width-V)/2,te=(f.height-Q)/2;h={x:he,y:te,w:V,h:Q},v.fillStyle="#111827",v.fillRect(0,0,f.width,f.height),v.drawImage(o,he,te,V,Q);let de=(_e,me,ve="#84e9ff")=>{v.strokeStyle=ve,v.lineWidth=1.5,v.beginPath(),v.moveTo(he+_e.x*V,te+_e.y*Q),v.lineTo(he+me.x*V,te+me.y*Q),v.stroke()};if(!p){if(u){let _e=u;v.fillStyle="#74e6efcc";for(let me of _e)v.beginPath(),v.arc(he+me.x*V,te+me.y*Q,1.05,0,Math.PI*2),v.fill();for(let me=1;me<Wu.length;me++)de(_e[Wu[me-1]],_e[Wu[me]])}if(d){let _e=d;for(let[me,ve]of H1)(_e[me].visibility??1)>.5&&(_e[ve].visibility??1)>.5&&de(_e[me],_e[ve],"#f9ec94");v.fillStyle="#f9ec94";for(let me of _e.filter(ve=>(ve.visibility??1)>.5))v.beginPath(),v.arc(he+me.x*V,te+me.y*Q,3,0,Math.PI*2),v.fill()}E.textContent=[u?"\uC5BC\uAD74 \uAE30\uC900\uC810 "+u.length+"\uAC1C":"",d?"\uC2E0\uCCB4 \uAE30\uC900\uC810 "+d.length+"\uAC1C":""].filter(Boolean).join(" \xB7 ")||"\uC790\uB3D9 \uC778\uC2DD \uACB0\uACFC \uB300\uAE30";return}for(let[_e,me]of[["cheekL","cheekR"],["shoulderL","shoulderR"],["waistL","waistR"],["hipL","hipR"],["top","chin"],["top","floor"]])a[_e]&&a[me]&&S().includes(_e)&&S().includes(me)&&de(a[_e],a[me]);let le=S();for(let _e=0;_e<le.length;_e++){let me=a[le[_e]];me&&(v.beginPath(),v.arc(he+me.x*V,te+me.y*Q,7,0,Math.PI*2),v.fillStyle="#60a5fa",v.fill(),v.strokeStyle="#fff",v.stroke(),v.font="bold 12px sans-serif",v.textAlign="center",v.fillStyle="#101827",v.fillText(String(_e+1),he+me.x*V,te+me.y*Q+4))}c=le.find(_e=>!a[_e])||"";let R=le.filter(_e=>a[_e]).length;E.textContent=c?`${R+1}/${le.length} \xB7 ${V1[c]} \uC704\uCE58\uB97C \uD130\uCE58\uD558\uC138\uC694`:`${R}/${le.length} \uC644\uB8CC \xB7 \uC0AC\uC9C4 \uBE44\uC728 \uC801\uC6A9`,A.disabled=!!c}function ze(X){p=X,m("fitUndo").hidden=!X,m("fitManualActions").hidden=!X,ae()}async function qe(){if(!o)return;let X=++g,L=o,V=i;u=void 0,d=void 0,ze(!1),M.disabled=!0,C.textContent="AI \uC778\uC2DD \uBAA8\uB378\uC744 \uBD88\uB7EC\uC624\uB294 \uC911\u2026 \uCC98\uC74C\uC5D0\uB294 \uC2DC\uAC04\uC774 \uAC78\uB9B4 \uC218 \uC788\uC5B4\uC694.";let Q=[],he=[],te,de=()=>new Promise(le=>setTimeout(le,30));try{te=await import("./recognize-HHNEIADU.js")}catch(le){console.error(le),he.push("\uC778\uC2DD \uC5D4\uC9C4\uC744 \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4.")}if(te&&V!=="body")try{C.textContent="\uC5BC\uAD74 \uAE30\uC900\uC810\uC744 \uCC3E\uB294 \uC911\u2026",await de();let le=await te.detectFace(L);if(X!==g)return;le?(u=le,ce(le)&&Q.push("\uC5BC\uAD74 "+le.length+"\uAC1C \uAE30\uC900\uC810")):he.push("\uC5BC\uAD74\uC744 \uCC3E\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4.")}catch(le){console.error(le),he.push("\uC5BC\uAD74 \uC778\uC2DD \uBAA8\uB378 \uC5F0\uACB0 \uC2E4\uD328")}if(te&&V!=="face"&&X===g)try{C.textContent="\uC2E0\uCCB4 \uAD00\uC808\uC744 \uCC3E\uB294 \uC911\u2026",await de();let le=await te.detectBody(L);if(X!==g)return;le?(d=le,ne(le)&&Q.push("\uC2E0\uCCB4 \uBE44\uC728")):he.push("\uC2E0\uCCB4\uB97C \uCC3E\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4.")}catch(le){console.error(le),he.push("\uC2E0\uCCB4 \uC778\uC2DD \uBAA8\uB378 \uC5F0\uACB0 \uC2E4\uD328")}X===g&&(M.disabled=!1,ae(),Q.length?(k(),F(),C.textContent=Q.join(" \xB7 ")+" \uC801\uC6A9 \uC644\uB8CC. "+(he.length?he.join(" \xB7 "):"\uC2AC\uB77C\uC774\uB354\uB85C \uBBF8\uC138 \uC870\uC815\uD558\uC138\uC694.")):C.textContent=he.join(" \xB7 ")+" \uC815\uBA74 \uC0AC\uC9C4\uC73C\uB85C \uB2E4\uC2DC \uC2DC\uB3C4\uD558\uAC70\uB098 \uC218\uB3D9 \uC9C0\uC815\uC744 \uC0AC\uC6A9\uD558\uC138\uC694.")}w.onchange=()=>{let X=w.files?.[0];if(!X)return;g++,l&&URL.revokeObjectURL(l),l=URL.createObjectURL(X);let L=new Image,V=g;L.onload=()=>{V===g&&(o=L,a={},_.hidden=!1,ae(),qe())},L.onerror=()=>{C.textContent="\uC774 \uC0AC\uC9C4\uC744 \uC77D\uC744 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4. JPG \uB610\uB294 PNG\uB85C \uC120\uD0DD\uD574 \uC8FC\uC138\uC694."},L.src=l,w.value=""},M.onclick=()=>{qe()},m("fitManual").onclick=()=>{g++,M.disabled=!1,a={},ze(!0),C.textContent="\uC0AC\uC9C4 \uC704\uC758 \uAE30\uC900\uC810\uC744 \uC21C\uC11C\uB300\uB85C \uC9C0\uC815\uD558\uC138\uC694."},f.addEventListener("pointerup",X=>{if(!o||!p)return;let L=f.getBoundingClientRect(),V=(X.clientX-L.left)*f.width/L.width,Q=(X.clientY-L.top)*f.height/L.height;if(V<h.x||V>h.x+h.w||Q<h.y||Q>h.y+h.h)return;let he={x:(V-h.x)/h.w,y:(Q-h.y)/h.h};if(c)a[c]=he;else{let te="",de=100;for(let le of S()){let R=a[le];if(R){let _e=H(R,he);_e<de&&(te=le,de=_e)}}te&&de<45&&(a[te]=he)}ae()});let Ve=(X,L)=>H(a[X],a[L]);A.onclick=()=>{if(A.disabled)return;let X=i==="body"?0:Ve("top","chin"),L=i==="face"?0:Ve("top","floor");if(i!=="body"&&X<15||i!=="face"&&L<30){C.textContent="\uAE30\uC900\uC810 \uAC04 \uAC70\uB9AC\uAC00 \uB108\uBB34 \uC9E7\uC2B5\uB2C8\uB2E4. \uB2E4\uC2DC \uC9C0\uC815\uD574 \uC8FC\uC138\uC694.";return}if(i!=="body"){let V=on(Math.sqrt(Ve("cheekL","cheekR")/X/.78));r.faceWidth=V,r.faceLength=on(1/V)}i!=="face"&&(r.shoulder=on(Ve("shoulderL","shoulderR")/L/.176),r.waist=on(Ve("waistL","waistR")/L/.11),r.hip=on(Ve("hipL","hipR")/L/.151),i==="all"&&(r.height=on(L/X/7.32,.85,1.2))),k(),F(),C.textContent="\uC218\uB3D9 \uBE44\uC728 \uC801\uC6A9 \uC644\uB8CC. \uC2AC\uB77C\uC774\uB354\uB85C \uC138\uBD80 \uC870\uC815\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4."},m("fitUndo").onclick=()=>{let X=S().filter(L=>a[L]);X.length&&delete a[X.at(-1)],ae()},m("fitClear").onclick=()=>{g++,M.disabled=!1,l&&URL.revokeObjectURL(l),l="",o=void 0,u=void 0,d=void 0,a={},w.value="",_.hidden=!0,C.textContent="\uC0AC\uC9C4\uC744 \uC81C\uAC70\uD588\uC2B5\uB2C8\uB2E4. \uAE30\uC874 \uD53C\uD305 \uAC12\uC740 \uC720\uC9C0\uB429\uB2C8\uB2E4."},m("fitReset").onclick=()=>{g++,M.disabled=!1,r={...Hu},Y="original",k(),F(),K(),C.textContent="\uC6D0\uBCF8 \uD615\uD0DC\uB85C \uB3CC\uC544\uAC14\uC2B5\uB2C8\uB2E4."},t.querySelectorAll("[data-fitmode]").forEach(X=>X.onclick=()=>{let L=X.dataset.fitmode;L!==i&&(i=L,t.querySelectorAll("[data-fitmode]").forEach(V=>V.classList.toggle("active",V===X)),F(),o&&qe())}),m("gnmApply").onclick=async()=>{let X=m("gnmBase").files?.[0],L=m("gnmShape").files?.[0];if(!X||!L){C.textContent="\uAE30\uC900 OBJ\uC640 \uC870\uC815 OBJ\uB97C \uBAA8\uB450 \uC120\uD0DD\uD574 \uC8FC\uC138\uC694.";return}C.textContent="GNM \uBA54\uC2DC\uB97C \uBE44\uAD50\uD558\uB294 \uC911\u2026";try{let{measureGNM:V}=await import("./gnm-A2MZXWAK.js"),Q=V(await X.text(),await L.text(),i);for(let[he,te]of Object.entries(Q))if(he in Hu){let[de,le]=Xu(he);r[he]=on(te,de/100,le/100)}k(),F(),C.textContent="GNM \uBA54\uC2DC \uBE44\uC728 "+Object.keys(Q).length+"\uAC1C \uC801\uC6A9 \uC644\uB8CC. \uC6D0\uBCF8 \uC560\uB2C8\uBA54\uC774\uC158 \uC2A4\uD0C0\uC77C\uACFC \uBF08\uB300\uB294 \uC720\uC9C0\uD569\uB2C8\uB2E4."}catch(V){C.textContent=V instanceof Error?V.message:"GNM OBJ\uB97C \uBE44\uAD50\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4."}},F(),K()}var Cm,Hu,V1,Gu,Rm,Wu,H1,on,us,Mi,si,Xu,G1,Pm=St(()=>{dn();Em();Cm=[{name:"\uC5BC\uAD74 \uC724\uACFD",mode:"face",keys:{faceWidth:"\uC5BC\uAD74 \uD3ED",faceLength:"\uC5BC\uAD74 \uAE38\uC774",forehead:"\uC774\uB9C8 \uD3ED",cheek:"\uAD11\uB300 \uD3ED",jaw:"\uD131 \uD3ED",chin:"\uD131 \uAE38\uC774"}},{name:"\uB208 \xB7 \uCF54 \xB7 \uC785",mode:"face",keys:{eyeSpacing:"\uB208 \uC0AC\uC774 \uAC04\uACA9",eyeWidth:"\uB208 \uAC00\uB85C",eyeHeight:"\uB208 \uC138\uB85C",eyeLift:"\uB208 \uB192\uC774",noseWidth:"\uCF54 \uD3ED",noseLength:"\uCF54 \uAE38\uC774",mouthWidth:"\uC785 \uD3ED",mouthLift:"\uC785 \uB192\uC774"}},{name:"\uACE8\uACA9 \xB7 \uBAB8\uD1B5",mode:"body",keys:{height:"\uD0A4",shoulder:"\uC5B4\uAE68 \uD3ED",neckWidth:"\uBAA9 \uAD75\uAE30",chestWidth:"\uAC00\uC2B4 \uD3ED",chestDepth:"\uAC00\uC2B4 \uB450\uAED8",waist:"\uD5C8\uB9AC \uD3ED",waistDepth:"\uD5C8\uB9AC \uB450\uAED8",hip:"\uACE8\uBC18 \uD3ED",hipDepth:"\uACE8\uBC18 \uB450\uAED8"}},{name:"\uD314 \xB7 \uB2E4\uB9AC",mode:"body",keys:{upperArm:"\uC704\uD314 \uAD75\uAE30",forearm:"\uC544\uB798\uD314 \uAD75\uAE30",wrist:"\uC190\uBAA9 \uAD75\uAE30",thigh:"\uD5C8\uBC85\uC9C0 \uAD75\uAE30",calf:"\uC885\uC544\uB9AC \uAD75\uAE30",ankle:"\uBC1C\uBAA9 \uAD75\uAE30"}}],Hu={...Object.fromEntries(Cm.flatMap(s=>Object.keys(s.keys).map(e=>[e,1]))),...jr},V1={top:"\uC774\uB9C8 \uC911\uC559",chin:"\uD131\uB05D",cheekL:"\uC0AC\uC9C4 \uC67C\uCABD \uBCFC",cheekR:"\uC0AC\uC9C4 \uC624\uB978\uCABD \uBCFC",shoulderL:"\uC0AC\uC9C4 \uC67C\uCABD \uC5B4\uAE68",shoulderR:"\uC0AC\uC9C4 \uC624\uB978\uCABD \uC5B4\uAE68",waistL:"\uC0AC\uC9C4 \uC67C\uCABD \uD5C8\uB9AC",waistR:"\uC0AC\uC9C4 \uC624\uB978\uCABD \uD5C8\uB9AC",hipL:"\uC0AC\uC9C4 \uC67C\uCABD \uACE8\uBC18",hipR:"\uC0AC\uC9C4 \uC624\uB978\uCABD \uACE8\uBC18",floor:"\uBC1C\uB05D \uB192\uC774"},Gu=["top","chin","cheekL","cheekR"],Rm=["top","shoulderL","shoulderR","waistL","waistR","hipL","hipR","floor"],Wu=[10,338,297,332,284,251,389,356,454,323,361,288,397,365,379,378,400,377,152,148,176,149,150,136,172,58,132,93,234,127,162,21,54,103,67,109,10],H1=[[11,12],[11,13],[13,15],[12,14],[14,16],[11,23],[12,24],[23,24],[23,25],[25,27],[24,26],[26,28],[27,31],[28,32]],on=(s,e=.7,t=1.3)=>Math.max(e,Math.min(t,s)),us=(s,e,t)=>{let n=on((s-e)/(t-e),0,1);return n*n*(3-2*n)},Mi=(s,e,t,n,i)=>us(s,e,t)*(1-us(s,n,i)),si=(s,e,t)=>s+(e-s)*t,Xu=s=>s in bc?bc[s]:s==="height"?[85,120]:["eyeLift","mouthLift"].includes(s)?[80,120]:["eyeWidth","eyeHeight","noseWidth","noseLength","mouthWidth","eyeSpacing"].includes(s)?[70,130]:[70,135],G1=["upperArm","forearm","wrist","thigh","calf","ankle"]});var Xt,Js,Mc,Sc,Lm=St(()=>{dn();Xt=()=>new I,Js=()=>new st,Mc=class{constructor(e){this.root=e;let t=o=>e.getObjectByName(o),n=(o,a,c,l,h=o,u=Xt(),d=Xt())=>{this.capsules.push({a:t(o),b:t(a),aLocal:u,bLocal:d,r:c,region:l,recoil:t(h)})},i=t("Head"),r=i.worldToLocal(new I(0,1.56,.015));n("Head","Head",.119,"head","Head",r,r.clone()),n("spine_01","spine_03",.146,"body","spine_03"),n("pelvis","spine_01",.143,"body","pelvis");for(let o of["l","r"])n("upperarm_"+o,"lowerarm_"+o,.06,"limb","upperarm_"+o),n("lowerarm_"+o,"hand_"+o,.055,"limb","upperarm_"+o),n("hand_"+o,"hand_"+o,.07,"limb","upperarm_"+o),n("thigh_"+o,"calf_"+o,.092,"limb","thigh_"+o),n("calf_"+o,"foot_"+o,.075,"limb","thigh_"+o),n("foot_"+o,"ball_"+o,.08,"limb","thigh_"+o)}root;capsules=[];impulse;ray=new kr;hit(e,t){this.ray.setFromCamera(e,t);let n=this.ray.ray,i=Xt(),r=Xt(),o=1/0,a;for(let c of this.capsules){let l=c.a.localToWorld(c.aLocal.clone()),h=c.b.localToWorld(c.bLocal.clone()),u=c.r,d=n.distanceSqToSegment(l,h,i,r);if(d>u*u)continue;let p=i.distanceTo(n.origin)-Math.sqrt(Math.max(0,u*u-d));p<o&&(o=p,a=c)}if(a)return{region:a.region,bone:a.recoil,point:n.at(o,Xt()),direction:n.direction.clone()}}trigger(e,t=1){this.restore();let n=Xt().set(0,1,0).cross(e.direction);n.lengthSq()<.01&&n.set(1,0,0),n.normalize().applyQuaternion(e.bone.getWorldQuaternion(Js()).invert()),this.impulse={bone:e.bone,axis:n,start:e.bone.quaternion.clone(),t:0,amount:t*(e.region==="head"?.11:e.region==="limb"?.1:.065),applied:!1}}restore(){let e=this.impulse;e?.applied&&(e.bone.quaternion.copy(e.start),e.applied=!1)}update(e){let t=this.impulse;if(!t)return;if(t.t+=e,t.t>.72){this.impulse=void 0;return}t.start.copy(t.bone.quaternion);let n=t.amount*Math.exp(-7*t.t)*Math.sin(t.t*21);t.bone.quaternion.multiply(Js().setFromAxisAngle(t.axis,n)),t.applied=!0}},Sc=class{constructor(e,t){this.root=e;this.host=t;for(let n of["l","r"])for(let i of[!0,!1]){let[r,o,a]=(i?["upperarm","lowerarm","hand"]:["thigh","calf","foot"]).map(l=>e.getObjectByName(l+"_"+n)),c=document.createElement("div");c.className="pose-handle",c.hidden=!0,c.setAttribute("aria-hidden","true"),t.appendChild(c),this.chains.push({a:r,b:o,end:a,arm:i,handle:c})}}root;host;active=!1;chains=[];original=new Map;drag;ray=new kr;setActive(e){if(this.active=e,this.drag=void 0,e){this.original.clear();for(let t of this.chains)for(let n of[t.a,t.b,t.end])this.original.set(n,n.quaternion.clone())}else this.reset(),this.original.clear();for(let t of this.chains)t.handle.hidden=!e}reset(){for(let[e,t]of this.original)e.quaternion.copy(t);this.root.updateMatrixWorld(!0),this.drag=void 0}update(e){if(!this.active)return;let t=this.host.clientWidth,n=this.host.clientHeight;for(let i of this.chains){let r=i.end.getWorldPosition(Xt()).project(e);i.handle.hidden=r.z<-1||r.z>1||Math.abs(r.x)>1.1||Math.abs(r.y)>1.1,i.handle.style.left=(r.x*.5+.5)*t+"px",i.handle.style.top=(.5-r.y*.5)*n+"px",i.handle.classList.toggle("held",this.drag?.chain===i)}}begin(e,t){if(!this.active)return!1;let n,i=Math.max(44,Math.min(58,this.host.clientWidth*.14)),r=this.host.clientWidth,o=this.host.clientHeight;for(let g of this.chains){let x=g.end.getWorldPosition(Xt()).project(t),m=Math.hypot((x.x-e.x)*r*.5,(x.y-e.y)*o*.5);m<i&&(n=g,i=m)}if(!n){let g=new Oe(e.x*r*.5,e.y*o*.5);i=30;for(let x of this.chains){let m=[x.a,x.b,x.end].map(f=>f.getWorldPosition(Xt()).project(t)).map(f=>new Oe(f.x*r*.5,f.y*o*.5));for(let f=0;f<2;f++){let v=m[f],w=m[f+1].clone().sub(v),_=_t.clamp(g.clone().sub(v).dot(w)/Math.max(1e-4,w.lengthSq()),.18,1),E=g.distanceTo(v.clone().addScaledVector(w,_));E<i&&(i=E,n=x)}}}if(!n)return!1;let a=n.a.getWorldPosition(Xt()),c=n.b.getWorldPosition(Xt()),l=n.end.getWorldPosition(Xt()),h=new kn().setFromNormalAndCoplanarPoint(t.getWorldDirection(Xt()),l);this.ray.setFromCamera(e,t);let u=this.ray.ray.intersectPlane(h,Xt());if(!u)return!1;let d=l.clone().sub(a).normalize(),p=c.clone().sub(a).addScaledVector(d,-c.clone().sub(a).dot(d));return p.length()<.025&&(p.set(0,0,n.arm?-1:1).addScaledVector(d,-(n.arm?-1:1)*d.z),p.lengthSq()<.01&&p.set(1,0,0).addScaledVector(d,-d.x)),this.drag={chain:n,plane:h,offset:l.clone().sub(u),pole:p.normalize()},!0}move(e,t){let n=this.drag;if(!n)return!1;this.ray.setFromCamera(e,t);let i=this.ray.ray.intersectPlane(n.plane,Xt());return i&&this.solve(n.chain,i.add(n.offset),n.pole),!0}end(){let e=!!this.drag;return this.drag=void 0,e}aim(e,t,n){let i=e.getWorldPosition(Xt()),r=t.getWorldPosition(Xt()).sub(i).normalize(),o=n.clone().sub(i).normalize();if(r.lengthSq()<.001||o.lengthSq()<.001)return;let a=e.getWorldQuaternion(Js()),c=Js().setFromUnitVectors(r,o).multiply(a),l=e.parent.getWorldQuaternion(Js()).invert();e.quaternion.copy(l.multiply(c)).normalize(),e.updateMatrixWorld(!0)}solve(e,t,n){let i=e.a.getWorldPosition(Xt()),r=e.b.getWorldPosition(Xt()),o=e.end.getWorldPosition(Xt()),a=i.distanceTo(r),c=r.distanceTo(o),l=t.clone().sub(i),h=l.length();if(h<1e-4)return;l.normalize(),h=_t.clamp(h,Math.abs(a-c)+.025,(a+c)*.997);let u=(a*a-c*c+h*h)/(2*h),d=Math.sqrt(Math.max(0,a*a-u*u)),p=n.clone().addScaledVector(l,-n.dot(l));p.lengthSq()<.001&&(p.set(0,0,e.arm?-1:1).addScaledVector(l,-(e.arm?-1:1)*l.z),p.lengthSq()<.001&&p.set(1,0,0).addScaledVector(l,-l.x)),p.normalize();let g=i.clone().addScaledVector(l,u).addScaledVector(p,d),x=i.clone().addScaledVector(l,h),m=e.end.getWorldQuaternion(Js());this.aim(e.a,e.b,g),this.aim(e.b,e.end,x),e.end.quaternion.copy(e.end.parent.getWorldQuaternion(Js()).invert().multiply(m)),e.end.updateMatrixWorld(!0)}}});var qu,Si,Yu=St(()=>{dn();qu=new I(.34,.86,.46).normalize(),Si={uKey:{value:qu},uKeyTint:{value:new Pe().setRGB(1,.985,.97)},uAir:{value:new Pe(1,1,1)},uDusk:{value:new Pe(1,1,1)},uPixel:{value:.001}}});var Jr,Dm=St(()=>{Jr={every:0}});function wi(s,e,t){let n=Math.min(s.length-1.0001,e*(s.length-1)),i=Math.floor(n),r=n-i,o=s[i],a=s[i+1],c=i>0?s[i-1]:[2*o[0]-a[0],2*o[1]-a[1]],l=i+2<s.length?s[i+2]:[2*a[0]-o[0],2*a[1]-o[1]],h=(u,d,p,g)=>d+.5*r*(p-u+r*(2*u-5*d+4*p-g+r*(3*(d-p)+g-u)));return t.set(h(c[0],o[0],a[0],l[0]),h(c[1],o[1],a[1],l[1]))}function eo(s){return-7.6+.018*s*s}function ft(s){return"vec3("+[16,8,0].map(e=>((s>>e&255)/255).toFixed(4)).join(", ")+")"}var X1,q1,Om,Y1,K1,$1,Z1,Nm,j1,J1,Q1,eb,tb,nb,ib,sb,rb,Yi,la,Ki,Vn,fs,ds,ca,ha,$u,Zu,ju,Ju,wc,Tc,Qu,ed,Bm,Qr,Ku,Um,Fm,km,td,Ec,Rc,nd,Ac,id=St(()=>{dn();Dm();X1=36.8,q1=1489.2,Om=[[-14.8,-2.2],[-14.6,0],[-13.3,2],[-10.9,3.9],[-7.8,5.6],[-4.2,7.1],[-.2,7.9],[4.3,8.1],[8.7,7.5],[13.2,6.3],[16.8,4.9],[19.7,3.5]],Y1=[[19.7,3.5],[18.7,.9],[17.9,-1.8],[16.2,-4.6],[14.1,-7.1],[11.4,-9.2],[8.3,-10.6],[4.3,-11.4],[-.2,-11.8],[-4.6,-11.3],[-8.7,-9.8],[-11.8,-7.7],[-13.9,-4.9],[-14.8,-2.2]],K1=[[-17.5,-1],[-15.7,.5],[-13.6,2.2],...Om.slice(3)],$1=[[-17.5,-.8],[-15.2,1.7],[-12.9,4.1],[-10.4,6.8],[-7.3,8.9],[-3.3,10.6],[.7,11.6],[5.2,12.1],[9.6,12.1],[13.2,11.6],[16.3,10.5],[19,9.3],[22.1,7.7],[25.9,5.3]],Z1=[[25.9,5.3],[23.3,3.2],[21.2,.7],[19.5,-2.1],[17.9,-4.5],[16.2,-6.1],[17.1,-3.8],[18,-1.6],[18.8,.9],[19.7,3.5]],Nm=[[[10.1,11.1],[12.8,11.6],[14.6,12.4],[16.1,13.8]],[[15.4,9.3],[17.7,9.7],[19.6,10.7],[21.4,12.4]],[[-8.4,7.2],[-11.8,5.5],[-14.6,3.8],[-17.2,2.4]]],j1=[[5.6,14.8],[1.6,14.7],[-2.9,14.2],[-6.9,13.2],[-10.4,12],[-13.4,10.4],[-15.6,8.9]],J1=[[17.9,1508.8],[21.4,1510],[25.9,1511],[30.4,1511.9],[35.7,1512.6],[41.1,1513.1],[46.4,1513.3],[51.8,1513.2],[57.1,1512.7],[60.7,1512.3]],Q1=[[2,1434.2],[4,1434.5],[6.2,1434.5],[8.5,1434.2],[10.9,1433.5]],eb=[[0,1466.6],[-1.4,1465.7],[-3.2,1462.9],[-3.8,1460.7],[-2.2,1458.7],[-.7,1457.6],[.1,1458.4],[.2,1462.5]],tb=[[3.2,6.2],[.6,6.3],[-1.6,4.8],[-3.4,1.6],[-4.4,-1.8],[-4.3,-5.4],[-2.9,-8.7],[-.5,-11.3],[1.8,-12.3],[4.5,-12.9],[7.1,-14.5],[9.4,-16.5]],nb=[[10.7,-12.1],[8.5,-9.8],[5.7,-7.1],[4.3,-4.8],[4.5,-2.7],[6,-.3],[7.6,2.1],[7.4,4.9],[6.2,8.5],[4,12.2],[1.3,15.6],[-1.8,18.4]],ib=[[-1.8,18.4],[-4.5,17],[-6.8,14.3],[-8.5,10.7],[-9.3,7.1],[-9.2,3.1],[-8.5,0]],sb=[[2.7,12.5],[1.5,10.9],[-1.3,9.9],[-3.8,11],[-4.7,13]],rb=1484.8,Yi=16,la=11,Ki=5,Vn=8,fs=12,ds=22,ca=Yi*2,ha=ca+Yi*2+la,$u=ha+Ki*3,Zu=$u+Vn,ju=Zu+fs,Ju=ju+Vn,wc=Ju+Vn,Tc=wc+ds,Qu=Tc+ds,ed=Qu+fs,Bm=ed+Vn;Qr=.075,Ku=.1,Um=.18,Fm=2.2;km=`
#define LIFT 1.22
#define LESS 1.06
uniform vec2 uCurve[${Bm}];
/** Way to the viewer across her face, right and up, and how far her lids are closed. */
uniform vec2 uSlant;
uniform float uClosed;
/** How far she is seen from the side: 0 up to 18 degrees, then slowly up to 1 in profile, or -1 from her right. */
uniform float uSide;
/** 1 when she is seen from behind, where nothing of her face may peep past her temples. */
uniform float uBehind;
float gPixel;

float cover(float d) { return clamp(0.5 - d / gPixel, 0.0, 1.0); }
float oval(vec2 p, vec2 size) {
    vec2 q = p / size;
    float k = length(q);
    return k < 0.01 ? -min(size.x, size.y) : k * (k - 1.0) / length(q / size);
}
/** Distance to a closed outline, negative inside. */
float outlined(vec2 p, int from, int count) {
    float d = 1.0e6, s = 1.0;
    vec2 b = uCurve[from + count - 1];
    for (int i = 0; i < count; i++) {
        vec2 a = uCurve[from + i], e = b - a, w = p - a, near = w - e * clamp(dot(w, e) / max(dot(e, e), 1.0e-6), 0.0, 1.0);
        d = min(d, dot(near, near));
        bool above = p.y >= a.y, below = p.y < b.y, left = e.x * w.y > e.y * w.x;
        if ((above && below && left) || (!above && !below && !left)) { s = -s; }
        b = a;
    }
    return s * sqrt(d);
}
/** Distance to a brush line that is wide.x across where it starts and wide.z where it ends. */
float brushed(vec2 p, int from, int count, vec3 wide) {
    float d = 1.0e6;
    for (int i = 0; i < count - 1; i++) {
        vec2 a = uCurve[from + i], e = uCurve[from + i + 1] - a, w = p - a;
        float h = clamp(dot(w, e) / max(dot(e, e), 1.0e-6), 0.0, 1.0), t = (float(i) + h) / float(count - 1);
        d = min(d, length(w - e * h) - 0.5 * mix(mix(wide.x, wide.y, t), mix(wide.y, wide.z, t), t));
    }
    return d;
}

/** A four-pointed glint. */
float star(vec2 p, float size) {
    vec2 a = abs(p) / size;
    return smoothstep(1.0, 0.0, sqrt(a.x) + sqrt(a.y)) + 0.6 * smoothstep(0.34, 0.0, length(a));
}

/** A short stroke that thins out from a to b. */
float lashlet(vec2 p, vec2 a, vec2 b, float wide) {
    vec2 e = b - a, w = p - a;
    float h = clamp(dot(w, e) / dot(e, e), 0.0, 1.0);
    return length(w - e * h) - 0.5 * wide * (1.0 - 0.7 * h);
}

/** The coloured part, in flat bands from deep blue under the lid to sky blue at the bottom. d is measured from its middle, right and up as the viewer
    sees it, edge is the distance to its rim, negative inside. */
vec3 irisColor(vec2 d, float edge, float far) {
    float soft = max(0.35, 0.7 * gPixel), xx = d.x * d.x;
    vec3 c = mix(${ft(4412575)}, ${ft(3161996)}, smoothstep(1.0, 8.0, d.y));
    c = mix(c, ${ft(6459362)}, smoothstep(-soft, soft, 0.1 - 0.018 * xx + 0.10 * d.x - d.y));
    c = mix(c, ${ft(9225973)}, smoothstep(-soft, soft, -4.2 - 0.010 * xx - d.y));
    // Paler flecks either side under the pupil.
    c = mix(c, ${ft(12774399)}, 0.85 * smoothstep(soft + 0.2, -soft - 0.2, oval(vec2(abs(d.x) - 5.3, d.y + 5.7), vec2(1.7, 1.0))));
    // Light that came in through the dome gathers across from the viewer, so the bright pool swings the other way round than the lights on top.
    float x = d.x + clamp(uSlant.x, -1.0, 1.0) * 2.4;
    c = mix(c, ${ft(11854589)}, smoothstep(soft + 0.4, -soft - 0.4, max(abs(x) - 3.4 - 0.45 * (-7.6 - d.y), d.y + 7.6)));
    // A dark rim, and a little shade inside it.
    c = mix(c, ${ft(2768006)}, 0.55 * smoothstep(-3.2, -1.0, edge));
    c = mix(c, mix(${ft(1189948)}, ${ft(856624)}, smoothstep(-10.0, -4.0, d.y)), smoothstep(-1.25 - 0.6 * soft, -1.25 + 0.6 * soft, edge));
    // The pupil, a little lighter toward the bottom. On an eye seen from the side it fades.
    vec2 k = d - vec2(0.0, -0.6);
    float hole = oval(k, vec2(2.8, 3.6));
    vec3 deep = mix(${ft(1711932)}, ${ft(3358827)}, smoothstep(1.5, -3.0, k.y) * smoothstep(-0.3, -1.1, hole));
    return mix(c, deep, smoothstep(soft, -soft, hole) * mix(1.0, 0.80, far));
}

vec3 drawEar(vec3 c, vec2 p) {
    // Round the front rim, where the side toward her head begins, its place on the drawing jumps.
    if (abs(p.x) > 20.0 || abs(p.y) > 26.0 || fwidth(p.x) > 9.0 * fwidth(p.y)) { return c; }
    float soft = max(0.35, gPixel), inner = outlined(p, ${Tc}, ${ds+fs}), bowl = outlined(p, ${wc}, ${ds*2}), fold = p.x + 1.3;
    c = mix(c, ${ft(15777717)}, 0.85 * smoothstep(soft, -soft, inner) * smoothstep(-8.0, 3.0, p.x));
    c = mix(c, ${ft(14855076)}, smoothstep(soft, -soft, max(inner, 9.9 + 0.18 * fold * fold - p.y)));
    c = mix(c, ${ft(14854048)}, smoothstep(soft, -soft, bowl));
    float line = min(brushed(p, ${Tc}, ${ds}, vec3(0.5, 1.2, 1.0)), brushed(p, ${wc}, ${ds}, vec3(0.6, 1.2, 0.4)));
    line = min(line, min(brushed(p, ${Qu}, ${fs}, vec3(1.0, 0.9, 0.1)), brushed(p, ${ed}, ${Vn}, vec3(0.3, 0.8, 0.2))));
    return mix(c, ${ft(5187104)}, 0.90 * cover(line));
}

vec3 drawFeatures(vec3 skin, vec2 at, out float drawn) {
    vec3 c = pow(max(skin * LIFT, vec3(0.0)), vec3(1.0 / 2.2));
    float pixel = 0.5 * (length(dFdx(at)) + length(dFdy(at))), side = at.x < 0.0 ? -1.0 : 1.0;
    drawn = 0.0;
    // Where the drawing ends her place on it jumps, and everything would smear into that seam.
    if (pixel > 15.0) { return skin; }
    vec2 half_ = vec2(abs(at.x), at.y);
    gPixel = max(pixel, 0.001);
    if (at.x > 200.0) { return pow(drawEar(c, vec2(at.x - 300.0, at.y - ${rb.toFixed(1)})), vec3(2.2)) / LIFT; }
    if (uBehind >= 1.0 || half_.x > 70.0 || at.y < 1425.0 || at.y > 1522.0) { return skin; }
    // From afar a line keeps the width of a pixel, or her mouth would fade away.
    float least = pixel * 0.9;

    // Beside her nose lies a leaf of shade, on the side away from the light, with a short stroke under it. As she turns it stays on the side that is seen.
    vec2 nose = vec2((at.x - 8.0 * clamp(uSlant.x, 0.0, 0.7)) / (1.0 + 0.8 * min(0.6, abs(uSlant.x))), at.y);
    float clear = 1.0 - smoothstep(1.06, 1.19, abs(uSlant.x));
    c = mix(c, ${ft(15712184)}, 0.95 * clear * smoothstep(0.35 + 0.5 * gPixel, -0.35 - 0.5 * gPixel, outlined(nose, ${Ju}, ${Vn})));
    c = mix(c, ${ft(5718330)}, 0.90 * clear * cover(lashlet(vec2(at.x - 8.0 * clamp(uSlant.x, 0.0, 0.7), at.y), vec2(-1.4, 1457.7), vec2(-0.2, 1455.0), 0.85)));
    // Her mouth fades between the two strokes.
    c = mix(c, ${ft(15316905)}, 0.45 * smoothstep(1.0, 0.0, length((half_ - vec2(0.0, 1434.0)) / vec2(5.0, 1.2))));
    float mouth = cover(brushed(half_, ${ju}, ${Vn}, max(vec3(0.5, 1.35, 0.9), vec3(least)))) * smoothstep(1.4, 4.6, half_.x) * (1.0 - smoothstep(0.85, 1.15, -side * uSlant.x));
    c = mix(c, mix(${ft(8215120)}, ${ft(4008229)}, smoothstep(3.0, 9.0, half_.x)), mouth);
    float aside = max(0.0, uSide * side), browed = 0.95 * cover(brushed(half_ - vec2(0.0, 3.2 * aside), ${Zu}, ${fs}, max(vec3(0.9, 3.0, 0.2), vec3(least, least, 0.2))));
    c = mix(c, ${ft(2037783)}, browed);
    drawn = max(mouth, browed);

    vec2 p = vec2(half_.x - ${X1.toFixed(1)}, at.y - ${q1.toFixed(1)});
    if (abs(p.x) > 34.0 || p.y < -16.0 || p.y > 22.0) { return pow(c, vec3(2.2)) / mix(LIFT, LESS, drawn); }
    // The eye farther from the viewer hides its inner lashes behind the bridge of the nose, and its outer ones reach round the side of her face.
    // On the nearer eye they end sooner until the cheek is pressed back, or her temple would draw them out into a spike.
    float far = smoothstep(0.35, 0.75, -side * uSlant.x), near = smoothstep(0.10, 0.50, side * uSlant.x) * (1.0 - aside);
    vec2 reach = vec2(p.x + (0.45 * near - 0.22 * far) * max(0.0, p.x - 17.0), p.y);
    float opening = outlined(p, 0, ${Yi*2}), lash = outlined(reach, ${ca}, ${Yi*2+la});
    lash = min(lash, min(brushed(reach, ${ha}, ${Ki}, vec3(2.2, 1.4, 0.1)), brushed(reach, ${ha+Ki}, ${Ki}, vec3(2.8, 1.5, 0.1))));
    lash = min(lash, 1.5 * far + brushed(p, ${ha+Ki*2}, ${Ki}, vec3(1.8, 1.4, 0.1)));

    // Toward the nose the white has no line and ends a little softly.
    float loose = 0.5 * smoothstep(-10.0, -14.0, p.x) * smoothstep(1.0, -3.0, p.y);
    float open = clamp(0.5 - opening / (gPixel + loose), 0.0, 1.0) * smoothstep(1.0, 0.86, uClosed);
    // The white is the whitest thing on her: a little blue against the warmth of her skin. Under the lid lies a band of grey shade with a clear edge.
    float brim = 1.4 + 0.10 * p.x - 0.0095 * p.x * p.x - 12.0 * uClosed + 4.4 * aside, soft = max(0.30, 0.7 * gPixel);
    vec3 ball = mix(${ft(16514559)}, ${ft(12171464)}, smoothstep(-soft, soft, p.y - brim));
    float bright = 0.035;
    // The iris lies behind a clear dome, so it drifts toward whoever looks at her. The lights are reflections on the dome: they run across it as the view moves.
    // From the side it narrows to a slim oval, as eyes are drawn in profile.
    float slim = mix(1.0, 0.61 + 0.010 * clamp(p.y, -11.0, 8.0), aside);
    vec2 free = vec2(p.x * side / slim, p.y), deep = free - uSlant * vec2(1.1, 0.9), front = deep - uSlant * vec2(3.2, 2.4);
    float edge = oval(deep - vec2(0.0, 1.4), vec2(10.4, 13.1)), inside = cover(edge);
    ball = mix(ball, irisColor(deep, edge, far), inside); bright *= 1.0 - inside;
    // Darkest right under the lashes. It is what makes the eye look set into her face.
    ball *= mix(vec3(1.0), vec3(0.70, 0.69, 0.76), smoothstep(-3.0, 2.0, p.y) * smoothstep(2.6, 0.0, lash));
    float spark = smoothstep(0.45, -0.45, oval(front - vec2(-6.3, 2.2), vec2(2.25, 1.85)));
    // Smaller ones sit near the rim and slide less, and each flares up from its own direction: that is what makes a wet eye glisten.
    vec2 mid = deep - uSlant * vec2(1.4, 1.0);
    float turn = uSlant.x * 5.2 + uSlant.y * 3.1;
    spark = max(spark, inside * (0.20 + 0.80 * pow(0.5 + 0.5 * sin(turn + 0.6), 2.0)) * smoothstep(0.35, -0.35, length(mid - vec2(5.6, -5.2)) - 1.15));
    spark = max(spark, inside * pow(0.5 + 0.5 * sin(turn * 1.4 + 2.6), 3.0) * smoothstep(0.3, -0.3, length(mid - vec2(-5.8, -4.6)) - 1.1));
    spark = max(spark, inside * pow(0.5 + 0.5 * sin(turn * 1.2 + 4.4), 3.0) * smoothstep(0.3, -0.3, length(mid - vec2(-3.0, -8.4)) - 0.95));
    // And the big one throws a glint when she is seen about 25 degrees from either side.
    float glint = sin(turn * 0.65); glint *= glint;
    spark = max(spark, min(1.0, 1.6 * glint * glint * star(front - vec2(-6.3, 2.2), 9.5)));
    ball = mix(ball, vec3(1.0), spark);
    gBright = max(bright, (0.35 + 0.35 * glint) * spark) * open;
    c = mix(c, ball, open);

    // The lower lid: a fine line, darkest under the iris and faint toward the nose, so that white never runs into skin; and three short lashes outside.
    float rim = 0.75, under = smoothstep(9.0, 5.0, abs(p.x - 0.5));
    float lower = cover(abs(opening - rim * 0.5) - max(rim * 0.5, 0.45 * gPixel)) * smoothstep(0.0, -3.0, p.y) * mix(0.22, 0.80, max(under, 0.7 * smoothstep(0.0, 9.0, p.x)));
    c = mix(c, mix(${ft(13078400)}, ${ft(7295304)}, under), lower * (1.0 - uClosed)); gBright *= 1.0 - lower;
    vec2 w = p - vec2(0.0, 3.0 * aside);
    float ticks = min(lashlet(w, vec2(8.8, -10.8), vec2(10.0, -12.5), 1.35), min(lashlet(w, vec2(11.7, -9.4), vec2(13.5, -10.8), 1.25), lashlet(w, vec2(14.7, -6.9), vec2(16.3, -7.9), 1.1)));
    ticks = cover(ticks) * (1.0 - uClosed) * (1.0 - far);
    c = mix(c, ${ft(2891035)}, ticks);
    c = mix(c, ${ft(6111546)}, 0.90 * cover(brushed(p, ${$u}, ${Vn}, max(vec3(0.3, 1.15, 0.3), vec3(0.3, least, 0.3)))));
    // Near black, a little warmer at the outer point.
    float lashes = cover(lash);
    gBright *= 1.0 - lashes;
    c = mix(c, mix(${ft(1512218)}, ${ft(2823186)}, smoothstep(3.0, -4.0, p.y) * smoothstep(12.0, 17.0, p.x) * (1.0 - uClosed)), lashes);
    drawn = max(drawn, max(max(open, ticks), lashes));
    return pow(c, vec3(2.2)) / mix(LIFT, LESS, drawn);
}

vec3 drawFace(vec3 skin, vec2 at, out float drawn) {
    vec3 c = drawFeatures(skin, at, drawn);
    // From well to the side the far eye would show as a sliver past the bridge of her nose.
    float gone = at.x > 200.0 ? 0.0 : max(uBehind, smoothstep(0.74, 0.88, -sign(at.x) * uSide) * step(6.0, abs(at.x)));
    drawn *= 1.0 - gone; gBright *= 1.0 - gone;
    return mix(c, skin, gone);
}
`,td={value:0},Ec={value:0},Rc={value:new I},nd={value:new I},Ac=class{uniforms={uCurve:{value:[]},uSlant:{value:new Oe},uClosed:{value:0},uSide:Ec,uAhead:Rc,uMiddle:nd,uBehind:{value:0}};head;rest=new st;turn=new st;way=new I;place=new I;dot=new Oe;nextBlink=Fm;since=-1;twice=!1;open=9;clock=0;shown=0;aside=0;asleep=!1;mood=0;constructor(e,t){this.head=e,t.updateMatrixWorld(!0),e.getWorldQuaternion(this.rest).invert().multiply(t.getWorldQuaternion(this.turn));for(let i=0;i<Bm;i++)this.uniforms.uCurve.value.push(new Oe);let n=[[eb,Ju,Vn],[tb,wc,ds],[nb,Tc,ds],[ib,Qu,fs],[sb,ed,Vn]];for(let[i,r,o]of n)for(let a=0;a<o;a++)wi(i,a/(o-1),this.uniforms.uCurve.value[r+a]);this.close(0)}close(e){let t=this.uniforms.uCurve.value,n=this.dot,i=this.shown,r=this.aside;this.uniforms.uClosed.value=e;let o=c=>r*(2.9+(c>4?.0125:.006)*(c-4)*(c-4)),a=c=>3.4*r*_t.smoothstep(-c,3,13);for(let c=0;c<Yi;c++){let l=c/(Yi-1);wi(Om,l,n),n.y+=o(n.x),n.x+=a(n.x),n.y+=(eo(n.x)-n.y)*e,t[c].copy(n),wi(K1,l,n),n.y+=o(n.x),n.y+=(eo(n.x)-n.y)*e,t[ca+Yi*2+la-1-c].copy(n),wi(Y1,l,n),n.y+=1.1*i*_t.smoothstep(-n.y,2,9)+_t.lerp(3.4*r*_t.smoothstep(n.x,-1,13),o(n.x),_t.smoothstep(n.y,-5,3)),n.x+=a(n.x),n.y+=(eo(n.x)-.1-n.y)*e,t[Yi+c].copy(n),wi($1,l,n),n.y+=o(n.x),n.y+=(eo(n.x)+.3+3.2*Math.sin(Math.PI*Math.pow(l,1.25))-n.y)*e,t[ca+c].copy(n)}for(let c=0;c<la;c++)wi(Z1,c/(la-1),n),n.y+=o(n.x),n.x+=Math.max(0,19.7-n.x)*e,n.y+=(eo(n.x)-.2-n.y)*e,t[ca+Yi+c].copy(n);for(let c=0;c<Nm.length;c++)for(let l=0;l<Ki;l++)wi(Nm[c],l/(Ki-1),n),n.y+=o(n.x)-(c<2?.5*l*r:0),n.y+=(eo(n.x)+(c<2?1+.5*l:1.7-.4*l)-n.y)*e,t[ha+Ki*c+l].copy(n);for(let c=0;c<fs;c++)wi(J1,c/(fs-1),n),n.y-=1.2*e,t[Zu+c].copy(n);for(let c=0;c<Vn;c++){let l=c/(Vn-1);wi(j1,l,n),n.y+=o(n.x)-10*e,t[$u+c].copy(n),wi(Q1,l,n),n.x+=1.2*i*l,n.y+=i*(2.6*l*l-.5),t[ju+c].copy(n)}}blink(){this.since<0&&(this.since=0,this.twice=!0)}blinkNow(){this.open>1.4&&this.blink()}update(e,t){let n=this.uniforms;n.uMiddle.value.copy(this.head.getWorldPosition(this.place)),this.way.copy(e.position).sub(this.place).normalize(),this.head.getWorldQuaternion(this.turn).multiply(this.rest).invert(),this.way.applyQuaternion(this.turn);let i=Math.abs(Math.atan2(this.way.x,this.way.z))*180/Math.PI;td.value=_t.smoothstep(i,36,76),n.uSide.value=Math.sign(this.way.x)*_t.smoothstep(i,18,90)*(1-_t.smoothstep(i,116,168)),n.uBehind.value=_t.smoothstep(i,122,132),n.uAhead.value.set(0,0,.001*this.head.getWorldScale(this.place).x).applyQuaternion(this.turn.invert());let r=Math.max(.45,this.way.z);n.uSlant.value.set(Math.max(-1.2,Math.min(1.2,this.way.x/r)),Math.max(-1,Math.min(1,this.way.y/r))),this.clock+=t,Jr.every>0&&this.clock>=Jr.every&&(this.clock-=Jr.every,this.nextBlink=Fm,this.twice=!1);let o=Math.abs(n.uSide.value),a=this.shown!==this.mood||Math.abs(this.aside-o)>.01;if(a&&(this.shown=this.mood,this.aside=o),this.asleep&&(this.since=Qr,this.twice=!0),this.since>=0){if(this.open=0,this.since+=t,this.since>Qr+Ku+Um){this.since=-1;let h=.5+.5*Math.sin(this.clock*7.3);this.nextBlink=h<.18&&!this.twice?.1:1.7+2.1*h,this.twice=this.nextBlink<1}let c=this.since,l=c<0?0:c<Qr?c/Qr:c<Qr+Ku?1:Math.max(0,1-(c-Qr-Ku)/Um);this.close(l*l*(3-2*l))}else this.open+=t,a&&this.close(0),this.nextBlink-=t,this.nextBlink<=0&&!(Jr.every>0&&this.clock>Jr.every-.6)&&(this.since=0)}}});var rd,od,ad,ld,cd,hd,ud,dd,zm,ua,sd,Vm,Cc,Ic=St(()=>{rd=[[1.253,1.326,1630,1634,1637,1617,1623,1629],[1.161,1.227,1633,1634,1642,1626,1620,1625],[.947,1.161,1657,1645,1633,1629,1629,1626],[.866,.99,1622,1642,1656,1620,1629,1630],[.797,.866,1649,1642,1650,1633,1631,1638],[.582,.705,1642,1630,1625,1618,1613,1604],[.427,.571,1617,1618,1634,1604,1610,1612],[.32,.407,1613,1613,1620,1604,1604,1607],[.243,.283,1621,1618,1617,1602,1594,1590],[.038,.221,1604,1607,1617,1593,1598,1590],[-.019,.026,1610,1605,1604,1589,1593,1593],[-.247,-.103,1612,1605,1607,1593,1597,1594],[-.341,-.285,1613,1618,1622,1596,1602,1609],[-.548,-.349,1633,1614,1612,1609,1605,1596],[-.725,-.587,1644,1638,1630,1625,1621,1617],[-1.326,-1.253,1637,1634,1630,1629,1623,1617],[-1.227,-1.161,1642,1634,1633,1625,1620,1626],[-1.161,-.947,1633,1645,1657,1626,1629,1629],[-.99,-.866,1656,1642,1622,1630,1629,1620]],od=[[1.027,1.1,1550,1566,1572,1540,1548,1562],[.829,1.006,1545,1549,1558,1538,1541,1550],[.688,.733,1558,1554,1546,1524,1520,1522],[.586,.685,1533,1534,1545,1518,1525,1524],[.428,.457,1530,1536,1530,1514,1510,1516],[.358,.422,1512,1518,1526,1508,1514,1514],[-.33,-.296,1524,1528,1522,1511,1506,1512],[-.443,-.414,1525,1530,1525,1512,1508,1514],[-.667,-.516,1542,1529,1525,1522,1518,1514],[-.694,-.668,1538,1542,1538,1525,1520,1525],[-1.1,-1.027,1572,1566,1550,1562,1548,1540],[-1.006,-.829,1558,1549,1545,1550,1541,1538]],ad=[[1.252,1.7,1327,1316,1312,1303,1303,1297],[.983,1.251,1312,1307,1303,1292,1297,1288],[.617,.865,1290,1293,1314,1268,1281,1277],[.296,.382,1297,1290,1277,1240,1246,1259],[.051,.244,1261,1263,1279,1241,1252,1242],[-.175,.051,1269,1257,1258,1242,1234,1244],[-.277,-.216,1272,1281,1288,1250,1237,1247],[-.68,-.496,1294,1279,1285,1271,1268,1253],[-.772,-.703,1281,1299,1310,1266,1268,1274],[-1.164,-.984,1307,1299,1310,1290,1270,1288],[-1.462,-1.157,1277,1303,1321,1272,1285,1292]],ld=[[-.28,-.16,1633,1629,1630,1607,1614,1607],[-.128,.048,1631,1625,1626,1605,1611,1609],[.056,.176,1626,1627,1633,1611,1612,1604],[.28,.433,1629,1629,1638,1625,1613,1610],[.384,.505,1644,1633,1625,1634,1625,1617],[-.593,-.4,1625,1636,1634,1618,1621,1611],[-.417,-.368,1625,1625,1627,1616,1618,1621]],cd=[[-.9,.15,1648,1636,1634,1632,1625,1612],[.15,.9,1638,1638,1650,1624,1628,1626]],hd=[[1.22,1617,1.138,1554,.0255],[.757,1593,.633,1484,.0255],[.978,1524,1.384,1426,.0195],[.467,1586,.512,1496,.0246],[.268,1586,.269,1524,.0205],[-.282,1604,-.37,1490,.0295],[.781,1538,1.125,1426,.0492],[.533,1470,.788,1358,.0246],[-.672,1406,-.857,1314,.0246],[-.4,1458,-.475,1382,.0131],[.466,1382,.508,1298,.0213],[-.426,1334,-.399,1242,.0164],[-.272,1233,-.32,1165,.024],[.201,1202,.204,1117,.0262],[.349,1241,.392,1165,.0225],[-1.088,1255,-1.062,1140,.03],[-.515,1255,-.478,1184,.015],[.685,1255,.561,1140,.018],[-.565,1622,-.858,1426,.0738],[-1.22,1617,-1.138,1554,.0255],[-.978,1524,-1.384,1426,.0195],[.444,1665,.165,1685,.0295],[.775,1684,.603,1690,.0197],[.027,1689,-.253,1681,.0197]],ud=[[.339,1590,.406,1571,.006],[-.595,1605,-.645,1588,.007],[.052,1610,.069,1584,.006],[-.502,1609,-.579,1587,.006],[-.2,1602,-.17,1572,.006],[.17,1600,.205,1568,.006]],dd=[[-.42,1360,-.4,1338,.1],[-.16,1372,-.14,1336,.12],[.06,1366,.1,1328,.14],[.28,1374,.3,1342,.1],[.5,1358,.52,1334,.08]],zm=s=>s.map(e=>e.toFixed(4)).join(", "),ua=s=>s.map(e=>`pale = max(pale, patch(p, w, ${zm(e)}));`).join(`
        `),sd=(s,e="dark")=>s.map(t=>`${e} = max(${e}, wedge(p, w, ${zm(t)}));`).join(`
        `),Vm=`
// How much of a spot \`w\` wide lies between \`a\` and \`b\`.
float within(float v, float a, float b, float w) { return clamp((min(v + 0.5 * w, b) - max(v - 0.5 * w, a)) / w, 0.0, 1.0); }
// Tips of fine hairs, no two alike.
float comb(float x) { float k = x * 14.0 + 0.4 * sin(x * 37.0), i = floor(k), f = fract(k), h = fract(sin(i * 91.7) * 437.5); return h * h * max(0.0, 1.0 - abs(f - 0.5) * 3.4); }
float patch(vec2 p, vec2 w, float x0, float x1, float a, float b, float c, float d, float e, float f) {
    if (p.x < x0 - w.x || p.x > x1 + w.x) { return 0.0; }
    float t = clamp((p.x - x0) / (x1 - x0), 0.0, 1.0) * 2.0 - 1.0, k = pow(abs(t), 1.8);
    float top = mix(b, t < 0.0 ? a : c, k) + 5.0 * comb(p.x), low = mix(e, t < 0.0 ? d : f, k) - 5.0 * comb(p.x + 0.31);
    return within(p.x, x0, x1, w.x) * within(p.y, low, top, w.y);
}
float wedge(vec2 p, vec2 w, float x0, float y0, float x1, float y1, float wide) {
    float t = (p.y - y0) / (y1 - y0);
    if (t <= 0.0 || t >= 1.0) { return 0.0; }
    float x = mix(x0, x1, t), h = 2.0 * t * (1.0 - t) * wide;
    return within(p.x, x - h, x + h, w.x);
}
// A line through five points, each a height and a place across, from the top down.
float course(float y, vec2 a, vec2 b, vec2 c, vec2 d, vec2 e) {
    return y > b.x ? mix(b.y, a.y, clamp((y - b.x) / (a.x - b.x), 0.0, 1.0)) : y > c.x ? mix(c.y, b.y, (y - c.x) / (b.x - c.x)) : y > d.x ? mix(d.y, c.y, (y - d.x) / (c.x - d.x)) : mix(e.y, d.y, clamp((y - e.x) / (d.x - e.x), 0.0, 1.0));
}
vec3 decorate(vec3 base, float kind, out float drawn) {
    drawn = 0.0;
    float part = floor(vArt.x / 10.0), c = base.r * 50.0, wide = base.g * 2000.0, own = base.b * 50.0;
    vec2 at = vec2(vArt.x - part * 10.0 - 5.0, vArt.y * 1000.0), w = max(fwidth(at), vec2(1.0e-4)), p = at;
    float inside = (1.0 - abs(c)) * wide, fine = max(fwidth(inside), 1.0e-3), y = at.y;
    vec3 navy = mix(vec3(0.0385, 0.0490, 0.1180), vec3(0.0385, 0.0490, 0.1215), smoothstep(1520.0, 1260.0, y)), shade = vec3(0.0205, 0.0275, 0.0740), tint = vec3(0.0880, 0.1050, 0.2300), line = vec3(0.0050, 0.0060, 0.0160);
    float pale = 0.0, dark = 0.0, ink = 0.0;
    vec3 col = navy;
    // Where two strands part a line begins, thin at first.
    float edge = within(inside, -1.0, 0.95 * smoothstep(0.0, 0.15, own), fine) * smoothstep(0.0, 0.04, own);
    // The pale bands slide a little over her head as the eye rises.
    float slide = clamp(normalize(cameraPosition - vWorld).y, -0.6, 0.8) * 16.0;
    if (part == 0.0) {
        ${sd(hd)}
        // One sheet lies over the next in a V, and shades it.
        float l = course(y, vec2(1500.5, 0.252), vec2(1450.0, 0.229), vec2(1393.9, 0.172), vec2(1365.9, 0.106), vec2(1309.8, 0.000)), r = course(y, vec2(1490.1, -0.275), vec2(1450.0, -0.264), vec2(1418.0, -0.253), vec2(1385.9, -0.205), vec2(1333.9, -0.059));
        float hem = 1436.0 + (p.x > 0.007 ? (p.x - 0.007) * 309.9 : (0.007 - p.x) * 225.8) - 26.0 * max(0.0, 0.25 - abs(p.x - 0.007)) * abs(p.x - 0.007) * 16.0;
        float under = within(p.x, r, l, w.x) * within(y, 1310.0, hem, w.y);
        dark = max(dark, under * smoothstep(1372.0, 1418.0, y + 60.0 * abs(p.x)) * 1.12);
        ink = max(ink, max(within(p.x, l - 0.0055, l + 0.0055, w.x) * step(1310.0, y) * smoothstep(1500.0, 1455.0, y) * smoothstep(1310.0, 1335.0, y), within(p.x, r - 0.0050, r + 0.0050, w.x) * step(1334.0, y) * smoothstep(1495.0, 1455.0, y) * smoothstep(1334.0, 1355.0, y)));
        // Toward its point every strand darkens from its edges in.
        float left = 1.0 - pow(clamp((own + 0.20) / 1.02, 0.0, 1.0), 4.5);
        dark = max(dark, 0.92 * within(abs(c - 0.16 * sign(p.x) * step(0.1, abs(p.x)) * smoothstep(-0.2, 0.3, own)) * wide, left * wide, 1.0e4, fine));
        p.y -= slide;
        if (p.y > 1580.0) {
        ${ua(rd)}
        } else if (p.y > 1490.0) {
        ${ua(od)}
        pale *= 0.50;
        } else if (p.y > 1225.0 && p.y < 1335.0) {
        ${ua(ad)}
        pale *= 0.45;
        }
        pale *= 1.0 - 0.8 * dark;
    } else if (part == 1.0) {
        ${sd(ud)}
        edge *= step(abs(p.x), 0.72);
        // The locks shade it along their edge.
        dark = max(dark, 1.1 * within(abs(p.x), 0.145 + 0.0676 * sqrt(max(0.0, 1671.0 - y)) + 0.012 * max(0.0, y - 1671.0), 0.192 + 0.025 * smoothstep(1620.0, 1650.0, y) + 0.0591 * sqrt(max(0.0, 1675.0 - y)), w.x));
        // Each strand has a darker flank beside the one that lies over it.
        dark = max(dark, 0.8 * smoothstep(0.0, 0.04, own) * within((1.0 - c * sign(p.x)) * wide, -1.0, 3.0 * smoothstep(-0.02, 0.25, own) * smoothstep(1.0, 0.4, own), fine));
        p.y -= slide;
        ${ua(ld)}
        pale *= 1.0 - dark;
    } else if (part == 2.0 && p.x < 1.5) {
        // At the crown it is one with the rest: only a short curved stroke shows where it begins.
        float root = within(y, 1683.0, 1697.0, w.y) * smoothstep(1682.0, 1689.0, y);
        edge = c < 0.0 ? within(inside, -1.0, 1.0, fine) * smoothstep(0.02, 0.05, own) : within(inside, -1.0, 1.0, fine) * max(root, smoothstep(0.10, 0.17, own));
        p.x = c;
        dark = max(dark, 0.8 * step(0.0, c) * smoothstep(1505.0, 1495.0, y) * within(inside, -1.0, 2.6 * smoothstep(1500.0, 1420.0, y) * smoothstep(1240.0, 1300.0, y), fine));
        float lit = 0.0;
        ${sd(dd,"lit")}
        pale = 0.75 * lit;
        p.y -= slide;
        ${ua(cd)}
        pale *= 1.0 - dark;
    } else if (part == 3.0 || part == 6.0 || part == 8.0) {
        col = shade * 0.85;
        edge = 0.0;
    } else if (part > 3.5 && !(part == 7.0 && at.x > 1.5)) {
        // Her hair is blue on its inner side, darker up where little light comes in.
        col = mix(vec3(0.0500, 0.1230, 0.4700), vec3(0.0300, 0.0610, 0.2050), smoothstep(1440.0, 1490.0, y));
        col = mix(col, shade, part == 7.0 ? smoothstep(1452.0, 1470.0, y) : smoothstep(1510.0, 1535.0, y));
        float k = at.x * 6.0, i = floor(k), h = fract(sin(i * 57.3) * 311.7);
        ink = 0.85 * within(fract(k), 0.5, 0.5 + 0.055 * smoothstep(0.0, 40.0, y - 1100.0 - 160.0 * h) * step(0.45, h), max(fwidth(k), 1.0e-3));
        line = vec3(0.010, 0.022, 0.085);
    }
    col = mix(col, shade, min(1.0, dark));
    col = mix(col, tint, pale);
    return mix(col, line, max(ink, edge));
}
vec3 finish(vec3 c, vec3 base, float kind, float lit, vec3 n, vec3 v) {
    // In the drawings her hair is almost flat: what lies in shade is only a little darker, and its rim is not lighter.
    float rim = smoothstep(0.60, 0.80, 1.0 - max(0.0, dot(n, v)));
    return c + base * (vec3(0.32, 0.32, 0.20) * (1.0 - lit) - 0.75 * (0.10 + 0.30 * lit) * rim) - vec3(0.014, 0.017, 0.025) * rim;
}
`,Cc=`
    float held = floor(color.a), near = max(0.0, uSide * (mod(held, 2.0) * 2.0 - 1.0)), moved = floor(held * 0.5);
    vPaint.a = color.a - held;
    // Seen from behind, the locks come straight toward the eye instead, which sees nothing of it: sideways, they would stand off her cheek there. Only their
    // roots stay over the edge of the fringe.
    float grown = length(uAhead), lock = step(2.0, mod(floor(uv.x / 10.0), 5.0)) * smoothstep(1.645, 1.570, uv.y);
    vec3 eye = normalize(cameraPosition - at.xyz) * grown, outward = mix(cross(vec3(0.0, 1.0, 0.0), uAhead) * sign(uSide), eye, lock * smoothstep(0.0, -0.22, dot(eye, uAhead) / (grown * grown)));
    at.xyz += near * (outward * floor(moved / 512.0) - uAhead * mod(moved, 512.0) / 8.0);
`});function Hm(){return{uAura:{value:new Pe(0,0,0)},uKey:Si.uKey,uKeyTint:Si.uKeyTint,uAir:Si.uAir,uDusk:Si.uDusk}}function da(s,e,t=""){return new yn({uniforms:{...Hm(),uMap:{value:e},uSide:Ec,uAhead:Rc},vertexColors:!0,vertexShader:Gm(`uniform float uSide;
uniform vec3 uAhead;`,t),fragmentShader:qm(`uniform sampler2D uMap;
`+s)})}function Xm(s){return new yn({uniforms:{...Hm(),uCurve:s.uniforms.uCurve,uSlant:s.uniforms.uSlant,uClosed:s.uniforms.uClosed,uSide:s.uniforms.uSide,uAhead:s.uniforms.uAhead,uMiddle:s.uniforms.uMiddle,uBehind:s.uniforms.uBehind},vertexColors:!0,vertexShader:Gm(Wm,"at.xyz -= uAhead * cheek(at.xyz, uv); at.xyz = mix(at.xyz, uMiddle, tuck(at.xyz, uv));"),fragmentShader:qm(km+`
float gDrawn;
vec3 decorate(vec3 base, float kind, out float drawn) { vec3 c = drawFace(base, vArt, drawn); gDrawn = drawn; return c; }
vec3 finish(vec3 c, vec3 base, float kind, float lit, vec3 n, vec3 v) {
    // The shade under her jaw and beside her fringe, as models/head.ts painted it into the tone, with a clear edge. Eyes and brows stay clear of it.
    float under = (0.80 - 4.0 * vPaint.a) / 0.03;
    // Flat colour: neither being lit a little less nor the rim of light may draw a faint edge across her cheek.
    c = c * (1.0 + (1.0 - lit) * vec3(0.14, 0.31, 0.34)) - base * (0.02 + 0.06 * lit) * smoothstep(0.60, 0.80, 1.0 - max(0.0, dot(n, v)));
    return c * mix(vec3(1.0), vec3(0.80, 0.65, 0.65), (1.0 - gDrawn) * clamp((under - 0.5) / max(fwidth(under), 1.0e-4) + 0.5, 0.0, 1.0));
}`)})}function qm(s){return`
#include <common>

uniform vec3 uAura;
uniform vec3 uKey;
uniform vec3 uKeyTint;
uniform vec3 uAir;
uniform vec3 uDusk;
varying vec4 vPaint;
varying vec2 vArt;
varying vec3 vN;
varying vec3 vWorld;
varying vec3 vLamp;
/** How far a spot may shine past the limit below: the whites of her eyes a little, the lights in them a lot. */
float gBright;
${s}
void main() {
    float code = clamp(vPaint.a, 0.0, 0.999) * 4.0, kind = floor(code), open = code - kind;
    float skin = step(kind, 0.5), gear = step(1.5, kind) * step(kind, 2.5), hair = step(2.5, kind), cloth = 1.0 - skin - gear - hair;
    float drawn;
    gBright = 0.0;
    vec3 paint = decorate(vPaint.rgb, kind, drawn), n = normalize(vN), v = normalize(cameraPosition - vWorld);
    // One tone of shade. The world's shadows join it instead of darkening it twice.
    float turned = dot(n, uKey) * 0.5 + 0.5 + (open - 0.5) * mix(0.9, 0.45, cloth);
    // Where things lie close together the model is painted less open (\`models/shade.ts\`): that shade stays, whichever way the light falls.
    float deep = smoothstep(0.50, 0.08, open);
    float lit = smoothstep(mix(0.47, 0.495, cloth), mix(0.57, 0.525, cloth), turned) * mix(1.0, smoothstep(0.15, 0.85, 1.0), mix(0.75, 0.90, cloth));
    lit *= 1.0 - 0.75 * deep * cloth;
    // White cloth is shaded in lavender, black things in deep blue.
    float dark = smoothstep(0.30, 0.10, dot(paint, vec3(0.2126, 0.7152, 0.0722)));
    // Her face, painted with the most open tone, is lit from wherever it is seen.
    lit = mix(lit, max(lit, 0.92), skin * step(0.76, open));
    vec3 shade = skin * vec3(0.93, 0.76, 0.73) + cloth * mix(vec3(0.640, 0.620, 0.780), vec3(0.50, 0.50, 0.62), dark) + gear * vec3(0.52, 0.52, 0.64) + hair * vec3(0.60, 0.60, 0.74);
    // Painted eyes and lips stay clear when her face turns from the light.
    shade = mix(shade, vec3(0.97, 0.93, 0.94), skin * drawn * 0.8);
    // Shaded cloth is lighter where it faces the viewer and darker round the sides, so that it never goes flat.
    shade *= mix(1.0, mix(0.90, 1.12, smoothstep(0.45, 0.90, dot(n, v))), cloth);
    shade *= 0.92 + 0.12 * n.y;
    vec3 c = paint * mix(shade, uKeyTint, lit) * mix(vec3(1.0), mix(vec3(1.14, 1.17, 1.19), vec3(1.24, 1.22, 1.24), step(0.76, open)), skin * (1.0 - 0.7 * drawn));
    // Shade between things that touch: warm and faint on skin.
    c *= mix(vec3(1.0), cloth * vec3(0.66, 0.64, 0.74) + skin * vec3(0.90, 0.80, 0.77) + gear * vec3(0.66, 0.66, 0.72) + hair * vec3(0.80, 0.80, 0.86), deep);
    float facing = max(0.0, dot(n, v)), edge = smoothstep(0.60, 0.80, 1.0 - facing);
    // A thin rim of light keeps black things clear of a dark room.
    c += (paint * (0.10 + 0.30 * lit) + vec3(0.020, 0.024, 0.036) * dark) * edge * (1.0 - 0.80 * skin);
    // Hard things catch a crisp band of light.
    float shine = dot(n, normalize(v + uKey));
    c += gear * (paint * 0.9 + 0.035) * smoothstep(0.90, 0.95, shine) * (0.35 + 0.65 * lit);
    c = finish(c, paint, kind, lit, n, v);
    // The room's own light. Her skin takes on less of it and stays warm.
    vec3 air = mix(uDusk, uAir, lit);
    c *= mix(air, mix(vec3(1.0), vec3(1.05, 1.0, 0.95) * dot(air, vec3(0.333)), 0.6), skin);
    // Paint stays below the brightness where things start to glow (a bloom pass from 0.92 up).
    float most = mix(0.87, 0.88, skin);
    c *= most / max(most, dot(c, vec3(0.2126, 0.7152, 0.0722)));
    // Coloured light tints white cloth; it never pushes it past white, where it would start to glow.
    float ceiling_ = max(0.93, max(c.r, max(c.g, c.b)));
    c += paint * vLamp * (0.22 + 0.75 * edge) + uAura * (0.30 + 0.70 * edge) * mix(vec3(1.0), paint, 0.5);
    c *= min(1.0, ceiling_ / max(0.001, max(c.r, max(c.g, c.b))));
    // No light may push her skin over that brightness.
    c *= mix(1.0, 0.89 / max(0.89, dot(c, vec3(0.2126, 0.7152, 0.0722))), skin);
    c *= 1.0 + gBright;
    gl_FragColor = vec4(c, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
}`}function cb(s){let e=s.name==="Face"?ab:s.name==="Hair"?lb:ob,t;if(s instanceof hn){let i=new hn(s.geometry,e),r=s.skeleton;if(r===void 0)throw new Error("a skinned mesh without a skeleton: "+s.name);i.bind(r,s.bindMatrix),t=i}else t=new wt(s.geometry,e);t.name=s.name+" outline",t.position.copy(s.position),t.quaternion.copy(s.quaternion),t.scale.copy(s.scale),t.castShadow=!1,t.receiveShadow=!1,t.frustumCulled=!1;let n=s.parent;return n?.add(t),t}function fa(s,e){s.material=e,s.castShadow=!0,s.receiveShadow=!0,cb(s)}function Ym(s){Si.uPixel.value=2*Math.tan(s.fov*Math.PI/360)/1080}var Gm,Wm,fd,ob,ab,lb,Pc=St(()=>{dn();Yu();id();Ic();Gm=(s,e)=>`
#include <common>
#include <skinning_pars_vertex>
varying vec4 vPaint;
varying vec2 vArt;
varying vec3 vN;
varying vec3 vWorld;
varying vec3 vLamp;
${s}
void main() {
    vPaint = color; vArt = uv;
    #include <beginnormal_vertex>
    #include <skinbase_vertex>
    #include <skinnormal_vertex>
    #include <begin_vertex>
    #include <skinning_vertex>
    vec4 at = modelMatrix * vec4(transformed, 1.0);
    ${e}
    vWorld = at.xyz;
    vN = normalize((modelMatrix * vec4(objectNormal, 0.0)).xyz);
    vec3 transformedNormal = normalize((viewMatrix * vec4(vN, 0.0)).xyz);
    vec4 mvPosition = viewMatrix * at;
    vLamp = vec3(0.0);
    gl_Position = projectionMatrix * mvPosition;

}`;Wm=`
uniform float uSide;
uniform vec3 uAhead;
uniform vec3 uMiddle;
float cheek(vec3 at, vec2 spot) {
    if (uSide == 0.0 || spot.y < 1424.0 || spot.y > 1590.0 || abs(spot.x) > 90.0) { return 0.0; }
    // Only the near cheek at first. Close to true profile the far one goes with it, or a strip of it would show past her nose.
    float x = spot.x * sign(uSide), part = abs(uSide) * (x < 0.0 ? smoothstep(0.86, 1.0, abs(uSide)) : 1.0);
    x = abs(x);
    // How far forward the side drawing has the eye, and lower down the corner of the mouth.
    float o = x - 19.4, m = x - 14.0, eye = 70.8 - (o < 0.0 ? 1.6 * o : 0.356 * o + 0.0089 * o * o), mouth = 68.7 - (m < 0.0 ? 0.98 * m : 0.45 * m + 0.0080 * m * m) + 2.0 * max(0.0, 6.0 - x);
    // Above the brows her forehead comes forward again.
    float most = mix(mouth, eye, smoothstep(1438.0, 1462.0, spot.y)) + 1.1 * max(0.0, spot.y - 1516.0), ahead = dot(at - uMiddle, uAhead) / dot(uAhead, uAhead) - 6.0;
    return part * max(0.0, ahead - most) * smoothstep(1424.0, 1431.0, spot.y);
}
/** Her far ear draws in to her head: from below its lobe would show under her jaw like a bump on it. */
float tuck(vec3 at, vec2 spot) {
    return spot.x > 200.0 && spot.y > 1400.0 ? 0.35 * smoothstep(-0.70, -0.80, dot(normalize(at - uMiddle), normalize(cameraPosition - uMiddle))) : 0.0;
}`;fd=(s,e="")=>new yn({uniforms:{uPixel:Si.uPixel,uTurned:td,uSide:Ec,uAhead:Rc,uMiddle:nd,uFace:{value:s}},side:rn,vertexColors:!0,vertexShader:`
#include <common>
#include <skinning_pars_vertex>
${Wm}
uniform float uPixel;
uniform float uTurned;
uniform float uFace;
varying vec4 vPaint;
varying float vShown;
void main() {
    vPaint = color;
    #include <beginnormal_vertex>
    #include <skinbase_vertex>
    #include <skinnormal_vertex>
    #include <begin_vertex>
    #include <skinning_vertex>
    vec4 at = modelMatrix * vec4(transformed, 1.0);
    ${e}
    vec3 n = normalize((modelMatrix * vec4(objectNormal, 0.0)).xyz);
    float far = distance(cameraPosition, at.xyz);
    vShown = 1.0;
    if (uFace > 0.5) {
        // Nose and lips, known by their place on her face in millimetres, have a line only when she is seen from the side: from the front one that comes and
        // goes there reads as dirt. The tip of her nose gets it first, bridge and lips when she is nearly in profile.
        float nose = smoothstep(1420.0, 1425.0, uv.y) * smoothstep(1487.0, 1480.0, uv.y) * smoothstep(20.0, 15.0, abs(uv.x)), tip = smoothstep(17.0, 7.0, abs(uv.y - 1460.0));
        vShown = mix(1.0, smoothstep(mix(0.80, 0.22, tip), mix(1.0, 0.42, tip), uTurned), nose);
        // The middle of the cheek toward the viewer needs none. It is pressed back, and from afar, where the outline is thick, that would come through as a
        // line under her eye. From well to the side the hollow beside her nose is part of it. The edge of her jaw keeps its line.
        float x = uv.x * sign(uSide), above = smoothstep(1410.0, 1413.0, uv.y - 0.6 * x), aside = abs(uSide);
        float hollow = smoothstep(6.0, 8.0, x) * smoothstep(1478.0, 1475.0, uv.y) * smoothstep(0.88, 0.97, aside), middle = smoothstep(13.0, 16.0, x) * smoothstep(1524.0, 1518.0, uv.y) * smoothstep(0.02, 0.15, aside);
        vShown *= 1.0 - smoothstep(66.0, 60.0, x) * above * max(hollow, middle);
        // Where her ear grows out of her head it has none, in front and behind.
        if (uv.x > 200.0 && uv.y > 1400.0) { float across = uv.x - 300.0; vShown *= across > -22.0 ? smoothstep(9.0, 4.0, across) : smoothstep(-53.0, -48.0, across); }
        // The outline goes back with her cheeks, or it would stand out past them.
        at.xyz -= uAhead * cheek(at.xyz, uv);
        at.xyz = mix(at.xyz, uMiddle, tuck(at.xyz, uv));
    }
    at.xyz += n * clamp(far * uPixel * 1.6, 0.0004, 0.006) * vShown;
    gl_Position = projectionMatrix * viewMatrix * at;
}`,fragmentShader:`
varying vec4 vPaint;
varying float vShown;
void main() {
    // The crease by her ear has none (skin open 0.845 to 0.90).
    if (vShown < 0.30 || (vPaint.a > 0.845 / 4.0 && vPaint.a < 0.90 / 4.0)) { discard; }
    float skin = step(vPaint.a, 0.2499);
    vec3 c = mix(vPaint.rgb * 0.06 + vec3(0.0040, 0.0045, 0.0085), vPaint.rgb * vec3(0.16, 0.07, 0.06) + vec3(0.030, 0.012, 0.012), skin);
    gl_FragColor = vec4(c, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
}`}),ob=fd(0),ab=fd(1),lb=fd(0,Cc)});var Lc,Km=St(()=>{Lc={high:{Torso:{count:46921,parts:["skin","top","harness","gloves"],runs:[0,13352,1,8956,2,6249,3,18364]},Legs:{count:114601,parts:["pants","belt","holster","pads","boots"],runs:[0,18657,1,10694,2,1160,3,4442,4,79648]},Coat:{count:64704,parts:["body","collar","sleeves","markings","zip"],runs:[0,24320,1,5596,2,23896,3,9740,4,1152]}},lite:{Torso:{count:11729,parts:["skin","top","harness","gloves"],runs:[0,4949,1,3186,2,1955,3,1639]},Legs:{count:25212,parts:["pants","belt","holster","pads","boots"],runs:[0,10849,1,4474,2,724,3,1454,4,7711]},Coat:{count:18764,parts:["body","collar","sleeves","markings","zip"],runs:[0,9220,1,2456,2,6033,3,925,4,130]}},ultra:{Torso:{count:4421,parts:["skin","top","harness","gloves"],runs:[0,1727,1,1008,2,1077,3,609]},Legs:{count:8013,parts:["pants","belt","holster","pads","boots"],runs:[0,1707,1,2402,2,582,3,808,4,2514]},Coat:{count:5817,parts:["body","collar","sleeves","markings","zip"],runs:[0,3098,1,738,2,1671,3,246,4,64]}}}});function ub(s){let e=s.geometry.index.array,t=Object.keys(Lc).find(o=>Lc[o][s.name].count===e.length/3);if(!t)throw Error("Wardrobe mesh mismatch: "+s.name);let n=Lc[t][s.name],i={},r=0;for(let o=0;o<n.runs.length;o+=2){let a=n.parts[n.runs[o]],c=r+n.runs[o+1]*3;i[a]=Uint32Array.from(e.slice(r,c)),r=c}return i}function Dc(s,e,t){let n=Object.entries(e).filter(([c])=>t(c)).map(([,c])=>c),i=n.reduce((c,l)=>c+l.length,0),r=s.geometry.attributes.position.count>65535?Uint32Array:Uint16Array,o=new r(i),a=0;for(let c of n)o.set(c,a),a+=c.length;s.geometry.setIndex(new Tt(o,1))}function Nc(s,e,t){e.visible=t;let n=s.getObjectByName(e.name+" outline");n&&(n.visible=t)}function pd(s,e,t,n){let i=new hn(n,e.material);return i.name=t,i.frustumCulled=!1,i.position.copy(e.position),i.quaternion.copy(e.quaternion),i.scale.copy(e.scale),e.parent.add(i),i.bind(e.skeleton,e.bindMatrix),fa(i,e.material),Nc(s,i,!1),i}function db(s,e,t){let n=e.geometry.clone(),i=n.attributes.position,r=n.attributes.normal,o=n.attributes.skinIndex,a=n.attributes.skinWeight,c=e.skeleton.bones.findIndex(h=>h.name==="pelvis"),l=new Set(t.body);for(let h of l){let u=i.getY(h);if(u>=1.015)continue;let d=_t.clamp((1.015-u)/.78,0,1),p=1-.24*d;i.setXYZ(h,i.getX(h)*p,1.015+(u-1.015)*.19,i.getZ(h)*p);let g=new I(r.getX(h)/p,r.getY(h)/.19,r.getZ(h)/p).normalize();r.setXYZ(h,g.x,g.y,g.z),u<.97&&(o.setXYZW(h,c,0,0,0),a.setXYZW(h,1,0,0,0))}return pd(s,e,"Coat Jacket",n)}function $m(s,e){let t=Uint8Array.from(atob(s),n=>n.charCodeAt(0));return e==="u16"?new Uint16Array(t.buffer):new Float32Array(t.buffer)}async function Zm(){try{let s=await fetch("./wardrobe.json.gz");if(!s.ok||!s.body)throw Error("Wardrobe download");let e=s.body.pipeThrough(new DecompressionStream("gzip"));return await new Response(e).json()}catch(s){return console.warn("Optional shirt assets unavailable",s),{}}}function jm(s,e={},t){let n=["Torso","Legs","Coat"],i=n.map(F=>s.getObjectByName(F)),[r,o,a]=i,[c,l,h]=i.map(ub),u=db(s,a,h),d={};for(let[F,H]of Object.entries(e)){let z=new sn;for(let[ce,ne]of Object.entries(H.attributes))z.setAttribute(ce,new Tt($m(ne.data,ne.code),ne.size));z.setIndex(new Tt($m(H.indices,"u16"),1)),d[F]=F==="Skirt"?pd(s,o,"Skirt",z):pd(s,r,"Shirt "+F,z)}let p=F=>document.getElementById(F),g=p("outfitPreset"),x=p("outerStyle"),m=p("topStyle"),f=p("bottomStyle"),v=p("coatToggle"),w=["harness","belt","holster","pads","gloves"].map(F=>p(F+"Toggle")),_=["topColor","pantsColor","coatColor"].map(F=>p(F)),E=[...i,u,...Object.values(d)],A=new Map(E.map(F=>[F,new Float32Array(F.geometry.attributes.color.array)])),C=new Float32Array(r.geometry.attributes.uv.array),P=new Set(c.gloves),M=new Set(c.top),S=new Set(l.pants),D=new Set(h.body);for(let F of[h.collar,h.sleeves,h.markings,h.zip])for(let H of F)D.add(H);let k=[null,null,null];function Y(F,H,z){let ce=F.geometry.attributes.color,ne=A.get(F),ae=ce.array;if(ae.set(ne),H){let ze=new Pe(H);for(let qe=0;qe<ne.length;qe+=4){if(z&&!z.has(qe/4)||Math.floor(Math.min(.999,ne[qe+3])*4)!==1)continue;let Ve=Math.max(.24,Math.min(1.15,(ne[qe]+ne[qe+1]+ne[qe+2])/3*.75+.36));ae[qe]=ze.r*Ve,ae[qe+1]=ze.g*Ve,ae[qe+2]=ze.b*Ve}}ce.needsUpdate=!0}function Z(){Y(r,k[0],M),Y(o,k[1],S),Y(a,k[2],D),Y(u,k[2],D);for(let[ce,ne]of Object.entries(d))Y(ne,k[ce==="Skirt"?1:0]);let F=r.geometry.attributes.color,H=r.geometry.attributes.uv,z=new Pe("#fcdccb");for(let ce of P)H.setXY(ce,C[ce*2],C[ce*2+1]),w[4].checked||(F.setXYZW(ce,z.r,z.g,z.b,.125),H.setXY(ce,-1,-1));F.needsUpdate=!0,H.needsUpdate=!0}let K=()=>{let[F,H,z,ce]=w;Dc(r,c,ae=>ae!=="harness"||F.checked),Dc(o,l,ae=>ae==="pants"||ae==="boots"||ae==="belt"&&H.checked||ae==="holster"&&z.checked||ae==="pads"&&ce.checked);let ne=v.checked?x.value:"none";Nc(s,a,ne==="long"),Nc(s,u,ne==="jacket"||ne==="vest"),ne==="vest"?Dc(u,h,ae=>ae==="body"||ae==="collar"):Dc(u,h,()=>!0);for(let[ae,ze]of Object.entries(d))Nc(s,ze,ae==="Skirt"?f.value==="skirt":m.value===ae);for(let ae of E)ae.updateMatrixWorld(!0);Z()};if(g.onchange=()=>{if(g.value==="original"){k.fill(null),_.forEach((H,z)=>H.value=["#3e424e","#454c60","#e6e6e9"][z]),Z();return}let F=hb[g.value];F&&([F.top,F.legs,F.coat].forEach((H,z)=>{k[z]=H,_[z].value=H}),Z())},_.forEach((F,H)=>F.oninput=()=>{g.value="custom",k[H]=F.value,Z()}),v.onchange=()=>{v.checked&&x.value==="none"&&(x.value="long"),K()},x.onchange=()=>{v.checked=x.value!=="none",K()},m.onchange=()=>{m.value!=="base"&&(w[0].checked=!1),K()},f.onchange=()=>{let F=f.value==="utility";for(let H of w.slice(1,4))H.checked=F;K()},w.forEach(F=>F.onchange=K),!d.Skirt){let F=Array.from(f.options).find(H=>H.value==="skirt");F&&(F.disabled=!0)}if(!d.Tee||!d.LongSleeve)for(let F of Array.from(m.options))F.value!=="base"&&(F.disabled=!0);return p("wardrobeReset").onclick=()=>{g.value="original",g.onchange?.(new Event("change")),m.value="base",x.value="long",f.value="utility",v.checked=!0,w.forEach(F=>F.checked=!0),K()},K(),{groups:{Torso:c,Legs:l,Coat:h},jacket:u,shirts:d}}var hb,Jm=St(()=>{dn();Pc();Km();hb={navy:{top:"#415779",legs:"#24334a",coat:"#6889b3"},olive:{top:"#48584e",legs:"#333d32",coat:"#7f9269"},ivory:{top:"#dfd3c1",legs:"#b7a99c",coat:"#e5d9c7"},black:{top:"#282c36",legs:"#242733",coat:"#424856"}}});function fb(s,e,t,n){let i=Math.abs(e),r=e>=0?0:1;if(s==="Torso"){let o=to(i,.006,.033,.092,.139)*to(t,1.183,1.233,1.285,1.344)*pa(.013,.085,n);if(o>.008)return{id:r,w:o}}if(s==="Legs"||s==="Coat"){let o=to(i,.011,.058,.115,.178)*to(t,.772,.835,.906,.977)*(1-pa(-.085,-.018,n))*(s==="Coat"?.55:1);if(o>.008)return{id:2+r,w:o}}if(s==="Coat"){let o=to(i,.028,.06,.12,.17)*to(t,1.18,1.235,1.29,1.35)*pa(.015,.075,n)*.5;if(o>.008)return{id:r,w:o}}}var ri,pa,to,Uc,Fc,Qm=St(()=>{dn();ri=(s,e,t)=>Math.min(t,Math.max(e,s)),pa=(s,e,t)=>{let n=ri((t-s)/(e-s),0,1);return n*n*(3-2*n)},to=(s,e,t,n,i)=>pa(e,t,s)*(1-pa(n,i,s)),Uc=[new I,new I,new I,new I];Fc=class{anchors=[];patches=[];offsets=Uc.map(e=>e.clone());lastOffsets=Uc.map(e=>e.clone());clothOffsets=Uc.map(e=>e.clone());lastClothOffsets=Uc.map(e=>e.clone());settings={chest:1,hips:1,firmness:.6,damping:.37,cloth:1};needsApply=!1;constructor(e){e.updateMatrixWorld(!0);for(let[t,n,i,r,o]of[["spine_03",.051,1.258,.07,!1],["spine_03",-.051,1.258,.07,!1],["pelvis",.08,.882,-.057,!0],["pelvis",-.08,.882,-.057,!0]]){let a=e.getObjectByName(t);if(!a)throw Error("Missing body spring bone: "+t);let c=a.worldToLocal(new I(n,i,r));this.anchors.push({bone:a,local:c,previous:new I,velocity:new I,acceleration:new I,position:new I,speed:new I,point:new I,prior:new I,ready:!1,hip:o})}e.traverse(t=>{if(!(t instanceof hn)||!["Torso","Legs","Coat"].includes(t.name)&&!t.name.startsWith("Coat ")&&!t.name.startsWith("Shirt "))return;let n=t.geometry.getAttribute("position"),i=n.array,r=[],o=[],a=[],c=[];for(let l=0;l<i.length;l+=3){let h=fb(t.name.startsWith("Coat")?"Coat":t.name.startsWith("Shirt")?"Torso":t.name,i[l],i[l+1],i[l+2]);h&&(r.push(l),o.push(h.w),a.push(h.id),c.push(i[l],i[l+1],i[l+2]))}r.length&&(n.setUsage(gu),this.patches.push({cloth:t.name.startsWith("Coat")||t.name.startsWith("Shirt"),attribute:n,index:Uint32Array.from(r),weight:Float32Array.from(o),area:Uint8Array.from(a),base:Float32Array.from(c),first:r[0],last:r[r.length-1]+3,fullUpdate:!1}))})}touch(e,t,n=1){for(let i of this.anchors){let r=i.local.clone().applyMatrix4(i.bone.matrixWorld),o=Math.max(0,1-r.distanceTo(e)/.22),a=i.hip?this.settings.hips:this.settings.chest;if(o<=0||a<=0)continue;let c=t.clone().multiplyScalar(.42*o*o*a*n);i.speed.add(c).clampLength(0,.85),this.needsApply=!0}}setSettings(e){Object.assign(this.settings,e),this.needsApply=!0}refreshBase(){for(let e of this.patches){let t=e.attribute.array;for(let n=0;n<e.index.length;n++){let i=e.index[n],r=n*3;e.base[r]=t[i],e.base[r+1]=t[i+1],e.base[r+2]=t[i+2]}e.attribute.clearUpdateRanges(),e.fullUpdate=!0}this.anchors.forEach(e=>{e.ready=!1,e.position.set(0,0,0),e.speed.set(0,0,0),e.acceleration.set(0,0,0),e.velocity.set(0,0,0)});for(let e of[this.lastOffsets,this.offsets,this.clothOffsets,this.lastClothOffsets])e.forEach(t=>t.set(0,0,0));this.needsApply=!0}update(e){if(!Number.isFinite(e)||e<=0)return;let t=ri(e,1/240,.16),n=Math.max(1,Math.ceil(t*120)),i=t/n,r=this.needsApply;this.needsApply=!1;for(let o=0;o<this.anchors.length;o++){let a=this.anchors[o],c=a.hip?this.settings.hips:this.settings.chest;a.point.copy(a.local).applyMatrix4(a.bone.matrixWorld),a.ready||(a.previous.copy(a.point),a.velocity.set(0,0,0),a.ready=!0);let l=a.prior.copy(a.point).sub(a.previous).multiplyScalar(1/t),h=ri((l.x-a.velocity.x)/t,-32,32),u=ri((l.y-a.velocity.y)/t,-38,38),d=ri((l.z-a.velocity.z)/t,-32,32),p=1-Math.exp(-20*t);a.acceleration.x+=(h-a.acceleration.x)*p,a.acceleration.y+=(u-a.acceleration.y)*p,a.acceleration.z+=(d-a.acceleration.z)*p,a.previous.copy(a.point),a.velocity.copy(l);let g=(a.hip?22:18)+ri(this.settings.firmness,0,1)*16,x=2*g*(.3+.6*ri(this.settings.damping,0,1)+(a.hip?.04:0)),m=g*g,f=-a.acceleration.x*(a.hip?48e-5:5e-4)*c,v=-a.acceleration.y*(a.hip?67e-5:86e-5)*c,w=-a.acceleration.z*(a.hip?4e-4:47e-5)*c,_=(a.hip?.019:.024)*c;for(let M=0;M<n;M++)a.speed.x+=(m*(f-a.position.x)-x*a.speed.x)*i,a.speed.y+=(m*(v-a.position.y)-x*a.speed.y)*i,a.speed.z+=(m*(w-a.position.z)-x*a.speed.z)*i,a.position.x=ri(a.position.x+a.speed.x*i,-_,_),a.position.y=ri(a.position.y+a.speed.y*i,-_,_),a.position.z=ri(a.position.z+a.speed.z*i,-_,_);let E=this.offsets[o];E.copy(a.position),(c===0||E.lengthSq()<1e-10)&&E.set(0,0,0),(E.distanceToSquared(this.lastOffsets[o])>64e-10||!E.lengthSq()&&this.lastOffsets[o].lengthSq()>0)&&(r=!0);let A=this.clothOffsets[o],C=ri(this.settings.cloth,0,1.6),P=1-Math.exp(-(a.hip?14:18)*t);A.set(A.x+(E.x*C-A.x)*P,A.y+(E.y*C-A.y)*P,A.z+(E.z*C-A.z)*P),(c===0||C===0||A.lengthSq()<1e-10)&&A.set(0,0,0),(A.distanceToSquared(this.lastClothOffsets[o])>64e-10||!A.lengthSq()&&this.lastClothOffsets[o].lengthSq()>0)&&(r=!0)}if(r){for(let o of this.patches){let a=o.attribute.array;for(let c=0;c<o.index.length;c++){let l=o.index[c],h=c*3,u=(o.cloth?this.clothOffsets:this.offsets)[o.area[c]],d=o.weight[c];a[l]=o.base[h]+u.x*d,a[l+1]=o.base[h+1]+u.y*d,a[l+2]=o.base[h+2]+u.z*d}o.fullUpdate?(o.attribute.clearUpdateRanges(),o.fullUpdate=!1):(o.attribute.clearUpdateRanges(),o.attribute.addUpdateRange(o.first,o.last-o.first)),o.attribute.needsUpdate=!0}this.offsets.forEach((o,a)=>this.lastOffsets[a].copy(o)),this.clothOffsets.forEach((o,a)=>this.lastClothOffsets[a].copy(o))}}diagnostics(){return{vertices:this.patches.reduce((e,t)=>e+t.index.length,0),regions:this.offsets.map(e=>e.toArray()),cloth:this.clothOffsets.map(e=>e.toArray()),parts:this.patches.map(e=>e.index.length)}}}});function ma(s,e,t,n,i){let r=0;for(let o of t){let[a,c,l,h,u,d,p,g]=o;if(s<a-n||s>c+n)continue;let x=Qt((s-a)/(c-a))*2-1,m=Math.pow(Math.abs(x),1.8),f=ct(h,x<0?l:u,m)+5*e0(s),v=ct(p,x<0?d:g,m)-5*e0(s+.31);r=Math.max(r,En(s,a,c,n)*En(e,v,f,i))}return r}function md(s,e,t,n){let i=0;for(let[r,o,a,c,l]of t){let h=(e-o)/(c-o);if(h<=0||h>=1)continue;let u=ct(r,a,h),d=2*h*(1-h)*l;i=Math.max(i,En(s,u-d,u+d,n))}return i}function pb(){if(!Oc){Oc=[],xd=[];for(let s=0;s<3;s++){let e=new Float32Array($i*gd),t=new Float32Array(e.length),n=s===0?1.85:s===1?.8:1;for(let i=0;i<gd;i++){let r=1020+i;for(let o=0;o<$i;o++){let a=(o/($i-1)*2-1)*n,c=2*n/($i-1)*1.5,l=1.8,h=0,u=0;if(s===0){h=r>1580?ma(a,r,rd,c,l):r>1490?.5*ma(a,r,od,c,l):r>1225&&r<1335?.45*ma(a,r,ad,c,l):0,u=md(a,r,hd,c);let d=1436+(a>.007?(a-.007)*309.9:(.007-a)*225.8)-26*Math.max(0,.25-Math.abs(a-.007))*Math.abs(a-.007)*16,p=r>1450?ct(.229,.252,Qt((r-1450)/50.5)):r>1393.9?ct(.172,.229,(r-1393.9)/56.1):r>1365.9?ct(.106,.172,(r-1365.9)/28):ct(0,.106,Qt((r-1309.8)/56.1)),g=r>1450?ct(-.264,-.275,Qt((r-1450)/40.1)):r>1418?ct(-.253,-.264,(r-1418)/32):r>1385.9?ct(-.205,-.253,(r-1385.9)/32.1):ct(-.059,-.205,Qt((r-1333.9)/52));u=Math.max(u,En(a,g,p,c)*En(r,1310,d,l)*Xe(1372,1418,r+60*Math.abs(a))*1.12)}else s===1?(h=ma(a,r,ld,c,l),u=md(a,r,ud,c),u=Math.max(u,1.1*En(Math.abs(a),.145+.0676*Math.sqrt(Math.max(0,1671-r))+.012*Math.max(0,r-1671),.192+.025*Xe(1620,1650,r)+.0591*Math.sqrt(Math.max(0,1675-r)),c))):h=Math.max(ma(a,r,cd,c,l),.75*md(a,r,dd,c));e[i*$i+o]=h,t[i*$i+o]=u}}Oc.push(e),xd.push(t)}}}function n0(){pb()}function t0(s,e,t,n){let i=e===0?1.85:e===1?.8:1;return s[Qt(Math.round(n-1020),0,gd-1)*$i+Qt(Math.round((t/i+1)*.5*($i-1)),0,$i-1)]}function i0(s,e,t,n,i,r,o,a,c){let l=Math.floor(e/10),h=e-l*10-5,u=t*1e3,d=n*50,p=i*2e3,g=r*50,x=(1-Math.abs(d))*p,m=En(x,-1,.95*Xe(0,.15,g),Math.max(.75,p*.035))*Xe(0,.04,g),f=0,v=0,w=0,_=.0385,E=.049,A=ct(.118,.1215,Xe(1520,1260,u)),C=.005,P=.006,M=.016;if(l<3&&(l!==2||h<1.5)){let Z=l===2?d:h;if(f=t0(Oc[l],l,Z,u-c),v=t0(xd[l],l,Z,u),l===0){let K=1-Math.pow(Qt((g+.2)/1.02),4.5);v=Math.max(v,.92*En(Math.abs(d-.16*Math.sign(h)*(Math.abs(h)>=.1?1:0)*Xe(-.2,.3,g))*p,K*p,1e4,Math.max(.75,p*.035))),f*=1-.8*v}l===1&&(m*=Math.abs(h)<=.72?1:0,v=Math.max(v,.8*Xe(0,.04,g)*En((1-d*Math.sign(h))*p,-1,3*Xe(-.02,.25,g)*Xe(1,.4,g),Math.max(.75,p*.035))),f*=1-Qt(v)),l===2&&(m=d<0?En(x,-1,1,.9)*Xe(.02,.05,g):En(x,-1,1,.9)*Math.max(En(u,1683,1697,2)*Xe(1682,1689,u),Xe(.1,.17,g)),v=Math.max(v,.8*(d>=0?1:0)*Xe(1505,1495,u)*En(x,-1,2.6*Xe(1500,1420,u)*Xe(1240,1300,u),.9)),f*=1-Qt(v))}else if([3,6,8].includes(l))_=.0205*.85,E=.0275*.85,A=.074*.85,m=0;else if(l>3.5&&!(l===7&&h>1.5)){let Z=Xe(1440,1490,u),K=l===7?Xe(1452,1470,u):Xe(1510,1535,u);_=ct(ct(.05,.03,Z),.0205,K),E=ct(ct(.123,.061,Z),.0275,K),A=ct(ct(.47,.205,Z),.074,K);let F=h*6,H=Math.floor(F),z=Bc(Math.sin(H*57.3)*311.7);w=.85*En(Bc(F),.5,.5+.055*Xe(0,40,u-1100-160*z)*(z>=.45?1:0),.018),C=.01,P=.022,M=.085}let S=Qt(Math.max(m,w)),D=Qt(v),k=Qt(f);_=ct(ct(ct(_,.0205,D),.088,k),C,S),E=ct(ct(ct(E,.0275,D),.105,k),P,S),A=ct(ct(ct(A,.074,D),.23,k),M,S);let Y=Xe(.6,.8,1-a);s[0]=_*(.94+.06*o)-.006*Y,s[1]=E*(.94+.06*o)-.007*Y,s[2]=A*(.94+.06*o)-.01*Y}function s0(s,e,t,n,i,r,o){let a=Math.floor(e+.5),c=(e-a)*1e3,l=t*1e3,h=Math.abs(c);if(e<-.5){s[0]=n,s[1]=i,s[2]=r;return}let u=(d,p,g,x,m,f,v)=>{let w=m-d,_=f-p,E=Qt(((c-d)*w+(l-p)*_)/(w*w+_*_)),A=g-(d+m)/2,C=x-(p+f)/2,P=(A*w+C*_)/(w*w+_*_),M=Math.hypot(c-d-w*E-(A-w*P)*4*E*(1-E),l-p-_*E-(C-_*P)*4*E*(1-E));return Qt(.5+(v*.5*Math.sqrt(4*E*(1-E))-M)/1.7)};if(a<2){let d=1375+5*Xe(0,12,h)+7*Xe(10,26,h)+5*Xe(24,66,h),p=1252+8*Math.exp(-Math.pow((h-45)/26,2))-10*Xe(70,98,h),g=Math.max(Xe(d-2,d+2,l),Xe(p+2,p-2,l));a===0&&(g=Math.max(g,.7*Xe(0,2,Math.min(1321.5-l,l-1310-.55*h)),.7*u(-38,1264.5,-2,1262.2,32,1262,6)));let x=a===0?Math.max(u(0,1224,20,1214.5,43,1209,1.5),u(-104,1224,-6,1200,106,1226,1.7)):0,m=ct(.45,1.07,o*(1-Qt(g)))*(1-.72*x);s[0]=n*m,s[1]=i*m,s[2]=r*m*1.025;return}if(a===2&&h<150){let d=0,p=0;l<1200&&h<130&&(d=.42*u(-1.2,1087,-1.4,1074,-1.2,1063,4.6),p=u(-1.2,1088.5,1.3,1074,-1.4,1061.5,1.7),d=Math.max(d,.2*Xe(1167,1161,l)*Xe(1151,1163,l)),d=Math.max(d,.14*Xe(3,0,Math.abs(c+1+.8*Math.sin(l*.05)))*Xe(1134,1158,l))),s[0]=ct(n*(1-.08*d),.12,p*.9),s[1]=ct(i*(1-.4*d),.04,p*.9),s[2]=ct(r*(1-.45*d),.034,p*.9);return}s[0]=n,s[1]=i,s[2]=r}var Qt,Xe,ct,En,Bc,e0,$i,gd,Oc,xd,r0=St(()=>{Ic();Qt=(s,e=0,t=1)=>Math.max(e,Math.min(t,s)),Xe=(s,e,t)=>{let n=Qt((t-s)/(e-s));return n*n*(3-2*n)},ct=(s,e,t)=>s+(e-s)*t,En=(s,e,t,n)=>Qt((Math.min(s+n/2,t)-Math.max(s-n/2,e))/n),Bc=s=>s-Math.floor(s),e0=s=>{let e=s*14+.4*Math.sin(s*37),t=Bc(Math.sin(Math.floor(e)*91.7)*437.5);return t*t*Math.max(0,1-Math.abs(Bc(e)-.5)*3.4)};$i=400,gd=680});function o0(s,e){let t=new Image;t.onload=()=>{let n=document.createElement("canvas");n.width=t.naturalWidth,n.height=t.naturalHeight;let i=n.getContext("2d",{willReadFrequently:!0});i.drawImage(t,0,0),e({data:i.getImageData(0,0,n.width,n.height).data,w:n.width,h:n.height})},t.src=globalThis.__PILOT_ASSETS?.[s]||s}var kc,mb,gb,yd,_d,je,Qs,ps,vd,zc,a0=St(()=>{dn();r0();kc=(s,e,t)=>Math.max(e,Math.min(t,s)),mb=s=>Math.round(255*kc(s<=.0031308?12.92*s:1.055*Math.pow(s,1/2.4)-.055,0,1)),gb=Array.from({length:2049},(s,e)=>mb(e/2048)),yd=s=>gb[kc(Math.round(s*2048),0,2048)],_d=Array.from({length:256},(s,e)=>{let t=e/255;return t<=.04045?t/12.92:Math.pow((t+.055)/1.055,2.4)}),je=(s,e,t)=>s+(e-s)*t;Qs=s=>(s+80)*3.2,ps=s=>(1540-s)*3.2,vd=class{canvas=document.createElement("canvas");ctx;pixels;last="";constructor(){this.canvas.width=512,this.canvas.height=400,this.ctx=this.canvas.getContext("2d",{willReadFrequently:!0}),this.pixels=new Uint8ClampedArray(512*400*4)}update(e){let t=e.uniforms.uClosed.value,n=e.mood,i=e.uniforms.uSlant.value,r=e.uniforms.uSide.value,o=[Math.round(t*18),Math.round(n*8),Math.round(i.x*4),Math.round(i.y*4),Math.round(r*5)].join(":");if(o===this.last)return;this.last=o;let a=this.ctx,c=e.uniforms.uCurve.value;a.clearRect(0,0,512,400);let l=(h,u,d,p=0,g=0,x=!1)=>{a.beginPath();for(let m=0;m<u;m++){let f=c[h+m],v=Qs(d*(f.x+p)),w=ps(f.y+g);m===0?a.moveTo(v,w):a.lineTo(v,w)}x&&a.closePath()};for(let h of[-1,1]){if(l(0,32,h,36.8,1489.2,!0),t<.92){a.save(),a.clip(),a.fillStyle="#fbfdff",a.fillRect(0,0,512,400),a.fillStyle="#b9b8c8",a.fillRect(0,0,512,ps(1490.6+4.4*Math.max(0,h*r)));let u=Qs(h*36.8+i.x*3.3),d=ps(1490.6+i.y*1.6),p=10.4*3.2*(1-.37*Math.abs(r)),g=13.1*3.2;a.beginPath(),a.ellipse(u,d,p,g,0,0,Math.PI*2);let x=a.createLinearGradient(u,d-g,u,d+g);x.addColorStop(0,"#303f8c"),x.addColorStop(.44,"#43549f"),x.addColorStop(.48,"#628fe2"),x.addColorStop(.66,"#628fe2"),x.addColorStop(.7,"#8cc6f5"),x.addColorStop(1,"#b4e2fd"),a.fillStyle=x,a.fill(),a.lineWidth=3,a.strokeStyle="#1f2c59",a.stroke(),a.fillStyle="#1a1f3c",a.beginPath(),a.ellipse(u,d+6.4,2.8*3.2,3.6*3.2,0,0,Math.PI*2),a.fill(),a.fillStyle="#c2ebff";for(let m of[-1,1])a.beginPath(),a.ellipse(u+m*5.3*3.2,d+18,5.4,3.2,0,0,Math.PI*2),a.fill();a.fillStyle="#fff",a.beginPath(),a.ellipse(u-6.3*3.2+i.x*6,d-2.2*3.2-i.y*6,7.2,5.9,0,0,Math.PI*2),a.fill(),a.fillStyle="#e8f6ff",a.beginPath(),a.ellipse(u+5.6*3.2,d+5.2*3.2,3.6,3.6,0,0,Math.PI*2),a.fill(),a.restore(),l(16,16,h,36.8,1489.2),a.strokeStyle="#7d5254",a.lineWidth=2.6,a.stroke()}l(32,43,h,36.8,1489.2,!0),a.fillStyle="#251b24",a.fill();for(let u=0;u<3;u++)l(75+u*5,5,h,36.8,1489.2),a.lineWidth=3.5,a.strokeStyle="#221921",a.lineCap="round",a.stroke();if(t<.8){a.strokeStyle="#2c1d1b",a.lineWidth=2.7;for(let[u,d,p,g]of[[8.8,-10.8,10,-12.5],[11.7,-9.4,13.5,-10.8],[14.7,-6.9,16.3,-7.9]])a.beginPath(),a.moveTo(Qs(h*(36.8+u)),ps(1489.2+d)),a.lineTo(Qs(h*(36.8+p)),ps(1489.2+g)),a.stroke();l(90,8,h,36.8,1489.2),a.strokeStyle="#5d413a",a.lineWidth=2.1,a.stroke()}l(98,12,h),a.lineWidth=5,a.strokeStyle="#322127",a.lineCap="round",a.stroke(),l(110,8,h),a.lineWidth=2.8,a.strokeStyle="#825854",a.lineCap="round",a.stroke()}l(118,8,1,0,0,!0),a.fillStyle="#efbfb8",a.fill(),a.beginPath(),a.moveTo(Qs(-1.4),ps(1457.7)),a.lineTo(Qs(-.2),ps(1455)),a.strokeStyle="#9b6863",a.lineWidth=2.4,a.stroke(),this.pixels=a.getImageData(0,0,512,400).data}},zc=class{constructor(e,t=!1,n=!1){this.lite=t;this.ultra=n;n0(),this.canvas.setAttribute("aria-label","\uC18C\uD504\uD2B8\uC6E8\uC5B4 3D \uCE90\uB9AD\uD130 \uBDF0\uC5B4"),this.canvas.tabIndex=0,e.appendChild(this.canvas),this.ctx=this.canvas.getContext("2d",{alpha:!0}),o0(this.ultra?"assets/textures/coat-mobile.png":"assets/textures/coat.png",i=>this.coat=i),o0(this.ultra?"assets/textures/legs-mobile.png":"assets/textures/legs.png",i=>this.legs=i)}lite;ultra;canvas=document.createElement("canvas");ctx;w=0;h=0;faceArt=new vd;coat;legs;meshes=[];frame=0;last=0;pixel;depth;surface;post;cssW=0;cssH=0;rasterScale=1;renderAverage=30;slowFrames=0;resizePending=!1;setSize(e,t){this.cssW=e,this.cssH=t;let n=(this.ultra?Math.min(1.2,760/e,760/t,Math.sqrt(33e4/(e*t))):this.lite?Math.min(1.4,900/e,900/t,Math.sqrt(48e4/(e*t))):Math.min(1.25,900/e,820/t))*this.rasterScale;this.w=Math.round(e*n),this.h=Math.round(t*n),this.canvas.width=this.w,this.canvas.height=this.h,this.pixel=this.ctx.createImageData(this.w,this.h),this.depth=new Float32Array(this.w*this.h),this.surface=new Uint8Array(this.w*this.h),this.post=new Uint8ClampedArray(this.pixel.data.length)}setModel(e){this.meshes=[],e.traverse(t=>{if(!(t instanceof hn)||t.name.includes("outline"))return;let n=t.geometry.attributes,i=n.position.count;this.meshes.push({mesh:t,p:n.position.array,n:n.normal.array,uv:n.uv.array,col:n.color.array,weights:n.skinWeight.array,joints:n.skinIndex.array,indices:t.geometry.index.array,xyq:new Float32Array(i*3),rgb:new Float32Array(i*3),light:new Float32Array(i*3),kind:t.name==="Face"?1:t.name==="Hair"?2:t.name.startsWith("Coat")?3:t.name==="Legs"||t.name==="Skirt"?4:0,id:this.meshes.length+1,world:new Float32Array(t.skeleton.bones.length*16)})})}render(e,t,n,i){if(!this.w||i-this.last<(this.ultra?29:this.lite?45:65))return;this.last=i,this.resizePending&&(this.resizePending=!1,this.setSize(this.cssW,this.cssH));let r=performance.now(),{w:o,h:a,depth:c,surface:l,pixel:h}=this,u=h.data;u.fill(0),c.fill(-1/0),l.fill(0),this.faceArt.update(t);let d=new We().multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p=new We,g=new We,x=n==="sunset"?[1,.89,.95]:n==="day"?[1,1,1]:[.93,.96,1.03],m=e.position,f=t.uniforms.uAhead.value,v=t.uniforms.uMiddle.value,w=t.uniforms.uSide.value,_=f.lengthSq(),E=Math.sqrt(_),A=d.elements,C=[0,0,0];for(let K of this.meshes){let F=K.mesh;if(!F.visible)continue;let H=F.skeleton;g.multiplyMatrices(F.matrixWorld,F.bindMatrixInverse);for(let le=0;le<H.bones.length;le++)p.copy(g).multiply(H.bones[le].matrixWorld).multiply(H.boneInverses[le]).multiply(F.bindMatrix),K.world.set(p.elements,le*16);let{p:z,n:ce,uv:ne,col:ae,weights:ze,joints:qe,xyq:Ve,rgb:X,world:L,kind:V}=K,Q=K.light;for(let le=0,R=0,_e=0;le<z.length;le+=3,R+=4,_e+=2){let me=0,ve=0,fe=0,Be=0,ye=0,Le=0,tt=0,Ze=0,T=0,y=z[le],O=z[le+1],G=z[le+2],j=ce[le],$=ce[le+1],we=ce[le+2];for(let ht=0;ht<4;ht++){let ot=ze[R+ht];if(ot<1e-4)continue;let Ge=qe[R+ht]*16;tt+=ot*(L[Ge]*y+L[Ge+4]*O+L[Ge+8]*G+L[Ge+12]),Ze+=ot*(L[Ge+1]*y+L[Ge+5]*O+L[Ge+9]*G+L[Ge+13]),T+=ot*(L[Ge+2]*y+L[Ge+6]*O+L[Ge+10]*G+L[Ge+14]),Be+=ot*(L[Ge]*j+L[Ge+4]*$+L[Ge+8]*we),ye+=ot*(L[Ge+1]*j+L[Ge+5]*$+L[Ge+9]*we),Le+=ot*(L[Ge+2]*j+L[Ge+6]*$+L[Ge+10]*we)}if(V===1&&w!==0&&_>0){let ht=ne[_e],ot=ne[_e+1];if(ot>=1424&&ot<=1590&&Math.abs(ht)<=90){let Ge=ht*Math.sign(w),Et=Math.abs(w)*(Ge<0?Xe(.86,1,Math.abs(w)):1);Ge=Math.abs(Ge);let bt=Ge-19.4,pt=Ge-14,Nt=70.8-(bt<0?1.6*bt:.356*bt+.0089*bt*bt),Bt=68.7-(pt<0?.98*pt:.45*pt+.008*pt*pt)+2*Math.max(0,6-Ge),Rt=je(Bt,Nt,Xe(1438,1462,ot))+1.1*Math.max(0,ot-1516),_n=((tt-v.x)*f.x+(Ze-v.y)*f.y+(T-v.z)*f.z)/_-6,an=Et*Math.max(0,_n-Rt)*Xe(1424,1431,ot);tt-=f.x*an,Ze-=f.y*an,T-=f.z*an}}else if(V===2&&_>0){let ht=Math.floor(ae[R+3]),ot=Math.max(0,w*(ht%2*2-1)),Ge=Math.floor(ht*.5);if(ot){let Et=Math.hypot(m.x-tt,m.y-Ze,m.z-T)||1,bt=(m.x-tt)/Et*E,pt=(m.y-Ze)/Et*E,Nt=(m.z-T)/Et*E,Bt=(Math.floor(ne[_e]/10)%5>=2?1:0)*Xe(1.645,1.57,ne[_e+1]),Rt=Bt*Xe(0,-.22,(bt*f.x+pt*f.y+Nt*f.z)/_),_n=Math.floor(Ge/512),an=Ge%512/8,b=Math.sign(w);tt+=ot*(je(f.z*b,bt,Rt)*_n-f.x*an),Ze+=ot*(pt*Rt*_n-f.y*an),T+=ot*(je(-f.x*b,Nt,Rt)*_n-f.z*an)}}me=A[0]*tt+A[4]*Ze+A[8]*T+A[12],ve=A[1]*tt+A[5]*Ze+A[9]*T+A[13],fe=A[3]*tt+A[7]*Ze+A[11]*T+A[15];let se=1/fe;Ve[le]=(me*se*.5+.5)*o,Ve[le+1]=(.5-ve*se*.5)*a,Ve[le+2]=se;let Se=Math.hypot(Be,ye,Le)||1;Be/=Se,ye/=Se,Le/=Se;let Te=m.x-tt,ie=m.y-Ze,ge=m.z-T,Ie=Math.hypot(Te,ie,ge)||1,Ee=Te/Ie,pe=ie/Ie,Ue=ge/Ie,N=Math.max(0,Be*Ee+ye*pe+Le*Ue),re=(.34*Be+.86*ye+.46*Le)/1.031,oe=ae[R],xe=ae[R+1],ee=ae[R+2],J=ae[R+3],Re=kc(J,0,.999)*4,De=Math.floor(Re),Je=Re-De,rt=De===0,Ht=De===1,en=De===2,ui=re*.5+.5+(Je-.5)*(Ht?.45:.9),fn=Xe(.5,.08,Je),Yt=Xe(Ht?.495:.47,Ht?.525:.57,ui)*(1-(Ht?.75:0)*fn);rt&&Je>=.76&&(Yt=Math.max(Yt,.92));let pn=Xe(.3,.1,.2126*oe+.7152*xe+.0722*ee),Pi=Xe(.6,.8,1-N);if(Q[le]=Yt,Q[le+1]=N,Q[le+2]=kc(pe,-.6,.8)*16,V===1){let ht=Xe(.79,.77,Je);oe=oe*1.24*je(1,.8,ht),xe=xe*1.22*je(.985,.65,ht),ee=ee*1.24*je(.97,.65,ht)}else if(V!==2)if(V===3){let ht=Math.hypot(Ee,.3,Ue)||1,ot=.34*.8+Ee/ht,Ge=.86*.8+.3/ht,Et=.46*.8+Ue/ht,bt=Math.hypot(ot,Ge,Et)||1,pt=Xe(.605,.63,(Be*ot+ye*Ge+Le*Et)/bt*.5+.5);(ne[_e+1]<-2||ne[_e]>=.507&&ne[_e+1]>=.187&&ne[_e+1]<=.3047)&&(pt=0),Q[le]=pt,oe*=je(.655,1,pt),xe*=je(.662,.985,pt),ee*=je(.75,.97,pt)}else{let ht=Ht?je(.64,.5,pn):en?.52:.93,ot=Ht?je(.62,.5,pn):en?.52:.76,Ge=Ht?je(.78,.62,pn):en?.64:.73;(V!==0||Math.floor(ne[_e]+.5)>=2||ne[_e]<-.5)&&(oe*=je(ht,1,Yt),xe*=je(ot,.985,Yt),ee*=je(Ge,.97,Yt),rt&&(oe*=1.14,xe*=1.17,ee*=1.19)),(en||Ht)&&(oe+=Pi*(oe*(.1+.3*Yt)+.02*pn),xe+=Pi*(xe*(.1+.3*Yt)+.024*pn),ee+=Pi*(ee*(.1+.3*Yt)+.036*pn))}X[le]=oe,X[le+1]=xe,X[le+2]=ee}let he=K.mesh.geometry.index.array,te=this.faceArt.pixels,de=V===3?this.coat:V===4?this.legs:void 0;for(let le=0;le<he.length;le+=3){let R=he[le],_e=he[le+1],me=he[le+2],ve=R*3,fe=_e*3,Be=me*3,ye=Ve[ve],Le=Ve[ve+1],tt=Ve[fe],Ze=Ve[fe+1],T=Ve[Be],y=Ve[Be+1],O=Ve[ve+2],G=Ve[fe+2],j=Ve[Be+2];if(O<=0||G<=0||j<=0||!Number.isFinite(ye+tt+T+Le+Ze+y))continue;let $=tt-ye,we=Ze-Le,se=T-ye,Se=y-Le,Te=$*Se-we*se;if(Math.abs(Te)<.025)continue;let ie=Math.max(0,Math.ceil(Math.min(ye,tt,T)-.5)),ge=Math.min(o-1,Math.floor(Math.max(ye,tt,T)-.5)),Ie=Math.max(0,Math.ceil(Math.min(Le,Ze,y)-.5)),Ee=Math.min(a-1,Math.floor(Math.max(Le,Ze,y)-.5));if(ie>ge||Ie>Ee)continue;let pe=1/Te,Ue=Se*pe,N=-se*pe,re=-we*pe,oe=$*pe,xe=R*2,ee=_e*2,J=me*2,Re=ne[xe],De=ne[ee],Je=ne[J],rt=ne[xe+1],Ht=ne[ee+1],en=ne[J+1];for(let ui=Ie;ui<=Ee;ui++){let fn=(ie+.5-ye)*Ue+(ui+.5-Le)*N,Yt=(ie+.5-ye)*re+(ui+.5-Le)*oe,pn=ui*o+ie;for(let Pi=ie;Pi<=ge;Pi++,pn++,fn+=Ue,Yt+=re){let ht=1-fn-Yt;if(ht<-.002||fn<-.002||Yt<-.002)continue;let ot=O*ht+G*fn+j*Yt;if(ot<=c[pn])continue;c[pn]=ot,l[pn]=K.id;let Ge=pn*4,Et=ht*O/ot,bt=fn*G/ot,pt=Yt*j/ot,Nt=X[ve]*Et+X[fe]*bt+X[Be]*pt,Bt=X[ve+1]*Et+X[fe+1]*bt+X[Be+1]*pt,Rt=X[ve+2]*Et+X[fe+2]*bt+X[Be+2]*pt,_n=Re*Et+De*bt+Je*pt,an=rt*Et+Ht*bt+en*pt,b=Q[ve]*Et+Q[fe]*bt+Q[Be]*pt;if(V===2){let U=R*4,W=_e*4,q=me*4;i0(C,_n,an,ae[U]*Et+ae[W]*bt+ae[q]*pt,ae[U+1]*Et+ae[W+1]*bt+ae[q+1]*pt,ae[U+2]*Et+ae[W+2]*bt+ae[q+2]*pt,b,Q[ve+1]*Et+Q[fe+1]*bt+Q[Be+1]*pt,Q[ve+2]*Et+Q[fe+2]*bt+Q[Be+2]*pt),[Nt,Bt,Rt]=C}else if(V===0)s0(C,_n,an,Nt,Bt,Rt,b),[Nt,Bt,Rt]=C;else if(de&&_n>=0&&_n<=1&&an>=0&&an<=1){let U=(Math.min(de.h-1,Math.floor((1-an)*de.h))*de.w+Math.min(de.w-1,Math.floor(_n*de.w)))*4;if(V===4){let W=de.data[U+3]/255;Nt=je(Nt,_d[de.data[U]]*je(.56,1,b),W),Bt=je(Bt,_d[de.data[U+1]]*je(.56,.985,b),W),Rt=je(Rt,_d[de.data[U+2]]*je(.7,.97,b),W)}else{let W=Xe(.46,.54,de.data[U]/255),q=de.data[U+1]/255,B=Xe(.46,.54,de.data[U+2]/255),ue=je(.82,.655,q),Me=je(.838,.662,q),Ce=je(.862,.75,q);Nt*=je(1,je(.9,ue,b),W),Bt*=je(1,je(.9,Me,b),W),Rt*=je(1,je(.9,Ce,b),W);let Ae=1-Xe(.08,.16,.2126*Nt+.7152*Bt+.0722*Rt);Nt=je(Nt,je(Nt*.33,.8,Ae),B),Bt=je(Bt,je(Bt*.33,.81,Ae),B),Rt=je(Rt,je(Rt*.42,.86,Ae),B)}}if(Nt=yd(Nt*x[0]),Bt=yd(Bt*x[1]),Rt=yd(Rt*x[2]),V===1){let U=Math.floor(Qs(_n)),W=Math.floor(ps(an));if(U>=0&&U<512&&W>=0&&W<400){let q=(W*512+U)*4,B=te[q+3]/255;Nt=je(Nt,te[q],B),Bt=je(Bt,te[q+1],B),Rt=je(Rt,te[q+2],B)}}u[Ge]=Nt,u[Ge+1]=Bt,u[Ge+2]=Rt,u[Ge+3]=255}}}}this.post.set(u);let P=this.post;for(let K=1;K<a-1;K++)for(let F=1;F<o-1;F++){let H=K*o+F,z=H*4;l[H]?!l[H-1]||!l[H+1]||!l[H-o]||!l[H+o]?(P[z]*=.78,P[z+1]*=.77,P[z+2]*=.82,P[z+3]=224):(l[H]!==l[H+1]&&c[H]-c[H+1]>c[H]*.007||l[H]!==l[H+o]&&c[H]-c[H+o]>c[H]*.007)&&(P[z]*=.74,P[z+1]*=.74,P[z+2]*=.78):(l[H-1]||l[H+1]||l[H-o]||l[H+o])&&(P[z]=14,P[z+1]=19,P[z+2]=32,P[z+3]=96)}u.set(P),this.ctx.putImageData(h,0,0);let M=this.ctx,S=new I(0,0,0).project(e),D=new I(.71,0,0).project(e),k=(S.x*.5+.5)*o,Y=(.5-S.y*.5)*a,Z=Math.abs(D.x-S.x)*o*.5;if(M.save(),M.globalCompositeOperation="destination-over",Number.isFinite(Z)&&Z>1&&(M.fillStyle=n==="day"?"#667a9090":n==="sunset"?"#b27f9a45":"#365a915a",M.strokeStyle=n==="sunset"?"#ffc0c499":"#9ac7ff99",M.lineWidth=1,M.beginPath(),M.ellipse(k,Y,Z,Math.max(9,Z*.19),0,0,Math.PI*2),M.stroke(),M.fill()),M.restore(),this.ultra||this.lite){let K=performance.now()-r;this.renderAverage=this.renderAverage*.91+K*.09,this.renderAverage>65?this.slowFrames++:this.slowFrames=0,this.slowFrames>18&&this.rasterScale>.78&&(this.rasterScale=Math.max(.78,this.rasterScale-.1),this.resizePending=!0,this.slowFrames=0,this.renderAverage=40)}}}});function bd(s,e){if(e===fu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Xr||e===oa){let t=s.getIndex();if(t===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===Xr)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var l0=St(()=>{dn()});function xb(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}function vb(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new ki({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Qn})),s.DefaultMaterial}function er(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ti(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function bb(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;o.push(d)}if(i){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;c.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],d=l[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function Mb(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Sb(s){let e,t=s.extensions&&s.extensions[et.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+wd(t.attributes):e=s.indices+":"+wd(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+wd(s.targets[n]);return e}function wd(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function $d(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function wb(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}function Ab(s,e,t){let n=e.attributes,i=new Dn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new I(c[0],c[1],c[2]),new I(l[0],l[1],l[2])),a.normalized){let h=$d(no[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new I,c=new I;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],p=d.min,g=d.max;if(p!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(p[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(p[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(p[2]),Math.abs(g[2]))),d.normalized){let x=$d(no[d.componentType]);c.multiplyScalar(x)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new bn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function d0(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){s.setAttribute(a,c)})}for(let o in n){let a=Kd[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return it.workingColorSpace!==nn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${it.workingColorSpace}" not supported.`),Ti(s,e),Ab(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?bb(s,e.targets,t):s})}var Vc,et,Td,Ad,Ed,Rd,Cd,Id,Pd,Ld,Dd,Nd,Ud,Fd,Od,Bd,kd,zd,Vd,Hd,f0,ga,c0,Gd,Wd,Xd,qd,Hc,yb,Yd,Hn,no,h0,u0,Md,Kd,ms,_b,Sd,Tb,Zd,p0=St(()=>{dn();l0();Vc=class extends _i{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Rd(t)}),this.register(function(t){return new Cd(t)}),this.register(function(t){return new Bd(t)}),this.register(function(t){return new kd(t)}),this.register(function(t){return new zd(t)}),this.register(function(t){return new Pd(t)}),this.register(function(t){return new Ld(t)}),this.register(function(t){return new Dd(t)}),this.register(function(t){return new Nd(t)}),this.register(function(t){return new Ed(t)}),this.register(function(t){return new Ud(t)}),this.register(function(t){return new Id(t)}),this.register(function(t){return new Od(t)}),this.register(function(t){return new Fd(t)}),this.register(function(t){return new Td(t)}),this.register(function(t){return new Vd(t)}),this.register(function(t){return new Hd(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Gi.extractUrlBase(e);o=Gi.resolveURL(l,this.path)}else o=Gi.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Br(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===f0){try{o[et.KHR_BINARY_GLTF]=new Gd(e)}catch(u){i&&i(u);return}r=JSON.parse(o[et.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Zd(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case et.KHR_MATERIALS_UNLIT:o[u]=new Ad;break;case et.KHR_DRACO_MESH_COMPRESSION:o[u]=new Wd(r,this.dracoLoader);break;case et.KHR_TEXTURE_TRANSFORM:o[u]=new Xd;break;case et.KHR_MESH_QUANTIZATION:o[u]=new qd;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};et={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Td=class{constructor(e){this.parser=e,this.name=et.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new Pe(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],nn);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Gs(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Jo(h),l.distance=u;break;case"spot":l=new jo(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Ti(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},Ad=class{constructor(){this.name=et.KHR_MATERIALS_UNLIT}getMaterialType(){return Sn}extendParams(e,t,n){let i=[];e.color=new Pe(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],nn),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Pt))}return Promise.all(i)}},Ed=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Rd=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Oe(a,a)}return Promise.all(r)}},Cd=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Id=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Pd=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Pe(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],nn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Pt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Ld=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Dd=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Pe().setRGB(a[0],a[1],a[2],nn),Promise.all(r)}},Nd=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Ud=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Pe().setRGB(a[0],a[1],a[2],nn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Pt)),Promise.all(r)}},Fd=class{constructor(e){this.parser=e,this.name=et.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Od=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Bd=class{constructor(e){this.parser=e,this.name=et.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},kd=class{constructor(e){this.parser=e,this.name=et.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},zd=class{constructor(e){this.parser=e,this.name=et.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},Vd=class{constructor(e){this.name=et.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=i.byteOffset||0,l=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(p){return p.buffer}):o.ready.then(function(){let p=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(p),h,u,d,i.mode,i.filter),p})})}else return null}},Hd=class{constructor(e){this.name=et.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==Hn.TRIANGLES&&l.mode!==Hn.TRIANGLE_STRIP&&l.mode!==Hn.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,p=[];for(let g of u){let x=new We,m=new I,f=new st,v=new I(1,1,1),w=new Bo(g.geometry,g.material,d);for(let _=0;_<d;_++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,_),c.ROTATION&&f.fromBufferAttribute(c.ROTATION,_),c.SCALE&&v.fromBufferAttribute(c.SCALE,_),w.setMatrixAt(_,x.compose(m,f,v));for(let _ in c)if(_==="_COLOR_0"){let E=c[_];w.instanceColor=new cs(E.array,E.itemSize,E.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&g.geometry.setAttribute(_,c[_]);At.prototype.copy.call(w,g),this.parser.assignFinalMaterial(w),p.push(w)}return h.isGroup?(h.clear(),h.add(...p),h):p[0]}))}},f0="glTF",ga=12,c0={JSON:1313821514,BIN:5130562},Gd=class{constructor(e){this.name=et.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ga),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==f0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-ga,r=new DataView(e,ga),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===c0.JSON){let l=new Uint8Array(e,ga+o,a);this.content=n.decode(l)}else if(c===c0.BIN){let l=ga+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Wd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=et.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let u=Kd[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=Kd[h]||h.toLowerCase();if(o[h]!==void 0){let d=n.accessors[e.attributes[h]],p=no[d.componentType];l[u]=p.name,c[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(p){for(let g in p.attributes){let x=p.attributes[g],m=c[g];m!==void 0&&(x.normalized=m)}u(p)},a,l,nn,d)})})}},Xd=class{constructor(){this.name=et.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},qd=class{constructor(){this.name=et.KHR_MESH_QUANTIZATION}},Hc=class extends zi{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=i-t,u=(n-t)/h,d=u*u,p=d*u,g=e*l,x=g-l,m=-2*p+3*d,f=p-d,v=1-m,w=f-d+u;for(let _=0;_!==a;_++){let E=o[x+_+a],A=o[x+_+c]*h,C=o[g+_+a],P=o[g+_]*h;r[_]=v*E+w*A+m*C+f*P}return r}},yb=new st,Yd=class extends Hc{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return yb.fromArray(r).normalize().toArray(r),r}},Hn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},no={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},h0={9728:tn,9729:xn,9984:Cl,9985:zr,9986:qs,9987:ni},u0={33071:di,33648:Tr,10497:os},Md={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Kd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ms={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},_b={CUBICSPLINE:void 0,LINEAR:Us,STEP:Ns},Sd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};Tb=new We,Zd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new xb,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new zs(this.options.manager):this.textureLoader=new Qo(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Br(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return er(r,a,i),Ti(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())r(h,a.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[et.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(Gi.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=Md[i.type],a=no[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new Tt(l,o,c))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=Md[i.type],l=no[i.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=i.byteOffset||0,p=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,x,m;if(p&&p!==u){let f=Math.floor(d/p),v="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+f+":"+i.count,w=t.cache.get(v);w||(x=new l(a,f*p,i.count*p/h),w=new Dr(x,p/h),t.cache.add(v,w)),m=new Nr(w,c,d%p/h,g)}else a===null?x=new l(i.count*c):x=new l(a,d,i.count*c),m=new Tt(x,c,g);if(i.sparse!==void 0){let f=Md.SCALAR,v=no[i.sparse.indices.componentType],w=i.sparse.indices.byteOffset||0,_=i.sparse.values.byteOffset||0,E=new v(o[1],w,i.sparse.count*f),A=new l(o[2],_,i.sparse.count*c);a!==null&&(m=new Tt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let C=0,P=E.length;C<P;C++){let M=E[C];if(m.setX(M,A[C*c]),c>=2&&m.setY(M,A[C*c+1]),c>=3&&m.setZ(M,A[C*c+2]),c>=4&&m.setW(M,A[C*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return h.magFilter=h0[d.magFilter]||xn,h.minFilter=h0[d.minFilter]||ni,h.wrapS=u0[d.wrapS]||os,h.wrapT=u0[d.wrapT]||os,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==tn&&h.minFilter!==xn,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=i.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;let d=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(d),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(d,p){let g=d;t.isImageBitmapLoader===!0&&(g=function(x){let m=new $t(x);m.needsUpdate=!0,d(m)}),t.load(Gi.resolveURL(u,r.path),g,void 0,p)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),Ti(u,o),u.userData.mimeType=o.mimeType||wb(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[et.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[et.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[et.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Or,Mn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Fr,Mn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return ki}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[et.KHR_MATERIALS_UNLIT]){let u=i[et.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new Pe(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],nn),a.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,Pt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=An);let h=r.alphaMode||Sd.OPAQUE;if(h===Sd.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Sd.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Sn&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Oe(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Sn&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Sn){let u=r.emissiveFactor;a.emissive=new Pe().setRGB(u[0],u[1],u[2],nn)}return r.emissiveTexture!==void 0&&o!==Sn&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Pt)),Promise.all(l).then(function(){let u=new o(a);return r.name&&(u.name=r.name),Ti(u,r),t.associations.set(u,{materials:e}),r.extensions&&er(i,u,r),u})}createUniqueName(e){let t=gt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[et.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return d0(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],h=Sb(l),u=i[h];if(u)o.push(u.promise);else{let d;l.extensions&&l.extensions[et.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=d0(new sn,l,t),i[h]={primitive:l,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?vb(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let p=0,g=h.length;p<g;p++){let x=h[p],m=o[p],f,v=l[p];if(m.mode===Hn.TRIANGLES||m.mode===Hn.TRIANGLE_STRIP||m.mode===Hn.TRIANGLE_FAN||m.mode===void 0)f=r.isSkinnedMesh===!0?new hn(x,v):new wt(x,v),f.isSkinnedMesh===!0&&f.normalizeSkinWeights(),m.mode===Hn.TRIANGLE_STRIP?f.geometry=bd(f.geometry,oa):m.mode===Hn.TRIANGLE_FAN&&(f.geometry=bd(f.geometry,Xr));else if(m.mode===Hn.LINES)f=new ko(x,v);else if(m.mode===Hn.LINE_STRIP)f=new Os(x,v);else if(m.mode===Hn.LINE_LOOP)f=new zo(x,v);else if(m.mode===Hn.POINTS)f=new Vo(x,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(f.geometry.morphAttributes).length>0&&Mb(f,r),f.name=t.createUniqueName(r.name||"mesh_"+e),Ti(f,r),m.extensions&&er(i,f,m),t.assignFinalMaterial(f),u.push(f)}for(let p=0,g=u.length;p<g;p++)t.associations.set(u[p],{meshes:e,primitives:p});if(u.length===1)return r.extensions&&er(i,u[0],r),u[0];let d=new Ln;r.extensions&&er(i,d,r),t.associations.set(d,{meshes:e});for(let p=0,g=u.length;p<g;p++)d.add(u[p]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Wt(_t.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Hs(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ti(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let u=o[l];if(u){a.push(u);let d=new We;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Oo(a,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){let p=i.channels[u],g=i.samplers[p.sampler],x=p.target,m=x.node,f=i.parameters!==void 0?i.parameters[g.input]:g.input,v=i.parameters!==void 0?i.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",f)),c.push(this.getDependency("accessor",v)),l.push(g),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let d=u[0],p=u[1],g=u[2],x=u[3],m=u[4],f=[];for(let w=0,_=d.length;w<_;w++){let E=d[w],A=p[w],C=g[w],P=x[w],M=m[w];if(E===void 0)continue;E.updateMatrix&&E.updateMatrix();let S=n._createAnimationTracks(E,A,C,P,M);if(S)for(let D=0;D<S.length;D++)f.push(S[D])}let v=new ks(r,void 0,f);return Ti(v,i),v})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(p){p.isSkinnedMesh&&p.bind(d,Tb)});for(let p=0,g=u.length;p<g;p++)h.add(u[p]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new ls:l.length>1?h=new Ln:l.length===1?h=l[0]:h=new At,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Ti(h,r),r.extensions&&er(n,h,r),r.matrix!==void 0){let u=new We;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new Ln;n.name&&(r.name=i.createUniqueName(n.name)),Ti(r,n),n.extensions&&er(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[d,p]of i.associations)(d instanceof Mn||d instanceof $t)&&u.set(d,p);return h.traverse(d=>{let p=i.associations.get(d);p!=null&&u.set(d,p)}),u};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,c=[];ms[r.path]===ms.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(a);let l;switch(ms[r.path]){case ms.weights:l=gi;break;case ms.rotation:l=xi;break;case ms.translation:case ms.scale:l=yi;break;default:n.itemSize===1?l=gi:l=yi;break}let h=i.interpolation!==void 0?_b[i.interpolation]:Us,u=this._getArrayFromAccessor(n);for(let d=0,p=c.length;d<p;d++){let g=new l(c[d]+"."+ms[r.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=$d(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof xi?Yd:Hc;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}});var xa,m0=St(()=>{dn();xa={texture:s=>{let t=globalThis.__PILOT_QUALITY==="ultra"&&/\/(coat|legs)\.png$/.test(s)?s.replace(/\.png$/,"-mobile.png"):s,n=globalThis.__PILOT_ASSETS;return new zs().load(n?.[t]||n?.[s]||"./"+t.replace(/^\//,""))}}});var g0,x0=St(()=>{g0=`
vec3 gSheet;
float crisp(float field) { float w = max(0.03, fwidth(field) * 0.7); return smoothstep(0.5 - w, 0.5 + w, field); }
vec3 decorate(vec3 base, float kind, out float drawn) {
    gSheet = texture2D(uMap, vArt).rgb * step(-0.5, vArt.x);
    drawn = crisp(gSheet.b);
    float dark = 1.0 - smoothstep(0.08, 0.16, dot(base, vec3(0.2126, 0.7152, 0.0722)));
    return mix(base, mix(base * vec3(0.33, 0.33, 0.42), vec3(0.80, 0.81, 0.86), dark), drawn);
}
vec3 finish(vec3 c, vec3 base, float kind, float lit, vec3 n, vec3 v) {
    if (kind != 1.0) { return c; }
    // In the drawings the coat is lit from the viewer's side whichever way she stands. Part of that is kept, so that her back is white and not one tone of shade.
    vec3 l = normalize(uKey * 0.80 + normalize(vec3(v.x, 0.30, v.z)));
    // The lining has its own part of the sheet, or no part at all. It is never lit.
    float lining = max(step(vArt.y, -2.0), step(0.507, vArt.x) * step(0.187, vArt.y) * step(vArt.y, 0.3047));
    float day = smoothstep(0.605, 0.630, dot(n, l) * 0.5 + 0.5) * (1.0 - lining);
    // Shadows of other things count where the key light would reach. Not on the skirt, or the points of her hair would lie on it like icicles: nothing but
    // she herself casts any in this room.
    float skirt = step(0.0, vArt.x) * step(0.4376, vArt.y) * smoothstep(0.852, 0.836, vArt.y);
    day *= mix(1.0, smoothstep(0.15, 0.85, 1.0), 0.9 * smoothstep(0.10, 0.35, dot(n, uKey)) * (1.0 - skirt));
    vec3 pale = vec3(0.820, 0.838, 0.862), deep = vec3(0.655, 0.662, 0.750);
    float fold = crisp(gSheet.r);
    vec3 tone = mix(uKeyTint, mix(pale, deep, gSheet.g), fold);
    // The room's light, which \`toon\` lays over this, has that shadow in it as well.
    vec3 room = mix(uDusk, uAir, smoothstep(0.495, 0.525, dot(n, uKey) * 0.5 + 0.5)) / mix(uDusk, uAir, lit);
    return base * mix(deep * mix(1.0, 0.90, fold), tone, day) * mix(vec3(1.0), room, skirt);
}
`});var y0,_0=St(()=>{y0=`
vec3 decorate(vec3 base, float kind, out float drawn) {
    drawn = 0.0;
    if (vArt.x > 2.0) { gBright = vArt.x - 2.0; }
    if (vArt.x < 0.0 || vArt.x > 1.5) { return base; }
    vec4 t = texture2D(uMap, vArt);
    drawn = t.a;
    return mix(base, t.rgb, t.a);
}
vec3 finish(vec3 c, vec3 base, float kind, float lit, vec3 n, vec3 v) {
    if (vArt.x > 2.0) { return base; }
    float facing = max(0.0, dot(n, v)), leather = step(0.565, vArt.x) * step(0.38, vArt.y), gear = step(1.5, kind);
    // Leather has its lights on the sheet, and pale steel is bright enough: both lose most of the band of light that hard things catch.
    float pale = smoothstep(0.12, 0.30, dot(base, vec3(0.2126, 0.7152, 0.0722)));
    c -= gear * max(0.80 * leather, 0.75 * pale) * (base * 0.9 + 0.035) * smoothstep(0.90, 0.95, dot(n, normalize(v + uKey))) * (0.35 + 0.65 * lit);
    // A dark band with a clear edge where cloth and leather turn away, broader on the outside of the leg, and a faint light at the very rim.
    float round_ = max(1.0 - gear, leather), outer = mix(sin((vArt.x * 2048.0 - 576.0) / 1088.0 * 6.2832), sin((vArt.x * 2048.0 - 1600.0) / 832.0 * 6.2832), leather);
    float limit = 0.50 + 0.10 * outer, band = round_ * step(0.0, vArt.x) * smoothstep(limit + 0.03, limit - 0.03, facing);
    vec3 dark = base * mix(vec3(0.56, 0.56, 0.70), vec3(0.62, 0.62, 0.72), leather);
    return mix(c, min(c, dark) + (base * 0.25 + vec3(0.004, 0.005, 0.009)) * smoothstep(0.24, 0.16, facing), band);
}
`});var v0,b0=St(()=>{v0=`
/** How much of a spot the drawing puts in shade, whatever the light does. */
float gShade;
/** Which sheet a spot is on, below 0 for a plain one, the place on it in millimetres, and how many of them a pixel covers. */
float gSheet;
vec2 gAt;
float gPixel;

float inside(float edge) { return clamp(0.5 - edge / gPixel, 0.0, 1.0); }
/** A pen line, thinning to nothing at both ends. */
float stroke(vec2 a, vec2 b, float wide) {
    vec2 d = b - a; float t = clamp(dot(gAt - a, d) / dot(d, d), 0.0, 1.0), w = wide * 0.5 * sqrt(max(0.0, 4.0 * t * (1.0 - t)));
    return inside(distance(gAt, a + d * t) - w) * min(1.0, 2.0 * w / gPixel);
}
/** The same bent through a third point. */
float bow(vec2 a, vec2 m, vec2 b, float wide) {
    // Close enough for the shallow curves drawn here: how far off the chord the middle lies, spread as a parabola.
    vec2 d = b - a; float t = clamp(dot(gAt - a, d) / dot(d, d), 0.0, 1.0), w = wide * 0.5 * sqrt(max(0.0, 4.0 * t * (1.0 - t)));
    vec2 off = m - (a + b) * 0.5;
    off -= d * dot(off, d) / dot(d, d);
    return inside(distance(gAt, a + d * t + off * 4.0 * t * (1.0 - t)) - w) * min(1.0, 2.0 * w / gPixel);
}
float corner(vec2 a, vec2 b) { return (b.x - a.x) * (gAt.y - a.y) - (b.y - a.y) * (gAt.x - a.x); }
/** A patch with three straight sides, its corners given against the clock. */
float patch3(vec2 a, vec2 b, vec2 c) { return inside(-min(min(corner(a, b) / distance(a, b), corner(b, c) / distance(b, c)), corner(c, a) / distance(c, a))); }
float line(float d, float wide) { return inside(abs(d) - wide * 0.5) * min(1.0, wide / gPixel); }

vec3 drawTop(vec3 base) {
    float x = abs(gAt.x), behind = step(0.5, gSheet);
    // The yoke above her collar bones lies in the shade of her chin, and behind in that of her hair.
    float bones = 1375.0 + 5.0 * smoothstep(0.0, 12.0, x) + 7.0 * smoothstep(10.0, 26.0, x) + 5.0 * smoothstep(24.0, 66.0, x);
    gShade = max(gShade, inside(mix(bones, 1392.0 - 22.0 * smoothstep(105.0, 40.0, x), behind) - gAt.y));
    // Under the bust, in a slow wave that runs out toward her back.
    float wave = 1252.0 + 8.0 * exp(-pow((x - 45.0) / 26.0, 2.0)) - 10.0 * smoothstep(70.0, 98.0, x);
    gShade = max(gShade, inside(gAt.y - mix(wave, 1242.0 - 80.0 * smoothstep(96.0, 50.0, x), behind)));
    if (behind > 0.5) { return base; }
    // Pulled cloth: a dart on her breastbone, a flat fold across the bust.
    gShade = max(gShade, 0.70 * inside(max(gAt.y - 1321.5, 1310.0 + 0.55 * abs(gAt.x) - gAt.y)));
    gShade = max(gShade, 0.70 * bow(vec2(-38.0, 1264.5), vec2(-2.0, 1262.2), vec2(32.0, 1262.0), 6.0));
    float pen = max(bow(vec2(0.0, 1224.0), vec2(20.0, 1214.5), vec2(43.0, 1209.0), 1.5), bow(vec2(-14.0, 1231.0), vec2(4.0, 1225.5), vec2(20.0, 1222.0), 1.1));
    pen = max(pen, bow(vec2(-104.0, 1224.0), vec2(-6.0, 1200.0), vec2(106.0, 1226.0), 1.7));
    pen = max(pen, max(bow(vec2(-62.0, 1392.5), vec2(-38.0, 1392.0), vec2(-17.0, 1385.5), 1.3), bow(vec2(62.0, 1392.5), vec2(38.0, 1392.0), vec2(17.0, 1385.5), 1.3)));
    return mix(base, vec3(0.006, 0.007, 0.012), 0.9 * pen);
}

vec3 drawSkin(vec3 base) {
    if (gSheet > 2.5 || abs(gAt.x) > 150.0) { return base; }
    float x = gAt.x, y = gAt.y, ax = abs(x);
    vec3 warm = vec3(0.93, 0.76, 0.72), c = base;
    if (y < 1200.0 && ax < 130.0) {
        // Ribs under the belt, the line down her middle, and the folds where her legs begin.
        float ribs = max(patch3(vec2(-78.0, 1172.0), vec2(-64.0, 1126.0), vec2(-42.0, 1172.0)), patch3(vec2(34.0, 1172.0), vec2(74.0, 1130.0), vec2(70.0, 1172.0)));
        c *= mix(vec3(1.0), warm, 0.30 * ribs);
        c *= mix(vec3(1.0), warm, 0.55 * line(x + 1.0 + 0.8 * sin(y * 0.05), 2.4) * smoothstep(1134.0, 1158.0, y));
        float hip = inside(max(abs(ax - 72.0 + (y - 1020.0) * 0.26) - 7.0 * smoothstep(1046.0, 1016.0, y), y - 1046.0));
        c *= mix(vec3(1.0), warm, 0.50 * hip);
        // Navel: a slit, its left wall in shade.
        c *= mix(vec3(1.0), vec3(0.84, 0.60, 0.54), bow(vec2(-1.2, 1087.0), vec2(-1.4, 1074.0), vec2(-1.2, 1063.0), 4.6));
        c = mix(c, vec3(0.120, 0.040, 0.034), 0.90 * bow(vec2(-1.2, 1088.5), vec2(1.3, 1074.0), vec2(-1.4, 1061.5), 1.7));
        // The shade of the belt, following its edge round her.
        float deep = 31.0 + 77.0 * sqrt(max(0.0, 1.0 - (x * x) / 7750.0)), edge = 1168.5 - (108.0 - deep) * 0.065;
        gShade = max(gShade, inside(edge - 6.0 - 3.0 * smoothstep(20.0, 80.0, ax) - y));
    }
    // The light on the round of her shoulder.
    vec2 spot = vec2(ax, y) - vec2(136.5, 1378.0);
    spot = vec2(spot.x * 0.80 + spot.y * 0.60, -spot.x * 0.60 + spot.y * 0.80);
    float glint = max(inside(length(spot / vec2(1.0, 1.7)) - 2.3), inside(length(vec2(ax, y) - vec2(140.0, 1371.0)) - 1.0));
    gBright = max(gBright, 0.12 * glint);
    return mix(c, vec3(1.0), glint);
}

vec3 drawGlove(vec3 base) {
    // Across, first finger's side up, and out along the fingers.
    float z = gAt.x, x = gAt.y, pen = 0.0;
    if (gSheet < 4.5) {
        // Three darts on the back of the hand run out from between the knuckles.
        pen = max(pen, stroke(vec2(12.0, 34.0), vec2(14.2, 62.0), 1.1)); pen = max(pen, stroke(vec2(0.2, 32.0), vec2(0.0, 62.0), 1.1)); pen = max(pen, stroke(vec2(-11.4, 32.0), vec2(-13.6, 58.0), 1.1));
        pen = max(pen, line(x + 6.0, 0.9)); pen = max(pen, 0.7 * line(x + 9.0, 0.6));
    }
    return mix(base, base * 0.22, 0.85 * pen);
}

vec3 drawStrap(vec3 base) {
    float x = abs(gAt.x), y = gAt.y;
    // Woven ribs, which fade before they could flicker, and a seam along both edges.
    float weave = (0.5 + 0.5 * sin(y * 1.90)) * clamp(1.6 - gPixel * 1.6, 0.0, 1.0);
    vec3 c = base * mix(1.0, 0.80, weave * step(x, 7.6));
    return mix(c, base * 0.25, 0.8 * line(x - 8.3, 0.8));
}

vec3 drawBelt(vec3 base) {
    float x = gAt.x, y = gAt.y, pen = max(line(abs(y) - 11.6, 0.8), 0.0);
    // The long flap in the middle with its stitching, and the turned ends beside it.
    float flap = max(line(x + 49.0, 1.0), max(line(x + 53.0, 0.7), max(line(x - 14.0, 0.8), line(x - 34.0, 1.0)))) * step(abs(y), 11.6);
    float stitch = line(abs(y) - 8.8, 0.7) * step(-46.0, x) * step(x, 31.0) * step(0.45, fract(x / 3.4));
    vec3 c = base * mix(1.0, 1.13, step(-49.0, x) * step(x, 34.0) * step(abs(y), 11.6));
    return mix(mix(c, base * 0.22, 0.85 * max(pen, flap)), base * 2.2, 0.45 * stitch);
}

vec3 decorate(vec3 base, float kind, out float drawn) {
    drawn = 0.0; gShade = 0.0;
    gSheet = vArt.x < -0.5 ? -1.0 : floor(vArt.x + 0.5);
    gAt = vec2(vArt.x - gSheet, vArt.y) * 1000.0;
    gPixel = max(0.02, 0.7 * length(fwidth(vArt)) * 1000.0);
    if (gSheet < -0.5) { return base; }
    if (gSheet < 1.5) { return drawTop(base); }
    if (gSheet < 3.5) { return drawSkin(base); }
    if (gSheet < 5.5) { return drawGlove(base); }
    return gSheet < 6.5 ? drawStrap(base) : drawBelt(base);
}

vec3 finish(vec3 c, vec3 base, float kind, float lit, vec3 n, vec3 v) {
    float facing = max(0.0, dot(n, v));
    if (kind < 0.5) {
        // Cooler and a little darker than the paint, as she was drawn. Her waist is shaded along both sides, wherever she is seen from.
        float side = gSheet > 1.5 && abs(gAt.x) < 150.0 && gAt.y < 1200.0 ? 1.0 - smoothstep(0.46, 0.50, facing) : 0.0;
        c *= mix(vec3(0.80, 0.83, 0.89), vec3(0.956, 0.941, 0.979), lit);
        return c * mix(vec3(1.0), vec3(0.80, 0.65, 0.65), max(side, gShade) * lit);
    }
    float edge = smoothstep(0.60, 0.80, 1.0 - facing);
    if (gSheet > -0.5 && gSheet < 1.5) {
        // The top: one deep tone of shade, whether the light or the drawing puts it there, and a soft sheen where the cloth is lit and faces the viewer. It has less
        // of the thin rim of light than other black things: on cloth this tight that would ring every curve.
        float on = lit * (1.0 - gShade), open = fract(vPaint.a * 4.0);
        vec3 dim = vec3(0.40, 0.40, 0.46) * (0.90 + 0.14 * facing) * mix(1.0, 0.80, smoothstep(0.50, 0.08, open));
        return base * mix(dim, uKeyTint * (1.0 + 0.22 * smoothstep(0.55, 0.95, facing)), on) + edge * 0.25 * (base * (0.10 + 0.30 * on) + vec3(0.020, 0.024, 0.036));
    }
    // Other black cloth is shaded deeper than the coat and the trousers too.
    return c * mix(vec3(0.84, 0.82, 0.78), vec3(1.0), lit);
}
`});function Gc(s){return s.colorSpace=Pt,s.anisotropy=8,s}function M0(s){let e=s.getObjectByName("Head"),t=[];if(e==null)throw new Error("she has no head");let n=new Ac(e,s),i=Xm(n),r=da(v0,Gc(xa.texture("assets/textures/clear.png"))),o=da(y0,Gc(xa.texture("assets/textures/legs.png"))),a=da(g0,Gc(xa.texture("assets/textures/coat.png"))),c=da(Vm,Gc(xa.texture("assets/textures/clear.png")),Cc);s.traverse(h=>{h instanceof wt&&t.push(h)});for(let h of t)h.frustumCulled=!1,h.name==="Face"?fa(h,i):fa(h,h.name==="Torso"?r:h.name==="Legs"||h.name==="Pistol"?o:h.name==="Coat"?a:c);return{face:n,meshes:t,shine:h=>{i.uniforms.uAura.value.copy(h);for(let u of[r,o,a,c])u.uniforms.uAura.value.copy(h)},gear:o}}var S0=St(()=>{dn();m0();id();x0();Ic();_0();b0();Pc()});var Eb,Rb,Cb,Wc,w0=St(()=>{dn();Eb=.046,Rb=.042,Cb=.12,Wc=class{knees=[];still=new st;turn=new st;constructor(e){for(let t of["l","r"]){let n=l=>{let h=e.getObjectByName(l);if(h==null)throw new Error("she has no "+l);return h},i=n("calf_"+t),r=n(`knee_${t}_0`),o=n(`knee_${t}_1`),a=o.position.clone(),c=a.length();this.knees.push({calf:i,middle:r,hollow:o,straight:i.quaternion.clone().invert(),back:a.multiplyScalar(1/c),deep:c})}}update(){for(let e of this.knees){this.turn.copy(e.calf.quaternion).multiply(e.straight),this.turn.w<0&&this.turn.set(-this.turn.x,-this.turn.y,-this.turn.z,-this.turn.w),e.middle.quaternion.copy(this.still).slerp(this.turn,.5);let t=Math.min(Rb,Eb*2*(1-this.turn.w*this.turn.w));e.hollow.position.copy(e.back).multiplyScalar(e.deep+t),e.hollow.quaternion.copy(this.still);let n=Math.min(1,this.turn.w),i=n-1.1*Math.sqrt(1-n*n);e.hollow.scale.set(1,Math.max(Cb,i),1),e.middle.updateMatrixWorld(!0)}}}});function ir(s,e,t){let n=Math.max(0,Math.min(1,(t-s)/(e-s)));return n*n*(3-2*n)}var T0,A0,E0,jd,Ib,Pb,Lb,Db,Nb,Ub,Fb,Ob,R0,Bb,C0,kb,I0,zb,gs,Gn,oi,ya,Ai,P0,L0,Xc,ai,yt,Ft,kt,Jd,xs,D0,tr,ys,Wn,N0,io,zt,Lt,Zi,li,Xn,_s,U0,vs,bs,Ei,nr,Qd,qc,F0,O0,ci,Yc,Vb,Kc,B0=St(()=>{dn();T0=8,A0=28,E0=Math.cos(.56),jd=Math.cos(1.2),Ib=1.09,Pb=1.5,Lb=.35,Db=13,Nb=.42,Ub=.74,Fb=.5,Ob=.8,R0=.02,Bb=.045,C0=[.035,.095],kb=.022,I0=[.5,1],zb=1.15,gs=new I,Gn=new I,oi=new I,ya=new st,Ai=new I,P0=new I,L0=new st,Xc=new I(0,-1,0),ai=new I,yt=new I,Ft=new I,kt=new I,Jd=new I,xs=new I,D0=new I,tr=new st,ys=new st,Wn=new st,N0=new st,io=new st,zt=new I,Lt=new I,Zi=new st,li=new st,Xn=new I,_s=new I,U0=new I,vs=new Oe,bs=[],Ei=[],nr=[],Qd=class{depth=[];constructor(e,t){let n=e.geometry.getAttribute("position");if(n===void 0)throw new Error("no places in "+e.name);for(let r=0;r<ci*Yc;r++)this.depth.push(Vb);let i=new I;for(let r=0;r<n.count;r++){i.set(n.getX(r),n.getY(r),n.getZ(r)).applyMatrix4(e.matrixWorld).sub(t);let o=Math.round((i.x+F0)/qc),a=Math.round((i.y-O0)/qc);o>=0&&o<ci&&a>=0&&a<Yc&&(this.depth[a*ci+o]=Math.max(this.depth[a*ci+o],i.z))}for(let r=0;r<3;r++){let o=this.depth.slice();for(let a=1;a+1<Yc;a++)for(let c=1;c+1<ci;c++){let l=0;for(let h=-1;h<=1;h++)for(let u=-1;u<=1;u++)l+=o[(a+h)*ci+c+u]*(2-Math.abs(u))*(2-Math.abs(h));this.depth[a*ci+c]=l/16}}}at(e,t){let n=Math.max(0,Math.min(ci-1.001,(e+F0)/qc)),i=Math.max(0,Math.min(Yc-1.001,(t-O0)/qc)),r=Math.floor(n),o=Math.floor(i),a=o*ci+r,c=n-r,l=i-o;return(this.depth[a]*(1-c)+this.depth[a+1]*c)*(1-l)+(this.depth[a+ci]*(1-c)+this.depth[a+ci+1]*c)*l}},qc=.008,F0=.16,O0=-.1,ci=41,Yc=48,Vb=-.06;Kc=class{strands=[];edges=[];ends=new Map;travel=new I;ready=!1;chestRest=new st;chest;reliefs=new Map;constructor(e,t,n){e.updateMatrixWorld(!0),this.chest=n,n.getWorldPosition(gs),n.getWorldQuaternion(this.chestRest).invert();for(let i of t){for(let a of[...i.inside??[],...i.outside??[]])this.ends.set(a,[0,0,0,0,0,0]);i.lies!==void 0&&!this.reliefs.has(i.lies.on)&&this.reliefs.set(i.lies.on,new Qd(i.lies.on,gs));let r=new I;for(let a of i.chains)r.addScaledVector(e.getObjectByName(a+"_0").getWorldPosition(zt),1/i.chains.length);let o=[];for(let a of i.chains){let c=[];for(let p=0;;p++){let g=e.getObjectByName(`${a}_${p}`);if(g==null)break;c.push(g)}if(c.length<2)throw new Error("no chain called "+a);let l=c[0].parent;if(l==null)throw new Error(a+" hangs on nothing");let h=c.length-1,u=l.getWorldScale(new I).x,d={parent:l,bones:c,swing:i,rest:[],reach:[],length:[],at:[],speed:[],upright:l.getWorldQuaternion(new st).invert(),hub:l.worldToLocal(r.clone()),out:c[h].getWorldPosition(new I).sub(c[0].getWorldPosition(zt)).setY(0).normalize(),made:[],lift:[],beside:[],under:[],apart:[],row:o.length,across:[],stood:[],place:[],before:[]};for(let p=0;p<h;p++)d.rest.push(c[p].quaternion.clone()),d.reach.push(c[p+1].position.clone().multiplyScalar(u)),d.length.push(c[p+1].position.length()*u),d.at.push(new I),d.speed.push(new I),d.lift.push(0),c[p+1].getWorldPosition(kt),d.across.push(kt.x-gs.x),kt.sub(c[p].getWorldPosition(zt)),d.made.push(Math.atan2(kt.dot(d.out),-kt.y));if(i.lies!==void 0){let p=this.reliefs.get(i.lies.on),g=d.place;for(let x of c)g.push(x.getWorldPosition(new I).sub(gs)),d.stood.push(x.getWorldQuaternion(new st));for(let x=0;x<h;x++)d.before.push(I0.map(m=>{let f=zt.lerpVectors(g[x],g[x+1],m);return Math.min(kb,f.z-p.at(f.x,f.y))}))}this.strands.push(d),o.push(d)}if(i.inside!==void 0&&o.forEach((a,c)=>{a.beside.push(o[(c+1)%o.length].lift,o[(c+o.length-1)%o.length].lift)}),i.open===!0){let a=(o.length-1)/2;for(let[c,l]of o.entries()){if(Math.abs(c-a)<1)continue;let h=o[c<a?c+1:c-1];for(let u=1;u<l.bones.length;u++)l.apart.push(l.bones[u].getWorldPosition(new I).sub(h.bones[u].getWorldPosition(zt)));this.edges.push([l,h])}this.edges.sort((c,l)=>Math.abs(o.indexOf(c[0])-a)-Math.abs(o.indexOf(l[0])-a))}for(let a of i.over??[]){let c=this.strands.find(l=>l.bones[0].name===a+"_0");if(c===void 0)throw new Error("no chain called "+a);for(let l of o)l.under.push(c.lift)}}}update(e,t,n,i,r){if(r<=0)return;let o=Math.min(r,.05),a=Math.max(1,Math.ceil(o/.0085)),c=o/a;this.ends.forEach((l,h)=>{h.a.getWorldPosition(zt),h.b.getWorldPosition(Lt),l[0]=zt.x-e.x,l[1]=zt.y-e.y,l[2]=zt.z-e.z,l[3]=Lt.x-e.x,l[4]=Lt.y-e.y,l[5]=Lt.z-e.z}),this.chest.getWorldPosition(gs).sub(e),this.chest.getWorldQuaternion(ya).multiply(this.chestRest),Gn.set(0,0,1).applyQuaternion(ya),oi.set(1,0,0).applyQuaternion(ya),Jd.copy(t).sub(this.travel),Jd.y*=.35,this.travel.copy(t);for(let l of this.strands){let h=l.swing,u=l.at.length,d=h.lies,p=d===void 0?void 0:this.reliefs.get(d.on);l.parent.getWorldQuaternion(ys),h.guide!==void 0&&N0.copy(ys),D0.copy(Xc).applyQuaternion(Wn.copy(ys).multiply(l.upright)).sub(Xc).multiplyScalar(-h.weight),l.bones[0].getWorldPosition(ai).sub(e);let g=h.inside!==void 0||h.over!==void 0;g&&this.feel(l,h.inside??[],e);for(let x=0;x<u;x++){let m=l.at[x],f=l.speed[x],v=u===1?1:x/(u-1),w=h.stiff+(h.loose-h.stiff)*v,_=.35+.65*v,E=l.length[x];Wn.copy(ys).multiply(l.rest[x]),h.guide!==void 0&&Wn.slerp(N0.multiply(l.rest[x]),.1),Ft.copy(l.reach[x]).applyQuaternion(Wn);let A=0;if(d!==void 0){kt.copy(l.place[x+1]).applyQuaternion(ya).add(gs).sub(ai);let P=Ft.dot(Gn)-kt.dot(Gn),M=Ft.dot(oi)-kt.dot(oi);A=ir(C0[0],C0[1],Math.hypot(P,M));let S=d.hold[x]*(1-.4*A);Wn.slerp(tr.copy(ya).multiply(l.stood[x]),S),Ft.copy(l.reach[x]).applyQuaternion(Wn).lerp(kt,S).setLength(E)}Ft.add(ai),this.ready||(m.copy(Ft),f.set(0,0,0)),f.addScaledVector(Jd,-h.inertia*_);let C=i*1.15+Ft.x*3.1+Ft.z*2.3-Ft.y*1.7;if(xs.set(Math.sin(C)*.46+Math.sin(C*2.3+1)*.2+.16,Math.sin(C*1.4)*.08,Math.cos(C*.8)*.28),xs.x-=t.x,xs.y-=t.y*.3,xs.z-=t.z,n>.01){let P=Math.max(.05,Math.hypot(Ft.x,Ft.z));xs.x+=Ft.x/P*n*5,xs.z+=Ft.z/P*n*5,xs.y+=n*1.6}for(let P=0;P<a;P++){kt.copy(Ft).sub(m).multiplyScalar(w*w).addScaledVector(f,-2*h.damping*w).addScaledVector(xs,h.air*_).addScaledVector(D0,_),f.addScaledVector(kt,c),yt.copy(m).addScaledVector(f,c),yt.sub(ai).normalize(),kt.copy(Ft).sub(ai).multiplyScalar(1/E);let M=Math.acos(Math.max(-1,Math.min(1,kt.dot(yt))));M>h.limit&&yt.lerp(kt,1-h.limit/M).normalize(),h.guide!==void 0&&this.comb(l,x,h.guide.depth[x]),d!==void 0&&p!==void 0&&this.rest(l,x,p,d.loose[x],d.aside[x]+.012*A),yt.multiplyScalar(E).add(ai),f.copy(yt).sub(m).multiplyScalar(1/c),m.copy(yt)}kt.copy(l.reach[x]).applyQuaternion(Wn).normalize(),yt.copy(m).sub(ai).normalize(),ai.copy(m),io.setFromUnitVectors(kt,yt),tr.copy(io).multiply(Wn),g?(li.setFromAxisAngle(U0,this.lay(l,x,r)).multiply(tr),l.bones[x].quaternion.copy(Zi.invert()).multiply(li),Zi.copy(li)):l.bones[x].quaternion.copy(ys.invert()).multiply(tr),ys.copy(tr)}}for(let[l,h]of this.edges)this.part(l,h);this.ready=!0}comb(e,t,n){let i=e.length[t],r=e.across[t];Ai.copy(ai).sub(gs);let o=Ai.dot(oi),a=o+i*yt.dot(oi)-r,l=(e.row===0||e.row===e.swing.chains.length-1)&&a*r>0?.016+t*.02:.032+t*.045;Math.abs(a)>l&&yt.addScaledVector(oi,(Math.sign(a)*l-a)/i).normalize(),t<2&&(n-=ir(.18,.54,-Gn.y)*.022);let h=(n-Ai.dot(Gn))/i;yt.dot(Gn)>h&&this.level(h)}rest(e,t,n,i,r){let o=e.length[t],a=e.place[t+1];Ai.copy(ai).sub(gs),Xn.crossVectors(Gn,oi);let c=Ai.dot(oi),l=Ai.dot(Xn),h=Ai.dot(Gn),u=c+o*yt.dot(oi)-a.x;yt.addScaledVector(oi,(Math.tanh(u/r)*r-u)/o).normalize();let d=o*yt.dot(oi),p=o*yt.dot(Xn),g=a.z-(t<2?R0:R0*.35);for(let[f,v]of I0.entries())t<2&&v<1||(g=Math.max(g,(n.at(c+d*v,l+p*v)+e.before[t][f]-h*(1-v))/v));let x=i/2,m=Math.min(a.z+Bb,g)+x-h;this.level((m+x*Math.tanh((o*yt.dot(Gn)-m)/x))/o)}level(e){let t=Math.max(-.94,Math.min(.94,e));yt.addScaledVector(Gn,-yt.dot(Gn)).setLength(Math.sqrt(1-t*t)).addScaledVector(Gn,t)}part(e,t){e.parent.getWorldQuaternion(Zi),io.copy(Zi).multiply(e.upright),e.bones[0].getWorldPosition(zt);for(let n=0;n<e.at.length;n++){yt.copy(e.reach[n]).applyQuaternion(li.copy(Zi).multiply(e.bones[n].quaternion)),Lt.copy(zt).add(yt),kt.copy(e.apart[n]).applyQuaternion(io);let i=kt.length(),r=i*Ub-Lt.dot(kt.multiplyScalar(1/i))+t.bones[n+1].getWorldPosition(Ft).dot(kt);r>0&&(Ft.copy(Lt).addScaledVector(kt,r).sub(zt).normalize(),li.premultiply(tr.setFromUnitVectors(yt.normalize(),Ft)),e.bones[n].quaternion.copy(Zi.invert()).multiply(li),Lt.copy(zt).addScaledVector(Ft,e.length[n]));let o=e.swing.chains.length-1-e.row,a=e.swing.glove;if(n===0&&o<3&&a!==void 0){a.getWorldPosition(P0).sub(zt);let c=ir(.045,-.045,P0.dot(Xn.copy(Xc).negate().applyQuaternion(io)));Ai.set(-1,0,0).applyQuaternion(io);let l=yt.copy(Lt).sub(zt).dot(Ai),h=c*Math.max(0,l-(o===0?.022:.029));h>0&&(L0.copy(li).multiply(e.bones[1].quaternion),Ft.copy(yt).addScaledVector(Ai,-h).normalize(),li.premultiply(tr.setFromUnitVectors(yt.normalize(),Ft)),e.bones[0].quaternion.copy(Zi.invert()).multiply(li),e.bones[1].quaternion.copy(Wn.copy(li).invert()).multiply(L0),Lt.copy(zt).addScaledVector(Ft,e.length[0]))}Zi.copy(li),zt.copy(Lt)}}feel(e,t,n){if(Zi.copy(ys),Wn.copy(ys).multiply(e.upright),Xn.copy(Xc).applyQuaternion(Wn).negate(),_s.copy(e.out).applyQuaternion(Wn),U0.crossVectors(_s,Xn),e.parent.localToWorld(zt.copy(e.hub)).sub(n),vs.x=Lt.copy(ai).sub(zt).dot(_s),vs.y=Lt.dot(Xn),e.row===0){Ei.length=0;for(let i of t){let r=this.ends.get(i),o=i.tip??i.r;for(let a=0;a<T0;a++){let c=a/(T0-1);Lt.set(r[0]+(r[3]-r[0])*c,r[1]+(r[4]-r[1])*c,r[2]+(r[5]-r[2])*c).sub(zt);let l=Lt.dot(Xn),h=Lt.addScaledVector(Xn,-l).length();Ei.push(Lt.x,Lt.y,Lt.z,l,h,i.r+(o-i.r)*c,a===0?1:0)}}}bs.length=0;for(let i=0;i<Ei.length;i+=7){let r=Ei[i]*_s.x+Ei[i+1]*_s.y+Ei[i+2]*_s.z,o=Ei[i+4];r<=jd*o||bs.push(Math.min(o,r*Ib),Ei[i+3],Ei[i+5],ir(jd,E0,r/o),Ei[i+6])}nr.length=0;for(let i of e.swing.outside??[]){let r=this.ends.get(i);for(let o=0;o<A0;o++){let a=o/(A0-1);Lt.set(r[0]+(r[3]-r[0])*a,r[1]+(r[4]-r[1])*a,r[2]+(r[5]-r[2])*a).sub(zt);let c=Lt.dot(Xn),l=Lt.addScaledVector(Xn,-c).length(),h=ir(jd,E0,Lt.dot(_s)/Math.max(1e-6,l));h>0&&nr.push(l,c,i.r+(e.swing.spare??0),h)}}}lay(e,t,n){let i=t===e.at.length-1,r=e.length[t]*(i?zb:1),o=(e.swing.clear??0)*(t===0?Ob:1),a=yt.dot(_s),c=-yt.dot(Xn),l=Math.atan2(a,c),h=t===0?0:e.lift[t-1]*Lb;for(let g of e.beside)h=Math.max(h,g[t]*Nb);for(let g=0;g<bs.length;g+=5){let x=bs[g]-vs.x,m=vs.y-bs[g+1],f=bs[g+2]+o,v=Math.hypot(x,m);if(v>=r+f)continue;let w=Math.sqrt(Math.max(0,v*v-f*f)),_=w<=r?Math.asin(Math.min(1,f/Math.max(1e-6,v))):Math.acos(Math.min(1,(v*v+r*r-f*f)/(2*v*r))),E=Math.atan2(x,m)+_;bs[g+4]===1&&(E=Math.min(E,e.made[t])),h=Math.max(h,(E-l)*bs[g+3]*ir(0,.35*r,w)*Math.min(1,(r+f-v)/f))}h=Math.max(0,Math.min(Pb-l,h));for(let g of e.under)h=Math.max(h,t<g.length?g[t]:g[g.length-1]*Fb);e.lift[t]=h+Math.max(0,e.lift[t]-h)*Math.exp(-Db*n);let u=0;for(let g=0;g<nr.length;g+=4){let x=nr[g]-vs.x,m=vs.y-nr[g+1],f=nr[g+2],v=Math.hypot(x,m);if(v>=r+f||v<=f)continue;let w=Math.sqrt(v*v-f*f),_=w<=r?Math.asin(f/v):Math.acos(Math.min(1,(v*v+r*r-f*f)/(2*v*r)));u=Math.max(u,(l+e.lift[t]-Math.atan2(x,m)+_)*nr[g+3]*ir(0,.35*r,w)*Math.min(1,(r+f-v)/f))}e.lift[t]-=u;let d=l+e.lift[t],p=Math.hypot(a,c)*e.length[t];return vs.x+=Math.sin(d)*p,vs.y-=Math.cos(d)*p,e.lift[t]}}});var ef,k0=St(()=>{ef=[{name:"Stroll_Loop",speed:.75,cycle:1.24,stay:.57,ahead:.31,sit:.016,bounce:.011,low:.035,roll:[[0,-11],[.12,-3.5],[.23,0],[.38,1.2],[.5,4],[.6,8]],push:18,crease:30,thigh:[.7,24],knee:[.38,63],hang:[[.15,12],[.32,11],[.6,-5]],meet:.06,leave:[.04,.12],land:.16,fall:.2,wide:.06,lean:[1,0,1],nod:.6,twist:[3.5,5],sway:.022,tilt:2.4,slope:1.2,swing:[-13,8],bend:[10,20],off:[18,18,14,2],drag:7,droop:-4,curl:.24},{name:"Walk_Loop",speed:1.45,cycle:.93,stay:.55,ahead:.395,sit:.022,bounce:.016,low:.025,roll:[[0,-16],[.11,-5.5],[.22,0],[.36,1.2],[.49,4.5],[.6,10]],push:22,crease:32,thigh:[.7,28],knee:[.34,62],hang:[[.15,16],[.34,16],[.68,-5]],meet:.034,leave:[.04,.12],land:.16,fall:.2,wide:.06,lean:[2,1.5,1],nod:1.2,twist:[6,8.5],sway:.021,tilt:3,slope:1.8,swing:[-25,17],bend:[11,34],off:[18,19,14,-9],drag:13,droop:-4,curl:.25},{name:"Trot_Loop",speed:3,cycle:.74,stay:.29,ahead:.335,sit:.046,bounce:.031,low:.15,roll:[[0,-7],[.14,0],[.4,2],[.56,10]],push:25,crease:30,thigh:[.74,34],knee:[.45,86],hang:[[.2,22],[.4,22],[.7,-5]],meet:.034,leave:[.03,.06],land:.12,fall:.5,wide:.056,lean:[5,7,2],nod:1.8,twist:[6,9],sway:.016,tilt:4,slope:4,swing:[-38,16],bend:[46,84],off:[21,20,9,-2],drag:12,droop:8,curl:.38},{name:"Jog_Loop",speed:4.4,cycle:.68,stay:.23,ahead:.35,sit:.054,bounce:.036,low:.12,roll:[[0,-7],[.15,0],[.36,3],[.52,11]],push:26,crease:30,thigh:[.72,42],knee:[.46,90],hang:[[.2,24],[.46,24],[.8,-5]],meet:.034,leave:[.03,.06],land:.12,fall:.5,wide:.055,lean:[7,11,2],nod:2.2,twist:[7,11],sway:.013,tilt:4,slope:4,swing:[-52,22],bend:[50,106],off:[21,20,6,-8],drag:13,droop:15,curl:.42},{name:"Run_Loop",speed:5.7,cycle:.63,stay:.19,ahead:.35,sit:.06,bounce:.034,low:.1,roll:[[0,-3],[.15,0],[.35,4],[.52,13]],push:27,crease:28,thigh:[.72,54],knee:[.45,102],hang:[[.2,24],[.46,24],[.8,-5]],meet:.034,leave:[.03,.06],land:.12,fall:.5,wide:.052,lean:[9,15,3],nod:2.2,twist:[7.5,12],sway:.011,tilt:3.8,slope:3.6,swing:[-56,27],bend:[56,108],off:[20,18,4,-10],drag:12,droop:15,curl:.44},{name:"Sprint_Loop",speed:7,cycle:.585,stay:.165,ahead:.36,sit:.066,bounce:.031,low:.09,roll:[[0,-2],[.18,1],[.36,6],[.52,16]],push:28,crease:25,thigh:[.72,64],knee:[.44,104],hang:[[.2,24],[.46,24],[.8,-5]],meet:.034,leave:[.03,.06],land:.12,fall:.5,wide:.05,lean:[12,20,4],nod:2,twist:[8,13],sway:.009,tilt:3.6,slope:3.2,swing:[-60,36],bend:[62,110],off:[19,17,3,-11],drag:10,droop:12,curl:.46}]});var eM=ug(()=>{Pm();Lm();Jm();Qm();dn();a0();p0();S0();w0();B0();Pc();Yu();k0();var Ke=s=>document.getElementById(s),Un=s=>Array.from(document.querySelectorAll(s)),Ot=Ke("viewport"),K0=Ke("stage"),hf=Ke("engineStatus"),$0=Ke("loading"),th=new URLSearchParams(location.search).get("quality")||"auto",uf=globalThis.__PILOT_QUALITY||(["ultra","lite","high"].includes(th)?th:matchMedia("(pointer:coarse)").matches||innerWidth<900?"ultra":"high");globalThis.__PILOT_QUALITY=uf;var Ci=uf==="ultra",rr=uf!=="high",Z0=Ci?"\uCD08\uACBD\uB7C9":rr?"\uADE0\uD615":"\uACE0\uD654\uC9C8",_a=Ke("qualitySelect");_a&&(_a.value=["auto","ultra","lite","high"].includes(th)?th:"auto",_a.onchange=()=>{let s=new URL(location.href);_a.value==="auto"?s.searchParams.delete("quality"):s.searchParams.set("quality",_a.value),location.href=s.href});var j0=!0,ao=Math.min(devicePixelRatio,Ci?1.65:rr?1.8:2),$c=Ci?33.3:16.7,z0=0,V0=0;new IntersectionObserver(s=>{j0=s[0].isIntersecting},{rootMargin:"60px"}).observe(Ot);var Hb={Idle_Loop:"\uB300\uAE30",Stroll_Loop:"\uC0B0\uCC45",Walk_Loop:"\uAC77\uAE30",Trot_Loop:"\uC18D\uBCF4",Jog_Loop:"\uC870\uAE45",Run_Loop:"\uB2EC\uB9AC\uAE30",Sprint_Loop:"\uC804\uB825 \uC9C8\uC8FC",Idle_Look:"\uB4A4\uB3CC\uC544\uBCF4\uAE30",Idle_Glove:"\uC7A5\uAC11 \uC810\uAC80",Jump_Start:"\uC810\uD504",Jump_Land:"\uCC29\uC9C0",Helm_Loop:"\uC870\uC885"},so=["Idle_Loop",...ef.map(s=>s.name)],Ss,rf=!1,lo,or,qt,nh=0,J0={chest:1,hips:1,firmness:.6,damping:.37,cloth:1},Dt,vt,wa,co,Q0,of,df=[],tf,ff="Idle_Loop",ih="Idle_Loop",eg=0,nf=0,ro=1,tg=0,ar=!1,mo=!1,ng="neutral",Ms=!1,sr=0,lr=0,va=.12,ho=.04,Jc=4.25,fo=Jc,Gb="full",qn=!1,ba=new I(0,.88,0),Ri=ba.clone(),H0=new I,G0=new I,Ra=new Uo,Vt=new Wt(28,1,.05,40);Vt.position.set(0,1,4.25);var Wb=new $o(16777215,7043740,2);Ra.add(Wb);var ig=new Gs(16777215,2.2);ig.position.copy(qu).multiplyScalar(8);Ra.add(ig);var ch=new Ln;Ra.add(ch);var pf=new wt(new Xo(.67,.7,.022,96),new ki({color:2505560,metalness:.2,roughness:.55,transparent:!0,opacity:.78}));pf.position.y=-.018;ch.add(pf);var hh=new wt(new qo(.665,.669,96),new Sn({color:8436479,transparent:!0,opacity:.8,side:An}));hh.rotation.x=-Math.PI/2;hh.position.y=-.004;ch.add(hh);var sh=document.createElement("canvas");sh.width=sh.height=128;var mf=sh.getContext("2d"),uh=mf.createRadialGradient(64,64,2,64,64,61);uh.addColorStop(0,"rgba(0,0,0,.65)");uh.addColorStop(.45,"rgba(0,0,0,.35)");uh.addColorStop(1,"rgba(0,0,0,0)");mf.fillStyle=uh;mf.fillRect(0,0,128,128);var gf=new wt(new Bs(.85,.63),new Sn({map:new Ho(sh),transparent:!0,depthWrite:!1}));gf.rotation.x=-Math.PI/2;gf.position.y=-.002;ch.add(gf);function Ta(s){return vt.getObjectByName(s)}function W0(s){let e=[];return vt.traverse(t=>{t instanceof ls&&t.name.startsWith(s)&&t.name.endsWith("_0")&&e.push(t.name.slice(0,-2))}),e}function Zc(s,e,t,n){return{a:Ta(s),b:Ta(e),r:t,tip:n}}function rh(){if(!Dt&&!Ss)return;let s=Ot.clientWidth,e=Ot.clientHeight;if(s&&e){if(Dt){let t=Ci?Math.min(ao,Math.sqrt(52e4/(s*e))):ao;Math.abs(Dt.getPixelRatio()-t)>.01&&Dt.setPixelRatio(t),Dt.setSize(s,e,!1)}else Ss?.setSize(s,e);Vt.aspect=s/e,Vt.updateProjectionMatrix()}}function Xb(){mo=!0,$0.hidden=!0,hf.textContent="3D "+Z0+(Ss?" \xB7 \uD638\uD658":""),document.body.classList.add("ready")}function sf(s){console.error(s),Ke("loadProgress").textContent="3D \uBAA8\uB378\uC744 \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \uC0C8\uB85C\uACE0\uCE68\uD558\uAC70\uB098 WebGL \uC9C0\uC6D0 \uBE0C\uB77C\uC6B0\uC800\uB97C \uC0AC\uC6A9\uD574 \uC8FC\uC138\uC694.",$0.querySelector(".loader")?.remove(),hf.textContent="\uBAA8\uB378 \uC5F0\uACB0 \uC2E4\uD328"}function af(){if(!Ss){Dt?.domElement.remove();try{Dt?.dispose()}catch{}Dt=void 0,Ss=new zc(Ot,rr,Ci),rh(),vt&&Ss.setModel(vt),mo&&(hf.textContent="3D "+Z0+" \xB7 \uD638\uD658")}}function qb(){let s=Zm();try{try{Dt=new yc({alpha:!0,antialias:!0,powerPreference:"high-performance"}),Dt.setPixelRatio(ao),Dt.outputColorSpace=Pt,Dt.toneMapping=ti,Dt.setClearColor(0,0),Ot.appendChild(Dt.domElement),Dt.domElement.tabIndex=0,Dt.domElement.setAttribute("aria-label","\uB4DC\uB798\uADF8\uD558\uC5EC \uCE90\uB9AD\uD130 \uD68C\uC804"),Dt.debug.onShaderError=(e,t,n,i)=>{console.error("Shader fallback",e.getProgramInfoLog(t),e.getShaderInfoLog(n),e.getShaderInfoLog(i)),rf=!0},Dt.domElement.addEventListener("webglcontextlost",e=>{e.preventDefault(),af()})}catch{console.warn("WebGL unavailable: using CPU renderer"),af()}new ResizeObserver(rh).observe(Ot),rh(),new Vc().load(globalThis.__PILOT_ASSETS?.["pilot.glb"]||(Ci?"./pilot-ultra.glb":rr?"./pilot-lite.glb":"./pilot.glb"),async e=>{try{vt=e.scene,df=e.animations,Ra.add(vt),vt.updateMatrixWorld(!0),co=M0(vt),jm(vt,await s),lo=new Fc(vt),lo.setSettings(J0),Ss?.setModel(vt),Im(vt,()=>lo?.refreshBase()),or=new Mc(vt),qt=new Sc(vt,Ot),Q0=new Wc(vt);let t=["hair7","hair8"];of=new Kc(vt,[{chains:W0("coat"),stiff:15,loose:9,damping:.5,air:1.15,inertia:.29,weight:5,limit:.19,clear:.026,open:!0,inside:[Zc("thigh_l","calf_l",.08,.062),Zc("thigh_r","calf_r",.08,.062),Zc("calf_l","foot_l",.066,.059),Zc("calf_r","foot_r",.066,.059)]},{chains:W0("hair").filter(n=>!t.includes(n)),stiff:17,loose:9,damping:.6,air:1.35,inertia:.32,weight:18,limit:.26,guide:{depth:[-.142,-.196,-.176,-.148]}},{chains:t,stiff:25,loose:15,damping:.68,air:.78,inertia:.15,weight:6,limit:.19,lies:{on:Ta("Torso"),hold:[.15,.7,1,1],loose:[.014,.008,.006,.006],aside:[.03,.022,.018,.018]}}],Ta("spine_03")),wa=new ea(vt),Xb(),uo(ff,0),ji(ng),requestAnimationFrame(sg)}catch(t){sf(t)}},e=>{e.total&&(Ke("loadProgress").textContent="3D \uBAA8\uB378 "+Math.round(e.loaded/e.total*100)+"% \uBD88\uB7EC\uC624\uB294 \uC911")},sf)}catch(e){sf(e)}}function uo(s,e=0,t=!1){if(ff=s,eg=e,!wa)return;let n=df.find(r=>r.name===s);if(!n)return;let i=wa.clipAction(n);if(tf===i&&!t)i.isRunning()||i.reset().play();else{let r=tf;i.reset().setEffectiveTimeScale(1).setEffectiveWeight(1),i.setLoop(t?uc:dc,t?1:1/0),i.clampWhenFinished=t,i.play(),r&&r!==i&&i.crossFadeFrom(r,.22,!0),tf=i}Ke("motionState").textContent=Hb[s]||s,Ke("velocity").textContent=String(Math.round(e*100)/100)}function hi(s){qt?.active&&fh(!1),ih=s,lr=0,sr=0,vt&&(vt.position.y=0);let e=ef.find(t=>t.name===s)?.speed||0;uo(s,e),Un(".motion").forEach(t=>t.classList.toggle("active",t.dataset.clip===s)),Un("[data-gesture]").forEach(t=>t.classList.remove("active"))}function oo(s){if(mo){if(qt?.active&&fh(!1),lr=0,sr=0,vt&&(vt.position.y=0),Un("[data-gesture]").forEach(e=>e.classList.toggle("active",e.dataset.gesture===s)),s==="Jump_Start"){sr=.001,uo(s,0,!0);return}if(s==="Helm_Loop"){uo(s,0),lr=5.8;return}uo(s,0,!0),lr=(df.find(e=>e.name===s)?.duration||3)+.22}}function ji(s){s!=="blink"&&(ng=s);let e=co?.face;e&&(s==="blink"?(e.asleep=!1,e.blink()):(e.asleep=s==="sleep",e.mood=s==="smile"?1:0,s!=="sleep"&&e.blinkNow())),s!=="blink"&&Un("[data-face]").forEach(t=>t.classList.toggle("active",t.dataset.face===s))}function po(s){Gb=s;let e={full:[4.25,.88],bust:[1.98,1.35],face:[.89,1.57]};fo=e[s][0],Ri.set(0,e[s][1],0),Un("[data-view]").forEach(t=>t.classList.toggle("selected",t.dataset.view===s))}function Yb(){qn=!1,Ke("centerDot").hidden=!0,Ke("centerToggle").classList.remove("selected"),Ke("centerToggle").setAttribute("aria-pressed","false"),dh(),va=.12,ho=.04,ar=!1,Ke("orbitToggle").classList.remove("selected"),po("full")}var jc=0,X0=0,q0=new I,Kb=new I;function sg(s){if(!mo)return;requestAnimationFrame(sg);let e=jc?s-jc:16.7;if(jc&&e<(Dt?Ci?29:rr?14:0:Ci?29:rr?45:65)||(jc=s,!j0||document.hidden))return;let n=Math.min(.16,e/1e3);X0+=n,Dt&&rr&&($c=$c*.96+Math.min(e,100)*.04,z0++,z0>40&&s-V0>2200&&$c>(Ci?43:33)&&ao>1&&(ao=Math.max(1,ao-.12),rh(),V0=s,$c=Ci?33:25)),ar&&(va+=n*.35),Jc=_t.lerp(Jc,fo,1-Math.exp(-8*n)),ba.lerp(Ri,1-Math.exp(-10*n));let i=Math.max(1,.72/Vt.aspect),r=Jc*i;if(Vt.position.set(Math.sin(va)*Math.cos(ho)*r,Math.sin(ho)*r,Math.cos(va)*Math.cos(ho)*r).add(ba),Vt.lookAt(ba),Vt.updateMatrixWorld(!0),or?.restore(),wa&&!qt?.active&&(wa.update(n*ro),lr>0&&(lr-=n*ro,lr<=0&&hi(ih)),sr>0)){sr+=n*ro;let o=sr;vt&&(vt.position.y=o<.75?.31*Math.sin(Math.PI*o/.75):0),o>=.75&&ff!=="Jump_Land"&&uo("Jump_Land",0,!0),o>1.9&&(sr=0,hi(ih))}if(qt?.active||or?.update(n),vt?.updateMatrixWorld(!0),Q0?.update(),nf+=((qt?.active?0:eg*ro)-nf)*(1-Math.exp(-5*n)),q0.set(0,0,nf),vt&&of&&of.update(Ta("pelvis").getWorldPosition(Kb),q0,tg+nh,X0,n),nh*=Math.exp(-8*n),vt?.updateMatrixWorld(!0),lo?.update(n),co?.face.update(Vt,n),Ym(Vt),qt?.update(Vt),Dt){try{Dt.render(Ra,Vt)}catch(o){console.warn(o),rf=!0}rf&&af()}!Dt&&co&&Ss?.render(Vt,co.face,K0.dataset.scene||"day",s)}var Ii=new Map,Aa={x:0,y:0},Ma=0,Qc={x:0,y:0},oh=!1,ah=!1,Ea=!1,lf=Ke("poseToggle"),rg=Ke("poseReset"),$b=Ke("dragTip"),Sa=Ke("centerToggle"),og=Ke("centerDot");function dh(){$b.textContent=qt?.active?"\uC190\xB7\uBC1C\uC758 \uC810 \uB610\uB294 \uD314\uB2E4\uB9AC\uB97C \uB04C\uC5B4 \uC790\uC138 \uBCC0\uACBD":qn?"\uB4DC\uB798\uADF8\uB85C \uC911\uC2EC \uC774\uB3D9 \xB7 \uCE90\uB9AD\uD130\uB97C \uD0ED\uD574 \uC911\uC2EC \uC120\uD0DD":"\uD130\uCE58 \uBC18\uC751 \xB7 \uB4DC\uB798\uADF8 \uD68C\uC804 \xB7 \uB450 \uC190\uAC00\uB77D \uC774\uB3D9/\uD655\uB300"}function fh(s){qt&&(or?.restore(),qt.setActive(s),lf.classList.toggle("selected",s),lf.setAttribute("aria-pressed",String(s)),rg.hidden=!s,Ot.classList.toggle("posing",s),s&&(qn=!1,Sa.classList.remove("selected"),Sa.setAttribute("aria-pressed","false"),ar=!1,Ke("orbitToggle").classList.remove("selected"),po("full")),og.hidden=!qn,dh(),qt.update(Vt))}lf.onclick=()=>fh(!qt?.active);rg.onclick=()=>qt?.reset();Sa.onclick=()=>{qt?.active&&fh(!1),qn=!qn,Sa.classList.toggle("selected",qn),Sa.setAttribute("aria-pressed",String(qn)),og.hidden=!qn,dh()};Ke("centerReset").onclick=()=>{po("full"),dh()};function ph(s,e){let t=Ot.getBoundingClientRect();return new Oe((s-t.left)/t.width*2-1,1-(e-t.top)/t.height*2)}function cf(s,e){let t=2*Vt.position.distanceTo(ba)*Math.tan(Vt.fov*Math.PI/360)/Math.max(1,Ot.clientHeight);H0.setFromMatrixColumn(Vt.matrixWorld,0),G0.setFromMatrixColumn(Vt.matrixWorld,1),Ri.addScaledVector(H0,-s*t).addScaledVector(G0,e*t),Ri.x=_t.clamp(Ri.x,-1.5,1.5),Ri.y=_t.clamp(Ri.y,-.35,2.1),Ri.z=_t.clamp(Ri.z,-1.3,1.3)}function Zb(s,e){if(!or||qt?.active)return;let t=or.hit(ph(s,e),Vt);if(!t)return;if(qn){Ri.copy(t.point);return}or.trigger(t),lo?.touch(t.point,t.direction),nh=Math.min(.45,nh+.22),ji("smile"),co?.face.blink();let n=document.createElement("span");n.className="contact-dot";let i=Ot.getBoundingClientRect();n.style.left=s-i.left+"px",n.style.top=e-i.top+"px",Ot.appendChild(n),setTimeout(()=>n.remove(),440)}function ag(s,e,t){if(Ii.set(s,{x:e,y:t}),Ii.size===1)Aa={x:e,y:t},oh=!1,ah=!1,Ea=qt?.begin(ph(e,t),Vt)||!1;else if(Ii.size===2){oh=!0,qt?.end(),Ea=!1;let n=[...Ii.values()];Ma=Math.hypot(n[0].x-n[1].x,n[0].y-n[1].y),Qc={x:(n[0].x+n[1].x)/2,y:(n[0].y+n[1].y)/2}}ar=!1,Ke("orbitToggle").classList.remove("selected")}function lg(s,e,t){let n=Ii.get(s);if(!n)return;let i=e-n.x,r=t-n.y;if(n.x=e,n.y=t,Ii.size===1){if(oh)return;if(Math.hypot(e-Aa.x,t-Aa.y)>4&&(ah=!0),Ea){qt?.move(ph(e,t),Vt);return}if(!ah)return;qn?cf(i,r):(va-=i*.008,ho=_t.clamp(ho+r*.005,-1.1,1.1))}else if(Ii.size===2){let o=[...Ii.values()],a=Math.hypot(o[0].x-o[1].x,o[0].y-o[1].y),c={x:(o[0].x+o[1].x)/2,y:(o[0].y+o[1].y)/2};a&&Ma&&(fo=_t.clamp(fo*Ma/a,.48,9)),cf(c.x-Qc.x,c.y-Qc.y),Qc=c,Ma=a}}function mh(s,e,t,n=!1){Ea?(n||qt?.move(ph(e,t),Vt),qt?.end(),Ea=!1):!n&&!oh&&!ah&&Ii.size===1&&Math.hypot(e-Aa.x,t-Aa.y)<10&&mo&&Zb(e,t),Ii.delete(s),Ma=0}Ot.addEventListener("touchstart",s=>{s.preventDefault();for(let e of Array.from(s.changedTouches))ag(e.identifier,e.clientX,e.clientY)},{passive:!1});Ot.addEventListener("touchmove",s=>{s.preventDefault();for(let e of Array.from(s.changedTouches))lg(e.identifier,e.clientX,e.clientY)},{passive:!1});Ot.addEventListener("touchend",s=>{s.preventDefault();for(let e of Array.from(s.changedTouches))mh(e.identifier,e.clientX,e.clientY)},{passive:!1});Ot.addEventListener("touchcancel",s=>{for(let e of Array.from(s.changedTouches))mh(e.identifier,e.clientX,e.clientY,!0)},{passive:!1});Ot.addEventListener("pointerdown",s=>{if(s.pointerType!=="touch"){s.preventDefault();try{Ot.setPointerCapture(s.pointerId)}catch{}ag(s.pointerId,s.clientX,s.clientY)}});Ot.addEventListener("pointermove",s=>{s.pointerType!=="touch"&&lg(s.pointerId,s.clientX,s.clientY)});Ot.addEventListener("pointerup",s=>{s.pointerType!=="touch"&&mh(s.pointerId,s.clientX,s.clientY)});Ot.addEventListener("pointercancel",s=>{s.pointerType!=="touch"&&mh(s.pointerId,s.clientX,s.clientY,!0)});Ot.addEventListener("wheel",s=>{s.preventDefault(),s.shiftKey||qn?cf(s.deltaX,s.deltaY):fo=_t.clamp(fo*Math.exp(s.deltaY*.001),.48,9)},{passive:!1});Un(".motion").forEach(s=>s.onclick=()=>hi(s.dataset.clip));Un("[data-gesture]").forEach(s=>s.onclick=()=>oo(s.dataset.gesture));Un("[data-face]").forEach(s=>s.onclick=()=>ji(s.dataset.face));Un("[data-view]").forEach(s=>s.onclick=()=>po(s.dataset.view));Ke("resetView").onclick=Yb;Ke("orbitToggle").onclick=()=>{ar=!ar,Ke("orbitToggle").classList.toggle("selected",ar)};Ke("wind").oninput=s=>{let e=Number(s.target.value);tg=e*.008,Ke("windValue").textContent=e+"%"};for(let[s,e]of[["chest","chestBounce"],["hips","hipBounce"],["firmness","elasticFirmness"],["damping","elasticDamping"],["cloth","clothFollow"]]){let t=Ke(e);t&&(t.oninput=()=>{let n=Number(t.value);J0[s]=n/100,Ke(e+"Value").textContent=n+"%",lo?.setSettings({[s]:n/100})})}Ke("rate").oninput=s=>{ro=Number(s.target.value)/100,Ke("rateValue").textContent=ro.toFixed(2).replace(/0$/,"")+"\xD7"};document.addEventListener("keydown",s=>{if(s.target?.tagName?.match(/INPUT|TEXTAREA|BUTTON/))return;let e=so.indexOf(ih);s.key==="ArrowRight"&&(hi(so[(e+1)%so.length]),s.preventDefault()),s.key==="ArrowLeft"&&(hi(so[(e+so.length-1)%so.length]),s.preventDefault()),s.code==="Space"&&mo&&(oo("Jump_Start"),s.preventDefault())});Un("[data-scene]").forEach(s=>s.onclick=()=>{let e=s.dataset.scene;K0.dataset.scene=e,Un("[data-scene]").forEach(a=>a.classList.toggle("active",a===s));let t={night:[7838157,11586042,2505560,8436479],day:[16777215,16777215,7899804,14412023],sunset:[16765381,12034767,5651543,16757940]},[n,i,r,o]=t[e];Si.uAir.value.set(n).lerp(new Pe(16777215),.62),Si.uDusk.value.set(i).lerp(new Pe(16777215),.4),pf.material.color.set(r),hh.material.color.set(o)});var Y0=0,eh=Ke("chat");function jb(s){let e=Ke("speechBubble");e.textContent=s,e.hidden=!1,clearTimeout(Y0),Y0=window.setTimeout(()=>e.hidden=!0,4300)}function Jb(s){if(lh("pilot",s),jb(s),Ms&&"speechSynthesis"in window){window.speechSynthesis.cancel();let e=new SpeechSynthesisUtterance(s);e.lang="ko-KR",e.rate=.99,e.pitch=1.13;let t=window.speechSynthesis.getVoices().find(n=>n.lang.startsWith("ko"));t&&(e.voice=t),window.speechSynthesis.speak(e)}}function lh(s,e){let t=document.createElement("div");if(t.className="msg "+s,s==="pilot"){let i=document.createElement("div");i.className="mini",i.textContent="AP",t.appendChild(i)}let n=document.createElement("div");n.className="bubble",n.textContent=e,t.appendChild(n),eh.appendChild(t),eh.scrollTop=eh.scrollHeight}function Qb(s){let e=s.toLowerCase().replace(/\s/g,"");return/안녕|hello|hi[!?.]*$/.test(e)?(ji("smile"),"\uC548\uB155! \uB9CC\uB098\uC11C \uBC18\uAC00\uC6CC. \uAC19\uC774 \uC6C0\uC9C1\uC784\uC744 \uD655\uC778\uD574 \uBCFC\uAE4C?"):/일어나|눈떠|wake/.test(e)?(ji("neutral"),"\uB208 \uB5B4\uC5B4. \uB2E4\uC2DC \uC900\uBE44\uB410\uC5B4."):/눈감|자라|잠|sleep/.test(e)?(ji("sleep"),"\uC7A0\uAE50 \uB208\uC744 \uAC10\uC744\uAC8C."):/웃|미소|smile/.test(e)?(ji("smile"),"\uC774\uB807\uAC8C? \uAE30\uBD84\uC774 \uC870\uAE08 \uC88B\uC544\uC9C4 \uAC83 \uAC19\uC544."):/깜빡|blink/.test(e)?(ji("blink"),"\uC774\uB807\uAC8C \uB208\uC744 \uAE5C\uBE61\uC774\uBA74 \uB418\uC9C0?"):/멈춰|정지|가만|stop|대기/.test(e)?(hi("Idle_Loop"),"\uC54C\uC558\uC5B4. \uC5EC\uAE30\uC11C \uC7A0\uC2DC \uAE30\uB2E4\uB9B4\uAC8C."):/전력|질주|sprint/.test(e)?(hi("Sprint_Loop"),"\uCD5C\uB300 \uC18D\uB3C4\uB85C \uAC00\uBCFC\uAC8C!"):/달리|뛰어|run/.test(e)?(hi("Run_Loop"),"\uC88B\uC544, \uB2EC\uB824\uBCFC\uAC8C."):/조깅|jog/.test(e)?(hi("Jog_Loop"),"\uAC00\uBCCD\uAC8C \uC870\uAE45\uD560\uAC8C."):/산책|stroll/.test(e)?(hi("Stroll_Loop"),"\uCC9C\uCC9C\uD788 \uC0B0\uCC45\uD574 \uBCF4\uC790."):/걷|걸어|walk/.test(e)?(hi("Walk_Loop"),"\uC88B\uC544. \uBCF4\uD589 \uB3D9\uC791\uC744 \uBCF4\uC5EC\uC904\uAC8C."):/점프|jump/.test(e)?(oo("Jump_Start"),"\uD558\uB098, \uB458! \uC810\uD504!"):/뒤돌|돌아봐|look/.test(e)?(oo("Idle_Look"),"\uB4A4\uB97C \uD655\uC778\uD574 \uBCFC\uAC8C."):/장갑/.test(e)?(oo("Idle_Glove"),"\uC7A5\uAC11 \uC0C1\uD0DC\uB97C \uD655\uC778\uD560\uAC8C."):/조종|helm/.test(e)?(oo("Helm_Loop"),"\uC870\uC885\uC11D\uC5D0 \uC788\uB294 \uAC83\uCC98\uB7FC \uC6C0\uC9C1\uC5EC \uBCFC\uAC8C."):/얼굴|가까이|확대|close/.test(e)?(po("face"),"\uAC00\uAE4C\uC774\uC5D0\uC11C \uBD10\uB3C4 \uAD1C\uCC2E\uC544."):/전신|멀리/.test(e)?(po("full"),"\uC804\uC2E0\uC774 \uBCF4\uC774\uB3C4\uB85D \uD560\uAC8C."):/고마워|thanks/.test(e)?(ji("smile"),"\uB098\uB3C4 \uACE0\uB9C8\uC6CC. \uB610 \uD568\uAED8\uD558\uC790!"):/이름|누구|소개/.test(e)?"\uB098\uB294 PILOT\uC774\uC57C. \uCF54\uB4DC\uB85C \uB9CC\uB4E4\uC5B4\uC9C4 3D \uCE90\uB9AD\uD130\uC57C. \uC6C0\uC9C1\uC784\uACFC \uD45C\uC815\uC73C\uB85C \uB300\uB2F5\uD560 \uC218 \uC788\uC5B4.":"\uADF8 \uB9D0\uC740 \uC544\uC9C1 \uC798 \uBAA8\uB974\uACA0\uC5B4. \u201C\uC6C3\uC5B4\uC918\u201D, \u201C\uAC78\uC5B4\uBD10\u201D, \u201C\uC810\uD504\uD574\u201D, \u201C\uC5BC\uAD74 \uBCF4\uC5EC\uC918\u201D \uAC19\uC740 \uB9D0\uC5D0\uB294 \uBC18\uC751\uD560 \uC218 \uC788\uC5B4."}function cg(s){if(s=s.trim(),!s)return;lh("user",s);let e=Qb(s);setTimeout(()=>Jb(e),220)}Ke("chatForm").addEventListener("submit",s=>{s.preventDefault();let e=Ke("chatInput");cg(e.value),e.value="",e.focus()});Un("[data-prompt]").forEach(s=>s.onclick=()=>cg(s.dataset.prompt));function hg(){eh.replaceChildren(),lh("pilot","\uC548\uB155, \uB098\uB294 \uD30C\uC77C\uB7FF\uC774\uC57C. \uC6C0\uC9C1\uC784\uC774\uB098 \uD45C\uC815\uC744 \uC694\uCCAD\uD574 \uC918!"),lh("pilot","\uB4DC\uB798\uADF8\uD574\uC11C \uB0B4 \uBAA8\uC2B5\uC744 \uB3CC\uB824\uBCF4\uAC70\uB098 \uC544\uB798 \uBC84\uD2BC\uC73C\uB85C \uC9C1\uC811 \uC870\uC791\uD560 \uC218\uB3C4 \uC788\uC5B4.")}Ke("clearChat").onclick=()=>{window.speechSynthesis?.cancel(),hg(),Ke("speechBubble").hidden=!0};Ke("soundToggle").onclick=()=>{if(!("speechSynthesis"in window)){alert("\uC774 \uBE0C\uB77C\uC6B0\uC800\uC5D0\uC11C\uB294 \uC74C\uC131 \uC77D\uAE30\uAC00 \uC9C0\uC6D0\uB418\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.");return}Ms=!Ms,Ms||window.speechSynthesis.cancel(),Ke("soundToggle").classList.toggle("active",Ms),Ke("soundToggle").querySelector(".btn-text").textContent=Ms?"\uC74C\uC131 ON":"\uC74C\uC131 OFF",Ke("soundIcon").textContent=Ms?"\u266A":"\u2669",Ke("soundToggle").setAttribute("aria-pressed",String(Ms))};hg();Un('[data-scene="day"]')[0]?.click();qb()});export default eM();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
