// Black work table with a white two-post printer (left) and an Ender 3 (right), green tub and yellow bag on the shelves.
export default function(kit,{w,h,d}){const {builder,M,mat,TEX,THREE,drawTex,rng,noise}=kit;const b=builder();
const T=28.5,U=.787,{PI,sin,cos,abs,min,max}=Math;
// ---------- materials ----------
const top=mat({color:'#101113',roughness:.46,bumpMap:TEX.wood(),bumpScale:.12,roughnessMap:TEX.smudge()}),
 ano=mat({color:'#141518',roughness:.4,metalness:.55}),blk=mat({color:'#0c0d0e',roughness:.46,bumpMap:TEX.grain(),bumpScale:.2}),steel=blk,
 gloss=M.gloss('#08090b'),white=M.plastic('#f7f8f8',.36),alu=mat({color:'#d3d7db',roughness:.38,metalness:.4,roughnessMap:TEX.smudge()}),
 grey=M.plastic('#85898f',.5),pei=mat({color:'#2e2927',roughness:.62,metalness:.35,bumpMap:TEX.grain(),bumpScale:.8}),
 tan=mat({color:'#dca04e',roughness:.7,bumpMap:TEX.grain(),bumpScale:.4}),frost=mat({color:'#eef8e2',opacity:.42,transparent:true,roughness:.35,side:THREE.DoubleSide,depthWrite:false}),
 green=mat({color:'#6ba236',roughness:.42}),yellow=mat({color:'#f8d200',roughness:.36,side:THREE.DoubleSide}),cloth=mat({color:'#656373',roughness:.8,bumpMap:TEX.weave(),bumpScale:.3,side:THREE.DoubleSide}),
 milk=mat({color:'#b4bfb2',roughness:.45,side:THREE.DoubleSide}),psu=mat({color:'#62686a',roughness:.45,metalness:.5}),
 ptfe=mat({color:'#c3e0f2',roughness:.25});
// the filmic tone curve washes strong colors out; a blue just below zero keeps them as rich as in the photos
yellow.color.b=-.2;tan.color.b*=.6;
// ---------- one sheet holding every print and label ----------
const cell={crea:[0,0,512,72],qr:[0,80,160,160],ender:[170,80,200,170],lcd:[380,80,220,132],plate:[610,80,250,150],warn:[0,260,64,64],fan:[70,260,150,150],logo:[230,260,150,150],psu:[390,260,200,260],bag:[0,540,480,300],ybox:[600,260,200,120],cup:[600,390,200,200],ticks:[810,260,200,40],tag:[810,310,60,100],mark:[880,310,120,120],paper:[500,610,240,200],red:[970,610,20,20],bambu:[760,610,200,60],dust:[0,850,512,170],psuY:[760,690,90,120]};
const atlas=drawTex(1024,1024,(x)=>{const r=rng(31),at=(n,f)=>{const[X,Y,W,H]=cell[n];x.save();x.translate(X,Y);x.beginPath();x.rect(0,0,W,H);x.clip();f(W,H);x.restore()};
 const bars=(X,Y,W,n,gap,c,t=4)=>{x.fillStyle=c;for(let i=0;i<n;i++){let q=X;while(q<X+W){const l=r(6,26);x.fillRect(q,Y+i*gap,min(l,X+W-q),t);q+=l+5}}};
 at('crea',(W,H)=>{x.fillStyle='#e9ecee';x.font='900 62px Arial Black,Arial';x.textBaseline='middle';x.textAlign='center';x.fillText('CREALITY',W/2,H/2+3,W-16);x.globalCompositeOperation='destination-out';x.fillRect(0,H*.5,W,3)});
 at('qr',(W)=>{x.fillStyle='#f2f4f4';x.fillRect(0,0,W,W);x.fillStyle='#15171a';const n=21,s=(W-24)/n;for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(r()>.52)x.fillRect(12+i*s,12+j*s,s+.5,s+.5);for(const[i,j]of[[0,0],[n-7,0],[0,n-7]]){x.fillStyle='#f2f4f4';x.fillRect(12+i*s-2,12+j*s-2,7*s+4,7*s+4);x.fillStyle='#15171a';x.fillRect(12+i*s,12+j*s,7*s,7*s);x.fillStyle='#f2f4f4';x.fillRect(12+(i+1)*s,12+(j+1)*s,5*s,5*s);x.fillStyle='#15171a';x.fillRect(12+(i+2)*s,12+(j+2)*s,3*s,3*s)}});
 at('ender',(W,H)=>{x.fillStyle=x.strokeStyle='#f0f1f2';x.font='italic 900 62px Georgia,serif';x.textAlign='center';x.fillText('Ender',W/2,H-18,W-12);
  x.lineWidth=7;x.lineCap='round';x.beginPath();x.moveTo(58,88);x.quadraticCurveTo(70,50,104,62);x.quadraticCurveTo(140,74,150,44);x.stroke();for(let i=0;i<5;i++){x.beginPath();x.moveTo(92+i*8,58);x.lineTo(70+i*17,12+i*5);x.lineTo(108+i*8,62);x.fill()}x.beginPath();x.moveTo(140,52);x.lineTo(178,34);x.lineTo(160,56);x.lineTo(176,66);x.lineTo(140,70);x.fill()});
 at('lcd',(W,H)=>{const g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,'#123c8c');g.addColorStop(1,'#081f58');x.fillStyle=g;x.fillRect(0,0,W,H);x.globalAlpha=.22;bars(18,22,W-40,4,26,'#cfe6ff',7)});
 at('plate',(W,H)=>{x.fillStyle='#c9ced2';x.fillRect(0,0,W,H);x.strokeStyle='#33373b';x.lineWidth=4;x.strokeRect(8,8,W-16,H-16);bars(20,24,W-44,8,14,'#33373b',6);x.fillRect(W-70,H-56,48,36)});
 at('warn',(W)=>{x.fillStyle='#f3cf16';x.beginPath();x.moveTo(W/2,4);x.lineTo(W-3,W-8);x.lineTo(3,W-8);x.fill();x.fillStyle='#111';x.fillRect(W/2-4,20,7,20);x.fillRect(W/2-4,44,7,7)});
 at('fan',(W)=>{x.translate(W/2,W/2);x.fillStyle='#050506';x.beginPath();x.arc(0,0,W/2-2,0,7);x.fill();x.fillStyle='#2b2d31';for(let i=0;i<9;i++){x.rotate(PI*2/9);x.beginPath();x.moveTo(16,0);x.quadraticCurveTo(44,-16,68,6);x.lineTo(62,24);x.quadraticCurveTo(40,4,16,12);x.fill()}x.beginPath();x.arc(0,0,23,0,7);x.fill();x.fillStyle='#515459';x.beginPath();x.arc(0,0,13,0,7);x.fill()});
 at('logo',(W)=>{x.translate(W/2,W/2);x.fillStyle='#2a2c2e';x.beginPath();x.arc(0,0,72,0,7);x.fill();x.fillStyle='#c9b98a';x.beginPath();x.arc(0,0,58,0,7);x.fill();x.fillStyle='#23211d';for(let i=0;i<6;i++){x.rotate(PI/3);x.beginPath();x.arc(32,0,13,0,7);x.fill()}x.beginPath();x.arc(0,0,14,0,7);x.fill()});
 at('psu',(W,H)=>{x.fillStyle='#17191b';x.translate(W/2,H*.4);for(let k=1;k<5;k++)for(let i=0;i<4;i++){x.beginPath();x.arc(0,0,k*18+7,i*PI/2+.15,(i+1)*PI/2-.15);x.arc(0,0,k*18-3,(i+1)*PI/2-.15,i*PI/2+.15,true);x.fill()}});
 at('psuY',(W,H)=>{x.fillStyle='#ecc91a';x.fillRect(0,0,W,H);bars(8,14,W-18,6,16,'#3a3312',5)});
 at('bag',(W,H)=>{x.strokeStyle='#12520e';x.lineCap='round';const scr=(X,Y,n,s,lw)=>{x.lineWidth=lw;x.beginPath();x.moveTo(X,Y);for(let i=0;i<n;i++){const q=X+i*s;x.bezierCurveTo(q+s*.2,Y-s*r(.5,1.7),q+s*.7,Y-s*r(.3,1),q+s*.55,Y+r(-3,4));x.lineTo(q+s,Y+r(-4,4))}x.stroke()};
  x.fillStyle='#12520e';x.beginPath();x.moveTo(250,20);x.lineTo(290,52);x.lineTo(212,52);x.fill();scr(170,100,8,19,5);scr(70,190,12,27,6);x.globalAlpha=.75;for(const[y,n]of[[232,15],[262,12]])scr(90,y,n,20,2.5);x.fillStyle='#12520e';x.fillRect(60,282,350,3)});
 at('ybox',(W,H)=>{x.fillStyle='#f5b400';x.fillRect(0,0,W,H);x.fillStyle='#17181a';x.beginPath();x.moveTo(0,0);x.lineTo(70,0);x.lineTo(26,H);x.lineTo(0,H);x.fill();bars(86,30,90,3,20,'#5b4a08',7)});
 at('cup',(W,H)=>{x.fillStyle='#f1f3ec';x.fillRect(0,0,W,H);x.fillStyle='#3e8c35';x.fillRect(0,0,W,52);x.fillStyle='#8cc06a';for(let i=0;i<4;i++)for(let j=0;j<2;j++)x.fillRect(i*50+j*25,52+j*25,25,25);x.fillStyle='#3e8c35';x.beginPath();x.arc(W*.5,H*.66,50,0,7);x.fill();x.fillStyle='#d9e8c4';x.beginPath();x.arc(W*.5,H*.66,33,0,7);x.fill();x.fillStyle='#2d6a29';x.beginPath();x.arc(W*.5,H*.66,18,0,7);x.fill()});
 at('ticks',(W,H)=>{x.fillStyle='#b9bec2';x.fillRect(4,10,42,16);x.fillRect(54,10,34,16)});
 at('tag',(W,H)=>{x.fillStyle='#08a045';x.fillRect(0,0,W,H)});
 at('mark',(W)=>{x.strokeStyle='#f3f3f6';x.lineWidth=9;x.lineJoin='round';x.beginPath();x.moveTo(18,96);x.lineTo(54,20);x.lineTo(70,66);x.lineTo(104,74);x.lineTo(40,100);x.stroke()});
 at('paper',(W,H)=>{x.fillStyle='#f4f4f1';x.fillRect(0,0,W,H);bars(20,24,W-50,9,18,'#9ba0a5',5);x.fillStyle='#cc3030';x.fillRect(20,H-40,70,22)});
 at('dust',(W,H)=>{for(let i=0;i<260;i++){x.fillStyle=`rgba(205,208,212,${r(.05,.3)})`;x.beginPath();x.arc(r(0,W),r(0,H),r(.4,1.5),0,7);x.fill()}x.lineWidth=1.2;for(let i=0;i<26;i++){x.strokeStyle=`rgba(190,193,198,${r(.05,.2)})`;const X=r(0,W),Y=r(0,H);x.beginPath();x.moveTo(X,Y);x.quadraticCurveTo(X+r(-20,20),Y+r(-8,8),X+r(-50,50),Y+r(-14,14));x.stroke()}});
 at('red',(W,H)=>{x.fillStyle='#96130f';x.fillRect(0,0,W,H)});
 at('bambu',(W,H)=>{x.fillStyle='#9ba0a4';x.font='600 30px Arial';x.textAlign='center';x.fillText('BambuLab',W/2,40)});
});
const ink=M.decal(atlas,.5);
const uvCell=(g,n)=>{const[X,Y,W,H]=cell[n],u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,(X+1+u.getX(i)*(W-2))/1024,1-(Y+1+(1-u.getY(i))*(H-2))/1024);return g};
const label=(n,W,H,at,rot)=>{const e=b.add(uvCell(new THREE.PlaneGeometry(W,H),n),ink,at,rot);e.castShadow=false;return e};
// ---------- helpers ----------
const mkShape=(p)=>Object.assign(new THREE.Shape(p),{isShape:true});
const R=(W,H,D,r,at,m,rot,seg=1)=>b.rbox(W,H,D,r,at,m,rot,seg);
const bolt=(at,axis='z',r=.13,m=alu)=>{const rot=axis==='z'?[90,0,0]:axis==='x'?[0,0,90]:[0,0,0];b.cyl(r,.1,at,m,rot,{seg:10});const q=[...at],i='xyz'.indexOf(axis);q[i]+=.045;b.add(new THREE.CircleGeometry(r*.5,6),blk,q.map((v,k)=>k===i?v+.008:v),axis==='z'?null:axis==='x'?[0,90,0]:[-90,0,0])};
/** outline of an aluminium V-slot extrusion, nx by ny cells */
const slot=(nx,ny,u=U)=>{const p=[],W=nx*u,H=ny*u,side=(n,x0,y0,dx,dy,ix,iy)=>{for(let i=0;i<n;i++){const c=(i+.5)*u;for(const[s,k]of[[-.2,0],[-.125,.07],[-.21,.1],[-.21,.17],[-.1,.27],[.1,.27],[.21,.17],[.21,.1],[.125,.07],[.2,0]])p.push([x0+dx*(c+s)+ix*k,y0+dy*(c+s)+iy*k])}};
 p.push([-W/2,-H/2]);side(nx,-W/2,-H/2,1,0,0,1);p.push([W/2,-H/2]);side(ny,W/2,-H/2,0,1,-1,0);p.push([W/2,H/2]);side(nx,W/2,H/2,-1,0,0,-1);p.push([-W/2,H/2]);side(ny,-W/2,H/2,0,-1,1,0);return p};
