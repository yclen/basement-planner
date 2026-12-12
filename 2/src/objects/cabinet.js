// White melamine shelf used as a table: two teal-lidded totes, a carry box and clutter on top, boxes and black bags below.
// The open side that people see faces -z, as in the first version. Everything follows w, so a wider box spreads it out to real size.
export default function(kit,{w,h,d}){const{builder,M,mat,TEX,THREE,drawTex,rng,noise}=kit,b=builder();
 {const R=b.rbox;b.rbox=(W,H,D,q,at,m,rot,seg)=>R(W,H,D,q,at,m,rot,seg??(Math.max(W,H,D)>7?2:1))}
 const S=Math.sin,C=Math.cos,PI=Math.PI,cl=(v,a,c)=>Math.max(a,Math.min(c,v)),mix=(a,c,t)=>a+(c-a)*t,sm=(a,c,v)=>{v=cl((v-a)/(c-a),0,1);return v*v*(3-2*v)};
 const K=cl(w/40.5,.6,1),T=.85,P=.8,ZB=-d/2+.1,ZF=d/2-4.7,TD=ZF-ZB,ZC=(ZF+ZB)/2,DX=-w/2+w*.71;
 // ---------- printed sheet ----------
 const A=2048,sheet=drawTex(A,A,c=>{const r=rng(31),R=(x,y,W,H,q)=>{c.fillStyle=q;c.fillRect(x,y,W,H)},T=(s,x,y,f,q,al='left')=>{c.font=f;c.fillStyle=q;c.textAlign=al;c.fillText(s,x,y)},
  lines=(x,y,W,n,g,q,t=3)=>{c.fillStyle=q;for(let i=0;i<n;i++){let X=x;const e=x+W*(i===n-1?r(.3,.8):r(.86,1));while(X<e-4){const l=Math.min(r(7,24),e-X);c.fillRect(X,y+i*g,l,t);X+=l+5}}},
  blot=(x,y,q,s,a)=>{const g=c.createRadialGradient(x,y,0,x,y,q);g.addColorStop(0,`rgba(${s},${a})`);g.addColorStop(1,`rgba(${s},0)`);c.fillStyle=g;c.fillRect(x-q,y-q,2*q,2*q)};
  R(0,0,A,A,'#fff');
  // carry box, upper flap 0,0 1000x330
  R(0,0,1000,330,'#f7f8f7');T('Discover a better way',500,66,'600 44px Arial','#4b4672','center');
  ['#54287f','#54287f','#19b277','#35c98b','#18332c'].forEach((q,i)=>{R(345+i*62,92,62,104,q);T('TILLS'[i],376+i*62,172,'700 78px Arial','#fff','center')});
  T('TEST OF INTEGRATED LANGUAGE',500,222,'600 18px Arial','#6d7376','center');R(345,234,312,20,'#49b45e');R(160,236,66,62,'#e2e6e8');c.strokeStyle='#fff';c.lineWidth=7;c.strokeRect(166,242,54,50);T('L',182,284,'600 38px Arial','#8b9296');
  // lower front 0,340 1000x480
  R(0,340,1000,480,'#f6f7f6');['#50479b','#7c2b7e','#3f8a48','#2c3a36','#50479b'].forEach((q,i)=>{const x=70+i*174;R(x,440,158,30,q);lines(x+8,453,120,1,9,'rgba(255,255,255,.7)',5);lines(x,484,152,[11,9,11,10,8][i],13,'#b9bdbd',3)});
  lines(760,748,170,2,24,'#8d9294',15);
  // green side 1010,0 440x820
  let g=c.createLinearGradient(1010,0,1450,820);g.addColorStop(0,'#5f9a35');g.addColorStop(.5,'#477f2b');g.addColorStop(1,'#6fa83f');c.fillStyle=g;c.fillRect(1010,0,440,820);
  c.save();c.beginPath();c.rect(1010,0,440,820);c.clip();for(let i=0;i<120;i++)blot(r(1010,1450),r(150,700),r(14,62),['44,66,34','150,172,120','96,130,70','120,130,110'][i&3],r(.15,.5));c.restore();
  T('TILLS',1230,100,'700 80px Arial','#e8f2dc','center');lines(1060,740,320,3,18,'#dbe8cc',6);
  // black long box 1460,0 260x820 : letters run down the face
  R(1460,0,260,820,'#111214');c.save();c.translate(1560,60);c.rotate(PI/2);T('ASSAULT',0,0,'900 76px Arial','#d7dadb');c.restore();c.save();c.translate(1528,66);c.rotate(PI/2);lines(0,0,330,1,10,'#5d2a20',8);c.restore();c.strokeStyle='#2b2d30';c.lineWidth=5;c.strokeRect(1470,10,240,800);lines(1490,650,190,8,15,'#6c7073',4);
  // red bag with white arcs 1730,0 318x820
  R(1730,0,318,820,'#2a080c');c.save();c.beginPath();c.rect(1730,0,318,820);c.clip();c.strokeStyle='#5a1016';c.lineWidth=60;for(const q of[150,310]){c.beginPath();c.arc(2080,300,q,0,7);c.stroke()}c.restore();
  // navy box end label 0,830 120x700
  R(0,830,120,700,'#dfe4e8');c.save();c.translate(34,860);c.rotate(PI/2);T('bedding',20,-14,'700 62px Arial','#46537a');lines(330,-40,300,4,13,'#8b96a8',5);c.restore();
  // navy face 130,830 480x700
  g=c.createLinearGradient(130,830,610,1530);g.addColorStop(0,'#1f3e69');g.addColorStop(1,'#274f7c');c.fillStyle=g;c.fillRect(130,830,480,700);c.save();c.translate(190,880);c.rotate(PI/2);T('S Y S T E M',0,0,'600 46px Arial','#6d8cb2');c.restore();
  // bright blue face 620,830 700x340, its top 620,1180 700x340
  g=c.createLinearGradient(620,830,1320,1170);g.addColorStop(0,'#1f6294');g.addColorStop(1,'#1b4f70');c.fillStyle=g;c.fillRect(620,830,700,340);lines(660,1120,220,2,16,'#7fa9c4',6);
  g=c.createLinearGradient(620,1180,1320,1520);g.addColorStop(0,'#2f8ad6');g.addColorStop(1,'#3a97e2');c.fillStyle=g;c.fillRect(620,1180,700,340);R(618,1346,704,4,'#2f7fbf');
  // shipping label 1330,830 200x150 ; screen print plate 1330,990 260x70 ; handle hole 1330,1070 260x80
  R(1330,830,200,150,'#e9ebea');for(let i=0;i<9;i++)for(let j=0;j<9;j++)if(r()>.45)R(1425+i*9,850+j*9,9,9,'#26292b');lines(1342,852,70,6,14,'#4d5254',5);lines(1342,948,170,1,9,'#4d5254',12);
  R(1330,990,260,70,'#24506f');lines(1346,1012,228,1,10,'#9ec7e2',24);
  R(1330,1070,260,80,'#3c96d8');c.fillStyle='#a5714b';c.beginPath();c.roundRect(1340,1080,240,60,30);c.fill();c.fillStyle='#6d452b';c.beginPath();c.roundRect(1340,1080,240,18,9);c.fill();
  // notebook page 1600,830 440x330 (ruled, some scribble)
  R(1600,830,440,330,'#eff1f1');for(let y=860;y<1150;y+=16)R(1606,y,428,1.5,'#b7c7d8');c.strokeStyle='#7d879a';c.lineWidth=2;for(let i=0;i<7;i++){c.beginPath();let x=1640,y=873+i*32;c.moveTo(x,y);while(x<1640+r(150,330)){x+=6;c.lineTo(x,y+r(-5,5))}c.stroke()}
  // pale green card 1330,1170 700x350
  R(1330,1170,700,350,'#d3e6bd');for(let i=0;i<40;i++)blot(r(1330,2030),r(1170,1520),r(20,70),i&1?'190,214,160':'226,238,208',r(.2,.45));R(1330,1170,700,10,'#b9cd9d');c.save();c.beginPath();c.rect(1330,1170,700,350);c.clip();c.restore();
  // table top 0,1540 1400x500 : white melamine with dirt, rings and scuffs
  R(0,1540,1400,508,'#eceeee');c.save();c.beginPath();c.rect(0,1540,1400,508);c.clip();
  for(let i=0;i<60;i++){const x=r(0,1400),y=r(1540,2048);blot(x,y,r(40,170),'150,146,138',r(.02,.1))}
  for(const[x,y]of[[150,1690],[235,1840],[330,1760],[720,1900],[800,1720],[110,1960],[520,1960],[1290,1930]])for(let i=0;i<26;i++)blot(x+r(-75,75),y+r(-34,34),r(5,30),'84,74,66',r(.05,.2));
  for(let i=0;i<170;i++){c.strokeStyle=`rgba(96,90,84,${r(.06,.32)})`;c.lineWidth=r(.7,2.4);const x=r(0,1400),y=r(1540,2048),q=r(-.7,.7),l=r(8,80);c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+l*.5,y+q*l*.2,x+l,y+q*l);c.stroke()}
  for(let i=0;i<260;i++){c.fillStyle=`rgba(70,62,55,${r(.15,.6)})`;c.beginPath();c.arc(r(0,1400),r(1540,2048),r(.7,2.6),0,7);c.fill()}c.restore();
  // small bottle and pill labels 1410,1540 4 x 150x300
  ['#e9ebea','#5f9cc9','#e7e9e8','#89b26b'].forEach((q,i)=>{const x=1410+i*158;R(x,1540,150,300,q);R(x,1580,150,50,['#3f7fb5','#f1f3f4','#6b5aa0','#3d6f38'][i]);lines(x+12,1660,125,9,18,i&1?'#e6eef2':'#8a9093',6)});
 });
 const print=mat({map:sheet,roughness:.5,side:THREE.DoubleSide}),topM=mat({map:sheet,roughness:.42,roughnessMap:null});
 const uvTo=(e,[x,y,W,H])=>{const u=e.geometry.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,(x+u.getX(i)*W)/A,1-(y+(1-u.getY(i))*H)/A);return e};
 const lab=(reg,W,H,at,rot,m=print)=>uvTo(b.plane(W,H,at,m,rot),reg);
 const TILL=[0,0,1000,330],TILLB=[0,340,1000,480],GREEN=[1010,0,440,820],ASSA=[1460,0,260,820],RED=[1730,0,318,820],NEND=[0,830,120,700],NAVY=[130,830,480,700],BLU=[620,830,700,340],BLUT=[620,1180,700,340],SHIP=[1330,830,200,150],PLATE=[1330,990,260,70],HOLE=[1330,1070,260,80],PAGE=[1600,830,440,330],PALE=[1330,1170,700,350],TOP=[0,1540,1400,508],SM=i=>[1410+i*158,1540,150,300];
 // ---------- materials ----------
 const white=mat({color:'#eceeec',roughness:.42,roughnessMap:TEX.smudge()}),teal=mat({color:'#0c9fb4',roughness:.4,roughnessMap:TEX.smudge(),bumpMap:TEX.grain(),bumpScale:.15}),
  tub=mat({color:'#b9c3c4',opacity:.72,transparent:true,roughness:.5,side:THREE.DoubleSide,depthWrite:false}),film=mat({color:'#eef4f6',opacity:.22,transparent:true,roughness:.06,side:THREE.DoubleSide,depthWrite:false}),
  poly=mat({color:'#0b0c0f',roughness:.42,clearcoat:.75,clearcoatRoughness:.13,side:THREE.DoubleSide}),misc=mat({color:'#ffffff',vertexColors:true,roughness:.68,side:THREE.DoubleSide});
 // one matte material for every plain coloured thing
 const col=new THREE.Color(),paint=(e,q)=>{col.set(q);const n=e.geometry.attributes.position.count,a=new Float32Array(n*3);for(let i=0;i<n;i++)a.set([col.r,col.g,col.b],i*3);e.geometry.setAttribute('color',new THREE.BufferAttribute(a,3));return e};
 // rounded-rectangle loft: rings of [half width, half depth, corner radius, y]
 const rrect=(hw,hd,r,n=8)=>{const o=[];for(const[sx,sz,a]of[[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]])for(let i=0;i<=n;i++){const t=(a+i/n)*PI/2;o.push([sx*(hw-r)+C(t)*r,sz*(hd-r)+S(t)*r])}o.unshift([hw,0]);o.push([hw,0]);return o};
 const loft=(rings,m,n=8)=>{const L=rings.map(q=>rrect(q[0],q[1],Math.min(q[2],q[0]-.001,q[1]-.001),n)),nu=L[0].length-1,nv=rings.length-1;return b.surface((u,v)=>{const j=Math.round(v*nv),p=L[j][Math.round((1-u)*nu)];return[p[0],rings[j][3],p[1]]},m,nu,nv)};
 // thin plastic: flat plates meeting at sharp creases
 const folds=(seed,n,f0,f1)=>{const r=rng(seed),L=Array.from({length:n},(_,i)=>{const a=r(0,2*PI),c=r(-.85,.85),s=Math.sqrt(1-c*c);return{x:s*C(a),y:c,z:s*S(a),f:mix(f0,f1,i/(n-1)),o:r(0,9),q:r(0,200)}}),tri=t=>Math.abs((t-Math.floor(t))*2-1);
  return(x,y,z)=>{let v=0;for(const l of L){const g=noise((x+z)*5+l.q,(y-z)*5+l.q*2);v+=(tri((x*l.x+y*l.y+z*l.z)*l.f+l.o+g*.55)-.5)/l.f*.5*(.5+g)}return v}};

 b.group([0,0,0],[0,180,0],()=>{
  // ---------- the table ----------
  const TY=h-T/2;
  b.rbox(w,T,TD,.07,[0,TY,ZC],white);{const e=lab(TOP,w-.12,TD-.12,[0,h+.012,ZC],[-90,0,0],topM);e.castShadow=false}
  const SH=3.2;                                             // low bottom board
  for(const x of[-w/2+P/2,DX])b.rbox(P,h-T-.01,TD-.12,.06,[x,(h-T)/2,ZC],white);
  b.rbox(DX-P/2-(-w/2+P),P,TD-.3,.05,[(-w/2+DX+P/2)/2,SH,ZC],white);
  // edge-band seam and cam-lock caps
  const line='#b9bdbb';
  for(const z of[ZB+2.6,ZF-2.6])for(const x of[-w/2+.4,DX])paint(b.cyl(.2,.03,[x,h+.004,z],misc,null,{seg:16}),'#d6d8d5');
  for(const s of[0,1])paint(b.box(w-.2,.025,.01,[0,h-T+.06+s*(T-.12),ZF+.002],misc),line);
  for(const z of[ZB+1,ZF-1])for(const x of[-w/2+P/2,DX])paint(b.cyl(.3,.12,[x,.06,z],misc,null,{seg:12}),'#8d8f8e');

  // ---------- totes ----------
  const tote=(at,yaw,seed,fill)=>b.group(at,[0,yaw,0],()=>{const W=8.5*K,D=5.9*K,H=5.2*K,k=K,R=1.5*k;
   loft([[.02,.02,.01,.05*k],[W-2.4*k,D-2.2*k,R,.05*k],[W-1.75*k,D-1.6*k,R,.1*k],[W-1.42*k,D-1.3*k,R,.32*k],[W-1.25*k,D-1.14*k,R,.75*k],[W-.72*k,D-.62*k,R,H-.5*k],[W-.68*k,D-.58*k,R,H-.42*k],[W-.16*k,D-.12*k,R,H-.36*k],[W-.1*k,D-.06*k,R,H-.3*k],[W-.1*k,D-.06*k,R,H]],tub,9);
   // foggy base ridge and the pour of light on the rim
   loft([[W-.1*k,D-.06*k,R,H-.36*k],[W-.07*k,D-.03*k,R,H-.3*k],[W-.07*k,D-.03*k,R,H-.06*k],[W-.12*k,D-.08*k,R,H]],tub,9);
   loft([[W-2.5*k,D-2.3*k,R,.02],[W-2.5*k,D-2.3*k,R,.16*k],[W-2.7*k,D-2.5*k,R,.2*k]],tub,9);
   // lid: skirt, groove, sloped shoulder, plateau with a sunk panel
   const y=H-.02;loft([[W-.2*k,D-.2*k,R,y],[W,D,R,y],[W+.04*k,D+.04*k,R,y+.05*k],[W+.02*k,D+.02*k,R,y+.46*k],[W-.05*k,D-.05*k,R,y+.52*k],[W-.2*k,D-.2*k,R,y+.53*k],[W-.24*k,D-.24*k,R,y+.58*k],[W-.28*k,D-.28*k,R,y+.8*k],[W-.36*k,D-.36*k,R,y+.86*k],[W-.82*k,D-.8*k,R*.92,y+.9*k],[W-.9*k,D-.88*k,R*.92,y+.96*k],[W-1.14*k,D-1.12*k,R*.85,y+1.62*k],[W-1.24*k,D-1.22*k,R*.85,y+1.72*k],[W-1.75*k,D-1.7*k,R*.75,y+1.73*k],[W-1.83*k,D-1.78*k,R*.75,y+1.68*k],[W-1.95*k,D-1.9*k,R*.7,y+1.52*k],[W-2.1*k,D-2.05*k,R*.7,y+1.5*k],[.02,.02,.01,y+1.5*k]],teal,9);
   // end latches hook under the rim
   for(const s of[-1,1]){b.group([s*(W+.07*k),y,0],[0,s*90,0],()=>{b.rbox(4.6*k,.5*k,.26*k,.1*k,[0,.28*k,.02],teal);b.rbox(4.3*k,1.05*k,.2*k,.09*k,[0,-.34*k,.05*k],teal,[-7,0,0]);b.rbox(4.3*k,.2*k,.34*k,.08*k,[0,-.84*k,.06*k],teal);b.rbox(3*k,.14*k,.12*k,.05*k,[0,-.3*k,.17*k],teal,[-7,0,0])})}
   fill(W,D,H,k)});
  const toteZ=ZC+.1,LY=h+.02;
  const rx=w/2-2.3-8.5*K,lx=-w/2+9.7*K;
  // right tote: pads, folded cloth, jars
  tote([rx,LY,toteZ],-2,1,(W,D,H,k)=>{const r=rng(4);
   paint(b.rbox(10.5*k,.5*k,5*k,.15*k,[.8*k,.95*k,.8*k],misc,[0,4,2]),'#cdb892');paint(b.rbox(10*k,.45*k,4.6*k,.15*k,[.9*k,1.45*k,.8*k],misc,[0,-3,2]),'#d9c9a5');
   paint(b.rbox(6*k,1.5*k,5*k,.5*k,[-.5*k,2.5*k,.6*k],misc,[0,8,-3]),'#53657f');paint(b.rbox(4*k,1.2*k,4*k,.4*k,[3.7*k,2.5*k,.8*k],misc,[0,-12,4]),'#7c8a93');
   paint(b.cyl(1.05*k,2.1*k,[-5*k,2.1*k,2.5*k],misc,[0,0,9],{seg:24}),'#dcdcd0');paint(b.cyl(1*k,.5*k,[-5.2*k,3.4*k,2.5*k],misc,[0,0,9],{seg:24}),'#eeeee8');
   paint(b.rbox(4.5*k,1.1*k,3.2*k,.3*k,[-3.6*k,1*k,-1.6*k],misc,[0,20,0]),'#7a6a58');paint(b.rbox(5*k,1.5*k,3*k,.3*k,[2*k,1.6*k,-2*k],misc,[0,-9,0]),'#39434f');paint(b.rbox(5.5*k,1.1*k,3*k,.4*k,[-1*k,3.7*k,-1*k],misc,[0,14,3]),'#a9b3b8');paint(b.rbox(3.6*k,1*k,4.4*k,.4*k,[4.4*k,3.7*k,.2*k],misc,[4,-8,0]),'#2f5d86');lab(SM(2),1.5*k,2*k,[1.8*k,2.6*k,3.25*k],[-8,0,86])});
  // left tote: bottles, labels, green bag
  tote([lx,LY,toteZ],-19,2,(W,D,H,k)=>{
   const jar=(x,z,r,H2,q,l)=>{paint(b.cyl(r*k,H2*k,[x*k,H2*k/2+.1,z*k],misc,null,{seg:24}),q);if(l!=null){const e=b.surface((u,v)=>{const a=(u-.5)*2.2;return[x*k+S(a)*(r+.03)*k,.1+(.2+v*.62)*H2*k,z*k+C(a)*(r+.03)*k]},print,10,1);uvTo(e,SM(l))}paint(b.cyl(r*.72*k,.5*k,[x*k,H2*k+.3*k,z*k],misc,null,{seg:20}),'#e6e8e6')};
   jar(-4.6,2.4,1.15,3.2,'#6f74a8',2);jar(-1.7,2.7,.95,3.4,'#77a860',3);jar(.7,2.5,1.05,3.1,'#4b5660',0);jar(2.6,2.2,.95,3.2,'#dfe3e2',1);jar(-3.2,-.8,1.2,3.2,'#39424a',0);jar(-.6,-1.6,1.3,3.3,'#8b8f93',1);jar(2.2,-.9,1.1,3.6,'#5c8f57',3);paint(b.rbox(3.2*k,3*k,4.6*k,.4*k,[-5.2*k,1.7*k,-1.6*k],misc,[0,6,0]),'#5a568c');paint(b.rbox(6*k,.5*k,2.4*k,.2*k,[-1*k,4.1*k,.6*k],misc,[3,14,4]),'#c7ccce');
   const f=folds(9,5,.2,.7);const e=b.surface((u,v)=>{const a=u*2*PI,t=v*PI,x=C(a)*S(t),y=C(t),z=S(a)*S(t),g=1+f(x*3,y*3,z*3)*.5;return[(4.7+x*1.9*g)*k,(1.9+y*1.7*g)*k,(.6+z*2.7*g)*k]},misc,30,18);paint(e,'#2f8a52')});
  const LT=LY+(5.2+1.5)*K;                                   // resting height on a lid
  // ---------- carry box on the right tote ----------
  b.group([rx-.35*K,LT,toteZ-.4*K],[0,2.5,0],()=>{const k=K,W=12.6*k,H=11.9*k,D=6*k,y1=H*.585;
   paint(b.box(W,H-.02,D,[0,H/2,0],misc),'#ebecea');lab(TILLB,W,y1,[0,y1/2,D/2+.02]);lab(TILLB,W,y1,[0,y1/2,-D/2-.02],[0,180,0]);
   // fold-over flap, a little proud, rounded lower corners
   const R=.45*k,f=b.surface((u,v)=>{const x=(u-.5)*W,e=Math.max(0,Math.abs(x)-(W/2-R)),lo=y1+R-Math.sqrt(Math.max(0,R*R-e*e));return[x,mix(lo,H+.05,v),D/2+.12+.1*(1-v)+.06*S(v*PI)]},print,60,6);uvTo(f,TILL);
   paint(b.box(W-.3,.1,.05,[0,y1-.03,D/2+.04],misc),'#6d7271');for(const s of[-1,1])paint(b.box(.05,H-y1-R,.11,[s*W/2,(H+y1+R)/2,D/2+.05],misc),'#e4e6e4');
   for(const s of[-1,1])lab(GREEN,D,H,[s*(W/2+.03),H/2,0],[0,s*90,0]);lab(GREEN,W,H-y1,[0,(H+y1)/2,-D/2-.03],[0,180,0]);
   paint(b.rbox(W+.1,.1,D+.14,.04,[0,H+.05,.04],misc),'#35203a');
   // white carry handle lying on top, with its two slots
   paint(b.rbox(4.9*k,.16*k,1*k,.07*k,[-.2*k,H+.2*k,D/2-.75*k],misc,[4,0,0]),'#f2f3f1');paint(b.rbox(3.4*k,.12*k,.24*k,.05*k,[-.2*k,H+.31*k,D/2-.75*k],misc,[4,0,0]),'#dcdfdd');for(const s of[-1,1])paint(b.box(.16*k,.04,1.2*k,[(-.2+s*2.5)*k,H+.12,D/2-.75*k],misc),'#1c1520')});
  // ---------- on the left tote ----------
  b.group([lx,LT,toteZ],[0,-19,0],()=>{const k=K;
   b.group([-2.5*k,0,1.1*k],[0,-9,0],()=>{const W=5.6*k,H=3.5*k,D=8*k; // pale green box with a lid edge
    paint(b.rbox(W,H,D,.06,[0,H/2,0],misc),'#cfe2b8');lab(PALE,W-.1,H-.1,[0,H/2,D/2+.02]);for(const s of[-1,1])lab(PALE,D-.1,H-.1,[s*(W/2+.02),H/2,0],[0,s*90,0]);
    paint(b.rbox(W+.35*k,.16*k,D+.35*k,.05,[0,H+.05*k,0],misc),'#dbe8c6');paint(b.rbox(W+.4*k,.55*k,.07,.03,[0,H-.16*k,D/2+.17*k],misc,[0,0,0]),'#c3d6a8');
    // spiral notebook, sagging over the back
    b.group([.35*k,H+.16*k,-.5*k],[0,-8,0],()=>{const NW=6.3*k,ND=7.4*k;paint(b.rbox(NW,.2*k,ND,.04,[0,.1*k,0],misc),'#3b3d42');
     for(let i=0;i<5;i++)uvTo(b.surface((u,v)=>[(u-.5)*(NW-.2)+i*.03,.22*k+i*.035*k+.1*k*Math.pow(1-v,3)*S(u*3+i)*(i/5),(.5-v)*(ND-.15)+i*.02],print,14,10),PAGE);
     for(let z=-ND/2+.3*k;z<ND/2-.2*k;z+=.34*k)paint(b.add(new THREE.TorusGeometry(.26*k,.04*k,5,14),misc,[NW/2+.02,.22*k,z]),'#17181a')
     // screwdriver: yellow and black stubby grip, steel shaft
     ;b.group([-.6*k,.68*k,-.1*k],[0,36,90],()=>{paint(b.lathe([[0,-.9],[.2,-.88],[.31,-.7],[.33,-.2],[.27,.05],[.3,.2],[.2,.34]].map(q=>[q[0]*k,q[1]*k]),[0,0,0],misc,null,20),'#e9a50f');paint(b.cyl(.315*k,.3*k,[0,-.45*k,0],misc,null,{seg:20}),'#191a1b');paint(b.cyl(.2*k,.35*k,[0,.45*k,0],misc,null,{seg:16}),'#191a1b');paint(b.cyl(.07*k,1.3*k,[0,1.2*k,0],misc,null,{seg:10}),'#9ea3a6')})})});
   // water bottle, a third full
   b.group([3.5*k,0,1.1*k],null,()=>{const q=[[0,.12],[.5,.05],[1,.08],[1.16,.25],[1.2,.6]];for(let i=0;i<7;i++){const y=.9+i*.62,t=i>2&&i<5?.1:0;q.push([1.2-t,y],[1.2-t,y+.22],[1.06-t,y+.36],[1.06-t,y+.46])}q.push([1.18,5.3],[1.14,5.7],[.95,6.2],[.66,6.6],[.48,6.8],[.46,7]);
    const sc=q.map(p=>[p[0]*k*1.02,p[1]*k]);b.lathe(sc,[0,0,0],film,null,40);b.lathe(sc.map(p=>[p[0]*.94,p[1]+.03]),[0,0,0],film,null,28);
    b.lathe([[0,.14],[1,.14],[1.1,.4],[1.12,1.2],[1,1.6],[1.1,1.9],[0,1.9]].map(p=>[p[0]*k,p[1]*k]),[0,0,0],mat({color:'#9fc3d2',opacity:.4,transparent:true,roughness:.05,depthWrite:false}),null,32);
    paint(b.cyl(.56*k,.5*k,[0,7.1*k,0],misc,null,{seg:24}),'#a9cde2');paint(b.ring(.55*k,.04*k,[0,6.8*k,0],misc),'#a9cde2');for(let i=0;i<24;i++){const a=i/24*2*PI;paint(b.box(.05*k,.42*k,.04*k,[C(a)*.57*k,7.1*k,S(a)*.57*k],misc,[0,-a*57.3,0]),'#9bc2d9')}})});
  // clear bag with a blue and green thing in it, slumped behind the totes
  {const f=folds(21,7,.16,.8),cx=mix(lx,rx,.5)+.6,cz=ZB+2.6,blob=(sx,sy,sz,y0,m,q,amp,nu,nv,ox=0)=>{const e=b.surface((u,v)=>{const a=u*2*PI,t=v*PI,x=C(a)*S(t),y=C(t),z=S(a)*S(t),g=f(x*sx,y*sy+y0,z*sz)*amp;return[cx+ox+x*(sx+g)+y*.9,Math.max(h+.03,h+y0+y*(sy+g)),Math.max(ZB+.02,cz+z*(sz+g))]},m,nu,nv);return q?paint(e,q):e};
   blob(2,3.1,1.7,3.1,film,null,1.1,56,40);blob(2.05,3.2,1.75,3.2,film,null,-1.2,40,28);blob(1.4,1.2,1.2,1.3,misc,'#2238b4',.5,24,14,-.3);blob(1.1,.9,1,3.2,misc,'#8ec641',.5,24,14,.4)}

  // ---------- under the table ----------
  const FY=SH+P/2,bayL=-w/2+P,bay=DX-P/2-bayL,s=bay/20.2,X=x=>bayL+x*s;
  // dark green rolled mat at the far left
  {const r=1.6*s;b.group([X(2),FY,ZB+r+1.2],[0,0,-1.5],()=>{paint(b.cyl(r,15.5,[0,7.75,0],misc,null,{seg:36}),'#121a15');const sp=[];for(let i=0;i<=90;i++){const a=i/90*PI*7;sp.push([C(a)*r*(1-i/96),15.52,S(a)*r*(1-i/96)])}paint(b.tube(sp,.05,misc,{seg:140,sides:5}),'#222d26');paint(b.cyl(r+.04,.5,[0,11,0],misc,null,{seg:36}),'#0a0e0b')})}
  // navy boxed set standing on end, white spine to the front
  b.group([X(5.1),FY,ZB+4.4],[0,16,0],()=>{const W=1.9*s,H=18.6,D=8;paint(b.box(W,H,D,[0,H/2,0],misc),'#1f3c62');lab(NEND,W-.06,H-.1,[0,H/2,D/2+.02]);lab(NAVY,D-.06,H-.1,[W/2+.02,H/2,0],[0,90,0]);lab(NAVY,D-.06,H-.1,[-W/2-.02,H/2,0],[0,-90,0])});
  // carton at the bottom and the two bright blue boxes on it
  paint(b.rbox(7.2*s,9.2,8.4,.08,[X(11.1),FY+4.6,ZB+4.7],misc),'#22577f');paint(b.box(1.9,.02,8.44,[X(11.1),FY+9.22,ZB+4.7],misc),'#8fb7cf');
  const blue=(at,yaw,W,H,D,front)=>b.group(at,[0,yaw,0],()=>{paint(b.box(W-.04,H-.04,D-.04,[0,H/2,0],misc),'#1f6aa6');for(const[z,ry,q]of[[D/2+.01,0,W],[-D/2-.01,180,W]])lab(BLU,q,H,[0,H/2,z],[0,ry,0]);lab(NAVY,D,H,[-W/2-.01,H/2,0],[0,-90,0]);lab(BLUT,D,H,[W/2+.01,H/2,0],[0,90,0]);lab(BLUT,W,D,[0,H+.01,0],[-90,0,0]);
   if(front){lab(SHIP,1.7*s,1.4,[W/2-1.25*s,H-1.3,D/2+.04]);lab(PLATE,2.3*s,.55,[-W*.22,H+.03,D*.2],[-90,0,0]);lab(HOLE,2.3*s,.7,[W*.16,H+.03,D*.2],[-90,0,0]);paint(b.box(W,.05,.03,[0,H-.03,D/2+.03],misc),'#5fa3d0')}});
  blue([X(11.1),FY+9.25,ZB+1.95],4,6.4*s,9.6,3.1,false);blue([X(11.9),FY+9.25,ZB+7.25],15,7.2*s,8.9,4.9,true);
  // spare shelf board leaning on the upright
  b.group([DX-P/2-.36,FY,ZC+.5],null,()=>{const H=20.4,a=12;b.rbox(.7,H,TD-2.6,.05,[-S(a*PI/180)*H/2-.02,C(a*PI/180)*H/2+.1,0],white,[0,0,-a])});
  // right of the upright: the long black box, a dark one behind, the red striped bag
  {const R=w/2-DX-P/2,x0=DX+P/2;b.group([x0+R*.24+.1,0,ZF-4.6],[0,-2,0],()=>{const W=R*.44,H=25.4;paint(b.box(W,H,8.4,[0,H/2,0],misc),'#141517');lab(ASSA,W-.04,H-.1,[0,H/2,4.22])});
   paint(b.rbox(R*.36,24,6,.1,[x0+R*.7,12,ZF-6.4],misc),'#1b1a1c');
   const f=folds(5,5,.14,.5),e=b.surface((u,v)=>{const x=x0+R*(.54+.42*u),y=.1+v*23;return[x+.2*S(v*5),y,ZF-2.6+S(u*PI)*1.6*(1-.55*v)+f(x,y,2)*1.1]},print,26,50);uvTo(e,RED)}

  // ---------- black bags ----------
  // Crumpled film: flat plates between sharp creases. Values sit on a triangular lattice and run straight between its points.
  const ZM=d/2-.1,XM=w/2+.3,soft=(v,m)=>v<m-1.5?v:m-1.5+1.5*(1-Math.exp(-(v-m+1.5)/1.5));
  const hash=(i,j,q)=>{const t=S(i*127.1+j*311.7+q*74.7)*43758.5453;return(t-Math.floor(t))*2-1};
  const plates=(x,y,q)=>{const t=(x+y)*.366,X=x+t,Y=y+t,i=Math.floor(X),j=Math.floor(Y),f=X-i,g=Y-j,A=hash(i,j,q),D=hash(i+1,j+1,q);return f>g?A+(hash(i+1,j,q)-A)*(f-g)+(D-A)*g:A+(hash(i,j+1,q)-A)*(g-f)+(D-A)*f};
  // levels: [plates per unit, size in inches]. Returns a 3D push so folds can lean over each other.
  const crush=(q,L)=>(x,y)=>{const o=[0,0,0];L.forEach(([f,A],k)=>{const a=q+k*1.9,X=(x*C(a)-y*S(a))*f*1.45+noise(x*f*9+q*5,y*f*9)*.45,Y=(x*S(a)+y*C(a))*f*.7+noise(y*f*9+q*3,x*f*9+70)*.45;for(let i=0;i<3;i++)o[i]+=plates(X,Y,q*3+k*11+i*5)*A});return o};
  // surface from a grid function, relaxed once or twice so creases are crisp but not jagged
  const sheetOf=(fn,n,m,times)=>{let G=[];for(let j=0;j<=m;j++)for(let i=0;i<=n;i++)G.push(fn(i/n,j/m));const W=n+1;
   for(let k=0;k<times;k++)G=G.map((p,q)=>{const i=q%W,j=(q-i)/W;if(!i||!j||i===n||j===m)return p;return p.map((c,a)=>c*.5+(G[q-1][a]+G[q+1][a]+G[q-W][a]+G[q+W][a])*.125)});
   return b.surface((u,v)=>G[Math.round(v*m)*W+Math.round(u*n)],poly,n,m)};
  // a heap with no pole: a square sheet pulled down over a lump
  const heap=(q,[cx,cz],[rx,ry,rz],lean,A,n)=>{const F=crush(q,[[2.9,A],[6.2,A*.62],[12,A*.26]]);
   return sheetOf((u,v)=>{const a=1-u*2,t=v*2-1,X=a*Math.sqrt(1-t*t/2),Z=t*Math.sqrt(1-a*a/2),r=Math.min(1,Math.hypot(X,Z)),e=r||1,p=r*PI*.6,sp=Math.pow(S(Math.min(p,PI/2)),.8)*(p>PI/2?1-.1*(p-PI/2)/.31:1),cy=r<.834?Math.pow(Math.max(0,C(p)),.52):0,o=F(a,t);
    const y=(.16+.84*cy)*ry*(p>PI/2?Math.max(0,1-(p-PI/2)/.3):1),k=cl(y/1.5,0,1);
    const bulge=1+.1*noise(X*28+q*9,Z*28+q*4);
    return[cl(cx+X/e*sp*rx*bulge+lean[0]*cy+o[0]*k,-XM,XM),Math.max(.04,y*(1+.14*noise(X*22+q*13,Z*22))+o[1]*k),soft(cz+Z/e*sp*rz*bulge+lean[1]*cy+o[2]*k,ZM)]},n,n,1)};
  heap(4,[DX-6,d/2-5.2],[7.9,14.2,5],[.8,-1],1.2,84);
  heap(9,[-w/2+6.2,d/2-3.9],[5.6,6.8,3.8],[2,-.8],1.15,52);
  heap(17,[w/2-5.6,d/2-4],[5.4,8.8,3.9],[-2.4,-.8],1.2,56);
  // loose top of the big bag folded over to the right, its hem catching the light
  {const F=crush(21,[[2.2,.8],[5,.4],[10,.14]]);
   sheetOf((u,v)=>{const o=F(u*1.6,v*1.6),x=mix(-4.6,5.6,u),q=mix(-3.2,3.6,v),f=u*u;return[DX-6+x+o[0],14.7+1.3*S(u*PI)-4.6*f-Math.max(0,q)*Math.max(0,q)*.34-Math.max(0,-q-1)*1.5+o[1],soft(d/2-6.2+q+1.2*f+o[2],ZM)]},46,34,1)}
  // thin clear wrap bunched on the free end of the table
  {const F=crush(33,[[3,.55],[7,.3]]),at=w/2-1.35;b.into.add(b.surface((u,v)=>{const a=u*2*PI,t=v*PI,x=C(a)*S(t),y=C(t),z=S(a)*S(t),o=F(x+y*.7,z-y*.6),k=S(t);return[cl(at+x*1.1+o[0]*k*.7,w/2-2.6,w/2-.05),Math.max(h+.04,h+1.2+y*1.2+o[1]*k),toteZ+1.2+z*3.6+o[2]*k]},film,30,20))}
 });
 return b.g}
