// Makes the phone version of the basement: simple meshes with all light, shadow and bounced color already worked out.
// Runs only on the computer (open /pack.html?light). The phone just loads the result, see light.js.
import * as THREE from 'three';
import {MeshoptSimplifier as MS} from 'https://cdn.jsdelivr.net/npm/meshoptimizer@0.25.0/meshopt_simplifier.module.js';
import {MeshoptEncoder as ME} from 'https://cdn.jsdelivr.net/npm/meshoptimizer@0.25.0/meshopt_encoder.module.js';
import {W,D,SW,H,T} from './dims.js';
const ST=21;// numbers kept per point
export const GLOW=12,LMAX=10;// brightest values the saved bytes can hold
const wait=()=>new Promise(r=>setTimeout(r)),clamp=(v,a=0,b=1)=>v<a?a:v>b?b:v;

/** Cut long edges in half until none is longer than L, without opening seams. */
function split(v,st,idx,L){const out=Array.from(v),mid=new Map,res=[],todo=[];for(let i=0;i<idx.length;i+=3)todo.push([idx[i],idx[i+1],idx[i+2]]);
 const len=(a,b)=>Math.hypot(out[a*st]-out[b*st],out[a*st+1]-out[b*st+1],out[a*st+2]-out[b*st+2]),half=(a,b)=>{const k=a<b?a*4194304+b:b*4194304+a;let m=mid.get(k);if(m===undefined){m=out.length/st;for(let i=0;i<st;i++)out.push((out[a*st+i]+out[b*st+i])/2);mid.set(k,m)}return m};
 while(todo.length){const[a,b,c]=todo.pop(),x=len(a,b),y=len(b,c),z=len(c,a),m=Math.max(x,y,z);if(m<=L){res.push(a,b,c);continue}
  if(m===x){const q=half(a,b);todo.push([a,q,c],[q,b,c])}else if(m===y){const q=half(b,c);todo.push([a,b,q],[a,q,c])}else{const q=half(c,a);todo.push([a,b,q],[q,b,c])}}
 return[Float32Array.from(out),Uint32Array.from(res)]}

const avgOf=new Map;function average(t){if(avgOf.has(t))return avgOf.get(t);const c=document.createElement('canvas');c.width=c.height=8;const x=c.getContext('2d');x.drawImage(t.image,0,0,8,8);const d=x.getImageData(0,0,8,8).data,s=[0,0,0];let w=1e-6;const k=new THREE.Color;for(let i=0;i<256;i+=4){const a=d[i+3]/255;k.setRGB(d[i]/255,d[i+1]/255,d[i+2]/255,THREE.SRGBColorSpace);s[0]+=k.r*a;s[1]+=k.g*a;s[2]+=k.b*a;w+=a}const r=s.map(v=>v/w);avgOf.set(t,r);return r}
/** Rough plaster: paint its relief into the picture, since the phone version has no bump effect. */
function relief(m){const a=m.map.image,b=m.bumpMap.image,w=a.width,h=a.height,c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.drawImage(b,0,0,w,h);const z=x.getImageData(0,0,w,h).data;x.drawImage(a,0,0);const d=x.getImageData(0,0,w,h),at=(i,j)=>z[(((j+h)%h)*w+(i+w)%w)*4]/255;
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){const k=clamp(1+(at(i,j+2)-at(i,j-2))*.5+(at(i+2,j)-at(i-2,j))*.2,.8,1.2);for(let q=0;q<3;q++)d.data[(j*w+i)*4+q]*=k}x.putImageData(d,0,0);const t=m.map.clone();t.image=c;t.source=new THREE.Source(c);return t}
/** Cut-out pattern turned into a picture with see-through holes. */
function cutout(t){const s=t.image,c=document.createElement('canvas');c.width=s.width;c.height=s.height;const x=c.getContext('2d');x.drawImage(s,0,0);const d=x.getImageData(0,0,c.width,c.height);for(let i=0;i<d.data.length;i+=4){d.data[i+3]=d.data[i+1];d.data[i]=d.data[i+1]=d.data[i+2]=255}x.putImageData(d,0,0);const o=t.clone();o.source=new THREE.Source(c);o.colorSpace=THREE.SRGBColorSpace;return o}