const ext=(nx,ny,L,at,rot)=>b.extrude(slot(nx,ny),L,at,ano,rot,{bevel:0});
const beam=(a,c,W,t,m,q=.12)=>{const A=new THREE.Vector3(...a),C=new THREE.Vector3(...c),e=b.rbox(t,W,A.distanceTo(C),Math.min(q,t/2-.01),A.clone().add(C).multiplyScalar(.5),m,null,2);e.quaternion.setFromRotationMatrix(new THREE.Matrix4().lookAt(C,A,new THREE.Vector3(0,1,0)));return e};
const cable=(pts,r,m=blk,seg=pts.length*6,sides=6)=>b.tube(pts,r,m,{seg,sides});
const circ=(r,n,cx=0,cy=0,cw)=>Array.from({length:n},(_,i)=>{const a=i/n*PI*2*(cw?-1:1);return new THREE.Vector2(cx+r*cos(a),cy+r*sin(a))});
const V2=(l)=>l.map(q=>new THREE.Vector2(...q));
const hole=(s,pts)=>{const p=new THREE.Path();p.setFromPoints(pts);s.holes.push(p)};

// ================= TABLE =================
const L=-23.35,X1=8.6,RR=23.35,zF=9.25,zB=-9.25;
b.rbox(48,.8,20,.09,[0,T-.4,0],top,null,2);
label('dust',47,19,[0,T+.012,0],[-90,0,0]);
for(const x of[L,X1,RR])for(const z of[zF,zB]){R(1.15,T-1.3,1.15,.1,[x,.5+(T-1.3)/2,z],steel);b.cyl(.2,.4,[x,.35,z],alu,null,{seg:10});b.cyl(.5,.2,[x,.1,z],blk,null,{seg:16})}
for(const z of[zF,zB])R(46.7,.8,.8,.06,[0,T-1.2,z],steel);
for(const x of[L,X1,RR]){R(.8,.8,18.5,.06,[x,T-1.2,0],steel);R(.8,.8,18.5,.06,[x,3,0],steel);for(const z of[zF,zB])for(const y of[3,T-1.25])bolt([x+.6,y,z],'x',.15,blk)}
for(const x of[X1,RR])R(.8,.8,18.5,.06,[x,14,0],steel);
for(const y of[3,14]){R(13.8,.55,y>9?16.8:18.2,.06,[(X1+RR)/2,y+.42,y>9?-.7:0],top);for(const z of y>9?[zB]:[zF,zB])R(13.8,.7,.6,.06,[(X1+RR)/2,y-.02,z],steel)}
// crossed rods across the open back bay
b.bar([L+.5,T-2.4,zB],[X1-.5,6.4,zB],.11,steel,{seg:8});b.bar([L+.5,6.4,zB-.22],[X1-.5,T-2.4,zB-.22],.11,steel,{seg:8});
b.cyl(.42,.5,[(L+X1)/2,(T+4)/2,zB-.1],steel,[90,0,0],{seg:18});bolt([(L+X1)/2,(T+4)/2,zB+.18],'z',.16);
for(const[x,y]of[[L+.55,T-2.4],[X1-.55,T-2.4],[L+.55,6.4],[X1-.55,6.4]])R(.16,1.1,.7,.05,[x,y,zB+.1],steel);

