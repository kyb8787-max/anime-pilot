import fs from 'node:fs';
import { MeshoptSimplifier as simplifier } from 'meshoptimizer';
await simplifier.ready;
const ultra=process.argv.includes('--ultra'),output=ultra?'dist/pilot-ultra.glb':'dist/pilot-lite.glb';
const src=fs.readFileSync('dist/pilot.glb'),jsonLen=src.readUInt32LE(12),j=JSON.parse(src.subarray(20,20+jsonLen).toString()),bin=src.subarray(28+jsonLen),originalViews=j.bufferViews.slice(),originalAccessors=j.accessors.map(a=>({...a}));
const types={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT4:16},sizes={5120:1,5121:1,5122:2,5123:2,5125:4,5126:4};
function bytes(i){const a=originalAccessors[i],v=originalViews[a.bufferView],width=types[a.type]*sizes[a.componentType],stride=v.byteStride||width,out=Buffer.alloc(a.count*width);for(let k=0;k<a.count;k++)bin.copy(out,k*width,v.byteOffset+(a.byteOffset||0)+k*stride,v.byteOffset+(a.byteOffset||0)+k*stride+width);return out}
const typed=(i)=>{const a=originalAccessors[i],b=bytes(i),T=a.componentType===5126?Float32Array:a.componentType===5125?Uint32Array:a.componentType===5123?Uint16Array:Uint8Array;return new T(b.buffer,b.byteOffset,b.byteLength/T.BYTES_PER_ELEMENT)};
const replacements=new Map();
let originalTriangles=0,newTriangles=0,originalVerts=0,newVerts=0;
for(const node of j.nodes.filter(n=>n.mesh!==undefined)){
 const name=node.name,ratios=ultra?{Face:.17,Hair:.16,Torso:.095,Coat:.09,Legs:.070}:{Face:.40,Hair:.44,Torso:.25,Coat:.29,Legs:.22},ratio=ratios[name]||.35;
 for(const p of j.meshes[node.mesh].primitives){
  const attr=p.attributes,old=typed(p.indices),ix=new Uint32Array(old),positions=typed(attr.POSITION),normals=typed(attr.NORMAL),uv=typed(attr.TEXCOORD_0),color=typed(attr.COLOR_0),weights=typed(attr.WEIGHTS_0),joints=typed(attr.JOINTS_0),n=positions.length/3;
  const attrs=new Float32Array(n*13);
  // Preserve normals, texture seams, painted material IDs and continuous joint weights.
  for(let i=0;i<n;i++){const k=i*13,u=i*2,c=i*4;attrs.set(normals.subarray(i*3,i*3+3),k);attrs[k+3]=uv[u]*(name==='Face'?.003:name==='Hair'?.1:1);attrs[k+4]=uv[u+1]*(name==='Face'?.003:1);for(let q=0;q<4;q++)attrs[k+5+q]=q===3&&name==='Hair'?Math.floor(color[c+q])/40000:color[c+q];let jmean=0;for(let q=0;q<4;q++)jmean+=joints[c+q]*weights[c+q];attrs[k+9]=jmean/160;attrs[k+10]=weights[c];attrs[k+11]=weights[c+1];attrs[k+12]=weights[c+2]}
  const [reduced,err]=simplifier.simplifyWithAttributes(ix,positions,3,attrs,13,[.14,.14,.14,.15,.15,.07,.07,.07,.04,.18,.03,.03,.03],null,Math.floor(ix.length*ratio/3)*3,ultra?.032:.018,['Regularize']);
  // Compact using selected vertices without modifying shader inputs or skin weights.
  const remap=new Int32Array(n).fill(-1),verts=[],outIndices=new Uint32Array(reduced.length);for(let i=0;i<reduced.length;i++){const v=reduced[i];if(remap[v]<0){remap[v]=verts.length;verts.push(v)}outIndices[i]=remap[v]}
  const use16=verts.length<65536,newIndex=use16?Uint16Array.from(outIndices):outIndices;const ia=j.accessors[p.indices];ia.componentType=use16?5123:5125;ia.count=newIndex.length;ia.min=[0];ia.max=[verts.length-1];replacements.set(p.indices,Buffer.from(newIndex.buffer));
  for(const id of Object.values(attr)){const a=j.accessors[id],w=types[a.type]*sizes[a.componentType],before=bytes(id),out=Buffer.alloc(verts.length*w);for(let k=0;k<verts.length;k++)before.copy(out,k*w,verts[k]*w,(verts[k]+1)*w);a.count=verts.length;replacements.set(id,out)}
  originalTriangles+=ix.length/3;newTriangles+=reduced.length/3;originalVerts+=n;newVerts+=verts.length;console.log(name,ix.length/3,'→',reduced.length/3,'vertices',n,'→',verts.length,'error',err.toFixed(4));
 }
}
const chunks=[],views=[];let off=0;
for(let i=0;i<j.accessors.length;i++){const a=j.accessors[i],old=originalAccessors[i],v=originalViews[old.bufferView],data=replacements.get(i)||bytes(i);a.bufferView=views.length;delete a.byteOffset;views.push({buffer:0,byteOffset:off,byteLength:data.length,...(v.target?{target:v.target}:{})});chunks.push(data);off+=data.length;if(off%4){const pad=Buffer.alloc(4-off%4);chunks.push(pad);off+=pad.length}}
if(j.images?.some(x=>x.bufferView!==undefined))throw Error('embedded images unsupported');j.bufferViews=views;j.buffers=[{byteLength:off}];
let json=Buffer.from(JSON.stringify(j));if(json.length%4)json=Buffer.concat([json,Buffer.alloc(4-json.length%4,32)]);const h=Buffer.alloc(20),bh=Buffer.alloc(8);h.write('glTF');h.writeUInt32LE(2,4);h.writeUInt32LE(28+json.length+off,8);h.writeUInt32LE(json.length,12);h.writeUInt32LE(0x4e4f534a,16);bh.writeUInt32LE(off,0);bh.writeUInt32LE(0x004e4942,4);fs.writeFileSync(output,Buffer.concat([h,json,bh,...chunks]));console.log({originalTriangles,newTriangles,originalVerts,newVerts,bytes:fs.statSync(output).size});
