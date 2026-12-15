// High graphics, for computers: live lamps with soft shadows, contact shading, glow and reflections.
import * as THREE from 'three';
import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/addons/postprocessing/RenderPass.js';
import {GTAOPass} from 'three/addons/postprocessing/GTAOPass.js';
import {UnrealBloomPass} from 'three/addons/postprocessing/UnrealBloomPass.js';
import {OutputPass} from 'three/addons/postprocessing/OutputPass.js';
import {SMAAPass} from 'three/addons/postprocessing/SMAAPass.js';
import {room,lights} from './room.js';
import {build} from './objects.js';
import {list} from './list.js';
import {open as openPack} from './pack.js';
import packs from './packs.js';
/** live: build every model from its code instead of using the saved ones. */
export async function start({canvas,say,mark,shot,live,changed}){
 const R=new THREE.WebGLRenderer({canvas,antialias:false,powerPreference:'high-performance'});R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.shadowMap.autoUpdate=false;R.toneMapping=THREE.AgXToneMapping;R.toneMappingExposure=1.7;
 const S=new THREE.Scene;S.background=new THREE.Color('#0b0a09');const cam=new THREE.PerspectiveCamera(68,1,1,900),shell=room();S.add(shell);mark('room');lights(S,true);
 const things=[],pause=()=>shot?0:new Promise(r=>setTimeout(r)),saved=packs.high&&!live?await openPack(new URL('../assets/models-high.bin?'+packs.high,import.meta.url),packs.high,t=>say(t*.7)).catch(e=>{console.warn(e);return null}):null;mark('download');
 let made=0,shown=0;for(const i of list){const g=saved&&saved(i)||await build(i);made++;const o=new THREE.Group;o.add(g);o.position.set(i.x,i.z||0,i.y);o.rotation.y=-(i.rot||0)*Math.PI/180;o.userData=i;S.add(o);things.push(o);if(performance.now()-shown>120){say((saved?.7:0)+made/list.length*(saved?.25:.95));await pause();shown=performance.now()}}mark('models');
 // reflections come from the room itself
 const size=256,warm=new THREE.WebGLRenderTarget(8,8,{type:THREE.HalfFloatType});{const p=new THREE.PMREMGenerator(R);S.environment=p.fromScene(new THREE.Scene,0,1,10,{size}).texture;S.environmentIntensity=0;p.dispose()}
 R.setRenderTarget(warm);if(!shot)await R.compileAsync(S,cam);R.setRenderTarget(null);mark('shaders');R.shadowMap.needsUpdate=true;{const p=new THREE.PMREMGenerator(R);S.environment=p.fromScene(S,0,1,900,{size,position:new THREE.Vector3(125,50,85)}).texture;S.environmentIntensity=1.1;p.dispose()}mark('light');
 addEventListener('tex',changed);
 const comp=new EffectComposer(R,new THREE.WebGLRenderTarget(1,1,{type:THREE.HalfFloatType}));comp.addPass(new RenderPass(S,cam));const ao=new GTAOPass(S,cam,1,1);ao.updateGtaoMaterial({radius:9,distanceExponent:1.4,thickness:6,scale:1.25,samples:12,screenSpaceRadius:false});ao.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:5,rings:2,samples:12});comp.addPass(ao);comp.addPass(new UnrealBloomPass(new THREE.Vector2(1,1),.16,.5,1.6));comp.addPass(new OutputPass);comp.addPass(new SMAAPass);
  // furniture you can move (the things the first version had)
 const items=things.filter(o=>o.userData.id||o.userData.file==='floorstuff').map(o=>{const i=o.userData;return{id:i.id||100,name:i.name,x:i.x,y:i.y,w:i.w,d:i.d,h:i.h,rot:i.rot||0,loose:!!i.loose||!i.id,fixed:!i.id,shown:true,
  place(x,y,rot){this.x=x;this.y=y;this.rot=rot;o.position.x=x;o.position.z=y;o.rotation.y=-rot*Math.PI/180;R.shadowMap.needsUpdate=true},show(v){this.shown=v;o.visible=v;R.shadowMap.needsUpdate=true}}});
 return{R,S,cam,things,items,comp,ceil:[shell.userData.ceil],maxRatio:1.5,minRatio:.5,still:true,resize(w,h,ratio){R.setPixelRatio(ratio);R.setSize(w,h,false);comp.setPixelRatio(ratio);comp.setSize(w,h)},render(){comp.render()}}}
