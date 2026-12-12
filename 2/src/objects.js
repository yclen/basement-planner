// Loads an object: its detailed file in objects/ when it's listed in ready.js, else the first version's model.
import {THREE,bake} from './kit.js';
import * as kit from './kit.js';
import {Mesh,MODEL} from './legacy.js';
import ready from './ready.js';
const old=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.6});
function legacy(i){const m=Mesh();(MODEL[i.shape]||MODEL.box)(m,i.w,i.d,i.h,i.color,false);const n=m.v.length/12,p=new Float32Array(n*3),q=new Float32Array(n*3),c=new Float32Array(n*3),k=new THREE.Color();
 for(let j=0;j<n;j++){const a=j*12;p.set([m.v[a]-i.w/2,m.v[a+1],m.v[a+2]-i.d/2],j*3);q.set(m.v.slice(a+3,a+6),j*3);k.setRGB(m.v[a+6],m.v[a+7],m.v[a+8],THREE.SRGBColorSpace);c.set([k.r,k.g,k.b],j*3)}
 for(let t=0;t<n;t+=3){const a=t*3,A=[0,1,2].map(k=>p[a+3+k]-p[a+k]),B=[0,1,2].map(k=>p[a+6+k]-p[a+k]),N=[A[1]*B[2]-A[2]*B[1],A[2]*B[0]-A[0]*B[2],A[0]*B[1]-A[1]*B[0]];
  if(N[0]*q[a]+N[1]*q[a+1]+N[2]*q[a+2]<0)for(const r of[p,q])for(let k=0;k<3;k++){const z=r[a+3+k];r[a+3+k]=r[a+6+k];r[a+6+k]=z}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));g.setAttribute('normal',new THREE.BufferAttribute(q,3));g.setAttribute('color',new THREE.BufferAttribute(c,3));
 const e=new THREE.Mesh(g,old);e.castShadow=e.receiveShadow=true;const o=new THREE.Group();o.add(e);return o}
/** i = {shape,w,d,h,color,file?}. `file` picks a module name when one shape has several versions. */
export async function build(i,force){const f=i.file||i.shape;if(!force&&!ready.includes(f))return MODEL[i.shape]?legacy(i):new THREE.Group();
 try{const{default:make}=await import(`./objects/${f}.js`+(force?'?t='+Date.now():''));return bake(await make(kit,i))}catch(e){console.error(f,e);if(force)throw e;return MODEL[i.shape]?legacy(i):new THREE.Group()}}
