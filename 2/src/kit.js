// Shared modeling kit. Units are inches, y is up, front faces +z.
import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {mergeGeometries,toCreasedNormals} from 'three/addons/utils/BufferGeometryUtils.js';
export {THREE};

let detail=1;
// ---------- noise and textures ----------
export function rng(seed=1){return(a=0,b=1)=>{seed=(seed*16807)%2147483647;return a+(b-a)*seed/2147483647}}
const N=256;
const noiseTile=(()=>{const r=rng(77),t=new Float32Array(N*N);
 for(let o=0,f=4,a=.5;o<6;o++,f*=2,a*=.55){const g=Float32Array.from({length:f*f},()=>r(-1,1));
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){const u=x/N*f,v=y/N*f,i=u|0,j=v|0,s=u-i,q=v-j,S=s*s*(3-2*s),Q=q*q*(3-2*q),i1=(i+1)%f,j1=(j+1)%f;
   t[y*N+x]+=a*((g[j*f+i]*(1-S)+g[j*f+i1]*S)*(1-Q)+(g[j1*f+i]*(1-S)+g[j1*f+i1]*S)*Q)}}return t})();
/** Smooth tiling noise, about -1..1. One tile is 256 units. */
export function noise(x,y){x=((x%N)+N)%N;y=((y%N)+N)%N;const i=x|0,j=y|0,s=x-i,t=y-j,a=(i+1)%N,b=(j+1)%N;return(noiseTile[j*N+i]*(1-s)+noiseTile[j*N+a]*s)*(1-t)+(noiseTile[b*N+i]*(1-s)+noiseTile[b*N+a]*s)*t}
/** Texture from a per-pixel function (u,v in pixels) returning a 0..1 grey or [r,g,b] 0..255. `inches` = real size of one repeat. */
export function pixelTex(w,h,f,{inches=12,inchesY=inches,color=false}={}){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d'),d=x.createImageData(w,h);
 for(let j=0,n=0;j<h;j++)for(let i=0;i<w;i++){const q=f(i,j);if(typeof q==='number')d.data[n]=d.data[n+1]=d.data[n+2]=q*255;else{d.data[n]=q[0];d.data[n+1]=q[1];d.data[n+2]=q[2]}d.data[n+3]=255;n+=4}
 x.putImageData(d,0,0);return finish(c,inches,inchesY,color)}
