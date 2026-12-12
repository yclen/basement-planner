// Things on the west ledge: folding lantern, paper towel, cup, page-a-day calendar, two water bottles, jar, speaker.
import {noise,pixelTex,rng as seeded} from '../kit.js';
const D=Math.PI/180;
let plastic;
/** Height map of crushed plastic, wrapping round the bottle. Left half: badly crumpled. Right half: a few soft dents. */
function crumple(){const halves=[[25,22,1,4],[11,12,.6,8]].map(([nx,ny,k,s])=>{const r=seeded(s),P=[];for(let j=0;j<ny;j++)for(let i=0;i<nx;i++)P.push([i+r(.05,.95),j+r(.05,.95),r(.45,1)]);return{nx,ny,k,P}});
 return pixelTex(1024,768,(i,j)=>{const{nx,ny,k,P}=halves[i>>9],v=1-j/768,e=Math.min(1,Math.max(0,(v-.1)/.05))*Math.min(1,Math.max(0,(.535-v)/.05));if(e<=0)return .5;
  const x=(i&511)/512*nx,y=v*ny,X=x|0,Y=y|0;let m=9,h=1;for(let b=Y-1;b<=Y+1;b++)for(let a=X-1;a<=X+1;a++){if(b<0||b>=ny)continue;const q=P[b*nx+(a+nx)%nx],c=q[0]+(a<0?-nx:a>=nx?nx:0),d=Math.hypot(x-c,y-q[1]);if(d<m){m=d;h=q[2]}}
  return .5+e*k*h*(.5-Math.min(1,m))*.9},{inches:1})}
/** Clear plastic whose edges, reflections and crushed facets stay bright while the middle stays see-through. */
function clearPlastic(THREE){if(plastic)return plastic;const m=new THREE.MeshPhysicalMaterial({color:'#dfeadd',roughness:.07,transparent:true,opacity:.07,depthWrite:false,side:THREE.DoubleSide,specularIntensity:1,clearcoat:1,clearcoatRoughness:.05,bumpMap:crumple(),bumpScale:.24});
 // bump height is in real inches, so the facets look the same near and far
 m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_maps>','normal=perturbNormalArb(-vViewPosition,normal,dHdxy_fwd()/max(length(dFdx(vViewPosition)),1e-4),faceDirection);').replace('#include <opaque_fragment>',`
  vec3 eye=normalize(vViewPosition),nn=normalize(normal),up=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz);
  float rim=pow(1.-abs(dot(nn,eye)),2.2);
  float glint=pow(max(dot(nn,normalize(up*.75+eye*.8)),0.),38.)+.7*pow(max(dot(nn,normalize(up*.35+eye*.7+vec3(.55,0.,0.))),0.),60.);
  vec3 sp=outgoingLight-totalDiffuse;float lum=max(sp.r,max(sp.g,sp.b));
  diffuseColor.a=clamp(opacity+rim*.34+lum*.75+glint*.95,0.,.97);
  outgoingLight=totalDiffuse*.8+sp*1.1/max(diffuseColor.a,.12)*.55+vec3(.95,1.,.88)*min(glint,1.)*1.6;
  #include <opaque_fragment>`)};return plastic=m}

