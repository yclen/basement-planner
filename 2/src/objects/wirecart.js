// Three-tier chrome wire cart with everything piled on it. Built at real size (about 24 wide, 21 deep with the
// cartons leaning on it, 37 to the top of the filament tangle), then scaled evenly to fit the box.
// The loaded side faces -z, into the room, like the first version.
export default function(kit,{w,h,d}){const{builder,M,mat,TEX,THREE,drawTex,rng,noise}=kit,b=builder(),PI=Math.PI,D=THREE.DoubleSide;
 const chrome=mat({color:'#d3d9df',roughness:.16,metalness:1}),post=mat({color:'#7f8892',roughness:.13,metalness:1}),
  hard=mat({vertexColors:true,color:'#ffffff',roughness:.42,bumpMap:TEX.grain(),bumpScale:.15,side:D}),
  soft=mat({vertexColors:true,color:'#ffffff',roughness:.9,bumpMap:TEX.flute(),bumpScale:.25,side:D}),
  cloth=mat({color:'#151618',roughness:1,bumpMap:TEX.pebble(),bumpScale:1.6,sheen:.45,sheenRoughness:.55,sheenColor:'#70757e',side:D}),
  bag=mat({vertexColors:true,color:'#ffffff',transparent:true,roughness:.2,side:D,depthWrite:false}), // colour carries its own opacity: creases are whiter
  woodTex=drawTex(1024,1218,(c,W,H)=>{const r=rng(12),k=W/12,A=[[0,0],[W,0],[W,H],[0,H]],m=W/2; // face of the frame: four mitred rails
   for(let q=0;q<4;q++){const a=A[q],e=A[(q+1)%4],hz=q%2===0;c.save();c.beginPath();c.moveTo(...a);c.lineTo(...e);c.lineTo(m,e[1]?H-m:m);c.lineTo(m,a[1]?H-m:m);c.closePath();c.clip();
    c.fillStyle=['#a4692f','#985e2a','#aa6f35','#9d632d'][q];c.fillRect(0,0,W,H);
    for(let i=0;i<1500;i++){const L=r(40,260),t=r(.5,2.6);c.fillStyle=['rgba(70,38,14,','rgba(206,150,92,','rgba(112,64,26,'][i%3]+r(.08,.3)+')';hz?c.fillRect(r(-100,W),r(0,H),L,t):c.fillRect(r(0,W),r(-100,H),t,L)}
    c.restore();c.strokeStyle='rgba(40,20,8,.85)';c.lineWidth=2.5;c.beginPath();c.moveTo(...a);c.lineTo(a[0]?W-2.4*k:2.4*k,a[1]?H-2.4*k:2.4*k);c.stroke()}
   // rubbed dark patches, knocks and scratches
   for(let i=0;i<150;i++){const e=r()>.5,x=e?r(0,W):(r()>.5?r(0,2.1*k):W-r(0,2.1*k)),y=e?(r()>.5?r(0,2.1*k):H-r(0,2.1*k)):r(0,H),q=r(10,46),g=c.createRadialGradient(x,y,0,x,y,q);g.addColorStop(0,`rgba(44,22,8,${r(.2,.6)})`);g.addColorStop(1,'rgba(44,22,8,0)');c.fillStyle=g;c.fillRect(x-q,y-q,2*q,2*q)}
   for(let i=0;i<90;i++){const x=r(0,W),y=r(0,H),a=r(0,6.3),L=r(6,38);c.strokeStyle=r()>.35?'rgba(48,24,9,.4)':'rgba(226,180,128,.5)';c.lineWidth=r(1,3);c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.cos(a)*L,y+Math.sin(a)*L);c.stroke()}
   // grooves that follow the rails
   for(const[o,w]of[[.5,6],[1.12,4],[1.66,6]]){c.strokeStyle='rgba(46,23,9,.75)';c.lineWidth=w;c.strokeRect(o*k,o*k,W-2*o*k,H-2*o*k);c.strokeStyle='rgba(226,176,118,.45)';c.lineWidth=2;c.strokeRect(o*k+w*.8,o*k+w*.8,W-2*o*k-w*1.6,H-2*o*k-w*1.6)}
   // a line of cut, unreadable letters on the long rails
   for(let q=0;q<4;q++){c.save();if(q===1){c.translate(W,0);c.rotate(PI/2)}if(q===2){c.translate(W,H);c.rotate(PI)}if(q===3){c.translate(0,H);c.rotate(-PI/2)}const L=q%2?H:W;
    if(q%2===0)for(let x=L*.22;x<L*.78;){const g=r(13,24),y=.94*k,h=20;c.strokeStyle='rgba(52,26,9,.6)';c.lineWidth=3.5;if(r()>.18)for(let j=0,m2=2+(r()*2|0);j<m2;j++){c.beginPath();const z=r();if(z<.4){c.moveTo(x+r(0,g),y);c.lineTo(x+r(0,g),y-h)}else if(z<.7){c.moveTo(x,y-r(0,h));c.lineTo(x+g,y-r(0,h))}else c.arc(x+g/2,y-h/2,g*.42,r(0,3),r(3.5,6.2));c.stroke()}x+=g+9}
    c.restore()}}),
  wood=mat({color:'#ffffff',map:woodTex,bumpMap:woodTex,bumpScale:1.1,roughness:.5});
 const mk=p=>Object.assign(new THREE.Shape(p),{isShape:true}); // three 0.180 shapes lack the flag the kit looks for
 const col=new THREE.Color(),P=(e,c)=>{col.set(c);const n=e.geometry.attributes.position.count,a=new Float32Array(n*3);for(let i=0;i<n;i++)a.set([col.r,col.g,col.b],i*3);e.geometry.setAttribute('color',new THREE.BufferAttribute(a,3));return e};
 // ---- every print lives on one sheet ----
 const S=2048,atlas=drawTex(S,S,(c)=>{const r=rng(31);c.fillStyle='#fff';c.fillRect(0,0,S,S);
  const at=(x,y,W,H,f)=>{c.save();c.beginPath();c.rect(x,y,W,H);c.clip();c.translate(x,y);f(W,H);c.restore()},T=(s,x,y,f,k,al='left')=>{c.font=f;c.fillStyle=k;c.textAlign=al;c.fillText(s,x,y)},line=(p,k,lw)=>{c.strokeStyle=k;c.lineWidth=lw;c.beginPath();p.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.stroke()};
  const scrib=(x,y,W,n,gap,k,lw)=>{for(let j=0;j<n;j++){let a=x;while(a<x+W-20){const l=r(12,46),p=[];for(let i=0;i<=l;i+=3)p.push([a+i,y+j*gap+r(-4,4)]);line(p,k,lw);a+=l+r(8,16)}}};
  at(0,0,1024,880,(W,H)=>{c.fillStyle='#f3f4f6';c.fillRect(0,0,W,H);
   T('Heavy Weight',60,130,'600 92px Arial','#1b1c22');T('Poly Apron',52,290,'900 146px Arial','#2350a8');T('1.5 Mil Disposable Polyethylene Aprons',62,360,'600 35px Arial','#33363f');
   c.fillStyle='#7ea3dc';c.fillRect(735,400,200,74);T('28" x 46"',835,452,'700 40px Arial','#fff','center');
   c.fillStyle='#2358b4';c.beginPath();c.moveTo(0,700);c.bezierCurveTo(250,880,650,880,1024,560);c.lineTo(1024,640);c.bezierCurveTo(680,930,300,930,0,H);c.fill();c.beginPath();c.moveTo(0,640);c.lineTo(130,H);c.lineTo(0,H);c.fill();
   c.fillStyle='#f3f4f6';c.beginPath();c.ellipse(330,600,300,185,0,0,7);c.fill();
   c.lineCap='round';c.strokeStyle='#23252b';for(let i=0;i<40;i++){const a=.75+i/40*4.5;c.lineWidth=6+20*Math.sin(i/40*PI);c.beginPath();c.arc(200,600,120,a,a+.14);c.stroke()}
   c.lineWidth=7;c.beginPath();c.moveTo(265,495);c.bezierCurveTo(350,440,380,520,470,490);c.bezierCurveTo(560,455,540,400,500,425);c.stroke();T('HOICE',212,650,'600 112px Georgia','#23252b');
   c.lineWidth=46;c.strokeStyle='#e2b597';c.beginPath();c.moveTo(1010,120);c.quadraticCurveTo(930,150,915,250);c.stroke();c.fillStyle='#dfe9f5';c.fillRect(930,0,94,250);c.lineCap='butt'});
  at(1024,0,1024,1024,(W,H)=>{c.fillStyle='#f7f8f8';c.fillRect(0,0,W,H);const poly=(x,y,R,n,k)=>{const p=[];y*=.79;for(let i=0;i<=n;i++)p.push([x+R*Math.cos(i/n*2*PI+.2),y+R*.79*Math.sin(i/n*2*PI+.2)]);line(p,'#5f6e70',4);if(k)for(let i=0;i<n;i+=k)line([[x,y],p[i]],'#8a9698',2.5);c.beginPath();c.ellipse(x,y,R,R*.79,0,0,7);c.strokeStyle='#66757a';c.lineWidth=4;c.stroke()};
   poly(190,640,125,6,1);poly(480,560,130,12,4);poly(800,700,130,10,0);poly(180,330,120,5,0);poly(760,1060,130,16,0);c.fillStyle='#3b3d40';c.fillRect(340,690,220,174);c.fillStyle='#f7f8f8';c.beginPath();c.ellipse(450,777,107,84,0,0,7);c.fill();scrib(430,60,540,8,38,'#8f9aa2',2.5);scrib(60,700,170,2,36,'#a6aeb4',2)});
  at(1744,1040,304,400,(W,H)=>{c.fillStyle='#eef1f3';c.fillRect(0,0,W,H);c.fillStyle='#2e9bd6';c.fillRect(175,0,129,H);c.fillStyle='#8fd0ee';c.fillRect(165,0,14,H);c.fillStyle='#c5ccd1';for(let i=0;i<6;i++)c.fillRect(30,90+i*34,110-i%3*26,8)});
  at(0,900,1024,170,(W,H)=>{c.fillStyle='#17181b';c.fillRect(0,0,W,H);for(let i=0;i<4;i++){const x=70+i*86;c.strokeStyle='#dfe4e6';c.lineWidth=5;c.strokeRect(x,38,62,66);c.fillStyle='#dfe4e6';if(i===0){c.fillRect(x+20,52,22,18);c.fillRect(x+28,70,6,16);c.fillRect(x+18,86,26,6)}if(i===1){c.beginPath();c.arc(x+31,72,20,PI,0);c.fill();c.fillRect(x+29,70,4,24)}if(i===2)for(const q of[14,36]){c.fillRect(x+q+3,62,7,30);c.beginPath();c.moveTo(x+q-3,66);c.lineTo(x+q+6,48);c.lineTo(x+q+15,66);c.fill()}if(i===3){c.beginPath();c.arc(x+31,71,17,0,7);c.lineWidth=5;c.stroke();line([[x+14,90],[x+48,52]],'#dfe4e6',5)}}c.fillStyle='#3aa6b8';for(let i=0;i<22;i++)c.fillRect(70+i*16,124,i%6===5?0:11,14)});
  at(1024,1040,700,400,(W,H)=>{c.fillStyle='#d8151d';c.fillRect(0,0,W,H);for(let k=0;k<2;k++){const y=k*200;c.fillStyle='#8fd91e';c.fillRect(540,y,130,200);c.fillStyle='#f3f3f0';c.fillRect(0,y,52,200);T('105',180,y+92,'900 92px Arial','#fff');c.fillStyle='#ff9b2e';c.beginPath();c.moveTo(80,y+150);c.lineTo(150,y+60);c.lineTo(168,y+150);c.fill();for(let i=0;i<3;i++){c.fillStyle='#ffe9e6';c.fillRect(190,y+112+i*24,270-i*50,11)}c.save();c.translate(618,y+185);c.rotate(-PI/2);T('SUPER',0,0,'900 46px Arial','#d8151d');c.restore()}});
  at(0,1090,540,290,(W,H)=>{c.fillStyle='#f2f4f5';c.fillRect(0,0,W,H);c.fillStyle='#1f62c9';c.fillRect(0,190,W,100);c.fillStyle='#e8471f';c.fillRect(0,0,W,22);for(let k=0;k<2;k++){const x=20+k*270;c.fillStyle='#17181c';c.fillRect(x,48,150,66);T('GLUE',x+75,98,'900 50px Arial','#fff','center');T('stick',x+78,165,'700 46px Arial','#1f62c9','center');T('washable',x+100,252,'700 42px Arial','#fff','center')}});
  at(560,1090,220,130,(W,H)=>{c.fillStyle='#f4f6f6';c.fillRect(0,0,W,H);c.fillStyle='#222';for(let x=24;x<196;x+=r(5,11))c.fillRect(x,44,r(2,5),56);c.fillRect(24,20,110,9)});
  at(560,1240,220,130,(W,H)=>{c.fillStyle='#050506';c.fillRect(0,0,W,H);T('logi',110,86,'600 74px Arial','#8d9197','center')});
  at(0,1400,640,640,(W,H)=>{c.fillStyle='#bb9268';c.fillRect(0,0,W,H);for(let i=0;i<900;i++){c.fillStyle=`rgba(${r()>.5?'90,60,30':'225,190,150'},.16)`;c.fillRect(r(0,W),r(0,H),r(4,26),2)}T('FILAMENT',330,590,'800 46px Arial','#5c4028','center');c.fillStyle='#6d4d31';for(let i=0;i<3;i++)c.fillRect(210,110+i*24,220-i*50,9);c.fillStyle='#2b9ad9';c.fillRect(440,250,110,34)});
  at(660,1480,560,560,(W,H)=>{c.fillStyle='#f4f5f3';c.fillRect(0,0,W,H);for(let y=40;y<H;y+=26)line([[0,y],[W,y]],'#d3dde6',2);scrib(50,120,380,5,52,'#c2c8cd',2)});
  at(1240,1480,800,64,(W,H)=>{c.fillStyle='#2d3035';c.fillRect(0,0,W,H);const p=(x,q,k='#08090a')=>{c.fillStyle='#8d949b';c.fillRect(x-3,17,q+6,30);c.fillStyle=k;c.fillRect(x,20,q,24)};c.fillStyle='#0a0b0c';c.beginPath();c.arc(50,32,11,0,7);c.fill();p(95,44);p(170,62);p(258,62,'#2856a8');p(345,52);c.fillStyle='#0a0b0c';for(let i=0;i<16;i++)c.fillRect(470+i*17,14,9,36)});
  at(1240,1560,400,480,(W,H)=>{c.fillStyle='#eef1f4';c.fillRect(0,0,W,H);c.fillStyle='#2b95da';c.beginPath();c.moveTo(0,H);c.lineTo(0,220);c.quadraticCurveTo(150,330,190,H);c.fill();T('slice',250,200,'700 italic 70px Arial','#2b95da','center');c.fillStyle='#aab4bd';for(let i=0;i<5;i++)c.fillRect(170,240+i*24,180-i%2*50,8)});
  at(1660,1560,388,480,(W,H)=>{c.fillStyle='#c9571f';c.fillRect(0,0,W,H);c.fillStyle='#f6efe6';c.fillRect(0,0,W,200);c.fillStyle='#1c1c1e';c.fillRect(60,280,210,90);c.fillStyle='#eee';for(let i=0;i<4;i++)c.fillRect(80+i*46,300,30,50)})}),
  print=mat({map:atlas,roughness:.62,side:D});
 const U=(e,x,y,W,H)=>{const u=e.geometry.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,(x+u.getX(i)*W)/S,1-(y+(1-u.getY(i))*H)/S);return e};
 const rb=b.rbox;b.rbox=(w,h,d,r,at,m,rot,seg=1)=>rb(w,h,d,r,at,m,rot,seg);b.ring=(R,r,at,m,rot=[90,0,0],a=6,c=40)=>b.add(new THREE.TorusGeometry(R,r,a,c),m,at,rot);
 const sh=(e)=>{e.castShadow=false;return e};
 // ---- frame ----
 const X=11.3,Z=6.3,H=31.4,shelves=[3.3,16.3,29.5];
 const cart=()=>{
  for(const x of[-X,X])for(const z of[-Z,Z]){const p=[[0,.5],[.31,.52],[.31,14.8],[.335,14.82],[.335,15.6],[.31,15.62],[.31,H],[0,H]];b.lathe(p,[x,0,z],post,null,14);for(let y=1.5;y<H-.4;y++)P(b.cyl(y>14.8&&y<15.6?.338:.318,.075,[x,y,z],hard,null,{seg:14,open:true}),'#dfe6ec');
   P(b.lathe([[0,0],[.42,0],[.46,.12],[.4,.34],[.2,.4],[.2,.62],[0,.62]],[x,0,z],hard,null,14),'#1b1c1f');P(b.cyl(.345,.22,[x,15.15,z],hard,null,{seg:14}),'#17181a');
   b.lathe([[0,.34],[.2,.31],[.35,.2],[.37,.02],[.35,-.22],[.31,-.24]],[x,H,z],chrome,null,16)}
  for(const y of shelves){const top=y-.12,lo=y-1.12;
   for(const x of[-X,X])for(const z of[-Z,Z]){b.lathe([[.33,-1.35],[.52,-1.35],[.54,-1.28],[.47,.1],[.44,.16],[.33,.16]],[x,y,z],chrome,null,16);P(b.cyl(.36,.3,[x,y+.22,z],hard,null,{seg:12}),'#26282b')}
   const rail=(A,B,n)=>{const L=new THREE.Vector3(...A),R=new THREE.Vector3(...B),v=t=>L.clone().lerp(R,t);for(const q of[top,lo]){const a=v(0),c=v(1);a.y=c.y=q;b.bar(a,c,.115,chrome,{seg:8})}for(let i=0;i<n;i++){const a=v((i+.35)/(n+.2)),c=v((i+1.35)/(n+.2));a.y=i%2?top:lo;c.y=i%2?lo:top;b.bar(a,c,.065,chrome,{seg:6})}};
   for(const s of[-1,1]){rail([-X+.4,0,s*Z],[X-.4,0,s*Z],22);rail([s*X,0,-Z+.4],[s*X,0,Z-.4],12)}
   for(let i=1;i<14;i++){const z=-Z+i*2*Z/14;b.bar([-X-.06,y-.06,z],[X+.06,y-.06,z],.068,chrome,{seg:6})}
   for(const x of[-4,4])b.bar([x,y-.22,-Z],[x,y-.22,Z],.1,chrome,{seg:8})}};
 // ---- see-through bags: every point also says how milky the film is there, so creases and edges catch white ----
 const cr=(x,y)=>{const q=Math.max(0,1-Math.abs(noise(x,y))*7),p=Math.max(0,1-Math.abs(noise(x*1.9+50,y*1.9+90))*8);return Math.max(q*q,p*p*.7)};
 const film=(f,nu,nv)=>{const al=[],e=b.surface((u,v)=>{const q=f(u,v);al.push(q[3]);return q},bag,nu,nv),a=new Float32Array(al.length*4);al.forEach((q,i)=>a.set([.86+.14*q,.89+.11*q,.92+.08*q,Math.min(.8,.15+.5*q)],i*4));e.geometry.setAttribute('color',new THREE.BufferAttribute(a,4));return e};
 // W wide at the zip, `foot` times that at the bottom. The top edge droops and curls; the flat red zip follows it exactly.
 const zipbag=(W,L,T,seed,at,rot,{foot=1,droop=.5,curl=.6,k='#d3202c'}={})=>b.group(at,rot,()=>{
  const P0=(u,v,s)=>{const a=u*2-1,t=v,e=Math.max(0,1-a**4)*Math.max(0,1-(t*2-1)**6),pin=1-Math.max(0,(t-.72)/.28),n=noise(u*55+seed*31,v*60+seed*17),m=noise(u*105+seed*7+s*40,v*95),c=cr(u*52+seed*9+s*23,v*44+seed*5);
   return[a*W/2*(foot+(1-foot)*Math.min(1,t*1.3))+n*.3*(1-t*.7),(t-.5)*L-droop*a*a*t+.12*Math.sin(a*4+seed)*t,s*(T/2*Math.sqrt(e)*(1+.6*n)*Math.max(.04,pin)+.12*c*pin)+curl*t*t*Math.sin(a*1.9+seed)*.8+m*.28*pin,Math.max(c,Math.abs(a)**14,(1-t)**14)]};
  for(const s of[-1,1])film((u,v)=>P0(u,v,s),22,22);
  for(const[q,w]of[[.9,.032],[.935,.012]])for(const s of[-1,1])P(b.surface((u,v)=>{const p=P0(u,q+(v-.5)*w*2,s);return[p[0]*1.005,p[1],p[2]+s*(w<.02?.07:.04)]},hard,22,1),w<.02?'#ee5a60':k)});

 const top=()=>b.group([0,29.5,0],null,()=>{const r=rng(9);
  b.group([-3.1,.02,.35],[0,4,0],()=>{ // laptop, side with the ports at the front edge
   P(b.rbox(9.7,.4,14.2,.16,[0,.26,0],hard),'#34373d');P(b.rbox(9.7,.27,14.2,.12,[0,.62,0],hard),'#3c4046');P(b.box(9.4,.06,13.9,[0,.475,0],hard),'#08090a');
   U(b.plane(9,.26,[.0,.27,7.115],print),1240,1480,800,64);P(b.cyl(.2,11,[-4.75,.5,0],hard,[90,0,0],{seg:12}),'#15171a');
   for(const x of[-4.2,4.2])for(const z of[-6.4,6.4])P(b.cyl(.35,.08,[x,.03,z],hard,null,{seg:12}),'#0c0d0e')});
  b.group([-1.6,.8,1.1],[0,-5,0],()=>{const s=mk(),W=3.6,L=4.5,q=.7;s.moveTo(-W+q,-L);s.lineTo(W-q,-L);s.quadraticCurveTo(W,-L,W,-L+q);s.lineTo(W,L-q);s.quadraticCurveTo(W,L,W-q,L);s.lineTo(-W+q,L);s.quadraticCurveTo(-W,L,-W,L-q);s.lineTo(-W,-L+q);s.quadraticCurveTo(-W,-L,-W+q,-L);P(b.extrude(s,.12,[0,.06,0],soft,[-90,0,0],{bevel:.03}),'#24262a');const G='#767b82',y=.128,bx=(x,z,w,d)=>P(b.box(w,.006,d,[x,y,z],soft),G);bx(-3.02,3.9,.035,.24);for(const x of[-2.88,-2.7])P(b.ring(.06,.016,[x,y,3.95],soft,[90,0,0],4,14),G);bx(-2.63,4.0,.032,.2);bx(-2.69,4.09,.1,.03);bx(-2.54,3.96,.032,.14);bx(-2.54,3.83,.035,.035)});
  b.group([-3.75,.92,2.9],[0,28,0],()=>{const o='#e8431c';P(b.lathe([[0,0],[.42,0],[.46,.05],[.46,.5],[.43,.54],[0,.54]],[0,0,0],hard,null,24),o);U(b.cyl(.44,1.95,[0,1.5,0],print,[0,108,0],{open:true,seg:24}),0,1090,540,290);P(b.lathe([[.45,2.45],[.49,2.48],[.49,2.62],[.47,2.64],[.47,3.62],[.43,3.72],[0,3.74]],[0,0,0],hard,null,24),o);for(let i=0;i<18;i++){const a=i/18*2*PI;P(b.box(.035,.8,.035,[Math.cos(a)*.475,3.1,Math.sin(a)*.475],hard,[0,-a*57.3,0]),'#c93512')}});
  b.group([-4.5,.86,-2.5],[0,24,0],()=>{const K='#1b1c1f',Y=q=>.08+.82*Math.sqrt(Math.max(0,1-(q/2.05)**2));P(b.add(new THREE.SphereGeometry(1,28,12,0,2*PI,0,PI*.55),soft,[0,.08,0]),K).scale.set(1.2,.82,2.05);
   P(b.tube([-2,-1.7,-1.2,-.5,-.35].map(q=>[0,Y(q)+.0,q]),.028,hard,{seg:12,sides:4}),'#020203');P(b.cyl(.27,.22,[0,.68,-1.15],hard,[0,0,90],{seg:14}),'#3b3e44')});
  // black fleece dropped on the pad: a creased heap, a doubled-over cuff open toward the front, a pointed corner
  b.group([.3,.93,-.5],[0,-8,0],()=>{
   const out=a=>{const s=Math.cos(a),q=Math.sin(a);return 1/Math.pow(Math.abs(s/3.9)**4+Math.abs(q/3.2)**4,1/4)*(1+.08*Math.sin(a*3+.6)+.05*Math.sin(a*8+1))},
    // folds have broad round backs and narrow valleys, all fanning out of the cuff's corner
    rid=(t)=>Math.sqrt(Math.abs(Math.sin(t)));
   const hi=(x,z,v)=>{const body=.95*(1-v**3)+.6*Math.exp(-((x+.3)**2/4+(z+1.3)**2/1.8))+.4*Math.exp(-((x-2)**2/1.2+(z+.4)**2/2)),env=Math.sqrt(Math.max(0,1-v**6)),an=Math.atan2(z-1.6,x-2.6),d=Math.hypot(z-1.6,x-2.6);
    return .1+body+env*(.42*rid(an*3.1+noise(x*7,z*7+40)*1.3+d*.18)+.2*rid(an*7+d*.9+noise(x*10+80,z*10)*1.6)+.12*noise(x*30,z*30+9)-.3)};
   b.surface((u,v)=>{const a=-u*2*PI,w=Math.min(1,v/.93),R=out(a)*(v>.93?1-(v-.93)*1.6:w),x=Math.cos(a)*R,z=Math.sin(a)*R;return[x,v>.93?.1-(v-.93)*1.2:hi(x,z,w),z]},cloth,88,32,{inches:[14,5]});
   b.group([.5,1.0,1.75],[12,20,-7],()=>{const pr=[[-1.9,.1],[-.6,.2],[.4,.08],[1.15,.08],[1.42,.28],[1.3,.6],[.75,.76],[-.1,.78],[-.95,.62],[-1.9,-.15]].map(q=>new THREE.Vector3(0,q[1],q[0])),cv=new THREE.CatmullRomCurve3(pr),cp=Array.from({length:27},(_,i)=>[cv.getPoint(i/26),cv.getTangent(i/26)]);
    const at=(x,i,o)=>{const[p,t]=cp[i],k=i/26,w=.17*rid(x*1.5+k*2.6+noise(x*12,k*40)*1.4)*(i>11?1:.3);return[x*(1-.12*k)+.25*Math.sin(k*6),p.y+t.z*-o+w+.12*noise(x*20+3,k*60)-.04*x*x,p.z+t.y*o+.3*noise(x*13+60,9)+.1*Math.sin(x*1.4)]};
    for(const o of[0,.13])b.surface((u,v)=>at((u-.5)*4.6,Math.round(v*26),o),cloth,26,26,{inches:[5,5]});
    for(const e of[-2.3,2.3])b.surface((u,v)=>at(e,Math.round(u*26),v*.13),cloth,26,1,{inches:[5,.2]})});
   b.surface((u,v)=>{const t=1-v,w=2.1*(1-t*t)**.6+.12,a=(u-.5)*2;return[.9+a*w*.6+t*.55,.07+.55*(1-t)**1.5*(1-a*a*.75)+.26*(1-t*.75)*rid(a*3+t*1.6)*(1-a**8),1.9+t*2.6+a*.25]},cloth,24,16,{inches:[3,4]});
   b.surface((u,v)=>{const a=u*2*PI,x=2.6+v*1.5,r1=.62-.1*v+.08*Math.sin(v*8+a*2)+.07*noise(u*50,v*50);return[x,.42+Math.sin(a)*r1*.62+.1*(1-v),-.9+v*.3+Math.cos(a)*r1*1.1]},cloth,22,10,{inches:[4,2]})});
  // paper towel roll end and the bare tube behind it
  b.group([5.5,1.36,3.7],[0,-3,0],()=>{const t=[0,0,90];P(b.lathe([[.82,-2.5],[1.3,-2.5],[1.34,-2.46],[1.34,2.46],[1.3,2.5],[.82,2.5]],[0,0,0],soft,t,40),'#f2f2ee');P(b.lathe([[.72,-2.62],[.82,-2.62],[.82,2.62],[.72,2.62],[.72,-2.62]],[0,0,0],soft,t,32),'#a98256');P(b.box(5,.02,.5,[0,-.25,1.34],soft,[-80,0,0]),'#e7e7e2')});
  b.group([6.6,.83,1.45],[0,-7,0],()=>P(b.lathe([[.72,-2.8],[.82,-2.8],[.82,2.8],[.72,2.8],[.72,-2.8]],[0,0,0],soft,[0,0,90],32),'#b48b5c'));
  // filament spool lying flat
  b.group([7.4,.04,-2.6],[0,15,0],()=>{const K='#202225',fl=(y)=>{const s=mk();s.absarc(0,0,3.95,0,2*PI);const hole=new THREE.Path();hole.absarc(0,0,1.02,0,2*PI,true);s.holes.push(hole);for(let i=0;i<3;i++){const a=i/3*2*PI+.4,p=new THREE.Path();p.absarc(0,0,3.05,a,a+1.25,false);p.absarc(0,0,1.75,a+1.25,a,true);p.closePath();s.holes.push(p)}P(b.extrude(s,.14,[0,y,0],hard,[-90,0,0],{bevel:.03,seg:20}),K);P(b.ring(3.93,.09,[0,y,0],hard),K)};
   fl(.1);fl(2.5);P(b.lathe([[1.02,0],[1.1,0],[1.1,2.6],[1.02,2.6]],[0,0,0],hard,null,32),K);
   const pr=[[1.1,.2]];for(let i=0;i<20;i++){pr.push([3.38+(i%7===3?.07:0),.2+i*.11],[3.3,.2+i*.11+.055])}pr.push([1.1,2.4]);P(b.lathe(pr,[0,0,0],hard,null,44),'#1646d8');
   sh(U(b.plane(1.45,.8,[2.2,2.65,2.35],print,[-84,0,22]),560,1090,220,130))});
  // loose white filament: a flat nest with springy loops standing out of it
  const pts=[];let a=0;for(let i=0;i<17*14;i++){a+=2*PI/14;const t=i/(17*14),R=2.05+.36*Math.sin(i*.071)+.2*noise(i*1.7,9);pts.push([6.7+R*Math.cos(a)+.3*Math.sin(i*.023),2.75+1.75*Math.abs(Math.sin(t*PI*2.5))*(.6+.4*t)+.18*noise(i*2.3,60),-2.7+R*Math.sin(a)+.26*Math.cos(i*.031)])}
  for(let i=0;i<8;i++){const t0=i*.85+.3,tilt=[.95,.5,1.15,.75,1.3,.6,.9,.35][i],R=[2,1.9,1.75,2.1,1.6,1.9,1.8,2.3][i];for(let k=0;k<13;k++){const q=k/13*2*PI,x=Math.cos(q)*R,z=Math.sin(q)*R*Math.cos(tilt),y=(1+Math.sin(q))*R*Math.sin(tilt)*.62;pts.push([6.7+x*Math.cos(t0)-z*Math.sin(t0),3.5+y+i*.03,-2.7+x*Math.sin(t0)+z*Math.cos(t0)])}}
  pts.push([9.2,4.2,-1.4],[10,3.2,-.4],[9.7,2.8,.2],[9.1,2.76,-.1]);P(b.tube(pts,.052,hard,{seg:760,sides:3}),'#f4f6f7');
  // small printed vise at the left
  b.group([-9.6,.02,-.9],[0,8,0],()=>{const g='#4b4f56',s=mk([[-1.35,-.9],[1.35,-.9],[1.35,.9],[-1.35,.9]].map(q=>new THREE.Vector2(...q)));for(const x of[-.65,.65]){const p=new THREE.Path();p.absarc(x,0,.36,0,2*PI,true);s.holes.push(p)}P(b.extrude(s,1.1,[0,1.5,0],hard,[-90,0,0],{bevel:.05}),g);P(b.box(2.5,.9,1.6,[0,.5,0],hard),'#2a2c30');P(b.rbox(.3,1.5,1.3,.06,[.5,.78,1.75],hard),'#33363b');P(b.rbox(.3,1.5,1.3,.06,[1.35,.78,1.75],hard),'#33363b');b.bar([-.8,.7,1.75],[1.4,.7,1.75],.12,chrome,{seg:10});P(b.lathe([[0,0],[.3,0],[.36,.1],[.36,.45],[.3,.55],[0,.55]],[-.8,.7,1.75],hard,[0,0,90],10),'#1d1f22');for(let i=0;i<8;i++)b.ring(.13,.025,[-.5+i*.12,.7,1.75],chrome,[0,90,0],4,10)})});

 const mid=()=>b.group([0,16.3,0],null,()=>{
  // loose papers, clipboard and stick under the black box
  b.group([-7.6,.1,-.4],[0,-8,0],()=>{P(b.rbox(8.6,.12,12,.05,[0,.06,0],soft),'#7a4f33');P(b.box(8.3,.1,10.8,[.2,.17,.4],soft,[0,3,0]),'#f0efea');P(b.rbox(1,.35,3.6,.1,[-3.9,.35,0],hard),'#8e949b');b.bar([-3.4,.45,-1.6],[-3.4,.45,1.6],.12,chrome,{seg:8})});
  const sheet=(x,y,z,rot,k,W,L,sd)=>b.group([x,y,z],[0,rot,0],()=>P(b.surface((u,v)=>[(u-.5)*W,.12*noise(u*40+sd*20,v*40)-(v<.25?(.25-v)**2*9:0),(.5-v)*L],soft,10,14),k));
  sheet(-6.4,.5,2.4,20,'#f2f2ee',8.5,11,1);sheet(-4.9,.6,3.2,8,'#b3262c',7.5,9,2);sheet(-5.2,.68,2.5,14,'#f4f3ef',8,10,3);
  P(b.rbox(9.5,.1,.45,.03,[-4.2,.62,7.0],soft,[0,15,2]),'#6b4a31');
  b.group([-2.2,.72,.2],[0,12,0],()=>{const K='#1a1b1e';P(b.rbox(13.6,2.2,11.6,.06,[0,1.1,0],hard,null,2),K);P(b.box(13.64,.03,11.64,[0,1.75,0],hard),'#060607');U(b.plane(11.5,1.9,[.9,1.03,5.82],print),0,900,1024,170);
   P(b.box(1.7,.05,1.4,[4.6,1.1,5.83],hard,[90,0,0]).translateY(-.2),'#26272b');P(b.box(.9,.04,.28,[5.3,2.21,.5],hard),'#050506');
   P(b.surface((u,v)=>[-6.2+u*2.2,.7-v*1+.1*Math.sin(u*4),5.85+v*1.3+.2*Math.sin(v*3)],hard,8,8),'#3a3d42')});
  // two spiral notebooks, pages up, with the bowl on them
  b.group([-4.2,2.96,1.5],[1.5,27,0],()=>{P(b.rbox(11,.1,8.6,.04,[-.35,.06,.1],soft),'#119a52');P(b.box(10.8,.3,8.4,[-.25,.25,.05],soft),'#eceeec');P(b.rbox(10.9,.08,9,.03,[.1,.45,.3],soft),'#f2d21e');P(b.box(10.6,.2,8.2,[.1,.58,-.15],soft),'#f1f2f0');
   const pg=b.surface((u,v)=>[(u-.5)*10.7,.72+.10*noise(u*50,v*50+20)+(u>.7?(u-.7)**2*6*v:0),.0+(.5-v)*8.4-.1],print,18,14);U(pg,660,1480,560,560);
   const hx=[];for(let i=0;i<44*8;i++){const q=i/8*2*PI;hx.push([-5.2+i/(44*8)*10.6,.5+.24*Math.sin(q),4.55+.24*Math.cos(q)])}b.tube(hx,.028,chrome,{seg:44*8,sides:3});for(let i=0;i<44;i++)P(b.box(.1,.02,.16,[-5.15+i*.241,.5,4.5],soft),'#2c2a20');
   P(b.lathe([[0,.1],[1.75,.1],[1.85,0],[2,.02],[2.1,.16],[2.75,1.15],[2.95,1.3],[3.62,1.5],[3.68,1.56],[3.62,1.6],[2.9,1.42],[2.66,1.27],[1.95,.3],[1.7,.18],[0,.17]],[-.5,.82,-.5],hard,[2,0,-2],64),'#f3f6f7');P(b.ring(3.63,.05,[-.5,2.37,-.5],hard,[92,-2,0]),'#f3f6f7')});
  // foam cup on its side, open to the room
  b.group([6.15,1.95,-1.2],[44,-14,0],()=>{P(b.lathe([[0,-1.6],[.95,-1.6],[1.02,-1.55],[1.42,1.5],[1.52,1.52],[1.54,1.62],[1.46,1.68],[1.36,1.62],[.95,-1.45],[0,-1.48]],[0,0,0],hard,null,40),'#eef5f6');for(const y of[-1.2,1.25])P(b.ring(1.04+(y+1.6)*.128,.025,[0,y,0],hard),'#dfe8ea')});
  // red tape roll
  b.group([9.4,1.18,-3.3],[0,10,0],()=>{const t=[40,0,90];const q=b.group([0,0,0],[0,0,-90],()=>{const e=b.cyl(1.12,4.6,[0,0,0],print,[0,250,0],{open:true,seg:36}),u=e.geometry.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getY(i),1-u.getX(i));U(e,1024,1040,700,400)});P(b.lathe([[.8,-2.3],[1.12,-2.3]],[0,0,0],soft,[0,0,90],36),'#ece9e0');P(b.lathe([[.8,2.3],[1.12,2.3]],[0,0,0],soft,[0,0,90],36),'#ece9e0');P(b.lathe([[.72,-2.36],[.8,-2.36],[.8,2.36],[.72,2.36],[.72,-2.36]],[0,0,0],soft,[0,0,90],28),'#a88054')});
  // zip bag of odds and ends
  zipbag(5.8,5.6,1.5,2,[7.9,1,2.7],[-74,0,14],{droop:.5,curl:.35});const r=rng(21);for(let i=0;i<14;i++)P(b.rbox(r(.4,1.6),r(.2,.5),r(.3,1),.06,[7.4+r(-2,2),.35+r(0,.6),2.9+r(-1.6,1.6)],hard,[r(-30,30),r(0,180),r(-30,30)]),['#3f454c','#c6ccd2','#2b7fb8','#d9b48a','#8a9198'][i%5]);
  // big sheet of polygon drawings sliding off the front edge
  const W=9.8,L=12.4,e1=[-.8,-.6],e2=[.6,-.8],Q=[3.4,15.3],E=6.1,R=1.1;
  U(b.surface((u,v)=>{const s=(1-u)*W,t=v*L,x=Q[0]+e1[0]*s+e2[0]*t,z=Q[1]+e1[1]*s+e2[1]*t,k=z-E,n=.35*noise(u*46+11,v*46+70);let y=1.2+Math.max(0,-k)*.16,zz=z;if(k>0){const m=1.36,th=Math.min(k/R,m),rest=Math.max(0,k-m*R);y=1.2-R*(1-Math.cos(th))-rest*Math.sin(m);zz=E+R*Math.sin(th)+rest*Math.cos(m)+.016*rest*rest}return[x+(k>0?.05*k*Math.sin(v*4):0),y+(k<0?n:0),zz+(k>0?.45+n*Math.min(1,k/3)+.35*Math.sin(u*5+v*3)*Math.min(1,k/5):.0+.45)]},print,26,32),1024,0,1024,1024)});

 const low=()=>b.group([0,3.3,0],null,()=>{
  P(b.box(5,.06,8,[-8,.12,4.6],soft,[6,10,0]),'#f3df1c');P(b.surface((u,v)=>[-10.8+u*3.6,.1-v*2.6+.1*Math.sin(u*5),7.0+.25*Math.sin(v*2+u)],soft,6,6),'#f3df1c');
  // carton of poly aprons, label up, text running front to back
  b.group([-4.9,1.05,.1],[6,12,-4],()=>{P(b.rbox(11.6,3.3,13.8,.08,[0,1.65,0],soft,null,2),'#eceef0');U(b.plane(13.7,11.5,[0,3.335,0],print,[-90,0,90]),0,0,1024,880);P(b.box(.05,.02,13.7,[5.1,3.33,0],soft),'#c9ccd0');
   P(b.box(11.5,.5,.02,[0,.5,6.91],soft),'#2358b4');P(b.box(11.5,.03,.02,[0,2.6,6.91],soft),'#b9bdc2')});
  // old wooden picture frame lying on the carton
  b.group([5.1,3.0,.5],[7,13,-8],()=>{const rr=(q,W,L,k,cw)=>{q.moveTo(-W+k,-L);const f=[()=>{q.lineTo(W-k,-L);q.quadraticCurveTo(W,-L,W,-L+k)},()=>{q.lineTo(W,L-k);q.quadraticCurveTo(W,L,W-k,L)},()=>{q.lineTo(-W+k,L);q.quadraticCurveTo(-W,L,-W,L-k)},()=>{q.lineTo(-W,-L+k);q.quadraticCurveTo(-W,-L,-W+k,-L)}];f.forEach(g=>g());return q},ring=(W,L,iW,iL,T,y,k,m,bv)=>{const s=rr(mk(),W,L,k);s.holes.push(rr(new THREE.Path(),iW,iL,.25));const e=b.extrude(s,T,[0,y,0],m,[-90,0,0],{bevel:bv,seg:8}),p=e.geometry.attributes.position,t=e.geometry.attributes.uv;for(let i=0;i<p.count;i++)t.setXY(i,(p.getX(i)+6)/12,(p.getY(i)+7.14)/14.28+p.getZ(i)*.02);return e};
   ring(5.8,6.9,4,5,.7,.4,.5,wood,.16);ring(5.3,6.4,4.3,5.3,.4,.8,.35,wood,.14);ring(4.3,5.3,3.65,4.65,.3,.62,.3,wood,.1);P(b.box(8.2,.1,10,[0,.2,0],soft),'#1a1715');
   for(const q of[-1,1])for(const[x,z,W,L]of[[0,q*5.13,8.5,.05],[q*4.13,0,.05,10.3]])P(b.box(W,.05,L,[x,.94,z],soft),'#3a2110')});
  // cardboard spool with light blue filament, still in its bag
  b.group([6.5,6.1,.6],[26,6,-8],()=>{for(const y of[0,2.3]){const s=mk();s.absarc(0,0,3.9,0,2*PI);const o=new THREE.Path();o.absarc(0,0,1.05,0,2*PI,true);s.holes.push(o);P(b.extrude(s,.16,[0,y,0],soft,[-90,0,0],{bevel:.02,seg:26}),'#b98f64')}
   U(b.add(new THREE.RingGeometry(1.06,3.87,56),print,[0,2.4,0],[-90,0,-25]),0,1400,640,640);const pr=[];for(let i=0;i<18;i++)pr.push([3.35,.1+i*.12],[3.28,.1+i*.12+.06]);P(b.lathe(pr,[0,0,0],hard,null,44),'#36a9de');P(b.lathe([[1.05,-.05],[1.12,-.05],[1.12,2.35],[1.05,2.35]],[0,0,0],soft,null,28),'#9b7650');
   film((u,v)=>{const a=u*2*PI,ca=Math.cos(a),sa=Math.sin(a),n=noise(ca*40+80,sa*40+v*50),c=cr(ca*34+40+v*9,sa*34+v*26+40),pl=.5+.5*Math.sin(a*9+3*n+v*2);return[ca*(4.12+.4*n*v+v*v*.7*pl+.16*c),2.62-v*4.3+.3*n+.5*Math.max(0,sa)*v,sa*(4.12+.4*n*v+v*v*.7*pl+.16*c),Math.max(c,v**18)]},60,16)});
  // black power cord looping off the front
  P(b.tube([[-.5,2.6,5.5],[1.8,3.6,7.4],[1.2,1.6,8.3],[1.5,-.6,7.8],[3.4,-1.6,7.3],[5.6,.3,6.2],[8.6,.3,3.4],[10.1,.2,-.5],[10.2,.2,-4],[9.6,.2,-6]],.13,hard,{seg:90,sides:7}),'#101113');
  // soft black case the frame rests on
  const N3=new THREE.Vector3(0,1,0).applyEuler(new THREE.Euler(7*PI/180,13*PI/180,-8*PI/180)),under=(x,z)=>3.03-((x-5.1)*N3.x+(z-.5)*N3.z)/N3.y;
  b.surface((u,v)=>{const a=-u*2*PI,q=v*PI-PI/2,sg=(t,p)=>Math.sign(t)*Math.abs(t)**p,R=Math.max(0,Math.cos(q))**.3,x=5.6+sg(Math.cos(a),.45)*3.7*R,z=-1.3+sg(Math.sin(a),.45)*4.5*R,t=.5+.5*sg(Math.sin(q),.5);return[x,.05+(under(x,z)-.1)*t+.08*noise(x*20,z*20)*Math.sin(t*PI),z]},cloth,56,18,{inches:[26,5]});
  b.surface((u,v)=>{const x=2.5+u*6.2;return[x,1.0+v*.16,3.27+.04*Math.sin(v*PI)]},hard,10,2)&&P(b.into.children[b.into.children.length-1],'#4a4d52')});

 const floor=()=>{ // cartons dropped against the front
  const carton=(W,H,L,at,rot,reg,flaps)=>b.group(at,rot,()=>{const k='#c59b6c',o='#eceae4';for(const[x,z,a,q]of[[0,L/2,0,W],[0,-L/2,180,W],[W/2,0,90,L],[-W/2,0,-90,L]])b.group([x,H/2,z],[0,a,0],()=>{P(b.box(q,H,.06,[0,0,0],soft),k);U(b.plane(q,H,[0,0,.04],print),...reg)});P(b.box(W,.08,L,[0,.05,0],soft),k);
   for(const[x,z,a,q,t,len]of flaps)b.group([x*W/2,H,z*L/2],[0,a,0],()=>b.group([0,0,0],[t,0,0],()=>{P(b.box(q,len,.06,[0,len/2,0],soft),k);P(b.box(q,len,.02,[0,len/2,.045],soft),o)}))});
  carton(5,3.6,3.6,[-2.4,.02,10.2],[0,16,0],[1660,1560,388,480],[[0,-1,180,5,4,4.2],[0,1,0,4.9,-66,2.4],[1,0,90,3.5,42,2],[-1,0,-90,3.5,60,1.9]]);
  carton(5.2,5.4,3.4,[6.7,.02,10],[0,-12,0],[1240,1560,400,480],[[-1,0,-90,3.3,16,3.3],[0,1,0,5,34,1.7],[1,0,90,3.3,28,2.4]]);
  zipbag(4.9,6.8,1.8,6,[6.8,6.2,9.9],[-4,-52,-8],{foot:.6,droop:.7,curl:.7});
  // blue and white plastic pack propped on the front edge
  b.group([-8,2.3,9.0],[-16,14,5],()=>{for(const s of[-1,1])U(b.surface((u,v)=>{const a=(u*2-1)*s,c=v*2-1,e=Math.max(0,(1-a**6)*(1-c**6));return[a*1.8*(1-.04*c*c),c*2.2,s*(.5*Math.sqrt(e)*(1+.5*noise(u*40+s*9,v*40))+.05*noise(u*150,v*130)*e)]},print,14,16),1744,1040,304,400)});
  const r=rng(8);for(let i=0;i<9;i++)P(b.bar([6.8+r(-.9,.9),4.2,10+r(-.4,.4)],[6.9+r(-.8,.8),r(5.6,7.2),9.9+r(-.4,.4)],.07,hard,{seg:6}),i%3?'#e9ecec':'#bfc6c9')};
 const s=Math.min(w/24,h/36.8,d/21);b.group([0,0,0],[0,180,0],q=>{q.scale.setScalar(s);b.group([0,0,-3],null,()=>{cart();top();mid();low();floor()})});return b.g}
