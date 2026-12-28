import {FilesetResolver,FaceLandmarker,PoseLandmarker} from '@mediapipe/tasks-vision';
export type Point={x:number,y:number,z?:number,visibility?:number};
let vision:ReturnType<typeof FilesetResolver.forVisionTasks>|undefined;
let face:Promise<FaceLandmarker>|undefined,pose:Promise<PoseLandmarker>|undefined;
const wasm=()=>vision??=(FilesetResolver.forVisionTasks('https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.21/wasm').catch(e=>{vision=undefined;throw e}));
const loadFace=()=>face??=(wasm().then(v=>FaceLandmarker.createFromOptions(v,{baseOptions:{modelAssetPath:'https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task',delegate:'CPU'},runningMode:'IMAGE',numFaces:1,minFaceDetectionConfidence:.5,minFacePresenceConfidence:.5})).catch(e=>{face=undefined;throw e}));
const loadPose=()=>pose??=(wasm().then(v=>PoseLandmarker.createFromOptions(v,{baseOptions:{modelAssetPath:'https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/1/pose_landmarker_lite.task',delegate:'CPU'},runningMode:'IMAGE',numPoses:1,minPoseDetectionConfidence:.45,minPosePresenceConfidence:.45,outputSegmentationMasks:false})).catch(e=>{pose=undefined;throw e}));
function sample(image:HTMLImageElement){const c=document.createElement('canvas'),s=Math.min(1,1280/Math.max(image.naturalWidth,image.naturalHeight));c.width=Math.max(1,Math.round(image.naturalWidth*s));c.height=Math.max(1,Math.round(image.naturalHeight*s));c.getContext('2d')!.drawImage(image,0,0,c.width,c.height);return c}
export async function detectFace(image:HTMLImageElement):Promise<Point[]|undefined>{const detector=await loadFace();return detector.detect(sample(image)).faceLandmarks[0]}
export async function detectBody(image:HTMLImageElement):Promise<Point[]|undefined>{const detector=await loadPose();return detector.detect(sample(image)).landmarks[0]}
