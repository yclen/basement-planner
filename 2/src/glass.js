// Mirror glass that shows the actual scene, shared by both graphics levels.
import * as THREE from 'three';
/** Returns {on,map,mtx} uniforms. Each time the glass is drawn, the scene is first drawn from the camera's mirror image, cropped to the glass.
 *  Light probes (90 degree cameras) skip that. every=2 redraws the reflection on every second frame only. */
export function reflector(m,{w=768,h=1536,samples=4,every=1}={}){
 const V3=()=>new THREE.Vector3(),on={value:0},map={value:null},mtx={value:new THREE.Matrix4()},cam=new THREE.PerspectiveCamera(),crop=new THREE.Matrix4(),plane=new THREE.Plane(),nm=new THREE.Matrix3(),n=V3(),p=V3(),eye=V3(),aim=V3(),q4=new THREE.Vector4(),clip=new THREE.Vector4(),c4=new THREE.Vector4();
 let rt=null,busy=false,turn=0;
 m.onBeforeRender=(R,scene,view,geo,obj)=>{if(busy)return;if(view.fov===90||!view.isPerspectiveCamera||!scene.isScene){on.value=0;return}if(on.value&&!m.userData.fresh&&turn++%every)return;on.value=0;
  const P=geo.attributes.position;nm.getNormalMatrix(obj.matrixWorld);n.fromBufferAttribute(geo.attributes.normal,0).applyMatrix3(nm).normalize();p.fromBufferAttribute(P,0).applyMatrix4(obj.matrixWorld);plane.setFromNormalAndCoplanarPoint(n,p);
  eye.setFromMatrixPosition(view.matrixWorld);const far=plane.distanceToPoint(eye);if(far<=.01)return;       // behind the glass
  view.getWorldDirection(aim);cam.up.set(0,1,0).transformDirection(view.matrixWorld).reflect(n);aim.reflect(n);
  cam.position.copy(eye).addScaledVector(n,-2*far);cam.lookAt(p.copy(cam.position).add(aim));cam.near=view.near;cam.far=view.far;cam.updateMatrixWorld();
  const J=cam.projectionMatrix.copy(view.projectionMatrix),e=J.elements;
  // the piece of the picture the glass covers
  let x0=1,x1=-1,y0=1,y1=-1;for(let i=0;i<P.count;i++){q4.set(P.getX(i),P.getY(i),P.getZ(i),1).applyMatrix4(obj.matrixWorld).applyMatrix4(cam.matrixWorldInverse).applyMatrix4(J);if(q4.w<view.near){x0=y0=-1;x1=y1=1;break}const x=q4.x/q4.w,y=q4.y/q4.w;x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}
  x0=Math.max(-1,x0-.004);y0=Math.max(-1,y0-.004);x1=Math.min(1,x1+.004);y1=Math.min(1,y1+.004);if(x1<=x0||y1<=y0)return;
  // move the near plane onto the glass, so the back of the frame and the wall behind it stay out of the picture
  plane.applyMatrix4(cam.matrixWorldInverse);clip.set(plane.normal.x,plane.normal.y,plane.normal.z,plane.constant);
  c4.set((Math.sign(clip.x)+e[8])/e[0],(Math.sign(clip.y)+e[9])/e[5],-1,(1+e[10])/e[14]);clip.multiplyScalar(2/clip.dot(c4));e[2]=clip.x;e[6]=clip.y;e[10]=clip.z+1;e[14]=clip.w;
  const a=2/(x1-x0),b=2/(y1-y0);J.premultiply(crop.set(a,0,0,-(x0+x1)/2*a,0,b,0,-(y0+y1)/2*b,0,0,1,0,0,0,0,1));cam.projectionMatrixInverse.copy(J).invert();
  mtx.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(J).multiply(cam.matrixWorldInverse);
  rt??=new THREE.WebGLRenderTarget(w,h,{type:THREE.HalfFloatType,samples,generateMipmaps:true,minFilter:THREE.LinearMipmapLinearFilter,anisotropy:4});
  const was=R.getRenderTarget(),face=R.getActiveCubeFace(),mip=R.getActiveMipmapLevel(),sh=R.shadowMap.autoUpdate,ac=R.autoClear,vis=obj.visible;
  busy=true;obj.visible=false;R.shadowMap.autoUpdate=false;R.autoClear=true;
  try{R.setRenderTarget(rt);R.render(scene,cam);map.value=rt.texture;on.value=1}finally{R.setRenderTarget(was,face,mip);R.shadowMap.autoUpdate=sh;R.autoClear=ac;obj.visible=vis;busy=false}};
 return{on,map,mtx}}
