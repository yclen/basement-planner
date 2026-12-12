// Saves finished models into one compact file per quality level, and loads them back.
// Building every model takes many seconds; unpacking takes well under a second.
// After changing anything in objects/ or kit.js, open /pack.html on the local server to save them again.
import * as THREE from 'three';
export const LIVE=['mirror','cart','floorstuff','ledgewest','plates'];// custom shader code can't be saved, so these are still built live
const MAPS=['map','bumpMap','roughnessMap','metalnessMap','normalMap','emissiveMap','alphaMap','aoMap','clearcoatMap','sheenColorMap','sheenRoughnessMap','clearcoatRoughnessMap','clearcoatNormalMap','specularIntensityMap','specularColorMap','transmissionMap','iridescenceMap','anisotropyMap'];
export const boxKey=i=>[i.w,i.d,i.h].join();
// neighbouring values are close together, so store differences, low bytes apart from high bytes: that squeezes far better
function squeeze(a,step){const n=a.length,o=new Uint8Array(n*2);for(let i=0;i<n;i++){const d=(a[i]-(i>=step?a[i-step]:0))&65535;o[i]=d&255;o[n+i]=d>>8}return o}
function expand(o,out,n,step){for(let i=0;i<n;i++)out[i]=(o[i]|o[n+i]<<8)+(i>=step?out[i-step]:0);return out}
/** items: [{key,box,group}] -> Blob */
export async function pack(items){const parts=[];let at=0;const put=b=>{const r=[at,b.byteLength];parts.push(b);at+=b.byteLength;const p=(4-at%4)%4;if(p){parts.push(new Uint8Array(p));at+=p}return r};
 const tex=new Map,mats=new Map,head={items:{},mats:[],tex:[]};
 for(const{key,box,group}of items){const l=[];group.traverse(e=>{if(e.isMesh)l.push(e)});const out=[];
  for(const e of l){const m=e.material;
   if(!mats.has(m)){const meta={textures:{},images:{}},rec={};for(const k of MAPS){const t=m[k];if(!t)continue;
     if(!tex.has(t)){const im=t.image;let img;if(im.src)img={url:im.src.split('/assets/')[1]};else if(im.data)img={raw:put(new Uint8Array(im.data.buffer.slice(im.data.byteOffset,im.data.byteOffset+im.data.byteLength))),s:[im.width,im.height],ty:im.data.constructor.name,fm:[t.format,t.type,t.magFilter,t.minFilter,t.generateMipmaps,t.unpackAlignment]};else{const b=await new Promise(r=>im.toBlob(r,'image/webp',k==='map'||k==='emissiveMap'?.93:.9));img={bin:put(new Uint8Array(await b.arrayBuffer()))}}
      tex.set(t,head.tex.length);head.tex.push({...img,c:t.colorSpace,w:[t.wrapS,t.wrapT],r:t.repeat.toArray(),o:t.offset.toArray(),a:t.rotation,n:t.center.toArray(),q:t.anisotropy,f:t.flipY})}
     meta.textures[t.uuid]={uuid:t.uuid};rec[k]=tex.get(t)}
    const j=m.toJSON(meta);for(const k of MAPS)delete j[k];delete j.metadata;delete j.textures;delete j.images;mats.set(m,head.mats.length);head.mats.push({j,t:rec})}
   const g=e.geometry,P=g.attributes.position,n=P.count;g.computeBoundingBox();const c=g.boundingBox.getCenter(new THREE.Vector3),s=g.boundingBox.getSize(new THREE.Vector3),k=Math.max(s.x,s.y,s.z)/2||1,q=new Int16Array(n*3),nn=new Int16Array(n*3),cc=c.toArray();
   for(let i=0;i<n*3;i++){q[i]=Math.round((P.array[i]-cc[i%3])/k*32767);nn[i]=Math.round(g.attributes.normal.array[i]*1023)}
   const r={m:mats.get(m),n,c:cc,k,s:e.castShadow,p:put(squeeze(q,3)),nn:put(squeeze(nn,3))};
   const U=g.attributes.uv.array;let lo=1e9,hi=-1e9;for(const u of U){if(u<lo)lo=u;if(u>hi)hi=u}r.u=[lo,(hi-lo)/65535||1];r.uv=put(squeeze(Uint16Array.from(U,u=>Math.round((u-lo)/r.u[1])),2));
   if(g.attributes.color){const C=g.attributes.color.array;let top=1;for(const v of C)top=Math.max(top,v);r.ct=top;r.cs=g.attributes.color.itemSize;r.col=put(squeeze(Uint16Array.from(C,v=>Math.round(Math.max(0,v)/top*65535)),r.cs))}
   const I=g.index.array;r.i=I.length;const lo2=new Uint16Array(I.length),hi2=new Uint16Array(I.length);for(let i=0;i<I.length;i++){const d=I[i]-(i?I[i-1]:0),z=d<0?-2*d-1:2*d;lo2[i]=z&65535;hi2[i]=z>>>16}
   r.ix=[put(squeeze(lo2,1e9)),put(squeeze(hi2,1e9))];out.push(r)}
  head.items[key]={box,l:out}}
 const h=new TextEncoder().encode(JSON.stringify(head)),pad=(4-h.length%4)%4,raw=new Blob([new Uint32Array([h.length+pad]),h,new Uint8Array(pad).fill(32),...parts]);
 return{raw:raw.size,blob:await new Response(raw.stream().pipeThrough(new CompressionStream('gzip'))).blob()}}
