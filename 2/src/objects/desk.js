// Teal folding table used as a desk: curved monitor, LED keyboard, mouse on a photo pad, two curved speakers, papers, folder, skullcap and cables.
export default function(kit,{w,h,d}){const{builder,M,mat,TEX,THREE,drawTex,pixelTex,noise,rng}=kit,b=builder(),R=rng(41),S=THREE.DoubleSide;
 const clamp=(x,a=0,c=1)=>Math.min(c,Math.max(a,x)),smooth=x=>{x=clamp(x);return x*x*(3-2*x)},lerp=(a,c,t)=>a+(c-a)*t;
 /** smooth curve through [t,value] stops */
 const curve=(s)=>t=>{let i=0;while(i<s.length-2&&t>s[i+1][0])i++;const q=clamp((t-s[i][0])/(s[i+1][0]-s[i][0])),p=k=>s[clamp(k,0,s.length-1)][1],a=p(i-1),y=p(i),z=p(i+1),e=p(i+2);return .5*(2*y+(z-a)*q+(2*a-5*y+4*z-e)*q*q+(3*y-a-3*z+e)*q*q*q)};

 // lighter parts than the kit's defaults, floor-safe cables, and straight slabs that also work inside turned groups
 {const rb=b.rbox,tb=b.tube;b.rbox=(a,c,e,q,at,m,rot,seg=Math.max(a,c,e)>4?2:1)=>rb(a,c,e,q,at,m,rot,seg);
  b.tube=(...a)=>{const e=tb(...a),p=e.geometry.attributes.position,y0=b.into===b.g?.02:-h+.02;if(b.low)for(let i=0;i<p.count;i++)if(p.getY(i)<y0)p.setY(i,y0);return e}}
 const slab=(a,c,wd,t,m)=>{const A=new THREE.Vector3(...a),C=new THREE.Vector3(...c),D=C.clone().sub(A),e=b.box(t,wd,D.length(),A.clone().add(C).multiplyScalar(.5).toArray(),m),q=new THREE.Matrix4().lookAt(C,A,new THREE.Vector3(0,1,0));e.quaternion.setFromRotationMatrix(q);return e};
 const dot=(q,at,m,sc)=>{const e=b.add(new THREE.SphereGeometry(q,12,8),m,at);e.scale.set(...sc);return e};

 // ----- materials -----
 const blk=M.plastic('#17181b',.5),steel=M.painted('#141517',.42),satin=mat({color:'#0d0e10',roughness:.46,side:S}),cord=mat({color:'#0a0b0c',roughness:.551}),chrome=M.metal('#c3c7cc',.22);
 const VC=mat({color:'#ffffff',vertexColors:true,roughness:.5,side:S});
 const TINT=new Map([[satin,'#0d0e10'],[cord,'#0a0b0c']]); // swapped for VC at the end
 const paint=(e,c)=>{const q=new THREE.Color(c),n=e.geometry.attributes.position.count,a=new Float32Array(n*3);for(let i=0;i<n;i++)a.set([q.r,q.g,q.b],i*3);e.geometry.setAttribute('color',new THREE.BufferAttribute(a,3));return e};
 // pebbled vinyl: light teal cells with dark cracks
 const cells=(()=>{const n=46,px=1024,r=rng(9),P=[];for(let i=0;i<n*n;i++)P.push([r(.08,.92),r(.08,.92),r()]);const col=new Uint8Array(px*px*3),hgt=new Float32Array(px*px);
  for(let y=0;y<px;y++)for(let x=0;x<px;x++){const u=x/px*n,v=y/px*n,i=u|0,j=v|0;let a=9,c=9,id=0;for(let q=-1;q<2;q++)for(let p=-1;p<2;p++){const k=((j+q+n)%n)*n+(i+p+n)%n,e=Math.hypot(i+p+P[k][0]-u,j+q+P[k][1]-v);if(e<a){c=a;a=e;id=P[k][2]}else if(e<c)c=e}
   const g=smooth((c-a)/.2),s=.84+.2*id+.1*noise(x*.25,y*.25),o=y*px+x,z=id>.88?1:0;hgt[o]=g;col[o*3]=lerp(2,(26+30*z)*s,g);col[o*3+1]=lerp(34,(140+20*z)*s,g);col[o*3+2]=lerp(62,(182+8*z)*s,g)}return{px,col,hgt}})();
 const top=mat({map:pixelTex(cells.px,cells.px,(x,y)=>{const o=(y*cells.px+x)*3;return[cells.col[o],cells.col[o+1],cells.col[o+2]]},{inches:10,color:true}),bumpMap:pixelTex(cells.px,cells.px,(x,y)=>cells.hgt[y*cells.px+x],{inches:10}),bumpScale:1.1,roughness:.5});

 // ----- table top: moulded edge swept round a rounded rectangle -----
 const X=w/2,Z=d/2,rc=2.6,path=[];for(const[cx,cz,a0]of[[X-rc,Z-rc,0],[-X+rc,Z-rc,90],[-X+rc,-Z+rc,180],[X-rc,-Z+rc,270]])for(let i=0;i<=12;i++){const a=(a0+i*7.5)*Math.PI/180;path.push([cx,cz,Math.cos(a),Math.sin(a)])}
 {const p=path.slice();path.length=0;for(let i=0;i<p.length;i++){const a=p[i],c=p[(i+1)%p.length];path.push(a);if(i%13===12)for(let k=1;k<6;k++)path.push(a.map((v,q)=>lerp(v,c[q],k/6)))}path.push(path[0]);let L=0;path.forEach((p,i)=>{if(i){const a=path[i-1];L+=Math.hypot(p[0]+p[2]*rc-a[0]-a[2]*rc,p[1]+p[3]*rc-a[1]-a[3]*rc)}p=path[i]=[...p.slice(0,4),L]})}
 const prof=[[1.15,0],[.8,-.015],[.5,-.06],[.25,-.16],[.1,-.3],[.04,-.44],[.02,-.52],[-.02,-.56],[-.035,-.6],[-.02,-.64],[.03,-.67],[.03,-.85],[.03,-1.03],[-.02,-1.07],[-.035,-1.11],[-.02,-1.15],[.03,-1.18],[.03,-1.36],[.03,-1.54],[-.02,-1.58],[-.035,-1.62],[-.02,-1.66],[.03,-1.7],[.06,-1.92],[.2,-2.07],[.45,-2.1],[.7,-2.06],[.75,-1.9],[.78,-1.2]];
 const edgeTex=drawTex(4096,256,(c,W,H)=>{const r=rng(5);c.fillStyle='#0580a9';c.fillRect(0,0,W,H);const y=k=>k/(prof.length-1)*H;
  for(let i=0;i<500;i++){c.fillStyle=`rgba(${r()>.5?'70,180,210':'4,70,100'},${r(.03,.1)})`;c.fillRect(r(0,W),r(0,H),r(20,260),r(1,5))}
  for(const k of[8,14,20]){c.fillStyle='rgba(2,62,88,.5)';c.fillRect(0,y(k)+12,W,6);c.fillStyle='rgba(176,226,236,.8)';c.fillRect(0,y(k)-9,W,17);for(let i=0;i<150;i++){const x=r(0,W);c.fillStyle=r()>.45?`rgba(232,246,248,${r(.4,.9)})`:`rgba(5,128,169,${r(.3,.8)})`;c.fillRect(x,y(k)-r(3,11),r(16,120),r(6,15))}}
  for(let i=0;i<46;i++){const x=r(0,W),q=y(r(5,22)),s=r(2,i<7?11:5);c.fillStyle=`rgba(226,240,240,${r(.6,.95)})`;c.beginPath();for(let a=0;a<9;a++)c.lineTo(x+Math.cos(a*.7)*s*r(.6,1.4),q+Math.sin(a*.7)*s*r(.7,1.3));c.fill()}
 });
 const edge=mat({map:edgeTex,roughness:.36,side:S});
 const rect=(ix,iz,r)=>{const s=Object.assign(new THREE.Shape(),{isShape:true}),a=X-ix,c=Z-iz;s.moveTo(-a+r,-c);s.lineTo(a-r,-c);s.absarc(a-r,-c+r,r,-Math.PI/2,0);s.lineTo(a,c-r);s.absarc(a-r,c-r,r,0,Math.PI/2);s.lineTo(-a+r,c);s.absarc(-a+r,c-r,r,Math.PI/2,Math.PI);s.lineTo(-a,-c+r);s.absarc(-a+r,-c+r,r,Math.PI,Math.PI*1.5);return s};
 {const n=path.length-1,total=path[n][4],e=b.surface((u,v)=>{const p=path[Math.round(u*n)],q=prof[Math.round((1-v)*(prof.length-1))],o=rc-q[0];return[p[0]+p[2]*o,h+q[1],p[1]+p[3]*o]},edge,n,prof.length-1),t=e.geometry.attributes.uv;for(let i=0;i<t.count;i++)t.setX(i,path[Math.round(t.getX(i)*n)][4]/total)}
 b.extrude(rect(1.05,1.05,1.6),.06,[0,h-.022,0],top,[-90,0,0],{bevel:0});
 b.extrude(rect(.7,.7,1.9),.1,[0,h-1.3,0],blk,[90,0,0],{bevel:0});
 // tape scrap on the front edge, black knob stuck on the left front corner
 paint(b.box(.85,.62,.03,[18.4,h-1.28,Z+.015],VC,[0,0,3]),'#dfe9e6');
 b.cyl(.42,.5,[-X+3.1,h-.75,Z+.2],blk,[90,0,0],{seg:20});

 // ----- folding legs -----
 for(const s of[-1,1]){const x=s*19.7,x2=s*9.6;for(const z of[-9,9]){b.bar([x,.5,z],[x,h-1.35,z],.6,steel,{seg:22});b.cyl(.74,1.1,[x,.55,z],blk,null,{r2:.68,seg:20});
   dot(.27,[x,15.6,z+(z>0?.58:-.58)],chrome,[1,1,.5]);dot(.22,[x-s*.58,15.6,z],chrome,[.5,1,1])}
  b.pipe([[x,h-1.9,-9],[x,h-1.9,9]],.6,steel,1);b.bar([x,15.6,-9],[x,15.6,9],.48,steel);b.bar([x,h-7.4,-9],[x,h-7.4,9],.42,steel);
  // brackets that hold the frame to the top
  for(const z of[-7,7]){b.rbox(2.6,.14,1.3,.05,[x,h-1.4,z],steel);b.rbox(1.5,1,1,.2,[x,h-1.8,z],steel);for(const q of[-1.05,1.05])b.cyl(.16,.1,[x+q,h-1.5,z],chrome,null,{seg:8})}
  // two-part folding brace with its lock ring
  const a=[x,h-7.4,0],c=[x2,h-2,0],m=a.map((v,i)=>lerp(v,c[i],.46));for(const z of[-.42,.42])slab([a[0],a[1],z],[m[0]-s*.6,m[1]+.33,z],.95,.14,steel);b.bar(m,c,.46,steel);b.bar(a,m,.36,steel);b.cyl(.2,1.35,m,chrome,[90,0,0],{seg:12});b.bar([m[0]-s*.9,m[1]+.5,0],[m[0]-s*2,m[1]+1.1,0],.62,blk);
  b.rbox(2.4,.14,2.8,.05,[x2,h-1.42,0],steel);b.bar([x2,h-2,-1.5],[x2,h-2,1.5],.5,steel);b.cyl(.2,3.5,[x2,h-2,0],chrome,[90,0,0],{seg:12})}

 b.group([0,h,0],null,()=>{
 // ----- keyboard layout (drawn into the shared glow sheet) -----
const K=.755,kw=18.5,x0=-8.5,z0=-3.15,slope=z=>.98-.055*(z+3.5),keys=[],ux=x=>(x+kw/2)/kw,uz=z=>(z+4)/6.1;
  const row=(r,list)=>{let x=0;for(const k of list){const[s,l]=Array.isArray(k)?k:[k,1];if(s!==null)keys.push([x,r,l,1,s]);x+=l}},_=n=>[null,n];
  row(0,['Esc',_(1),'F1','F2','F3','F4',_(.5),'F5','F6','F7','F8',_(.5),'F9','F10','F11','F12',_(.25),'Prt','Scr','Pau']);
  row(1.25,[...'`1234567890-=',['Bksp',2],_(.25),'Ins','Hm','PU',_(.25),'Num','/','*','-']);row(2.25,[['Tab',1.5],...'QWERTYUIOP[]',['\\',1.5],_(.25),'Del','End','PD',_(.25),'7','8','9']);
  row(3.25,[['Caps',1.75],...'ASDFGHJKL;\'',['Enter',2.25],_(3.5),'4','5','6']);row(4.25,[['Shift',2.25],...'ZXCVBNM,./',['Shift',2.75],_(1.25),'^',_(1.25),'1','2','3']);
  row(5.25,[['Ctrl',1.25],['Win',1.25],['Alt',1.25],['',6.25],['Alt',1.25],['Fn',1.25],['=',1.25],['Ctrl',1.25],_(.25),'<','v','>',_(.25),['0',2],'.']);keys.push([21.5,2.25,1,2,'+'],[21.5,4.25,1,2,'Ent']);
  const gr=rng(17),glow=x=>{const t=ux(x);return t<.2?'#12e050':t<.36?'#a8202c':t<.6?'#ff1c3c':'#1c30ff'};
  /** light leaking between the keys: uneven, strongest at the green left edge and the blue right block */
  const underlight=(c,W,H)=>{c.fillStyle='#020203';c.fillRect(0,0,W,H);for(const[x,r,l,hh]of keys){const a=x0+x*K,z=z0+r*K,px=ux(a)*W,py=uz(z)*H,pw=l*K/kw*W,ph=hh*K/6.1*H,q=gr();c.fillStyle=glow(a);c.globalAlpha=(a>2.2?(q>.6?.9:.3):a<-7?.7:q>.7?.5:.14);c.fillRect(px-1.5,py+6,3,ph-8);if(x+l>21.9){c.globalAlpha=.95;c.fillRect(px+pw-2,py+4,4,ph-6)}c.globalAlpha=.1;c.fillRect(px,py+ph-3,pw,3);c.globalAlpha=1}};
  const hue=x=>{const t=(x+kw/2)/kw;return t<.2?`hsl(${140-t*80},95%,55%)`:t<.6?`hsl(${345-(t-.2)*60},95%,62%)`:`hsl(${250-(t-.6)*60},100%,62%)`};
  const legends=(c,W,H)=>{c.textBaseline='top';for(const[x,r,l,hh,s]of keys){const a=x0+x*K,z=z0+r*K;c.fillStyle=hue(a);c.globalAlpha=.95;c.font=`600 ${s.length>1?19:30}px Arial`;c.fillText(s,ux(a+.17)*W,uz(z+.13)*H);if(l>5)c.fillRect(ux(a+.6)*W,uz(z+.5)*H,l*K*.72/kw*W,3)}};
 // one sheet shared by every little print
 const sheet=drawTex(2048,1696,(c)=>{c.clearRect(0,0,2048,1696);c.save();c.translate(0,1024);legends(c,2048,672);c.restore();c.scale(2,2);c.fillStyle='#b8ff2e';c.save();c.translate(64,56);c.beginPath();c.moveTo(-34,-44);c.quadraticCurveTo(-30,-22,-14,-24);c.lineTo(14,-24);c.quadraticCurveTo(30,-22,34,-44);c.quadraticCurveTo(44,-8,26,12);c.quadraticCurveTo(10,28,0,30);c.quadraticCurveTo(-10,28,-26,12);c.quadraticCurveTo(-44,-8,-34,-44);c.fill();c.globalCompositeOperation='destination-out';for(const s of[-1,1]){c.beginPath();c.ellipse(s*13,-2,9,4,s*.5,0,7);c.fill()}c.globalCompositeOperation='source-over';c.strokeStyle='#b8ff2e';c.lineWidth=7;c.beginPath();c.moveTo(0,28);c.bezierCurveTo(-26,44,26,44,4,62);c.stroke();c.restore();
  c.fillStyle='#dfe2e6';c.font='800 44px Arial';c.fillText('HDMI',136,48);c.font='italic 46px Arial';c.fillText('75',276,48);c.font='14px Arial';c.fillText('Hz',328,48);
  c.fillStyle='#8d9197';c.font='700 40px Arial';c.fillText('SCEPTRE',136,112);c.fillStyle='#c9ccd2';c.font='600 26px Arial';c.fillText('harman/kardon',6,154);
  c.strokeStyle='#5d6068';c.lineWidth=3;c.beginPath();c.arc(32,224,22,0,7);c.stroke();for(let i=0;i<10;i++){const a=i*.63;c.fillStyle='#9fa3ab';c.beginPath();c.arc(32+28*Math.cos(a),224+28*Math.sin(a),2,0,7);c.fill()}
  c.fillStyle='#48a0ff';c.fillRect(104,196,40,56);c.fillStyle='#7dff3a';c.fillRect(160,196,56,56);const rim=c.createLinearGradient(238,0,282,0);rim.addColorStop(.3,'#f2eee4');rim.addColorStop(.6,'#ff4a44');c.fillStyle=rim;c.fillRect(232,196,56,56)});
 const ink=mat({map:sheet,emissiveMap:sheet,emissive:'#ffffff',emissiveIntensity:.6,transparent:true,depthWrite:false,roughness:.5,side:S,polygonOffset:true,polygonOffsetFactor:-2});
 const patch=(f,[x,y,W,H],nu=1,nv=1)=>{const e=b.surface(f,ink,nu,nv),u=e.geometry.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,(x+u.getX(i)*W)/1024,1-(y+(1-u.getY(i))*H)/848);return e};
 const LED=[106,198,36,52],GRN=[166,202,44,44],ORG=[238,202,44,44];

 // ----- printed sheet shared by the mouse pad photos and the papers -----
 const padArt=(c)=>{const r=rng(8),W=925,H=750,poly=(k,...P)=>{c.fillStyle=k;for(const p of P){c.beginPath();const n=p.length,m=(i)=>[(p[i%n][0]+p[(i+1)%n][0])/2,(p[i%n][1]+p[(i+1)%n][1])/2];c.moveTo(...m(0));for(let i=1;i<=n;i++)c.quadraticCurveTo(...p[i%n],...m(i));c.fill()}},line=(k,w,p)=>{c.strokeStyle=k;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.beginPath();c.moveTo(...p[0]);for(let i=1;i<p.length-1;i++)c.quadraticCurveTo(...p[i],(p[i][0]+p[i+1][0])/2,(p[i][1]+p[i+1][1])/2);c.lineTo(...p[p.length-1]);c.stroke()},
   grad=(x,y,w,h,...k)=>{const g=c.createLinearGradient(x,y,x+w*.35,y+h);k.forEach((q,i)=>g.addColorStop(i/(k.length-1),q));c.fillStyle=g;c.fillRect(x,y,w,h)},glow=(x,y,a,e,k)=>{c.save();c.translate(x,y);c.scale(a,e);const g=c.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,k);g.addColorStop(1,k.replace(/[\d.]+\)$/,'0)'));c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore()},
   clip=(x,y,w,h,f)=>{c.save();c.beginPath();c.rect(x,y,w,h);c.clip();f();c.restore()};
  // two cats asleep on a pale cushion
  clip(0,0,445,386,()=>{grad(0,0,445,386,'#a2938f','#c4b3a3','#e4d8c9','#cdbba6');glow(120,300,190,60,'rgba(70,50,40,.5)');line('rgba(120,100,90,.4)',4,[[250,90],[340,70],[445,30]]);
   poly('#1b191b',[[-20,90],[60,40],[110,80],[140,140],[140,210],[100,262],[-20,262]]);poly('#63646d',[[62,66],[120,18],[215,14],[300,66],[335,118],[240,180],[170,160],[110,140]]);poly('#80818a',[[100,60],[150,30],[210,30],[250,70],[180,90]]);
   poly('#eee9e4',[[58,85],[98,108],[74,165],[48,232],[16,224],[34,150]],[[128,128],[180,172],[222,168],[268,112],[325,104],[334,140],[300,205],[292,268],[252,245],[236,190],[170,180],[150,215],[130,190]]);poly('#1d1a1c',[[72,130],[132,138],[130,200],[96,262],[48,226]],[[250,146],[296,132],[290,205],[252,196]],[[140,206],[200,166],[244,200],[290,252],[308,310],[292,384],[228,352],[172,316],[142,272]],[[-10,212],[100,228],[120,262],[-10,256]]);
   poly('#ece6e0',[[142,240],[170,234],[158,292]]);glow(215,262,44,36,'rgba(110,104,108,.55)');line('#070607',4,[[196,268],[214,280],[232,276]]);poly('#a06a66',[[276,344],[296,340],[292,376]])});
  // kitten flat on a grey blanket, one white paw stretched toward us
  clip(0,386,245,364,()=>{grad(0,386,245,364,'#77748a','#9895a9','#827f95');for(let i=0;i<26;i++)line(`rgba(${r()>.5?'205,203,222':'62,58,82'},${r(.08,.22)})`,r(3,12),[[r(-20,60),r(390,740)],[r(80,160),r(400,740)],[r(180,260),r(400,740)]]);glow(118,545,104,72,'rgba(34,28,44,.75)');
   poly('#282224',[[38,452],[72,414],[112,424],[146,410],[172,452],[182,516],[150,566],[96,566],[54,520]]);glow(82,470,20,34,'rgba(112,88,74,.6)');glow(150,470,16,28,'rgba(112,88,74,.6)');poly('#efebe8',[[102,412],[128,424],[126,462],[108,448]],[[88,520],[130,494],[186,518],[184,552],[150,578],[106,572]],[[144,566],[182,570],[176,640],[174,700],[152,726],[136,704],[144,640]]);
   poly('#2b2424',[[100,500],[126,488],[128,524],[104,530]],[[138,488],[182,498],[180,530],[142,522]]);for(const x of[114,160]){poly('#8d8a52',[[x-8,516],[x,510],[x+8,516],[x,522]]);c.fillStyle='#0a0808';c.fillRect(x-2,512,4,8)}poly('#b98b86',[[130,540],[144,540],[137,550]]);line('rgba(70,55,60,.7)',2.5,[[126,558],[137,554],[148,559]]);glow(156,714,12,6,'rgba(190,150,150,.8)')});
  // black cat in shade against a pale wall
  clip(445,0,480,392,()=>{grad(445,0,480,392,'#c9bcad','#b0a292','#8f8375');glow(690,290,230,120,'rgba(45,35,32,.7)');poly('#1a181a',[[520,110],[600,56],[700,74],[790,150],[822,220],[822,290],[750,318],[640,322],[552,272],[510,190]]);glow(640,130,100,44,'rgba(92,88,94,.55)');poly('#262325',[[700,170],[722,140],[752,176],[792,170],[812,146],[824,190],[822,262],[770,300],[716,284],[692,230]]);for(const x of[722,778]){poly('#b99b3c',[[x-11,228],[x,218],[x+11,228],[x,237]]);c.fillStyle='#050505';c.fillRect(x-2.5,220,5,16)}line('rgba(225,215,205,.55)',5,[[446,132],[520,168],[560,190]])});
  // two cats crossing a wood floor; the near one is mostly hidden by the mouse
  clip(245,386,680,364,()=>{grad(245,386,680,100,'#b4aa9d','#d8d2c9');c.fillStyle='#c9c2b8';c.fillRect(245,418,680,56);c.fillStyle='rgba(70,50,40,.6)';c.fillRect(245,472,680,6);grad(245,478,680,272,'#8f4b25','#b96b38','#a85a2d');for(let i=0;i<7;i++){c.fillStyle=`rgba(70,28,8,${r(.15,.4)})`;c.fillRect(245,512+i*38,680,2);for(let k=0;k<5;k++){c.fillStyle=`rgba(${r()>.5?'225,150,95':'80,35,12'},${r(.05,.2)})`;c.fillRect(r(245,800),514+i*38,r(80,240),34)}}
   glow(600,580,150,90,'rgba(35,14,6,.75)');glow(760,640,120,28,'rgba(50,20,8,.6)');poly('#191617',[[320,470],[440,470],[440,650],[372,628],[330,570]]);line('#191617',19,[[248,658],[300,610],[350,560]]);line('#191617',34,[[372,560],[332,620],[338,680],[346,712]]);
   poly('#ece7e1',[[686,500],[720,520],[784,552],[842,556],[846,600],[828,640],[834,668],[804,680],[810,640],[802,604],[778,610],[792,628],[752,634],[768,592],[724,562],[684,536]]);poly('#37302f',[[634,444],[654,426],[670,444],[700,452],[748,452],[806,486],[846,532],[842,570],[814,580],[766,548],[716,524],[690,512],[668,530],[660,500],[676,470],[650,462]]);line('#2c2625',15,[[836,548],[868,572],[925,580]]);glow(760,484,52,14,'rgba(120,110,106,.5)')});
  c.fillStyle='rgba(232,226,220,.75)';c.fillRect(243,386,3,364);c.fillRect(0,384,245,3)};
 const paperArt=(c)=>{const r=rng(12);c.fillStyle='#f3f3ee';c.fillRect(0,0,1024,1024);const ln=(x,y,l,k,t)=>{let q=x;c.fillStyle=k;while(q<x+l){const s=r(6,26);c.fillRect(q,y+r(-1,1),Math.min(s,x+l-q),t);q+=s+r(5,9)}};
   for(let i=0;i<11;i++)ln(70,70+i*28,r(260,390),'rgba(70,80,110,.45)',2.5);c.fillStyle='#c9c9c2';for(const y of[90,256,420]){c.beginPath();c.arc(22,y,9,0,7);c.fill()} // left half: handwritten sheet
   c.strokeStyle='#777';c.strokeRect(545,50,445,930);ln(560,30,300,'#444',6);for(let i=0;i<34;i++)ln(562,78+i*26,i%6===5?180:r(330,410),'rgba(40,44,54,.6)',4);for(const y of[290,560,760])c.strokeRect(545,y,445,1);c.strokeStyle='rgba(40,60,150,.7)';for(let i=0;i<4;i++){c.beginPath();let x=600,y=300+i*170;c.moveTo(x,y);for(let k=0;k<14;k++){x+=r(6,16);c.lineTo(x,y+r(-12,12))}c.stroke()}};
 const prints=drawTex(2048,1024,(c)=>{const PW=1024,PH=860,a=document.createElement('canvas');a.width=PW;a.height=PH;const q=a.getContext('2d');q.save();q.scale(PW/925,PH/750);padArt(q);q.restore();
  // turn the flat shapes into a soft photo: ragged fur edges, light bleed, uneven light, grain
  const soft=document.createElement('canvas');soft.width=PW;soft.height=PH;const sq=soft.getContext('2d');sq.filter='blur(13px)';sq.drawImage(a,0,0);q.filter='blur(1.6px)';q.drawImage(a,0,0);q.filter='none';const A=q.getImageData(0,0,PW,PH),B=sq.getImageData(0,0,PW,PH).data,O=c.createImageData(PW,PH),r=rng(23);
  for(let y=0,n=0;y<PH;y++)for(let x=0;x<PW;x++,n+=4){const near=Math.min(1,Math.abs(x-271)/9,y<446||x<271?Math.abs(y-443)/9:1),dx=(noise(x*2.1,y*1.7)*3+noise(x*17,y*13)*3.2)*near,dy=(noise(x*1.9+90,y*2.3+40)*3+noise(x*13+30,y*17)*3.2)*near,X=clamp(Math.round(x+dx),0,PW-1),Y=clamp(Math.round(y+dy),0,PH-1),o=(Y*PW+X)*4,fur=1+.1*noise(x*3+noise(x*.5,y*.5)*70,y*3-x*1.4)+.07*noise(x*11,y*11),lit=.96+.2*noise(x*.22+20,y*.22)+(r()-.5)*.05;for(let k=0;k<3;k++)O.data[n+k]=(A.data[o+k]*.82+B[n+k]*.18+5*fur*(k===2?1.1:1))*fur*lit*[.84,.8,.79][k];O.data[n+3]=255}
  c.putImageData(O,0,0);c.translate(1024,0);paperArt(c)});
 const pmat=mat({map:prints,roughness:.88,side:S});

 // ----- monitor -----
 b.group([-12.1,0,-7],[0,2,0],()=>{const W=24.1,H=14.3,y0=3.3,bend=x=>x*x*.0075,bent=(sx,sy,sz,at,m,n=28)=>{const o=kit.inchUV(new THREE.BoxGeometry(sx,sy,sz,n,1,1)),p=o.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,p.getZ(i)+bend(p.getX(i)+at[0]));o.computeVertexNormals();return b.add(kit.toCreasedNormals(o,.6),m,at)};
  const yc=y0+H/2;bent(W,H,.55,[0,yc,-.3],blk);bent(W,.34,.16,[0,y0+H-.17,.04],blk);bent(W,.86,.16,[0,y0+.43,.04],blk);for(const s of[-1,1])bent(.34,H,.16,[s*(W/2-.17),yc,.04],blk,2);
  const scr=drawTex(2048,1408,(c,w,h)=>{h=1152;const r=rng(3);c.fillStyle='#f4f8fb';c.fillRect(0,0,w,h);const line=(x,y,l,t=7,k='#8d98a5')=>{c.fillStyle=k;let q=x;while(q<x+l){const s=r(12,46);c.globalAlpha=r(.55,.9);c.fillRect(q,y+r(-1,1),Math.min(s,x+l-q),t*.72);q+=s+8}c.globalAlpha=1};
   c.fillStyle='#dde6f2';c.fillRect(0,0,w,44);for(let i=0;i<19;i++){c.fillStyle=['#e0483e','#4b5563','#2b7de0','#3aa35a','#111827'][(r()*5)|0];c.beginPath();c.arc(40+i*88,22,8,0,7);c.fill();line(54+i*88,19,44,7)}
   c.fillStyle='#fff';c.fillRect(0,44,w,44);c.fillStyle='#eef2f7';c.beginPath();c.roundRect(170,50,1560,32,16);c.fill();line(200,62,1180,8,'#75808c');for(let i=0;i<9;i++){c.fillStyle=['#e0483e','#14b8c4','#e8862e','#6b7280'][i%4];c.fillRect(60+i*130,98,14,14);line(80+i*130,102,70,7)}
   // left filter column
   for(let i=0,y=150;i<34;i++,y+=27){if(i===11||i===12){for(let k=0;k<9;k++){c.fillStyle=['#2d4a6b','#c8ccd2','#9aa0a8','#7a8f3c','#d33','#f2a33a','#1fbf4b','#2f6fe0','#5a2bd0'][(k+i*4)%9];c.fillRect(96+k*31,y,24,22)}continue}const head=[0,10,13,24].includes(i);line(head?84:124,y,head?100:r(50,130),head?10:8,head?'#1f2937':'#7b8794');if(!head){c.strokeStyle='#a8b2bd';c.strokeRect(98,y-3,13,13)}}
   // product cards behind the window
   for(let i=0;i<5;i++){const x=420+i*320;c.fillStyle='#fff';c.fillRect(x-12,120,300,900);for(let k=0;k<6;k++)line(x,880+k*23,r(130,250),k===1?11:8,k<2?'#24303d':k===3?'#2a7aa0':'#8b96a2');c.strokeStyle='#b9c2cc';c.beginPath();c.roundRect(x,1022,240,24,12);c.stroke()}
   for(const[x,y]of[[404,330],[930,1058]]){c.fillStyle='#e02b3a';c.fillRect(x,y,66,20)}
   // app window on top
   c.shadowColor='rgba(0,0,0,.25)';c.shadowBlur=26;c.fillStyle='#fcfdfd';c.fillRect(500,150,1330,700);c.shadowBlur=0;c.fillStyle='#f0f2f2';c.fillRect(500,150,255,700);for(let i=0;i<21;i++)line(536,186+i*31,r(70,190),8,i%7===0?'#4b5563':'#8f99a3');c.fillStyle='#dfe3e4';c.fillRect(512,610,232,26);
   for(const[y,n]of[[190,4],[322,3],[432,4],[560,3],[670,3],[768,2]])for(let i=0;i<n;i++)line(812+(y===190?24:0),y+i*25,i===n-1?r(200,420):r(540,600),8,'#5d6875');c.strokeStyle='#c9d0d6';c.beginPath();c.roundRect(800,800,620,38,14);c.stroke();for(let i=0;i<7;i++)line(1570,210+i*38,r(70,150),8);
   c.fillStyle='#4a6fb5';c.fillRect(752,200,5,330);c.fillRect(1428,690,5,130);
   c.fillStyle='#18a6e8';c.beginPath();c.moveTo(1396,660);c.lineTo(1396,702);c.lineTo(1406,692);c.lineTo(1414,708);c.lineTo(1421,704);c.lineTo(1413,689);c.lineTo(1427,688);c.fill();
   const g=c.createLinearGradient(0,0,w,0);g.addColorStop(0,'#2a55a8');g.addColorStop(.5,'#1f4796');g.addColorStop(1,'#17377c');c.fillStyle=g;c.fillRect(0,h-50,w,50);c.fillStyle='#19c2e0';c.fillRect(662,h-40,28,28);c.fillStyle='#e6edf8';c.beginPath();c.roundRect(704,h-42,216,34,17);c.fill();for(let i=0;i<11;i++){c.fillStyle=['#f2c84b','#e34d3f','#3fc0e8','#24324e','#eceff4','#35a0f0','#f0f3f7','#f1a03c','#2cb6c8','#39c6ee','#f2655c'][i];c.beginPath();c.roundRect(944+i*42,h-38,26,26,5);c.fill()}c.fillStyle='#cfdcf2';for(let i=0;i<6;i++)c.fillRect(1740+i*34,h-32,16,14);line(1950,h-40,72,9,'#eaf1fb');line(1950,h-22,72,9,'#eaf1fb');c.fillStyle='#f4d35a';c.beginPath();c.arc(36,h-25,12,0,7);c.fill();line(58,h-30,90,9,'#eaf1fb');c.save();c.translate(0,1152);c.scale(2,1);underlight(c,1024,256);c.restore()});const glowM=mat({color:'#000000',emissive:'#ffffff',emissiveMap:scr,emissiveIntensity:1.75,roughness:.6});b.glowM=glowM;
  b.surface((u,v)=>{const x=(u-.5)*(W-.66);return[x,y0+.86+v*(H-1.2),bend(x)+.02]},glowM,32,1).geometry.attributes.uv.array.forEach((v,i,a)=>{if(i%2)a[i]=1-(1-v)*1152/1408});
  patch((u,v)=>[-W/2+.35+u*1.75,y0+.12+v*.5,bend(-W/2+.35+u*1.75)+.14],[130,8,226,52],4,1);patch((u,v)=>[-.95+u*1.9,y0+.2+v*.4,.14],[130,74,200,48]);
  // curved back shell and hinge block
  b.surface((u,v)=>{const x=(u-.5)*(W-.5),y=(v-.5)*(H-.5),q=(1-Math.pow(Math.abs(2*u-1),5))*(1-Math.pow(Math.abs(2*v-1),5));return[-x,yc+y,bend(x)-.56-1.25*q]},blk,28,18);
  for(let i=0;i<14;i++)b.box(.16,1.5,.05,[-3.2+i*.5,yc+4,-1.84],cord);b.rbox(5,1.7,.06,.2,[0,yc-3.6,-1.83],cord);
  b.rbox(2.6,3.4,.8,.25,[0,5.2,-2],blk);b.bar([0,.35,-1.6],[0,5,-1.6],.42,chrome,{seg:24});b.cyl(.95,.16,[0,.5,-1.6],chrome,null,{seg:28});
  const foot=b.lathe([[0,.46],[4.1,.42],[4.55,.36],[4.7,.2],[4.66,.02],[0,.02]].reverse(),[0,0,-.1],satin,null,56);foot.scale.set(1.08,1,.96)});

 // ----- keyboard -----
 b.group([-3.6,0,-.2],[0,20,0],()=>{
  // case with wrist rest: side profile extruded across the width
  const side=[[-3.95,.1],[-3.95,.95],[-3.7,1.06],[-3.3,.98],[1.62,.72],[1.74,.84],[1.95,.88],[2.5,.82],[3.0,.7],[3.4,.55],[3.7,.39],[3.88,.22],[3.93,.1],[3.8,.04],[-3.8,.04]];
  {const e=b.extrude(side.map(p=>[-p[0],p[1]]),kw,[0,0,0],blk,[0,90,0],{bevel:.12});e.geometry=kit.toCreasedNormals(e.geometry,.55)}
  for(const s of[-1,1])slab([s*(kw/2-.2),1.0,-3.6],[s*(kw/2-.2),.82,1.8],.34,.42,blk);
  const TW=2048,TH=672; // shared picture: light from below, then key letters
  {const e=b.surface((u,v)=>{const x=lerp(-kw/2+.36,kw/2-.36,u),z=lerp(-3.4,1.6,1-v);return[x,slope(z)+.17,z]},b.glowM,1,1),p=e.geometry.attributes.position,t=e.geometry.attributes.uv;for(let i=0;i<p.count;i++)t.setXY(i,ux(p.getX(i)),(1-uz(p.getZ(i)))*256/1408)}
  const pos=[],lp=[],lu=[],quad=(A,B,C,D)=>pos.push(...A,...B,...C,...A,...C,...D);
  for(const[x,r,l,hh]of keys){const X0=x0+x*K+.045,X1=x0+(x+l)*K-.045,Z0=z0+r*K+.045,Z1=z0+(r+hh)*K-.045,o=(i,y,c)=>{const a=X0+i,q=X1-i,e=Z0+i*.55,f=Z1-i*1.1,Y=z=>slope(z)+y;return[[a+c,Y(f),f],[q-c,Y(f),f],[q,Y(f),f-c],[q,Y(e),e+c],[q-c,Y(e),e],[a+c,Y(e),e],[a,Y(e),e+c],[a,Y(f),f-c]]};
   const L=[o(0,.1,.04),o(.09,.36,.08),o(.125,.4,.09)];for(let k=0;k<2;k++)for(let i=0;i<8;i++)quad(L[k][i],L[k][(i+1)%8],L[k+1][(i+1)%8],L[k+1][i]);const t=L[2],cen=[0,1,2].map(q=>t.reduce((s,p)=>s+p[q],0)/8);cen[1]-=.025;for(let i=0;i<8;i++)pos.push(...t[i],...t[(i+1)%8],...cen);
   const q=[[X0+.13,Z1-.17],[X1-.13,Z1-.17],[X1-.13,Z0+.1],[X0+.13,Z0+.1]].map(([a,z])=>[a,slope(z)+.404,z]);for(const i of[0,1,2,0,2,3]){lp.push(...q[i]);lu.push(ux(q[i][0]),1-uz(q[i][2]))}}
  const geo=(p,u)=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(u||new Array(p.length/3*2).fill(0),2));g.computeVertexNormals();return g};
  b.add(geo(pos),satin);
  b.add(geo(lp,lu.map((v,i)=>i%2?v*672/1696:v)),ink);
  for(let i=0;i<3;i++)patch((u,v)=>[6.75+i*.6+u*.16,slope(-3.3)+.08,-3.36-v*.06],GRN)});

 // ----- mouse pad: photo collage with a bare blue border -----
 b.group([9.1,0,4.9],[0,21,0],()=>{const s=Object.assign(new THREE.Shape(),{isShape:true}),a=4.6,c=3.85,r=.7;s.moveTo(-a+r,-c);s.lineTo(a-r,-c);s.absarc(a-r,-c+r,r,-Math.PI/2,0);s.lineTo(a,c-r);s.absarc(a-r,c-r,r,0,Math.PI/2);s.lineTo(-a+r,c);s.absarc(-a+r,c-r,r,Math.PI/2,Math.PI);s.lineTo(-a,-c+r);s.absarc(-a+r,-c+r,r,Math.PI,Math.PI*1.5);
  paint(b.extrude(s,.14,[0,.08,0],VC,[-90,0,0],{bevel:.03}),'#0d3f70');const g=new THREE.ShapeGeometry(s,10),p=g.attributes.position,u=g.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,(p.getX(i)/a/2+.5)/2,1-(.5-p.getY(i)/c/2)*860/1024);b.add(g,pmat,[-.06,.165,.02],[-90,0,0]).scale.set(.958,.965,1)});

 // ----- mouse -----
 b.group([9.0,.17,4.5],[0,33,0],()=>{const L=4.9,hw=curve([[0,.03],[.012,.48],[.04,.8],[.09,1.04],[.2,1.22],[.38,1.24],[.6,1.08],[.82,1.17],[.95,1.1],[1,.95]]),ht=curve([[0,.4],[.03,.66],[.08,.92],[.2,1.28],[.36,1.48],[.55,1.36],[.78,1.0],[.95,.66],[1,.5]]),f=(t,a,o=0)=>{const c=Math.cos(a),s=Math.sin(a),wd=hw(t)+o,H=ht(t)+o;return[wd*Math.sign(c)*Math.pow(Math.abs(c),.78)*(1-.1*s*s),.1+H*Math.pow(Math.max(0,s),.8),L/2-t*L]}; // t 0 tail, 1 nose
  b.surface((u,v)=>f(v*(.35+.65*v),Math.PI*(1-u)),satin,30,32);for(const t of[1])b.surface((u,v)=>{const p=f(t,Math.PI*(1-u));return[p[0],lerp(.1,p[1],v),p[2]+(t?-.04:.06)*Math.sin(v*Math.PI)]},satin,24,4);b.rbox(1.8,.12,4.5,.05,[0,.08,0],blk);
  const on=(pts,r,m)=>b.tube(pts,r,m,{sides:6,seg:pts.length*4});
  on([.62,.7,.8,.9,.985].map(t=>f(t,Math.PI/2,.003)),.03,cord);for(const s of[-1,1])on([.6,.7,.8,.9,.97].map(t=>f(t,Math.PI/2+s*1.02,.004)),.022,cord);on([-1.02,-.6,-.2,.2,.6,1.02].map(a=>f(.6-.05*Math.abs(a),Math.PI/2+a,.004)),.022,cord);
  b.cyl(.36,.28,[0,ht(.82)+.02,L/2-.82*L],blk,[0,0,90],{seg:22});for(let i=0;i<12;i++){const a=i*Math.PI/6;b.box(.29,.05,.04,[0,ht(.82)+.02+.36*Math.cos(a),L/2-.82*L+.36*Math.sin(a)],cord,[a*57.3,0,0])}
  b.rbox(.3,.12,.42,.05,[0,ht(.64)+.1,L/2-.64*L],cord,[-12,0,0]);for(const t of[.5,.64])b.rbox(.1,.22,.6,.05,[-hw(t),.82,L/2-t*L],cord);
  // glowing cat mark on the hump, glow line round the tail
  patch((u,v)=>f(lerp(.2,.42,v),Math.PI/2+(.5-u)*.62,.012),[14,6,100,118],10,10);
  patch((u,v)=>{const k=u*2-1,t=.42*Math.pow(Math.abs(k),2.2),p=f(Math.max(.001,t),k<0?Math.PI-.16-v*.06:.16+v*.06,.02);return p},ORG,40,1)});

 // ----- speakers -----
 const mesh=pixelTex(64,64,(x,y)=>{const a=Math.sin(x/64*Math.PI*8)*Math.sin(y/64*Math.PI*8);return a>.25||a<-.25?.5:1},{inches:.32}),grille=mat({color:'#77757d',roughness:.75,metalness:.25,map:mesh,bumpMap:mesh,bumpScale:.5,side:S});
 const body=mat({color:'#222328',roughness:.5,bumpMap:TEX.grain(),bumpScale:.2,side:S});
 const speaker=(x,z,ry,master)=>b.group([x,0,z],[0,ry,0],()=>{const H=9.4,P=.72,wd=curve([[0,1.22],[1.6,1.24],[2.6,1.36],[4,1.72],[5.6,2.08],[7,2.2],[8.4,2.08],[9.4,1.82]]),zf=curve([[0,.85],[1.6,.9],[3,.78],[5,.5],[7,.2],[9.4,-.3]]),zb=curve([[0,-.75],[1.4,-.72],[2.6,-.95],[4,-1.75],[5.6,-2.75],[7,-3.35],[8.4,-3.5],[9.4,-3.2]]),crown=curve([[0,.45],[2,.4],[5,.42],[9.4,.35]]);
  const f=(y,a)=>{const c=Math.cos(a),s=Math.sin(a),q=Math.sign(c)*Math.pow(Math.abs(c),P);return s>=0?[wd(y)*q,y,zf(y)+crown(y)*Math.pow(s,P)]:[wd(y)*q*(1-.14*-s),y,lerp(zf(y),zb(y),Math.pow(-s,P))]};
  const tilt=(p)=>{const k=smooth((p[1]-8.2)/1.2);return[p[0],p[1]+k*(.28-.16*p[0]*p[0]/3-.12*(p[2]+1.5)),p[2]]};
  b.surface((u,v)=>tilt(f(v*H,-u*Math.PI*2)),body,44,30);
  // rounded cap
  b.surface((u,v)=>{const p=f(H,-u*Math.PI*2),k=Math.cos(v*Math.PI/2),q=tilt([p[0]*k,H,lerp(-1.7,p[2],k)]);q[1]+=.1*Math.sqrt(1-k*k);return q},body,44,5);
  // grille: pointed oval following the front face, inside a raised lip
  const gt=curve([[0,0],[.16,.42],[.34,.88],[.53,1.32],[.7,1.66],[.83,1.78],[.93,1.68],[1,1.42]]),gw=y=>Math.max(0,gt(Math.sqrt(clamp((y-1.95)/7.4)))),face=(x,y,o)=>{const q=clamp(Math.abs(x)/wd(y),0,.999),s=Math.sqrt(1-Math.pow(q,2/P));return tilt([x,y,zf(y)+crown(y)*Math.pow(s,P)+o])};
  b.surface((u,v)=>{const y=1.95+7.4*v*v;return face((u*2-1)*gw(y),y,.035)},grille,18,40,{inches:[3.4,7.4]});
  const rim=[];for(let i=0;i<=22;i++){const y=1.95+7.4*Math.pow(i/22,2);rim.push(face(gw(y)+.04,y,.02))}const left=rim.map(p=>[-p[0],p[1],p[2]]).reverse();b.tube([...left,...rim.slice(1)],.06,body,{sides:6,seg:90});
  // crescent foot sweeping out behind with lifted tips
  b.surface((u,v)=>{const t=u*2-1,k=Math.abs(t),a=t*2.05,wd=1.45*Math.pow(1-Math.pow(k,2.6),.6)+.02,top=lerp(.6,1.0,k*k*k),bot=.03+.55*Math.pow(k,3),q=v*Math.PI*2,c=Math.cos(q),z=Math.sin(q),m=.5+.5*Math.sign(c)*Math.pow(Math.abs(c),.5),hh=lerp(bot,Math.max(bot+.07,top),.5+.5*Math.sign(z)*Math.pow(Math.abs(z),.5)),rr=2.5-wd+m*wd;return[rr*Math.sin(a)*1.04,hh,-1.35+rr*Math.cos(a)*(t*t>.6?1.02:1)]},body,44,12);b.cyl(1.5,.35,[0,.2,-.4],body,null,{r2:1.35,seg:32});
  if(master){const k=face(0,1.25,.1);b.cyl(.34,.2,[0,1.25,k[2]],cord,[90,0,0],{seg:24});b.cyl(.05,.22,[0,1.45,k[2]+.02],chrome,[90,0,0],{seg:8});patch((u,v)=>{const q=(u-.5)*1.05,y=1.25+(v-.5)*1.05;return face(q,y,.015)},[0,192,64,64],8,4);patch((u,v)=>face(-.1+u*.2,.55+v*.16,.02),GRN)}
  else patch((u,v)=>face((u-.5)*1.25,1.25+v*.17,.02),[0,128,200,34],8,1)});
 speaker(3.1,-7.9,-27,false);speaker(13,-7.7,-21,true);

 // ----- papers -----
 const X0=w/2+.45;
 const sheetOf=(W,H,at,ry,half,yf,n=22)=>{const a=ry*Math.PI/180,c=Math.cos(a),s=Math.sin(a),e=b.surface((u,v)=>{const x=(u-.5)*W,z=(.5-v)*H,X=at[0]+x*c+z*s,Z=at[1]-x*s+z*c,q=Math.max(0,Math.abs(X)-(X0-.5)),k=.5*(1-Math.exp(-q*2));return[q?Math.sign(X)*(X0-.5+k):X,yf(X,Z,u,v)-(q-k),Z]},pmat,n,Math.round(n*.8)),q=e.geometry.attributes.uv;for(let i=0;i<q.count;i++)q.setX(i,.5+(.01+q.getX(i)*.48+half*.5)/2);return e};
 sheetOf(10.4,8.4,[-19,3.9],-9,0,(x,z,u,v)=>.1+1.15*Math.pow(clamp(1-u*2.6),2)*(.35+.65*v)+.22*Math.pow(clamp((v-.8)*5),2)*u+.05*Math.sin(u*5+v*3));
 sheetOf(5.6,8,[-18.9,-3.4],-24,0,(x,z,u,v)=>.06+.16*Math.pow(clamp(v*2-1),2)*u+.03*Math.sin(v*6));
 // ribbed grey worry stone
 {const e=b.ball(1,[-19.2,.42,4.6],VC,[1.3,.3,.72]),p=e.geometry.attributes.position,a=new Float32Array(p.count*3);e.rotation.y=.25;for(let i=0;i<p.count;i++){const k=.22+.07*Math.sin(p.getX(i)*13+p.getZ(i)*3)+.05*noise(p.getX(i)*40,p.getZ(i)*40);a.set([k*.95,k,k*1.08],i*3)}e.geometry.setAttribute('color',new THREE.BufferAttribute(a,3))}
 // pencil: hexagonal barrel, ferrule, eraser
 const A=[-15.2,.16,8.3],B=[-12.45,.16,3.9],P=t=>A.map((v,i)=>lerp(v,B[i],t));paint(b.bar(P(.16),P(.92),.14,VC,{seg:6}),'#c8720f');paint(b.bar(P(.92),B,.14,VC,{seg:6,r2:.03}),'#dcb684');paint(b.bar(P(.08),P(.165),.15,VC,{seg:14}),'#b9bcc0');paint(b.bar(A,P(.085),.135,VC,{seg:14}),'#e9dcd8');
 // black cone stand
 b.group([-14.5,0,1.5],[0,18,0],()=>{b.lathe([[.28,3.1],[.3,3.5],[.42,3.52],[.5,3.4],[.6,3.1],[.74,2.4],[.95,1.5],[1.2,.6],[1.38,.02]].reverse(),null,satin,null,28);for(let i=0;i<3;i++)b.group(null,[0,i*120+40,0],()=>{b.rbox(.75,3.3,.16,.05,[0,1.62,.9],satin,[-17,0,0]);b.rbox(.34,1.5,.1,.04,[0,1.75,.95],cord,[-17,0,0])});b.cyl(.28,.1,[0,3.1,0],cord,null,{seg:16})});
 // webcam folded on its clip, leaning at the front of the monitor foot
 b.group([-15.7,.4,-2.5],[0,-14,0],()=>{b.rbox(1.9,.22,1.5,.08,[0,.14,.1],blk);b.rbox(1.5,1,.28,.1,[.1,.6,-.45],blk,[-12,0,0]);b.cyl(.22,1.2,[.1,1.15,-.45],cord,[0,0,90],{seg:16});b.rbox(2.6,.95,.95,.2,[.1,1.75,-.2],blk,[24,-8,9]);b.cyl(.3,.1,[-.1,1.95,.3],cord,[114,0,0],{seg:24});b.ring(.33,.04,[-.1,1.95,.32],blk,[24,0,0])});

 // ----- folder, form, pens, skullcap -----
 const hide=blk,fc=[18.7,-1.5],fr=-18*Math.PI/180,fh=.82;b.group([fc[0],0,fc[1]],[0,-18,0],()=>{b.rbox(7.6,.2,9.6,.09,[0,.12,0],hide);b.rbox(7.6,.18,9.6,.08,[0,.7,0],hide);b.rbox(.3,.6,9.6,.12,[-3.68,.42,0],hide);paint(b.rbox(7,.34,9.2,.05,[.1,.4,0],VC),'#cfd6d8');for(const[q,l]of[[-2.2,2],[2,1.9]])paint(b.rbox(l,.3,.12,.04,[q,.42,4.72],VC),'#1f62c4');slab([-3.5,.42,4.8],[3.6,.42,4.8],.07,.05,chrome);b.tube([[-3.8,.42,4.6],[-4.2,.3,5],[-4.3,.12,5.5]],.07,cord,{sides:6})});
 const over=(x,z)=>{const c=Math.cos(fr),s=Math.sin(fr),a=x-fc[0],e=z-fc[1],u=a*c-e*s,v=a*s+e*c;return Math.max(Math.abs(u)-3.8,Math.abs(v)-4.8)};
 const lie=(x,z)=>lerp(fh,.06,smooth(over(x,z)/2.1));
 sheetOf(8.3,10.6,[19.9,-2.2],47,1,(x,z,u,v)=>lie(x,z)+.02+.1*Math.max(0,Math.sin(u*4+v*2))*(over(x,z)>0?1:.2),30);sheetOf(8.3,10.6,[20.0,-2.6],43,1,(x,z,u,v)=>lie(x,z)+.07+.1*Math.max(0,Math.sin(u*4+v*2))*(over(x,z)>0?1:.2),30);
 const pen=(a,c,r,k,tip)=>{const q=t=>a.map((v,i)=>lerp(v,c[i],t));paint(b.bar(q(0),q(.6),r,VC,{seg:16}),k);paint(b.bar(q(.6),q(.9),r*1.12,VC,{seg:16}),tip);paint(b.bar(q(.9),q(1),r*.95,VC,{seg:16,r2:r*.2}),'#c8cbd0');slab(q(.04).map((v,i)=>i===1?v+r+.05:v),q(.36).map((v,i)=>i===1?v+r+.03:v),.04,.12,chrome);b.bar(q(-.03),q(.005),r*.6,chrome,{seg:12})};
 pen([15.5,1.04,2.1],[17.0,1.2,-2.9],.2,'#560c17','#1a1b1e');pen([17.3,1.06,2.2],[17.5,1.14,-2.8],.13,'#2d8fc9','#e6eef2');
 b.group([19.6,.92,-5.4],[2,0,-3],()=>{const cap=mat({color:'#0e0e11',roughness:1,bumpMap:TEX.weave(),bumpScale:1.6,side:S}),p=(a,t,o=0)=>{const r=3.3*Math.sin(t*Math.PI/2)*(1+.02*Math.sin(a*3+1)),y=2.75*Math.pow(Math.max(0,Math.cos(t*Math.PI/2)),.72)+.05*Math.sin(a*2)*t;return[(r+o)*Math.cos(a),y+o*(1-t),(r+o)*.96*Math.sin(a)]};
  b.surface((u,v)=>p(u*Math.PI*2,1-v),cap,60,22,{inches:[20,5]});for(let i=0;i<3;i++){const a=i*Math.PI/3+.3,l=[];for(let k=-8;k<=8;k++)l.push(p(k<0?a+Math.PI:a,Math.abs(k)/8));b.tube(l,.035,cap,{sides:5,seg:48})}const rim=[];for(let i=0;i<36;i++)rim.push(p(i*Math.PI/18,1));b.tube(rim,.07,cap,{sides:6,closed:true,seg:90});for(let i=0;i<4;i++)paint(b.box(.16,.2,.04,p(.35+i*.1,.62,.03),VC,[-35,70-i*6,0]),'#8d9097')});

 // ----- USB hub and cables on the desk -----
 const c=.105,wire=(p,r=c,m=cord,o={})=>b.tube(p,r,m,{sides:6,seg:p.length*7,...o});
 b.group([8.1,0,-6.6],[0,-9,0],()=>{b.rbox(3.7,.85,1.7,.14,[0,.46,0],blk);for(let i=0;i<4;i++){const x=-1.32+i*.88;b.rbox(.52,.12,.5,.05,[x,.92,-.05],cord);patch((u,v)=>[x-.17+u*.34,.895,.45-v*.12],LED);if(i!==2){b.rbox(.58,.34,1.3,.08,[x,.42,1.35],blk);wire([[x,.42,1.9],[x+.1-.05*i,.3,2.5],[x+.5-.3*i,.14,3.3],[.35-.06*i,.12+.1*i,4.4],[-.6-.1*i,.12+.06*i,5.1],[-2,.12,4.8],[-3.4,.12,3.9]],c)}}});
 // spare cable wound up behind the hub
 {const l=[];for(let i=0;i<=72;i++){const a=i/72*Math.PI*2*5;l.push([8.4+(1.75+.25*Math.sin(i*.9))*Math.cos(a),.95+.28*Math.sin(i*1.7)+i*.005,-7.7+(.8+.16*Math.cos(i*1.3))*Math.sin(a)])}wire(l,.085,cord,{sides:5,seg:180});b.rbox(.4,.7,.9,.15,[8.4,1.1,-6.95],cord)}
 // mouse cable: loose loops over the pad corner
 {const l=[[7.95,.72,2.15],[7.3,.4,1.1],[7.9,.35,-.2],[9.6,.4,-1]],n=5;for(let i=0;i<=n*12;i++){const a=-2+i/12*Math.PI*2,t=i/(n*12),r=2.05+.75*Math.sin(i*.37);l.push([11.6+.75*Math.sin(t*9)+r*1.12*Math.cos(a),.3+.2*Math.sin(i*1.1)+.35*t+.25*Math.max(0,Math.sin(a*2)),.9+.5*Math.cos(t*7)+r*.86*Math.sin(a)])}l.push([11.4,.6,-2.2],[10.2,.2,-3.4],[9.6,.2,-4.2]);wire(l,.085,cord,{seg:330});wire([[12.4,.2,3.6],[13.6,.45,2],[13.2,.3,-.4],[11.8,.3,-2.6],[10.6,.15,-4.4]],.1)}
 b.low=1;
 // keyboard, monitor and speaker leads
 wire([[3.4,.6,-6.4],[4.6,.3,-5.4],[6,.15,-3.8],[8,.14,-3],[9.4,.2,-4]]);wire([[-7.4,-h+.14,-10.6],[-7,-20,-11.4],[-6.6,-9,-12],[-6.3,-1.4,-12.2],[-6.2,-.3,-12.2],[-5.6,.14,-11.5],[-1,.14,-9.4],[0,.12,-5],[1.6,.14,-4.2],[3.6,.2,-4.6],[7,.3,-4.4],[12,.14,-4.2],[15.4,.12,-5.4],[16.6,.12,-9],[18,.1,-11.4]]);wire([[-11.3,6.2,-8.5],[-11,2.4,-9.2],[-8,.3,-9.8],[-3,.12,-6.6],[-1.6,.12,-4.6],[.4,.12,-5.8],[1,.12,-9.6],[1.4,.1,-12],[1.5,-1.2,-12.2]]);wire([[13.4,.5,-10],[14.8,1.2,-10.8],[16,.7,-10.6],[17.4,.12,-11.6],[17.6,-1.5,-12.2]],.075);wire([[12.6,.5,-10],[11,1.3,-11],[10.4,.6,-10],[9.4,.2,-9.6],[6,.15,-10.6],[4,.4,-10.2]],.075);
 wire([[-14.9,1.3,-3.1],[-13.6,.95,-3.4],[-12.2,.62,-5.2],[-10.2,.75,-8],[-11.4,.65,-10.6],[-13.4,.2,-11.6]],.08);
 paint(wire([[-9.1,6.4,-8.5],[-9.2,4.4,-9.3],[-6.4,1.4,-9.8],[-3.4,.14,-7.6],[.6,.13,-4.8],[4.4,.35,-3.6],[8.4,.5,-3.4],[11.6,.16,-4.7],[14.6,.14,-6.1],[16,.14,-8.6],[18.6,.14,-11],[22.4,.12,-11.6],[23.8,-.9,-12.1],[23.9,-8,-12.1],[23.3,-19,-11.6],[23.6,-h+.15,-11],[23.9,-h+.14,-8]],.12,VC,{seg:210}),'#1d55a8');paint(wire([[-15.4,6.4,-8.4],[-15.9,4,-9.5],[-18.6,1.5,-10.2],[-21.2,.3,-9.4],[-23.6,.13,-7.6],[-24.35,-.8,-6.8],[-24.1,-5,-7.4],[-23.2,-14,-9],[-22.6,-h+.5,-9.6],[-21.6,-h+.14,-8.6],[-18.6,-h+.14,-7.4]],.12,VC,{seg:90}),'#1d55a8');
 for(const[x,y,z]of[[-9.1,6.75,-8.6],[-15.4,6.75,-8.55],[-11.3,6.5,-8.6]]){b.rbox(.62,1,.4,.1,[x,y,z],blk);b.cyl(.2,.5,[x,y-.7,z],cord,null,{seg:12})}
 // grey braided lead winding through the mouse cable, crushed sweet wrapper, black ribbon tab behind the cap
 paint(wire([[7.4,.2,-3.6],[8.6,.2,-2.2],[10.2,.55,-.6],[11.4,.75,1.4],[12.6,.4,3],[13.8,.2,2.6],[14.4,.15,1.2],[14.2,.15,-1.6],[15,.15,-4.6],[16.6,.14,-7],[17.6,.14,-10]],.095,VC,{seg:110}),'#8f959c');
 for(const[k,x,z,a]of[['#8e1f28',12.8,2.2,20],['#2f6a2a',12.5,1.9,-35],['#b9b3b2',13.0,1.6,60]]){const e=b.surface((u,v)=>[(u-.5)*1,.06+.16*Math.abs(noise(u*40+x*9,v*40+z*9))+.1*u,(v-.5)*.5],VC,8,6);e.position.set(x,.02,z);e.rotation.y=a/57.3;paint(e,k)}
 {const e=b.surface((u,v)=>{const a=lerp(-.9,Math.PI+.9,u);return[.42*Math.cos(a)*(.5+.5*u),.95+.75*Math.sin(a),(v-.5)*.55]},cord,20,1);e.position.set(16.6,.1,-8.4);e.rotation.y=.6}
 // white plug behind the papers
 paint(b.rbox(1.8,.5,.8,.1,[-19.6,.28,-9.6],VC,[0,24,0]),'#e4e6e4');

 // ----- cables hanging under the table -----
 b.low=1;const y=-h,hang=(p,r=.1,m=cord)=>b.tube(p,r,m,{sides:6,seg:p.length*6});
 hang([[1.5,-1.1,-12.2],[1.55,-2.4,-12.15],[2.1,-6,-11.5],[4,-13.4,-10.6],[8,-15.8,-9.6],[12.2,-14,-10.2],[14.4,-9,-11.2],[14.9,-2.4,-12.15],[14.9,-.5,-12.2],[14.8,.12,-11.7],[14,.2,-10.4],[13.5,.5,-9.2]]);hang([[7.9,.6,-8.5],[6.9,.16,-9.8],[5.5,.1,-11.8],[5.4,-.6,-12.2],[5.4,-2.4,-12.15],[5.2,-8,-11.4],[5.6,-16,-10.8],[4.4,-22,-10.6],[1,y+.2,-9.4],[-4,y+.12,-8],[-9,y+.12,-8.6],[-11.5,y+.14,-11.6]]);hang([[9.2,.6,-8.6],[10,.16,-10],[11,.1,-11.8],[11.2,-.6,-12.2],[11.1,-2.4,-12.15],[9.6,-7,-11.2],[8.2,-13.6,-10.2],[9,-19,-10.4],[11.6,-25,-10.8],[13.6,y+.12,-9.8],[15.8,y+.1,-11.8]],.08);hang([[17.6,-1.4,-12.2],[17.5,-2.6,-12.15],[16.9,-9,-11.9],[16.2,-19,-11.6],[17,y+.2,-11]],.07);
 // fat tied bundle that arches and runs away to the left along the floor
 for(let i=0;i<6;i++){const a=i*1.05,o=.24,u=o*Math.cos(a),v=o*Math.sin(a),t=R(-.5,.5);hang([[19+t*2,y+.16,-11.6],[16.6+t,y+.2,-9.4+t],[14.6+u,-23,-9+v],[13.2+u,-17.4+v,-9.4],[10.6+u,-14.4+v,-9.5+u],[7.4+u,-14.4+v,-9.5+u],[4+u,-18.4+v,-9.4],[.6+u,-23.4+v,-9.2],[-3+t,y+.5+v,-9],[-9,y+.2,-9.4+u*3+t],[-14.6+i*.9,y+.5,-9.3],[-14.9+i*.9,y+.75,-10]],.13)}
 b.rbox(.5,.95,.95,.14,[10.6,-14.35,-9.5],blk,[0,0,-12]);b.rbox(.5,.95,.95,.14,[4.4,-17.8,-9.4],blk,[0,0,48]);
 paint(hang([[-19.8,.2,-11.4],[-20.4,-1.4,-12.1],[-20.8,-9,-11.6],[-21.6,-20,-10.8],[-21,y+.3,-8],[-19,y+.12,-5],[-21,y+.12,-2]],.1,VC),'#d9dad6');hang([[-16.6,.12,-10.2],[-17.4,.1,-11.8],[-17.6,-.6,-12.2],[-17.6,-2.4,-12.15],[-17.8,-8,-11.5],[-19,-17,-11],[-18,y+.2,-9]],.08);hang([[-13.4,.2,-11.5],[-14.6,.12,-11.9],[-15.2,-.6,-12.2],[-15.3,-2.4,-12.15],[-14.6,-5,-11.4],[-14.8,-12,-11.2],[-13,-18,-10.8],[-13.6,y+.14,-8.4],[-18,y+.12,-6]],.08);
 // tangle by the left legs, and a power strip
 {const l=[];for(let i=0;i<60;i++){const a=i*.62;l.push([-16.8+R(1.6,4)*Math.cos(a),y+.14+R(0,1.3)*(i%3?1:0),-5.6+R(1.4,3.8)*Math.sin(a)])}b.tube(l,.1,cord,{sides:5,seg:190})}
 b.group([-12.6,y,-10.2],[0,4,0],()=>{paint(b.rbox(9.6,1.2,2,.2,[0,.62,0],VC),'#d8d8d2');for(let i=0;i<6;i++){const x=-3.7+i*1.35;if(i%2)b.rbox(1,1,1.1,.15,[x,1.65,0],blk);else for(const q of[-.14,.14])b.box(.07,.03,.3,[x+q,1.23,0],cord)}paint(b.rbox(.6,.2,.9,.06,[4.2,1.25,0],VC),'#b3261e')});
 b.low=0});
 b.g.traverse(e=>{if(e.isMesh&&TINT.has(e.material)){paint(e,TINT.get(e.material));e.material=VC}});return b.g}
