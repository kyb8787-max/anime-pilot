import{a as Ct,b as O0}from"./chunk-APCGEOZB.js";function jn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(on[s&255]+on[s>>8&255]+on[s>>16&255]+on[s>>24&255]+"-"+on[e&255]+on[e>>8&255]+"-"+on[e>>16&15|64]+on[e>>24&255]+"-"+on[t&63|128]+on[t>>8&255]+"-"+on[t>>16&255]+on[t>>24&255]+on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]).toLowerCase()}function Qe(s,e,t){return Math.max(e,Math.min(t,s))}function eu(s,e){return(s%e+e)%e}function B0(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function k0(s,e,t){return s!==e?(t-s)/(e-s):0}function Mo(s,e,t){return(1-t)*s+t*e}function z0(s,e,t,n){return Mo(s,e,1-Math.exp(-t*n))}function V0(s,e=1){return e-Math.abs(eu(s,e*2)-e)}function H0(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function G0(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function W0(s,e){return s+Math.floor(Math.random()*(e-s+1))}function X0(s,e){return s+Math.random()*(e-s)}function q0(s){return s*(.5-Math.random())}function Y0(s){s!==void 0&&(Qd=s);let e=Qd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function $0(s){return s*bo}function K0(s){return s*Ns}function Z0(s){return(s&s-1)===0&&s!==0}function J0(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function j0(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Q0(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),g=o((n-e)/2);switch(i){case"XYX":s.set(a*h,c*u,c*d,a*l);break;case"YZY":s.set(c*d,a*h,c*u,a*l);break;case"ZXZ":s.set(c*u,c*d,a*h,a*l);break;case"XZX":s.set(a*h,c*g,c*f,a*l);break;case"YXY":s.set(c*f,a*h,c*g,a*l);break;case"ZYZ":s.set(c*g,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Zn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ut(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}function tu(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function wr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Ep(){let s=wr("canvas");return s.style.display="block",s}function Tr(s){s in tf||(tf[s]=!0,console.warn(s))}function Rp(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function eg(){let s={enabled:!0,workingColorSpace:jt,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===dt&&(i.r=Fi(i.r),i.g=Fi(i.g),i.b=Fi(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===dt&&(i.r=br(i.r),i.g=br(i.g),i.b=br(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Gi?wo:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return Tr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return Tr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[jt]:{primaries:e,whitePoint:n,transfer:wo,toXYZ:nf,fromXYZ:sf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:It},outputColorSpaceConfig:{drawingBufferColorSpace:It}},[It]:{primaries:e,whitePoint:n,transfer:dt,toXYZ:nf,fromXYZ:sf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:It}}}),s}function Fi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function br(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}function th(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Za.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function ih(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){ws.fromArray(s,r);let a=i.x*Math.abs(ws.x)+i.y*Math.abs(ws.y)+i.z*Math.abs(ws.z),c=e.dot(ws),l=t.dot(ws),h=n.dot(ws);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}function gh(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}function fg(s,e,t,n,i,r,o,a){let c;if(e.side===Qt?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,e.side===Qn,a),c===null)return null;Fa.copy(a),Fa.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(Fa);return l<t.near||l>t.far?null:{distance:l,point:Fa.clone(),object:s}}function Oa(s,e,t,n,i,r,o,a,c,l){s.getVertexPosition(a,La),s.getVertexPosition(c,Da),s.getVertexPosition(l,Na);let h=fg(s,e,t,n,La,Da,Na,mf);if(h){let u=new I;ts.getBarycoord(mf,La,Da,Na,u),i&&(h.uv=ts.getInterpolatedAttribute(i,a,c,l,u,new Xe)),r&&(h.uv1=ts.getInterpolatedAttribute(r,a,c,l,u,new Xe)),o&&(h.normal=ts.getInterpolatedAttribute(o,a,c,l,u,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new I,materialIndex:0};ts.getNormal(La,Da,Na,d.normal),h.face=d,h.barycoord=u}return h}function Xs(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function ln(s){let e={};for(let t=0;t<s.length;t++){let n=Xs(s[t]);for(let i in n)e[i]=n[i]}return e}function pg(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function nu(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}function Ha(s,e,t,n,i,r,o){let a=s.geometry.attributes.position;if(tl.fromBufferAttribute(a,i),nl.fromBufferAttribute(a,r),t.distanceSqToSegment(tl,nl,Mh,Ef)>n)return;Mh.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(Mh);if(!(l<e.near||l>e.far))return{distance:l,point:Ef.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}function Pf(s,e,t,n,i,r,o){let a=Rh.distanceSqToPoint(s);if(a<t){let c=new I;Rh.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}function Xa(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function wg(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Tg(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Lf(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)i[o++]=s[a+c]}return i}function Pp(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}function Ag(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return gi;case"vector":case"vector2":case"vector3":case"vector4":return _i;case"color":return Wo;case"quaternion":return xi;case"bool":case"boolean":return ki;case"string":return zi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Eg(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Ag(s.type);if(s.times===void 0){let t=[],n=[];Pp(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}function Of(s,e){return s.distance-e.distance}function Nh(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)Nh(r[o],e,t,!0)}}function ru(s,e,t,n){let i=Og(n);switch(t){case qh:return s*e;case Al:return s*e/i.components*i.byteLength;case El:return s*e/i.components*i.byteLength;case $h:return s*e*2/i.components*i.byteLength;case Rl:return s*e*2/i.components*i.byteLength;case Yh:return s*e*3/i.components*i.byteLength;case Nn:return s*e*4/i.components*i.byteLength;case Cl:return s*e*4/i.components*i.byteLength;case jo:case Qo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case ea:case ta:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Pl:case Dl:return Math.max(s,16)*Math.max(e,8)/4;case Il:case Ll:return Math.max(s,8)*Math.max(e,8)/2;case Nl:case Ul:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Fl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ol:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Bl:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case kl:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case zl:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Vl:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Hl:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Gl:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Wl:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Xl:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case ql:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Yl:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case $l:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Kl:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Zl:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Jl:case jl:case Ql:return Math.ceil(s/4)*Math.ceil(e/4)*16;case ec:case tc:return Math.ceil(s/4)*Math.ceil(e/4)*8;case nc:case ic:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Og(s){switch(s){case ii:case Hh:return{byteLength:1,components:1};case Br:case Gh:case kr:return{byteLength:2,components:1};case wl:case Tl:return{byteLength:2,components:4};case as:case Sl:case zn:return{byteLength:4,components:1};case Wh:case Xh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}var Bf,Uh,kf,Fh,zf,vi,Qn,Qt,Tn,Hi,Is,Oh,Bh,kh,Vf,ns,Hf,Gf,Wf,Xf,qf,Yf,$f,Kf,Ya,$a,Zf,Jf,jf,Qf,ep,tp,np,ip,sp,fl,pl,ml,Ps,gl,xl,_l,yl,zh,rp,op,ti,ap,lp,cp,hp,up,dp,fp,Ah,pp,Vh,Hs,Gs,vl,bl,Jo,is,di,Mr,Jt,Ml,Ws,fn,Or,ni,ii,Hh,Gh,Br,Sl,as,zn,kr,wl,Tl,zr,Wh,Xh,qh,Yh,Nn,Sr,Vr,Al,El,$h,Rl,Cl,jo,Qo,ea,ta,Il,Pl,Ll,Dl,Nl,Ul,Fl,Ol,Bl,kl,zl,Vl,Hl,Gl,Wl,Xl,ql,Yl,$l,Kl,Zl,Jl,jl,Ql,ec,tc,nc,ic,sc,rc,mp,Ls,Ds,qa,Rs,Cs,So,oc,gp,Kh,na,Hr,xp,_p,Zh,yp,Gi,It,jt,wo,dt,Es,Eh,vp,bp,Mp,Jh,Sp,wp,Tp,Ap,Ka,jh,Qh,Jn,To,pi,on,Qd,bo,Ns,Ot,Xe,it,I,Qc,ef,Ke,eh,tf,nf,sf,nt,ar,Za,tg,Ar,ng,nh,Wt,at,Ja,mi,Ao,ja,Dn,Ii,Yn,Ma,lr,cr,hr,Ki,Zi,Ss,fo,Sa,wa,ws,ig,po,sh,yn,Pi,rh,Ta,Ji,oh,Aa,ah,ss,qe,ur,$n,sg,rg,ji,Ea,In,rf,of,ei,Er,og,af,dr,Li,Ra,mo,ag,lg,lf,cf,hf,uf,cg,fr,lh,wt,Kn,Di,ch,Ni,pr,mr,df,hh,uh,dh,fh,ph,mh,ts,Cp,Qi,Ca,Ue,an,hg,vn,bn,zt,Ia,ug,Ht,Eo,Ro,Gt,dg,Bn,xh,gr,Pn,go,Kt,pn,ff,Ts,Pa,pf,La,Da,Na,_h,Ua,mf,Fa,St,Rr,Ip,mg,gg,mn,Co,es,gf,xf,Vt,xr,_r,Qa,Io,el,Ln,xg,Cr,Po,Ir,dn,Pr,_f,yf,vf,_g,bf,Ba,yh,Mf,vh,Mn,rs,Lo,Sf,yg,Do,os,yr,wf,ka,Tf,vg,xo,_o,No,bh,bg,Mg,kn,As,Sg,za,Lr,Dr,tl,nl,Af,yo,Va,Mh,Ef,Us,Rf,Cf,Uo,Fo,Nr,If,Rh,Ga,Wa,Oo,Bo,ko,zo,Vo,Fs,Ho,Oi,Sn,il,sl,Bi,rl,Go,ol,wn,ki,Wo,gi,al,xi,zi,_i,Os,fi,ll,Lp,yi,Ui,Ch,Ur,vr,cl,Bs,ks,Xo,Sh,Df,Nf,qo,Ih,Yo,Uf,vo,wh,Ph,$o,zs,Lh,Vs,Vi,Th,Ko,hl,ul,iu,Rg,su,Cg,Ig,Pg,Lg,Dg,Ng,Ug,Dh,mt,dl,Fg,Zo,Ff,Fr,ou=Ct(()=>{Bf=0,Uh=1,kf=2,Fh=1,zf=2,vi=3,Qn=0,Qt=1,Tn=2,Hi=0,Is=1,Oh=2,Bh=3,kh=4,Vf=5,ns=100,Hf=101,Gf=102,Wf=103,Xf=104,qf=200,Yf=201,$f=202,Kf=203,Ya=204,$a=205,Zf=206,Jf=207,jf=208,Qf=209,ep=210,tp=211,np=212,ip=213,sp=214,fl=0,pl=1,ml=2,Ps=3,gl=4,xl=5,_l=6,yl=7,zh=0,rp=1,op=2,ti=0,ap=1,lp=2,cp=3,hp=4,up=5,dp=6,fp=7,Ah="attached",pp="detached",Vh=300,Hs=301,Gs=302,vl=303,bl=304,Jo=306,is=1e3,di=1001,Mr=1002,Jt=1003,Ml=1004,Ws=1005,fn=1006,Or=1007,ni=1008,ii=1009,Hh=1010,Gh=1011,Br=1012,Sl=1013,as=1014,zn=1015,kr=1016,wl=1017,Tl=1018,zr=1020,Wh=35902,Xh=35899,qh=1021,Yh=1022,Nn=1023,Sr=1026,Vr=1027,Al=1028,El=1029,$h=1030,Rl=1031,Cl=1033,jo=33776,Qo=33777,ea=33778,ta=33779,Il=35840,Pl=35841,Ll=35842,Dl=35843,Nl=36196,Ul=37492,Fl=37496,Ol=37808,Bl=37809,kl=37810,zl=37811,Vl=37812,Hl=37813,Gl=37814,Wl=37815,Xl=37816,ql=37817,Yl=37818,$l=37819,Kl=37820,Zl=37821,Jl=36492,jl=36494,Ql=36495,ec=36283,tc=36284,nc=36285,ic=36286,sc=2200,rc=2201,mp=2202,Ls=2300,Ds=2301,qa=2302,Rs=2400,Cs=2401,So=2402,oc=2500,gp=2501,Kh=0,na=1,Hr=2,xp=3200,_p=3201,Zh=0,yp=1,Gi="",It="srgb",jt="srgb-linear",wo="linear",dt="srgb",Es=7680,Eh=519,vp=512,bp=513,Mp=514,Jh=515,Sp=516,wp=517,Tp=518,Ap=519,Ka=35044,jh=35048,Qh="300 es",Jn=2e3,To=2001,pi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Qd=1234567,bo=Math.PI/180,Ns=180/Math.PI;Ot={DEG2RAD:bo,RAD2DEG:Ns,generateUUID:jn,clamp:Qe,euclideanModulo:eu,mapLinear:B0,inverseLerp:k0,lerp:Mo,damp:z0,pingpong:V0,smoothstep:H0,smootherstep:G0,randInt:W0,randFloat:X0,randFloatSpread:q0,seededRandom:Y0,degToRad:$0,radToDeg:K0,isPowerOfTwo:Z0,ceilPowerOfTwo:J0,floorPowerOfTwo:j0,setQuaternionFromProperEuler:Q0,normalize:ut,denormalize:Zn},Xe=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},it=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],d=r[o+0],f=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=x;return}if(u!==x||c!==d||l!==f||h!==g){let m=1-a,p=c*d+l*f+h*g+u*x,b=p>=0?1:-1,w=1-p*p;if(w>Number.EPSILON){let A=Math.sqrt(w),E=Math.atan2(A,p*b);m=Math.sin(m*E)/A,a=Math.sin(a*E)/A}let y=a*b;if(c=c*m+d*y,l=l*m+f*y,h=h*m+g*y,u=u*m+x*y,m===1-a){let A=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=A,l*=A,h*=A,u*=A}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+h*u+c*f-l*d,e[t+1]=c*g+h*d+l*u-a*f,e[t+2]=l*g+h*f+a*d-c*u,e[t+3]=h*g-a*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),u=a(r/2),d=c(n/2),f=c(i/2),g=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-i)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ef.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ef.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),h=2*(a*t-r*i),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=i+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Qc.copy(this).projectOnVector(e),this.sub(Qc)}reflect(e){return this.sub(Qc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Qc=new I,ef=new it,Ke=class s{constructor(e,t,n,i,r,o,a,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l)}set(e,t,n,i,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],x=i[0],m=i[3],p=i[6],b=i[1],w=i[4],y=i[7],A=i[2],E=i[5],C=i[8];return r[0]=o*x+a*b+c*A,r[3]=o*m+a*w+c*E,r[6]=o*p+a*y+c*C,r[1]=l*x+h*b+u*A,r[4]=l*m+h*w+u*E,r[7]=l*p+h*y+u*C,r[2]=d*x+f*b+g*A,r[5]=d*m+f*w+g*E,r[8]=d*p+f*y+g*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,g=t*u+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(i*l-h*n)*x,e[2]=(a*n-i*o)*x,e[3]=d*x,e[4]=(h*t-i*c)*x,e[5]=(i*r-a*t)*x,e[6]=f*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(eh.makeScale(e,t)),this}rotate(e){return this.premultiply(eh.makeRotation(-e)),this}translate(e,t){return this.premultiply(eh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},eh=new Ke;tf={};nf=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sf=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);nt=eg();Za=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ar===void 0&&(ar=wr("canvas")),ar.width=e.width,ar.height=e.height;let i=ar.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=ar}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=wr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Fi(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Fi(t[n]/255)*255):t[n]=Fi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},tg=0,Ar=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:tg++}),this.uuid=jn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(th(i[o].image)):r.push(th(i[o]))}else r=th(i);n.url=r}return t||(e.images[this.uuid]=n),n}};ng=0,nh=new I,Wt=class s extends pi{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=di,i=di,r=fn,o=ni,a=Nn,c=ii,l=s.DEFAULT_ANISOTROPY,h=Gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ng++}),this.uuid=jn(),this.name="",this.source=new Ar(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Xe(0,0),this.repeat=new Xe(1,1),this.center=new Xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(nh).x}get height(){return this.source.getSize(nh).y}get depth(){return this.source.getSize(nh).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Vh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case is:e.x=e.x-Math.floor(e.x);break;case di:e.x=e.x<0?0:1;break;case Mr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case is:e.y=e.y-Math.floor(e.y);break;case di:e.y=e.y<0?0:1;break;case Mr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Wt.DEFAULT_IMAGE=null;Wt.DEFAULT_MAPPING=Vh;Wt.DEFAULT_ANISOTROPY=1;at=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(l+1)/2,y=(f+1)/2,A=(p+1)/2,E=(h+d)/4,C=(u+x)/4,P=(g+m)/4;return w>y&&w>A?w<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(w),i=E/n,r=C/n):y>A?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=E/i,r=P/i):A<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(A),n=C/r,i=P/r),this.set(n,i,r,t),this}let b=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(u-x)/b,this.z=(d-h)/b,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this.w=Qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this.w=Qe(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ja=class extends pi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new at(0,0,e,t),this.scissorTest=!1,this.viewport=new at(0,0,e,t);let i={width:e,height:t,depth:n.depth},r=new Wt(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:fn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Ar(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},mi=class extends Ja{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ao=class extends Wt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},ja=class extends Wt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Dn=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Yn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Yn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Yn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Yn):Yn.fromBufferAttribute(r,o),Yn.applyMatrix4(e.matrixWorld),this.expandByPoint(Yn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ma.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ma.copy(n.boundingBox)),Ma.applyMatrix4(e.matrixWorld),this.union(Ma)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Yn),Yn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(fo),Sa.subVectors(this.max,fo),lr.subVectors(e.a,fo),cr.subVectors(e.b,fo),hr.subVectors(e.c,fo),Ki.subVectors(cr,lr),Zi.subVectors(hr,cr),Ss.subVectors(lr,hr);let t=[0,-Ki.z,Ki.y,0,-Zi.z,Zi.y,0,-Ss.z,Ss.y,Ki.z,0,-Ki.x,Zi.z,0,-Zi.x,Ss.z,0,-Ss.x,-Ki.y,Ki.x,0,-Zi.y,Zi.x,0,-Ss.y,Ss.x,0];return!ih(t,lr,cr,hr,Sa)||(t=[1,0,0,0,1,0,0,0,1],!ih(t,lr,cr,hr,Sa))?!1:(wa.crossVectors(Ki,Zi),t=[wa.x,wa.y,wa.z],ih(t,lr,cr,hr,Sa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Yn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Yn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ii),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ii=[new I,new I,new I,new I,new I,new I,new I,new I],Yn=new I,Ma=new Dn,lr=new I,cr=new I,hr=new I,Ki=new I,Zi=new I,Ss=new I,fo=new I,Sa=new I,wa=new I,ws=new I;ig=new Dn,po=new I,sh=new I,yn=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):ig.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;po.subVectors(e,this.center);let t=po.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(po,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(sh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(po.copy(e.center).add(sh)),this.expandByPoint(po.copy(e.center).sub(sh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Pi=new I,rh=new I,Ta=new I,Ji=new I,oh=new I,Aa=new I,ah=new I,ss=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Pi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Pi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Pi.copy(this.origin).addScaledVector(this.direction,t),Pi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){rh.copy(e).add(t).multiplyScalar(.5),Ta.copy(t).sub(e).normalize(),Ji.copy(this.origin).sub(rh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ta),a=Ji.dot(this.direction),c=-Ji.dot(Ta),l=Ji.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*c-a,d=o*a-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(rh).addScaledVector(Ta,d),f}intersectSphere(e,t){Pi.subVectors(e.center,this.origin);let n=Pi.dot(this.direction),i=Pi.dot(Pi)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Pi)!==null}intersectTriangle(e,t,n,i,r){oh.subVectors(t,e),Aa.subVectors(n,e),ah.crossVectors(oh,Aa);let o=this.direction.dot(ah),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ji.subVectors(this.origin,e);let c=a*this.direction.dot(Aa.crossVectors(Ji,Aa));if(c<0)return null;let l=a*this.direction.dot(oh.cross(Ji));if(l<0||c+l>o)return null;let h=-a*Ji.dot(ah);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qe=class s{constructor(e,t,n,i,r,o,a,c,l,h,u,d,f,g,x,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l,h,u,d,f,g,x,m)}set(e,t,n,i,r,o,a,c,l,h,u,d,f,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/ur.setFromMatrixColumn(e,0).length(),r=1/ur.setFromMatrixColumn(e,1).length(),o=1/ur.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,g=a*h,x=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+g*l,t[5]=d-x*l,t[9]=-a*c,t[2]=x-d*l,t[6]=g+f*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,g=l*h,x=l*u;t[0]=d+x*a,t[4]=g*a-f,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=x+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,g=l*h,x=l*u;t[0]=d-x*a,t[4]=-o*u,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=x-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*h,f=o*u,g=a*h,x=a*u;t[0]=c*h,t[4]=g*l-f,t[8]=d*l+x,t[1]=c*u,t[5]=x*l+d,t[9]=f*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,f=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=x-d*u,t[8]=g*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=f*u+g,t[10]=d-x*u}else if(e.order==="XZY"){let d=o*c,f=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+x,t[5]=o*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=a*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(sg,e,rg)}lookAt(e,t,n){let i=this.elements;return In.subVectors(e,t),In.lengthSq()===0&&(In.z=1),In.normalize(),ji.crossVectors(n,In),ji.lengthSq()===0&&(Math.abs(n.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),ji.crossVectors(n,In)),ji.normalize(),Ea.crossVectors(In,ji),i[0]=ji.x,i[4]=Ea.x,i[8]=In.x,i[1]=ji.y,i[5]=Ea.y,i[9]=In.y,i[2]=ji.z,i[6]=Ea.z,i[10]=In.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],b=n[3],w=n[7],y=n[11],A=n[15],E=i[0],C=i[4],P=i[8],M=i[12],S=i[1],L=i[5],k=i[9],G=i[13],B=i[2],$=i[6],H=i[10],j=i[14],q=i[3],le=i[7],pe=i[11],Le=i[15];return r[0]=o*E+a*S+c*B+l*q,r[4]=o*C+a*L+c*$+l*le,r[8]=o*P+a*k+c*H+l*pe,r[12]=o*M+a*G+c*j+l*Le,r[1]=h*E+u*S+d*B+f*q,r[5]=h*C+u*L+d*$+f*le,r[9]=h*P+u*k+d*H+f*pe,r[13]=h*M+u*G+d*j+f*Le,r[2]=g*E+x*S+m*B+p*q,r[6]=g*C+x*L+m*$+p*le,r[10]=g*P+x*k+m*H+p*pe,r[14]=g*M+x*G+m*j+p*Le,r[3]=b*E+w*S+y*B+A*q,r[7]=b*C+w*L+y*$+A*le,r[11]=b*P+w*k+y*H+A*pe,r[15]=b*M+w*G+y*j+A*Le,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+r*c*u-i*l*u-r*a*d+n*l*d+i*a*f-n*c*f)+x*(+t*c*f-t*l*d+r*o*d-i*o*f+i*l*h-r*c*h)+m*(+t*l*u-t*a*f-r*o*u+n*o*f+r*a*h-n*l*h)+p*(-i*a*h-t*c*u+t*a*d+i*o*u-n*o*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],x=e[13],m=e[14],p=e[15],b=u*m*l-x*d*l+x*c*f-a*m*f-u*c*p+a*d*p,w=g*d*l-h*m*l-g*c*f+o*m*f+h*c*p-o*d*p,y=h*x*l-g*u*l+g*a*f-o*x*f-h*a*p+o*u*p,A=g*u*c-h*x*c-g*a*d+o*x*d+h*a*m-o*u*m,E=t*b+n*w+i*y+r*A;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/E;return e[0]=b*C,e[1]=(x*d*r-u*m*r-x*i*f+n*m*f+u*i*p-n*d*p)*C,e[2]=(a*m*r-x*c*r+x*i*l-n*m*l-a*i*p+n*c*p)*C,e[3]=(u*c*r-a*d*r-u*i*l+n*d*l+a*i*f-n*c*f)*C,e[4]=w*C,e[5]=(h*m*r-g*d*r+g*i*f-t*m*f-h*i*p+t*d*p)*C,e[6]=(g*c*r-o*m*r-g*i*l+t*m*l+o*i*p-t*c*p)*C,e[7]=(o*d*r-h*c*r+h*i*l-t*d*l-o*i*f+t*c*f)*C,e[8]=y*C,e[9]=(g*u*r-h*x*r-g*n*f+t*x*f+h*n*p-t*u*p)*C,e[10]=(o*x*r-g*a*r+g*n*l-t*x*l-o*n*p+t*a*p)*C,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*f-t*a*f)*C,e[12]=A*C,e[13]=(h*x*i-g*u*i+g*n*d-t*x*d-h*n*m+t*u*m)*C,e[14]=(g*a*i-o*x*i-g*n*c+t*x*c+o*n*m-t*a*m)*C,e[15]=(o*u*i-h*a*i+h*n*c-t*u*c-o*n*d+t*a*d)*C,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,g=r*u,x=o*h,m=o*u,p=a*u,b=c*l,w=c*h,y=c*u,A=n.x,E=n.y,C=n.z;return i[0]=(1-(x+p))*A,i[1]=(f+y)*A,i[2]=(g-w)*A,i[3]=0,i[4]=(f-y)*E,i[5]=(1-(d+p))*E,i[6]=(m+b)*E,i[7]=0,i[8]=(g+w)*C,i[9]=(m-b)*C,i[10]=(1-(d+x))*C,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=ur.set(i[0],i[1],i[2]).length(),o=ur.set(i[4],i[5],i[6]).length(),a=ur.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],$n.copy(this);let l=1/r,h=1/o,u=1/a;return $n.elements[0]*=l,$n.elements[1]*=l,$n.elements[2]*=l,$n.elements[4]*=h,$n.elements[5]*=h,$n.elements[6]*=h,$n.elements[8]*=u,$n.elements[9]*=u,$n.elements[10]*=u,t.setFromRotationMatrix($n),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=Jn,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-i),d=(t+e)/(t-e),f=(n+i)/(n-i),g,x;if(c)g=r/(o-r),x=o*r/(o-r);else if(a===Jn)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===To)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=Jn,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-i),d=-(t+e)/(t-e),f=-(n+i)/(n-i),g,x;if(c)g=1/(o-r),x=o/(o-r);else if(a===Jn)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===To)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ur=new I,$n=new qe,sg=new I(0,0,0),rg=new I(1,1,1),ji=new I,Ea=new I,In=new I,rf=new qe,of=new it,ei=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Qe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Qe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return rf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(rf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return of.setFromEuler(this),this.setFromQuaternion(of,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ei.DEFAULT_ORDER="XYZ";Er=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},og=0,af=new I,dr=new it,Li=new qe,Ra=new I,mo=new I,ag=new I,lg=new it,lf=new I(1,0,0),cf=new I(0,1,0),hf=new I(0,0,1),uf={type:"added"},cg={type:"removed"},fr={type:"childadded",child:null},lh={type:"childremoved",child:null},wt=class s extends pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:og++}),this.uuid=jn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new I,t=new ei,n=new it,i=new I(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new qe},normalMatrix:{value:new Ke}}),this.matrix=new qe,this.matrixWorld=new qe,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Er,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return dr.setFromAxisAngle(e,t),this.quaternion.multiply(dr),this}rotateOnWorldAxis(e,t){return dr.setFromAxisAngle(e,t),this.quaternion.premultiply(dr),this}rotateX(e){return this.rotateOnAxis(lf,e)}rotateY(e){return this.rotateOnAxis(cf,e)}rotateZ(e){return this.rotateOnAxis(hf,e)}translateOnAxis(e,t){return af.copy(e).applyQuaternion(this.quaternion),this.position.add(af.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(lf,e)}translateY(e){return this.translateOnAxis(cf,e)}translateZ(e){return this.translateOnAxis(hf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Li.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ra.copy(e):Ra.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),mo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Li.lookAt(mo,Ra,this.up):Li.lookAt(Ra,mo,this.up),this.quaternion.setFromRotationMatrix(Li),i&&(Li.extractRotation(i.matrixWorld),dr.setFromRotationMatrix(Li),this.quaternion.premultiply(dr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(uf),fr.child=e,this.dispatchEvent(fr),fr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(cg),lh.child=e,this.dispatchEvent(lh),lh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Li.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Li.multiply(e.parent.matrixWorld)),e.applyMatrix4(Li),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(uf),fr.child=e,this.dispatchEvent(fr),fr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mo,e,ag),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mo,lg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};wt.DEFAULT_UP=new I(0,1,0);wt.DEFAULT_MATRIX_AUTO_UPDATE=!0;wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Kn=new I,Di=new I,ch=new I,Ni=new I,pr=new I,mr=new I,df=new I,hh=new I,uh=new I,dh=new I,fh=new at,ph=new at,mh=new at,ts=class s{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Kn.subVectors(e,t),i.cross(Kn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Kn.subVectors(i,t),Di.subVectors(n,t),ch.subVectors(e,t);let o=Kn.dot(Kn),a=Kn.dot(Di),c=Kn.dot(ch),l=Di.dot(Di),h=Di.dot(ch),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,g=(o*h-a*c)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Ni)===null?!1:Ni.x>=0&&Ni.y>=0&&Ni.x+Ni.y<=1}static getInterpolation(e,t,n,i,r,o,a,c){return this.getBarycoord(e,t,n,i,Ni)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ni.x),c.addScaledVector(o,Ni.y),c.addScaledVector(a,Ni.z),c)}static getInterpolatedAttribute(e,t,n,i,r,o){return fh.setScalar(0),ph.setScalar(0),mh.setScalar(0),fh.fromBufferAttribute(e,t),ph.fromBufferAttribute(e,n),mh.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(fh,r.x),o.addScaledVector(ph,r.y),o.addScaledVector(mh,r.z),o}static isFrontFacing(e,t,n,i){return Kn.subVectors(n,t),Di.subVectors(e,t),Kn.cross(Di).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Kn.subVectors(this.c,this.b),Di.subVectors(this.a,this.b),Kn.cross(Di).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;pr.subVectors(i,n),mr.subVectors(r,n),hh.subVectors(e,n);let c=pr.dot(hh),l=mr.dot(hh);if(c<=0&&l<=0)return t.copy(n);uh.subVectors(e,i);let h=pr.dot(uh),u=mr.dot(uh);if(h>=0&&u<=h)return t.copy(i);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(pr,o);dh.subVectors(e,r);let f=pr.dot(dh),g=mr.dot(dh);if(g>=0&&f<=g)return t.copy(r);let x=f*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(mr,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return df.subVectors(r,i),a=(u-h)/(u-h+(f-g)),t.copy(i).addScaledVector(df,a);let p=1/(m+x+d);return o=x*p,a=d*p,t.copy(n).addScaledVector(pr,o).addScaledVector(mr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Cp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qi={h:0,s:0,l:0},Ca={h:0,s:0,l:0};Ue=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=It){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=nt.workingColorSpace){return this.r=e,this.g=t,this.b=n,nt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=nt.workingColorSpace){if(e=eu(e,1),t=Qe(t,0,1),n=Qe(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=gh(o,r,e+1/3),this.g=gh(o,r,e),this.b=gh(o,r,e-1/3)}return nt.colorSpaceToWorking(this,i),this}setStyle(e,t=It){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=It){let n=Cp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Fi(e.r),this.g=Fi(e.g),this.b=Fi(e.b),this}copyLinearToSRGB(e){return this.r=br(e.r),this.g=br(e.g),this.b=br(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=It){return nt.workingToColorSpace(an.copy(this),e),Math.round(Qe(an.r*255,0,255))*65536+Math.round(Qe(an.g*255,0,255))*256+Math.round(Qe(an.b*255,0,255))}getHexString(e=It){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.workingToColorSpace(an.copy(this),t);let n=an.r,i=an.g,r=an.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=nt.workingColorSpace){return nt.workingToColorSpace(an.copy(this),t),e.r=an.r,e.g=an.g,e.b=an.b,e}getStyle(e=It){nt.workingToColorSpace(an.copy(this),e);let t=an.r,n=an.g,i=an.b;return e!==It?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Qi),this.setHSL(Qi.h+e,Qi.s+t,Qi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Qi),e.getHSL(Ca);let n=Mo(Qi.h,Ca.h,t),i=Mo(Qi.s,Ca.s,t),r=Mo(Qi.l,Ca.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},an=new Ue;Ue.NAMES=Cp;hg=0,vn=class extends pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hg++}),this.uuid=jn(),this.name="",this.type="Material",this.blending=Is,this.side=Qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ya,this.blendDst=$a,this.blendEquation=ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=Ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Eh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Es,this.stencilZFail=Es,this.stencilZPass=Es,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Is&&(n.blending=this.blending),this.side!==Qn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ya&&(n.blendSrc=this.blendSrc),this.blendDst!==$a&&(n.blendDst=this.blendDst),this.blendEquation!==ns&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ps&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Eh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Es&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Es&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Es&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},bn=class extends vn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.combine=zh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},zt=new I,Ia=new Xe,ug=0,Ht=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ug++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ka,this.updateRanges=[],this.gpuType=zn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ia.fromBufferAttribute(this,t),Ia.applyMatrix3(e),this.setXY(t,Ia.x,Ia.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix3(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Zn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ut(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Zn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Zn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Zn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Zn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array),i=ut(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array),i=ut(i,this.array),r=ut(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ka&&(e.usage=this.usage),e}},Eo=class extends Ht{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Ro=class extends Ht{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Gt=class extends Ht{constructor(e,t,n){super(new Float32Array(e),t,n)}},dg=0,Bn=new qe,xh=new wt,gr=new I,Pn=new Dn,go=new Dn,Kt=new I,pn=class s extends pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dg++}),this.uuid=jn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(tu(e)?Ro:Eo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ke().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Bn.makeRotationFromQuaternion(e),this.applyMatrix4(Bn),this}rotateX(e){return Bn.makeRotationX(e),this.applyMatrix4(Bn),this}rotateY(e){return Bn.makeRotationY(e),this.applyMatrix4(Bn),this}rotateZ(e){return Bn.makeRotationZ(e),this.applyMatrix4(Bn),this}translate(e,t,n){return Bn.makeTranslation(e,t,n),this.applyMatrix4(Bn),this}scale(e,t,n){return Bn.makeScale(e,t,n),this.applyMatrix4(Bn),this}lookAt(e){return xh.lookAt(e),xh.updateMatrix(),this.applyMatrix4(xh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gr).negate(),this.translate(gr.x,gr.y,gr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Gt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Dn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Pn.setFromBufferAttribute(r),this.morphTargetsRelative?(Kt.addVectors(this.boundingBox.min,Pn.min),this.boundingBox.expandByPoint(Kt),Kt.addVectors(this.boundingBox.max,Pn.max),this.boundingBox.expandByPoint(Kt)):(this.boundingBox.expandByPoint(Pn.min),this.boundingBox.expandByPoint(Pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let n=this.boundingSphere.center;if(Pn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];go.setFromBufferAttribute(a),this.morphTargetsRelative?(Kt.addVectors(Pn.min,go.min),Pn.expandByPoint(Kt),Kt.addVectors(Pn.max,go.max),Pn.expandByPoint(Kt)):(Pn.expandByPoint(go.min),Pn.expandByPoint(go.max))}Pn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Kt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Kt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Kt.fromBufferAttribute(a,l),c&&(gr.fromBufferAttribute(e,l),Kt.add(gr)),i=Math.max(i,n.distanceToSquared(Kt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ht(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let P=0;P<n.count;P++)a[P]=new I,c[P]=new I;let l=new I,h=new I,u=new I,d=new Xe,f=new Xe,g=new Xe,x=new I,m=new I;function p(P,M,S){l.fromBufferAttribute(n,P),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,S),d.fromBufferAttribute(r,P),f.fromBufferAttribute(r,M),g.fromBufferAttribute(r,S),h.sub(l),u.sub(l),f.sub(d),g.sub(d);let L=1/(f.x*g.y-g.x*f.y);isFinite(L)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(L),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(L),a[P].add(x),a[M].add(x),a[S].add(x),c[P].add(m),c[M].add(m),c[S].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let P=0,M=b.length;P<M;++P){let S=b[P],L=S.start,k=S.count;for(let G=L,B=L+k;G<B;G+=3)p(e.getX(G+0),e.getX(G+1),e.getX(G+2))}let w=new I,y=new I,A=new I,E=new I;function C(P){A.fromBufferAttribute(i,P),E.copy(A);let M=a[P];w.copy(M),w.sub(A.multiplyScalar(A.dot(M))).normalize(),y.crossVectors(E,M);let L=y.dot(c[P])<0?-1:1;o.setXYZW(P,w.x,w.y,w.z,L)}for(let P=0,M=b.length;P<M;++P){let S=b[P],L=S.start,k=S.count;for(let G=L,B=L+k;G<B;G+=3)C(e.getX(G+0)),C(e.getX(G+1)),C(e.getX(G+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ht(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new I,r=new I,o=new I,a=new I,c=new I,l=new I,h=new I,u=new I;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Kt.fromBufferAttribute(e,t),Kt.normalize(),e.setXYZ(t,Kt.x,Kt.y,Kt.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*h;for(let p=0;p<h;p++)d[g++]=l[f++]}return new Ht(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(i[c]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ff=new qe,Ts=new ss,Pa=new yn,pf=new I,La=new I,Da=new I,Na=new I,_h=new I,Ua=new I,mf=new I,Fa=new I,St=class extends wt{constructor(e=new pn,t=new bn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){Ua.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(_h.fromBufferAttribute(u,e),o?Ua.addScaledVector(_h,h):Ua.addScaledVector(_h.sub(t),h))}t.add(Ua)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Pa.copy(n.boundingSphere),Pa.applyMatrix4(r),Ts.copy(e.ray).recast(e.near),!(Pa.containsPoint(Ts.origin)===!1&&(Ts.intersectSphere(Pa,pf)===null||Ts.origin.distanceToSquared(pf)>(e.far-e.near)**2))&&(ff.copy(r).invert(),Ts.copy(e.ray).applyMatrix4(ff),!(n.boundingBox!==null&&Ts.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ts)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],b=Math.max(m.start,f.start),w=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let y=b,A=w;y<A;y+=3){let E=a.getX(y),C=a.getX(y+1),P=a.getX(y+2);i=Oa(this,p,e,n,l,h,u,E,C,P),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let b=a.getX(m),w=a.getX(m+1),y=a.getX(m+2);i=Oa(this,o,e,n,l,h,u,b,w,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],b=Math.max(m.start,f.start),w=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let y=b,A=w;y<A;y+=3){let E=y,C=y+1,P=y+2;i=Oa(this,p,e,n,l,h,u,E,C,P),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let b=m,w=m+1,y=m+2;i=Oa(this,o,e,n,l,h,u,b,w,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};Rr=class s extends pn{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new Gt(l,3)),this.setAttribute("normal",new Gt(h,3)),this.setAttribute("uv",new Gt(u,2));function g(x,m,p,b,w,y,A,E,C,P,M){let S=y/C,L=A/P,k=y/2,G=A/2,B=E/2,$=C+1,H=P+1,j=0,q=0,le=new I;for(let pe=0;pe<H;pe++){let Le=pe*L-G;for(let X=0;X<$;X++){let ne=X*S-k;le[x]=ne*b,le[m]=Le*w,le[p]=B,l.push(le.x,le.y,le.z),le[x]=0,le[m]=0,le[p]=E>0?1:-1,h.push(le.x,le.y,le.z),u.push(X/C),u.push(1-pe/P),j+=1}}for(let pe=0;pe<P;pe++)for(let Le=0;Le<C;Le++){let X=d+Le+$*pe,ne=d+Le+$*(pe+1),de=d+(Le+1)+$*(pe+1),fe=d+(Le+1)+$*pe;c.push(X,ne,fe),c.push(ne,de,fe),q+=6}a.addGroup(f,q,M),f+=q,d+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};Ip={clone:Xs,merge:ln},mg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mn=class extends vn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mg,this.fragmentShader=gg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Xs(e.uniforms),this.uniformsGroups=pg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Co=class extends wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qe,this.projectionMatrix=new qe,this.projectionMatrixInverse=new qe,this.coordinateSystem=Jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},es=new I,gf=new Xe,xf=new Xe,Vt=class extends Co{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ns*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(bo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ns*2*Math.atan(Math.tan(bo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){es.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(es.x,es.y).multiplyScalar(-e/es.z),es.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(es.x,es.y).multiplyScalar(-e/es.z)}getViewSize(e,t){return this.getViewBounds(e,gf,xf),t.subVectors(xf,gf)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(bo*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},xr=-90,_r=1,Qa=class extends wt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Vt(xr,_r,e,t);i.layers=this.layers,this.add(i);let r=new Vt(xr,_r,e,t);r.layers=this.layers,this.add(r);let o=new Vt(xr,_r,e,t);o.layers=this.layers,this.add(o);let a=new Vt(xr,_r,e,t);a.layers=this.layers,this.add(a);let c=new Vt(xr,_r,e,t);c.layers=this.layers,this.add(c);let l=new Vt(xr,_r,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Jn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===To)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Io=class extends Wt{constructor(e=[],t=Hs,n,i,r,o,a,c,l,h){super(e,t,n,i,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},el=class extends mi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Io(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Rr(5,5,5),r=new mn({name:"CubemapFromEquirect",uniforms:Xs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Qt,blending:Hi});r.uniforms.tEquirect.value=t;let o=new St(i,r),a=t.minFilter;return t.minFilter===ni&&(t.minFilter=fn),new Qa(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},Ln=class extends wt{constructor(){super(),this.isGroup=!0,this.type="Group"}},xg={type:"move"},Cr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ln,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ln,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ln,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(xg)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ln;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Po=class extends wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ei,this.environmentIntensity=1,this.environmentRotation=new ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ir=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ka,this.updateRanges=[],this.version=0,this.uuid=jn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=jn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=jn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},dn=new I,Pr=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix4(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyNormalMatrix(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.transformDirection(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Zn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ut(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Zn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Zn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Zn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Zn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array),i=ut(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array),i=ut(i,this.array),r=ut(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Ht(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},_f=new I,yf=new at,vf=new at,_g=new I,bf=new qe,Ba=new I,yh=new yn,Mf=new qe,vh=new ss,Mn=class extends St{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ah,this.bindMatrix=new qe,this.bindMatrixInverse=new qe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Dn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ba),this.boundingBox.expandByPoint(Ba)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new yn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ba),this.boundingSphere.expandByPoint(Ba)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yh.copy(this.boundingSphere),yh.applyMatrix4(i),e.ray.intersectsSphere(yh)!==!1&&(Mf.copy(i).invert(),vh.copy(e.ray).applyMatrix4(Mf),!(this.boundingBox!==null&&vh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,vh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new at,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ah?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===pp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;yf.fromBufferAttribute(i.attributes.skinIndex,e),vf.fromBufferAttribute(i.attributes.skinWeight,e),_f.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=vf.getComponent(r);if(o!==0){let a=yf.getComponent(r);bf.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(_g.copy(_f).applyMatrix4(bf),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},rs=class extends wt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Lo=class extends Wt{constructor(e=null,t=1,n=1,i,r,o,a,c,l=Jt,h=Jt,u,d){super(null,o,a,c,l,h,i,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Sf=new qe,yg=new qe,Do=class s{constructor(e=[],t=[]){this.uuid=jn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new qe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new qe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:yg;Sf.multiplyMatrices(a,t[r]),Sf.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Lo(t,e,e,Nn,zn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new rs),this.bones.push(o),this.boneInverses.push(new qe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},os=class extends Ht{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},yr=new qe,wf=new qe,ka=[],Tf=new Dn,vg=new qe,xo=new St,_o=new yn,No=class extends St{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new os(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,vg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Dn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,yr),Tf.copy(e.boundingBox).applyMatrix4(yr),this.boundingBox.union(Tf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new yn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,yr),_o.copy(e.boundingSphere).applyMatrix4(yr),this.boundingSphere.union(_o)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(xo.geometry=this.geometry,xo.material=this.material,xo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_o.copy(this.boundingSphere),_o.applyMatrix4(n),e.ray.intersectsSphere(_o)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,yr),wf.multiplyMatrices(n,yr),xo.matrixWorld=wf,xo.raycast(e,ka);for(let o=0,a=ka.length;o<a;o++){let c=ka[o];c.instanceId=r,c.object=this,t.push(c)}ka.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new os(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Lo(new Float32Array(i*this.count),i,this.count,Al,zn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},bh=new I,bg=new I,Mg=new Ke,kn=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=bh.subVectors(n,t).cross(bg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(bh),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Mg.getNormalMatrix(e),i=this.coplanarPoint(bh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},As=new yn,Sg=new Xe(.5,.5),za=new I,Lr=class{constructor(e=new kn,t=new kn,n=new kn,i=new kn,r=new kn,o=new kn){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Jn,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],x=r[9],m=r[10],p=r[11],b=r[12],w=r[13],y=r[14],A=r[15];if(i[0].setComponents(l-o,f-h,p-g,A-b).normalize(),i[1].setComponents(l+o,f+h,p+g,A+b).normalize(),i[2].setComponents(l+a,f+u,p+x,A+w).normalize(),i[3].setComponents(l-a,f-u,p-x,A-w).normalize(),n)i[4].setComponents(c,d,m,y).normalize(),i[5].setComponents(l-c,f-d,p-m,A-y).normalize();else if(i[4].setComponents(l-c,f-d,p-m,A-y).normalize(),t===Jn)i[5].setComponents(l+c,f+d,p+m,A+y).normalize();else if(t===To)i[5].setComponents(c,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),As.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),As.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(As)}intersectsSprite(e){As.center.set(0,0,0);let t=Sg.distanceTo(e.center);return As.radius=.7071067811865476+t,As.applyMatrix4(e.matrixWorld),this.intersectsSphere(As)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(za.x=i.normal.x>0?e.max.x:e.min.x,za.y=i.normal.y>0?e.max.y:e.min.y,za.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(za)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Dr=class extends vn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ue(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},tl=new I,nl=new I,Af=new qe,yo=new ss,Va=new yn,Mh=new I,Ef=new I,Us=class extends wt{constructor(e=new pn,t=new Dr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)tl.fromBufferAttribute(t,i-1),nl.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=tl.distanceTo(nl);e.setAttribute("lineDistance",new Gt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Va.copy(n.boundingSphere),Va.applyMatrix4(i),Va.radius+=r,e.ray.intersectsSphere(Va)===!1)return;Af.copy(i).invert(),yo.copy(e.ray).applyMatrix4(Af);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=f,m=g-1;x<m;x+=l){let p=h.getX(x),b=h.getX(x+1),w=Ha(this,e,yo,c,p,b,x);w&&t.push(w)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(f),p=Ha(this,e,yo,c,x,m,g-1);p&&t.push(p)}}else{let f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let x=f,m=g-1;x<m;x+=l){let p=Ha(this,e,yo,c,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=Ha(this,e,yo,c,g-1,f,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};Rf=new I,Cf=new I,Uo=class extends Us{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Rf.fromBufferAttribute(t,i),Cf.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Rf.distanceTo(Cf);e.setAttribute("lineDistance",new Gt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Fo=class extends Us{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Nr=class extends vn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},If=new qe,Rh=new ss,Ga=new yn,Wa=new I,Oo=class extends wt{constructor(e=new pn,t=new Nr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ga.copy(n.boundingSphere),Ga.applyMatrix4(i),Ga.radius+=r,e.ray.intersectsSphere(Ga)===!1)return;If.copy(i).invert(),Rh.copy(e.ray).applyMatrix4(If);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=d,x=f;g<x;g++){let m=l.getX(g);Wa.fromBufferAttribute(u,m),Pf(Wa,m,c,i,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,x=f;g<x;g++)Wa.fromBufferAttribute(u,g),Pf(Wa,g,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};Bo=class extends Wt{constructor(e,t,n,i,r,o,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},ko=class extends Wt{constructor(e,t,n=as,i,r,o,a=Jt,c=Jt,l,h=Sr,u=1){if(h!==Sr&&h!==Vr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,i,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ar(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},zo=class extends Wt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Vo=class s extends pn{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,x=[],m=n/2,p=0;b(),o===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new Gt(u,3)),this.setAttribute("normal",new Gt(d,3)),this.setAttribute("uv",new Gt(f,2));function b(){let y=new I,A=new I,E=0,C=(t-e)/n;for(let P=0;P<=r;P++){let M=[],S=P/r,L=S*(t-e)+e;for(let k=0;k<=i;k++){let G=k/i,B=G*c+a,$=Math.sin(B),H=Math.cos(B);A.x=L*$,A.y=-S*n+m,A.z=L*H,u.push(A.x,A.y,A.z),y.set($,C,H).normalize(),d.push(y.x,y.y,y.z),f.push(G,1-S),M.push(g++)}x.push(M)}for(let P=0;P<i;P++)for(let M=0;M<r;M++){let S=x[M][P],L=x[M+1][P],k=x[M+1][P+1],G=x[M][P+1];(e>0||M!==0)&&(h.push(S,L,G),E+=3),(t>0||M!==r-1)&&(h.push(L,k,G),E+=3)}l.addGroup(p,E,0),p+=E}function w(y){let A=g,E=new Xe,C=new I,P=0,M=y===!0?e:t,S=y===!0?1:-1;for(let k=1;k<=i;k++)u.push(0,m*S,0),d.push(0,S,0),f.push(.5,.5),g++;let L=g;for(let k=0;k<=i;k++){let B=k/i*c+a,$=Math.cos(B),H=Math.sin(B);C.x=M*H,C.y=m*S,C.z=M*$,u.push(C.x,C.y,C.z),d.push(0,S,0),E.x=$*.5+.5,E.y=H*.5*S+.5,f.push(E.x,E.y),g++}for(let k=0;k<i;k++){let G=A+k,B=L+k;y===!0?h.push(B,B+1,G):h.push(B+1,B,G),P+=3}l.addGroup(p,P,y===!0?1:2),p+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Fs=class s extends pn{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,u=e/a,d=t/c,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let b=p*d-o;for(let w=0;w<l;w++){let y=w*u-r;g.push(y,-b,0),x.push(0,0,1),m.push(w/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let b=0;b<a;b++){let w=b+l*p,y=b+l*(p+1),A=b+1+l*(p+1),E=b+1+l*p;f.push(w,y,E),f.push(y,A,E)}this.setIndex(f),this.setAttribute("position",new Gt(g,3)),this.setAttribute("normal",new Gt(x,3)),this.setAttribute("uv",new Gt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},Ho=class s extends pn{constructor(e=.5,t=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],c=[],l=[],h=[],u=e,d=(t-e)/i,f=new I,g=new Xe;for(let x=0;x<=i;x++){for(let m=0;m<=n;m++){let p=r+m/n*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let x=0;x<i;x++){let m=x*(n+1);for(let p=0;p<n;p++){let b=p+m,w=b,y=b+n+1,A=b+n+2,E=b+1;a.push(w,y,E),a.push(y,A,E)}}this.setIndex(a),this.setAttribute("position",new Gt(c,3)),this.setAttribute("normal",new Gt(l,3)),this.setAttribute("uv",new Gt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Oi=class extends vn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zh,this.normalScale=new Xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Sn=class extends Oi{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Xe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Qe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ue(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ue(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ue(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},il=class extends vn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},sl=class extends vn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};Bi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},rl=class extends Bi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Rs,endingEnd:Rs}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Cs:r=e,a=2*t-n;break;case So:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Cs:o=e,c=2*n-t;break;case So:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(i-t),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,b=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,w=(-1-f)*m+(1.5+f)*x+.5*g,y=f*m-f*x;for(let A=0;A!==a;++A)r[A]=p*o[h+A]+b*o[l+A]+w*o[c+A]+y*o[u+A];return r}},Go=class extends Bi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},ol=class extends Bi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},wn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Xa(t,this.TimeBufferType),this.values=Xa(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Xa(e.times,Array),values:Xa(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ol(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Go(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new rl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ls:t=this.InterpolantFactoryMethodDiscrete;break;case Ds:t=this.InterpolantFactoryMethodLinear;break;case qa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ls;case this.InterpolantFactoryMethodLinear:return Ds;case this.InterpolantFactoryMethodSmooth:return qa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&wg(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===qa,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(i)c=!0;else{let u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[d+g]||x!==t[f+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};wn.prototype.ValueTypeName="";wn.prototype.TimeBufferType=Float32Array;wn.prototype.ValueBufferType=Float32Array;wn.prototype.DefaultInterpolation=Ds;ki=class extends wn{constructor(e,t,n){super(e,t,n)}};ki.prototype.ValueTypeName="bool";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=Ls;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;Wo=class extends wn{constructor(e,t,n,i){super(e,t,n,i)}};Wo.prototype.ValueTypeName="color";gi=class extends wn{constructor(e,t,n,i){super(e,t,n,i)}};gi.prototype.ValueTypeName="number";al=class extends Bi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t),l=e*a;for(let h=l+a;l!==h;l+=4)it.slerpFlat(r,0,o,l-a,o,l,c);return r}},xi=class extends wn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new al(this.times,this.values,this.getValueSize(),e)}};xi.prototype.ValueTypeName="quaternion";xi.prototype.InterpolantFactoryMethodSmooth=void 0;zi=class extends wn{constructor(e,t,n){super(e,t,n)}};zi.prototype.ValueTypeName="string";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=Ls;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;_i=class extends wn{constructor(e,t,n,i){super(e,t,n,i)}};_i.prototype.ValueTypeName="vector";Os=class{constructor(e="",t=-1,n=[],i=oc){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=jn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Eg(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(wn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=Tg(c);c=Lf(c,1,h),l=Lf(l,1,h),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new gi(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],h=l.name.match(r);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(l)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,f,g,x){if(f.length!==0){let m=[],p=[];Pp(f,m,p,g),m.length!==0&&x.push(new u(d,m,p))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let d=l[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let x=0;x<d[g].morphTargets.length;x++)f[d[g].morphTargets[x]]=-1;for(let x in f){let m=[],p=[];for(let b=0;b!==d[g].morphTargets.length;++b){let w=d[g];m.push(w.time),p.push(w.morphTarget===x?1:0)}i.push(new gi(".morphTargetInfluence["+x+"]",m,p))}c=f.length*o}else{let f=".bones["+t[u].name+"]";n(_i,f+".position",d,"pos",i),n(xi,f+".quaternion",d,"rot",i),n(_i,f+".scale",d,"scl",i)}}return i.length===0?null:new this(r,c,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};fi={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},ll=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Lp=new ll,yi=class{constructor(e){this.manager=e!==void 0?e:Lp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};yi.DEFAULT_MATERIAL_NAME="__DEFAULT";Ui={},Ch=class extends Error{constructor(e,t){super(e),this.response=t}},Ur=class extends yi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=fi.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Ui[e]!==void 0){Ui[e].push({onLoad:t,onProgress:n,onError:i});return}Ui[e]=[],Ui[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Ui[e],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0,x=0,m=new ReadableStream({start(p){b();function b(){u.read().then(({done:w,value:y})=>{if(w)p.close();else{x+=y.byteLength;let A=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:f});for(let E=0,C=h.length;E<C;E++){let P=h[E];P.onProgress&&P.onProgress(A)}p.enqueue(y),b()}},w=>{p.error(w)})}}});return new Response(m)}else throw new Ch(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(g=>f.decode(g))}}}).then(l=>{fi.add(`file:${e}`,l);let h=Ui[e];delete Ui[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(l)}}).catch(l=>{let h=Ui[e];if(h===void 0)throw this.manager.itemError(e),l;delete Ui[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},vr=new WeakMap,cl=class extends yi{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=fi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=vr.get(o);u===void 0&&(u=[],vr.set(o,u)),u.push({onLoad:t,onError:i})}return o}let a=wr("img");function c(){h(),t&&t(this);let u=vr.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}vr.delete(this),r.manager.itemEnd(e)}function l(u){h(),i&&i(u),fi.remove(`image:${e}`);let d=vr.get(this)||[];for(let f=0;f<d.length;f++){let g=d[f];g.onError&&g.onError(u)}vr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),fi.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}},Bs=class extends yi{constructor(e){super(e)}load(e,t,n,i){let r=new Wt,o=new cl(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},ks=class extends wt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Xo=class extends ks{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Sh=new qe,Df=new I,Nf=new I,qo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Xe(512,512),this.mapType=ii,this.map=null,this.mapPass=null,this.matrix=new qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Lr,this._frameExtents=new Xe(1,1),this._viewportCount=1,this._viewports=[new at(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Df.setFromMatrixPosition(e.matrixWorld),t.position.copy(Df),Nf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Nf),t.updateMatrixWorld(),Sh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Sh,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Sh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ih=class extends qo{constructor(){super(new Vt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Ns*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Yo=class extends ks{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Ih}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Uf=new qe,vo=new I,wh=new I,Ph=class extends qo{constructor(){super(new Vt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Xe(4,2),this._viewportCount=6,this._viewports=[new at(2,1,1,1),new at(0,1,1,1),new at(3,1,1,1),new at(1,1,1,1),new at(3,0,1,1),new at(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),vo.setFromMatrixPosition(e.matrixWorld),n.position.copy(vo),wh.copy(n.position),wh.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(wh),n.updateMatrixWorld(),i.makeTranslation(-vo.x,-vo.y,-vo.z),Uf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Uf,n.coordinateSystem,n.reversedDepth)}},$o=class extends ks{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Ph}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},zs=class extends Co{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Lh=class extends qo{constructor(){super(new zs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Vs=class extends ks{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.shadow=new Lh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Vi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Th=new WeakMap,Ko=class extends yi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=fi.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{if(Th.has(o)===!0)i&&i(Th.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return fi.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),Th.set(c,l),fi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});fi.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},hl=class extends Vt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},ul=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,r,o;switch(t){case"quaternion":i=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,r=e*i+i,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[r+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,r,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let c=t*this._origIndex;this._mixBufferRegion(n,i,c,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){a.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let r=n,o=i;r!==o;++r)t[r]=t[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,r){if(i>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,i){it.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,r){let o=this._workIndex*r;it.multiplyQuaternionsFlat(e,o,e,t,e,n),it.slerpFlat(e,t,e,t,e,o,i)}_lerp(e,t,n,i,r){let o=1-i;for(let a=0;a!==r;++a){let c=t+a;e[c]=e[c]*o+e[n+a]*i}}_lerpAdditive(e,t,n,i,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[n+o]*i}}},iu="\\[\\]\\.:\\/",Rg=new RegExp("["+iu+"]","g"),su="[^"+iu+"]",Cg="[^"+iu.replace("\\.","")+"]",Ig=/((?:WC+[\/:])*)/.source.replace("WC",su),Pg=/(WCOD+)?/.source.replace("WCOD",Cg),Lg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",su),Dg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",su),Ng=new RegExp("^"+Ig+Pg+Lg+Dg+"$"),Ug=["material","materials","bones","map"],Dh=class{constructor(e,t,n){let i=n||mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},mt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Rg,"")}static parseTrackName(e){let t=Ng.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Ug.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[i];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};mt.Composite=Dh;mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};mt.prototype.GetterByBindingType=[mt.prototype._getValue_direct,mt.prototype._getValue_array,mt.prototype._getValue_arrayElement,mt.prototype._getValue_toArray];mt.prototype.SetterByBindingTypeAndVersioning=[[mt.prototype._setValue_direct,mt.prototype._setValue_direct_setNeedsUpdate,mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_array,mt.prototype._setValue_array_setNeedsUpdate,mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_arrayElement,mt.prototype._setValue_arrayElement_setNeedsUpdate,mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_fromArray,mt.prototype._setValue_fromArray_setNeedsUpdate,mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];dl=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let r=t.tracks,o=r.length,a=new Array(o),c={endingStart:Rs,endingEnd:Rs};for(let l=0;l!==o;++l){let h=r[l].createInterpolant(null);a[l]=h,h.settings=c}this._interpolantSettings=c,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=rc,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let i=this._clip.duration,r=e._clip.duration,o=r/i,a=i/r;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,r=i.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);let c=a.parameterPositions,l=a.sampleValues;return c[0]=r,c[1]=r+n,l[0]=e/o,l[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let c=(e-r)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case gp:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(o),l[h].accumulateAdditive(a);break;case oc:default:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(o),l[h].accumulate(i,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,r=this._loopCount,o=n===mp;if(e===0)return r===-1?i:o&&(r&1)===1?t-i:i;if(n===sc){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=t||i<0){let a=Math.floor(i/t);i-=t*a,r+=Math.abs(a);let c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let l=e<0;this._setEndings(l,!l,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(o&&(r&1)===1)return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings;n?(i.endingStart=Cs,i.endingEnd=Cs):(e?i.endingStart=this.zeroSlopeAtStart?Cs:Rs:i.endingStart=So,t?i.endingEnd=this.zeroSlopeAtEnd?Cs:Rs:i.endingEnd=So)}_scheduleFading(e,t,n){let i=this._mixer,r=i.time,o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,c=o.sampleValues;return a[0]=r,c[0]=t,a[1]=r+e,c[1]=n,this}},Fg=new Float32Array(1),Zo=class extends pi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,r=i.length,o=e._propertyBindings,a=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName,h=l[c];h===void 0&&(h={},l[c]=h);for(let u=0;u!==r;++u){let d=i[u],f=d.name,g=h[f];if(g!==void 0)++g.referenceCount,o[u]=g;else{if(g=o[u],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,c,f));continue}let x=t&&t._propertyBindings[u].binding.parsedPath;g=new ul(mt.create(n,f,x),d.ValueTypeName,d.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,c,f),o[u]=g}a[u].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,r=this._actionsByClip[i];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,r=this._actionsByClip,o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=i.length,i.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o[r],c=a.knownActions,l=c[c.length-1],h=e._byClipCacheIndex;l._byClipCacheIndex=h,c[h]=l,c.pop(),e._byClipCacheIndex=null;let u=a.actionByRoot,d=(e._localRoot||this._root).uuid;delete u[d],c.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,r=this._bindings,o=i[t];o===void 0&&(o={},i[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[i],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[i]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new Go(new Float32Array(2),new Float32Array(2),1,Fg),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,r=t[i];e.__cacheIndex=i,t[i]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let i=t||this._root,r=i.uuid,o=typeof e=="string"?Os.findByName(i,e):e,a=o!==null?o.uuid:e,c=this._actionsByClip[a],l=null;if(n===void 0&&(o!==null?n=o.blendMode:n=oc),c!==void 0){let u=c.actionByRoot[r];if(u!==void 0&&u.blendMode===n)return u;l=c.knownActions[0],o===null&&(o=l._clip)}if(o===null)return null;let h=new dl(this,o,t,n);return this._bindAction(h,l),this._addInactiveAction(h,a,r),h}existingAction(e,t){let n=t||this._root,i=n.uuid,r=typeof e=="string"?Os.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(i,e,r,o);let a=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)a[l].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){let o=r.knownActions;for(let a=0,c=o.length;a!==c;++a){let l=o[a];this._deactivateAction(l);let h=l._cacheIndex,u=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(l)}delete i[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,c=a[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}let i=this._bindingsByRootAndName,r=i[t];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},Ff=new qe,Fr=class{constructor(e,t,n=0,i=1/0){this.ray=new ss(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Er,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ff.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ff),this}intersectObject(e,t=!0,n=[]){return Nh(e,this,n,t),n.sort(Of),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)Nh(e[i],this,n,t);return n.sort(Of),n}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180")});function nm(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function kg(s){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=s.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(s.bindBuffer(l,a),u.length===0)s.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let x=u[f];s.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(s.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}function vy(s,e,t,n,i,r,o){let a=new Ue(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function g(w){let y=w.isScene===!0?w.background:null;return y&&y.isTexture&&(y=(w.backgroundBlurriness>0?t:e).get(y)),y}function x(w){let y=!1,A=g(w);A===null?p(a,c):A&&A.isColor&&(p(A,1),y=!0);let E=s.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(w,y){let A=g(y);A&&(A.isCubeTexture||A.mapping===Jo)?(h===void 0&&(h=new St(new Rr(1,1,1),new mn({name:"BackgroundCubeMaterial",uniforms:Xs(bi.backgroundCube.uniforms),vertexShader:bi.backgroundCube.vertexShader,fragmentShader:bi.backgroundCube.fragmentShader,side:Qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,C,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),qs.copy(y.backgroundRotation),qs.x*=-1,qs.y*=-1,qs.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(qs.y*=-1,qs.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(yy.makeRotationFromEuler(qs)),h.material.toneMapped=nt.getTransfer(A.colorSpace)!==dt,(u!==A||d!==A.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=A,d=A.version,f=s.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new St(new Fs(2,2),new mn({name:"BackgroundMaterial",uniforms:Xs(bi.background.uniforms),vertexShader:bi.background.vertexShader,fragmentShader:bi.background.fragmentShader,side:Qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=nt.getTransfer(A.colorSpace)!==dt,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||d!==A.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,u=A,d=A.version,f=s.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function p(w,y){w.getRGB(ac,nu(s)),n.buffers.color.setClear(ac.r,ac.g,ac.b,y,o)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(w,y=1){a.set(w),c=y,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(w){c=w,p(a,c)},render:x,addToRenderList:m,dispose:b}}function by(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,o=!1;function a(S,L,k,G,B){let $=!1,H=u(G,k,L);r!==H&&(r=H,l(r.object)),$=f(S,G,k,B),$&&g(S,G,k,B),B!==null&&e.update(B,s.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,y(S,L,k,G),B!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function c(){return s.createVertexArray()}function l(S){return s.bindVertexArray(S)}function h(S){return s.deleteVertexArray(S)}function u(S,L,k){let G=k.wireframe===!0,B=n[S.id];B===void 0&&(B={},n[S.id]=B);let $=B[L.id];$===void 0&&($={},B[L.id]=$);let H=$[G];return H===void 0&&(H=d(c()),$[G]=H),H}function d(S){let L=[],k=[],G=[];for(let B=0;B<t;B++)L[B]=0,k[B]=0,G[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:k,attributeDivisors:G,object:S,attributes:{},index:null}}function f(S,L,k,G){let B=r.attributes,$=L.attributes,H=0,j=k.getAttributes();for(let q in j)if(j[q].location>=0){let pe=B[q],Le=$[q];if(Le===void 0&&(q==="instanceMatrix"&&S.instanceMatrix&&(Le=S.instanceMatrix),q==="instanceColor"&&S.instanceColor&&(Le=S.instanceColor)),pe===void 0||pe.attribute!==Le||Le&&pe.data!==Le.data)return!0;H++}return r.attributesNum!==H||r.index!==G}function g(S,L,k,G){let B={},$=L.attributes,H=0,j=k.getAttributes();for(let q in j)if(j[q].location>=0){let pe=$[q];pe===void 0&&(q==="instanceMatrix"&&S.instanceMatrix&&(pe=S.instanceMatrix),q==="instanceColor"&&S.instanceColor&&(pe=S.instanceColor));let Le={};Le.attribute=pe,pe&&pe.data&&(Le.data=pe.data),B[q]=Le,H++}r.attributes=B,r.attributesNum=H,r.index=G}function x(){let S=r.newAttributes;for(let L=0,k=S.length;L<k;L++)S[L]=0}function m(S){p(S,0)}function p(S,L){let k=r.newAttributes,G=r.enabledAttributes,B=r.attributeDivisors;k[S]=1,G[S]===0&&(s.enableVertexAttribArray(S),G[S]=1),B[S]!==L&&(s.vertexAttribDivisor(S,L),B[S]=L)}function b(){let S=r.newAttributes,L=r.enabledAttributes;for(let k=0,G=L.length;k<G;k++)L[k]!==S[k]&&(s.disableVertexAttribArray(k),L[k]=0)}function w(S,L,k,G,B,$,H){H===!0?s.vertexAttribIPointer(S,L,k,B,$):s.vertexAttribPointer(S,L,k,G,B,$)}function y(S,L,k,G){x();let B=G.attributes,$=k.getAttributes(),H=L.defaultAttributeValues;for(let j in $){let q=$[j];if(q.location>=0){let le=B[j];if(le===void 0&&(j==="instanceMatrix"&&S.instanceMatrix&&(le=S.instanceMatrix),j==="instanceColor"&&S.instanceColor&&(le=S.instanceColor)),le!==void 0){let pe=le.normalized,Le=le.itemSize,X=e.get(le);if(X===void 0)continue;let ne=X.buffer,de=X.type,fe=X.bytesPerElement,O=de===s.INT||de===s.UNSIGNED_INT||le.gpuType===Sl;if(le.isInterleavedBufferAttribute){let z=le.data,se=z.stride,re=le.offset;if(z.isInstancedInterleavedBuffer){for(let ce=0;ce<q.locationSize;ce++)p(q.location+ce,z.meshPerAttribute);S.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let ce=0;ce<q.locationSize;ce++)m(q.location+ce);s.bindBuffer(s.ARRAY_BUFFER,ne);for(let ce=0;ce<q.locationSize;ce++)w(q.location+ce,Le/q.locationSize,de,pe,se*fe,(re+Le/q.locationSize*ce)*fe,O)}else{if(le.isInstancedBufferAttribute){for(let z=0;z<q.locationSize;z++)p(q.location+z,le.meshPerAttribute);S.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let z=0;z<q.locationSize;z++)m(q.location+z);s.bindBuffer(s.ARRAY_BUFFER,ne);for(let z=0;z<q.locationSize;z++)w(q.location+z,Le/q.locationSize,de,pe,Le*fe,Le/q.locationSize*z*fe,O)}}else if(H!==void 0){let pe=H[j];if(pe!==void 0)switch(pe.length){case 2:s.vertexAttrib2fv(q.location,pe);break;case 3:s.vertexAttrib3fv(q.location,pe);break;case 4:s.vertexAttrib4fv(q.location,pe);break;default:s.vertexAttrib1fv(q.location,pe)}}}}b()}function A(){P();for(let S in n){let L=n[S];for(let k in L){let G=L[k];for(let B in G)h(G[B].object),delete G[B];delete L[k]}delete n[S]}}function E(S){if(n[S.id]===void 0)return;let L=n[S.id];for(let k in L){let G=L[k];for(let B in G)h(G[B].object),delete G[B];delete L[k]}delete n[S.id]}function C(S){for(let L in n){let k=n[L];if(k[S.id]===void 0)continue;let G=k[S.id];for(let B in G)h(G[B].object),delete G[B];delete k[S.id]}}function P(){M(),o=!0,r!==i&&(r=i,l(r.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:P,resetDefaultState:M,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:m,disableUnusedAttributes:b}}function My(s,e,t){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,n,1)}function c(l,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];t.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Sy(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(C){return!(C!==Nn&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let P=C===kr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==ii&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==zn&&!P)}function c(C){if(C==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),b=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),w=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,E=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:w,maxFragmentUniforms:y,vertexTextures:A,maxSamples:E}}function wy(s){let e=this,t=null,n=0,i=!1,r=!1,o=new kn,a=new Ke,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!i||g===null||g.length===0||r&&!m)r?h(null):l();else{let b=r?0:n,w=b*4,y=p.clippingState||null;c.value=y,y=h(g,d,w,f);for(let A=0;A!==w;++A)y[A]=t[A];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=f+x*4,b=d.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let w=0,y=f;w!==x;++w,y+=4)o.copy(u[w]).applyMatrix4(b,a),o.normal.toArray(m,y),m[y+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function Ty(s){let e=new WeakMap;function t(o,a){return a===vl?o.mapping=Hs:a===bl&&(o.mapping=Gs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===vl||a===bl)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new el(c.height);return l.fromEquirectangularTexture(s,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}function Ey(s){let e=[],t=[],n=[],i=s,r=s-Wr+1+Dp.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);t.push(a);let c=1/a;o>s-Wr?c=Dp[o-s+Wr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,x=3,m=2,p=1,b=new Float32Array(x*g*f),w=new Float32Array(m*g*f),y=new Float32Array(p*g*f);for(let E=0;E<f;E++){let C=E%3*2/3-1,P=E>2?0:-1,M=[C,P,0,C+2/3,P,0,C+2/3,P+1,0,C,P,0,C+2/3,P+1,0,C,P+1,0];b.set(M,x*g*E),w.set(d,m*g*E);let S=[E,E,E,E,E,E];y.set(S,p*g*E)}let A=new pn;A.setAttribute("position",new Ht(b,x)),A.setAttribute("uv",new Ht(w,m)),A.setAttribute("faceIndex",new Ht(y,p)),e.push(A),i>Wr&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Fp(s,e,t){let n=new mi(s,e,t);return n.texture.mapping=Jo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function lc(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function Ry(s,e,t){let n=new Float32Array(Ks),i=new I(0,1,0);return new mn({name:"SphericalGaussianBlur",defines:{n:Ks,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:bu(),fragmentShader:`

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
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function Op(){return new mn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:bu(),fragmentShader:`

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
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function Bp(){return new mn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:bu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function bu(){return`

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
	`}function Cy(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===vl||c===bl,h=c===Hs||c===Gs;if(l||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new hc(s)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&i(f)?(t===null&&(t=new hc(s)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Iy(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Tr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Py(s,e,t,n){let i={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete i[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let f in d)e.update(d[f],s.ARRAY_BUFFER)}function l(u){let d=[],f=u.index,g=u.attributes.position,x=0;if(f!==null){let b=f.array;x=f.version;for(let w=0,y=b.length;w<y;w+=3){let A=b[w+0],E=b[w+1],C=b[w+2];d.push(A,E,E,C,C,A)}}else if(g!==void 0){let b=g.array;x=g.version;for(let w=0,y=b.length/3-1;w<y;w+=3){let A=w+0,E=w+1,C=w+2;d.push(A,E,E,C,C,A)}}else return;let m=new(tu(d)?Ro:Eo)(d,1);m.version=x;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Ly(s,e,t){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){s.drawElements(n,f,r,d*o),t.update(f,n,1)}function l(d,f,g){g!==0&&(s.drawElementsInstanced(n,f,r,d*o,g),t.update(f,n,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function u(d,f,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,g);let p=0;for(let b=0;b<g;b++)p+=f[b]*x[b];t.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Dy(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Ny(s,e,t){let n=new WeakMap,i=new at;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let M=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],w=0;f===!0&&(w=1),g===!0&&(w=2),x===!0&&(w=3);let y=a.attributes.position.count*w,A=1;y>e.maxTextureSize&&(A=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let E=new Float32Array(y*A*4*u),C=new Ao(E,y,A,u);C.type=zn,C.needsUpdate=!0;let P=w*4;for(let S=0;S<u;S++){let L=m[S],k=p[S],G=b[S],B=y*A*4*S;for(let $=0;$<L.count;$++){let H=$*P;f===!0&&(i.fromBufferAttribute(L,$),E[B+H+0]=i.x,E[B+H+1]=i.y,E[B+H+2]=i.z,E[B+H+3]=0),g===!0&&(i.fromBufferAttribute(k,$),E[B+H+4]=i.x,E[B+H+5]=i.y,E[B+H+6]=i.z,E[B+H+7]=0),x===!0&&(i.fromBufferAttribute(G,$),E[B+H+8]=i.x,E[B+H+9]=i.y,E[B+H+10]=i.z,E[B+H+11]=G.itemSize===4?i.w:1)}}d={count:u,texture:C,size:new Xe(y,A)},n.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(s,"morphTargetBaseInfluence",g),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Uy(s,e,t,n){let i=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(i.get(u)!==l&&(e.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return u}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}function qr(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=zp[i];if(r===void 0&&(r=new Float32Array(i),zp[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Xt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function qt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function dc(s,e){let t=Vp[e];t===void 0&&(t=new Int32Array(e),Vp[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Fy(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Oy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;s.uniform2fv(this.addr,e),qt(t,e)}}function By(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Xt(t,e))return;s.uniform3fv(this.addr,e),qt(t,e)}}function ky(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;s.uniform4fv(this.addr,e),qt(t,e)}}function zy(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,n))return;Wp.set(n),s.uniformMatrix2fv(this.addr,!1,Wp),qt(t,n)}}function Vy(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,n))return;Gp.set(n),s.uniformMatrix3fv(this.addr,!1,Gp),qt(t,n)}}function Hy(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,n))return;Hp.set(n),s.uniformMatrix4fv(this.addr,!1,Hp),qt(t,n)}}function Gy(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Wy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;s.uniform2iv(this.addr,e),qt(t,e)}}function Xy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;s.uniform3iv(this.addr,e),qt(t,e)}}function qy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;s.uniform4iv(this.addr,e),qt(t,e)}}function Yy(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function $y(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;s.uniform2uiv(this.addr,e),qt(t,e)}}function Ky(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;s.uniform3uiv(this.addr,e),qt(t,e)}}function Zy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;s.uniform4uiv(this.addr,e),qt(t,e)}}function Jy(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(kp.compareFunction=Jh,r=kp):r=im,t.setTexture2D(e||r,i)}function jy(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||rm,i)}function Qy(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||om,i)}function ev(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||sm,i)}function tv(s){switch(s){case 5126:return Fy;case 35664:return Oy;case 35665:return By;case 35666:return ky;case 35674:return zy;case 35675:return Vy;case 35676:return Hy;case 5124:case 35670:return Gy;case 35667:case 35671:return Wy;case 35668:case 35672:return Xy;case 35669:case 35673:return qy;case 5125:return Yy;case 36294:return $y;case 36295:return Ky;case 36296:return Zy;case 35678:case 36198:case 36298:case 36306:case 35682:return Jy;case 35679:case 36299:case 36307:return jy;case 35680:case 36300:case 36308:case 36293:return Qy;case 36289:case 36303:case 36311:case 36292:return ev}}function nv(s,e){s.uniform1fv(this.addr,e)}function iv(s,e){let t=qr(e,this.size,2);s.uniform2fv(this.addr,t)}function sv(s,e){let t=qr(e,this.size,3);s.uniform3fv(this.addr,t)}function rv(s,e){let t=qr(e,this.size,4);s.uniform4fv(this.addr,t)}function ov(s,e){let t=qr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function av(s,e){let t=qr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function lv(s,e){let t=qr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function cv(s,e){s.uniform1iv(this.addr,e)}function hv(s,e){s.uniform2iv(this.addr,e)}function uv(s,e){s.uniform3iv(this.addr,e)}function dv(s,e){s.uniform4iv(this.addr,e)}function fv(s,e){s.uniform1uiv(this.addr,e)}function pv(s,e){s.uniform2uiv(this.addr,e)}function mv(s,e){s.uniform3uiv(this.addr,e)}function gv(s,e){s.uniform4uiv(this.addr,e)}function xv(s,e,t){let n=this.cache,i=e.length,r=dc(t,i);Xt(n,r)||(s.uniform1iv(this.addr,r),qt(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||im,r[o])}function _v(s,e,t){let n=this.cache,i=e.length,r=dc(t,i);Xt(n,r)||(s.uniform1iv(this.addr,r),qt(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||rm,r[o])}function yv(s,e,t){let n=this.cache,i=e.length,r=dc(t,i);Xt(n,r)||(s.uniform1iv(this.addr,r),qt(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||om,r[o])}function vv(s,e,t){let n=this.cache,i=e.length,r=dc(t,i);Xt(n,r)||(s.uniform1iv(this.addr,r),qt(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||sm,r[o])}function bv(s){switch(s){case 5126:return nv;case 35664:return iv;case 35665:return sv;case 35666:return rv;case 35674:return ov;case 35675:return av;case 35676:return lv;case 5124:case 35670:return cv;case 35667:case 35671:return hv;case 35668:case 35672:return uv;case 35669:case 35673:return dv;case 5125:return fv;case 36294:return pv;case 36295:return mv;case 36296:return gv;case 35678:case 36198:case 36298:case 36306:case 35682:return xv;case 35679:case 36299:case 36307:return _v;case 35680:case 36300:case 36308:case 36293:return yv;case 36289:case 36303:case 36311:case 36292:return vv}}function Xp(s,e){s.seq.push(e),s.map[e.id]=e}function Mv(s,e,t){let n=s.name,i=n.length;for(du.lastIndex=0;;){let r=du.exec(n),o=du.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){Xp(t,l===void 0?new fu(a,s,e):new pu(a,s,e));break}else{let u=t.map[a];u===void 0&&(u=new mu(a),Xp(t,u)),t=u}}}function qp(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}function Tv(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function Av(s){nt._getMatrix(Yp,nt.workingColorSpace,s);let e=`mat3( ${Yp.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(s)){case wo:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function $p(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Tv(s.getShaderSource(e),a)}else return r}function Ev(s,e){let t=Av(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Rv(s,e){let t;switch(e){case ap:t="Linear";break;case lp:t="Reinhard";break;case cp:t="Cineon";break;case hp:t="ACESFilmic";break;case dp:t="AgX";break;case fp:t="Neutral";break;case up:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Cv(){nt.getLuminanceCoefficients(cc);let s=cc.x.toFixed(4),e=cc.y.toFixed(4),t=cc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Iv(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ia).join(`
`)}function Pv(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Lv(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function ia(s){return s!==""}function Kp(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Zp(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function gu(s){return s.replace(Dv,Uv)}function Uv(s,e){let t=Je[e];if(t===void 0){let n=Nv.get(e);if(n!==void 0)t=Je[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return gu(t)}function Jp(s){return s.replace(Fv,Ov)}function Ov(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function jp(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function Bv(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Fh?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===zf?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===vi&&(e="SHADOWMAP_TYPE_VSM"),e}function kv(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Hs:case Gs:e="ENVMAP_TYPE_CUBE";break;case Jo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function zv(s){let e="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===Gs&&(e="ENVMAP_MODE_REFRACTION"),e}function Vv(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case zh:e="ENVMAP_BLENDING_MULTIPLY";break;case rp:e="ENVMAP_BLENDING_MIX";break;case op:e="ENVMAP_BLENDING_ADD";break}return e}function Hv(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Gv(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Bv(t),l=kv(t),h=zv(t),u=Vv(t),d=Hv(t),f=Iv(t),g=Pv(r),x=i.createProgram(),m,p,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ia).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ia).join(`
`),p.length>0&&(p+=`
`)):(m=[jp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ia).join(`
`),p=[jp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ti?"#define TONE_MAPPING":"",t.toneMapping!==ti?Je.tonemapping_pars_fragment:"",t.toneMapping!==ti?Rv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,Ev("linearToOutputTexel",t.outputColorSpace),Cv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ia).join(`
`)),o=gu(o),o=Kp(o,t),o=Zp(o,t),a=gu(a),a=Kp(a,t),a=Zp(a,t),o=Jp(o),a=Jp(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Qh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Qh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let w=b+m+o,y=b+p+a,A=qp(i,i.VERTEX_SHADER,w),E=qp(i,i.FRAGMENT_SHADER,y);i.attachShader(x,A),i.attachShader(x,E),t.index0AttributeName!==void 0?i.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function C(L){if(s.debug.checkShaderErrors){let k=i.getProgramInfoLog(x)||"",G=i.getShaderInfoLog(A)||"",B=i.getShaderInfoLog(E)||"",$=k.trim(),H=G.trim(),j=B.trim(),q=!0,le=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(q=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,A,E);else{let pe=$p(i,A,"vertex"),Le=$p(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+$+`
`+pe+`
`+Le)}else $!==""?console.warn("THREE.WebGLProgram: Program Info Log:",$):(H===""||j==="")&&(le=!1);le&&(L.diagnostics={runnable:q,programLog:$,vertexShader:{log:H,prefix:m},fragmentShader:{log:j,prefix:p}})}i.deleteShader(A),i.deleteShader(E),P=new Xr(i,x),M=Lv(i,x)}let P;this.getUniforms=function(){return P===void 0&&C(this),P};let M;this.getAttributes=function(){return M===void 0&&C(this),M};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=i.getProgramParameter(x,Sv)),S},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=wv++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=E,this}function Xv(s,e,t,n,i,r,o){let a=new Er,c=new xu,l=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,f=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,S,L,k,G){let B=k.fog,$=G.geometry,H=M.isMeshStandardMaterial?k.environment:null,j=(M.isMeshStandardMaterial?t:e).get(M.envMap||H),q=j&&j.mapping===Jo?j.image.height:null,le=g[M.type];M.precision!==null&&(f=i.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let pe=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Le=pe!==void 0?pe.length:0,X=0;$.morphAttributes.position!==void 0&&(X=1),$.morphAttributes.normal!==void 0&&(X=2),$.morphAttributes.color!==void 0&&(X=3);let ne,de,fe,O;if(le){let Ze=bi[le];ne=Ze.vertexShader,de=Ze.fragmentShader}else ne=M.vertexShader,de=M.fragmentShader,c.update(M),fe=c.getVertexShaderID(M),O=c.getFragmentShaderID(M);let z=s.getRenderTarget(),se=s.state.buffers.depth.getReversed(),re=G.isInstancedMesh===!0,ce=G.isBatchedMesh===!0,ee=!!M.map,Ie=!!M.matcap,R=!!j,He=!!M.aoMap,De=!!M.lightMap,Ee=!!M.bumpMap,_e=!!M.normalMap,Pe=!!M.displacementMap,ue=!!M.emissiveMap,Me=!!M.metalnessMap,Fe=!!M.roughnessMap,Ge=M.anisotropy>0,T=M.clearcoat>0,_=M.dispersion>0,U=M.iridescence>0,K=M.sheen>0,J=M.transmission>0,Y=Ge&&!!M.anisotropyMap,Se=T&&!!M.clearcoatMap,oe=T&&!!M.clearcoatNormalMap,Te=T&&!!M.clearcoatRoughnessMap,we=U&&!!M.iridescenceMap,te=U&&!!M.iridescenceThicknessMap,me=K&&!!M.sheenColorMap,Ne=K&&!!M.sheenRoughnessMap,be=!!M.specularMap,ge=!!M.specularColorMap,ke=!!M.specularIntensityMap,D=J&&!!M.transmissionMap,Q=J&&!!M.thicknessMap,ae=!!M.gradientMap,xe=!!M.alphaMap,ie=M.alphaTest>0,Z=!!M.alphaHash,Ae=!!M.extensions,ze=ti;M.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(ze=s.toneMapping);let lt={shaderID:le,shaderType:M.type,shaderName:M.name,vertexShader:ne,fragmentShader:de,defines:M.defines,customVertexShaderID:fe,customFragmentShaderID:O,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:ce,batchingColor:ce&&G._colorsTexture!==null,instancing:re,instancingColor:re&&G.instanceColor!==null,instancingMorph:re&&G.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:z===null?s.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:jt,alphaToCoverage:!!M.alphaToCoverage,map:ee,matcap:Ie,envMap:R,envMapMode:R&&j.mapping,envMapCubeUVHeight:q,aoMap:He,lightMap:De,bumpMap:Ee,normalMap:_e,displacementMap:d&&Pe,emissiveMap:ue,normalMapObjectSpace:_e&&M.normalMapType===yp,normalMapTangentSpace:_e&&M.normalMapType===Zh,metalnessMap:Me,roughnessMap:Fe,anisotropy:Ge,anisotropyMap:Y,clearcoat:T,clearcoatMap:Se,clearcoatNormalMap:oe,clearcoatRoughnessMap:Te,dispersion:_,iridescence:U,iridescenceMap:we,iridescenceThicknessMap:te,sheen:K,sheenColorMap:me,sheenRoughnessMap:Ne,specularMap:be,specularColorMap:ge,specularIntensityMap:ke,transmission:J,transmissionMap:D,thicknessMap:Q,gradientMap:ae,opaque:M.transparent===!1&&M.blending===Is&&M.alphaToCoverage===!1,alphaMap:xe,alphaTest:ie,alphaHash:Z,combine:M.combine,mapUv:ee&&x(M.map.channel),aoMapUv:He&&x(M.aoMap.channel),lightMapUv:De&&x(M.lightMap.channel),bumpMapUv:Ee&&x(M.bumpMap.channel),normalMapUv:_e&&x(M.normalMap.channel),displacementMapUv:Pe&&x(M.displacementMap.channel),emissiveMapUv:ue&&x(M.emissiveMap.channel),metalnessMapUv:Me&&x(M.metalnessMap.channel),roughnessMapUv:Fe&&x(M.roughnessMap.channel),anisotropyMapUv:Y&&x(M.anisotropyMap.channel),clearcoatMapUv:Se&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:oe&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:we&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:te&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:me&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:Ne&&x(M.sheenRoughnessMap.channel),specularMapUv:be&&x(M.specularMap.channel),specularColorMapUv:ge&&x(M.specularColorMap.channel),specularIntensityMapUv:ke&&x(M.specularIntensityMap.channel),transmissionMapUv:D&&x(M.transmissionMap.channel),thicknessMapUv:Q&&x(M.thicknessMap.channel),alphaMapUv:xe&&x(M.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(_e||Ge),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!$.attributes.uv&&(ee||xe),fog:!!B,useFog:M.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:se,skinning:G.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:Le,morphTextureStride:X,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&L.length>0,shadowMapType:s.shadowMap.type,toneMapping:ze,decodeVideoTexture:ee&&M.map.isVideoTexture===!0&&nt.getTransfer(M.map.colorSpace)===dt,decodeVideoTextureEmissive:ue&&M.emissiveMap.isVideoTexture===!0&&nt.getTransfer(M.emissiveMap.colorSpace)===dt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Tn,flipSided:M.side===Qt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ae&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ae&&M.extensions.multiDraw===!0||ce)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return lt.vertexUv1s=l.has(1),lt.vertexUv2s=l.has(2),lt.vertexUv3s=l.has(3),l.clear(),lt}function p(M){let S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(let L in M.defines)S.push(L),S.push(M.defines[L]);return M.isRawShaderMaterial===!1&&(b(S,M),w(S,M),S.push(s.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function b(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapCubeUVHeight),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.morphAttributeCount),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function w(M,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),M.push(a.mask)}function y(M){let S=g[M.type],L;if(S){let k=bi[S];L=Ip.clone(k.uniforms)}else L=M.uniforms;return L}function A(M,S){let L;for(let k=0,G=h.length;k<G;k++){let B=h[k];if(B.cacheKey===S){L=B,++L.usedTimes;break}}return L===void 0&&(L=new Gv(s,S,M,r),h.push(L)),L}function E(M){if(--M.usedTimes===0){let S=h.indexOf(M);h[S]=h[h.length-1],h.pop(),M.destroy()}}function C(M){c.remove(M)}function P(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:A,releaseProgram:E,releaseShaderCache:C,programs:h,dispose:P}}function qv(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function Yv(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Qp(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function em(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(u,d,f,g,x,m){let p=s[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},s[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),e++,p}function a(u,d,f,g,x,m){let p=o(u,d,f,g,x,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):t.push(p)}function c(u,d,f,g,x,m){let p=o(u,d,f,g,x,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):t.unshift(p)}function l(u,d){t.length>1&&t.sort(u||Yv),n.length>1&&n.sort(d||Qp),i.length>1&&i.sort(d||Qp)}function h(){for(let u=e,d=s.length;u<d;u++){let f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:h,sort:l}}function $v(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new em,s.set(n,[o])):i>=r.length?(o=new em,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function Kv(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new Ue};break;case"SpotLight":t={position:new I,direction:new I,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":t={color:new Ue,position:new I,halfWidth:new I,halfHeight:new I};break}return s[e.id]=t,t}}}function Zv(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}function jv(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Qv(s){let e=new Kv,t=Zv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new I);let i=new I,r=new qe,o=new qe;function a(l){let h=0,u=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,b=0,w=0,y=0,A=0,E=0,C=0;l.sort(jv);for(let M=0,S=l.length;M<S;M++){let L=l[M],k=L.color,G=L.intensity,B=L.distance,$=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=k.r*G,u+=k.g*G,d+=k.b*G;else if(L.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(L.sh.coefficients[H],G);C++}else if(L.isDirectionalLight){let H=e.get(L);if(H.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let j=L.shadow,q=t.get(L);q.shadowIntensity=j.intensity,q.shadowBias=j.bias,q.shadowNormalBias=j.normalBias,q.shadowRadius=j.radius,q.shadowMapSize=j.mapSize,n.directionalShadow[f]=q,n.directionalShadowMap[f]=$,n.directionalShadowMatrix[f]=L.shadow.matrix,b++}n.directional[f]=H,f++}else if(L.isSpotLight){let H=e.get(L);H.position.setFromMatrixPosition(L.matrixWorld),H.color.copy(k).multiplyScalar(G),H.distance=B,H.coneCos=Math.cos(L.angle),H.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),H.decay=L.decay,n.spot[x]=H;let j=L.shadow;if(L.map&&(n.spotLightMap[A]=L.map,A++,j.updateMatrices(L),L.castShadow&&E++),n.spotLightMatrix[x]=j.matrix,L.castShadow){let q=t.get(L);q.shadowIntensity=j.intensity,q.shadowBias=j.bias,q.shadowNormalBias=j.normalBias,q.shadowRadius=j.radius,q.shadowMapSize=j.mapSize,n.spotShadow[x]=q,n.spotShadowMap[x]=$,y++}x++}else if(L.isRectAreaLight){let H=e.get(L);H.color.copy(k).multiplyScalar(G),H.halfWidth.set(L.width*.5,0,0),H.halfHeight.set(0,L.height*.5,0),n.rectArea[m]=H,m++}else if(L.isPointLight){let H=e.get(L);if(H.color.copy(L.color).multiplyScalar(L.intensity),H.distance=L.distance,H.decay=L.decay,L.castShadow){let j=L.shadow,q=t.get(L);q.shadowIntensity=j.intensity,q.shadowBias=j.bias,q.shadowNormalBias=j.normalBias,q.shadowRadius=j.radius,q.shadowMapSize=j.mapSize,q.shadowCameraNear=j.camera.near,q.shadowCameraFar=j.camera.far,n.pointShadow[g]=q,n.pointShadowMap[g]=$,n.pointShadowMatrix[g]=L.shadow.matrix,w++}n.point[g]=H,g++}else if(L.isHemisphereLight){let H=e.get(L);H.skyColor.copy(L.color).multiplyScalar(G),H.groundColor.copy(L.groundColor).multiplyScalar(G),n.hemi[p]=H,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ye.LTC_FLOAT_1,n.rectAreaLTC2=ye.LTC_FLOAT_2):(n.rectAreaLTC1=ye.LTC_HALF_1,n.rectAreaLTC2=ye.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let P=n.hash;(P.directionalLength!==f||P.pointLength!==g||P.spotLength!==x||P.rectAreaLength!==m||P.hemiLength!==p||P.numDirectionalShadows!==b||P.numPointShadows!==w||P.numSpotShadows!==y||P.numSpotMaps!==A||P.numLightProbes!==C)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=y+A-E,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=C,P.directionalLength=f,P.pointLength=g,P.spotLength=x,P.rectAreaLength=m,P.hemiLength=p,P.numDirectionalShadows=b,P.numPointShadows=w,P.numSpotShadows=y,P.numSpotMaps=A,P.numLightProbes=C,n.version=Jv++)}function c(l,h){let u=0,d=0,f=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,b=l.length;p<b;p++){let w=l[p];if(w.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(w.matrixWorld),i.setFromMatrixPosition(w.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),u++}else if(w.isSpotLight){let y=n.spot[f];y.position.setFromMatrixPosition(w.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(w.matrixWorld),i.setFromMatrixPosition(w.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),f++}else if(w.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(w.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(w.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(w.width*.5,0,0),y.halfHeight.set(0,w.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(w.isPointLight){let y=n.point[d];y.position.setFromMatrixPosition(w.matrixWorld),y.position.applyMatrix4(m),d++}else if(w.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(w.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:n}}function tm(s){let e=new Qv(s),t=[],n=[];function i(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function e1(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new tm(s),e.set(i,[a])):r>=o.length?(a=new tm(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}function i1(s,e,t){let n=new Lr,i=new Xe,r=new Xe,o=new at,a=new il({depthPacking:_p}),c=new sl,l={},h=t.maxTextureSize,u={[Qn]:Qt,[Qt]:Qn,[Tn]:Tn},d=new mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xe},radius:{value:4}},vertexShader:t1,fragmentShader:n1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new pn;g.setAttribute("position",new Ht(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new St(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fh;let p=this.type;this.render=function(E,C,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let M=s.getRenderTarget(),S=s.getActiveCubeFace(),L=s.getActiveMipmapLevel(),k=s.state;k.setBlending(Hi),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let G=p!==vi&&this.type===vi,B=p===vi&&this.type!==vi;for(let $=0,H=E.length;$<H;$++){let j=E[$],q=j.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;i.copy(q.mapSize);let le=q.getFrameExtents();if(i.multiply(le),r.copy(q.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/le.x),i.x=r.x*le.x,q.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/le.y),i.y=r.y*le.y,q.mapSize.y=r.y)),q.map===null||G===!0||B===!0){let Le=this.type!==vi?{minFilter:Jt,magFilter:Jt}:{};q.map!==null&&q.map.dispose(),q.map=new mi(i.x,i.y,Le),q.map.texture.name=j.name+".shadowMap",q.camera.updateProjectionMatrix()}s.setRenderTarget(q.map),s.clear();let pe=q.getViewportCount();for(let Le=0;Le<pe;Le++){let X=q.getViewport(Le);o.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),k.viewport(o),q.updateMatrices(j,Le),n=q.getFrustum(),y(C,P,q.camera,j,this.type)}q.isPointLightShadow!==!0&&this.type===vi&&b(q,P),q.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(M,S,L)};function b(E,C){let P=e.update(x);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new mi(i.x,i.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(C,null,P,d,x,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(C,null,P,f,x,null)}function w(E,C,P,M){let S=null,L=P.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(L!==void 0)S=L;else if(S=P.isPointLight===!0?c:a,s.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let k=S.uuid,G=C.uuid,B=l[k];B===void 0&&(B={},l[k]=B);let $=B[G];$===void 0&&($=S.clone(),B[G]=$,C.addEventListener("dispose",A)),S=$}if(S.visible=C.visible,S.wireframe=C.wireframe,M===vi?S.side=C.shadowSide!==null?C.shadowSide:C.side:S.side=C.shadowSide!==null?C.shadowSide:u[C.side],S.alphaMap=C.alphaMap,S.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,S.map=C.map,S.clipShadows=C.clipShadows,S.clippingPlanes=C.clippingPlanes,S.clipIntersection=C.clipIntersection,S.displacementMap=C.displacementMap,S.displacementScale=C.displacementScale,S.displacementBias=C.displacementBias,S.wireframeLinewidth=C.wireframeLinewidth,S.linewidth=C.linewidth,P.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let k=s.properties.get(S);k.light=P}return S}function y(E,C,P,M,S){if(E.visible===!1)return;if(E.layers.test(C.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&S===vi)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,E.matrixWorld);let G=e.update(E),B=E.material;if(Array.isArray(B)){let $=G.groups;for(let H=0,j=$.length;H<j;H++){let q=$[H],le=B[q.materialIndex];if(le&&le.visible){let pe=w(E,le,M,S);E.onBeforeShadow(s,E,C,P,G,pe,q),s.renderBufferDirect(P,null,G,pe,E,q),E.onAfterShadow(s,E,C,P,G,pe,q)}}}else if(B.visible){let $=w(E,B,M,S);E.onBeforeShadow(s,E,C,P,G,$,null),s.renderBufferDirect(P,null,G,$,E,null),E.onAfterShadow(s,E,C,P,G,$,null)}}let k=E.children;for(let G=0,B=k.length;G<B;G++)y(k[G],C,P,M,S)}function A(E){E.target.removeEventListener("dispose",A);for(let P in l){let M=l[P],S=E.target.uuid;S in M&&(M[S].dispose(),delete M[S])}}}function r1(s,e){function t(){let D=!1,Q=new at,ae=null,xe=new at(0,0,0,0);return{setMask:function(ie){ae!==ie&&!D&&(s.colorMask(ie,ie,ie,ie),ae=ie)},setLocked:function(ie){D=ie},setClear:function(ie,Z,Ae,ze,lt){lt===!0&&(ie*=ze,Z*=ze,Ae*=ze),Q.set(ie,Z,Ae,ze),xe.equals(Q)===!1&&(s.clearColor(ie,Z,Ae,ze),xe.copy(Q))},reset:function(){D=!1,ae=null,xe.set(-1,0,0,0)}}}function n(){let D=!1,Q=!1,ae=null,xe=null,ie=null;return{setReversed:function(Z){if(Q!==Z){let Ae=e.get("EXT_clip_control");Z?Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.ZERO_TO_ONE_EXT):Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.NEGATIVE_ONE_TO_ONE_EXT),Q=Z;let ze=ie;ie=null,this.setClear(ze)}},getReversed:function(){return Q},setTest:function(Z){Z?z(s.DEPTH_TEST):se(s.DEPTH_TEST)},setMask:function(Z){ae!==Z&&!D&&(s.depthMask(Z),ae=Z)},setFunc:function(Z){if(Q&&(Z=s1[Z]),xe!==Z){switch(Z){case fl:s.depthFunc(s.NEVER);break;case pl:s.depthFunc(s.ALWAYS);break;case ml:s.depthFunc(s.LESS);break;case Ps:s.depthFunc(s.LEQUAL);break;case gl:s.depthFunc(s.EQUAL);break;case xl:s.depthFunc(s.GEQUAL);break;case _l:s.depthFunc(s.GREATER);break;case yl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}xe=Z}},setLocked:function(Z){D=Z},setClear:function(Z){ie!==Z&&(Q&&(Z=1-Z),s.clearDepth(Z),ie=Z)},reset:function(){D=!1,ae=null,xe=null,ie=null,Q=!1}}}function i(){let D=!1,Q=null,ae=null,xe=null,ie=null,Z=null,Ae=null,ze=null,lt=null;return{setTest:function(Ze){D||(Ze?z(s.STENCIL_TEST):se(s.STENCIL_TEST))},setMask:function(Ze){Q!==Ze&&!D&&(s.stencilMask(Ze),Q=Ze)},setFunc:function(Ze,nn,$t){(ae!==Ze||xe!==nn||ie!==$t)&&(s.stencilFunc(Ze,nn,$t),ae=Ze,xe=nn,ie=$t)},setOp:function(Ze,nn,$t){(Z!==Ze||Ae!==nn||ze!==$t)&&(s.stencilOp(Ze,nn,$t),Z=Ze,Ae=nn,ze=$t)},setLocked:function(Ze){D=Ze},setClear:function(Ze){lt!==Ze&&(s.clearStencil(Ze),lt=Ze)},reset:function(){D=!1,Q=null,ae=null,xe=null,ie=null,Z=null,Ae=null,ze=null,lt=null}}}let r=new t,o=new n,a=new i,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,b=null,w=null,y=null,A=null,E=null,C=new Ue(0,0,0),P=0,M=!1,S=null,L=null,k=null,G=null,B=null,$=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,j=0,q=s.getParameter(s.VERSION);q.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(q)[1]),H=j>=1):q.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),H=j>=2);let le=null,pe={},Le=s.getParameter(s.SCISSOR_BOX),X=s.getParameter(s.VIEWPORT),ne=new at().fromArray(Le),de=new at().fromArray(X);function fe(D,Q,ae,xe){let ie=new Uint8Array(4),Z=s.createTexture();s.bindTexture(D,Z),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ae=0;Ae<ae;Ae++)D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY?s.texImage3D(Q,0,s.RGBA,1,1,xe,0,s.RGBA,s.UNSIGNED_BYTE,ie):s.texImage2D(Q+Ae,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ie);return Z}let O={};O[s.TEXTURE_2D]=fe(s.TEXTURE_2D,s.TEXTURE_2D,1),O[s.TEXTURE_CUBE_MAP]=fe(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),O[s.TEXTURE_2D_ARRAY]=fe(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),O[s.TEXTURE_3D]=fe(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),z(s.DEPTH_TEST),o.setFunc(Ps),Ee(!1),_e(Uh),z(s.CULL_FACE),He(Hi);function z(D){h[D]!==!0&&(s.enable(D),h[D]=!0)}function se(D){h[D]!==!1&&(s.disable(D),h[D]=!1)}function re(D,Q){return u[D]!==Q?(s.bindFramebuffer(D,Q),u[D]=Q,D===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=Q),D===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=Q),!0):!1}function ce(D,Q){let ae=f,xe=!1;if(D){ae=d.get(Q),ae===void 0&&(ae=[],d.set(Q,ae));let ie=D.textures;if(ae.length!==ie.length||ae[0]!==s.COLOR_ATTACHMENT0){for(let Z=0,Ae=ie.length;Z<Ae;Z++)ae[Z]=s.COLOR_ATTACHMENT0+Z;ae.length=ie.length,xe=!0}}else ae[0]!==s.BACK&&(ae[0]=s.BACK,xe=!0);xe&&s.drawBuffers(ae)}function ee(D){return g!==D?(s.useProgram(D),g=D,!0):!1}let Ie={[ns]:s.FUNC_ADD,[Hf]:s.FUNC_SUBTRACT,[Gf]:s.FUNC_REVERSE_SUBTRACT};Ie[Wf]=s.MIN,Ie[Xf]=s.MAX;let R={[qf]:s.ZERO,[Yf]:s.ONE,[$f]:s.SRC_COLOR,[Ya]:s.SRC_ALPHA,[ep]:s.SRC_ALPHA_SATURATE,[jf]:s.DST_COLOR,[Zf]:s.DST_ALPHA,[Kf]:s.ONE_MINUS_SRC_COLOR,[$a]:s.ONE_MINUS_SRC_ALPHA,[Qf]:s.ONE_MINUS_DST_COLOR,[Jf]:s.ONE_MINUS_DST_ALPHA,[tp]:s.CONSTANT_COLOR,[np]:s.ONE_MINUS_CONSTANT_COLOR,[ip]:s.CONSTANT_ALPHA,[sp]:s.ONE_MINUS_CONSTANT_ALPHA};function He(D,Q,ae,xe,ie,Z,Ae,ze,lt,Ze){if(D===Hi){x===!0&&(se(s.BLEND),x=!1);return}if(x===!1&&(z(s.BLEND),x=!0),D!==Vf){if(D!==m||Ze!==M){if((p!==ns||y!==ns)&&(s.blendEquation(s.FUNC_ADD),p=ns,y=ns),Ze)switch(D){case Is:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Oh:s.blendFunc(s.ONE,s.ONE);break;case Bh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case kh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Is:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Oh:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Bh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case kh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}b=null,w=null,A=null,E=null,C.set(0,0,0),P=0,m=D,M=Ze}return}ie=ie||Q,Z=Z||ae,Ae=Ae||xe,(Q!==p||ie!==y)&&(s.blendEquationSeparate(Ie[Q],Ie[ie]),p=Q,y=ie),(ae!==b||xe!==w||Z!==A||Ae!==E)&&(s.blendFuncSeparate(R[ae],R[xe],R[Z],R[Ae]),b=ae,w=xe,A=Z,E=Ae),(ze.equals(C)===!1||lt!==P)&&(s.blendColor(ze.r,ze.g,ze.b,lt),C.copy(ze),P=lt),m=D,M=!1}function De(D,Q){D.side===Tn?se(s.CULL_FACE):z(s.CULL_FACE);let ae=D.side===Qt;Q&&(ae=!ae),Ee(ae),D.blending===Is&&D.transparent===!1?He(Hi):He(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let xe=D.stencilWrite;a.setTest(xe),xe&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),ue(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?z(s.SAMPLE_ALPHA_TO_COVERAGE):se(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ee(D){S!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),S=D)}function _e(D){D!==Bf?(z(s.CULL_FACE),D!==L&&(D===Uh?s.cullFace(s.BACK):D===kf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):se(s.CULL_FACE),L=D}function Pe(D){D!==k&&(H&&s.lineWidth(D),k=D)}function ue(D,Q,ae){D?(z(s.POLYGON_OFFSET_FILL),(G!==Q||B!==ae)&&(s.polygonOffset(Q,ae),G=Q,B=ae)):se(s.POLYGON_OFFSET_FILL)}function Me(D){D?z(s.SCISSOR_TEST):se(s.SCISSOR_TEST)}function Fe(D){D===void 0&&(D=s.TEXTURE0+$-1),le!==D&&(s.activeTexture(D),le=D)}function Ge(D,Q,ae){ae===void 0&&(le===null?ae=s.TEXTURE0+$-1:ae=le);let xe=pe[ae];xe===void 0&&(xe={type:void 0,texture:void 0},pe[ae]=xe),(xe.type!==D||xe.texture!==Q)&&(le!==ae&&(s.activeTexture(ae),le=ae),s.bindTexture(D,Q||O[D]),xe.type=D,xe.texture=Q)}function T(){let D=pe[le];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function _(){try{s.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function U(){try{s.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function K(){try{s.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function J(){try{s.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Y(){try{s.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Se(){try{s.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function oe(){try{s.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Te(){try{s.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function we(){try{s.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function te(){try{s.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function me(D){ne.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),ne.copy(D))}function Ne(D){de.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),de.copy(D))}function be(D,Q){let ae=l.get(Q);ae===void 0&&(ae=new WeakMap,l.set(Q,ae));let xe=ae.get(D);xe===void 0&&(xe=s.getUniformBlockIndex(Q,D.name),ae.set(D,xe))}function ge(D,Q){let xe=l.get(Q).get(D);c.get(Q)!==xe&&(s.uniformBlockBinding(Q,xe,D.__bindingPointIndex),c.set(Q,xe))}function ke(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},le=null,pe={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,b=null,w=null,y=null,A=null,E=null,C=new Ue(0,0,0),P=0,M=!1,S=null,L=null,k=null,G=null,B=null,ne.set(0,0,s.canvas.width,s.canvas.height),de.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:z,disable:se,bindFramebuffer:re,drawBuffers:ce,useProgram:ee,setBlending:He,setMaterial:De,setFlipSided:Ee,setCullFace:_e,setLineWidth:Pe,setPolygonOffset:ue,setScissorTest:Me,activeTexture:Fe,bindTexture:Ge,unbindTexture:T,compressedTexImage2D:_,compressedTexImage3D:U,texImage2D:we,texImage3D:te,updateUBOMapping:be,uniformBlockBinding:ge,texStorage2D:oe,texStorage3D:Te,texSubImage2D:K,texSubImage3D:J,compressedTexSubImage2D:Y,compressedTexSubImage3D:Se,scissor:me,viewport:Ne,reset:ke}}function o1(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Xe,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,_){return f?new OffscreenCanvas(T,_):wr("canvas")}function x(T,_,U){let K=1,J=Ge(T);if((J.width>U||J.height>U)&&(K=U/Math.max(J.width,J.height)),K<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let Y=Math.floor(K*J.width),Se=Math.floor(K*J.height);u===void 0&&(u=g(Y,Se));let oe=_?g(Y,Se):u;return oe.width=Y,oe.height=Se,oe.getContext("2d").drawImage(T,0,0,Y,Se),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+Y+"x"+Se+")."),oe}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),T;return T}function m(T){return T.generateMipmaps}function p(T){s.generateMipmap(T)}function b(T){return T.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?s.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function w(T,_,U,K,J=!1){if(T!==null){if(s[T]!==void 0)return s[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let Y=_;if(_===s.RED&&(U===s.FLOAT&&(Y=s.R32F),U===s.HALF_FLOAT&&(Y=s.R16F),U===s.UNSIGNED_BYTE&&(Y=s.R8)),_===s.RED_INTEGER&&(U===s.UNSIGNED_BYTE&&(Y=s.R8UI),U===s.UNSIGNED_SHORT&&(Y=s.R16UI),U===s.UNSIGNED_INT&&(Y=s.R32UI),U===s.BYTE&&(Y=s.R8I),U===s.SHORT&&(Y=s.R16I),U===s.INT&&(Y=s.R32I)),_===s.RG&&(U===s.FLOAT&&(Y=s.RG32F),U===s.HALF_FLOAT&&(Y=s.RG16F),U===s.UNSIGNED_BYTE&&(Y=s.RG8)),_===s.RG_INTEGER&&(U===s.UNSIGNED_BYTE&&(Y=s.RG8UI),U===s.UNSIGNED_SHORT&&(Y=s.RG16UI),U===s.UNSIGNED_INT&&(Y=s.RG32UI),U===s.BYTE&&(Y=s.RG8I),U===s.SHORT&&(Y=s.RG16I),U===s.INT&&(Y=s.RG32I)),_===s.RGB_INTEGER&&(U===s.UNSIGNED_BYTE&&(Y=s.RGB8UI),U===s.UNSIGNED_SHORT&&(Y=s.RGB16UI),U===s.UNSIGNED_INT&&(Y=s.RGB32UI),U===s.BYTE&&(Y=s.RGB8I),U===s.SHORT&&(Y=s.RGB16I),U===s.INT&&(Y=s.RGB32I)),_===s.RGBA_INTEGER&&(U===s.UNSIGNED_BYTE&&(Y=s.RGBA8UI),U===s.UNSIGNED_SHORT&&(Y=s.RGBA16UI),U===s.UNSIGNED_INT&&(Y=s.RGBA32UI),U===s.BYTE&&(Y=s.RGBA8I),U===s.SHORT&&(Y=s.RGBA16I),U===s.INT&&(Y=s.RGBA32I)),_===s.RGB&&(U===s.UNSIGNED_INT_5_9_9_9_REV&&(Y=s.RGB9_E5),U===s.UNSIGNED_INT_10F_11F_11F_REV&&(Y=s.R11F_G11F_B10F)),_===s.RGBA){let Se=J?wo:nt.getTransfer(K);U===s.FLOAT&&(Y=s.RGBA32F),U===s.HALF_FLOAT&&(Y=s.RGBA16F),U===s.UNSIGNED_BYTE&&(Y=Se===dt?s.SRGB8_ALPHA8:s.RGBA8),U===s.UNSIGNED_SHORT_4_4_4_4&&(Y=s.RGBA4),U===s.UNSIGNED_SHORT_5_5_5_1&&(Y=s.RGB5_A1)}return(Y===s.R16F||Y===s.R32F||Y===s.RG16F||Y===s.RG32F||Y===s.RGBA16F||Y===s.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function y(T,_){let U;return T?_===null||_===as||_===zr?U=s.DEPTH24_STENCIL8:_===zn?U=s.DEPTH32F_STENCIL8:_===Br&&(U=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===as||_===zr?U=s.DEPTH_COMPONENT24:_===zn?U=s.DEPTH_COMPONENT32F:_===Br&&(U=s.DEPTH_COMPONENT16),U}function A(T,_){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==Jt&&T.minFilter!==fn?Math.log2(Math.max(_.width,_.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?_.mipmaps.length:1}function E(T){let _=T.target;_.removeEventListener("dispose",E),P(_),_.isVideoTexture&&h.delete(_)}function C(T){let _=T.target;_.removeEventListener("dispose",C),S(_)}function P(T){let _=n.get(T);if(_.__webglInit===void 0)return;let U=T.source,K=d.get(U);if(K){let J=K[_.__cacheKey];J.usedTimes--,J.usedTimes===0&&M(T),Object.keys(K).length===0&&d.delete(U)}n.remove(T)}function M(T){let _=n.get(T);s.deleteTexture(_.__webglTexture);let U=T.source,K=d.get(U);delete K[_.__cacheKey],o.memory.textures--}function S(T){let _=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(_.__webglFramebuffer[K]))for(let J=0;J<_.__webglFramebuffer[K].length;J++)s.deleteFramebuffer(_.__webglFramebuffer[K][J]);else s.deleteFramebuffer(_.__webglFramebuffer[K]);_.__webglDepthbuffer&&s.deleteRenderbuffer(_.__webglDepthbuffer[K])}else{if(Array.isArray(_.__webglFramebuffer))for(let K=0;K<_.__webglFramebuffer.length;K++)s.deleteFramebuffer(_.__webglFramebuffer[K]);else s.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&s.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&s.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let K=0;K<_.__webglColorRenderbuffer.length;K++)_.__webglColorRenderbuffer[K]&&s.deleteRenderbuffer(_.__webglColorRenderbuffer[K]);_.__webglDepthRenderbuffer&&s.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let U=T.textures;for(let K=0,J=U.length;K<J;K++){let Y=n.get(U[K]);Y.__webglTexture&&(s.deleteTexture(Y.__webglTexture),o.memory.textures--),n.remove(U[K])}n.remove(T)}let L=0;function k(){L=0}function G(){let T=L;return T>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+i.maxTextures),L+=1,T}function B(T){let _=[];return _.push(T.wrapS),_.push(T.wrapT),_.push(T.wrapR||0),_.push(T.magFilter),_.push(T.minFilter),_.push(T.anisotropy),_.push(T.internalFormat),_.push(T.format),_.push(T.type),_.push(T.generateMipmaps),_.push(T.premultiplyAlpha),_.push(T.flipY),_.push(T.unpackAlignment),_.push(T.colorSpace),_.join()}function $(T,_){let U=n.get(T);if(T.isVideoTexture&&Me(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&U.__version!==T.version){let K=T.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{O(U,T,_);return}}else T.isExternalTexture&&(U.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,U.__webglTexture,s.TEXTURE0+_)}function H(T,_){let U=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&U.__version!==T.version){O(U,T,_);return}t.bindTexture(s.TEXTURE_2D_ARRAY,U.__webglTexture,s.TEXTURE0+_)}function j(T,_){let U=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&U.__version!==T.version){O(U,T,_);return}t.bindTexture(s.TEXTURE_3D,U.__webglTexture,s.TEXTURE0+_)}function q(T,_){let U=n.get(T);if(T.version>0&&U.__version!==T.version){z(U,T,_);return}t.bindTexture(s.TEXTURE_CUBE_MAP,U.__webglTexture,s.TEXTURE0+_)}let le={[is]:s.REPEAT,[di]:s.CLAMP_TO_EDGE,[Mr]:s.MIRRORED_REPEAT},pe={[Jt]:s.NEAREST,[Ml]:s.NEAREST_MIPMAP_NEAREST,[Ws]:s.NEAREST_MIPMAP_LINEAR,[fn]:s.LINEAR,[Or]:s.LINEAR_MIPMAP_NEAREST,[ni]:s.LINEAR_MIPMAP_LINEAR},Le={[vp]:s.NEVER,[Ap]:s.ALWAYS,[bp]:s.LESS,[Jh]:s.LEQUAL,[Mp]:s.EQUAL,[Tp]:s.GEQUAL,[Sp]:s.GREATER,[wp]:s.NOTEQUAL};function X(T,_){if(_.type===zn&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===fn||_.magFilter===Or||_.magFilter===Ws||_.magFilter===ni||_.minFilter===fn||_.minFilter===Or||_.minFilter===Ws||_.minFilter===ni)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(T,s.TEXTURE_WRAP_S,le[_.wrapS]),s.texParameteri(T,s.TEXTURE_WRAP_T,le[_.wrapT]),(T===s.TEXTURE_3D||T===s.TEXTURE_2D_ARRAY)&&s.texParameteri(T,s.TEXTURE_WRAP_R,le[_.wrapR]),s.texParameteri(T,s.TEXTURE_MAG_FILTER,pe[_.magFilter]),s.texParameteri(T,s.TEXTURE_MIN_FILTER,pe[_.minFilter]),_.compareFunction&&(s.texParameteri(T,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(T,s.TEXTURE_COMPARE_FUNC,Le[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Jt||_.minFilter!==Ws&&_.minFilter!==ni||_.type===zn&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let U=e.get("EXT_texture_filter_anisotropic");s.texParameterf(T,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,i.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function ne(T,_){let U=!1;T.__webglInit===void 0&&(T.__webglInit=!0,_.addEventListener("dispose",E));let K=_.source,J=d.get(K);J===void 0&&(J={},d.set(K,J));let Y=B(_);if(Y!==T.__cacheKey){J[Y]===void 0&&(J[Y]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,U=!0),J[Y].usedTimes++;let Se=J[T.__cacheKey];Se!==void 0&&(J[T.__cacheKey].usedTimes--,Se.usedTimes===0&&M(_)),T.__cacheKey=Y,T.__webglTexture=J[Y].texture}return U}function de(T,_,U){return Math.floor(Math.floor(T/U)/_)}function fe(T,_,U,K){let Y=T.updateRanges;if(Y.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,_.width,_.height,U,K,_.data);else{Y.sort((te,me)=>te.start-me.start);let Se=0;for(let te=1;te<Y.length;te++){let me=Y[Se],Ne=Y[te],be=me.start+me.count,ge=de(Ne.start,_.width,4),ke=de(me.start,_.width,4);Ne.start<=be+1&&ge===ke&&de(Ne.start+Ne.count-1,_.width,4)===ge?me.count=Math.max(me.count,Ne.start+Ne.count-me.start):(++Se,Y[Se]=Ne)}Y.length=Se+1;let oe=s.getParameter(s.UNPACK_ROW_LENGTH),Te=s.getParameter(s.UNPACK_SKIP_PIXELS),we=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,_.width);for(let te=0,me=Y.length;te<me;te++){let Ne=Y[te],be=Math.floor(Ne.start/4),ge=Math.ceil(Ne.count/4),ke=be%_.width,D=Math.floor(be/_.width),Q=ge,ae=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,ke),s.pixelStorei(s.UNPACK_SKIP_ROWS,D),t.texSubImage2D(s.TEXTURE_2D,0,ke,D,Q,ae,U,K,_.data)}T.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,oe),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Te),s.pixelStorei(s.UNPACK_SKIP_ROWS,we)}}function O(T,_,U){let K=s.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(K=s.TEXTURE_2D_ARRAY),_.isData3DTexture&&(K=s.TEXTURE_3D);let J=ne(T,_),Y=_.source;t.bindTexture(K,T.__webglTexture,s.TEXTURE0+U);let Se=n.get(Y);if(Y.version!==Se.__version||J===!0){t.activeTexture(s.TEXTURE0+U);let oe=nt.getPrimaries(nt.workingColorSpace),Te=_.colorSpace===Gi?null:nt.getPrimaries(_.colorSpace),we=_.colorSpace===Gi||oe===Te?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,_.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,_.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let te=x(_.image,!1,i.maxTextureSize);te=Fe(_,te);let me=r.convert(_.format,_.colorSpace),Ne=r.convert(_.type),be=w(_.internalFormat,me,Ne,_.colorSpace,_.isVideoTexture);X(K,_);let ge,ke=_.mipmaps,D=_.isVideoTexture!==!0,Q=Se.__version===void 0||J===!0,ae=Y.dataReady,xe=A(_,te);if(_.isDepthTexture)be=y(_.format===Vr,_.type),Q&&(D?t.texStorage2D(s.TEXTURE_2D,1,be,te.width,te.height):t.texImage2D(s.TEXTURE_2D,0,be,te.width,te.height,0,me,Ne,null));else if(_.isDataTexture)if(ke.length>0){D&&Q&&t.texStorage2D(s.TEXTURE_2D,xe,be,ke[0].width,ke[0].height);for(let ie=0,Z=ke.length;ie<Z;ie++)ge=ke[ie],D?ae&&t.texSubImage2D(s.TEXTURE_2D,ie,0,0,ge.width,ge.height,me,Ne,ge.data):t.texImage2D(s.TEXTURE_2D,ie,be,ge.width,ge.height,0,me,Ne,ge.data);_.generateMipmaps=!1}else D?(Q&&t.texStorage2D(s.TEXTURE_2D,xe,be,te.width,te.height),ae&&fe(_,te,me,Ne)):t.texImage2D(s.TEXTURE_2D,0,be,te.width,te.height,0,me,Ne,te.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){D&&Q&&t.texStorage3D(s.TEXTURE_2D_ARRAY,xe,be,ke[0].width,ke[0].height,te.depth);for(let ie=0,Z=ke.length;ie<Z;ie++)if(ge=ke[ie],_.format!==Nn)if(me!==null)if(D){if(ae)if(_.layerUpdates.size>0){let Ae=ru(ge.width,ge.height,_.format,_.type);for(let ze of _.layerUpdates){let lt=ge.data.subarray(ze*Ae/ge.data.BYTES_PER_ELEMENT,(ze+1)*Ae/ge.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ie,0,0,ze,ge.width,ge.height,1,me,lt)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ie,0,0,0,ge.width,ge.height,te.depth,me,ge.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ie,be,ge.width,ge.height,te.depth,0,ge.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?ae&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ie,0,0,0,ge.width,ge.height,te.depth,me,Ne,ge.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ie,be,ge.width,ge.height,te.depth,0,me,Ne,ge.data)}else{D&&Q&&t.texStorage2D(s.TEXTURE_2D,xe,be,ke[0].width,ke[0].height);for(let ie=0,Z=ke.length;ie<Z;ie++)ge=ke[ie],_.format!==Nn?me!==null?D?ae&&t.compressedTexSubImage2D(s.TEXTURE_2D,ie,0,0,ge.width,ge.height,me,ge.data):t.compressedTexImage2D(s.TEXTURE_2D,ie,be,ge.width,ge.height,0,ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?ae&&t.texSubImage2D(s.TEXTURE_2D,ie,0,0,ge.width,ge.height,me,Ne,ge.data):t.texImage2D(s.TEXTURE_2D,ie,be,ge.width,ge.height,0,me,Ne,ge.data)}else if(_.isDataArrayTexture)if(D){if(Q&&t.texStorage3D(s.TEXTURE_2D_ARRAY,xe,be,te.width,te.height,te.depth),ae)if(_.layerUpdates.size>0){let ie=ru(te.width,te.height,_.format,_.type);for(let Z of _.layerUpdates){let Ae=te.data.subarray(Z*ie/te.data.BYTES_PER_ELEMENT,(Z+1)*ie/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Z,te.width,te.height,1,me,Ne,Ae)}_.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,me,Ne,te.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,be,te.width,te.height,te.depth,0,me,Ne,te.data);else if(_.isData3DTexture)D?(Q&&t.texStorage3D(s.TEXTURE_3D,xe,be,te.width,te.height,te.depth),ae&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,me,Ne,te.data)):t.texImage3D(s.TEXTURE_3D,0,be,te.width,te.height,te.depth,0,me,Ne,te.data);else if(_.isFramebufferTexture){if(Q)if(D)t.texStorage2D(s.TEXTURE_2D,xe,be,te.width,te.height);else{let ie=te.width,Z=te.height;for(let Ae=0;Ae<xe;Ae++)t.texImage2D(s.TEXTURE_2D,Ae,be,ie,Z,0,me,Ne,null),ie>>=1,Z>>=1}}else if(ke.length>0){if(D&&Q){let ie=Ge(ke[0]);t.texStorage2D(s.TEXTURE_2D,xe,be,ie.width,ie.height)}for(let ie=0,Z=ke.length;ie<Z;ie++)ge=ke[ie],D?ae&&t.texSubImage2D(s.TEXTURE_2D,ie,0,0,me,Ne,ge):t.texImage2D(s.TEXTURE_2D,ie,be,me,Ne,ge);_.generateMipmaps=!1}else if(D){if(Q){let ie=Ge(te);t.texStorage2D(s.TEXTURE_2D,xe,be,ie.width,ie.height)}ae&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,me,Ne,te)}else t.texImage2D(s.TEXTURE_2D,0,be,me,Ne,te);m(_)&&p(K),Se.__version=Y.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function z(T,_,U){if(_.image.length!==6)return;let K=ne(T,_),J=_.source;t.bindTexture(s.TEXTURE_CUBE_MAP,T.__webglTexture,s.TEXTURE0+U);let Y=n.get(J);if(J.version!==Y.__version||K===!0){t.activeTexture(s.TEXTURE0+U);let Se=nt.getPrimaries(nt.workingColorSpace),oe=_.colorSpace===Gi?null:nt.getPrimaries(_.colorSpace),Te=_.colorSpace===Gi||Se===oe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,_.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,_.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);let we=_.isCompressedTexture||_.image[0].isCompressedTexture,te=_.image[0]&&_.image[0].isDataTexture,me=[];for(let Z=0;Z<6;Z++)!we&&!te?me[Z]=x(_.image[Z],!0,i.maxCubemapSize):me[Z]=te?_.image[Z].image:_.image[Z],me[Z]=Fe(_,me[Z]);let Ne=me[0],be=r.convert(_.format,_.colorSpace),ge=r.convert(_.type),ke=w(_.internalFormat,be,ge,_.colorSpace),D=_.isVideoTexture!==!0,Q=Y.__version===void 0||K===!0,ae=J.dataReady,xe=A(_,Ne);X(s.TEXTURE_CUBE_MAP,_);let ie;if(we){D&&Q&&t.texStorage2D(s.TEXTURE_CUBE_MAP,xe,ke,Ne.width,Ne.height);for(let Z=0;Z<6;Z++){ie=me[Z].mipmaps;for(let Ae=0;Ae<ie.length;Ae++){let ze=ie[Ae];_.format!==Nn?be!==null?D?ae&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Ae,0,0,ze.width,ze.height,be,ze.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Ae,ke,ze.width,ze.height,0,ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Ae,0,0,ze.width,ze.height,be,ge,ze.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Ae,ke,ze.width,ze.height,0,be,ge,ze.data)}}}else{if(ie=_.mipmaps,D&&Q){ie.length>0&&xe++;let Z=Ge(me[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,xe,ke,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(te){D?ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,me[Z].width,me[Z].height,be,ge,me[Z].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,ke,me[Z].width,me[Z].height,0,be,ge,me[Z].data);for(let Ae=0;Ae<ie.length;Ae++){let lt=ie[Ae].image[Z].image;D?ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Ae+1,0,0,lt.width,lt.height,be,ge,lt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Ae+1,ke,lt.width,lt.height,0,be,ge,lt.data)}}else{D?ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,be,ge,me[Z]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,ke,be,ge,me[Z]);for(let Ae=0;Ae<ie.length;Ae++){let ze=ie[Ae];D?ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Ae+1,0,0,be,ge,ze.image[Z]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Ae+1,ke,be,ge,ze.image[Z])}}}m(_)&&p(s.TEXTURE_CUBE_MAP),Y.__version=J.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function se(T,_,U,K,J,Y){let Se=r.convert(U.format,U.colorSpace),oe=r.convert(U.type),Te=w(U.internalFormat,Se,oe,U.colorSpace),we=n.get(_),te=n.get(U);if(te.__renderTarget=_,!we.__hasExternalTextures){let me=Math.max(1,_.width>>Y),Ne=Math.max(1,_.height>>Y);J===s.TEXTURE_3D||J===s.TEXTURE_2D_ARRAY?t.texImage3D(J,Y,Te,me,Ne,_.depth,0,Se,oe,null):t.texImage2D(J,Y,Te,me,Ne,0,Se,oe,null)}t.bindFramebuffer(s.FRAMEBUFFER,T),ue(_)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,K,J,te.__webglTexture,0,Pe(_)):(J===s.TEXTURE_2D||J>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,K,J,te.__webglTexture,Y),t.bindFramebuffer(s.FRAMEBUFFER,null)}function re(T,_,U){if(s.bindRenderbuffer(s.RENDERBUFFER,T),_.depthBuffer){let K=_.depthTexture,J=K&&K.isDepthTexture?K.type:null,Y=y(_.stencilBuffer,J),Se=_.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,oe=Pe(_);ue(_)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,oe,Y,_.width,_.height):U?s.renderbufferStorageMultisample(s.RENDERBUFFER,oe,Y,_.width,_.height):s.renderbufferStorage(s.RENDERBUFFER,Y,_.width,_.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Se,s.RENDERBUFFER,T)}else{let K=_.textures;for(let J=0;J<K.length;J++){let Y=K[J],Se=r.convert(Y.format,Y.colorSpace),oe=r.convert(Y.type),Te=w(Y.internalFormat,Se,oe,Y.colorSpace),we=Pe(_);U&&ue(_)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,we,Te,_.width,_.height):ue(_)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,we,Te,_.width,_.height):s.renderbufferStorage(s.RENDERBUFFER,Te,_.width,_.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ce(T,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,T),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=n.get(_.depthTexture);K.__renderTarget=_,(!K.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),$(_.depthTexture,0);let J=K.__webglTexture,Y=Pe(_);if(_.depthTexture.format===Sr)ue(_)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,J,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,J,0);else if(_.depthTexture.format===Vr)ue(_)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,J,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function ee(T){let _=n.get(T),U=T.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==T.depthTexture){let K=T.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),K){let J=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,K.removeEventListener("dispose",J)};K.addEventListener("dispose",J),_.__depthDisposeCallback=J}_.__boundDepthTexture=K}if(T.depthTexture&&!_.__autoAllocateDepthBuffer){if(U)throw new Error("target.depthTexture not supported in Cube render targets");let K=T.texture.mipmaps;K&&K.length>0?ce(_.__webglFramebuffer[0],T):ce(_.__webglFramebuffer,T)}else if(U){_.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(s.FRAMEBUFFER,_.__webglFramebuffer[K]),_.__webglDepthbuffer[K]===void 0)_.__webglDepthbuffer[K]=s.createRenderbuffer(),re(_.__webglDepthbuffer[K],T,!1);else{let J=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Y=_.__webglDepthbuffer[K];s.bindRenderbuffer(s.RENDERBUFFER,Y),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,Y)}}else{let K=T.texture.mipmaps;if(K&&K.length>0?t.bindFramebuffer(s.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=s.createRenderbuffer(),re(_.__webglDepthbuffer,T,!1);else{let J=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Y=_.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Y),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,Y)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ie(T,_,U){let K=n.get(T);_!==void 0&&se(K.__webglFramebuffer,T,T.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),U!==void 0&&ee(T)}function R(T){let _=T.texture,U=n.get(T),K=n.get(_);T.addEventListener("dispose",C);let J=T.textures,Y=T.isWebGLCubeRenderTarget===!0,Se=J.length>1;if(Se||(K.__webglTexture===void 0&&(K.__webglTexture=s.createTexture()),K.__version=_.version,o.memory.textures++),Y){U.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(_.mipmaps&&_.mipmaps.length>0){U.__webglFramebuffer[oe]=[];for(let Te=0;Te<_.mipmaps.length;Te++)U.__webglFramebuffer[oe][Te]=s.createFramebuffer()}else U.__webglFramebuffer[oe]=s.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){U.__webglFramebuffer=[];for(let oe=0;oe<_.mipmaps.length;oe++)U.__webglFramebuffer[oe]=s.createFramebuffer()}else U.__webglFramebuffer=s.createFramebuffer();if(Se)for(let oe=0,Te=J.length;oe<Te;oe++){let we=n.get(J[oe]);we.__webglTexture===void 0&&(we.__webglTexture=s.createTexture(),o.memory.textures++)}if(T.samples>0&&ue(T)===!1){U.__webglMultisampledFramebuffer=s.createFramebuffer(),U.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let oe=0;oe<J.length;oe++){let Te=J[oe];U.__webglColorRenderbuffer[oe]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,U.__webglColorRenderbuffer[oe]);let we=r.convert(Te.format,Te.colorSpace),te=r.convert(Te.type),me=w(Te.internalFormat,we,te,Te.colorSpace,T.isXRRenderTarget===!0),Ne=Pe(T);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ne,me,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+oe,s.RENDERBUFFER,U.__webglColorRenderbuffer[oe])}s.bindRenderbuffer(s.RENDERBUFFER,null),T.depthBuffer&&(U.__webglDepthRenderbuffer=s.createRenderbuffer(),re(U.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Y){t.bindTexture(s.TEXTURE_CUBE_MAP,K.__webglTexture),X(s.TEXTURE_CUBE_MAP,_);for(let oe=0;oe<6;oe++)if(_.mipmaps&&_.mipmaps.length>0)for(let Te=0;Te<_.mipmaps.length;Te++)se(U.__webglFramebuffer[oe][Te],T,_,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Te);else se(U.__webglFramebuffer[oe],T,_,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);m(_)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Se){for(let oe=0,Te=J.length;oe<Te;oe++){let we=J[oe],te=n.get(we),me=s.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(me=T.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(me,te.__webglTexture),X(me,we),se(U.__webglFramebuffer,T,we,s.COLOR_ATTACHMENT0+oe,me,0),m(we)&&p(me)}t.unbindTexture()}else{let oe=s.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(oe=T.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(oe,K.__webglTexture),X(oe,_),_.mipmaps&&_.mipmaps.length>0)for(let Te=0;Te<_.mipmaps.length;Te++)se(U.__webglFramebuffer[Te],T,_,s.COLOR_ATTACHMENT0,oe,Te);else se(U.__webglFramebuffer,T,_,s.COLOR_ATTACHMENT0,oe,0);m(_)&&p(oe),t.unbindTexture()}T.depthBuffer&&ee(T)}function He(T){let _=T.textures;for(let U=0,K=_.length;U<K;U++){let J=_[U];if(m(J)){let Y=b(T),Se=n.get(J).__webglTexture;t.bindTexture(Y,Se),p(Y),t.unbindTexture()}}}let De=[],Ee=[];function _e(T){if(T.samples>0){if(ue(T)===!1){let _=T.textures,U=T.width,K=T.height,J=s.COLOR_BUFFER_BIT,Y=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Se=n.get(T),oe=_.length>1;if(oe)for(let we=0;we<_.length;we++)t.bindFramebuffer(s.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+we,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Se.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+we,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer);let Te=T.texture.mipmaps;Te&&Te.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Se.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let we=0;we<_.length;we++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(J|=s.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(J|=s.STENCIL_BUFFER_BIT)),oe){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Se.__webglColorRenderbuffer[we]);let te=n.get(_[we]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,te,0)}s.blitFramebuffer(0,0,U,K,0,0,U,K,J,s.NEAREST),c===!0&&(De.length=0,Ee.length=0,De.push(s.COLOR_ATTACHMENT0+we),T.depthBuffer&&T.resolveDepthBuffer===!1&&(De.push(Y),Ee.push(Y),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Ee)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,De))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),oe)for(let we=0;we<_.length;we++){t.bindFramebuffer(s.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+we,s.RENDERBUFFER,Se.__webglColorRenderbuffer[we]);let te=n.get(_[we]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Se.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+we,s.TEXTURE_2D,te,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&c){let _=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[_])}}}function Pe(T){return Math.min(i.maxSamples,T.samples)}function ue(T){let _=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Me(T){let _=o.render.frame;h.get(T)!==_&&(h.set(T,_),T.update())}function Fe(T,_){let U=T.colorSpace,K=T.format,J=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||U!==jt&&U!==Gi&&(nt.getTransfer(U)===dt?(K!==Nn||J!==ii)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",U)),_}function Ge(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(l.width=T.naturalWidth||T.width,l.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(l.width=T.displayWidth,l.height=T.displayHeight):(l.width=T.width,l.height=T.height),l}this.allocateTextureUnit=G,this.resetTextureUnits=k,this.setTexture2D=$,this.setTexture2DArray=H,this.setTexture3D=j,this.setTextureCube=q,this.rebindTextures=Ie,this.setupRenderTarget=R,this.updateRenderTargetMipmap=He,this.updateMultisampleRenderTarget=_e,this.setupDepthRenderbuffer=ee,this.setupFrameBufferTexture=se,this.useMultisampledRTT=ue}function a1(s,e){function t(n,i=Gi){let r,o=nt.getTransfer(i);if(n===ii)return s.UNSIGNED_BYTE;if(n===wl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Tl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Wh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Xh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Hh)return s.BYTE;if(n===Gh)return s.SHORT;if(n===Br)return s.UNSIGNED_SHORT;if(n===Sl)return s.INT;if(n===as)return s.UNSIGNED_INT;if(n===zn)return s.FLOAT;if(n===kr)return s.HALF_FLOAT;if(n===qh)return s.ALPHA;if(n===Yh)return s.RGB;if(n===Nn)return s.RGBA;if(n===Sr)return s.DEPTH_COMPONENT;if(n===Vr)return s.DEPTH_STENCIL;if(n===Al)return s.RED;if(n===El)return s.RED_INTEGER;if(n===$h)return s.RG;if(n===Rl)return s.RG_INTEGER;if(n===Cl)return s.RGBA_INTEGER;if(n===jo||n===Qo||n===ea||n===ta)if(o===dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===jo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===jo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Qo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ta)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Il||n===Pl||n===Ll||n===Dl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Il)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Pl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ll)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Dl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Nl||n===Ul||n===Fl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Nl||n===Ul)return o===dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Fl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ol||n===Bl||n===kl||n===zl||n===Vl||n===Hl||n===Gl||n===Wl||n===Xl||n===ql||n===Yl||n===$l||n===Kl||n===Zl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ol)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Bl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===kl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===zl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Vl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Hl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Gl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Wl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Xl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ql)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Yl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===$l)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Kl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Zl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Jl||n===jl||n===Ql)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Jl)return o===dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===jl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ql)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ec||n===tc||n===nc||n===ic)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ec)return r.COMPRESSED_RED_RGTC1_EXT;if(n===tc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===nc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ic)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===zr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}function u1(s,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,nu(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,b,w,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,b,w):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Qt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Qt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let b=e.get(p),w=b.envMap,y=b.envMapRotation;w&&(m.envMap.value=w,Ys.copy(y),Ys.x*=-1,Ys.y*=-1,Ys.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Ys.y*=-1,Ys.z*=-1),m.envMapRotation.value.setFromMatrix4(h1.makeRotationFromEuler(Ys)),m.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,b,w){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=w*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Qt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let b=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function d1(s,e,t,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,w){let y=w.program;n.uniformBlockBinding(b,y)}function l(b,w){let y=i[b.id];y===void 0&&(g(b),y=h(b),i[b.id]=y,b.addEventListener("dispose",m));let A=w.program;n.updateUBOMapping(b,A);let E=e.render.frame;r[b.id]!==E&&(d(b),r[b.id]=E)}function h(b){let w=u();b.__bindingPointIndex=w;let y=s.createBuffer(),A=b.__size,E=b.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,A,E),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,w,y),y}function u(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){let w=i[b.id],y=b.uniforms,A=b.__cache;s.bindBuffer(s.UNIFORM_BUFFER,w);for(let E=0,C=y.length;E<C;E++){let P=Array.isArray(y[E])?y[E]:[y[E]];for(let M=0,S=P.length;M<S;M++){let L=P[M];if(f(L,E,M,A)===!0){let k=L.__offset,G=Array.isArray(L.value)?L.value:[L.value],B=0;for(let $=0;$<G.length;$++){let H=G[$],j=x(H);typeof H=="number"||typeof H=="boolean"?(L.__data[0]=H,s.bufferSubData(s.UNIFORM_BUFFER,k+B,L.__data)):H.isMatrix3?(L.__data[0]=H.elements[0],L.__data[1]=H.elements[1],L.__data[2]=H.elements[2],L.__data[3]=0,L.__data[4]=H.elements[3],L.__data[5]=H.elements[4],L.__data[6]=H.elements[5],L.__data[7]=0,L.__data[8]=H.elements[6],L.__data[9]=H.elements[7],L.__data[10]=H.elements[8],L.__data[11]=0):(H.toArray(L.__data,B),B+=j.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,k,L.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(b,w,y,A){let E=b.value,C=w+"_"+y;if(A[C]===void 0)return typeof E=="number"||typeof E=="boolean"?A[C]=E:A[C]=E.clone(),!0;{let P=A[C];if(typeof E=="number"||typeof E=="boolean"){if(P!==E)return A[C]=E,!0}else if(P.equals(E)===!1)return P.copy(E),!0}return!1}function g(b){let w=b.uniforms,y=0,A=16;for(let C=0,P=w.length;C<P;C++){let M=Array.isArray(w[C])?w[C]:[w[C]];for(let S=0,L=M.length;S<L;S++){let k=M[S],G=Array.isArray(k.value)?k.value:[k.value];for(let B=0,$=G.length;B<$;B++){let H=G[B],j=x(H),q=y%A,le=q%j.boundary,pe=q+le;y+=le,pe!==0&&A-pe<j.storage&&(y+=A-pe),k.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=y,y+=j.storage}}}let E=y%A;return E>0&&(y+=A-E),b.__size=y,b.__cache={},this}function x(b){let w={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(w.boundary=4,w.storage=4):b.isVector2?(w.boundary=8,w.storage=8):b.isVector3||b.isColor?(w.boundary=16,w.storage=12):b.isVector4?(w.boundary=16,w.storage=16):b.isMatrix3?(w.boundary=48,w.storage=48):b.isMatrix4?(w.boundary=64,w.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),w}function m(b){let w=b.target;w.removeEventListener("dispose",m);let y=o.indexOf(w.__bindingPointIndex);o.splice(y,1),s.deleteBuffer(i[w.id]),delete i[w.id],delete r[w.id]}function p(){for(let b in i)s.deleteBuffer(i[b]);o=[],i={},r={}}return{bind:c,update:l,dispose:p}}var zg,Vg,Hg,Gg,Wg,Xg,qg,Yg,$g,Kg,Zg,Jg,jg,Qg,ex,tx,nx,ix,sx,rx,ox,ax,lx,cx,hx,ux,dx,fx,px,mx,gx,xx,_x,yx,vx,bx,Mx,Sx,wx,Tx,Ax,Ex,Rx,Cx,Ix,Px,Lx,Dx,Nx,Ux,Fx,Ox,Bx,kx,zx,Vx,Hx,Gx,Wx,Xx,qx,Yx,$x,Kx,Zx,Jx,jx,Qx,e_,t_,n_,i_,s_,r_,o_,a_,l_,c_,h_,u_,d_,f_,p_,m_,g_,x_,__,y_,v_,b_,M_,S_,w_,T_,A_,E_,R_,C_,I_,P_,L_,D_,N_,U_,F_,O_,B_,k_,z_,V_,H_,G_,W_,X_,q_,Y_,$_,K_,Z_,J_,j_,Q_,ey,ty,ny,iy,sy,ry,oy,ay,ly,cy,hy,uy,dy,fy,py,my,gy,xy,_y,Je,ye,bi,ac,qs,yy,Wr,Dp,Ks,au,Np,lu,cu,hu,uu,$s,Gr,Up,Ay,hc,im,kp,sm,rm,om,zp,Vp,Hp,Gp,Wp,fu,pu,mu,du,Xr,Sv,wv,Yp,cc,Dv,Nv,Fv,Wv,xu,_u,Jv,t1,n1,s1,l1,c1,yu,vu,Ys,h1,uc,cn=Ct(()=>{ou();ou();zg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vg=`#ifdef USE_ALPHAHASH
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
#endif`,Hg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qg=`#ifdef USE_AOMAP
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
#endif`,Yg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$g=`#ifdef USE_BATCHING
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
#endif`,Kg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Jg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qg=`#ifdef USE_IRIDESCENCE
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
#endif`,ex=`#ifdef USE_BUMPMAP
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
#endif`,tx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,nx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ix=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,rx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ox=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ax=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,lx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,cx=`#define PI 3.141592653589793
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
} // validated`,hx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ux=`vec3 transformedNormal = objectNormal;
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
#endif`,dx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,fx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,px=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,mx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gx="gl_FragColor = linearToOutputTexel( gl_FragColor );",xx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_x=`#ifdef USE_ENVMAP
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
#endif`,yx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,vx=`#ifdef USE_ENVMAP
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
#endif`,bx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Mx=`#ifdef USE_ENVMAP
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
#endif`,Sx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ax=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ex=`#ifdef USE_GRADIENTMAP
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
}`,Rx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ix=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Px=`uniform bool receiveShadow;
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
#endif`,Lx=`#ifdef USE_ENVMAP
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
#endif`,Dx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Nx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ux=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Fx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ox=`PhysicalMaterial material;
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
#endif`,Bx=`struct PhysicalMaterial {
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
}`,kx=`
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
#endif`,zx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Vx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Gx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Yx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$x=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Kx=`#if defined( USE_POINTS_UV )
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
#endif`,Zx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Jx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Qx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,e_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,t_=`#ifdef USE_MORPHTARGETS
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
#endif`,n_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,i_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,s_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,r_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,o_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,a_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,l_=`#ifdef USE_NORMALMAP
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
#endif`,c_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,h_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,u_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,d_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,f_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,p_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,m_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,g_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,x_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,__=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,y_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,v_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,b_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,M_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,S_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,w_=`float getShadowMask() {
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
}`,T_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,A_=`#ifdef USE_SKINNING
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
#endif`,E_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,R_=`#ifdef USE_SKINNING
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
#endif`,C_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,I_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,P_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,L_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,D_=`#ifdef USE_TRANSMISSION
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
#endif`,N_=`#ifdef USE_TRANSMISSION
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
#endif`,U_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,F_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,B_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,k_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,z_=`uniform sampler2D t2D;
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
}`,V_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,H_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,G_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,W_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,X_=`#include <common>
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
}`,q_=`#if DEPTH_PACKING == 3200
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
}`,Y_=`#define DISTANCE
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
}`,$_=`#define DISTANCE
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
}`,K_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Z_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,J_=`uniform float scale;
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
}`,j_=`uniform vec3 diffuse;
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
}`,Q_=`#include <common>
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
}`,ey=`uniform vec3 diffuse;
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
}`,ty=`#define LAMBERT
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
}`,ny=`#define LAMBERT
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
}`,iy=`#define MATCAP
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
}`,sy=`#define MATCAP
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
}`,ry=`#define NORMAL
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
}`,oy=`#define NORMAL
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
}`,ay=`#define PHONG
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
}`,ly=`#define PHONG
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
}`,cy=`#define STANDARD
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
}`,hy=`#define STANDARD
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
}`,uy=`#define TOON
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
}`,dy=`#define TOON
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
}`,fy=`uniform float size;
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
}`,py=`uniform vec3 diffuse;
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
}`,my=`#include <common>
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
}`,gy=`uniform vec3 color;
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
}`,xy=`uniform float rotation;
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
}`,_y=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:zg,alphahash_pars_fragment:Vg,alphamap_fragment:Hg,alphamap_pars_fragment:Gg,alphatest_fragment:Wg,alphatest_pars_fragment:Xg,aomap_fragment:qg,aomap_pars_fragment:Yg,batching_pars_vertex:$g,batching_vertex:Kg,begin_vertex:Zg,beginnormal_vertex:Jg,bsdfs:jg,iridescence_fragment:Qg,bumpmap_pars_fragment:ex,clipping_planes_fragment:tx,clipping_planes_pars_fragment:nx,clipping_planes_pars_vertex:ix,clipping_planes_vertex:sx,color_fragment:rx,color_pars_fragment:ox,color_pars_vertex:ax,color_vertex:lx,common:cx,cube_uv_reflection_fragment:hx,defaultnormal_vertex:ux,displacementmap_pars_vertex:dx,displacementmap_vertex:fx,emissivemap_fragment:px,emissivemap_pars_fragment:mx,colorspace_fragment:gx,colorspace_pars_fragment:xx,envmap_fragment:_x,envmap_common_pars_fragment:yx,envmap_pars_fragment:vx,envmap_pars_vertex:bx,envmap_physical_pars_fragment:Lx,envmap_vertex:Mx,fog_vertex:Sx,fog_pars_vertex:wx,fog_fragment:Tx,fog_pars_fragment:Ax,gradientmap_pars_fragment:Ex,lightmap_pars_fragment:Rx,lights_lambert_fragment:Cx,lights_lambert_pars_fragment:Ix,lights_pars_begin:Px,lights_toon_fragment:Dx,lights_toon_pars_fragment:Nx,lights_phong_fragment:Ux,lights_phong_pars_fragment:Fx,lights_physical_fragment:Ox,lights_physical_pars_fragment:Bx,lights_fragment_begin:kx,lights_fragment_maps:zx,lights_fragment_end:Vx,logdepthbuf_fragment:Hx,logdepthbuf_pars_fragment:Gx,logdepthbuf_pars_vertex:Wx,logdepthbuf_vertex:Xx,map_fragment:qx,map_pars_fragment:Yx,map_particle_fragment:$x,map_particle_pars_fragment:Kx,metalnessmap_fragment:Zx,metalnessmap_pars_fragment:Jx,morphinstance_vertex:jx,morphcolor_vertex:Qx,morphnormal_vertex:e_,morphtarget_pars_vertex:t_,morphtarget_vertex:n_,normal_fragment_begin:i_,normal_fragment_maps:s_,normal_pars_fragment:r_,normal_pars_vertex:o_,normal_vertex:a_,normalmap_pars_fragment:l_,clearcoat_normal_fragment_begin:c_,clearcoat_normal_fragment_maps:h_,clearcoat_pars_fragment:u_,iridescence_pars_fragment:d_,opaque_fragment:f_,packing:p_,premultiplied_alpha_fragment:m_,project_vertex:g_,dithering_fragment:x_,dithering_pars_fragment:__,roughnessmap_fragment:y_,roughnessmap_pars_fragment:v_,shadowmap_pars_fragment:b_,shadowmap_pars_vertex:M_,shadowmap_vertex:S_,shadowmask_pars_fragment:w_,skinbase_vertex:T_,skinning_pars_vertex:A_,skinning_vertex:E_,skinnormal_vertex:R_,specularmap_fragment:C_,specularmap_pars_fragment:I_,tonemapping_fragment:P_,tonemapping_pars_fragment:L_,transmission_fragment:D_,transmission_pars_fragment:N_,uv_pars_fragment:U_,uv_pars_vertex:F_,uv_vertex:O_,worldpos_vertex:B_,background_vert:k_,background_frag:z_,backgroundCube_vert:V_,backgroundCube_frag:H_,cube_vert:G_,cube_frag:W_,depth_vert:X_,depth_frag:q_,distanceRGBA_vert:Y_,distanceRGBA_frag:$_,equirect_vert:K_,equirect_frag:Z_,linedashed_vert:J_,linedashed_frag:j_,meshbasic_vert:Q_,meshbasic_frag:ey,meshlambert_vert:ty,meshlambert_frag:ny,meshmatcap_vert:iy,meshmatcap_frag:sy,meshnormal_vert:ry,meshnormal_frag:oy,meshphong_vert:ay,meshphong_frag:ly,meshphysical_vert:cy,meshphysical_frag:hy,meshtoon_vert:uy,meshtoon_frag:dy,points_vert:fy,points_frag:py,shadow_vert:my,shadow_frag:gy,sprite_vert:xy,sprite_frag:_y},ye={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new Xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new Xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},bi={basic:{uniforms:ln([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:ln([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new Ue(0)}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:ln([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:ln([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:ln([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new Ue(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:ln([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:ln([ye.points,ye.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:ln([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:ln([ye.common,ye.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:ln([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:ln([ye.sprite,ye.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distanceRGBA:{uniforms:ln([ye.common,ye.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distanceRGBA_vert,fragmentShader:Je.distanceRGBA_frag},shadow:{uniforms:ln([ye.lights,ye.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};bi.physical={uniforms:ln([bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new Xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new Xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new Xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};ac={r:0,b:0,g:0},qs=new ei,yy=new qe;Wr=4,Dp=[.125,.215,.35,.446,.526,.582],Ks=20,au=new zs,Np=new Ue,lu=null,cu=0,hu=0,uu=!1,$s=(1+Math.sqrt(5))/2,Gr=1/$s,Up=[new I(-$s,Gr,0),new I($s,Gr,0),new I(-Gr,0,$s),new I(Gr,0,$s),new I(0,$s,-Gr),new I(0,$s,Gr),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],Ay=new I,hc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=Ay}=r;lu=this._renderer.getRenderTarget(),cu=this._renderer.getActiveCubeFace(),hu=this._renderer.getActiveMipmapLevel(),uu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,i,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Op(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(lu,cu,hu),this._renderer.xr.enabled=uu,e.scissorTest=!1,lc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Hs||e.mapping===Gs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),lu=this._renderer.getRenderTarget(),cu=this._renderer.getActiveCubeFace(),hu=this._renderer.getActiveMipmapLevel(),uu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:fn,minFilter:fn,generateMipmaps:!1,type:kr,format:Nn,colorSpace:jt,depthBuffer:!1},i=Fp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Fp(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ey(r)),this._blurMaterial=Ry(r,e,t)}return i}_compileMaterial(e){let t=new St(this._lodPlanes[0],e);this._renderer.compile(t,au)}_sceneToCubeUV(e,t,n,i,r){let c=new Vt(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Np),u.toneMapping=ti,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));let x=new bn({name:"PMREM.Background",side:Qt,depthWrite:!1,depthTest:!1}),m=new St(new Rr,x),p=!1,b=e.background;b?b.isColor&&(x.color.copy(b),e.background=null,p=!0):(x.color.copy(Np),p=!0);for(let w=0;w<6;w++){let y=w%3;y===0?(c.up.set(0,l[w],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[w],r.y,r.z)):y===1?(c.up.set(0,0,l[w]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[w],r.z)):(c.up.set(0,l[w],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[w]));let A=this._cubeSize;lc(i,y*A,w>2?A:0,A,A),u.setRenderTarget(i),p&&u.render(m,c),u.render(e,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=b}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Hs||e.mapping===Gs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Op());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new St(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;lc(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,au)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Up[(i-r-1)%Up.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new St(this._lodPlanes[i],l),d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ks-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Ks;m>Ks&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ks}`);let p=[],b=0;for(let C=0;C<Ks;++C){let P=C/x,M=Math.exp(-P*P/2);p.push(M),C===0?b+=M:C<m&&(b+=2*M)}for(let C=0;C<p.length;C++)p[C]=p[C]/b;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:w}=this;d.dTheta.value=g,d.mipInt.value=w-n;let y=this._sizeLods[i],A=3*y*(i>w-Wr?i-w+Wr:0),E=4*(this._cubeSize-y);lc(t,A,E,3*y,2*y),c.setRenderTarget(t),c.render(u,au)}};im=new Wt,kp=new ko(1,1),sm=new Ao,rm=new ja,om=new Io,zp=[],Vp=[],Hp=new Float32Array(16),Gp=new Float32Array(9),Wp=new Float32Array(4);fu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=tv(t.type)}},pu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=bv(t.type)}},mu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},du=/(\w+)(\])?(\[|\.)?/g;Xr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);Mv(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};Sv=37297,wv=0;Yp=new Ke;cc=new I;Dv=/^[ \t]*#include +<([\w\d./]+)>/gm;Nv=new Map;Fv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;Wv=0,xu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new _u(e),t.set(e,n)),n}},_u=class{constructor(e){this.id=Wv++,this.code=e,this.usedTimes=0}};Jv=0;t1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,n1=`uniform sampler2D shadow_pass;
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
}`;s1={[fl]:pl,[ml]:_l,[gl]:yl,[Ps]:xl,[pl]:fl,[_l]:ml,[yl]:gl,[xl]:Ps};l1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,c1=`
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

}`,yu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new zo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new mn({vertexShader:l1,fragmentShader:c1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new St(new Fs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vu=class extends pi{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null,x=typeof XRWebGLBinding<"u",m=new yu,p={},b=t.getContextAttributes(),w=null,y=null,A=[],E=[],C=new Xe,P=null,M=new Vt;M.viewport=new at;let S=new Vt;S.viewport=new at;let L=[M,S],k=new hl,G=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let z=A[O];return z===void 0&&(z=new Cr,A[O]=z),z.getTargetRaySpace()},this.getControllerGrip=function(O){let z=A[O];return z===void 0&&(z=new Cr,A[O]=z),z.getGripSpace()},this.getHand=function(O){let z=A[O];return z===void 0&&(z=new Cr,A[O]=z),z.getHandSpace()};function $(O){let z=E.indexOf(O.inputSource);if(z===-1)return;let se=A[z];se!==void 0&&(se.update(O.inputSource,O.frame,l||o),se.dispatchEvent({type:O.type,data:O.inputSource}))}function H(){i.removeEventListener("select",$),i.removeEventListener("selectstart",$),i.removeEventListener("selectend",$),i.removeEventListener("squeeze",$),i.removeEventListener("squeezestart",$),i.removeEventListener("squeezeend",$),i.removeEventListener("end",H),i.removeEventListener("inputsourceschange",j);for(let O=0;O<A.length;O++){let z=E[O];z!==null&&(E[O]=null,A[O].disconnect(z))}G=null,B=null,m.reset();for(let O in p)delete p[O];e.setRenderTarget(w),f=null,d=null,u=null,i=null,y=null,fe.stop(),n.isPresenting=!1,e.setPixelRatio(P),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){r=O,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){a=O,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(O){l=O},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(O){if(i=O,i!==null){if(w=e.getRenderTarget(),i.addEventListener("select",$),i.addEventListener("selectstart",$),i.addEventListener("selectend",$),i.addEventListener("squeeze",$),i.addEventListener("squeezestart",$),i.addEventListener("squeezeend",$),i.addEventListener("end",H),i.addEventListener("inputsourceschange",j),b.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(C),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let se=null,re=null,ce=null;b.depth&&(ce=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=b.stencil?Vr:Sr,re=b.stencil?zr:as);let ee={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(ee),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new mi(d.textureWidth,d.textureHeight,{format:Nn,type:ii,depthTexture:new ko(d.textureWidth,d.textureHeight,re,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let se={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,se),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new mi(f.framebufferWidth,f.framebufferHeight,{format:Nn,type:ii,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),fe.setContext(i),fe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function j(O){for(let z=0;z<O.removed.length;z++){let se=O.removed[z],re=E.indexOf(se);re>=0&&(E[re]=null,A[re].disconnect(se))}for(let z=0;z<O.added.length;z++){let se=O.added[z],re=E.indexOf(se);if(re===-1){for(let ee=0;ee<A.length;ee++)if(ee>=E.length){E.push(se),re=ee;break}else if(E[ee]===null){E[ee]=se,re=ee;break}if(re===-1)break}let ce=A[re];ce&&ce.connect(se)}}let q=new I,le=new I;function pe(O,z,se){q.setFromMatrixPosition(z.matrixWorld),le.setFromMatrixPosition(se.matrixWorld);let re=q.distanceTo(le),ce=z.projectionMatrix.elements,ee=se.projectionMatrix.elements,Ie=ce[14]/(ce[10]-1),R=ce[14]/(ce[10]+1),He=(ce[9]+1)/ce[5],De=(ce[9]-1)/ce[5],Ee=(ce[8]-1)/ce[0],_e=(ee[8]+1)/ee[0],Pe=Ie*Ee,ue=Ie*_e,Me=re/(-Ee+_e),Fe=Me*-Ee;if(z.matrixWorld.decompose(O.position,O.quaternion,O.scale),O.translateX(Fe),O.translateZ(Me),O.matrixWorld.compose(O.position,O.quaternion,O.scale),O.matrixWorldInverse.copy(O.matrixWorld).invert(),ce[10]===-1)O.projectionMatrix.copy(z.projectionMatrix),O.projectionMatrixInverse.copy(z.projectionMatrixInverse);else{let Ge=Ie+Me,T=R+Me,_=Pe-Fe,U=ue+(re-Fe),K=He*R/T*Ge,J=De*R/T*Ge;O.projectionMatrix.makePerspective(_,U,K,J,Ge,T),O.projectionMatrixInverse.copy(O.projectionMatrix).invert()}}function Le(O,z){z===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(z.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(i===null)return;let z=O.near,se=O.far;m.texture!==null&&(m.depthNear>0&&(z=m.depthNear),m.depthFar>0&&(se=m.depthFar)),k.near=S.near=M.near=z,k.far=S.far=M.far=se,(G!==k.near||B!==k.far)&&(i.updateRenderState({depthNear:k.near,depthFar:k.far}),G=k.near,B=k.far),k.layers.mask=O.layers.mask|6,M.layers.mask=k.layers.mask&3,S.layers.mask=k.layers.mask&5;let re=O.parent,ce=k.cameras;Le(k,re);for(let ee=0;ee<ce.length;ee++)Le(ce[ee],re);ce.length===2?pe(k,M,S):k.projectionMatrix.copy(M.projectionMatrix),X(O,k,re)};function X(O,z,se){se===null?O.matrix.copy(z.matrixWorld):(O.matrix.copy(se.matrixWorld),O.matrix.invert(),O.matrix.multiply(z.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(z.projectionMatrix),O.projectionMatrixInverse.copy(z.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=Ns*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(O){c=O,d!==null&&(d.fixedFoveation=O),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=O)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(k)},this.getCameraTexture=function(O){return p[O]};let ne=null;function de(O,z){if(h=z.getViewerPose(l||o),g=z,h!==null){let se=h.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let re=!1;se.length!==k.cameras.length&&(k.cameras.length=0,re=!0);for(let R=0;R<se.length;R++){let He=se[R],De=null;if(f!==null)De=f.getViewport(He);else{let _e=u.getViewSubImage(d,He);De=_e.viewport,R===0&&(e.setRenderTargetTextures(y,_e.colorTexture,_e.depthStencilTexture),e.setRenderTarget(y))}let Ee=L[R];Ee===void 0&&(Ee=new Vt,Ee.layers.enable(R),Ee.viewport=new at,L[R]=Ee),Ee.matrix.fromArray(He.transform.matrix),Ee.matrix.decompose(Ee.position,Ee.quaternion,Ee.scale),Ee.projectionMatrix.fromArray(He.projectionMatrix),Ee.projectionMatrixInverse.copy(Ee.projectionMatrix).invert(),Ee.viewport.set(De.x,De.y,De.width,De.height),R===0&&(k.matrix.copy(Ee.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),re===!0&&k.cameras.push(Ee)}let ce=i.enabledFeatures;if(ce&&ce.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let R=u.getDepthInformation(se[0]);R&&R.isValid&&R.texture&&m.init(R,i.renderState)}if(ce&&ce.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let R=0;R<se.length;R++){let He=se[R].camera;if(He){let De=p[He];De||(De=new zo,p[He]=De);let Ee=u.getCameraImage(He);De.sourceTexture=Ee}}}}for(let se=0;se<A.length;se++){let re=E[se],ce=A[se];re!==null&&ce!==void 0&&ce.update(re,z,l||o)}ne&&ne(O,z),z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:z}),g=null}let fe=new nm;fe.setAnimationLoop(de),this.setAnimationLoop=function(O){ne=O},this.dispose=function(){}}},Ys=new ei,h1=new qe;uc=class{constructor(e={}){let{canvas:t=Ep(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,b=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,A=!1;this._outputColorSpace=It;let E=0,C=0,P=null,M=-1,S=null,L=new at,k=new at,G=null,B=new Ue(0),$=0,H=t.width,j=t.height,q=1,le=null,pe=null,Le=new at(0,0,H,j),X=new at(0,0,H,j),ne=!1,de=new Lr,fe=!1,O=!1,z=new qe,se=new I,re=new at,ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ee=!1;function Ie(){return P===null?q:1}let R=n;function He(v,N){return t.getContext(v,N)}try{let v={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ae,!1),t.addEventListener("webglcontextrestored",xe,!1),t.addEventListener("webglcontextcreationerror",ie,!1),R===null){let N="webgl2";if(R=He(N,v),R===null)throw He(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(v){throw console.error("THREE.WebGLRenderer: "+v.message),v}let De,Ee,_e,Pe,ue,Me,Fe,Ge,T,_,U,K,J,Y,Se,oe,Te,we,te,me,Ne,be,ge,ke;function D(){De=new Iy(R),De.init(),be=new a1(R,De),Ee=new Sy(R,De,e,be),_e=new r1(R,De),Ee.reversedDepthBuffer&&d&&_e.buffers.depth.setReversed(!0),Pe=new Dy(R),ue=new qv,Me=new o1(R,De,_e,ue,Ee,be,Pe),Fe=new Ty(y),Ge=new Cy(y),T=new kg(R),ge=new by(R,T),_=new Py(R,T,Pe,ge),U=new Uy(R,_,T,Pe),te=new Ny(R,Ee,Me),oe=new wy(ue),K=new Xv(y,Fe,Ge,De,Ee,ge,oe),J=new u1(y,ue),Y=new $v,Se=new e1(De),we=new vy(y,Fe,Ge,_e,U,f,c),Te=new i1(y,U,Ee),ke=new d1(R,Pe,Ee,_e),me=new My(R,De,Pe),Ne=new Ly(R,De,Pe),Pe.programs=K.programs,y.capabilities=Ee,y.extensions=De,y.properties=ue,y.renderLists=Y,y.shadowMap=Te,y.state=_e,y.info=Pe}D();let Q=new vu(y,R);this.xr=Q,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let v=De.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=De.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(v){v!==void 0&&(q=v,this.setSize(H,j,!1))},this.getSize=function(v){return v.set(H,j)},this.setSize=function(v,N,V=!0){if(Q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=v,j=N,t.width=Math.floor(v*q),t.height=Math.floor(N*q),V===!0&&(t.style.width=v+"px",t.style.height=N+"px"),this.setViewport(0,0,v,N)},this.getDrawingBufferSize=function(v){return v.set(H*q,j*q).floor()},this.setDrawingBufferSize=function(v,N,V){H=v,j=N,q=V,t.width=Math.floor(v*V),t.height=Math.floor(N*V),this.setViewport(0,0,v,N)},this.getCurrentViewport=function(v){return v.copy(L)},this.getViewport=function(v){return v.copy(Le)},this.setViewport=function(v,N,V,W){v.isVector4?Le.set(v.x,v.y,v.z,v.w):Le.set(v,N,V,W),_e.viewport(L.copy(Le).multiplyScalar(q).round())},this.getScissor=function(v){return v.copy(X)},this.setScissor=function(v,N,V,W){v.isVector4?X.set(v.x,v.y,v.z,v.w):X.set(v,N,V,W),_e.scissor(k.copy(X).multiplyScalar(q).round())},this.getScissorTest=function(){return ne},this.setScissorTest=function(v){_e.setScissorTest(ne=v)},this.setOpaqueSort=function(v){le=v},this.setTransparentSort=function(v){pe=v},this.getClearColor=function(v){return v.copy(we.getClearColor())},this.setClearColor=function(){we.setClearColor(...arguments)},this.getClearAlpha=function(){return we.getClearAlpha()},this.setClearAlpha=function(){we.setClearAlpha(...arguments)},this.clear=function(v=!0,N=!0,V=!0){let W=0;if(v){let F=!1;if(P!==null){let he=P.texture.format;F=he===Cl||he===Rl||he===El}if(F){let he=P.texture.type,ve=he===ii||he===as||he===Br||he===zr||he===wl||he===Tl,Re=we.getClearColor(),Ce=we.getClearAlpha(),Ve=Re.r,We=Re.g,Oe=Re.b;ve?(g[0]=Ve,g[1]=We,g[2]=Oe,g[3]=Ce,R.clearBufferuiv(R.COLOR,0,g)):(x[0]=Ve,x[1]=We,x[2]=Oe,x[3]=Ce,R.clearBufferiv(R.COLOR,0,x))}else W|=R.COLOR_BUFFER_BIT}N&&(W|=R.DEPTH_BUFFER_BIT),V&&(W|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ae,!1),t.removeEventListener("webglcontextrestored",xe,!1),t.removeEventListener("webglcontextcreationerror",ie,!1),we.dispose(),Y.dispose(),Se.dispose(),ue.dispose(),Fe.dispose(),Ge.dispose(),U.dispose(),ge.dispose(),ke.dispose(),K.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",$t),Q.removeEventListener("sessionend",ui),Tt.stop()};function ae(v){v.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function xe(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let v=Pe.autoReset,N=Te.enabled,V=Te.autoUpdate,W=Te.needsUpdate,F=Te.type;D(),Pe.autoReset=v,Te.enabled=N,Te.autoUpdate=V,Te.needsUpdate=W,Te.type=F}function ie(v){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function Z(v){let N=v.target;N.removeEventListener("dispose",Z),Ae(N)}function Ae(v){ze(v),ue.remove(v)}function ze(v){let N=ue.get(v).programs;N!==void 0&&(N.forEach(function(V){K.releaseProgram(V)}),v.isShaderMaterial&&K.releaseShaderCache(v))}this.renderBufferDirect=function(v,N,V,W,F,he){N===null&&(N=ce);let ve=F.isMesh&&F.matrixWorld.determinant()<0,Re=Dt(v,N,V,W,F);_e.setMaterial(W,ve);let Ce=V.index,Ve=1;if(W.wireframe===!0){if(Ce=_.getWireframeAttribute(V),Ce===void 0)return;Ve=2}let We=V.drawRange,Oe=V.attributes.position,tt=We.start*Ve,pt=(We.start+We.count)*Ve;he!==null&&(tt=Math.max(tt,he.start*Ve),pt=Math.min(pt,(he.start+he.count)*Ve)),Ce!==null?(tt=Math.max(tt,0),pt=Math.min(pt,Ce.count)):Oe!=null&&(tt=Math.max(tt,0),pt=Math.min(pt,Oe.count));let Nt=pt-tt;if(Nt<0||Nt===1/0)return;ge.setup(F,W,Re,V,Ce);let Mt,xt=me;if(Ce!==null&&(Mt=T.get(Ce),xt=Ne,xt.setIndex(Mt)),F.isMesh)W.wireframe===!0?(_e.setLineWidth(W.wireframeLinewidth*Ie()),xt.setMode(R.LINES)):xt.setMode(R.TRIANGLES);else if(F.isLine){let Be=W.linewidth;Be===void 0&&(Be=1),_e.setLineWidth(Be*Ie()),F.isLineSegments?xt.setMode(R.LINES):F.isLineLoop?xt.setMode(R.LINE_LOOP):xt.setMode(R.LINE_STRIP)}else F.isPoints?xt.setMode(R.POINTS):F.isSprite&&xt.setMode(R.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)Tr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),xt.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(De.get("WEBGL_multi_draw"))xt.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Be=F._multiDrawStarts,Et=F._multiDrawCounts,ot=F._multiDrawCount,Rn=Ce?T.get(Ce).bytesPerElement:1,or=ue.get(W).currentProgram.getUniforms();for(let Cn=0;Cn<ot;Cn++)or.setValue(R,"_gl_DrawID",Cn),xt.render(Be[Cn]/Rn,Et[Cn])}else if(F.isInstancedMesh)xt.renderInstances(tt,Nt,F.count);else if(V.isInstancedBufferGeometry){let Be=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Et=Math.min(V.instanceCount,Be);xt.renderInstances(tt,Nt,Et)}else xt.render(tt,Nt)};function lt(v,N,V){v.transparent===!0&&v.side===Tn&&v.forceSinglePass===!1?(v.side=Qt,v.needsUpdate=!0,vt(v,N,V),v.side=Qn,v.needsUpdate=!0,vt(v,N,V),v.side=Tn):vt(v,N,V)}this.compile=function(v,N,V=null){V===null&&(V=v),p=Se.get(V),p.init(N),w.push(p),V.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),v!==V&&v.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights();let W=new Set;return v.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let he=F.material;if(he)if(Array.isArray(he))for(let ve=0;ve<he.length;ve++){let Re=he[ve];lt(Re,V,F),W.add(Re)}else lt(he,V,F),W.add(he)}),p=w.pop(),W},this.compileAsync=function(v,N,V=null){let W=this.compile(v,N,V);return new Promise(F=>{function he(){if(W.forEach(function(ve){ue.get(ve).currentProgram.isReady()&&W.delete(ve)}),W.size===0){F(v);return}setTimeout(he,10)}De.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let Ze=null;function nn(v){Ze&&Ze(v)}function $t(){Tt.stop()}function ui(){Tt.start()}let Tt=new nm;Tt.setAnimationLoop(nn),typeof self<"u"&&Tt.setContext(self),this.setAnimationLoop=function(v){Ze=v,Q.setAnimationLoop(v),v===null?Tt.stop():Tt.start()},Q.addEventListener("sessionstart",$t),Q.addEventListener("sessionend",ui),this.render=function(v,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(N),N=Q.getCamera()),v.isScene===!0&&v.onBeforeRender(y,v,N,P),p=Se.get(v,w.length),p.init(N),w.push(p),z.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),de.setFromProjectionMatrix(z,Jn,N.reversedDepth),O=this.localClippingEnabled,fe=oe.init(this.clippingPlanes,O),m=Y.get(v,b.length),m.init(),b.push(m),Q.enabled===!0&&Q.isPresenting===!0){let he=y.xr.getDepthSensingMesh();he!==null&&sn(he,N,-1/0,y.sortObjects)}sn(v,N,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(le,pe),ee=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,ee&&we.addToRenderList(m,v),this.info.render.frame++,fe===!0&&oe.beginShadows();let V=p.state.shadowsArray;Te.render(V,v,N),fe===!0&&oe.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=m.opaque,F=m.transmissive;if(p.setupLights(),N.isArrayCamera){let he=N.cameras;if(F.length>0)for(let ve=0,Re=he.length;ve<Re;ve++){let Ce=he[ve];gt(W,F,v,Ce)}ee&&we.render(v);for(let ve=0,Re=he.length;ve<Re;ve++){let Ce=he[ve];Ci(m,v,Ce,Ce.viewport)}}else F.length>0&&gt(W,F,v,N),ee&&we.render(v),Ci(m,v,N);P!==null&&C===0&&(Me.updateMultisampleRenderTarget(P),Me.updateRenderTargetMipmap(P)),v.isScene===!0&&v.onAfterRender(y,v,N),ge.resetDefaultState(),M=-1,S=null,w.pop(),w.length>0?(p=w[w.length-1],fe===!0&&oe.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function sn(v,N,V,W){if(v.visible===!1)return;if(v.layers.test(N.layers)){if(v.isGroup)V=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(N);else if(v.isLight)p.pushLight(v),v.castShadow&&p.pushShadow(v);else if(v.isSprite){if(!v.frustumCulled||de.intersectsSprite(v)){W&&re.setFromMatrixPosition(v.matrixWorld).applyMatrix4(z);let ve=U.update(v),Re=v.material;Re.visible&&m.push(v,ve,Re,V,re.z,null)}}else if((v.isMesh||v.isLine||v.isPoints)&&(!v.frustumCulled||de.intersectsObject(v))){let ve=U.update(v),Re=v.material;if(W&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),re.copy(v.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),re.copy(ve.boundingSphere.center)),re.applyMatrix4(v.matrixWorld).applyMatrix4(z)),Array.isArray(Re)){let Ce=ve.groups;for(let Ve=0,We=Ce.length;Ve<We;Ve++){let Oe=Ce[Ve],tt=Re[Oe.materialIndex];tt&&tt.visible&&m.push(v,ve,tt,V,re.z,Oe)}}else Re.visible&&m.push(v,ve,Re,V,re.z,null)}}let he=v.children;for(let ve=0,Re=he.length;ve<Re;ve++)sn(he[ve],N,V,W)}function Ci(v,N,V,W){let F=v.opaque,he=v.transmissive,ve=v.transparent;p.setupLightsView(V),fe===!0&&oe.setGlobalState(y.clippingPlanes,V),W&&_e.viewport(L.copy(W)),F.length>0&&rt(F,N,V),he.length>0&&rt(he,N,V),ve.length>0&&rt(ve,N,V),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function gt(v,N,V,W){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new mi(1,1,{generateMipmaps:!0,type:De.has("EXT_color_buffer_half_float")||De.has("EXT_color_buffer_float")?kr:ii,minFilter:ni,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:nt.workingColorSpace}));let he=p.state.transmissionRenderTarget[W.id],ve=W.viewport||L;he.setSize(ve.z*y.transmissionResolutionScale,ve.w*y.transmissionResolutionScale);let Re=y.getRenderTarget(),Ce=y.getActiveCubeFace(),Ve=y.getActiveMipmapLevel();y.setRenderTarget(he),y.getClearColor(B),$=y.getClearAlpha(),$<1&&y.setClearColor(16777215,.5),y.clear(),ee&&we.render(V);let We=y.toneMapping;y.toneMapping=ti;let Oe=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),fe===!0&&oe.setGlobalState(y.clippingPlanes,W),rt(v,V,W),Me.updateMultisampleRenderTarget(he),Me.updateRenderTargetMipmap(he),De.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let pt=0,Nt=N.length;pt<Nt;pt++){let Mt=N[pt],xt=Mt.object,Be=Mt.geometry,Et=Mt.material,ot=Mt.group;if(Et.side===Tn&&xt.layers.test(W.layers)){let Rn=Et.side;Et.side=Qt,Et.needsUpdate=!0,$e(xt,V,W,Be,Et,ot),Et.side=Rn,Et.needsUpdate=!0,tt=!0}}tt===!0&&(Me.updateMultisampleRenderTarget(he),Me.updateRenderTargetMipmap(he))}y.setRenderTarget(Re,Ce,Ve),y.setClearColor(B,$),Oe!==void 0&&(W.viewport=Oe),y.toneMapping=We}function rt(v,N,V){let W=N.isScene===!0?N.overrideMaterial:null;for(let F=0,he=v.length;F<he;F++){let ve=v[F],Re=ve.object,Ce=ve.geometry,Ve=ve.group,We=ve.material;We.allowOverride===!0&&W!==null&&(We=W),Re.layers.test(V.layers)&&$e(Re,N,V,Ce,We,Ve)}}function $e(v,N,V,W,F,he){v.onBeforeRender(y,N,V,W,F,he),v.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),F.onBeforeRender(y,N,V,W,v,he),F.transparent===!0&&F.side===Tn&&F.forceSinglePass===!1?(F.side=Qt,F.needsUpdate=!0,y.renderBufferDirect(V,N,W,F,v,he),F.side=Qn,F.needsUpdate=!0,y.renderBufferDirect(V,N,W,F,v,he),F.side=Tn):y.renderBufferDirect(V,N,W,F,v,he),v.onAfterRender(y,N,V,W,F,he)}function vt(v,N,V){N.isScene!==!0&&(N=ce);let W=ue.get(v),F=p.state.lights,he=p.state.shadowsArray,ve=F.state.version,Re=K.getParameters(v,F.state,he,N,V),Ce=K.getProgramCacheKey(Re),Ve=W.programs;W.environment=v.isMeshStandardMaterial?N.environment:null,W.fog=N.fog,W.envMap=(v.isMeshStandardMaterial?Ge:Fe).get(v.envMap||W.environment),W.envMapRotation=W.environment!==null&&v.envMap===null?N.environmentRotation:v.envMapRotation,Ve===void 0&&(v.addEventListener("dispose",Z),Ve=new Map,W.programs=Ve);let We=Ve.get(Ce);if(We!==void 0){if(W.currentProgram===We&&W.lightsStateVersion===ve)return ht(v,Re),We}else Re.uniforms=K.getUniforms(v),v.onBeforeCompile(Re,y),We=K.acquireProgram(Re,Ce),Ve.set(Ce,We),W.uniforms=Re.uniforms;let Oe=W.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(Oe.clippingPlanes=oe.uniform),ht(v,Re),W.needsLights=At(v),W.lightsStateVersion=ve,W.needsLights&&(Oe.ambientLightColor.value=F.state.ambient,Oe.lightProbe.value=F.state.probe,Oe.directionalLights.value=F.state.directional,Oe.directionalLightShadows.value=F.state.directionalShadow,Oe.spotLights.value=F.state.spot,Oe.spotLightShadows.value=F.state.spotShadow,Oe.rectAreaLights.value=F.state.rectArea,Oe.ltc_1.value=F.state.rectAreaLTC1,Oe.ltc_2.value=F.state.rectAreaLTC2,Oe.pointLights.value=F.state.point,Oe.pointLightShadows.value=F.state.pointShadow,Oe.hemisphereLights.value=F.state.hemi,Oe.directionalShadowMap.value=F.state.directionalShadowMap,Oe.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Oe.spotShadowMap.value=F.state.spotShadowMap,Oe.spotLightMatrix.value=F.state.spotLightMatrix,Oe.spotLightMap.value=F.state.spotLightMap,Oe.pointShadowMap.value=F.state.pointShadowMap,Oe.pointShadowMatrix.value=F.state.pointShadowMatrix),W.currentProgram=We,W.uniformsList=null,We}function bt(v){if(v.uniformsList===null){let N=v.currentProgram.getUniforms();v.uniformsList=Xr.seqWithValue(N.seq,v.uniforms)}return v.uniformsList}function ht(v,N){let V=ue.get(v);V.outputColorSpace=N.outputColorSpace,V.batching=N.batching,V.batchingColor=N.batchingColor,V.instancing=N.instancing,V.instancingColor=N.instancingColor,V.instancingMorph=N.instancingMorph,V.skinning=N.skinning,V.morphTargets=N.morphTargets,V.morphNormals=N.morphNormals,V.morphColors=N.morphColors,V.morphTargetsCount=N.morphTargetsCount,V.numClippingPlanes=N.numClippingPlanes,V.numIntersection=N.numClipIntersection,V.vertexAlphas=N.vertexAlphas,V.vertexTangents=N.vertexTangents,V.toneMapping=N.toneMapping}function Dt(v,N,V,W,F){N.isScene!==!0&&(N=ce),Me.resetTextureUnits();let he=N.fog,ve=W.isMeshStandardMaterial?N.environment:null,Re=P===null?y.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:jt,Ce=(W.isMeshStandardMaterial?Ge:Fe).get(W.envMap||ve),Ve=W.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,We=!!V.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Oe=!!V.morphAttributes.position,tt=!!V.morphAttributes.normal,pt=!!V.morphAttributes.color,Nt=ti;W.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Nt=y.toneMapping);let Mt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,xt=Mt!==void 0?Mt.length:0,Be=ue.get(W),Et=p.state.lights;if(fe===!0&&(O===!0||v!==S)){let un=v===S&&W.id===M;oe.setState(W,v,un)}let ot=!1;W.version===Be.__version?(Be.needsLights&&Be.lightsStateVersion!==Et.state.version||Be.outputColorSpace!==Re||F.isBatchedMesh&&Be.batching===!1||!F.isBatchedMesh&&Be.batching===!0||F.isBatchedMesh&&Be.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Be.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Be.instancing===!1||!F.isInstancedMesh&&Be.instancing===!0||F.isSkinnedMesh&&Be.skinning===!1||!F.isSkinnedMesh&&Be.skinning===!0||F.isInstancedMesh&&Be.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Be.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Be.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Be.instancingMorph===!1&&F.morphTexture!==null||Be.envMap!==Ce||W.fog===!0&&Be.fog!==he||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==oe.numPlanes||Be.numIntersection!==oe.numIntersection)||Be.vertexAlphas!==Ve||Be.vertexTangents!==We||Be.morphTargets!==Oe||Be.morphNormals!==tt||Be.morphColors!==pt||Be.toneMapping!==Nt||Be.morphTargetsCount!==xt)&&(ot=!0):(ot=!0,Be.__version=W.version);let Rn=Be.currentProgram;ot===!0&&(Rn=vt(W,N,F));let or=!1,Cn=!1,uo=!1,Rt=Rn.getUniforms(),Fn=Be.uniforms;if(_e.useProgram(Rn.program)&&(or=!0,Cn=!0,uo=!0),W.id!==M&&(M=W.id,Cn=!0),or||S!==v){_e.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),Rt.setValue(R,"projectionMatrix",v.projectionMatrix),Rt.setValue(R,"viewMatrix",v.matrixWorldInverse);let _n=Rt.map.cameraPosition;_n!==void 0&&_n.setValue(R,se.setFromMatrixPosition(v.matrixWorld)),Ee.logarithmicDepthBuffer&&Rt.setValue(R,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Rt.setValue(R,"isOrthographic",v.isOrthographicCamera===!0),S!==v&&(S=v,Cn=!0,uo=!0)}if(F.isSkinnedMesh){Rt.setOptional(R,F,"bindMatrix"),Rt.setOptional(R,F,"bindMatrixInverse");let un=F.skeleton;un&&(un.boneTexture===null&&un.computeBoneTexture(),Rt.setValue(R,"boneTexture",un.boneTexture,Me))}F.isBatchedMesh&&(Rt.setOptional(R,F,"batchingTexture"),Rt.setValue(R,"batchingTexture",F._matricesTexture,Me),Rt.setOptional(R,F,"batchingIdTexture"),Rt.setValue(R,"batchingIdTexture",F._indirectTexture,Me),Rt.setOptional(R,F,"batchingColorTexture"),F._colorsTexture!==null&&Rt.setValue(R,"batchingColorTexture",F._colorsTexture,Me));let On=V.morphAttributes;if((On.position!==void 0||On.normal!==void 0||On.color!==void 0)&&te.update(F,V,Rn),(Cn||Be.receiveShadow!==F.receiveShadow)&&(Be.receiveShadow=F.receiveShadow,Rt.setValue(R,"receiveShadow",F.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(Fn.envMap.value=Ce,Fn.flipEnvMap.value=Ce.isCubeTexture&&Ce.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&N.environment!==null&&(Fn.envMapIntensity.value=N.environmentIntensity),Cn&&(Rt.setValue(R,"toneMappingExposure",y.toneMappingExposure),Be.needsLights&&Ft(Fn,uo),he&&W.fog===!0&&J.refreshFogUniforms(Fn,he),J.refreshMaterialUniforms(Fn,W,q,j,p.state.transmissionRenderTarget[v.id]),Xr.upload(R,bt(Be),Fn,Me)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Xr.upload(R,bt(Be),Fn,Me),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Rt.setValue(R,"center",F.center),Rt.setValue(R,"modelViewMatrix",F.modelViewMatrix),Rt.setValue(R,"normalMatrix",F.normalMatrix),Rt.setValue(R,"modelMatrix",F.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let un=W.uniformsGroups;for(let _n=0,jc=un.length;_n<jc;_n++){let Ms=un[_n];ke.update(Ms,Rn),ke.bind(Ms,Rn)}}return Rn}function Ft(v,N){v.ambientLightColor.needsUpdate=N,v.lightProbe.needsUpdate=N,v.directionalLights.needsUpdate=N,v.directionalLightShadows.needsUpdate=N,v.pointLights.needsUpdate=N,v.pointLightShadows.needsUpdate=N,v.spotLights.needsUpdate=N,v.spotLightShadows.needsUpdate=N,v.rectAreaLights.needsUpdate=N,v.hemisphereLights.needsUpdate=N}function At(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(v,N,V){let W=ue.get(v);W.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),ue.get(v.texture).__webglTexture=N,ue.get(v.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:V,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,N){let V=ue.get(v);V.__webglFramebuffer=N,V.__useDefaultFramebuffer=N===void 0};let xn=R.createFramebuffer();this.setRenderTarget=function(v,N=0,V=0){P=v,E=N,C=V;let W=!0,F=null,he=!1,ve=!1;if(v){let Ce=ue.get(v);if(Ce.__useDefaultFramebuffer!==void 0)_e.bindFramebuffer(R.FRAMEBUFFER,null),W=!1;else if(Ce.__webglFramebuffer===void 0)Me.setupRenderTarget(v);else if(Ce.__hasExternalTextures)Me.rebindTextures(v,ue.get(v.texture).__webglTexture,ue.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let Oe=v.depthTexture;if(Ce.__boundDepthTexture!==Oe){if(Oe!==null&&ue.has(Oe)&&(v.width!==Oe.image.width||v.height!==Oe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Me.setupDepthRenderbuffer(v)}}let Ve=v.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(ve=!0);let We=ue.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(We[N])?F=We[N][V]:F=We[N],he=!0):v.samples>0&&Me.useMultisampledRTT(v)===!1?F=ue.get(v).__webglMultisampledFramebuffer:Array.isArray(We)?F=We[V]:F=We,L.copy(v.viewport),k.copy(v.scissor),G=v.scissorTest}else L.copy(Le).multiplyScalar(q).floor(),k.copy(X).multiplyScalar(q).floor(),G=ne;if(V!==0&&(F=xn),_e.bindFramebuffer(R.FRAMEBUFFER,F)&&W&&_e.drawBuffers(v,F),_e.viewport(L),_e.scissor(k),_e.setScissorTest(G),he){let Ce=ue.get(v.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+N,Ce.__webglTexture,V)}else if(ve){let Ce=N;for(let Ve=0;Ve<v.textures.length;Ve++){let We=ue.get(v.textures[Ve]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+Ve,We.__webglTexture,V,Ce)}}else if(v!==null&&V!==0){let Ce=ue.get(v.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Ce.__webglTexture,V)}M=-1},this.readRenderTargetPixels=function(v,N,V,W,F,he,ve,Re=0){if(!(v&&v.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=ue.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&ve!==void 0&&(Ce=Ce[ve]),Ce){_e.bindFramebuffer(R.FRAMEBUFFER,Ce);try{let Ve=v.textures[Re],We=Ve.format,Oe=Ve.type;if(!Ee.textureFormatReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ee.textureTypeReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=v.width-W&&V>=0&&V<=v.height-F&&(v.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Re),R.readPixels(N,V,W,F,be.convert(We),be.convert(Oe),he))}finally{let Ve=P!==null?ue.get(P).__webglFramebuffer:null;_e.bindFramebuffer(R.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(v,N,V,W,F,he,ve,Re=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=ue.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&ve!==void 0&&(Ce=Ce[ve]),Ce)if(N>=0&&N<=v.width-W&&V>=0&&V<=v.height-F){_e.bindFramebuffer(R.FRAMEBUFFER,Ce);let Ve=v.textures[Re],We=Ve.format,Oe=Ve.type;if(!Ee.textureFormatReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ee.textureTypeReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let tt=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,tt),R.bufferData(R.PIXEL_PACK_BUFFER,he.byteLength,R.STREAM_READ),v.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Re),R.readPixels(N,V,W,F,be.convert(We),be.convert(Oe),0);let pt=P!==null?ue.get(P).__webglFramebuffer:null;_e.bindFramebuffer(R.FRAMEBUFFER,pt);let Nt=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Rp(R,Nt,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,tt),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,he),R.deleteBuffer(tt),R.deleteSync(Nt),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,N=null,V=0){let W=Math.pow(2,-V),F=Math.floor(v.image.width*W),he=Math.floor(v.image.height*W),ve=N!==null?N.x:0,Re=N!==null?N.y:0;Me.setTexture2D(v,0),R.copyTexSubImage2D(R.TEXTURE_2D,V,0,0,ve,Re,F,he),_e.unbindTexture()};let rn=R.createFramebuffer(),En=R.createFramebuffer();this.copyTextureToTexture=function(v,N,V=null,W=null,F=0,he=null){he===null&&(F!==0?(Tr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),he=F,F=0):he=0);let ve,Re,Ce,Ve,We,Oe,tt,pt,Nt,Mt=v.isCompressedTexture?v.mipmaps[he]:v.image;if(V!==null)ve=V.max.x-V.min.x,Re=V.max.y-V.min.y,Ce=V.isBox3?V.max.z-V.min.z:1,Ve=V.min.x,We=V.min.y,Oe=V.isBox3?V.min.z:0;else{let On=Math.pow(2,-F);ve=Math.floor(Mt.width*On),Re=Math.floor(Mt.height*On),v.isDataArrayTexture?Ce=Mt.depth:v.isData3DTexture?Ce=Math.floor(Mt.depth*On):Ce=1,Ve=0,We=0,Oe=0}W!==null?(tt=W.x,pt=W.y,Nt=W.z):(tt=0,pt=0,Nt=0);let xt=be.convert(N.format),Be=be.convert(N.type),Et;N.isData3DTexture?(Me.setTexture3D(N,0),Et=R.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Me.setTexture2DArray(N,0),Et=R.TEXTURE_2D_ARRAY):(Me.setTexture2D(N,0),Et=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,N.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,N.unpackAlignment);let ot=R.getParameter(R.UNPACK_ROW_LENGTH),Rn=R.getParameter(R.UNPACK_IMAGE_HEIGHT),or=R.getParameter(R.UNPACK_SKIP_PIXELS),Cn=R.getParameter(R.UNPACK_SKIP_ROWS),uo=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,Mt.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Mt.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Ve),R.pixelStorei(R.UNPACK_SKIP_ROWS,We),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Oe);let Rt=v.isDataArrayTexture||v.isData3DTexture,Fn=N.isDataArrayTexture||N.isData3DTexture;if(v.isDepthTexture){let On=ue.get(v),un=ue.get(N),_n=ue.get(On.__renderTarget),jc=ue.get(un.__renderTarget);_e.bindFramebuffer(R.READ_FRAMEBUFFER,_n.__webglFramebuffer),_e.bindFramebuffer(R.DRAW_FRAMEBUFFER,jc.__webglFramebuffer);for(let Ms=0;Ms<Ce;Ms++)Rt&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ue.get(v).__webglTexture,F,Oe+Ms),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ue.get(N).__webglTexture,he,Nt+Ms)),R.blitFramebuffer(Ve,We,ve,Re,tt,pt,ve,Re,R.DEPTH_BUFFER_BIT,R.NEAREST);_e.bindFramebuffer(R.READ_FRAMEBUFFER,null),_e.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(F!==0||v.isRenderTargetTexture||ue.has(v)){let On=ue.get(v),un=ue.get(N);_e.bindFramebuffer(R.READ_FRAMEBUFFER,rn),_e.bindFramebuffer(R.DRAW_FRAMEBUFFER,En);for(let _n=0;_n<Ce;_n++)Rt?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,On.__webglTexture,F,Oe+_n):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,On.__webglTexture,F),Fn?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,un.__webglTexture,he,Nt+_n):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,un.__webglTexture,he),F!==0?R.blitFramebuffer(Ve,We,ve,Re,tt,pt,ve,Re,R.COLOR_BUFFER_BIT,R.NEAREST):Fn?R.copyTexSubImage3D(Et,he,tt,pt,Nt+_n,Ve,We,ve,Re):R.copyTexSubImage2D(Et,he,tt,pt,Ve,We,ve,Re);_e.bindFramebuffer(R.READ_FRAMEBUFFER,null),_e.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else Fn?v.isDataTexture||v.isData3DTexture?R.texSubImage3D(Et,he,tt,pt,Nt,ve,Re,Ce,xt,Be,Mt.data):N.isCompressedArrayTexture?R.compressedTexSubImage3D(Et,he,tt,pt,Nt,ve,Re,Ce,xt,Mt.data):R.texSubImage3D(Et,he,tt,pt,Nt,ve,Re,Ce,xt,Be,Mt):v.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,he,tt,pt,ve,Re,xt,Be,Mt.data):v.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,he,tt,pt,Mt.width,Mt.height,xt,Mt.data):R.texSubImage2D(R.TEXTURE_2D,he,tt,pt,ve,Re,xt,Be,Mt);R.pixelStorei(R.UNPACK_ROW_LENGTH,ot),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Rn),R.pixelStorei(R.UNPACK_SKIP_PIXELS,or),R.pixelStorei(R.UNPACK_SKIP_ROWS,Cn),R.pixelStorei(R.UNPACK_SKIP_IMAGES,uo),he===0&&N.generateMipmaps&&R.generateMipmap(Et),_e.unbindTexture()},this.initRenderTarget=function(v){ue.get(v).__webglFramebuffer===void 0&&Me.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?Me.setTextureCube(v,0):v.isData3DTexture?Me.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?Me.setTexture2DArray(v,0):Me.setTexture2D(v,0),_e.unbindTexture()},this.resetState=function(){E=0,C=0,P=null,_e.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}}});function g1(s){let e=s.geometry.attributes,t=new Float32Array(e.position.array),n=new Float32Array(e.normal.array),i=new Float32Array(e.uv.array),r=new Uint8Array(e.position.count),o=new Float32Array(e.position.count),a=new Float32Array(t.length),c=s.skeleton.bones,l=c.map((g,x)=>new I().setFromMatrixPosition(s.skeleton.boneInverses[x].clone().invert())),h=new Map,u=[["upperarm","lowerarm",0],["lowerarm","hand",1],["hand","middle_01",2],["thigh","calf",3],["calf","foot",4],["foot","ball",5]];for(let g of["l","r"])for(let[x,m,p]of u){let b=c.findIndex(y=>y.name===x+"_"+g),w=c.findIndex(y=>y.name===m+"_"+g);b>=0&&w>=0&&h.set(b,{id:p,a:l[b],d:l[w].clone().sub(l[b]).normalize()})}let d=e.skinIndex.array,f=e.skinWeight.array;for(let g=0;g<e.position.count;g++){let x=-1,m=0,p=0;for(let P=0;P<4;P++){let M=d[g*4+P],S=f[g*4+P];h.has(M)&&(p+=S,S>m&&(m=S,x=M))}if(x<0)continue;let b=h.get(x),w=g*3,y=t[w]-b.a.x,A=t[w+1]-b.a.y,E=t[w+2]-b.a.z,C=y*b.d.x+A*b.d.y+E*b.d.z;r[g]=b.id+1,o[g]=Math.min(1,p),a[w]=y-C*b.d.x,a[w+1]=A-C*b.d.y,a[w+2]=E-C*b.d.z}return{mesh:s,p:t,n,u:i,name:s.name,limb:r,strength:o,radial:a}}function cm(s,e){let t=document.getElementById("photoFit");if(!t)return;let n=[];s.traverse(X=>{X instanceof Mn&&!X.name.includes("outline")&&n.push(g1(X))});let i="face",r={...Mu},o,a={},c="",l="",h={x:0,y:0,w:1,h:1},u,d,f=!1,g=0,x=!1;t.innerHTML=`<div class="section-heading"><div><h2>\uC0AC\uC9C4 \uD53C\uD305</h2><p>\uC5BC\uAD74\uACFC \uCCB4\uD615\uC744 \uB3C5\uB9BD\uC801\uC73C\uB85C \uC870\uC815\uD569\uB2C8\uB2E4.</p></div><button type="button" id="fitReset" class="fit-small">\uCD08\uAE30\uD654</button></div>
 <div class="fit-modes" role="group" aria-label="\uD53C\uD305 \uBC94\uC704"><button data-fitmode="face" class="active">\uC5BC\uAD74\uB9CC</button><button data-fitmode="body">\uBAB8\uB9CC</button><button data-fitmode="all">\uC804\uCCB4</button></div>
 <label class="fit-upload"><input type="file" accept="image/*" id="fitPhoto"><span>\uFF0B \uAE30\uC900 \uC0AC\uC9C4 \uC120\uD0DD</span></label><p class="fit-info">\uC815\uBA74 \uC0AC\uC9C4 \uAD8C\uC7A5 \xB7 \uC0AC\uC9C4 \uC790\uCCB4\uB294 \uAE30\uAE30 \uBC16\uC73C\uB85C \uC804\uC1A1\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.</p>
 <p class="fit-info fit-status" id="fitStatus" role="status">\uC0AC\uC9C4\uC744 \uC120\uD0DD\uD558\uBA74 \uC790\uB3D9\uC73C\uB85C \uC5BC\uAD74\uACFC \uCCB4\uD615\uC744 \uBD84\uC11D\uD569\uB2C8\uB2E4.</p>
 <div class="fit-image-wrap" id="fitImageWrap" hidden><canvas id="fitPhotoCanvas" width="480" height="360" aria-label="\uC0AC\uC9C4 \uC778\uC2DD \uAE30\uC900\uC810 \uD45C\uC2DC"></canvas><div class="fit-instructions"><span id="fitStep"></span><button type="button" id="fitUndo" class="fit-small" hidden>\uC774\uC804 \uC810</button></div><div class="fit-actions"><button type="button" id="fitAuto">\uC790\uB3D9 \uC778\uC2DD</button><button type="button" id="fitManual">\uC218\uB3D9 \uC9C0\uC815</button><button type="button" id="fitClear">\uC0AC\uC9C4 \uC9C0\uC6B0\uAE30</button></div><div class="fit-actions" id="fitManualActions" hidden><button type="button" id="fitApply" disabled>\uC218\uB3D9 \uBE44\uC728 \uC801\uC6A9</button></div></div>
 <div id="fitSliders" class="fit-sliders"></div><details class="fit-group"><summary>GNM \uBAA8\uB378 \uC5F0\uB3D9 (\uACE0\uAE09)</summary><p class="fit-info">Google GNM\uC5D0\uC11C \uB0B4\uBCF4\uB0B8 \uC911\uB9BD \uC790\uC138\uC758 \uAE30\uC900 OBJ\uC640 \uC870\uC815\uB41C OBJ\uB97C \uC120\uD0DD\uD558\uBA74 \uB450 \uBA54\uC2DC\uC758 \uBE44\uC728 \uCC28\uC774\uB97C \uCE90\uB9AD\uD130\uC5D0 \uC62E\uAE41\uB2C8\uB2E4. GNM \uD615\uC0C1 \uACC4\uC0B0\uC740 \uC678\uBD80\uC5D0\uC11C \uC218\uD589\uD569\uB2C8\uB2E4.</p><div class="gnm-inputs"><label>\uAE30\uC900 OBJ <input type="file" id="gnmBase" accept=".obj"></label><label>\uC870\uC815 OBJ <input type="file" id="gnmShape" accept=".obj"></label><button id="gnmApply" type="button">GNM \uBE44\uC728 \uC801\uC6A9</button></div><p class="fit-info">\uB3D9\uC77C \uD1A0\uD3F4\uB85C\uC9C0, Y\uCD95 \uC704, \uAC19\uC740 \uB2E8\uC704, \uC815\uBA74 \uC911\uB9BD \uC790\uC138 \uAD8C\uC7A5. <a href="https://google.github.io/GNM/" target="_blank" rel="noopener">Google GNM \uC6D0\uBCF8</a></p></details>
 <p class="fit-info">\uC0AC\uC9C4\uC740 \uCE90\uB9AD\uD130\uC758 \uD615\uD0DC\uC640 \uBE44\uC728\uC744 \uCD94\uC815\uD558\uBA70, \uC2E4\uC81C \uD53C\uBD80\xB7\uD5E4\uC5B4\xB73D \uC2E0\uCCB4 \uAE4A\uC774\uB97C \uADF8\uB300\uB85C \uBCF5\uC6D0\uD558\uC9C0\uB294 \uC54A\uC2B5\uB2C8\uB2E4.</p>`;let m=X=>document.getElementById(X),p=m("fitPhotoCanvas"),b=p.getContext("2d"),w=m("fitPhoto"),y=m("fitImageWrap"),A=m("fitStep"),E=m("fitApply"),C=m("fitStatus"),P=m("fitSliders"),M=m("fitAuto"),S=()=>i==="face"?Su:i==="body"?am:[...Su,...am.filter(X=>!Su.includes(X))];function L(){x=!1,s.scale.y=r.height;let X=r.height;for(let{mesh:ne,p:de,n:fe,u:O,name:z,limb:se,strength:re,radial:ce}of n){let ee=ne.geometry.attributes.position,Ie=ne.geometry.attributes.normal,R=ne.geometry.attributes.uv,He=ee.array,De=Ie.array,Ee=R.array,_e=z==="Face"||z==="Hair";for(let Pe=0,ue=0;Pe<de.length;Pe+=3,ue++){let Me=de[Pe],Fe=de[Pe+1],Ge=de[Pe+2],T=1,_=1,U=1,K=Fe,J=0,Y=0,Se=0;if(_e){let me=ls(Fe,1.38,1.46),Ne=Mi(Fe,1.38,1.43,1.475,1.52),be=Mi(Fe,1.425,1.48,1.515,1.56),ge=Mi(Fe,1.49,1.56,1.63,1.76),ke=Mi(Fe,1.38,1.42,1.44,1.48);T=si(1,r.faceWidth,me)*si(1,r.jaw,Ne)*si(1,r.cheek,be)*si(1,r.forehead,ge),_=si(1,r.faceLength/X,me),K=1.443+(Fe-1.443)*_+(Fe-1.47)*(r.chin-1)*ke}else{let me=se[ue]>0&&se[ue]<4?re[ue]:0,Ne=se[ue]>=4?re[ue]:0,be=Mi(Fe,.88,1.04,1.12,1.24),ge=Mi(Fe,.68,.9,.98,1.09),ke=Mi(Fe,1.12,1.29,1.37,1.45),D=Mi(Fe,1.3,1.37,1.42,1.47),Q=Mi(Fe,1.06,1.2,1.31,1.4),ae=1-Math.max(me,Ne)*.85;if(T=1+ae*((r.waist-1)*be+(r.hip-1)*ge+(r.shoulder-1)*ke*.82+(r.chestWidth-1)*Q*.75+(r.neckWidth-1)*D),U=1+ae*((r.waistDepth-1)*be+(r.hipDepth-1)*ge+(r.chestDepth-1)*Q+(r.neckWidth-1)*D),me&&(J+=Math.sign(Me)*(r.shoulder-1)*.105*me),se[ue]){let xe=(r[m1[se[ue]-1]]-1)*re[ue];J+=ce[Pe]*xe,Y+=ce[Pe+1]*xe,Se+=ce[Pe+2]*xe}T=en(T,.45,1.65),U=en(U,.5,1.6)}He[Pe]=Me*T+J,He[Pe+1]=K+Y,He[Pe+2]=Ge*U+Se;let oe=fe[Pe]/T,Te=fe[Pe+1]/_,we=fe[Pe+2]/U,te=Math.hypot(oe,Te,we)||1;De[Pe]=oe/te,De[Pe+1]=Te/te,De[Pe+2]=we/te}if(z==="Face"){for(let Pe=0;Pe<O.length;Pe+=2){let ue=O[Pe],Me=O[Pe+1],Fe=ue,Ge=Me;if(Math.abs(ue)<95&&Me>1415&&Me<1550){let T=Math.abs(ue),_=Math.sign(ue),U=36.8*r.eyeSpacing,K=1489.2+(r.eyeLift-1)*36,J=Mi(T,3,14,57,76)*(1-ls(Math.abs(Me-K),23,38));Fe=si(Fe,_*(36.8+(T-U)/r.eyeWidth),J),Ge=si(Ge,1489.2+(Me-K)/r.eyeHeight,J);let Y=(1-ls(T,9,24))*(1-ls(Math.abs(Me-1462),8,22));Fe=si(Fe,ue/r.noseWidth,Y),Ge=si(Ge,1462+(Me-1462)/r.noseLength,Y);let Se=1434+(r.mouthLift-1)*25,oe=(1-ls(T,13,28))*(1-ls(Math.abs(Me-Se),5,15));Fe=si(Fe,ue/r.mouthWidth,oe),Ge=si(Ge,Me-Se+1434,oe)}Ee[Pe]=Fe,Ee[Pe+1]=Ge}R.needsUpdate=!0}ee.needsUpdate=!0,Ie.needsUpdate=!0}s.updateMatrixWorld(!0),e?.()}function k(){x||(x=!0,requestAnimationFrame(L))}function G(){let X=new Set([...P.querySelectorAll("details[open]")].map(de=>de.getAttribute("data-group")));P.replaceChildren();let ne=lm.filter(de=>i==="all"||i===de.mode);for(let[de,fe]of ne.entries()){let O=document.createElement("details"),z=document.createElement("summary"),se=document.createElement("div");O.className="fit-group",O.dataset.group=fe.name,O.open=X.has(fe.name)||!X.size&&de===0,z.textContent=fe.name,se.className="fit-group-content";for(let[re,ce]of Object.entries(fe.keys)){let ee=document.createElement("label"),Ie=document.createElement("span"),R=document.createElement("b"),He=document.createElement("input"),[De,Ee]=Tu(re);Ie.textContent=ce,R.textContent=Math.round(r[re]*100)+"%",He.type="range",He.min=String(De),He.max=String(Ee),He.step="1",He.value=String(Math.round(r[re]*100)),He.setAttribute("aria-label",ce),He.oninput=()=>{r[re]=Number(He.value)/100,R.textContent=He.value+"%",k(),C.textContent="3D \uCE90\uB9AD\uD130\uC5D0 \uC801\uC6A9 \uC911 \xB7 \uC6D0\uBCF8 \uC6C0\uC9C1\uC784 \uC720\uC9C0"},ee.append(Ie,He,R),se.append(ee)}O.append(z,se),P.append(O)}}let B=(X,ne)=>Math.hypot((X.x-ne.x)*h.w,(X.y-ne.y)*h.h),$=(X,ne)=>({x:(X.x+ne.x)/2,y:(X.y+ne.y)/2});function H(X){let ne=B(X[234],X[454]),de=B(X[10],X[152]);if(ne<10||de<10)return!1;let fe=ne/de,O=en(Math.sqrt(fe/.78)),z=(ce,ee,Ie,R=.75)=>{let[He,De]=Tu(ce);r[ce]=en(1+(ee/Ie-1)*R,He/100,De/100)};r.faceWidth=O,r.faceLength=en(1/O),z("jaw",B(X[172],X[397])/ne,.7),z("forehead",B(X[127],X[356])/ne,.92),z("cheek",B(X[93],X[323])/ne,.92),z("chin",B(X[17],X[152])/de,.17);let se=(B(X[33],X[133])+B(X[263],X[362]))/2,re=(B(X[159],X[145])+B(X[386],X[374]))/2;return z("eyeWidth",se/ne,.22,.65),z("eyeHeight",re/Math.max(1,se),.35,.45),z("eyeSpacing",B($(X[33],X[133]),$(X[263],X[362]))/ne,.45),z("eyeLift",B($(X[33],X[263]),X[10])/de,.43,-.5),z("noseWidth",B(X[98],X[327])/ne,.25),z("noseLength",B(X[168],X[1])/de,.27),z("mouthWidth",B(X[61],X[291])/ne,.33),z("mouthLift",B(X[13],X[152])/de,.19,.55),!0}function j(X){let ne=(...re)=>re.every(ce=>X[ce]&&(X[ce].visibility??1)>.5&&X[ce].y>=0&&X[ce].y<=1);if(!ne(11,12,23,24))return!1;let de=$(X[11],X[12]),fe=$(X[23],X[24]),O=B(de,fe),z=B(X[11],X[12]),se=B(X[23],X[24]);if(O<12||z<10||se<10)return!1;if(r.shoulder=en(1+(z/O/.91-1)*.45),r.hip=en(1+(se/z/.77-1)*.65),ne(27,28)&&u){let re=B(u[10],$(X[27],X[28])),ce=B(u[10],u[152]);re>50&&ce>10&&(r.height=en(re/ce/6.65,.85,1.2))}return!0}function q(){if(!o)return;let X=o.naturalWidth/o.naturalHeight;p.width=480,p.height=Math.round(en(480/X,240,580));let ne=Math.min(p.width/o.naturalWidth,p.height/o.naturalHeight),de=o.naturalWidth*ne,fe=o.naturalHeight*ne,O=(p.width-de)/2,z=(p.height-fe)/2;h={x:O,y:z,w:de,h:fe},b.fillStyle="#111827",b.fillRect(0,0,p.width,p.height),b.drawImage(o,O,z,de,fe);let se=(ee,Ie,R="#84e9ff")=>{b.strokeStyle=R,b.lineWidth=1.5,b.beginPath(),b.moveTo(O+ee.x*de,z+ee.y*fe),b.lineTo(O+Ie.x*de,z+Ie.y*fe),b.stroke()};if(!f){if(u){let ee=u;b.fillStyle="#74e6efcc";for(let Ie of ee)b.beginPath(),b.arc(O+Ie.x*de,z+Ie.y*fe,1.05,0,Math.PI*2),b.fill();for(let Ie=1;Ie<wu.length;Ie++)se(ee[wu[Ie-1]],ee[wu[Ie]])}if(d){let ee=d;for(let[Ie,R]of p1)(ee[Ie].visibility??1)>.5&&(ee[R].visibility??1)>.5&&se(ee[Ie],ee[R],"#f9ec94");b.fillStyle="#f9ec94";for(let Ie of ee.filter(R=>(R.visibility??1)>.5))b.beginPath(),b.arc(O+Ie.x*de,z+Ie.y*fe,3,0,Math.PI*2),b.fill()}A.textContent=[u?"\uC5BC\uAD74 \uAE30\uC900\uC810 "+u.length+"\uAC1C":"",d?"\uC2E0\uCCB4 \uAE30\uC900\uC810 "+d.length+"\uAC1C":""].filter(Boolean).join(" \xB7 ")||"\uC790\uB3D9 \uC778\uC2DD \uACB0\uACFC \uB300\uAE30";return}for(let[ee,Ie]of[["cheekL","cheekR"],["shoulderL","shoulderR"],["waistL","waistR"],["hipL","hipR"],["top","chin"],["top","floor"]])a[ee]&&a[Ie]&&S().includes(ee)&&S().includes(Ie)&&se(a[ee],a[Ie]);let re=S();for(let ee=0;ee<re.length;ee++){let Ie=a[re[ee]];Ie&&(b.beginPath(),b.arc(O+Ie.x*de,z+Ie.y*fe,7,0,Math.PI*2),b.fillStyle="#60a5fa",b.fill(),b.strokeStyle="#fff",b.stroke(),b.font="bold 12px sans-serif",b.textAlign="center",b.fillStyle="#101827",b.fillText(String(ee+1),O+Ie.x*de,z+Ie.y*fe+4))}c=re.find(ee=>!a[ee])||"";let ce=re.filter(ee=>a[ee]).length;A.textContent=c?`${ce+1}/${re.length} \xB7 ${f1[c]} \uC704\uCE58\uB97C \uD130\uCE58\uD558\uC138\uC694`:`${ce}/${re.length} \uC644\uB8CC \xB7 \uC0AC\uC9C4 \uBE44\uC728 \uC801\uC6A9`,E.disabled=!!c}function le(X){f=X,m("fitUndo").hidden=!X,m("fitManualActions").hidden=!X,q()}async function pe(){if(!o)return;let X=++g,ne=o,de=i;u=void 0,d=void 0,le(!1),M.disabled=!0,C.textContent="AI \uC778\uC2DD \uBAA8\uB378\uC744 \uBD88\uB7EC\uC624\uB294 \uC911\u2026 \uCC98\uC74C\uC5D0\uB294 \uC2DC\uAC04\uC774 \uAC78\uB9B4 \uC218 \uC788\uC5B4\uC694.";let fe=[],O=[],z,se=()=>new Promise(re=>setTimeout(re,30));try{z=await import("./recognize-HHNEIADU.js")}catch(re){console.error(re),O.push("\uC778\uC2DD \uC5D4\uC9C4\uC744 \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4.")}if(z&&de!=="body")try{C.textContent="\uC5BC\uAD74 \uAE30\uC900\uC810\uC744 \uCC3E\uB294 \uC911\u2026",await se();let re=await z.detectFace(ne);if(X!==g)return;re?(u=re,H(re)&&fe.push("\uC5BC\uAD74 "+re.length+"\uAC1C \uAE30\uC900\uC810")):O.push("\uC5BC\uAD74\uC744 \uCC3E\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4.")}catch(re){console.error(re),O.push("\uC5BC\uAD74 \uC778\uC2DD \uBAA8\uB378 \uC5F0\uACB0 \uC2E4\uD328")}if(z&&de!=="face"&&X===g)try{C.textContent="\uC2E0\uCCB4 \uAD00\uC808\uC744 \uCC3E\uB294 \uC911\u2026",await se();let re=await z.detectBody(ne);if(X!==g)return;re?(d=re,j(re)&&fe.push("\uC2E0\uCCB4 \uBE44\uC728")):O.push("\uC2E0\uCCB4\uB97C \uCC3E\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4.")}catch(re){console.error(re),O.push("\uC2E0\uCCB4 \uC778\uC2DD \uBAA8\uB378 \uC5F0\uACB0 \uC2E4\uD328")}X===g&&(M.disabled=!1,q(),fe.length?(k(),G(),C.textContent=fe.join(" \xB7 ")+" \uC801\uC6A9 \uC644\uB8CC. "+(O.length?O.join(" \xB7 "):"\uC2AC\uB77C\uC774\uB354\uB85C \uBBF8\uC138 \uC870\uC815\uD558\uC138\uC694.")):C.textContent=O.join(" \xB7 ")+" \uC815\uBA74 \uC0AC\uC9C4\uC73C\uB85C \uB2E4\uC2DC \uC2DC\uB3C4\uD558\uAC70\uB098 \uC218\uB3D9 \uC9C0\uC815\uC744 \uC0AC\uC6A9\uD558\uC138\uC694.")}w.onchange=()=>{let X=w.files?.[0];if(!X)return;g++,l&&URL.revokeObjectURL(l),l=URL.createObjectURL(X);let ne=new Image,de=g;ne.onload=()=>{de===g&&(o=ne,a={},y.hidden=!1,q(),pe())},ne.onerror=()=>{C.textContent="\uC774 \uC0AC\uC9C4\uC744 \uC77D\uC744 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4. JPG \uB610\uB294 PNG\uB85C \uC120\uD0DD\uD574 \uC8FC\uC138\uC694."},ne.src=l,w.value=""},M.onclick=()=>{pe()},m("fitManual").onclick=()=>{g++,M.disabled=!1,a={},le(!0),C.textContent="\uC0AC\uC9C4 \uC704\uC758 \uAE30\uC900\uC810\uC744 \uC21C\uC11C\uB300\uB85C \uC9C0\uC815\uD558\uC138\uC694."},p.addEventListener("pointerup",X=>{if(!o||!f)return;let ne=p.getBoundingClientRect(),de=(X.clientX-ne.left)*p.width/ne.width,fe=(X.clientY-ne.top)*p.height/ne.height;if(de<h.x||de>h.x+h.w||fe<h.y||fe>h.y+h.h)return;let O={x:(de-h.x)/h.w,y:(fe-h.y)/h.h};if(c)a[c]=O;else{let z="",se=100;for(let re of S()){let ce=a[re];if(ce){let ee=B(ce,O);ee<se&&(z=re,se=ee)}}z&&se<45&&(a[z]=O)}q()});let Le=(X,ne)=>B(a[X],a[ne]);E.onclick=()=>{if(E.disabled)return;let X=i==="body"?0:Le("top","chin"),ne=i==="face"?0:Le("top","floor");if(i!=="body"&&X<15||i!=="face"&&ne<30){C.textContent="\uAE30\uC900\uC810 \uAC04 \uAC70\uB9AC\uAC00 \uB108\uBB34 \uC9E7\uC2B5\uB2C8\uB2E4. \uB2E4\uC2DC \uC9C0\uC815\uD574 \uC8FC\uC138\uC694.";return}if(i!=="body"){let de=en(Math.sqrt(Le("cheekL","cheekR")/X/.78));r.faceWidth=de,r.faceLength=en(1/de)}i!=="face"&&(r.shoulder=en(Le("shoulderL","shoulderR")/ne/.176),r.waist=en(Le("waistL","waistR")/ne/.11),r.hip=en(Le("hipL","hipR")/ne/.151),i==="all"&&(r.height=en(ne/X/7.32,.85,1.2))),k(),G(),C.textContent="\uC218\uB3D9 \uBE44\uC728 \uC801\uC6A9 \uC644\uB8CC. \uC2AC\uB77C\uC774\uB354\uB85C \uC138\uBD80 \uC870\uC815\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4."},m("fitUndo").onclick=()=>{let X=S().filter(ne=>a[ne]);X.length&&delete a[X.at(-1)],q()},m("fitClear").onclick=()=>{g++,M.disabled=!1,l&&URL.revokeObjectURL(l),l="",o=void 0,u=void 0,d=void 0,a={},w.value="",y.hidden=!0,C.textContent="\uC0AC\uC9C4\uC744 \uC81C\uAC70\uD588\uC2B5\uB2C8\uB2E4. \uAE30\uC874 \uD53C\uD305 \uAC12\uC740 \uC720\uC9C0\uB429\uB2C8\uB2E4."},m("fitReset").onclick=()=>{g++,M.disabled=!1,r={...Mu},k(),G(),C.textContent="\uC6D0\uBCF8 \uD615\uD0DC\uB85C \uB3CC\uC544\uAC14\uC2B5\uB2C8\uB2E4."},t.querySelectorAll("[data-fitmode]").forEach(X=>X.onclick=()=>{let ne=X.dataset.fitmode;ne!==i&&(i=ne,t.querySelectorAll("[data-fitmode]").forEach(de=>de.classList.toggle("active",de===X)),G(),o&&pe())}),m("gnmApply").onclick=async()=>{let X=m("gnmBase").files?.[0],ne=m("gnmShape").files?.[0];if(!X||!ne){C.textContent="\uAE30\uC900 OBJ\uC640 \uC870\uC815 OBJ\uB97C \uBAA8\uB450 \uC120\uD0DD\uD574 \uC8FC\uC138\uC694.";return}C.textContent="GNM \uBA54\uC2DC\uB97C \uBE44\uAD50\uD558\uB294 \uC911\u2026";try{let{measureGNM:de}=await import("./gnm-A2MZXWAK.js"),fe=de(await X.text(),await ne.text(),i);for(let[O,z]of Object.entries(fe))if(O in Mu){let[se,re]=Tu(O);r[O]=en(z,se/100,re/100)}k(),G(),C.textContent="GNM \uBA54\uC2DC \uBE44\uC728 "+Object.keys(fe).length+"\uAC1C \uC801\uC6A9 \uC644\uB8CC. \uC6D0\uBCF8 \uC560\uB2C8\uBA54\uC774\uC158 \uC2A4\uD0C0\uC77C\uACFC \uBF08\uB300\uB294 \uC720\uC9C0\uD569\uB2C8\uB2E4."}catch(de){C.textContent=de instanceof Error?de.message:"GNM OBJ\uB97C \uBE44\uAD50\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4."}},G()}var lm,Mu,f1,Su,am,wu,p1,en,ls,Mi,si,Tu,m1,hm=Ct(()=>{cn();lm=[{name:"\uC5BC\uAD74 \uC724\uACFD",mode:"face",keys:{faceWidth:"\uC5BC\uAD74 \uD3ED",faceLength:"\uC5BC\uAD74 \uAE38\uC774",forehead:"\uC774\uB9C8 \uD3ED",cheek:"\uAD11\uB300 \uD3ED",jaw:"\uD131 \uD3ED",chin:"\uD131 \uAE38\uC774"}},{name:"\uB208 \xB7 \uCF54 \xB7 \uC785",mode:"face",keys:{eyeSpacing:"\uB208 \uC0AC\uC774 \uAC04\uACA9",eyeWidth:"\uB208 \uAC00\uB85C",eyeHeight:"\uB208 \uC138\uB85C",eyeLift:"\uB208 \uB192\uC774",noseWidth:"\uCF54 \uD3ED",noseLength:"\uCF54 \uAE38\uC774",mouthWidth:"\uC785 \uD3ED",mouthLift:"\uC785 \uB192\uC774"}},{name:"\uACE8\uACA9 \xB7 \uBAB8\uD1B5",mode:"body",keys:{height:"\uD0A4",shoulder:"\uC5B4\uAE68 \uD3ED",neckWidth:"\uBAA9 \uAD75\uAE30",chestWidth:"\uAC00\uC2B4 \uD3ED",chestDepth:"\uAC00\uC2B4 \uB450\uAED8",waist:"\uD5C8\uB9AC \uD3ED",waistDepth:"\uD5C8\uB9AC \uB450\uAED8",hip:"\uACE8\uBC18 \uD3ED",hipDepth:"\uACE8\uBC18 \uB450\uAED8"}},{name:"\uD314 \xB7 \uB2E4\uB9AC",mode:"body",keys:{upperArm:"\uC704\uD314 \uAD75\uAE30",forearm:"\uC544\uB798\uD314 \uAD75\uAE30",wrist:"\uC190\uBAA9 \uAD75\uAE30",thigh:"\uD5C8\uBC85\uC9C0 \uAD75\uAE30",calf:"\uC885\uC544\uB9AC \uAD75\uAE30",ankle:"\uBC1C\uBAA9 \uAD75\uAE30"}}],Mu=Object.fromEntries(lm.flatMap(s=>Object.keys(s.keys).map(e=>[e,1]))),f1={top:"\uC774\uB9C8 \uC911\uC559",chin:"\uD131\uB05D",cheekL:"\uC0AC\uC9C4 \uC67C\uCABD \uBCFC",cheekR:"\uC0AC\uC9C4 \uC624\uB978\uCABD \uBCFC",shoulderL:"\uC0AC\uC9C4 \uC67C\uCABD \uC5B4\uAE68",shoulderR:"\uC0AC\uC9C4 \uC624\uB978\uCABD \uC5B4\uAE68",waistL:"\uC0AC\uC9C4 \uC67C\uCABD \uD5C8\uB9AC",waistR:"\uC0AC\uC9C4 \uC624\uB978\uCABD \uD5C8\uB9AC",hipL:"\uC0AC\uC9C4 \uC67C\uCABD \uACE8\uBC18",hipR:"\uC0AC\uC9C4 \uC624\uB978\uCABD \uACE8\uBC18",floor:"\uBC1C\uB05D \uB192\uC774"},Su=["top","chin","cheekL","cheekR"],am=["top","shoulderL","shoulderR","waistL","waistR","hipL","hipR","floor"],wu=[10,338,297,332,284,251,389,356,454,323,361,288,397,365,379,378,400,377,152,148,176,149,150,136,172,58,132,93,234,127,162,21,54,103,67,109,10],p1=[[11,12],[11,13],[13,15],[12,14],[14,16],[11,23],[12,24],[23,24],[23,25],[25,27],[24,26],[26,28],[27,31],[28,32]],en=(s,e=.7,t=1.3)=>Math.max(e,Math.min(t,s)),ls=(s,e,t)=>{let n=en((s-e)/(t-e),0,1);return n*n*(3-2*n)},Mi=(s,e,t,n,i)=>ls(s,e,t)*(1-ls(s,n,i)),si=(s,e,t)=>s+(e-s)*t,Tu=s=>s==="height"?[85,120]:["eyeLift","mouthLift"].includes(s)?[80,120]:["eyeWidth","eyeHeight","noseWidth","noseLength","mouthWidth","eyeSpacing"].includes(s)?[70,130]:[70,135],m1=["upperArm","forearm","wrist","thigh","calf","ankle"]});var Yt,Zs,fc,pc,um=Ct(()=>{cn();Yt=()=>new I,Zs=()=>new it,fc=class{constructor(e){this.root=e;let t=o=>e.getObjectByName(o),n=(o,a,c,l,h=o,u=Yt(),d=Yt())=>{this.capsules.push({a:t(o),b:t(a),aLocal:u,bLocal:d,r:c,region:l,recoil:t(h)})},i=t("Head"),r=i.worldToLocal(new I(0,1.56,.015));n("Head","Head",.119,"head","Head",r,r.clone()),n("spine_01","spine_03",.146,"body","spine_03"),n("pelvis","spine_01",.143,"body","pelvis");for(let o of["l","r"])n("upperarm_"+o,"lowerarm_"+o,.06,"limb","upperarm_"+o),n("lowerarm_"+o,"hand_"+o,.055,"limb","upperarm_"+o),n("hand_"+o,"hand_"+o,.07,"limb","upperarm_"+o),n("thigh_"+o,"calf_"+o,.092,"limb","thigh_"+o),n("calf_"+o,"foot_"+o,.075,"limb","thigh_"+o),n("foot_"+o,"ball_"+o,.08,"limb","thigh_"+o)}root;capsules=[];impulse;ray=new Fr;hit(e,t){this.ray.setFromCamera(e,t);let n=this.ray.ray,i=Yt(),r=Yt(),o=1/0,a;for(let c of this.capsules){let l=c.a.localToWorld(c.aLocal.clone()),h=c.b.localToWorld(c.bLocal.clone()),u=c.r,d=n.distanceSqToSegment(l,h,i,r);if(d>u*u)continue;let f=i.distanceTo(n.origin)-Math.sqrt(Math.max(0,u*u-d));f<o&&(o=f,a=c)}if(a)return{region:a.region,bone:a.recoil,point:n.at(o,Yt()),direction:n.direction.clone()}}trigger(e,t=1){this.restore();let n=Yt().set(0,1,0).cross(e.direction);n.lengthSq()<.01&&n.set(1,0,0),n.normalize().applyQuaternion(e.bone.getWorldQuaternion(Zs()).invert()),this.impulse={bone:e.bone,axis:n,start:e.bone.quaternion.clone(),t:0,amount:t*(e.region==="head"?.11:e.region==="limb"?.1:.065),applied:!1}}restore(){let e=this.impulse;e?.applied&&(e.bone.quaternion.copy(e.start),e.applied=!1)}update(e){let t=this.impulse;if(!t)return;if(t.t+=e,t.t>.72){this.impulse=void 0;return}t.start.copy(t.bone.quaternion);let n=t.amount*Math.exp(-7*t.t)*Math.sin(t.t*21);t.bone.quaternion.multiply(Zs().setFromAxisAngle(t.axis,n)),t.applied=!0}},pc=class{constructor(e,t){this.root=e;this.host=t;for(let n of["l","r"])for(let i of[!0,!1]){let[r,o,a]=(i?["upperarm","lowerarm","hand"]:["thigh","calf","foot"]).map(l=>e.getObjectByName(l+"_"+n)),c=document.createElement("div");c.className="pose-handle",c.hidden=!0,c.setAttribute("aria-hidden","true"),t.appendChild(c),this.chains.push({a:r,b:o,end:a,arm:i,handle:c})}}root;host;active=!1;chains=[];original=new Map;drag;ray=new Fr;setActive(e){if(this.active=e,this.drag=void 0,e){this.original.clear();for(let t of this.chains)for(let n of[t.a,t.b,t.end])this.original.set(n,n.quaternion.clone())}else this.reset(),this.original.clear();for(let t of this.chains)t.handle.hidden=!e}reset(){for(let[e,t]of this.original)e.quaternion.copy(t);this.root.updateMatrixWorld(!0),this.drag=void 0}update(e){if(!this.active)return;let t=this.host.clientWidth,n=this.host.clientHeight;for(let i of this.chains){let r=i.end.getWorldPosition(Yt()).project(e);i.handle.hidden=r.z<-1||r.z>1||Math.abs(r.x)>1.1||Math.abs(r.y)>1.1,i.handle.style.left=(r.x*.5+.5)*t+"px",i.handle.style.top=(.5-r.y*.5)*n+"px",i.handle.classList.toggle("held",this.drag?.chain===i)}}begin(e,t){if(!this.active)return!1;let n,i=32,r=this.host.clientWidth,o=this.host.clientHeight;for(let g of this.chains){let x=g.end.getWorldPosition(Yt()).project(t),m=Math.hypot((x.x-e.x)*r*.5,(x.y-e.y)*o*.5);m<i&&(n=g,i=m)}if(!n)return!1;let a=n.a.getWorldPosition(Yt()),c=n.b.getWorldPosition(Yt()),l=n.end.getWorldPosition(Yt()),h=new kn().setFromNormalAndCoplanarPoint(t.getWorldDirection(Yt()),l);this.ray.setFromCamera(e,t);let u=this.ray.ray.intersectPlane(h,Yt());if(!u)return!1;let d=l.clone().sub(a).normalize(),f=c.clone().sub(a).addScaledVector(d,-c.clone().sub(a).dot(d));return f.length()<.025&&(f.set(0,0,n.arm?-1:1).addScaledVector(d,-(n.arm?-1:1)*d.z),f.lengthSq()<.01&&f.set(1,0,0).addScaledVector(d,-d.x)),this.drag={chain:n,plane:h,offset:l.clone().sub(u),pole:f.normalize()},!0}move(e,t){let n=this.drag;if(!n)return!1;this.ray.setFromCamera(e,t);let i=this.ray.ray.intersectPlane(n.plane,Yt());return i&&this.solve(n.chain,i.add(n.offset),n.pole),!0}end(){let e=!!this.drag;return this.drag=void 0,e}aim(e,t,n){let i=e.getWorldPosition(Yt()),r=t.getWorldPosition(Yt()).sub(i).normalize(),o=n.clone().sub(i).normalize();if(r.lengthSq()<.001||o.lengthSq()<.001)return;let a=e.getWorldQuaternion(Zs()),c=Zs().setFromUnitVectors(r,o).multiply(a),l=e.parent.getWorldQuaternion(Zs()).invert();e.quaternion.copy(l.multiply(c)).normalize(),e.updateMatrixWorld(!0)}solve(e,t,n){let i=e.a.getWorldPosition(Yt()),r=e.b.getWorldPosition(Yt()),o=e.end.getWorldPosition(Yt()),a=i.distanceTo(r),c=r.distanceTo(o),l=t.clone().sub(i),h=l.length();if(h<1e-4)return;l.normalize(),h=Ot.clamp(h,Math.abs(a-c)+.025,(a+c)*.997);let u=(a*a-c*c+h*h)/(2*h),d=Math.sqrt(Math.max(0,a*a-u*u)),f=n.clone().addScaledVector(l,-n.dot(l));f.lengthSq()<.001&&(f.set(0,0,e.arm?-1:1).addScaledVector(l,-(e.arm?-1:1)*l.z),f.lengthSq()<.001&&f.set(1,0,0).addScaledVector(l,-l.x)),f.normalize();let g=i.clone().addScaledVector(l,u).addScaledVector(f,d),x=i.clone().addScaledVector(l,h),m=e.end.getWorldQuaternion(Zs());this.aim(e.a,e.b,g),this.aim(e.b,e.end,x),e.end.quaternion.copy(e.end.parent.getWorldQuaternion(Zs()).invert().multiply(m)),e.end.updateMatrixWorld(!0)}}});function dm(s){let e=["Torso","Legs","Coat"],t=e.map(l=>s.getObjectByName(l)),n=t.map(l=>l.geometry.getAttribute("color")),i=n.map(l=>new Float32Array(l.array)),r=document.getElementById("outfitPreset"),o=document.getElementById("coatToggle"),a=["topColor","pantsColor","coatColor"].map(l=>document.getElementById(l)),c=(l,h)=>{let u=n[l],d=i[l],f=u.array;if(!h){f.set(d),u.needsUpdate=!0;return}let g=new Ue(h);for(let x=0;x<d.length;x+=4){if(Math.floor(Math.min(.999,d[x+3])*4)!==1)continue;let m=Math.max(.24,Math.min(1.15,(d[x]+d[x+1]+d[x+2])/3*.75+.36));f[x]=g.r*m,f[x+1]=g.g*m,f[x+2]=g.b*m}u.needsUpdate=!0};r.onchange=()=>{if(r.value==="original"){e.forEach((h,u)=>c(u,null)),a.forEach((h,u)=>h.value=["#3e424e","#454c60","#e6e6e9"][u]);return}let l=x1[r.value];l&&[l.top,l.legs,l.coat].forEach((h,u)=>{a[u].value=h,c(u,h)})},a.forEach((l,h)=>l.oninput=()=>{r.value="custom",c(h,l.value)}),o.onchange=()=>{t[2].visible=o.checked;let l=s.getObjectByName("Coat outline");l&&(l.visible=o.checked)}}var x1,fm=Ct(()=>{cn();x1={navy:{top:"#415779",legs:"#24334a",coat:"#6889b3"},olive:{top:"#48584e",legs:"#333d32",coat:"#7f9269"},ivory:{top:"#dfd3c1",legs:"#b7a99c",coat:"#e5d9c7"},black:{top:"#282c36",legs:"#242733",coat:"#424856"}}});function _1(s,e,t,n){let i=Math.abs(e),r=e>=0?0:1;if(s==="Torso"){let o=$r(i,.006,.033,.092,.139)*$r(t,1.183,1.233,1.285,1.344)*sa(.013,.085,n);if(o>.008)return{id:r,w:o}}if(s==="Legs"||s==="Coat"){let o=$r(i,.011,.058,.115,.178)*$r(t,.772,.835,.906,.977)*(1-sa(-.085,-.018,n))*(s==="Coat"?.55:1);if(o>.008)return{id:2+r,w:o}}if(s==="Coat"){let o=$r(i,.028,.06,.12,.17)*$r(t,1.18,1.235,1.29,1.35)*sa(.015,.075,n)*.5;if(o>.008)return{id:r,w:o}}}var ri,sa,$r,mc,gc,pm=Ct(()=>{cn();ri=(s,e,t)=>Math.min(t,Math.max(e,s)),sa=(s,e,t)=>{let n=ri((t-s)/(e-s),0,1);return n*n*(3-2*n)},$r=(s,e,t,n,i)=>sa(e,t,s)*(1-sa(n,i,s)),mc=[new I,new I,new I,new I];gc=class{anchors=[];patches=[];offsets=mc.map(e=>e.clone());lastOffsets=mc.map(e=>e.clone());clothOffsets=mc.map(e=>e.clone());lastClothOffsets=mc.map(e=>e.clone());settings={chest:1,hips:1,firmness:.6,damping:.37,cloth:1};needsApply=!1;constructor(e){e.updateMatrixWorld(!0);for(let[t,n,i,r,o]of[["spine_03",.051,1.258,.07,!1],["spine_03",-.051,1.258,.07,!1],["pelvis",.08,.882,-.057,!0],["pelvis",-.08,.882,-.057,!0]]){let a=e.getObjectByName(t);if(!a)throw Error("Missing body spring bone: "+t);let c=a.worldToLocal(new I(n,i,r));this.anchors.push({bone:a,local:c,previous:new I,velocity:new I,acceleration:new I,position:new I,speed:new I,point:new I,prior:new I,ready:!1,hip:o})}e.traverse(t=>{if(!(t instanceof Mn)||!["Torso","Legs","Coat"].includes(t.name))return;let n=t.geometry.getAttribute("position"),i=n.array,r=[],o=[],a=[],c=[];for(let l=0;l<i.length;l+=3){let h=_1(t.name,i[l],i[l+1],i[l+2]);h&&(r.push(l),o.push(h.w),a.push(h.id),c.push(i[l],i[l+1],i[l+2]))}r.length&&(n.setUsage(jh),this.patches.push({cloth:t.name==="Coat",attribute:n,index:Uint32Array.from(r),weight:Float32Array.from(o),area:Uint8Array.from(a),base:Float32Array.from(c),first:r[0],last:r[r.length-1]+3,fullUpdate:!1}))})}touch(e,t,n=1){for(let i of this.anchors){let r=i.local.clone().applyMatrix4(i.bone.matrixWorld),o=Math.max(0,1-r.distanceTo(e)/.22),a=i.hip?this.settings.hips:this.settings.chest;if(o<=0||a<=0)continue;let c=t.clone().multiplyScalar(.42*o*o*a*n);i.speed.add(c).clampLength(0,.85),this.needsApply=!0}}setSettings(e){Object.assign(this.settings,e),this.needsApply=!0}refreshBase(){for(let e of this.patches){let t=e.attribute.array;for(let n=0;n<e.index.length;n++){let i=e.index[n],r=n*3;e.base[r]=t[i],e.base[r+1]=t[i+1],e.base[r+2]=t[i+2]}e.attribute.clearUpdateRanges(),e.fullUpdate=!0}this.anchors.forEach(e=>{e.ready=!1,e.position.set(0,0,0),e.speed.set(0,0,0),e.acceleration.set(0,0,0),e.velocity.set(0,0,0)});for(let e of[this.lastOffsets,this.offsets,this.clothOffsets,this.lastClothOffsets])e.forEach(t=>t.set(0,0,0));this.needsApply=!0}update(e){if(!Number.isFinite(e)||e<=0)return;let t=ri(e,1/240,.16),n=Math.max(1,Math.ceil(t*120)),i=t/n,r=this.needsApply;this.needsApply=!1;for(let o=0;o<this.anchors.length;o++){let a=this.anchors[o],c=a.hip?this.settings.hips:this.settings.chest;a.point.copy(a.local).applyMatrix4(a.bone.matrixWorld),a.ready||(a.previous.copy(a.point),a.velocity.set(0,0,0),a.ready=!0);let l=a.prior.copy(a.point).sub(a.previous).multiplyScalar(1/t),h=ri((l.x-a.velocity.x)/t,-32,32),u=ri((l.y-a.velocity.y)/t,-38,38),d=ri((l.z-a.velocity.z)/t,-32,32),f=1-Math.exp(-20*t);a.acceleration.x+=(h-a.acceleration.x)*f,a.acceleration.y+=(u-a.acceleration.y)*f,a.acceleration.z+=(d-a.acceleration.z)*f,a.previous.copy(a.point),a.velocity.copy(l);let g=(a.hip?22:18)+ri(this.settings.firmness,0,1)*16,x=2*g*(.3+.6*ri(this.settings.damping,0,1)+(a.hip?.04:0)),m=g*g,p=-a.acceleration.x*(a.hip?48e-5:5e-4)*c,b=-a.acceleration.y*(a.hip?67e-5:86e-5)*c,w=-a.acceleration.z*(a.hip?4e-4:47e-5)*c,y=(a.hip?.019:.024)*c;for(let M=0;M<n;M++)a.speed.x+=(m*(p-a.position.x)-x*a.speed.x)*i,a.speed.y+=(m*(b-a.position.y)-x*a.speed.y)*i,a.speed.z+=(m*(w-a.position.z)-x*a.speed.z)*i,a.position.x=ri(a.position.x+a.speed.x*i,-y,y),a.position.y=ri(a.position.y+a.speed.y*i,-y,y),a.position.z=ri(a.position.z+a.speed.z*i,-y,y);let A=this.offsets[o];A.copy(a.position),(c===0||A.lengthSq()<1e-10)&&A.set(0,0,0),(A.distanceToSquared(this.lastOffsets[o])>64e-10||!A.lengthSq()&&this.lastOffsets[o].lengthSq()>0)&&(r=!0);let E=this.clothOffsets[o],C=ri(this.settings.cloth,0,1.6),P=1-Math.exp(-(a.hip?14:18)*t);E.set(E.x+(A.x*C-E.x)*P,E.y+(A.y*C-E.y)*P,E.z+(A.z*C-E.z)*P),(c===0||C===0||E.lengthSq()<1e-10)&&E.set(0,0,0),(E.distanceToSquared(this.lastClothOffsets[o])>64e-10||!E.lengthSq()&&this.lastClothOffsets[o].lengthSq()>0)&&(r=!0)}if(r){for(let o of this.patches){let a=o.attribute.array;for(let c=0;c<o.index.length;c++){let l=o.index[c],h=c*3,u=(o.cloth?this.clothOffsets:this.offsets)[o.area[c]],d=o.weight[c];a[l]=o.base[h]+u.x*d,a[l+1]=o.base[h+1]+u.y*d,a[l+2]=o.base[h+2]+u.z*d}o.fullUpdate?(o.attribute.clearUpdateRanges(),o.fullUpdate=!1):(o.attribute.clearUpdateRanges(),o.attribute.addUpdateRange(o.first,o.last-o.first)),o.attribute.needsUpdate=!0}this.offsets.forEach((o,a)=>this.lastOffsets[a].copy(o)),this.clothOffsets.forEach((o,a)=>this.lastClothOffsets[a].copy(o))}}diagnostics(){return{vertices:this.patches.reduce((e,t)=>e+t.index.length,0),regions:this.offsets.map(e=>e.toArray()),cloth:this.clothOffsets.map(e=>e.toArray()),parts:this.patches.map(e=>e.index.length)}}}});var Eu,Ru,Cu,Iu,Pu,Lu,Du,Nu,mm,ra,Au,gm,xc,_c=Ct(()=>{Eu=[[1.253,1.326,1630,1634,1637,1617,1623,1629],[1.161,1.227,1633,1634,1642,1626,1620,1625],[.947,1.161,1657,1645,1633,1629,1629,1626],[.866,.99,1622,1642,1656,1620,1629,1630],[.797,.866,1649,1642,1650,1633,1631,1638],[.582,.705,1642,1630,1625,1618,1613,1604],[.427,.571,1617,1618,1634,1604,1610,1612],[.32,.407,1613,1613,1620,1604,1604,1607],[.243,.283,1621,1618,1617,1602,1594,1590],[.038,.221,1604,1607,1617,1593,1598,1590],[-.019,.026,1610,1605,1604,1589,1593,1593],[-.247,-.103,1612,1605,1607,1593,1597,1594],[-.341,-.285,1613,1618,1622,1596,1602,1609],[-.548,-.349,1633,1614,1612,1609,1605,1596],[-.725,-.587,1644,1638,1630,1625,1621,1617],[-1.326,-1.253,1637,1634,1630,1629,1623,1617],[-1.227,-1.161,1642,1634,1633,1625,1620,1626],[-1.161,-.947,1633,1645,1657,1626,1629,1629],[-.99,-.866,1656,1642,1622,1630,1629,1620]],Ru=[[1.027,1.1,1550,1566,1572,1540,1548,1562],[.829,1.006,1545,1549,1558,1538,1541,1550],[.688,.733,1558,1554,1546,1524,1520,1522],[.586,.685,1533,1534,1545,1518,1525,1524],[.428,.457,1530,1536,1530,1514,1510,1516],[.358,.422,1512,1518,1526,1508,1514,1514],[-.33,-.296,1524,1528,1522,1511,1506,1512],[-.443,-.414,1525,1530,1525,1512,1508,1514],[-.667,-.516,1542,1529,1525,1522,1518,1514],[-.694,-.668,1538,1542,1538,1525,1520,1525],[-1.1,-1.027,1572,1566,1550,1562,1548,1540],[-1.006,-.829,1558,1549,1545,1550,1541,1538]],Cu=[[1.252,1.7,1327,1316,1312,1303,1303,1297],[.983,1.251,1312,1307,1303,1292,1297,1288],[.617,.865,1290,1293,1314,1268,1281,1277],[.296,.382,1297,1290,1277,1240,1246,1259],[.051,.244,1261,1263,1279,1241,1252,1242],[-.175,.051,1269,1257,1258,1242,1234,1244],[-.277,-.216,1272,1281,1288,1250,1237,1247],[-.68,-.496,1294,1279,1285,1271,1268,1253],[-.772,-.703,1281,1299,1310,1266,1268,1274],[-1.164,-.984,1307,1299,1310,1290,1270,1288],[-1.462,-1.157,1277,1303,1321,1272,1285,1292]],Iu=[[-.28,-.16,1633,1629,1630,1607,1614,1607],[-.128,.048,1631,1625,1626,1605,1611,1609],[.056,.176,1626,1627,1633,1611,1612,1604],[.28,.433,1629,1629,1638,1625,1613,1610],[.384,.505,1644,1633,1625,1634,1625,1617],[-.593,-.4,1625,1636,1634,1618,1621,1611],[-.417,-.368,1625,1625,1627,1616,1618,1621]],Pu=[[-.9,.15,1648,1636,1634,1632,1625,1612],[.15,.9,1638,1638,1650,1624,1628,1626]],Lu=[[1.22,1617,1.138,1554,.0255],[.757,1593,.633,1484,.0255],[.978,1524,1.384,1426,.0195],[.467,1586,.512,1496,.0246],[.268,1586,.269,1524,.0205],[-.282,1604,-.37,1490,.0295],[.781,1538,1.125,1426,.0492],[.533,1470,.788,1358,.0246],[-.672,1406,-.857,1314,.0246],[-.4,1458,-.475,1382,.0131],[.466,1382,.508,1298,.0213],[-.426,1334,-.399,1242,.0164],[-.272,1233,-.32,1165,.024],[.201,1202,.204,1117,.0262],[.349,1241,.392,1165,.0225],[-1.088,1255,-1.062,1140,.03],[-.515,1255,-.478,1184,.015],[.685,1255,.561,1140,.018],[-.565,1622,-.858,1426,.0738],[-1.22,1617,-1.138,1554,.0255],[-.978,1524,-1.384,1426,.0195],[.444,1665,.165,1685,.0295],[.775,1684,.603,1690,.0197],[.027,1689,-.253,1681,.0197]],Du=[[.339,1590,.406,1571,.006],[-.595,1605,-.645,1588,.007],[.052,1610,.069,1584,.006],[-.502,1609,-.579,1587,.006],[-.2,1602,-.17,1572,.006],[.17,1600,.205,1568,.006]],Nu=[[-.42,1360,-.4,1338,.1],[-.16,1372,-.14,1336,.12],[.06,1366,.1,1328,.14],[.28,1374,.3,1342,.1],[.5,1358,.52,1334,.08]],mm=s=>s.map(e=>e.toFixed(4)).join(", "),ra=s=>s.map(e=>`pale = max(pale, patch(p, w, ${mm(e)}));`).join(`
        `),Au=(s,e="dark")=>s.map(t=>`${e} = max(${e}, wedge(p, w, ${mm(t)}));`).join(`
        `),gm=`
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
        ${Au(Lu)}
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
        ${ra(Eu)}
        } else if (p.y > 1490.0) {
        ${ra(Ru)}
        pale *= 0.50;
        } else if (p.y > 1225.0 && p.y < 1335.0) {
        ${ra(Cu)}
        pale *= 0.45;
        }
        pale *= 1.0 - 0.8 * dark;
    } else if (part == 1.0) {
        ${Au(Du)}
        edge *= step(abs(p.x), 0.72);
        // The locks shade it along their edge.
        dark = max(dark, 1.1 * within(abs(p.x), 0.145 + 0.0676 * sqrt(max(0.0, 1671.0 - y)) + 0.012 * max(0.0, y - 1671.0), 0.192 + 0.025 * smoothstep(1620.0, 1650.0, y) + 0.0591 * sqrt(max(0.0, 1675.0 - y)), w.x));
        // Each strand has a darker flank beside the one that lies over it.
        dark = max(dark, 0.8 * smoothstep(0.0, 0.04, own) * within((1.0 - c * sign(p.x)) * wide, -1.0, 3.0 * smoothstep(-0.02, 0.25, own) * smoothstep(1.0, 0.4, own), fine));
        p.y -= slide;
        ${ra(Iu)}
        pale *= 1.0 - dark;
    } else if (part == 2.0 && p.x < 1.5) {
        // At the crown it is one with the rest: only a short curved stroke shows where it begins.
        float root = within(y, 1683.0, 1697.0, w.y) * smoothstep(1682.0, 1689.0, y);
        edge = c < 0.0 ? within(inside, -1.0, 1.0, fine) * smoothstep(0.02, 0.05, own) : within(inside, -1.0, 1.0, fine) * max(root, smoothstep(0.10, 0.17, own));
        p.x = c;
        dark = max(dark, 0.8 * step(0.0, c) * smoothstep(1505.0, 1495.0, y) * within(inside, -1.0, 2.6 * smoothstep(1500.0, 1420.0, y) * smoothstep(1240.0, 1300.0, y), fine));
        float lit = 0.0;
        ${Au(Nu,"lit")}
        pale = 0.75 * lit;
        p.y -= slide;
        ${ra(Pu)}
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
`,xc=`
    float held = floor(color.a), near = max(0.0, uSide * (mod(held, 2.0) * 2.0 - 1.0)), moved = floor(held * 0.5);
    vPaint.a = color.a - held;
    // Seen from behind, the locks come straight toward the eye instead, which sees nothing of it: sideways, they would stand off her cheek there. Only their
    // roots stay over the edge of the fringe.
    float grown = length(uAhead), lock = step(2.0, mod(floor(uv.x / 10.0), 5.0)) * smoothstep(1.645, 1.570, uv.y);
    vec3 eye = normalize(cameraPosition - at.xyz) * grown, outward = mix(cross(vec3(0.0, 1.0, 0.0), uAhead) * sign(uSide), eye, lock * smoothstep(0.0, -0.22, dot(eye, uAhead) / (grown * grown)));
    at.xyz += near * (outward * floor(moved / 512.0) - uAhead * mod(moved, 512.0) / 8.0);
`});function oa(s,e,t,n,i){let r=0;for(let o of t){let[a,c,l,h,u,d,f,g]=o;if(s<a-n||s>c+n)continue;let x=Zt((s-a)/(c-a))*2-1,m=Math.pow(Math.abs(x),1.8),p=ct(h,x<0?l:u,m)+5*xm(s),b=ct(f,x<0?d:g,m)-5*xm(s+.31);r=Math.max(r,An(s,a,c,n)*An(e,b,p,i))}return r}function Uu(s,e,t,n){let i=0;for(let[r,o,a,c,l]of t){let h=(e-o)/(c-o);if(h<=0||h>=1)continue;let u=ct(r,a,h),d=2*h*(1-h)*l;i=Math.max(i,An(s,u-d,u+d,n))}return i}function y1(){if(!yc){yc=[],Ou=[];for(let s=0;s<3;s++){let e=new Float32Array(Wi*Fu),t=new Float32Array(e.length),n=s===0?1.85:s===1?.8:1;for(let i=0;i<Fu;i++){let r=1020+i;for(let o=0;o<Wi;o++){let a=(o/(Wi-1)*2-1)*n,c=2*n/(Wi-1)*1.5,l=1.8,h=0,u=0;if(s===0){h=r>1580?oa(a,r,Eu,c,l):r>1490?.5*oa(a,r,Ru,c,l):r>1225&&r<1335?.45*oa(a,r,Cu,c,l):0,u=Uu(a,r,Lu,c);let d=1436+(a>.007?(a-.007)*309.9:(.007-a)*225.8)-26*Math.max(0,.25-Math.abs(a-.007))*Math.abs(a-.007)*16,f=r>1450?ct(.229,.252,Zt((r-1450)/50.5)):r>1393.9?ct(.172,.229,(r-1393.9)/56.1):r>1365.9?ct(.106,.172,(r-1365.9)/28):ct(0,.106,Zt((r-1309.8)/56.1)),g=r>1450?ct(-.264,-.275,Zt((r-1450)/40.1)):r>1418?ct(-.253,-.264,(r-1418)/32):r>1385.9?ct(-.205,-.253,(r-1385.9)/32.1):ct(-.059,-.205,Zt((r-1333.9)/52));u=Math.max(u,An(a,g,f,c)*An(r,1310,d,l)*Ye(1372,1418,r+60*Math.abs(a))*1.12)}else s===1?(h=oa(a,r,Iu,c,l),u=Uu(a,r,Du,c),u=Math.max(u,1.1*An(Math.abs(a),.145+.0676*Math.sqrt(Math.max(0,1671-r))+.012*Math.max(0,r-1671),.192+.025*Ye(1620,1650,r)+.0591*Math.sqrt(Math.max(0,1675-r)),c))):h=Math.max(oa(a,r,Pu,c,l),.75*Uu(a,r,Nu,c));e[i*Wi+o]=h,t[i*Wi+o]=u}}yc.push(e),Ou.push(t)}}}function ym(){y1()}function _m(s,e,t,n){let i=e===0?1.85:e===1?.8:1;return s[Zt(Math.round(n-1020),0,Fu-1)*Wi+Zt(Math.round((t/i+1)*.5*(Wi-1)),0,Wi-1)]}function vm(s,e,t,n,i,r,o,a,c){let l=Math.floor(e/10),h=e-l*10-5,u=t*1e3,d=n*50,f=i*2e3,g=r*50,x=(1-Math.abs(d))*f,m=An(x,-1,.95*Ye(0,.15,g),Math.max(.75,f*.035))*Ye(0,.04,g),p=0,b=0,w=0,y=.0385,A=.049,E=ct(.118,.1215,Ye(1520,1260,u)),C=.005,P=.006,M=.016;if(l<3&&(l!==2||h<1.5)){let B=l===2?d:h;if(p=_m(yc[l],l,B,u-c),b=_m(Ou[l],l,B,u),l===0){let $=1-Math.pow(Zt((g+.2)/1.02),4.5);b=Math.max(b,.92*An(Math.abs(d-.16*Math.sign(h)*(Math.abs(h)>=.1?1:0)*Ye(-.2,.3,g))*f,$*f,1e4,Math.max(.75,f*.035))),p*=1-.8*b}l===1&&(m*=Math.abs(h)<=.72?1:0,b=Math.max(b,.8*Ye(0,.04,g)*An((1-d*Math.sign(h))*f,-1,3*Ye(-.02,.25,g)*Ye(1,.4,g),Math.max(.75,f*.035))),p*=1-Zt(b)),l===2&&(m=d<0?An(x,-1,1,.9)*Ye(.02,.05,g):An(x,-1,1,.9)*Math.max(An(u,1683,1697,2)*Ye(1682,1689,u),Ye(.1,.17,g)),b=Math.max(b,.8*(d>=0?1:0)*Ye(1505,1495,u)*An(x,-1,2.6*Ye(1500,1420,u)*Ye(1240,1300,u),.9)),p*=1-Zt(b))}else if([3,6,8].includes(l))y=.0205*.85,A=.0275*.85,E=.074*.85,m=0;else if(l>3.5&&!(l===7&&h>1.5)){let B=Ye(1440,1490,u),$=l===7?Ye(1452,1470,u):Ye(1510,1535,u);y=ct(ct(.05,.03,B),.0205,$),A=ct(ct(.123,.061,B),.0275,$),E=ct(ct(.47,.205,B),.074,$);let H=h*6,j=Math.floor(H),q=vc(Math.sin(j*57.3)*311.7);w=.85*An(vc(H),.5,.5+.055*Ye(0,40,u-1100-160*q)*(q>=.45?1:0),.018),C=.01,P=.022,M=.085}let S=Zt(Math.max(m,w)),L=Zt(b),k=Zt(p);y=ct(ct(ct(y,.0205,L),.088,k),C,S),A=ct(ct(ct(A,.0275,L),.105,k),P,S),E=ct(ct(ct(E,.074,L),.23,k),M,S);let G=Ye(.6,.8,1-a);s[0]=y*(.94+.06*o)-.006*G,s[1]=A*(.94+.06*o)-.007*G,s[2]=E*(.94+.06*o)-.01*G}function bm(s,e,t,n,i,r,o){let a=Math.floor(e+.5),c=(e-a)*1e3,l=t*1e3,h=Math.abs(c);if(e<-.5){s[0]=n,s[1]=i,s[2]=r;return}let u=(d,f,g,x,m,p,b)=>{let w=m-d,y=p-f,A=Zt(((c-d)*w+(l-f)*y)/(w*w+y*y)),E=g-(d+m)/2,C=x-(f+p)/2,P=(E*w+C*y)/(w*w+y*y),M=Math.hypot(c-d-w*A-(E-w*P)*4*A*(1-A),l-f-y*A-(C-y*P)*4*A*(1-A));return Zt(.5+(b*.5*Math.sqrt(4*A*(1-A))-M)/1.7)};if(a<2){let d=1375+5*Ye(0,12,h)+7*Ye(10,26,h)+5*Ye(24,66,h),f=1252+8*Math.exp(-Math.pow((h-45)/26,2))-10*Ye(70,98,h),g=Math.max(Ye(d-2,d+2,l),Ye(f+2,f-2,l));a===0&&(g=Math.max(g,.7*Ye(0,2,Math.min(1321.5-l,l-1310-.55*h)),.7*u(-38,1264.5,-2,1262.2,32,1262,6)));let x=a===0?Math.max(u(0,1224,20,1214.5,43,1209,1.5),u(-104,1224,-6,1200,106,1226,1.7)):0,m=ct(.45,1.07,o*(1-Zt(g)))*(1-.72*x);s[0]=n*m,s[1]=i*m,s[2]=r*m*1.025;return}if(a===2&&h<150){let d=0,f=0;l<1200&&h<130&&(d=.42*u(-1.2,1087,-1.4,1074,-1.2,1063,4.6),f=u(-1.2,1088.5,1.3,1074,-1.4,1061.5,1.7),d=Math.max(d,.2*Ye(1167,1161,l)*Ye(1151,1163,l)),d=Math.max(d,.14*Ye(3,0,Math.abs(c+1+.8*Math.sin(l*.05)))*Ye(1134,1158,l))),s[0]=ct(n*(1-.08*d),.12,f*.9),s[1]=ct(i*(1-.4*d),.04,f*.9),s[2]=ct(r*(1-.45*d),.034,f*.9);return}s[0]=n,s[1]=i,s[2]=r}var Zt,Ye,ct,An,vc,xm,Wi,Fu,yc,Ou,Mm=Ct(()=>{_c();Zt=(s,e=0,t=1)=>Math.max(e,Math.min(t,s)),Ye=(s,e,t)=>{let n=Zt((t-s)/(e-s));return n*n*(3-2*n)},ct=(s,e,t)=>s+(e-s)*t,An=(s,e,t,n)=>Zt((Math.min(s+n/2,t)-Math.max(s-n/2,e))/n),vc=s=>s-Math.floor(s),xm=s=>{let e=s*14+.4*Math.sin(s*37),t=vc(Math.sin(Math.floor(e)*91.7)*437.5);return t*t*Math.max(0,1-Math.abs(vc(e)-.5)*3.4)};Wi=400,Fu=680});function Sm(s,e){let t=new Image;t.onload=()=>{let n=document.createElement("canvas");n.width=t.naturalWidth,n.height=t.naturalHeight;let i=n.getContext("2d",{willReadFrequently:!0});i.drawImage(t,0,0),e({data:i.getImageData(0,0,n.width,n.height).data,w:n.width,h:n.height})},t.src=globalThis.__PILOT_ASSETS?.[s]||s}var bc,v1,b1,Bu,ku,je,Js,cs,zu,Mc,wm=Ct(()=>{cn();Mm();bc=(s,e,t)=>Math.max(e,Math.min(t,s)),v1=s=>Math.round(255*bc(s<=.0031308?12.92*s:1.055*Math.pow(s,1/2.4)-.055,0,1)),b1=Array.from({length:2049},(s,e)=>v1(e/2048)),Bu=s=>b1[bc(Math.round(s*2048),0,2048)],ku=Array.from({length:256},(s,e)=>{let t=e/255;return t<=.04045?t/12.92:Math.pow((t+.055)/1.055,2.4)}),je=(s,e,t)=>s+(e-s)*t;Js=s=>(s+80)*3.2,cs=s=>(1540-s)*3.2,zu=class{canvas=document.createElement("canvas");ctx;pixels;last="";constructor(){this.canvas.width=512,this.canvas.height=400,this.ctx=this.canvas.getContext("2d",{willReadFrequently:!0}),this.pixels=new Uint8ClampedArray(512*400*4)}update(e){let t=e.uniforms.uClosed.value,n=e.mood,i=e.uniforms.uSlant.value,r=e.uniforms.uSide.value,o=[Math.round(t*18),Math.round(n*8),Math.round(i.x*4),Math.round(i.y*4),Math.round(r*5)].join(":");if(o===this.last)return;this.last=o;let a=this.ctx,c=e.uniforms.uCurve.value;a.clearRect(0,0,512,400);let l=(h,u,d,f=0,g=0,x=!1)=>{a.beginPath();for(let m=0;m<u;m++){let p=c[h+m],b=Js(d*(p.x+f)),w=cs(p.y+g);m===0?a.moveTo(b,w):a.lineTo(b,w)}x&&a.closePath()};for(let h of[-1,1]){if(l(0,32,h,36.8,1489.2,!0),t<.92){a.save(),a.clip(),a.fillStyle="#fbfdff",a.fillRect(0,0,512,400),a.fillStyle="#b9b8c8",a.fillRect(0,0,512,cs(1490.6+4.4*Math.max(0,h*r)));let u=Js(h*36.8+i.x*3.3),d=cs(1490.6+i.y*1.6),f=10.4*3.2*(1-.37*Math.abs(r)),g=13.1*3.2;a.beginPath(),a.ellipse(u,d,f,g,0,0,Math.PI*2);let x=a.createLinearGradient(u,d-g,u,d+g);x.addColorStop(0,"#303f8c"),x.addColorStop(.44,"#43549f"),x.addColorStop(.48,"#628fe2"),x.addColorStop(.66,"#628fe2"),x.addColorStop(.7,"#8cc6f5"),x.addColorStop(1,"#b4e2fd"),a.fillStyle=x,a.fill(),a.lineWidth=3,a.strokeStyle="#1f2c59",a.stroke(),a.fillStyle="#1a1f3c",a.beginPath(),a.ellipse(u,d+6.4,2.8*3.2,3.6*3.2,0,0,Math.PI*2),a.fill(),a.fillStyle="#c2ebff";for(let m of[-1,1])a.beginPath(),a.ellipse(u+m*5.3*3.2,d+18,5.4,3.2,0,0,Math.PI*2),a.fill();a.fillStyle="#fff",a.beginPath(),a.ellipse(u-6.3*3.2+i.x*6,d-2.2*3.2-i.y*6,7.2,5.9,0,0,Math.PI*2),a.fill(),a.fillStyle="#e8f6ff",a.beginPath(),a.ellipse(u+5.6*3.2,d+5.2*3.2,3.6,3.6,0,0,Math.PI*2),a.fill(),a.restore(),l(16,16,h,36.8,1489.2),a.strokeStyle="#7d5254",a.lineWidth=2.6,a.stroke()}l(32,43,h,36.8,1489.2,!0),a.fillStyle="#251b24",a.fill();for(let u=0;u<3;u++)l(75+u*5,5,h,36.8,1489.2),a.lineWidth=3.5,a.strokeStyle="#221921",a.lineCap="round",a.stroke();if(t<.8){a.strokeStyle="#2c1d1b",a.lineWidth=2.7;for(let[u,d,f,g]of[[8.8,-10.8,10,-12.5],[11.7,-9.4,13.5,-10.8],[14.7,-6.9,16.3,-7.9]])a.beginPath(),a.moveTo(Js(h*(36.8+u)),cs(1489.2+d)),a.lineTo(Js(h*(36.8+f)),cs(1489.2+g)),a.stroke();l(90,8,h,36.8,1489.2),a.strokeStyle="#5d413a",a.lineWidth=2.1,a.stroke()}l(98,12,h),a.lineWidth=5,a.strokeStyle="#322127",a.lineCap="round",a.stroke(),l(110,8,h),a.lineWidth=2.8,a.strokeStyle="#825854",a.lineCap="round",a.stroke()}l(118,8,1,0,0,!0),a.fillStyle="#efbfb8",a.fill(),a.beginPath(),a.moveTo(Js(-1.4),cs(1457.7)),a.lineTo(Js(-.2),cs(1455)),a.strokeStyle="#9b6863",a.lineWidth=2.4,a.stroke(),this.pixels=a.getImageData(0,0,512,400).data}},Mc=class{constructor(e,t=!1,n=!1){this.lite=t;this.ultra=n;ym(),this.canvas.setAttribute("aria-label","\uC18C\uD504\uD2B8\uC6E8\uC5B4 3D \uCE90\uB9AD\uD130 \uBDF0\uC5B4"),this.canvas.tabIndex=0,e.appendChild(this.canvas),this.ctx=this.canvas.getContext("2d",{alpha:!0}),Sm(this.ultra?"assets/textures/coat-mobile.png":"assets/textures/coat.png",i=>this.coat=i),Sm(this.ultra?"assets/textures/legs-mobile.png":"assets/textures/legs.png",i=>this.legs=i)}lite;ultra;canvas=document.createElement("canvas");ctx;w=0;h=0;faceArt=new zu;coat;legs;meshes=[];frame=0;last=0;pixel;depth;surface;post;setSize(e,t){let n=this.ultra?Math.min(.9,500/e,500/t,Math.sqrt(15e4/(e*t))):this.lite?Math.min(1,620/e,620/t):Math.min(1.25,900/e,820/t);this.w=Math.round(e*n),this.h=Math.round(t*n),this.canvas.width=this.w,this.canvas.height=this.h,this.pixel=this.ctx.createImageData(this.w,this.h),this.depth=new Float32Array(this.w*this.h),this.surface=new Uint8Array(this.w*this.h),this.post=new Uint8ClampedArray(this.pixel.data.length)}setModel(e){this.meshes=[],e.traverse(t=>{if(!(t instanceof Mn)||t.name.includes("outline"))return;let n=t.geometry.attributes,i=n.position.count;this.meshes.push({mesh:t,p:n.position.array,n:n.normal.array,uv:n.uv.array,col:n.color.array,weights:n.skinWeight.array,joints:n.skinIndex.array,indices:t.geometry.index.array,xyq:new Float32Array(i*3),rgb:new Float32Array(i*3),light:new Float32Array(i*3),kind:t.name==="Face"?1:t.name==="Hair"?2:t.name==="Coat"?3:t.name==="Legs"?4:0,id:this.meshes.length+1,world:new Float32Array(t.skeleton.bones.length*16)})})}render(e,t,n,i){if(!this.w||i-this.last<(this.ultra?29:this.lite?45:65))return;this.last=i;let{w:r,h:o,depth:a,surface:c,pixel:l}=this,h=l.data;h.fill(0),a.fill(-1/0),c.fill(0),this.faceArt.update(t);let u=new qe().multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d=new qe,f=new qe,g=n==="sunset"?[1,.89,.95]:n==="day"?[1,1,1]:[.93,.96,1.03],x=e.position,m=t.uniforms.uAhead.value,p=t.uniforms.uMiddle.value,b=t.uniforms.uSide.value,w=m.lengthSq(),y=Math.sqrt(w),A=u.elements,E=[0,0,0];for(let B of this.meshes){let $=B.mesh;if(!$.visible)continue;let H=$.skeleton;f.multiplyMatrices($.matrixWorld,$.bindMatrixInverse);for(let ee=0;ee<H.bones.length;ee++)d.copy(f).multiply(H.bones[ee].matrixWorld).multiply(H.boneInverses[ee]).multiply($.bindMatrix),B.world.set(d.elements,ee*16);let{p:j,n:q,uv:le,col:pe,weights:Le,joints:X,xyq:ne,rgb:de,world:fe,kind:O}=B,z=B.light;for(let ee=0,Ie=0,R=0;ee<j.length;ee+=3,Ie+=4,R+=2){let He=0,De=0,Ee=0,_e=0,Pe=0,ue=0,Me=0,Fe=0,Ge=0,T=j[ee],_=j[ee+1],U=j[ee+2],K=q[ee],J=q[ee+1],Y=q[ee+2];for(let gt=0;gt<4;gt++){let rt=Le[Ie+gt];if(rt<1e-4)continue;let $e=X[Ie+gt]*16;Me+=rt*(fe[$e]*T+fe[$e+4]*_+fe[$e+8]*U+fe[$e+12]),Fe+=rt*(fe[$e+1]*T+fe[$e+5]*_+fe[$e+9]*U+fe[$e+13]),Ge+=rt*(fe[$e+2]*T+fe[$e+6]*_+fe[$e+10]*U+fe[$e+14]),_e+=rt*(fe[$e]*K+fe[$e+4]*J+fe[$e+8]*Y),Pe+=rt*(fe[$e+1]*K+fe[$e+5]*J+fe[$e+9]*Y),ue+=rt*(fe[$e+2]*K+fe[$e+6]*J+fe[$e+10]*Y)}if(O===1&&b!==0&&w>0){let gt=le[R],rt=le[R+1];if(rt>=1424&&rt<=1590&&Math.abs(gt)<=90){let $e=gt*Math.sign(b),vt=Math.abs(b)*($e<0?Ye(.86,1,Math.abs(b)):1);$e=Math.abs($e);let bt=$e-19.4,ht=$e-14,Dt=70.8-(bt<0?1.6*bt:.356*bt+.0089*bt*bt),Ft=68.7-(ht<0?.98*ht:.45*ht+.008*ht*ht)+2*Math.max(0,6-$e),At=je(Ft,Dt,Ye(1438,1462,rt))+1.1*Math.max(0,rt-1516),xn=((Me-p.x)*m.x+(Fe-p.y)*m.y+(Ge-p.z)*m.z)/w-6,rn=vt*Math.max(0,xn-At)*Ye(1424,1431,rt);Me-=m.x*rn,Fe-=m.y*rn,Ge-=m.z*rn}}else if(O===2&&w>0){let gt=Math.floor(pe[Ie+3]),rt=Math.max(0,b*(gt%2*2-1)),$e=Math.floor(gt*.5);if(rt){let vt=Math.hypot(x.x-Me,x.y-Fe,x.z-Ge)||1,bt=(x.x-Me)/vt*y,ht=(x.y-Fe)/vt*y,Dt=(x.z-Ge)/vt*y,Ft=(Math.floor(le[R]/10)%5>=2?1:0)*Ye(1.645,1.57,le[R+1]),At=Ft*Ye(0,-.22,(bt*m.x+ht*m.y+Dt*m.z)/w),xn=Math.floor($e/512),rn=$e%512/8,En=Math.sign(b);Me+=rt*(je(m.z*En,bt,At)*xn-m.x*rn),Fe+=rt*(ht*At*xn-m.y*rn),Ge+=rt*(je(-m.x*En,Dt,At)*xn-m.z*rn)}}He=A[0]*Me+A[4]*Fe+A[8]*Ge+A[12],De=A[1]*Me+A[5]*Fe+A[9]*Ge+A[13],Ee=A[3]*Me+A[7]*Fe+A[11]*Ge+A[15];let Se=1/Ee;ne[ee]=(He*Se*.5+.5)*r,ne[ee+1]=(.5-De*Se*.5)*o,ne[ee+2]=Se;let oe=Math.hypot(_e,Pe,ue)||1;_e/=oe,Pe/=oe,ue/=oe;let Te=x.x-Me,we=x.y-Fe,te=x.z-Ge,me=Math.hypot(Te,we,te)||1,Ne=Te/me,be=we/me,ge=te/me,ke=Math.max(0,_e*Ne+Pe*be+ue*ge),D=(.34*_e+.86*Pe+.46*ue)/1.031,Q=pe[Ie],ae=pe[Ie+1],xe=pe[Ie+2],ie=pe[Ie+3],Z=bc(ie,0,.999)*4,Ae=Math.floor(Z),ze=Z-Ae,lt=Ae===0,Ze=Ae===1,nn=Ae===2,$t=D*.5+.5+(ze-.5)*(Ze?.45:.9),ui=Ye(.5,.08,ze),Tt=Ye(Ze?.495:.47,Ze?.525:.57,$t)*(1-(Ze?.75:0)*ui);lt&&ze>=.76&&(Tt=Math.max(Tt,.92));let sn=Ye(.3,.1,.2126*Q+.7152*ae+.0722*xe),Ci=Ye(.6,.8,1-ke);if(z[ee]=Tt,z[ee+1]=ke,z[ee+2]=bc(be,-.6,.8)*16,O===1){let gt=Ye(.79,.77,ze);Q=Q*1.24*je(1,.8,gt),ae=ae*1.22*je(.985,.65,gt),xe=xe*1.24*je(.97,.65,gt)}else if(O!==2)if(O===3){let gt=Math.hypot(Ne,.3,ge)||1,rt=.34*.8+Ne/gt,$e=.86*.8+.3/gt,vt=.46*.8+ge/gt,bt=Math.hypot(rt,$e,vt)||1,ht=Ye(.605,.63,(_e*rt+Pe*$e+ue*vt)/bt*.5+.5);(le[R+1]<-2||le[R]>=.507&&le[R+1]>=.187&&le[R+1]<=.3047)&&(ht=0),z[ee]=ht,Q*=je(.655,1,ht),ae*=je(.662,.985,ht),xe*=je(.75,.97,ht)}else{let gt=Ze?je(.64,.5,sn):nn?.52:.93,rt=Ze?je(.62,.5,sn):nn?.52:.76,$e=Ze?je(.78,.62,sn):nn?.64:.73;(O!==0||Math.floor(le[R]+.5)>=2||le[R]<-.5)&&(Q*=je(gt,1,Tt),ae*=je(rt,.985,Tt),xe*=je($e,.97,Tt),lt&&(Q*=1.14,ae*=1.17,xe*=1.19)),(nn||Ze)&&(Q+=Ci*(Q*(.1+.3*Tt)+.02*sn),ae+=Ci*(ae*(.1+.3*Tt)+.024*sn),xe+=Ci*(xe*(.1+.3*Tt)+.036*sn))}de[ee]=Q,de[ee+1]=ae,de[ee+2]=xe}let se=B.indices,re=this.faceArt.pixels,ce=O===3?this.coat:O===4?this.legs:void 0;for(let ee=0;ee<se.length;ee+=3){let Ie=se[ee],R=se[ee+1],He=se[ee+2],De=Ie*3,Ee=R*3,_e=He*3,Pe=ne[De],ue=ne[De+1],Me=ne[Ee],Fe=ne[Ee+1],Ge=ne[_e],T=ne[_e+1],_=ne[De+2],U=ne[Ee+2],K=ne[_e+2];if(_<=0||U<=0||K<=0||!Number.isFinite(Pe+Me+Ge+ue+Fe+T))continue;let J=Me-Pe,Y=Fe-ue,Se=Ge-Pe,oe=T-ue,Te=J*oe-Y*Se;if(Math.abs(Te)<.025)continue;let we=Math.max(0,Math.ceil(Math.min(Pe,Me,Ge)-.5)),te=Math.min(r-1,Math.floor(Math.max(Pe,Me,Ge)-.5)),me=Math.max(0,Math.ceil(Math.min(ue,Fe,T)-.5)),Ne=Math.min(o-1,Math.floor(Math.max(ue,Fe,T)-.5));if(we>te||me>Ne)continue;let be=1/Te,ge=oe*be,ke=-Se*be,D=-Y*be,Q=J*be,ae=Ie*2,xe=R*2,ie=He*2,Z=le[ae],Ae=le[xe],ze=le[ie],lt=le[ae+1],Ze=le[xe+1],nn=le[ie+1];for(let $t=me;$t<=Ne;$t++){let ui=(we+.5-Pe)*ge+($t+.5-ue)*ke,Tt=(we+.5-Pe)*D+($t+.5-ue)*Q,sn=$t*r+we;for(let Ci=we;Ci<=te;Ci++,sn++,ui+=ge,Tt+=D){let gt=1-ui-Tt;if(gt<-.002||ui<-.002||Tt<-.002)continue;let rt=_*gt+U*ui+K*Tt;if(rt<=a[sn])continue;a[sn]=rt,c[sn]=B.id;let $e=sn*4,vt=gt*_/rt,bt=ui*U/rt,ht=Tt*K/rt,Dt=de[De]*vt+de[Ee]*bt+de[_e]*ht,Ft=de[De+1]*vt+de[Ee+1]*bt+de[_e+1]*ht,At=de[De+2]*vt+de[Ee+2]*bt+de[_e+2]*ht,xn=Z*vt+Ae*bt+ze*ht,rn=lt*vt+Ze*bt+nn*ht,En=z[De]*vt+z[Ee]*bt+z[_e]*ht;if(O===2){let v=Ie*4,N=R*4,V=He*4;vm(E,xn,rn,pe[v]*vt+pe[N]*bt+pe[V]*ht,pe[v+1]*vt+pe[N+1]*bt+pe[V+1]*ht,pe[v+2]*vt+pe[N+2]*bt+pe[V+2]*ht,En,z[De+1]*vt+z[Ee+1]*bt+z[_e+1]*ht,z[De+2]*vt+z[Ee+2]*bt+z[_e+2]*ht),[Dt,Ft,At]=E}else if(O===0)bm(E,xn,rn,Dt,Ft,At,En),[Dt,Ft,At]=E;else if(ce&&xn>=0&&xn<=1&&rn>=0&&rn<=1){let v=(Math.min(ce.h-1,Math.floor((1-rn)*ce.h))*ce.w+Math.min(ce.w-1,Math.floor(xn*ce.w)))*4;if(O===4){let N=ce.data[v+3]/255;Dt=je(Dt,ku[ce.data[v]]*je(.56,1,En),N),Ft=je(Ft,ku[ce.data[v+1]]*je(.56,.985,En),N),At=je(At,ku[ce.data[v+2]]*je(.7,.97,En),N)}else{let N=Ye(.46,.54,ce.data[v]/255),V=ce.data[v+1]/255,W=Ye(.46,.54,ce.data[v+2]/255),F=je(.82,.655,V),he=je(.838,.662,V),ve=je(.862,.75,V);Dt*=je(1,je(.9,F,En),N),Ft*=je(1,je(.9,he,En),N),At*=je(1,je(.9,ve,En),N);let Re=1-Ye(.08,.16,.2126*Dt+.7152*Ft+.0722*At);Dt=je(Dt,je(Dt*.33,.8,Re),W),Ft=je(Ft,je(Ft*.33,.81,Re),W),At=je(At,je(At*.42,.86,Re),W)}}if(Dt=Bu(Dt*g[0]),Ft=Bu(Ft*g[1]),At=Bu(At*g[2]),O===1){let v=Math.floor(Js(xn)),N=Math.floor(cs(rn));if(v>=0&&v<512&&N>=0&&N<400){let V=(N*512+v)*4,W=re[V+3]/255;Dt=je(Dt,re[V],W),Ft=je(Ft,re[V+1],W),At=je(At,re[V+2],W)}}h[$e]=Dt,h[$e+1]=Ft,h[$e+2]=At,h[$e+3]=255}}}}this.post.set(h);let C=this.post;for(let B=1;B<o-1;B++)for(let $=1;$<r-1;$++){let H=B*r+$,j=H*4;c[H]?!c[H-1]||!c[H+1]||!c[H-r]||!c[H+r]?(C[j]*=.65,C[j+1]*=.64,C[j+2]*=.7):(c[H]!==c[H+1]&&a[H]-a[H+1]>a[H]*.007||c[H]!==c[H+r]&&a[H]-a[H+r]>a[H]*.007)&&(C[j]*=.74,C[j+1]*=.74,C[j+2]*=.78):(c[H-1]||c[H+1]||c[H-r]||c[H+r])&&(C[j]=14,C[j+1]=19,C[j+2]=32,C[j+3]=175)}h.set(C),this.ctx.putImageData(l,0,0);let P=this.ctx,M=new I(0,0,0).project(e),S=new I(.71,0,0).project(e),L=(M.x*.5+.5)*r,k=(.5-M.y*.5)*o,G=Math.abs(S.x-M.x)*r*.5;P.save(),P.globalCompositeOperation="destination-over",Number.isFinite(G)&&G>1&&(P.fillStyle=n==="day"?"#667a9090":n==="sunset"?"#b27f9a45":"#365a915a",P.strokeStyle=n==="sunset"?"#ffc0c499":"#9ac7ff99",P.lineWidth=1,P.beginPath(),P.ellipse(L,k,G,Math.max(9,G*.19),0,0,Math.PI*2),P.stroke(),P.fill()),P.restore()}}});function Vu(s,e){if(e===Kh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Hr||e===na){let t=s.getIndex();if(t===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===Hr)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var Tm=Ct(()=>{cn()});function M1(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}function T1(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Oi({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Qn})),s.DefaultMaterial}function js(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Si(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function A1(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;o.push(d)}if(i){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;c.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],d=l[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function E1(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function R1(s){let e,t=s.extensions&&s.extensions[et.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Wu(t.attributes):e=s.indices+":"+Wu(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Wu(s.targets[n]);return e}function Wu(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function md(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function C1(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}function P1(s,e,t){let n=e.attributes,i=new Dn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new I(c[0],c[1],c[2]),new I(l[0],l[1],l[2])),a.normalized){let h=md(Kr[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new I,c=new I;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){let x=md(Kr[d.componentType]);c.multiplyScalar(x)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new yn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Cm(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){s.setAttribute(a,c)})}for(let o in n){let a=pd[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return nt.workingColorSpace!==jt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${nt.workingColorSpace}" not supported.`),Si(s,e),P1(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?A1(s,e.targets,t):s})}var Sc,et,Xu,qu,Yu,$u,Ku,Zu,Ju,ju,Qu,ed,td,nd,id,sd,rd,od,ad,ld,Im,aa,Am,cd,hd,ud,dd,wc,S1,fd,Vn,Kr,Em,Rm,Hu,pd,hs,w1,Gu,I1,gd,Pm=Ct(()=>{cn();Tm();Sc=class extends yi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new $u(t)}),this.register(function(t){return new Ku(t)}),this.register(function(t){return new sd(t)}),this.register(function(t){return new rd(t)}),this.register(function(t){return new od(t)}),this.register(function(t){return new Ju(t)}),this.register(function(t){return new ju(t)}),this.register(function(t){return new Qu(t)}),this.register(function(t){return new ed(t)}),this.register(function(t){return new Yu(t)}),this.register(function(t){return new td(t)}),this.register(function(t){return new Zu(t)}),this.register(function(t){return new id(t)}),this.register(function(t){return new nd(t)}),this.register(function(t){return new Xu(t)}),this.register(function(t){return new ad(t)}),this.register(function(t){return new ld(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Vi.extractUrlBase(e);o=Vi.resolveURL(l,this.path)}else o=Vi.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Ur(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Im){try{o[et.KHR_BINARY_GLTF]=new cd(e)}catch(u){i&&i(u);return}r=JSON.parse(o[et.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new gd(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case et.KHR_MATERIALS_UNLIT:o[u]=new qu;break;case et.KHR_DRACO_MESH_COMPRESSION:o[u]=new hd(r,this.dracoLoader);break;case et.KHR_TEXTURE_TRANSFORM:o[u]=new ud;break;case et.KHR_MESH_QUANTIZATION:o[u]=new dd;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};et={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Xu=class{constructor(e){this.parser=e,this.name=et.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new Ue(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],jt);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Vs(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new $o(h),l.distance=u;break;case"spot":l=new Yo(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Si(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},qu=class{constructor(){this.name=et.KHR_MATERIALS_UNLIT}getMaterialType(){return bn}extendParams(e,t,n){let i=[];e.color=new Ue(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],jt),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,It))}return Promise.all(i)}},Yu=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},$u=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Xe(a,a)}return Promise.all(r)}},Ku=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Zu=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Ju=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Ue(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],jt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,It)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},ju=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Qu=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Ue().setRGB(a[0],a[1],a[2],jt),Promise.all(r)}},ed=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},td=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Ue().setRGB(a[0],a[1],a[2],jt),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,It)),Promise.all(r)}},nd=class{constructor(e){this.parser=e,this.name=et.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},id=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},sd=class{constructor(e){this.parser=e,this.name=et.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},rd=class{constructor(e){this.parser=e,this.name=et.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},od=class{constructor(e){this.parser=e,this.name=et.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},ad=class{constructor(e){this.name=et.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=i.byteOffset||0,l=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}},ld=class{constructor(e){this.name=et.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==Vn.TRIANGLES&&l.mode!==Vn.TRIANGLE_STRIP&&l.mode!==Vn.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,f=[];for(let g of u){let x=new qe,m=new I,p=new it,b=new I(1,1,1),w=new No(g.geometry,g.material,d);for(let y=0;y<d;y++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,y),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,y),c.SCALE&&b.fromBufferAttribute(c.SCALE,y),w.setMatrixAt(y,x.compose(m,p,b));for(let y in c)if(y==="_COLOR_0"){let A=c[y];w.instanceColor=new os(A.array,A.itemSize,A.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&g.geometry.setAttribute(y,c[y]);wt.prototype.copy.call(w,g),this.parser.assignFinalMaterial(w),f.push(w)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},Im="glTF",aa=12,Am={JSON:1313821514,BIN:5130562},cd=class{constructor(e){this.name=et.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,aa),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Im)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-aa,r=new DataView(e,aa),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===Am.JSON){let l=new Uint8Array(e,aa+o,a);this.content=n.decode(l)}else if(c===Am.BIN){let l=aa+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},hd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=et.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let u=pd[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=pd[h]||h.toLowerCase();if(o[h]!==void 0){let d=n.accessors[e.attributes[h]],f=Kr[d.componentType];l[u]=f.name,c[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(let g in f.attributes){let x=f.attributes[g],m=c[g];m!==void 0&&(x.normalized=m)}u(f)},a,l,jt,d)})})}},ud=class{constructor(){this.name=et.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},dd=class{constructor(){this.name=et.KHR_MESH_QUANTIZATION}},wc=class extends Bi{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=i-t,u=(n-t)/h,d=u*u,f=d*u,g=e*l,x=g-l,m=-2*f+3*d,p=f-d,b=1-m,w=p-d+u;for(let y=0;y!==a;y++){let A=o[x+y+a],E=o[x+y+c]*h,C=o[g+y+a],P=o[g+y]*h;r[y]=b*A+w*E+m*C+p*P}return r}},S1=new it,fd=class extends wc{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return S1.fromArray(r).normalize().toArray(r),r}},Vn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Kr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Em={9728:Jt,9729:fn,9984:Ml,9985:Or,9986:Ws,9987:ni},Rm={33071:di,33648:Mr,10497:is},Hu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},pd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},hs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},w1={CUBICSPLINE:void 0,LINEAR:Ds,STEP:Ls},Gu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};I1=new qe,gd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new M1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new Bs(this.options.manager):this.textureLoader=new Ko(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ur(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return js(r,a,i),Si(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())r(h,a.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[et.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(Vi.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=Hu[i.type],a=Kr[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new Ht(l,o,c))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=Hu[i.type],l=Kr[i.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,x,m;if(f&&f!==u){let p=Math.floor(d/f),b="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,w=t.cache.get(b);w||(x=new l(a,p*f,i.count*f/h),w=new Ir(x,f/h),t.cache.add(b,w)),m=new Pr(w,c,d%f/h,g)}else a===null?x=new l(i.count*c):x=new l(a,d,i.count*c),m=new Ht(x,c,g);if(i.sparse!==void 0){let p=Hu.SCALAR,b=Kr[i.sparse.indices.componentType],w=i.sparse.indices.byteOffset||0,y=i.sparse.values.byteOffset||0,A=new b(o[1],w,i.sparse.count*p),E=new l(o[2],y,i.sparse.count*c);a!==null&&(m=new Ht(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let C=0,P=A.length;C<P;C++){let M=A[C];if(m.setX(M,E[C*c]),c>=2&&m.setY(M,E[C*c+1]),c>=3&&m.setZ(M,E[C*c+2]),c>=4&&m.setW(M,E[C*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return h.magFilter=Em[d.magFilter]||fn,h.minFilter=Em[d.minFilter]||ni,h.wrapS=Rm[d.wrapS]||is,h.wrapT=Rm[d.wrapT]||is,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Jt&&h.minFilter!==fn,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=i.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;let d=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(d),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(d,f){let g=d;t.isImageBitmapLoader===!0&&(g=function(x){let m=new Wt(x);m.needsUpdate=!0,d(m)}),t.load(Vi.resolveURL(u,r.path),g,void 0,f)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),Si(u,o),u.userData.mimeType=o.mimeType||C1(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[et.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[et.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[et.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Nr,vn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Dr,vn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Oi}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[et.KHR_MATERIALS_UNLIT]){let u=i[et.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new Ue(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],jt),a.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,It)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Tn);let h=r.alphaMode||Gu.OPAQUE;if(h===Gu.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Gu.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==bn&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Xe(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==bn&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==bn){let u=r.emissiveFactor;a.emissive=new Ue().setRGB(u[0],u[1],u[2],jt)}return r.emissiveTexture!==void 0&&o!==bn&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,It)),Promise.all(l).then(function(){let u=new o(a);return r.name&&(u.name=r.name),Si(u,r),t.associations.set(u,{materials:e}),r.extensions&&js(i,u,r),u})}createUniqueName(e){let t=mt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[et.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Cm(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],h=R1(l),u=i[h];if(u)o.push(u.promise);else{let d;l.extensions&&l.extensions[et.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=Cm(new pn,l,t),i[h]={primitive:l,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?T1(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let f=0,g=h.length;f<g;f++){let x=h[f],m=o[f],p,b=l[f];if(m.mode===Vn.TRIANGLES||m.mode===Vn.TRIANGLE_STRIP||m.mode===Vn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new Mn(x,b):new St(x,b),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Vn.TRIANGLE_STRIP?p.geometry=Vu(p.geometry,na):m.mode===Vn.TRIANGLE_FAN&&(p.geometry=Vu(p.geometry,Hr));else if(m.mode===Vn.LINES)p=new Uo(x,b);else if(m.mode===Vn.LINE_STRIP)p=new Us(x,b);else if(m.mode===Vn.LINE_LOOP)p=new Fo(x,b);else if(m.mode===Vn.POINTS)p=new Oo(x,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&E1(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Si(p,r),m.extensions&&js(i,p,m),t.assignFinalMaterial(p),u.push(p)}for(let f=0,g=u.length;f<g;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&js(i,u[0],r),u[0];let d=new Ln;r.extensions&&js(i,d,r),t.associations.set(d,{meshes:e});for(let f=0,g=u.length;f<g;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Vt(Ot.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new zs(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Si(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let u=o[l];if(u){a.push(u);let d=new qe;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Do(a,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){let f=i.channels[u],g=i.samplers[f.sampler],x=f.target,m=x.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,b=i.parameters!==void 0?i.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",b)),l.push(g),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],g=u[2],x=u[3],m=u[4],p=[];for(let w=0,y=d.length;w<y;w++){let A=d[w],E=f[w],C=g[w],P=x[w],M=m[w];if(A===void 0)continue;A.updateMatrix&&A.updateMatrix();let S=n._createAnimationTracks(A,E,C,P,M);if(S)for(let L=0;L<S.length;L++)p.push(S[L])}let b=new Os(r,void 0,p);return Si(b,i),b})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,I1)});for(let f=0,g=u.length;f<g;f++)h.add(u[f]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new rs:l.length>1?h=new Ln:l.length===1?h=l[0]:h=new wt,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Si(h,r),r.extensions&&js(n,h,r),r.matrix!==void 0){let u=new qe;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new Ln;n.name&&(r.name=i.createUniqueName(n.name)),Si(r,n),n.extensions&&js(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[d,f]of i.associations)(d instanceof vn||d instanceof Wt)&&u.set(d,f);return h.traverse(d=>{let f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,c=[];hs[r.path]===hs.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(a);let l;switch(hs[r.path]){case hs.weights:l=gi;break;case hs.rotation:l=xi;break;case hs.translation:case hs.scale:l=_i;break;default:n.itemSize===1?l=gi:l=_i;break}let h=i.interpolation!==void 0?w1[i.interpolation]:Ds,u=this._getArrayFromAccessor(n);for(let d=0,f=c.length;d<f;d++){let g=new l(c[d]+"."+hs[r.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=md(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof xi?fd:wc;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}});var la,Lm=Ct(()=>{cn();la={texture:s=>{let t=globalThis.__PILOT_QUALITY==="ultra"&&/\/(coat|legs)\.png$/.test(s)?s.replace(/\.png$/,"-mobile.png"):s,n=globalThis.__PILOT_ASSETS;return new Bs().load(n?.[t]||n?.[s]||"./"+t.replace(/^\//,""))}}});var Zr,Dm=Ct(()=>{Zr={every:0}});function wi(s,e,t){let n=Math.min(s.length-1.0001,e*(s.length-1)),i=Math.floor(n),r=n-i,o=s[i],a=s[i+1],c=i>0?s[i-1]:[2*o[0]-a[0],2*o[1]-a[1]],l=i+2<s.length?s[i+2]:[2*a[0]-o[0],2*a[1]-o[1]],h=(u,d,f,g)=>d+.5*r*(f-u+r*(2*u-5*d+4*f-g+r*(3*(d-f)+g-u)));return t.set(h(c[0],o[0],a[0],l[0]),h(c[1],o[1],a[1],l[1]))}function jr(s){return-7.6+.018*s*s}function ft(s){return"vec3("+[16,8,0].map(e=>((s>>e&255)/255).toFixed(4)).join(", ")+")"}var L1,D1,Om,N1,U1,F1,O1,Nm,B1,k1,z1,V1,H1,G1,W1,X1,q1,Xi,ca,qi,Hn,ds,us,ha,ua,_d,yd,vd,bd,Tc,Ac,Md,Sd,Bm,Jr,xd,Um,Fm,km,wd,Rc,Cc,Td,Ec,Ad=Ct(()=>{cn();Dm();L1=36.8,D1=1489.2,Om=[[-14.8,-2.2],[-14.6,0],[-13.3,2],[-10.9,3.9],[-7.8,5.6],[-4.2,7.1],[-.2,7.9],[4.3,8.1],[8.7,7.5],[13.2,6.3],[16.8,4.9],[19.7,3.5]],N1=[[19.7,3.5],[18.7,.9],[17.9,-1.8],[16.2,-4.6],[14.1,-7.1],[11.4,-9.2],[8.3,-10.6],[4.3,-11.4],[-.2,-11.8],[-4.6,-11.3],[-8.7,-9.8],[-11.8,-7.7],[-13.9,-4.9],[-14.8,-2.2]],U1=[[-17.5,-1],[-15.7,.5],[-13.6,2.2],...Om.slice(3)],F1=[[-17.5,-.8],[-15.2,1.7],[-12.9,4.1],[-10.4,6.8],[-7.3,8.9],[-3.3,10.6],[.7,11.6],[5.2,12.1],[9.6,12.1],[13.2,11.6],[16.3,10.5],[19,9.3],[22.1,7.7],[25.9,5.3]],O1=[[25.9,5.3],[23.3,3.2],[21.2,.7],[19.5,-2.1],[17.9,-4.5],[16.2,-6.1],[17.1,-3.8],[18,-1.6],[18.8,.9],[19.7,3.5]],Nm=[[[10.1,11.1],[12.8,11.6],[14.6,12.4],[16.1,13.8]],[[15.4,9.3],[17.7,9.7],[19.6,10.7],[21.4,12.4]],[[-8.4,7.2],[-11.8,5.5],[-14.6,3.8],[-17.2,2.4]]],B1=[[5.6,14.8],[1.6,14.7],[-2.9,14.2],[-6.9,13.2],[-10.4,12],[-13.4,10.4],[-15.6,8.9]],k1=[[17.9,1508.8],[21.4,1510],[25.9,1511],[30.4,1511.9],[35.7,1512.6],[41.1,1513.1],[46.4,1513.3],[51.8,1513.2],[57.1,1512.7],[60.7,1512.3]],z1=[[2,1434.2],[4,1434.5],[6.2,1434.5],[8.5,1434.2],[10.9,1433.5]],V1=[[0,1466.6],[-1.4,1465.7],[-3.2,1462.9],[-3.8,1460.7],[-2.2,1458.7],[-.7,1457.6],[.1,1458.4],[.2,1462.5]],H1=[[3.2,6.2],[.6,6.3],[-1.6,4.8],[-3.4,1.6],[-4.4,-1.8],[-4.3,-5.4],[-2.9,-8.7],[-.5,-11.3],[1.8,-12.3],[4.5,-12.9],[7.1,-14.5],[9.4,-16.5]],G1=[[10.7,-12.1],[8.5,-9.8],[5.7,-7.1],[4.3,-4.8],[4.5,-2.7],[6,-.3],[7.6,2.1],[7.4,4.9],[6.2,8.5],[4,12.2],[1.3,15.6],[-1.8,18.4]],W1=[[-1.8,18.4],[-4.5,17],[-6.8,14.3],[-8.5,10.7],[-9.3,7.1],[-9.2,3.1],[-8.5,0]],X1=[[2.7,12.5],[1.5,10.9],[-1.3,9.9],[-3.8,11],[-4.7,13]],q1=1484.8,Xi=16,ca=11,qi=5,Hn=8,ds=12,us=22,ha=Xi*2,ua=ha+Xi*2+ca,_d=ua+qi*3,yd=_d+Hn,vd=yd+ds,bd=vd+Hn,Tc=bd+Hn,Ac=Tc+us,Md=Ac+us,Sd=Md+ds,Bm=Sd+Hn;Jr=.075,xd=.1,Um=.18,Fm=2.2;km=`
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
    float soft = max(0.35, gPixel), inner = outlined(p, ${Ac}, ${us+ds}), bowl = outlined(p, ${Tc}, ${us*2}), fold = p.x + 1.3;
    c = mix(c, ${ft(15777717)}, 0.85 * smoothstep(soft, -soft, inner) * smoothstep(-8.0, 3.0, p.x));
    c = mix(c, ${ft(14855076)}, smoothstep(soft, -soft, max(inner, 9.9 + 0.18 * fold * fold - p.y)));
    c = mix(c, ${ft(14854048)}, smoothstep(soft, -soft, bowl));
    float line = min(brushed(p, ${Ac}, ${us}, vec3(0.5, 1.2, 1.0)), brushed(p, ${Tc}, ${us}, vec3(0.6, 1.2, 0.4)));
    line = min(line, min(brushed(p, ${Md}, ${ds}, vec3(1.0, 0.9, 0.1)), brushed(p, ${Sd}, ${Hn}, vec3(0.3, 0.8, 0.2))));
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
    if (at.x > 200.0) { return pow(drawEar(c, vec2(at.x - 300.0, at.y - ${q1.toFixed(1)})), vec3(2.2)) / LIFT; }
    if (uBehind >= 1.0 || half_.x > 70.0 || at.y < 1425.0 || at.y > 1522.0) { return skin; }
    // From afar a line keeps the width of a pixel, or her mouth would fade away.
    float least = pixel * 0.9;

    // Beside her nose lies a leaf of shade, on the side away from the light, with a short stroke under it. As she turns it stays on the side that is seen.
    vec2 nose = vec2((at.x - 8.0 * clamp(uSlant.x, 0.0, 0.7)) / (1.0 + 0.8 * min(0.6, abs(uSlant.x))), at.y);
    float clear = 1.0 - smoothstep(1.06, 1.19, abs(uSlant.x));
    c = mix(c, ${ft(15712184)}, 0.95 * clear * smoothstep(0.35 + 0.5 * gPixel, -0.35 - 0.5 * gPixel, outlined(nose, ${bd}, ${Hn})));
    c = mix(c, ${ft(5718330)}, 0.90 * clear * cover(lashlet(vec2(at.x - 8.0 * clamp(uSlant.x, 0.0, 0.7), at.y), vec2(-1.4, 1457.7), vec2(-0.2, 1455.0), 0.85)));
    // Her mouth fades between the two strokes.
    c = mix(c, ${ft(15316905)}, 0.45 * smoothstep(1.0, 0.0, length((half_ - vec2(0.0, 1434.0)) / vec2(5.0, 1.2))));
    float mouth = cover(brushed(half_, ${vd}, ${Hn}, max(vec3(0.5, 1.35, 0.9), vec3(least)))) * smoothstep(1.4, 4.6, half_.x) * (1.0 - smoothstep(0.85, 1.15, -side * uSlant.x));
    c = mix(c, mix(${ft(8215120)}, ${ft(4008229)}, smoothstep(3.0, 9.0, half_.x)), mouth);
    float aside = max(0.0, uSide * side), browed = 0.95 * cover(brushed(half_ - vec2(0.0, 3.2 * aside), ${yd}, ${ds}, max(vec3(0.9, 3.0, 0.2), vec3(least, least, 0.2))));
    c = mix(c, ${ft(2037783)}, browed);
    drawn = max(mouth, browed);

    vec2 p = vec2(half_.x - ${L1.toFixed(1)}, at.y - ${D1.toFixed(1)});
    if (abs(p.x) > 34.0 || p.y < -16.0 || p.y > 22.0) { return pow(c, vec3(2.2)) / mix(LIFT, LESS, drawn); }
    // The eye farther from the viewer hides its inner lashes behind the bridge of the nose, and its outer ones reach round the side of her face.
    // On the nearer eye they end sooner until the cheek is pressed back, or her temple would draw them out into a spike.
    float far = smoothstep(0.35, 0.75, -side * uSlant.x), near = smoothstep(0.10, 0.50, side * uSlant.x) * (1.0 - aside);
    vec2 reach = vec2(p.x + (0.45 * near - 0.22 * far) * max(0.0, p.x - 17.0), p.y);
    float opening = outlined(p, 0, ${Xi*2}), lash = outlined(reach, ${ha}, ${Xi*2+ca});
    lash = min(lash, min(brushed(reach, ${ua}, ${qi}, vec3(2.2, 1.4, 0.1)), brushed(reach, ${ua+qi}, ${qi}, vec3(2.8, 1.5, 0.1))));
    lash = min(lash, 1.5 * far + brushed(p, ${ua+qi*2}, ${qi}, vec3(1.8, 1.4, 0.1)));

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
    c = mix(c, ${ft(6111546)}, 0.90 * cover(brushed(p, ${_d}, ${Hn}, max(vec3(0.3, 1.15, 0.3), vec3(0.3, least, 0.3)))));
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
`,wd={value:0},Rc={value:0},Cc={value:new I},Td={value:new I},Ec=class{uniforms={uCurve:{value:[]},uSlant:{value:new Xe},uClosed:{value:0},uSide:Rc,uAhead:Cc,uMiddle:Td,uBehind:{value:0}};head;rest=new it;turn=new it;way=new I;place=new I;dot=new Xe;nextBlink=Fm;since=-1;twice=!1;open=9;clock=0;shown=0;aside=0;asleep=!1;mood=0;constructor(e,t){this.head=e,t.updateMatrixWorld(!0),e.getWorldQuaternion(this.rest).invert().multiply(t.getWorldQuaternion(this.turn));for(let i=0;i<Bm;i++)this.uniforms.uCurve.value.push(new Xe);let n=[[V1,bd,Hn],[H1,Tc,us],[G1,Ac,us],[W1,Md,ds],[X1,Sd,Hn]];for(let[i,r,o]of n)for(let a=0;a<o;a++)wi(i,a/(o-1),this.uniforms.uCurve.value[r+a]);this.close(0)}close(e){let t=this.uniforms.uCurve.value,n=this.dot,i=this.shown,r=this.aside;this.uniforms.uClosed.value=e;let o=c=>r*(2.9+(c>4?.0125:.006)*(c-4)*(c-4)),a=c=>3.4*r*Ot.smoothstep(-c,3,13);for(let c=0;c<Xi;c++){let l=c/(Xi-1);wi(Om,l,n),n.y+=o(n.x),n.x+=a(n.x),n.y+=(jr(n.x)-n.y)*e,t[c].copy(n),wi(U1,l,n),n.y+=o(n.x),n.y+=(jr(n.x)-n.y)*e,t[ha+Xi*2+ca-1-c].copy(n),wi(N1,l,n),n.y+=1.1*i*Ot.smoothstep(-n.y,2,9)+Ot.lerp(3.4*r*Ot.smoothstep(n.x,-1,13),o(n.x),Ot.smoothstep(n.y,-5,3)),n.x+=a(n.x),n.y+=(jr(n.x)-.1-n.y)*e,t[Xi+c].copy(n),wi(F1,l,n),n.y+=o(n.x),n.y+=(jr(n.x)+.3+3.2*Math.sin(Math.PI*Math.pow(l,1.25))-n.y)*e,t[ha+c].copy(n)}for(let c=0;c<ca;c++)wi(O1,c/(ca-1),n),n.y+=o(n.x),n.x+=Math.max(0,19.7-n.x)*e,n.y+=(jr(n.x)-.2-n.y)*e,t[ha+Xi+c].copy(n);for(let c=0;c<Nm.length;c++)for(let l=0;l<qi;l++)wi(Nm[c],l/(qi-1),n),n.y+=o(n.x)-(c<2?.5*l*r:0),n.y+=(jr(n.x)+(c<2?1+.5*l:1.7-.4*l)-n.y)*e,t[ua+qi*c+l].copy(n);for(let c=0;c<ds;c++)wi(k1,c/(ds-1),n),n.y-=1.2*e,t[yd+c].copy(n);for(let c=0;c<Hn;c++){let l=c/(Hn-1);wi(B1,l,n),n.y+=o(n.x)-10*e,t[_d+c].copy(n),wi(z1,l,n),n.x+=1.2*i*l,n.y+=i*(2.6*l*l-.5),t[vd+c].copy(n)}}blink(){this.since<0&&(this.since=0,this.twice=!0)}blinkNow(){this.open>1.4&&this.blink()}update(e,t){let n=this.uniforms;n.uMiddle.value.copy(this.head.getWorldPosition(this.place)),this.way.copy(e.position).sub(this.place).normalize(),this.head.getWorldQuaternion(this.turn).multiply(this.rest).invert(),this.way.applyQuaternion(this.turn);let i=Math.abs(Math.atan2(this.way.x,this.way.z))*180/Math.PI;wd.value=Ot.smoothstep(i,36,76),n.uSide.value=Math.sign(this.way.x)*Ot.smoothstep(i,18,90)*(1-Ot.smoothstep(i,116,168)),n.uBehind.value=Ot.smoothstep(i,122,132),n.uAhead.value.set(0,0,.001*this.head.getWorldScale(this.place).x).applyQuaternion(this.turn.invert());let r=Math.max(.45,this.way.z);n.uSlant.value.set(Math.max(-1.2,Math.min(1.2,this.way.x/r)),Math.max(-1,Math.min(1,this.way.y/r))),this.clock+=t,Zr.every>0&&this.clock>=Zr.every&&(this.clock-=Zr.every,this.nextBlink=Fm,this.twice=!1);let o=Math.abs(n.uSide.value),a=this.shown!==this.mood||Math.abs(this.aside-o)>.01;if(a&&(this.shown=this.mood,this.aside=o),this.asleep&&(this.since=Jr,this.twice=!0),this.since>=0){if(this.open=0,this.since+=t,this.since>Jr+xd+Um){this.since=-1;let h=.5+.5*Math.sin(this.clock*7.3);this.nextBlink=h<.18&&!this.twice?.1:1.7+2.1*h,this.twice=this.nextBlink<1}let c=this.since,l=c<0?0:c<Jr?c/Jr:c<Jr+xd?1:Math.max(0,1-(c-Jr-xd)/Um);this.close(l*l*(3-2*l))}else this.open+=t,a&&this.close(0),this.nextBlink-=t,this.nextBlink<=0&&!(Zr.every>0&&this.clock>Zr.every-.6)&&(this.since=0)}}});var zm,Vm=Ct(()=>{zm=`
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
`});var Hm,Gm=Ct(()=>{Hm=`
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
`});var Wm,Xm=Ct(()=>{Wm=`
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
`});var Ed,Ti,Rd=Ct(()=>{cn();Ed=new I(.34,.86,.46).normalize(),Ti={uKey:{value:Ed},uKeyTint:{value:new Ue().setRGB(1,.985,.97)},uAir:{value:new Ue(1,1,1)},uDusk:{value:new Ue(1,1,1)},uPixel:{value:.001}}});function qm(){return{uAura:{value:new Ue(0,0,0)},uKey:Ti.uKey,uKeyTint:Ti.uKeyTint,uAir:Ti.uAir,uDusk:Ti.uDusk}}function da(s,e,t=""){return new mn({uniforms:{...qm(),uMap:{value:e},uSide:Rc,uAhead:Cc},vertexColors:!0,vertexShader:Ym(`uniform float uSide;
uniform vec3 uAhead;`,t),fragmentShader:Zm(`uniform sampler2D uMap;
`+s)})}function Km(s){return new mn({uniforms:{...qm(),uCurve:s.uniforms.uCurve,uSlant:s.uniforms.uSlant,uClosed:s.uniforms.uClosed,uSide:s.uniforms.uSide,uAhead:s.uniforms.uAhead,uMiddle:s.uniforms.uMiddle,uBehind:s.uniforms.uBehind},vertexColors:!0,vertexShader:Ym($m,"at.xyz -= uAhead * cheek(at.xyz, uv); at.xyz = mix(at.xyz, uMiddle, tuck(at.xyz, uv));"),fragmentShader:Zm(km+`
float gDrawn;
vec3 decorate(vec3 base, float kind, out float drawn) { vec3 c = drawFace(base, vArt, drawn); gDrawn = drawn; return c; }
vec3 finish(vec3 c, vec3 base, float kind, float lit, vec3 n, vec3 v) {
    // The shade under her jaw and beside her fringe, as models/head.ts painted it into the tone, with a clear edge. Eyes and brows stay clear of it.
    float under = (0.80 - 4.0 * vPaint.a) / 0.03;
    // Flat colour: neither being lit a little less nor the rim of light may draw a faint edge across her cheek.
    c = c * (1.0 + (1.0 - lit) * vec3(0.14, 0.31, 0.34)) - base * (0.02 + 0.06 * lit) * smoothstep(0.60, 0.80, 1.0 - max(0.0, dot(n, v)));
    return c * mix(vec3(1.0), vec3(0.80, 0.65, 0.65), (1.0 - gDrawn) * clamp((under - 0.5) / max(fwidth(under), 1.0e-4) + 0.5, 0.0, 1.0));
}`)})}function Zm(s){return`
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
}`}function Z1(s){let e=s.name==="Face"?$1:s.name==="Hair"?K1:Y1,t;if(s instanceof Mn){let i=new Mn(s.geometry,e),r=s.skeleton;if(r===void 0)throw new Error("a skinned mesh without a skeleton: "+s.name);i.bind(r,s.bindMatrix),t=i}else t=new St(s.geometry,e);t.name=s.name+" outline",t.position.copy(s.position),t.quaternion.copy(s.quaternion),t.scale.copy(s.scale),t.castShadow=!1,t.receiveShadow=!1,t.frustumCulled=!1;let n=s.parent;return n?.add(t),t}function Id(s,e){s.material=e,s.castShadow=!0,s.receiveShadow=!0,Z1(s)}function Jm(s){Ti.uPixel.value=2*Math.tan(s.fov*Math.PI/360)/1080}var Ym,$m,Cd,Y1,$1,K1,Pd=Ct(()=>{cn();Rd();Ad();_c();Ym=(s,e)=>`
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

}`;$m=`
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
}`;Cd=(s,e="")=>new mn({uniforms:{uPixel:Ti.uPixel,uTurned:wd,uSide:Rc,uAhead:Cc,uMiddle:Td,uFace:{value:s}},side:Qt,vertexColors:!0,vertexShader:`
#include <common>
#include <skinning_pars_vertex>
${$m}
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
}`}),Y1=Cd(0),$1=Cd(1),K1=Cd(0,xc)});function Ic(s){return s.colorSpace=It,s.anisotropy=8,s}function jm(s){let e=s.getObjectByName("Head"),t=[];if(e==null)throw new Error("she has no head");let n=new Ec(e,s),i=Km(n),r=da(Wm,Ic(la.texture("assets/textures/clear.png"))),o=da(Hm,Ic(la.texture("assets/textures/legs.png"))),a=da(zm,Ic(la.texture("assets/textures/coat.png"))),c=da(gm,Ic(la.texture("assets/textures/clear.png")),xc);s.traverse(h=>{h instanceof St&&t.push(h)});for(let h of t)h.frustumCulled=!1,h.name==="Face"?Id(h,i):Id(h,h.name==="Torso"?r:h.name==="Legs"||h.name==="Pistol"?o:h.name==="Coat"?a:c);return{face:n,meshes:t,shine:h=>{i.uniforms.uAura.value.copy(h);for(let u of[r,o,a,c])u.uniforms.uAura.value.copy(h)},gear:o}}var Qm=Ct(()=>{cn();Lm();Ad();Vm();_c();Gm();Xm();Pd()});var J1,j1,Q1,Pc,e0=Ct(()=>{cn();J1=.046,j1=.042,Q1=.12,Pc=class{knees=[];still=new it;turn=new it;constructor(e){for(let t of["l","r"]){let n=l=>{let h=e.getObjectByName(l);if(h==null)throw new Error("she has no "+l);return h},i=n("calf_"+t),r=n(`knee_${t}_0`),o=n(`knee_${t}_1`),a=o.position.clone(),c=a.length();this.knees.push({calf:i,middle:r,hollow:o,straight:i.quaternion.clone().invert(),back:a.multiplyScalar(1/c),deep:c})}}update(){for(let e of this.knees){this.turn.copy(e.calf.quaternion).multiply(e.straight),this.turn.w<0&&this.turn.set(-this.turn.x,-this.turn.y,-this.turn.z,-this.turn.w),e.middle.quaternion.copy(this.still).slerp(this.turn,.5);let t=Math.min(j1,J1*2*(1-this.turn.w*this.turn.w));e.hollow.position.copy(e.back).multiplyScalar(e.deep+t),e.hollow.quaternion.copy(this.still);let n=Math.min(1,this.turn.w),i=n-1.1*Math.sqrt(1-n*n);e.hollow.scale.set(1,Math.max(Q1,i),1),e.middle.updateMatrixWorld(!0)}}}});function tr(s,e,t){let n=Math.max(0,Math.min(1,(t-s)/(e-s)));return n*n*(3-2*n)}var t0,n0,i0,Ld,eb,tb,nb,ib,sb,rb,ob,ab,s0,lb,r0,cb,o0,hb,fs,Gn,oi,fa,Ai,a0,l0,Lc,ai,_t,Ut,Bt,Dd,ps,c0,Qs,ms,Wn,h0,Qr,kt,Pt,Yi,li,Xn,gs,u0,xs,_s,Ei,er,Nd,Dc,d0,f0,ci,Nc,ub,Uc,p0=Ct(()=>{cn();t0=8,n0=28,i0=Math.cos(.56),Ld=Math.cos(1.2),eb=1.09,tb=1.5,nb=.35,ib=13,sb=.42,rb=.74,ob=.5,ab=.8,s0=.02,lb=.045,r0=[.035,.095],cb=.022,o0=[.5,1],hb=1.15,fs=new I,Gn=new I,oi=new I,fa=new it,Ai=new I,a0=new I,l0=new it,Lc=new I(0,-1,0),ai=new I,_t=new I,Ut=new I,Bt=new I,Dd=new I,ps=new I,c0=new I,Qs=new it,ms=new it,Wn=new it,h0=new it,Qr=new it,kt=new I,Pt=new I,Yi=new it,li=new it,Xn=new I,gs=new I,u0=new I,xs=new Xe,_s=[],Ei=[],er=[],Nd=class{depth=[];constructor(e,t){let n=e.geometry.getAttribute("position");if(n===void 0)throw new Error("no places in "+e.name);for(let r=0;r<ci*Nc;r++)this.depth.push(ub);let i=new I;for(let r=0;r<n.count;r++){i.set(n.getX(r),n.getY(r),n.getZ(r)).applyMatrix4(e.matrixWorld).sub(t);let o=Math.round((i.x+d0)/Dc),a=Math.round((i.y-f0)/Dc);o>=0&&o<ci&&a>=0&&a<Nc&&(this.depth[a*ci+o]=Math.max(this.depth[a*ci+o],i.z))}for(let r=0;r<3;r++){let o=this.depth.slice();for(let a=1;a+1<Nc;a++)for(let c=1;c+1<ci;c++){let l=0;for(let h=-1;h<=1;h++)for(let u=-1;u<=1;u++)l+=o[(a+h)*ci+c+u]*(2-Math.abs(u))*(2-Math.abs(h));this.depth[a*ci+c]=l/16}}}at(e,t){let n=Math.max(0,Math.min(ci-1.001,(e+d0)/Dc)),i=Math.max(0,Math.min(Nc-1.001,(t-f0)/Dc)),r=Math.floor(n),o=Math.floor(i),a=o*ci+r,c=n-r,l=i-o;return(this.depth[a]*(1-c)+this.depth[a+1]*c)*(1-l)+(this.depth[a+ci]*(1-c)+this.depth[a+ci+1]*c)*l}},Dc=.008,d0=.16,f0=-.1,ci=41,Nc=48,ub=-.06;Uc=class{strands=[];edges=[];ends=new Map;travel=new I;ready=!1;chestRest=new it;chest;reliefs=new Map;constructor(e,t,n){e.updateMatrixWorld(!0),this.chest=n,n.getWorldPosition(fs),n.getWorldQuaternion(this.chestRest).invert();for(let i of t){for(let a of[...i.inside??[],...i.outside??[]])this.ends.set(a,[0,0,0,0,0,0]);i.lies!==void 0&&!this.reliefs.has(i.lies.on)&&this.reliefs.set(i.lies.on,new Nd(i.lies.on,fs));let r=new I;for(let a of i.chains)r.addScaledVector(e.getObjectByName(a+"_0").getWorldPosition(kt),1/i.chains.length);let o=[];for(let a of i.chains){let c=[];for(let f=0;;f++){let g=e.getObjectByName(`${a}_${f}`);if(g==null)break;c.push(g)}if(c.length<2)throw new Error("no chain called "+a);let l=c[0].parent;if(l==null)throw new Error(a+" hangs on nothing");let h=c.length-1,u=l.getWorldScale(new I).x,d={parent:l,bones:c,swing:i,rest:[],reach:[],length:[],at:[],speed:[],upright:l.getWorldQuaternion(new it).invert(),hub:l.worldToLocal(r.clone()),out:c[h].getWorldPosition(new I).sub(c[0].getWorldPosition(kt)).setY(0).normalize(),made:[],lift:[],beside:[],under:[],apart:[],row:o.length,across:[],stood:[],place:[],before:[]};for(let f=0;f<h;f++)d.rest.push(c[f].quaternion.clone()),d.reach.push(c[f+1].position.clone().multiplyScalar(u)),d.length.push(c[f+1].position.length()*u),d.at.push(new I),d.speed.push(new I),d.lift.push(0),c[f+1].getWorldPosition(Bt),d.across.push(Bt.x-fs.x),Bt.sub(c[f].getWorldPosition(kt)),d.made.push(Math.atan2(Bt.dot(d.out),-Bt.y));if(i.lies!==void 0){let f=this.reliefs.get(i.lies.on),g=d.place;for(let x of c)g.push(x.getWorldPosition(new I).sub(fs)),d.stood.push(x.getWorldQuaternion(new it));for(let x=0;x<h;x++)d.before.push(o0.map(m=>{let p=kt.lerpVectors(g[x],g[x+1],m);return Math.min(cb,p.z-f.at(p.x,p.y))}))}this.strands.push(d),o.push(d)}if(i.inside!==void 0&&o.forEach((a,c)=>{a.beside.push(o[(c+1)%o.length].lift,o[(c+o.length-1)%o.length].lift)}),i.open===!0){let a=(o.length-1)/2;for(let[c,l]of o.entries()){if(Math.abs(c-a)<1)continue;let h=o[c<a?c+1:c-1];for(let u=1;u<l.bones.length;u++)l.apart.push(l.bones[u].getWorldPosition(new I).sub(h.bones[u].getWorldPosition(kt)));this.edges.push([l,h])}this.edges.sort((c,l)=>Math.abs(o.indexOf(c[0])-a)-Math.abs(o.indexOf(l[0])-a))}for(let a of i.over??[]){let c=this.strands.find(l=>l.bones[0].name===a+"_0");if(c===void 0)throw new Error("no chain called "+a);for(let l of o)l.under.push(c.lift)}}}update(e,t,n,i,r){if(r<=0)return;let o=Math.min(r,.05),a=Math.max(1,Math.ceil(o/.0085)),c=o/a;this.ends.forEach((l,h)=>{h.a.getWorldPosition(kt),h.b.getWorldPosition(Pt),l[0]=kt.x-e.x,l[1]=kt.y-e.y,l[2]=kt.z-e.z,l[3]=Pt.x-e.x,l[4]=Pt.y-e.y,l[5]=Pt.z-e.z}),this.chest.getWorldPosition(fs).sub(e),this.chest.getWorldQuaternion(fa).multiply(this.chestRest),Gn.set(0,0,1).applyQuaternion(fa),oi.set(1,0,0).applyQuaternion(fa),Dd.copy(t).sub(this.travel),Dd.y*=.35,this.travel.copy(t);for(let l of this.strands){let h=l.swing,u=l.at.length,d=h.lies,f=d===void 0?void 0:this.reliefs.get(d.on);l.parent.getWorldQuaternion(ms),h.guide!==void 0&&h0.copy(ms),c0.copy(Lc).applyQuaternion(Wn.copy(ms).multiply(l.upright)).sub(Lc).multiplyScalar(-h.weight),l.bones[0].getWorldPosition(ai).sub(e);let g=h.inside!==void 0||h.over!==void 0;g&&this.feel(l,h.inside??[],e);for(let x=0;x<u;x++){let m=l.at[x],p=l.speed[x],b=u===1?1:x/(u-1),w=h.stiff+(h.loose-h.stiff)*b,y=.35+.65*b,A=l.length[x];Wn.copy(ms).multiply(l.rest[x]),h.guide!==void 0&&Wn.slerp(h0.multiply(l.rest[x]),.1),Ut.copy(l.reach[x]).applyQuaternion(Wn);let E=0;if(d!==void 0){Bt.copy(l.place[x+1]).applyQuaternion(fa).add(fs).sub(ai);let P=Ut.dot(Gn)-Bt.dot(Gn),M=Ut.dot(oi)-Bt.dot(oi);E=tr(r0[0],r0[1],Math.hypot(P,M));let S=d.hold[x]*(1-.4*E);Wn.slerp(Qs.copy(fa).multiply(l.stood[x]),S),Ut.copy(l.reach[x]).applyQuaternion(Wn).lerp(Bt,S).setLength(A)}Ut.add(ai),this.ready||(m.copy(Ut),p.set(0,0,0)),p.addScaledVector(Dd,-h.inertia*y);let C=i*1.15+Ut.x*3.1+Ut.z*2.3-Ut.y*1.7;if(ps.set(Math.sin(C)*.46+Math.sin(C*2.3+1)*.2+.16,Math.sin(C*1.4)*.08,Math.cos(C*.8)*.28),ps.x-=t.x,ps.y-=t.y*.3,ps.z-=t.z,n>.01){let P=Math.max(.05,Math.hypot(Ut.x,Ut.z));ps.x+=Ut.x/P*n*5,ps.z+=Ut.z/P*n*5,ps.y+=n*1.6}for(let P=0;P<a;P++){Bt.copy(Ut).sub(m).multiplyScalar(w*w).addScaledVector(p,-2*h.damping*w).addScaledVector(ps,h.air*y).addScaledVector(c0,y),p.addScaledVector(Bt,c),_t.copy(m).addScaledVector(p,c),_t.sub(ai).normalize(),Bt.copy(Ut).sub(ai).multiplyScalar(1/A);let M=Math.acos(Math.max(-1,Math.min(1,Bt.dot(_t))));M>h.limit&&_t.lerp(Bt,1-h.limit/M).normalize(),h.guide!==void 0&&this.comb(l,x,h.guide.depth[x]),d!==void 0&&f!==void 0&&this.rest(l,x,f,d.loose[x],d.aside[x]+.012*E),_t.multiplyScalar(A).add(ai),p.copy(_t).sub(m).multiplyScalar(1/c),m.copy(_t)}Bt.copy(l.reach[x]).applyQuaternion(Wn).normalize(),_t.copy(m).sub(ai).normalize(),ai.copy(m),Qr.setFromUnitVectors(Bt,_t),Qs.copy(Qr).multiply(Wn),g?(li.setFromAxisAngle(u0,this.lay(l,x,r)).multiply(Qs),l.bones[x].quaternion.copy(Yi.invert()).multiply(li),Yi.copy(li)):l.bones[x].quaternion.copy(ms.invert()).multiply(Qs),ms.copy(Qs)}}for(let[l,h]of this.edges)this.part(l,h);this.ready=!0}comb(e,t,n){let i=e.length[t],r=e.across[t];Ai.copy(ai).sub(fs);let o=Ai.dot(oi),a=o+i*_t.dot(oi)-r,l=(e.row===0||e.row===e.swing.chains.length-1)&&a*r>0?.016+t*.02:.032+t*.045;Math.abs(a)>l&&_t.addScaledVector(oi,(Math.sign(a)*l-a)/i).normalize(),t<2&&(n-=tr(.18,.54,-Gn.y)*.022);let h=(n-Ai.dot(Gn))/i;_t.dot(Gn)>h&&this.level(h)}rest(e,t,n,i,r){let o=e.length[t],a=e.place[t+1];Ai.copy(ai).sub(fs),Xn.crossVectors(Gn,oi);let c=Ai.dot(oi),l=Ai.dot(Xn),h=Ai.dot(Gn),u=c+o*_t.dot(oi)-a.x;_t.addScaledVector(oi,(Math.tanh(u/r)*r-u)/o).normalize();let d=o*_t.dot(oi),f=o*_t.dot(Xn),g=a.z-(t<2?s0:s0*.35);for(let[p,b]of o0.entries())t<2&&b<1||(g=Math.max(g,(n.at(c+d*b,l+f*b)+e.before[t][p]-h*(1-b))/b));let x=i/2,m=Math.min(a.z+lb,g)+x-h;this.level((m+x*Math.tanh((o*_t.dot(Gn)-m)/x))/o)}level(e){let t=Math.max(-.94,Math.min(.94,e));_t.addScaledVector(Gn,-_t.dot(Gn)).setLength(Math.sqrt(1-t*t)).addScaledVector(Gn,t)}part(e,t){e.parent.getWorldQuaternion(Yi),Qr.copy(Yi).multiply(e.upright),e.bones[0].getWorldPosition(kt);for(let n=0;n<e.at.length;n++){_t.copy(e.reach[n]).applyQuaternion(li.copy(Yi).multiply(e.bones[n].quaternion)),Pt.copy(kt).add(_t),Bt.copy(e.apart[n]).applyQuaternion(Qr);let i=Bt.length(),r=i*rb-Pt.dot(Bt.multiplyScalar(1/i))+t.bones[n+1].getWorldPosition(Ut).dot(Bt);r>0&&(Ut.copy(Pt).addScaledVector(Bt,r).sub(kt).normalize(),li.premultiply(Qs.setFromUnitVectors(_t.normalize(),Ut)),e.bones[n].quaternion.copy(Yi.invert()).multiply(li),Pt.copy(kt).addScaledVector(Ut,e.length[n]));let o=e.swing.chains.length-1-e.row,a=e.swing.glove;if(n===0&&o<3&&a!==void 0){a.getWorldPosition(a0).sub(kt);let c=tr(.045,-.045,a0.dot(Xn.copy(Lc).negate().applyQuaternion(Qr)));Ai.set(-1,0,0).applyQuaternion(Qr);let l=_t.copy(Pt).sub(kt).dot(Ai),h=c*Math.max(0,l-(o===0?.022:.029));h>0&&(l0.copy(li).multiply(e.bones[1].quaternion),Ut.copy(_t).addScaledVector(Ai,-h).normalize(),li.premultiply(Qs.setFromUnitVectors(_t.normalize(),Ut)),e.bones[0].quaternion.copy(Yi.invert()).multiply(li),e.bones[1].quaternion.copy(Wn.copy(li).invert()).multiply(l0),Pt.copy(kt).addScaledVector(Ut,e.length[0]))}Yi.copy(li),kt.copy(Pt)}}feel(e,t,n){if(Yi.copy(ms),Wn.copy(ms).multiply(e.upright),Xn.copy(Lc).applyQuaternion(Wn).negate(),gs.copy(e.out).applyQuaternion(Wn),u0.crossVectors(gs,Xn),e.parent.localToWorld(kt.copy(e.hub)).sub(n),xs.x=Pt.copy(ai).sub(kt).dot(gs),xs.y=Pt.dot(Xn),e.row===0){Ei.length=0;for(let i of t){let r=this.ends.get(i),o=i.tip??i.r;for(let a=0;a<t0;a++){let c=a/(t0-1);Pt.set(r[0]+(r[3]-r[0])*c,r[1]+(r[4]-r[1])*c,r[2]+(r[5]-r[2])*c).sub(kt);let l=Pt.dot(Xn),h=Pt.addScaledVector(Xn,-l).length();Ei.push(Pt.x,Pt.y,Pt.z,l,h,i.r+(o-i.r)*c,a===0?1:0)}}}_s.length=0;for(let i=0;i<Ei.length;i+=7){let r=Ei[i]*gs.x+Ei[i+1]*gs.y+Ei[i+2]*gs.z,o=Ei[i+4];r<=Ld*o||_s.push(Math.min(o,r*eb),Ei[i+3],Ei[i+5],tr(Ld,i0,r/o),Ei[i+6])}er.length=0;for(let i of e.swing.outside??[]){let r=this.ends.get(i);for(let o=0;o<n0;o++){let a=o/(n0-1);Pt.set(r[0]+(r[3]-r[0])*a,r[1]+(r[4]-r[1])*a,r[2]+(r[5]-r[2])*a).sub(kt);let c=Pt.dot(Xn),l=Pt.addScaledVector(Xn,-c).length(),h=tr(Ld,i0,Pt.dot(gs)/Math.max(1e-6,l));h>0&&er.push(l,c,i.r+(e.swing.spare??0),h)}}}lay(e,t,n){let i=t===e.at.length-1,r=e.length[t]*(i?hb:1),o=(e.swing.clear??0)*(t===0?ab:1),a=_t.dot(gs),c=-_t.dot(Xn),l=Math.atan2(a,c),h=t===0?0:e.lift[t-1]*nb;for(let g of e.beside)h=Math.max(h,g[t]*sb);for(let g=0;g<_s.length;g+=5){let x=_s[g]-xs.x,m=xs.y-_s[g+1],p=_s[g+2]+o,b=Math.hypot(x,m);if(b>=r+p)continue;let w=Math.sqrt(Math.max(0,b*b-p*p)),y=w<=r?Math.asin(Math.min(1,p/Math.max(1e-6,b))):Math.acos(Math.min(1,(b*b+r*r-p*p)/(2*b*r))),A=Math.atan2(x,m)+y;_s[g+4]===1&&(A=Math.min(A,e.made[t])),h=Math.max(h,(A-l)*_s[g+3]*tr(0,.35*r,w)*Math.min(1,(r+p-b)/p))}h=Math.max(0,Math.min(tb-l,h));for(let g of e.under)h=Math.max(h,t<g.length?g[t]:g[g.length-1]*ob);e.lift[t]=h+Math.max(0,e.lift[t]-h)*Math.exp(-ib*n);let u=0;for(let g=0;g<er.length;g+=4){let x=er[g]-xs.x,m=xs.y-er[g+1],p=er[g+2],b=Math.hypot(x,m);if(b>=r+p||b<=p)continue;let w=Math.sqrt(b*b-p*p),y=w<=r?Math.asin(p/b):Math.acos(Math.min(1,(b*b+r*r-p*p)/(2*b*r)));u=Math.max(u,(l+e.lift[t]-Math.atan2(x,m)+y)*er[g+3]*tr(0,.35*r,w)*Math.min(1,(r+p-b)/p))}e.lift[t]-=u;let d=l+e.lift[t],f=Math.hypot(a,c)*e.length[t];return xs.x+=Math.sin(d)*f,xs.y-=Math.cos(d)*f,e.lift[t]}}});var Ud,m0=Ct(()=>{Ud=[{name:"Stroll_Loop",speed:.75,cycle:1.24,stay:.57,ahead:.31,sit:.016,bounce:.011,low:.035,roll:[[0,-11],[.12,-3.5],[.23,0],[.38,1.2],[.5,4],[.6,8]],push:18,crease:30,thigh:[.7,24],knee:[.38,63],hang:[[.15,12],[.32,11],[.6,-5]],meet:.06,leave:[.04,.12],land:.16,fall:.2,wide:.06,lean:[1,0,1],nod:.6,twist:[3.5,5],sway:.022,tilt:2.4,slope:1.2,swing:[-13,8],bend:[10,20],off:[18,18,14,2],drag:7,droop:-4,curl:.24},{name:"Walk_Loop",speed:1.45,cycle:.93,stay:.55,ahead:.395,sit:.022,bounce:.016,low:.025,roll:[[0,-16],[.11,-5.5],[.22,0],[.36,1.2],[.49,4.5],[.6,10]],push:22,crease:32,thigh:[.7,28],knee:[.34,62],hang:[[.15,16],[.34,16],[.68,-5]],meet:.034,leave:[.04,.12],land:.16,fall:.2,wide:.06,lean:[2,1.5,1],nod:1.2,twist:[6,8.5],sway:.021,tilt:3,slope:1.8,swing:[-25,17],bend:[11,34],off:[18,19,14,-9],drag:13,droop:-4,curl:.25},{name:"Trot_Loop",speed:3,cycle:.74,stay:.29,ahead:.335,sit:.046,bounce:.031,low:.15,roll:[[0,-7],[.14,0],[.4,2],[.56,10]],push:25,crease:30,thigh:[.74,34],knee:[.45,86],hang:[[.2,22],[.4,22],[.7,-5]],meet:.034,leave:[.03,.06],land:.12,fall:.5,wide:.056,lean:[5,7,2],nod:1.8,twist:[6,9],sway:.016,tilt:4,slope:4,swing:[-38,16],bend:[46,84],off:[21,20,9,-2],drag:12,droop:8,curl:.38},{name:"Jog_Loop",speed:4.4,cycle:.68,stay:.23,ahead:.35,sit:.054,bounce:.036,low:.12,roll:[[0,-7],[.15,0],[.36,3],[.52,11]],push:26,crease:30,thigh:[.72,42],knee:[.46,90],hang:[[.2,24],[.46,24],[.8,-5]],meet:.034,leave:[.03,.06],land:.12,fall:.5,wide:.055,lean:[7,11,2],nod:2.2,twist:[7,11],sway:.013,tilt:4,slope:4,swing:[-52,22],bend:[50,106],off:[21,20,6,-8],drag:13,droop:15,curl:.42},{name:"Run_Loop",speed:5.7,cycle:.63,stay:.19,ahead:.35,sit:.06,bounce:.034,low:.1,roll:[[0,-3],[.15,0],[.35,4],[.52,13]],push:27,crease:28,thigh:[.72,54],knee:[.45,102],hang:[[.2,24],[.46,24],[.8,-5]],meet:.034,leave:[.03,.06],land:.12,fall:.5,wide:.052,lean:[9,15,3],nod:2.2,twist:[7.5,12],sway:.011,tilt:3.8,slope:3.6,swing:[-56,27],bend:[56,108],off:[20,18,4,-10],drag:12,droop:15,curl:.44},{name:"Sprint_Loop",speed:7,cycle:.585,stay:.165,ahead:.36,sit:.066,bounce:.031,low:.09,roll:[[0,-2],[.18,1],[.36,6],[.52,16]],push:28,crease:25,thigh:[.72,64],knee:[.44,104],hang:[[.2,24],[.46,24],[.8,-5]],meet:.034,leave:[.03,.06],land:.12,fall:.5,wide:.05,lean:[12,20,4],nod:2,twist:[8,13],sway:.009,tilt:3.6,slope:3.2,swing:[-60,36],bend:[62,110],off:[19,17,3,-11],drag:10,droop:12,curl:.46}]});var Tb=O0(()=>{hm();um();fm();pm();cn();wm();Pm();Qm();e0();p0();Pd();Rd();m0();var st=s=>document.getElementById(s),Un=s=>Array.from(document.querySelectorAll(s)),hn=st("viewport"),M0=st("stage"),Wd=st("engineStatus"),S0=st("loading"),Vc=new URLSearchParams(location.search).get("quality")||"auto",Xd=globalThis.__PILOT_QUALITY||(["ultra","lite","high"].includes(Vc)?Vc:matchMedia("(pointer:coarse)").matches||innerWidth<900?"ultra":"high");globalThis.__PILOT_QUALITY=Xd;var qn=Xd==="ultra",vs=Xd!=="high",w0=qn?"\uCD08\uACBD\uB7C9":vs?"\uADE0\uD615":"\uACE0\uD654\uC9C8",pa=st("qualitySelect");pa&&(pa.value=["auto","ultra","lite","high"].includes(Vc)?Vc:"auto",pa.onchange=()=>{let s=new URL(location.href);pa.value==="auto"?s.searchParams.delete("quality"):s.searchParams.set("quality",pa.value),location.href=s.href});var T0=!0,io=Math.min(devicePixelRatio,qn?1:vs?1.15:1.75),Fc=qn?33.3:16.7,g0=0,x0=0;new IntersectionObserver(s=>{T0=s[0].isIntersecting},{rootMargin:"60px"}).observe(hn);var db={Idle_Loop:"\uB300\uAE30",Stroll_Loop:"\uC0B0\uCC45",Walk_Loop:"\uAC77\uAE30",Trot_Loop:"\uC18D\uBCF4",Jog_Loop:"\uC870\uAE45",Run_Loop:"\uB2EC\uB9AC\uAE30",Sprint_Loop:"\uC804\uB825 \uC9C8\uC8FC",Idle_Look:"\uB4A4\uB3CC\uC544\uBCF4\uAE30",Idle_Glove:"\uC7A5\uAC11 \uC810\uAC80",Jump_Start:"\uC810\uD504",Jump_Land:"\uCC29\uC9C0",Helm_Loop:"\uC870\uC885"},eo=["Idle_Loop",...Ud.map(s=>s.name)],bs,kd=!1,so,ir,tn,Hc=0,A0={chest:1,hips:1,firmness:.6,damping:.37,cloth:1},Lt,yt,_a,ro,E0,zd,qd=[],Fd,Yd="Idle_Loop",Gc="Idle_Loop",R0=0,Od=0,to=1,C0=0,sr=!1,ho=!1,I0="neutral",ys=!1,nr=0,rr=0,ga=.12,oo=.04,kc=4.25,ma=.88,lo=kc,P0=ma,fb="full",ba=new Po,gn=new Vt(28,1,.05,40);gn.position.set(0,1,4.25);var pb=new Xo(16777215,7043740,2);ba.add(pb);var L0=new Vs(16777215,2.2);L0.position.copy(Ed).multiplyScalar(8);ba.add(L0);var Kc=new Ln;ba.add(Kc);var $d=new St(new Vo(.67,.7,.022,96),new Oi({color:2505560,metalness:.2,roughness:.55,transparent:!0,opacity:.78}));$d.position.y=-.018;Kc.add($d);var Zc=new St(new Ho(.665,.669,96),new bn({color:8436479,transparent:!0,opacity:.8,side:Tn}));Zc.rotation.x=-Math.PI/2;Zc.position.y=-.004;Kc.add(Zc);var Wc=document.createElement("canvas");Wc.width=Wc.height=128;var Kd=Wc.getContext("2d"),Jc=Kd.createRadialGradient(64,64,2,64,64,61);Jc.addColorStop(0,"rgba(0,0,0,.65)");Jc.addColorStop(.45,"rgba(0,0,0,.35)");Jc.addColorStop(1,"rgba(0,0,0,0)");Kd.fillStyle=Jc;Kd.fillRect(0,0,128,128);var Zd=new St(new Fs(.85,.63),new bn({map:new Bo(Wc),transparent:!0,depthWrite:!1}));Zd.rotation.x=-Math.PI/2;Zd.position.y=-.002;Kc.add(Zd);function ya(s){return yt.getObjectByName(s)}function _0(s){let e=[];return yt.traverse(t=>{t instanceof rs&&t.name.startsWith(s)&&t.name.endsWith("_0")&&e.push(t.name.slice(0,-2))}),e}function Oc(s,e,t,n){return{a:ya(s),b:ya(e),r:t,tip:n}}function Xc(){if(!Lt&&!bs)return;let s=hn.clientWidth,e=hn.clientHeight;if(s&&e){if(Lt){let t=qn?Math.min(io,Math.sqrt(22e4/(s*e))):io;Math.abs(Lt.getPixelRatio()-t)>.01&&Lt.setPixelRatio(t),Lt.setSize(s,e,!1)}else bs?.setSize(s,e);gn.aspect=s/e,gn.updateProjectionMatrix()}}function mb(){ho=!0,S0.hidden=!0,Wd.textContent="3D "+w0+(bs?" \xB7 \uD638\uD658":""),document.body.classList.add("ready")}function Bd(s){console.error(s),st("loadProgress").textContent="3D \uBAA8\uB378\uC744 \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \uC0C8\uB85C\uACE0\uCE68\uD558\uAC70\uB098 WebGL \uC9C0\uC6D0 \uBE0C\uB77C\uC6B0\uC800\uB97C \uC0AC\uC6A9\uD574 \uC8FC\uC138\uC694.",S0.querySelector(".loader")?.remove(),Wd.textContent="\uBAA8\uB378 \uC5F0\uACB0 \uC2E4\uD328"}function Vd(){if(!bs){Lt?.domElement.remove();try{Lt?.dispose()}catch{}Lt=void 0,bs=new Mc(hn,vs,qn),Xc(),yt&&bs.setModel(yt),ho&&(Wd.textContent="3D "+w0+" \xB7 \uD638\uD658")}}function gb(){try{try{Lt=new uc({alpha:!0,antialias:!vs,powerPreference:"high-performance"}),Lt.setPixelRatio(io),Lt.outputColorSpace=It,Lt.toneMapping=ti,Lt.setClearColor(0,0),hn.appendChild(Lt.domElement),Lt.domElement.tabIndex=0,Lt.domElement.setAttribute("aria-label","\uB4DC\uB798\uADF8\uD558\uC5EC \uCE90\uB9AD\uD130 \uD68C\uC804"),Lt.debug.onShaderError=(s,e,t,n)=>{console.error("Shader fallback",s.getProgramInfoLog(e),s.getShaderInfoLog(t),s.getShaderInfoLog(n)),kd=!0},Lt.domElement.addEventListener("webglcontextlost",s=>{s.preventDefault(),Vd()})}catch{console.warn("WebGL unavailable: using CPU renderer"),Vd()}new ResizeObserver(Xc).observe(hn),Xc(),new Sc().load(globalThis.__PILOT_ASSETS?.["pilot.glb"]||(qn?"./pilot-ultra.glb":vs?"./pilot-lite.glb":"./pilot.glb"),s=>{try{yt=s.scene,qd=s.animations,ba.add(yt),yt.updateMatrixWorld(!0),ro=jm(yt),so=new gc(yt),so.setSettings(A0),bs?.setModel(yt),cm(yt,()=>so?.refreshBase()),ir=new fc(yt),tn=new pc(yt,hn),dm(yt),E0=new Pc(yt);let e=["hair7","hair8"];zd=new Uc(yt,[{chains:_0("coat"),stiff:15,loose:9,damping:.5,air:1.15,inertia:.29,weight:5,limit:.19,clear:.026,open:!0,inside:[Oc("thigh_l","calf_l",.08,.062),Oc("thigh_r","calf_r",.08,.062),Oc("calf_l","foot_l",.066,.059),Oc("calf_r","foot_r",.066,.059)]},{chains:_0("hair").filter(t=>!e.includes(t)),stiff:17,loose:9,damping:.6,air:1.35,inertia:.32,weight:18,limit:.26,guide:{depth:[-.142,-.196,-.176,-.148]}},{chains:e,stiff:25,loose:15,damping:.68,air:.78,inertia:.15,weight:6,limit:.19,lies:{on:ya("Torso"),hold:[.15,.7,1,1],loose:[.014,.008,.006,.006],aside:[.03,.022,.018,.018]}}],ya("spine_03")),_a=new Zo(yt),mb(),ao(Yd,0),$i(I0),requestAnimationFrame(D0)}catch(e){Bd(e)}},s=>{s.total&&(st("loadProgress").textContent="3D \uBAA8\uB378 "+Math.round(s.loaded/s.total*100)+"% \uBD88\uB7EC\uC624\uB294 \uC911")},Bd)}catch(s){Bd(s)}}function ao(s,e=0,t=!1){if(Yd=s,R0=e,!_a)return;let n=qd.find(r=>r.name===s);if(!n)return;let i=_a.clipAction(n);if(Fd===i&&!t)i.isRunning()||i.reset().play();else{let r=Fd;i.reset().setEffectiveTimeScale(1).setEffectiveWeight(1),i.setLoop(t?sc:rc,t?1:1/0),i.clampWhenFinished=t,i.play(),r&&r!==i&&i.crossFadeFrom(r,.22,!0),Fd=i}st("motionState").textContent=db[s]||s,st("velocity").textContent=String(Math.round(e*100)/100)}function hi(s){tn?.active&&Jd(!1),Gc=s,rr=0,nr=0,yt&&(yt.position.y=0);let e=Ud.find(t=>t.name===s)?.speed||0;ao(s,e),Un(".motion").forEach(t=>t.classList.toggle("active",t.dataset.clip===s)),Un("[data-gesture]").forEach(t=>t.classList.remove("active"))}function no(s){if(ho){if(tn?.active&&Jd(!1),rr=0,nr=0,yt&&(yt.position.y=0),Un("[data-gesture]").forEach(e=>e.classList.toggle("active",e.dataset.gesture===s)),s==="Jump_Start"){nr=.001,ao(s,0,!0);return}if(s==="Helm_Loop"){ao(s,0),rr=5.8;return}ao(s,0,!0),rr=(qd.find(e=>e.name===s)?.duration||3)+.22}}function $i(s){s!=="blink"&&(I0=s);let e=ro?.face;e&&(s==="blink"?(e.asleep=!1,e.blink()):(e.asleep=s==="sleep",e.mood=s==="smile"?1:0,s!=="sleep"&&e.blinkNow())),s!=="blink"&&Un("[data-face]").forEach(t=>t.classList.toggle("active",t.dataset.face===s))}function qc(s){fb=s,[lo,P0]={full:[4.25,.88],bust:[1.98,1.35],face:[.89,1.57]}[s],Un("[data-view]").forEach(t=>t.classList.toggle("selected",t.dataset.view===s))}function xb(){ga=.12,oo=.04,sr=!1,st("orbitToggle").classList.remove("selected"),qc("full")}var Bc=0,y0=0,v0=new I,_b=new I;function D0(s){if(!ho)return;requestAnimationFrame(D0);let e=Bc?s-Bc:16.7;if(Bc&&e<(Lt?qn?29:vs?14:0:qn?29:vs?45:65)||(Bc=s,!T0||document.hidden))return;let n=Math.min(.16,e/1e3);y0+=n,Lt&&vs&&(Fc=Fc*.96+Math.min(e,100)*.04,g0++,g0>40&&s-x0>2200&&Fc>(qn?43:33)&&io>(qn?.55:.65)&&(io=Math.max(qn?.55:.65,io-.12),Xc(),x0=s,Fc=qn?33:25)),sr&&(ga+=n*.35),kc=Ot.lerp(kc,lo,1-Math.exp(-8*n)),ma=Ot.lerp(ma,P0,1-Math.exp(-8*n));let i=Math.max(1,.72/gn.aspect),r=kc*i;if(gn.position.set(Math.sin(ga)*Math.cos(oo)*r,ma+Math.sin(oo)*r,Math.cos(ga)*Math.cos(oo)*r),gn.lookAt(0,ma,0),gn.updateMatrixWorld(!0),ir?.restore(),_a&&!tn?.active&&(_a.update(n*to),rr>0&&(rr-=n*to,rr<=0&&hi(Gc)),nr>0)){nr+=n*to;let o=nr;yt&&(yt.position.y=o<.75?.31*Math.sin(Math.PI*o/.75):0),o>=.75&&Yd!=="Jump_Land"&&ao("Jump_Land",0,!0),o>1.9&&(nr=0,hi(Gc))}if(tn?.active||ir?.update(n),yt?.updateMatrixWorld(!0),E0?.update(),Od+=((tn?.active?0:R0*to)-Od)*(1-Math.exp(-5*n)),v0.set(0,0,Od),yt&&zd&&zd.update(ya("pelvis").getWorldPosition(_b),v0,C0+Hc,y0,n),Hc*=Math.exp(-8*n),yt?.updateMatrixWorld(!0),so?.update(n),ro?.face.update(gn,n),Jm(gn),tn?.update(gn),Lt){try{Lt.render(ba,gn)}catch(o){console.warn(o),kd=!0}kd&&Vd()}!Lt&&ro&&bs?.render(gn,ro.face,M0.dataset.scene||"day",s)}var Ri=new Map,va={x:0,y:0},xa=0,Hd=!1,Yc=!1,co=!1,Gd=st("poseToggle"),N0=st("poseReset"),yb=st("dragTip");function Jd(s){tn&&(ir?.restore(),tn.setActive(s),Gd.classList.toggle("selected",s),Gd.setAttribute("aria-pressed",String(s)),N0.hidden=!s,yb.textContent=s?"\uC190\uBAA9\xB7\uBC1C\uBAA9\uC758 \uC810\uC744 \uB04C\uC5B4 \uC790\uC138 \uBCC0\uACBD \xB7 \uBE48 \uACF3 \uB4DC\uB798\uADF8 = \uD68C\uC804":"\uCE90\uB9AD\uD130 \uD130\uCE58 \xB7 \uB4DC\uB798\uADF8 \uD68C\uC804 \xB7 \uD540\uCE58 \uD655\uB300",s&&(sr=!1,st("orbitToggle").classList.remove("selected")))}Gd.onclick=()=>Jd(!tn?.active);N0.onclick=()=>tn?.reset();function jd(s,e){let t=hn.getBoundingClientRect();return new Xe((s-t.left)/t.width*2-1,1-(e-t.top)/t.height*2)}function vb(s,e){if(!ir||tn?.active)return;let t=ir.hit(jd(s,e),gn);if(!t)return;ir.trigger(t),so?.touch(t.point,t.direction),Hc=Math.min(.45,Hc+.22),$i("smile"),ro?.face.blink();let n=document.createElement("span");n.className="contact-dot";let i=hn.getBoundingClientRect();n.style.left=s-i.left+"px",n.style.top=e-i.top+"px",hn.appendChild(n),setTimeout(()=>n.remove(),440)}hn.addEventListener("pointerdown",s=>{if(hn.setPointerCapture(s.pointerId),Ri.set(s.pointerId,{x:s.clientX,y:s.clientY}),Ri.size===1)va={x:s.clientX,y:s.clientY},Hd=!1,Yc=!1,co=tn?.begin(jd(s.clientX,s.clientY),gn)||!1;else{Hd=!0,tn?.end(),co=!1;let e=[...Ri.values()];xa=Math.hypot(e[0].x-e[1].x,e[0].y-e[1].y)}sr=!1,st("orbitToggle").classList.remove("selected")});hn.addEventListener("pointermove",s=>{let e=Ri.get(s.pointerId);if(!e)return;let t=s.clientX-e.x,n=s.clientY-e.y;if(e.x=s.clientX,e.y=s.clientY,Ri.size===1){if(Math.hypot(s.clientX-va.x,s.clientY-va.y)>7&&(Yc=!0),co){tn?.move(jd(s.clientX,s.clientY),gn);return}if(!Yc)return;ga-=t*.008,oo=Ot.clamp(oo+n*.005,-.35,.7)}else if(Ri.size===2){let i=[...Ri.values()],r=Math.hypot(i[0].x-i[1].x,i[0].y-i[1].y);r&&xa&&(lo=Ot.clamp(lo*xa/r,.68,8)),xa=r}});function bb(s){co?(tn?.end(),co=!1):!Hd&&!Yc&&Ri.size===1&&Math.hypot(s.clientX-va.x,s.clientY-va.y)<9&&ho&&vb(s.clientX,s.clientY),Ri.delete(s.pointerId),xa=0}hn.addEventListener("pointerup",bb);hn.addEventListener("pointercancel",s=>{Ri.delete(s.pointerId),tn?.end(),co=!1});hn.addEventListener("wheel",s=>{s.preventDefault(),lo=Ot.clamp(lo*Math.exp(s.deltaY*.001),.68,8)},{passive:!1});Un(".motion").forEach(s=>s.onclick=()=>hi(s.dataset.clip));Un("[data-gesture]").forEach(s=>s.onclick=()=>no(s.dataset.gesture));Un("[data-face]").forEach(s=>s.onclick=()=>$i(s.dataset.face));Un("[data-view]").forEach(s=>s.onclick=()=>qc(s.dataset.view));st("resetView").onclick=xb;st("orbitToggle").onclick=()=>{sr=!sr,st("orbitToggle").classList.toggle("selected",sr)};st("wind").oninput=s=>{let e=Number(s.target.value);C0=e*.008,st("windValue").textContent=e+"%"};for(let[s,e]of[["chest","chestBounce"],["hips","hipBounce"],["firmness","elasticFirmness"],["damping","elasticDamping"],["cloth","clothFollow"]]){let t=st(e);t&&(t.oninput=()=>{let n=Number(t.value);A0[s]=n/100,st(e+"Value").textContent=n+"%",so?.setSettings({[s]:n/100})})}st("rate").oninput=s=>{to=Number(s.target.value)/100,st("rateValue").textContent=to.toFixed(2).replace(/0$/,"")+"\xD7"};document.addEventListener("keydown",s=>{if(s.target?.tagName?.match(/INPUT|TEXTAREA|BUTTON/))return;let e=eo.indexOf(Gc);s.key==="ArrowRight"&&(hi(eo[(e+1)%eo.length]),s.preventDefault()),s.key==="ArrowLeft"&&(hi(eo[(e+eo.length-1)%eo.length]),s.preventDefault()),s.code==="Space"&&ho&&(no("Jump_Start"),s.preventDefault())});Un("[data-scene]").forEach(s=>s.onclick=()=>{let e=s.dataset.scene;M0.dataset.scene=e,Un("[data-scene]").forEach(a=>a.classList.toggle("active",a===s));let t={night:[7838157,11586042,2505560,8436479],day:[16777215,16777215,7899804,14412023],sunset:[16765381,12034767,5651543,16757940]},[n,i,r,o]=t[e];Ti.uAir.value.set(n).lerp(new Ue(16777215),.62),Ti.uDusk.value.set(i).lerp(new Ue(16777215),.4),$d.material.color.set(r),Zc.material.color.set(o)});var b0=0,zc=st("chat");function Mb(s){let e=st("speechBubble");e.textContent=s,e.hidden=!1,clearTimeout(b0),b0=window.setTimeout(()=>e.hidden=!0,4300)}function Sb(s){if($c("pilot",s),Mb(s),ys&&"speechSynthesis"in window){window.speechSynthesis.cancel();let e=new SpeechSynthesisUtterance(s);e.lang="ko-KR",e.rate=.99,e.pitch=1.13;let t=window.speechSynthesis.getVoices().find(n=>n.lang.startsWith("ko"));t&&(e.voice=t),window.speechSynthesis.speak(e)}}function $c(s,e){let t=document.createElement("div");if(t.className="msg "+s,s==="pilot"){let i=document.createElement("div");i.className="mini",i.textContent="AP",t.appendChild(i)}let n=document.createElement("div");n.className="bubble",n.textContent=e,t.appendChild(n),zc.appendChild(t),zc.scrollTop=zc.scrollHeight}function wb(s){let e=s.toLowerCase().replace(/\s/g,"");return/안녕|hello|hi[!?.]*$/.test(e)?($i("smile"),"\uC548\uB155! \uB9CC\uB098\uC11C \uBC18\uAC00\uC6CC. \uAC19\uC774 \uC6C0\uC9C1\uC784\uC744 \uD655\uC778\uD574 \uBCFC\uAE4C?"):/일어나|눈떠|wake/.test(e)?($i("neutral"),"\uB208 \uB5B4\uC5B4. \uB2E4\uC2DC \uC900\uBE44\uB410\uC5B4."):/눈감|자라|잠|sleep/.test(e)?($i("sleep"),"\uC7A0\uAE50 \uB208\uC744 \uAC10\uC744\uAC8C."):/웃|미소|smile/.test(e)?($i("smile"),"\uC774\uB807\uAC8C? \uAE30\uBD84\uC774 \uC870\uAE08 \uC88B\uC544\uC9C4 \uAC83 \uAC19\uC544."):/깜빡|blink/.test(e)?($i("blink"),"\uC774\uB807\uAC8C \uB208\uC744 \uAE5C\uBE61\uC774\uBA74 \uB418\uC9C0?"):/멈춰|정지|가만|stop|대기/.test(e)?(hi("Idle_Loop"),"\uC54C\uC558\uC5B4. \uC5EC\uAE30\uC11C \uC7A0\uC2DC \uAE30\uB2E4\uB9B4\uAC8C."):/전력|질주|sprint/.test(e)?(hi("Sprint_Loop"),"\uCD5C\uB300 \uC18D\uB3C4\uB85C \uAC00\uBCFC\uAC8C!"):/달리|뛰어|run/.test(e)?(hi("Run_Loop"),"\uC88B\uC544, \uB2EC\uB824\uBCFC\uAC8C."):/조깅|jog/.test(e)?(hi("Jog_Loop"),"\uAC00\uBCCD\uAC8C \uC870\uAE45\uD560\uAC8C."):/산책|stroll/.test(e)?(hi("Stroll_Loop"),"\uCC9C\uCC9C\uD788 \uC0B0\uCC45\uD574 \uBCF4\uC790."):/걷|걸어|walk/.test(e)?(hi("Walk_Loop"),"\uC88B\uC544. \uBCF4\uD589 \uB3D9\uC791\uC744 \uBCF4\uC5EC\uC904\uAC8C."):/점프|jump/.test(e)?(no("Jump_Start"),"\uD558\uB098, \uB458! \uC810\uD504!"):/뒤돌|돌아봐|look/.test(e)?(no("Idle_Look"),"\uB4A4\uB97C \uD655\uC778\uD574 \uBCFC\uAC8C."):/장갑/.test(e)?(no("Idle_Glove"),"\uC7A5\uAC11 \uC0C1\uD0DC\uB97C \uD655\uC778\uD560\uAC8C."):/조종|helm/.test(e)?(no("Helm_Loop"),"\uC870\uC885\uC11D\uC5D0 \uC788\uB294 \uAC83\uCC98\uB7FC \uC6C0\uC9C1\uC5EC \uBCFC\uAC8C."):/얼굴|가까이|확대|close/.test(e)?(qc("face"),"\uAC00\uAE4C\uC774\uC5D0\uC11C \uBD10\uB3C4 \uAD1C\uCC2E\uC544."):/전신|멀리/.test(e)?(qc("full"),"\uC804\uC2E0\uC774 \uBCF4\uC774\uB3C4\uB85D \uD560\uAC8C."):/고마워|thanks/.test(e)?($i("smile"),"\uB098\uB3C4 \uACE0\uB9C8\uC6CC. \uB610 \uD568\uAED8\uD558\uC790!"):/이름|누구|소개/.test(e)?"\uB098\uB294 PILOT\uC774\uC57C. \uCF54\uB4DC\uB85C \uB9CC\uB4E4\uC5B4\uC9C4 3D \uCE90\uB9AD\uD130\uC57C. \uC6C0\uC9C1\uC784\uACFC \uD45C\uC815\uC73C\uB85C \uB300\uB2F5\uD560 \uC218 \uC788\uC5B4.":"\uADF8 \uB9D0\uC740 \uC544\uC9C1 \uC798 \uBAA8\uB974\uACA0\uC5B4. \u201C\uC6C3\uC5B4\uC918\u201D, \u201C\uAC78\uC5B4\uBD10\u201D, \u201C\uC810\uD504\uD574\u201D, \u201C\uC5BC\uAD74 \uBCF4\uC5EC\uC918\u201D \uAC19\uC740 \uB9D0\uC5D0\uB294 \uBC18\uC751\uD560 \uC218 \uC788\uC5B4."}function U0(s){if(s=s.trim(),!s)return;$c("user",s);let e=wb(s);setTimeout(()=>Sb(e),220)}st("chatForm").addEventListener("submit",s=>{s.preventDefault();let e=st("chatInput");U0(e.value),e.value="",e.focus()});Un("[data-prompt]").forEach(s=>s.onclick=()=>U0(s.dataset.prompt));function F0(){zc.replaceChildren(),$c("pilot","\uC548\uB155, \uB098\uB294 \uD30C\uC77C\uB7FF\uC774\uC57C. \uC6C0\uC9C1\uC784\uC774\uB098 \uD45C\uC815\uC744 \uC694\uCCAD\uD574 \uC918!"),$c("pilot","\uB4DC\uB798\uADF8\uD574\uC11C \uB0B4 \uBAA8\uC2B5\uC744 \uB3CC\uB824\uBCF4\uAC70\uB098 \uC544\uB798 \uBC84\uD2BC\uC73C\uB85C \uC9C1\uC811 \uC870\uC791\uD560 \uC218\uB3C4 \uC788\uC5B4.")}st("clearChat").onclick=()=>{window.speechSynthesis?.cancel(),F0(),st("speechBubble").hidden=!0};st("soundToggle").onclick=()=>{if(!("speechSynthesis"in window)){alert("\uC774 \uBE0C\uB77C\uC6B0\uC800\uC5D0\uC11C\uB294 \uC74C\uC131 \uC77D\uAE30\uAC00 \uC9C0\uC6D0\uB418\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.");return}ys=!ys,ys||window.speechSynthesis.cancel(),st("soundToggle").classList.toggle("active",ys),st("soundToggle").querySelector(".btn-text").textContent=ys?"\uC74C\uC131 ON":"\uC74C\uC131 OFF",st("soundIcon").textContent=ys?"\u266A":"\u2669",st("soundToggle").setAttribute("aria-pressed",String(ys))};F0();Un('[data-scene="day"]')[0]?.click();gb()});export default Tb();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