// ================= WHITE PRINTER =================
b.group([-14,T,0],[0,1.2,0],()=>{
 b.rbox(13.8,2.15,13,.55,[0,1.4,1.7],white,null,4);b.rbox(13.2,.5,12.4,.2,[0,.36,1.7],grey,null,2);for(const x of[-5.8,5.8])for(const z of[-3.8,7.2])b.cyl(.55,.2,[x,.1,z],blk,null,{seg:16});
 b.rbox(11.4,2.5,2.6,.35,[0,1.6,-5.7],white,null,3);R(10.6,.12,.5,.05,[0,2.86,-5.6],grey);
 for(const x of[-3.6,0,3.6])R(.16,.05,.75,.02,[x,2.49,7.1],blk);
 label('tag',.34,.85,[5.75,1.6,8.215]);R(.5,.08,.06,.02,[4.6,1.35,8.19],grey);
 // bed, plate and runners
 for(const x of[-2.6,2.6])R(.9,.3,9.4,.06,[x,2.58,1.2],blk);
 b.rbox(10.3,.34,10.2,.12,[0,2.98,1.5],white,null,2);R(9.6,.12,9.6,.05,[0,2.76,1.5],alu);
 {const s=mkShape(),q=5.22,c=.35;s.moveTo(-q+c,-q);s.lineTo(-1.6,-q);s.lineTo(-1.3,-q-.28);s.lineTo(1.3,-q-.28);s.lineTo(1.6,-q);s.lineTo(q-c,-q);s.quadraticCurveTo(q,-q,q,-q+c);s.lineTo(q,q-c);s.quadraticCurveTo(q,q,q-c,q);s.lineTo(q-.9,q);s.lineTo(q-1.05,q-.22);s.lineTo(-q+1.05,q-.22);s.lineTo(-q+.9,q);s.lineTo(-q+c,q);s.quadraticCurveTo(-q,q,-q,q-c);s.lineTo(-q,-q+c);s.quadraticCurveTo(-q,-q,-q+c,-q);b.extrude(s,.08,[0,3.2,1.5],pei,[-90,0,0],{bevel:.015,seg:5})}
 label('ticks',1,.2,[-4.4,3.255,6.5],[-90,0,0]);label('warn',.3,.3,[0,3.255,6.6],[-90,0,0]);
 // uprights on grey shoes, top beam
 for(const s of[-1,1]){b.rbox(2.25,3.3,2.5,.3,[s*6.55,1.75,-5.75],grey,null,3);b.rbox(1.95,14,1.7,.28,[s*6.55,9.8,-5.8],alu,null,3);b.rbox(2.05,1.05,1.85,.3,[s*6.5,16.5,-5.8],grey,null,3);R(.12,12.2,.5,.04,[s*5.56,9.8,-5.8],blk);R(.5,12.4,.06,.02,[s*6.55,9.8,-6.66],blk)}
 b.rbox(11.4,.85,1.45,.2,[0,16.5,-5.8],white,null,3);
 R(.5,.5,.6,.1,[-1.3,16.15,-4.95],white);
 // X rail
 const y=9.9,z=-4.1;b.rbox(16.2,1.15,.75,.1,[.2,y,z],alu,null,2);R(15.6,.5,.34,.05,[.2,y+.08,z+.48],alu);R(15.8,.12,.42,.03,[.2,y-.42,z+.4],blk);
 for(let i=0;i<14;i++)b.cyl(.085,.02,[-5.6+i*.93,y+.08,z+.655],blk,[90,0,0],{seg:8});
 // motor end
 b.rbox(2.3,2.9,2.1,.35,[7.9,y+.1,z+.2],white,null,4);b.rbox(2.4,.5,1.5,.2,[6.5,y+1.75,z-.1],white,null,2);b.rbox(2.6,2.2,1,.2,[6.7,y,z-.75],grey,null,2);R(1.7,.03,.04,.01,[7.9,y+.9,z+1.25],grey);
 for(const[p,q]of[[-.75,-1],[.75,-1],[.75,1.2]])b.cyl(.09,.04,[7.9+p,y+q,z+1.25],grey,[90,0,0],{seg:8});
 b.rbox(.7,1.5,1.2,.15,[-8.25,y,z],grey,null,2);
 // toolhead parked at the left
 b.rbox(2.6,3.2,1.7,.38,[-6.7,y+.1,z+1.75],white,null,4);b.rbox(2.2,1.1,1.5,.25,[-6.7,y+1.9,z+1.5],white,null,3);b.rbox(.75,1.1,.7,.14,[-6.8,y+2.85,z+1.5],white,null,2);
 b.rbox(2.1,1.9,.9,.1,[-6.7,y,z+.6],blk,null,2);label('logo',.86,.86,[-6.7,y+.35,z+2.63]);b.ring(.45,.045,[-6.7,y+.35,z+2.63],grey,[0,0,0]);label('bambu',1.3,.39,[-6.7,y-.6,z+2.625]);
 b.rbox(1.9,1,1.4,.15,[-6.6,y-1.85,z+1.65],blk,null,2);b.rbox(.55,2,1.2,.12,[-8.2,y-1.1,z+1.6],blk,null,2);R(1,.6,.9,.08,[-6.6,y-2.45,z+1.7],grey);b.cyl(.06,.4,[-6.6,y-2.9,z+1.7],alu,null,{r2:.22,seg:12});label('ticks',.8,.18,[-6.6,y-1.8,z+2.37]);
 for(const s of[-1,1])b.cyl(.14,.06,[-6.7+s*.85,y+1.95,z+2.27],grey,[90,0,0],{seg:10});
 // filament holder: kinked arm, black spool beside it, guide tube
 const ax=3.1,P0=[ax,16.6,-5.5],P1=[ax-1.15,21,-3.2],P2=[ax-.2,24.9,-4.5];
 b.rbox(1.9,1.5,2.4,.25,[ax,16.6,-5.7],white,null,3);beam(P0,P1,1.05,1.25,white,.25);beam([P1[0],P1[1]-.3,P1[2]],P2,.9,1.05,white,.25);b.cyl(.72,1.6,[ax-1.1,21,-3.5],white,[0,0,90],{seg:24});
 b.rbox(2.9,.6,.75,.2,[ax+.8,25.1,-4.4],white,null,2);b.bar([ax+2.2,25.1,-4.4],[ax+2.75,25,-4.3],.24,alu,{seg:10});
 b.bar([ax-.8,21,-3.9],[ax+4.2,21,-3.9],.42,white,{seg:18});
 for(const x of[ax+1.3,ax+3.75]){const s=mkShape(circ(3.9,56));hole(s,circ(1.05,24,0,0,1));for(let i=0;i<3;i++)hole(s,circ(.62,12,1.95*cos(i*2.094+.5),1.95*sin(i*2.094+.5),1));b.extrude(s,.12,[x,20.85,-3.9],blk,[0,90,0],{bevel:.025})}
 b.cyl(3.03,2.35,[ax+2.52,20.85,-3.9],gloss,[0,0,90],{seg:40});for(let i=-5;i<=5;i++)b.add(new THREE.TorusGeometry(3.03,.1,4,32),gloss,[ax+2.52+i*.2,20.85,-3.9],[0,90,0]);
 cable([[ax+2.7,25,-4.3],[ax+4.5,24,-3.2],[ax+5,21.2,-1.6],[ax+4.5,18.7,-.8],[ax+2.4,17,-1.6],[-1.2,16.75,-4.5],[-3,16.4,-4.2],[-5.6,14.8,-3],[-6.6,13,-2.6]],.085,ptfe,48);
 cable([[-6.5,12.8,-2.9],[-6,14.6,-3.4],[-4.2,16,-4.5],[-1.3,16.45,-4.75],[2,16.1,-4.8],[6,14.7,-4.6],[9.2,13.6,-5.4],[10,12,-7.4],[8.8,6,-8.4],[6.8,2,-7.8],[5,1.8,-6.9]],.1,blk,52);
 cable([[8.1,y-1.3,z-.2],[8.6,y-3,z-.6],[10,y-4,-5.6],[10.2,y-6.5,-7.6],[8.4,.8,-8.4],[4,.5,-7.8]],.13,blk,36);
 cable([[-5,2.9,-6.2],[-4.3,4,-5.4],[-2.6,3.6,-4.8],[-1.9,2.7,-5]],.14,blk,24);cable([[-5.5,2.9,-6],[-5,4.4,-5.1],[-3,4,-4.5],[-2.2,2.7,-4.9]],.14,blk,24);
 // touch screen on its hinge
 b.group([8.55,2.75,5.75],[-54,3,0],()=>{b.rbox(3.9,2.9,.42,.2,[0,0,0],white,null,4);b.rbox(3.5,2.5,.05,.02,[0,0,.215],gloss,null,2);b.rbox(1.6,1.3,.7,.2,[-.6,-.4,-.5],grey,null,2)});
 b.rbox(2.2,.7,1.4,.2,[7.2,1.5,5.5],white,null,2);beam([7.6,1.5,5.5],[8.2,2.5,5.6],.8,.7,grey,.1);
});
// purge cups and scrapers at the left corner
for(const[x,z,r,H]of[[-22.5,4.6,1.28,2.2],[-22.35,7.35,1.15,2.1]])b.lathe([[0,0],[r*.95,0],[r,.15],[r+.04,H],[r-.06,H],[r-.1,.2],[0,.2]],[x,T,z],white,null,36);
beam([-22.4,T+.4,4.7],[-21.7,T+3.9,4.1],.5,.12,blk,.04);beam([-21.8,T+3.4,4.2],[-21.65,T+4.2,4],.62,.3,blk,.08);
b.pipe([[-22.6,T+.4,7.2],[-22.5,T+2.8,7],[-22.05,T+2.8,7.2],[-22,T+.5,7.4]],.09,alu,.25,{sides:6});b.bar([-22.3,T+.3,7.9],[-22.9,T+3.3,7.5],.12,blk,{seg:8});

