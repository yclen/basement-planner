// Electronics/optics workbench. Everything on it is placed in table space: X from the left edge, Y up from the top, Z from the back edge (wall) to the front.
export default function(kit,{w,h,d}){
const{builder,mat,TEX,THREE,drawTex,pixelTex,noise,rng}=kit,b=builder(),R=rng(4242),PI=Math.PI,sin=Math.sin,cos=Math.cos,clamp=THREE.MathUtils.clamp;
const W=Math.min(80,w-1),D=Math.min(38,d-1),TOP=h-2;

// ---------- materials: a few real ones, colour comes from vertex colours ----------
const vc={vertexColors:true};
const phys=o=>new THREE.MeshPhysicalMaterial({...vc,...o});
const base={
 mt:phys({roughness:.66,specularIntensity:.5,bumpMap:TEX.grain(),bumpScale:.25}),                       // matte and 3D-printed plastic
 gl:phys({roughness:.22,specularIntensity:.6,clearcoat:.35,clearcoatRoughness:.15}),                      // glossy plastic
 rd:phys({roughness:.34,specularIntensity:.55}),                                         // strong colours: red, blue, pink
 me:mat({...vc,roughness:.27,metalness:1}),                                             // metal
 br:mat({...vc,roughness:.4,metalness:.72}),                                            // brushed bare metal with streaks
 cl:mat({...vc,transparent:true,opacity:.34,roughness:.14,side:THREE.DoubleSide,depthWrite:false}), // clear plastic
 tw:mat({...vc,roughness:.9,side:THREE.DoubleSide})};                                   // paper, thin sheets
const tag={},P=(k,c)=>tag[k+c]??={k,c:new THREE.Color(c),isMaterial:true};
const br=c=>P('br',c),mt=c=>P('mt',c),gl=c=>P('gl',c),me=c=>P('me',c),cl=c=>P('cl',c),tw=c=>P('tw',c);
/** saturated colour in linear light; slightly below zero in the other channels, because the film tone curve pulls bright colours toward white */
const sat=(r,g,b)=>({k:'rd',c:{r,g,b},isMaterial:true});
const K=mt('#101113'),K2=mt('#18191c'),K3=mt('#26292d'),KD=mt('#070708'),KG=gl('#0a0b0c'),SV=me('#c6cacf'),ST=me('#8b9096'),CH=me('#e6eaee'),WH=mt('#e9e8e3'),GW=gl('#efeee9'),RED=sat(.46,-.042,-.012),RD2=sat(.07,-.002,-.002),BL=sat(.004,.02,.17),PINK=sat(.56,-.02,.05),BR=me('#8d6a43'),GO=me('#d6a637'),CLR=cl('#dfe9f0'),PAP=tw('#f2f1ec');
const blacks=[K,K,K2,K2,K3,KD,KG];

// ---------- cheap shape helpers ----------
const rb=(a,c,e,r,at,m,rot)=>r<.11&&Math.min(a,c,e)<.32?b.box(a,c,e,at,m,rot):b.rbox(a,c,e,r,at,m,rot,1),box=b.box;
const cy=(r,H,at,m,rot,r2=r,seg=14)=>b.cyl(r,H,at,m,rot,{r2,seg});
const bar=(p,q,r,m,seg=8)=>b.bar(p,q,r,m,{seg});
const tor=(Rr,r,at,m,rot,s=6,t=24)=>b.add(new THREE.TorusGeometry(Rr,r,s,t),m,at,rot);
const orb=(r,at,m,sc,s=14)=>{const e=b.add(new THREE.SphereGeometry(r,s,Math.ceil(s*.7)),m,at);if(sc)e.scale.set(...sc);return e};
const tube=(p,r,m,seg=p.length*6,sides=6)=>b.tube(p,r,m,{seg,sides});
const G=(at,rot,f)=>b.group(at,rot,f);
const ext=(s,dep,at,m,rot,bv=.05,seg=8)=>b.extrude(Array.isArray(s)?s:Object.assign(s,{isShape:true}),dep,at,m,rot,{bevel:bv,seg});
/** flat strip between two points (kit's beam aims wrongly inside turned groups) */
const bm=(a,c,wd,t,m,rr=.05)=>{const A=new THREE.Vector3(...a),C=new THREE.Vector3(...c),L=A.distanceTo(C),e=rb(t,wd,L,rr,A.clone().add(C).multiplyScalar(.5),m),z=C.sub(A).normalize(),x=new THREE.Vector3(0,1,0).cross(z);if(x.lengthSq()<.001)x.set(1,0,0);x.normalize();e.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x,z.clone().cross(x),z));return e};
const bolt=(at,rot,r=.16,L=.5)=>G(at,rot,()=>{cy(r,.16,[0,.08,0],SV,null,r,6);if(rot)cy(r*.5,L,[0,-L/2,0],ST,null,r*.5,6)});
const knob=(at,rot,r=.5,m=K2)=>G(at,rot,()=>{const s=new THREE.Shape();for(let i=0;i<=18;i++){const a=i/18*PI*2,q=r*(1+.1*(i%3?-.6:1.2));i?s.lineTo(cos(a)*q,sin(a)*q):s.moveTo(cos(a)*q,sin(a)*q)}ext(s,.4,[0,0,0],m,[90,0,0],0,2);cy(r*.3,.12,[0,.25,0],ST,null,r*.3,6)});
/** flat ring with real thickness, axis along z */
const hoop=(ro,ri,t,at,m,rot,seg=26)=>b.lathe([[ri,-t/2],[ro-.05,-t/2],[ro,-t/2+.05],[ro,t/2-.05],[ro-.05,t/2],[ri,t/2],[ri,-t/2]],at,m,[(rot?.[0]||0)+90,0,rot?.[2]||0],seg);

const inverse=g=>{const n=g.attributes.normal;for(let i=0;i<n.count*3;i++)n.array[i]*=-1;const a=g.index.array;for(let i=0;i<a.length;i+=3)[a[i],a[i+1]]=[a[i+1],a[i]];return g};

// ---------- label atlas ----------
const LB={},atlas=drawTex(1024,1024,c=>{c.fillStyle='#fff';c.fillRect(0,0,1024,1024);const cell=(n,x,y,W,H,f)=>{LB[n]=[x,y,W,H];c.save();c.beginPath();c.rect(x,y,W,H);c.clip();c.translate(x,y);f(W,H);c.restore()};
 const rr=rng(9),scrib=(x,y,n,l,g,col='#555')=>{c.fillStyle=col;for(let i=0;i<n;i++){let q=x;while(q<x+l){const k=rr(6,26);c.fillRect(q,y+i*g,Math.min(k,x+l-q),g*.38);q+=k+6}}};
 const bits=(W,y,col)=>{c.strokeStyle=col;c.lineWidth=4;for(let i=0;i<6;i++){const x=W*.12+i*W*.15;c.beginPath();if(i%2){c.rect(x-14,y-5,38,10)}else{c.arc(x,y,13,0,7);c.moveTo(x+6,y);c.arc(x,y,5,0,7)}c.stroke()}};
 cell('m5',0,0,512,200,(W,H)=>{c.fillStyle='#f7f5ee';c.fillRect(0,0,W,H);c.fillStyle='#b9472e';c.fillRect(0,H-14,W,8);c.fillStyle='#2b2f38';c.font='800 44px sans-serif';c.fillText('HEX KIT',24,52);c.fillStyle='#cf6a2d';c.beginPath();c.ellipse(268,38,52,20,0,0,7);c.fill();c.fillStyle='#27406e';c.font='800 62px sans-serif';c.fillText('M5',70,140);bits(W,170,'#444');scrib(230,84,3,250,17)});
 cell('or',0,200,512,200,(W,H)=>{c.fillStyle='#fbfaf4';c.fillRect(0,0,W,H);c.strokeStyle='#d99a4e';c.lineWidth=14;c.strokeRect(5,5,W-10,H-10);scrib(40,40,2,300,22,'#b45c33');bits(W,120,'#666');scrib(40,150,2,420,16)});
 cell('te',0,400,512,200,(W,H)=>{c.fillStyle='#1f7f78';c.fillRect(0,0,W,H);c.fillStyle='#f4f6f2';c.fillRect(24,18,W-48,H-60);c.fillStyle='#17433f';c.font='800 34px sans-serif';c.fillText('M3 M4',50,132);bits(W,60,'#31534f');scrib(200,108,2,250,16)});
 cell('pk',0,600,512,160,(W,H)=>{c.fillStyle='#f6f2f0';c.fillRect(0,0,W,H);c.fillStyle='#c8234f';c.fillRect(0,0,W,40);c.fillRect(0,0,22,H);scrib(50,62,4,400,20,'#8e4157')});
 cell('bc',512,0,200,100,(W,H)=>{c.fillStyle='#fff';c.fillRect(0,0,W,H);c.fillStyle='#111';let x=14;while(x<W-16){const k=rr(2,7);c.fillRect(x,10,k,62);x+=k+rr(2,6)}scrib(20,80,1,150,20,'#222')});
 cell('red',512,100,300,160,(W,H)=>{c.fillStyle='#b4002c';c.fillRect(0,0,W,H);c.fillStyle='#fff';c.font='800 44px sans-serif';c.fillText('SLIDES',60,74);scrib(60,100,2,180,20,'#f4c9d2')});
 cell('ps',0,760,1024,60,(W,H)=>{c.fillStyle='#15161a';c.fillRect(0,0,W,H);c.fillStyle='#e6e7ea';c.font='700 46px sans-serif';c.letterSpacing='10px';c.fillText('POWERSEEKER 50AZ',190,47)});
 cell('as',0,820,200,60,(W,H)=>{c.fillStyle='#0a0b0d';c.fillRect(0,0,W,H);c.fillStyle='#a59c86';c.font='italic 800 44px sans-serif';c.letterSpacing='6px';c.fillText('/ISUS',30,46)});
 cell('hd',200,820,200,60,(W,H)=>{c.fillStyle='#0a0b0d';c.fillRect(0,0,W,H);c.fillStyle='#8d9196';c.font='700 34px sans-serif';c.fillText('HDMI',20,42)});
 cell('b1',720,0,200,96,(W,H)=>{c.fillStyle='#f3f4f3';c.fillRect(0,0,W,H);c.fillStyle='#39424e';c.fillRect(0,0,W,14);scrib(16,26,4,170,16,'#555')});
 cell('b2',512,260,200,96,(W,H)=>{c.fillStyle='#f5f6f6';c.fillRect(0,0,W,H);c.strokeStyle='#15161a';c.lineWidth=4;c.font='700 22px sans-serif';c.fillStyle='#15161a';c.fillText('OH',84,24);c.fillText('CH',84,56);c.fillText('CH',30,88);c.fillText('CH',136,88);c.beginPath();c.moveTo(98,28);c.lineTo(98,38);c.moveTo(80,60);c.lineTo(62,72);c.moveTo(118,60);c.lineTo(134,72);c.stroke()});
 cell('b3',712,260,200,96,(W,H)=>{c.fillStyle='#b5401c';c.fillRect(0,0,W,H);scrib(16,16,5,160,15,'#f0d9c9')});
 cell('mug',512,360,400,160,(W,H)=>{const q=['#20352b','#d8b23e','#7a2f22','#e9e3d2','#2f5c79','#3a7d48'];for(let i=0;i<90;i++){c.fillStyle=q[Math.floor(rr(0,6))];c.beginPath();c.ellipse(rr(0,W),rr(0,H),rr(8,38),rr(6,24),rr(0,3),0,7);c.fill()}});
 cell('bb',512,520,512,200,(W,H)=>{c.fillStyle='#f2f1ec';c.fillRect(0,0,W,H);c.fillStyle='#c9c7bf';c.fillRect(0,94,W,12);c.fillStyle='#3b3d42';for(let x=14;x<W-10;x+=11)for(const y of[14,26,44,55,66,77,88,112,123,134,145,156,174,186])c.fillRect(x,y-2,5,5);c.fillStyle='#cc3131';c.fillRect(0,5,W,3);c.fillStyle='#2f5fc0';c.fillRect(0,34,W,3)});
 cell('wr',400,820,300,200,(W,H)=>{c.fillStyle='#f6f5f1';c.fillRect(0,0,W,H);scrib(24,24,9,240,18,'#8f9299')});
 cell('box',700,820,300,200,(W,H)=>{c.fillStyle='#20306f';c.fillRect(0,0,W,H);c.fillStyle='#4a6bd1';c.fillRect(0,0,W,50);c.fillStyle='#e8ecfa';c.beginPath();c.arc(230,120,46,0,7);c.fill();scrib(24,76,5,140,20,'#c8d2f5')});
});
const LM=mat({map:atlas,roughness:.5,side:THREE.DoubleSide}),cut=(g,n)=>{const[x,y,q,H]=LB[n],u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,(x+2+u.getX(i)*(q-4))/1024,1-(y+2+(1-u.getY(i))*(H-4))/1024);return g};
const lab=(n,a,c,at,rot)=>b.add(cut(new THREE.PlaneGeometry(a,c),n),LM,at,rot);
const wrap=(n,r,H,at,a0=0,a1=PI*2,seg=20)=>b.add(cut(new THREE.CylinderGeometry(r,r,H,seg,1,true,a0,a1),n),LM,at);

