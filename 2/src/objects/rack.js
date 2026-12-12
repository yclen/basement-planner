// Three-tier shelf: black square-tube end frames, rustic brown boards, a back X brace.
// The wall is on +x, the room looks at the -x side, and +z is the stair end (where the little bust stands).
import {noise,pixelTex} from '../kit.js';
export default function(kit,{w,h,d}){const{builder,M,mat,TEX,THREE,drawTex,rng}=kit,b=builder(),R=rng(41);
 const H=31.5,X=5.5,Z=d/2-.4,T=.8,IN=Z-.4,S=[2.5,13.9,25.3],BT=.62; // shelf tops
 // ---------- materials ----------
 const steel=mat({color:'#0d0d0f',roughness:.46,metalness:.3,bumpMap:TEX.grain(),bumpScale:.3});
 const bolt=M.metal('#4a4c50',.4);
 const bump=pixelTex(512,256,(x,y)=>.5+.3*noise(x*3,y)+.2*noise(x*6+40,y),{inches:6,inchesY:24});
 const planks=pixelTex(512,1024,(x,y)=>{const bx=noise(x*.5,y*.25+30),g=.5+.5*Math.sin((x/25.6+noise(x*.5,y*.25)*4)*Math.PI),f=noise(x*5,y*.25),f2=noise(x*9+70,y*.25+9),
   k=Math.max(0,noise(x*.5+120,y*.25+77)-.2),m=noise(x*1.5+33,y*.75+12),p=.72+.3*bx+.1*g+.2*f+.16*f2+.14*m-k*.7,q=Math.max(.24,p);return[106*q+6,58*q+3,30*q+2]},{inches:12,inchesY:24,color:true});
 const wood=mat({map:planks,bumpMap:bump,bumpScale:1.1,roughness:.42}),edge=M.plastic('#341a10',.55);
 const white=mat({color:'#eceae5',roughness:.38,side:THREE.DoubleSide}),kraft=mat({color:'#b88d57',roughness:.9,side:THREE.DoubleSide,bumpMap:TEX.flute(),bumpScale:.25}),inner=M.paper('#d9d4c5');
 const film=mat({map:drawTex(512,512,(c,W,H)=>{const r=rng(9);c.fillStyle='rgba(236,240,243,.2)';c.fillRect(0,0,W,H);
   for(let i=0;i<46;i++){const x=r(-60,520),y=r(-60,570),a=r(0,6.3),l=r(60,240),q=a+r(.3,1.3),n=r(40,170);c.fillStyle=`rgba(244,247,250,${r(.03,.15)})`;c.beginPath();c.moveTo(x,y);c.lineTo(x+l*Math.cos(a),y+l*Math.sin(a));c.lineTo(x+n*Math.cos(q),y+n*Math.sin(q));c.fill();
    if(i%2){c.strokeStyle=`rgba(255,255,255,${r(.2,.6)})`;c.lineWidth=r(1,3.5);c.beginPath();c.moveTo(x,y);c.lineTo(x+l*Math.cos(a),y+l*Math.sin(a));c.stroke()}}
   c.strokeStyle='rgba(255,255,255,.55)';c.lineWidth=5;c.strokeRect(2,2,466,508);c.clearRect(472,0,40,H);c.fillStyle='rgba(255,255,255,.9)';c.beginPath();c.moveTo(484,20);for(let y=20;y<500;y+=34)c.lineTo(483+r(0,7),y+r(-9,9));for(let y=490;y>20;y-=34)c.lineTo(497+r(0,8),y+r(-9,9));c.shadowColor='#fff';c.shadowBlur=7;c.fill()}),transparent:true,roughness:.12,side:THREE.DoubleSide,depthWrite:false}),
  filmUV=(e,a=0,z=.915)=>{const u=e.geometry.attributes.uv;for(let i=0;i<u.count;i++)u.setX(i,a+(z-a)*u.getX(i));return e},cream=M.paper('#e8dfb4'),black=mat({color:'#17181a',roughness:.62,bumpMap:TEX.grain(),bumpScale:.8});
 // ---------- printed artwork ----------
 const fake=(c,x,y,n,wd,lh,col='#77797c')=>{c.fillStyle=col;for(let i=0;i<n;i++){let q=x;const end=x+wd*R(.55,1);while(q<end){const l=R(5,24);c.fillRect(q,y+i*lh,Math.min(l,end-q),lh*.42);q+=l+5}}};
 // one sheet: lid art left, carton panel right top, small prints right bottom
 const art=drawTex(2048,2048,(c)=>{c.fillStyle='#eeefed';c.fillRect(0,0,2048,2048);
  // the greyer lid of the stacked trays, 0..1330 x 1024..2024
  c.save();c.translate(0,1024);c.fillStyle='#f0f1f0';c.fillRect(0,0,1330,1000);c.fillStyle='#979c9d';c.fillRect(40,40,1250,920);c.fillStyle='#7b8183';c.fillRect(40,40,560,920);c.beginPath();c.rect(40,40,1250,920);c.clip();
  for(let i=0;i<9;i++){c.strokeStyle=i%3?'#b9bdbd':'#5d6365';c.lineWidth=i%3?12:20;c.beginPath();c.arc(1330,500,300+i*78,Math.PI*.6,Math.PI*1.4);c.stroke()}c.fillStyle='#3a3e40';c.fillRect(120,130,60,330);c.fillRect(120,130,230,56);c.fillRect(330,600,56,270);c.fillRect(220,600,166,56);
  c.fillStyle='#e3e5e4';c.fillRect(960,640,290,270);fake(c,985,665,8,240,26);fake(c,1000,120,5,230,28,'#e8eaea');c.fillStyle='#232527';c.fillRect(1180,70,70,44);c.restore();
  // tray lid 0..1330 x 0..1000
  c.fillStyle='#e6e7e6';c.fillRect(30,30,1270,940);c.fillStyle='#8b9092';c.fillRect(690,120,470,560);c.fillStyle='#a4a9aa';c.fillRect(705,135,440,530);
  c.strokeStyle='#767c7e';c.lineWidth=7;for(let i=0;i<9;i++){c.beginPath();c.arc(925,1000,400+i*55,Math.PI*1.22,Math.PI*1.78);c.stroke()}
  c.fillStyle='#e6e7e6';c.fillRect(600,690,640,290);fake(c,700,715,5,420,26);c.fillStyle='#2c2e30';c.fillRect(1205,70,48,34);c.fillRect(1205,890,48,34);
  c.fillStyle='#86898a';for(let i=0;i<34;i++)c.fillRect(700+i*12,880,R(3,8),60);
  c.fillStyle='#d8cdaa';c.beginPath();c.moveTo(60,60);c.lineTo(560,60);c.bezierCurveTo(700,260,430,420,560,600);c.lineTo(520,940);c.lineTo(60,940);c.fill();
  c.strokeStyle='#33363a';c.lineWidth=34;c.lineJoin='round';for(const[x,y,s]of[[180,220,1],[300,520,-1],[170,760,1]]){c.beginPath();c.moveTo(x,y);c.lineTo(x+190,y+30*s);c.lineTo(x+180,y+110*s);c.stroke()}fake(c,380,180,4,120,24);
  // carton side, seen upside down. 1340..2040 x 0..720, crease in the middle
  c.fillStyle='#f1f1ee';c.fillRect(1336,0,712,740);c.save();c.translate(2040,720);c.rotate(Math.PI);
  c.fillStyle='#55595c';c.font='500 62px Arial, sans-serif';c.fillText('TruSteel',34,468);fake(c,36,520,8,250,15,'#8c8f91');c.fillStyle='#c5c8c8';c.fillRect(330,420,110,120);
  fake(c,36,40,3,260,24,'#777a7d');fake(c,420,120,6,190,30,'#55585b');c.fillStyle='#34373a';c.fillRect(40,660,36,26);fake(c,90,664,1,120,20,'#8b8e90');c.fillStyle='#d3d4d2';c.fillRect(0,352,704,5);c.restore();
  // carton end print: 1340..2040 x 750..1010
  c.fillStyle='#d9d5c6';c.fillRect(1336,744,712,280);c.fillStyle='#8f8d84';fake(c,1390,890,1,260,60,'#96948b');c.fillStyle='#a9a69b';c.beginPath();c.arc(1900,900,38,0,7);c.fill();c.fillStyle='#3a3a38';c.fillRect(1385,960,46,24);fake(c,1390,790,2,420,26,'#bab6a8')});
 const gloss=mat({map:art,roughness:.28,side:THREE.DoubleSide}),AW=2048,AH=2048;
 /** picture cut from the sheet; pixel rect x0 y0 x1 y1 */
 const cut=(e,x0,y0,x1,y1)=>{const u=e.geometry.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,(x0+(x1-x0)*u.getX(i))/AW,1-(y1+(y0-y1)*u.getY(i))/AH);return e};
 // ---------- frame ----------
 for(const s of[-1,1]){const z=s*Z;
  for(const x of[-X,X]){b.rbox(T,H-.3,T,.07,[x,(H+.3)/2,z],steel,null,2);b.cyl(.36,.16,[x,.22,z],black,null,{seg:20});b.cyl(.48,.15,[x,.075,z],black,null,{seg:24,r2:.44});
   // seams where the rails are welded on
   for(const y of[18.9,7.6,1.35])for(const e of[-.4,.4])b.bar([x-Math.sign(x)*.41,y+e,z-.36],[x-Math.sign(x)*.41,y+e,z+.36],.045,steel,{seg:8});
   // board tabs and the screws through them
   for(const t of S){b.box(1,.09,.62,[x-Math.sign(x)*.1,t-BT-.05,z-s*.68],steel);b.box(.6,.5,.06,[x,t-BT-.28,z-s*.43],steel);b.cyl(.15,.07,[x-Math.sign(x)*.15,t-BT-.12,z-s*.75],bolt,null,{seg:6})}}
  b.rbox(2*X+T,T,T,.07,[0,H-.4,z],steel,null,2);for(const y of[18.9,7.6,1.35])b.rbox(2*X-T+.02,T,T-.02,.07,[0,y,z],steel,null,2);
  for(const x of[-X,X])b.bar([x-Math.sign(x)*.41,H-.81,z-.36],[x-Math.sign(x)*.41,H-.81,z+.36],.045,steel,{seg:8})}
 // boards: dark core, photo-wood faces
 for(const t of S){b.rbox(11.75,BT,2*IN-.06,.05,[0,t-BT/2,0],edge,null,2);b.box(11.66,.012,2*IN-.14,[0,t+.004,0],wood);b.box(11.66,.012,2*IN-.14,[0,t-BT-.004,0],wood)}
 // back X brace, bolted to the wall-side posts
 for(const s of[-1,1]){const x=X+T/2+.1+(s>0?.16:0),A=[x,22.6,s*Z],B=[x,3.6,-s*Z];b.bar(A,B,.11,steel,{seg:10});
  for(const p of[A,B]){b.rbox(.1,.8,.62,.04,p,steel,[s*(p===A?-38:-38),0,0],2);b.bar([X+.3,p[1],p[2]],[x+.12,p[1],p[2]],.14,bolt,{seg:10});b.cyl(.23,.16,[x+.12,p[1],p[2]],bolt,[0,0,90],{seg:6});b.ring(.2,.05,[x+.05,p[1],p[2]],bolt,[0,90,0])}}
 b.cyl(.2,.12,[X+.68,13.1,0],bolt,[0,0,90],{seg:6});

 // closed tubes made with surface(): share normals across the seam so no crease shows
 const weld=(e,nu)=>{const n=e.geometry.attributes.normal,A=new THREE.Vector3(),B=new THREE.Vector3();for(let i=0;i<n.count;i+=nu+1){A.fromBufferAttribute(n,i).add(B.fromBufferAttribute(n,i+nu)).normalize();n.setXYZ(i,A.x,A.y,A.z);n.setXYZ(i+nu,A.x,A.y,A.z)}return e};
 // ---------- ribbed white trays with a printed, flanged lid ----------
 // point on a rounded rectangle; the base size decides how u is shared out, so inner and outer rings line up
 const loop=(u,L0,W0,o,r)=>{const L=L0+2*o,W=W0+2*o,a=L/2-r,c=W/2-r,A=L0-1.2,C=W0-1.2,q=1.1,P=2*A+2*C+4*q,len=[A,q,C,q,A,q,C,q];let s=((u%1)+1)%1*P,i=0;while(i<7&&s>len[i]){s-=len[i];i++}const t=s/len[i],k=i>>1,g0=[90,0,-90,-180][k]*Math.PI/180;
  if(i%2){const cx=[a,a,-a,-a][k],cz=[c,-c,-c,c][k],g1=[90,0,-90,-180][k]*Math.PI/180-t*Math.PI/2;return[cx+r*Math.cos(g1),cz+r*Math.sin(g1),Math.cos(g1),Math.sin(g1)]}
  return[[-a+t*2*a,W/2],[L/2,c-t*2*c],[a-t*2*a,-W/2],[-L/2,-c+t*2*c]][k].concat([Math.cos(g0),Math.sin(g0)])};
 const tray=(L,W,hh,at,rot,{fine=200,curl=.2,seed=1,lid=0}={})=>b.group(at,rot,()=>{const ribs=Math.round((L+W)*2/.62),phase=seed*17;if(fine>200)fine=ribs*4;
  const lip=(x,z)=>{const c=Math.pow(Math.abs(x)/(L/2)*Math.abs(z)/(W/2),5);return hh+curl*c*(.6+.6*noise(x*9+phase,z*9))+.05*noise(x*14+phase,z*14)};
  const prof=[[.0,0,1],[-.32,-.01,1],[-.33,-.1,.2],[-.38,-.45,1],[-.43,-.78,1],[-.62,-.95,0],[-2.2,-.95,0]];
  weld(b.surface((u,v)=>{const i=Math.min(prof.length-1,Math.round((1-v)*(prof.length-1))),[o,y,rib]=prof[i],p=loop(u,L,W,o,i<2?.4:.75),wave=i>=2&&i<5?(fine===ribs*4?(Math.round(u*fine)%4===0?.13:0):Math.abs(Math.sin(u*ribs*Math.PI))*.1)*rib:0,m=-wave+(i>=2?.05*noise(u*1024+phase,i*20):0);
    const x=p[0]+p[2]*m,z=p[1]+p[3]*m;return[x,i<2?lip(p[0],p[1])+y:hh+y*hh,z]},white,fine,prof.length-1),fine);
  const g=cut(b.surface((u,v)=>{const x=(u-.5)*(L-.42),z=(.5-v)*(W-.42),k=.03*Math.pow(Math.abs(2*u-1)*Math.abs(2*v-1),9);return[x*(1-k),lip(x*(1-k),z*(1-k))+.04+.012*noise(u*140+phase,v*140),z*(1-k)]},gloss,12,10),0,lid*1024,1330,lid*1024+1000);return g});
 const stack=(n,x,y,z,L,W,hh,seed,jit=.18)=>{const r=rng(seed);for(let i=0;i<n;i++)tray(L,W,hh,[x+r(-jit,jit),y+i*(hh+.03)-.04,z+r(-jit,jit)],[0,(i%2?180:0)+r(-1.4,1.4),0],{seed:seed+i,lid:1,fine:i===n-1?170:104,curl:r(.05,.22)})};
 stack(10,-.55,S[1],-6.5,11.2,8.3,1,5);stack(3,.1,S[1],2.5,11.4,7.2,1.02,21,.14);stack(8,-.3,S[0],-6.4,11.2,8.2,1.02,61);
 tray(11.1,7.5,1.12,[.35,S[2]-.045,-6.85],[0,-22,0],{seed:3,fine:280,curl:.34});

 // ---------- open kraft carton, flaps standing up, white printed side folded up on the room side ----------
 b.group([-3.2,S[2]+1.3,-6.35],[0,-2.5,0],()=>{const W=4.5,Y=3.4,L=6.9,t=.07,F=4.45;
  b.box(W,Y,t,[0,Y/2,L/2],kraft);b.box(W,Y,t,[0,Y/2,-L/2],kraft);b.box(t,Y,L-t,[W/2-t/2,Y/2,0],kraft);b.box(W-t*2,t,L-t,[0,t/2,0],kraft);b.box(t,Y,L-t,[-W/2+t/2,Y/2,0],kraft);
  const flap=(at,rot,wd,hh,r=.35)=>b.group(at,rot,()=>b.extrude([[-wd/2,0],[wd/2,0],[wd/2-.03,hh*.5],[wd/2-.16,hh*.6],[wd/2-.16,hh-r],[wd/2-.16-r,hh],[-wd/2+.16+r,hh],[-wd/2+.16,hh-r],[-wd/2+.16,hh*.6],[-wd/2+.03,hh*.5]],t,[0,0,0],kraft,null,{bevel:0}));
  flap([0,Y,L/2],[-14,0,0],W-.04,3.1,.06);flap([0,Y,-L/2],[-5,0,0],W-.04,3.2,.2);b.group([W/2-t/2,Y,0],[0,90,0],()=>flap([0,0,0],[13,0,0],L-.2,2.5,.5));
  cut(b.plane(L-.03,Y,[-W/2-.03,Y/2,0],gloss,[0,-90,0]),1340,360,2040,720);
  const q=new THREE.Shape(),a=L/2-.03;q.isShape=true;q.moveTo(-a,0);q.lineTo(a,0);q.lineTo(a-.06,F-.4);q.quadraticCurveTo(a-.1,F,a-.5,F);q.lineTo(-a+.5,F);q.quadraticCurveTo(-a+.1,F,-a+.06,F-.4);q.lineTo(-a,0);
  b.group([-W/2-.02,Y,0],[0,-90,0],()=>b.group(null,[3,0,0],()=>{b.extrude(q,.06,[0,0,0],inner,null,{bevel:0});const e=new THREE.ShapeGeometry(q,8),u=e.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,(u.getX(i)+a)/(2*a),u.getY(i)/F);cut(b.add(e,gloss,[0,0,.036]),1340,0,2040,360)}));
  // plastic liner poking out of the wall side, and the maker's mark
  filmUV(b.surface((u,v)=>[W/2+.06+.8*Math.sin(v*2.8)*(.7+.3*noise(u*60,v*60)),Y+.5-v*2.2,L/2-.1-u*2],film,10,8));
  for(const[x,s]of[[-1.75,.36],[-1.28,.1],[-1.1,.1],[-.92,.1]])b.box(s,s*.62,.01,[x,.36,L/2+.042],cream);b.box(.1,.1,.012,[-1.75,.36,L/2+.048],kraft)});

 // ---------- little black bust, looking along the shelf (-z) ----------
 b.group([-.8,S[2]+.02,7.6],[0,6,0],()=>{const K=[[0,.86,.98,1.62],[.1,1.02,1.14,1.8],[.26,.98,1.06,1.66],[.44,.84,.9,1.3],[.62,.7,.76,.9],[.8,.56,.63,.64],[.98,.48,.56,.55],[1.18,.48,.55,.54],[1.32,.64,.57,.56],[1.42,.78,.6,.6],[1.6,.82,.7,.66],[1.85,.83,.86,.7],[2.1,.85,.96,.73],[2.35,.88,1,.75],[2.6,.82,.95,.72],[2.82,.65,.8,.6],[2.98,.43,.56,.42],[3.06,.2,.3,.2],[3.08,.001,.001,.001]],cr=rng(88),curls=Array.from({length:170},()=>{const y=cr(-.95,1),a=cr(0,6.283),q=Math.sqrt(1-y*y);return[q*Math.cos(a),y,q*Math.sin(a),cr(.2,.34)]}),G=(v,c,s)=>Math.exp(-(((v-c)/s)**2));
  const at=y=>{let i=0;while(i<K.length-2&&K[i+1][0]<y)i++;const A=K[i],B=K[i+1],t=(y-A[0])/(B[0]-A[0]),e=t*t*(3-2*t)*.5+t*.5;return[1,2,3].map(k=>A[k]+(B[k]-A[k])*e)};
  weld(b.surface((u,v)=>{const y=v<.9?v/.9*2.82:2.82+(v-.9)*2.6,a=u*Math.PI*2,[f,k,wd]=at(Math.min(3.08,y)),s=Math.sin(a),c=Math.cos(a),low=y<.75;
    const fr=s>0,g=Math.atan2(Math.abs(c),s);let r=1;if(fr&&y>1.25){r+=.13*G(y,1.91,.075)*G(g,0,.2)+.15*G(y,1.99,.12)*G(g,0,.15)+.06*G(y,2.24,.07)*G(g,0,.55)-.1*G(y,2.1,.08)*G(g,.4,.17)+.05*G(y,2.08,.035)*G(g,.4,.12)+.055*G(y,1.715,.04)*G(g,0,.28)+.045*G(y,1.6,.045)*G(g,0,.26)-.05*G(y,1.658,.022)*G(g,0,.33)+.1*G(y,1.42,.09)*G(g,0,.3)}
    // thick curls: domes round the skull, down to the nape at the back and the hairline in front
    const hair=Math.min(1,Math.max(0,(y-1.55-.3*Math.min(1,Math.max(0,(2-g)/.6))-.6*Math.min(1,Math.max(0,(1.22-g)/.35)))/.12));let n=.015*noise(u*256,y*38);
    if(hair>0){const X=wd*c/.75,Yy=(y-2.2)/.88,Zz=-(fr?f:k)*s/.95,l=Math.hypot(X,Yy,Zz)||1;let m=0;for(const q of curls){const d=((X/l-q[0])**2+(Yy/l-q[1])**2+(Zz/l-q[2])**2)/(q[3]*q[3]);if(d<1)m=Math.max(m,Math.sqrt(1-d)*q[3]*3)}n+=hair*(.17*m-.04)}
    if(low)n+=.045*Math.sin(a*11+3*noise(u*256,y*60))*Math.max(0,1-y/.75)+.05*noise(u*256,y*40);
    const shp=low?Math.sign(s)*Math.abs(s)**(1.3-.3*Math.max(0,(y-.45)/.3)):s;return[wd*c*(r+n),y,-(fr?f:k)*shp*(r+n)]},black,92,84),92)}).scale.set(1.16,1.1,1.1);

 // ---------- knobbly black massage block ----------
 b.group([1,S[2]+.01,3.9],[0,-9,0],()=>{b.rbox(1.75,.5,3.2,.12,[0,.4,0],black,null,2);for(let i=0;i<2;i++)for(let j=0;j<5;j++){b.rbox(.9,.86,.6,.15,[(i-.5)*.95,.46,(j-2)*.67],black,[R(-2,2),R(-2,2),0],3)}});

 // ---------- see-through bags ----------
 const sheet=(W,L,amp,seed,n=34)=>(u,v)=>{const x=(u-.5)*W*(1+.1*noise(v*90+seed,3)),z=(v-.5)*L*(1+.1*noise(u*80,seed));return[x,.05+amp*(.5+.5*noise(u*70+seed,v*70))**2+amp*.9*Math.max(0,noise(u*26+seed*3,v*30)),z]};
 b.group([2.5,S[2]+.02,-.1],[0,28,0],()=>{filmUV(b.surface(sheet(3.9,2.6,.22,12),film,22,16));for(const[x0,z0,x1,z1,x2,z2,y]of[[-1.6,.7,2.2,-1.1,2,-.55,.34],[-1.1,1.3,2.1,-.8,1.4,.1,.5],[-1.9,-.3,.6,.9,.1,1.5,.28]])filmUV(b.surface((u,v)=>[x0+u*(x1+(x2-x1)*v-x0),.1+y*u*(1-.5*v)+.08*noise(u*60+x0*9,v*40),z0+u*(z1+(z2-z1)*v-z0)],film,12,5))});
 b.group([-4.1,S[1]+.02,9],[0,-24,0],()=>{filmUV(b.surface(sheet(2.9,4.6,.4,90),film,20,24));filmUV(b.surface(sheet(2.4,4.3,.9,31),film,20,24));filmUV(b.surface((u,v)=>[-1+.75*u+.12*noise(v*80,5),.75+.3*Math.sin(u*3.1)+.12*noise(v*90,u*50),-1.6+3.6*v],film,5,18),.93,1);filmUV(b.surface((u,v)=>[.95+.5*u-.5*v,.12+.8*(1-u)*(.6+.4*v),-2+4.2*v],film,5,12))});
 const bag=(x,z,W,L,lean,ry,seed,fill)=>b.group([x,S[1]+.05,z],[0,ry,0],()=>b.group(null,[-lean,0,0],()=>{fill();
   for(const s of[-1,1])filmUV(b.surface((u,v)=>{const e=Math.min(1,4*u,4*(1-u),5*v),top=Math.max(0,v-.78);return[(u-.5)*W*(1-.6*top)+.12*noise(v*60+seed,s*9),v*L,s*(.04+.26*e*(.7+.5*noise(u*60+seed,v*70)))+top*1.2*noise(u*70+seed,v*40+s*20)]},film,18,20));
   b.bar([-W/2+.05,.05,0],[W/2-.05,.05,0],.03,film,{seg:6})}));
 bag(-.5,10.3,2.9,6.6,33,10,7,()=>{b.box(2.35,4.7,.05,[0,2.55,-.02],cream);
   for(const[x,y]of[[-.5,1.75],[.45,2.15]]){b.rbox(.5,1.9,.22,.08,[x,y,.14],black,null,2);b.rbox(.95,.4,.24,.08,[x-.22,y+.85,.15],black,null,2);b.cyl(.17,.3,[x+.05,y-.95,.15],black,[90,0,0],{seg:14})}});
 bag(-2.7,10,2,6.2,36,4,28,()=>{for(const[x,c]of[[-.52,cream],[-.04,white],[.44,cream]])b.rbox(.34,4.9,.16,.04,[x,2.7,x*.1],c,[0,0,x*2],2)});

 // ---------- bottom shelf ----------
 // narrow carton on edge (seam and end flap showing) and a few loose sheets against it
 b.rbox(1.35,10.1,8.4,.04,[-5.02,S[0]+5.06,4.6],inner,null,2);b.box(.02,10,.012,[-5.02,S[0]+5.06,8.806],kraft);b.box(1.2,.02,.012,[-5.02,S[0]+8.9,8.806],kraft);b.box(.012,9.9,.7,[-5.7,S[0]+5.06,4.6],cream);
 for(let i=0;i<3;i++)b.box(.07,8.6-i*.5,7.6,[-4.2+i*.13,S[0]+4.3-i*.25,3.4+i*.2],[white,kraft,cream][i],[0,0,1.2]);
 b.group([.6,S[0]+.01,2.4],[0,-2,0],()=>{const c=inner;b.rbox(7.2,7.4,6.6,.06,[0,3.7,0],c,null,2);cut(b.plane(7.1,2.6,[0,1.35,3.32],gloss),1340,750,2040,1010);b.box(7.22,.02,2,[0,7.41,0],film);b.box(.03,.02,6.5,[0,7.415,0],kraft)});
 b.surface((u,v)=>{const q=noise(u*55+9,v*60),x=(u-.5)*8.2+.4*noise(v*50,4),z=(v-.5)*4.2+.4*noise(u*50,70);return[x-.4,S[0]+.04+.55*(q*.5+.5)**2+.35*Math.max(0,noise(u*120,v*110)),z+8.8]},inner,32,22);
 b.g.traverse(e=>{if(e.material===film)e.castShadow=false}); // clear plastic throws no hard shadow
 return b.g}
