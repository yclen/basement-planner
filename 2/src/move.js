// Moving furniture and ready-made layouts.
// Move things: seen from above, press on a piece to pick it, drag to move it, turn it with the buttons (or Q and E).
// A layout is {id: [x, y, turn]} for pieces that moved, or {id: 0} for pieces put away. It is kept in this browser.
import * as THREE from 'three';
import {W,D,SW} from './dims.js';
import PRESETS from './presets.js';
const NAME='basement2-layout-name',KEY='basement2-layout',MINE='basement2-mine',STEP=15,$=s=>document.querySelector(s);
export function setup({V,cam,cv,changed,setOver,isOver,store,orb}){
 const items=V.items||[];if(!items.length){$('#move').hidden=$('#layouts').hidden=true;return{active:false,down:()=>false,move(){},up(){},tap(){},hover(){}}}
 const read=k=>{try{return JSON.parse(store.get(k)||'null')}catch{return null}};
 const home=new Map(items.map(i=>[i.id,[i.x,i.y,i.rot]]));
 const r=Math.PI/180,fit=(i,x,y)=>{const c=Math.abs(Math.cos(i.rot*r)),s=Math.abs(Math.sin(i.rot*r)),hx=Math.min(W/2,c*i.w/2+s*i.d/2),hz=Math.min((D+SW)/2,s*i.w/2+c*i.d/2);return[Math.max(hx,Math.min(W-hx,x)),Math.max(hz,Math.min(D+SW-hz,y))]};
 const put=(i,x,y,rot)=>{rot=((rot%360)+360)%360;i.rot=rot;[x,y]=fit(i,x,y);i.place(x,y,rot)};
 const now=()=>{const o={};for(const i of items){const[x,y,t]=home.get(i.id);if(!i.shown)o[i.id]=0;else if(Math.abs(i.x-x)>.01||Math.abs(i.y-y)>.01||i.rot!==t)o[i.id]=[+i.x.toFixed(1),+i.y.toFixed(1),i.rot]}return o};
 const apply=L=>{for(const i of items){const v=L[i.id];i.show(v!==0);if(v)put(i,...v);else i.place(...home.get(i.id))}};
 /** mine: true when the change was made by hand, so it is also kept as "Your layout". */
 const save=mine=>{const o=now();store.set(KEY,JSON.stringify(o));if(mine){store.set(MINE,JSON.stringify(o));store.set(NAME,'Your layout')}$('#mvreset').disabled=!Object.keys(o).length};
 apply(read(KEY)||{});
 // the outline around the picked piece shows through everything
 const box=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(1,1,1).translate(0,.5,0)),new THREE.LineBasicMaterial({color:'#c8f03c',depthTest:false,transparent:true,toneMapped:false}));box.renderOrder=999;box.visible=false;V.S.add(box);
 const ray=new THREE.Raycaster,v2=new THREE.Vector2,inv=new THREE.Matrix4,m=new THREE.Matrix4,local=new THREE.Ray,hitAt=new THREE.Vector3,bb=new THREE.Box3;
 let on=false,wasOver=false,pick=null,drag=null;
 const show=()=>{const has=!!pick;$('#mvname').textContent=has?pick.name:'Press on something to pick it, then drag it.';for(const id of['mvl','mvr','mvaway','mvback'])$('#'+id).hidden=!has;$('#mvreset').hidden=has;
  if(has){box.visible=true;box.scale.set(pick.w+1.5,pick.h+1,pick.d+1.5);box.position.set(pick.x,0,pick.y);box.rotation.y=-pick.rot*r;const[x,y,t]=home.get(pick.id);$('#mvback').disabled=Math.abs(pick.x-x)<.01&&Math.abs(pick.y-y)<.01&&pick.rot===t}else box.visible=false;changed()};
 const aimRay=e=>{const b=cv.getBoundingClientRect();v2.set((e.clientX-b.left)/b.width*2-1,-(e.clientY-b.top)/b.height*2+1);cam.updateMatrixWorld();ray.setFromCamera(v2,cam);return ray.ray};
 /** The nearest piece under the pointer, and where on it. */
 function find(e){const R=aimRay(e);let best=null,far=1e9;for(const i of items){if(!i.shown||i.fixed)continue;m.makeTranslation(i.x,0,i.y).multiply(inv.makeRotationY(-i.rot*r));local.copy(R).applyMatrix4(inv.copy(m).invert());bb.min.set(-i.w/2,0,-i.d/2);bb.max.set(i.w/2,i.h,i.d/2);
  if(local.intersectBox(bb,hitAt)){hitAt.applyMatrix4(m);const t=hitAt.distanceTo(R.origin);if(t<far){far=t;best={i,at:hitAt.clone()}}}}return best}
 const turn=k=>{if(!pick)return;put(pick,pick.x,pick.y,Math.round((pick.rot+k*STEP)/STEP)*STEP);save(true);show()};
 function start(){menu(false);on=true;wasOver=isOver();setOver(true);/* tall phone screens: start closer, so things are big enough to press on */if(innerWidth<innerHeight&&orb){orb.d=Math.min(orb.d,230);orb.pitch=Math.max(orb.pitch,70)}document.body.classList.add('moving');$('#mv').hidden=false;pick=null;save();show()}
 function stop(){on=false;pick=null;drag=null;document.body.classList.remove('moving');$('#mv').hidden=true;cv.style.cursor='';setOver(wasOver);show()}
 $('#move').onclick=()=>on?stop():start();$('#mvdone').onclick=stop;$('#mvl').onclick=()=>turn(-1);$('#mvr').onclick=()=>turn(1);
 $('#mvback').onclick=()=>{if(!pick)return;pick.place(...home.get(pick.id));save(true);show()};
 $('#mvaway').onclick=()=>{if(!pick)return;pick.show(false);pick=null;save(true);show()};
 $('#mvreset').onclick=()=>{if(!confirm('Put everything back where it really is?'))return;apply({});save();store.set(NAME,'Today');show()};
 // ---------- ready-made layouts ----------
 const keep=f=>Object.fromEntries(items.filter(f).map(i=>[i.id,0]));
 const LAYOUTS=[['Today','How it really is now',()=>({})],['Cleaned up','Loose boxes and small things put away',()=>keep(i=>i.loose)],['Empty','Nothing but the room',()=>keep(()=>true)],...Object.entries(PRESETS).map(([n,L])=>[n,'',()=>L])];
 const menu=v=>{const t=$('#bar').getBoundingClientRect().bottom+8;$('#lay').style.top=t+'px';$('#lay').style.maxHeight=`calc(100vh - ${t+12}px)`;$('#lay').hidden=!v;$('#layouts').setAttribute('aria-expanded',v)};
 function drawMenu(){const mine=read(MINE),list=[...(mine?[['Your layout','The last one you moved by hand',()=>mine]]:[]),...LAYOUTS],cur=store.get(NAME)||(Object.keys(now()).length?'':'Today');
  $('#lay').replaceChildren(...list.map(([name,note,get])=>{const b=document.createElement('button');b.innerHTML='<b></b><small></small>';b.firstChild.textContent=name;b.lastChild.textContent=note;b.setAttribute('aria-pressed',name===cur);
   b.onclick=()=>{apply(get());pick=null;save();store.set(NAME,name);menu(false);show();say(name)};return b}))}
 const say=t=>{const h=$('#hint');h.textContent=t;h.classList.remove('gone');clearTimeout(say.t);say.t=setTimeout(()=>h.classList.add('gone'),2200)};
 $('#layouts').onclick=e=>{e.stopPropagation();const open=$('#lay').hidden;if(open)drawMenu();menu(open)};
 addEventListener('pointerdown',e=>{if(!$('#lay').hidden&&!e.target.closest('#lay,#layouts'))menu(false)});
 addEventListener('keydown',e=>{if(e.code==='Escape'&&!$('#lay').hidden){menu(false);return}if(!on||e.ctrlKey||e.metaKey)return;if(e.code==='KeyQ')turn(-1);else if(e.code==='KeyE')turn(1);else if(e.code==='Escape'){if(pick){pick=null;show()}else stop()}});
 // a link can open one of them: ?layout=gym-by-window
 {const want=new URLSearchParams(location.search).get('layout'),slug=t=>t.toLowerCase().replace(/[^a-z]+/g,'-'),l=want&&LAYOUTS.find(l=>slug(l[0])===want);if(l)apply(l[2]())}
 return{get active(){return on},
  /** Pointer pressed: true when it took hold of a piece (then the view doesn't turn). */
  down(e){if(!on)return false;const f=find(e);if(!f)return false;pick=f.i;const p=new THREE.Plane(new THREE.Vector3(0,1,0),-f.at.y),g=new THREE.Vector3;aimRay(e).intersectPlane(p,g);drag={id:e.pointerId,plane:p,dx:pick.x-g.x,dz:pick.y-g.z,moved:false};cv.style.cursor='grabbing';show();return true},
  move(e){if(!drag||e.pointerId!==drag.id)return;const g=new THREE.Vector3;if(!aimRay(e).intersectPlane(drag.plane,g))return;put(pick,g.x+drag.dx,g.z+drag.dz,pick.rot);drag.moved=true;show()},
  up(e){if(!drag||e.pointerId!==drag.id)return;const moved=drag.moved;drag=null;cv.style.cursor='grab';if(moved)save(true);show()},
  /** A short tap on empty floor lets go of the picked piece. */
  tap(){if(on&&pick){pick=null;show()}},
  hover(e){if(on&&!drag&&e.pointerType==='mouse')cv.style.cursor=find(e)?'grab':''}}}
