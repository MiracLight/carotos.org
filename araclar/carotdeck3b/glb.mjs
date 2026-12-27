import fs from 'fs';import {Document,NodeIO} from '@gltf-transform/core';import {EXTMeshoptCompression,KHRMeshQuantization} from '@gltf-transform/extensions';import {weld,reorder,quantize,prune} from '@gltf-transform/functions';import {MeshoptEncoder} from 'meshoptimizer';
const R=JSON.parse(fs.readFileSync('mesh.json'));await MeshoptEncoder.ready;
const KOD=['govde','kart','tus','maske','kanal','ssd','pil','usb2','usbkati','usb3','dc1','dc2','kilit','sigorta','xt60','jak','rt','anten','wifi','bt','rtfis','fankati','fan','oncumba','anahtar','arkacumba','gosterge','buton','kapak'];
const ANA={govde:'#d3dce5',kapak:'#d3dce5',maske:'#d3dce5',tus:'#378add',kanal:'#378add',usbkati:'#378add',fankati:'#378add',oncumba:'#378add',arkacumba:'#378add',kart:'#14609f',ssd:'#59626c',pil:'#3f7fd0',usb2:'#59626c',usb3:'#454c54',dc1:'#2a6f4e',dc2:'#2a6f4e',kilit:'#a86f2c',sigorta:'#1f2328',xt60:'#e5b521',jak:'#2b3036',rt:'#1f6b45',anten:'#1f2328',wifi:'#23262b',bt:'#2b2f35',rtfis:'#59626c',fan:'#5a636c',anahtar:'#c8372d',gosterge:'#2c4a63',buton:'#d23a30'};
// kutu: [cx,cy,en,boy] (yerel) ve z araligi, renk
const px=11.1,hi=60.5,lo=57.96,s=2.54;const B=(cx,cy,w,h,z0,z1,c)=>({x0:cx-w/2,x1:cx+w/2,y0:cy-h/2,y1:cy+h/2,z0,z1,c});
const kart=[];const K=(a,z0,z1,c)=>a.forEach(q=>kart.push(B(...q,z0,z1,c)));
K([[45.8,30.2,14,14],[46.6,45.6,13,9],[30.3,31,9,13]],2.2,8,'#c3c9ce');K([[45.8,30.2,17.5,17.5]],1.4,2.9,'#20242a');K([[46.6,45.6,15.2,10.4],[30.3,31,10,15.7]],1.4,2.4,'#34393f');
for(let i=0;i<13;i++)for(const y of [hi,lo])K([[px+i*s,y,.66,.66]],1.4,10,'#d9c07a');for(const x of [50.4,52.94,55.48]){K([[x,60.2,.66,.66]],1.4,10,'#d9c07a');K([[x,60.2,2.5,2.5]],1.4,4,'#26292d')}
const mavi=[[3,hi],[4,hi],[5,hi],[7,hi],[8,hi],[10,hi],[11,hi],[12,hi],[1,lo],[2,lo],[3,lo],[5,lo],[6,lo],[7,lo],[9,lo],[10,lo],[11,lo]];K(mavi.map(([i,y])=>[px+i*s,y,2.5,2.5]),1.4,4,'#2f9be6');
K([[2,hi],[6,hi],[9,hi],[4,lo],[12,lo]].map(([i,y])=>[px+i*s,y,2.5,2.5]),1.4,4,'#26292d');K([[0,hi],[1,hi]].map(([i,y])=>[px+i*s,y,2.5,2.5]),1.4,4,'#e0362c');K([[0,lo],[8,lo]].map(([i,y])=>[px+i*s,y,2.5,2.5]),1.4,4,'#e8d21d');
K([[97,47.7,8.1,10.7]],12.6,14.6,'#2a63c4');K([[97,47.7,8.1,10.7]],5.2,7.2,'#2a63c4');K([[97,12,8.1,1.9]],3,15,'#30353a');
K([[93.8,47.7,17.5,13.5],[95.5,11.4,14.1,6.1]],1.4,17,'#c9ced3');K([[92.2,27.2,20.7,16.1]],1.4,15,'#c4c9ce');K([[11.6,2.5,9.1,7.5],[55,3.2,9.1,8.7]],1.4,5,'#c9ced3');K([[38,3.5,15.1,12.7]],1.4,7.5,'#bfc5ca');
K([[22.1,5,6.6,16.4]],1.4,6.6,'#24272b');K([[71.8,.4,20.7,1.5]],1.4,3.4,'#4a5562');K([[71.8,2.8,20.5,4.5]],1.4,3.1,'#f1f1ec');K([[71.3,21.3,8.5,3.3],[88.8,3.2,8.4,3.3]],1.4,2.5,'#2a2e33');K([[7.5,47.1,15.3,14.7]],1.4,3.2,'#cfd4d8');
K([[20.3,42.4,1.8,1.8],[15.4,13,1.8,1.8]],2.55,3.3,'#30353a');K([[20.3,42.4,2.9,4.7],[15.4,13,2.9,4.7]],1.4,2.7,'#c9ced3');K([[1.5,15.2,5.4,4.7],[3.1,9.5,4.9,4.9]],1.4,5.1,'#24272b');K([[84.2,14.2,4.3,8.1]],1.4,6.5,'#f1f1ec');
K([[57.7,52.8,4.1,4.5],[17.2,22.5,3.8,4.5]],1.4,3.9,'#7d7b78');K([[10.7,29.3,7.7,7.7],[66.7,31.8,4.9,6.4],[74.9,31.5,5.4,5.4],...[[25.6,54.3],[28.6,54.3],[34.8,54.3],[38,54.3],[46,59],[22,54.5]].map(p=>[...p,2.3,2.9]),...[[47,55],[50,55],[81,55.5],[81,52.5],[76,37]].map(p=>[...p,2.7,1.7])],1.4,2.35,'#2a2e33');
K([[2.75,59],[97.25,59],[2.75,3],[97.25,3],[70.6,59],[70.5,47.7],[28,51.6],[71.8,11.3]].map(p=>[...p,5.7,5.7]),1.405,1.5,'#d9c07a');K([[70.2,17.6,21.9,8.9]],-4.2,0,'#4a5562');K([[71.8,2.6,19.7,5.1]],-1.9,0,'#f1f1ec');
const YAZI=(x0,x1,y0,y1)=>({x0,x1,y0,y1,z0:1.405,z1:1.46,c:'#f5f7f8'});kart.push(YAZI(60.5,82,38.5,45),YAZI(35,42,10.5,13),YAZI(83.5,89,36.5,39));
kart.push({x0:-1,x1:101,y0:-1,y1:63,z0:1.405,z1:2.3,c:'#c2a988'}); // kalan kucuk elemanlar
const yerel={kart:p=>[75.6-p[0],81.4-p[1],p[2]-10]};
// Dunya koordinatinda kurallar
const dunya={govde:[{x0:80.4,x1:82,y0:-200,y1:200,z0:0,z1:60,c:'#185fa5'}],usb3:[{x0:-79.2,x1:-69.8,y0:-110,y1:10,z0:8.1,z1:10.1,c:'#2a63c4'}],
 wifi:[{x0:-52,x1:-44.7,y0:-90,y1:-70,z0:30,z1:36.8,c:'#b9c0c6'}],bt:[{x0:-52,x1:-44.7,y0:-110,y1:-94,z0:30,z1:36.8,c:'#b9c0c6'}],rtfis:[{x0:-52,x1:-44.7,y0:-67,y1:-49,z0:30,z1:36.8,c:'#b9c0c6'}],
 xt60:[{x0:-44,x1:-28,y0:26,y1:43,z0:0,z1:12,c:'#d9a514'}],gosterge:[{x0:-20,x1:20,y0:117,y1:137,z0:55.82,z1:56,c:'#4fd06a'}],rt:[{x0:-22,x1:10,y0:88,y1:106,z0:4.41,z1:7.1,c:'#c4cbd1'}],
 dc1:[{x0:-68.5,x1:-59.5,y0:80.5,y1:89.5,z0:4.41,z1:9,c:'#3a3f45'},{x0:-73,x1:-55,y0:70,y1:100,z0:4.41,z1:6.9,c:'#c9b17c'}],dc2:[{x0:-44.5,x1:-35.5,y0:95.5,y1:104.5,z0:4.41,z1:9,c:'#3a3f45'},{x0:-55,x1:-25,y0:91,y1:109,z0:4.41,z1:6.9,c:'#c9b17c'}],
 kilit:[{x0:-40,x1:-5,y0:-110,y1:-68,z0:14.09,z1:21,c:'#b9c0c6'},{x0:-40,x1:-5,y0:-110,y1:-68,z0:9.7,z1:16.2,c:'#2b3a52'},{x0:-40,x1:-5,y0:-110,y1:-68,z0:4.61,z1:7.1,c:'#c9b17c'}],
 anahtar:[{x0:-3.2,x1:3.2,y0:-130,y1:-122,z0:61.9,z1:77,c:'#dfe3e7'},{x0:-5.1,x1:5.1,y0:-131.5,y1:-121,z0:52.9,z1:62.1,c:'#b9c0c6'}]};
