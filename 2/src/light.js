// Light graphics, made for phones. Everything slow was worked out beforehand by litepack.js:
// no lamps, no shadows and no effects to compute here, only finished color and one cheap reflection per pixel.
import * as THREE from 'three';
import {MeshoptDecoder as MD} from 'https://cdn.jsdelivr.net/npm/meshoptimizer@0.25.0/meshopt_decoder.module.js';
import {reflector} from './glass.js';
import packs from './packs.js';
const fine=!!window.FINE,SIZE=fine?packs.fine:packs.light;// fine: more detail and sharper pictures, for high graphics on phones
const GLOW='12.',LMAX='10.';
const VERT=`attribute vec4 turn;attribute vec4 tint;attribute vec4 lit;varying vec3 vN;varying vec3 vP;varying vec4 vC;varying vec4 vL;varying float vR;
#ifdef MAP
attribute vec2 spot;uniform vec4 range;varying vec2 vU;
#endif
#ifdef MIRROR
uniform mat4 reflMtx;varying vec4 vF;
#endif
void main(){vec4 p=modelMatrix*vec4(position,1.);vP=p.xyz;vN=turn.xyz;vR=turn.w;vC=vec4(tint.rgb*tint.rgb,tint.a);vL=vec4(lit.rgb*lit.rgb,lit.a);
#ifdef MAP
vU=mix(range.xy,range.zw,spot);
#endif
#ifdef MIRROR
vF=reflMtx*p;
#endif
gl_Position=projectionMatrix*viewMatrix*p;
#ifdef DECAL
gl_Position.z-=.6/gl_Position.w;
#elif defined(LAYER)
// pictures and screens win over the surface right behind them
gl_Position.z-=.35/gl_Position.w;
#endif
}`;
const FRAG=`varying vec3 vN;varying vec3 vP;varying vec4 vC;varying vec4 vL;varying float vR;uniform sampler2D env;uniform float envOn;
#ifdef MAP
uniform sampler2D map;varying vec2 vU;
#endif
#ifdef FLOOR
uniform sampler2D floorLight;
#endif
#ifdef MIRROR
uniform float reflOn;uniform sampler2D reflMap;varying vec4 vF;
#endif
// The room seen from its middle, unfolded flat, in 8 steps from sharp to blurred, side by side.
vec3 around(vec3 d,float r){d/=abs(d.x)+abs(d.y)+abs(d.z);vec2 p=d.y>=0.?d.xz:(1.-abs(d.zx))*vec2(d.x>=0.?1.:-1.,d.z>=0.?1.:-1.);p=(p*.5+.5)*(126./128.)+1./128.;float l=r*7.,i=floor(l);return mix(texture2D(env,vec2((i+p.x)/8.,p.y)).rgb,texture2D(env,vec2((min(i+1.,7.)+p.x)/8.,p.y)).rgb,l-i);}
void main(){vec4 c=vC;
#ifdef MAP
c*=texture2D(map,vU);
#endif
#ifdef CUT
if(c.a<CUT)discard;
#endif
#ifdef GLOWS
c.rgb*=vL.r*${GLOW};
#else
vec3 L=vL.rgb*${LMAX};
#ifdef FLOOR
L=texture2D(floorLight,vP.xz/vec2(240.,198.)).rgb;L*=L*${LMAX};
#endif
vec3 N=normalize(vN),V=normalize(cameraPosition-vP);if(dot(N,V)<0.)N=-N;
float nv=max(dot(N,V),.001),r=clamp(vR,.04,1.),m=vL.a;vec3 f0=mix(vec3(.04),c.rgb,m);
vec4 k=r*vec4(-1.,-.0275,-.572,.022)+vec4(1.,.0425,1.04,-.04);float a=min(k.x*k.x,exp2(-9.28*nv))*k.x+k.y;vec2 ab=vec2(-1.04,1.04)*a+k.zw;
vec3 R=reflect(-V,N),far=max((vec3(BOX)-vP)/R,-vP/R);// sharp reflections line up with the walls; blurred ones don't need to
R=mix(normalize(vP+R*min(min(far.x,far.y),far.z)-vec3(125.,50.,85.)),R,smoothstep(.15,.45,r));
vec3 e=around(R,r)*envOn;float lum=dot(L,vec3(.3,.5,.2)),open=clamp(lum*.55+.12,0.,1.);
vec3 s=e*(f0*ab.x+ab.y)*open;
c.rgb=c.rgb*(1.-m)*L*.3183+s;
#ifdef CLEAR
c.a=clamp(c.a+dot(s,vec3(.35))+.35*pow(1.-nv,3.)*c.a,0.,1.);
#endif
#endif
#ifdef MIRROR
if(reflOn>.5)c.rgb=texture2DProj(reflMap,vF).rgb*vec3(.87,.9,.88);
#endif
gl_FragColor=vec4(c.rgb,c.a);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`;
/** Unfold the surroundings into `flat`, each step blurred the way a rougher surface would. */
function blur(R,cube,flat){const m=new THREE.ShaderMaterial({uniforms:{c:{value:cube.texture}},depthTest:false,depthWrite:false,toneMapped:false,vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:`varying vec2 u;uniform samplerCube c;
void main(){float s=u.x*8.,l=floor(s),r=max(.02,l/7.);vec2 p=((vec2(s-l,u.y)-1./128.)*(128./126.))*2.-1.;
if(abs(p.x)>1.){p.x=sign(p.x)*(2.-abs(p.x));p.y=-p.y;}if(abs(p.y)>1.){p.y=sign(p.y)*(2.-abs(p.y));p.x=-p.x;}
vec3 n=vec3(p.x,1.-abs(p.x)-abs(p.y),p.y);if(n.y<0.)n.xz=(1.-abs(n.zx))*vec2(n.x>=0.?1.:-1.,n.z>=0.?1.:-1.);n=normalize(n);
if(l<.5){gl_FragColor=vec4(textureLod(c,n,0.).rgb,1.);return;}
vec3 t=normalize(cross(abs(n.y)<.9?vec3(0.,1.,0.):vec3(1.,0.,0.),n)),b=cross(n,t);float a=r*r,w=0.;vec3 o=vec3(0.);
for(int i=0;i<256;i++){float e=(float(i)+.5)/256.,f=float(i)*2.399963,h=sqrt((1.-e)/(1.+(a*a-1.)*e)),q=sqrt(1.-h*h);vec3 H=t*cos(f)*q+b*sin(f)*q+n*h,L=reflect(-n,H);float k=dot(n,L);if(k>0.){o+=min(textureLod(c,L,1.+r*2.5).rgb,vec3(9.))*k;w+=k;}}
gl_FragColor=vec4(o/max(w,.001),1.);}`}),q=new THREE.Mesh(new THREE.PlaneGeometry(2,2),m),S=new THREE.Scene;q.frustumCulled=false;S.add(q);R.setRenderTarget(flat);R.render(S,new THREE.Camera);R.setRenderTarget(null);m.dispose();q.geometry.dispose()}
/** Furniture you can move. The floor was lit as if the room were empty, so each piece carries its own soft shadow. */
function furniture(list,groups){const r=Math.PI/180,flat=new THREE.PlaneGeometry(1,1).rotateX(-Math.PI/2),a=new THREE.Matrix4,b=new THREE.Matrix4;
 return list.map(info=>{const g=groups.get(info.id);if(!g)return null;const{x:x0,y:y0,rot:r0,w,d,h}=info,m=8,N=32,px=new Uint8Array(N*N*4),fade=(t,len)=>{const s=Math.min(1,Math.min(t,1-t)*len/(m+2));return s*s*(3-2*s)};
  for(let j=0;j<N;j++)for(let i=0;i<N;i++)px[(j*N+i)*4+3]=255*fade((i+.5)/N,w+m*2)*fade((j+.5)/N,d+m*2);const t=new THREE.DataTexture(px,N,N);t.magFilter=t.minFilter=THREE.LinearFilter;t.needsUpdate=true;
  const s=new THREE.Mesh(flat,new THREE.MeshBasicMaterial({map:t,transparent:true,opacity:Math.min(.6,.3+h/80),depthWrite:false,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));s.scale.set(w+m*2,1,d+m*2);s.position.set(x0,.1,y0);s.rotation.y=-r0*r;s.renderOrder=1;if(!info.fixed)g.add(s);
  return{...info,shown:true,show(v){this.shown=v;g.visible=v},place(x,y,rot){this.x=x;this.y=y;this.rot=rot;g.matrix.makeTranslation(x,0,y).multiply(a.makeRotationY(-(rot-r0)*r)).multiply(b.makeTranslation(-x0,0,-y0));g.matrixWorldNeedsUpdate=true}}}).filter(Boolean)}
export async function start({canvas,say,mark,shot}){
 const R=new THREE.WebGLRenderer({canvas,antialias:true,alpha:false,stencil:false,powerPreference:'high-performance'});R.toneMapping=THREE.AgXToneMapping;R.toneMappingExposure=1.7;R.sortObjects=true;
 const S=new THREE.Scene,cam=new THREE.PerspectiveCamera(68,1,2,900);S.background=new THREE.Color('#0b0a09');S.matrixAutoUpdate=false;
 const a=await(window.PACK||fetch(new URL(`../assets/models-${fine?'fine':'light'}.bin?`+SIZE,import.meta.url)));if(!a.ok)throw Error('the models did not load');let got=0;
 const buf=await new Response(a.body.pipeThrough(new TransformStream({transform(c,q){got+=c.byteLength;say(Math.min(1,got/SIZE)*.8);q.enqueue(c)}})).pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();mark('download');
 const hl=new Uint32Array(buf,0,1)[0],head=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,4,hl))),B=4+hl,by=([o,n])=>new Uint8Array(buf,B+o,n);
 const pic=async(b,srgb,wrap)=>{const t=new THREE.Texture(await createImageBitmap(new Blob([by(b)],{type:'image/webp'}),{premultiplyAlpha:'none',colorSpaceConversion:'none'}));t.flipY=false;t.colorSpace=srgb?THREE.SRGBColorSpace:THREE.NoColorSpace;if(wrap)[t.wrapS,t.wrapT]=wrap;t.anisotropy=srgb?fine?8:4:1;t.generateMipmaps=srgb;if(!srgb)t.minFilter=THREE.LinearFilter;t.onUpdate=()=>{t.onUpdate=null;t.image.close()};/* the graphics card has its own copy now */t.needsUpdate=true;return t};
 const[tex,floorLight]=await Promise.all([Promise.all(head.tex.map(t=>pic(t.b,!t.lin,t.w))),pic(head.floorLight,false),MD.ready]);mark('pictures');
 const env={value:null},envOn={value:0},mats=new Map,ceil=[],mirrors=[];
 const material=p=>{const key=[p.map,p.glow,p.clear,p.cut,p.mirror,p.two,p.decal,p.floor].join();if(mats.has(key))return mats.get(key);
  const defines={BOX:head.box.map(v=>v.toFixed(1)).join()},uniforms={env,envOn};if(p.map>=0){defines.MAP='';uniforms.map={value:tex[p.map]};uniforms.range={value:new THREE.Vector4(...head.tex[p.map].r)}}if(p.glow)defines.GLOWS='';if(p.cut)defines.CUT=p.cut.toFixed(3);if(p.clear)defines.CLEAR='';if(p.decal)defines.DECAL='';else if(!p.floor&&!p.ceil&&(p.glow||p.sheet))defines.LAYER='';if(p.floor){defines.FLOOR='';uniforms.floorLight={value:floorLight}}if(p.mirror)defines.MIRROR='';
  const m=new THREE.ShaderMaterial({vertexShader:VERT,fragmentShader:FRAG,defines,uniforms,transparent:p.clear,depthWrite:!p.clear||p.cut>0,side:p.two?THREE.DoubleSide:THREE.FrontSide});m.forceSinglePass=true;
  if(p.mirror){const{on,map,mtx}=reflector(m,{w:fine?512:320,h:fine?1024:640,samples:0,every:2});uniforms.reflOn=on;uniforms.reflMap=map;uniforms.reflMtx=mtx;mirrors.push(m)}mats.set(key,m);return m};
 const groups=new Map,groupOf=id=>{if(!groups.has(id)){const g=new THREE.Group;g.matrixAutoUpdate=false;S.add(g);groups.set(id,g)}return groups.get(id)};
 let t0=performance.now(),done=0;
 for(const p of head.parts){const n=p.n,get=(src,size,T)=>{const u=new Uint8Array(n*size);MD.decodeVertexBuffer(u,n,size,by(src));return new T(u.buffer)},g=new THREE.BufferGeometry;
  g.setAttribute('position',new THREE.BufferAttribute(get(p.p,8,Int16Array),4,true));
  // glass.js reads the facing direction under its usual name
  const turn=new THREE.BufferAttribute(get(p.nr,4,Int8Array),4,true);g.setAttribute('turn',turn);if(p.mirror)g.setAttribute('normal',turn);
  g.setAttribute('tint',new THREE.BufferAttribute(get(p.co,4,Uint8Array),4,true));g.setAttribute('lit',new THREE.BufferAttribute(get(p.li,4,Uint8Array),4,true));if(p.uv)g.setAttribute('spot',new THREE.BufferAttribute(get(p.uv,4,Uint16Array),2,true));
  const size=p.wide?4:2,ix=new Uint8Array(p.ni*size);MD.decodeIndexBuffer(ix,p.ni,size,by(p.ix));g.setIndex(new THREE.BufferAttribute(p.wide?new Uint32Array(ix.buffer):new Uint16Array(ix.buffer),1));
  const e=new THREE.Mesh(g,material(p));e.position.fromArray(p.c);e.scale.setScalar(p.s);e.updateMatrix();e.matrixAutoUpdate=false;e.name=p.name;e.renderOrder=p.decal?1:0;(p.item?groupOf(p.item):S).add(e);if(p.ceil)ceil.push(e);
  // hand the memory back once the graphics card has it
  if(!p.mirror){g.computeBoundingSphere();for(const k in g.attributes)g.attributes[k].onUpload(function(){this.array=null});g.index.onUpload(function(){this.array=null})}
  done++;if(!shot&&performance.now()-t0>60){say(.85+done/head.parts.length*.1);await new Promise(r=>setTimeout(r));t0=performance.now()}}
 const items=furniture(head.items||[],groups);mark('models');const cube=new THREE.WebGLCubeRenderTarget(128,{type:THREE.HalfFloatType,generateMipmaps:true,minFilter:THREE.LinearMipmapLinearFilter}),flat=new THREE.WebGLRenderTarget(1024,128,{type:THREE.HalfFloatType,depthBuffer:false}),blank=new THREE.DataTexture(new Uint8Array(4),1,1),eye=new THREE.CubeCamera(2,900,cube);blank.needsUpdate=true;env.value=blank;
 if(!shot)await R.compileAsync(S,cam);mark('shaders');eye.position.set(125,50,85);S.add(eye);eye.update(R,S);S.remove(eye);blur(R,cube,flat);cube.dispose();env.value=flat.texture;envOn.value=1.1;mark('light');
 return{R,S,cam,ceil,items,maxRatio:fine?2.5:1.75,minRatio:.8,still:false,resize(w,h,ratio){R.setPixelRatio(ratio);R.setSize(w,h,false)},render(last){for(const m of mirrors)m.userData.fresh=last;R.render(S,cam)}}}
