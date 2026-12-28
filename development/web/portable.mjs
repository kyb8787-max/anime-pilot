import fs from 'node:fs';
const out=process.argv[2]||'pilot-interactive.html';
const assets={};
for(const p of ['pilot.glb','assets/textures/clear.png','assets/textures/coat.png','assets/textures/legs.png'])assets[p]='data:'+(p.endsWith('.png')?'image/png':'model/gltf-binary')+';base64,'+fs.readFileSync('dist/'+p).toString('base64');
let html=fs.readFileSync('dist/index.html','utf8'),css=fs.readFileSync('dist/style.css','utf8').replace(/^@import.*\n/,'');
let js=fs.readFileSync('dist/app.js','utf8').replace(/<\/script/gi,'<\\/script');
html=html.replace('<link rel="stylesheet" href="style.css">','<style>'+css+'</style>').replace('<script type="module" src="app.js"></script>',()=>'<script>window.__PILOT_ASSETS='+JSON.stringify(assets)+'</script>\n<script type="module">'+js+'</script>');
fs.writeFileSync(out,html);
console.log(out,fs.statSync(out).size);
