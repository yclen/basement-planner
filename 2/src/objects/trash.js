// Step-on kitchen can: oval tapered body, pedal arch, domed locking lid, white liner spilling out under the lid.
export default function(kit,{w,h,d}){const{builder,M,mat,TEX,THREE,drawTex,rng,noise}=kit,b=builder();
 const S=Math.sin,C=Math.cos,PI=Math.PI,cl=(v,a,c)=>Math.max(a,Math.min(c,v)),sm=(a,c,v)=>{v=cl((v-a)/(c-a),0,1);return v*v*(3-2*v)},mix=(a,c,t)=>a+(c-a)*t;
 const ZC=-.3,NB=3.1,NL=2.75,LA=w*.45,LB=d*.425,HT=Math.min(h,w*1.17),LK=.88,LY=HT-2.86*LK; // lid half sizes, real overall height (the can is squat: about 1.2 x its lid), lid bottom height
 const blk=mat({color:'#1a1c1f',roughness:.56,roughnessMap:TEX.smudge(),bumpMap:TEX.grain(),bumpScale:.35});
 const lidM=mat({color:'#1b1d1d',roughness:.6,roughnessMap:TEX.smudge(),bumpMap:TEX.grain(),bumpScale:.45});
 const base=mat({color:'#0c0d0f',roughness:.62,bumpMap:TEX.grain(),bumpScale:.35}); // blacker foot ring
 const dark=M.plastic('#0b0c0d',.8),grey=mat({color:'#879192',roughness:.34,roughnessMap:TEX.smudge()});
 const bagM=mat({color:'#ffffff',vertexColors:true,roughness:.36,side:THREE.DoubleSide,transparent:true,bumpMap:TEX.smudge(),bumpScale:.6});
 // point on an oval, f measured from the front, turning right
 const oval=(f,a,c,n)=>{const s=S(f),k=C(f),r=(Math.abs(s/a)**n+Math.abs(k/c)**n)**(-1/n);return[r*s,r*k]};
 const toF=(x,z)=>Math.atan2(x,z);
 // ---------- printed things: one sheet for every label ----------
 const A=1024,sheet=drawTex(A,A,(c)=>{const r=rng(9),box=(x,y,W,H,q,col)=>{c.fillStyle=col;c.beginPath();c.roundRect(x,y,W,H,q);c.fill()},T=(s,x,y,f,col,al='left')=>{c.font=f;c.fillStyle=col;c.textAlign=al;c.fillText(s,x,y)},lines=(x,y,W,n,g,col,t=3)=>{c.fillStyle=col;for(let i=0;i<n;i++){let q=x;while(q<x+W-8){const l=Math.min(r(8,26),x+W-q);c.fillRect(q,y+i*g,l,t);q+=l+5}}};
  // front label 0,0 512x320
  box(2,2,508,316,10,'#eceeee');box(14,14,150,52,4,'#b21200');T('Rubbermaid',22,48,'700 25px Arial','#fff');
  T('STEP-ON',270,44,'800 40px Arial','#4e5558');T('WASTEBASKET',270,78,'700 29px Arial','#6b7275');c.fillStyle='#b21200';c.fillRect(466,10,38,20);lines(20,82,220,3,11,'#8b9294');
  let g=c.createLinearGradient(0,120,0,300);g.addColorStop(0,'#c3cccf');g.addColorStop(1,'#e3e7e8');c.fillStyle=g;c.fillRect(14,122,484,184);
  box(60,158,104,132,16,'#3b4145');box(50,140,124,26,12,'#24282b');box(94,262,36,28,8,'#101214');c.fillStyle='#fafafa';c.beginPath();c.moveTo(196,130);c.lineTo(288,122);c.lineTo(262,306);c.lineTo(182,306);c.fill();
  box(290,150,200,60,8,'#7f8b90');c.fillStyle='#2b3033';c.beginPath();c.ellipse(390,176,76,17,0,0,7);c.fill();box(368,176,44,18,4,'#b6c0c2');
  c.fillStyle='#fff';c.fillRect(336,222,158,82);c.fillStyle='#16181a';for(let x=348;x<484;){const q=r(1.5,5.5);c.fillRect(x,230,q,54);x+=q+r(2,5)}lines(350,290,130,1,6,'#333',5);T('13 GAL',206,200,'800 19px Arial','#c9281f');
  // red shield 520,0 250x230
  c.fillStyle='#b21200';c.beginPath();c.moveTo(540,22);c.quadraticCurveTo(645,2,750,22);c.quadraticCurveTo(766,26,766,44);c.lineTo(766,160);c.quadraticCurveTo(766,172,752,178);c.lineTo(656,224);c.quadraticCurveTo(645,228,634,224);c.lineTo(538,178);c.quadraticCurveTo(524,172,524,160);c.lineTo(524,44);c.quadraticCurveTo(524,26,540,22);c.fill();
  T('LID LOCKS TO KEEP',645,56,'800 21px Arial','#fff','center');T('KIDS & PETS OUT',645,82,'800 21px Arial','#fff','center');
  for(const x of[600,690]){c.fillStyle='#f8dedb';c.beginPath();c.arc(x,134,36,0,7);c.fill();c.strokeStyle='#b21200';c.lineWidth=5;c.beginPath();c.arc(x,134,29,0,7);c.stroke();c.fillStyle='#b21200'}
  c.beginPath();c.arc(600,126,9,0,7);c.fill();c.beginPath();c.ellipse(600,146,13,9,0,0,7);c.fill();c.beginPath();c.ellipse(690,142,12,10,0,0,7);c.fill();for(const q of[-14,-5,5,14]){c.beginPath();c.arc(690+q,Math.abs(q)>9?130:122,4.5,0,7);c.fill()}
  // lid label 0,330 400x230
  box(2,332,396,226,8,'#e9ebea');c.fillStyle='#b21200';c.beginPath();c.moveTo(2,332);c.lineTo(128,332);c.lineTo(96,392);c.lineTo(2,392);c.fill();T('Rubbermaid',136,372,'800 35px Arial','#3f4548');lines(20,412,120,4,12,'#9aa1a2',4);
  c.fillStyle='#4b5254';c.beginPath();c.ellipse(200,486,96,27,0,0,7);c.fill();c.fillStyle='#8f989a';c.beginPath();c.ellipse(200,480,84,19,0,0,7);c.fill();box(186,494,28,16,4,'#d5dada');lines(250,400,130,5,13,'#a5abac',4);lines(310,480,74,5,12,'#8d9495',4);lines(20,528,350,2,11,'#a5abac',4);
  // latch label 420,240 330x180
  box(530,240,330,150,6,'#eef0ee');box(538,290,314,92,30,'#b21200');T('“Look! I Lock!”',695,351,'italic 800 39px Arial','#fff','center');
  // bag print 420,440 200x120 (ragged red ink)
  c.fillStyle='#c42400';c.beginPath();c.moveTo(424,446);c.lineTo(470,452);c.lineTo(520,448);c.lineTo(575,470);c.lineTo(618,512);c.lineTo(600,524);c.lineTo(552,498);c.lineTo(520,500);c.lineTo(486,476);c.lineTo(440,474);c.fill();c.fillStyle='rgba(244,200,190,.8)';c.fillRect(470,458,40,5);c.fillRect(520,470,34,5);
  // scuff streak 640,440 60x120
  g=c.createRadialGradient(670,500,2,670,500,56);g.addColorStop(0,'rgba(190,198,205,.17)');g.addColorStop(1,'rgba(190,198,205,0)');c.save();c.translate(670,0);c.scale(.24,1);c.translate(-670,0);c.fillStyle=g;c.fillRect(540,440,260,120);c.restore();
  // pale worn thumb dish of the latch 730,436 150x84
  c.save();c.translate(805,478);c.scale(1,.54);g=c.createRadialGradient(0,-14,8,0,0,74);g.addColorStop(0,'rgba(226,234,234,.6)');g.addColorStop(.8,'rgba(214,224,224,.42)');g.addColorStop(1,'rgba(214,224,224,0)');c.fillStyle=g;c.beginPath();c.arc(0,0,75,0,7);c.fill();c.restore();
  // dust for the lid 0,570 1024x454
  c.save();c.beginPath();c.rect(0,572,1024,452);c.clip();for(let i=0;i<70;i++){const x=r(40,980),y=r(600,1000),R=r(20,90);c.save();c.translate(x,y);c.rotate(r(-.5,.3));c.scale(1.8,.4);g=c.createRadialGradient(0,0,1,0,0,R);const q=r(.01,.045);g.addColorStop(0,`rgba(176,186,182,${q})`);g.addColorStop(1,'rgba(176,186,182,0)');c.fillStyle=g;c.fillRect(-R,-R,2*R,2*R);c.restore()}
  for(let i=0;i<60;i++){c.strokeStyle=`rgba(200,208,204,${r(.04,.2)})`;c.lineWidth=r(.6,1.8);const x=r(60,940),y=r(600,1000),q=r(-.6,.4),l=r(8,70);c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+l*.5,y+q*l*.3,x+l,y+q*l);c.stroke()}
  for(let i=0;i<55;i++){c.fillStyle=`rgba(226,230,226,${r(.2,.65)})`;c.beginPath();c.arc(r(90,940),r(620,980),r(.6,2.2),0,7);c.fill()}c.restore();
 }),print=M.decal(sheet,.45);
 const ink=M.decal(sheet,.5),label=(f,[x,y,W,H],nu=20,nv=12,m=print)=>{const e=b.surface(f,m,nu,nv),u=e.geometry.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,(x+u.getX(i)*W)/A,1-(y+(1-u.getY(i))*H)/A);return e};

 // even out shading where a wrapped surface meets itself
 const weld=(e,nu,nv)=>{const n=e.geometry.attributes.normal,v=new THREE.Vector3;for(let j=0;j<=nv;j++){const a=j*(nu+1),c=a+nu;v.set(n.getX(a)+n.getX(c),n.getY(a)+n.getY(c),n.getZ(a)+n.getZ(c)).normalize();for(const i of[a,c])n.setXYZ(i,v.x,v.y,v.z)}return e};

 // ---------- body ----------
 const BT=LY+.7,ARW=2.35,ARH=5,ARR=1.6,PB=1.65;
 const bodyAB=y=>{const t=cl(y/BT,0,1),band=.1*(1-sm(PB-.06,PB+.06,y))-.06*Math.exp(-(((y-PB)/.06)**2)),foot=.16*(1-sm(0,.28,y)),q=.1*S(t*PI);return[mix(5.84,6.26,t)+q-foot+band*.6,mix(4.74,5.08,t)+q-foot+band*.6]};
 const front=(x,y,o=0)=>{const[a,c]=bodyAB(y);return(c+o)*(1-Math.abs(x/(a+o))**NB)**(1/NB)};
 const cols=[];{const fAt=x=>toF(x,front(x,2)),arch=x=>{const q=ARW-ARR,e=Math.abs(x)-q;return e<=0?ARH:ARH-ARR+Math.sqrt(Math.max(0,ARR*ARR-e*e))},fe=fAt(ARW);
  for(let i=0;i<=48;i++)cols.push([mix(-PI,-fe,i/48),0]);const m=44;for(let i=0;i<=m;i++){const x=-ARW*C(i/m*PI);cols.push([fAt(x),arch(x)*(1+.012*C(x))])}for(let i=0;i<=48;i++)cols.push([mix(fe,PI,i/48),0])}
 const foot=[0,.05,.12,.2,.3,.7,1.2,PB-.1,PB-.05,PB],rows=[PB,PB+.05,PB+.1,PB+.25];for(let y=2.3;y<BT;y+=.85)rows.push(y);rows.push(BT);
 const nc=cols.length-1;
 const wall=(R,m)=>{const nr=R.length-1,top=R[nr];weld(b.surface((u,v)=>{const[f,y0]=cols[Math.round(u*nc)],y=Math.min(top,Math.max(y0,R[Math.round(v*nr)])),[a,c]=bodyAB(y),p=oval(f,a,c,NB);return[p[0],y,p[1]+ZC]},m,nc,nr,{inches:[44,top-R[0]]}),nc,nr)};wall(foot,base);wall(rows,blk);
 // rolled edge round the arch, then the tunnel behind it
 const edge=[[-ARW,.06]];for(let i=0;i<=40;i++){const c=cols[49+Math.round(i*44/40)],[a,q]=bodyAB(c[1]),p=oval(c[0],a,q,NB);edge.push([p[0],c[1]])}edge.push([ARW,.06]);
 const E=edge.map(([x,y])=>[x,y,front(x,y)+ZC]);b.tube(E.map(([x,y,z])=>[x*.99,Math.max(.12,y-.03),z-.07]),.11,blk,{sides:8,seg:120});
 const ne=E.length-1;b.surface((u,v)=>{const p=E[Math.round(u*ne)];return[p[0]*mix(1,.93,v),p[1]-v*.25*(p[1]/ARH),mix(p[2],-1.2,v)]},mat({color:'#141518',roughness:.7,side:THREE.DoubleSide}),ne,10);
 b.box(ARW*2+.2,ARH+.1,.1,[0,ARH/2,-1.2],dark);b.box(8,.12,5,[0,.2,-1.6],dark);
 for(const x of[-1.15,1.15])b.rbox(.28,2.1,2.6,.08,[x,2.6,-.1],dark,[14,0,0],2);   // lever arms
 b.cyl(.16,ARW*1.9,[0,1.85,-.4],dark,[0,0,90]);
 // pedal: bowed plate with a lip and grip ribs
 b.group([0,1.22,2.05],[6,0,0],q=>{q.scale.x=.8;const s=new THREE.Shape();s.moveTo(-2.5,-2.6);s.lineTo(-2.5,1.75);s.quadraticCurveTo(-2.45,2.25,-1.95,2.38);s.quadraticCurveTo(0,2.78,1.95,2.38);s.quadraticCurveTo(2.45,2.25,2.5,1.75);s.lineTo(2.5,-2.6);
  b.extrude(s.getPoints(10).map(q=>[q.x,q.y]),.3,[0,0,0],blk,[90,0,0],{bevel:.09});const lip=[];for(let i=0;i<=20;i++){const x=-2.3+i*.23;lip.push([x,-.16,2.52-.085*x*x])}b.tube(lip,.16,blk,{sides:8,seg:40});
  for(let i=0;i<5;i++)b.rbox(3.7,.05,.1,.02,[0,.17,.5+i*.34],blk,null,2)});
 for(const[x,z]of[[-4,3],[4,3],[-4,-3.4],[4,-3.4]])b.cyl(.45,.12,[x,.06,z+ZC],dark);
 // rim bead under the lid
 b.tube(Array.from({length:64},(_,i)=>{const p=oval(i/64*2*PI,6.5,5.3,NB);return[p[0],LY-.12,p[1]+ZC]}),.17,blk,{sides:8,closed:true,seg:128});

 // ---------- lid: [inset from the outline, height above its bottom edge] ----------
 const key=[[.75,.2],[.16,.2],[.1,.03],[.02,0],[0,.06],[.01,.2],[.13,1.6],[.17,1.94],[.25,2.13],[.4,2.24],[.62,2.31],[1.0,2.385],[1.16,2.395],[1.28,2.37],[1.4,2.35],[1.54,2.385],[1.75,2.46],[2.5,2.62],[3.6,2.76],[4.8,2.84],[LB,2.86]];
 const len=[0];for(let i=1;i<key.length;i++)len.push(len[i-1]+Math.hypot(key[i][0]-key[i-1][0],key[i][1]-key[i-1][1]));
 const curve=new THREE.CatmullRomCurve3(key.map(q=>new THREE.Vector3(q[0],q[1],0)),false,'centripetal');
 const prof=t=>{const q=curve.getPoint(cl(t,0,1));return[q.x,q.y*LK]};       // t by key index
 const lidP=(f,t)=>{const[o,y]=prof(t),p=oval(f,LA-o,Math.max(LB-o,1e-4),mix(NL,2.1,sm(1.5,5.5,o)));return[p[0],LY+y,p[1]+ZC]};
 const lid=weld(b.surface((u,v)=>lidP(mix(-PI,PI,u),v),lidM,120,50,{inches:[44,9]}),120,50);
 // the crown is a smooth shallow dome: give it exact shading instead of the fan of thin triangles at its middle
 {const n=lid.geometry.attributes.normal,q=lid.geometry.attributes.position,a=new THREE.Vector3,c=new THREE.Vector3;for(let i=0;i<n.count;i++){const o=prof(1-Math.floor(i/121)/50)[0],k=sm(1.7,2.7,o);if(o>1.3)lid.geometry.attributes.uv.setXY(i,q.getX(i),q.getZ(i));if(k>0&&q.getY(i)>LY+1){a.fromBufferAttribute(n,i);c.set(.02*q.getX(i),1,.028*(q.getZ(i)-ZC)).normalize();a.lerp(c,k).normalize();n.setXYZ(i,a.x,a.y,a.z)}}}
 // t for a given inset on the top side / a given height on the skirt
 const find=(test)=>{let a=.25,c=1;for(let i=0;i<30;i++){const m=(a+c)/2;test(prof(m))?c=m:a=m}return(a+c)/2},tY=y=>find(q=>q[1]>=y||q[0]>.6),tO=o=>find(q=>q[0]>=o&&q[1]>1);
 // spot on the lid by x and distance s along the front centre line (0 = skirt bottom, growing up and inward)
 const path=[];{let s=0,p0=prof(.17);for(let i=0;i<=400;i++){const t=.17+i/400*.8,p=prof(t);s+=Math.hypot(p[0]-p0[0],p[1]-p0[1]);path.push([s,t]);p0=p}}
 const tS=s=>{let i=path.findIndex(q=>q[0]>=s);if(i<0)i=400;if(i===0)return path[0][1];const a=path[i-1],c=path[i];return mix(a[1],c[1],(s-a[0])/((c[0]-a[0])||1))};
 const onLid=(x,s,off)=>{const g=(x,s)=>{const t=tS(s),[o,y]=prof(t),n=mix(NL,2.1,sm(1.5,5.5,o)),a=LA-o,c=Math.max(LB-o,.01);return new THREE.Vector3(x,LY+y,c*Math.max(0,1-Math.abs(x/a)**n)**(1/n)+ZC)};
  const p=g(x,s),n=g(x+.05,s).sub(g(x-.05,s)).cross(g(x,s+.06).sub(g(x,Math.max(.001,s-.06)))).normalize();return p.addScaledVector(n,off).toArray()};
 const skirt=path.find(q=>prof(q[1])[0]>.4)[0];
 // grey lock button wrapping over the front edge
 const LW=1.42,L0=.3,L1=skirt+1.9;
 const latch=(W,s0,s1,r0,r1,m,height,nu,nv)=>b.surface((u,v)=>{const s=mix(s0,s1,v),e1=Math.max(0,s-(s1-r1)),e0=Math.max(0,(s0+r0)-s),hw=Math.max(.01,W-(e1?r1-Math.sqrt(Math.max(0,r1*r1-e1*e1)):0)-(e0?r0-Math.sqrt(Math.max(0,r0*r0-e0*e0)):0)),q=u*2-1,x=hw*Math.sign(q)*(1-(1-Math.abs(q))**1.5);return onLid(x,s,height(x,s,Math.min(hw-Math.abs(x),s-s0,s1-s)))},m,nu,nv);
 latch(LW+.2,L0-.1,L1+.22,.3,.95,lidM,(x,s,e)=>.13*sm(0,.16,e)-.02,24,30);
 const dish=(x,s)=>{const q=Math.hypot(x/1.1,(s-skirt-.85)/.68);return q};
 const btn=(x,s,e)=>.05+.25*Math.sqrt(sm(0,.2,e))-.15*(1-sm(.35,1.1,dish(x,s)))+.035*Math.exp(-(((dish(x,s)-1.15)/.12)**2))*sm(0,.2,e);
 latch(LW,L0,L1,.35,.8,grey,btn,40,60);
 label((u,v)=>{const x=mix(-1.16,1.16,u),s=skirt+.85+mix(-.72,.72,v);return onLid(x,s,btn(x,s,1)+.025)},[730,436,150,84],24,16);
 label((u,v)=>onLid(mix(-1.3,1.3,u),mix(.42,1.62,v),.325),[530,240,330,150],20,20);
 // lid sticker, turned a little
 label((u,v)=>{const x=(u-.5)*3,s=(v-.5)*1.75,a=.05;return onLid(x*C(a)-s*S(a)-.22,skirt+3.05+x*S(a)+s*C(a),.035)},[0,330,400,230],14,12);
 const under=(x,z)=>{let a=.5,c=1;for(let i=0;i<22;i++){const t=(a+c)/2,o=prof(t)[0],n=mix(NL,2.1,sm(1.5,5.5,o));Math.abs(x/(LA-o))**n+Math.abs(z/Math.max(LB-o,1e-3))**n>1?c=t:a=t}return a};
 label((u,v)=>{const R=LA-1.5,c=LB-1.5,x=(u*2-1)*R*.98,lim=c*Math.sqrt(Math.max(0,1-(x/R)**2)),z=cl((1-v*2)*c,-lim,lim),t=under(x,z);return[x,LY+prof(t)[1]+.03,z+ZC]},[0,572,1024,452],30,22);
 // hinge at the back
 for(const x of[-3.1,0,3.1])b.cyl(.34,x?1.5:2.6,[x,LY+.35,-LB+ZC+.02],x?blk:lidM,[0,0,90]);b.rbox(8.4,.9,1.1,.18,[0,LY-.35,-LB+ZC+.66],blk);for(const x of[-3.95,-2.25,-1.45,1.45,2.25,3.95])b.rbox(.2,1,.75,.08,[x,LY+.1,-LB+ZC+.2],blk,null,2);

 // ---------- body stickers ----------
 const onBody=(x,y,o)=>[x,y,front(x,y,o)+ZC];
 const stick=(cx,cy,W,H,a,uv)=>label((u,v)=>{const x=(u-.5)*W,y=(v-.5)*H;return onBody(cx+x*C(a)-y*S(a),cy+x*S(a)+y*C(a),.035)},uv,20,10);
 stick(.18,LY-3.1,4.5,2.9,.025,[0,0,512,320]);stick(.3,LY-5.85,2.45,2.45,.02,[520,0,250,230]);
 for(const x of[-4.95,4.95])stick(x,LY-3.9,.55,2,0,[640,440,60,120]);
 for(const[x,y,W,H,a]of[[-3.3,8.6,.5,2.2,.12],[-4.7,5.2,.35,1,-.25],[4.2,9.2,.3,1.5,-.1]])stick(x,y,W,H,a,[640,440,60,120]);   // rubs on the plastic

 // ---------- liner: cuffed over the rim, loose and low on the left, barely showing on the right ----------
 // angle, how far it sticks out past the lid, how low the hem hangs, how high it puffs up beside the lid
 const hem=[[-180,.5,1,.1],[-155,.62,.85,.25],[-135,.75,.75,.6],[-118,1,.9,1],[-100,1.02,1.5,.8],[-82,.9,1.9,.35],[-64,.78,2.35,.12],[-41,.62,3.05,.04],[-20,.34,1.75,0],[0,.24,1.35,0],[20,.22,1.2,0],[36,.28,1.2,0],[50,.36,.85,0],[66,.3,.5,0],[84,.24,.4,0],[110,.34,.5,.05],[138,.55,.75,.25],[156,.7,.95,.45],[168,.62,1.05,.3],[180,.5,1,.1]];
 const at=f=>{const g=f*180/PI;let i=hem.findIndex(q=>q[0]>=g);i=cl(i,1,hem.length-1);const a=hem[i-1],c=hem[i],t=(g-a[0])/(c[0]-a[0]),k=mix(t,sm(0,1,t),.12);return[1,2,3].map(q=>mix(a[q],c[q],k))};
 const per=(f,a,q)=>noise(a*(1+C(f))*20+q*31,a*(1+S(f))*20+q*57),rid=(f,a,q)=>1-Math.min(1,Math.abs(per(f,a,q))*7);
 const bag=(f,v)=>{const[o,dr,up]=at(f),k=per(f,2.2,1),k2=per(f,6,2),fold=rid(f+.16*v,2.6,3)*.55+rid(f-.22*v,5,5)*.6;
  // v: 0 inside under the lid, .3 outermost shoulder, .85 hem, 1 tucked back behind the hem
  const sh=sm(0,.34,v),dn=sm(.2,.86,v),bk=sm(.87,1,v),amp=mix(.6,1.1,cl(dr/2,0,1)),off=mix(-.8,o,sh)-.2*dn*(o>.3?1:.4)-.14*bk+(.1*k+.07*k2-.2*(fold-.3)*amp)*sh*(1-bk*.5)+.06*(1-Math.abs(S(dn*5+k*7+f*3)))*sh;
  const p=oval(f,LA+off,LB+off,NL);return[cl(p[0],-8.5,8.2),LY-.03-dn*dr+bk*.16+(.1*k2+.06*k+.1*(fold-.4)*amp)*dn+up*S(sm(.12,.62,v)*PI)*(1+.5*k2),p[1]+ZC]};
 const tint=(e,fn,thin)=>{const p=e.geometry.attributes.position,uv=e.geometry.attributes.uv,c=new Float32Array(p.count*4),a=new THREE.Color('#f4f2f0'),k=new THREE.Color('#f0a3b0'),t=new THREE.Color();for(let i=0;i<p.count;i++){t.copy(a).lerp(k,cl(fn(uv.getX(i),uv.getY(i)),0,1)).toArray(c,i*4);c[i*4+3]=.93-(thin?.68*thin(uv.getX(i),uv.getY(i)):0)}e.geometry.setAttribute('color',new THREE.BufferAttribute(c,4));return e};
 tint(weld(b.surface((u,v)=>bag(mix(-PI,PI,u),v),bagM,250,26),250,26),(u,v)=>{const L=sm(.52,.36,u);return .06+.1*noise(u*190,v*60)+(.2+.45*L)*Math.exp(-(((v-.13)/.1)**2))+(.12+.5*L)*Math.exp(-(((v-.8+.03*noise(u*256,9))/.045)**2))},(u,v)=>cl(sm(.34,.5,u)*sm(.86,.7,u)*Math.exp(-(((v-.42-.12*noise(u*256,40))/.13)**2))*(.8+.5*noise(u*200,v*30)),0,1));
 // gathered film at the back: a pulled corner on the left, the bunched tie on the right. Each is a closed, pleated tuft rooted in the cuff
 const tuft=(f,W,H,D,o,lean,sd)=>{const p=oval(f,LA+o,LB+o,NL),q=oval(f,LA+o+1,LB+o+1,NL),l=Math.hypot(q[0]-p[0],q[1]-p[1]),nx=(q[0]-p[0])/l,nz=(q[1]-p[1])/l;
  const at=(u,v,g=0)=>{const a=u*2*PI,cs=C(a),sn=S(a),n1=noise(40+cs*16+sd*23,v*34+sn*16+sd*7),n2=noise(90+cs*42+v*20+sd,sn*42+v*38),pl=S(a*7+v*3.5+n1*5+sd),r=(.55+.45*S(cl(v*1.25,0,1)*PI*.5)**.7)*Math.sqrt(Math.max(0,1-v**6))*(1+.7*n1+.45*n2+.16*pl*(.5+v))+g,s=sn*r*W/2+lean*v*v,k=cs*r*D/2;
   return[cl(p[0]+nx*k+nz*s,-8.5,8.5),LY-.08+v*H*(1+.55*n1*v)+.22*n2*v,p[1]+nz*k-nx*s+ZC]};
  tint(weld(b.surface(at,bagM,56,22),56,22),(u,v)=>{const a=u*2*PI;return .1+.22*noise(C(a)*50+sd*9,S(a)*50+v*90)+.25*sm(.75,1,v)});return at};
 tuft(-2.12,1.9,1.3,.7,.35,-.3,3);const knot=tuft(2.58,2.9,2.35,.95,.55,.25,8);
 label((u,v)=>knot(mix(.36,.68,u),mix(.9,.66,v),.05),[430,450,170,50],16,8,ink);
 // ink on the liner at its low corner, and a speck on the knot
 label((u,v)=>{const f=mix(-.93,-.72,u),p=bag(f,mix(.85,.74,v)),q=Math.hypot(p[0],p[2]);return[p[0]*(1+.05/q),p[1],p[2]*(1+.05/q)]},[420,440,200,120],16,8,ink);
 return b.g}
