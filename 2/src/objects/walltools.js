// Three long tools leaning on the wall (the wall is -z): red telescoping spin mop (its wringer bucket stands beside it in the photos), yellow D-grip snow shovel with a bent shaft, and a long wooden handle that ends in a steel digging blade.
export default function(kit){
 const{builder,M,mat,TEX,THREE,drawTex,rng,noise,pixelTex}=kit,b=builder(),r=rng(4410),{sin,cos,PI,abs,min,max,sqrt,pow}=Math,DS=THREE.DoubleSide,V=(x,y,z)=>new THREE.Vector3(x,y,z);
 const S=(a,c,t)=>{t=min(1,max(0,(t-a)/(c-a)));return t*t*(3-2*t)},L=(a,c,t)=>a+(c-a)*t;
 // ---- materials
 const yel=mat({color:'#ee9600',metalness:.38,envMapIntensity:.6,roughness:.42,bumpMap:TEX.grain(),bumpScale:.15,side:DS}),blk=mat({color:'#101113',roughness:.3,metalness:.2,roughnessMap:TEX.smudge()}),
  red=mat({color:'#7d0611',roughness:.3,roughnessMap:TEX.smudge(),side:DS}),char=M.plastic('#2a2b2e',.55),tube=mat({color:'#4b4d52',roughness:.36,metalness:.55,roughnessMap:TEX.smudge()}),dark=blk,
  bore=mat({color:'#e8380a',roughness:.5,emissive:'#7a1800',emissiveIntensity:.5}),
  steel=mat({color:'#a9a69f',roughness:.5,metalness:.7,roughnessMap:TEX.smudge(),side:DS});
 // worn round ash handle: long grain, darker hand grime near the top
 const ash=drawTex(256,2048,(c,W,H)=>{const q=rng(91);c.fillStyle='#a06a43';c.fillRect(0,0,W,H);for(let i=0;i<420;i++){const x=q(0,W),l=q(200,1500),y=q(-300,H);c.strokeStyle=q()<.6?`rgba(78,42,22,${q(.05,.24)})`:`rgba(214,160,112,${q(.05,.22)})`;c.lineWidth=q(.6,3.4);c.beginPath();c.moveTo(x,y);c.bezierCurveTo(x+q(-7,7),y+l*.3,x+q(-7,7),y+l*.6,x+q(-5,5),y+l);c.stroke()}
   const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'rgba(58,32,20,.5)');g.addColorStop(.12,'rgba(70,38,24,.26)');g.addColorStop(.5,'rgba(70,38,24,0)');g.addColorStop(.9,'rgba(60,36,24,.12)');g.addColorStop(1,'rgba(40,26,18,.55)');c.fillStyle=g;c.fillRect(0,0,W,H);
   for(let i=0;i<70;i++){c.fillStyle=`rgba(40,22,14,${q(.12,.45)})`;c.fillRect(q(0,W),q(0,H),q(1,4),q(4,34))}}),wood=mat({map:ash,roughness:.62,bumpMap:ash,bumpScale:.5});
 // digging blade: dull steel with rust and dried dirt
 const rust=drawTex(512,512,(c,W,H)=>{const q=rng(17),d=c.createImageData(W,H);for(let y=0,n=0;y<H;y++)for(let x=0;x<W;x++,n+=4){const a=noise(x*.22,y*.22),e=noise(x*.9+40,y*.5),f=noise(x*3,y*3),k=min(.75,max(0,a*.8+e*.5-.08-y/H*.2)),g=84+e*12+f*7+y/H*22;d.data[n]=L(g,96+f*24,k);d.data[n+1]=L(g-4,68+f*20,k);d.data[n+2]=L(g-9,48+f*16,k);d.data[n+3]=255}c.putImageData(d,0,0);
   for(let i=0;i<160;i++){c.strokeStyle=`rgba(205,202,196,${q(.06,.28)})`;c.lineWidth=q(.5,1.6);const x=q(0,W),y=q(H*.45,H);c.beginPath();c.moveTo(x,y);c.lineTo(x+q(-14,14),y+q(14,90));c.stroke()}}),blade=mat({map:rust,roughness:.6,metalness:.45,bumpMap:TEX.pebble(),bumpScale:.3,side:DS});
 // orange-yellow poly scoop with scrapes and salt marks toward the cutting edge (v=0 is the bottom)
 const poly=drawTex(1024,1024,(c,W,H)=>{const q=rng(55);c.fillStyle='#e48a00';c.fillRect(0,0,W,H);const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'rgba(170,70,0,.35)');g.addColorStop(.6,'rgba(240,130,10,0)');g.addColorStop(1,'rgba(255,160,40,.25)');c.fillStyle=g;c.fillRect(0,0,W,H);
   for(let i=0;i<420;i++){const y=H*(1-pow(q(),2)*.75),x=q(0,W);c.strokeStyle=q()<.55?`rgba(122,62,8,${q(.06,.3)})`:`rgba(255,224,160,${q(.08,.36)})`;c.lineWidth=q(.5,2.2);c.beginPath();c.moveTo(x,y);c.lineTo(x+q(-18,18),y-q(20,150));c.stroke()}
   for(let i=0;i<110;i++){c.fillStyle=`rgba(52,32,16,${q(.15,.6)})`;c.beginPath();c.ellipse(q(0,W),H*(1-pow(q(),1.7)*.9),q(1,5),q(1,7),q(0,3),0,7);c.fill()}
   c.fillStyle='rgba(60,42,24,.2)';for(let i=0;i<26;i++)c.fillRect(q(0,W),H-q(4,26),q(10,90),q(3,22))}),scoopM=mat({map:poly,metalness:.38,envMapIntensity:.6,roughness:.42,side:DS,bumpMap:TEX.grain(),bumpScale:.12});
 // microfiber strands: twisted, off-white, grey with use toward the ends
 const yarn=mat({roughness:1,map:drawTex(512,64,(c,W,H)=>{const q=rng(71);c.fillStyle='#b9b5aa';c.fillRect(0,0,W,H);const g=c.createLinearGradient(0,0,W,0);g.addColorStop(.35,'rgba(96,92,86,0)');g.addColorStop(1,'rgba(88,84,78,.6)');c.fillStyle=g;c.fillRect(0,0,W,H);for(let x=-64;x<W;x+=15){c.strokeStyle=`rgba(62,58,52,${q(.2,.5)})`;c.lineWidth=4;c.beginPath();c.moveTo(x,0);c.lineTo(x+40,H);c.stroke();c.strokeStyle='rgba(240,238,230,.4)';c.beginPath();c.moveTo(x+7,0);c.lineTo(x+47,H);c.stroke()}})});
 // shaft label: yellow wrap, scribbled print, bar code, white panel
 const lab=mat({roughness:.4,metalness:.3,map:drawTex(512,1024,(c,W,H)=>{const q=rng(33);c.fillStyle='#e8a200';c.fillRect(0,0,W,H);for(const o of[0,W/2]){c.save();c.beginPath();c.rect(o,0,W/2,H);c.clip();c.translate(o,0);
   c.fillStyle='#f4ecd2';c.fillRect(0,0,W,70);c.fillStyle='#15130f';c.fillRect(0,70,W,9);c.save();c.translate(128,250);c.rotate(-PI/2);c.font='italic 900 84px sans-serif';c.textAlign='center';c.fillText('SNO',0,10);c.font='700 30px sans-serif';c.fillText('▮▮▯ ▮▯▮▮',0,60);c.restore();
   for(let i=0;i<7;i++){c.fillRect(26,420+i*17,q(90,200),6)}c.fillStyle='#15130f';c.fillRect(0,566,W,150);c.fillStyle='#f6f3ea';c.fillRect(22,584,212,112);c.fillStyle='#111';for(let x=34;x<220;x+=q(5,11))c.fillRect(x,594,q(1.5,5),78);c.fillRect(60,680,130,7);
   c.fillStyle='#15130f';for(let i=0;i<5;i++)c.fillRect(30,742+i*15,q(80,190),5);c.beginPath();c.moveTo(128,838);c.lineTo(176,922);c.lineTo(80,922);c.fill();c.fillStyle='#e8a200';c.fillRect(124,866,8,30);c.fillRect(124,902,8,8);c.fillStyle='#15130f';c.fillRect(0,950,W,12);c.restore()}
   c.strokeStyle='rgba(255,255,255,.5)';for(let i=0;i<24;i++){c.lineWidth=q(1,4);const x=q(0,W),y=q(0,H);c.beginPath();c.moveTo(x,y);c.lineTo(x+q(-20,20),y+q(10,60));c.stroke()}})});
 // ---- helpers
 /** group whose +y runs along `dir`, turned so its +z stays near `face` */
 const frame=(at,dir,face,fn)=>{const y=dir.clone().normalize(),x=V().crossVectors(y,face).normalize(),z=V().crossVectors(x,y),g=b.group(at,null,fn);g.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x,y,z));return g};
 /** closed sweep along points with an elliptical section: size(t) -> [across, depth] */
 const sweep=(pts,ref,size,m,nu=40,nv=20)=>{const c=new THREE.CatmullRomCurve3(pts.map(p=>V(...p)),false,'centripetal');return b.surface((u,v)=>{const t=1-v,p=c.getPointAt(t),T=c.getTangentAt(t),B=V(...ref).addScaledVector(T,-V(...ref).dot(T)).normalize(),Nn=V().crossVectors(T,B),[w,d]=size(t),a=u*2*PI;p.addScaledVector(Nn,-cos(a)*w).addScaledVector(B,sin(a)*d);return p.toArray()},m,nv,nu)};

 // ================= snow shovel =================
 const yaw=15*PI/180,face=V(sin(yaw),.12,cos(yaw)).normalize(),C=[4.6,0,.95];
 const top=V(1.2,49.2,-3.15),elbow=V(9.5,18.5,.05),low=V(4.49,16.9,-.84),foot=V(4.49,10.5,-.84),ax=top.clone().sub(elbow).normalize();
 {const u=ax.clone().negate(),w=low.clone().sub(elbow).normalize(),n=2.3,p1=elbow.clone().addScaledVector(u,-n),c=new THREE.CurvePath(),q=(a,m,e)=>c.add(new THREE.QuadraticBezierCurve3(a,m,e)),l=(a,e)=>c.add(new THREE.LineCurve3(a,e)),
   p2=elbow.clone().addScaledVector(w,n),p3=low.clone().addScaledVector(w,-2),p4=low.clone().add(V(0,-2,0));q(p1,elbow,p2);l(p2,p3);q(p3,low,p4);l(p4,foot);b.add(new THREE.TubeGeometry(c,64,.52,24,false),blk);b.bar(top.clone().addScaledVector(ax,-.5).toArray(),p1.toArray(),.52,blk,{seg:32})}
 const on=d=>top.clone().addScaledVector(ax,-d);
 frame(on(11).toArray(),ax,face,()=>{b.add(new THREE.CylinderGeometry(.545,.545,7,40,1,true),lab,[0,0,0],[0,-70,0])});
 // D grip: collar, two flattened arms, hollow crossbar
 frame(top.toArray(),ax,face,()=>{
  b.lathe([[.5,-2.8],[.64,-2.8],[.69,-2.72],[.7,-1.6],[.74,-.5],[.78,.3],[.72,.95],[.5,1.35],[.02,1.5]],[0,0,0],yel,null,40);
  for(const s of[-1,1])sweep([[s*.2,-.7,0],[s*.4,.5,0],[s*.98,1.65,0],[s*1.68,2.75,0],[s*2.08,3.8,0],[s*2.12,4.62,0]],[0,0,1],t=>[L(.44,.42,S(0,.45,t))+.06*Math.exp(-pow((t-.55)/.2,2)),L(.66,.56,S(0,.5,t))],yel,44,24);
  // web in the crotch
  b.extrude([[-.8,1.95],[-.35,1.6],[0,1.48],[.35,1.6],[.8,1.95],[.45,.6],[-.45,.6]],.62,[0,0,0],yel,null,{bevel:.14});
  // crossbar: molded in one piece with the arm tops, bored through; light glows red-orange in the open ends
  {const h=[[.35,2.2],[.36,2.5],[.4,2.58],[.5,2.58],[.57,2.5],[.6,2.36],[.6,1.8],[.57,1.6],[.51,1.35],[.5,.5]];b.lathe([...h.map(q=>[q[0],-q[1]]),...h.slice().reverse()],[0,4.62,0],yel,[0,0,90],40);for(const s of[-1,1])b.cyl(.37,.04,[s*2.4,4.62,0],bore,[0,0,90],{seg:24})}});
 // scoop, in its own turned frame: x across, y up, z toward the open face
 const W=7.9,H=13.4;
 const sc=b.group(C,[0,yaw*180/PI,0],()=>{
  const prof=t=>2.9*pow(1-min(1,t/.62),1.9)-1.75,Rc=4.2,K=.7,lip=e=>1.7*pow(max(0,1-e/2.6),1.9);
  const pt=(u,v,o=0)=>{const q=u*2-1,s=abs(q),a=max(0,(v-K)/(1-K))*PI/2,y=v<K?v/K*(H-Rc):H-Rc+Rc*sin(a),hw=(W-Rc+(v<K?Rc:Rc*cos(a)))*(.95+.05*S(0,6,y)),x=q*hw,t=y/H;
   // distance in from the edge drives one lip that runs up the sides, round the corners and along the top
   let e=min(W-abs(x),H-y);const dx=abs(x)-(W-Rc),dy=y-(H-Rc);if(dx>0&&dy>0)e=Rc-Math.hypot(dx,dy);
   const rib=.36*pow(max(0,sin((q*6+.5)*PI)),2)*S(.02,.12,t)*(1-S(.6,.76,t))*(1-S(.8,.88,s)),hump=1.0*Math.exp(-pow((x-.35)/.95,2))*S(.5,.72,t)*S(H-.3,H-2,y);
   return[x,y+.02,prof(t)+lip(max(0,e))*L(S(0,.42,t),1,S(2.5,0,H-y))+rib+hump+o]};
  b.surface((u,v)=>pt(u,v,.07),scoopM,84,48);b.surface((u,v)=>pt(1-u,v,-.07),scoopM,48,32);
  // rolled rim around sides and top, flange turned back at the top
  const rim=[];for(let i=0;i<=20;i++)rim.push(pt(0,i/20));for(let i=1;i<=16;i++)rim.push(pt(i/16,1));for(let i=19;i>=0;i--)rim.push(pt(1,i/20));
  b.tube(rim,.15,yel,{seg:140,sides:8});b.tube(Array.from({length:21},(_,i)=>pt(i/20,0)),.09,yel,{seg:40,sides:8});
  b.surface((u,v)=>{const a=-1+2*u,e=abs(a),p=e<.5?pt(.5+a,1):pt(a<0?0:1,1-(e-.5)*.75);return[p[0],p[1]+.05-.22*v*v,p[2]-.8*v*(1-S(.8,1,e))]},yel,56,4);
  // molded socket for the shaft: on the back, with a hump through to the front
  b.lathe([[.5,4.6],[.74,4.6],[.8,4.5],[.8,3.9],[.74,3.8],[.8,2],[.78,0],[.5,-1.2],[.05,-1.6]],[.35,9.6,-1.84],yel,null,32);
  for(const v of[.3,.62])b.tube(Array.from({length:37},(_,i)=>pt(.06+.88*i/36,v,-.22)),.13,yel,{seg:72,sides:6});
  for(const v of[.79,.68]){const p=pt(.522,v);b.cyl(.21,.1,[p[0],p[1],p[2]+.1],blk,[90,0,0],{seg:18});b.cyl(.1,.12,[p[0],p[1],p[2]+.11],dark,[90,0,0],{seg:6})}
 });

 // ================= spin mop =================
 const bt=V(-4.2,49,-4.25),bf=V(-10.4,3.5,.7),ba=bt.clone().sub(bf).normalize(),bl=bt.distanceTo(bf);
 frame(bf.toArray(),ba,V(.1,0,1),()=>{const h=bl;
  b.cyl(.4,h-20,[0,(h-20)/2+.4,0],tube,null,{seg:28});
  b.lathe([[.4,h-20.6],[.5,h-20.6],[.53,h-20.5],[.53,h-19.4],[.5,h-19.3]],[0,0,0],char,null,28);
  b.cyl(.5,15.9,[0,h-11.6,0],red,null,{seg:32});
  b.lathe([[.5,h-4],[.56,h-3.98],[.6,h-3.9],[.6,h-3.2],[.57,h-2.4],[.56,h-1.75],[.52,h-1.68]],[0,0,0],char,null,32);
  for(let i=0;i<10;i++){const a=i/10*2*PI;b.bar([sin(a)*.6,h-3.85,cos(a)*.6],[sin(a)*.575,h-2.5,cos(a)*.575],.028,char,{seg:6})}
  const tip=(y)=>{const k=(y+1.75)/1.75;return .5*sqrt(max(0,1-pow(max(0,(k-.62)/.38),2)))};
  b.surface((u,v)=>{const a=u*2*PI,y=-1.75+1.75*sin(v*PI/2),q=tip(y),f=1-.34*S(.15,.5,v);const x=sin(a)*q,z=cos(a)*q*f;return[x,h+y,z]},red,32,20);
  for(const s of[-1,1]){b.add(new THREE.TorusGeometry(.185,.04,8,24),red,[0,h-.78,s*.34],s>0?null:[0,180,0]).scale.y=1.7;b.add(new THREE.CircleGeometry(.16,24),dark,[0,h-.78,s*.345],s>0?null:[0,180,0]).scale.y=1.7}
  // lower sleeve and the fork of the swivel joint
  b.lathe([[.4,3.6],[.5,3.58],[.54,3.4],[.56,1.5],[.66,1.2],[.68,.5],[.5,.2],[.02,.15]],[0,0,0],char,null,28);for(let i=0;i<3;i++)b.ring(.555,.035,[0,1.7+i*.3,0],char);
  for(const s of[-1,1])b.rbox(.2,1.35,.8,.09,[s*.42,-.15,0],char);b.bar([-.6,-.5,0],[.6,-.5,0],.17,steel,{seg:14})});
 // triangular red plate with a raised hub; microfiber strands hang from it and spread on the floor
 {const c=[-10.4,2.15,.45];b.group(c,[4,25,-3],()=>{const o=new THREE.Shape(),P=[0,1,2].map(i=>{const a=PI/2+i*2*PI/3;return[cos(a)*3.5,sin(a)*3.5]}),at=(i,j,t)=>[L(P[i][0],P[j][0],t),L(P[i][1],P[j][1],t)];
   o.moveTo(...at(0,1,.2));for(let i=0;i<3;i++){const n=(i+1)%3,k=(i+2)%3;o.lineTo(...at(i,n,.8));o.quadraticCurveTo(...P[n],...at(n,k,.2))}
   b.extrude(o.getPoints(10).map(p=>[p.x,p.y]).slice(0,-1),.5,[0,0,0],red,[-90,0,0],{bevel:.16,seg:10});b.lathe([[1.7,.2],[1.6,.34],[1.1,.5],[.8,.8],[.5,.86],[.02,.86]],[0,0,0],red,null,32);b.rbox(.56,.7,.5,.12,[0,.95,0],red);
   for(let i=0;i<3;i++){const a=PI/2+i*2*PI/3;b.bar([cos(a)*1,.42,-sin(a)*1],[cos(a)*2.4,.3,-sin(a)*2.4],.14,red,{seg:10})}});
  const n=190;for(let i=0;i<n;i++){const a=i*2.39996,k=i/n,rr=r(3.7,4.85)*(1-.28*k),y0=1.95-.5*(1-k),b0=a+r(-.12,.12),w=r(-.35,.35),s0=r(.6,2.2),sg=L(2.5,3.05,k)+.35*cos(3*(a-.96)),f=.14+r(0,.28)+k*.55;
   const p=(q,y,d)=>[c[0]+sin(b0+d)*q,y,c[2]+cos(b0+d)*q];b.tube([p(s0,y0-.1,0),p(sg*.85,y0-.12,w*.1),p(sg+.35,y0*.62,w*.25),p(L(sg,rr,.65),f+.18,w*.6),p(rr,f,w),p(rr-.15,f*.7+.04,w+r(.1,.3)*(w>0?1:-1))],r(.13,.18),yarn,{seg:10,sides:5})}}

 // ================= long wooden handle with a steel digging blade =================
 {const t=V(13.7,59.6,-4.15),f=V(10.7,0,-3.1),a=t.clone().sub(f).normalize();
  frame(f.toArray(),a,V(0,0,1),()=>{const h=59.3,q0=12.4;
   b.surface((u,v)=>{const g=u*2*PI,y=v<.8?L(q0,h-.62,v/.8):h-.62+.62*sin((v-.8)/.2*PI/2),e=h-y,q=(.66+.05*S(40,58,y)-.18*(1-S(q0,q0+7,y))+.012*noise(y*5,u*256))*(e<.62?sqrt(max(0,1-pow(1-e/.62,2))):1);return[sin(g)*q+.16*sin(y/h*PI)*S(22,40,y),y,cos(g)*q+.22*(1-S(q0+1,q0+9,y))]},wood,24,70);
   b.cyl(.47,.05,[0,q0,.22],wood,null,{seg:24});
   // socket: rolled steel, open seam toward the room, flaring into the blade shoulders
   b.surface((u,v)=>{const y=L(23.6,12.9,v),o=S(.5,1,v),gap=.22+.75*o,g=gap+u*(2*PI-2*gap),R=.74+.06*v,x=sin(g)*R,z=cos(g)*R,k=o*pow(max(0,cos(g)*.6+.4),1.3);return[x*(1+1.5*k*o),y,z-.5*k*o-.8*S(.8,1,v)*max(0,cos(g))+.35*o*max(0,-cos(g))]},steel,40,24);
   b.ring(.755,.045,[0,23.6,0],steel);b.cyl(.15,.12,[.78,20.6,-.1],steel,[0,0,90],{seg:16});b.cyl(.15,.12,[-.78,20.6,-.1],steel,[0,0,90],{seg:16});
   // blade: rounded point, dished toward the wall, steps rolled at the top
   const bl=(u,v,o=0)=>{const s=u*2-1,k=v<.45?v:.45+.55*sin((v-.45)/.55*PI/2),y=15*(1-k),wd=3.95*(1+.03*sin(k*PI))*(k<.45?1:sqrt(max(0,1-pow((k-.45)/.55,2.3)))),x=s*wd,sh=k<.06?.35*(s*s)*(1-k/.06):0,fr=.78*Math.exp(-pow(x/(.78-.3*k),2))*(1-S(.3,.95,k));return[x,y*1-.0+sh*0+.35*0,-.35-.75*pow(x/4.1,2)-.5*sin(k*PI)*.9+.45*k+fr*.2+o]};
   b.surface((u,v)=>bl(u,v,.04),blade,56,44);b.surface((u,v)=>bl(1-u,v,-.04),blade,32,26);
   for(const s of[-1,1])b.tube([0,.25,.5,.75,1].map(e=>{const p=bl(.5+s*(.14+.36*e),0);return[p[0],p[1]+.04,p[2]+.12]}),.14,blade,{seg:20,sides:10});
   const ed=[];for(let i=0;i<=26;i++)ed.push(bl(0,i/26));b.tube(ed,.05,blade,{seg:60,sides:6});b.tube(ed.map(p=>[-p[0],p[1],p[2]]),.05,blade,{seg:60,sides:6})})}
 return b.g}