// ---------- cover: wood-grain vinyl ----------
const grain=pixelTex(1024,512,(x,y)=>{const a=noise(x*.25,y*.5),e=noise(x*.25+90,y*2+30),f=noise(x*.5,y*4),g=sin((y/512*26+a*1.5)*PI*2),t=noise(x*.5+40,y*8),q=clamp(.52+.1*g+.16*e+.2*f+.2*t,0,1),s=1-.3*clamp((noise(x*.25+60,y*3)+.3*t-.22)*5,0,1);return[(86+78*q)*s,(54+50*q)*s,(37+37*q)*s]},{inches:44,inchesY:20,color:true});
const COVER=mat({map:grain,roughness:.5,clearcoat:.25,clearcoatRoughness:.28,side:THREE.DoubleSide});
const wav=(x,z)=>.05*noise(x*3,z*3)+.05*(.2-Math.abs(noise(x*2+z*3,z*5+40)))*clamp((z-25)/10,0,1)-.04;
G([w/2-.7-W,TOP,-d/2+.4],null,()=>{
b.surface((u,v)=>{const x=u*W,z=(1-v)*D;return[x,wav(x,z)-.03,z]},COVER,40,16,{inches:[W,D]});
// Skirt: goes round left, front and right with rounded corners, rolls over the edge, sags and tucks underneath.
{const total=2*D+W,n=230,o=new THREE.PlaneGeometry(1,1,n,20),p=o.attributes.position,uv=o.attributes.uv;
 for(let k=0;k<p.count;k++){const s=uv.getX(k)*total,t=1-uv.getY(k),front=s>=D&&s<=D+W;let x,z,nx,nz;
  if(s<D){x=0;z=s;nx=-1;nz=0}else if(front){x=s-D;z=D;nx=0;nz=1}else{x=W;z=total-s;nx=1;nz=0}
  for(const q of[D,D+W]){const e=clamp((s-q)/1.6,-1,1);if(Math.abs(e)<1){const A=q===D?-1:1,f=q===D?(1-e)/2:(1+e)/2;nx=A*sin(f*PI/2);nz=cos(f*PI/2)}}
  const fs=clamp((s-D)/W,0,1),env=Math.pow(sin(PI*fs),.7)||0;
  const drop=2.3+(front?1.6*env:0)+.35*noise(s*1.1,9)+.07*noise(s*5,40),rg=(a,c)=>.25-Math.abs(noise(a,c)),pl=(q)=>(1-Math.abs(sin(PI*q)))**2,fold=(.34*pl(t*2.6+1.5*noise(s*.8,5)+s*.018)+.22*pl(t*4.3-1.8*noise(s*1.3,90)-s*.03)-.1+.25*rg(s*2.4-t*18,60+t*46)+.12*noise(s*2.6+t*9,70+t*18))*Math.min(1,t*4),roll=.22*sin(Math.min(1,t*7)*PI/2),belly=(.05+.22*env)*sin(PI*t),tuck=t>.8?(t-.8)*6:0,out=Math.max(t<.8?.08:-9,roll+fold+belly)-tuck;
  p.setXYZ(k,x+nx*out,-.03+wav(x,z)*(1-t)-drop*Math.min(1,t/.85)+(t>.85?(t-.85)*1.4:0),z+nz*out);
  // UV repeat is in inches: grain keeps running along the table edge
  if(front)uv.setXY(k,x*1.3,-t*drop*2.2);else uv.setXY(k,(nx<0?-1:W)+nx*t*drop,D-z)}
 o.computeVertexNormals();b.add(o,COVER)}
// shredded packing tape where the cover is torn
const rag=(x,y,z,sx,sz,rot,m,sd,amp=.35,n=8)=>G([x,y,z],rot,()=>b.surface((u,v)=>{const e=Math.max(Math.abs(u-.5),Math.abs(v-.5))*2,q=1+.35*noise(Math.atan2(v-.5,u-.5)*30+sd,sd*3)*e;return[(u-.5)*sx*q,amp*(.5+.5*noise(u*40+sd,v*40+sd*2)+.6*noise(u*110+sd,v*110))*(1-.5*e),(v-.5)*sz*q]},m,n,n));
rag(.5,-.1,D+.1,2,1.5,[35,20,0],PAP,11,.5);rag(57,-.1,D-.3,4.5,1.1,[14,6,0],cl('#ffffff'),21);rag(58,-.6,D+.5,2,1,[70,0,10],PAP,31,.2);rag(30,-.7,D+.55,3,.8,[80,0,0],cl('#ffffff'),41,.2);
// table under the cover
box(W-.6,1.1,D-.6,[W/2,-.75,D/2],mt('#b9ad98'));
for(const z of[2.2,D-2.2])box(W-8,1.3,1,[W/2,-1.9,z],K2);
for(const s of[0,1]){const X=x=>s?W-x:x,x=X(6);for(const z of[3.5,D-3.5]){bar([x,-1.6,z],[X(5),-TOP+.5,z],.62,KG,14);cy(.8,.9,[X(5),-TOP+.46,z],KD,null,.74,14);cy(.69,1.5,[X(5.76),-8.5,z],SV,[0,0,s?-2:2],.69,14)}
 bar([X(5.1),-TOP+4,3.5],[X(5.1),-TOP+4,D-3.5],.45,KG,10);bar([x,-2.3,3.5],[x,-2.3,D-3.5],.62,KG,12);bar([X(5.6),-13,3.6],[X(5.6),-13,D-3.6],.4,KG,10);
 bar([X(5.6),-13,D/2],[X(20),-2.2,D/2],.42,KG,10);for(const z of[-.5,.5])cy(.5,.16,[X(20),-2.1,D/2+z],ST,[90,0,0]);box(1,2.4,D-5,[X(20.5),-1.9,D/2],K2)}

// ================= left end =================
// monitor
G([7.8,0,4.3],[0,3,0],()=>{b.lathe([[0,0],[4.9,0],[5,.12],[4.9,.3],[2,.62],[0,.7]],[0,.02,0],KG,null,40).scale.z=.74;rb(2.6,8,.8,.3,[0,4.2,-1.8],KG);
 G([0,9.7,0],[-4,0,0],()=>{rb(23.6,14.3,.9,.28,[0,0,0],KG);rb(18,9,1.3,.6,[0,-.6,-.8],K);b.box(22.2,12.3,.04,[0,.35,.46],gl('#060709'));
  for(const[x,y,a,c]of[[0,6.82,23.2,.5],[-11.4,.1,.6,13.4],[11.4,.1,.6,13.4],[0,-6.5,23.2,1]])rb(a,c,.22,.08,[x,y,.46],KG);
  lab('as',1.5,.45,[0,-6.5,.585]);lab('hd',1,.3,[-10.5,-6.5,.585]);for(let i=0;i<6;i++)box(.42,.08,.2,[6+i*.8,-7.14,.35],K3);box(.16,.1,.03,[10.9,-6.5,.585],gl('#7fb6ff'));for(let i=0;i<14;i++)box(.35,2.4,.05,[-6+i*.92,2,-1.46],KD)});
 tube([[2,7,-1.4],[4,2,-2],[9,.4,-1],[15,.3,-1.8],[20,.3,-2]],.13,KG)});
// telescope on its folded tripod, standing in the gap left of the table
G([-3,0,6.4],null,()=>{G([0,-3,0],[4,0,-12],()=>{cy(1.12,13.6,[0,6.6,0],KG,null,1.12,28);cy(1.25,.4,[0,11.6,0],KG,null,1.25,28);cy(1.3,1.2,[0,13.2,0],K2,null,1.65,28);cy(1.65,3.6,[0,15.5,0],KG,null,1.65,28);cy(1.85,.5,[0,17.4,0],K2,null,1.85,28);cy(1.4,.2,[0,17.65,0],KD,null,1.4,24);
  G([0,6.2,0],[0,22,0],()=>lab('ps',8,.5,[0,0,1.14],[0,0,90]));
  cy(.9,2,[0,-1.1,0],K,null,1.1,18);cy(.55,2,[0,-2.9,0],CH,null,.55,14);cy(.62,.5,[0,-2.3,0],K2);rb(1,1.4,1.1,.2,[0,-4.1,0],K2);cy(.45,1.2,[0,-4.1,.9],KG,[60,0,0],.5);knob([1.35,.2,0],[0,0,-90],.55);
  G([-1.75,5,-.2],null,()=>{cy(.42,4.2,[0,0,0],KG);cy(.55,.8,[0,2.3,0],K2);box(.8,.3,.4,[.6,.6,0],K);box(.8,.3,.4,[.6,-.8,0],K)})});
 rb(1.2,5.5,2.2,.35,[1.55,-3.6,0],K);rb(1.2,5.5,2.2,.35,[-1.35,-4.6,0],K);rb(3.4,1.4,2.4,.35,[0,-7,0],K2);knob([2.3,-5.2,0],[0,0,-90],.75);knob([-2.2,-4,0],[0,0,90],.6);cy(.3,3.4,[0,-5.6,1.5],SV,[80,0,0]);
 cy(1.5,1.6,[0,-8.3,0],K2,null,1.2,18);for(let i=0;i<3;i++){const a=i*2.094+.5,x=cos(a),z=sin(a),q=(t,y)=>[x*t,y,z*t];rb(1.1,1.4,1.1,.2,q(1.5,-8.9),K);bar(q(1.6,-9.2),q(3.1,-20),.5,SV,10);bar(q(1.9,-9.2),q(3.3,-20),.28,ST,8);rb(1.3,1.5,1.3,.25,q(3.1,-20),K);bar(q(3.1,-20),q(4.2,-TOP+.7),.4,SV,10);orb(.6,q(4.25,-TOP+.6),KD,null,10);bar([0,-17,0],q(2.7,-17),.16,K2,6)}cy(.5,.4,[0,-17,0],K2)});
// solderless breadboard, wires, tape and the two printed clamps on the left edge
G([1.9,.02,7.6],[0,4,0],()=>{rb(2.2,.36,6.6,.06,[0,.2,0],GW);lab('bb',6.5,2.15,[0,.395,0],[-90,0,90]);
 const cs=['#e6e6e2','#e7c53a','#e6e6e2','#c43a2c','#2c6bd0','#e88a2c','#3a3d42','#e6e6e2'];for(let i=0;i<13;i++){const z0=R(-3,3),z1=clamp(z0+R(-3.5,3.5),-3,3),x0=R(-.9,.9),x1=R(-.9,.9),H=R(.8,2.4);tube([[x0,.35,z0],[x0*1.2,H*.8,z0*.9+z1*.1],[(x0+x1)/2-.3,H,(z0+z1)/2],[x1,H*.7,z1],[x1,.35,z1]],.045,gl(cs[i%8]),14,5)}
 for(let i=0;i<5;i++)rb(.35,.2,.75,.04,[R(-.5,.5),.5,-2.6+i*1.25],KG);cy(.12,.28,[.2,.6,2.2],gl('#ff7a2c'),null,.1,8);cy(.12,.28,[-.4,.6,1.2],gl('#d22a2a'),null,.1,8)});
for(const z of[9,11.1]){G([-.5,0,z],null,()=>{rb(1,3.9,1,.16,[-.35,-1.5,0],K2);rb(2.1,.55,1,.14,[.4,.45,0],K2);rb(1.9,.6,1,.14,[.2,-3.2,0],K2);cy(.2,2.6,[.7,-3.9,0],K,null,.2,10);cy(.46,1,[.7,-5.1,0],K2,null,.4,10);cy(.4,.2,[.7,-2.75,0],K2)})}
b.surface((u,v)=>[.4+u*5,.16+.12*sin(u*7),11.4+(v-.5)*.75-u*1.1],tw('#2c8ed2'),8,2);tube([[.8,.2,11.5],[-1.15,.1,11.7],[-1.35,-2.5,11.6],[-1.3,-7,11.8]],.06,gl('#4fb4e8'));tube([[1,.4,9.4],[-.6,.5,8.9],[-1.5,-4,8.9],[-1.4,-12,9.4],[-1.2,-16,9.1]],.05,gl('#d9c24a'));tube([[1,.4,5],[-1,.3,5.8],[-1.4,-3,6],[-1.3,-11,6.4]],.05,gl('#b03a1c'));rb(1.6,.3,.4,.1,[-.8,.35,6.2],gl('#d8232c'),[0,20,0]);
/** scoop parts bin: opening faces +z */
const bin=(a,H,c,m,at,rot)=>G(at,rot,()=>{const pr=[[-c/2,0],[c/2-.2,0],[c/2,H*.1],[c/2,H*.34],[c*.12,H],[-c/2,H]];for(const s of[-1,1])ext(pr,.16,[s*(a/2-.08),0,0],m,[0,-90,0],.02);box(a,H,.15,[0,H/2,-c/2+.08],m);box(a-.2,.15,c-.2,[0,.1,0],m);box(a-.2,H*.3,.15,[0,H*.2,c/2-.09],m);box(a-.2,.12,.24,[0,H*.35,c/2-.06],K3);box(a-.1,.12,c*.6,[0,H-.06,-c*.2],m)});
for(let i=0;i<3;i++)bin(5.1,3.5,5,i%2?K2:K,[13.7,i*3.5,9.2-i*.12],[0,6,0]);
for(let i=0;i<8;i++)bar([16+R(0,3.6),.3,10.6+R(-.4,.4)],[16+R(0,3.6),1+R(0,.8),11.2],.12,ST,6);
// little black box with a green light, blue retail box, loose cables behind the bins
rb(2.3,2.1,1.5,.14,[8.2,1.07,9.8],K2,[0,-18,0]);const LED=mat({color:'#05230c',emissive:'#31ff6a',emissiveIntensity:2.6});cy(.22,.08,[7.97,1.15,10.56],LED,[90,0,18]);tube([[9.3,.6,9.4],[11,.3,10.2],[13,.3,8.6],[14,.3,6]],.1,KG);
G([19.2,0,3.6],[0,-8,0],()=>{rb(6.4,3.3,2,.04,[0,1.66,0],sat(-.004,.02,.12));lab('box',6.3,3.2,[0,1.66,1.03])});
for(let i=0;i<13;i++){const p=[],x=R(13,25),z=R(6,10);let a=R(0,6);for(let k=0;k<7;k++){a+=R(.6,1.4);p.push([clamp(x+cos(a)*R(1,3.4),12,27.5),R(.15,i%3?1.2:2.8),clamp(z+sin(a)*R(.6,2.6),3,11.2)])}tube(p,i%4?.075:.05,[KG,KG,K2,gl('#b4231e'),KG,gl('#d9d7d0')][i%6],30,5)}

// ================= plywood + optical breadboard =================
const bx=1,bw=25,bz=11.9,bd=26.4,BY=1.72;
rb(bw+.3,.85,bd+.3,.04,[bx+bw/2,.46,bz+bd/2],mt('#d9c296'));
for(const[y,c]of[[.2,'#b58f57'],[.46,'#a9834d'],[.7,'#bb975f']]){box(bw+.34,.07,.04,[bx+bw/2,y,bz+bd+.15],mt(c));box(.04,.07,bd+.34,[bx-.15,y,bz+bd/2],mt(c));box(.04,.07,bd+.34,[bx+bw+.15,y,bz+bd/2],mt(c))}
const holes=drawTex(1024,1024,(c,W,H)=>{c.fillStyle='#1d1f22';c.fillRect(0,0,W,H);const r=rng(5);for(let i=0;i<900;i++){c.fillStyle=`rgba(${r()<.6?'150,155,165':'8,8,10'},${r(.02,.09)})`;c.fillRect(r(0,W),r(0,H),r(3,60),r(1,3))}const n=33,s=W/n;for(let i=0;i<n;i++)for(let j=0;j<n;j++){const x=(i+.5)*s,y=(j+.5)*s;c.fillStyle='#44474d';c.beginPath();c.arc(x,y+.8,5.4,0,7);c.fill();c.fillStyle='#060607';c.beginPath();c.arc(x,y,4.7,0,7);c.fill()}c.strokeStyle='#0b0b0c';c.lineWidth=3;c.beginPath();c.moveTo(W/2,0);c.lineTo(W/2,H);c.moveTo(0,H*.5);c.lineTo(W,H*.5);c.stroke()});
rb(bw,.82,bd,.06,[bx+bw/2,1.3,bz+bd/2],K2);b.plane(bw-.1,bd-.1,[bx+bw/2,BY+.015,bz+bd/2],mat({map:holes,roughness:.6}),[-90,0,0]);
const B=(x,y,z)=>[bx+x,BY+y,bz+z]; // board space
G(B(3.4,.06,25.2),[0,14,0],()=>{rb(3.4,.03,2.1,.01,[0,0,0],WH)});
// aluminium rail with real slots
const railShape=(()=>{const o=.5;return[[-o,-o],[-.16,-o],[-.16,-.34],[.16,-.34],[.16,-o],[o,-o],[o,-.16],[.34,-.16],[.34,.16],[o,.16],[o,o],[.16,o],[.16,.34],[-.16,.34],[-.16,o],[-o,o],[-o,.16],[-.34,.16],[-.34,-.16],[-o,-.16]]})();
const RZ=16.2,RY=1.15;G(B(16,RY,RZ),null,()=>{ext(railShape,39,[0,0,0],KG,[0,90,0],.02,1);ext(railShape,38.6,[0,.02,-1.05],K2,[0,90,0],.02,1);for(const x of[-19.52,19.52])tor(.14,.05,[x,0,0],SV,[0,90,0],5,10)});
for(const x of[2.5,12,21]){rb(1.6,.62,2.6,.1,B(x,.32,RZ-.5),K2);bolt(B(x-.5,.64,RZ+.75),null);bolt(B(x+.5,.64,RZ+.75),null)}
// ---- optics parts ----
const foot=(a=2.6,c=1.1)=>{rb(a,.3,c,.1,[0,.15,0],K2);box(a*.3,.04,.28,[a*.3,.31,0],KD);bolt([a*.32,.32,0],null,.17);bolt([-a*.36,.32,0],null,.17)};
/** printed kinematic mount: post, yoke, knobs, optional lens */
const mount=(x,z,H,ro,ry,{lens,m=K,y=0,tilt=0,ft=2.6}={})=>G(B(x,y,z),[0,ry,0],()=>{foot(ft);cy(.48,H,[0,H/2,0],m,null,.42,14);cy(.62,.55,[0,H*.45,0],K2,null,.62,14);knob([.85,H*.45,0],[0,0,-90],.3);
 if(ro)G([0,H+ro,0],[tilt,0,0],()=>{hoop(ro,ro*.76,.55,[0,0,0],m);rb(.9,.6,.7,.12,[0,-ro,0],K2);cy(.12,.5,[ro+.15,0,0],SV,[0,0,90],.12,8);if(lens)cy(ro*.77,.14,[0,0,0],lens,[90,0,0],ro*.77,24)})});
const block=(x,z,ry,y=0)=>G(B(x,y,z),[0,ry,0],()=>{foot(3,1.2);rb(1.05,3,1.05,.16,[-.6,1.6,0],K);rb(2.3,.8,.85,.14,[.2,2.6,0],K2);cy(.75,.6,[.95,3.1,0],K,[90,0,0],.75,18);cy(.4,.8,[.95,3.1,0],K3,[90,0,0],.4,12);rb(.6,1.8,.4,.1,[-.95,3.5,.1],K,[0,0,18]);bolt([-.6,3.15,0],null,.18);bolt([.95,3.1,.45],[90,0,0],.16,.3);cy(.1,1.5,[-.3,2,.6],SV,[90,0,0],.1,8)});
// back-left rows of paired pivots joined by low cross bars
[[2.6,2.2],[2.6,5.6],[2.7,9.2],[6.3,2.6],[6.2,6],[6.4,9.6]].forEach(([x,z],i)=>block(x,z,90+(i%2?175:-6)+i*3));
for(const z of[2.3,5.8,9.4]){G(B(4.5,0,z),null,()=>{rb(4.2,.7,.7,.12,[0,.7,0],K2);rb(3.4,.35,1.2,.1,[0,1.15,.1],K)})}
bar(B(2.6,3.1,1.2),B(2.6,3.1,10.4),.14,ST);bar(B(6.3,3.1,1.8),B(6.3,3.1,10.6),.14,ST);
// curved plate, fork standing up
b.surface((u,v)=>{const a=-.9+u*1.8;return B(8.9+sin(a)*2.1,.5+v*2.6+u*.6,4.2-cos(a)*1.6)},tw('#3a3c42'),14,5);G(B(9.5,0,5.7),[0,30,4],()=>{foot(1.8);bar([0,.2,0],[0,4.6,0],.13,ST);tor(.3,.11,[0,5,0],ST,[0,0,0],6,14)});
// phone-like plate with a blue lens
G(B(11.5,2.8,3.6),[8,-38,-6],()=>{rb(4.6,2.9,.5,.2,[0,0,0],K2);rb(3.6,2,.1,.04,[-.2,.05,.28],KG);cy(.95,.9,[1.6,-.1,.55],K,[90,0,0],.95,24);cy(.75,.06,[1.6,-.1,1.02],gl('#0f2f80'),[90,0,0],.75,22);bar([-1.8,-.9,.4],[.4,.5,.42],.06,CH)});cy(.4,1.5,B(11.4,.8,3.6),K);G(B(11.4,0,3.6),[0,-38,0],()=>foot(3.2,1.6));
mount(19.5,2.6,2.6,1.35,-28,{lens:gl('#0f2f80')});mount(16.8,10.2,2.9,1.9,-52,{});mount(21.8,5.6,2,1.3,20,{lens:cl('#cfe2ee')});mount(13.6,9.2,1.4,.9,70,{lens:gl('#1c2a55')});
// star plate under the big ring
{const s=new THREE.Shape();for(let i=0;i<=72;i++){const a=i/72*PI*2,q=3.4+.75*cos(a*6);i?s.lineTo(cos(a)*q,sin(a)*q*.75):s.moveTo(q,0)}ext(s,.4,B(16.8,.24,9.6),K,[-90,0,14],.06,2);for(let i=0;i<6;i++){const a=i*PI/3;bolt(B(16.8+cos(a+.2)*3.2,.46,9.6-sin(a+.2)*2.4),null,.17);cy(.36,.03,B(16.8+cos(a+.7)*2.2,.47,9.6-sin(a+.7)*1.6),KD,null,.36,14)}}
rb(9.5,.4,6.4,.08,B(19.4,.2,3.9),K2);rb(5,.45,3.6,.1,B(20.6,.62,11),K,[0,6,0]);
// glass jars with black lids
const jar=(x,z,H,r)=>G(B(x,0,z),null,()=>{cy(r,H,[0,H/2+.02,0],CLR,null,r,22);cy(r*.82,H*.35,[0,H*.2,0],me('#a8adb3'),null,r*.82,14);cy(r*1.06,.6,[0,H+.25,0],KG,null,r*1.06,22);cy(r*.8,.04,[0,H+.57,0],K3,null,r*.8,20)});jar(11.4,10.5,1.7,.85);jar(13.4,11.8,1.7,.85);G(B(9.3,.75,11.4),[90,0,64],()=>{cy(.7,1.7,[0,0,0],CLR,null,.7,20);cy(.76,.5,[0,1,0],KG,null,.76,20)});
// clear blister of chrome balls, crumpled wipes
G(B(19.6,0,13.6),null,()=>{b.lathe([[0,0],[1.7,0],[1.6,.9],[1.1,1.4],[0,1.5]],[0,.02,0],CLR,null,20);for(let i=0;i<9;i++)orb(.28,[R(-1,1),.35+R(0,.3),R(-1,1)],i%3?CH:GO,null,8)});
for(const[x,z,a,c,ry,sd,am]of[[5,12.6,5.4,3.1,14,3,.8],[8,7.6,3.4,2,50,7,1.5],[4.6,4.2,2.4,2,0,12,1.6],[9.8,2,3,2.4,20,17,1.3],[7.4,10.6,2.6,1.6,-30,23,1.4],[15,5.6,2.4,1.5,9,29,1]])rag(bx+x,BY+.15,bz+z,a,c,[0,ry,0],PAP,sd,am,12);
// ---- carriages with silver screws on the rail ----
const carriage=(x,big)=>G(B(x,RY+.5,RZ-.45),null,()=>{rb(3,.45,2.9,.1,[0,.2,0],K);rb(2.2,1.6,2.1,.16,[0,1.2,0],K2);rb(2.6,.4,2.4,.1,[0,2.15,0],K);for(const[p,q]of[[-1,1],[1,1],[-1,-1],[1,-1]])bolt([p,2.36,q*.9],null,.17);for(const p of[-.7,0,.7])bolt([p,1.3,1.06],[90,0,0],.15,.3);
 if(big){cy(.3,3,[.2,-.35,1.9],SV,[0,0,90],.3,14);cy(.5,.5,[-1.5,-.35,1.9],SV,[0,0,90],.5,16);cy(.5,.5,[1.8,-.35,1.9],SV,[0,0,90],.5,16);orb(.42,[-2.1,.55,1.5],CH);bar([-2.1,.5,1.5],[-1.2,.5,1.4],.14,SV);bar([0,-.2,1.2],[0,-.2,3],.16,SV);orb(.36,[0,-.2,3.1],CH);rb(1.5,.7,.7,.1,[.2,.35,1.7],me('#b9bec4'))}});
carriage(8.6,1);carriage(13.6,0);carriage(24.2,1);
// long lever arms over the rail
G(B(9.2,3.9,12.8),[0,78,3],()=>{rb(6.2,.55,1,.12,[0,0,0],K);hoop(.8,.35,.6,[3.2,0,0],K2,[90,0,0],18);knob([-2.5,.45,0],null,.45)});
G(B(13.4,3.4,14.6),[0,20,0],()=>{rb(5,.5,.9,.12,[0,0,0],K2);tor(.9,.28,[2.6,.2,0],K,[70,0,0],8,20)});
// tall black plate and round disc near the pipe
G(B(21.8,0,12.8),[0,62,0],()=>{foot(3);rb(3,4.4,.5,.12,[0,2.4,0],K2);cy(2,.4,[0,3.2,-.6],K,[90,0,0],2,30);cy(.5,.6,[0,3.2,-.6],ST,[90,0,0],.5,10);cy(.75,.1,[.4,3,.3],KD,[90,0,0],.75,18)});
// square black box with a cross of holes on the board's right corner
G(B(23.2,0,20.6),[0,4,0],()=>{rb(3.4,1.05,3.2,.2,[0,.53,0],K2);rb(2.5,.04,2.3,.02,[0,1.06,0],K3);for(const[x,z]of[[0,0],[.75,0],[-.75,0],[0,.75],[0,-.75]])box(.42,.03,.42,[x,1.09,z],KD);for(const[x,z]of[[1,1],[-1,1],[1,-1],[-1,-1]])cy(.14,.05,[x,1.09,z],ST,null,.14,8)});
// printed L tray lapping over the right front edge
G(B(21.5,0,25),null,()=>{rb(5.6,.4,2.4,.1,[1.2,.2,-.6],K);rb(.4,1.9,2.4,.1,[3.95,-.6,-.6],K);for(const x of[-.8,.6,2])box(.8,.02,.2,[x,.41,-.4],KD)});
// silver scale with a black clip, horseshoe bracket, loose bits on the front strip
G(B(12.2,.12,22),[0,4,0],()=>{rb(7,.1,.5,.02,[0,0,0],me('#cdd1d5'));rb(2.6,.5,1,.1,[4.2,.15,0],K);box(.2,.5,.9,[-3.3,.1,.1],K3)});
G(B(8.8,.1,20.8),[0,10,0],()=>{ext([[-1.6,0],[1.6,0],[1.6,.25],[.75,.3],[.75,1.1],[.4,1.55],[-.4,1.55],[-.75,1.1],[-.75,.3],[-1.6,.25]],.7,[0,.05,0],K2);hoop(.42,.28,.78,[0,.95,0],ST,null,16);bolt([-1.2,.4,0],null,.17);bolt([1.2,.4,0],null,.17)});
tor(.42,.09,B(16.2,.55,20.6),SV,[0,10,0],6,20);G(B(5.4,.15,21.2),[0,-22,0],()=>{ext([[-2,-.3],[.6,-.5],[1.1,-1],[2,-.9],[1.5,-.3],[2,.4],[1.1,.6],[.6,.3],[-2,.2]],.35,[0,.1,0],K,[-90,0,0])});
G(B(3.4,0,19.4),[0,12,0],()=>{rb(1.3,.8,1.2,.14,[0,.4,0],K2);bolt([0,.82,0],null,.2)});G(B(6,.2,23.6),[0,80,0],()=>{ext([[-1.6,-.4],[1.5,-.25],[1.9,0],[1.5,.25],[-1.6,.5],[-1.1,0]],.35,[0,0,0],K2,[-90,0,0])});
// standing lever with a white strip
G(B(17.4,0,23),[0,-35,0],()=>{foot(3.2,1.4);rb(.7,1.9,1,.12,[-.4,1.1,0],K,[0,0,24]);rb(4,.14,.55,.03,[.5,2.05,.1],WH,[0,0,-24]);rb(4,.2,.7,.04,[.5,1.88,.1],K,[0,0,-24])});
// thin white cable curl
tube([B(15.5,2.6,14.6),B(16.2,3.7,17),B(14.4,3.9,18.2),B(14,2.6,19.6),B(15.2,1,20.8),B(17.6,.3,21.4),B(20.4,.14,21)],.1,GW,40,7);tube([B(14.4,3.2,14.4),B(16.6,4.4,15.2),B(17.4,3.8,17),B(16.6,2.7,17.8)],.1,GW,24,7);tube([B(19,2.6,15),B(21,3.8,18.6),B(23.6,3,19.6),B(24.6,1.6,18),B(23.2,1.2,16.8)],.09,GW,30,7);
// random small printed parts, screws and nuts
for(let i=0;i<64;i++){const x=R(.8,bw-1),z=i%4?R(.6,15):R(18,25),y=BY+.03,m=blacks[Math.floor(R(0,7))],a=R(0,180);G([bx+x,y,bz+z],[0,a,0],()=>{const t=z>17?[1,5,1,5,2,1,5,6][i%8]:i%8;
 if(t===0){rb(2.2,.35,.7,.08,[0,.18,0],m);cy(.4,.9,[.6,.5,0],m,null,.36,12);bolt([-.7,.36,0],null)}else if(t===1){bolt([0,.2,0],[90,0,0],.18,.9)}else if(t===2){hoop(.6,.32,.3,[0,.15,0],m,[90,0,0],16)}else if(t===3){rb(.8,1.6,.8,.12,[0,.8,0],m);cy(.28,1.1,[0,1.2,0],ST,[90,0,0],.28,10)}
 else if(t===4){cy(.42,2.2,[0,1.1,0],m,null,.34,12);knob([0,2.3,0],null,.42,m)}else if(t===5){cy(.16,.12,[0,.06,0],SV,null,.16,6);cy(.14,.1,[.5,.05,.3],SV,null,.14,6)}else if(t===6){rb(2.8,.3,.5,.08,[0,.35,0],m,[0,0,9]);rb(.5,1.1,.6,.08,[-1.1,.55,0],m)}else{rb(1.4,.9,1,.12,[0,.45,0],m);cy(.3,.06,[0,.92,0],KD,null,.3,12)}})}

// ---------- neon green tape measure ----------
const tapeTex=drawTex(1024,64,(c,W,H)=>{c.fillStyle='#08b410';c.fillRect(0,0,W,H);c.fillStyle='#0d3d10';for(let i=0;i<64;i++){const L=i%8===0?H*.55:i%4===0?H*.36:H*.2;c.fillRect(i*16,0,i%8?2.5:4,L)}c.font='800 30px sans-serif';for(let i=0;i<8;i++)c.fillText(String(i+1),i*128+10,H-6)});tapeTex.wrapS=THREE.RepeatWrapping;
const TAPE=mat({map:tapeTex,roughness:.38,side:THREE.DoubleSide,emissive:'#04a00c',emissiveIntensity:.3});TAPE.emissive.setRGB(-.09,.15,-.07);TAPE.emissiveIntensity=1;
/** pts: [x,y,z, width direction x,y,z] in table space */
const ribbon=(pts,wd,seg)=>{const c=new THREE.CatmullRomCurve3(pts.map(p=>new THREE.Vector3(p[0],p[1],p[2])),false,'centripetal'),n=c.getPoints(seg),L=c.getLength(),q=new THREE.Vector3;const o=new THREE.PlaneGeometry(1,1,seg,2),p=o.attributes.position,u=o.attributes.uv;for(let i=0;i<p.count;i++){const s=Math.round(u.getX(i)*seg),t=s/seg,g=t*(pts.length-1),k=Math.min(pts.length-2,Math.floor(g)),f=g-k,A=pts[k],C=pts[k+1];q.set(A[3]+(C[3]-A[3])*f,A[4]+(C[4]-A[4])*f,A[5]+(C[5]-A[5])*f).normalize().multiplyScalar((u.getY(i)-.5)*wd);p.setXYZ(i,n[s].x+q.x,n[s].y+q.y,n[s].z+q.z);u.setX(i,t*L/8)}o.computeVertexNormals();return b.add(o,TAPE)};
const by=BY;ribbon([[-1.25,-3.1,29.05,1,0,0],[-1.25,-1,29,1,0,0],[-1.2,1.6,28.9,1,0,0],[-1.2,by+1.55,28.75,1,0,0],[-1.15,by+1.8,28.2,1,0,0],[-1,by+1.75,27,1,0,.1],[-.2,by+1.4,25.6,.9,.2,.4],[1,by+1.4,24.2,.8,.6,.4],[2.4,by+1.6,22.5,.6,1,.2],[4.4,by+2.2,21,.2,1,.4],[7.4,by+1.9,21.6,0,1,.5],[10,by+2.1,22.6,-.3,1,.6],[12,by+1.4,23.6,.1,.9,.9],[14.6,by+1.8,24,.4,.7,.8],[16.2,by+2.8,22.8,.8,.5,.6],[15.4,by+3,20.6,.9,.6,.1],[12.6,by+2.4,20.4,.3,1,.4],[10.2,by+1.6,22.8,.6,.9,.6],[8.4,by+1.2,24.6,.8,.5,.6]],.95,150);
ribbon([[8,by+.5,20,.2,.6,1],[10.5,by+1.5,18.6,.3,1,.5],[13.5,by+2.3,17.6,.2,1,.5],[16.5,by+2.2,18.6,.5,1,.3],[17.6,by+1.2,20.6,1,.6,.2],[16,by+.6,22.4,.5,.4,1],[12.6,by+.4,24.4,.4,.4,1]],.95,70);
box(1,.4,.07,[-1.25,-3.25,29.06],ST);

// ================= middle clutter =================
G([29.4,0,24.6],[0,3,0],()=>{rb(5.6,2.1,3.6,.2,[0,1.4,0],K2);rb(5,.5,3,.1,[0,.26,0],K);cy(.42,.04,[-.6,2.47,0],KD,null,.42,18);for(const x of[-2.3,2.3])bolt([x,2.46,1.3],null,.17)});
b.bar([32.6,2.2,22.6],[39.5,2.9,20.2],.3,K3,{seg:12});b.bar([35.8,2.52,21.5],[38,2.74,20.7],.42,KG,{seg:14});bar([39.5,2.9,20.2],[41,3,19.5],.2,SV);rb(1.4,2.4,1.4,.15,[33,1.2,22.4],K);rb(1.3,2.6,1.3,.15,[39.3,1.3,20.3],K2);
// mirrors/lens rings on stands: two with white faces
const stand=(x,z,H,ro,ry,face,tl=0)=>G([x,0,z],[0,ry,0],()=>{rb(3,.35,2,.1,[0,.18,0],K);rb(1.1,H,.9,.14,[0,H/2,0],K2);rb(1.5,.7,1.1,.14,[0,H*.5,.1],K);G([0,H+ro*.8,0],[tl,0,0],()=>{hoop(ro,ro*.7,.7,[0,0,0],KG);if(face==='w')hoop(ro*.8,ro*.5,.74,[0,0,.03],GW);else cy(ro*.72,.2,[0,0,.1],face,[90,0,0],ro*.72,24)});knob([.75,H*.5,0],[0,0,-90],.4)});
stand(30.6,7.4,3.6,1.75,-38,'w',-8);stand(34.6,9.2,4,1.75,-14,gl('#f2f1ec'));stand(29.6,13.6,2.8,1.4,-30,gl('#0f2f80'));stand(36.4,14.8,2.2,1.2,24,cl('#d7e6ef'));
// pan-tilt platform
G([26.4,0,3.4],[0,14,0],()=>{rb(5,.6,4,.15,[0,.3,0],K);cy(1.5,2.6,[0,1.9,0],K2,null,1.2,22);rb(3,1.5,2.4,.2,[0,3.5,0],K);rb(6,.4,4.6,.3,[.4,4.6,.3],K2);for(const[q,m]of[[1,K],[.68,K3],[.38,KD]]){for(const f of[-1,1]){rb(5*q,.22,.3,.08,[.4,4.88,.3+f*1.9*q],m);rb(.3,.22,3.9*q,.08,[.4+f*2.4*q,4.88,.3],m)}}rb(1.2,3,1.2,.2,[-.8,6.4,-.9],K);for(let i=0;i<5;i++)cy(.95,.22,[-.8,6+i*.5,-.7],KD,null,.95,14);cy(.85,1,[-.8,8.6,-.7],K2,null,.8,14);bm([1.4,4.1,.5],[6.4,4,1.4],.5,.6,K);rb(.7,1.1,.7,.1,[6.4,4.1,1.4],K2)});
rb(12.4,.42,10.5,.12,[33.6,.21,6.6],K,[0,3,0]);
// heap of printed brackets
const brk=(x,z,y,a,k)=>G([x,y,z],[R(-14,14),a,R(-14,14)],()=>{const m=blacks[Math.floor(R(0,6))];
 if(k===0){rb(3.4,.5,1.5,.12,[0,.3,0],m);rb(.6,2.6,1.4,.12,[-1.4,1.4,0],m);hoop(.75,.4,.5,[-1.4,2.9,0],m,[0,0,0],20);bolt([1,.56,0],null)}
 if(k===1){cy(.95,1.5,[0,.8,0],m,null,.9,18);cy(1.15,.4,[0,1.6,0],K2,null,1.15,18);cy(.6,.05,[0,1.83,0],KD,null,.6,16);rb(2.4,.3,.8,.08,[1.2,.4,0],m)}
 if(k===2){rb(2.6,1.7,2,.16,[0,.9,0],m);cy(.7,1.1,[0,1,1.3],KG,[90,0,0],.7,18);cy(.5,.05,[0,1,1.87],gl('#1b2440'),[90,0,0],.5,16);rb(1,.4,1,.08,[.4,1.9,0],K2)}
 if(k===3){bm([-2.2,.4,0],[2,1.2,.3],.5,.9,m);hoop(.9,.5,.5,[2.3,1.3,.3],m,[90,0,0],20);bolt([-1.6,.75,0],null);cy(.2,1.6,[-2,1,0],SV,null,.2,8)}
 if(k===4){tor(1.2,.2,[0,1.3,0],m,[R(-15,15),0,0],8,24);rb(.8,.8,.6,.1,[0,.25,0],m);rb(2,.25,1.1,.08,[0,.14,0],m)}
 if(k===5){const n=18,s=new THREE.Shape();for(let i=0;i<=n*2;i++){const q=i%2?1.15:.95,a=i/(n*2)*PI*2;i?s.lineTo(cos(a)*q,sin(a)*q):s.moveTo(cos(a)*q,sin(a)*q)}ext(s,.4,[0,.6,0],m,[-60,0,0],.03,1);cy(.25,1,[0,.6,0],ST,[30,0,0],.25,8)}});
[[33,3.4,0,20,2],[32.5,5.4,0,-40,0],[35,7.6,0,70,3],[30.2,10.4,0,10,1],[33.8,12.6,0,120,2],[31.8,16.6,0,200,0],[28.6,17.4,0,35,3],[35.2,17,0,-20,1],[34.8,10,1.2,75,5],[30,6.6,.8,190,3],[38,6.4,0,60,0],[37.6,10.2,0,150,4],[32.8,20.2,0,20,1],[28.8,20.4,0,88,2],[36,19.4,0,-70,3],[31,14.6,1.5,12,5],[34,3,0,100,4],[38.4,12.4,0,0,2],[28,11.6,0,50,1],[33,7.6,1.8,130,1],[36.8,4.8,.4,30,2],[30.8,18.6,.4,-30,4]].forEach(a=>brk(...a));
for(let i=0;i<40;i++){const x=R(27.4,40),z=R(3,22);i%3?bolt([x,.25,z],[90,R(0,180),0],.15,R(.4,1.1)):rb(R(.5,1.6),R(.2,.6),R(.4,1),.06,[x,.22,z],[K2,SV,WH,K3][i%4],[0,R(0,180),0])}
rag(30.5,.1,5.6,4,3,[0,30,0],PAP,51,1.6,12);rag(28.4,.1,9.6,3,2.4,[0,70,0],tw('#cfd3cc'),57,1.2,10);
tube([[28,1.5,6],[27,5,5],[29,6,4],[31,3,5],[30,.6,8]],.07,gl('#d97a22'));tube([[33,1,4],[34.5,4.5,3.6],[36,3,5],[35.6,.6,7]],.08,gl('#c96a1c'));tube([[33.5,3,9],[36,5.5,8],[41,6,9],[44,4,13]],.09,KG);tube([[34,2.4,12],[38,3.3,14.5],[42,3,17],[45,3.2,18]],.12,KG);
// bronze linkage gripper leaning on the wall
G([37.6,0,2.6],[0,-12,0],()=>{rb(3,1.6,1.8,.1,[0,.8,0],BR);rb(1.2,1,1.4,.1,[.2,2,0],gl('#26489b'));for(const s of[-.45,.45]){bm([-1.3,1.2,s],[-1.9,6.2,s],.45,.1,BR,.04);bm([-1.9,6.2,s],[.1,7.6,s],.45,.1,BR,.04);bm([-.4,1.8,s],[.4,7.9,s],.42,.1,BR,.04);bm([.9,1.6,s],[1.7,8.4,s],.45,.1,BR,.04);bm([.2,3.4,s],[1.6,4.2,s],.4,.1,BR,.04);bm([.4,7.2,s],[-.6,5.2,s],.35,.1,BR,.04)}for(const[x,y]of[[-1.3,1.2],[-1.9,6.2],[.1,7.6],[-.4,1.8],[.9,1.6],[1.65,8.2],[.2,3.4],[1.2,4]])cy(.13,1.2,[x,y,0],SV,[90,0,0],.13,8);tube([[.2,2.4,.7],[1,4,1.2],[2.2,3,1.4],[3,.4,1.6]],.06,gl('#c9681d'));tube([[0,2.4,.7],[-2,3.5,1.4],[-3,1.5,1.8],[-4,.3,2.6]],.06,gl('#b8b4ac'))});
// white printed robot with a nest of jumper wires
G([45.2,0,3.4],[0,-6,0],()=>{rb(5.6,.35,4.2,.1,[0,2.5,0],GW);rb(5,.3,3.8,.1,[0,1,0],WH);for(const x of[-2.2,2.2])for(const z of[-1.5,1.5])cy(.22,1.7,[x,1.75,z],WH);for(const x of[-2.4,2.4])for(const z of[-1.9,2.2]){hoop(.95,.35,.5,[x,.97,z],GW,null,20);cy(.36,.54,[x,.97,z],K2,[90,0,0],.36,12)}
 rb(1.3,.9,.7,.06,[-1.3,3.1,.8],gl('#2e4fa8'));rb(2.1,.12,1.6,.03,[.8,2.9,-.2],mt('#173e6b'));for(let i=0;i<6;i++)box(.18,.25,1.2,[0+i*.32,3.05,-.2],K);rb(1,.5,1.7,.06,[2,3,.4],gl('#1d2a6a'));rb(.9,.5,.5,.04,[-.2,3,1.4],SV);
 const cs=['#c96a1c','#7a3b16','#e8a033','#2c2d30','#b0301f','#cfc9bb','#c96a1c','#8a4a1c'];for(let i=0;i<24;i++){const a=R(-2.4,2),z=R(-1.5,1.5),e=R(-2.4,2.6),q=R(-1.5,1.5),H=R(4,6.3);tube([[a,2.8,z],[a+R(-.6,.6),H*.85,z],[(a+e)/2+R(-.8,.8),H,(z+q)/2],[e+R(-.5,.5),H*.8,q],[e,2.8,q]],.045,gl(cs[i%8]),16,5)}tube([[.5,3,0],[1,6,0],[2.6,7.4,.4],[3.2,7.2,.6]],.06,KG)});
// 2 x 2 scoop bins turned to the left, with a loose one in front
G([43,0,12.6],[0,-34,0],()=>{for(const x of[-2.55,2.55])for(const y of[0,4.2]){bin(5,4.2,6.4,y?K:K2,[x,y,0])}for(let i=0;i<34;i++){const x=(i%2?2.55:-2.55)+R(-1.8,1.8),y=i%4<2?.35:4.55;i%3?bolt([x,y+R(0,.4),R(-1.4,2.2)],[90,R(0,180),0],.17,R(.5,1.2)):rb(R(.6,1.4),.5,R(.5,1.2),.08,[x,y+.1,R(-1.4,2)],[K3,SV,K2][i%3],[R(-20,20),R(0,90),0])}});
bin(4.6,3.3,4,K2,[44.3,0,19.4],[0,-14,0]);
// white flex: loop above the bins down to the power strip
tube([[41.4,2.7,20],[37,1,20.6],[33.4,.5,21],[32.4,1,19.2],[34.8,3.2,16.6],[38.6,7.6,14.4],[42.6,10,14.6],[46.6,10,16.6],[48.6,7.8,18.8],[47.6,5,20.6],[44.6,3.75,21.1],[41.4,2.7,20]],.24,GW,110,10);tube([[33.4,.4,20],[32.8,.5,22.6],[33.8,.6,24.2],[35.4,.7,24.4]],.24,GW,24,10);
// power strip
G([42,.02,23.7],[0,5,0],()=>{rb(13.4,1.35,2,.22,[0,.7,0],GW);rb(3.1,.3,1.9,.12,[-5.1,1.38,0],GW);rb(.95,.5,.6,.08,[-4.9,1.5,.25],gl('#3a0d10'));rb(.8,.3,.5,.06,[-4.9,1.72,.25],gl('#b5161d'),[0,0,10]);cy(.4,.8,[-7,.65,0],GW,[0,0,90],.3,12);for(let i=0;i<6;i++){const x=-2.4+i*1.6;rb(1.25,.06,1.25,.03,[x,1.39,0],WH);for(const s of[-.22,.22])box(.08,.03,.36,[x+s,1.43,-.15],KD);cy(.11,.03,[x,1.43,.32],KD,null,.11,10)}});

// ================= back right =================
// white printed stand with camera block and a draped clear bag
G([53.6,0,5],[0,-3,0],()=>{rb(8.8,.4,6.4,.08,[0,6.1,0],GW);for(const x of[-3.8,3.8])for(const z of[-2.6,2.6])cy(.5,5.9,[x,2.95,z],GW,null,.5,16);rb(8.2,.35,.35,.05,[0,5.75,2.7],WH);
 G([-.2,6.3,.6],[0,-8,0],()=>{rb(2.1,2.2,2.1,.08,[0,1.1,0],K3);cy(.78,.35,[0,2.35,0],KD,null,.78,20);cy(.72,1.5,[0,3.1,0],KG,null,.72,24);cy(.8,.3,[0,3.85,0],K2,null,.8,24);cy(.5,.04,[0,4.01,0],gl('#0b1020'),null,.5,16);cy(.4,.7,[1.35,1.1,.2],K,[0,0,90],.4,12);cy(.2,.6,[1.9,1.1,.2],SV,[0,0,90],.2,10);cy(.42,.8,[2.5,1.1,.2],KG,[0,0,90],.42,14);for(const[x,y]of[[-.75,.35],[.75,.35],[-.75,1.85],[.75,1.85]])cy(.1,.05,[x,y,1.06],ST,[90,0,0],.1,6)})});
b.surface((u,v)=>{const x=54.5+u*7.2,s=sin(u*PI);return[x,6.45+u*u*(3-2*u)*2.95-.25*s+.22*noise(u*70,v*70)+.05,3.2+v*5.6+noise(u*40,9)*.5-u*.9]},cl('#eef5ee'),18,14);b.surface((u,v)=>{const x=54.8+u*6.7;return[x,6.6+u*u*(3-2*u)*3+.25*noise(u*70+30,v*60+9)+.12,3.6+v*4.6-u*.7]},cl('#f4faf2'),16,10);bar([57,7.6,6.2],[61.2,9.6,4.4],.07,ST,6);bar([57.4,7.5,6.5],[61.4,9.5,4.7],.07,K,6);
// three-drawer organiser
G([64.6,0,5.8],[0,-2,0],()=>{const a=7.8,c=7.6;rb(a,.3,c,.1,[0,.15,0],KG);rb(a+.1,.5,c+.1,.2,[0,8.55,0],K);box(a-.8,.04,c-.8,[0,8.82,0],K3);for(const x of[-1,1])box(.16,8.3,c-.2,[x*(a/2-.1),4.2,-.05],KG);box(a-.3,8.2,.14,[0,4.2,-c/2+.1],KG);
 for(let i=0;i<3;i++){const y=.36+i*2.72;box(a-.2,.2,c-.1,[0,y+2.56,0],KG);rb(a-.45,2.28,.14,.05,[0,y+1.2,c/2-.06],cl('#eef2f4'));rb(a-.5,2.2,.08,.03,[0,y+1.2,c/2-.2],mt('#767e82'));rb(2.6,2.3,.3,.1,[0,y+1.2,c/2+.02],KG);rb(2.3,.95,.5,.16,[0,y+1.55,c/2+.2],K);box(2.1,.1,.06,[0,y+1.05,c/2+.2],K3);for(let k=0;k<3;k++)rb(R(.6,1.5),R(.2,.5),.03,.01,[(k%2?-1:1)*R(1.9,3),y+R(.5,.9),c/2-.14],[mt('#a0937f'),mt('#a9aeb0'),mt('#7d8487')][(i+k)%3],[0,0,R(-40,40)])}
 const bot=(x,z,r,H,m,n,cap,cc)=>G([x,8.82,z],null,()=>{b.lathe([[0,0],[r,0],[r,H],[r*.85,H+.16],[r*.45,H+.3],[r*.45,H+.4],[0,H+.4]],[0,0,0],m,null,18);if(n)wrap(n,r+.015,H*.78,[0,H*.46,0],-1.5,4.2);if(cap===1){b.lathe([[r*.55,0],[r*.55,.4],[r*.34,.55],[.1,1.3],[0,1.32]],[0,H+.3,0],cc,null,14)}if(cap===2)cy(r*1.02,.5,[0,H+.4,0],cc,null,r*1.02,18);if(cap===3){cy(r*.6,.45,[0,H+.45,0],cc,null,r*.55,14);cy(r*.42,.7,[0,H+.95,0],cc,null,r*.3,14);cy(r*.18,.35,[0,H+1.4,0],cc,null,r*.18,8)}});
 bot(-1.5,.8,.62,1.35,WH,'b1',1,GW);bot(-.4,.3,.55,1.7,gl('#141a2c'),'b1',1,GW);bot(.5,.9,.52,1.2,gl('#a63a17'),'b3',2,WH);bot(1.7,.5,.72,2.1,cl('#eef4f2'),'b2',3,GW)});
// spray bottle behind, slotted laptop stand, paper stack, grey easel struts
G([69.6,0,2.2],[0,-60,0],()=>{b.lathe([[0,0],[1.1,0],[1.15,5],[.5,7],[.45,7.6],[0,7.6]],[0,0,0],cl('#dfe7ea'),null,20);cy(1,4,[0,2.1,0],gl('#c7d3d6'),null,1,18);cy(.6,.7,[0,7.8,0],KG);rb(2.4,1,.9,.2,[.4,8.7,0],KG);rb(.35,1.7,.5,.1,[1.2,7.6,0],K,[0,0,22]);cy(.22,.5,[1.8,8.8,0],K2,[0,0,90])});
G([70.2,0,7.2],[0,86,-3],()=>{const s=new THREE.Shape();s.moveTo(-2.8,0);s.lineTo(2.6,0);s.lineTo(1.6,8);s.quadraticCurveTo(1.5,8.6,.9,8.6);s.lineTo(-.6,8.4);s.closePath();for(let i=0;i<6;i++){const y=1.2+i*1.12,q=new THREE.Path();q.moveTo(-1.35+i*.26,y);q.lineTo(1.35-i*.06,y+.5);q.lineTo(1.3-i*.06,y+.95);q.lineTo(-1.3+i*.26,y+.45);q.closePath();s.holes.push(q)}ext(s,.22,[0,0,0],K,null,.03,4);rb(5.6,.22,3,.06,[0,.12,1.2],K);bm([.6,8.4,0],[2.6,5.4,2.6],.25,1.8,K,.06);rb(1.8,.7,.3,.08,[2.7,5.5,2.8],K)});
for(const[x,z,r,y]of[[73.6,5.2,3,.04],[74,5.6,-6,.1],[73.4,5,9,.16]])rb(6.6,.05,8,.02,[x,y+.02,z],WH,[0,r,0]);bm([71.8,.2,3.4],[74.4,11,1],.5,.3,me('#7f858a'),.04);bm([75.2,.2,3.8],[75,10,1],.5,.4,WH,.04);rb(.7,.7,.6,.1,[71.8,.45,3.4],KD);rb(.7,.7,.6,.1,[75.2,.45,3.8],KD);
// white bracket with a cylinder, and a black round thing with a clear-capped barrel
G([54.2,0,12.6],[0,-4,0],()=>{const p=[[-.9,3.2],[.1,3.2],[.1,-.1],[-.9,-.1],[-.9,.18],[-.2,.18],[-.2,2.92],[-.9,2.92]];ext(p,.5,[-1.2,.1,0],GW,null,.03);cy(.3,2.6,[.1,1.5,0],GW,[0,0,90],.3,14);cy(.62,.7,[1.6,1.5,0],GW,[0,0,90],.62,20);cy(.35,1.3,[1.6,.7,0],GW)});
G([57,0,10.8],null,()=>{cy(1.5,.75,[-.7,1.75,-.5],K,[90,0,0],1.5,28);tor(1.5,.09,[-.7,1.75,-.13],K2,null,6,28);cy(.5,.2,[-.7,1.75,0],KD,[90,0,0],.5,14);for(let i=0;i<3;i++)cy(.12,.1,[-.7+cos(i*2.1)*.95,1.75+sin(i*2.1)*.95,-.08],ST,[90,0,0],.12,6);cy(.62,2.6,[.7,1.5,.3],KG,null,.62,18);cy(.66,.4,[.7,3,.3],gl('#b9cbe0'),null,.66,18);rb(3.2,.4,1.8,.14,[0,.2,0],K);cy(.4,1,[1.4,.4,1],K,[90,0,30],.4,12)});rb(2.6,.6,2,.15,[50.8,.3,11.4],K2,[0,20,0]);
// globe
const globe=drawTex(1024,512,(c,W,H)=>{const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#5fc3dc');g.addColorStop(.3,'#0a8fd6');g.addColorStop(.7,'#0476c4');g.addColorStop(1,'#3aa9d2');c.fillStyle=g;c.fillRect(0,0,W,H);const X=l=>(l+180)/360*W,Y=l=>(90-l)/180*H,r=rng(31);
 c.strokeStyle='rgba(255,255,255,.28)';c.lineWidth=1;for(let i=-180;i<180;i+=15){c.beginPath();c.moveTo(X(i),0);c.lineTo(X(i),H);c.stroke()}for(let i=-75;i<90;i+=15){c.beginPath();c.moveTo(0,Y(i));c.lineTo(W,Y(i));c.stroke()}c.strokeStyle='#14527e';c.lineWidth=2.5;c.beginPath();c.moveTo(0,Y(0));c.lineTo(W,Y(0));c.stroke();
 const A=[[-168,66,-156,71,-128,70,-95,72,-82,70,-94,60,-92,57,-82,55,-79,52,-76,62,-65,59,-56,52,-65,48,-67,44,-74,40,-76,35,-81,31,-80,25,-83,29,-90,30,-97,27,-97,20,-91,19,-87,21,-88,16,-83,15,-83,10,-79,8,-82,8,-92,14,-105,20,-112,30,-115,32,-109,23,-112,27,-117,33,-124,40,-124,48,-132,55,-150,60,-165,55,-158,59,-165,62],
 [-79,8,-72,12,-62,10,-52,5,-50,0,-35,-6,-39,-15,-41,-22,-48,-27,-54,-34,-58,-38,-65,-42,-68,-50,-70,-55,-75,-50,-73,-38,-70,-20,-76,-14,-81,-5,-80,1],
 [-16,15,-17,21,-10,30,-6,35,10,37,11,33,20,31,32,31,36,23,43,12,51,12,40,-3,40,-15,35,-24,28,-33,18,-34,12,-18,13,-6,9,4,-8,5],
 [-9,37,-9,43,-2,44,-2,48,4,51,8,54,9,57,6,59,5,62,14,68,25,71,40,67,45,68,68,69,80,73,105,77,130,72,160,70,180,67,178,62,162,58,156,51,155,60,142,59,135,54,141,49,130,42,127,35,122,39,118,38,122,31,118,24,108,21,109,12,104,9,101,13,100,6,103,1,98,9,94,17,88,22,80,15,77,8,73,17,67,25,57,26,50,30,48,29,56,25,59,22,52,16,43,13,35,28,36,36,27,37,26,41,20,40,19,42,13,45,18,40,16,38,12,42,8,44,3,42,-1,37],
 [114,-22,122,-18,130,-12,136,-12,140,-17,142,-11,146,-19,153,-26,150,-37,144,-38,138,-35,130,-32,116,-35],[-45,60,-22,70,-18,77,-35,83,-60,81,-72,78,-55,68],[44,-25,48,-25,50,-15,44,-18],[131,-1,141,-3,150,-10,138,-8],[109,2,117,7,118,1,114,-4],[95,5,105,-5,104,-6,98,0],[131,31,141,36,142,44,139,36],[-5,50,1,52,-3,58,-6,57],[166,-46,174,-41,178,-38,172,-43]];
 const col=['#f2d648','#e98fb1','#8fd06a','#f3a24c','#b79ad6','#e9e070','#7cc98c','#ef7f70','#f6c66a'];c.lineJoin='round';
 for(const p of A){const q=new Path2D();let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(let i=0;i<p.length;i+=2){const x=X(p[i]),y=Y(p[i+1]);i?q.lineTo(x,y):q.moveTo(x,y);x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}q.closePath();c.save();c.strokeStyle='#bfeaf4';c.lineWidth=7;c.stroke(q);c.clip(q);c.fillStyle=col[Math.floor(r(0,9))];c.fill(q);
  const n=Math.max(1,Math.round((x1-x0)*(y1-y0)/2600)),S=Array.from({length:n},()=>[r(x0,x1),r(y0,y1),col[Math.floor(r(0,9))]]);for(let y=y0;y<y1;y+=3)for(let x=x0;x<x1;x+=3){let m=1e9,s=S[0],m2=1e9;for(const t of S){const e=(t[0]-x+9*noise(x*3,y*3))**2+(t[1]-y+9*noise(y*3,x*3+50))**2;if(e<m){m2=m;m=e;s=t}else if(e<m2)m2=e}c.fillStyle=Math.sqrt(m2)-Math.sqrt(m)<1.6?'#8a5a50':s[2];c.fillRect(x,y,3.2,3.2)}c.restore();c.strokeStyle='#3f6d86';c.lineWidth=1.4;c.stroke(q)}
 c.fillStyle='#f3f8fa';c.fillRect(0,Y(-70),W,H);c.fillStyle='rgba(12,60,110,.55)';for(let i=0;i<70;i++){const x=r(0,W),y=r(60,H-80);for(let k=0;k<r(3,8);k++)c.fillRect(x+k*5,y,3.4,3)}});
G([73.9,0,8.8],[0,-78,0],()=>{const y=9.4,r=5;b.lathe([[0,0],[3.4,0],[3.5,.1],[3.4,.28],[0,.34]],[0,.2,0],CH,null,44);cy(.75,.3,[0,.6,0],CH,null,.55,20);cy(.34,3.6,[0,2.2,0],CH,null,.34,16);cy(.5,.5,[0,3.8,0],CH,null,.5,16);
 G([0,y,0],[0,0,-23],()=>{const s=b.add(new THREE.SphereGeometry(r,56,36),mat({map:globe,roughness:.3,clearcoat:.4,clearcoatRoughness:.2}));s.rotation.y=2.79;cy(.5,.5,[0,r+.2,0],CH,null,.35,14);cy(.5,.5,[0,-r-.2,0],CH,null,.5,14);
  b.surface((u,v)=>{const a=-PI/2+u*PI,q=r+.42;return[cos(a)*q,sin(a)*q,(v-.5)*.8]},me('#d5dade'),36,1);b.surface((u,v)=>{const a=PI/2-u*PI,q=r+.34;return[cos(a)*q,sin(a)*q,(v-.5)*.8]},me('#d5dade'),36,1)})});
tube([[74,.3,12],[74.6,.12,15],[73.4,.12,18.4],[75,.12,23],[74,.12,28],[75.6,.14,33],[76.6,.1,D-.2],[76.9,-2,D+1.1],[76.6,-9,D+.9],[77,-16,D+.6]],.1,KG,60,6);

// ================= parts boxes and the open right half =================
const pbox=(x,y,z,ry,n,a=8.4,c=5.2,H=1.5,fill=38,rx=0)=>G([x,y,z],[rx,ry,0],()=>{rb(a,H*.72,c,.14,[0,H*.36,0],CLR);rb(a+.2,H*.26,c+.2,.1,[0,H*.86,0],cl('#f2f7fa'));box(a-.3,.05,c-.3,[0,.06,0],mt('#5d676e'));for(let i=1;i<5;i++)box(.05,H*.62,c-.3,[-a/2+a*i/5,H*.36,0],cl('#f6fafc'));box(a-.3,H*.62,.05,[0,H*.36,0],cl('#f6fafc'));
 for(const s of[-.28,.28]){rb(1,.7,.14,.04,[s*a,H*.62,c/2+.12],cl('#ffffff'))}for(const s of[-.3,.3])cy(.12,1,[s*a,H*.78,-c/2-.08],CLR,[0,0,90],.12,8);
 for(let i=0;i<fill;i++){const q=R(.25,.8);cy(.1,q,[R(-a/2+.4,a/2-.4),.2+R(0,H*.35),R(-c/2+.4,c/2-.4)],[SV,ST,SV,me('#5b6066')][i%4],[90,R(0,180),R(-25,25)],.1,5)}
 if(n)lab(n,a*.86,c*.7,[0,H+.02,-.1],[-90,0,0])});
pbox(52.6,0,16.6,9,'m5',8.6,5,1.7);pbox(57.4,0,17.2,-4,'pk',7,4.8,1.2,20);pbox(59,1.25,16.6,-9,0,8.2,5,1.3,26);pbox(62.4,0,19.6,5,'te',9.4,5.6,1.7);pbox(60.4,2.6,16.8,-15,'or',8.4,5,1.35,40,3);
G([49.2,0,20.2],[0,8,0],()=>{rb(4.4,1,3,.1,[0,.5,0],CLR);for(let i=0;i<34;i++){const x=R(-1.9,1.9),z=R(-1.2,1.2);cy(.13,.5,[x,.3+R(0,.35),z],SV,[R(0,90),R(0,180),0],.13,6)}});
// pink slide carton in a zip bag
G([55.4,0,24.4],[0,-16,0],()=>{rb(4.4,1.35,3.2,.04,[0,.72,0],PINK);lab('wr',4.1,2.9,[0,1.42,0],[-90,0,0]);lab('red',4.3,1.25,[0,.72,1.615]);b.surface((u,v)=>{const a=(u-.5)*7.6,c=(v-.5)*5.4,e=Math.max(Math.abs(a)/3.8,Math.abs(c)/2.7),q=e<.62?1.55:1.55*Math.max(0,1-(e-.62)/.36)**.8;return[a,q+.06+.35*(noise(u*80,v*80)+.4*noise(u*170,v*170))*(.3+e),c]},cl('#8d9092'),22,18);tube([[-3.7,.2,-2.4],[-3.9,.4,0],[-3.7,.2,2.5]],.09,gl('#2f9a56'))});
// black zip pouch, papers and marker, blue bits
G([66.2,0,24.6],[0,-9,0],()=>{rb(5.8,1.3,4.4,.55,[0,.68,0],K);b.rbox(5.2,.2,3.8,.1,[0,1.32,0],K2,null,2);b.pipe([[-2.9,.75,-2],[-2.9,.75,2.2],[2.9,.75,2.2],[2.9,.75,-2]],.08,K3,.6,{sides:5});rb(.5,.2,.9,.06,[2.9,.8,-1.2],ST);cy(.35,.3,[3.1,.7,-1.6],CLR)});
rb(6.8,.04,4.6,.015,[71.6,.06,25.6],WH,[0,-8,0]);rb(5.4,.04,4,.015,[73.4,.12,27],WH,[0,16,0]);G([70.8,.45,26],[0,-80,0],()=>{cy(.36,4.4,[0,0,0],KG,[0,0,90],.36,16);cy(.4,1.5,[1.4,0,0],K,[0,0,90],.4,16)});
G([71.2,0,20.6],[0,-24,0],()=>{rb(.8,.5,1.5,.1,[0,.26,0],BL);rb(.6,.3,.8,.06,[0,.6,.1],BL)});cy(.28,.2,[72.3,.1,21.4],GW);
G([68.6,0,18],[0,14,0],()=>{b.surface((u,v)=>{const a=(u-.5)*4.2,c=(v-.5)*3.2,e=Math.max(Math.abs(u-.5),Math.abs(v-.5))*2;return[a,.08+1.1*(1-e**3)*(.8+.7*noise(u*60+5,v*60)),c]},cl('#ffffff'),14,12);for(let i=0;i<16;i++)bolt([R(-1.2,1.2),.3+R(0,.3),R(-.9,.9)],[90,R(0,180),0],.13,.5)});
// utility knife, then the thick white flex running right and up to the wall socket
G([61.8,0,33.4],[0,-15,0],()=>{rb(5.4,.85,1.15,.3,[0,.44,0],K);rb(3.8,.2,.7,.08,[-.2,.9,0],KG);rb(.9,.35,.6,.08,[1.5,1,0],K3);rb(1.3,.12,.8,.03,[-2.9,.5,0],ST)});
const WX=W+.45;tube([[46,.4,27.6],[50.5,.35,28],[54,.32,30.4],[58,1.1,32.4],[61.5,1.5,33.3],[65.5,1.1,33.4],[69.6,2.6,32],[73.6,7,30],[76.6,13,28.6],[78.6,19,28],[WX-.9,23,28]],.25,GW,90,10);
rb(.35,4.6,2.9,.08,[WX-.1,23.6,28],GW);rb(1.1,1.1,1.1,.2,[WX-.8,23.1,28],GW);rb(.1,1.1,1,.04,[WX-.3,25,28],WH);
// ---- mitre box ----
G([44.5,0,32.3],null,()=>{const a=14.2,H=3.9,c=6.4,cuts=[2.85,.85,-.7,-4.4],wall=(z,f)=>{const s=[[-a/2,0],[a/2,0],[a/2,2.7],[a/2-1.2,H]];for(const x of cuts)s.push([x+.09,H],[x+.09,.75],[x-.09,.75],[x-.09,H]);s.push([-a/2+.1,H]);ext(s,.85,[0,.06,z],RED,null,.04,2);
   bm([3.5,.75,z+f*.44],[6.75,3.1,z+f*.44],.13,.05,RD2,.01);box(.75,.07,.04,[2.25,1,z+f*.44],sat(.62,.05,.05));
   // rolled lip along the top, split at every cut
   const e=[a/2-1.25,...cuts,-a/2+.1];for(let i=0;i<5;i++){const p=e[i]-(i?.11:0),q=e[i+1]+(i<4?.11:0);cy(.5,p-q,[(p+q)/2,H-.42,z+f*.12],RED,[0,0,90],.5,20)}
   for(const x of cuts)box(.07,2.9,.03,[x,2.2,z+f*.435],RD2);rb(a-.1,.5,.16,.05,[0,.3,z+f*.46],RED)};
 wall(c/2-.45,1);wall(-c/2+.45,-1);rb(a+.5,.5,c,.12,[0,.3,0],RED);rb(a+1.4,.28,c+.5,.1,[-.5,.16,0],RED);for(let i=0;i<9;i++)for(let j=0;j<4;j++)cy(.17,.02,[-6.4+i*.75,.565,-1.3+j*.85],RD2,null,.17,8);b.box(a-.4,.03,.12,[0,.57,0],RD2);
 for(let i=0;i<26;i++){const x=R(-6.8,5.2);box(R(.05,.5),.015,R(.03,.12),[x,H+.07,(i%2?1:-1)*(c/2-.45)+R(-.25,.25)],mt('#f0b3b0'),[0,R(0,90),0])}for(let i=0;i<7;i++)box(.02,R(.4,1.8),.01,[R(-6.6,5),R(1,2.8),c/2-.02],mt('#ee7f80'),[0,0,R(-14,14)]);
 // aluminium tube standing in the channel
 G([2.6,.58,0],null,()=>{const r=2.1,T=5.6,ed=u=>T+.05*noise(cos(u*2*PI)*30+40,sin(u*2*PI)*30+40)+.03*noise(u*200,3);
  // drawn aluminium: long vertical streaks, hacksawn wavy rim with a bright edge
  for(const q of[r,r-.08]){const e=b.surface((u,v)=>[sin((q===r?1:-1)*u*2*PI)*q,v*ed(q===r?u:1-u),cos(u*2*PI)*q],br('#dfe3e5'),80,3);e.userData.shade=(x,y,z)=>{const a=Math.atan2(x,z);return .85+.28*sin(a*2+.9)+.2*sin(a*5+2)+.16*sin(a*11+1)+.1*sin(a*23)}}
  b.surface((u,v)=>[sin(u*2*PI)*(r-.08*v),ed(u),cos(u*2*PI)*(r-.08*v)],me('#f7f9fa'),72,1);wrap('bc',r+.015,.8,[0,T-.6,0],-.05,.75,10)});
 for(let i=0;i<18;i++)box(R(.1,.4),.04,R(.05,.2),[R(-6,0),.6,R(-1.5,1.5)],mt('#e8d7c0'),[0,R(0,180),0])});
// tenon saw lying through it, handle hanging over the front
G([39.4,1.15,36.1],[0,56,2],()=>{const shade=(x,y)=>.8+.22*sin(x*.55+.4*y+1)+.12*sin(x*1.7-y+2)+.09*sin(y*13+x*.2)+.06*sin(y*29);
 const e=b.surface((u,v)=>{const x=.4+u*15.3,lo=.5+.066*x,hi=4.42-.02*x;return[x,lo+(hi-lo)*v,0]},br('#ccd1d5'),60,8);e.material=br('#ccd1d5');e.userData.shade=shade;e.position.z=.028;
 const e2=b.add(e.geometry.clone(),br('#ccd1d5'),[0,0,-.028]);e2.geometry=inverse(e2.geometry);e2.userData.shade=shade;
 for(let i=0;i<68;i++)b.add(new THREE.ConeGeometry(.11,.22,3),ST,[.5+i*.225,.43+i*.0149,0],[180,0,0]);rb(15.1,.12,.1,.02,[8,4.28,0],me('#8d9398'),[0,0,-1.15]);
 // open D handle: end plate with two screws, thin top and bottom straps, fat slanted grip
 const g=new THREE.Shape([[1.2,4.7],[-3.5,5.05],[-4.3,4.95],[-4.7,4.3],[-5.95,.1],[-5.9,-.6],[-5.2,-1],[-4.3,-.75],[-.4,.15],[1.2,.75],[.7,2.6]].map(p=>new THREE.Vector2(...p))),q=new THREE.Path([[-.75,3.95],[-2.6,4.2],[-2.95,3.85],[-4.15,.35],[-3.9,.05],[-.7,.95],[-.3,1.5],[-.15,2.7]].map(p=>new THREE.Vector2(...p)));g.holes.push(q);ext(g,.78,[0,0,0],K,null,.12,4);
 const A=[-3.75,4.35],C=[-5.1,-.2];G([(A[0]+C[0])/2,(A[1]+C[1])/2,0],[0,0,-16.5],()=>{b.rbox(1.15,4.7,1.2,.5,[0,0,0],K2,null,4);for(let i=0;i<4;i++){rb(.22,.12,1.24,.04,[-.52,-1.5+i*1,0],KD);rb(.9,.07,1.235,.02,[-.05,-1.5+i*1,0],KD)}});
 for(const[x,y]of[[.15,3.9],[.35,1.9]]){cy(.3,.84,[x,y,0],SV,[90,0,0],.3,14);box(.4,.05,.86,[x,y,0],KD,[0,0,35])}});
// blue and black bar clamp holding it down
G([52.7,0,36.6],null,()=>{rb(1.35,.9,3,.14,[0,.75,.2],K);rb(1.5,1.7,1.9,.22,[0,1.2,1.4],BL);rb(1,.3,1.4,.1,[0,.15,-.6],K3);rb(.75,11,.32,.04,[0,-4.4,2.35],me('#25282c'));for(let i=0;i<20;i++)box(.77,.06,.34,[0,-8+i*.3,2.35],KD);rb(1.3,2.7,1.8,.2,[0,-5.8,2.3],BL);rb(.95,.8,3.8,.16,[0,-4.9,.4],K);cy(.7,.4,[0,-4.3,-.9],K2,null,.6,14);cy(.2,2.4,[0,-3,-.9],ST,null,.2,8);rb(.8,3,.75,.2,[0,-7.9,3],BL,[14,0,0]);rb(.6,2.2,.6,.15,[0,-7.5,1.7],K,[-12,0,0]);cy(.2,1.4,[0,-5.4,2.6],SV,[0,0,90],.2,10)});
// gold-rimmed sunglasses
G([33.4,.1,32],[0,-6,0],()=>{for(const s of[-1.35,1.35]){G([s,1.1,0],[-14,s*4,0],()=>{const e=tor(1.12,.09,[0,0,0],GO,null,8,28);e.scale.x=1.12;const l=cy(1.08,.06,[0,0,0],gl('#2a1609'),[90,0,0],1.08,26);l.scale.x=1.12;tor(1.2,.05,[0,0,-.05],gl('#5b2a10'),null,6,26)})}bar([-.3,1.6,0],[.3,1.6,0],.07,GO);bar([-.35,1.3,0],[.35,1.3,0],.05,GO);for(const s of[-1,1]){bar([s*2.6,1.4,0],[s*2.7,1.2,-.6],.1,GO);tube([[s*2.7,1.2,-.6],[s*2.6,1,-3],[s*2.4,.7,-4.4],[s*2.2,.12,-5.4]],.08,s>0?gl('#3a1c0c'):GO)}});
for(let i=0;i<16;i++)tor(.14,.035,[29.4+i*.19,1.2-.09*i+(i*.02)**2*9,30.6+sin(i)*.1],GO,[i%2?90:0,0,20],5,10);
G([31.4,0,28.8],[0,8,0],()=>{rb(1.6,2.1,1.8,.14,[0,1.1,0],K);rb(2.8,.4,1.6,.1,[.3,.2,.4],K2);bolt([0,2.15,0],null)});

// ================= right end: helping hands, mug, boxes =================
const arm=(p,n)=>{const c=new THREE.CatmullRomCurve3(p.map(q=>new THREE.Vector3(...q))),t=c.getSpacedPoints(n),L=c.getLength()/n,up=new THREE.Vector3(0,1,0),geo=new THREE.LatheGeometry([[0,-.5],[.24,-.5],[.36,-.2],[.36,.12],[.2,.5]].map(q=>new THREE.Vector2(q[0],q[1]*L*1.05)),10);for(let i=0;i<n;i++){const e=b.add(geo,KG,t[i].clone().lerp(t[i+1],.5));e.quaternion.setFromUnitVectors(up,t[i+1].clone().sub(t[i]).normalize())}const q=t[n],k=t[n].clone().sub(t[n-1]).normalize();const e=b.add(new THREE.CylinderGeometry(.1,.3,.9,10),KG,q.clone().addScaledVector(k,.4));e.quaternion.setFromUnitVectors(up,k);for(const s of[-.12,.12]){const f=b.add(new THREE.BoxGeometry(.1,1.1,.2),SV,q.clone().addScaledVector(k,1.2).add(new THREE.Vector3(s,0,0)));f.quaternion.setFromUnitVectors(up,k)}};
G([75.6,0,36],null,()=>{rb(1.6,1.3,2.2,.2,[0,.75,.2],K);rb(1.5,.5,2.4,.12,[0,.35,0],K2);rb(1.3,3.4,.8,.15,[0,-1.3,2.9],K);rb(1.3,.6,2.4,.12,[0,.5,2],K);rb(1.4,.6,3.4,.12,[0,-3.4,1.4],K);cy(.25,2.6,[0,-3.4,.2],ST,null,.25,10);knob([0,-4.8,.2],null,.75);orb(.85,[0,1.9,.2],K2);knob([0,2.9,.2],null,.7);
 arm([[0,1.9,.3],[-1.6,2.2,1.2],[-3.6,1.4,1.6],[-4.4,4,.6],[-4.8,7,-.6],[-4.6,8.6,-1.4]],26);arm([[.2,1.9,.4],[1.9,.8,1.4],[3,2.4,1.6],[3,6,.9],[1.2,9,.2],[-1.6,9.8,-.6],[-3,9.4,-1]],32);arm([[0,2,0],[-.8,3,-1.6],[-.6,5,-2.6],[-1.4,8,-2.4],[-2.4,10.4,-2]],20)});
G([75,0,22.6],[0,-20,0],()=>{const r=1.65;b.lathe([[0,.1],[r-.1,0],[r,.15],[r,3.9],[r-.06,4],[r-.16,3.9],[r-.16,.4],[0,.4]],[0,.02,0],GW,null,32);wrap('mug',r+.015,3,[0,2,0],PI,PI*1.15,20);tube([[r-.1,3.2,0],[r+.9,3.2,0],[r+1.15,2.1,0],[r+.8,1,0],[r-.1,.9,0]],.2,GW,24,8);
 const pen=(x,z,tx,tz,L,m,r=.17)=>{bar([x,.6,z],[x+tx,L,z+tz],r,m,10)};pen(.3,0,.9,-.8,7.4,gl('#22a3c6'),.3);pen(-.4,.4,-.8,.3,6.6,KG);pen(-.2,-.5,-.3,-.7,6.9,gl('#c5262c'));pen(.6,.6,.6,.7,6.2,gl('#e7e5de'));pen(-.7,-.1,-1,-.2,6.3,ST,.1);pen(.1,.8,.1,.9,5.8,gl('#2b7a3a'));pen(.7,-.3,.9,.1,6.1,K2)});
G([76.2,0,16.8],[0,9,0],()=>{rb(5,2,3.8,.05,[0,1,0],mt('#d9cfae'));rb(5.2,.5,4,.05,[0,2.2,0],WH);rb(3.6,.4,3,.05,[-.3,2.66,0],mt('#efe6c8'),[0,12,0]);b.surface((u,v)=>[2.2+.35*sin(u*3),2.4+v*3.4,-1.6+u*3.4+.4*v],PAP,8,8)});
G([77.6,0,27.4],[0,-18,0],()=>{rb(2.6,2,2.2,.04,[0,1,0],WH);rb(2,1.3,2.6,.04,[-1.2,.65,2.8],WH,[0,30,0]);b.surface((u,v)=>[-1.3+u*2.6,2+sin(v*1.4)*1.1,-1.1-v*.9],PAP,4,6);lab('wr',2.2,1.5,[0,1,1.12])});
tube([[71,.12,30],[72.6,.5,28.6],[74.2,.15,30.4],[72.4,.15,32.2],[70.6,.15,31],[73,1.2,30.4],[75.4,1.8,34]],.07,KG,40,5);rb(2.4,.2,.35,.06,[72.8,.14,33],GW,[0,-50,0]);
// crumbs, filings and scraps of clear tape on the cover
for(let i=0;i<120;i++){const x=R(27,W-2),z=R(14,D-.5);box(R(.05,.22),.025,R(.04,.14),[x,.06,z],[WH,mt('#e8d9bf'),SV,mt('#c94a44')][i%4],[0,R(0,180),0])}
});

// turn the colour tags into shared materials with vertex colours
b.g.traverse(e=>{if(!e.isMesh||!e.material.k)return;const{k,c}=e.material,n=e.geometry.attributes.position.count,a=new Float32Array(n*3);const f=e.userData.shade,q=e.geometry.attributes.position;for(let i=0;i<n;i++){const k=f?f(q.getX(i),q.getY(i),q.getZ(i)):1;a[i*3]=c.r*k;a[i*3+1]=c.g*k;a[i*3+2]=c.b*k}if(e.geometry.attributes.color)e.geometry=e.geometry.clone();e.geometry.setAttribute('color',new THREE.BufferAttribute(a,3));e.material=base[k]});
return b.g}