/** Light mode keeps pictures at half size: a quarter of the memory. */
function shrink(c){if(detail===1||c.width<128||c.height<128)return c;const s=document.createElement('canvas');s.width=c.width>>1;s.height=c.height>>1;s.getContext('2d').drawImage(c,0,0,s.width,s.height);return s}
function finish(c,ix,iy,color){const t=new THREE.CanvasTexture(shrink(c));t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;t.repeat.set(1/ix,1/iy);if(color)t.colorSpace=THREE.SRGBColorSpace;return t}
/** Texture you draw yourself with canvas 2D (labels, screens, logos). Spans the whole 0..1 UV range. */
export function drawTex(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(shrink(c));t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t}
const once={};const memo=(k,f)=>once[k]??=f();
export const TEX={
 smudge:()=>memo('smudge',()=>pixelTex(256,256,(x,y)=>.72+.28*noise(x,y),{inches:22})),
 grain:()=>memo('grain',()=>{const r=rng(5);return pixelTex(256,256,()=>r(.35,.65),{inches:2})}),
 pebble:()=>memo('pebble',()=>pixelTex(256,256,(x,y)=>.5+.5*Math.abs(noise(x*4,y*4)),{inches:5})),
 weave:()=>memo('weave',()=>pixelTex(128,128,(x,y)=>{const a=Math.sin(x/128*Math.PI*32),b=Math.sin(y/128*Math.PI*32);return .5+.25*((((x>>2)+(y>>2))&1)?Math.abs(a):Math.abs(b))+.15*noise(x*2,y*2)},{inches:1.6})),
 brushed:()=>memo('brushed',()=>pixelTex(256,256,(x,y)=>.6+.4*noise(x,y*8),{inches:8})),
 wood:()=>memo('wood',()=>pixelTex(512,256,(x,y)=>{const w=noise(x*.5,y)*2,g=Math.sin((y/256*9+w)*Math.PI*2)*.5+.5,f=noise(x*.5,y*9);return .62+.22*g+.16*f},{inches:30,inchesY:9})),
 flute:()=>memo('flute',()=>pixelTex(256,256,(x,y)=>.55+.1*Math.sin(x/256*Math.PI*2*40)+.3*noise(x,y),{inches:12})),
};
// ---------- materials (cached, so equal calls share one draw call) ----------
const mats={};
/** Any MeshPhysicalMaterial, cached by its settings. Pass plain values or TEX.* textures. */
export function mat(o){const k=JSON.stringify(o,(q,v)=>v&&v.isTexture?v.uuid:v);return mats[k]??=new (o.clearcoat||o.transmission||o.sheen||o.iridescence?THREE.MeshPhysicalMaterial:THREE.MeshStandardMaterial)(o)}
export const M={
 plastic:(color,roughness=.45)=>mat({color,roughness,bumpMap:TEX.grain(),bumpScale:.25}),
 gloss:(color)=>mat({color,roughness:.18,clearcoat:.6,clearcoatRoughness:.12}),
 rubber:(color='#17181a')=>mat({color,roughness:.88,bumpMap:TEX.pebble(),bumpScale:.8}),
 foam:(color='#141516')=>mat({color,roughness:.97,bumpMap:TEX.pebble(),bumpScale:2}),
 painted:(color,roughness=.38)=>mat({color,roughness,metalness:.25,roughnessMap:TEX.smudge()}),
 metal:(color='#b9bdc2',roughness=.35)=>mat({color,roughness,metalness:1,roughnessMap:TEX.smudge()}),
 chrome:()=>mat({color:'#dfe3e6',roughness:.08,metalness:1}),
 iron:(color='#6c7076')=>mat({color,roughness:.6,metalness:.75,bumpMap:TEX.pebble(),bumpScale:1.2}),
 wood:(color='#a87c4d',roughness=.6)=>mat({color,roughness,map:woodTint(),bumpMap:TEX.wood(),bumpScale:.6}),
 fabric:(color,roughness=.95)=>mat({color,roughness,bumpMap:TEX.weave(),bumpScale:1.4,sheen:.35,sheenRoughness:.6,sheenColor:'#ffffff'}),
 leather:(color='#191a1c')=>mat({color,roughness:.42,bumpMap:TEX.pebble(),bumpScale:.8}),
 card:(color='#b08a5c')=>mat({color,roughness:.92,bumpMap:TEX.flute(),bumpScale:.5}),
 paper:(color='#f1f0ea')=>mat({color,roughness:.95,side:THREE.DoubleSide}),
 /** see-through tub plastic */ clear:(color='#dfe8ee',opacity=.3)=>mat({color,opacity,transparent:true,roughness:.25,side:THREE.DoubleSide,depthWrite:false}),
 glass:()=>mat({color:'#ffffff',opacity:.16,transparent:true,roughness:.03,depthWrite:false}),
 glow:(color='#ffffff',intensity=2)=>mat({color:'#000000',emissive:color,emissiveIntensity:intensity}),
 /** picture or label on a plane */ picture:(map,roughness=.6)=>mat({map,roughness}),
 /** lit screen */ screen:(map,intensity=1)=>mat({color:'#000000',emissive:'#ffffff',emissiveMap:map,emissiveIntensity:intensity,roughness:.25}),
 /** label with transparent background */ decal:(map,roughness=.5)=>mat({map,roughness,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}),
};
function woodTint(){return memo('woodtint',()=>pixelTex(512,256,(x,y)=>{const w=noise(x*.5,y)*2,g=Math.sin((y/256*9+w)*Math.PI*2)*.5+.5,f=noise(x*.5,y*9),q=.74+.16*g+.14*f;return[255*q,250*q,242*q]},{inches:30,inchesY:9,color:true}))}
// ---------- shapes ----------
/** Below 1, round parts get fewer sides: .5 means roughly a quarter of the triangles. */
export function setDetail(f){detail=f}
const Q=(n,min=5)=>detail===1?n:Math.max(Math.min(n,min),Math.round(n*detail));
const V=(a)=>a.isVector3?a:new THREE.Vector3(...a);
/** Give a geometry UVs measured in inches, projected from its main direction, so textures keep their real size. */
export function inchUV(g){if(g.index)g=g.toNonIndexed();const p=g.attributes.position,n=g.attributes.normal,u=new Float32Array(p.count*2);
 for(let i=0;i<p.count;i+=3){const a=[0,0,0];for(let k=0;k<3;k++){a[0]+=Math.abs(n.getX(i+k));a[1]+=Math.abs(n.getY(i+k));a[2]+=Math.abs(n.getZ(i+k))}const m=a[0]>a[1]&&a[0]>a[2]?0:a[1]>a[2]?1:2;
  for(let k=0;k<3;k++){const q=i+k,x=p.getX(q),y=p.getY(q),z=p.getZ(q);u[q*2]=m===0?z:x;u[q*2+1]=m===1?z:y}}
 g.setAttribute('uv',new THREE.BufferAttribute(u,2));return g}
