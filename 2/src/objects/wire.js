// Chrome wire shelf under the stairs. Laid out in real inches (36 wide, 16 deep, shelves 15 apart), then scaled to
// fit the box it is given. If the box gets taller than the load needs, the legs grow and a fourth shelf appears.
export default function(kit,{w,h,d}){
 const {builder,M,mat,TEX,THREE,drawTex,pixelTex,rng,noise,toCreasedNormals}=kit,b=builder(),W=36,D=16,GAP=15,NEED=46.6;
 const s=Math.min(1,(w-.4)/37,(h-.2)/NEED,(d-.4)/18),H=h/s,S1=H-.2-NEED+2.7,S2=S1+GAP,S3=S2+GAP,R=rng(41);
 const root=b.into=new THREE.Group();b.g.add(root);root.scale.setScalar(s);

 // ---------- one sheet holds every print; plain things use its white patch and get their colour per vertex ----------
 const A={lawn:[0,0,1024,768],stripe:[1024,0,512,768],sack:[1536,0,512,768],red:[0,768,640,512],covers:[640,768,768,384],carton:[1408,768,640,640],
  book:[0,1280,640,512],green:[640,1152,640,512],kirk:[640,1664,768,256],litter:[1408,1408,512,512],white:[0,1792,600,256],mag:[640,1920,512,128],mag2:[1152,1920,512,128]};
 const atlas=drawTex(2048,2048,c=>{c.fillStyle='#fff';c.fillRect(0,0,2048,2048);const r=rng(9);
  const at=(k,f)=>{const[x,y,W,H]=A[k];c.save();c.beginPath();c.rect(x,y,W,H);c.clip();c.translate(x,y);f(W,H);c.restore()},F=(q,...a)=>{c.fillStyle=q;c.fillRect(...a)},
  T=(t,x,y,f,q,al='center')=>{c.font=f;c.fillStyle=q;c.textAlign=al;c.textBaseline='middle';c.fillText(t,x,y)},lines=(x,y,w,n,g,q,t=3)=>{for(let i=0;i<n;i++)F(q,x,y+i*g,w*r(.65,1),t)},
  blob=(x,y,a,e,q,ro=0)=>{c.fillStyle=q;c.beginPath();c.ellipse(x,y,a,e,ro,0,7);c.fill()},flip=(W,H,f)=>{c.save();c.translate(W,H);c.rotate(Math.PI);f();c.restore()};
  at('lawn',(W,H)=>{const g=c.createLinearGradient(0,0,W,H);g.addColorStop(0,'#0c2a16');g.addColorStop(.45,'#17502a');g.addColorStop(1,'#0b2413');c.fillStyle=g;c.fillRect(0,0,W,H);
   c.fillStyle='#1f6f34';c.beginPath();c.moveTo(0,H*.62);c.quadraticCurveTo(W*.5,H*.5,W,H*.2);c.lineTo(W,H*.42);c.quadraticCurveTo(W*.5,H*.72,0,H*.8);c.fill();
   for(let i=0;i<1100;i++){c.strokeStyle=`rgba(${r(30,90)|0},${r(100,160)|0},45,.28)`;c.lineWidth=2;const x=r(0,W),y=r(H*.5,H);c.beginPath();c.moveTo(x,y);c.lineTo(x+r(-14,14),y-r(20,70));c.stroke()}
   c.fillStyle='#07150c';c.beginPath();c.moveTo(0,40);c.lineTo(250,30);c.lineTo(150,330);c.lineTo(0,380);c.fill();
   c.save();c.rotate(-.14);c.lineJoin='round';for(const[t,x,y,z]of[['Turf',270,290,140],['Rich',610,330,230]]){c.font=`900 ${z}px Arial`;c.textAlign='center';c.textBaseline='middle';c.lineWidth=z*.09;c.strokeStyle='#c9d2c4';c.strokeText(t,x,y);c.fillStyle='#08130c';c.fillText(t,x,y)}F('#08130c',120,400,330,44);lines(140,414,290,1,0,'#b9c6b4',14);c.restore();
   F('#c9ccba',720,640,230,60);lines(735,652,200,4,12,'#3a5a3c')});
  at('stripe',(W,H)=>{F('#8c0a1c',0,0,W,H);c.lineWidth=44;c.strokeStyle='#f6eeee';for(let i=0;i<6;i++){c.beginPath();c.arc(W*.52,H*.66,62+i*84,0,7);c.stroke()}F('#8c0a1c',0,0,W,150);lines(40,60,W*.8,2,34,'#5d0611',5)});
  at('sack',(W,H)=>{F('#eef1ec',0,0,W,H);blob(W/2,H*.94,W*.8,H*.42,'#86b944');blob(W*.3,H*.72,110,60,'#2f7c3a',-.6);blob(W*.66,H*.76,120,54,'#3d8f45',.5);blob(W*.5,H*.86,90,46,'#b5322c');c.lineCap='round';c.strokeStyle='#1e6b39';c.lineWidth=26;c.beginPath();c.arc(W*.36,H*.36,62,.6,5.4);c.stroke();T('ilan',W*.68,H*.37,'800 112px Arial','#1e6b39');F('#23272a',W*.5,H*.18,170,52);lines(W*.53,H*.2,130,2,16,'#e8e8e8',5);lines(W*.2,H*.5,300,4,18,'#7f9b86',5)});
  at('red',(W,H)=>{F('#8e0b1e',0,0,W,H);c.fillStyle='#f3e6e6';c.beginPath();c.moveTo(W*.52,H*.1);c.quadraticCurveTo(W*.78,H*.3,W,H*.2);c.lineTo(W,H*.36);c.quadraticCurveTo(W*.78,H*.38,W*.52,H*.1);c.fill()});
  at('covers',(W,H)=>{const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#f7f8f8');g.addColorStop(.55,'#eef3f7');g.addColorStop(1,'#cfe2f1');c.fillStyle=g;c.fillRect(0,0,W,H);c.fillStyle='#2c74b8';c.beginPath();c.moveTo(W*.35,H);c.quadraticCurveTo(W*.75,H*.85,W,H*.28);c.lineTo(W,H);c.fill();c.fillStyle='#8cc3e6';c.beginPath();c.moveTo(W*.2,H);c.quadraticCurveTo(W*.7,H*.8,W,H*.2);c.lineTo(W,H*.32);c.quadraticCurveTo(W*.75,H*.88,W*.4,H);c.fill();
   T('Table Covers',W*.41,H*.5,'800 80px Arial','#2766a4');T('HEAVY DUTY PLASTIC',W*.36,H*.27,'700 30px Arial','#51769a');F('#c2202c',W*.8,22,126,62);T('54 x 108',W*.8+63,54,'800 27px Arial','#fff');lines(50,H*.7,250,3,18,'#7d97ad',5)});
  at('carton',(W,H)=>{F('#a37c4e',0,0,W,H);for(let i=0;i<1200;i++)F(`rgba(${r()<.5?'90,60,30':'225,190,145'},.12)`,r(0,W),r(0,H),r(10,60),2);F('#a17a4e',0,0,W,14);flip(W,H*.62,()=>T('10',W*.55,H*.3,'700 120px Arial','#4a3b2c'));
   F('#1d1f22',W*.3,H*.46,W*.38,H*.54);blob(W*.49,H*.6,56,30,'#e9e9e6');lines(W*.36,H*.7,150,3,16,'#8d9092',5);blob(W*.49,H*.87,44,40,'#e9e9e6');F('#1d1f22',W*.47,H*.83,14,44);c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=3;c.strokeRect(W*.3,H*.46,W*.38,H*.6)});
  at('book',(W,H)=>{F('#b39c78',0,0,W,H);for(let i=0;i<90;i++)blob(r(0,W),r()<.5?r(0,H*.16):r(H*.66,H),r(12,42),r(8,24),['#8a5230','#42667f','#6a4d33','#a8843f','#8fa3a8','#4f6b41','#cdbf9f'][r(0,7)|0],r(0,3));F('#cbb73a',36,H*.14,W-72,H*.52);F('#d8c95a',56,H*.17,W-112,14);lines(90,H*.27,440,6,30,'#8a7c28',8);F('#355f80',0,H-20,W,20)});
  at('green',(W,H)=>{const g=c.createLinearGradient(0,0,W,H);g.addColorStop(0,'#0f7a32');g.addColorStop(1,'#085a22');c.fillStyle=g;c.fillRect(0,0,W,H);flip(W,H,()=>{T('Tiloc',W*.5,H*.2,'800 130px Arial','#e9f4e6');lines(W*.2,H*.4,W*.6,2,28,'#a7d9ae',8);T('CE  10',W*.3,H*.86,'700 46px Arial','#d5edd6')});F('#0b5f27',0,0,W,10)});
  at('kirk',(W,H)=>{F('#dfe2e1',0,0,W,H);F('#17191b',W*.2,H*.2,W*.6,H*.4);T('KIRKLAND',W*.5,H*.41,'800 78px Arial','#eef0ee');lines(W*.25,H*.7,W*.5,3,18,'#8b9092',6);F('#b5262f',0,H*.2,50,H*.4)});
  at('litter',(W,H)=>{F('#f1f1ee',0,0,W,H);blob(W*.46,H*.5,170,84,'#c8242c',-.2);T('SAVE',W*.46,H*.5,'900 92px Arial','#fff');lines(60,H*.75,380,4,24,'#9a9fa3',6);F('#2d5fa3',60,50,220,30)});
  at('mag',(W,H)=>{F('#b9c6d4',0,0,W,H);F('#31465f',0,0,W*.4,H);for(let i=0;i<14;i++)blob(r(W*.4,W),r(0,H),40,20,['#d7a44c','#7da3b9','#e9e3d4'][i%3])});at('mag2',(W,H)=>{F('#e9e6dc',0,0,W,H);F('#9c2f35',0,0,W,40);lines(30,60,420,4,16,'#777')})});
 const crink=pixelTex(256,256,(x,y)=>{const n=noise(x+noise(y,x)*40,y+noise(x,y+90)*40),q=noise(x*3+9,y*2);return .45+.4*Math.pow(1-Math.min(1,Math.abs(n)*2.2),3)+.12*q},{inches:.16});
 const chrome=mat({color:'#c9cdce',roughness:.17,metalness:1}),film=mat({map:atlas,vertexColors:true,roughness:.36,clearcoat:.35,clearcoatRoughness:.25,bumpMap:crink,bumpScale:1.6,side:THREE.DoubleSide}),
  paper=mat({map:atlas,vertexColors:true,roughness:.78,side:THREE.DoubleSide}),satin=mat({vertexColors:true,roughness:.42,bumpMap:TEX.grain(),bumpScale:.2}),card=mat({vertexColors:true,roughness:.92,bumpMap:TEX.flute(),bumpScale:.5}),
  tote=mat({map:atlas,vertexColors:true,roughness:.7,bumpMap:crink,bumpScale:.7,side:THREE.DoubleSide}),cloth=mat({vertexColors:true,roughness:.93,bumpMap:TEX.weave(),bumpScale:.5,side:THREE.DoubleSide}),clear=mat({color:'#e9f1f5',transparent:true,opacity:.34,roughness:.1,clearcoat:1,bumpMap:crink,bumpScale:2.5,side:THREE.DoubleSide,depthWrite:false}),steel=mat({color:'#c5c9cc',roughness:.14,metalness:1});

 // posts carry a rolled groove every inch
 const groove=c=>pixelTex(4,128,(x,y)=>{const q=Math.abs(y-64)/128,k=q<.065?1-Math.pow(1-q/.065,.6):1;return c?[214*(.45+.55*k),218*(.45+.55*k),215*(.45+.55*k)]:k},{inches:1,color:c}),post=mat({map:groove(true),bumpMap:groove(false),bumpScale:3,roughness:.2,metalness:1});

 // ---------- helpers ----------
 const K=new THREE.Color();
 /** colour per vertex; f(x,y,z) gives a brightness */
 const tint=(e,col,f)=>{const p=e.geometry.attributes.position,a=new Float32Array(p.count*3);K.set(col);for(let i=0;i<p.count;i++){const q=f?f(p.getX(i),p.getY(i),p.getZ(i)):1;a[i*3]=K.r*q;a[i*3+1]=K.g*q;a[i*3+2]=K.b*q}e.geometry.setAttribute('color',new THREE.BufferAttribute(a,3));return e};
 const uv=(e,k,f)=>{const[x,y,W,H]=A[k],u=e.geometry.attributes.uv,p=e.geometry.attributes.position;for(let i=0;i<u.count;i++){let[a,c]=f?f(p.getX(i),p.getY(i),p.getZ(i)):[u.getX(i),u.getY(i)];a=Math.min(.995,Math.max(.005,a));c=Math.min(.995,Math.max(.005,c));u.setXY(i,(x+a*W)/2048,1-(y+(1-c)*H)/2048)}return e};
 const box=(w,h,d,at,col,m=satin,rot,r=.08)=>{const e=r?b.rbox(w,h,d,r,at,m,rot,1):b.box(w,h,d,at,m,rot);if(m===paper||m===film)uv(e,'white',()=>[.5,.5]);return tint(e,col)};
 const print=(k,w,h,at,rot,m=paper)=>tint(uv(b.plane(w,h,at,m,rot),k),'#fff');
 const pw=(v,e)=>Math.sign(v)*Math.abs(v)**e;
 /** soft lump standing on c: half sizes s, e = boxiness (1 round .. .3 boxy), folds amp at frequency f. shape(x,y,z) may bend it. */
 const ridge=(x,y)=>.34-Math.min(1,Math.abs(noise(x,y))*3.2);
 const lump=({c,s,e=.6,amp=.5,f=14,seed=0,col='#fff',k='white',m=film,nu=60,nv=36,shape,shade=.35,fold=[0,0],skirt=0})=>{
  // samples crowd toward the front, where they are seen; creases are sharp ridges at two sizes, folds run down from the top
  nu=Math.round(nu*.92);nv=Math.round(nv*.94);const q=b.surface((u,v)=>{const a=(u+.095*Math.sin(u*Math.PI*2))*Math.PI*2,t=(v-.5)*Math.PI,ct=pw(Math.cos(t),e);let x=-pw(Math.sin(a),e)*ct,y=pw(Math.sin(t),e)*.5+.5,z=-pw(Math.cos(a),e)*ct;
   const X=x*s[0],Y=y*s[1],Z=z*s[2],wx=noise(Y*f+seed*3,X*f)*14,n=ridge(X*f+seed*31+Z*f*.45+wx,Y*f*.8+seed*17-Z*f*.3),n1=ridge(X*f*2.1-Y*f*.9+seed*13,Y*f*1.5+Z*f+seed*11),n2=noise(X*f*.45+seed*7+Z*f*.3+Y*4,Y*f*.4+seed*5),edge=Math.min(1,y*5),
    fd=fold[1]*Math.abs(Math.sin(a*fold[0]+noise(a*20+seed*9,Y*8)*4))*Math.sin(Math.min(1,y*1.25)*Math.PI*.85+.35),g=(amp*(n*.75+n1*.32+n2*1.35)+fd)*edge,sk=1+skirt*Math.pow(1-y,3);
   let P=[(X+x*g)*sk,Math.max(.02,Y+(y-.3)*g*1.1),(Z+z*g)*sk];if(shape)P=shape(...P);return[P[0]+c[0],P[1]+c[1],P[2]+c[2]]},m,nu,nv);
  uv(q,k,(x,y,z)=>{const a=(x-c[0])/s[0]/2.1;return[(z<c[2]?-a:a)+.5,(y-c[1])/s[1]/1.04]});if(m!==clear)tint(q,col,(x,y,z)=>1-shade*(1-Math.min(1,(y-c[1])/s[1]*1.3+.1)));else q.castShadow=false;return q};
 /** stacked rounded-rectangle rings [w,d,r,y] -> solid with soft corners */
 const loft=(rings,at,m,col,f)=>{const pts=[],n=8,v=[],ix=[],U=[];for(const[w,d,r,y]of rings)for(let k=0;k<4;k++)for(let i=0;i<n;i++){const a=(k+i/(n-1))*Math.PI/2,x=(k===0||k===3?1:-1)*(w/2-r)+Math.cos(a)*r,z=(k<2?1:-1)*(d/2-r)+Math.sin(a)*r;v.push(x,y,z);U.push(x+z,y)}
  const N=n*4;for(let j=0;j<rings.length-1;j++)for(let i=0;i<N;i++){const a=j*N+i,c=j*N+(i+1)%N;ix.push(a,a+N,c,c,a+N,c+N)}for(const[j,q]of[[0,0],[rings.length-1,1]]){const o=j*N;for(let i=1;i<N-1;i++)q?ix.push(o,o+i+1,o+i):ix.push(o,o+i,o+i+1)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setIndex(ix);const e=b.add(toCreasedNormals(g,.6),m,at);return col?tint(e,col,f):e};

 // ---------- the rack ----------
 const px=W/2-.6,pz=D/2-.6,bar=(a,c,r,q=6)=>b.bar(a,c,r,chrome,{seg:q});
 const postTop=S3+6.2;for(const x of[-px,px])for(const z of[-pz,pz]){const L=b.lathe([[0,.9],[.5,.9],[.5,postTop-.14],[.46,postTop-.03],[.36,postTop],[0,postTop]],[x,0,z],post,null,24),pp=L.geometry.attributes.position,pu=L.geometry.attributes.uv;for(let i=0;i<pu.count;i++)pu.setXY(i,pu.getX(i),pp.getY(i));L.geometry=toCreasedNormals(L.geometry,.5);
  b.cyl(.22,.7,[x,.6,z],chrome,null,{seg:8});b.lathe([[0,0],[.62,0],[.66,.2],[.4,.45],[.2,.5]],[x,0,z],chrome,null,14)}
 const shelf=y=>{const t=y-.11,lo=y-1.25;
  for(const z of[-pz,pz]){bar([-px,t-.1,z],[px,t-.1,z],.13,8);bar([-px,lo,z],[px,lo,z],.13,8)}for(const x of[-px,px]){bar([x,t-.1,-pz],[x,t-.1,pz],.13,8);bar([x,lo,-pz],[x,lo,pz],.13,8)}
  // zigzag between the two edge wires, one bent wire per side
  const zig=(L,f)=>{const n=Math.round(L/1.45);for(let i=0;i<n;i++){const a=-L/2+i*L/n,c=a+L/n;bar(f(a,i%2?t-.16:lo+.06),f(c,i%2?lo+.06:t-.16),.1,5)}};
  for(const z of[-pz,pz])zig(W-2.4,(q,y)=>[q,y,z]);for(const x of[-px,px])zig(D-2.4,(q,y)=>[x,y,q]);
  for(let x=-px+.95;x<px-.5;x+=.97)bar([x,t,-pz-.12],[x,t,pz+.12],.07,5);for(const z of[-3.6,0,3.6])bar([-px,t-.17,z],[px,t-.17,z],.1,6);
  for(const x of[-px,px])for(const z of[-pz,pz]){b.lathe([[.5,-1.5],[.78,-1.5],[.8,-1.35],[.68,-.05],[.6,0],[.5,0]],[x,y+.02,z],chrome,null,16);tint(b.cyl(.565,.16,[x,y+.1,z],satin,null,{seg:12}),'#15171a')}};
 for(const y of[S1,S2,S3])shelf(y);if(S1>13)shelf(4);

 // ---------- top shelf ----------
 b.group([0,S3,0],null,()=>{
  // white sheet dumped in soft layers: long rounded folds, flat toward the box, one corner hanging over the front edge
  const sheet=(cx,cz,hx,hz,top,y0,sd,ang,col,nu,nv,peak=[0,0])=>{const C=Math.cos(ang),S=Math.sin(ang),cr=p=>{const q=Math.sin(p);return 1.07-Math.sqrt(q*q+.015)},vis=[],edge=7.7;
   const e=b.surface((u,v)=>{const a=(u-.5)*2,q=(.5-v)*2,rim=1+.2*noise(a*55+sd*31,q*55+sd*9),x=a*hx*Math.sqrt(1-q*q*.4)*rim,z=q*hz*Math.sqrt(1-a*a*.4)*rim,m=Math.max(Math.abs(a),Math.abs(q)),r=Math.min(1,.6*Math.hypot(a,q)+.4*m),env=1-r**3.2;
     // narrow crests and wide hollows that wander, run together and fade, crossed by small creases
     const w1=noise(x*4.5+sd*17,z*4.5+sd)*3,w2=noise(x*6+sd*3,z*6+sd*23)*3,along=x*C+z*S,side=-x*S+z*C,fade=.55+.9*Math.abs(noise(x*5+sd*41,z*5));
     const f=1.5*fade*cr(side*.8+along*.1+w1)**1.5+.7*fade*cr(side*1.5-along*.45+w2+w1*.6)**1.6+.32*cr(along*1.1+side*.8+w2*2)**2+.16*noise(x*26+sd,z*26),mound=Math.exp(-((a-peak[0])**2+(q-peak[1])**2)*1.6);
     let y=y0*Math.min(1,env*2)+Math.max(0,env)**.6*top*(.2+.8*mound)+f*(.35+.65*Math.sqrt(Math.max(0,env)))*(.6+.4*mound)+.06,Z=cz+z;vis.push(f);
     if(Z>edge){const over=Z-edge;y=Math.max(y*Math.exp(-over*1.5),0)-Math.max(0,over-.35)*1.15;Z=edge+.5*(1-Math.exp(-over*2))+.12*f}return[cx+x,y,Z]},cloth,nu,nv,{inches:[9,9]});
   let i=0;return tint(e,col,()=>.5+.5*Math.min(1,vis[i++]/1.25))};
  sheet(-11.1,1.1,5.9,7.7,1.4,.1,3,.5,'#b3b8c0',74,54,[-.3,-.2]);sheet(-12.7,-1.3,4.4,5.2,2.5,1,7,-.35,'#bec2c9',54,42,[-.1,-.1]);sheet(-8.6,1.6,3.2,4.4,.6,.7,12,.95,'#b7bbc3',32,30,[-.4,-.3]);
  // loose magazines under the heap
  for(let i=0;i<6;i++){const e=uv(b.box(5.6,.11,8.2,[-6.4+R(-.4,.4),.08+i*.13,3.2+R(-.3,.5)],paper,[0,R(-9,9),0]),'white',(x,y,z)=>[x/5.6+.5,z/8.2+.5]);tint(e,['#f2f1ec','#c9d3da','#efe9dc'][i%3])}
  // brown carton and the purple picture box
  box(2.6,7.1,11,[-3.6,3.56,.9],'#7a5233',card);box(1.5,.06,11,[-3.6,7.15,.9],'#94693f',card);
  const fz=6.9,BX=2.6;box(10,7.2,11.6,[BX,3.62,.75],'#33307e',card,null,.12);
  tint(b.surface((u,v)=>{const x=(u-.5)*9.96,y=.06+v*(4.05-.55*Math.max(0,.5-u));return[BX+x,y,fz+.02+.11*Math.sin(v*3.1)+.05*noise(x*22+y*9,y*16-x*6)]},card,50,14),'#45419c',(x,y)=>.86+.22*noise(x*13+y*20,y*13)+.06*y);
  tint(b.surface((u,v)=>[BX+(u-.5)*9.96,3.4+v*3.8,fz-.28],card,2,2),'#12143a');for(const x of[-4.96,4.96])box(.1,3.8,.5,[BX+x,5.3,fz-.2],'#5d8fd0',card,null,0);
  box(10.1,.12,.1,[BX,7.2,fz-.3],'#23265a',card,null,0);box(.12,.14,11.6,[BX+5,7.24,.75],'#7fb2dc',card,null,0);
  // books and CD cases leaning right on top of it
  const book=(x,t,hh,dd,a,col,z,pg='#eceae2')=>b.group([x,7.28,z],[0,R(-4,4),a],()=>{box(.07,hh,dd,[-t/2,hh/2,0],col,satin,null,0);box(.07,hh,dd,[t/2,hh/2,0],col,satin,null,0);box(t,.07,dd,[0,.04,0],col,satin,null,0);box(t-.06,hh-.16,dd-.12,[0,hh/2,0],pg,paper,null,0)});
  let x=-2.6;const cs=['#22252c','#e9e8e4','#32405a','#1a1b1f','#dcd9d2','#5a6a72','#e8e8ea','#272a30','#f0efe9','#3d2d30'];
  for(let i=0;i<15;i++){const t=R(.16,.42);book(x,t,R(4.6,5.7),5,-27+R(-4,3),cs[i%10],1.7+R(-.5,.6),i%4===1?'#2a2d33':'#f1f0ea');x+=t+.17}
  book(4.6,.5,6.6,6,-29,'#e6e7e9',2);book(5.5,.4,6.5,6,-31,'#30343b',2.2);
  book(4.1,.9,5.9,5.4,-14,'#2b3038',-3.5,'#b9b1a0');book(.6,1.6,6.2,5.6,-9,'#560d16',-3.5,'#a89d88');book(2.5,.6,5.8,5.3,-13,'#222831',-3.5);
  // open workbook slumped over the front edge
  const sag=(u,v,o)=>{const x=(u-.5)*10.4,z=v*6.4,over=Math.max(0,z-3.3);return[BX-.3+x+v*.5,7.62+o+.35*Math.sin(u*3.1)-.13*over**1.75-.5*Math.max(0,.22-u)*z+.07*noise(x*9,z*9),4.3+z-over*.18]};
  for(let i=0;i<5;i++)tint(uv(b.surface((u,v)=>sag(u,v,-.05*(5-i)),paper,26,12),'white'),i%2?'#d9d6cb':'#f3f1ea');const pg=b.surface((u,v)=>sag(u,1-v,0),paper,30,16);tint(uv(pg,'book'),'#fff');
  // two mint boxes
  const tub=(y,hh,g)=>{const f=(x,q)=>.93+.07*q/hh+.03*noise(x*9+y*7,q*9);loft([[8.5,11.5,1,0],[8.9,11.9,1.2,.18],[9.35,12.4,1.25,hh-1.1],[9.4,12.45,1.25,hh-1.06],[9.75,12.8,1.35,hh-1],[9.75,12.8,1.35,hh-.82],[9.5,12.5,1.3,hh-.8]],[12,y,.4],satin,g,f);
   loft([[9.9,12.95,1.4,hh-.78],[9.98,13.05,1.45,hh-.7],[9.98,13.05,1.45,hh-.3],[9.8,12.85,1.35,hh-.16],[9.3,12.4,1.2,hh-.14],[9.1,12.2,1.1,hh-.26],[8.9,12,1.1,hh-.26]],[12,y,.4],satin,'#dbe9e2');
   for(const q of[-1,1])box(.2,.7,2.6,[12+q*4.95,y+hh-1.2,.4],'#d3e4dc',satin,null,.09)};
  tub(.05,6.9,'#bcd2c8');tub(6.82,6.9,'#c6dad1')});

 // ---------- middle shelf ----------
 b.group([0,S2,0],null,()=>{
  // big dark green lawn bag lying across the back
  lump({c:[8.3,0,-3.6],s:[8.2,13.1,2.7],e:.42,amp:.7,f:8,seed:12,k:'lawn',nu:60,nv:34});
  // brown carton behind the red bag, black cap on it
  box(8.6,9,6,[-4.3,4.55,-4],'#74522f',card);for(const[z,a]of[[-.9,24],[-7.1,-18]])box(8.5,.16,2.7,[-4.3,9.3,z+(a>0?1:0)],'#a47c52',card,[a,0,0],.04);lump({c:[-4.2,9.3,-3.4],s:[4.2,2.9,2.6],e:.9,amp:.6,f:12,seed:21,col:'#1b1d22',m:cloth,nu:36,nv:20});
  // red and white striped store bag against the left end
  lump({c:[-13.1,0,-3.2],s:[4.4,13.1,3],e:.45,amp:.6,f:7,seed:17,k:'stripe',m:tote,nu:48,nv:34,shape:(x,y,z)=>[x*(1-.2*y/13)+y*.05,y,z*(1-.45*y/13)]});
  // white and green food sack with a pinched top
  lump({c:[-10.8,0,1.7],s:[2.75,12.7,1.9],e:.6,amp:.5,f:10,seed:29,k:'sack',nu:50,nv:36,shape:(x,y,z)=>{const t=Math.max(0,(y-6)/7);return[x*(1-.62*t*t)+t*.5,y,z*(1-.85*t)+.3*t]}});
  // table-cover box with tissue and a lime scrap poking out
  b.group([-13.1,0,5.2],[0,5,0],()=>{box(7.6,3.9,3.2,[0,1.98,0],'#e9eef2',card);print('covers',7.5,3.8,[0,1.98,1.63]);tint(uv(b.plane(3.1,3.8,[-3.83,1.98,0],paper,[0,-90,0]),'white'),'#3f83bf');
   for(const[q,a]of[[-.1,50],[.1,-64]])box(7.5,.1,1.6,[0,4.3,q>0?1.5:-1.5],'#dfe5ea',card,[a,0,0],.03);
   lump({c:[1.2,3.2,0],s:[2.5,3.1,1.6],e:1,amp:1,f:15,seed:33,col:'#eff0ef',nu:44,nv:24,shade:.15});lump({c:[-2,3.2,.1],s:[1.6,2.9,1.3],e:1,amp:.6,f:16,seed:35,col:'#9fd04e',nu:34,nv:20,shade:.2});lump({c:[-.4,3.4,-.9],s:[1.6,3.4,1],e:1,amp:.6,f:16,seed:37,col:'#2c6c37',nu:30,nv:18})});
  // white bag slumped between
  lump({c:[-8.3,0,5.1],s:[1.9,4.3,2.4],e:.8,amp:.9,f:12,seed:41,col:'#e4e5e6',nu:44,nv:26,shape:(x,y,z)=>[x-y*.18,y,z]});
  // the red tote slumped flat, pointed at its left end and higher at the right, with a wrapped white packet on it
  lump({c:[-2.4,0,3.3],s:[5.6,6.6,3.9],e:.5,amp:.75,f:8,seed:46,k:'red',m:tote,nu:68,nv:38,shade:.6,fold:[3,.5],shape:(x,y,z)=>{const t=Math.min(1,Math.max(0,(x+5.6)/8)),q=t*t*(3-2*t);return[x+(y>3?(y-3)*.1:0),y*(.5+.5*q),z*(1-.35*y/6.6)*(.72+.28*q)]}});
  b.group([-3.6,5.2,2.3],[0,6,9],()=>{lump({c:[-.4,0,0],s:[3.1,3,2.1],e:.5,amp:.35,f:9,seed:50,col:'#e3e6e8',nu:44,nv:22,shade:.2});lump({c:[0,-.1,0],s:[3.9,3.5,2.6],e:.62,amp:.6,f:13,seed:52,m:clear,nu:44,nv:24});lump({c:[4.4,.5,.2],s:[2.1,1.9,1.4],e:1,amp:.9,f:18,seed:55,m:clear,nu:30,nv:18})});
  // amazon-style carton, flaps up
  b.group([6.1,0,4],[0,-5,0],()=>{box(5.9,7.2,5.2,[0,3.62,0],'#96703f',card,null,.1);print('carton',5.84,7.1,[0,3.62,2.63]);box(5.7,.12,.06,[0,7.2,2.6],'#8a6641',card,null,0);
   box(5.8,2.2,.14,[0,8.1,-2.8],'#a57d50',card,[-16,0,0],.03);box(.14,1.9,5,[-3.2,7.9,0],'#bb9263',card,[0,0,24],.03);box(5.6,.05,4.9,[0,7.23,0],'#4d3a28',card,null,0);
   lump({c:[2.9,0,1.5],s:[.9,8.2,1.9],e:.8,amp:.6,f:14,seed:61,m:clear,nu:30,nv:26});lump({c:[-.4,6.9,-.3],s:[2.1,2.5,1.8],e:1,amp:.7,f:15,seed:63,col:'#1d1f23',nu:34,nv:18})});
  // green box, white bottles behind its edge
  b.group([12.9,0,4.2],[0,-3,0],()=>{box(6,6.2,4.6,[0,3.12,0],'#0b5f25',card,null,.06);print('green',5.95,6.1,[0,3.12,2.33]);tint(uv(b.plane(4.5,6.1,[3.03,3.12,0],paper,[0,90,0]),'white'),'#0a5422');tint(uv(b.plane(5.9,4.5,[0,6.24,0],paper,[-90,0,0]),'white'),'#0f7030');
   const bot=(x,z,q)=>{tint(b.lathe([[0,0],[.9,0],[1,.15],[1,1.7],[.85,2.1],[.42,2.35],[.42,2.6],[.56,2.62],[.56,3.2],[.5,3.28],[0,3.28]],[x,6.26,z],satin,[0,0,q],18),'#eff1f1')};bot(1.9,.5,0);
   box(2,.1,2.6,[.3,6.9,1.1],'#f2f2ee',paper,[35,20,14],0)});
  // lime cordless tool lying on the cartons
  const lime='#46b31c';b.group([9.2,8.5,3.1],[8,-24,-10],()=>{const g=b.cyl(1.05,3.6,[0,.9,0],satin,[0,0,90],{seg:20});tint(g,lime);tint(b.cyl(1.08,.5,[-1.55,.9,0],satin,[0,0,90],{seg:20}),'#1a1c1f');tint(b.cyl(.72,1.5,[-2.5,.9,0],satin,[0,0,90],{seg:16,r2:.45}),'#1f2124');tint(b.cyl(.95,.3,[1.95,.9,0],satin,[0,0,90],{seg:20}),'#2a2d30');
   box(1.25,3,1.5,[.9,-1,0],lime,satin,[0,0,14],.4);box(.5,1.9,1.55,[.1,-1,0],'#1c1e21',satin,[0,0,14],.2);box(2.5,1,1.9,[1.3,-2.6,0],'#1c1e21',satin,[0,0,0],.25);const l=print('mag2',1.5,.8,[.2,.95,1.07]);for(const q of[-.5,-.2,.1,.4])box(.1,.3,.05,[1.2+q*.5,1.5,.9],'#2b5d17',satin,null,0)})});

 // ---------- bottom shelf ----------
 b.group([0,S1,0],null,()=>{
  box(17.5,9.6,5,[-7.6,4.85,-4.5],'#654628',card);box(17.4,.14,2.6,[-7.6,9.75,-1.1],'#7d5a36',card,[12,0,0],.03);for(const y of[3.2,6.3])box(17.52,.12,5.06,[-7.6,y,-4.5],'#3d2914',card,null,0);box(2.2,9.62,5.08,[-7.2,4.86,-4.5],'#8a6a40',card,null,0);
  // aqua bag, crumpled clear wrap
  lump({c:[-14.6,0,3.8],s:[2.4,8.2,3],e:.55,amp:.8,f:12,seed:71,col:'#0f86a0',nu:60,nv:38,fold:[6,.45],shape:(x,y,z)=>{const q=Math.max(0,(y-4.6)/3.6),n=1-.8*Math.sin(Math.min(1,q*1.15)*1.57)+.35*Math.max(0,q-.8)*5;return[x*n+q*.5,y*1.06,z*n]}});
  lump({c:[-10.1,0,4.7],s:[2.4,4.2,2.5],e:.9,amp:1,f:16,seed:74,m:clear,nu:56,nv:32});lump({c:[-10.1,0,4.6],s:[1.8,3,1.8],e:1,amp:.9,f:18,seed:76,m:clear,nu:40,nv:24});lump({c:[-10.1,0,4.5],s:[1.5,2,1.3],e:1,amp:.6,f:18,seed:77,col:'#d6dcdf',nu:20,nv:12});
  // steel kettle
  b.group([-1.4,.05,1.75],[0,24,0],()=>{tint(b.cyl(3.1,.8,[0,.4,0],satin,null,{seg:36}),'#16181a');b.lathe([[0,.8],[3.25,.8],[3.5,1.1],[3.62,2],[3.5,3.4],[3.05,4.9],[2.3,6],[2,6.3],[1.95,6.4]],[0,0,0],steel,null,56);b.lathe([[2.06,6.35],[2,6.55],[1.3,6.95],[.5,7.12],[0,7.14]],[0,0,0],steel,null,40);tint(b.cyl(.5,.6,[0,7.4,0],satin,null,{seg:18,r2:.66}),'#17191b');
   tint(b.tube([[-1.9,6.2,0],[-2.9,7.8,0],[-2.2,9.6,0],[0,10.1,0],[2.5,9.4,0],[3.7,7.4,0],[3.25,4.7,0]],.42,satin,{sides:10,seg:40}),'#17191b');tint(b.tube([[-.9,10.02,.1],[.4,10.1,.1],[1.7,9.75,.1]],.46,satin,{sides:10,seg:14}),'#b3202a');
   b.bar([-2.7,4,0],[-5,6.3,0],.75,steel,{r2:.42,seg:20});b.ring(.43,.06,[-5,6.3,0],steel,[0,90,0]);tint(b.cyl(.4,.04,[-4.97,6.28,0],satin,[0,0,43],{seg:16}),'#0d0e0f')});
  // black pans and lids in front of it
  const pan=(x,z,r,y,hh)=>tint(b.lathe([[0,y],[r-.2,y],[r,y+.2],[r,y+hh-.15],[r-.12,y+hh],[r-.3,y+hh],[r-.4,y+hh-.25],[0,y+hh-.25]],[x,0,z],satin,null,40),'#1a1b1e');pan(-5.5,5.9,2.2,0,.9);pan(-5.55,5.85,2.05,.9,.7);pan(2.9,6,2.2,0,1);pan(2.85,5.95,2,1,.8);tint(b.ball(.4,[2.85,1.75,5.95],satin,[1,.8,1]),'#24262a');
  // red straps hanging from the shelf above
  for(const[x,z,l]of[[-7.4,6.2,3.6],[-3.6,6,2.8],[-3.1,6.1,4]])tint(uv(b.surface((u,v)=>[x+(u-.5)*.62+.16*Math.sin(v*5),GAP-1.2-v*l,z+.16*Math.sin(v*7+x)],film,2,14),'white'),'#9a1420');
  // white lattice basket with a store pack and bags in it
  const BW=10.6,BD=8.6,X=10.6,Z=2.4,P='#e6e8e7';loft([[BW-1.2,BD-1.2,.9,.05],[BW-1,BD-1,.9,.3],[BW-1.3,BD-1.3,.8,.32]],[X,0,Z],satin,P);const rim=(y,t,o)=>{for(const q of[-1,1]){box(BW+o,t,.24,[X,y,Z+q*(BD+o)/2],P,satin,null,0);box(.24,t,BD+o,[X+q*(BW+o)/2,y,Z],P,satin,null,0)}};rim(5.2,.55,.1);for(let i=0;i<5;i++)rim(.6+i*.9,.22,-.75+i*.15);
  for(let i=0;i<=14;i++){const x=(i/14-.5);for(const q of[-1,1])tint(b.bar([X+x*(BW-1),.2,Z+q*(BD-1)/2],[X+x*BW,5.1,Z+q*BD/2],.12,satin,{seg:5}),P)}for(let i=1;i<10;i++){const z=(i/10-.5);for(const q of[-1,1])tint(b.bar([X+q*(BW-1)/2,.2,Z+z*(BD-1)],[X+q*BW/2,5.1,Z+z*BD],.12,satin,{seg:5}),P)}
  box(8.8,3.6,7,[X,2.3,Z],'#5c6266',card,null,.3);box(8.6,2.9,3.6,[X,5.5,Z-1.6],'#b9bdbd',card,null,.2);
  lump({c:[X-2,3.4,Z+1.6],s:[3.1,3.9,2.2],e:.7,amp:1,f:12,seed:83,k:'litter',nu:56,nv:30});lump({c:[X+2.7,3.4,Z+1.8],s:[2.4,3.4,2.2],e:.8,amp:1,f:13,seed:86,col:'#e7e9ea',nu:46,nv:26});
  b.group([X+.2,6.75,Z-1.3],[0,3,-2],()=>{box(9.4,3.9,4.4,[0,1.97,0],'#d9dddc',satin,null,.7);print('kirk',9,3,[0,1.97,2.23],null,film)});
 });
 b.into=b.g;return b.g}
