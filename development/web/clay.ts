import {TextureLoader} from 'three';
export const task={wait:async()=>{}};
export const setAnimationMarkers=(clip:any,markers:any)=>{clip.userData={...clip.userData,markers}};
export const assets={texture:(path:string)=>{
 const mobile=(globalThis as any).__PILOT_QUALITY==='ultra';
 const name=mobile&&/\/(coat|legs)\.png$/.test(path)?path.replace(/\.png$/,'-mobile.png'):path;
 const map=(globalThis as any).__PILOT_ASSETS;
 return new TextureLoader().load(map?.[name]||map?.[path]||'./'+name.replace(/^\//,''));
}};