/** Builder: every method adds one mesh to `b.g` and returns it. Sizes first, then center position [x,y,z], then material. */
export function builder(){const g=new THREE.Group();
 const add=(geo,m,at,rot)=>{const e=new THREE.Mesh(geo,m);e.castShadow=e.receiveShadow=true;if(at)e.position.copy(V(at));if(rot)e.rotation.set(...rot.map(d=>d*Math.PI/180));b.into.add(e);return e};
 const b={g,into:g,add,
  /** Sharp box. */ box:(w,h,d,at,m,rot)=>add(inchUV(new THREE.BoxGeometry(w,h,d)),m,at,rot),
  /** Rounded box, r = corner radius. */ rbox:(w,h,d,r,at,m,rot,seg=3)=>add(inchUV(new RoundedBoxGeometry(w,h,d,Q(seg,1),Math.min(r,w/2-.001,h/2-.001,d/2-.001))),m,at,rot),
  /** Upright cylinder/cone, centered. r2 = top radius. */ cyl:(r,h,at,m,rot,{r2=r,seg=32,open=false}={})=>add(new THREE.CylinderGeometry(r2,r,h,Q(seg),1,open),m,at,rot),
  /** Straight round bar between two points. */ bar:(a,c,r,m,{r2=r,seg=20}={})=>{const A=V(a),C=V(c),d=C.clone().sub(A),e=add(new THREE.CylinderGeometry(r2,r,d.length(),Q(seg)),m,A.clone().add(C).multiplyScalar(.5));e.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());return e},
  /** Straight rectangular bar between two points; w and t are its cross-section (w is the more vertical side). */ beam:(a,c,w,t,m,r=.12)=>{const A=V(a),C=V(c),L=A.distanceTo(C),e=add(inchUV(new RoundedBoxGeometry(t,w,L,Q(2,1),Math.min(r,t/2-.001,w/2-.001))),m,A.clone().add(C).multiplyScalar(.5));e.lookAt(C);return e},
  /** Smooth bent tube or cable through points. */ tube:(pts,r,m,{seg=pts.length*10,sides=12,closed=false,tension=.5}={})=>add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(V),closed,'catmullrom',tension),Q(seg,6),r,Q(sides,4),closed),m),
  /** Pipe with straight runs and rounded elbows of radius `bend`. */ pipe:(pts,r,m,bend=2,{sides=14}={})=>{const p=pts.map(V),c=new THREE.CurvePath();let from=p[0];for(let i=1;i<p.length;i++){if(i===p.length-1){c.add(new THREE.LineCurve3(from,p[i]));break}const u=p[i].clone().sub(p[i-1]),w=p[i+1].clone().sub(p[i]),q=Math.min(bend,u.length()/2,w.length()/2),s=p[i].clone().addScaledVector(u.normalize(),-q),e=p[i].clone().addScaledVector(w.normalize(),q);c.add(new THREE.LineCurve3(from,s));c.add(new THREE.QuadraticBezierCurve3(s,p[i].clone(),e));from=e}return add(new THREE.TubeGeometry(c,Q(p.length*14,8),r,Q(sides,4),false),m)},
  ball:(r,at,m,scale)=>{const e=add(new THREE.SphereGeometry(r,Q(32),Q(20)),m,at);if(scale)e.scale.set(...scale);return e},
  /** Ring; lies flat unless rotated. */ ring:(R,r,at,m,rot=[90,0,0])=>add(new THREE.TorusGeometry(R,r,Q(14,4),Q(48,10)),m,at,rot),
  /** Spin a [radius,y] outline around the y axis. */ lathe:(pts,at,m,rot,seg=48)=>add(new THREE.LatheGeometry(pts.map(q=>new THREE.Vector2(...q)),Q(seg,10)),m,at,rot),
  /** Extrude a 2D outline (array of [x,y], or a THREE.Shape with holes) by `d` along z, centered, with a small bevel. */ extrude:(shape,d,at,m,rot,{bevel=.1,seg=12}={})=>{const s=shape.isShape?shape:new THREE.Shape(shape.map(q=>new THREE.Vector2(...q))),o=new THREE.ExtrudeGeometry(s,{depth:Math.max(.01,d-bevel*2),bevelEnabled:bevel>0,bevelSize:bevel,bevelThickness:bevel,bevelSegments:Q(2,1),curveSegments:Q(seg,4)});o.translate(0,0,-(d-bevel*2)/2);return add(inchUV(o),m,at,rot)},
  /** Flat picture facing +z. */ plane:(w,h,at,m,rot)=>add(new THREE.PlaneGeometry(w,h),m,at,rot),
  /** exact:true keeps nu x nv even in light mode, for code that edits the grid afterwards. Cloth or any free surface: f(u,v) -> [x,y,z], u and v in 0..1. Two-sided materials work best. */ surface:(f,m,nu=40,nv=40,{inches,exact}={})=>{const o=new THREE.PlaneGeometry(1,1,exact?nu:Q(nu,8),exact?nv:Q(nv,8)),p=o.attributes.position,u=o.attributes.uv;for(let i=0;i<p.count;i++)p.setXYZ(i,...f(u.getX(i),u.getY(i)));if(inches)for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*inches[0],u.getY(i)*inches[1]);o.computeVertexNormals();return add(o,m)},
  /** Group whose children move together: b.group([x,y,z],[rx,ry,rz],()=>{...b.box(...)...}) */ group:(at,rot,fn)=>{const q=new THREE.Group(),was=b.into;q.position.copy(V(at||[0,0,0]));if(rot)q.rotation.set(...rot.map(d=>d*Math.PI/180));was.add(q);b.into=q;fn(q);b.into=was;return q},
 };return b}
