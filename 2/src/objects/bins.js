// Six stacked pull-out drawers (tinted tubs in milky frames), a clear flip-top tote, then a mint bin of notebooks and painted canvases.
// The labelled drawer fronts face -x and the long milky sides face -z/+z, which is how the stack really stands in the room.
// Built at its measured size (about 24 x 73 x 18 in) and scaled evenly at the end to fit the box it is given.
export default function(kit,{w,h,d}){const{builder,M,mat,drawTex,pixelTex,noise,rng,THREE,toCreasedNormals,inchUV}=kit,b=builder(),R=rng(41);
 // clear film: faint body, bright creases where it is crumpled
 const crinkle=()=>drawTex(256,256,(c,W,H)=>{const r=rng(63);c.fillStyle='rgba(226,236,242,.3)';c.fillRect(0,0,W,H);c.lineCap='round';for(let k=0;k<70;k++){const x=r(0,W),y=r(0,H),a=r(0,6.28),l=r(14,60),q=r(-14,14);c.lineWidth=r(1,k%6?2.5:7);c.strokeStyle='rgba(255,255,255,'+r(.25,.85)+')';c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+Math.cos(a)*l*.5+q,y+Math.sin(a)*l*.5-q,x+Math.cos(a)*l,y+Math.sin(a)*l);c.stroke()}for(let k=0;k<16;k++){c.fillStyle='rgba(150,165,178,'+r(.1,.3)+')';c.beginPath();const x=r(0,W),y=r(0,H);c.moveTo(x,y);c.lineTo(x+r(-40,40),y+r(-40,40));c.lineTo(x+r(-40,40),y+r(-40,40));c.fill()}});
 // ---- materials
 const stuff=mat({vertexColors:true,roughness:.55}),cream=M.plastic('#f6fafb',.32),mint=M.plastic('#bdf291',.36),ochre=M.plastic('#9c7a2c',.5),cloth=mat({color:'#1b1b21',roughness:.86,bumpMap:kit.TEX.weave(),bumpScale:1.2,side:THREE.DoubleSide}),
  tint=c=>mat({color:c,transparent:true,opacity:.56,roughness:.16,side:THREE.DoubleSide,depthWrite:false}),purple=tint('#5626ac'),orange=tint('#ffa200'),green=tint('#3f8414'),
  bag=mat({color:'#e6eef2',transparent:true,opacity:.44,roughness:.06,side:THREE.DoubleSide,depthWrite:false}),film=mat({transparent:true,roughness:.08,side:THREE.DoubleSide,depthWrite:false,map:crinkle()}),
  milk=mat({vertexColors:true,transparent:true,opacity:.93,roughness:.45,side:THREE.BackSide,depthWrite:false}),
  clear=mat({color:'#c3d0d3',transparent:true,opacity:.27,roughness:.3,side:THREE.FrontSide,depthWrite:false}),
  rib=mat({color:'#eef4f6',transparent:true,opacity:.74,roughness:.25,side:THREE.FrontSide,depthWrite:false});
 // everything small shares one material; its colour is stored per corner
 const tmp=new THREE.Color(),ink=(e,c)=>{tmp.set(c);const n=e.geometry.attributes.position.count,a=new Float32Array(n*3);for(let i=0;i<n;i++)a.set([tmp.r,tmp.g,tmp.b],i*3);e.geometry.setAttribute('color',new THREE.BufferAttribute(a,3));return e};
 const box=(W,H,D,at,c,rot,r=.06)=>ink(Math.max(W,H,D)<2.3||Math.min(W,H,D)<.2?b.box(W,H,D,at,stuff,rot):b.rbox(W,H,D,r,at,stuff,rot,1),c),cyl=(r,H,at,c,rot,o)=>ink(b.cyl(r,H,at,stuff,rot,{seg:20,...o}),c),tube=(p,r,c,o)=>ink(b.tube(p,r,stuff,{sides:6,...o}),c);
 // ---- rounded-rectangle loft: rings of [y, size x, size z, corner radius, shift x]
 const loft=(rings,m,{n=6,at,rot,floor=true,top=false}={})=>{const P=rings.map(([y,W,D,r,s=0])=>{const o=[];for(let q=0;q<4;q++){const X=(q===0||q===3?1:-1)*(W/2-r),Z=(q<2?1:-1)*(D/2-r);for(let i=0;i<=n;i++){const a=(q+i/n)*Math.PI/2;o.push([X+Math.cos(a)*r+s,y,Z+Math.sin(a)*r])}}return o}),v=[],N=P[0].length;
  const cap=(p,up)=>{const c=[0,1,2].map(k=>p.reduce((a,q)=>a+q[k],0)/N);for(let i=0;i<N;i++){const j=(i+1)%N;up?v.push(...c,...p[j],...p[i]):v.push(...c,...p[i],...p[j])}};
  if(floor)cap(P[0],false);for(let k=0;k+1<P.length;k++)for(let i=0;i<N;i++){const j=(i+1)%N,p=P[k],q=P[k+1];v.push(...p[i],...q[i],...p[j],...q[i],...q[j],...p[j])}if(top)cap(P.at(-1),true);
  let g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));g.computeVertexNormals();g=inchUV(toCreasedNormals(g,.6));return b.add(g,m,at,rot)};
 // crumpled lump
 const lump=(s,at,m,c,amp=.22,rot,f=46,seg=16)=>{const g=new THREE.SphereGeometry(1,seg,Math.round(seg*.7)),p=g.attributes.position,k=R(0,200);for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),q=1+amp*(noise(k+(x+y*.7)*f,k+(z-y*.6)*f)*1.6+Math.abs(noise(k+x*f*3,k+(z+y)*f*3)));p.setXYZ(i,x*q*s[0],y*q*s[1],z*q*s[2])}g.computeVertexNormals();const e=b.add(inchUV(g),m,at,rot);return c?ink(e,c):e};

 // ---- drawers
 const U=7.7,FX=-8.7,BX=10.3,HZ=7.7,FD=BX-FX,MX=(BX+FX)/2,hand=(c,x,y,W,s,r)=>{c.beginPath();let X=x;c.moveTo(X,y);while(X<x+W){const q=r(5,11)*s;c.bezierCurveTo(X+q*.2,y-r(8,18)*s,X+q*.7,y+r(-2,8)*s,X+q,y-r(0,6)*s);X+=q;if(r()<.14){X+=9*s;c.moveTo(X,y)}}c.stroke()};
 // one sheet holds all six labels
 const labels=M.picture(drawTex(768,512,(c,W,H)=>{const r=rng(9);c.fillStyle='#f4f7f5';c.fillRect(0,0,W,H);for(let i=0;i<6;i++){const X=i%3*256,Y=(i/3|0)*256;c.fillStyle='rgba(120,135,150,.10)';c.fillRect(X,Y+118,256,3);c.fillRect(X+126,Y,3,256);c.strokeStyle=['#355a48','#2f7d4c','#3f6f57','#8a2f4c','#33538a','#333a44'][i];c.lineWidth=5;
   if(i===1||i===3)hand(c,X+50,Y+128,150,3.1,r);else for(let k=0;k<[2,0,3,0,3,4][i];k++){c.beginPath();c.moveTo(X+36,Y+80+k*44);c.lineTo(X+43,Y+80+k*44);c.stroke();hand(c,X+56,Y+86+k*44,r(110,160),1.5,r)}}}),.85);
 // [tint, pulled out, sideways, turn] from the floor up
 const DR=[[green,3.1,.1,1.2],[orange,1.5,-.1,-.8],[green,.15,.05,.5],[purple,.55,.15,-1],[orange,0,-.1,.6],[purple,0,.05,-.4]];
 const shells=[];
 DR.forEach(([m,out,sz,turn],i)=>b.group([0,i*U,sz],[0,turn,0],()=>{const y0=.36,H=U-1.12,f=FX-.12-out,L=FD-.5,c=f+L/2;
  // opaque parts of the frame: base rails, front posts, rolled top with round corners
  for(const s of[-1,1]){b.rbox(FD-.4,.32,.5,.12,[MX,.17,s*(HZ-.3)],cream,null,2);b.rbox(.42,H+.34,.3,.12,[FX+.2,y0+H/2-.02,s*(HZ-.14)],cream,null,2)}
  b.rbox(.4,.34,HZ*2-.3,.14,[FX+.15,.18,0],cream,null,2);b.rbox(.4,.32,HZ*2-1,.1,[BX-.35,.17,0],cream,null,2);
  const top=U-.76;loft([[top,FD+.1,HZ*2-.1,1.2],[top+.1,FD+.5,HZ*2+.2,1.4],[top+.46,FD+.56,HZ*2+.28,1.45],[top+.66,FD+.4,HZ*2+.1,1.4],[top+.7,FD+.1,HZ*2-.2,1.25],[top+.56,FD-.5,HZ*2-.8,1.1]],cream,{at:[MX-.1,0,0],top:true,n:7});
  // label hung from the lip with tape
  const LW=[4.3,4.4,4.2,4.5,4.4,4.3][i],lh=[5,5.1,4.8,5.4,5.2,5.2][i],lz=[.7,.4,.6,.3,.1,.3][i],k=i;const l=b.plane(LW,lh,[f-.05,y0+H-.35-lh/2,lz],labels,[0,-90,0]);{const u=l.geometry.attributes.uv,q=[4,5,3,2,1,0][k];for(let j=0;j<4;j++)u.setXY(j,(q%3+u.getX(j))/3,1-((q/3|0)+1-u.getY(j))/2)}
  b.plane(LW*.8,.75,[f-.08,y0+H-.35-lh+.1,lz],bag,[0,-90,0]);
  shells.push([i,m,out,sz,turn,y0,H,f,L,c])}));
 // ---- what is in them. g(i, fn): origin at the inside front of drawer i, +x goes in.
 // things are modelled for a lower drawer, then enlarged; the big filler behind them only grows upward
 const KY=1.17,inside=(i,fn)=>{const[,out,sz,turn]=DR[i];b.group([0,i*U,sz],[0,turn,0],()=>b.group([FX-.12-out+.5,.62,0],null,g=>{fn();for(const e of g.children){const p=e.position;p.y*=KY;if(p.x>10)e.scale.y*=KY;else{p.x*=KY;if(p.lengthSq()>.01)e.scale.multiplyScalar(KY);else e.scale.set(KY,KY,1.04)}}}))};
 const coil=(x,y,z,r,c,n=9,t=.09)=>{for(let k=0;k<n;k++){const a=R(0,6),q=r*R(.6,1.05),X=x+R(-.3,.3),Z=z+R(-.4,.4),Y=y+k*.16,e=R(-.35,.35),pts=[];for(let j=0;j<9;j++){const A=a+j/9*6.283;pts.push([X+Math.sin(A)*q*.55+e*Math.cos(A),Y+Math.sin(A+k)*.35+Math.cos(A)*q*.55,Z+Math.cos(A+.5)*q])}tube(pts,t,c,{closed:true,seg:28,sides:5})}};
 inside(5,()=>{ // tape rolls, white cards, sleeve
  ink(b.add(new THREE.TorusGeometry(1.15,.38,10,28),stuff,[1.3,1.6,-4.3],[0,75,0]),'#e9dfe4');cyl(.75,.5,[1.3,1.6,-4.3],'#c7314c',[0,0,82]);cyl(.45,.62,[1.28,1.6,-4.3],'#f3f1f3',[0,0,82]);lump([1.3,1.1,1.6],[2.2,1.1,-4],bag,null,.3);
  box(.12,3.1,4.2,[1.1,1.7,-1.6],'#f3f1f6',[4,0,12]);box(.1,2.7,3.4,[2,1.5,-.5],'#dcd8ea',[-5,10,14]);box(3.5,1.6,2.4,[3.4,.9,3],'#2a2933');box(.5,1.7,1.7,[1.2,1.3,3.4],'#e9eef6',[8,10,6]);cyl(.22,.1,[.9,1.4,3.2],'#23232c',[0,0,90]);
  box(13,3,12.6,[11.2,1.6,0],'#c9ccda',null,1.3);lump([1.4,1.7,1.5],[2.1,2.2,5.3],bag,null,.35);box(.1,2.4,1.9,[1.6,2.1,5.2],'#b7add8',[25,10,10])});
 inside(4,()=>{ // craft box: yellow ball, brown jars, orange carton with a red dot, glue bottle
  ink(b.ball(1.02,[1.15,1.02,-5],stuff),'#ffe23c');cyl(.95,2.9,[1.8,1.5,-2.9],'#7a3c1c');cyl(.98,.5,[1.8,3.1,-2.9],'#3d2413');cyl(.62,2.2,[1.1,1.1,-1.4],'#8f4f1d');box(1.6,2.1,1.5,[2.6,2.3,-4.2],'#4c5a24',[10,20,5]);
  box(1.4,2.7,1.9,[1.5,1.4,.2],'#e07a18',[0,-6,0]);box(1.3,3.2,1.75,[1.5,1.65,3.2],'#ef8a16',[0,4,2]);cyl(.42,.06,[.82,2.5,3.2],'#d5271c',[0,0,90]);box(.05,.9,1.2,[.82,1.3,3.2],'#ffc23a',[0,4,2]);cyl(.62,2.7,[1.3,1.4,4.75],'#fff07c');cyl(.28,.7,[1.3,3.05,4.75],'#f6a31c',null,{r2:.14});box(1.1,3.6,1.3,[2.3,1.85,5.6],'#c9431d',[0,10,0]);box(2,1,2.2,[2.4,3,1.3],'#d1661b',[0,22,10]);
  for(let k=0;k<7;k++)tube([[2.2+R(0,1),.3,-3.8+k*.4],[2.6,2,-3.6+k*.36+R(-.3,.3)],[2+R(0,.8),3.9+R(-.6,.3),-3.5+k*.4]],.11,['#e6c22b','#44772e','#c43c24','#59371d'][k%4],{seg:8,sides:5});
  box(12.6,1.6,12.6,[11.4,.9,0],'#efc88a',null,1.3);ink(b.ball(1.3,[7,1.4,2],stuff),'#f5e7b8');ink(b.ball(1.1,[10,1.2,3.6],stuff),'#f2d9a0');ink(b.ball(1.2,[13,1.4,1.2],stuff),'#f5e7b8')});
 inside(3,()=>{ // curly white cable, folded paper, pale box
  coil(1.5,1.5,4.2,1.7,'#f3f1f8',11);coil(1.8,1.2,2.2,1.1,'#dcd6ee',5);box(1.5,1.1,3.4,[1.5,.6,-3.6],'#dcd4ee',[0,8,3]);box(.1,2.2,3.2,[1.2,2,-1.6],'#ebe6f5',[18,6,20]);box(.1,1.9,2.6,[1.7,2.6,-3.9],'#b7aed6',[-20,14,30]);box(.1,2.6,1.8,[1.9,2.9,2.7],'#d8d0ee',[38,0,8]);
  lump([1.5,1.3,1.6],[2.1,1.4,-.2],stuff,'#cfc6e8',.35);box(12.6,3,12.6,[11.4,1.6,0],'#b5b2c8',null,1.3);lump([1.3,1,1.4],[4.2,2.7,-4],bag,null,.3)});
 inside(2,()=>{ // olive, yellow things half hidden
  box(2.6,1.5,4.6,[2.1,.85,-3.6],'#8c9a39',[0,6,0]);box(2.2,.5,3.6,[1.9,1.95,-3.4],'#d9d3a0',[0,-9,0]);for(let k=0;k<9;k++)box(R(.4,1.1),R(.5,1.4),R(.5,1.5),[R(.6,1.2),R(.6,2.6),R(-5.5,5.5)],['#e3d678','#f0eecb','#6f7f2c','#b98f35'][k%4],[R(-35,35),R(-20,20),R(-35,35)]);lump([1.3,1.2,2.2],[1.4,1.1,-1.2],stuff,'#c6b63a',.3);box(1.6,3.1,2.8,[1.8,1.7,3.2],'#5c6b2c',[0,-8,4]);box(.8,1.5,2,[.9,.9,5.2],'#a8b554',[0,10,0]);box(1,.4,3.5,[1.2,3.1,-3],'#d6cf86',[0,-12,8]);cyl(.5,2.4,[1,.9,1.2],'#d4b640',[80,0,15]);box(13,3.4,12.6,[11.2,1.8,0],'#a5ab96',null,1.3)});
 const zip=u=>[.1-.9*Math.sin(u*3.1)-.3*Math.sin(u*9)-.14*Math.sin(u*23),5.08+.2*Math.sin(u*7+1)+.1*Math.sin(u*19),-6.6+13.4*u];
 inside(1,()=>{ // zip bag poking out over the lip
  for(let k=0;k<9;k++)lump([R(.7,1.1),R(.8,1.2),R(.8,1.3)],[R(1.2,2),R(1,3),-5.2+k*1.3],stuff,['#f0a23a','#f7cf8a','#d9691c','#f3e2bd','#b9541a'][k%5],.34,null,60,12);for(let k=0;k<14;k++)box(R(.4,1.2),R(.7,1.6),R(.6,1.5),[R(.6,1.1),R(.7,3.3),R(-5.8,5.8)],['#fff0c8','#c7481e','#f2b64c','#7c4a1c','#ffd77a'][k%5],[R(-40,40),R(-20,20),R(-40,40)]);box(12.6,3.3,12.4,[11.4,1.75,0],'#d9b27c',null,1.3);
  for(let k=0;k<16;k++){const z=R(-5.6,5.4);box(R(.5,1.1),R(.2,.5),R(.4,1.3),[R(.6,2.6),R(3.8,4.5),z],['#6d3d8c','#ece7ee','#c94b57','#8a8f9c','#33323c','#e9d6a6'][k%6],[R(-25,25),R(0,90),R(-25,25)])}
  tube(Array.from({length:26},(_,k)=>zip(k/25)),.12,'#ff3014',{seg:78});tube(Array.from({length:26},(_,k)=>{const p=zip(k/25);return[p[0]+.26,p[1]-.02,p[2]]}),.07,'#ff5a38',{seg:78});});
 inside(0,()=>{ // open bottom drawer full of white and blue packets
  for(let k=0;k<15;k++){const z=-5.8+k*.83;box(R(1,1.7),R(1,2.1),R(.5,1),[R(.9,2.4),R(3,4),z],['#f2f3f2','#4c9fd0','#dfe6ea','#f5f2e8','#2d6fa8'][k%5],[R(-30,30),R(-40,40),R(-25,25)])}
  for(let k=0;k<6;k++)lump([.9,.6,1],[R(.8,2.4),R(3.8,4.4),-5+k*2],k%2?bag:stuff,k%2?null:'#f4f5f4',.3,null,9,14);box(14.5,3.2,12.6,[10.2,1.7,0],'#cfd5d8',null,1.3);for(let k=0;k<22;k++)box(R(.5,1.5),R(.8,2.2),R(.8,2),[R(.7,2),R(.8,2.9),R(-5.4,5.4)],['#f0f1ee','#d7dfc9','#79b2cf','#f7efc8','#b9c2b0'][k%5],[R(-35,35),R(-30,30),R(-35,35)])});
 // tinted tubs, then milky walls (drawn after their contents)
 for(const[i,m,out,sz,turn,y0,H,f,L,c]of shells)b.group([0,i*U,sz],[0,turn,0],()=>loft([[y0-.06,L-.8,HZ*2-1.5,.8],[y0+.1,L-.35,HZ*2-.95,1],[y0+H*.78,L,HZ*2-.62,1.05],[y0+H*.79,L+.34,HZ*2-.16,1.15],[y0+H-.1,L+.42,HZ*2-.1,1.2],[y0+H,L+.3,HZ*2-.2,1.15],[y0+H-.02,L-.1,HZ*2-.62,1],[y0+H*.79,L-.12,HZ*2-.7,1]],m,{at:[c,0,0]}));
 const HUE=[['#dfe6df','#b4c6a0'],['#ebe1d6','#d99a5a'],['#dfe4dc','#a9b98a'],['#dddeea','#a79fcb'],['#efe3d4','#f0b25e'],['#dcdeea','#a59fc6']].map(a=>a.map(c=>new THREE.Color(c)));
 DR.forEach(([,,sz,turn],i)=>b.group([0,i*U,sz],[0,turn,0],()=>{const e=b.surface((u,v)=>{const r=1.2,Z=HZ-.06,A=FD-r-.3,B=2*(Z-r),C=r*Math.PI/2,T=2*A+2*C+B;let s=u*T,x,z;const t=(1-v)*.16; // around the back, rounded corners
   if(s<A){x=FX+.3+s;z=-Z}else if((s-=A)<C){const a=s/r;x=BX-r+Math.sin(a)*r;z=-Z+r-Math.cos(a)*r}else if((s-=C)<B){x=BX;z=-Z+r+s}else if((s-=B)<C){const a=s/r;x=BX-r+Math.cos(a)*r;z=Z-r+Math.sin(a)*r}else{s-=C;x=BX-r-s;z=Z}
   return[x-(x>BX-r?t:0),.3+v*(U-1.02),z-Math.sign(z)*Math.min(t,Math.abs(z))]},milk,60,8),p=e.geometry.attributes.position,a=new Float32Array(p.count*3),q=new THREE.Color();
  for(let k=0;k<p.count;k++){const x=p.getX(k),y=p.getY(k),z=p.getZ(k),n=noise(x*5+i*37+z*3,y*7+z*2),low=1-y/U,f=Math.max(0,1-(x-FX)/5);q.copy(HUE[i][0]).lerp(HUE[i][1],Math.max(0,Math.min(.85,.16+n*.5*(.4+low)+.4*f*f+.12*low)));q.multiplyScalar(.94+.1*noise(x*9,y*9+i*20));a.set([q.r,q.g,q.b],k*3)}
  e.geometry.setAttribute('color',new THREE.BufferAttribute(a,3))}));

 // the bag itself is outside the drawer front, so it is drawn after the tub
 inside(1,()=>{
  b.surface((u,v)=>{const z=zip(u),q=v*3.6;return[z[0]+q+.1*noise(u*90,v*60),z[1]-.1-q*.28+.34*noise(u*70+20,v*50)*Math.min(1,v*5),z[2]]},film,60,14,{inches:[2,.6]});
  // the loose plastic below the zip hangs over the lip, and its corner sticks out crumpled at the +z end
  b.surface((u,v)=>{const z=zip(u),q=Math.sin(v*1.9);return[z[0]-.12-.5*q-.16*Math.abs(noise(u*110,v*70+9))*v,z[1]-.05-v*(1+.5*noise(u*60+40,3)),z[2]+.15*noise(u*80,v*60)]},film,60,10,{inches:[2,.4]});
  for(const[ox,oy,oz,k]of[[0,0,0,1],[-.5,-.35,.25,.8],[.5,.25,-.7,.85]])b.surface((u,v)=>{const a=u*6.283,r=1.5*k*(1-.6*v)*(1+.34*noise(u*130+9+ox*40,v*70)+.14*noise(u*260,v*150+ox*9));return[-.15+ox+Math.cos(a)*r*.8-v*.5,4.35+oy+v*1.35*k+.3*noise(u*90+ox*50,v*80)+.22*Math.sin(a),5.6+oz+Math.sin(a)*r*.95+v*.45]},film,40,12,{inches:[1,.5]});
  tube([[-.4,5.1,3.9],[-1.05,4.9,4.8],[-1.3,4.75,5.7],[-1,4.7,6.6]],.15,'#d92f36',{seg:14})});

 // ---- clear flip-top tote
 const TY=6*U-.06,TH=13.4,TX=.35,HT=73.6;let packed;b.group([TX,TY,0],[0,-.8,0],()=>{const rw=22.8,rd=16.6,bw=19.4,bd=13.8,at=t=>[bw+(rw-1-bw)*t,bd+(rd-1-bd)*t];
  // Frosted walls blur what is behind them, so the things leaning on each side are painted soft on a sheet just inside it.
  const soft=(c,X,Y,W,H,k,f)=>{let a=document.createElement('canvas');a.width=W;a.height=H;f(a.getContext('2d'));const st=[];for(let s=1;s<k;s*=2)st.push(s*2);let q=a;for(const s of[...st,...st.slice(0,-1).reverse(),1]){const n=document.createElement('canvas');n.width=W/s;n.height=H/s;const x=n.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(q,0,0,n.width,n.height);q=n}c.drawImage(q,X,Y)};
  const poly=(x,c,...p)=>{x.fillStyle=c;x.beginPath();p.forEach((q,i)=>i?x.lineTo(...q):x.moveTo(...q));x.fill()},blob=(x,c,X,Y,a,b,t=0)=>{x.fillStyle=c;x.beginPath();x.ellipse(X,Y,a,b,t,0,7);x.fill()};
  const stuffing=drawTex(1024,1152,c=>{const r=rng(17),heap=(x,W,top)=>{poly(x,'#23272c',[-40,430],[-40,top+90],...Array.from({length:9},(_,k)=>[W*k/8,top+r(-26,34)]),[W+40,top+60],[W+40,430])},bits=(x,n,x0,x1,y0,y1,s,cs)=>{for(let k=0;k<n;k++){const X=r(x0,x1),Y=r(y0,y1),a=r(0,3),l=r(.5,1)*s,w=l*r(.25,.7),C=Math.cos(a),S=Math.sin(a);poly(x,cs[k%cs.length],[X-C*l-S*w,Y-S*l+C*w],[X+C*l-S*w,Y+S*l+C*w],[X+C*l+S*w,Y+S*l-C*w],[X-C*l+S*w,Y-S*l-C*w])}};
   // side seen in the photos
   soft(c,0,0,1024,384,32,x=>{heap(x,1024,165);blob(x,'#15181c',215,200,130,105);blob(x,'#1c2025',690,190,170,130);blob(x,'#14161a',470,230,150,120);blob(x,'#565b62',60,300,90,90)});
   soft(c,0,0,1024,384,8,x=>{x.lineCap='round';x.strokeStyle='#cfd5da';for(const[a,b,d,e,w]of[[345,130,385,190,26],[375,185,450,215,30],[340,215,400,235,24],[240,255,330,300,24],[225,290,300,320,22]]){x.lineWidth=w;x.beginPath();x.moveTo(a,b);x.quadraticCurveTo(a+10,e,d,e);x.stroke()}poly(x,'#6d5753',[755,128],[925,118],[975,170],[962,310],[720,250]);poly(x,'#17191e',[110,318],[330,312],[334,392],[104,392]);poly(x,'#2b2f36',[440,330],[560,300],[590,392],[430,392]);blob(x,'#8a5349',740,345,75,36);blob(x,'#94604f',900,352,70,30)});
   soft(c,0,0,1024,384,4,x=>{poly(x,'#e9ebe6',[575,72],[612,70],[765,118],[745,158],[600,130],[590,160],[562,150]);poly(x,'#eceee9',[562,180],[700,200],[692,252],[556,232]);poly(x,'#fbfbf6',[640,236],[752,240],[948,300],[936,346],[800,322],[756,330],[636,322]);blob(x,'#f6f6f0',955,316,20,17);blob(x,'#5c5552',955,316,9,7);bits(x,34,560,960,335,378,17,['#f4f4ee','#e3e5e2','#b8796a','#f1f1ea']);bits(x,10,20,110,290,375,26,['#eeeee6','#dfe2e0'])});
   // opposite side, against the wall: cables, grey parts, white offcuts
   soft(c,0,384,1024,384,32,x=>{heap(x,1024,180);blob(x,'#2a2e35',650,230,200,120);blob(x,'#7a8086',250,250,140,90)});
   soft(c,0,384,1024,384,8,x=>{x.lineWidth=13;for(let k=0;k<6;k++){x.strokeStyle=k%2?'#d9dde0':'#15171b';x.beginPath();x.ellipse(640+k*8,240,130-k*13,74-k*7,.2,0,7);x.stroke()}poly(x,'#8f9499',[90,170],[300,140],[330,290],[110,320]);poly(x,'#d7dad8',[330,210],[470,180],[490,330],[350,340]);blob(x,'#7c4f46',880,320,90,45)});
   soft(c,0,384,1024,384,4,x=>{bits(x,40,60,990,320,378,24,['#f1f1eb','#dfe2e2','#5d636a','#efeee4'])});
   // label end: tilted blue card over white printed parts
   soft(c,0,768,512,384,32,x=>{heap(x,512,190);blob(x,'#d9dedd',250,330,260,110)});
   soft(c,0,768,512,384,8,x=>{poly(x,'#7b6a68',[20,150],[110,130],[120,290],[30,310]);poly(x,'#19b6da',[150,160],[430,108],[452,215],[170,262]);blob(x,'#f2f4f0',330,120,30,24);bits(x,16,20,490,240,375,52,['#f7f7f1','#e6eae9','#fbfbf6','#c9cfd1'])});
   soft(c,0,768,512,384,4,x=>{bits(x,16,20,490,290,375,30,['#ffffff','#eff0ea','#9aa1a6'])});
   // far end
   soft(c,512,768,512,384,32,x=>{heap(x,512,170);blob(x,'#25292f',170,230,130,110);blob(x,'#8b9095',380,280,110,80)});
   soft(c,512,768,512,384,8,x=>{poly(x,'#e8eae5',[250,170],[400,150],[410,240],[262,262]);bits(x,14,20,490,300,375,34,['#efefe8','#34393f','#d8dcdc'])})});
  // sheets follow the sloping walls; only their outer face shows
  packed=mat({map:stuffing,transparent:true,roughness:.8,depthWrite:false});const CH=10.6,wall=(y,q)=>{const t=.04+.96*(y-.5)/(TH-2.4);return at(t)[q]/2},sheet=(u0,v0,uw,f)=>{const e=b.surface(f,packed,10,6),q=e.geometry.attributes.uv;for(let i=0;i<q.count;i++)q.setXY(i,u0+q.getX(i)*uw,v0+q.getY(i)/3)};
  const X0=y=>wall(y,0)-1.5,Z0=y=>wall(y,1)-.38,lift=v=>.3+v*CH;
  sheet(0,2/3,1,(u,v)=>{const y=lift(v);return[X0(y)*(1-2*u),y,-Z0(y)]});sheet(0,1/3,1,(u,v)=>{const y=lift(v);return[-X0(y)*(1-2*u),y,Z0(y)]});
  sheet(0,0,.5,(u,v)=>{const y=lift(v);return[-X0(y),y,-Z0(y)*(1-2*u)]});sheet(.5,0,.5,(u,v)=>{const y=lift(v);return[X0(y),y,Z0(y)*(1-2*u)]});
  // white printed gears and offcuts heaped at the label end
  const gear=(x,y,z,r,c,rot)=>b.group([x,y,z],rot,()=>{cyl(r,.34,[0,0,0],c);cyl(r*.28,.5,[0,0,0],'#c9c6b8',null,{seg:12});for(let k=0;k<16;k++){const a=k/16*6.283;box(.24,.32,.2,[Math.cos(a)*(r+.07),0,Math.sin(a)*(r+.07)],c,[0,-a*57.3,0],.02)}});
  gear(-8.7,2.9,-2.5,1.05,'#f1efdf',[10,0,78]);gear(-8.9,1.1,-1.8,1,'#f4f3ea',[-8,0,72]);gear(-8.5,3.2,1.9,.95,'#efeeda',[14,0,70]);gear(-8.8,1.2,.5,.8,'#f7f6ee',[0,0,80]);gear(-8.4,1.5,-4.4,.9,'#f4f2e6',[25,0,60]);
  for(let k=0;k<12;k++)box(R(.5,1.7),R(.3,.8),R(.4,1),[R(-8.9,-8.3),R(.6,2.6),R(-5.6,5.6)],k%5?'#f2f2ec':'#dfe3e4',[R(-60,60),R(0,90),R(-60,60)],.1);
  for(const[y,z,q]of[[1.2,2.6,.8],[2.5,3.4,.65],[1.1,4.3,.75],[2.5,-.4,.6]])ink(b.add(new THREE.SphereGeometry(q,16,12),stuff,[-8.5,y,z]),'#f3f1e6');
  // body
  loft([[.02,bw-.6,bd-.6,1],[.12,bw-.1,bd-.1,1.2],[.5,...at(.04),1.3],[TH-1.9,...at(1),1.5]],clear,{n:7});loft([[.12,bw-.4,bd-.4,1.2],[.34,bw+.06,bd+.06,1.25],[.62,bw+.16,bd+.16,1.3],[.7,bw,bd,1.2]],rib,{floor:false});
  // stiffening ribs: white lines on all four sides, following the taper
  for(const s of[-1,1]){for(let k=0;k<6;k++){const x=(k-2.5)*3.3,q=(k+(s>0))%2?.045:.1;b.bar([x*.965,.6,s*(bd/2+.1)],[x*1.08,TH-1.8,s*(at(1)[1]/2+.03)],q,cream,{seg:6})}
   for(const z of[-4,0,4])b.bar([s*(bw/2+.1),.6,z*.95],[s*(at(1)[0]/2+.03),TH-1.8,z*1.1],.07,cream,{seg:6});}
  // two-step rim
  const y=TH-1.9,f=rib;loft([[y-.1,...at(1),1.5],[y,rw-.45,rd-.45,1.55],[y+.75,rw-.3,rd-.3,1.6],[y+.8,rw+.05,rd+.05,1.7],[y+1.6,rw+.15,rd+.15,1.75],[y+1.72,rw-.1,rd-.1,1.65],[y+1.7,rw-.7,rd-.7,1.4],[y+.9,rw-.9,rd-.9,1.3]],rib,{floor:false,n:7});
  // lugs under the corners and the fluted grip on each end
  for(const s of[-1,1])for(const z of[-1,1]){for(const q of[0,.42])b.rbox(.35,1.25,.2,.06,[s*(rw/2-.22),y-.45,z*(rd/2-1.7-q)],cream,null,1);b.rbox(.2,1.2,.3,.06,[s*(rw/2-1.2),y-.4,z*(rd/2-.2)],f,null,1)}
  for(const s of[-1,1]){const sh=[];for(let k=0;k<=16;k++){const t=k/8-1;sh.push([t*3.2,-1.05*Math.sqrt(1-t*t*.98)])}sh.push([3.2,.75],[-3.2,.75]);b.extrude(sh,.4,[s*(rw/2+.18),y+.85,0],f,[0,90,0],{bevel:.08});for(let k=0;k<12;k++){const t=(k-5.5)/6.2,H=1.45*Math.sqrt(1-t*t*.8);b.rbox(.22,H,.2,.08,[s*(rw/2+.42),y+1.4-H/2,t*3],cream,null,1)}}
  // folding ochre lid: two flaps whose fingers mesh down the middle, knuckles showing through the rim on the long sides
  const ly=y+1.5;for(const s of[-1,1]){const p=[[-rw/2+.35,0],[rw/2-.35,0]],n=7,W=(rw-.7)/n;for(let k=0;k<n;k++){const x1=rw/2-.35-k*W,o=(k%2?1:-1)*s*.9;p.push([x1-.04,-s*(rd/2-.5+o)],[x1-W+.04,-s*(rd/2-.5+o)])}
   b.extrude(p,.26,[0,ly,s*(rd/2-.42)],ochre,[90,0,0],{bevel:.04});
   for(const x of[-9.6,-6.8,-4,.6,3.4,6.2,9.4]){b.rbox(1.35,.36,.85,.12,[x,ly+.2,s*(rd/2-.12)],ochre,null,2);b.bar([x-.95,ly+.1,s*(rd/2-.25)],[x+.95,ly+.1,s*(rd/2-.25)],.14,cream,{seg:8})}
   b.rbox(.7,.42,rd-2.6,.14,[s*(rw/2-.35),ly+.14,0],ochre,null,2);for(let k=-2;k<=2;k++)b.rbox(rw-3,.1,.22,.04,[0,ly+.18,s*(4+k*1.1)],ochre,null,1)}
 });

 // ---- mint bin
 const BY=TY+TH+.12,BH=5.7;b.group([.1,BY,-1.3],[0,-3,0],()=>{const W=15.2,D=11.8;
  loft([[0,W-2,D-2,1],[.14,W-1.55,D-1.55,1.15],[BH-.55,W-.7,D-.7,1.2],[BH-.5,W+.1,D+.1,1.35],[BH-.1,W+.2,D+.2,1.4],[BH,W,D,1.3],[BH-.06,W-.75,D-.75,1.1],[.35,W-1.8,D-1.8,1]],mint,{top:true,n:8});
  for(const s of[-1,1])for(const z of[-3.9,3.9])b.rbox(.5,1.35,.22,.09,[s*(W/2-.28),BH-1.1,z],mint,null,2);
  // painted canvases: one sheet of art, its border colours wrap down the edges
  const art=mat({color:'#c8c8cc',roughness:.85,map:(()=>{const mix=(a,c,t)=>a.map((v,k)=>v+(c[k]-v)*Math.max(0,Math.min(1,t))),P=[[[92,104,196],[60,92,200],[166,86,42],[214,150,90]],[[226,226,240],[58,132,206],[146,82,170],[240,240,238]],[[86,158,220],[62,130,206],[120,190,232],[96,170,224]],[[40,140,180],[42,168,140],[36,110,196],[120,200,210]],[[24,18,28],[44,24,40],[170,48,108],[16,14,20]],[[52,150,206],[30,110,180],[230,236,240],[70,170,214]],[[150,18,52],[206,44,104],[232,150,180],[96,10,40]],[[70,16,44],[104,22,58],[168,120,60],[44,10,34]]];
    const t=pixelTex(512,256,(x,y)=>{const i=(x>>7)+4*(y>>7),u=(x&127)/127,v=(y&127)/127,p=P[i],n1=noise(x*.7+i*31,y*.7),n2=noise(x*2+90,y*1.2+i*17),n3=noise(x*3+i*9,y*5);let c=mix(p[0],p[1],.5+n1*1.6);c=mix(c,p[2],(u*.9+v*.5-.75)*2.6+n1*2);c=mix(c,p[3],(n2-.18)*3.2);return c.map(v=>Math.max(0,Math.min(255,v*(1+n3*.35))))},{inches:1,color:true});return t})()});
  const canvas=(W,H,D,cell,at,rot,paper)=>{const e=b.rbox(W,H,D,.07,at,art,rot,2),p=e.geometry.attributes.position,u=e.geometry.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,(cell%4+.04+.92*(p.getX(i)/W+.5))/4,1-((cell>>2)+.04+.92*(p.getZ(i)/D+.5))/2);return e};
  // notebook: coloured covers, white page block, rounded spine
  const book=(W,T,D,cell,coiled)=>{canvas(W,.07,D,cell,[0,T/2,0]);canvas(W,.07,D,cell,[0,-T/2,0]);canvas(.1,T,D,cell,[-W/2+.05,0,0]);box(W-.1,T-.08,D-.1,[.04,0,0],'#fbf9f1',null,.02);for(let k=-1;k<2;k++)box(W-.08,.015,D-.08,[.04,k*T*.2,0],'#cfc9bb',null,.005);if(coiled)for(let k=0;k<24;k++)box(.09,T*.42,.06,[-W/2+.35+k*(W-.7)/23,T*.27,-D/2+.04],'#2a1d26',null,.01)};
  // leaning notebooks at the +x end, upper edges toward +x: white page edges, dark red and pink covers
  [[5.5,4.5,-.9,24,.5,6,8.6],[4.7,5.1,-1.1,29,.66,6,9],[3.9,5.7,-.7,30,.42,7,8.6],[2.9,6.15,-1,31,.72,5,8.8],[1.7,6.35,-.8,29,.3,7,8.4]].forEach(([x,y,z,a,T,c,D],k)=>b.group([x-.9,y-.1,z],[0,k*2-3,a],()=>book(7.2,T,D-1,c,k!==1)));
  box(12.6,3.6,9.4,[0,2.4,0],'#3a2a36',null,.2);
  // pile at the -x, +z corner: it lies on the rim, edges rising toward +z
  b.group([-3.3,6.25,2.3],[-5,10,2],()=>book(6.4,.6,6.2,7));b.group([-3.1,6.98,2.2],[-6,-4,4],()=>canvas(6.4,.6,6.2,3,[0,0,0]));b.group([-3.1,7.85,2],[-7,7,7],()=>book(6.9,.75,6.8,4));
  // soft black camera pouch wedged under the canvases, sloping down to the -x rim: boxy body, flap, piping, zip, pocket
  const pw=(v,e)=>Math.sign(v)*Math.abs(v)**e,pillow=(W,T,D,at,sag=.12,k=0,nu=44,nv=22)=>b.surface((u,v)=>{const a=-u*6.28318,q=(v-.5)*Math.PI,c=Math.abs(Math.cos(q))**.42,x=pw(Math.cos(a),.42)*c,z=pw(Math.sin(a),.42)*c,y=pw(Math.sin(q),.55),w=noise(x*26+k,z*30+k)*sag+noise(x*70+z*25+k,y*20)*sag*.5-sag*1.1*Math.max(0,1-Math.abs(x+.15+z*.12)*5)*(y>0?1:.3);return[at[0]+x*W/2*(1+w*.12),at[1]+y*T/2+w*T*.5,at[2]+z*D/2*(1+w*.12)]},cloth,nu,nv,{inches:[16,6]});
  b.group([-2.7,7.45,-3],[4,-5,21],()=>{pillow(6.7,2,4.6,[0,0,0],.16,5);pillow(4.6,.34,4.75,[.85,1.02,-.04],.2,40,36,14);pillow(4.5,1.3,.5,[.3,-.1,-2.4],.14,80,30,12);pillow(.42,1.3,3.6,[-3.4,-.15,0],.14,120,24,10);
   const loop=(y,W,D)=>Array.from({length:16},(_,i)=>{const a=i/16*6.283;return[pw(Math.cos(a),.42)*W/2,y+.08*Math.sin(a*3),pw(Math.sin(a),.42)*D/2]});b.tube(loop(.62,6.75,4.65),.06,cloth,{closed:true,sides:5,seg:90});b.tube(loop(-.66,6.65,4.55),.06,cloth,{closed:true,sides:5,seg:90});
   for(const z of[-1.3,1.3])b.surface((u,v)=>{const x=3.1-u*6.7;return[x,1.24+.1*Math.sin(u*9+z)-Math.max(0,u-.82)*5,z+(v-.5)*.7]},cloth,24,2);b.rbox(.7,.16,.95,.06,[-1.4,1.26,-1.3],cloth,null,2);b.rbox(.22,.4,.12,.05,[1.9,.5,-2.7],cream,null,1)});
  // the slanted stack of canvases
  b.group([-.6,8.75,1.1],[-5,-22,22],()=>{canvas(7.6,.66,7,3,[-.6,.1,.2],[0,5,0]);canvas(7.9,.72,7.2,2,[-.45,.83,.1],[0,-4,0]);canvas(7.5,.72,7,1,[.3,1.59,-.1],[0,3,0]);canvas(8,.76,7.4,0,[.4,2.37,0],[0,-2,0]);});
  // two webbing straps over the rim, ending in a belt lying on the lid
  const strap=(z,dz,end)=>{const p=[[-5.6,5.95,z-.3],[-7,6.06,z],[-7.85,5.85,z+.05],[-7.84,4.7,z+dz*.3],[-7.55,2.6,z+dz*.8],[-7.5,.8,z+dz],end].map(q=>new THREE.Vector3(...q)),c=new THREE.CatmullRomCurve3(p);b.surface((u,v)=>{const q=c.getPoint(u),s=(v-.5)*.8;return[q.x-.06*Math.sin(v*3.14),q.y,q.z+s*(1-.2*Math.sin(u*6))]},cloth,40,4)};
  strap(.1,.5,[-8.3,.22,.2]);strap(2.1,.1,[-8.2,.2,2.6]);
  b.tube([[-8.2,.3,-2.6],[-8.6,.34,-1],[-8.4,.36,.6],[-8.7,.28,2.4],[-8.5,.26,4.6],[-8.7,.2,7]],.27,cloth,{sides:8});b.rbox(1.5,.5,2.6,.2,[-8.5,.35,-2],cloth,[0,8,0]);b.rbox(.9,.16,6,.06,[-9.2,.2,4],cloth,[0,-5,0]);
  // torn black plastic flap against the bin
  {const s=[[0,0],[2.3,.1],[1.9,.8],[1.55,.75],[1.6,1.5],[1.2,1.3],[1.15,2.3],[.95,2.9],[.8,2],[.55,1.9],[.6,1.2],[.2,1],[.3,.5]];b.extrude(s,.05,[-7.45,.1,4.6],cloth,[0,-84,-14],{bevel:0}).scale.set(1.1,1.35,1)}
 });
 // see-through parts are drawn in order of their centre; give them all the same one so contents, tint and milk layer correctly
 {const g=new THREE.BufferGeometry(),q=[-12.8,0,-9.6],t=[12.8,73.6,9.6];g.setAttribute('position',new THREE.Float32BufferAttribute([...q,...t,...q],3));g.setAttribute('normal',new THREE.Float32BufferAttribute([0,1,0,0,1,0,0,1,0],3));const gc=g.clone();gc.setAttribute('color',new THREE.Float32BufferAttribute([1,1,1,1,1,1,1,1,1],3));for(const m of[bag,film,packed,purple,orange,green,milk,clear,rib])b.add(m===milk?gc:g,m)}
  // even scale: the real stack is taller than a 60 in box
 const out=new THREE.Group(),K=Math.min((h+.4)/HT,(w+.6)/24.4,(d+.8)/18.4);b.g.scale.setScalar(K);out.add(b.g);return out}