// ================= BLACK PRINTER =================
b.group([14,T,0],null,()=>{
 const y0=1.35,zU=-3.5;
 // base
 for(const s of[-1,1])ext(2,2,14,[s*6.2,y0,.1],null);ext(2,2,14.6,[0,y0+.1,.4],null);ext(2,2,10.8,[0,y0,zU],[0,90,0]);
 for(const s of[-1,1])for(const z of[-6,6])b.cyl(.5,.5,[s*6.2,.28,z],blk,null,{seg:16});
 for(const x of[-6.2,6.2])R(1.62,1.62,.06,.02,[x,y0,-6.93],blk);
 // electronics case on the left with its rating plate
 R(4.1,2,9.4,.05,[-3.3,1.28,2.3],blk);R(5.8,2.05,.1,.03,[-4.15,1.3,7.14],blk);for(const[x,y]of[[-6.6,1.85],[-5.9,.8],[-1.6,1.85],[-1.6,.8]])bolt([x,y,7.2],'z',.12);
 label('plate',2.5,1.5,[-3.2,2.32,5.4],[-90,0,0]);for(let i=0;i<9;i++)R(.06,.04,1.6,.01,[-4.4+i*.28,2.29,2.2],ano);
 // Y beam nose and tensioner
 R(2.1,1.5,.12,.04,[0,1.3,7.76],blk);R(2.14,.1,.2,.03,[0,2.08,7.74],alu);for(const s of[-1,1]){bolt([s*.75,1.7,7.85],'z',.12);bolt([s*.75,.95,7.85],'z',.12)}R(.3,.05,13,.01,[0,2.28,.8],blk);
 // bed
 R(9.25,.13,9.25,.03,[0,3.02,1.75],ano);R(9.25,.16,9.25,.05,[0,3.19,1.75],blk);R(9.2,.1,.04,.01,[0,3.2,6.385],alu);R(.03,.04,9.2,.01,[4.64,3.2,1.75],alu);
 R(5.5,.14,7,.04,[0,2.55,1.75],ano);for(const[i,j]of[[-1,-1],[1,-1],[-1,1],[1,1]]){const x=i*4,z=1.75+j*4;beam([i*2.3,2.55,1.75+j*2.8],[x,2.55,z],.14,.8,ano,.03);b.cyl(.11,.35,[x,2.8,z],alu,null,{seg:8});b.cyl(.62,.22,[x,2.3,z],blk,null,{seg:20});b.cyl(.66,.07,[x,2.3,z],ano,null,{seg:12})}
 label('crea',3.7,.52,[-1.3,3.285,5.6],[-90,0,0]);label('warn',.28,.28,[3.9,3.285,5.7],[-90,0,0]);
 R(1.9,.14,.34,.04,[1.1,3.35,2.3],gloss,[0,-12,0]);R(.5,.22,.5,.06,[.6,3.38,2.2],gloss,[0,-12,0]);R(.4,.18,.45,.05,[1.7,3.37,2.45],gloss,[0,-12,0]);
 cable([[1,2.5,-2.6],[2.6,1.2,-4.4],[4.6,.5,-5.6],[2,.4,-6.4],[-3,.6,-6],[-4,1.3,-4.6]],.16,blk,36);
 // gantry frame
 for(const s of[-1,1]){ext(2,1,15.2,[s*6.2,9.7,zU],[90,0,0]);for(const y of[2.6,16.5])bolt([s*5.85,y,zU+.43],'z',.1);bolt([s*(6.2-.4),8.4,zU+.43],'z',.12);R(1.9,.9,.1,.03,[s*6.2,2.5,zU-.45],blk)}
 ext(1,1,14,[0,17.7,zU],[0,90,0]);for(const s of[-1,1]){R(.08,.8,.8,.03,[s*7.04,17.7,zU],blk);R(1.5,.06,.7,.02,[s*6.2,18.12,zU],blk)}
 // lead screw, Z motor
 b.cyl(.16,13.5,[-5.05,9.6,zU-1],alu,null,{seg:10});b.cyl(.3,.9,[-5.05,3.2,zU-1],alu,null,{seg:14});b.rbox(1.65,1.6,1.65,.12,[-5.05,1.9,zU-1.3],blk,null,2);R(1.65,.3,1.66,.1,[-5.05,2.75,zU-1.3],alu);
 for(let i=0;i<20;i++)b.add(new THREE.TorusGeometry(.165,.025,3,8),alu,[-5.05,3.9+i*.6,zU-1],[90,0,0]);
 b.rbox(.9,.7,1.1,.08,[-6.95,2.9,zU+.2],blk,null,2);bolt([-7.2,2.9,zU+.75],'z',.16);b.bar([-7.2,2.5,zU+.5],[-7.1,2,zU+.9],.2,alu,{seg:10});
 // X gantry
 const gy=6.7,gz=zU+1.25;ext(1,1,15.6,[.7,gy,gz],[0,90,0]);R(14.6,.24,.04,.01,[.9,gy,gz+.42],blk);R(14.6,.04,.24,.01,[.9,gy+.5,gz],blk);
 const wheel=(x,y,z)=>{b.lathe([[.16,-.2],[.42,-.2],[.48,-.06],[.48,.06],[.42,.2],[.16,.2]],[x,y,z],blk,[90,0,0],18);bolt([x,y,z+.22],'z',.17)};
 // right carriage plate and belt tensioner
 b.extrude([[-1.6,-1.7],[1.3,-1.7],[1.7,-1.2],[1.7,.6],[.9,2.1],[.1,2.1],[-1.6,.5]],.14,[6.9,gy-.1,gz-.48],ano,null,{bevel:.03});for(const[p,q]of[[7.4,1.45],[7.4,-1.3],[5.8,-1.3]]){wheel(p,gy+q,gz-.85);bolt([p,gy+q,gz-.35],'z',.18)}
 for(const s of[-1,1])R(1.7,.1,.8,.03,[8.2,gy+s*.44,gz],ano);b.cyl(.36,.6,[8.65,gy,gz],alu,null,{seg:18});b.cyl(.14,1.1,[8.65,gy,gz],alu,null,{seg:10});for(const x of[7.4,7.95,8.5])bolt([x,gy+.1,gz+.45],'z',.13);
 R(1.6,.85,.12,.04,[8.2,gy,gz+.36],ano);
 // left: bracket, X motor with QR sticker, extruder behind it
 b.extrude([[-1.5,-1.7],[1.3,-1.7],[1.3,1],[.5,2],[-.4,2],[-1.5,1.1]],.14,[-6.5,gy-.1,gz-.48],ano,null,{bevel:.03});for(const[p,q]of[[-6.6,1.5],[-5.6,-1.3],[-7.4,-1.3]]){bolt([p,gy+q,gz-.35],'z',.17);wheel(p,gy+q,gz-.85)}
 b.rbox(2.3,2.3,1.9,.14,[-7.8,gy-.6,gz+.75],blk,null,2);label('qr',1.45,1.45,[-7.75,gy-.6,gz+1.72]);R(1.75,1.75,.5,.1,[-7.8,gy-.6,gz-.45],alu);
 b.rbox(1.65,1.65,1.6,.1,[-7,gy+1.25,zU-1.6],blk,null,2);R(1.6,.25,1.6,.05,[-7,gy+2.2,zU-1.6],alu);b.cyl(.5,.35,[-7,gy+2.55,zU-1.6],blk,null,{seg:18});b.cyl(.35,.25,[-7,gy+2.85,zU-1.6],alu,null,{seg:14});b.rbox(1.7,.5,.8,.1,[-6.5,gy+2.6,zU-1.1],blk,null,2);b.cyl(.16,.5,[-5.6,gy+2.6,zU-1.1],alu,[0,0,90],{seg:8});
 // hotend
 const hx=-3.7;b.extrude([[-1.4,-1.5],[1.4,-1.5],[1.4,.9],[.8,1.3],[-.8,1.3],[-1.4,.9]],.12,[hx,gy-.1,gz+.62],ano,null,{bevel:.03});for(const[p,q]of[[-1,.75],[1,.75],[0,-1.2]])bolt([hx+p,gy+q,gz+.74],'z',.14);
 b.rbox(2,2.15,1.6,.1,[hx,gy-.75,gz+1.5],blk,null,2);b.ring(.72,.05,[hx+.05,gy-.75,gz+2.31],ano,[0,0,0]);label('fan',1.4,1.4,[hx+.05,gy-.75,gz+2.325]);label('warn',.42,.42,[hx+.78,gy-1.58,gz+2.335]);label('warn',.3,.3,[hx-.78,gy+.1,gz+2.335]);
 b.extrude([[-.5,-.9],[.5,-.7],[.5,.6],[-.5,.6]],1.3,[hx-1.25,gy-1.5,gz+1.4],blk,[0,90,0],{bevel:.06});b.cyl(.62,.05,[hx-1.5,gy-.6,gz+1.4],ano,[0,0,90],{seg:18});R(.8,.5,.65,.05,[hx,gy-2.05,gz+1.4],alu);b.cyl(.05,.75,[hx,gy-2.7,gz+1.4],alu,null,{r2:.22,seg:10});
 R(1.2,.16,1.1,.04,[hx,gy+.4,gz+1.5],blk);label('red',1.14,1.04,[hx,gy+.49,gz+1.5],[-90,0,0]);label('red',1.14,.12,[hx,gy+.41,gz+2.06]);b.cyl(.16,.6,[hx,gy+.75,gz+1.5],alu,null,{seg:8});
 cable([[hx,gy+.8,gz+1.5],[hx+.15,gy+2.4,gz+1.4],[hx+1.3,gy+4.6,gz+.3],[hx+2.7,gy+5.3,gz-1.2],[hx+2.6,gy+4.2,gz-2.6],[hx+.6,gy+3.1,gz-3],[-5.6,gy+2.6,zU-1.1]],.085,ptfe,44,7);
 cable([[hx+.5,gy+.4,gz+1.2],[hx+.7,gy+2.4,gz+1],[hx+1.6,gy+4.7,gz-.1],[hx+2.2,gy+5.2,gz-1.5],[hx+.8,gy+4.4,gz-2.8],[-5.6,gy+2,gz-3.6],[-6.3,gy-1.5,gz-3.8],[-5.5,1.2,gz-4]],.17,blk,48);
 cable([[-8.2,gy-1.8,gz+.2],[-8.6,gy-3.8,gz-.4],[-8.4,1.2,gz-1.5],[-7.4,.5,gz-2.6]],.1,blk,28);
 // power supply standing behind the right upright
 b.rbox(2,8.6,4.4,.06,[6.1,6.2,zU-2.75],psu,null,2);R(2.04,1.3,4.44,.05,[6.1,2,zU-2.75],blk);label('psu',2.6,3.4,[7.12,7.4,zU-2.75],[0,90,0]);label('psuY',.8,1.1,[7.12,5.4,zU-3.9],[0,90,0]);for(const[y,z]of[[3.2,-1],[3.2,-4.5],[10.1,-1],[10.1,-4.5]])bolt([7.12,y,zU+z],'x',.1);
 R(.1,.9,1.3,.02,[7.14,2.1,zU-3.2],gloss);cable([[7.1,2,zU-3.2],[8.4,1.9,zU-3.4],[8.9,.7,zU-4],[7.4,.2,zU-5.3],[5.2,.2,zU-6.2],[4.5,-.5,zU-6.75],[4.3,-3,zU-6.72],[4.6,-10,zU-6.72],[4.3,-20,zU-6.7],[4.5,-28.34,zU-6.68]],.14,blk,44);
 // control box
 b.extrude([[2.6,.2],[8.4,.2],[8.4,1.95],[3.2,3.85],[2.6,3.5]],4.4,[7.15,0,0],blk,[0,-90,0],{bevel:.06});
 const tl=-90+20.07,on=(x,z)=>[x,1.95+(8.4-z)*1.9/5.2+.075,z];
 R(3.3,.05,2.1,.02,on(6.95,4.7),gloss,[20.07,0,0]);{const p=on(6.75,4.7);p[1]+=.05;label('lcd',2.75,1.6,p,[tl,0,0])}label('ender',2,1.6,on(6.2,7.05).map((v,i)=>i===1?v+.01:v),[tl,0,0]);
 {const p=on(8.35,6.7);b.cyl(.5,.4,[p[0],p[1]+.2,p[2]+.07],gloss,[20.07,0,0],{r2:.46,seg:28});b.cyl(.53,.08,[p[0],p[1]+.04,p[2]+.01],alu,[20.07,0,0],{seg:28})}
 for(const[x,y]of[[5.4,1.5],[5.4,.75],[8.9,1.5]])bolt([x,y,8.5],'z',.12);
 cable([[6.5,1.2,2.6],[5,.9,1.4],[2.8,.5,1.2],[-.6,.4,1.6]],.14,blk,20);
 // ---- filament stand and tan spool ----
 const sx=-4.5,sy=23.6,sz=zU+.28;
 {const s=mkShape(V2([[-.85,0],[.85,0],[.85,5],[1.02,5.5],[1.02,6.7],[-1.02,6.7],[-1.02,5.5],[-.85,5]]));for(const x of[-.5,0,.5])hole(s,V2([[x-.15,1.2],[x-.15,4.7],[x+.15,4.7],[x+.15,1.2]]));b.extrude(s,.36,[sx,18.05,sz],blk,null,{bevel:.04})}
 R(1.8,1.1,.9,.06,[sx,18.35,zU],blk);for(const s of[-1,1])bolt([sx+s*.55,18.4,sz+.22],'z',.11);
 b.lathe([[.32,-.2],[.82,-.2],[.82,.12],[.72,.22],[.4,.22],[.32,.1]],[sx,sy,sz+.2],blk,[90,0,0],32);b.bar([sx,sy,sz+.1],[sx,sy,sz-3.9],.42,blk,{seg:18});b.cyl(.31,.05,[sx,sy,sz+.2],gloss,[90,0,0],{seg:16});b.cyl(.75,.18,[sx,sy,sz-3.95],blk,[90,0,0],{seg:20});
 for(const z of[-.55,-3.4]){const s=mkShape(circ(3.95,64));hole(s,circ(1.05,28,0,0,1));
  for(const a of[30,150,270]){const t=a*PI/180,q=[];for(let i=0;i<8;i++)q.push([2.95+.17*sin(i/7*PI),.17*cos(i/7*PI)]);for(let i=0;i<8;i++)q.push([1.85-.17*sin(i/7*PI),-.17*cos(i/7*PI)]);hole(s,V2(q.map(([x,y])=>[x*cos(t)-y*sin(t),x*sin(t)+y*cos(t)])))}
  for(const a of[80,100,200,212,328,340])hole(s,circ(.07,8,3.62*cos(a*PI/180),3.62*sin(a*PI/180),1));
  b.extrude(s,.15,[sx,sy,sz+z],tan,[0,0,2],{bevel:.03})}
 for(const a of[32,152,272]){const t=a*PI/180;R(1.5,.5,.03,.01,[sx+2.4*cos(t),sy+2.4*sin(t),sz-.68],blk,[0,0,a])}
 b.add(new THREE.CylinderGeometry(1.75,1.75,2.8,40,1,true),tan,[sx,sy,sz-1.97],[90,0,0]);
 for(let i=0;i<7;i++)b.add(new THREE.TorusGeometry(1.8,.07,5,36),ptfe,[sx,sy,sz-2.7+i*.14]);
 cable([[sx-1.8,sy,sz-2.2],[sx-2.1,18.5,sz-2.1],[sx-2.45,13,sz-2],[sx-2.4,gy+2.8,zU-1.5]],.04,ptfe,20,5);
});
// small black carton stuffed with packaging between the printers, and the grey pouch in front
b.group([-.9,T,-6.1],[0,5,0],()=>{const t=.12;R(7,3.2,t,.03,[0,1.6,2.2],blk);R(7,3.2,t,.03,[0,1.6,-2.2],blk);for(const s of[-1,1])R(t,3.2,4.4,.03,[s*3.45,1.6,0],blk);R(6.9,.1,4.3,.03,[0,.08,0],blk);
 const crumple=(x,z,W,D,y,k,s)=>b.surface((u,v)=>{const e=min(1,5*min(u,1-u,v,1-v));return[x+(u-.5)*W+.35*noise(u*40+k,v*40),y+e*(s+1.1*abs(noise(u*28+k,v*30+k))+.5*noise(u*70,v*70+k)),z-(v-.5)*D]},white,22,16);
 crumple(-1.2,0,3.6,3.7,2.2,11,1.3);crumple(1.6,0,3.1,3.7,2.1,77,.8);label('paper',2.6,2.1,[1.5,4.1,1.6],[-38,12,18])});