/** Join all meshes that share a material, so a detailed object stays cheap to draw. */
export function bake(root){root.updateMatrixWorld(true);const inv=root.matrixWorld.clone().invert(),by=new Map();
 root.traverse(e=>{if(!e.isMesh)return;let g=e.geometry.clone();g.applyMatrix4(inv.clone().multiply(e.matrixWorld));if(e.matrixWorld.determinant()<0){if(!g.index)g=flip(g);else{const a=g.index.array;for(let i=0;i<a.length;i+=3)[a[i],a[i+1]]=[a[i+1],a[i]]}}for(const k in g.attributes)if(!['position','normal','uv','color'].includes(k))g.deleteAttribute(k);g.morphAttributes={};
  // one broken normal would spread through the reflections and black out the whole room
  {const a=g.attributes.normal.array;for(let i=0;i<a.length;i+=3)if(!(a[i]*a[i]+a[i+1]*a[i+1]+a[i+2]*a[i+2]>1e-6)){a[i]=a[i+2]=0;a[i+1]=1}}
  const n=g.attributes.position.count;if(!g.attributes.uv)g.setAttribute('uv',new THREE.BufferAttribute(new Float32Array(n*2),2));const k=e.material.uuid+!!g.attributes.color+e.castShadow;if(!by.has(k))by.set(k,{m:e.material,s:e.castShadow,l:[]});if(!g.index){const A=new (n>65535?Uint32Array:Uint16Array)(n);for(let i=0;i<n;i++)A[i]=i;g.setIndex(new THREE.BufferAttribute(A,1))}by.get(k).l.push(g)});
 const out=new THREE.Group();for(const{m,s,l}of by.values()){const e=new THREE.Mesh(mergeGeometries(l),m);e.castShadow=s&&!(m.transparent&&m.opacity<.6);e.receiveShadow=true;out.add(e)}return out}
function flip(g){for(const k in g.attributes){const a=g.attributes[k],s=a.itemSize;for(let i=0;i<a.count;i+=3)for(let q=0;q<s;q++){const A=i*s+q,B=(i+1)*s+q,t=a.array[A];a.array[A]=a.array[B];a.array[B]=t}}return g}
export {mergeGeometries,toCreasedNormals};
