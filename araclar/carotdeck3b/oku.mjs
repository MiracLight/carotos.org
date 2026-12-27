import fs from 'fs';import {createRequire} from 'module';const r=createRequire(import.meta.url);const occt=await r('occt-import-js')();
const buf=new Uint8Array(fs.readFileSync(process.argv[2]));const t=Date.now();
const R=occt.ReadStepFile(buf,{linearUnit:'millimeter',linearDeflectionType:'absolute_value',linearDeflection:0.12,angularDeflection:0.45});
console.log('ok',R.success,(Date.now()-t)+'ms','mesh',R.meshes.length);
let T=0;R.meshes.forEach((m,i)=>{const p=m.attributes.position.array;const b=[1e9,1e9,1e9,-1e9,-1e9,-1e9];for(let k=0;k<p.length;k+=3)for(let j=0;j<3;j++){b[j]=Math.min(b[j],p[k+j]);b[j+3]=Math.max(b[j+3],p[k+j])}T+=m.index.array.length/3;console.log(i,m.name,'uc',m.index.array.length/3,'renk',(m.color||[]).map(x=>x.toFixed(2)).join(','),'yuz',m.brep_faces.length,new Set(m.brep_faces.map(f=>String(f.color))).size,b.map(x=>x.toFixed(1)).join(' '))});console.log('toplam ucgen',T);
const agac=(n,d=0)=>{console.log(' '.repeat(d)+(n.name||'-')+' '+n.meshes.join(','));n.children.forEach(c=>agac(c,d+1))};agac(R.root);
fs.writeFileSync('mesh.json',JSON.stringify(R));
