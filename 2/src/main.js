// Walking, looking and buttons. The picture itself comes from light.js (phones) or high.js (computers).
import {W,D,T,X1} from './dims.js';
const WALK='Click to start. Move the mouse to look, W A S D to walk, Shift to run. Esc gives your mouse back.',touch=matchMedia('(pointer:coarse)').matches;
const $=s=>document.querySelector(s),q=new URLSearchParams(location.search),store={get:k=>{try{return localStorage.getItem(k)}catch{return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch{}}};
const hi=window.HIGH,top=hi||window.FINE,marks={},mark=k=>marks[k]=Math.round(performance.now()),status=$('#load');$('#quality').textContent='Graphics: '+(top?'high':'light');mark('start');
let dirty=true;const V=await(await import(hi?'./high.js':'./light.js')).start({canvas:$('#view'),shot:q.has('shot'),live:q.has('live'),mark,changed:()=>dirty=true,say:t=>status.textContent='Loading the basement… '+Math.round(t*100)+'%'});
const{cam,R}=V,cv=R.domElement;
// Sharpness. High: full when still, lower while moving. Light: one steady size that only drops if the phone can't keep up.
const start=Math.min(devicePixelRatio||1,V.maxRatio),key='basement2-ratio'+(window.FINE?'-fine':'');let ratio=V.still?1:Math.min(1,+store.get(key)||1),moving=false,moveScale=.85,times=[];
function size(){const w=innerWidth,h=innerHeight;V.resize(w,h,Math.max(Math.min(start,V.minRatio),start*(V.still?moving?moveScale:1:ratio)));cam.aspect=w/h;cam.fov=w<h?78:64;cam.updateProjectionMatrix();dirty=true}addEventListener('resize',size);size();
function pace(ms){if(ms>250)return;times.push(ms);if(times.length<45)return;const s=times.sort((a,b)=>a-b),mid=s[22],slow=s[36];times=[];
 if(V.still){if(mid>29&&moveScale>V.minRatio){moveScale=Math.max(V.minRatio,moveScale-.1);size()}else if(slow<18&&moveScale<1){moveScale=Math.min(1,moveScale+.05);size()}}
 else if(mid>19.5&&start*ratio>V.minRatio){ratio*=.85;store.set(key,ratio.toFixed(2));size()}}
// walking
const me={x:X1+17,z:D+12,y:66,yaw:50,pitch:-7},aimAt={yaw:me.yaw,pitch:me.pitch},speed={x:0,z:0},keys=new Set,stick={x:0,y:0};let run=false,over=false,orb={yaw:30,pitch:62,d:330};
const c=(q.get('cam')||'').split(',').map(Number);if(c.length===5){[me.x,me.y,me.z,me.yaw,me.pitch]=c;aimAt.yaw=me.yaw;aimAt.pitch=me.pitch}if(q.has('above')){over=true;[orb.yaw,orb.pitch,orb.d]=q.get('above').split(',').map(Number)}
const K={KeyW:'f',ArrowUp:'f',KeyS:'b',ArrowDown:'b',KeyA:'l',ArrowLeft:'l',KeyD:'r',ArrowRight:'r'};
addEventListener('keydown',e=>{run=e.shiftKey;if(K[e.code]&&!e.ctrlKey){keys.add(K[e.code]);e.preventDefault()}});addEventListener('keyup',e=>{run=e.shiftKey;keys.delete(K[e.code])});addEventListener('blur',()=>{keys.clear();run=false});
// Mouse: one click hands it to the 3D view, then moving it looks around. Esc gives it back. If the browser refuses, dragging still works.
const held=()=>document.pointerLockElement===cv,grab=()=>{try{cv.requestPointerLock()?.catch?.(()=>{})}catch{}};let everHeld=false;
document.addEventListener('pointerlockerror',()=>{if(!everHeld&&!over){$('#hint').textContent='Drag to look around. W A S D to walk, Shift to run.';$('#hint').classList.remove('gone');setTimeout(()=>$('#hint').classList.add('gone'),5000)}});
document.addEventListener('pointerlockchange',()=>{ptr.clear();everHeld||=held();$('#hint').classList.toggle('gone',held())});
document.addEventListener('mousemove',e=>{if(!held()||over)return;const k=.11*cam.fov/64,cap=v=>Math.max(-250,Math.min(250,v));me.yaw=aimAt.yaw-=cap(e.movementX)*k;me.pitch=aimAt.pitch=Math.max(-85,Math.min(85,aimAt.pitch-cap(e.movementY)*k));dirty=true});
let mover={down:()=>false,move(){},up(){},tap(){},hover(){}};// furniture moving, set up below
const pad=$('#stick'),knob=pad.firstElementChild,ptr=new Map,reach=46;
const letGo=()=>{stick.x=stick.y=0;knob.style.transform='';pad.classList.remove('on')};
cv.addEventListener('pointerdown',e=>{if(held())return;if(mover.down(e)){try{cv.setPointerCapture(e.pointerId)}catch{}ptr.set(e.pointerId,{x:e.clientX,y:e.clientY,x0:e.clientX,y0:e.clientY,item:true});return}if(e.pointerType==='mouse'&&!over){cv.focus();grab()}else try{cv.setPointerCapture(e.pointerId)}catch{}const walk=e.pointerType==='touch'&&!over&&e.clientX<innerWidth*.45&&e.clientY>innerHeight*.5&&![...ptr.values()].some(p=>p.walk);ptr.set(e.pointerId,{x:e.clientX,y:e.clientY,x0:e.clientX,y0:e.clientY,walk});if(walk){pad.style.left=e.clientX+'px';pad.style.top=e.clientY+'px';pad.classList.add('on')}$('#hint').classList.add('gone')});
let pinch=0;
cv.addEventListener('pointermove',e=>{const p=ptr.get(e.pointerId);if(!p){mover.hover(e);return}if(held())return;if(p.item){mover.move(e);return}if(ptr.size>1&&[...ptr.values()].some(q=>q.item))return;const dx=e.clientX-p.x,dy=e.clientY-p.y;p.x=e.clientX;p.y=e.clientY;
 if(p.walk){let x=(p.x-p.x0)/reach,y=(p.y-p.y0)/reach;const l=Math.hypot(x,y);if(l>1){x/=l;y/=l}stick.x=x;stick.y=y;knob.style.transform=`translate(${x*reach}px,${y*reach}px)`}
 else if(over){const two=[...ptr.values()];if(two.length===2){const d=Math.hypot(two[0].x-two[1].x,two[0].y-two[1].y);if(pinch)orb.d=Math.max(120,Math.min(520,orb.d*pinch/d));pinch=d}else{orb.yaw-=dx*.3;orb.pitch=Math.max(42,Math.min(88,orb.pitch+dy*.3))}}
 else{const k=e.pointerType==='touch'?.26:.2;aimAt.yaw+=dx*k;aimAt.pitch=Math.max(-80,Math.min(80,aimAt.pitch+dy*k))}dirty=true});
for(const t of['pointerup','pointercancel'])cv.addEventListener(t,e=>{const p=ptr.get(e.pointerId);if(p?.walk)letGo();if(p?.item)mover.up(e);else if(p&&t==='pointerup'&&Math.hypot(p.x-p.x0,p.y-p.y0)<8)mover.tap();ptr.delete(e.pointerId);pinch=0});
cv.addEventListener('wheel',e=>{e.preventDefault();if(over)orb.d=Math.max(120,Math.min(520,orb.d*(1+e.deltaY*.001)));else cam.fov=Math.max(25,Math.min(80,cam.fov+e.deltaY*.02)),cam.updateProjectionMatrix();dirty=true},{passive:false});
const setOver=v=>{over=v;if(v&&held())document.exitPointerLock();if(!touch)$('#hint').textContent=v?'Drag to turn the view. Scroll to zoom.':WALK;for(const o of V.ceil)o.visible=!v;$('#over').textContent=over?'Walk inside':'See it from above';letGo();dirty=true};setOver(over);
$('#over').onclick=()=>{setOver(!over);cv.focus()};
mover=(await import('./move.js')).setup({V,cam,cv,store,orb,changed:()=>dirty=true,setOver,isOver:()=>over});
$('#quality').onclick=()=>{store.set('basement2-quality',top?'light':'high');const u=new URL(location);for(const k of['low','fine','high'])u.searchParams.delete(k);location.href=u};
function aim(){const r=Math.PI/180;if(over){const a=orb.yaw*r,p=orb.pitch*r,far=orb.d*Math.max(1,1.25/cam.aspect),end=Math.max(900,far+350);if(cam.far!==end){cam.far=end;cam.updateProjectionMatrix()}cam.position.set(W/2+Math.sin(a)*Math.cos(p)*far,20+Math.sin(p)*far,100+Math.cos(a)*Math.cos(p)*far);cam.lookAt(W/2,20,100)}else{if(cam.far!==900){cam.far=900;cam.updateProjectionMatrix()}cam.position.set(me.x,me.y,me.z);cam.rotation.set(me.pitch*r,me.yaw*r,0,'YXZ')}}
/** Move by dt seconds. Returns true while anything is still moving. */
function step(dt){if(over)return false;let on=false;
 const k=n=>keys.has(n)?1:0,f=k('f')-k('b')-stick.y,s=k('r')-k('l')+stick.x,a=me.yaw*Math.PI/180,l=Math.max(1,Math.hypot(f,s)),v=(run?125:66)/l,wx=(-Math.sin(a)*f+Math.cos(a)*s)*v,wz=(-Math.cos(a)*f-Math.sin(a)*s)*v,ease=1-Math.exp(-dt*11);
 speed.x+=(wx-speed.x)*ease;speed.z+=(wz-speed.z)*ease;if(Math.hypot(speed.x,speed.z)>.4||f||s){/* you walk through things; only the outer walls stop you */me.x+=speed.x*dt;me.z+=speed.z*dt;me.x=Math.max(7,Math.min(W-7,me.x));me.z=Math.max(7,Math.min(T-7,me.z));on=true}else speed.x=speed.z=0;
 const y=aimAt.yaw-me.yaw,p=aimAt.pitch-me.pitch,q=1-Math.exp(-dt*30);if(Math.abs(y)+Math.abs(p)>.02){me.yaw+=y*q;me.pitch+=p*q;on=true}else{me.yaw=aimAt.yaw;me.pitch=aimAt.pitch}return on}
// Draws only when something changed, so a phone that is lying still uses no battery.
let last=0,lastMove=0,settled=true;function frame(t){requestAnimationFrame(frame);const gap=t-last,dt=Math.min(.05,gap/1000);last=t;if(step(dt))dirty=true;
 if(!dirty){times.length=0;if(!settled&&t-lastMove>(V.still?180:0)){settled=true;if(moving){moving=false;if(V.still)size()}aim();V.render(true);dirty=false}return}
 if(!settled)pace(gap);else if(V.still&&!moving&&lastMove){moving=true;size()}dirty=false;settled=false;lastMove=t;aim();V.render(false)}
const loaded=Math.round(performance.now());document.body.classList.add('ready');setTimeout(()=>{try{sessionStorage.removeItem('basement2-trying')}catch{}},4000);if(q.has('shot'))document.body.classList.add('shot');requestAnimationFrame(frame);
// average milliseconds per frame, waiting for the graphics card to really finish; cpu = the part the processor needs
const bench=(n=20)=>{const gl=R.getContext(),px=new Uint8Array(4);let cpu=0;const draw=()=>{const t=performance.now();aim();V.render(false);cpu+=performance.now()-t;R.setRenderTarget(null);gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,px)};draw();draw();cpu=0;const t=performance.now();for(let i=0;i<n;i++)draw();return{ms:Math.round((performance.now()-t)/n*100)/100,cpu:Math.round(cpu/n*100)/100}};
window.B={loaded,marks,bench,step,me,aimAt,orb,V,...V,size,setOver,state:()=>({moving,moveScale,ratio,size:[cv.width,cv.height]}),redraw:()=>dirty=true,info:()=>({...R.info.render,...R.info.memory,programs:R.info.programs.length}),view:(x,y,z,yaw,pitch)=>{Object.assign(me,{x,y,z,yaw,pitch});Object.assign(aimAt,{yaw,pitch});dirty=true}};
