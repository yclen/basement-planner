// CAP Strength bench. Long axis = x: backrest and rear foot at -x, seat, post and leg rollers at +x.
export default function(kit,{w,h,d}){
 const{builder,M,mat,TEX,THREE,drawTex,pixelTex,noise,rng,inchUV,toCreasedNormals}=kit,b=builder(),PI=Math.PI,DS=THREE.DoubleSide;
 const ring=(R,r,at,m,rot)=>b.add(new THREE.TorusGeometry(R,r,8,32),m,at,rot);
 // ---------- materials ----------
 const steel=M.painted('#595d62',.34),bright=M.metal('#c9ccd0',.28),dark=M.plastic('#141517',.6),hole=dark;
 const black=mat({color:'#1b1d1f',roughness:.5,bumpMap:TEX.weave(),bumpScale:.5,side:DS});
 const purple=mat({color:'#5642ac',roughness:.62,bumpMap:TEX.grain(),bumpScale:.25});
 const castTex=pixelTex(512,512,(x,y)=>{const a=noise(x*.5,y*.5),st=noise(x*.8+30,y*4.5),f=noise(x*7,y*6+90),g=.68+.1*a+.07*f+.05*st;let k=Math.max(0,Math.min(1,(st*.6+a*.5+f*.35-.27)*3.4))*.8;const pit=f>.6?.6:0;k=Math.max(k,pit);
  return[250*g*(1-k)+84*k,250*g*(1-k)+66*k,248*g*(1-k)+50*k]},{inches:7.3,color:true});
 const worn=mat({color:'#8f8e89',roughness:.4,metalness:.6,bumpMap:TEX.grain(),bumpScale:.4});
 const iron=mat({map:castTex,color:'#b4b5b4',vertexColors:true,roughness:.38,metalness:.7,bumpMap:TEX.pebble(),bumpScale:.4});

 // ---------- pad tops: one picture for both pads, laid out in inches (x -26..20, z -6.25..6.25) ----------
 const X0=-26,XW=46,ZW=12.5,PX=64,px=x=>(x-X0)*PX,pz=z=>(z+ZW/2)*PX;
 const lens=s=>{const a=[];for(let i=0;i<=40;i++){const t=i/40,x=-6.1-11.6*t;a.push([x,s*(5.75-3.0*Math.pow(Math.sin(PI*Math.pow(t,.92)),.8))])}return a};
 const topTex=drawTex(XW*PX,ZW*PX,(c,W,H)=>{const r=rng(31);
  c.fillStyle='#40201a';c.fillRect(0,0,W,H);
  for(let i=0;i<420;i++){const x=r(0,W),y=r(0,H),R=r(30,170),g=c.createRadialGradient(x,y,0,x,y,R),k=r()<.5?'44,20,16':'94,50,38';g.addColorStop(0,`rgba(${k},${r(.04,.13)})`);g.addColorStop(1,`rgba(${k},0)`);c.fillStyle=g;c.fillRect(x-R,y-R,2*R,2*R)}
  c.lineCap='round';for(let i=0;i<9000;i++){const x=r(0,W),y=r(0,H),L=r(6,34),a=r(-.35,.35);c.strokeStyle=r()<.6?`rgba(30,14,11,${r(.08,.24)})`:`rgba(120,70,54,${r(.05,.16)})`;c.lineWidth=r(1,3);c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.sin(a)*L,y+Math.cos(a)*L);c.stroke()}
  for(const s of[-1,1]){const L=lens(s),path=()=>{c.beginPath();L.forEach((p,i)=>c[i?'lineTo':'moveTo'](px(p[0]),pz(p[1])))};
   path();c.lineTo(px(-17.7),pz(s*7));c.lineTo(px(-6.1),pz(s*7));c.closePath();c.fillStyle='#1c1f20';c.fill();
   c.save();c.clip();for(let i=0;i<5000;i++){c.fillStyle=r()<.5?'rgba(70,76,76,.28)':'rgba(0,0,0,.35)';c.fillRect(px(r(-18,-6)),pz(s*r(2.2,6.2)),3,2)}c.restore();
   path();c.strokeStyle='rgba(20,9,8,.75)';c.lineWidth=7;c.stroke();path();c.strokeStyle='rgba(150,98,82,.5)';c.lineWidth=2;c.save();c.translate(0,-s*7);c.stroke();c.restore()}
  // printed badge, read from the foot end looking toward the head
  c.save();c.translate(px(-19.0),pz(-.45));c.rotate(-PI/2);c.strokeStyle=c.fillStyle='#cdb28e';const u=PX;
  c.lineWidth=.1*u;c.beginPath();c.arc(0,0,2.75*u,0,7);c.stroke();c.lineWidth=.055*u;c.beginPath();c.arc(0,0,2.55*u,0,7);c.stroke();
  c.fillStyle='#40201a';c.fillRect(-2.46*u,-.82*u,4.92*u,1.95*u);c.fillStyle='#cdb28e';
  c.lineWidth=.07*u;for(const[y,q]of[[-.86,2.6],[.34,2.7]]){c.beginPath();c.moveTo(-q*u,y*u);c.lineTo(q*u,y*u);c.stroke()}
  c.lineJoin='miter';c.lineCap='butt';c.lineWidth=.2*u;const ln=a=>{c.beginPath();a.forEach((p,i)=>c[i?'lineTo':'moveTo'](p[0]*u,p[1]*u));c.stroke()};
  ln([[-.78,-.6],[-2.0,-.6],[-2.22,-.4],[-2.22,-.04],[-2.0,.14],[-.8,.14]]);ln([[-.78,.22],[.05,-.6],[.86,.22]]);ln([[1.02,.22],[1.02,-.6],[2.1,-.6],[2.26,-.46],[2.26,-.24],[2.1,-.1],[1.1,-.1]]);
  c.font=`italic 800 ${.66*u}px Arial`;c.textAlign='center';c.textBaseline='middle';c.save();c.scale(1.02,1);c.fillText('STRENGTH',0,.76*u,4.5*u);c.restore();c.font=`700 ${.26*u}px Arial`;c.fillText('TM',2.5*u,2.55*u);
  c.strokeStyle='rgba(76,42,35,.55)';for(let i=0;i<22;i++){c.lineWidth=r(1,3);const x=r(-2.7,2.7)*u,y=r(-2.7,2.7)*u;c.beginPath();c.moveTo(x,y);c.lineTo(x+r(-16,16),y+r(-30,30));c.stroke()}
  c.restore();
  // scuffs, nicks and dust
  for(let i=0;i<420;i++){const x=r(0,W),y=r(0,H),L=r(2,r()<.12?46:12),a=r(0,6.3);c.strokeStyle=`rgba(${r()<.7?'226,202,190':'40,16,12'},${r(.2,.7)})`;c.lineWidth=r(.8,r()<.1?4:2.2);c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+Math.cos(a)*L*.5+r(-4,4),y+Math.sin(a)*L*.5+r(-4,4),x+Math.cos(a)*L,y+Math.sin(a)*L);c.stroke()}
  for(let i=0;i<60;i++){c.fillStyle=`rgba(232,214,204,${r(.3,.75)})`;const x=r(0,W),y=r(0,H);c.beginPath();c.ellipse(x,y,r(1,4),r(1,3),r(0,3),0,7);c.fill()}
 });
 const grainB=TEX.pebble().clone();grainB.repeat.set(XW/9,ZW/9);const vinyl=mat({map:topTex,roughness:.5,clearcoat:.22,clearcoatRoughness:.25,bumpMap:grainB,bumpScale:.16,side:DS});

 const V2=(x,y)=>new THREE.Vector2(x,y);
 /** Upholstered pad from half an outline [x,halfwidth]; top at y=top. */
 function pad(half,top,thick,seam){
  const pts=[...half.map(p=>V2(...p)),...half.slice(1,-1).reverse().map(p=>V2(p[0],-p[1]))],cv=new THREE.CatmullRomCurve3(pts.map(p=>new THREE.Vector3(p.x,0,p.y)),true,'centripetal'),N=140,P=cv.getSpacedPoints(N);
  let cx=0;P.forEach(p=>cx+=p.x/(N+1));const nrm=P.map((p,i)=>{const a=P[(i+N-1)%N],q=P[(i+1)%N],t=q.clone().sub(a).normalize(),n=new THREE.Vector3(t.z,0,-t.x);if(n.x*(cx-p.x)+n.z*(-p.z)<0&&Math.abs(p.z)>3)n.negate();return n});
  // keep all normals on the inward side of a consistent winding
  const s0=Math.sign(P.reduce((s,p,i)=>{const q=P[(i+1)%N];return s+p.x*q.z-q.x*p.z},0));P.forEach((p,i)=>{const a=P[(i+N-1)%N],q=P[(i+1)%N],t=q.clone().sub(a).normalize();nrm[i].set(-t.z*s0,0,t.x*s0)});
  const at=(i,inset)=>{const p=P[i%N],n=nrm[i%N];return[p.x+n.x*inset,p.z+n.z*inset]};
  const bulge=(x,z)=>.05*noise(x*5+9,z*5)+.02*noise(x*17,z*17);
  const rim=[[1.5,.0],[1.15,-.02],[.85,-.06],[.6,-.13],[.38,-.25],[.2,-.42],[.07,-.63],[0,-.9]];
  const grid=(rows,m,uvTop)=>{const R=rows.length-1,e=b.surface((u,v)=>{const j=Math.round(v*R),i=Math.round(u*N);return rows[j](i)},m,N,R);if(uvTop){const p=e.geometry.attributes.position,t=e.geometry.attributes.uv;for(let i=0;i<p.count;i++)t.setXY(i,(p.getX(i)-X0)/XW,1-(p.getZ(i)+ZW/2)/ZW)}else{const t=e.geometry.attributes.uv,L=cv.getLength();for(let i=0;i<t.count;i++)t.setXY(i,t.getX(i)*L,t.getY(i)*3)}
   // close the normal seam
   const n=e.geometry.attributes.normal;for(let j=0;j<=R;j++){const a=j*(N+1),q=a+N,v=new THREE.Vector3(n.getX(a)+n.getX(q),n.getY(a)+n.getY(q),n.getZ(a)+n.getZ(q)).normalize();n.setXYZ(a,v.x,v.y,v.z);n.setXYZ(q,v.x,v.y,v.z)}return e};
  const inner=(s,y,ins)=>i=>{const[x,z]=at(i,ins),X=cx+(x-cx)*s,Z=z*s;return[X,y===null?top+.16*(1-s*s)+bulge(X,Z)*Math.min(1,(1.001-s)*5+.3):y,Z]};
  grid([...[.002,.12,.25,.38,.5,.62,.73,.83,.92].map(s=>inner(s,null,1.5)),...rim.map(([k,y])=>i=>{const[x,z]=at(i,k);return[x,top+y+bulge(x,z)*.3*Math.min(1,k),z]})],vinyl,true);
  const side=[[0,-.9],[-.05,-1.15],[-.05,-1.5],[0,-thick+.35],[.1,-thick+.12],[.35,-thick]];
  grid([...side.map(([k,y])=>i=>{const[x,z]=at(i,k);const pk=y<-1.4?.025*Math.sin(i*.9)*Math.sin(i*.23):0;return[x+pk*nrm[i%N].x,top+y,z+pk*nrm[i%N].z]}),inner(.6,top-thick,.35),inner(.002,top-thick,.35)],black,false);
  b.tube(P.slice(0,N).map((p,i)=>{const[x,z]=at(i,-.02);return[x,top-.9,z]}),.07,black,{seg:N*2,sides:6,closed:true});
 }
 // ---------- dumbbells (lie along local z, resting on a flat side) ----------
 /** shade: optional, colours vertices; darker towards the cast edges. */
 const hexLoft=(rings,cr,m,crease,shade)=>{const K=4,F=shade?[.07,.2,.5,.8,.93]:[],out=(a,cr)=>{const R=a/Math.cos(PI/6),o=[],P=(t,q)=>{const d0=R-cr/Math.cos(PI/6);return[Math.cos(t)*d0+Math.cos(q)*cr,Math.sin(t)*d0+Math.sin(q)*cr]};
   for(let i=0;i<6;i++){const t=i*PI/3;for(let k=0;k<=K;k++)o.push([...P(t,t-PI/6+k/K*PI/3),1]);const A=o[o.length-1],B=P(t+PI/3,t+PI/6);for(const f of F)o.push([A[0]+(B[0]-A[0])*f,A[1]+(B[1]-A[1])*f,f<.1||f>.9?.35:0])}return o};
  const L=rings.map(([z,a,e=0])=>out(a,Math.min(cr,a*.7)).map(p=>[p[0],p[1],z,Math.max(p[2],e)])),n=L[0].length,v=[],col=[],put=p=>{v.push(p[0],p[1],p[2]);if(shade){const c=shade(p);col.push(c,c*(.99-.03*p[3]),c*(.97-.08*p[3]))}},tri=(a,b,c)=>{put(a);put(b);put(c)};
  for(let j=0;j<L.length-1;j++)for(let i=0;i<n;i++){const q=(i+1)%n,A=L[j][i],B=L[j][q],C=L[j+1][q],D=L[j+1][i];tri(A,B,C);tri(A,C,D)}
  for(const[j,s]of[[0,1],[L.length-1,0]]){const z=L[j][0][2],o=[0,0,z,0],mid=L[j].map(p=>[p[0]*.82,p[1]*.82,z,0]);for(let i=0;i<n;i++){const q=(i+1)%n,A=L[j][i],B=L[j][q],a=mid[i],c=mid[q];if(s){tri(o,c,a);tri(a,c,B);tri(a,B,A)}else{tri(o,a,c);tri(a,A,B);tri(a,B,c)}}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(v),3));if(shade)g.setAttribute('color',new THREE.BufferAttribute(new Float32Array(col),3));g.computeVertexNormals();return b.add(inchUV(toCreasedNormals(g,crease)),m)};
 const tone=(e,c=.9)=>{e.geometry.setAttribute('color',new THREE.BufferAttribute(new Float32Array(e.geometry.attributes.position.count*3).fill(c),3));return e};
 const cast=p=>Math.max(.3,1-.5*p[3]*(.75+.5*noise(p[0]*19+p[2]*31,p[1]*23))+.16*noise(p[0]*11+5,p[1]*13+p[2]*17));
 // raised "15": the digits stand with their tops toward the handle
 const R5=[[.3,.4],[.02,.4],[-.02,.06]];for(let i=0;i<=12;i++){const t=2.35-i/12*4.75;R5.push([.12+.24*Math.cos(t),-.15+.25*Math.sin(t)])}
 const stroke=(pts,w,closed)=>{const t=b.tube(pts.map(p=>[p[0],p[1],0]),w,worn,{seg:pts.length*3,sides:5,closed,tension:.15});t.scale.z=.8;return t};
 const FR=[];for(const[sx,sy,a]of[[1,1,0],[-1,1,90],[-1,-1,180],[1,-1,270]])for(const q of[0,30,60,90]){const t=(a+q)*PI/180;FR.push([sx*.62+.16*Math.cos(t),sy*.5+.16*Math.sin(t)])}
 function iron15(at,yaw,roll){b.group(at,[0,yaw,0],()=>{b.group(null,[0,0,roll*60],()=>{const A=1.82;
  for(const s of[-1,1])b.group(null,[0,s<0?180:0,0],()=>{
   hexLoft([[2.24,A-.5,.3],[2.3,A-.42,.5],[2.66,A-.05,.6],[2.71,A,.9],[2.86,A,.25],[3.3,A],[4.2,A],[4.48,A,.25],[4.6,A,.9],[4.66,A-.03,.6],[4.99,A-.36,.5],[5.06,A-.46,.6]],.07,iron,.3,cast);
   tone(b.lathe([[1.02,2.2],[.82,2.12],[.7,2.0],[.62,1.86]],null,iron,[90,0,0],32),.75);
   // raised frame and "15" on two opposite flats
   for(const q of s>0?[30,210]:[150,330])b.group(null,[0,0,q-90],()=>b.group([0,A+.004,3.66],[-90,0,0],()=>{b.plane(1.8,1.6,[0,0,.012],grime);
    stroke(FR,.045,true);stroke([[-.34,.4],[-.34,-.4]],.085);stroke(R5,.075)}))});
  {const e=b.lathe([[.6,-2.35],[.6,-1.7],[.63,-1],[.65,0],[.63,1],[.6,1.7],[.6,2.35]],null,iron,[90,0,0],28),t=e.geometry.attributes.uv;tone(e);for(let i=0;i<t.count;i++)t.setXY(i,t.getX(i)*3.65,t.getY(i)*4.7)}})})}