const lin=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16)/255).map(c=>c<=.04045?c/12.92:((c+.055)/1.055)**2.4);
const doc=new Document();const buf=doc.createBuffer();const sc=doc.createScene('CarotDeck');
const mat=doc.createMaterial('plastik').setBaseColorFactor([1,1,1,1]).setRoughnessFactor(.62).setMetallicFactor(0);
const say={};
R.meshes.forEach((m,i)=>{const kod=KOD[i],P=m.attributes.position.array,N=m.attributes.normal.array,I=m.index.array;const C=new Float32Array(P.length);const ana=lin(ANA[kod]);for(let k=0;k<C.length;k+=3)C.set(ana,k);
 const kur=kod==='kart'?kart:dunya[kod]||[];const e=.06;
 for(const f of m.brep_faces){const v=new Set();for(let t=f.first;t<=f.last;t++)for(let j=0;j<3;j++)v.add(I[t*3+j]);const b=[1e9,1e9,1e9,-1e9,-1e9,-1e9];for(const q of v){let p=[P[q*3],P[q*3+1],P[q*3+2]];if(yerel[kod])p=yerel[kod](p);for(let j=0;j<3;j++){b[j]=Math.min(b[j],p[j]);b[j+3]=Math.max(b[j+3],p[j])}}
  const r=kur.find(r=>b[0]>=r.x0-e&&b[3]<=r.x1+e&&b[1]>=r.y0-e&&b[4]<=r.y1+e&&b[2]>=r.z0-(r.z0==1.405?0.02:e)&&b[5]<=r.z1+e&&!(kod==='kart'&&b[5]<1.41&&r.z0>0));
  if(r){const c=lin(r.c);say[kod+r.c]=(say[kod+r.c]||0)+1;for(const q of v)C.set(c,q*3)}}
 // cm'ye olcekle, Y yukari: (x,y,z)->(x,z,-y); renk 8 bit
 const p2=new Float32Array(P.length),n2=new Float32Array(P.length);for(let k=0;k<P.length;k+=3){p2.set([P[k]/100,P[k+2]/100,-P[k+1]/100],k);n2.set([N[k],N[k+2],-N[k+1]],k)}
 const u8=new Uint8Array(P.length/3*4);for(let k=0,j=0;k<C.length;k+=3,j+=4){u8[j]=Math.round(C[k]*255);u8[j+1]=Math.round(C[k+1]*255);u8[j+2]=Math.round(C[k+2]*255);u8[j+3]=255}
 const A=(t,a,n=false)=>doc.createAccessor().setType(t).setArray(a).setNormalized(n).setBuffer(buf);
 const pr=doc.createPrimitive().setAttribute('POSITION',A('VEC3',p2)).setAttribute('NORMAL',A('VEC3',n2)).setAttribute('COLOR_0',A('VEC4',u8,true)).setIndices(A('SCALAR',new Uint32Array(I))).setMaterial(mat);
 sc.addChild(doc.createNode(kod).setMesh(doc.createMesh(kod).addPrimitive(pr)))});
console.log(Object.entries(say).map(([k,v])=>k+':'+v).join(' '));
doc.createExtension(KHRMeshQuantization).setRequired(true);
await doc.transform(weld(),reorder({encoder:MeshoptEncoder}),quantize({quantizePosition:14,quantizeNormal:8,quantizationVolume:'scene'}),prune());
doc.createExtension(EXTMeshoptCompression).setRequired(true).setEncoderOptions({method:EXTMeshoptCompression.EncoderMethod.FILTER});
const io=new NodeIO().registerExtensions([EXTMeshoptCompression,KHRMeshQuantization]).registerDependencies({'meshopt.encoder':MeshoptEncoder});
await io.write('carotdeck.glb',doc);console.log('KB',fs.statSync('carotdeck.glb').size/1024|0);