// a soft drawstring pouch: wide body, neck turned back toward the black printer, one half folded over the other
const cur=(l)=>new THREE.CatmullRomCurve3(l.map(([x,z])=>new THREE.Vector3(x-1,0,z)),false,'centripetal');
const outer=cur([[-.6,5.5],[-.2,6.8],[1.1,7.6],[2.6,8],[4.4,7.4],[5.5,6.1],[5.85,4.5],[5.75,3.2],[6.2,2.3],[5.5,1.1]]),inner=cur([[-.5,3.9],[.5,3.95],[1.4,4.05],[2.2,4.1],[2.9,4],[3.4,3.8],[3.5,3.1],[3.4,2.4],[3.6,1.7],[4.5,.9]]);
const pouch=(u,v,o=0)=>{const A=outer.getPoint(u),C=inner.getPoint(u),x=C.x+(A.x-C.x)*v+.1*noise(u*60,v*50),z=C.z+(A.z-C.z)*v+.1*noise(u*60+50,v*50),e=Math.pow(max(0,min(1,sin(PI*v)*1.15)),.6)*Math.pow(min(1,7*min(u+.01,1.01-u)),.6);
 const k=(u-.54)*64,fold=k>=1?.42*Math.exp(-(k-1)/8):k<=-1?-.22*Math.exp((k+1)/5):.1+.32*k,ridge=(a,c,n)=>Math.pow(1-min(1,2.4*abs(noise(a,c))),n);
 const H=.45+.22*sin(u*6+.6)+fold*(.5+.5*v)+.4*ridge(x*9+40,z*7+x*4,2)+.2*ridge(x*17,z*15+90,2)+.2*noise(x*14,z*14)+(u>.8?.3*sin(v*13)*(u-.8)*4:0),hem=.1*Math.exp(-Math.pow((v-.93)*22,2));
 return[x,T+.05+o+e*max(.1,H)+hem,z]};