/** groups: [{name,group (placed in the world),ceil,error,edge}] */
export async function packLite(groups,{rays=48,say=()=>{},dots=16,biggest=1000}={}){
 await MS.ready;await ME.ready;const parts=[],texs=[],texId=new Map,swaps=new Map;let before=0;
 const tid=t=>{if(!texId.has(t)){texId.set(t,texs.length);texs.push(t)}return texId.get(t)};
 // 1. sort every mesh into a few simple kinds, joining all that can share one draw. Neighbors are joined too.
 const all=[],top={};for(const g of groups){g.group.updateMatrixWorld(true);const c=g.group.position;g.zone=g.item?'item'+g.item:g.floor?'room':g.ceil?'ceiling':'zone'+Math.min(2,Math.max(0,c.x/80|0))+(c.z>81?'b':'a');
  g.group.traverse(e=>{if(!e.isMesh||e.material.colorWrite===false)return;const m=e.material;if(g.name==='blankets'&&m.alphaTest)return;/* fuzz layers only read as fuzz up close, in high */before+=e.geometry.index.count/3;let map=m.map||m.emissiveMap||null,flat=map;if(m.alphaMap){if(!swaps.has(m.alphaMap))swaps.set(m.alphaMap,cutout(m.alphaMap));flat=m.alphaMap;map=swaps.get(m.alphaMap)}else if(m.map&&m.bumpMap&&m.bumpScale>=3){if(!swaps.has(m))swaps.set(m,relief(m));map=swaps.get(m)}
   const floor=!!(g.floor&&m.map&&m.roughnessMap&&m.bumpMap&&m.roughness>1.1);if(flat)flat.updateMatrix();let one=!!map&&!floor;if(one){const u=new THREE.Vector2,U=e.geometry.attributes.uv;for(let i=0;i<U.count&&one;i++){u.fromBufferAttribute(U,i).applyMatrix3(flat.matrix);if(u.x<-.01||u.x>1.01||u.y<-.01||u.y>1.01)one=false}}
   all.push({g,e,m,map,flat,floor,one})})}
 all.sort((a,b)=>a.g.zone<b.g.zone?-1:a.g.zone>b.g.zone?1:0);
// A picture never needs more than about 16 dots per real inch on a phone. This is what keeps memory low.
 const want=dots,sharp=(t,im)=>{let need=0;for(const{e,flat}of all.filter(q=>q.map===t)){const P=e.geometry.attributes.position,U=e.geometry.attributes.uv,I=e.geometry.index.array,a=new THREE.Vector3,b=new THREE.Vector3,u=new THREE.Vector2,v=new THREE.Vector2;let len=0,dots=0;for(let i=0;i<I.length;i+=3*Math.ceil(I.length/6000)){a.fromBufferAttribute(P,I[i]);u.fromBufferAttribute(U,I[i]).applyMatrix3(flat.matrix);for(const j of[1,2]){b.fromBufferAttribute(P,I[i+j]);v.fromBufferAttribute(U,I[i+j]).applyMatrix3(flat.matrix);len+=a.distanceTo(b);dots+=Math.hypot((v.x-u.x)*im.width,(v.y-u.y)*im.height)}}if(dots)need=Math.max(need,want*len/dots)}return Math.max(need||1,48/Math.max(im.width,im.height))};
 // pictures that don't repeat go together on big sheets
 const repeats=new Set(all.filter(q=>q.map&&!q.one).map(q=>q.map)),spot=new Map;const sheets=[];{const A=2048,G=6;let c,x=0,y=0,row=0,sheet;const open=()=>{const k=document.createElement('canvas');k.width=k.height=A;c=k.getContext('2d');sheet=new THREE.CanvasTexture(k);sheet.colorSpace=THREE.SRGBColorSpace;sheet.userData.sheet=true;sheets.push(sheet);x=y=row=0};open();
  const pics=[],seen=new Set;for(const q of all)if(q.one&&!repeats.has(q.map)&&!seen.has(q.map)){seen.add(q.map);pics.push(q.map)}
  for(const t of pics){const im=t.image;const k=Math.min(1,biggest/Math.max(im.width,im.height),sharp(t,im));const w=Math.max(2,Math.round(im.width*k)),h=Math.max(2,Math.round(im.height*k));if(x+w+G*2>A){x=0;y+=row;row=0}if(y+h+G*2>A)open();
   c.save();c.translate(x+G,y+G);if(!t.flipY){c.translate(0,h);c.scale(1,-1)}for(const[a,b]of[[-G,-G],[G,G],[-G,G],[G,-G],[0,-G],[0,G],[-G,0],[G,0]]){c.save();c.beginPath();c.rect(a<0?-G:a>0?w:0,b<0?-G:b>0?h:0,a?G:w,b?G:h);c.clip();c.drawImage(im,a,b,w,h);c.restore()}c.clearRect(0,0,w,h);c.drawImage(im,0,0,w,h);c.restore();
   spot.set(t,{sheet,x:(x+G)/A,y:(y+G)/A,w:w/A,h:h/A,avg:average(t)});x+=w+G*2;row=Math.max(row,h+G*2)}}
 for(const zone of new Set(all.map(q=>q.g.zone))){say('Simplifying '+zone);await wait();const by=new Map;
  for(const{g,e,m,map,flat,floor}of all.filter(q=>q.g.zone===zone)){const geo=e.geometry,P=geo.attributes.position,N=geo.attributes.normal,U=geo.attributes.uv,C=geo.attributes.color,I=geo.index.array,at=spot.get(map),pic=at?at.sheet:map;
   const glow=!!(m.emissiveMap&&m.color.getHex()===0||!m.map&&m.color.getHex()===0&&m.emissive.getHex()),live=/outgoingLight|diffuseColor\.a/.test(m.onBeforeCompile?.toString()||'')&&!m.userData.mirror,mirror=!!m.userData.mirror,clear=m.transparent,two=m.side===THREE.DoubleSide,cut=m.alphaTest>.1?.4:0;
   const key=[floor?'floor':'',pic?tid(pic):'',glow?1:0,clear?1:0,cut,mirror?1:0,two?1:0,m.polygonOffset?1:0].join();
   if(!by.has(key))by.set(key,{name:zone,item:g.item||0,ceil:!!g.ceil,floor,map:pic?tid(pic):-1,glow,clear,cut,mirror,two,decal:m.polygonOffset,v:[],i:[],n:0,error:g.error,edge:g.edge});const o=by.get(key),M=e.matrixWorld,nm=new THREE.Matrix3().getNormalMatrix(M),p=new THREE.Vector3,n=new THREE.Vector3,uv=new THREE.Vector2;top[g.name]=(top[g.name]||0)+I.length/3;
   const em=m.emissive,ei=m.emissiveIntensity,rgb=m.color,gmax=glow?Math.max(em.r,em.g,em.b)*ei:0,avg=at?at.avg:pic?average(pic):[1,1,1];
   let R=clamp(m.roughness*(m.roughnessMap?.85:1));if(floor)R=.45;if(m.clearcoat)R=R*(1-m.clearcoat*.75)+m.clearcoatRoughness*m.clearcoat*.75;let A=clear?m.opacity:1;if(live&&clear)A=Math.min(A,.3);
   for(let i=0;i<P.count;i++){p.fromBufferAttribute(P,i).applyMatrix4(M);n.fromBufferAttribute(N,i).applyMatrix3(nm).normalize();uv.fromBufferAttribute(U,i);if(flat)uv.applyMatrix3(flat.matrix);if(at)uv.set(at.x+clamp(uv.x)*at.w,1-at.y-(1-clamp(uv.y))*at.h);
    const c=C?[C.getX(i),C.getY(i),C.getZ(i)]:[1,1,1],a=C&&C.itemSize===4?C.getW(i)*A:A;
    // 21 numbers: place, direction, picture spot, color, opacity, roughness, metal, own glow (3), picture's average color (3), spare
    o.v.push(p.x,p.y,p.z,n.x,n.y,n.z,map?uv.x:0,map?uv.y:0,...(glow?[em.r/gmax*ei,em.g/gmax*ei,em.b/gmax*ei]:[rgb.r*c[0],rgb.g*c[1],rgb.b*c[2]]),a,R,m.metalness,...(glow?[gmax,0,0]:[em.r*ei,em.g*ei,em.b*ei]),...avg,0)}
   for(let i=0;i<I.length;i++)o.i.push(I[i]+o.n);o.n+=P.count}
  for(const o of by.values()){const st=ST;if(o.mirror){o.v=Float32Array.from(o.v);o.i=Uint32Array.from(o.i);parts.push(o);continue}
   let V=Float32Array.from(o.v),I=Uint32Array.from(o.i);o.v=o.i=null;[V,I]=weld(V,st,I);const n=V.length/st,pos=new Float32Array(n*3),at=new Float32Array(n*8);let box=new THREE.Box3;
   for(let i=0;i<n;i++){for(let k=0;k<3;k++){pos[i*3+k]=V[i*st+k];at[i*8+k]=V[i*st+3+k];at[i*8+5+k]=V[i*st+8+k]}at[i*8+3]=V[i*st+6];at[i*8+4]=V[i*st+7];box.expandByPoint(new THREE.Vector3(pos[i*3],pos[i*3+1],pos[i*3+2]))}
   if(I.length>300&&!o.floor){const sheet=o.map>=0&&texs[o.map].userData.sheet,w=o.map>=0?sheet?60:6:0,[J]=MS.simplifyWithAttributes(I,pos,3,at,8,[.06,.06,.06,w,w,.25,.25,.25],null,0,o.error,['ErrorAbsolute','Prune']);I=J}
   o.tris0=I.length/3;[V,I]=split(V,st,I,o.floor?40:o.glow?400:o.clear?9:o.edge);[V,I]=compact(V,st,I);o.v=V;o.i=I;parts.push(o)}}
 let tris=0,verts=0;for(const o of parts){tris+=o.i.length/3;verts+=o.v.length/ST}
 // 2. trace the light
 const st=ST,src=parts.filter(o=>!o.glow&&!o.clear&&!o.cut&&!o.mirror),nt=src.reduce((a,o)=>a+o.i.length/3,0),pos=new Float32Array(nt*9),alb=new Float32Array(nt*3),nrm=new Float32Array(nt*3),kind=new Uint8Array(nt);{let t=0;for(const o of src){o.first=t;for(let f=0;f<o.i.length;f+=3,t++){kind[t]=(o.two?1:0)|(o.floor?2:0)|(o.item?4:0);for(let c=0;c<3;c++){const q=o.i[f+c]*st;for(let k=0;k<3;k++){pos[t*9+c*3+k]=o.v[q+k];nrm[t*3+k]+=o.v[q+3+k]/3;alb[t*3+k]+=Math.min(.9,o.v[q+8+k]*o.v[q+17+k])/3}}}}}
 const col=(c,i=1)=>new THREE.Color(c).multiplyScalar(i).toArray(),FW=400,FH=330,pts=[];// Light is sampled on the faces, a little in from the corners, because corners are often buried in a neighboring part.
 for(const o of parts){if(o.glow||o.mirror||o.floor)continue;const s=[];for(let f=0;f<o.i.length;f+=3){const q=[0,1,2].map(k=>o.i[f+k]*st),e=[0,1,2].map(k=>Math.hypot(...[0,1,2].map(d=>o.v[q[k]+d]-o.v[q[(k+1)%3]+d]))),p=(e[0]+e[1]+e[2])/2,area=Math.sqrt(Math.max(1e-9,p*(p-e[0])*(p-e[1])*(p-e[2])))+1e-5;
   for(const w of Math.max(...e)<1.6?[[1/3,1/3,1/3]]:[[.6,.2,.2],[.2,.6,.2],[.2,.2,.6]]){const a=[0,0,0,0,0,0];for(let k=0;k<6;k++)for(let c=0;c<3;c++)a[k]+=o.v[q[c]+k]*w[c];const l=Math.hypot(a[3],a[4],a[5])||1;a[3]/=l;a[4]/=l;a[5]/=l;s.push({a,f,w,area})}}
  const n=s.length;pts.push({o,n,s,D:new Float32Array(n*3),L:new Float32Array(n*3)})}
 const spread=p=>{const{o,s,L}=p,n=o.v.length/st,out=new Float32Array(n*3),w=new Float32Array(n);s.forEach((q,i)=>{for(let c=0;c<3;c++){const v=o.i[q.f+c],k=q.area*q.w[c]*q.w[c];w[v]+=k;for(let d=0;d<3;d++)out[v*3+d]+=L[i*3+d]*k}});for(let i=0;i<n*3;i++)out[i]/=w[i/3|0]||1;o.L=out};
 const fl={n:FW*FH,D:new Float32Array(FW*FH*3),L:new Float32Array(FW*FH*3)};pts.push(fl);
 const setup={open:2.3,pos,alb,nrm,kind,FW,FH,W,DS:D+SW,sky:col('#fff3e0'),ground:col('#4a5bb0'),fill:col('#bcd0ff',1100),lights:[[80,H-9,72.5,'#fff0da',5200,11],[107,H-9,72.5,'#fff0da',5200,11],[W-22,H-7,30,'#e8f0ff',3400,1.3],[W-14,H-7,150,'#ffb65c',3000,1.3]].map(([x,y,z,c,i,r])=>({x,y,z,r,c:col(c,i)}))};
 // the work is cut into small jobs and handed to one helper per processor core
 const jobs=[],N=4096;for(const p of pts)for(let a=0;a<p.n;a+=N){const n=Math.min(N,p.n-a),q=new Float32Array(n*6),two=new Uint8Array(n);for(let i=0;i<n;i++){if(p.o){q.set(p.s[a+i].a,i*6);two[i]=p.o.two?1:0}else{const g=a+i;q[i*6]=((g%FW)+.5)/FW*W;q[i*6+2]=((g/FW|0)+.5)/FH*(D+SW);q[i*6+4]=1}}jobs.push({p,a,pts:q,two,moves:p.o?.item?1:0})}
 const total=pts.reduce((a,p)=>a+p.n,0),size=`${Math.round(tris/1e3)}k triangles, ${Math.round(total/1e3)}k points`;say('Preparing '+size);await wait();const team=await Promise.all(Array.from({length:Math.max(2,Math.min(12,navigator.hardwareConcurrency-1))},()=>new Promise((ok,no)=>{const w=new Worker(new URL('./litetrace.js',import.meta.url),{type:'module'});w.onerror=e=>no(Error('helper: '+e.message));w.onmessage=()=>ok(w);w.postMessage({setup})})));
 const run=(round,what,save)=>new Promise((ok,no)=>{let next=0,done=0;for(const w of team){let j;const go=()=>{j=jobs[next++];if(j)w.postMessage({round,pts:j.pts,two:j.two,moves:j.moves})};w.onerror=e=>no(Error(e.message));w.onmessage=({data})=>{save(j,data.o);say(`${what}: ${Math.round(++done/jobs.length*100)}% of ${size}`);if(done===jobs.length)ok();go()};go()}});
 await run(-1,'Lamps and shadows',(j,o)=>j.p.D.set(o,j.a*3));for(const p of pts)p.L.set(p.D);
 for(const[round,n]of[[0,Math.max(8,rays>>2)],[1,rays]]){/* capped, or surfaces touching a bulb would throw bright blotches on the walls */const triL=new Float32Array(nt*3);for(const p of pts)if(p.o&&p.o.first!==undefined){const c=new Uint8Array(p.o.i.length/3);for(const q of p.s)c[q.f/3]++;p.s.forEach((q,i)=>{for(let k=0;k<3;k++)triL[(p.o.first+q.f/3)*3+k]+=Math.min(3.5,p.L[i*3+k])/c[q.f/3]})}for(const w of team)w.postMessage({light:{triL,floorL:fl.L.slice(),rays:n}});const got=[];await run(round,`Bounced light ${round+1} of 2`,(j,o)=>got.push([j,o]));for(const[j,o]of got)for(let i=0;i<o.length;i++)j.p.L[j.a*3+i]=j.p.D[j.a*3+i]+o[i]}
 for(const w of team)w.terminate();
 // thin out again: points are only worth keeping where shape, picture or light changes
 say('Thinning out');await wait();tris=0;for(const o of parts){if(o.L===undefined&&!o.floor&&!o.glow&&!o.mirror)spread(pts.find(p=>p.o===o));if(o.L&&o.i.length>60){const n=o.v.length/st,pos=new Float32Array(n*3),at=new Float32Array(n*11);for(let i=0;i<n;i++){for(let k=0;k<3;k++){pos[i*3+k]=o.v[i*st+k];at[i*11+k]=o.v[i*st+3+k];at[i*11+5+k]=o.v[i*st+8+k];at[i*11+8+k]=Math.sqrt(o.L[i*3+k])}at[i*11+3]=o.v[i*st+6];at[i*11+4]=o.v[i*st+7]}const w=o.map>=0?texs[o.map].userData.sheet?60:6:0,l=o.ceil?.35:.6;o.i=MS.simplifyWithAttributes(o.i,pos,3,at,11,[.06,.06,.06,w,w,.25,.25,.25,l,l,l],null,0,o.error*1.7,['ErrorAbsolute'])[0]}tris+=o.i.length/3}
 // 3. write it all out
 say('Saving');await wait();const blobs=[],head={box:[W,H+9,T],tex:[],parts:[],items:groups.filter(g=>g.item).map(g=>g.info)};let off=0;const put=b=>{const r=[off,b.byteLength];blobs.push(b);off+=b.byteLength;const p=(4-off%4)%4;if(p){blobs.push(new Uint8Array(p));off+=p}return r};
 const webp=async(c,q)=>new Uint8Array(await(await new Promise(r=>c.toBlob(r,'image/webp',q))).arrayBuffer());
 const range=texs.map(()=>[1e9,1e9,-1e9,-1e9]);for(const o of parts)if(o.map>=0){const r=range[o.map];for(let i=0;i<o.v.length;i+=st){r[0]=Math.min(r[0],o.v[i+6]);r[1]=Math.min(r[1],o.v[i+7]);r[2]=Math.max(r[2],o.v[i+6]);r[3]=Math.max(r[3],o.v[i+7])}}
 for(let i=0;i<texs.length;i++){const t=texs[i],im=t.image,big=parts.some(o=>o.map===i&&o.floor)?1024:Math.max(im.width,im.height),k=Math.min(1,big/Math.max(im.width,im.height),t.userData.sheet||parts.some(o=>o.map===i&&o.floor)?1:Math.max(.25,sharp(t,im))),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);const x=c.getContext('2d');x.drawImage(im,0,0,c.width,c.height);
  // both kinds of flip are settled here, so the phone can use the picture as it is
  let use=c;if(t.flipY){use=document.createElement('canvas');use.width=c.width;use.height=c.height;const y=use.getContext('2d');y.translate(0,c.height);y.scale(1,-1);y.drawImage(c,0,0)}
  head.tex.push({px:c.width*c.height,b:put(await webp(use,.86)),r:range[i],w:[t.wrapS,t.wrapT],lin:t.colorSpace!==THREE.SRGBColorSpace})}
 const enc=v=>Math.round(Math.sqrt(clamp(v/LMAX))*255);
 {const c=document.createElement('canvas');c.width=FW;c.height=FH;const x=c.getContext('2d'),d=x.createImageData(FW,FH);for(let i=0;i<FW*FH;i++){for(let k=0;k<3;k++)d.data[i*4+k]=enc(fl.L[i*3+k]);d.data[i*4+3]=255}x.putImageData(d,0,0);head.floorLight=put(await webp(c,.95))}
 let outV=0;for(const o of parts){const[remap,uniq]=ME.reorderMesh(o.i,true,true),n=uniq,V=o.v,m=V.length/st,lo=[1e9,1e9,1e9],hi=[-1e9,-1e9,-1e9];outV+=n;
  // triangles that use a vertex were renumbered in place; remap says where each old vertex went
  for(let i=0;i<m;i++)if(remap[i]!==4294967295)for(let k=0;k<3;k++){lo[k]=Math.min(lo[k],V[i*st+k]);hi[k]=Math.max(hi[k],V[i*st+k])}
  const c=lo.map((v,k)=>(v+hi[k])/2),s=Math.max(...hi.map((v,k)=>v-lo[k]))/2||1,ps=new Int16Array(n*4),nr=new Int8Array(n*4),co=new Uint8Array(n*4),li=new Uint8Array(n*4),uv=o.map>=0?new Uint16Array(n*2):null,r=o.map>=0?range[o.map]:null;
  for(let i=0;i<m;i++){const j=remap[i];if(j===4294967295)continue;const q=i*st;for(let k=0;k<3;k++){ps[j*4+k]=Math.round((V[q+k]-c[k])/s*32767);nr[j*4+k]=Math.round(clamp(V[q+3+k],-1,1)*127);co[j*4+k]=Math.round(Math.sqrt(clamp(V[q+8+k]))*255);
    li[j*4+k]=o.glow?Math.round(Math.sqrt(clamp(V[q+14]/GLOW))*255):o.mirror?0:enc((o.L?o.L[i*3+k]:0)+(o.map>=0&&V[q+14]?V[q+14+k]*3.14:V[q+14+k]*3.14/Math.max(.15,V[q+8+k])))}
   nr[j*4+3]=Math.round(clamp(V[q+12])*127);li[j*4+3]=Math.round(clamp(V[q+13])*255);co[j*4+3]=Math.round(clamp(V[q+11])*255);if(uv){uv[j*2]=Math.round((V[q+6]-r[0])/(r[2]-r[0]||1)*65535);uv[j*2+1]=Math.round((V[q+7]-r[1])/(r[3]-r[1]||1)*65535)}}
  const E=(arr,size)=>put(ME.encodeVertexBuffer(new Uint8Array(arr.buffer),n,size)),ix=n>65535?o.i:Uint16Array.from(o.i);
  head.parts.push({n,ni:o.i.length,item:o.item,wide:n>65535,c,s,ceil:o.ceil,floor:!!o.floor,map:o.map,glow:o.glow,clear:o.clear,cut:o.cut,mirror:o.mirror,two:o.two,decal:!!o.decal,sheet:o.map>=0&&!!texs[o.map].userData.sheet,name:o.name,p:E(ps,8),nr:E(nr,4),co:E(co,4),li:E(li,4),uv:uv?E(uv,4):null,ix:put(ME.encodeIndexBuffer(new Uint8Array(ix.buffer,ix.byteOffset,ix.byteLength),o.i.length,n>65535?4:2))})}
 const h=new TextEncoder().encode(JSON.stringify(head)),pad=(4-h.length%4)%4,raw=new Blob([new Uint32Array([h.length+pad]),h,new Uint8Array(pad).fill(32),...blobs]);
 return{raw:raw.size,blob:await new Response(raw.stream().pipeThrough(new CompressionStream('gzip'))).blob(),note:`${Math.round(before/1e3)}k -> ${Math.round(tris/1e3)}k triangles, ${Math.round(outV/1e3)}k points, ${parts.length} draws, ${texs.length} pictures (${sheets.length} sheets, ${Math.round(head.tex.reduce((a,t)=>a+t.px,0)*5.33/1e6)} MB). By zone: ${[...new Set(parts.map(o=>o.name))].map(n=>n+' '+Math.round(parts.filter(o=>o.name===n).reduce((a,o)=>a+o.i.length/3,0)/1e3)+'k').join(', ')}. Before: `+Object.entries(top).sort((a,b)=>b[1]-a[1]).slice(0,14).map(([k,v])=>k+' '+Math.round(v/1e3)+'k').join(', ')}}