/** Returns make(item) -> Group or null. onProgress gets 0..1 while downloading. */
export async function open(url,size,onProgress=()=>{}){const a=await fetch(url);if(!a.ok)throw Error('no saved models');let got=0;
 const buf=await new Response(a.body.pipeThrough(new TransformStream({transform(c,q){got+=c.byteLength;onProgress(Math.min(1,got/size));q.enqueue(c)}})).pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
 const hl=new Uint32Array(buf,0,1)[0],head=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,4,hl))),B=4+hl,by=([o,n])=>new Uint8Array(buf,B+o,n);
 const tex=await Promise.all(head.tex.map(async t=>{let x;if(t.url){x=new THREE.TextureLoader().load(new URL('../assets/'+t.url,import.meta.url).href,()=>dispatchEvent(new Event('tex')))}
  else if(t.raw){x=new THREE.DataTexture(new globalThis[t.ty](by(t.raw).slice().buffer),...t.s,t.fm[0],t.fm[1]);[,,x.magFilter,x.minFilter,x.generateMipmaps,x.unpackAlignment]=t.fm;x.flipY=t.f;x.needsUpdate=true}
  else{x=new THREE.Texture(await createImageBitmap(new Blob([by(t.bin)],{type:'image/webp'}),{imageOrientation:t.f?'flipY':'none',premultiplyAlpha:'none'}));x.flipY=false;x.needsUpdate=true}
  x.colorSpace=t.c;[x.wrapS,x.wrapT]=t.w;x.repeat.fromArray(t.r);x.offset.fromArray(t.o);x.rotation=t.a;x.center.fromArray(t.n);x.anisotropy=t.q;return x}));
 const ml=new THREE.MaterialLoader,mats=head.mats.map(({j,t})=>{const m=ml.parse(j);for(const k in t)m[k]=tex[t[k]];return m});
 return i=>{const it=head.items[i.file||i.shape];if(!it||it.box!==boxKey(i))return null;const out=new THREE.Group();
  for(const r of it.l){const g=new THREE.BufferGeometry(),n=r.n,four=(src,mul)=>{const t=expand(by(src),new Int16Array(n*3),n*3,3),o=new Int16Array(n*4);for(let a=0,b=0;b<n*4;a+=3,b+=4){o[b]=t[a]*mul;o[b+1]=t[a+1]*mul;o[b+2]=t[a+2]*mul}return new THREE.BufferAttribute(o,4,true)};
   g.setAttribute('position',four(r.p,1));g.setAttribute('normal',four(r.nn,32));
   const u=expand(by(r.uv),new Uint16Array(n*2),n*2,2),U=new Float32Array(n*2);for(let a=0;a<n*2;a++)U[a]=u[a]*r.u[1]+r.u[0];g.setAttribute('uv',new THREE.BufferAttribute(U,2));
   if(r.col){const c=expand(by(r.col),new Uint16Array(n*r.cs),n*r.cs,r.cs),C=new Float32Array(n*r.cs);for(let a=0;a<C.length;a++)C[a]=c[a]/65535*r.ct;g.setAttribute('color',new THREE.BufferAttribute(C,r.cs))}
   const lo=by(r.ix[0]),hi=by(r.ix[1]),N=r.i,I=new(n>65535?Uint32Array:Uint16Array)(N);for(let a=0,v=0;a<N;a++){const z=lo[a]+lo[N+a]*256+hi[a]*65536+hi[N+a]*16777216;v+=z&1?-(z+1)/2:z/2;I[a]=v}g.setIndex(new THREE.BufferAttribute(I,1));
   const e=new THREE.Mesh(g,mats[r.m]);e.position.fromArray(r.c);e.scale.setScalar(r.k);e.castShadow=r.s;e.receiveShadow=true;out.add(e)}
  return out}}
