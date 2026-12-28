import {TextureLoader} from 'three';
export const task={wait:async()=>{}};
export const setAnimationMarkers=(clip:any,markers:any)=>{clip.userData={...clip.userData,markers}};
export const assets={texture:(path:string)=>new TextureLoader().load((globalThis as any).__PILOT_ASSETS?.[path]||'/'+path)};