/** Merge vertices that are the same in every way. */
function weld(v,st,idx){const G=[2000,2000,2000,24,24,24,3000,3000,120,120,120,120,60,60,60,60,60,50,50,50,1],n=v.length/st,cap=2**Math.ceil(Math.log2(n*2+2)),tab=new Int32Array(cap).fill(-1),map=new Uint32Array(n),q=new Int32Array(v.length);for(let i=0;i<v.length;i++)q[i]=Math.round(v[i]*G[i%st]);const keep=[];
 for(let i=0;i<n;i++){let h=2166136261;for(let k=0;k<st;k++)h=Math.imul(h^q[i*st+k],16777619);h=(h^h>>>15)&(cap-1);for(;;){const j=tab[h];if(j<0){tab[h]=i;map[i]=keep.length;keep.push(i);break}let k=0;while(k<st&&q[i*st+k]===q[j*st+k])k++;if(k===st){map[i]=map[j];break}h=(h+1)&(cap-1)}}
 const o=new Float32Array(keep.length*st);keep.forEach((i,a)=>o.set(v.subarray(i*st,i*st+st),a*st));const ix=[];for(let i=0;i<idx.length;i+=3){const a=map[idx[i]],b=map[idx[i+1]],c=map[idx[i+2]];if(a!==b&&b!==c&&a!==c)ix.push(a,b,c)}return[o,Uint32Array.from(ix)]}
function compact(v,st,idx){const map=new Int32Array(v.length/st).fill(-1),keep=[];const ix=idx.map(i=>{if(map[i]<0){map[i]=keep.length;keep.push(i)}return map[i]});const o=new Float32Array(keep.length*st);keep.forEach((i,a)=>o.set(v.subarray(i*st,i*st+st),a*st));return[o,ix]}