b.surface((u,v)=>pouch(u,v),cloth,64,26,{inches:[10,4]});
{const g=new THREE.PlaneGeometry(1,1,14,14),p=g.attributes.position,u=g.attributes.uv;for(let i=0;i<p.count;i++)p.setXYZ(i,...pouch(.94-u.getY(i)*-.0-.17*(1-u.getY(i)),.3+u.getX(i)*.45,.035));g.computeVertexNormals();b.add(uvCell(g,'mark'),ink).castShadow=false}
// clear sleeve under the cups, loose cable on the table
R(2.8,.03,2.5,.01,[-22.4,T+.035,8.3],frost);label('tag',.75,.45,[-22.6,T+.07,9.1],[-90,0,12]);
cable([[6.6,T+.3,-5.4],[5.6,T+.16,-2.2],[4.2,T+.13,-.2],[2.4,T+.13,.2],[1.6,T+.13,-1.4],[2.9,T+.13,-3.4],[3.6,T+.13,-6.4],[2.2,T+.13,-9],[-3,T+.13,-9.2],[-7.5,T+.15,-9],[-10,T+.5,-7.9]],.11,blk,44);

// ================= SHELF CONTENTS =================
{const cx=16,y=14.72,bz=1.35,Dp=17,Wd=11.9;
 const tub=(y0,y1,w0,w1,d0,d1,m,i0=0,i1=32,o=0,r=1.1)=>{const ring=(W,D)=>{const p=[];for(const[sx,sz,a0]of[[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]])for(let i=0;i<=7;i++){const a=(a0+i/7)*PI/2;p.push([sx*(W/2-r)+r*cos(a),sz*(D/2-r)+r*sin(a)])}p.push(p[0]);return p},A=ring(w0,d0),B=ring(w1,d1),n=i1-i0;return b.surface((u,v)=>{const i=i1-Math.round(u*n),a=A[i],c=B[i];return[cx+a[0]*(1-v)+c[0]*v,y0+(y1-y0)*v,bz+a[1]*(1-v)+c[1]*v]},m,n,3)};
 const slab=(W,D,H,y,m,r=1.1,bev=.12)=>{const s=mkShape(),x=W/2-bev,z=D/2-bev;s.moveTo(-x+r,-z);s.lineTo(x-r,-z);s.absarc(x-r,-z+r,r,-PI/2,0);s.lineTo(x,z-r);s.absarc(x-r,z-r,r,0,PI/2);s.lineTo(-x+r,z);s.absarc(-x+r,z-r,r,PI/2,PI);s.lineTo(-x,-z+r);s.absarc(-x+r,-z+r,r,PI,PI*1.5);return b.extrude(s,H,[cx,y,bz],m,[-90,0,0],{bevel:bev,seg:7})};
 slab(Wd,Dp,.4,y+.2,white);for(const[i0,i1,m]of[[0,15,green],[15,16,milk],[16,31,green],[31,32,milk]]){tub(y+.35,y+5.3,Wd-1.2,Wd-.7,Dp-1.2,Dp-.7,m,i0,i1);tub(y+4.45,y+5.65,Wd-.5,Wd-.3,Dp-.5,Dp-.3,m,i0,i1)}
 tub(y+4.45,y+4.46,Wd-.75,Wd-.5,Dp-.75,Dp-.5,green,0,31);slab(Wd,Dp,.62,y+5.75,white,1.5,.26);
 slab(Wd-1.5,Dp-1.5,.12,y+6,white,.8,.04);
 const lt=y+6.07;
 b.group([cx-3.2,lt,4.5],[0,16,0],()=>{R(3.8,1.1,5.2,.04,[0,.55,0],white);R(3.5,.08,2.3,.02,[0,1.13,-1.35],blk);label('ticks',1.5,.34,[-.5,1.185,-1.9],[-90,0,0]);R(2.7,.1,2.1,.02,[-.35,1.15,.55],yellow,[0,4,0]);b.group([1.85,1.1,.2],[0,0,52],()=>{R(1.5,.05,4.6,.02,[.75,0,0],white);R(1.3,.03,4.3,.01,[.75,.035,0],yellow)});label('ticks',.9,.3,[0,.5,2.615])});
 b.group([cx+2.1,lt,4.1],[0,24,0],()=>{R(3.6,1,8,.05,[0,.5,0],white);R(3.66,.55,8.06,.05,[0,.78,0],white);R(.5,.03,2,.01,[1,1.07,2.2],grey)});
 b.surface((u,v)=>{const e=min(1,4*min(u,1-u,v,1-v));return[cx-.5+(u-.5)*9,lt+.05+e*(.9+.9*abs(noise(u*30,v*26))+.5*noise(u*60+9,v*50)),-3.6-(v-.5)*6]},milk,30,20);
 // ---- yellow shop bag, knotted ----
 const by=3.75,gx=16,gz=5.2;
 const bag=(u,v,o=0)=>{const a=u*PI*2,S=Math.pow(abs(cos(a)),.75)*Math.sign(cos(a)),Q=Math.pow(abs(sin(a)),.75)*Math.sign(sin(a)),t=v;const pr=t<.1?.86+1.4*t:t<.26?1:max(.14,1-.86*Math.pow((t-.26)/.74,1.6));const pull=max(0,t-.35)/.65,fold=.1*pull*(sin(a*9+4*noise(u*256,3))+.6*sin(a*17+2))*(1-.35*t)+.06*noise(u*256,t*40)-.075*Math.pow(1-min(1,2.2*abs(noise(u*256+60,t*70+20+25*sin(u*12.566)))),4)+.045*Math.pow(1-min(1,2*abs(noise(u*512+9,t*110))),3);
  const rr=pr+fold*(pr>.2?1:.4)+o;return[gx+6*rr*S-.5*t,by+t*8.5-(t<.12?0:.35*max(0,noise(u*256,7))),gz+4.1*rr*Q+3*t*t]};
 b.surface((u,v)=>bag(1-u,v),yellow,116,38);
 b.surface((u,v)=>{const r=v*.83,a=u*PI*2;return[gx+6*r*cos(a),by+.03,gz+4.1*r*sin(a)]},yellow,24,2);
 {const g=new THREE.PlaneGeometry(1,1,40,26),p=g.attributes.position,u=g.attributes.uv;for(let i=0;i<p.count;i++)p.setXYZ(i,...bag(.25+(.5-u.getX(i))*.24,.1+u.getY(i)*.6,.013));g.computeVertexNormals();b.add(uvCell(g,'bag'),ink).castShadow=false}
 const kx=gx-.5,ky=by+8.35,kz=gz+3;b.add(new THREE.TorusKnotGeometry(.5,.28,48,8,2,3),yellow,[kx,ky+.05,kz],[70,10,0]);
 const ear=(len,wd,dir,up,tilt,k)=>b.surface((u,v)=>{const w1=wd*sin(min(1,.12+v*1.15)*PI*.62),s=u-.5,z=.34*sin(u*17+k)*(.3+v)+.25*noise(u*30+k,v*30);return[kx+dir*v*len+s*w1*tilt,ky+.2+up*v-1.1*v*v*(up<0?1:.4)+s*w1*(1-abs(tilt))+.2*noise(u*40,v*40+k),kz+z+.2]},yellow,18,14);
 ear(2.6,3.2,1,1.3,-.35,3);ear(4.2,3.4,-1,.8,.45,9);
 // loose side of the bag trailing back over the left edge of the shelf
 b.surface((u,v)=>{const t=v,s=u-.5,w=3.4+2*sin(t*2.8);return[gx-3.4-3.1*t-s*w*.55+.3*noise(u*40,t*40),max(by+.06,by+5.2*Math.pow(1-t,1.2)+.75+s*w*.5+.38*sin(u*15+t*5)*(.4+t)+.4*noise(u*34+9,t*34)),gz+.6-5.6*t+s*w*.75]},yellow,26,26);
 // clear deli tub and little green box at the back left
 b.lathe([[0,.04],[1.75,.04],[2.05,3.9],[2.12,3.9],[2.12,4.02],[2.03,4.02]],[11.4,by,-3.2],frost,null,32);b.lathe([[2.14,3.85],[2.22,3.85],[2.2,4.2],[1.95,4.2],[1.9,4.1],[0,4.1]],[11.4,by,-3.2],white,null,32);b.lathe([[0,.1],[1.72,.1],[1.8,1.3],[0,1.5]],[11.4,by,-3.2],tan,null,24);
 b.group([12.1,by,-7],[0,9,0],()=>{R(4.4,4.2,3.4,.04,[0,2.1,0],white);label('cup',4.36,4.16,[0,2.1,1.73]);label('cup',3.36,4.16,[-2.23,2.1,0],[0,-90,0]);R(4.42,.04,3.42,.01,[0,4.21,0],green)});
}
return b.g}
