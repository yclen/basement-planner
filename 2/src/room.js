// The basement shell: floor, walls, ceiling, stairs, pipes, lights, wall art. Plan: x = west to east, z = north to south.
import {THREE,builder,bake,M,mat,TEX,noise,rng,pixelTex} from './kit.js';
import {photo} from './art.js';
import {W,D,S,H,SW,LEDGE,T,X1,X0} from './dims.js';
const LIME=[158,200,18];
function floorMaps(){const n=1536,r=rng(9),chips=Array.from({length:150},()=>[r(0,n),r(0,n),r(2,15)*(r()>.85?2:1),r(.5,1),r()]),pale=document.createElement('canvas');pale.width=pale.height=n;const x=pale.getContext('2d',{willReadFrequently:true});x.fillStyle='#000';x.fillRect(0,0,n,n);
 for(const[a,b,c,k,t]of chips){x.fillStyle=t>.8?'#0f0':'#f00';x.beginPath();for(let i=0;i<16;i++){const g=i/16*Math.PI*2,q=c*(.55+.6*Math.abs(noise(a+i*31,b+i*17))+.2);x.lineTo(a+Math.cos(g)*q*k,b+Math.sin(g)*q)}x.fill()}
 x.strokeStyle='#00f';for(let i=0;i<420;i++){x.globalAlpha=r(.1,.5);x.lineWidth=r(.5,1.6);const a=r(0,n),b=r(0,n),g=r(0,7),l=r(8,90);x.beginPath();x.moveTo(a,b);x.quadraticCurveTo(a+Math.cos(g)*l*.5+r(-9,9),b+Math.sin(g)*l*.5+r(-9,9),a+Math.cos(g)*l,b+Math.sin(g)*l);x.stroke()}x.globalAlpha=1;
 const m=x.getImageData(0,0,n,n).data,at=(i,j,c)=>m[(j*n+i)*4+c]/255;const mk=(f,color)=>pixelTex(n,n,f,{inches:W,inchesY:D+SW,color});
 const dust=(i,j)=>Math.max(0,noise(i*.33,j*.33)*1.1+noise(i*2,j*2)*.5-.42);
 return{map:mk((i,j)=>{const b=.86+.2*noise(i*.4,j*.4)+.07*noise(i*4,j*4),c=at(i,j,0),g=at(i,j,1),s=at(i,j,2),u=dust(i,j)*.07+s*.26;let q=[30*b,46*b,132*b];q=q.map((v,k)=>v+([150,155,175][k]-v)*Math.min(.6,u));if(c)q=q.map((v,k)=>v+([188,176,150][k]-v)*c);if(g)q=q.map((v,k)=>v+([112,140,112][k]-v)*g);return q},true),
 roughnessMap:mk((i,j)=>Math.min(1,.34+.16*noise(i*.6,j*.6)+dust(i,j)*.5+at(i,j,0)*.5+at(i,j,1)*.4+at(i,j,2)*.2)),bumpMap:mk((i,j)=>.6+.14*noise(i*1.5,j*1.5)+.05*noise(i*7,j*7)-at(i,j,0)*.3-at(i,j,1)*.2)}}
