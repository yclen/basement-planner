// Things stored under the workbench: hoverboard, open cartons, filament carton with printer parts on it,
// clear bin of cables, snack bags, laptop sleeve, backpack, small keyboard and a teal bin of papers.
export default function(kit,{w,h,d}){
 const {builder,mat,TEX,THREE,drawTex,pixelTex,noise,rng}=kit;const b=builder(),R=rng(41),D2=THREE.DoubleSide;
 // ---- materials; most take their colour from the vertices so many colours share one draw call
 const kraft=pixelTex(256,256,(x,y)=>{const s=noise(x*5,y*9),q=226+20*noise(x,y)+14*s;return[q,q*.985,q*.96]},{inches:11,color:true});
 const card=mat({vertexColors:true,roughness:.93,map:kraft,bumpMap:TEX.flute(),bumpScale:.45,side:D2});
 const pl=mat({vertexColors:true,roughness:.5,bumpMap:TEX.grain(),bumpScale:.25,side:D2});
 const gl=mat({vertexColors:true,roughness:.2,clearcoat:.7,clearcoatRoughness:.12,side:D2});
 const cl=mat({vertexColors:true,roughness:.95,bumpMap:TEX.weave(),bumpScale:1.4,side:D2});
 const me=mat({vertexColors:true,roughness:.32,metalness:1,roughnessMap:TEX.smudge()});
 const tub=mat({color:'#33423f',opacity:.4,transparent:true,roughness:.22,side:D2,depthWrite:false});
 const film=mat({color:'#eef2f2',opacity:.34,transparent:true,roughness:.14,clearcoat:.8,side:D2,depthWrite:false});
 const col=new THREE.Color();
 /** paint a mesh; f(x,y,z) gives an optional brightness */
 const C=(m,c,f)=>{const p=m.geometry.attributes.position,a=new Float32Array(p.count*3);col.set(c);
  for(let i=0;i<p.count;i++){const k=f?f(p.getX(i),p.getY(i),p.getZ(i)):1;a[i*3]=col.r*k;a[i*3+1]=col.g*k;a[i*3+2]=col.b*k}
  m.geometry.setAttribute('color',new THREE.BufferAttribute(a,3));return m};
 // ---- one picture holds every print and label
 const AT={fil:[0,0,300,160],streak:[0,170,300,250],pill:[310,0,40,110],lab:[360,0,240,130],blue:[0,430,420,300],page:[610,0,400,520],snack:[430,530,280,400],red:[720,530,280,400],marks:[0,740,420,280],care:[310,140,290,230]};
 const art=drawTex(1024,1024,g=>{g.clearRect(0,0,1024,1024);const r=rng(9),at=(k,f)=>{const[x,y,W,H]=AT[k];g.save();g.translate(x,y);g.beginPath();g.rect(0,0,W,H);g.clip();f(W,H);g.restore()};
  const bars=(x,y,W,H)=>{let p=x;while(p<x+W){const q=r(1.5,5);g.fillRect(p,y,q,H);p+=q+r(1.5,5)}};
  at('fil',()=>{g.fillStyle='rgba(52,32,17,.9)';g.font='600 62px Arial';g.fillText('3D Printer',8,70);g.fillText('Filament',8,140)});
  at('streak',(W,H)=>{for(let i=0;i<95;i++){g.fillStyle=`rgba(48,28,14,${r(.15,.6)})`;const y=r(0,H*.5);g.fillRect(i*3.15,y,r(.8,2),r(H*.2,H*.5))}});
  at('pill',(W,H)=>{g.fillStyle='#2a1c12';g.beginPath();g.roundRect(4,4,W-8,H-8,12);g.fill();g.fillStyle='#a5835a';for(let i=0;i<6;i++)g.fillRect(14,18+i*13,12,7)});
  at('lab',(W,H)=>{g.fillStyle='#e6e3da';g.fillRect(0,0,W,H);g.fillStyle='#333';bars(16,20,200,50);for(let i=0;i<3;i++)g.fillRect(16,82+i*14,r(90,200),6)});
  at('care',(W,H)=>{g.strokeStyle=g.fillStyle='rgba(58,36,20,.8)';g.lineWidth=6;for(let i=0;i<3;i++){g.strokeRect(12+i*92,20,78,100)}
   g.beginPath();g.moveTo(34,96);g.lineTo(34,50);g.lineTo(22,64);g.moveTo(34,50);g.lineTo(46,64);g.moveTo(66,96);g.lineTo(66,50);g.lineTo(54,64);g.moveTo(66,50);g.lineTo(78,64);g.stroke();
   g.beginPath();g.moveTo(124,44);g.lineTo(164,44);g.lineTo(154,74);g.lineTo(134,74);g.closePath();g.fill();g.fillRect(141,74,6,24);g.fillRect(128,98,32,6);
   g.beginPath();g.arc(236,66,24,Math.PI,0);g.fill();g.fillRect(233,62,6,42);for(let i=0;i<3;i++)g.fillRect(14,146+i*22,r(150,260),9)});
  at('blue',(W,H)=>{g.strokeStyle='rgba(190,222,255,.9)';g.lineWidth=15;g.lineCap='round';for(let i=0;i<6;i++){const a=-2.5+i*.36;g.save();g.translate(W/2+Math.cos(a)*150,H*.72+Math.sin(a)*150);g.rotate(a+1.57);g.beginPath();if(i%3===0)g.arc(0,0,16,.8,5.5);else if(i%3===1){g.moveTo(-15,-16);g.lineTo(15,-16);g.moveTo(0,-16);g.lineTo(0,18)}else{g.moveTo(13,-14);g.bezierCurveTo(-26,-24,28,14,-13,16)}g.stroke();g.restore()}
   g.lineWidth=5;g.beginPath();g.arc(W/2,H*.7,66,3.3,6.1);g.stroke();for(let i=0;i<4;i++){g.beginPath();g.moveTo(150,H*.7+i*16);g.lineTo(150+r(70,120),H*.7+i*16);g.stroke()}});
  at('page',(W,H)=>{g.fillStyle='#e9e4d0';g.fillRect(0,0,W,H);g.strokeStyle='rgba(110,140,180,.5)';g.lineWidth=2;for(let y=50;y<H;y+=24){g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke()}g.strokeStyle='rgba(50,55,90,.75)';g.lineWidth=2.5;
   for(let y=46;y<H*.6;y+=24){g.beginPath();let x=46;g.moveTo(x,y);while(x<W-r(40,160)){x+=r(5,11);g.lineTo(x,y-r(0,12))}g.stroke()}g.fillStyle='#4a463c';for(let y=16;y<H;y+=22){g.beginPath();g.arc(14,y,5,0,7);g.fill()}});
  // foil bags: ridged dark brown one with a red corner, deep red one, both mostly creases
  const creases=(W,H,n,a)=>{for(let i=0;i<n;i++){const x=r(0,W),y=r(0,H),l=r(20,90),q=r(-.5,.5);g.lineWidth=r(1,4);g.strokeStyle=i%2?`rgba(0,0,0,${r(.1,a)})`:`rgba(255,225,205,${r(.04,a*.5)})`;g.beginPath();g.moveTo(x,y);g.lineTo(x+q*l*.5+r(-5,5),y+l*.5);g.lineTo(x+q*l,y+l);g.stroke()}};
  at('snack',(W,H)=>{g.fillStyle='#2a1d17';g.fillRect(0,0,W,H);for(let c=0;c<11;c++){let x=34+c*23;for(let y=0;y<H;){const l=r(18,44);g.strokeStyle=['#4a3427','#35251c','#5c4332','#2f201a','#443425'][Math.floor(r(0,4.99))];g.lineWidth=r(9,17);g.lineCap='round';g.beginPath();g.moveTo(x+r(-5,5),y);g.quadraticCurveTo(x+r(-10,10),y+l/2,x+r(-5,5),y+l);g.stroke();y+=l*.8}}
   g.fillStyle='#7a1517';g.beginPath();g.moveTo(W*.56,0);g.lineTo(W,0);g.lineTo(W,H*.42);g.lineTo(W*.84,H*.34);g.closePath();g.fill();g.fillStyle='#76833f';g.fillRect(0,0,20,H);g.fillStyle='#b9b39a';g.fillRect(20,0,5,H);creases(W,H,60,.4)});
  at('red',(W,H)=>{const q=g.createLinearGradient(0,0,W,H);q.addColorStop(0,'#84181a');q.addColorStop(.5,'#631013');q.addColorStop(1,'#3d090c');g.fillStyle=q;g.fillRect(0,0,W,H);g.fillStyle='#8c2a1e';g.beginPath();g.moveTo(0,H*.2);g.bezierCurveTo(W*.4,H*.05,W*.6,H*.4,W,H*.22);g.lineTo(W,H*.3);g.bezierCurveTo(W*.6,H*.5,W*.4,H*.14,0,H*.3);g.fill();creases(W,H,110,.45)});
  at('marks',(W,H)=>{for(let i=0;i<46;i++){g.strokeStyle=`rgba(90,58,30,${r(.1,.3)})`;g.lineWidth=r(1,3.5);g.beginPath();const x=r(0,W),y=r(0,H);g.moveTo(x,y);g.quadraticCurveTo(x+r(-40,40),y+r(-30,30),x+r(-70,70),y+r(-24,24));g.stroke()}});
 });
 const ink=mat({map:art,roughness:.6,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,side:D2}),foil=mat({map:art,roughness:.4,metalness:.1,side:D2});
 const reg=(m,k)=>{const[x,y,W,H]=AT[k],u=m.geometry.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,(x+u.getX(i)*W)/1024,1-(y+(1-u.getY(i))*H)/1024);return m};
 const label=(k,W,H,at,rot)=>reg(b.plane(W,H,at,ink,rot),k);
 // ---- corrugated cardboard: two liners with a real wavy core, so cut edges look right
 const KR='#805630';
 const slab=(W,H,{c=KR,bend=0,curl=0,s=1,dark=0,t=.17,skew=0,rag=.16}={})=>{const cr=.3+.4*Math.abs(hs(s*1.7,2,3)),z=(u,v)=>bend*v*v+curl*Math.sin(u*Math.PI)*v+(.2*vn(u*W*.45+s*3,v*H*.45+s)-.16*Math.max(0,1-Math.abs(u-cr-.25*(v-.5))*9))*Math.min(1,v*3);
  const x=(u,v)=>(u-.5)*W*(1-skew*v),Y=(u,v)=>v*H+(rag*vn(u*W*.8+s*5,s)+rag*.5*vn(u*W*3+s,9)-.5*rag*Math.max(0,Math.abs(u-.5)*2-.86)*9)*v*v;
  const dirt=(X,q)=>.86+.2*vn(X*.35+s*2,q*.4+s)+.1*vn(X*1.3+s,q*1.1)-.16*Math.max(0,1-Math.abs(X/W+.5-cr-.25*(q/H-.5))*26)+.16*Math.max(0,q-H+.35);
  for(const q of[-1,1])C(b.surface((u,v)=>[x(u,v),Y(u,v),z(u,v)+q*t/2],card,12,8,{inches:[W,H]}),c,(X,q2)=>dirt(X,q2)*(q<0?(dark?1-dark*(1-q2/H):.9):.8+.2*Math.min(1,q2/4)));
  const n=Math.round(W/.34);C(b.surface((u,q)=>{const v=1-(1-q)*.16/H;return[x(u,v),Y(u,v),z(u,v)+Math.sin(u*n*Math.PI*2)*t*.3]},card,n*5,1),'#8a6238');
  for(const u of[0,1])C(b.surface((q,v)=>[x(u,v),Y(u,v),z(u,v)+(q-.5)*t],card,1,8),'#96693a')};
 /** open carton standing on the floor; flaps {f,b,l,r}: [angle from upright (outwards +), length, options] */
 const carton=(W,H,L,at,ry,flaps,o={})=>b.group(at,[0,ry,0],()=>{const S=[['f',0,L/2,0,W],['b',0,-L/2,180,W],['l',-W/2,0,-90,L],['r',W/2,0,90,L]];
  C(b.box(W,.16,L,[0,.1,0],card),KR,()=>.45);
  S.forEach(([k,x,z,r,wd],i)=>b.group([x,0,z],[0,r,0],()=>{slab(wd,H,{...o,s:i+1+H,dark:.62});const f=flaps[k];if(f)b.group([0,H-.02,0],[f[0],0,f[3]||0],()=>slab(wd-.15,f[1],{...o,s:i+6+W,...f[2]}))}))});
 /** small part with crisp chamfered edges, about 40 triangles */
 const qb=(W,H,L,c,at,m,rot)=>{c=Math.min(c,W/2-.005,H/2-.005,L/2-.005);const x=W/2-c,y=H/2-c,g=new THREE.ExtrudeGeometry(new THREE.Shape([[-x,-y],[x,-y],[x,y],[-x,y]].map(q=>new THREE.Vector2(...q))),{depth:L-c*2,bevelEnabled:true,bevelSize:c,bevelThickness:c,bevelSegments:1});g.translate(0,0,-(L-c*2)/2);return b.add(g,m,at,rot)};
 const tor=(Q,q,at,m,rot=[90,0,0],n=22)=>b.add(new THREE.TorusGeometry(Q,q,6,n),m,at,rot);
 const bm=(a,c,W,t,m)=>{const A=new THREE.Vector3(...a),Z=new THREE.Vector3(...c),e=b.add(new THREE.BoxGeometry(t,W,A.distanceTo(Z)),m);e.position.copy(A).add(Z).multiplyScalar(.5);e.quaternion.setFromUnitVectors(new THREE.Vector3(0,0,1),Z.sub(A).normalize());return e};
 /** smooth 3D noise, about -1..1, one bump per unit */
 const hs=(i,j,k)=>{const q=Math.sin(i*127.1+j*311.7+k*74.7)*43758.5453;return(q-Math.floor(q))*2-1},vn=(x,y,z=0)=>{const i=Math.floor(x),j=Math.floor(y),k=Math.floor(z),f=q=>q*q*(3-2*q),u=f(x-i),v=f(y-j),t=f(z-k),m=(a,c,q)=>a+(c-a)*q;
  return m(m(m(hs(i,j,k),hs(i+1,j,k),u),m(hs(i,j+1,k),hs(i+1,j+1,k),u),v),m(m(hs(i,j,k+1),hs(i+1,j,k+1),u),m(hs(i,j+1,k+1),hs(i+1,j+1,k+1),u),v),t)};
 const fold=(x,y,z=0)=>1-Math.abs(vn(x,y,z))*2-Math.abs(vn(x*2.1+7,y*2.1,z*2.1))*.7;
 /** crumpled cloth or paper filling the top of a carton */
 const fill=(W,L,at,ry,m,c,amp,k,s)=>b.group(at,[0,ry,0],()=>C(b.surface((u,v)=>{const x=(u-.5)*W,z=(.5-v)*L,e=Math.min(1,u*5,(1-u)*5,v*5,(1-v)*5);return[x,(fold(x*k+s,z*k,s)*amp+.5*amp)*e-(1-e)*1.2,z]},m,34,24,{inches:[W,L]}),c,(x,y)=>.72+.3*Math.max(0,Math.min(1,y/amp))));
 /** wrinkled soft lump */
 const lump=(r,at,m,s,{a=.16,k=46,rot,n=40,c,f,flat=0,e:ex=.72}={})=>{const g=new THREE.SphereGeometry(1,n,Math.round(n*.65)),p=g.attributes.position;
  for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i);const q=k/24,e=1-a*.8+a*.9*fold(x*q+s*3,y*q+s*7,z*q+s);
   const sq=q=>Math.sign(q)*Math.pow(Math.abs(q),ex);p.setXYZ(i,sq(x)*r[0]*e,Math.max(sq(y)*r[1]*e,flat?-r[1]*flat:-99),sq(z)*r[2]*e)}
  g.computeVertexNormals();const q=b.add(g,m,at,rot);return c?C(q,c,f):q};
 /** smooth the seam of a surface that closes on itself in u */
 const weld=(m,nu)=>{const q=m.geometry.attributes.normal,r=q.count/(nu+1);for(let j=0;j<r;j++){const a=j*(nu+1),c=a+nu,x=q.getX(a)+q.getX(c),y=q.getY(a)+q.getY(c),z=q.getZ(a)+q.getZ(c),l=Math.hypot(x,y,z)||1;q.setXYZ(a,x/l,y/l,z/l);q.setXYZ(c,x/l,y/l,z/l)}return m};
 /** drop [x,y] points onto the front of a mesh, `up` above its surface */
 const onto=(m,pts,up)=>{const q=new THREE.Raycaster();m.updateMatrix();m.matrixWorld.copy(m.matrix);const out=[];for(const[x,y]of pts){q.set(new THREE.Vector3(x,y,30),new THREE.Vector3(0,0,-1));const h=q.intersectObject(m,false)[0];if(h)out.push([x,y,h.point.z+up])}return out};
 const wire=(pts,r,c,m=pl,o)=>C(b.tube(pts,r,m,{sides:5,seg:Math.round(pts.length*4.5),...o}),c);

 // ================= hoverboard, standing on its edge with the foot pads facing out
 b.group([1.7,17.45,-7.75],[-5,1,-1.2],()=>{const L=11.6,sm=(a,c,x)=>{x=Math.min(1,Math.max(0,(x-a)/(c-a)));return x*x*(3-2*x)},RED='#4d060b';
  const hy=x=>{const a=Math.abs(x),e=Math.max(0,(a-10.1)/1.55);return(1.75+2.35*sm(.9,5.6,a)-.25*sm(6,10.5,a))*Math.sqrt(Math.max(0,1-Math.pow(e,2.6)*.62))};
  const zf=x=>{const a=Math.abs(x);return 1.35+.45*sm(1,5,a)+1.15*sm(8.55,9.25,a)-.9*Math.pow(Math.max(0,(a-10)/1.6),2)},zb=x=>-1.5-.35*sm(1,5,Math.abs(x));
  const sq=q=>Math.sign(q)*Math.pow(Math.abs(q),.5);
  const X=(u,sd)=>sd*(1.15+(L-1.15)*u);
  for(const sd of[-1,1]){
   C(b.surface((u,v)=>{const x=X(u,sd),t=v*Math.PI*2*sd,s=Math.sin(t),k=Math.cos(t);return[x,sq(s)*hy(x),k>0?sq(k)*zf(x):-sq(-k)*-zb(x)]},gl,30,28),RED,(x,y,z)=>z<-.75?.13:.8+.2*Math.min(1,(z+1)/2));
   for(const u of[0,1]){const x=X(u,sd);C(b.surface((q,v)=>{const t=v*Math.PI*2;return[x+sd*u*.18*(1-q*q),sq(Math.sin(t))*hy(x)*q,(Math.cos(t)>0?sq(Math.cos(t))*zf(x):-sq(-Math.cos(t))*-zb(x))*q]},u?gl:pl,4,24),u?RED:'#141416')}
   // rubber pad with wavy ridges
   const xc=sd*5.5,a=2.85;
   const edge=(q)=>Math.pow(Math.max(0,1-Math.pow(Math.abs(q),7)),.36);
   const pad=(g,lift,rid)=>(u,v)=>{const q=Math.sin((u-.5)*Math.PI),x=xc+q*(a+g),H=(hy(x)-.7+g)*edge(q),y=(v*2-1)*H,rim=Math.min(1,(1-Math.abs(v*2-1))*9,(1-Math.abs(q))*9),yy=Math.min(1,Math.abs(y)/hy(x)),z=zf(x)*Math.pow(Math.max(0,1-Math.pow(yy,4)),.25);
    return[x,y,z+lift*rim+rid*rim*Math.sin((y+.11*Math.sin(x*3.4))*Math.PI*2/.5)-.02]};
   C(b.surface(pad(.14,.05,0),pl,12,8),'#1a0d0e');C(b.surface(pad(0,.12,.045),pl,16,56),'#3a3b3c');
   // fender step line, light bar, screws
   C(b.surface((u,v)=>{const x=sd*(8.95+u*.1),y=(v*2-1)*hy(x)*.86,z=zf(x)*Math.pow(1-Math.pow(Math.abs(y)/hy(x),4),.25);return[x,y,z+.035]},pl,1,24),'#2a0709');
   C(b.cyl(.09,.06,[sd*9.9,.9,zf(9.9)],me,[90,0,0],{seg:10}),'#d8d8d8');
   for(const y of[-2.6,2.6])C(b.cyl(.13,.1,[sd*8.75,y,1.98],pl,[90,0,0],{seg:12}),'#1a0608');
   // wheel: tyre, tread, hub
   b.group([sd*10.35,0,-.75],[0,0,90],()=>{C(b.lathe([[1.9,-.95],[2.7,-.98],[3.1,-.85],[3.28,-.5],[3.3,0],[3.28,.5],[3.1,.85],[2.7,.98],[1.9,.95]],[0,0,0],pl,null,30),'#17181a');
    for(let i=0;i<24;i++){const t=i/24*Math.PI*2;C(b.box(.1,1.2,.3,[Math.cos(t)*3.3,0,Math.sin(t)*3.3],pl,[i%2?24:-24,-t*57.3,0]),'#0e0e10')}
    C(b.cyl(1.95,1.5,[0,0,0],me,null,{seg:32}),'#8a8d92');C(b.cyl(.5,1.95,[0,0,0],pl,null,{seg:16}),'#222')});
  }
  // pivot between the halves
  C(b.cyl(1.35,2.7,[0,0,0],pl,[0,0,90],{seg:36}),'#1d1d20');for(const x of[-.75,0,.75])C(tor(1.37,.07,[x,0,0],pl,[0,90,0],32),'#0b0b0c');
  for(const s of[-1,1])C(qb(.62,1.25,.5,.18,[s*1.35,0,1.25],pl),'#2b2b2e');
  C(b.box(.5,.1,.06,[-.05,.35,1.38],me),'#c9ccd0');
  wire([[-2.2,-1.1,1.5],[-1.5,-.1,1.85],[-.6,.18,1.75],[.5,.0,1.8],[1.5,.1,1.75],[1.9,-.6,1.6]],.055,'#c8b9a0',me);
 });
 // hidden carton that carries the hoverboard, taped shut
 b.group([-3.3,0,-8.5],[0,1.5,0],()=>{C(qb(14,12.9,6.4,.12,[0,6.45,0],card),'#7d5830',(x,y)=>.6+.4*(y+6)/12);C(b.box(14.05,.02,2,[0,12.92,0],gl),'#b48a55')});

 // ================= open cartons in the middle
 carton(7.6,10.6,6,[-7.4,0,-1.9],7,{f:[128,4.6,{bend:.5}],b:[-4,3.6,{curl:.3}],l:[52,4.2,{bend:.9,skew:.1}],r:[-28,3.6,{bend:-.4}]},{c:'#7a522c'});
 carton(6.6,10.2,5.6,[.3,0,-2],-3,{b:[2,6.1,{curl:-.25}],l:[24,3.2,{bend:.35,skew:.12}],r:[-24,3.1,{bend:-.3}]},{c:'#855c33'});
 // front carton with the white label, one flap sagging up
 carton(11.2,8.6,4.2,[-3.9,0,3.6],2.5,{b:[-9,2.9,{curl:.35,bend:-.3}],l:[100,3.1,{bend:-.5}],f:[156,2.4,{bend:.3}]},{c:'#754d28'});
 b.group([-3.9,0,3.6],[0,2.5,0],()=>{label('lab',2.7,1.25,[2.3,4.9,2.42],[0,0,-2]);});
 // clear air bags and a padded envelope spilling out of them
 lump([2.6,2.9,1.7],[.1,10.6,-1.5],film,3,{a:.2,k:60,rot:[12,20,-28],n:38});
 lump([1.9,1.5,1.4],[1.3,9.5,-.6],film,8,{a:.24,k:70,n:34});
 fill(7.2,5.6,[-7.4,8.7,-1.9],7,card,'#a8814f',1.5,.42,3);
 fill(10.8,3.9,[-3.9,6.6,3.6],2.5,cl,'#1d1f24',1.3,.4,9);

 // ================= kraft paper and dark laptop sleeve behind the filament carton
 b.group([9.9,.02,-6.4],[-6,-4,2],()=>{C(b.rbox(9.4,12.2,1.5,.55,[0,6.2,0],cl),'#17191f',(x,y)=>.9+.1*noise(x*20,y*20));C(b.pipe([[-4.4,2,.1],[-4.45,11.95,.1],[4.45,11.95,.1],[4.4,2,.1]],.11,pl,.9,{sides:8}),'#08080a');C(qb(.22,.75,.12,.05,[2.6,11.7,.5],me,[0,0,14]),'#9b9ea3');
  C(qb(7.6,6.6,.5,.22,[0,4.6,.85],cl),'#1d2745')});
 C(b.surface((u,v)=>{const n=vn(u*5+7,v*3),q=fold(u*4+3,v*2.2);return[4.6+u*8.4,11.4+v*2.3+n*.35-.7*u*u,-5.3+Math.sin(v*2.6)*1+q*.4-.2]},card,36,14,{inches:[8,4]}),'#b39468',(x,y)=>.85+.15*vn(x*2,y*3));

 // ================= "3D Printer Filament" carton
 b.group([7.45,0,3.35],[0,-10,0],()=>{const W=8.3,H=11.4,L=15.4,F='#9a6f40',g=new THREE.BoxGeometry(W,H,L,12,14,18),p=g.attributes.position;
  for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),ex=1-Math.pow(Math.abs(x)/W*2,6),ey=1-Math.pow(Math.abs(y)/H*2,6),ez=1-Math.pow(Math.abs(z)/L*2,6),n=.07*noise(x*14+z*9,y*14+z*5);
   // faces bow a little, corners are knocked soft
   const cor=(Math.abs(x)>W*.49&&Math.abs(z)>L*.49)?.1:0;
   p.setXYZ(i,x+Math.sign(x)*(Math.abs(x)>W*.499?(.1*ey*ez+n*ey*ez-cor):0),y+(y>H*.499?(-.16*ex*ez+n*.5*ex*ez-(1-ex)*(1-ez)*.12):0),z+Math.sign(z)*(Math.abs(z)>L*.499?(.1*ex*ey+n*ex*ey-cor):0))}
  g.computeVertexNormals();const m=b.add(kit.inchUV(g),card,[0,H/2+.02,0]);C(m,F,(x,y,z)=>{const top=y>H*.48;return top?1.12+.06*noise(x*12,z*12):(z>0&&Math.abs(x)<W*.49?(.62-.14*Math.max(0,-y/H)*2+.06*noise(x*40,y*3)):.8)+.08*noise(x*9+z*9,y*9)});
  // scuffed edges, flap seams, tape over the near end
  for(const s of[-1,1]){C(b.box(.1,.1,L-.3,[s*(W/2-.03),H-.03,0],card),'#d0a671');C(b.box(.09,H-.3,.09,[s*(W/2-.06),H/2,L/2-.04],card),'#c39a66')}
  C(b.box(W-.2,.1,.1,[0,H-.04,L/2-.03],card),'#d0a671');
  C(b.box(W-.15,.03,.035,[0,H*.5+.05,L/2+.105],card),'#5e401f');
  for(const[k,q]of[[1,0],[-1,0]])C(b.surface((u,v)=>[W/2+.115+.012*Math.sin(u*20),H/2-1.1+v*2.1,(u-.5)*(L-.2)],gl,18,3),'#a57c4b');
  label('fil',3.7,1.97,[-3.0,H+.05,4.9],[-90,0,90]);label('streak',7.6,3.4,[0,2.1,L/2+.13]);
  label('pill',.5,1.4,[.4,H+.05,6.5],[-90,0,0]);label('marks',6.6,5,[.6,H+.05,-1.5],[-90,0,60]);label('marks',6.2,3.6,[0,3.2,L/2+.13]);
  // --- aluminium extrusion lying on the lid
  const prof=(()=>{const a=.394,s=.125,o=.205,e=.235,pts=[];const side=(cx,cy,ux,uy,nx,ny)=>[[-s-.06,0],[-s,-.07],[-o,-.1],[-o+.05,-e],[o-.05,-e],[o,-.1],[s,-.07],[s+.06,0]].map(([t,n])=>[cx+ux*t+nx*n,cy+uy*t+ny*n]);
   pts.push([-2*a,-a],...side(-a,-a,1,0,0,-1),...side(a,-a,1,0,0,-1),[2*a,-a],...side(2*a,0,0,1,1,0),[2*a,a],...side(a,a,-1,0,0,1),...side(-a,a,-1,0,0,1),[-2*a,a],...side(-2*a,0,0,-1,-1,0));
   const S=new THREE.Shape(pts.map(q=>new THREE.Vector2(...q)));for(const x of[-a,a]){const hole=new THREE.Path();hole.absarc(x,0,.08,0,7,true);S.holes.push(hole)}S.isShape=true;return S})();
  b.group([1.75,H+.45,1.2],[0,13,0],()=>{C(b.extrude(prof,11.8,[0,0,0],pl,null,{bevel:.012,seg:6}),'#26272b');C(b.cyl(.1,.3,[.39,0,5.85],me,[90,0,0],{seg:10}),'#b9bdc2')});
  // --- printer carriage: plates, motor, heat sink, rollers, screws
  b.group([1.5,H+.08,-4.4],[0,24,0],()=>{
   C(qb(3.5,.2,2.9,.07,[0,1.05,0],pl,[14,0,-8]),'#1d1e21');C(qb(.2,2.5,3,.06,[-1.7,1.4,.1],pl,[0,0,12]),'#202226');
   b.group([-.5,1.95,.2],[10,18,-6],()=>{C(qb(1.66,1.1,1.66,.14,[0,0,0],pl),'#101113');for(const y of[-.68,.68])C(qb(1.66,.3,1.66,.14,[0,y,0],me),'#9ea2a7');C(b.cyl(.43,.1,[0,.87,0],me,null,{seg:24}),'#b8bbbf');C(b.cyl(.1,.7,[0,1.15,0],me,null,{seg:12}),'#dfe1e4');C(b.cyl(.25,.36,[0,1.25,0],me,null,{seg:20}),'#c9a14c');for(const x of[-.61,.61])for(const z of[-.61,.61])C(b.cyl(.1,.08,[x,.86,z],me,null,{seg:8}),'#d7dadd')});
   b.group([1.7,.95,1],[0,-18,0],()=>{C(qb(1.6,.25,1.5,.05,[0,-.75,0],me),'#8e9297');for(let i=0;i<9;i++)C(b.box(.07,1.15,1.45,[-.72+i*.18,-.1,0],me),'#a6aab0');C(qb(1.6,1.6,.42,.12,[0,.05,1],pl),'#131416');C(b.cyl(.62,.06,[0,.05,1.21],pl,[90,0,0],{seg:28}),'#2c2d31');for(let i=0;i<7;i++)C(b.box(.15,.5,.05,[Math.sin(i*.9)*.36,.05+Math.cos(i*.9)*.36,1.25],pl,[0,0,-i*51.5]),'#0c0c0d')});
   for(const[x,y,z]of[[.2,.55,1.9],[2.3,.5,-.9],[-.9,.5,-1.5]]){C(b.lathe([[.14,-.2],[.42,-.2],[.5,-.08],[.5,.08],[.42,.2],[.14,.2]],[x,y,z],pl,[90,20,0],24),'#0e0f10');C(b.cyl(.15,.5,[x,y,z],me,[90,20,0],{seg:12}),'#d3d6da')}
   for(let i=0;i<14;i++)C(b.cyl(.085,.1,[R(-1.5,1.5),1.22+R(0,.1),R(-1.2,1.2)],me,[R(-10,24),0,R(-18,4)],{seg:8}),'#d9dcdf');
   C(qb(.75,.55,.75,.05,[.9,1.55,-.6],pl),'#c4512b');
   wire([[1.6,1.3,-.5],[2.5,2.1,0],[2.6,2.3,1.2],[1.8,1.8,1.8],[1.3,1.1,1.5]],.05,'#b33324');wire([[1.5,1.3,-.4],[2.2,2.4,.2],[2.4,2.4,1.1],[1.9,1.7,1.7]],.05,'#17181a');wire([[-1.6,2.5,0],[-1.2,3.2,-.8],[.2,3,-1.4],[1.4,1.9,-1.2]],.09,'#0e0f11');
  });
 });

 // ================= clear bin of cables
 b.group([-17.1,0,4.2],[0,4,0],()=>{const A=6.1,B=6.1,H=11.6,rr=(s,t,q)=>{const a=A-.85+.85*s+q,c=B-.85+.85*s+q,k=4.6,cs=Math.cos(t),sn=Math.sin(t),l=Math.pow(Math.pow(Math.abs(cs/a),k)+Math.pow(Math.abs(sn/c),k),-1/k);return[cs*l,sn*l]};
  const wall=q=>(u,v)=>{const[x,z]=rr(v,u*Math.PI*2,q);return[x,.12+v*(H-.12),z]};
  b.surface(wall(0),tub,56,3);b.surface(wall(-.1),tub,56,1);b.surface((u,v)=>{const[x,z]=rr(0,u*Math.PI*2,0);return[x*v,.14,z*v]},tub,48,4);
  // rolled rim and the step beneath it
  const ring=(y,q,r,m=tub)=>{const a=[];for(let i=0;i<40;i++){const[x,z]=rr(y/H,i/40*Math.PI*2,q);a.push([x,y,z])}return b.tube(a,r,m,{closed:true,seg:72,sides:6})};
  C(ring(H,.12,.17,pl),'#71878a');C(ring(H-1,.06,.07,pl),'#4f6265');ring(.3,-.05,.1);
  for(const s of[-1,1])C(qb(.5,.5,4,.12,[s*(A+.2),H-.45,0],pl),'#687d80');
  // what shows through the sides
  lump([5.2,2.4,5.2],[0,2.5,0],cl,21,{a:.12,k:60,n:30,e:.5,c:'#2c2a22',f:(x,y,z)=>.7+.5*noise(x*25,z*25+y*9)});
  // black bags and tangled gear pressed against the walls, so only dark shapes read through the plastic
  lump([5.35,4.2,5.35],[0,6.1,0],pl,27,{a:.15,k:52,n:34,e:.5,c:'#101314'});
  C(qb(6.6,2.4,4.4,.2,[-.6,5,-1.6],pl,[10,20,14]),'#202328');C(qb(4.4,1.3,3,.15,[1.6,7.6,1.6],pl,[-14,-24,-10]),'#15171a');C(qb(3.4,.16,.5,.06,[2,7.9,3.2],gl,[-14,-24,-10]),'#3d4248');
  C(bm([-4,3.5,5.15],[3.6,1.2,5.05],.14,.9,pl),'#4e4c41');C(bm([-4.5,9.2,5.5],[-3,3.8,5.2],.12,.5,pl),'#6b4a44');C(qb(3.6,2.1,.8,.15,[-1.4,10.4,3.2],pl,[-24,6,-8]),'#0f1012');C(qb(2.2,.7,.3,.14,[-1.2,11,3.7],gl,[-24,6,-8]),'#d0b89a');
  const cs=['#111214','#1a1b1e','#4a4d4f','#24262a','#8e1d1d','#111214','#223a78','#5a5c58'];
  for(let i=0;i<6;i++){const p=[],y0=R(2.4,9.6),rx=R(4.3,5.1),rz=R(4.3,5.1),f=R(0,6);for(let j=0;j<8;j++){const t=f+j*1.0;p.push([Math.cos(t)*rx*R(.85,1.05),y0+Math.sin(j*1.1+i)*.9+j*.08,Math.sin(t)*rz*R(.85,1.05)])}wire(p,[.09,.13,.07][i%3],cs[i%8])}
  for(let i=0;i<6;i++){const x=R(-4,4),y=R(3,7),r=[R(-30,30),R(0,360),R(-50,50)];C(qb(1.1,.45,.6,.1,[x,y,R(4.9,5.2)],pl,r),i%3?'#17181b':'#8d908c');}
  C(qb(.35,.3,.3,.1,[-2.7,3.9,5.25],me),'#e2e4e6');
  // white plastic wrap twisted shut with blue ties, lying across the rim
  C(b.surface((u,v)=>{const t=v*Math.PI*2,e=.3+1.1*Math.pow(Math.max(0,Math.sin(.15+u*2.86)),1.3),k=1+.26*fold(u*4.5,Math.sin(t)*1.7+4,Math.cos(t)*1.7)+.09*Math.sin(t*7+u*6);return[-6.2+u*9.6,H+.75+.75*Math.sin(u*2.9)+Math.sin(t)*e*.62*k,4.5-u*1.2+Math.cos(t)*e*k]},gl,38,20),'#dfe3e6');
  C(tor(.42,.1,[-6,H+.85,4.5],pl,[0,90,0],16),'#2746b8');C(tor(.4,.08,[-5.75,H+.9,4.5],pl,[0,90,10],16),'#2746b8');
  [[-7.1,1.4,5.2],[-7.2,1.1,4.3],[-7,.6,3.8],[-6.9,1.9,4.7],[-6.9,.2,5.4]].forEach((q,i)=>C(bm([-6.0,H+.85,4.5],[q[0]+.35,H+q[1],q[2]],.06,.2,pl),i%2?'#1f3fc0':'#3763e0'));
  b.group([-5.1,H-.1,5.9],[0,0,8],()=>{C(tor(.2,.06,[0,.2,0],me,[0,0,0],14),'#d7dadd');C(tor(.2,.06,[0,-.15,0],me,[0,0,0],14),'#d7dadd');C(qb(.3,.6,.1,.04,[0,-.6,0],me),'#c4c8cc')});
  // blue poly mailer slumped over the near right corner
  const drape=(u,v,o=0)=>{const x=-.6+u*7.6,s=v*8.6,edge=5.95,k=s<3.2?0:Math.min(1,(s-3.2)/1),z=s<3.2?2.9+s:edge+.3+.25*k,y=(s<3.2?H+1-.1*s:H+.68-(s-3.2)*.96)-Math.max(0,x-6.1)*1.2,n=.22*vn(u*4,v*4,2)+.12*fold(u*2.5+9,v*7);return[Math.min(x,6.5),y+n*.7+(s<3.2?o:0),z+n+(s>=3.2?o:0)]};
  C(b.surface((u,v)=>drape(u,v),gl,26,26),'#0f45ab');C(b.surface((u,v)=>drape(u,v,-.14),gl,8,12),'#123f94');
  reg(b.surface((u,v)=>drape(.12+u*.72,.93-v*.47,.045),ink,16,18),'blue');
  // thin hook-up wire springing out of the top
  const wc=['#d8c65a','#4a8f4e','#e2ddc8','#c9b23e','#7fae59','#e9e6da','#b5342c','#d8c65a','#d9d2b0','#3c7f8c'];
  for(let i=0;i<11;i++){const p=[],cx=R(-2.4,2.6),cz=R(-3,1.6),r0=R(1.8,3.4),f=R(0,6),y=H+R(1,2.6),tl=R(-.45,.45);for(let j=0;j<9;j++){const t=f+j*.78;p.push([cx+Math.cos(t)*r0*(1+.05*j)*1.1,y+Math.sin(t)*r0*tl+R(-.15,.25),cz+Math.sin(t)*r0*.85])}p.push([cx,H-1,cz]);wire(p,.035,wc[i%10],pl,{sides:4,seg:28})}
  for(let i=0;i<4;i++)C(qb(.5,.2,.34,.05,[R(-3,3),H+R(.5,1.6),R(-3,2)],pl,[R(0,40),R(0,180),R(0,40)]),['#f0f0ec','#d33a2c','#17181a','#f0f0ec'][i]);
  wire([[4,H-.5,0],[5.8,H+1.3,0],[6.9,H-.8,0],[7,H-6,.8],[6.8,2,1],[7.1,.2,2.4],[6,.16,4.8],[7.2,.16,6.6]],.11,'#141416');
 });
 // ================= grocery box with snack bags behind the bin
 carton(11.4,9.8,7.2,[-17.6,0,-7.9],-2,{f:[30,2.6,{bend:.5}],l:[12,3,{}],r:[26,3.2,{bend:.6}]},{c:'#7a5430'});
 const pouch=(k,W,H,at,rot,s)=>b.group(at,rot,()=>{for(const q of[-1,1])reg(b.surface((u,v)=>{const x=(u*2-1),y=(v*2-1),e=Math.pow(Math.max(0,1-Math.pow(Math.abs(x),3.5)),.6)*Math.pow(Math.max(0,1-Math.pow(Math.abs(y),4)),.6),cr=.5+.5*fold(u*3.2+s*9,v*4+s);const bx=(v>.94||v<.06)?.05*Math.sin(u*150):0;return[x*W/2*(1-.06*e),v*H,q*(.02+1.35*e+.5*e*(cr-.8))+bx+.35*vn(v*2+s,s*3)]},foil,24,24),k)});
 pouch('snack',6.2,10.2,[-17.4,10.6,-8.4],[-7,12,5],1);pouch('red',5.6,9.6,[-13.9,10.4,-9.2],[-6,-16,-13],2);
 lump([2.3,2,1.6],[-21.2,10.3,-7.4],gl,31,{a:.2,k:60,n:32,c:'#b04a10'});lump([3,1.6,2.4],[-17,9.5,-6.6],film,33,{a:.2,k:60,n:30});
 C(qb(5.4,6.2,1.1,.06,[-20.4,11,-10.2],card,[-8,16,9]),'#6d5436');

 // ================= backpack slumped at the back right
 b.group([15.6,0,3.9],[0,-14,0],()=>{const K='#26282c';
  const body=lump([3.1,4.9,4.6],[.1,4.35,-.4],cl,41,{a:.11,k:34,n:40,flat:.88,c:K,f:(x,y,z)=>.95+.15*vn(x*2,y*2,z*2)});
  const pocket=lump([2.5,2.5,1.6],[-.2,2.45,3.4],cl,44,{a:.1,k:44,n:30,c:'#303236'});
  // zips with pale teeth, pull tab, shoulder straps fallen to the side
  const arc=(cx,cy,rx,ry,n)=>Array.from({length:n},(_,i)=>{const t=Math.PI*(1.08-1.16*i/(n-1));return[cx+Math.cos(t)*rx,cy+Math.sin(t)*ry]});
  for(const[m,p]of[[pocket,arc(-.2,2.85,1.85,1.35,15)],[body,arc(0,5.2,2.15,2.7,17)]]){wire(onto(m,p,0),.11,'#0a0a0b',pl,{seg:40});wire(onto(m,p,.095),.035,'#8f9297',pl,{seg:40,sides:4})}
  const pull=onto(pocket,[[-1.9,2.4]],.09)[0];if(pull)C(qb(.18,.75,.1,.04,pull,me,[0,-20,0]),'#a9adb2');
  C(b.surface((u,v)=>[-2.9-.75*Math.sin(v*3.1)+.1*Math.sin(u*9),7.6-v*7.3,2.6-v*1.2+(u-.5)*1.4+.5*Math.sin(v*5)],cl,6,28),'#1f2125');
  C(b.tube([[-.8,8.9,-1.6],[-.7,9.9,-1],[.5,9.9,-.6],[.8,8.8,-.4]],.2,cl,{sides:6,seg:16}),'#15161a')});
 // dark carton at the back that the keyboard, teal bin and brown paper bag lean on
 b.group([18.7,0,-8.1],[0,3,0],()=>{C(qb(9.6,9.4,6.6,.12,[0,4.7,0],card),'#4d3620',(x,y)=>.6+.4*(y+5)/10);C(b.box(1.9,.02,6.6,[0,9.42,0],gl),'#8a6a42')});
 lump([2.2,4.9,1.5],[21.4,14.3,-8.9],card,73,{a:.13,k:34,n:26,e:.6,flat:.95,c:'#4f2f1d'});
 b.group([20,9.42,-11.25],[0,4,-3],()=>slab(3.8,9.6,{c:'#b59a68',s:4,curl:.3}));

 // ================= small keyboard propped on its end, keys to the left and front
 b.group([15.2,13.4,0],null,()=>{const A=new THREE.Vector3(1.2,9.8,-21).normalize(),N0=new THREE.Vector3(-.75,.45,.5);const N=N0.sub(A.clone().multiplyScalar(N0.dot(A))).normalize(),Xx=A.clone(),Z=new THREE.Vector3().crossVectors(Xx,N);
  const q=b.group(null,null,()=>{const L=24.4,W=6.4;C(b.rbox(L,1.5,W,.3,[0,0,0],pl),'#17181b');C(qb(L-.5,.12,2.2,.05,[0,.8,-1.95],pl),'#24262a');
   const n=26,kw=(L-2)/n;for(let i=0;i<n;i++)C(qb(kw-.05,.5,3.75,.05,[-L/2+1+kw*(i+.5),.72,1.25],gl),'#ecebe2');
   for(let i=0;i<n-1;i++)if([0,1,3,4,5].includes(i%7))C(qb(kw*.55,.5,2.3,.07,[-L/2+1+kw*(i+1),1.12,.5],pl),'#0d0d0f');
   for(const s of[-1,1])C(qb(.85,.75,W-.3,.15,[s*(L/2-.45),.72,0],pl),'#1b1c20');
   C(b.box(2.6,.04,1,[0,.88,-2.1],gl),'#31464d');for(let i=0;i<10;i++)C(qb(.6,.14,.36,.04,[(i<5?-8.4+i*1.1:2+i*.95),.9,-2],pl),i%4?'#55585e':'#8c2f2f');for(const x of[-10.7,-9.7])C(b.cyl(.3,.4,[x,1,-2],pl,null,{seg:18}),'#303238')});
  q.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(Xx,N,Z))});

 // ================= foam-wrapped package with the teal bin of papers tipped on top
 b.group([21.1,0,2.6],[0,4,0],()=>{const H=10.4,f=(u,v,o=0)=>{const t=u*Math.PI*2,y=H*Math.min(1,v/.82),q=v>.82?1-(v-.82)/.18:1,do2=Math.pow(Math.max(0,1-Math.pow(Math.max(0,y-6.8)/3.75,3.4)),.5),cs=Math.cos(t),sn=Math.sin(t),k=4.5,l=Math.pow(Math.pow(Math.abs(cs/2.6),k)+Math.pow(Math.abs(sn/4.3),k),-1/k)*(.5+.5*do2)*q;
   const w=.04*Math.sin(y*6.6+2.2*vn(cs*2,sn*2,y*.5))*(.5+.5*vn(cs*3,y*.8,sn*3))+.15*vn(cs*2.4,y*1.1,sn*2.4)+.13*fold(cs*1.3+y*.25,y*2.1,sn*1.3);return[cs*(l+w*q+o),y+(v>.82?.35*(1-q)+.25*vn(cs*3*q,sn*3*q,5):0),sn*(l+w*q+o)]};
  C(weld(b.surface((u,v)=>f(u,v),pl,32,52),32),'#c3c8c7',(x,y,z)=>(.88+.12*vn(x*1.5+z,y*3)+.1*vn(z*3,y*7))*(y<9.4&&Math.abs(y/.82-Math.round(y/.82))<.13?.66:1));
  lump([2,.7,2.6],[-.2,10.6,.3],film,68,{a:.34,k:60,n:20});b.surface((u,v)=>{const p=f(u,v*.74+.02,.14+.1*vn(u*14,v*5));return p},film,36,12)});
 b.group([22.2,12.2,-5.6],[0,-27,0],()=>b.group(null,[50,0,0],()=>{const A=2.5,B=3.7,H=6.4,T='#078c8b',rr=(s,t,q)=>{const a=A-.7+.7*s+q,c=B-.7+.7*s+q,k=11,cs=Math.cos(t),sn=Math.sin(t),l=Math.pow(Math.pow(Math.abs(cs/a),k)+Math.pow(Math.abs(sn/c),k),-1/k);return[cs*l,sn*l]};
  for(const q of[0,-.12])C(b.surface((u,v)=>{const[x,z]=rr(v,u*Math.PI*2,q);return[x,v*H,z]},pl,44,2),T,(x,y)=>q?.45+.5*y/H:.85+.15*y/H);
  C(b.surface((u,v)=>{const[x,z]=rr(0,u*Math.PI*2,0);return[x*v,.04,z*v]},pl,40,2),T);const a=[];for(let i=0;i<32;i++){const[x,z]=rr(1,i/32*Math.PI*2,.1);a.push([x,H,z])}C(b.tube(a,.15,pl,{closed:true,seg:60,sides:6}),T);
  for(const z of[-1,1]){const t=[];for(let i=0;i<18;i++){const a=i/18*Math.PI*2;t.push([Math.cos(a)*.75+Math.sign(Math.cos(a))*.45,H-1.3+Math.sin(a)*.32,z*(B-.1+.03)])}C(b.tube(t,.07,pl,{closed:true,seg:36,sides:5}),T);C(b.extrude(t.map(q=>[q[0],q[1]]),.2,[0,0,z*(B-.1)],pl,null,{bevel:0}),'#04201f')}
  // loose papers and a spiral notebook page curling over the edge
  for(let i=0;i<5;i++)C(b.surface((u,v)=>[-1.6+i*.5+.4*Math.sin(v*2+i)+.1*vn(u*3,v*3,i),.5+v*(5.9+i%3*.5),-3+u*(5.9-i*.4)],pl,8,10),['#efeee6','#e4dfcc','#f4f3ee','#d9dfe2','#efeadb'][i]);
  reg(b.surface((u,v)=>[-2.6+v*4.1+.3*Math.sin(u*3),H+.3+1.2*Math.sin(v*2.4)-.25*u,-3.7+u*5.4+.4*v],foil,18,16),'page');
  lump([1.5,1.2,1.5],[.9,H-.4,2],film,52,{a:.25,k:70,n:24});
 }));
 // black cord and cable ends trailing on the floor
 wire([[12.4,.16,9.6],[14.5,.16,8.2],[17.4,.16,8.8],[19.8,.16,10.6],[22.4,.16,9.4],[23.3,.2,6.6],[23.2,1.5,2]],.14,'#111214');wire([[16.2,.14,10.9],[18.6,.14,9.2],[21,.3,10.2],[23,.14,11.3]],.1,'#1b1c1f');
 b.group([12.6,.36,10.2],[0,36,0],()=>{C(qb(1.1,.7,1.3,.15,[0,0,0],pl),'#111214');for(const x of[-.25,.25])C(b.box(.06,.25,.6,[x,0,.9],me),'#c8a55a')});
 return b.g;
}
