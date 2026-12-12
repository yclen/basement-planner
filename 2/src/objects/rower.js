// Air rowing machine. Head (flywheel cage + black housing) at -x, tail at +x. Cage center is C; the housing's sloped face is a 45 degree cut through it.
import {toCreasedNormals} from '../kit.js';
export default function(kit,{w,h,d}){const{builder,M,mat,TEX,THREE,drawTex,rng}=kit,b=builder(),R=Math.PI/180;
 const silver=M.painted('#7f8385',.4),cage=M.plastic('#d3d8d2',.5),black=M.plastic('#202221',.42),dark=mat({color:'#08090a',roughness:.95}),foam=M.foam('#17181a'),
  trim=mat({color:'#a9aeae',roughness:.42,metalness:.55}),bolt=trim,seatM=mat({color:'#1b1c1b',roughness:.3,bumpMap:TEX.pebble(),bumpScale:.12}),rub=M.rubber('#1b1c1e'),web=mat({color:'#151617',roughness:.9,bumpMap:TEX.weave(),bumpScale:1.4,side:THREE.DoubleSide});
 const newShape=()=>Object.assign(new THREE.Shape(),{isShape:true}); // the kit looks for this flag, three doesn't set it
 const C=[-21.3,13.1,0],HS=.87; // head parts are drawn at their own size, then scaled by HS to fit the photo
 const head=(rot,fn)=>b.group(C,rot,fn).scale.setScalar(HS);
 const RW=3.3,RH=2.4,SL=.168,top=x=>12.95-(29.6-x)*SL,ang=Math.atan(SL)/R; // main rail: width, height, slope
 // solid swept around z: prof = closed [radius,z] outline (counter-clockwise), angles in degrees
 const sweep=(prof,a0,a1,n,m)=>{const p=[],N=prof.length,P=(q,a)=>[q[0]*Math.cos(a),q[0]*Math.sin(a),q[1]],tri=(...t)=>t.forEach(v=>p.push(...v));
  for(let k=0;k<n;k++){const s=(a0+(a1-a0)*k/n)*R,e=(a0+(a1-a0)*(k+1)/n)*R;for(let i=0;i<N;i++){const A=prof[i],B=prof[(i+1)%N];tri(P(A,s),P(B,e),P(B,s));tri(P(A,s),P(A,e),P(B,e))}}
  for(const f of THREE.ShapeUtils.triangulateShape(prof.map(q=>new THREE.Vector2(...q)),[])){const q=f.map(i=>prof[i]);tri(P(q[0],a0*R),P(q[1],a0*R),P(q[2],a0*R));tri(P(q[0],a1*R),P(q[2],a1*R),P(q[1],a1*R))}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));const c=toCreasedNormals(g,35*R);return b.add(c,m)};
 const hexBolt=(at,r,rot)=>{b.cyl(r*1.35,.08,at,bolt,rot,{seg:20});b.group(at,rot,()=>{b.cyl(r,.34,[0,.18,0],bolt,null,{seg:6})})};

 // ---- flywheel cage (only the half that shows outside the housing)
 head(null,()=>{const a0=-50,a1=140;
  const crown=z=>9-.035*z*z;
  // shoulder rings and centre rib
  for(const s of[1,-1]){let q=[[crown(2.48),2.48],[8.74,2.78],[8.66,3.02],[8.53,3.2],[8.36,3.31],[8.2,3.34],[8.2,3.16],[8.34,3.1],[8.48,2.95],[8.56,2.75],[8.6,2.48]];q=q.map(p=>[p[0],p[1]*s]);if(s<0)q.reverse();sweep(q,a0,a1,60,cage)}
  sweep([[8.8,-.2],[9.07,-.2],[9.12,-.1],[9.12,.1],[9.07,.2],[8.8,.2]],a0,a1,60,cage);
  // rim slats, two rows
  const n=52,st=(a1-a0)/n;for(let i=0;i<n;i++)for(const s of[1,-1]){const a=a0+(i+.5)*st,zs=[.12,.95,1.75,2.55],o=zs.map(z=>[crown(z)-.02,z]),r=zs.map(z=>[crown(z)-.15,z]).reverse();let q=[...o,...r].map(p=>[p[0],p[1]*s]);if(s<0)q.reverse();sweep(q,a-st*.27,a+st*.27,1,cage)}
  // side faces: slotted fan in the upper part, plain sheet below
  for(const s of[1,-1]){const ring=(r0,r1,A,B,k,z=3.32)=>{let q=[[r0,z-.1],[r1,z-.1],[r1,z-.04],[r1-.05,z],[r0+.05,z],[r0,z-.04]].map(p=>[p[0],p[1]*s]);if(s<0)q.reverse();sweep(q,A,B,k,cage)};
   ring(.02,8.25,a0,14,24);for(let i=0;i<10;i++){const r=2.3+i*.625;ring(r,r+.34,14,a1,36)}ring(.02,2.1,14,a1,16);
   for(let a=14;a<=a1;a+=18)b.group(null,[0,0,a],()=>b.box(6.2,.2,.12,[5.1,0,s*3.28],cage))}
  // fan wheel behind the slots
  for(const s of[1,-1])b.cyl(8.3,.05,[0,0,s*3.12],dark,[90,0,0],{seg:40});
  sweep([[8.45,-2.6],[8.57,-2.6],[8.78,0],[8.57,2.6],[8.45,2.6],[8.6,0]],a0,a1,40,dark);
 });

 // ---- black housing: round front, straight sloped face
 const HW=6.9;head(null,()=>{const s=newShape();s.moveTo(7.3,-7.3);s.lineTo(-10.15,10.15);s.absarc(-4.2,1.6,10.4,124.8*R,270*R,false);s.lineTo(5.6,-8.8);s.quadraticCurveTo(6.9,-8.6,7.3,-7.3);
  b.extrude(s,HW,[0,0,0],black,null,{bevel:.22,seg:40});
  // seam where the two halves meet, and shell screws
  const r=10.63;for(const z of[0])sweep([[r-.04,-.05],[r+.012,-.05],[r+.012,.05],[r-.04,.05]],127,268,48,dark).position.set(-4.2,1.6,z);
  for(const k of[1,-1]){for(const p of[[-11.8,-2.5],[-5.2,-7.8],[4.2,-7.9],[-12.6,5.5]]){b.cyl(.3,.1,[p[0],p[1],k*HW/2],dark,[90,0,0],{seg:20});b.cyl(.2,.14,[p[0],p[1],k*HW/2],bolt,[90,0,0],{seg:12})}}
  // logo running up the side, parallel to the sloped face
  const logo=M.decal(drawTex(512,128,(c)=>{c.strokeStyle=c.fillStyle='#6e726d';c.lineWidth=5;c.transform(1,0,-.35,1,40,0);
   for(let i=0;i<6;i++){const x=16+i*37;c.globalAlpha=.95;c.fillRect(x,48,29,9);c.fillRect(x,48,8,38);if(i%2)c.fillRect(x,77,29,9);else c.fillRect(x+21,48,8,38);if(i%3)c.fillRect(x,63,29,7)}
   c.globalAlpha=.8;c.beginPath();c.moveTo(262,30);c.lineTo(430,30);c.lineTo(455,62);c.lineTo(430,96);c.lineTo(262,96);c.closePath();c.stroke();for(let i=0;i<3;i++){c.strokeRect(284+i*46,44,32,38)}c.fillRect(16,96,226,4)}));
  b.plane(7,1.9,[-8.6,2.4,-HW/2-.03],logo,[0,180,45]);b.plane(7,1.9,[-8.6,2.4,HW/2+.03],logo,[0,0,-45]);
 });

 // ---- sloped face: local -x is up the slope, +y points out of it at the rower
 head([0,0,-45],()=>{
  for(const s of[1,-1])b.rbox(21.5,.14,.26,.06,[-2.6,.25,s*3.12],trim,null,2);
  for(const s of[1,-1])b.rbox(4.6,.1,.08,.03,[-11.8,.26,s*2.62],dark,null,1);
  // raised console
  const sh=newShape();sh.moveTo(-14.4,0);sh.lineTo(-14.25,1);sh.quadraticCurveTo(-14.1,1.3,-13.7,1.3);sh.lineTo(-9.6,1.1);sh.quadraticCurveTo(-9.1,1,-9,0);sh.closePath();b.extrude(sh,4.7,[0,.1,0],black,null,{bevel:.12});
  b.group([-11.7,1.47,0],[0,0,-2.5],()=>{
   b.rbox(.3,.2,4.18,.08,[-2.1,.04,0],trim,null,2);for(const s of[1,-1]){b.beam([-2.1,.04,s*1.95],[1.6,.04,s*1.78],.2,.28,trim,.08);b.beam([1.6,.04,s*1.78],[2.5,.04,s*1.66],.14,.18,trim,.05)}
   const face=M.picture(drawTex(384,512,(c,W,H)=>{c.fillStyle='#17191a';c.fillRect(0,0,W,H);c.fillStyle='#0b0c0d';c.fillRect(26,34,332,250);const g=c.createLinearGradient(50,50,330,260);g.addColorStop(0,'#59625f');g.addColorStop(.5,'#444c49');g.addColorStop(1,'#39403e');c.fillStyle=g;c.fillRect(46,54,292,208);
     c.strokeStyle='#2c3331';c.lineWidth=7;for(let i=0;i<4;i++){const x=80+i*62;c.strokeRect(x,120,36,36);c.strokeRect(x,156,36,36)}c.fillStyle='#2c3331';for(const x of[70,130,200,268])c.fillRect(x,76,38,9);c.fillRect(70,226,240,5);
     c.fillStyle='#9da3a1';c.fillRect(120,300,144,10);for(let i=0;i<4;i++)c.fillRect(52+i*78,434,46,7)}),.9);face.color.set('#8a8f8d');
   b.plane(3.75,4.1,[-.1,.07,0],face,[-90,0,90]);
   for(const z of[-1.05,-.35,.35,1.05])b.rbox(.42,.14,.48,.06,[1.1,.1,z],rub,null,2);
  });
  // handle rest: cradle perched between the console and the top of the cage
  b.rbox(1.5,2.9,5.6,.3,[-9.35,1.05,0],black,[0,0,8],3);b.rbox(1.9,.5,4.6,.2,[-8.75,2.2,0],black,[0,0,32],3);
  for(const z of[-1.7,-.75,.75,1.7]){const k=[[-.95,-.9],[-1.05,.5],[-.8,.72],[-.6,.15],[-.2,-.12],[.35,-.05],[.62,.5],[.88,.45],[.95,-.9]];b.extrude(k,.34,[-9.9,2.8,z],black,null,{bevel:.06})}
  for(const z of[-2.3,2.3])b.cyl(.18,.1,[-8.75,2.4,z],bolt,[0,0,32],{seg:12});
  // handle, resting a little crooked
  b.group([-9.95,4.1,.5],[-5,13,0],q=>{q.scale.set(.92/HS,.92/HS,1/HS);const len=8.3;for(const s of[1,-1]){b.lathe([[0,0],[.5,0],[.64,.06],[.7,.2],[.69,3],[.7,6.9],[.64,7.04],[.5,7.1],[0,7.1]],[0,0,s*(len-7.1)],foam,[s*90,0,0],28);b.cyl(.5,.1,[0,0,s*(len+.02)],rub,[90,0,0],{seg:24});b.cyl(.71,.14,[0,0,s*1.18],rub,[90,0,0],{seg:28})}
   b.cyl(.5,2.6,[0,0,0],rub,[90,0,0],{seg:24});b.rbox(1.2,1.2,1.25,.25,[-.1,-.15,0],rub,null,3);b.cyl(.2,1.5,[-.35,-.35,0],bolt,[90,0,0],{seg:12});
   b.surface((u,v)=>[.1-v*.1,-.4-v*1.5,(u-.5)*1],web,2,8)});
 });

 // ---- main rail, gently rising to the tail
 const X0=-26.6,X1=29.8;
 b.group([(X0+X1)/2,top((X0+X1)/2)-RH/2,0],[0,0,ang],()=>{const L=(X1-X0)/Math.cos(ang*R),t=.14,H=RH,W=RW;
  b.rbox(L,t,W,.06,[0,H/2-t/2,0],silver,null,2);b.rbox(L,t,W,.06,[0,-H/2+t/2,0],silver,null,2);for(const s of[1,-1])b.rbox(L,H,t,.06,[0,0,s*(W/2-t/2)],silver,null,2);
  b.box(.2,H-.2,W-.2,[L/2-.5,0,0],black);b.rbox(.12,H-.5,W-.5,.05,[L/2-.4,0,0],rub,null,1);b.cyl(.16,.14,[L/2-.32,-.25,.1],bolt,[0,0,90],{seg:14});
  const lab=M.decal(drawTex(384,192,(c,W,H)=>{c.fillStyle='#dcdcd4';c.fillRect(6,6,W-12,H-12);c.fillStyle='#34373a';c.fillRect(20,20,150,22);for(let i=0;i<8;i++)c.fillRect(20,56+i*14,130+((i*53)%70),5);c.strokeStyle='#34373a';c.lineWidth=6;c.strokeRect(258,52,90,90);c.fillRect(298,70,10,40);c.fillRect(298,118,10,10)}));
  b.plane(3.6,1.8,[L/2-3.6,H/2+.035,0],lab,[-90,0,3]);
  for(const x of[-5.5]){b.rbox(.7,.5,W-.3,.15,[x,H/2+.22,0],rub,null,2);hexBolt([x,H/2+.46,0],.16)} // seat stops
 });

 // ---- tail leg and feet
 const foot=(x,L)=>{b.cyl(1.4,2*L-3,[x,1.55,0],silver,[90,0,0],{seg:32});for(const s of[1,-1])b.lathe([[1.4,0],[1.52,0],[1.54,.1],[1.54,2],[1.46,2.2],[1.2,2.32],[0,2.34]],[x,1.55,s*(L-2.3)],rub,[s*90,0,0],32)};
 foot(32,8.4);foot(-27.5,8.4);
 b.beam([32,1.9,0],[28.3,top(28.3)-RH+.15,0],2,3.1,silver,.14);b.rbox(3.3,.26,3.4,.06,[28.2,top(28.2)-RH-.1,0],silver,[0,0,ang],2);
 // gussets welding the rail to the front foot
 for(const s of[1,-1])b.extrude([[-28.3,2.6],[-25,top(-25)-.3],[-25,top(-25)-2],[-28.3,1]],.2,[0,0,s*(RW/2+.08)],silver,null,{bevel:.04});
 for(const z of[-1.1,1.1])hexBolt([26.75,top(26.75)-RH-.2,z*.6],.15,[180,0,0]);
 for(const s of[1,-1])for(const x of[-25.7])b.group([x,top(x)-1.1,s*(RW/2+.18)],[s*90,0,0],()=>hexBolt([0,0,0],.2));
 for(const x of[32,-27.5])for(const s of[1,-1]){b.ring(1.41,.035,[x,1.55,s*1.85],silver,[0,0,0])}
 // ---- brackets carrying the housing on the rail
 for(const x of[-24.2,-18.6]){b.rbox(1.8,2.2,2.6,.12,[x,top(x)+.9,0],black,null,2);b.rbox(2.6,.2,3.2,.06,[x,top(x)+.08,0],silver,[0,0,ang],2);for(const s of[1,-1])b.cyl(.2,.12,[x,top(x)+.65,s*1.32],bolt,[90,0,0],{seg:6})}
 // ---- tray under the cage
 b.group([-11.6,top(-11.6)+.4,0],[0,0,ang],()=>{b.rbox(6.4,.8,7.2,.35,[0,0,0],rub,null,4);b.rbox(6.6,.5,7.4,.2,[0,-.3,0],black,null,2);for(const z of[-2.8,2.8])b.cyl(.28,.1,[2.3,.4,z],bolt,null,{seg:16})});

 // ---- footplates with heel cups and straps
 b.bar([-11.4,top(-11.4)-RH/2,-7.2],[-11.4,top(-11.4)-RH/2,7.2],.5,bolt,{seg:20});
 for(const s of[1,-1])b.group([-11.9,6.7,s*5.9],[0,0,-46],()=>{ // local x runs toe(-) to heel(+), y faces the rower
  const W2=2.2,sh=newShape();sh.moveTo(5.2,-1.7);sh.quadraticCurveTo(5.5,0,5.2,1.7);sh.quadraticCurveTo(5,2.1,4.4,W2);sh.lineTo(-4.6,W2);sh.quadraticCurveTo(-6.4,1.9,-6.4,0);sh.quadraticCurveTo(-6.4,-1.9,-4.6,-W2);sh.lineTo(4.4,-W2);sh.quadraticCurveTo(5,-2.1,5.2,-1.7);
  b.extrude(sh,.7,[0,0,0],rub,[-90,0,0],{bevel:.14});
  for(let i=0;i<17;i++)b.rbox(.2,.16,3.7,.06,[-5+i*.56,.4,0],black,null,1);
  b.tube([[3.2,.5,-2],[4.6,1.0,-1.9],[5.2,1.2,-.9],[5.3,1.2,0],[5.2,1.2,.9],[4.6,1.0,1.9],[3.2,.5,2]],.36,rub,{sides:10,seg:36});
  b.rbox(.4,1.4,3,.18,[5.2,.5,0],rub,null,2);
  const f=(o)=>(u,v)=>{const a=Math.PI*u,k=1+o;return[-2+(v-.5)*1.5+.35*Math.sin(a),.1+2.3*k*Math.pow(Math.sin(a),.65),-2.35*k*Math.cos(a)]};b.surface(f(0),web,30,4,{inches:[7,1.5]});
  b.rbox(1.8,.16,1.1,.07,[-1.7,2.42,.3],rub,null,2);b.box(1.3,.05,.12,[-1.7,2.52,.3],bolt);
  for(const z of[-1,1])b.cyl(.26,.24,[1.15,.44,z],black,null,{seg:14});
  b.rbox(2,1.5,2.2,.25,[1.6,-.9,0],black,null,2);
 });

 // ---- sliding seat
 const sx=5;b.group([sx,top(sx),0],[0,0,ang],()=>{
  // carriage: two side plates hugging the rail, rollers above and below, bolts
  for(const s of[1,-1]){const p=newShape();p.moveTo(-2.9,1.9);p.lineTo(2.9,1.9);p.quadraticCurveTo(3.25,1.9,3.2,1.4);p.lineTo(2.9,.2);p.lineTo(.75,-3.45);p.quadraticCurveTo(0,-4.15,-.75,-3.45);p.lineTo(-2.9,.2);p.lineTo(-3.2,1.4);p.quadraticCurveTo(-3.25,1.9,-2.9,1.9);
   for(const q of[[-2.1,1],[2.1,1],[0,-3]]){const H=new THREE.Path();H.absarc(q[0],q[1],.36,0,Math.PI*2,true);p.holes.push(H)}
   b.extrude(p,.2,[0,0,s*2.2],black,null,{bevel:.04,seg:10});
   for(const q of[[-2.1,1],[2.1,1],[0,-3]]){b.cyl(.43,.14,[q[0],q[1],s*2.18],dark,[90,0,0],{seg:16});b.cyl(.2,.17,[q[0],q[1],s*2.19],rub,[90,0,0],{seg:6})}}
  for(const x of[-2.1,2.1])b.lathe([[.3,-1.5],[.8,-1.5],[.95,-1.35],[.95,1.35],[.8,1.5],[.3,1.5]],[x,.96,0],rub,[90,0,0],24);b.lathe([[.3,-1.3],[.5,-1.3],[.55,-1.2],[.55,1.2],[.5,1.3],[.3,1.3]],[0,-3,0],rub,[90,0,0],24);
  for(const q of[[-2.1,1],[2.1,1],[0,-3]])b.cyl(.14,4.4,[q[0],q[1],0],bolt,[90,0,0],{seg:10});
  b.rbox(7,.3,4.8,.08,[0,2.05,0],black,null,2);for(const x of[-2.8,2.8])for(const z of[-1.7,1.7])b.cyl(.2,.2,[x,1.86,z],bolt,null,{seg:6});
  // cushion: outline is a soft rectangle, top dished with a raised back edge
  const out=(a,k)=>{const c=Math.cos(a),s=Math.sin(a),n=1/Math.pow(Math.pow(Math.abs(c),4.2)+Math.pow(Math.abs(s),4.2),1/4.2);let x=4.7*c*n,z=6.1*s*n;x-=c<0?.5*Math.exp(-z*z/5)*c*n*Math.abs(c):0;return[x*k,z*k]};
  const Y=2.25,dish=(x,z)=>2.5+.009*x*x*(x>0?1.6:.2)-.14*Math.exp(-((Math.abs(z)-3.2)**2)/6)+.07*Math.exp(-z*z/6)-.006*z*z-(x<0?.012*x*x:0);
  const prof=[[0,0],[.15,0],[.3,0],[.45,0],[.6,0],[.72,0],[.82,-.02],[.9,-.1],[.95,-.24],[.985,-.48],[1,-.8],[1,-1.1],[.995,-1.4],[.99,-1.6],[1,-1.75],[1,-2.2],[.98,-2.5],[.93,-2.62],[.8,-2.66],[0,-2.66]];
  b.surface((u,v)=>{const a=u*Math.PI*2,t=v*(prof.length-1),i=Math.min(prof.length-2,t|0),f=t-i,k=prof[i][0]*(1-f)+prof[i+1][0]*f,q=prof[i][1]*(1-f)+prof[i+1][1]*f,[x,z]=out(a,k),lo=Math.max(0,Math.min(1,-q/2.66));return[x,Y+(dish(x,z))*(1-lo)+.05*lo+(q+2.66*lo)*(1-lo)*.9,z]},seatM,72,38);{const g=b.into.children.at(-1).geometry,P=g.attributes.position;for(let i=0;i<P.count;i++)g.attributes.uv.setXY(i,P.getX(i)+P.getY(i)*.5,P.getZ(i)+P.getY(i)*.5)}
  const loop=(k,y,r)=>b.tube(Array.from({length:56},(_,i)=>{const a=i/56*Math.PI*2,[x,z]=out(a,k);return[x,y(x,z),z]}),r,seatM,{closed:true,seg:112,sides:8});
  loop(1.004,()=>Y+.62,.09);loop(1.0,(x,z)=>Y+.62+dish(x,z)*.48,.07);
 });
 return b.g}