const plaster=(rgb,w=110)=>({map:pixelTex(512,512,(i,j)=>{const n=noise(i*.5,j*.5),f=noise(i*3,j*3),q=.95+.09*n+.04*f;return rgb.map(v=>v*q)},{inches:w,color:true}),bumpMap:pixelTex(512,512,(i,j)=>.5+.35*noise(i,j)+.12*noise(i*5,j*5),{inches:w}),bumpScale:3.5});
export function room(){const b=builder(),m={};
 const lime=mat({...plaster(LIME),roughness:.55}),grey=mat({...plaster([112,113,116]),roughness:.93}),conc=mat({...plaster([88,90,94],90),roughness:.9}),blue=M.painted('#1f5cb0',.3),deep=M.painted('#1b4a94',.33),joist=M.wood('#4b3322',.85),brown=mat({color:'#33211a',roughness:.5,bumpMap:TEX.smudge(),bumpScale:.6,roughnessMap:TEX.smudge()}),cream=M.painted('#dedac9',.5),white=M.painted('#d9d9d2',.4),steel=M.metal('#8a8f94',.5),black=M.plastic('#17181b'),cable=mat({color:'#1a1a1c',roughness:.6}),wcable=mat({color:'#c9c5b8',roughness:.6});
 // floor
 const fm=floorMaps();for(const k in fm)fm[k].offset.y=0;b.box(W,2,D+SW,[W/2,-1,(D+SW)/2],mat({...fm,roughness:1.15,bumpScale:.45,metalness:0}));b.box(W,2,S,[W/2,-1,D+SW+S/2],conc);
 // walls, thicker below the ledge
 const top=H+9;b.box(W+30,LEDGE,15,[W/2,LEDGE/2,-7.5],lime);b.box(W+30,top-LEDGE,10,[W/2,(top+LEDGE)/2,-10],lime);
 b.box(15,LEDGE,D,[-7.5,LEDGE/2,D/2],lime);b.box(10,top-LEDGE,D,[-10,(top+LEDGE)/2,D/2],lime);b.box(10,top,T-D,[-5,top/2,(T+D)/2],grey);
 b.box(10,top,D+SW,[W+5,top/2,(D+SW)/2],lime);b.box(10,top,S,[W+5,top/2,T-S/2],grey);b.box(W+20,top,10,[W/2,top/2,T+5],grey);
 // rough dark edge where the paint stops under the ceiling
 {const pts=(l,s)=>{const a=[[0,0]];for(let x=0;x<=l;x+=2.5)a.push([x,-2.2-2.2*Math.abs(noise(x*3+s,s))]);a.push([l,0]);return a},dark=mat({color:'#2b251f',roughness:1});
  b.extrude(pts(W,3),.12,[0,H+.6,-4.9],dark,null,{bevel:0});b.extrude(pts(D,40),.12,[-4.9,H+.6,D],dark,[0,90,0],{bevel:0});b.extrude(pts(D+SW,90),.12,[W-.1,H+.6,0],dark,[0,-90,0],{bevel:0})}
 // covered window, west wall
 b.box(.5,23,36,[-4.8,72,78],M.rubber('#202124'));b.box(.4,21,33.5,[-4.5,72,78],mat({color:'#b9bab7',roughness:.6,bumpMap:TEX.smudge(),bumpScale:2}));
 // ceiling: joists, cross bracing, boards above
 b.box(W+20,1,T+10,[W/2,H+9.5,T/2],M.wood('#2c1e15',.95));const r=rng(21);for(let x=8;x<W;x+=16){b.box(1.6,8.5,T+8,[x+.8,H+4.8,T/2],joist);if(x+16<W)for(const z of[84,200])b.beam([x+1.6,H+1.5,z+r(-1,1)],[x+16,H+8,z+r(-1,1)],2.6,1.1,M.wood('#7d5b3c',.85))}
 b.box(W,9,7,[W/2,H+3,D+SW+3],mat({color:'#3d4a3f',roughness:.7}));
 // sagging wires
 const sag=(a,c,s,q,m2)=>b.tube([0,.25,.5,.75,1].map(t=>[a[0]+(c[0]-a[0])*t,a[1]+(c[1]-a[1])*t-s*4*t*(1-t)+(t%1?r(-.4,.4):0),a[2]+(c[2]-a[2])*t]),q,m2,{sides:7});
 for(let i=0;i<7;i++)sag([r(20,50),H-.3-r(0,1.5),2+i*.7],[W-6-r(0,20),H-.2-r(0,1.5),1.5+i*.8],r(1,4),r(.14,.3),i%3?cable:wcable);
 for(let i=0;i<6;i++)sag([W-2-i*.7,H-.6,8],[W-2-i*.7,H-.6,D-8],r(1,4),r(.14,.3),i%3?cable:wcable);
 sag([-3,H-1,30],[-3,H-1,74],5,.3,cable);sag([-3,H-1,70],[-3,H-1,120],6,.3,cable);sag([4,H-.5,90],[150,H-.5,108],2,.16,wcable);sag([60,H-.4,130],[200,H-.4,120],3,.14,mat({color:'#8d2b2b',roughness:.6}));
 b.bar([30,H-2.2,0],[30,H-2.2,T],1.1,M.iron('#3b3c3e'));b.bar([120,H-2.6,120],[120,H-2.6,T],1,M.metal('#7d6a50',.6));b.bar([128,H-2.2,112],[128,H-2.2,T],.8,M.metal('#7d6a50',.6));
 // blue pipes
 const collar=(x,y,z,R,c)=>{b.cyl(R,3.2,[x,y,z],c);b.ring(R,.28,[x,y+1.5,z],c);b.ring(R,.28,[x,y-1.5,z],c)};
 {const x=W-34,z=84;b.pipe([[x,0,z],[x,H-5,z],[x+14,H-3,z-13],[x+30,H-2,z-27]],2.3,blue,4,{sides:28});for(const y of[39,74])collar(x,y,z,3,blue);b.cyl(3.9,1,[x,.5,z],blue);
  const rope=M.fabric('#bd955c',1);for(let y=.6;y<27;y+=.85)b.ring(2.85,.46,[x,y,z],rope,[90+r(-2,2),r(-2,2),0]);const fr=mat({color:'#d0ab74',roughness:1});for(let i=0;i<420;i++){const a=r(0,6.28),y=r(1,27.5),l=r(.5,1.4);b.bar([x+Math.cos(a)*3.1,y,z+Math.sin(a)*3.1],[x+Math.cos(a+r(-.2,.2))*(3.1+l),y-r(.1,.8),z+Math.sin(a+r(-.2,.2))*(3.1+l)],.035,fr,{seg:3,r2:.01})}}
 b.pipe([[54,2,3],[54,H-6,3],[58,H+3,6]],1.9,blue,3,{sides:24});collar(54,H-9,3,2.4,blue);b.cyl(2.4,4,[54,2,3],blue);
 {const x=6,z=D-4;b.cyl(3.2,H,[x,H/2,z],deep);collar(x,52,z,4,deep);collar(x,68,z,4,deep);b.pipe([[x,54,z],[x+9,66,z-1],[x+9,H+2,z-1]],2.2,deep,4);b.pipe([[x,60,z],[x-1,72,z+9],[x-1,H+2,z+9]],2.4,deep,4);b.pipe([[x+8,18,z+3],[x+8,62,z+3],[x+14,76,z+4],[x+40,H-4,z+10]],1.6,deep,4);b.cyl(1.5,H-8,[x+3,H/2,z+8],deep)}
 // water meter and gas pipe, east wall
 {const x=W-5,z=126,k=M.iron('#4b4138');b.bar([x+1,34,z-11],[x+1,34,z+9],1,k);b.cyl(3.2,5.5,[x,35,z],M.iron('#3a3734'));b.cyl(2.7,2,[x,38.7,z],M.iron('#2d2b29'));b.ring(2.7,.25,[x,38,z],k);for(const q of[-5,5])b.bar([x+1,34,z+q-.8],[x+1,34,z+q+.8],1.6,k);b.bar([x+3,0,z+9],[x+3,H,z+9],.9,blue);b.ball(1.6,[x+3,34,z+9],k)}
 b.rbox(7,15,11,2,[W-5,63,15],M.painted('#8b9499',.55));b.cyl(3.4,1.2,[W-8.8,66,15],M.painted('#9aa3a8',.5),[0,0,90]);b.plane(4.4,1.8,[W-9.5,66,15],M.paper('#e9e9e2'),[0,-90,0]);b.pipe([[W-5,70,12],[W-5,78,12],[W-5,78,2],[W-5,H,2]],.9,blue,1.5);b.pipe([[W-5,70,18],[W-5,H,18]],.9,blue);b.pipe([[W-4,H,4],[W-4,46,4],[W-4,42,11]],1,blue,2);
 // floor drain cover
 {const x=W-15.5,z=95;b.box(30,.5,38,[x,.25,z],M.painted('#6f777c',.6));b.box(29,.2,37,[x,.55,z],M.painted('#838b90',.55));b.box(3,.3,3.4,[x-11,.75,z-3],steel);b.pipe([[x-11,.7,z-4.4],[x-11,3,z-4],[x-11,3,z-2],[x-11,.7,z-1.6]],.2,M.chrome(),.6)}
 // stairs
 {const n=12,R=(X1-X0)/n,V=H/n,z0=D,z1=D+SW,worn=mat({color:'#422b20',roughness:.5,bumpMap:TEX.smudge(),bumpScale:.8,roughnessMap:TEX.smudge()});
  for(let i=0;i<n;i++){const x=X1-i*R,y=(i+1)*V;b.rbox(R+1.5,1.2,SW-4,.5,[x-R/2+.2,y-.6,(z0+z1)/2],worn);b.box(.8,V-1,SW-4,[x-.6,y-V/2-.6,(z0+z1)/2],brown)}
  const sl=V/R;for(const z of[z0+1,z1-1]){b.beam([X1+2,V*.35,z],[X0-2,V*.35+(X1-X0+4)*sl,z],11.5,1.6,brown,.2);b.beam([X1+1,V+25,z],[X0-3,V+25+(X1-X0+4)*sl,z],2.6,2.8,M.gloss('#3d2115'),1.2);b.rbox(3.2,V+29,3.2,.3,[X1,(V+29)/2,z],brown)
   for(let i=1;i<24;i++){const x=X1-i*R/2,y=V*.35+(X1-x)*sl;b.box(1.5,25,1.4,[x,y+14.5,z],cream)}}}
 // wall art. Pictures lean or hang a hair off the wall.
 const pic=(n,w,h,at,rot,fr,k)=>{b.group(at,rot,()=>{if(fr)b.rbox(w+fr*2,h+fr*2,.8,.2,[0,0,.4],k||black);b.plane(w,h,[0,0,fr?.83:.12],M.picture(photo(n),.5))})};
 pic('determination',25,26,[102.5,64,-5],null,0);/* leans on the ledge, in front of the clock */pic('todo',16.6,23,[135,58.72,-2.95],[-3.4,0,0],1.2);pic('imagination',34,27,[169,63.5,-5],null,0);
 for(const[n,x,w,h]of[['paint1',189,9,10],['paint2',200,9,8],['paint3',212,12,14]])b.group([x+w/2,LEDGE,-3.4],[-8,0,0],()=>{b.box(w,h,.7,[0,h/2,0],M.paper('#e6e2d6'));b.plane(w-.02,h-.02,[0,h/2,.37],M.picture(photo(n),.7))});
 pic('board',49.5,31,[W,54.5,77.5],[0,-90,0],1.1,M.wood('#a5683a',.5));pic('sunflower',15,20,[-5,61,126.5],[0,90,0],0);
 {const t=M.picture(photo('tapestry'),.95);t.side=THREE.DoubleSide;b.surface((u,v)=>[W-.6-.5*Math.abs(Math.sin(u*9+v*3))-.8*u*(1-v),34+44*v*(1-.42*u)+(v<1?0:0),135+34*u],t,40,30)}
 // light fixtures
 const tube=M.glow('#fff6e6',9),off=mat({color:'#cfcfc8',roughness:.3});
 for(const[x,on]of[[70,1],[120,0]]){b.box(48,.6,5.5,[x+24,H-3.2,72.5],white);for(const q of[-1,1])b.box(48,2.6,.25,[x+24,H-4.3,72.5+q*3.4],white,[q*38,0,0]);for(const q of[-1.5,1.5])b.bar([x+1.2,H-5.4,72.5+q],[x+46.8,H-5.4,72.5+q],.62,on?tube:off);for(const e of[.6,47.4])b.rbox(1.6,3,5.6,.3,[x+e,H-4.6,72.5],on?M.plastic('#d8733a'):white);for(const e of[8,40])for(let y=0;y<3;y++)b.ring(.3,.06,[x+e,H-2.6+y*.75,72.5],steel,[0,y%2*90,0]);b.bar([x+2,H-6,75.4],[x+2,H-15,75.4],.04,wcable,{seg:5})}
 const bulb=(x,z,c)=>{b.cyl(2.3,1.6,[x,H-1,z],M.plastic('#e8e6dc'));b.cyl(.7,1,[x,H-2.2,z],steel);b.ball(1.5,[x,H-4,z],M.glow(c,11));b.lathe([[.9,0],[1.3,-.4],[4.2,-1.5],[4.3,-1.7]],[x,H-1.6,z],M.painted('#cfd2cf'))};bulb(W-22,30,'#eef4ff');bulb(W-14,150,'#ffbf66');
 // everything that hangs at ceiling height goes in its own group, so the view from above can hide it
 const c=new THREE.Group(),q=new THREE.Box3();b.g.updateMatrixWorld(true);for(const e of[...b.g.children])if(q.setFromObject(e).min.y>H-17)c.add(e);
 const out=new THREE.Group(),ceil=bake(c);out.add(bake(b.g),ceil);out.userData.ceil=ceil;return out}
/** Real light sources that match the fixtures. Returns the ones that cast shadows. */
export function lights(scene,hi=true){const size=hi?1024:512,out=[];
 const pt=(x,y,z,c,i,sh=true,far=330)=>{const l=new THREE.PointLight(c,i,0,2);l.position.set(x,y,z);l.castShadow=sh;if(sh){l.shadow.mapSize.set(size,size);l.shadow.bias=-.004;l.shadow.normalBias=.9;l.shadow.radius=hi?5:3;l.shadow.camera.near=2.2;l.shadow.camera.far=far;out.push(l)}scene.add(l)};
 pt(80,H-9,72.5,'#fff0da',5200);pt(107,H-9,72.5,'#fff0da',5200,hi);pt(W-22,H-7,30,'#e8f0ff',3400);pt(W-14,H-7,150,'#ffb65c',3000,hi);pt(110,60,250,'#bcd0ff',1100,false);
 const a=new THREE.HemisphereLight('#fff3e0','#4a5bb0',.75);scene.add(a);return out}
