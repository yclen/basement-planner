// Dismantled 3D printer by the whiteboard: base rails, bed, two uprights, a loose rail, electronics box, wires, zip bag.
// Laid out as seen from the room (x right, z toward the viewer), then turned so that its back is to the +x wall.
export default function(kit,{w,h,d}){
 const {builder,M,mat,TEX,THREE,drawTex,rng,noise}=kit,b=builder(),r=rng(41);
 const ano=mat({color:'#16171a',roughness:.42,metalness:.55,roughnessMap:TEX.smudge()}),
  black=mat({color:'#121315',roughness:.5,bumpMap:TEX.grain(),bumpScale:.2}),
  raw=mat({color:'#c9cdd1',roughness:.34,metalness:.9,side:THREE.DoubleSide}),
  cable=black,tan=mat({color:'#a8968c',roughness:.6}),
  blue=mat({color:'#1a3fb4',roughness:.45}),white=mat({color:'#dcdad2',roughness:.6,side:THREE.DoubleSide}),grey=mat({color:'#666d6d',roughness:.45,metalness:.6,roughnessMap:TEX.smudge()}),red=mat({color:'#b3201f',roughness:.45}),
  brass=mat({color:'#b08a3e',roughness:.35,metalness:.9});
 // polythene folds in straight creases between flat facets: add up random tent folds
 const folds=(seed,n)=>{const q=rng(seed),l=Array.from({length:n},()=>{const a=q(0,6.28);return[Math.cos(a),Math.sin(a),q(0,9),q(.7,2.1)]});return(x,z)=>{let y=0;for(const[c,s,o,k]of l){const t=(((x*c+z*s+o)/k)%1+1)%1;y+=k*(t<.35?t/.35:(1-t)/.65)}return y/n}};
 const F=folds(31,7);
 const // crumpled polythene: nearly clear, hazy at the zip end, bright where it creases. u runs along the bag.
  film=mat({map:drawTex(1024,512,(c,W,H)=>{const q=rng(23);c.fillStyle='rgba(205,220,238,.3)';c.fillRect(0,0,W,H);
   c.fillStyle='rgba(222,233,246,.42)';c.fillRect(0,0,W*.15,H);for(let i=0;i<26;i++){c.fillStyle=`rgba(255,255,255,${q(.15,.6)})`;c.fillRect(q(0,W*.1),q(0,H),q(20,70),q(2,7))}
   c.fillStyle='rgba(255,255,255,.9)';c.fillRect(W*.085,0,7,H);c.fillRect(W*.11,0,7,H);
   const im=c.getImageData(0,0,W,H),D=im.data,sh=(a,k,t)=>{t=Math.max(0,Math.min(1,(t-a)/(k-a)));return t*t*(3-2*t)};
   for(let y=0,n=0;y<H;y++)for(let x=0;x<W;x++,n+=4){const X=(x/W-.5)*7,Z=(y/H-.5)*3.5,h=F(X,Z),gx=(F(X+.03,Z)-h)/.03,gz=(F(X,Z+.03)-h)/.03,lap=Math.abs(F(X+.03,Z)+F(X-.03,Z)+F(X,Z+.03)+F(X,Z-.03)-4*h)*22;
    const u=x/W,v=y/H,amp=sh(.14,.3,u)*(.3+.7*Math.max(sh(.55,.8,u),Math.exp(-(((v-.8)/.16)**2)))),patch=sh(.15,.5,noise(x/9+40,y/9)),facet=sh(.12,.5,gx*.8-gz*.6)*.7,hot=Math.min(1,sh(.1,.32,lap)*patch*1.5+sh(.36,.5,noise(x/3+9,y/6+70))*sh(.3,.5,gx*.5+gz*.8+.15));
    const roll=u>.4?.75*Math.exp(-(((v-.755+.012*Math.sin(u*40))/.012)**2))*sh(.4,.46,u)*(1-sh(.88,.93,u))+.6*Math.exp(-(((v-.86+.01*Math.sin(u*31+1))/.009)**2))*sh(.5,.55,u)*(1-sh(.8,.84,u)):0;
    D[n+3]=Math.min(255,D[n+3]+255*(amp*(facet*.5+hot*.8)+roll));const w=Math.min(1,amp*hot+roll);for(let k=0;k<3;k++)D[n+k]+=(255-D[n+k])*w}
   c.putImageData(im,0,0);
   c.strokeStyle='rgba(255,255,255,.85)';c.lineWidth=5;c.strokeRect(2,2,W-4,H-4)}),opacity:.59,transparent:true,roughness:.14,metalness:0,side:THREE.DoubleSide,depthWrite:false});
 const mk=(p)=>Object.assign(new THREE.Shape(p),{isShape:true});
 const MM=1/25.4,P=(a)=>a.map(([x,y])=>[x*MM,y*MM]);
 // ---- extrusion profiles (mm)
 const turn=(q)=>{const o=[];let a=q;for(let i=0;i<4;i++){o.push(...a);a=a.map(([x,y])=>[-y,x])}return P(o)};
 const slot=(R,c)=>[[R,c-4.6],[R-1.8,c-2.9],[R-1.8,c-5.5],[R-3.4,c-5.5],[R-6,c-2.9],[R-6,c+2.9],[R-3.4,c+5.5],[R-1.8,c+5.5],[R-1.8,c+2.9],[R,c+4.6]];
 const prof={
  small:()=>shape(turn([[10,-9.3],...slot(10,0),[10,9.3]]),[[0,0,2.1]]),
  double:()=>shape(turn([[20,-19.2],...slot(20,-10),...slot(20,10),[20,19.2]]),[[0,0,4.2],[-10,-10,2.1],[10,-10,2.1],[-10,10,2.1],[10,10,2.1]]),
  // upright: one big slot per side, square core, thin arms to the corners
  tower:()=>shape(turn([[20,-18.8],[20,-7.4],[17.6,-5],[17.6,-12.4],[15.4,-12.4],[8.2,-5.4],[8.2,5.4],[15.4,12.4],[17.6,12.4],[17.6,5],[20,7.4],[20,18.8]]),[[0,0,'sq']])};
 function shape(o,holes){const s=mk(o.map(q=>new THREE.Vector2(...q)));for(const[x,y,q]of holes){const p=new THREE.Path();if(q==='sq'){const k=4.6*MM;p.moveTo(-k,-k);p.lineTo(-k,k);p.lineTo(k,k);p.lineTo(k,-k);p.closePath()}else p.absarc(x*MM,y*MM,q*MM,0,Math.PI*2,true);s.holes.push(p)}return s}
 /** extrusion along local z from 0 to L, with bright sawn ends */
 const ext=(kind,L,at,rot)=>b.group(at,rot,()=>{const s=prof[kind]();b.extrude(s,L,[0,0,L/2],ano,null,{bevel:0,seg:5});for(const[z,f]of[[L+.012,0],[-.012,180]])b.add(new THREE.ShapeGeometry(s,5),raw,[0,0,z],[0,f,0])});
 /** socket-head screw, head pointing +y of its group */
 const bolt=(at,rot,k=1,m=raw)=>b.group(at,rot,()=>{b.cyl(.108*k,.12*k,[0,.06*k,0],m,null,{seg:14});b.cyl(.055*k,.01,[0,.122*k,0],cable,null,{seg:6})});
 const btn=(at,rot,k=1,m=raw)=>b.group(at,rot,()=>{b.lathe([[.15*k,0],[.14*k,.04*k],[.08*k,.085*k],[.05*k,.085*k],[.045*k,.04*k],[0,.04*k]],[0,0,0],m,null,12)});
 const wheel=(at,m=black)=>b.group(at,null,()=>{b.lathe([[.2,-.2],[.36,-.2],[.47,-.1],[.47,.1],[.36,.2],[.2,.2]],[0,0,0],m,null,24);b.lathe([[.09,-.14],[.2,-.14],[.2,.14],[.09,.14]],[0,0,0],raw,null,20);b.cyl(.1,.75,[0,.05,0],raw,null,{seg:12})});

 b.group([0,0,0],[0,-90,0],()=>{
 // ================= base, turned a little =================
 b.group([.95,0,.75],[0,23,0],()=>{
  // left rail lying down, with its end cap and two screws
  ext('double',10,[-6.35,.8,-5.3]);
  b.rbox(1.62,1.62,.2,.08,[-6.35,.81,4.8],black);
  for(const x of[-.4,.4])btn([-6.35+x,.82,4.9],[90,0,0]);
  // flat cover strip beside it with the sticker
  b.rbox(1.25,.1,7.4,.04,[-4.9,1.42,.9],ano);b.rbox(.1,1.4,7.4,.04,[-4.33,.71,.9],ano);b.rbox(1.25,1.4,.1,.04,[-4.9,.72,4.6],ano);
  for(const z of[-2.4,4.2])btn([-4.75,1.47,z],null,.7);
  b.plane(.5,1.9,[-4.95,1.482,2.35],M.picture(drawTex(64,244,(c,W,H)=>{c.fillStyle='#e4e6ea';c.fillRect(0,0,W,H);c.fillStyle='#3a35c4';c.fillRect(0,0,W,H*.48);c.fillStyle='#d9dcff';for(let i=0;i<5;i++)c.fillRect(10+i*9,14,4,70);c.fillStyle='#43464d';for(let i=0;i<7;i++)c.fillRect(8,H*.54+i*15,18+(i*23)%32,4)}),.4),[-90,0,0]);
  // belt lying in the rail's slot
  b.box(.16,.05,8.6,[-6.74,1.56,-.6],cable);

  // middle rail, running out at the back
  ext('double',13.2,[-1.3,.8,-9.4]);b.rbox(1.62,1.62,.14,.06,[-1.3,.81,3.86],black);
  // belt tensioner and limit switch at its back end
  b.rbox(.5,.55,.8,.06,[-1.3,1.86,-8.3],black);b.cyl(.2,.42,[-1.3,1.86,-8.75],raw,[0,0,90],{seg:20});btn([-1.3,2.13,-8.2],null,.8);
  // cross rail that ties the two together
  ext('small',2.6,[-5.55,.42,-3.9],[0,90,0]);
  for(const x of[-5.2,-3.1]){b.rbox(.7,.1,.75,.03,[x<-4?-5.2:-2.5,.87,-3.9],ano);btn([x<-4?-5.2:-2.5,.92,-3.9],null,.8)}

  // -------- bed stack, riding on the middle rail
  const bx=.3,bz=.4;
  b.group([bx,0,bz],null,()=>{
   // Y carriage: plate with cutouts and 4 wheels on the rail
   const s=mk();const C=3.75;[[-C,-C],[-2.9,-C],[-1.5,-1.9],[1.5,-1.9],[2.9,-C],[C,-C],[C,-2.9],[2.2,-1.3],[2.2,1.3],[C,2.9],[C,C],[2.9,C],[1.5,1.9],[-1.5,1.9],[-2.9,C],[-C,C],[-C,2.9],[-3.2,1.3],[-3.2,-1.3],[-C,-2.9]].forEach((q,i)=>i?s.lineTo(...q):s.moveTo(...q));
   b.extrude(s,.12,[0,1.98,0],ano,[90,0,0],{bevel:.02});
   for(const x of[-2.75,-.45])for(const z of[-1.4,1.4]){wheel([x,1.5,z]);btn([x,2.04,z],null,.8)}
   // corner screws, blue springs, knobs
   for(const x of[-3.4,3.4])for(const z of[-3.4,3.4]){b.cyl(.06,1.1,[x,2.1,z],raw,null,{seg:8});b.tube(Array.from({length:33},(_,i)=>{const a=i/32*Math.PI*8;return[x+Math.cos(a)*.17,2.06+i/32*.5,z+Math.sin(a)*.17]}),.035,blue,{seg:64,sides:4});
    b.group([x,1.62,z],null,()=>{const q=mk();for(let i=0;i<=48;i++){const a=i/48*Math.PI*2,R=.5+.03*Math.cos(a*12);i?q.lineTo(Math.cos(a)*R,Math.sin(a)*R):q.moveTo(R,0)}b.extrude(q,.24,[0,0,0],blue,[90,0,0],{bevel:.03});b.cyl(.2,.3,[0,.2,0],blue,null,{seg:16})})}
   // heater pad, aluminium plate, build sheet
   b.rbox(8.6,.14,8.6,.05,[0,2.62,0],cable);
   b.rbox(9.25,.12,9.25,.04,[0,2.75,0],raw);
   const top=drawTex(1024,1024,(c,W)=>{c.fillStyle='#1d2123';c.fillRect(0,0,W,W);
    const q=rng(9);const im=c.getImageData(0,0,W,W),D=im.data;for(let y=0,n=0;y<W;y++)for(let x=0;x<W;x++,n+=4){const v=noise(x/7,y/7)*9+noise(x/2.3+80,y/19)*5+q(-4,4);D[n]+=v;D[n+1]+=v;D[n+2]+=v}c.putImageData(im,0,0);
    const sm=(x,y,R,a,k)=>{const g=c.createRadialGradient(x,y,0,x,y,R);g.addColorStop(0,`rgba(${k},${a})`);g.addColorStop(1,`rgba(${k},0)`);c.fillStyle=g;c.fillRect(x-R,y-R,2*R,2*R)};
    for(let i=0;i<26;i++)sm(q(0,W),q(0,W),q(50,210),q(.02,.09),i%3?'150,156,156':'5,6,8');
    c.lineWidth=1.2;for(let i=0;i<46;i++){const x=q(0,W),y=q(0,W),a=q(0,6.3),l=q(15,130);c.strokeStyle=`rgba(175,180,180,${q(.05,.22)})`;c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l);c.stroke()}
    for(let i=0;i<420;i++){c.fillStyle=`rgba(205,208,205,${q(.1,.45)})`;c.fillRect(q(0,W),q(0,W),q(1,2.6),q(1,2.6))}
    // faint ring left by an old print
    c.strokeStyle='rgba(160,166,166,.12)';c.lineWidth=5;c.strokeRect(330,300,250,190);
    // maker's mark along the front edge, drawn as wide square letters
    c.strokeStyle='#eceeec';c.lineWidth=9;c.lineJoin='round';c.lineCap='butt';const y0=938,y1=980,ym=959;let x=356;const L=p=>{c.beginPath();p.forEach(([a,e],i)=>i?c.lineTo(x+a,e):c.moveTo(x+a,e));c.stroke()};
    L([[32,y0],[6,y0],[0,y0+7],[0,y1-7],[6,y1],[32,y1]]);x+=45;L([[0,y1],[0,y0],[26,y0],[31,y0+6],[31,ym],[8,ym+2],[31,y1]]);x+=45;L([[32,y0],[0,y0],[0,y1],[32,y1]]);L([[0,ym],[26,ym]]);x+=43;L([[-2,y1],[17,y0],[36,y1]]);x+=50;L([[0,y0],[0,y1],[26,y1]]);x+=39;L([[0,y0],[0,y1]]);x+=15;L([[0,y0],[34,y0]]);L([[17,y0],[17,y1]]);x+=44;L([[0,y0],[17,ym],[34,y0]]);L([[17,ym],[17,y1]]);
    // small hot-surface mark
    c.lineWidth=3;c.strokeStyle='rgba(220,222,220,.75)';c.beginPath();c.moveTo(956,975);c.lineTo(976,940);c.lineTo(996,975);c.closePath();c.stroke()});
   b.rbox(9.6,.16,9.6,.05,[0,2.9,0],grey);
   b.plane(9.5,9.5,[0,2.992,0],mat({map:top,roughness:.6,metalness:.05,roughnessMap:TEX.smudge()}),[-90,0,0]);
   // spring clips that hold the sheet
   for(const[x,z,a]of[[4.75,3.95,90],[-2.35,4.78,0]])b.group([x,0,z],[0,a,0],(q)=>{q.scale.set(.8,1,.8);b.rbox(.7,.05,.36,.02,[0,3.03,-.14],black);b.rbox(.7,.5,.06,.02,[0,2.8,.07],black);b.rbox(.7,.05,.36,.02,[0,2.56,-.08],black);
    b.pipe([[-.2,3.08,.06],[-.26,3.1,-.35],[-.17,3.1,-.72],[.17,3.1,-.72],[.26,3.1,-.35],[.2,3.08,.06]],.036,raw,.12,{sides:6});b.pipe([[-.2,2.56,.08],[-.26,2.4,.4],[-.17,2.28,.68],[.17,2.28,.68],[.26,2.4,.4],[.2,2.56,.08]],.036,raw,.12,{sides:6})});

   // -------- wheel carriage sitting on the bed, wheels down
   b.group([-.1,3,-.35],[0,-14,0],()=>{
    const t=mk();// rounded triangle with a notched front edge
    t.moveTo(-.42,-1.72);t.quadraticCurveTo(0,-2.05,.42,-1.72);t.lineTo(1.98,.72);t.quadraticCurveTo(2.2,1.3,1.62,1.36);t.lineTo(1.15,1.36);t.quadraticCurveTo(.98,.98,.7,.98);t.lineTo(-.7,.98);t.quadraticCurveTo(-.98,.98,-1.15,1.36);t.lineTo(-1.62,1.36);t.quadraticCurveTo(-2.2,1.3,-1.98,.72);t.closePath();
    for(const[x,y,q]of[[0,-.35,.16],[-.75,.35,.07],[.75,.35,.07],[0,.45,.07]]){const p=new THREE.Path();p.absarc(x,y,q,0,Math.PI*2,true);t.holes.push(p)}
    b.extrude(t,.13,[0,.75,0],ano,[90,0,0],{bevel:.02,seg:8});
    for(const[x,z]of[[0,-1.45],[-1.55,.95],[1.55,.95]]){wheel([x,.22,z]);b.cyl(.16,.2,[x,.6,z],raw,null,{seg:6});btn([x,.82,z],null,1.15)}
    // belt clamp and nut block hanging under the front edge
    b.rbox(1.5,.42,.5,.06,[.1,.45,.75],black);b.box(1.3,.05,.24,[.1,.215,.85],cable);for(const x of[-.35,.55])btn([x,.82,.62],null,.6);
    for(const x of[-.75,.75])bolt([x,.55,-.1],[180,0,0],.8);
   });
   // white wire dropped over the carriage corner and down the right side
   b.tube([[.85,3.6,.35],[1.35,3.5,.75],[2,3.2,1],[2.5,3.07,1.15],[3.4,3.04,1.35],[4.3,3.05,1.2],[4.85,3.03,1.25],[5.05,2.6,1.4],[5.0,1.6,1.7],[5.15,.6,1.8],[5.3,.07,1.2],[5.5,.05,.3]],.035,white,{seg:60,sides:6});
  });

  // black bottom cover, flat on the floor under the front
  b.group([-.35,.07,3.75],[0,4,0],()=>{b.rbox(7.2,.1,5.6,.04,[0,0,0],ano);b.rbox(7.2,.3,.08,.03,[0,.12,2.76],ano);b.rbox(.08,.3,5.6,.03,[-3.56,.12,0],ano);for(const[x,z]of[[-3.2,2.4],[3.2,2.4]])btn([x,.05,z],null,.8)});

  // -------- electronics and supply box, behind the bed's right corner
  b.group([6.55,0,-2.9],null,()=>{
   const s=mk();[[-1.35,0],[1.35,0],[1.35,2.35],[.85,3.15],[-1.35,3.15]].forEach((q,i)=>i?s.lineTo(...q):s.moveTo(...q));
   b.extrude(s,5.4,[0,.05,0],black,null,{bevel:.06});
   // front end: recessed socket, switch, screws
   b.rbox(1.25,1.05,.06,.04,[.25,1.2,2.72],cable);b.rbox(.95,.72,.05,.1,[.25,1.2,2.76],black);for(const x of[-.22,0,.22])b.box(.06,.2,.08,[.25+x,1.2+(x?-.08:.12),2.8],grey);
   b.rbox(.42,.62,.1,.04,[-.85,1.2,2.75],black);
   for(const[x,y]of[[-1.1,.3],[1.1,.3],[-1.1,2.85],[.75,2.75]])btn([x,y,2.71],[90,0,0],.85);
   // slanted edge: screws and vent slits
   b.group([1.1,2.82,0],[0,0,-58],()=>{for(const z of[-2.3,2.3])btn([0,.03,z],null,1);for(let i=0;i<11;i++)b.box(.5,.02,.09,[0,.02,-1.3+i*.26],cable)});
   // top vent, and a sawn stub of rail bolted on top
   for(let i=0;i<9;i++)b.box(1.1,.02,.09,[.0,3.215,-2.3+i*.24],cable);
   ext('small',2.2,[-.95,3.62,-.1]);b.rbox(.5,.08,.5,.02,[-.3,3.26,.9],raw);b.rbox(.08,.5,.5,.02,[-.52,3.5,.9],raw);btn([-.2,3.3,.9],null,.8);
   // side bolts and feet
   for(const z of[-2.1,2.1])for(const y of[.5,1.9])btn([1.4,y,z],[0,0,-90],.8);
  });

  // ================= left upright, bolted on its rail =================
  b.group([-6.35,1.6,-1.5],null,()=>{
   ext('tower',14.3,[0,0,0],[-90,0,0]);
   // angle brackets with screws front and back
   for(const s of[1,-1])b.group([0,0,s*.79],[0,s>0?0:180,0],()=>{b.rbox(1.3,1.5,.1,.03,[0,.77,.05],ano);b.rbox(1.3,.1,1.3,.03,[0,.05,.65],ano);for(const x of[-.36,.36]){bolt([x,.1,.95],null,1.1);bolt([x,1.1,.1],[90,0,0],1.1)}for(const x of[-.6,.6])b.extrude([[0,0],[.95,0],[0,1.1]],.08,[x,.1,.1],ano,[0,-90,0],{bevel:.01})});
   // motor plate, coupler, lead screw behind the upright
   b.rbox(1.7,.14,1.55,.04,[-.05,.17,-1.95],ano);b.cyl(.36,1,[-.2,.75,-1.55],raw,null,{seg:26});for(const y of[.5,.98])bolt([-.2,y,-1.2],[90,0,0],.7,cable);
   const L=14.6,R0=.157;b.group([-.2,.8,-1.55],null,()=>{b.surface((u,v)=>{const a=-u*Math.PI*2,y=v*L,p=((y/.17+u)%1+1)%1,q=R0-.028*(.5-.5*Math.cos(p*Math.PI*2));return[Math.cos(a)*q,y,Math.sin(a)*q]},grey,8,430);b.cyl(.14,.06,[0,L+.02,0],grey,null,{seg:12})});
   // brass nut parked low on the screw
   b.cyl(.43,.14,[-.2,2.6,-1.55],brass,null,{seg:28});b.cyl(.2,.55,[-.2,2.45,-1.55],brass,null,{seg:20});for(let i=0;i<4;i++)btn([-.2+Math.cos(i*1.571+.78)*.31,2.67,-1.55+Math.sin(i*1.571+.78)*.31],null,.5);
   // slotted pieces of hardware at its foot
   for(const[x,z,k]of[[-.95,.3,1.2],[-.95,-.35,1.2]]){b.rbox(.1,1.1,.5,.03,[x+.12,.1,z],ano);bolt([x+.05,.4,z],[0,0,90],k);bolt([x+.05,-.15,z],[0,0,90],k)}
  });
 });

 // ================= right upright, standing at the back =================
 b.group([2.95,0,-6.55],[0,-9,0],()=>{
  b.rbox(2,.16,2.1,.05,[0,.08,0],ano);for(const x of[-.85,.85])for(const z of[-.9,.9])btn([x,.16,z],null,.8);
  ext('tower',14.9,[0,.16,0],[-90,0,0]);
  // two screws left in the front slot
  for(const y of[7.2,1.5])btn([0,y,.73],[90,0,0],.9);
  // curved black lever clamped at the top
  const s=mk();s.moveTo(-.05,.35);s.lineTo(.55,.42);s.quadraticCurveTo(.72,-.9,1.5,-2.25);s.lineTo(1.0,-2.6);s.quadraticCurveTo(.1,-1.4,-.05,.35);
  b.extrude(s,.62,[.78,14.55,.18],black,null,{bevel:.07,seg:14});b.rbox(.3,1,.8,.06,[.86,14.4,.18],black);btn([1.1,14.4,.56],[90,0,0],1);btn([1.02,13.5,.56],[90,0,0],.8);
 });
 // grey plate on edge, leaning against that upright
 b.group([.85,.03,-6.5],[0,-52,0],()=>{b.group(null,[-3,0,0],()=>{b.rbox(3.3,8.1,.5,.06,[0,6.65,0],grey);b.rbox(3.34,2.75,.6,.06,[0,1.38,0],black);})});

 // ================= thin loose rail leaning back to the wall =================
 b.group([-2.35,.02,-6.75],[-3.4,0,-1.2],()=>{ext('small',23.3,[0,0,0],[-90,0,0]);
  b.rbox(.42,3.1,.7,.14,[.6,12.2,0],black);b.rbox(.12,2.3,.5,.05,[.82,12.2,0],ano);for(const y of[11,13.4])btn([.6,y,.35],[90,0,0],.6);
  btn([0,4.4,.33],[90,0,0],.7)});

 // ================= loose wires =================
 const W=(p,m,q=.05,sd=7)=>b.tube(new THREE.CatmullRomCurve3(p.map(a=>new THREE.Vector3(...a)),false,'catmullrom',.5).getPoints(p.length*5).map(v=>[v.x,Math.max(v.y,q),v.z]),q,m,{seg:p.length*8,sides:sd});
 // white pair looping off the bed's back edge
 W([[-3.6,.08,-7],[-2.6,1.1,-6],[-1.2,2.7,-5.6],[-.2,3.3,-5.2],[.6,2.9,-5.05],[1.7,3.2,-4.9],[2.8,3.5,-4.7],[4.2,3.1,-4.8],[5.2,2,-5.6]],white,.04);
 // red and black supply pair behind the bed
 W([[-3.2,.1,-5],[-2.2,.9,-5.5],[-1,1.5,-5.9],[.2,1.3,-5.75],[1.3,1.7,-5.1],[2.6,1,-4.8],[4,.5,-5.8]],red,.06);W([[-3.1,.08,-5.4],[-2,.6,-5.9],[-.8,1.1,-5.6],[.4,1.8,-5.3],[1.5,1.4,-5.4],[2.9,.6,-5.3],[4.2,.3,-6.2]],cable,.06);
 // thick black leads from the electronics box over the bed corner
 for(let i=0;i<3;i++)W([[6.1+i*.3,1.6,-6.3],[5.2+i*.1,3.1+i*.1,-6.5+i*.15],[4.1+i*.3,3.45+i*.12,-5.7+i*.25],[3.6+i*.3,3.14+i*.05,-4.7+i*.2],[4.1+i*.25,3.3+i*.04,-3.95+i*.05],[4.7+i*.27,3.6,-4.2-i*.12],[4.85+i*.28,3.1,-4.6-i*.24]],cable,.06+.012*(i%2),8);
 // long black cable sweeping round the right side on the floor
 W([[5.3,1,-5.2],[4.9,.7,-6.6],[5.9,.12,-7.6],[7.4,.09,-6.9],[8.1,.09,-4.6],[8.25,.09,-1],[8.05,.09,1.2],[7.3,.09,2.8],[6.2,.16,3.4],[5.2,.6,3.2],[4.6,1.6,2.6],[3.8,2.45,2]],cable,.09,8);
 // black loops on the floor, left back
 for(let i=0;i<3;i++)W(Array.from({length:13},(_,k)=>{const a=k/12*Math.PI*2+i;return[-5.6+Math.cos(a)*(1.5+i*.22)+.1*i,.07+i*.09+.04*Math.sin(a*3+i),-6.2+Math.sin(a)*(1.1+.15*i)]}),cable,.06);
 W([[-7.2,.07,-6.6],[-8,.07,-4.6],[-8.1,.07,-2.2],[-7.6,.08,-.4],[-8,.08,1.6]],cable,.065);b.rbox(.3,.26,.6,.05,[-8.05,.14,1.95],black,[0,-12,0]);b.rbox(.2,.16,.3,.03,[-8.12,.14,2.35],raw,[0,-12,0]);
 // white ring of flat cable by the rail's foot
 b.group([-1.05,.75,-7.75],[-4,15,0],()=>{for(let i=0;i<3;i++)b.add(new THREE.CylinderGeometry(.72-i*.045,.72-i*.045,.42,40,1,true),white,[i*.02,-.02*i,0],[90,0,0])});
 // heater leads and thermistor drooping out from under the bed's front edge
 W([[2.7,2.45,5],[3,2.2,6],[3.7,1.6,6.6],[4.4,1.55,6.35],[5,1.95,5.4],[5.6,2.4,4.2],[5.3,2.5,3.3]],tan,.045);W([[2.8,2.4,4.9],[3.1,2.1,6],[3.75,1.5,6.5],[4.35,1.48,6.2],[4.9,1.85,5.3],[5.45,2.35,4.1],[5.1,2.45,3.2]],tan,.045);
 W([[.7,2.45,5.8],[.25,1.7,6.8],[-.25,.5,7.2],[-.1,.24,7.65],[.35,.25,7.75]],cable,.06);b.rbox(.22,.2,.42,.04,[.55,.26,7.78],white,[0,80,0]);
 // thin steel rod lying on the floor, front left
 b.bar([-8.2,.09,5.5],[-5.1,.09,8.2],.07,raw,{seg:12});

 // ================= zip bag with a white label, front right =================
 const C23=Math.cos(23*Math.PI/180),S23=Math.sin(23*Math.PI/180),under=(X,Z)=>{const x=X-.95,z=Z-.75,lx=x*C23-z*S23+.35,lz=x*S23+z*C23-3.75,e=Math.min(3.65-Math.abs(lx),2.85-lz);return e<-.6?0:e<0?.36*(1+e/.6):.17+.19*Math.exp(-e*e*5)};
 const A=.2,sm=(a,c,t)=>{t=Math.max(0,Math.min(1,(t-a)/(c-a)));return t*t*(3-2*t)};
 // zip band at the left end, loose body, fat roll along the near edge, puffed right end
 const bag=(u,v,lift=0)=>{const x=(u-.5)*7,pinch=1-.1*sm(.15,.4,u)+.06*sm(.6,1,u),z=(.5-v)*3.5*pinch+.14*Math.sin(u*9)*sm(.1,.3,u),X=4.72+x*Math.cos(A)+z*Math.sin(A)+.12*noise(v*50,5)*sm(.8,1,u),Z=6.15-x*Math.sin(A)+z*Math.cos(A),
  e=Math.min(1,10*(1-u),6*v,6*(1-v)),loose=.16+.84*sm(.12,.34,u),roll=.42*sm(.38,.5,u)*Math.exp(-(((v-.2)/.1)**2)),puff=.5*sm(.68,.9,u)*Math.sin(Math.PI*Math.min(1,v*1.02));
  return[X,under(X,Z)+.04+lift+e*(loose*.95*F(x,z)*(.5+.9*sm(.5,.85,u)+.4*Math.exp(-(((v-.2)/.16)**2)))+roll+puff),Z]};
 b.surface((u,v)=>bag(u,v),film,76,44);
 // second layer of the bag, seen through the first
 b.surface((u,v)=>{const p=bag(u,v);return[p[0],Math.max(.02,under(p[0],p[2])+.03),p[2]]},film,24,12);
 for(const u of[.085,.11])b.tube(Array.from({length:20},(_,i)=>{const p=bag(u,.01+i/19*.98);p[1]+=.03;return p}),.03,film,{seg:30,sides:5});
 // folded paper label: one half flat, the other tipped up
 b.surface((u,v)=>{const p=bag(.47+u*.17,.46+v*.22);return[p[0],p[1]*.5+(under(p[0],p[2])+.45)*.5+.09+(v<.35?(.35-v)*-.3:0),p[2]]},white,10,12);
 // thin black lead lying across the bag's right end
 b.tube([[5.6,2.3,3.6],[6.2,1.5,4.2],...[[.8,.8],[.82,.55],[.84,.3],[.87,.05]].map(([u,v])=>{const p=bag(u,v);p[1]+=.07;return p}),[7.5,.07,8.1],[7.9,.07,8.4]],.045,cable,{seg:60,sides:6});
 // loose clear packaging between the rails and behind them
 for(const[X,Z,W0,D0,H0,sd,rot]of[[-3.1,-4.7,2.4,2.3,.9,5,.5],[-4.6,-7.1,1.7,1.4,.7,8,1.1],[-.9,-6.5,1.4,1.2,.9,12,.2]]){const f=folds(sd,6),c=Math.cos(rot),s=Math.sin(rot);b.surface((u,v)=>{const x=(u-.5)*W0*(1+.15*Math.sin(v*7+sd)),z=(.5-v)*D0*(1+.15*Math.sin(u*8+sd)),e=Math.min(1,5*Math.min(u,1-u,v,1-v));return[X+x*c+z*s,.04+e*(H0*1.5*f(x*1.5,z*1.5)*.7+.25*Math.sin(u*3.1)*Math.sin(v*3.1)),Z-x*s+z*c]},film,24,18)}
 // a smooth rod lying along the wall, and a lead with a red plug
 b.bar([-8.1,.17,-7.95],[-4.1,.17,-7.98],.157,raw,{seg:14});
 b.rbox(.3,.3,.7,.06,[-5.1,.46,-7.95],red,[0,90,0]);b.cyl(.09,.4,[-4.6,.46,-7.95],raw,[0,0,90],{seg:10});W([[-5.4,.46,-7.95],[-6,.46,-7.9],[-6.8,.42,-7.6],[-7.5,.1,-7],[-7.4,.07,-6]],cable,.06);
 // stray screws, nuts and a wheel around the left rail
 for(let i=0;i<9;i++){const x=r(-4.9,-2.9),z=r(-4.6,-2.6);b.group([x,.11,z],[90,0,r(0,360)],()=>{b.cyl(.1,.12,[0,0,0],raw,null,{seg:12});b.cyl(.055,.42,[0,-.26,0],raw,null,{seg:8})})}
 b.group([-7.5,.5,3.6],[0,30,62],()=>wheel([0,0,0]));
 });
 return b.g}
