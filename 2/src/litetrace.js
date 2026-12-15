// One tracing helper. litepack.js starts several, one per processor core.
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.180.0/+esm';
import {MeshBVH} from 'https://cdn.jsdelivr.net/npm/three-mesh-bvh@0.9.2/+esm';
// Furniture can be moved, so the room (floor, walls, ceiling) is lit as if it were empty: its rays pass through furniture.
// Furniture itself is shaded by everything. `full` sees all, `room` only what never moves.
let bvh,full,room,roomFace,S;const ray=new THREE.Ray,X=new THREE.Vector3,Y=new THREE.Vector3,Z=new THREE.Vector3,SH=6,clamp=(v,a,b)=>v<a?a:v>b?b:v;
const hit=(near,far)=>{const h=bvh.raycastFirst(ray,THREE.DoubleSide,near,far);if(h&&bvh===room)h.faceIndex=roomFace[h.faceIndex];return h};
function direct(x,y,z,nx,ny,nz,out){for(const l of S.lights){let s=0;const mx=l.x-x,my=l.y-y,mz=l.z-z;for(let k=0;k<SH;k++){const o=l.r*((k+.5)/SH*2-1),dx=mx+(l.r>4?o:0),dy=my,dz=mz+(l.r>4?0:o),d2=dx*dx+dy*dy+dz*dz,d=Math.sqrt(d2),c=(dx*nx+dy*ny+dz*nz)/d;if(c<=0)continue;ray.origin.set(x+nx*.15,y+ny*.15,z+nz*.15);ray.direction.set(dx/d,dy/d,dz/d);if(d>2.4&&hit(.02,d-2.3))continue;s+=c/d2}s/=SH;out[0]+=l.c[0]*s;out[1]+=l.c[1]*s;out[2]+=l.c[2]*s}
 const dx=110-x,dy=60-y,dz=250-z,d2=dx*dx+dy*dy+dz*dz,c=(dx*nx+dy*ny+dz*nz)/Math.sqrt(d2);if(c>0){const s=c/Math.max(400,d2);for(let k=0;k<3;k++)out[k]+=S.fill[k]*s}}
function gather(x,y,z,nx,ny,nz,dirs,triL,floorL,out){Z.set(nx,ny,nz);X.set(Math.abs(nx)>.7?0:1,Math.abs(nx)>.7?1:0,0).cross(Z).normalize();Y.crossVectors(Z,X);ray.origin.set(x+nx*.12,y+ny*.12,z+nz*.12);const{sky,ground,FW,FH,W,DS}=S;
 for(const[u,v,w]of dirs){const dx=X.x*u+Y.x*v+nx*w,dy=X.y*u+Y.y*v+ny*w,dz=X.z*u+Y.z*v+nz*w;ray.direction.set(dx,dy,dz);const h=hit(.01,600),up=dy*.5+.5;if(!h){for(let k=0;k<3;k++)out[k]+=.25;continue}
  // a little open-room glow that fades in tight corners, like the sky light in the high version
  const f=h.faceIndex*3,near=h.distance/(h.distance+14);for(let k=0;k<3;k++)out[k]+=(ground[k]+(sky[k]-ground[k])*up)*S.open*near;
  const kind=S.kind[h.faceIndex];if(!(kind&1)&&S.nrm[f]*dx+S.nrm[f+1]*dy+S.nrm[f+2]*dz>.1)continue;
  if(kind&2){const i=(clamp((z+dz*h.distance)/DS*FH|0,0,FH-1)*FW+clamp((x+dx*h.distance)/W*FW|0,0,FW-1))*3;for(let k=0;k<3;k++)out[k]+=S.alb[f+k]*floorL[i+k]}else for(let k=0;k<3;k++)out[k]+=S.alb[f+k]*triL[f+k]}
 for(let k=0;k<3;k++)out[k]/=dirs.length}
let triL,floorL,dirs;
onmessage=({data:d})=>{
 if(d.setup){S=d.setup;const g=new THREE.BufferGeometry;g.setAttribute('position',new THREE.BufferAttribute(S.pos,3));full=new MeshBVH(g,{maxLeafTris:6,indirect:true});
  const keep=[];for(let t=0;t<S.kind.length;t++)if(!(S.kind[t]&4))keep.push(t);roomFace=Int32Array.from(keep);const p=new Float32Array(keep.length*9);keep.forEach((t,i)=>p.set(S.pos.subarray(t*9,t*9+9),i*9));const r=new THREE.BufferGeometry;r.setAttribute('position',new THREE.BufferAttribute(p,3));room=new MeshBVH(r,{maxLeafTris:6,indirect:true});postMessage({ready:1});return}
 if(d.light){({triL,floorL}=d.light);dirs=[];for(let i=0;i<d.light.rays;i++){const u=(i+.5)/d.light.rays,a=i*2.399963,r=Math.sqrt(u);dirs.push([r*Math.cos(a),r*Math.sin(a),Math.sqrt(1-u)])}return}
 const{pts,two,round}=d;bvh=d.moves?full:room;const n=two.length,o=new Float32Array(n*3);for(let i=0;i<n;i++){const[x,y,z,a,b,c]=pts.subarray(i*6,i*6+6),q=[0,0,0];if(round<0)direct(x,y,z,a,b,c,q);else gather(x,y,z,a,b,c,dirs,triL,floorL,q);if(two[i]){const p=[0,0,0];if(round<0){direct(x,y,z,-a,-b,-c,p);for(let k=0;k<3;k++)q[k]=Math.max(q[k],p[k]*.85)}else{gather(x,y,z,-a,-b,-c,dirs,triL,floorL,p);for(let k=0;k<3;k++)q[k]=(q[k]+p[k])/2}}o.set(q,i*3)}postMessage({o},[o.buffer])};