const grime=M.decal(drawTex(288,256,(c,W,H)=>{const r=rng(9),S=160;c.translate(W/2,H/2);c.scale(S,-S);c.lineJoin=c.lineCap='round';const go=(p,w,a,z)=>{c.strokeStyle=`rgba(34,29,24,${a})`;c.lineWidth=w;c.beginPath();p.forEach((q,i)=>c[i?'lineTo':'moveTo'](q[0],q[1]));if(z)c.closePath();c.stroke()};
  go(FR,.17,.55,1);for(const p of[[[-.34,.4],[-.34,-.4]],R5]){go(p,.32,.4);go(p,.25,.5)}
  c.setTransform(1,0,0,1,0,0);for(let i=0;i<420;i++){c.fillStyle=`rgba(52,42,32,${r(.08,.35)})`;c.fillRect(r(14,W-18),r(14,H-18),r(1,5),r(1,4))}}),.8);
 const label8=M.decal(drawTex(256,256,(c,W)=>{c.translate(W/2,W/2);c.fillStyle='rgba(240,238,250,.92)';c.textAlign='center';c.textBaseline='middle';c.font='900 74px Arial';c.fillText('8',0,2);c.font='800 30px Arial';
  const arc=(s,m,R,st)=>{[...s].forEach((ch,i)=>{c.save();c.rotate(m+(i-(s.length-1)/2)*st);c.translate(0,-R);c.fillText(ch,0,0);c.restore()})};arc('CAP BARBELL',-.1,96,.27);c.fillText('LBS',0,88);
  const r=rng(4);for(let i=0;i<140;i++)c.clearRect(r(-128,128),r(-128,128),r(1,4),r(1,3))}),.6);
 function soft8(at,rot,spin){b.group(at,rot,()=>{const A=1.43;for(const s of[-1,1])b.group(null,[0,s<0?180:0,0],()=>{
   hexLoft([[1.22,.62],[1.25,.85],[1.32,1.06],[1.45,1.25],[1.62,1.37],[1.82,A],[2.95,A],[3.12,A-.03],[3.27,A-.11],[3.37,A-.23],[3.42,A-.4]],.34,purple,.62);
   b.plane(2.15,2.15,[0,0,3.435],label8,[0,0,spin+(s<0?70:0)])});
  b.lathe([[.95,-1.4],[.72,-1.2],[.64,-1.0],[.61,-.6],[.61,.6],[.64,1.0],[.72,1.2],[.95,1.4]],null,purple,[90,0,0],28)})}

 // ---------- fasteners ----------
 /** Hex bolt head facing +z or -z (s) at a point. */
 const bolt=(x,y,z,s=1,r=.3)=>{b.cyl(r*1.35,.07,[x,y,z+s*.035],bright,[90,0,0],{seg:20});b.cyl(r,.24,[x,y,z+s*.18],bright,[90,0,0],{seg:6});b.cyl(r*.5,.16,[x,y,z+s*.34],bright,[90,0,0],{seg:12})};
 // ---------- pads ----------
 const TOP=15.2,tilt=-5.6,PIV=[.3,TOP,0];
 pad([[3.55,0],[3.6,3.0],[3.95,4.7],[5.2,5.4],[8,5.2],[11,4.85],[14,4.6],[16.6,3.75],[18.5,2.1],[19.2,0]],TOP,2.15);
 b.group(PIV,[0,0,tilt],()=>b.group([-PIV[0],-TOP,0],null,()=>{
  const half=[[.3,0],[.22,2.8],[-.2,4.5],[-1.5,5.4],[-4,5.35],[-7.4,4.65],[-11.2,4.2],[-15,4.6],[-18.2,5.25],[-20.8,5.1],[-23.1,3.9],[-24.5,2.0],[-24.9,0]];pad(half,TOP,2.2);
  // backrest rail and mounting plates under it
  b.rbox(17.4,1.1,2,.18,[-9.3,TOP-2.84,0],steel);b.rbox(.1,.8,1.6,.04,[-18.03,TOP-2.84,0],dark);
  for(const x of[-3,-16.4]){b.rbox(2,.14,6.4,.05,[x,TOP-2.22,0],steel);for(const z of[-2.6,2.6])b.cyl(.24,.16,[x,TOP-2.36,z],bright,null,{seg:6})}
  soft8([-15.9,TOP+1.5,2.55],[0,106,0],160);soft8([-8.5,TOP+1.5,.95],[0,70,0],25);
 }));
 // ---------- hinge between the pads ----------
 const HX=1.85,HY=13.75;
 b.bar([HX,HY,-4.5],[HX,HY,4.5],.5,steel);for(const s of[-1,1]){b.bar([HX,HY,s*2.1],[HX,HY,s*3.9],.66,steel);b.bar([HX,HY,s*4.45],[HX,HY,s*4.62],.62,bright);b.bar([HX,HY,s*4.6],[HX,HY,s*4.86],.4,bright,{seg:6});ring(.6,.05,[HX,HY,s*2.1],steel,[0,0,0]);
  b.extrude([[-1.6,-1.9],[1.5,-2.4],[2.4,-1.3],[2.2,.2],[.7,.75],[-.7,.75],[-1.9,.0]],.18,[HX,HY-.4,s*1.12],steel,null,{bevel:.04});bolt(HX-.6,HY-1.9,s*1.2,s,.26);bolt(HX+1.3,HY-1.9,s*1.2,s,.26)}
 b.rbox(2.3,.2,3.2,.05,[HX+.9,HY-.1,0],steel);b.bar([HX,HY,-1],[HX,HY,1],.72,steel);
 // ---------- seat rail, post, front foot ----------
 b.beam([HX+.6,12.15,0],[20.4,11.35,0],1.6,2,steel,.2);
 for(const x of[6,15.5]){b.rbox(1.6,.14,7,.05,[x,TOP-2.22,0],steel);b.rbox(1.6,1,.14,.04,[x,TOP-2.65,1.02],steel);b.rbox(1.6,1,.14,.04,[x,TOP-2.65,-1.02],steel);for(const z of[-2.9,2.9])b.cyl(.24,.16,[x,TOP-2.36,z],bright,null,{seg:6})}
 b.group([22.3,2.6,0],[0,0,4.5],()=>{const Y=y=>y-2.6; // post leans in a little at the top
  b.rbox(1.9,12.1,2.6,.28,[0,Y(8.5),0],steel,null,4);
  b.add(inchUV(new THREE.CylinderGeometry(.82,.82,2.72,32,1,true)),steel,[0,Y(14.6),0],[90,0,0]);for(const s of[-1,1]){b.cyl(.71,.02,[0,Y(14.6),s*1.3],hole,[90,0,0]);ring(.765,.055,[0,Y(14.6),s*1.36],steel,[0,0,0])}
  for(const s of[-1,1])b.tube([[.8,Y(14.02),s*1.25],[.83,Y(14),s*.5],[.82,Y(14.03),0]],.07,steel,{seg:14,sides:6}); // weld bead
  for(const y of[5.8,9.2])b.cyl(.2,.03,[.955,Y(y),0],hole,[0,0,90],{seg:18});
  for(const y of[5.8,9.2])b.cyl(.2,.03,[-.955,Y(y),0],hole,[0,0,90],{seg:18});
  // clamp plates holding the seat rail, with the star knob on the near side
  for(const s of[-1,1]){b.extrude([[-3.2,-1.2],[-.2,-1.9],[.75,-1.5],[.75,1.3],[-.5,1.9],[-3.2,1.1]],.16,[0,Y(11.3),s*1.39],steel,null,{bevel:.04});bolt(.1,Y(10),s*1.47,s,.3);bolt(-2.3,Y(11.1),s*1.47,s,.26)}
  b.bar([0,Y(12.1),1.4],[0,Y(12.1),2.9],.17,bright,{seg:12});b.lathe(Array.from({length:19},(_,i)=>[i%2?.2:.16,i*.05]),[0,Y(12.1),1.55],bright,[90,0,0],14);
  b.cyl(.42,.5,[0,Y(12.1),2.75],dark,[90,0,0],{seg:20});const st=[];for(let i=0;i<80;i++){const t=i/80*2*PI,R=.86+.2*Math.cos(t*5);st.push([Math.cos(t)*R,Math.sin(t)*R])}b.extrude(st,.62,[0,Y(12.1),3.2],dark,null,{bevel:.12});b.cyl(.3,.03,[0,Y(12.1),3.52],bright,[90,0,0],{seg:16});
  // roller tube across the front face
  const RX=1.42,RY=Y(7.5);b.rbox(.1,1.5,2.62,.04,[.98,RY,0],steel);b.bar([RX,RY,-7.35],[RX,RY,8.3],.5,steel);for(const[z,s]of[[-7.35,-1],[8.3,1]]){ring(.46,.05,[RX,RY,z],bright,[0,0,0]);b.cyl(.42,.04,[RX,RY,z+s*.012],dark,[90,0,0],{seg:20})}
  for(const s of[-1,1])b.tube([[.95,RY+.45*s,-1.25],[1.02,RY+.47*s,0],[.95,RY+.45*s,1.25]],.07,steel,{seg:20,sides:6});
   const PITS=[11,23].map(sd=>{const r=rng(sd);const C=Array.from({length:7},()=>[r(.3,2.4),r(.1,.9)]);return Array.from({length:40},(_,i)=>{const q=C[i%7],f=i<32;return{a:f?q[0]+r(-.2,.2):r(0,6.28),z:f?Math.min(.96,Math.max(.04,q[1]+r(-.09,.09))):r(.05,.95),w:r(.03,.1),l:r(.06,.24),d:r(.06,.16)}})});
  const tears=drawTex(2048,1024,(c,W,H)=>{const r=rng(71);c.fillStyle='#fff';c.fillRect(0,0,W,H);for(let i=0;i<2600;i++){c.fillStyle=r()<.5?'rgba(0,0,0,.1)':'rgba(255,255,255,.5)';c.fillRect(r(0,W),r(0,H),r(2,7),r(2,7))}
   PITS.forEach((l,k)=>l.forEach(p=>{const cx=(k+p.a/(2*PI))*W/2,cy=H*(1-p.z*(k?5.6/6.53:1)),blob=(g,f)=>{c.fillStyle=f;c.beginPath();for(let i=0;i<11;i++){const t=i/11*2*PI,q=g*r(.45,1.4);c.lineTo(cx+Math.cos(t)*q*p.w/10.18*W/2*1.15,cy+Math.sin(t)*q*p.l/6.53*H*1.15)}c.fill()};blob(1.35,'rgba(120,120,120,.6)');blob(.95,'#101010')}))});tears.wrapS=THREE.RepeatWrapping;tears.repeat.set(1/20,1/6.53);
  const foam=mat({map:tears,color:'#232426',roughness:.96,bumpMap:TEX.pebble(),bumpScale:1.6,side:DS,vertexColors:true});
  const roller=(z0,z1,seed)=>{const pits=PITS[seed],L=z1-z0,NU=72,NV=50,dark=[],R=1.62;
   const tint=(g,c)=>g.setAttribute('color',new THREE.BufferAttribute(Float32Array.from({length:g.attributes.position.count*3},(_,i)=>c?c[i/3|0]:.8),3));
   const tube=b.surface((u,v)=>{const t=u*2*PI,z=z0+v*L;let pit=0,q=R+.025*noise(u*256,v*60);const e=Math.min(v,1-v)*L;if(e<.22)q-=.22-Math.sqrt(Math.max(0,.0484-(.22-e)**2));
    for(const p of pits){let da=Math.abs(t-p.a);da=Math.min(da,2*PI-da)*R;const k=(da/p.w)**2+((v-p.z)*L/p.l)**2;if(k<1.5){q-=p.d*(1-k/1.5)**.4;pit=Math.max(pit,1-k/1.5)}}dark.push(1-.8*pit**.5);
    return[RX+Math.cos(t)*q,RY+Math.sin(t)*q,z]},foam,NU,NV,{inches:[10,L]});tint(tube.geometry,dark);if(seed){const t=tube.geometry.attributes.uv;for(let i=0;i<t.count;i++)t.setX(i,t.getX(i)+10)}
   for(const[z,s]of[[z0,-1],[z1,1]]){const f=new THREE.RingGeometry(.49,R-.2,48,1);tint(f);b.add(f,foam,[RX,RY,z],[0,s<0?180:0,0])}};
  roller(1.42,7.95,0);roller(-7.0,-1.4,1);
 });
 b.rbox(2.1,2.5,14.4,.3,[22.45,1.27,0],steel,null,4);
 for(const s of[-1,1]){b.rbox(1.7,2.1,.04,.02,[22.45,1.27,s*7.2],hole);
  b.extrude([[-1.0,-1.1],[1.0,-1.1],[.85,2.9],[-1.15,2.9]],.16,[22.35,2.35,s*1.4],steel,null,{bevel:.04});for(const y of[3.45,4.75])bolt(22.25,y,s*1.48,s,.27)}
 // ---------- rear leg, backrest strut, rear foot ----------
 const A=[-15.6,1.7,0],B=[HX-.1,12.1,0];b.beam(A,B,1.8,1.9,steel,.2);
 const on=t=>[A[0]+(B[0]-A[0])*t,A[1]+(B[1]-A[1])*t],ang=Math.atan2(B[1]-A[1],B[0]-A[0])*180/PI;
 for(const s of[-1,1]){for(const t of[.36,.45,.54,.63]){const q=on(t);b.cyl(.2,.03,[q[0],q[1],s*.955],hole,[90,0,0],{seg:16})}}
 const J=on(.22);for(const s of[-1,1]){b.beam([J[0],J[1],s*1.12],[-4.7,13.1,s*1.12],1.3,.22,steel,.06);bolt(J[0],J[1],s*1.24,s,.3);bolt(-4.8,12.75,s*1.24,s,.26)}
 b.beam([-9.8,6.5,0],[-6.2,11.1,0],1.1,2.1,steel,.1);
 b.group([on(.1)[0],on(.1)[1],0],[0,0,ang],()=>{for(const s of[-1,1]){b.extrude([[-2.4,-1.1],[2.6,-.9],[2.1,.9],[-1.7,1.0]],.16,[0,0,s*1.04],steel,null,{bevel:.04});bolt(.9,0,s*1.12,s,.24);bolt(-.9,0,s*1.12,s,.24)}});
 b.plane(2.1,1.0,[on(.76)[0],on(.76)[1],-.965],M.decal(drawTex(256,122,(c,W,H)=>{const r=rng(6);c.fillStyle='#e8e4d4';c.fillRect(0,0,W,H);c.fillStyle='#e9c02c';c.fillRect(0,0,W,34);c.fillStyle='#222';c.beginPath();c.moveTo(20,30);c.lineTo(34,6);c.lineTo(48,30);c.fill();c.fillRect(62,10,150,14);for(let y=44;y<H-8;y+=10)c.fillRect(10,y,r(130,236),4)})),[0,180,-ang]);
 b.rbox(2.2,1.75,15.2,.34,[-16,1.12,0],steel,null,4);
 for(const s of[-1,1]){b.rbox(2.5,2.06,2.9,.55,[-16,1.06,s*8.2],dark,null,5);for(let i=0;i<9;i++)b.rbox(1.5,.1,.09,.03,[-16,2.1,s*(7.3+i*.2)],dark,null,1);b.rbox(2.42,1.98,.14,.4,[-16,1.08,s*6.85],dark,null,2)}
 // ---------- the 15 lb pair on the seat ----------
 iron15([7.0,TOP+1.93,.3],-3,0);iron15([12.6,TOP+1.92,.1],-8,0);
 return b.g}
