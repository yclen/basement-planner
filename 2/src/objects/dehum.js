// White dehumidifier on a chrome wire shelf: cubby bins in the middle, a wash tub and cartons below.
export default function(kit,{w,h,d}){const{builder,M,drawTex,mat,rng,noise,THREE}=kit,b=builder(),V=(x,y,z)=>new THREE.Vector3(x,y,z);
 const D=THREE.DoubleSide,white=mat({color:'#eceef0',roughness:.34}),grey=M.plastic('#5f6366',.66),dark=M.plastic('#17181b',.6),seam=mat({color:'#a9aeb4',roughness:.8}),
  chrome=mat({color:'#94989d',roughness:.12,metalness:1}),yel=M.plastic('#f2e08c',.42),pur=M.plastic('#c2aeea',.42),tubM=M.plastic('#a3abb4',.5),
  card=mat({color:'#ad8352',roughness:.92,side:D}),cyan=M.plastic('#55cfdd',.35),red=M.plastic('#c3202b',.4),clear=mat({color:'#ccd3d7',opacity:.42,transparent:true,roughness:.14,side:D,depthWrite:false});
 // one sheet holds every printed label, so they cost one draw call
 const sheet=drawTex(1024,1024,(c,W,H)=>{const r=rng(9);c.clearRect(0,0,W,H);
  c.fillStyle='#bccac8';c.fillRect(0,0,420,860);c.strokeStyle='#8b9a98';c.lineWidth=4;c.strokeRect(6,6,408,848);c.fillStyle='#333b3b';
  const line=(y,a,z,s)=>{for(let x=a;x<z;){const n=r(8,34);c.fillRect(x,y,Math.min(n,z-x),s);x+=n+8}};
  for(let i=0;i<7;i++)line(34+i*26,70+r(0,50),350-r(0,50),14);for(let i=0;i<13;i++)line(240+i*19,50+r(0,60),370-r(0,60),8);
  c.lineWidth=7;c.strokeStyle='#333b3b';for(const x of[95,330]){c.beginPath();c.arc(x,540,27,0,7);c.stroke()}line(530,150,270,10);for(let i=0;i<5;i++)line(600+i*20,90+r(0,40),330-r(0,40),9);
  c.lineWidth=14;c.beginPath();c.moveTo(120,745);c.lineTo(142,790);c.lineTo(180,705);c.stroke();c.font='900 62px sans-serif';for(let i=0;i<6;i++)c.fillRect(170+i*32,745,22,52);line(812,120,360,8);line(715,200,320,12);
  c.fillStyle='#f4f5f4';c.fillRect(440,0,420,110);c.fillStyle='#22262a';for(let x=462;x<835;){const n=r(2,9);c.fillRect(x,16,n,56);x+=n+r(3,8)}line(86,500,800,10);
  c.fillStyle='#f6f6f2';c.fillRect(440,130,420,150);c.fillStyle='#22262a';for(let x=470;x<700;){const n=r(2,8);c.fillRect(x,150,n,62);x+=n+r(3,8)}line(230,470,830,14);line(254,470,700,10);
  c.fillStyle='#596067';for(let i=0;i<10;i++){const x=450+i*40;c.fillRect(x,310,8,38);if(i%2)c.fillRect(x,340,24,8);else{c.fillRect(x,310,24,8);c.fillRect(x,326,18,7)}}
  c.fillStyle='#8d9295';c.beginPath();c.roundRect(440,400,570,150,26);c.fill();c.fillStyle='#4a5154';c.beginPath();c.roundRect(650,424,150,100,10);c.fill();c.fillStyle='#677276';c.font='700 78px monospace';c.fillText('45',680,500);
  c.fillStyle='#767b7e';for(const x of[480,540,600,840,900,960]){c.beginPath();c.arc(x,466,19,0,7);c.fill();c.fillRect(x-22,500,44,6)}
  c.fillStyle='#be9663';c.fillRect(440,580,400,90)}),prints=M.decal(sheet,.55);
 /** Plane showing part of the sheet (pixels). */
 const print=(W,H,at,[x,y,q,r],rot)=>{const e=b.plane(W,H,at,prints,rot),u=e.geometry.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,(x+u.getX(i)*q)/1024,1-(y+(1-u.getY(i))*r)/1024);return e};
 /** Rounded-rectangle shell from rows of [inset,y], outside first, so tubs get a real lip and thickness. */
 const shell=(hw,hd,r,rows,m,cs=7)=>{const n=4*(cs+1),
  // corner order: +x+z has to start at angle -90
   P=(k,i)=>{k=((k%n)+n)%n;const q=k/(cs+1)|0,a=((q-1)*90+(k%(cs+1))/cs*90)*Math.PI/180,X=Math.max(0,hw-i),Z=Math.max(0,hd-i),R=Math.min(Math.max(.02,r-i),X,Z),sx=[1,1,-1,-1][q],sz=[1,-1,-1,1][q];return[sx*(X-R)+R*Math.cos(a),sz*(Z-R)-R*Math.sin(a)]};
  return b.surface((u,v)=>{const R=rows[Math.round(v*(rows.length-1))],p=P(Math.round(u*n),R[0]);return[p[0],R[1],p[1]]},m,n,rows.length-1)};

 // ---------------- wire shelf ----------------
 const px=w/2-.6,pz=d/2-.6,top=34.4,shelves=[3.1,15.6,27.8];
 for(const x of[-px,px])for(const z of[-pz,pz])b.group([x,0,z],null,q=>{q.scale.set(.87,1,.87);// crisp sleeves over a thinner core leave the notch ring every inch
  b.cyl(.46,top-.6,[0,top/2+.2,0],seam,null,{seg:12,open:true});for(let y=.5;y<top-.2;y++){const e=Math.min(y+.945,top-.05);if(!shelves.some(k=>y>k-1.5&&e<k+.2))b.cyl(.54,e-y,[0,(y+e)/2,0],chrome,null,{seg:16,open:true})}
  b.lathe([[0,0],[.52,0],[.62,.12],[.62,.5],[.5,.62],[.43,.64]],[0,0,0],dark,null,14);b.cyl(.56,.3,[0,top-.02,0],dark,null,{r2:.48,seg:16});
  for(const y of shelves){b.lathe([[.5,-1.5],[.66,-1.5],[.68,-1.35],[.61,.2],[.58,.28],[.5,.28]],[0,y,0],chrome,null,16);b.lathe([[.5,-1.95],[.6,-1.9],[.6,-1.5],[.5,-1.5]],[0,y,0],dark,null,14);b.cyl(.58,.22,[0,y+.36,0],dark,null,{seg:14})}})
 for(const y of shelves){const zig=(A,B,n)=>{for(let i=0;i<n;i++){const p=A.clone().lerp(B,i/n),q=A.clone().lerp(B,(i+1)/n);p.y=y-(i%2?.1:1.2);q.y=y-(i%2?1.2:.1);b.bar(p,q,.07,chrome,{seg:6})}};
  for(const s of[-1,1]){for(const k of[0,1.3]){b.bar([-px+.5,y-k,s*pz],[px-.5,y-k,s*pz],.13,chrome,{seg:8});b.bar([s*px,y-k,-pz+.5],[s*px,y-k,pz-.5],.13,chrome,{seg:8})}
   zig(V(-px+.7,y,s*pz),V(px-.7,y,s*pz),18);zig(V(s*px,y,-pz+.7),V(s*px,y,pz-.7),12)}
  for(let i=1;i<17;i++){const z=-pz+i*2*pz/17;b.bar([-px,y+.1,z],[px,y+.1,z],.07,chrome,{seg:6})}for(const x of[-px/3,px/3])b.bar([x,y-.05,-pz],[x,y-.05,pz],.11,chrome,{seg:6})}

 // ---------------- dehumidifier ----------------
 const H=25.6,hw=8.1,zf=5.75,zb=-5.75,bow=1.15,rc=1.5,sp=new THREE.Path();
 sp.moveTo(0,zf);sp.quadraticCurveTo(hw*.5,zf,hw-rc,zf-bow);sp.quadraticCurveTo(hw,zf-bow-rc*bow/(hw/2-rc),hw,zf-bow-rc*1.5);sp.lineTo(hw,zb+.9);sp.quadraticCurveTo(hw,zb,hw-.9,zb);sp.lineTo(0,zb);
 const O=sp.getSpacedPoints(400),L=sp.getLength(),kf=y=>{const t=y/H;return t<.6?1-.085*((.6-t)/.6)**2:1-.03*((t-.6)/.4)**2};
 /** Point on the skin: s inches around from the front middle (right is +), y up, o outward. */
 const P=(s,y,o=0)=>{s=((s+L)%(2*L)+2*L)%(2*L)-L;const g=Math.sign(s)||1,f=Math.abs(s)/L*400,i=Math.min(399,f|0),A=O[i],B=O[i+1],q=f-i,a=O[Math.max(0,i-1)],c=O[Math.min(400,i+2)],tx=c.x-a.x,tz=c.y-a.y,l=Math.hypot(tx,tz)||1,k=kf(y);
  return[g*((A.x+(B.x-A.x)*q)*k+o*-tz/l),y,zb+(A.y+(B.y-A.y)*q-zb)*k+o*tx/l]};
 const sAt=z=>{for(let i=80;i<400;i++)if(O[i].x>hw-.05&&O[i].y<=z)return i/400*L;return L/2};
 const skin=(s0,s1,rows,n,m)=>b.surface((u,v)=>{const r=rows[Math.round(v*(rows.length-1))];return P(s0+(s1-s0)*u,r[0],r[1]||0)},m,n,rows.length-1);
 const line=(pts,m=seam,r=.035,o=-.005)=>b.tube(pts.map(([s,y])=>P(s,y,o)),r,m,{sides:5,seg:pts.length*3,tension:.3});
 const Y=(a,z,n)=>Array.from({length:n+1},(_,i)=>[a+(z-a)*i/n]);
 b.group([-2.7,shelves[2]+.45,-1.75],[0,-1,0],()=>{
  const s0=sAt(2.2),s1=sAt(-1.75),y0=12,y1=23.6,low=[[0,-1.1],[.02,-.8],[.12,-.42],[.32,-.16],[.6,-.03],...Y(.95,y0,10)],hi=[...Y(y1,H-.42,2),[H-.2,-.04],[H-.06,-.13],[H,-.28],[H-.1,-.34],[H-.3,-.36]];
  skin(s1,2*L+s0,[...low,...Y(y0,y1,8).slice(1),...hi.slice(1)],120,white);skin(s0,s1,low,6,white);skin(s0,s1,hi,6,white);
  // vented panel with real slots
  const sh=new THREE.Shape([[s0,y0],[s1,y0],[s1,y1],[s0,y1]].map(q=>new THREE.Vector2(...q))),W=.28,pitch=(s1-s0-.5)/7;
  for(let r=0;r<3;r++)for(let i=0;i<7;i++){const x=s0+.25+pitch*(i+.5),a=12.45+r*3.72,z=a+3.35,q=W/2,o=new THREE.Path();o.moveTo(x-q,a+q);o.absarc(x,z-q,q,Math.PI,0,true);o.absarc(x,a+q,q,0,-Math.PI,true);sh.holes.push(o)}
  const g=new THREE.ExtrudeGeometry(sh,{depth:.1,bevelEnabled:false,curveSegments:6}),p=g.attributes.position,N=g.attributes.normal,face=[];for(let i=0;i<p.count;i++)face.push(N.getZ(i)>.9);
  for(let i=0;i<p.count;i++){const s=p.getX(i),y=p.getY(i);p.setXYZ(i,...P(s,y,p.getZ(i)-.1));p.needsUpdate=true}
  g.computeVertexNormals();for(let i=0;i<p.count;i++)if(face[i]){const y=p.getY(i);N.setXYZ(i,1,-hw*(kf(y+.1)-kf(y-.1))/.2,0)};b.add(g,white);
  skin(s0-.9,s1+1,Y(y0-.3,y1+.3,3).map(q=>[q[0],-.55]),4,dark);
  skin(s0+1.5,s0+2.3,Y(y0,y1,2).map(q=>[q[0],-.5]),2,grey);
  for(const q of[s0,s1])skin(q-.13,q+.13,Y(y0-.1,y1+.1,12).map(q=>[q[0],-.05]),2,white);
  // seams: body halves, bucket, base
  const sv=sAt(-2.05),sb=sAt(1.9),F=[];for(const g of[-1,1]){line([[g*sv,H-.3],[g*sv,20],[g*sv,14],[g*sv,8],[g*sv,4.3],[g*(sv-.15),3.2],[g*(sv-.7),2.35],[g*(sv-1.9),1.75],[g*(sv-3.4),1.5]])}
  for(let s=-(sv-3.4);s<=sv-3.3;s+=(2*sv-6.8)/24)F.push([s,1.5-.25*Math.cos(s/sv*1.5)]);line(F,seam,.04);
  const T=[[-sb-.25,10.6],[-sb-.2,11.45],[-sb+.1,11.75]];for(let i=0;i<=24;i++)T.push([(-sb+.5)+(2*sb-1)*i/24,11.8]);T.push([sb-.1,11.75],[sb+.2,11.45],[sb+.25,10.6]);line(T,seam,.045);
  for(const g of[-1,1]){const a=g*(sb+.1),c=g*(sb+1.05);line([[a,9.8],[a,6],[a,2.9]],seam,.05,-.01);line([[a,9.8],[c,9.65]],seam,.03);line([[c,9.65],[c,6],[c,2.9]],white,.06,.0);line([[a,2.9],[c,2.85]],white,.05,0)}
  // front window ring and engraved name
  {const c=V(...P(0,6.35,0));b.group(c,[92.5,0,0],()=>{b.lathe([[1.88,-.2],[1.86,.11],[1.78,.17],[1.46,.17],[1.38,.13],[1.36,.02]],[0,0,0],dark,null,56);b.lathe([[1.38,0],[1.33,.05],[1.1,.085],[0,.1]],[0,0,0],white,null,48)})}
  // name strip, following the curve of the front
  skin(-1.55,1.55,[[23.24,-.02],[23.25,.035],[23.28,.045],[23.4,.045],[23.43,.035],[23.44,-.02]],10,seam);for(const q of[-1.55,1.55])b.ball(.095,P(q,23.34,-.045),seam);
  // rating label, barcode, screw, moulded dot
  const on=(W,HH,z,y,r)=>{const q=P(sAt(z),y,.035),t=(P(sAt(z),y+2)[0]-P(sAt(z),y-2)[0])/4;print(W,HH,q,r,[0,90,0]).rotateX(-Math.atan(t))};
  on(2.15,5,-4.15,7.95,[0,0,420,860]);on(1.75,.5,-4.3,4.7,[440,0,420,110]);
  for(const[z,y]of[[.35,1.02],[-3.1,8.2]]){const q=P(sAt(z),y,0);b.cyl(.13,.09,q,y>2?white:chrome,[0,0,90],{seg:12})}
  // charcoal lid: dished, with control strip and fold-down handle
  b.surface((u,v)=>{const q=P(-L+2*L*u,H-.12,-.33),k=1-v;return[q[0]*k,H-.12+.34*(1-k**3),(q[2]-.2)*k+.2]},grey,96,10);
  print(7.4,1.7,[-1.6,H+.15,3.35],[440,400,570,150],[-85,0,0]);
  b.rbox(4.3,.12,1.9,.05,[.3,H+.16,-2.1],grey,null,2);b.rbox(3.7,.06,1.2,.03,[.3,H+.215,-2.1],dark,null,2);b.rbox(3.5,.08,.62,.04,[.3,H+.23,-2.32],seam,[6,0,0],2);
  // back: filter frame and louvres
  b.rbox(12.4,13,.16,.07,[0,17,zb-.02],white);b.box(11.4,12,.1,[0,17,zb-.1],dark);for(let i=0;i<24;i++)b.box(11.4,.2,.14,[0,11.3+i*.5,zb-.13],white,[-20,0,0]);for(const x of[-3.8,0,3.8])b.box(.2,12,.16,[x,17,zb-.13],white);b.cyl(.7,.3,[-5,4.5,zb+.05],dark,[90,0,0],{seg:20});
  // dark base pan and swivel casters hanging through the wires
  skin(-L,L,[[-.4,-1.6],[-.38,-.95],[.1,-.9]],90,dark);b.box(11,.1,7.6,[0,-.38,-1],dark);
  for(const x of[-5.6,5.6])for(const z of[-4.1,2.9]){b.cyl(.35,.5,[x,-.35,z],seam,null,{seg:12});b.cyl(.68,.75,[x,-1.15,z+.2],dark,[0,0,90],{seg:22});b.cyl(.3,.82,[x,-1.15,z+.2],seam,[0,0,90],{seg:14})}
  // power cord
  b.cyl(.28,.3,[7,3.9,zb+.1],white,[90,0,0],{seg:12});b.tube([[7,3.9,zb],[7.6,4.4,zb-.1],[8.9,5,zb+.1],[10,4.4,zb+.1],[10.1,3.3,zb+.05],[9.2,2.2,zb],[7.6,1.6,zb-.05],[6,1.2,zb-.1],[4.6,.6,zb+.1],[3.6,.25,zb+.1],[2.6,-.2,zb+.2]],.15,white,{sides:8,seg:60});
 });

 // ---------------- middle shelf: three cubby bins ----------------
 const mid=shelves[1]+.18,bin=(at,rot,m,fn)=>b.group(at,rot,()=>{const X=3.95,Z=7.1,h=5.7;
  shell(X,Z,1.05,[[99,0],[1.2,0],[.82,.05],[.68,.22],[.4,4.9],[.36,5.05],[.06,5.08],[0,5.15],[0,5.5],[.05,h-.03],[.14,h],[.4,h],[.5,h-.05],[.54,h-.2],[.8,.4],[.95,.2],[1.3,.16],[99,.16]],m,8);
  for(const s of[-1,1]){for(const x of[-2.2,2.2])b.box(.1,.75,.34,[x,4.75,s*(Z-.28)],m);for(const z of[-4.4,4.4])b.box(.34,.75,.1,[s*(X-.28),4.75,z],m);b.rbox(2.2,.28,.16,.06,[0,5.02,s*(Z-.03)],m,null,2)}fn&&fn()});
 const carton=(x,y,z,at,rot)=>b.group(at,rot,()=>{b.rbox(x,y,z,.07,[0,0,0],card,null,2);b.box(x*.99,.015,.04,[0,y/2,0],dark);print(x+.02,1.5,[0,y/2+.02,0],[450,590,380,70],[-90,0,0]);for(const s of[-1,1])print(1.5,y*.35,[s*(x/2+.02),y*.325,0],[450,590,380,70],[0,s*90,0])});
 const r=rng(41),
  // loose cords: each one wanders round a drifting, tilted loop, so it reads as coiled cable and not as scribble
  tangle=(c,s,n,m,k=.07)=>{for(let j=0;j<n;j++){const p=[],a0=r(0,6.28),dir=r()<.5?-1:1,R=r(.45,.8),ox=r(-.25,.25),oz=r(-.25,.25),tx=r(-.5,.5),tz=r(-.5,.5),N=r()<.5?9:13;
   for(let i=0;i<N;i++){const a=a0+dir*i*.82,q=R*(1+r(-.13,.13)+(i===N-1?.35:0)),x=Math.cos(a)*q+ox,z=Math.sin(a)*q+oz;p.push([c[0]+x*s[0],c[1]+s[1]*(r(-.12,.12)+tx*x+tz*z+j/n*.8-.4),c[2]+z*s[2]])}b.tube(p,k,m,{sides:5,seg:N*3})}};
 /** Crumpled lump: squashed sphere pushed around by noise. */
 const lump=(at,R,m,amp=.18,k=14,sd=0,nu=26,nv=16,pw=.7)=>b.surface((u,v)=>{const a=u%1*Math.PI*2,t=(v-.5)*Math.PI,c=Math.cos(t),S=q=>Math.sign(q)*Math.abs(q)**pw,x=S(Math.sin(a))*c**pw,y=S(Math.sin(t)),z=S(Math.cos(a))*c**pw,K=k*2.6,n=1+amp*(noise(x*K+sd,z*K+y*K*1.3+sd*2)-.9*Math.abs(noise(x*K*1.7+y*K+sd,z*K*1.9-y*K)));return[at[0]+x*R[0]*n,at[1]+y*R[1]*n,at[2]+z*R[2]*n]},m,nu,nv);
 b.box(4.4,.1,d-1.8,[-9,mid-.02,0],dark);
 bin([-7.4,mid+.05,-.8],[0,2,0],yel,()=>{lump([0,2.4,0],[2.9,2,5.8],card,.2,12,3);lump([-.8,4.5,3.6],[1.7,.8,1.6],white,.25,18,11,30,18)});
 // middle bin: a white folded box on a bag of small parts, loose cords, and a flat carton at the back
 bin([-.75,mid+.02,.7],[0,-1.5,0],yel,()=>{lump([-.2,2,0],[2.9,1.7,5.8],dark,.2,14,7);
  b.group([-.75,5.5,4],[13,24,-9],()=>{b.rbox(3.7,1.5,3.9,.06,[0,0,0],white,null,2);b.box(3.6,.04,1.5,[.1,.98,1.35],white,[-18,0,0]);b.box(3.72,.02,.03,[0,.76,.1],seam);b.box(.9,.02,.12,[.3,.77,-.9],dark)});
  lump([1,4.6,1.4],[2,1.3,2.5],clear,.4,24,31,32,20);lump([1,4.1,1.5],[1.3,.8,1.8],dark,.35,22,15,26,16);tangle([1.2,4.9,1.8],[1,.5,1.2],2,red,.08);
  tangle([.2,5.4,-.6],[1.9,1.3,1.5],5,dark,.06);b.group([.3,4.9,-4.1],[-5,9,3],()=>{b.rbox(5.2,2.4,4.4,.07,[0,0,0],card,null,2);b.box(5.1,.015,.04,[0,1.2,0],dark)})});
 bin([7.1,mid,.35],[0,1,0],pur,()=>{lump([0,1.7,0],[2.9,1.5,5.9],dark,.25,16,13);tangle([.9,4.9,-4.4],[2,1.1,1.6],7,dark,.085);tangle([-2,4.9,4.6],[.9,1.1,1.2],3,white);lump([.4,3.9,-5],[2.2,.8,1.2],card,.3,16,5,24,14);lump([2,3.6,4.6],[1.3,.9,1.6],dark,.3,20,27,24,14);
  b.group([-.1,5.15,.6],[4,-15,-6],()=>{b.rbox(5.5,3.1,7.2,.07,[0,0,0],card,null,2);b.box(.035,.015,7.1,[-1.1,1.55,0],dark);for(const s of[-1,1])b.box(5.45,.03,.015,[0,1.15,s*3.6],dark)})});
 // zip bag with its red slider, slumped over the two yellow bins
 const fold=(x,y)=>{x*=3.4;y*=3.4;const a=noise(x,y),c=noise(x*2.3+50,y*2.1+17);return 1-2.6*Math.abs(a)+.5-1.3*Math.abs(c)};
 b.surface((u,v)=>{const z=5-9.6*v,y=21.9+3.7*v,n=fold(u*34+9,v*52),e=Math.min(1,u*5);return[-9.8+2.1*v+5.2*u+.42*n*e,y+1*u*Math.sin(u*2.8)-3.3*u*u*(.6+v*.55)+.5*n*e,z+.5*noise(v*40,u*30)*e-.5*u*(v-.5)]},clear,40,50);
 b.surface((u,v)=>{const z=5-9.6*v,y=21.9+3.7*v,n=fold(u*30+60,v*44),e=Math.min(1,u*5);return[-9.8+2.1*v+3.9*u+.3*n*e,y-3.6*u+.42*n*e,z]},clear,20,30);
 b.tube([[-9.85,21.85,5.1],[-9.3,22.8,2.5],[-8.7,23.8,-.2],[-8.2,24.8,-2.6],[-7.7,25.6,-4.6]],.17,red,{sides:8,seg:30});

 // ---------------- bottom shelf ----------------
 const lo=shelves[0]+.18;
 // deep grey tub that fills the shelf from front to back, with a carton resting on its front rim
 b.group([-3,lo,-.25],[0,3,0],()=>shell(8,6.95,4.4,[[99,0],[1.9,0],[1.55,.1],[1.35,.35],[.5,6.4],[.45,6.55],[.06,6.5],[0,6.6],[0,6.95],[.08,7.1],[.34,7.15],[.55,7.05],[.68,6.8],[1.55,.5],[1.85,.3],[99,.28]],tubM,9));
 lump([-3,lo+3.6,-1],[5.6,2.5,4.4],dark,.2,12,44,34,18);b.group([-5,lo+8.6,4],[-6,-9,-4],()=>{b.rbox(7.2,2.7,5.6,.07,[0,0,0],card,null,2);b.box(7.1,.015,.04,[0,1.35,0],dark);b.box(.015,.7,.4,[3.6,.4,.9],dark)});
 tangle([.4,lo+6.1,-2.4],[2.4,.9,2.4],4,dark);lump([-5.4,lo+6,-3.2],[2.2,1.1,2],clear,.35,22,52,30,18);
 /** Lower a tilted thing until it touches height y. */
 const settle=(y,g)=>{g.updateMatrixWorld(true);g.position.y+=y-new THREE.Box3().setFromObject(g,true).min.y;return g};
 // open carton tipped back on its lower front edge: mouth up and forward, label on the right side
 settle(lo+.1,b.group([8,lo+5,2.75],[41,5,4],()=>{const x=5.2,y=5.4,z=7.6,t=.14;b.box(x,t,z,[0,-y/2,0],card);b.box(x,y,t,[0,0,-z/2],card);b.box(x,y,t,[0,0,z/2],card);b.box(t,y,z,[-x/2,0,0],card);b.box(t,y,z,[x/2,0,0],card);
  // flaps: right one folded in over the mouth, left one up, back one standing, front one bent down and creased
  b.box(2,t,z-.2,[x/2-.93,y/2+.22,0],card,[0,0,-12]);b.box(1.9,t,z-.3,[-x/2-.42,y/2+.8,0],card,[0,0,-62]);b.box(x-.3,t,1.9,[0,y/2+.85,-z/2-.3],card,[68,0,0]);
  b.surface((u,v)=>{const q=noise(u*40,v*30+8);return[(u-.5)*(x-.1),y/2+.1-.35*v-.55*v*v+.22*q*v,z/2+.07+1.5*v+.2*q*v]},card,14,8);
  b.box(.015,.05,z-.1,[x/2+t/2,-y/2+.35,0],dark);print(3.3,1.2,[x/2+t/2+.03,-.5,-.6],[440,130,420,150],[0,90,0])}));
 // poly bag of dark parts with papers in it, kraft paper crumpled behind, a black strap
 lump([8.3,lo+2.25,-2.6],[2.25,1.45,2.4],dark,.24,20,71,34,20);tangle([8.3,lo+2.9,-2.6],[1.7,.6,1.8],3,dark,.09);
 b.surface((u,v)=>{const a=u%1*Math.PI*2,t=(v-.5)*Math.PI,c=Math.cos(t)**.7,x=Math.sin(a)*c,z=Math.cos(a)*c,y=Math.sign(t)*Math.abs(Math.sin(t))**.75,n=1+.09*fold(x*30+90,z*30+y*24);return[8.3+2.5*x*n,lo+2.3+(y<0?2.1:2.2)*y*n,-2.6+2.75*z*n]},clear,44,24);
 for(const[x,y,z,a]of[[8.9,4.35,-1.9,[18,30,-20]],[7.9,4.3,-2.9,[-14,-12,16]]])b.box(1.5,.04,1.9,[x,lo+y,z],white,a);
 b.surface((u,v)=>{const n=fold(u*36+5,v*30+70),e=Math.sin(Math.PI*u)*Math.sin(Math.PI*v);return[6.2+4.8*u+.25*n*e,lo+.08+(1.1+.9*v)*e**.45+.55*Math.max(-.8,n)*e,-7.3+4.1*v*(1-.15*u)+.25*n*e]},card,34,26);
 b.rbox(1.4,.18,3.6,.08,[10.2,lo+.1,.9],dark,[0,8,0]);
 // scalloped pet bowl under the corner
 b.group([7.2,0,3.85],[0,28,0],()=>{const R=(q,o)=>3.85-.95*q**1.15-.35*q**6-o;b.surface((u,v)=>{const a=u*Math.PI*2,n=Math.max(0,Math.cos(a*1.5+.2))**14,y0=1.15*n,q0=v<.5?v*2:2-v*2,q=y0/2.75+(1-y0/2.75)*q0,r1=R(q,v<.5?0:.13);return[Math.sin(a)*r1,2.75*q,Math.cos(a)*r1]},cyan,72,12);b.lathe([[2.55,2.74],[2.42,2.8],[2.25,2.74],[2.1,2.5],[0,2.45]],[0,0,0],cyan,null,48)});
 // coloured plastics share one material through vertex colours: one draw call instead of five
 const plas=mat({color:'#ffffff',vertexColors:true,roughness:.44,bumpMap:yel.bumpMap,bumpScale:.25}),set=new Set([yel,pur,tubM,cyan,red]);
 b.g.traverse(e=>{if(!e.isMesh||!set.has(e.material))return;const c=e.material.color,n=e.geometry.attributes.position.count,a=new Float32Array(n*3);for(let i=0;i<n;i++)a.set([c.r,c.g,c.b],i*3);e.geometry.setAttribute('color',new THREE.BufferAttribute(a,3));e.material=plas});
 return b.g}