export default function(kit,{w,h,d}){
 const {builder,M,mat,TEX,THREE,drawTex,rng}=kit;const b=builder();
 const rb=b.rbox;b.rbox=(w,h,d,r,at,m,rot)=>rb(w,h,d,r,at,m,rot,Math.max(w,h,d)>2?2:1);                // light corners
 b.ring=(q,r,at,m,rot=[90,0,0])=>b.add(new THREE.TorusGeometry(q,r,6,32),m,at,rot);
 // pressed dot pattern of a paper towel
 const quilt=drawTex(256,256,(g)=>{g.fillStyle='#999';g.fillRect(0,0,256,256);for(let j=0;j<16;j++)for(let i=0;i<16;i++){const x=i*16+(j%2)*8+4,y=j*16+8,q=g.createRadialGradient(x,y,0,x,y,6);q.addColorStop(0,'#444');q.addColorStop(1,'#999');g.fillStyle=q;g.fillRect(x-6,y-6,12,12)}});quilt.colorSpace=THREE.NoColorSpace;quilt.wrapS=quilt.wrapT=THREE.RepeatWrapping;quilt.repeat.set(.55,.55);
 const black=mat({color:'#0c0d10',roughness:.36,clearcoat:.25,clearcoatRoughness:.35,envMapIntensity:.6}),matte=mat({color:'#0b0c0e',roughness:.62,envMapIntensity:.6}),
  wire=mat({color:'#b5b3ab',roughness:.25,metalness:1}),white=mat({color:'#f4f4f1',roughness:.6}),
  paper=mat({color:'#efeee8',roughness:.97,side:THREE.DoubleSide,bumpMap:quilt,bumpScale:1.6}),clear=clearPlastic(THREE);
 // one picture atlas shared by every label
 const A=1024,atlas=drawTex(A,A,(g)=>{const r=rng(9);g.clearRect(0,0,A,A);
  const scrib=(x,y,w,h,c,n=1)=>{g.strokeStyle=c;g.lineWidth=Math.max(1.5,h*.16);for(let k=0;k<n;k++){const Y=y+k*h*1.6;g.beginPath();for(let q=0;q<=w*(k===n-1?.7:1);q+=h*.28)g.lineTo(x+q,Y+r(0,h));g.stroke()}};
  // calendar page 0..560 x 0..540
  g.fillStyle='#eeeeec';g.fillRect(0,0,560,540);g.strokeStyle='#4c4c50';g.lineWidth=3;g.strokeRect(28,42,312,420);
  g.fillStyle='#8d8e92';g.fillRect(140,92,170,128);g.fillStyle='#6a6b70';g.fillRect(150,100,46,112);g.fillRect(224,104,74,100);g.fillStyle='#2f3033';g.fillRect(202,90,14,122);
  g.strokeStyle='#55565b';g.lineWidth=1.5;for(let i=0;i<26;i++){g.beginPath();g.moveTo(142+i*6.6,94);g.lineTo(139+i*6.6,218);g.stroke()}
  scrib(52,232,66,10,'#46474b',2);scrib(130,240,190,9,'#46474b',1);
  g.strokeStyle='#222327';g.lineWidth=4;g.strokeRect(84,278,190,98);g.fillStyle='#3a3b40';g.fillRect(78,272,13,112);g.fillRect(268,272,14,122);
  g.lineWidth=3.5;g.beginPath();g.ellipse(140,328,24,30,0,0,7);g.moveTo(116,362);g.quadraticCurveTo(140,340,168,370);g.moveTo(96,300);g.lineTo(118,318);g.moveTo(164,318);g.lineTo(190,296);g.stroke();
  g.beginPath();g.moveTo(122,310);g.quadraticCurveTo(128,290,141,300);g.quadraticCurveTo(156,288,160,312);g.moveTo(126,326);g.lineTo(138,330);g.lineTo(131,338);g.moveTo(146,345);g.lineTo(156,340);for(let i=0;i<12;i++){g.moveTo(120+i*4,356);g.lineTo(114+i*5,374)}g.stroke();
  g.fillStyle='#17181a';g.beginPath();g.ellipse(214,324,21,27,.1,0,7);g.fill();g.fillStyle='#9b9ca0';g.beginPath();g.ellipse(220,316,6,8,0,0,7);g.fill();
  g.strokeStyle='#4b4c50';g.beginPath();g.moveTo(200,350);g.lineTo(190,376);g.moveTo(228,350);g.lineTo(238,376);g.moveTo(28,392);g.lineTo(84,384);g.moveTo(282,388);g.lineTo(340,396);g.stroke();
  g.fillStyle='#c9cacc';g.fillRect(286,345,50,60);scrib(150,392,74,8,'#46474b',1);scrib(190,428,56,10,'#46474b',2);
  for(let i=0;i<9;i++){g.fillStyle='#55565b';g.fillRect(376+i*17,i%3?58:50,12,i%3?22:30);if(i<7){g.fillStyle='#8a8b90';g.fillRect(392+i*17,100,12,11)}};g.fillStyle='#242528';g.font='300 104px Arial';g.fillText('7',420,222);scrib(380,258,96,11,'#46474b',1);
  // lantern mark: 600..760 x 0..200
  g.fillStyle='#8d8f93';g.beginPath();g.moveTo(680,8);g.lineTo(752,82);g.lineTo(680,156);g.lineTo(608,82);g.fill();g.strokeStyle='#4a4c50';g.lineWidth=5;g.beginPath();g.moveTo(680,28);g.lineTo(732,82);g.lineTo(680,136);g.lineTo(628,82);g.closePath();g.moveTo(654,82);g.lineTo(680,56);g.lineTo(706,82);g.moveTo(654,98);g.lineTo(680,72);g.lineTo(706,98);g.stroke();
  for(let i=0;i<11;i++){g.fillStyle='#777a7e';g.fillRect(602+i*14.4,174,i%3?10:7,18)}
  // speaker badge 800..1000 x 0..140
  g.fillStyle='#c6c7c8';g.beginPath();g.roundRect(800,0,200,140,14);g.fill();g.strokeStyle='#8d8f92';g.lineWidth=6;g.stroke();g.fillStyle='#6e7073';g.fillRect(832,36,26,68);g.fillRect(826,88,30,16);g.fillRect(880,36,16,68);g.fillRect(880,36,42,14);g.fillRect(880,64,42,12);g.fillRect(880,90,42,14);g.fillRect(912,40,12,60);g.fillRect(944,36,16,68);g.fillRect(944,90,36,14);
  // water label 0..1024 x 600..800 (wraps the bottle)
  let q=g.createLinearGradient(0,600,0,800);q.addColorStop(0,'#0c2422');q.addColorStop(.5,'#123431');q.addColorStop(1,'#0a1f1e');g.fillStyle=q;g.fillRect(0,600,A,200);
  for(const [o,W] of [[225,290],[670,330]]){ // dark lake scenery with bright water
   g.fillStyle='#153843';g.beginPath();g.moveTo(o,790);g.lineTo(o+W*.2,680);g.lineTo(o+W*.36,715);g.lineTo(o+W*.62,632);g.lineTo(o+W*.8,690);g.lineTo(o+W,790);g.fill();
   for(let i=0;i<26;i++){const x=o+r(W*.15,W*.85),y=r(665,775);g.fillStyle=['#2f6075','#5b8799','#234c5d','#8fabb2'][i%4];g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+r(8,30),y-r(6,30),x+r(14,44),y-r(-6,10));g.lineTo(x+r(4,20),y+r(3,10));g.fill()}
   g.fillStyle='#081c1a';for(let i=0;i<W/13;i++){const x=o+i*13,H=r(14,52);g.beginPath();g.moveTo(x-4,792);g.lineTo(x+8,792-H);g.lineTo(x+20,792);g.fill()}}
  g.strokeStyle='#dfe3dc';g.lineWidth=5;g.beginPath();g.ellipse(124,700,108,84,0,Math.PI*1.1,Math.PI*1.9);g.moveTo(34,746);g.ellipse(124,700,108,84,0,Math.PI*.82,Math.PI*.18,true);g.stroke();
  g.fillStyle='#eef0ea';g.textAlign='center';g.font='bold 60px Georgia';g.fillText('Poland',124,700,196);g.fillText('Spring',124,756,190);g.textAlign='left';
  // facts panel and bar code
  g.fillStyle='#d9dcc8';g.fillRect(545,622,96,152);g.fillStyle='#222';for(let i=0;i<18;i++)g.fillRect(606+i*1.8,628,r(.6,1.6),140);for(let i=0;i<13;i++)g.fillRect(551,630+i*11,r(22,46),i%4?2.5:5);g.fillStyle='#b5a23a';g.fillRect(648,630,9,130);
  g.fillStyle='#0b201f';g.fillRect(0,600,A,9);g.fillRect(0,791,A,9);
 });
 const decal=mat({map:atlas,roughness:.5,transparent:true,alphaTest:.35,side:THREE.DoubleSide});
 const uvBox=(e,x0,y0,x1,y1)=>{const u=e.geometry.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,(x0+(x1-x0)*u.getX(i))/A,1-(y1+(y0-y1)*u.getY(i))/A);return e};
 /** Part of a cylinder wall; angles in degrees, 0 = front, plus = to the right. */
 const wrap=(r,a0,a1,y0,y1,m,nu=32,R=()=>r)=>b.surface((u,v)=>{const a=(a0+(a1-a0)*u)*D,y=y0+(y1-y0)*v,q=R(a,y);return[q*Math.sin(a),y,q*Math.cos(a)]},m,nu,4);

 // ---- 1. folding camping lantern ----
 b.group([-19.8,0,.1],[0,31,0],()=>{
  const rib=(y)=>[[1.36,y-.075],[1.43,y-.035],[1.43,y+.035],[1.36,y+.075]];
  b.lathe([[0,.02],[1.32,.02],[1.43,.07],[1.46,.16],[1.46,.42],[1.42,.5],[1.36,.54],...rib(.74),...rib(1.06),[1.355,1.2],[1.355,2.45],...rib(2.42),...rib(2.72),[1.36,3.1],[1.36,3.62],[1.41,3.67],[1.41,3.83],[1.3,3.9],[0,3.9]],null,black,null,56);
  // shoulder and eight-sided cap with a sunk top
  b.lathe([[1.4,3.7],[1.47,3.74],[1.47,3.84],[1.37,3.95],[1.2,3.97]],null,black,null,56);
  b.lathe([[1,0],[1,1]],null,black,[0,22.5,0],8).geometry=(()=>{const g=new THREE.LatheGeometry([[1.47,3.9],[1.42,4.38],[1.35,4.44],[1.22,4.43],[1.17,4.36],[0,4.35]].map(q=>new THREE.Vector2(...q)),8).toNonIndexed();g.computeVertexNormals();return g})();
  b.ring(.5,.025,[0,4.36,0],black);b.cyl(.16,.03,[0,4.365,0],black,null,{seg:20});
  for(const deg of [90,-90]){const a=deg*D;b.rbox(.34,.46,.2,.07,[1.27*Math.sin(a),4.33,1.27*Math.cos(a)],black,[0,deg,0])} // two prongs the cap turns by
  for(const [a0,a1] of [[18,118],[198,298]]){const R=1.6,pts=[],P=(a,y,r=R)=>[r*Math.sin(a*D),y,r*Math.cos(a*D)];
   for(const a of [a0,a1])b.group(null,[0,a,0],()=>{b.rbox(.3,.24,.42,.06,[0,3.82,1.5],black);b.cyl(.085,.34,[0,3.8,1.62],matte,[0,0,90],{seg:14})});
   pts.push(P(a0,3.8),P(a0,3.3),P(a0,2.4),P(a0,1.5),P(a0,.98),P(a0+1.5,.86));for(let a=a0+6;a<=a1-5;a+=8)pts.push(P(a,.82,R+.02));pts.push(P(a1-1.5,.86),P(a1,.98),P(a1,1.5),P(a1,2.4),P(a1,3.3),P(a1,3.8));
   b.tube(pts,.036,wire,{seg:80,sides:6})}
  uvBox(wrap(1.37,-47,-18,1.42,2.28,decal),600,0,760,200);
  // small sliding catch and seam on the side
  b.rbox(.16,.5,.06,.02,[-1.355,1.85,.1],matte,[0,-86,0]);
 });

 // ---- 2. crumpled paper towel ----
 /** Sheet through a net of points. `sharp` 0 = flowing, 1 = creased along the net. */
 const sheet=(net,{sharp=.45,amp=.05,seed=0,n=9,torn=0}={})=>{const R=net.length-1,C=net[0].length-1,cr=(p,q,r,s,t)=>.5*(2*q+(r-p)*t+(2*p-5*q+4*r-s)*t*t+(3*q-p-3*r+s)*t*t*t);
  const at=(get,N,t)=>{const x=t*N,i=Math.min(N-1,x|0),f=x-i,A=get(i),B=get(i+1),P=i?get(i-1):A.map((a,k)=>2*a-B[k]),S=i+2<=N?get(i+2):B.map((a,k)=>2*a-A[k]);return A.map((a,k)=>(1-sharp)*cr(P[k],a,B[k],S[k],f)+sharp*(a+(B[k]-a)*f))};
  return b.surface((u,v)=>{const U=torn&&u>.8?u-torn*(u-.8)*5*(.5+.5*Math.sin(v*31+Math.sin(v*17)*2)):u,p=at(i=>at(j=>net[i][j],C,U),R,1-v),X=u*C*38+seed*31,Y=v*R*38+seed*17,k=noise(X,Y)*.6+(.45-Math.sqrt(Math.abs(noise(X*.8+40,Y*.7+X*.3))))*1.25;
   return[p[0]+amp*k*.4,Math.max(p[1]+amp*k*.7,p[2]>2.33?-.6:.015),p[2]+amp*k*1.2]},paper,C*n,R*n,{inches:[4,4]})};
 b.group([-12.9,0,.2],null,()=>{
  // back layer lying on the ledge, small roll at the far left
  sheet([[[-3.1,.7,-1.4],[-1.6,1.2,-1.6],[0,1.1,-1.7],[1.6,1,-1.5],[2.7,.6,-1.2]],[[-3.45,.75,-.5],[-1.7,1.35,-.7],[0,1.5,-.8],[1.7,1.2,-.7],[3,.7,-.5]],[[-3.4,.25,.2],[-1.9,.3,.5],[0,.4,.5],[1.8,.3,.6],[2.9,.15,.5]],[[-2.9,.03,.1],[-1.6,.03,.3],[0,.03,.2],[1.6,.03,.3],[2.6,.03,.1]]],{seed:1,amp:.2});
  // folded left part: one broad panel with a soft crease, standing on the ledge
  sheet([[[-2.6,1.7,-.9],[-1.7,1.85,-.9],[-.8,2.0,-.9],[.3,2.1,-.9]],[[-2.78,1.88,.1],[-1.8,2.02,.25],[-.9,2.2,.28],[.3,2.25,.2]],[[-2.7,1.38,.55],[-1.7,1.42,.95],[-.8,1.55,.95],[.3,1.6,.8]],[[-2.6,.98,.5],[-1.6,1.12,.78],[-.7,1.3,.85],[.3,1.3,.8]],[[-2.5,.55,.75],[-1.5,.6,1.2],[-.6,.7,1.25],[.3,.7,1]],[[-2.35,.04,.55],[-1.4,.03,1],[-.5,.03,1.1],[.3,.03,.9]]],{seed:2,amp:.13,sharp:.5});
  // tall sail: a corner standing up and sweeping down to the right
  sheet([[[.42,3.85,-.35],[.5,3.75,-.35],[.62,3.62,-.35],[.72,3.5,-.38]],[[.3,2.95,-.1],[.8,2.95,.12],[1.25,2.9,.1],[1.6,2.65,-.2]],[[.32,2.3,.2],[1.0,2.15,.6],[1.75,2.05,.5],[2.35,1.75,0]],[[.5,1.85,.45],[1.35,1.45,.95],[2.3,1.2,.9],[3.0,.9,.3]],[[.8,1.2,.4],[1.5,.7,.9],[2.5,.4,1.0],[3.25,.35,.5]],[[1.0,.5,.2],[1.7,.2,.6],[2.4,.04,.8],[2.9,.03,.4]]],{seed:3,amp:.13,sharp:.35});
  // middle ridge
  sheet([[[-.9,1.75,-.4],[-.2,2.3,-.4],[.5,2.45,-.3],[1.3,2.2,-.2]],[[-.8,1.95,.1],[-.1,2.4,.1],[.6,2.5,.3],[1.5,2.15,.35]],[[-.8,1.5,.2],[0,1.9,.3],[.7,2.0,.35],[1.6,1.7,.4]],[[-.75,1.65,.5],[-.1,2.1,.65],[.6,2.2,.75],[1.5,1.8,.7]],[[-.6,1.5,.95],[.1,1.7,1.15],[.9,1.62,1.3],[1.9,1.3,1.15]],[[-.5,1.2,.7],[.2,1.35,.9],[1,1.2,1.0],[1.9,.9,.9]]],{seed:4,amp:.17,sharp:.65});
  // front flap hanging over the lip of the ledge (z 2.3 here), torn perforated edge on the right
  sheet([[[-.9,1.3,.2],[0,1.6,.3],[.5,1.5,.4],[1.2,1.4,.5],[2.0,1.2,.5]],[[-.75,1.42,1.3],[0,1.6,1.45],[.45,1.25,1.5],[1.1,1.28,1.4],[2.05,1.2,1.2]],[[-.68,.9,1.62],[0,.95,1.75],[.6,.85,1.75],[1.2,.8,1.65],[2.2,.65,1.45]],[[-.42,.3,2.24],[.15,.28,2.27],[.75,.25,2.25],[1.45,.22,2.2],[2.4,.2,1.75]],[[-.28,-.46,2.5],[.25,-.4,2.53],[.85,-.3,2.5],[1.6,-.12,2.46],[2.45,.04,2.0]]],{seed:5,amp:.09,sharp:.75,torn:.07});
 });

 // ---- 3. paper cup ----
 b.group([-8.4,0,.35],null,()=>{
  b.lathe([[0,.22],[.86,.22],[.88,.02],[.93,0],[.95,.03],[1.215,3.8],[1.235,3.84],[1.29,3.85],[1.315,3.9],[1.29,3.95],[1.23,3.955],[1.19,3.9],[1.17,3.75],[.92,.3],[0,.28]],null,white,null,64);
  // glued side seam
  b.surface((u,v)=>{const a=(58+u*9)*D,q=.951+.266*v+.008*Math.sin(u*Math.PI);return[q*Math.sin(a),.05+3.72*v,q*Math.cos(a)]},white,5,4);
 });

 // ---- 4. page-a-day calendar on its black easel ----
 b.group([-1,.08,1.05],[-21,0,0],()=>{const W=5.35,H=5.25;
  b.rbox(W,H,.16,.07,[0,H/2,-.2],matte);                                   // back board
  b.rbox(W,.16,.34,.05,[0,H-.08,-.06],black);                              // top rim
  b.rbox(W,.2,.86,.07,[0,.1,.155],black);b.rbox(W,.6,.14,.06,[0,.32,.52],black); // shelf and front lip
  b.rbox(W-.5,.05,.05,.02,[0,.42,.59],matte);
  for(const x of [-1.65,-.6,1.9])b.ball(.045,[x,x<-1?.54:.3,.59],white,[1,1,.6]);
  // page block: many slightly uneven leaves
  const pw=4.8,px=-.24,ph=4.3,r=rng(31),edge=drawTex(64,256,(g,w,h)=>{g.fillStyle='#e9e6da';g.fillRect(0,0,w,h);for(let x=0;x<w;x+=2){g.fillStyle=r()>.5?'#cfcab9':'#f6f4ec';g.fillRect(x,0,1,h)}});
  const leaf=mat({map:edge,roughness:.95});
  const pad=b.add(new THREE.BoxGeometry(pw,ph,.66,24,20,6),leaf,[px,.66+ph/2,.22]),p=pad.geometry.attributes.position;
  // the free bottom edge sags and fans out, the lower right corner lifts
  const bend=(x,y,z)=>{const t=Math.max(0,.5-y/ph),u=x/pw+.5,f=(z+.33)/.66;return[x+f*.05*t-t*t*.03,y-f*t*t*.2*Math.sin(Math.PI*Math.min(1,u*1.05)),z+f*t*t*(.06+.2*Math.max(0,u-.75)*4)]};
  for(let i=0;i<p.count;i++)p.setXYZ(i,...bend(p.getX(i),p.getY(i),p.getZ(i)));pad.geometry.computeVertexNormals();
  const page=(dz,k,tilt)=>b.surface((u,v)=>{const q=bend((u-.5)*pw,(v-.5)*ph,.33);const t=1-v;return[px+q[0]+tilt*t,q[1]+.66+ph/2-k*t*t*Math.sin(Math.PI*u)*.1,q[2]+.22+dz+k*t*t*(.1+.18*Math.max(0,u-.7))]},decal,30,24);
  uvBox(page(.02,.6,-.03),2,2,20,20);uvBox(page(.045,1,0),0,0,560,540);
  // glued binding strip and a few torn stubs at the top
  b.rbox(pw-.06,.1,.6,.03,[px,.66+ph+.04,.2],white);
  for(const x of [-.4,.85,1.5]){b.surface((u,v)=>[x+(u-.5)*r(.2,.22)*(1-v*.6),4.98+v*.07,.46+.05*Math.sin(v*3)],paper,2,2)}
 });
 b.group([-1,0,-.95],[14,0,0],()=>{b.rbox(2.6,3.4,.12,.05,[0,1.74,0],matte)}); // fold-out leg
 b.cyl(.08,2.7,[-1,3.42,-.52],matte,[0,0,90],{seg:12});

 // ---- 5. two water bottles ----
 const top=mat({color:'#ffffff',roughness:.12,transparent:true,opacity:.85,depthWrite:false});
 const bottle=(x,z,turn,sq,seed)=>b.group([x,0,z],[0,turn,0],()=>{
  const prof=[[.0,.22],[.35,.2],[.75,.05],[.95,.0],[1.1,.07],[1.2,.25],[1.23,.5],[1.2,.6],[1.23,.72],[1.24,1],[1.195,1.1],[1.235,1.22],[1.235,1.5],[1.18,1.62],[1.2,1.78],[1.15,2.05],[1.1,2.2],[1.13,2.38],[1.08,2.6],[1.1,2.8],[1.1,3.0],[1.15,3.15],[1.2,3.4],[1.25,3.65],[1.27,3.82],[1.235,3.9],[1.235,5.45],[1.27,5.52],[1.26,5.75],[1.2,6.05],[1.07,6.4],[.86,6.75],[.64,7.02],[.5,7.15],[.46,7.25],[.46,7.3]];
  const curve=new THREE.CatmullRomCurve3(prof.map(q=>new THREE.Vector3(...q,0)),false,'catmullrom',.35);
  const lump=(a,y)=>{const base=Math.max(0,1-y/.55);let k=-.1*base*Math.pow(Math.abs(Math.cos(a*2.5)),6);           // five feet
   if(y>.9&&y<3.7){const e=Math.sin((y-.9)/2.8*Math.PI);k+=e*(sq*(.07*Math.sin(a*5+y*3.2)+.05*Math.sin(a*9-y*5)+.17*noise(Math.abs(a-Math.PI)*42+seed*50,y*34))+.018*Math.sin(a*12))}
   if(y>5.7&&y<7)k+=.014*Math.sin(a*10+y*2)*Math.sin((y-5.7)/1.3*Math.PI);return k};
  const body=(s,top,m,nv)=>b.surface((u,v)=>{const p=curve.getPoint(v*top),a=u*Math.PI*2,r=Math.max(0,p.x*s+(p.x>.3?lump(a,p.y):0));return[r*Math.sin(a),p.y,r*Math.cos(a)]},m,54,nv);
  {const u=body(1,1,clear,78).geometry.attributes.uv;for(let i=0;i<u.count;i++)u.setX(i,(u.getX(i)*.996+.002)*.5+(seed-1)*.5)}
  // water, a little lower than the shoulder
  const WL=5.95,water=mat({color:'#a9c79c',roughness:.05,transparent:true,opacity:.2,depthWrite:false});
  b.surface((u,v)=>{let t=v*.82,p=curve.getPoint(t);const a=u*Math.PI*2,y=Math.min(WL,p.y),r=Math.max(0,p.x*.955+(p.x>.3?lump(a,p.y):0));return[r*Math.sin(a),y+.04,r*Math.cos(a)]},water,32,32);
  b.cyl(1.16,.012,[0,WL+.05,0],top,null,{seg:48}); // the water's surface catches the lights
  b.ring(1.17,.018,[0,WL,0],clear);
  uvBox(wrap(1.252,-180,180,3.93,5.45,decal,72),0,600,1024,800);
  // neck ring, ribbed cap and its tamper band
  b.lathe([[.46,7.2],[.6,7.22],[.62,7.26],[.6,7.3],[.46,7.31]],null,clear,null,32);
  const cap=mat({color:'#c9ccc8',roughness:.5}),N=40,s=[];for(let i=0;i<N*2;i++){const a=i/N*Math.PI,r=i%2?.535:.555;s.push([r*Math.cos(a),r*Math.sin(a)])}
  b.extrude(s,.5,[0,7.72,0],cap,[90,0,0],{bevel:.03,seg:1});b.cyl(.55,.12,[0,7.39,0],cap,null,{seg:40});b.cyl(.5,.05,[0,7.97,0],cap,null,{r2:.47,seg:32});
 });
 bottle(7.4,.1,155,1.15,1);bottle(10.95,.15,10,.35,2);

 // ---- 6. small white jar with two dark metal bands ----
 b.group([15.8,0,.3],null,()=>{const band=mat({color:'#77757a',roughness:.3,metalness:.9}),R=1.2;
  b.lathe([[0,.06],[.98,.06],[1.02,0],[1.1,0],[R-.01,.1],[R,.2],[R,.46],[R,2.36],[0,2.36]],null,white,null,64);
  b.lathe([[R-.03,.46],[R+.02,.48],[R+.02,.66],[R-.03,.68]],null,band,null,64);
  b.lathe([[R-.04,2.34],[R+.015,2.36],[R+.02,2.7],[R-.03,2.72]],null,band,null,64);
  b.lathe([[0,2.68],[R-.02,2.69],[R+.015,2.72],[R+.015,2.8],[R-.03,2.87],[R-.14,2.9],[R-.25,2.88],[0,2.87]],null,white,null,64);
  b.surface((u,v)=>{const a=(100+u*6)*D,q=R+.006;return[q*Math.sin(a),.7+1.62*v,q*Math.cos(a)]},paper,3,2); // label overlap
 });

 // ---- 7. tall bluetooth speaker ----
 b.group([20,0,-.1],null,()=>{const turn=[0,24,0],cloth=mat({color:'#0a0b0e',roughness:.9,bumpMap:TEX.weave(),bumpScale:1.5}),rub=matte,H=6.5;
  const e=b.lathe([[.98,.12],[1.12,.2],[1.24,.4],[1.31,.75],[1.34,1.2],[1.34,3.2],[1.33,4.6],[1.3,5.5],[1.22,5.95],[1.12,6.22],[1.02,6.36]],null,cloth,null,60),u=e.geometry.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*15.2,u.getY(i)*12);
  for(const [y,s] of [[0,1],[H,-1]]){ // rubber end rims, sunk bass plates
   b.lathe([[1.0,.1],[1.03,.16],[1.1,.2],[1.09,.1],[1.02,.02],[.94,0],[.88,.04],[.85,.16],[.8,.22],[.7,.2],[.6,.15],[.5,.2],[0,.2]].map(([r,q])=>[r,q*s]),[0,y,0],s>0?rub:black,null,64);
   b.ring(.72,.03,[0,y+s*.17,0],rub)}
  b.ring(.45,.018,[0,H-.19,0],wire);
  b.group(null,turn,()=>{
  // rubber spine with feet, low on the front; buttons at the back
  b.surface((u,v)=>{const y=.42+v*5.1,W=(.46*(1-v)**1.6+.17)*(v>.93?Math.sqrt(Math.max(0,1-((v-.93)/.07)**2)):1),a=.16+(u-.5)*2*W/1.34,r=1.358+(y<1.2?-.11*((1.2-y)/.8)**2:0)-.02*Math.abs(u-.5)**3*8+.012*(v-1);return[r*Math.sin(a),y,r*Math.cos(a)]},rub,14,30);
  b.group(null,[0,170,0],()=>{b.rbox(.62,4.6,.1,.05,[0,3.2,1.31],rub);for(let i=0;i<4;i++){b.cyl(.15,.03,[0,2+i*.8,1.37],black,[90,0,0],{seg:24});b.ring(.15,.012,[0,2+i*.8,1.38],matte,[0,0,0])}});
  uvBox(wrap(1.385,-1,27,.72,1.18,decal,12),795,-5,1005,145);
  });
  // wrist cord lying on the ledge
  b.tube([[-.75,.2,.95],[-.98,.12,1.2],[-1.2,.1,1.35],[-1.5,.2,1.2],[-1.85,.12,1.0],[-2.4,.06,.95],[-2.75,.06,.8],[-2.6,.06,.55],[-2,.06,.65],[-1.5,.08,.9],[-1.1,.09,1.15]],.055,matte,{seg:80,sides:6});
  b.rbox(.42,.17,.22,.07,[-1.12,.13,1.28],matte,[0,28,0]);
 });
 return b.g}
