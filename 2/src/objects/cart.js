// Black rolling cart: PC tower below; clip fan, headphones, cup, paper towel and crushed bottle on top.
// Proportions were solved from two photos: frame 13.7 x 20.8 x 30, tower 9 x 18 x 19 standing a few degrees askew.
export default function(kit,{w,h,d}){const{builder,M,mat,TEX,THREE,drawTex,rng,noise}=kit,b=builder(),PI=Math.PI,D2=THREE.DoubleSide;
 const blk=mat({color:'#141416',roughness:.38,metalness:.3,roughnessMap:TEX.smudge()}),
  pla=M.plastic('#121315',.5),deep=mat({color:'#050506',roughness:.9}),steel=M.metal('#b4b8bc',.3),
  wht=mat({color:'#eceae2',roughness:.36,side:D2}),ledge=pla,
  teal=mat({color:'#06557a',roughness:.7,side:D2,bumpMap:TEX.weave(),bumpScale:.8}),
  pad=mat({color:'#0c0d0f',side:D2,roughness:.5,bumpMap:TEX.pebble(),bumpScale:.35}),
  // light strip: uneven, with softly brighter spots where the diodes sit
  led=mat({color:'#000000',emissive:'#ffffff',emissiveIntensity:.5,roughness:.4,emissiveMap:drawTex(32,1024,(c,W,H)=>{c.fillStyle='#0000d8';c.fillRect(0,0,W,H);for(const[y,q,a]of[[40,60,.5],[190,40,.8],[330,70,.35],[520,50,.7],[700,34,1],[775,40,.9],[930,60,.6]]){const g=c.createLinearGradient(0,y-q,0,y+q);g.addColorStop(0,'rgba(50,90,255,0)');g.addColorStop(.5,`rgba(70,110,255,${a})`);g.addColorStop(1,'rgba(50,90,255,0)');c.fillStyle=g;c.fillRect(0,y-q,W,2*q)}})});
 const X=6.85,Z=10.4,T=.75,top=h,SY=h-2.05,BY=3.55; // SY = top shelf surface, BY = bottom shelf surface
 // low-poly ring and ball: the kit's are too dense for this many small parts
 b.ring=(R,q,at,m,rot=[90,0,0],a=R>3?64:R>1?40:20,n=R>1&&q>.2?12:6)=>b.add(new THREE.TorusGeometry(R,q,n,a),m,at,rot);
 b.ball=(q,at,m,sc=[1,1,1])=>{const e=b.add(new THREE.SphereGeometry(q,12,8),m,at);e.scale.set(...sc);return e};
 const pts=s=>s.getPoints(12).map(p=>[p.x,p.y]);
 const hexBolt=(x,y,z,nx,nz)=>{const r=nx?[0,0,90]:[90,0,0];b.cyl(.25,.06,[x+nx*.03,y,z+nz*.03],blk,r,{seg:16});b.cyl(.17,.17,[x+nx*.1,y,z+nz*.1],blk,r,{seg:6})};

 // ---------- frame: four square posts, two end rails, shelf rims, welds, plugs ----------
 const px=X-T/2,pz=Z-T/2;
 for(const sx of[-1,1])for(const sz of[-1,1]){
  b.rbox(T,top-2.75,T,.07,[sx*px,(top+2.75)/2,sz*pz],blk,null,2);
  b.box(.5,.04,.5,[sx*px,2.74,sz*pz],deep);
  hexBolt(sx*px,SY-.38,sz*Z,0,sz);hexBolt(sx*X,SY-.38,sz*pz,sx,0);hexBolt(sx*X,BY-.52,sz*pz,sx,0)}
 for(const sz of[-1,1]){
  b.rbox(2*X-2*T+.04,T,T,.07,[0,top-T/2,sz*pz],blk,null,2);           // end handle rail
  b.rbox(2*X-2*T+.04,T,T*.8,.06,[0,SY-.36,sz*pz],blk,null,2);          // shelf end tube
  b.rbox(2*X-2*T+.04,.5,T*.8,.06,[0,BY-.53,sz*pz],blk,null,2);
  for(const sx of[-1,1])for(const y of[top-T,SY-.36])b.ball(.1,[sx*(X-T),y,sz*(Z-.1)],blk,[.6,1.4,.6])}
 for(const sx of[-1,1]){b.rbox(T*.8,.5,2*Z-2*T+.04,.06,[sx*(px+.05),SY-.24,0],blk,null,2);b.rbox(T*.8,.5,2*Z-2*T+.04,.06,[sx*px,BY-.53,0],blk,null,2)}
 // shelves with dusty printed tops
 const atlas=mat({roughness:.72,map:drawTex(1024,1024,(c)=>{const part=(x0,W,H,base,spec,seed,marks,dots)=>{c.save();c.beginPath();c.rect(x0,0,W,H);c.clip();c.translate(x0,0);const r=rng(seed);c.fillStyle=base;c.fillRect(0,0,W,H);
   for(let i=0;i<90;i++){const x=r(0,W),y=r(0,H),q=r(20,110),g=c.createRadialGradient(x,y,0,x,y,q);g.addColorStop(0,spec+'.06)');g.addColorStop(1,spec+'0)');c.fillStyle=g;c.fillRect(x-q,y-q,2*q,2*q)}
   for(let i=0;i<dots;i++){c.fillStyle=spec+r(.05,.3).toFixed(2)+')';const s=r(.4,1.3);c.fillRect(r(0,W),r(0,H),s,s)}
   for(let i=0;i<marks;i++){c.strokeStyle=spec+r(.05,.26).toFixed(2)+')';c.lineWidth=r(.5,2.2);c.beginPath();const x=r(0,W),y=r(0,H);c.moveTo(x,y);c.quadraticCurveTo(x+r(-60,60),y+r(-60,60),x+r(-90,90),y+r(-90,90));c.stroke()}c.restore()};
  part(0,512,740,'#161719','rgba(190,192,190,',11,10,1500);part(512,512,740,'#67645d','rgba(225,224,218,',5,80,3000);
  c.fillStyle='#0c0d0e';c.fillRect(0,744,400,280);c.fillStyle='#020203';for(let y=0;y<280;y+=5)for(let x=0;x<400;x+=5)c.fillRect(x+(y/5%2)*2.5,744+y,3,3);c.strokeStyle='#1d1e21';c.lineWidth=16;c.strokeRect(0,744,400,280);
  c.fillStyle='#cfcdc5';c.fillRect(420,750,200,270);c.fillStyle='#a3a198';c.beginPath();c.arc(520,812,34,0,7);c.fill();c.fillStyle='#8b8981';for(let i=0;i<9;i++)c.fillRect(520+Math.cos(i*.5+3.7)*47-2,812+Math.sin(i*.5+3.7)*47-2,4,4);
  const r=rng(31);for(let l=0;l<6;l++)for(let x=466;x<574;){const q=r(5,15);c.fillRect(x,878+l*14,q,l?4:8);x+=q+5}})});
 const tile=(ww,dd,at,x,y,u,v)=>{const e=b.plane(ww,dd,at,atlas,[-90,0,0]),q=e.geometry.attributes.uv;for(let i=0;i<4;i++)q.setXY(i,(x+q.getX(i)*u)/1024,1-(y+(1-q.getY(i))*v)/1024)};
 b.box(2*X-T,.3,2*Z-T,[0,SY-.17,0],blk);tile(2*X-1.2,2*Z-1.2,[0,SY+.015,0],2,2,508,736);
 b.rbox(2*X-.06,.3,2*Z-.06,.05,[0,BY-.15,0],ledge,null,2);tile(2*X-.16,2*Z-.16,[0,BY+.015,0],514,2,508,736);
 // twin wheel casters, each swivelled its own way
 for(const[sx,sz,a]of[[-1,1,35],[1,1,-50],[-1,-1,120],[1,-1,15]])b.group([sx*(px-.25),0,sz*(pz-.25)],[0,a,0],()=>{
  b.cyl(.75,.1,[0,2.72,0],steel,null,{seg:20});b.cyl(.2,.7,[0,2.6,0],steel,null,{seg:12});
  for(const s of[-1,1]){b.lathe([[0,-.36],[.7,-.36],[.98,-.3],[1.05,-.16],[1.05,.14],[.98,.26],[.62,.32],[.5,.22],[0,.22]],[s*.52,1.06,.5],pla,[0,0,s>0?-90:90],26);b.cyl(.2,.08,[s*.8,1.06,.5],blk,[0,0,90],{seg:12})}
  const s=new THREE.Shape();s.absarc(0,0,1.28,-.25,PI+.5,false);s.lineTo(-.5,-.15);s.closePath();b.extrude(pts(s),.34,[0,1.06,.5],pla,[0,90,0],{bevel:.05,seg:14});
  b.rbox(.6,.55,.7,.15,[0,2.14,.15],pla);b.box(.9,.1,.5,[0,1.9,1.62],pla,[25,0,0])});

 // ---------- PC tower ----------
 const tw=9,th=17.9,td=18.9,tx=tw/2,tz=-td/2,ty=BY+.55,tf=0,PA=-8*PI/180,out=(x,y,z)=>[-5.95+x*Math.cos(PA)+z*Math.sin(PA),y,8.2-x*Math.sin(PA)+z*Math.cos(PA)],tcy=ty+th/2,xl=tx-tw/2,xr=tx+tw/2;
 const caseM=blk,gr=rng(8),col=Array.from({length:256},()=>gr()),grain=kit.pixelTex(256,256,(x,y)=>.5+.25*col[x]+.15*gr()+.08*noise(x*3,y),{inches:4}),brush=mat({color:'#1a1b1d',roughness:.62,metalness:.4,bumpMap:grain,bumpScale:.5,roughnessMap:grain});
 const topM=mat({color:'#191a1a',roughness:.27,metalness:.45,roughnessMap:TEX.smudge()});const bz=tz-td/2+.14;b.group(out(0,0,0),[0,-8,0],()=>{
 b.box(tw-.14,th-.12,td-.7,[tx,tcy,tz-.2],caseM);
 for(const s of[-1,1]){b.rbox(.1,th-.35,td-1.5,.04,[tx+s*(tw/2-.03),tcy-.02,tz-.35],caseM,null,2);       // side panels
  b.rbox(.05,1.1,2.2,.02,[tx+s*(tw/2+.02),tcy,tz-td/2+2.1],deep,null,2)}                                   // finger pull
 b.rbox(tw,.22,td-.6,.08,[tx,ty+th-.1,tz-.15],topM,null,2);                                              // top skin
 for(const sx of[-1,1])for(const z of[-6.6,6.4]){b.rbox(1.1,.5,1.9,.12,[tx+sx*3.2,BY+.28,tz+z],pla,null,2)}
 // top: raised front cap, magnetic dust filter, small nub
 b.rbox(tw+.02,.5,1.7,.14,[tx,ty+th-.16,tf-.75],topM);b.box(1.7,.02,.13,[xl+2.6,ty+th+.095,tf-.28],steel);
 b.rbox(5.9,.1,8.2,.04,[tx+.2,ty+th+.05,tz-3.2],pla,null,2);tile(5.7,8,[tx+.2,ty+th+.108,tz-3.2],2,746,396,276);
 b.rbox(.5,.16,.32,.06,[xr-1.5,ty+th+.07,tf-3.1],pla);
 // front: brushed door on the left, dark channel with ports, light strip at the right corner
 b.rbox(tw-.1,th,.6,.1,[tx,tcy,tf-.5],pla);
 b.rbox(6.7,th-.05,.62,.14,[xl+3.37,tcy,tf-.1],brush);
 b.box(.1,th-.3,.25,[xl+6.86,tcy,tf-.18],deep);
 b.rbox(.78,th-.1,.5,.1,[xl+7.3,tcy,tf-.18],pla);
 {const q=b.rbox(.3,14.6,.2,.08,[xl+8.05,ty+7.9,tf-.06],led,null,2).geometry.attributes,p=q.position;for(let i=0;i<p.count;i++)q.uv.setXY(i,(p.getX(i)+.15)/.3,(p.getY(i)+7.3)/14.6)}
 b.rbox(.8,th-.1,.4,.14,[xr-.41,tcy,tf-.28],pla);
 const cz=tf+.07,cx=xl+7.3;
 b.cyl(.27,.14,[cx,ty+th-1.5,cz],steel,[90,0,0],{seg:24});b.cyl(.2,.16,[cx,ty+th-1.5,cz+.01],pla,[90,0,0],{seg:24});  // power
 b.cyl(.13,.12,[cx,ty+th-2.2,cz],steel,[90,0,0],{seg:16});
 for(const y of[3.2,4.05]){b.box(.3,.62,.05,[cx,ty+th-y,cz+.01],steel);b.box(.22,.54,.06,[cx,ty+th-y,cz+.012],deep);b.box(.07,.46,.07,[cx-.04,ty+th-y,cz+.012],y>4?wht:teal)}
 for(const y of[4.8,5.35]){b.ring(.12,.035,[cx,ty+th-y,cz+.03],steel,[0,0,0]);b.cyl(.09,.05,[cx,ty+th-y,cz+.02],deep,[90,0,0],{seg:12})}
 // back: power supply, port plate, slots, fan grille, thumb screws
 const back=(x,y,ww,hh,m,o=0)=>b.box(ww,hh,.08,[tx+x,ty+y,bz-.02-o],m);
 b.rbox(tw,th-.1,.2,.05,[tx,tcy,bz+.1],caseM,null,2);
 back(0,2.1,6,3.4,pla);b.ring(1.35,.05,[tx+1,ty+2.1,bz-.1],steel,[0,0,0]);for(const r of[.4,.75,1.08])b.ring(r,.035,[tx+1,ty+2.1,bz-.1],steel,[0,0,0]);b.cyl(1.4,.03,[tx+1,ty+2.1,bz-.07],deep,[90,0,0]);back(-1.9,2.6,1.1,.8,deep,.04);back(-1.9,1.5,.6,.4,deep,.04);
 for(let i=0;i<7;i++){back(1.2,4.7+i*.82,4.7,.62,steel);back(1.2,4.7+i*.82,3.6,.16,deep,.03)}
 back(2.5,13.4,1.75,6.2,steel);
 for(const[x,y,ww,hh,m]of[[-.35,16,.5,.5,teal],[.4,16,.5,.5,deep],[-.02,15.15,1.3,.28,deep],[-.02,14.7,1.3,.28,deep],[0,13.85,1.35,.6,deep],[-.3,12.95,.62,.6,deep],[.42,12.8,.5,.22,teal],[.42,13.12,.5,.22,teal],[0,12.15,1.35,.5,deep]])back(2.5+x,y,ww,hh,m,.04);
 for(let i=0;i<6;i++)b.cyl(.15,.1,[tx+2.15+(i%2)*.7,ty+10.75+(i>>1)*.4,bz-.07],i%3?deep:teal,[90,0,0],{seg:12});
 b.cyl(2.2,.04,[tx-1,ty+14,bz-.03],deep,[90,0,0]);for(const r of[.5,1,1.5,2,2.25])b.ring(r,.045,[tx-1,ty+14,bz-.08],blk,[0,0,0]);
 for(const y of[1,8.5,17])b.cyl(.2,.3,[tx-tw/2+.35,ty+y,bz-.12],blk,[90,0,0],{seg:14});
 });
 // power cord and video cable leaving the back
 b.tube([out(tx-1.9,ty+2.6,bz),out(tx-1.9,ty+2.3,bz-.8),[-3,BY+.5,-11.2],[-5,BY+.1,-10.9],[-6.6,BY-.2,-10.95],[-6.4,1.2,-10.7],[-4.5,.16,-9.6]],.14,pla,{sides:8,seg:60});
 b.tube([out(tx+2.5,ty+12,bz),out(tx+2.6,ty+11.6,bz-.9),out(tx+2.9,ty+6,bz-1),[6.2,BY+2,-11.4],[7.2,BY,-10.9],[7.3,1.2,-9.6],[5.6,.14,-8.4]],.11,pla,{sides:8,seg:70});

 // ---------- white clip fan, seen mostly from behind ----------
 const FX=-2.8,FZ=-7.9;
 b.group([FX,SY,FZ],[0,-93,0],()=>{const up=.3;
  b.lathe([[0,0],[2.15,0],[2.25,.12],[2.2,.42],[1.5,.72],[.85,.95],[0,.98]],[0,.02,0],wht,null,40);      // weighted foot with clip jaw
  b.rbox(2.2,.35,2.6,.14,[0,.3,1.3],wht);b.rbox(1.2,.3,.5,.1,[0,.62,1.6],pla);
  b.cyl(.82,3.2+up,[0,2.4+up/2,0],wht,null,{r2:.62,seg:28});b.cyl(.66,.12,[0,4.02+up,0],ledge,null,{seg:28});
  const yo=new THREE.Shape();yo.moveTo(-.62,0);yo.lineTo(.62,0);yo.lineTo(.62,1.7);yo.absarc(0,1.7,.62,0,PI,false);yo.closePath();
  for(const s of[-1,1])b.extrude(pts(yo),.24,[s*.5,4.05+up,0],wht,[0,90,0],{bevel:.05,seg:10});b.rbox(1.2,.5,1.1,.1,[0,4.3+up,0],wht);
  b.cyl(.26,1.5,[0,5.75+up,0],steel,[0,0,90],{seg:16});
  for(const s of[-1,1])b.cyl(.36,.14,[s*.68,5.75+up,0],wht,[0,0,90],{seg:20});
  b.group([0,5.75+up,0],[11,0,0],()=>{ const cy=2.1;                                                           // the head, facing +z, nodding down
   b.rbox(.7,1.4,.7,.16,[0,.55,0],wht);
   b.group([0,cy,0],null,()=>{
    b.lathe([[0,-1.62],[1.5,-1.62],[1.72,-1.56],[1.86,-1.4],[1.93,-.95],[1.95,-.9],[2.06,-.86],[2.1,.35],[1.95,.8],[0,.82]],[0,0,0],wht,[90,0,0],56); // motor can; rotated so +y goes to +z
    const cap=(q,h)=>{const s=new THREE.Shape();s.moveTo(q,0);s.lineTo(q,h-.42);s.quadraticCurveTo(q,h,q-.42,h);s.lineTo(-q+.42,h);s.quadraticCurveTo(-q,h,-q,h-.42);s.lineTo(-q,0);s.absarc(0,0,q,PI,2*PI,false);return s};
    const rim=cap(1.1,1.22);rim.holes.push(new THREE.Path(cap(.98,1.1).getPoints(14)));b.add(new THREE.ExtrudeGeometry(rim,{depth:.16,bevelSize:.03,bevelThickness:.03,bevelSegments:2,curveSegments:14}),wht,[0,-.12,-1.78]);  // raised ridge around the switch plate
    const pg=new THREE.ShapeGeometry(cap(1,1.12),14),pp=pg.attributes.position,pu=pg.attributes.uv;for(let i=0;i<pp.count;i++)pu.setXY(i,(520+pp.getX(i)*96)/1024,1-(750+(1.16-pp.getY(i))*120)/1024);b.add(pg,atlas,[0,-.12,-1.655],[0,180,0]);
    b.cyl(.2,.3,[0,.5,-1.78],wht,[90,0,0],{seg:20,r2:.23});b.rbox(.07,.34,.08,.03,[0,.5,-1.95],wht,null,1);
    for(const s of[-1,1])for(let i=0;i<9;i++){const a=-.95+i*.14,r=1.4;b.box(.3,.045,.04,[s*Math.cos(a)*r,Math.sin(a)*r,-1.625],steel,[0,0,s*14])}  // cooling slits either side
    const R=4.45,rib=.062,tub=(p,r=rib)=>b.tube(p,r,wht,{seg:p.length*2,sides:4}),at=(a,r,z)=>[Math.cos(a)*r,Math.sin(a)*r,z];
    for(let i=0;i<44;i++){const a=i/44*PI*2;tub([at(a,1.6,.35),at(a,2.6,.42),at(a,3.7,.66),at(a,4.28,1.08),at(a,R,1.75)])}       // rear guard
    for(let i=0;i<56;i++){const a=i/56*PI*2;tub([at(a,R,1.95),at(a,4.36,2.75),at(a,3.9,3.3),at(a,2.6,3.72),at(a,1.1,3.85)],.05)} // front guard
    b.ring(R+.03,.13,[0,0,1.85],wht,[0,0,0]);b.ring(R-.02,.07,[0,0,2.02],wht,[0,0,0]);b.ring(4.3,.065,[0,0,1.12],wht,[0,0,0]);b.ring(2.95,.05,[0,0,.47],wht,[0,0,0]);b.ring(4.22,.06,[0,0,2.95],wht,[0,0,0]);b.ring(2.6,.05,[0,0,3.72],wht,[0,0,0]);
    b.lathe([[0,.2],[1,.18],[1.15,.08],[1.18,-.06],[0,-.06]],[0,0,3.85],wht,[90,0,0],36);
    for(const a of[.4,2.5,4.6])b.box(.35,.5,.35,at(a,R+.1,1.85),wht,[0,0,a*180/PI]);
    b.lathe([[0,.75],[.5,.7],[.78,.45],[.82,-.5],[0,-.5]],[0,0,2.3],wht,[90,0,0],28);                       // blades
    for(let k=0;k<4;k++)b.surface((u,v)=>{const r=.75+v*3.1,s=(u-.5)*(1.15-.25*v**3)*(v>.9?1-(v-.9)*3:1),a=k*PI/2+s+v*.35;return[Math.cos(a)*r,Math.sin(a)*r,2.1+(u-.5)*(1.5-.5*v)]},wht,10,8)
   })})});
 // its cord: out of the motor, over the back right corner, down to the floor
 b.tube([[FX+1.25,SY+6.75,FZ+.1],[FX+2.25,SY+5.75,FZ-.3],[1.8,SY+4,-9],[4.4,SY+2.5,-9.1],[6.3,SY+2.25,-9.2],[7.6,SY+1.1,-9.4],[8.3,SY-1.5,-9.6],[8.4,20,-9.5],[8.2,10,-9.3],[8,2,-9],[7.2,.2,-7.2],[4.2,.13,-3],[3.6,.13,3],[5.6,.13,7.6],[7.5,.13,6],[7.6,.13,1],[6,.13,-5],[1,.13,-9],[-2,.13,-11.8]],.115,wht,{sides:7,seg:130});

 // ---------- headphones lying on their side: band toward the left, cups toward the right ----------
 b.group([0,0,0],null,g=>{
  const x=new THREE.Vector3(.12,-.02,1).normalize(),y=new THREE.Vector3(-.97,.11,.1);y.addScaledVector(x,-y.dot(x)).normalize();const z=x.clone().cross(y);
  g.matrix.makeBasis(x,y,z).setPosition(2.85,SY+1.9,-3.85);g.matrix.decompose(g.position,g.quaternion,g.scale);g.scale.setScalar(1.03);
  const half=3.05,HT=6.1,arch=t=>{const a=PI*t;return[-Math.cos(a)*(half+.35)*(1+.1*Math.sin(a)),.6+Math.sin(a)**.8*HT]};
  // band: outer shell, inner pad in teal, edge trim
  const strip=(wid,off,t0,t1,bulge,m,n=44)=>b.surface((u,v)=>{const t=t0+(t1-t0)*u,p=arch(t),q=arch(Math.min(1,t+.004)),r=arch(Math.max(0,t-.004)),dx=q[0]-r[0],dy=q[1]-r[1],l=Math.hypot(dx,dy),nx=-dy/l,ny=dx/l,a=v*PI*2,e=Math.min(1,Math.sin(PI*Math.min(1,Math.max(0,u)))*3+.25),s=Math.sign(Math.cos(a))*Math.abs(Math.cos(a))**.6*wid/2*(.7+.3*e),k=off+Math.sin(a)*bulge*e;return[p[0]+nx*k,p[1]+ny*k,s]},m,n,12,{inches:[8,2]});
  const pd=pad,tl=teal;
  strip(1.9,.12,.06,.94,.17,pd);strip(1.5,-.2,.25,.75,.26,tl);strip(1.74,-.06,.22,.78,.13,pd);
  for(const s of[-1,1]){const e=arch(s<0?.09:.91);b.rbox(.42,2.2,1.5,.14,[e[0],e[1]-.15,0],pla,[0,0,s*4]);b.box(.04,.5,.3,[e[0]+s*.21,e[1],0],steel,[0,0,s*4]);
   // yoke and cup; the front cup is swivelled toward the room
   b.group([s*half,0,0],[0,0,s>0?-28:4],()=>{
    for(const q of[-1,1])b.tube([[s*.35,1.95,0],[s*.38,1.75,q*.9],[s*.3,1,q*1.62],[s*.2,0,q*1.82]],.14,pla,{sides:8,seg:18});
    b.ball(.26,[s*.2,0,1.84],pla,[1,1,.6]);b.ball(.26,[s*.2,0,-1.84],pla,[1,1,.6]);
    const R=[0,0,-s*90],o=[0,0,0];  // lathe +y points outward
    b.lathe([[0,.9],[1.36,.9],[1.46,.82],[1.56,.66],[1.66,.4],[1.72,.1],[1.7,-.22],[1.5,-.3],[0,-.3]],o,pla,R,56);
    for(const y of[.38,.02])b.ring(1.69-(y>.3?.02:0),.075,[s*y,0,0],teal,[0,90,0]);
    b.ring(1.16,.4,[-s*.55,0,0],pad,[0,90,0]).scale.set(1,1.04,1.15);b.cyl(1.2,.3,[-s*.28,0,0],pla,[0,0,90]);b.cyl(.92,.04,[-s*.46,0,0],teal,[0,0,90]);
    const face=mat({color:'#05050a',emissive:'#ffffff',emissiveIntensity:.62,roughness:.14,emissiveMap:facetex()});
    const f=b.add(new THREE.CircleGeometry(1.36,48),face,[s*.915,0,0],[0,s*90,0]);f.rotateZ(s>0?.5:0);
    b.ring(1.36,.07,[s*.88,0,0],pla,[0,90,0]);
    if(s>0){b.rbox(.5,.35,.6,.12,[.2,-1.62,.3],pla);b.rbox(.22,.1,.42,.04,[.36,-1.8,.3],teal,null,2)}
   })}});
 function facetex(){return facetex.t??=drawTex(512,512,(c,W)=>{const m=W/2;c.fillStyle='#01010a';c.fillRect(0,0,W,W);
  const ring=(r0,r1,col)=>{c.fillStyle=col;c.beginPath();c.arc(m,m,r1,0,PI*2);c.closePath();c.moveTo(m+r0,m);c.arc(m,m,r0,0,PI*2,true);c.closePath();c.fill()};
  let g=c.createRadialGradient(m,m,180,m,m,252);g.addColorStop(0,'#03031c');g.addColorStop(.35,'#0707b4');g.addColorStop(.75,'#1424ff');g.addColorStop(1,'#05055a');ring(184,252,g);
  g=c.createLinearGradient(0,0,W,W);g.addColorStop(0,'rgba(0,0,12,.55)');g.addColorStop(.6,'rgba(0,0,12,0)');ring(184,252,g);
  ring(122,150,'#050540');c.strokeStyle='#1a22d8';c.lineWidth=6;for(let i=0;i<30;i++){const a=i/30*PI*2;c.beginPath();c.moveTo(m+Math.cos(a)*125,m+Math.sin(a)*125);c.lineTo(m+Math.cos(a+.07)*147,m+Math.sin(a+.07)*147);c.stroke()}
  g=c.createRadialGradient(m,m,10,m,m,100);g.addColorStop(0,'#1c2cff');g.addColorStop(.6,'#0a10a0');g.addColorStop(1,'#02021c');c.fillStyle=g;c.beginPath();c.arc(m,m,100,0,7);c.fill();
  c.strokeStyle='#5f7dff';c.lineWidth=9;for(const[r0,a0,a1]of[[84,.4,2.2],[84,2.9,5.6],[58,-.6,1.7],[58,2.4,4.6],[30,.2,3.9]]){c.beginPath();c.arc(m,m,r0,a0,a1);c.stroke()}})}
 // headphone cable: along the shelf, over the right edge, down past the tower
 b.tube([[2.95,SY+.45,-6.95],[3.6,SY+.16,-6.9],[4.6,SY+.1,-5.9],[5.3,SY+.1,-4.2],[6.2,SY+.12,-3.5],[6.85,SY+.1,-3.35],[7.02,SY-.4,-3.3],[6.98,SY-3,-3.35],[6.9,19,-3.6],[6.7,12,-4.2],[6.6,7,-5.4],[6.3,BY+.4,-7.2],[6.2,BY+.25,-9.2],[6.5,BY+1.6,-11.1],out(tx+2.5,ty+7,bz-.8),out(tx+2.5,ty+10.1,bz)],.075,pla,{sides:6,seg:120});

 // ---------- paper towel, cup, crushed bottle ----------
 const quilt=drawTex(512,512,(c,W)=>{c.fillStyle='#e9e8e3';c.fillRect(0,0,W,W);const r=rng(4);for(let j=0;j<32;j++)for(let i=0;i<32;i++){c.fillStyle=(i+j)%2?'rgba(120,122,128,.1)':'rgba(255,255,255,.28)';c.beginPath();c.ellipse(i*16+8,j*16+8,5,5,0,0,7);c.fill()}for(let i=0;i<900;i++){c.fillStyle='rgba(130,130,130,.1)';c.fillRect(r(0,W),r(0,W),2,1)}});
 const paper=mat({map:quilt,bumpMap:quilt,bumpScale:2.6,roughness:.96,side:D2});
 const mix=(a,c,t)=>a+(c-a)*t,A=[7.7,-.9],B=[7.1,7.3],C=[-1.9,6.9],E=[1.2,1.5];  // right tip, front, left, rear
 const ridge=(x,y)=>{const n=noise(x,y);return 1-Math.min(1,Math.abs(n)*3.2)};
 b.surface((u,v)=>{let x=mix(mix(C[0],B[0],u),mix(E[0],A[0],u),v),z=mix(mix(C[1],B[1],u),mix(E[1],A[1],u),v);
  const dc=Math.hypot(x-2,z-4),far=Math.min(1,Math.max(0,dc-1.5)*.6),wav=noise(u*38+9,v*38+3),t=Math.max(0,(v-.46)/.54);let y=.06+far*(.14+.3*wav+.12*Math.sin(u*5+v*7)+.4*ridge(u*24+v*9+40,v*24+60)**2+.2*ridge(u*52+9,v*46-u*20+11)**2);
  y+=4.15*t**1.35*Math.max(0,1-u)**1.5*(1+.1*noise(u*80,40));                                              // rear edge stands up against the cup and the headphones
  y+=.75*Math.max(0,1-u*4.5)*Math.max(0,1-v*4)*far;                                                       // left corner curls up
  const push=(2.26-dc)*Math.min(1,Math.max(0,y-.3));if(push>0&&dc>.8){x+=(x-2)/dc*push;z+=(z-4)/dc*push}                                     // stay outside the cup
  const crk=ridge(u*30+70,v*30+15)*.1*t;x+=.12*noise(v*50,7)+crk;z+=.14*noise(u*50,90)-crk;
  if(x>X+.04)y=Math.max(y,.05)-(x-X-.04)**2*1.3;return[x,SY+(x>X+.04?y:Math.max(.05,y)),z]},paper,58,58);
 b.surface((u,v)=>{const a=(u-.5)*2,e=Math.max(0,1-Math.abs(a)**(a<0?5:2))**.7*(1-.45*u),w=noise(u*70,v*30+20);         // corner folded back: rolled along the shelf edge, fat toward the front post, tapering away
  const roll=v<.42?v/.42:1,ang=roll*PI*.92,rr=.46*e,k=rr*Math.sin(ang)*-.55+Math.max(0,v-.42)*3.9*e;       // k = distance in from the edge
  const y=.2+rr*(1-Math.cos(ang))-Math.max(0,v-.42)*.5*e+.1*e*w+.16*e*ridge(u*30+5,v*18+80)**2*v+.1*e*Math.max(0,v-.8)*5,p=a*2.95;
  return[6.45+p*.14-k+.5*e*(1-v)+.1*w*e,SY+y,3.9-p*.98-k*.1]},paper,38,18,{inches:[.75,.3]});
 const cupM=wht;
 b.lathe([[0,.3],[1.25,.3],[1.3,.05],[1.38,0],[1.43,.08],[1.47,.6],[1.5,.64],[1.5,.7],[1.75,3.1],[1.79,3.13],[1.79,3.2],[1.77,3.23],[1.9,4.55],[2.02,4.58],[2.06,4.66],[2.02,4.74],[1.93,4.73],[1.86,4.6],[1.7,3.2],[1.44,.7],[1.36,.36],[0,.36]],[2,SY+.1,4],cupM,[1.5,0,-2],44);
 // crushed water bottle: ribbed wall, a long pinch down the side, dented faces; edges read brighter than the flat wall
 const pet=mat({color:'#e6efec',opacity:.16,roughness:.07,transparent:true,side:D2,depthWrite:false});
 pet.onBeforeCompile=q=>{q.fragmentShader=q.fragmentShader.replace('#include <opaque_fragment>','float rimA=pow(1.-abs(dot(normalize(normal),normalize(vViewPosition))),2.2);diffuseColor.a=clamp(diffuseColor.a+rimA*.5+dot(totalSpecular,vec3(.45)),0.,.92);\n#include <opaque_fragment>')};
 b.group([-3.7,SY+1.02,2.6],[0,44,3],()=>{
  const prof=t=>t<.04?.75+t*11:t<.68?1.19:t<.85?mix(1.19,.48,((t-.68)/.17)**1.25):.46;
  b.surface((u,v)=>{const a=u*PI*2,body=v>.03&&v<.7?1:0,k=v<.84?1:0,ca=Math.cos(a),sa=Math.sin(a),
    rib=body*.085*Math.sin(v*PI*2*17),dent=.3*noise(ca*26+40,v*95+sa*26)-.22*ridge(ca*34+90,v*70+sa*34)**2,
    fold=.52*Math.exp(-(((a-5.75+.35*Math.sin(v*5))/.42)**2))*Math.sin(PI*Math.min(1,Math.max(0,v/.8)))**.5,flat=1-.34*Math.exp(-(((v-.42)/.2)**2))*Math.max(0,sa),
    r=(prof(v)+rib)*(1-fold)+dent*k*.8;
    return[(v-.5)*7+.3*dent*k*ca,Math.max(-.98,sa*r*.86*flat),ca*r*1.12]},pet,34,86);
  b.surface((u,v)=>{const a=u*PI*2,r=.82*v;return[-3.5+.35*(1-v)**1.5+.06*Math.cos(a*5)*v,Math.sin(a)*r*.86,Math.cos(a)*r*1.12]},pet,20,4);   // pushed-in base
  b.ring(.52,.06,[2.5,0,0],pet,[0,90,0]);for(const x of[2.9,3.08,3.26])b.ring(.47,.03,[x,0,0],pet,[0,90,0])});
 return b.g}
