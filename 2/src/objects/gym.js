// Marcy stack home gym. Tower at -x, seat faces +x. Side profile measured from the straight-on side photo.
export default function(kit,{w,h,d}){const{builder,M,mat,TEX,THREE,drawTex,rng}=kit,b=builder(),PI=Math.PI,S2=THREE.DoubleSide,Sh=p=>Object.assign(new THREE.Shape(p),{isShape:true});
 const frame=mat({color:'#33363a',roughness:.46,metalness:.35,roughnessMap:TEX.smudge(),bumpMap:TEX.grain(),bumpScale:.15,side:S2}),blk=M.plastic('#141517',.5),
  silver=mat({color:'#92979c',roughness:.42,metalness:.55}),zinc=M.metal('#c9cdd0',.27),bar=mat({color:'#b9bec3',roughness:.36,metalness:.7,roughnessMap:TEX.smudge()}),
  foam=M.foam('#1f2022'),cable=mat({color:'#0c0d0e',roughness:.35}),grey=mat({color:'#434648',roughness:.66,bumpMap:TEX.grain(),bumpScale:.5,side:S2}),iron=M.iron('#17181a');
 const rb0=b.rbox;b.rbox=(w,h,d,q,at,m,rot,seg=Math.min(w,h,d)<1?1:2)=>rb0(w,h,d,q,at,m,rot,seg);
 // ---- printed things share one sheet ----
 const r=rng(41),sheet=drawTex(2048,2048,(c)=>{const R=(x,y,w,h,f)=>{c.fillStyle=f;c.fillRect(x,y,w,h)},L=(p,wd,col)=>{c.strokeStyle=col;c.lineWidth=wd;c.lineCap=c.lineJoin='round';c.beginPath();p.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.stroke()};
  // exercise chart 0,0 600x1920
  R(0,0,600,1920,'#eef0ee');R(0,0,600,400,'#33302f');R(14,14,250,372,'#4d0f15');R(280,14,306,372,'#45423f');
  for(let y=34;y<376;y+=13){if((y-34)%91<12)continue;R(28,y,r(150,222),5,'#cfc3bd');R(294,y,r(190,278),5,'#c9c6c0')}R(28,30,170,12,'#fff');R(294,30,200,12,'#fff');
  // poses: shoulder, hip, knee, foot, elbow, hand, what the hand pulls on
  const pose=[[[-6,62],[-10,112],[34,114],[34,160],[14,34],[2,6],[2,-2]],[[-10,66],[-14,114],[32,114],[38,160],[14,84],[44,70],[58,70]],[[-8,64],[-12,114],[32,116],[32,160],[18,58],[30,84],[30,20]],[[-16,74],[-20,122],[26,104],[60,126],[12,96],[38,90],[62,140]],[[-12,64],[-16,112],[26,112],[62,92],[-4,90],[8,110],[62,92]],[[4,46],[0,98],[10,128],[0,164],[4,76],[32,62],[60,140]],[[-4,52],[-16,102],[18,124],[6,164],[26,70],[46,88],[60,140]],[[6,44],[6,98],[2,130],[4,164],[34,44],[62,42],[64,0]]],order=[0,1,2,0,3,4,1,2,0,5,6,5,7,7,5];
  const man=(x,y,k)=>{c.save();c.beginPath();c.rect(x-86,y,172,180);c.fillStyle='#f7f8f6';c.fill();c.lineWidth=3;c.strokeStyle='#4a4f52';c.stroke();c.clip();c.translate(x-4,y+9);const g='#34393c',m='#0e1012',q=pose[order[k]];
   R(-80,4,27,160,'#70777a');R(-80,4,6,160,'#23282a');R(-62,60,8,92,'#23282a');for(let i=0;i<10;i++)R(-72,66+i*9,9,5,'#15181a');L([[-82,166],[84,166]],7,g);L([[-70,6],[66,-6]],8,g);L([[-42,2],[-30,164]],8,g);for(const u of[-48,-18,30]){c.fillStyle=g;c.beginPath();c.arc(u,10,7,0,7);c.fill()}L([[-48,16],[-48,120]],2.5,g);L([[-48,120],[-34,140]],2.5,g);
   if(order[k]<5){L([[-30,56],[-25,104]],13,'#50575a');L([[-24,126],[26,126]],12,'#50575a');L([[26,130],[30,164]],6,g);L([[48,118],[46,150]],6,g)}L([q[5],q[6]],3,g);
   L([q[1],q[2]],19,m);L([q[2],q[3]],13,m);L([q[3],[q[3][0]+12,q[3][1]+1]],9,m);L([q[0],q[1]],27,m);L([[q[0][0]+4,q[0][1]+6],[q[1][0]+4,q[1][1]-12]],9,'#5d666a');c.fillStyle='#d9d5cd';c.strokeStyle=m;c.lineWidth=5;c.beginPath();c.arc(q[0][0]+3,q[0][1]-27,11,0,7);c.fill();c.stroke();L([[q[0][0]-6,q[0][1]-34],[q[0][0]+6,q[0][1]-38]],8,m);L([q[0],q[4],q[5]],10.5,'#f7f8f6');L([q[0],q[4],q[5]],7.5,m);c.restore()},
   muscle=(x,y,row,i)=>{c.save();c.translate(x,y);const z=row<2?.66:1,col=row===0?'#4a4d4f':row===1?(i?'#8e918c':'#2f8f86'):'#a00008';c.scale(z,z);if(row===4){for(const q of[-1,1]){c.strokeStyle='#8a8d8a';c.lineWidth=4;c.beginPath();c.arc(q*13,2,17,0,7);c.stroke()}}else for(const q of[-1,1]){c.fillStyle=col;c.beginPath();c.moveTo(q*3,-24);c.bezierCurveTo(q*16,-40,q*32,-22,q*28,6);c.bezierCurveTo(q*26,22,q*12,30,q*5,34);c.bezierCurveTo(q*7,14,q*3,0,q*3,-24);c.fill();L([[q*10,-18],[q*17,4],[q*10,24]],3,'rgba(255,225,215,.45)')}c.restore()};
  for(let j=0;j<5;j++)for(let i=0;i<3;i++){const x=104+i*196,y=412+j*292;man(x,y,i+j*3);R(x-70,y+187,r(70,140),5,'#6f7577');R(x-70,y+196,r(50,120),3,'#9a9fa1');muscle(x,y+240,j,i)}
  R(0,1882,600,38,'#26282a');
  // weight strip 620,0 110x1640
  R(620,0,110,1640,'#f0efeb');for(let i=0;i<15;i++){const y=30+i*107;c.fillStyle='#a60004';c.beginPath();c.roundRect(628,y-5,94,76,26);c.fill();c.fillStyle='#2a1012';c.font='700 42px Arial';c.textAlign='center';c.textBaseline='middle';c.fillText((i+1)*10,675,y+34)}
  // brand running up the right corner 760,0 150x1500 ; the same in red for the pad 940,0
  c.save();c.translate(838,1140);c.rotate(-PI/2);c.fillStyle='#17181a';c.font='900 188px Arial';c.textAlign='left';c.textBaseline='middle';[...'MARCY'].forEach((q,i)=>c.fillText(q,i*230,6));c.restore();
  c.save();c.translate(1180,250);const red='#a60008';c.strokeStyle=red;c.fillStyle=red;c.lineWidth=26;c.beginPath();c.arc(0,0,150,0,7);c.stroke();c.lineWidth=12;c.beginPath();c.arc(0,-78,26,0,7);c.fill();L([[-128,-52],[-40,-34],[40,-34],[128,-52]],27,red);L([[0,-30],[0,44]],58,red);L([[-16,40],[-66,138]],30,red);L([[16,40],[66,138]],30,red);
  c.font='italic 900 118px Arial';c.textAlign='center';c.lineWidth=5;c.fillText('MARCY',0,285);c.restore();
  // warning sticker 940,700 360x230, maker label 940,960
  for(const[x,y,w,h,k]of[[940,700,360,230,'#b5392f'],[940,960,300,200,'#2b2d30']]){R(x,y,w,h,'#e9e8e2');R(x+10,y+10,w-20,52,k);for(let q=0;q<7;q++)R(x+18,y+78+q*19,r(w*.6,w-40),7,'#77797a')}
  // dust and scuffs 1400,0 600x2048
  for(let i=0;i<900;i++){c.fillStyle=`rgba(196,188,170,${r(.02,.16)})`;c.beginPath();c.ellipse(r(1460,1990),r(10,2038),r(2,40),r(1,7),r(-.4,.4),0,7);c.fill()}for(let i=0;i<160;i++){const x=r(1460,1980),y=r(10,2030);L([[x,y],[x+r(-22,22),y+r(-30,30)]],r(.8,2.6),`rgba(214,210,200,${r(.2,.6)})`)}
 }),dec=mat({map:sheet,roughness:.8,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}),
 pic=(w,h,at,rot,[x,y,W,H],turn)=>{const e=b.plane(w,h,at,dec,rot),u=e.geometry.attributes.uv;for(let i=0;i<u.count;i++){let p=u.getX(i),q=u.getY(i);if(turn)[p,q]=[q,1-p];u.setXY(i,(x+p*W)/2048,1-(y+(1-q)*H)/2048)}e.castShadow=false;return e};
 // ---- small parts ----
 const bolt=(x,y,z,ax='z',len=.5,s=.33,m=blk)=>b.group([x,y,z],{x:[0,0,-90],'-x':[0,0,90],y:[0,0,0],z:[90,0,0],'-z':[-90,0,0]}[ax],()=>{b.cyl(s*1.5,.07,[0,.035,0],zinc,null,{seg:10});b.cyl(s,.24,[0,.19,0],m,null,{seg:6});b.ball(s*.72,[0,.31,0],m,[1,len,1]).geometry=new THREE.SphereGeometry(s*.72,6,3)}),
  thru=(x,y,z,s=.33)=>{bolt(x,y,z,'z',.5,s);bolt(x,y,-z,'-z',.5,s)},
  strip=(A,B,wd,t,z,m,holes=[])=>{const dx=B[0]-A[0],dy=B[1]-A[1],L=Math.hypot(dx,dy),s=Sh();s.absarc(0,0,wd/2,PI/2,PI*1.5);s.lineTo(L,-wd/2);s.absarc(L,0,wd/2,-PI/2,PI/2);s.lineTo(0,wd/2);for(const[q,R]of holes){const p=new THREE.Path();p.absarc(q*L,0,R,0,PI*2,true);s.holes.push(p)}return b.extrude(s,t,[A[0],A[1],z],m,[0,0,Math.atan2(dy,dx)*180/PI],{bevel:.04,seg:6})};
 const web=Sh();web.absarc(0,0,1.5,0,PI*2);for(let i=0;i<6;i++){const p=new THREE.Path(),a=i*PI/3+.17,e=(i+1)*PI/3-.17;p.absarc(0,0,1.36,a,e,false);p.absarc(0,0,.82,e-.06,a+.06,true);p.closePath();web.holes.push(p)}
 const RP=1.72,rim=[[1.3,-.3],[1.42,-.42],[1.9,-.42],[1.96,-.36],[1.93,-.24],[RP-.06,-.07],[RP-.06,.07],[1.93,.24],[1.96,.36],[1.9,.42],[1.42,.42],[1.3,.3],[1.3,-.3]];
 const pulley=(x,y,z=0,solid)=>b.group([x,y,z],null,()=>{b.lathe(solid?[[.0,-.42],...rim.slice(1,-2),[0,.42]]:rim,[0,0,0],blk,[90,0,0],30);if(!solid)b.extrude(web,.3,[0,0,0],blk,[0,0,r(0,60)],{bevel:0,seg:5});b.cyl(.62,.86,[0,0,0],blk,[90,0,0],{seg:16})});
 /** Cable wrapped round pulleys. Items are [x,y] or [x,y,side], side +1 = turning clockwise. */
 const rope=(l,z=0,R=.11)=>{let from=null;const P=l.map(q=>({x:q[0],y:q[1],s:(q[2]||0)*RP}));for(let i=0;i<P.length-1;i++){const A=P[i],B=P[i+1],D=Math.hypot(B.x-A.x,B.y-A.y),f=Math.atan2(B.y-A.y,B.x-A.x)-Math.asin((A.s-B.s)/D),n=[-Math.sin(f),Math.cos(f)],a=[A.x+A.s*n[0],A.y+A.s*n[1],z],c=[B.x+B.s*n[0],B.y+B.s*n[1],z];b.bar(a,c,R,cable,{seg:7});
   if(from){let p=Math.atan2(from[1]-A.y,from[0]-A.x),q=Math.atan2(a[1]-A.y,a[0]-A.x);if(A.s>0)while(q>p)q-=PI*2;else while(q<p)q+=PI*2;if(Math.abs(q-p)>.03&&Math.abs(q-p)<6)b.tube(Array.from({length:9},(_,k)=>{const t=p+(q-p)*k/8;return[A.x+RP*Math.cos(t),A.y+RP*Math.sin(t),z]}),R,cable,{seg:10,sides:6})}from=c}};
 const foamRoll=(L,R=1.95,hole=.95)=>{const e=.45,p=[[hole,-L/2+1.3],[hole,-L/2+.2],[hole+.12,-L/2]];for(let i=0;i<=6;i++)p.push([R-e+e*Math.sin(i*PI/12),-L/2+e-e*Math.cos(i*PI/12)]);for(let i=1;i<10;i++)p.push([R+.014*Math.sin(i*1.9),-L/2+e+(L-2*e)*i/10]);for(let i=0;i<=6;i++)p.push([R-e+e*Math.cos(i*PI/12),L/2-e+e*Math.sin(i*PI/12)]);p.push([hole+.12,L/2],[hole,L/2-.2],[hole,L/2-1.3]);return p};

 // ---- base ----
 b.rbox(67,2.6,2.4,.16,[.3,1.4,0],frame);b.rbox(.25,2.7,2.5,.08,[33.85,1.4,0],blk);b.rbox(2.6,2.2,39,.16,[-30.2,1.2,0],frame);for(const s of[-1,1])b.rbox(2.75,2.35,.35,.1,[-30.2,1.2,s*19.55],blk);
 b.rbox(6.2,.2,5.2,.06,[-23,2.8,0],frame);
 pic(58,2.1,[4.4,2.74,0],[-90,0,0],[1400,0,600,2048],1);
 const plate=(x,y=2.82)=>{b.rbox(5.6,.22,2.4,.05,[x,y,0],frame);for(const s of[-2.15,2.15])bolt(x+s,y+.1,0,'y')};
 // ---- weight tower ----
 const X0=-33.7,X1=-26.2,F=4.5,C=3.2,H=64.9,out=(g=0)=>[[X0-g,-(F+C+g)],[X1-C+g*.4,-(F+C+g)],[X1+g,-(F+g*.4)],[X1+g,F+g*.4],[X1-C+g*.4,F+C+g],[X0-g,F+C+g]];
 const prism=(pts,y0,y1,m,bv=.06)=>b.extrude(pts,y1-y0,[0,(y0+y1)/2,0],m,[-90,0,0],{bevel:bv});
 prism(out(.22),2.35,4.9,blk);{const q=prism(out(.22),H,H+2.5,blk).geometry.attributes.position;for(let i=0;i<q.count;i++)if(q.getZ(i)>.5&&q.getX(i)<X0)q.setX(i,q.getX(i)-.45)}for(const s of[-1,1]){bolt(X0+2,H+1.2,s*(F+C+.28),s>0?'z':'-z',.5,.26);bolt(X1-1.5,H+1.3,s*6.35,s>0?'z':'-z',.5,.2);bolt(X1+.3,H+1.6,s*3.4,'x',.5,.24);bolt(X1+.3,3.7,s*3.4,'x',.5,.22)}
 const t=.14,sy=33.4,wall=(s,e)=>{const q=[[X0,s*(F+C)],[X1-C,s*(F+C)],[X1,s*F],[X1,s*e],[X1-t,s*e],[X1-t,s*(F-.06)],[X1-C-.06,s*(F+C-t)],[X0,s*(F+C-t)]];return s>0?q.reverse():q};
 // shape y is -z: left half (+z, s=-1) stops at the slot, right half carries the number strip
 prism(wall(-1,1.5),4.8,H,silver,.03);prism(wall(1,1.2),4.8,H,silver,.03);b.box(t,H-sy,2.7,[X1-t/2,(H+sy)/2,.15],silver);
 b.rbox(.3,60,F*2+C*2+.5,.08,[X0-.12,34.9,0],blk);b.box(.1,30,9,[X0+1.4,19,0],blk);
 b.rbox(.2,.5,2.9,.05,[X1+.04,sy-.1,.15],blk);for(const[z]of[[1.5],[-1.2]])b.rbox(.18,sy-5,.14,.04,[X1+.02,(sy+5)/2,z],blk);
 for(let i=0;i<15;i++){const y=5.9+i*1.78;b.rbox(4.6,1.66,8.6,.12,[X1-3,y,.15],iron,null,1);b.cyl(.27,.1,[X1-.68,y,.15],zinc,[0,0,90],{seg:12})}
 for(const z of[2.5,-2.2])b.bar([X1-3,4,z],[X1-3,H-1,z],.35,zinc);b.bar([X1-3,30,.15],[X1-3,60,.15],.45,zinc);
 b.bar([X1-.8,16.58,.15],[X1+.9,16.58,.15],.2,zinc,{seg:10});b.pipe([[X1+.8,16.58,.15],[X1+1.1,16.1,.15],[X1+1,14.5,.35]],.13,zinc,.3,{sides:7});
 pic(8.4,27,[X1+.07,47.4,0],[0,90,0],[0,0,600,1920]);pic(1.75,28,[X1+.07,19,-2.25],[0,90,0],[620,0,110,1640]);pic(1.75,12,[X1-C/2+.07,47,-F-C/2-.07],[0,135,0],[755,0,165,1150]);
 for(const s of[-1,1])for(const y of[8,34.5,61])bolt(X0+1.1,y,s*(F+C+.03),s>0?'z':'-z',.5,.17);

 // ---- main post, overhead beam ----
 const px=y=>-9.8-.1384*(y-2.6),tilt=7.88,by=x=>66.3+.325*(x+31),ba=Math.atan(.325)*180/PI;
 b.rbox(2.6,68,2,.14,[px(36.7),36.7,0],frame,[0,0,tilt]);plate(px(2.8));
 b.rbox(38,2.5,1.75,.14,[-14.6,by(-14.6),0],frame,[0,0,ba]);b.rbox(.3,2.62,1.87,.1,[-14.6+18.95*Math.cos(ba*PI/180),by(-14.6)+18.95*Math.sin(ba*PI/180),0],blk,[0,0,ba]);
 for(const[y,l]of[[65.2,7.5],[58.5,4]])b.rbox(2.7,l,.95,.04,[px(y),y,0],blk,[0,0,tilt]);
 // joint plates between beam and post
 for(const s of[-1,1])b.rbox(7.6,2.72,.2,.06,[-18.6,by(-18.6),s*1.08],frame,[0,0,ba]);for(const x of[-21.4,-17.6])thru(x,by(x)+.3,1.18,.17);b.rbox(6,.22,2.2,.06,[-18.6,by(-18.6)-1.38,0],frame,[0,0,ba]);for(const x of[-21,-16.2])b.group([x,by(x)-1.5,0],[180,0,-ba],()=>bolt(0,0,0,'y',.5,.3));
 const P={1:[-30.9,by(-30.9)+.5],2:[-25.7,by(-25.7)],3:[-15.1,by(-15.1)],4:[-11.3,68.2],5:[-20.9,64.9],6:[-22.4,55.6],7:[-21.95,50],9:[-16.9,17.6],10:[px(10),10],11:[14.4,10.2],12:[19.75,11],13:[-21.9,5.2],0:[-1.32,by(-1.32)]};
 for(const k of[1,2,3,0]){const[x,y]=P[k];pulley(x,y);for(const s of[-1,1]){b.group([x,by(x),0],[0,0,ba],()=>b.rbox(4.4,.06,.95,.02,[0,s*1.26,0],blk));}thru(x,by(x),.9,.27)}
 pic(2.1,1.35,[-5,by(-5)+.1,.91],[0,0,ba],[940,700,360,230]);
 // ---- front tube with its sleeve, cross arm, pec pivot ----
 b.rbox(2.5,5.5,2.5,.14,[-7.7,71.65,0],frame);thru(-7.7,73.9,1.27,.28);b.bar([-7.7,70,0],[-7.5,56.6,0],1.05,frame,{seg:28});b.cyl(1.1,.3,[-7.5,56.5,0],blk);
 pulley(...P[4]);for(const s of[-1,1]){b.rbox(3.2,1.7,.16,.07,[-9.9,68.2,s*.62],frame);}b.rbox(.2,1.9,1.5,.05,[-8.72,68.2,0],frame);thru(...P[4],.72,.26);
 pulley(...P[5]);for(const s of[-1,1])b.rbox(1.6,3.3,.16,.07,[-20.75,65.7,s*.62],frame,[0,0,tilt]);b.rbox(1.6,1.6,1.4,.1,[-19.7,66.7,0],frame,[0,0,tilt]);thru(...P[5],.72,.26);
 const armY=x=>59.5+.1*(x+17.6);b.beam([-17.6,59.5,0],[-8.2,60.4,0],2,1.6,frame);for(const s of[-1,1]){b.rbox(1.5,2.5,.2,.05,[-15.9,59.6,s*.9],frame,[0,0,6]);b.rbox(.9,2.5,.22,.05,[-12.1,60,s*.95],frame,[0,0,6])}
 for(const x of[-12.2,-11])for(const s of[-1,1]){bolt(x,armY(x)+1.05,s*.45,'y',.5,.22)}b.bar([-12.1,57.9,0],[-12.1,62.2,0],.2,blk);bolt(-12.1,58.6,0,'y',.5,.3);
 for(const[y,m]of[[61.6,zinc],[57.9,frame]]){const s=Sh([[-1.5,-2],[-1.1,-6.3],[-.2,-6.9],[1.1,-6.5],[1.5,-2],[1.7,0],[1.5,2],[1.1,6.5],[-.2,6.9],[-1.1,6.3],[-1.5,2]].map(q=>new THREE.Vector2(...q)));b.extrude(s,.22,[-7.2,y,0],y>60?frame:m,[-90,0,0],{bevel:.05})}
 for(const s of[-1,1]){for(const z of[2.3,5.4]){bolt(-6.6,61.7,s*z,'y',.5,.3,zinc);bolt(-7.9,61.7,s*z,'y',.5,.24,zinc);if(z<3)b.pipe([[-7.9,61.75,s*3.1],[-5.6,61.75,s*3.1],[-5.6,57.6,s*3.1],[-7.9,57.6,s*3.1]],.15,zinc,.4,{sides:6})}b.group([-6.6,57.8,s*2.3],[180,0,0],()=>bolt(0,0,0,'y',.5,.28))}
 bolt(-7.6,63.6,1.02,'z',.5,.24);b.tube(Array.from({length:14},(_,i)=>{const a=i/13*PI*1.75;return[-7+.95*Math.cos(a),63.9+.95*Math.sin(a),1.15+.25*Math.sin(a)]}),.05,zinc,{sides:6});b.bar([-6.4,63,.2],[-5.1,63.2,.3],.14,zinc);
 // ---- pec arms ----
 for(const s of[-1,1]){const K=[-6.6,59.7,s*12],E=[-4.7,29.7,s*17.3],at=q=>K.map((v,i)=>v+(E[i]-v)*q);
  b.pipe([[-6.9,59.7,s*1.3],K,E],1.02,frame,5,{sides:4}).geometry=(()=>{const c=new THREE.CurvePath(),V=(a)=>new THREE.Vector3(...a),u=at(.17);c.add(new THREE.LineCurve3(V([-6.9,59.7,s*1.2]),V([-6.7,59.7,s*8])));c.add(new THREE.CubicBezierCurve3(V([-6.7,59.7,s*8]),V([-6.65,59.7,s*10.8]),V(at(.035)),V(u)));c.add(new THREE.LineCurve3(V(u),V(E)));return new THREE.TubeGeometry(c,36,1.02,22,false)})();
  const dir=new THREE.Vector3(...E).sub(new THREE.Vector3(...K)).normalize(),q=new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,-1,0),dir);
  b.lathe(foamRoll(9.6),at(.625),foam,null,28).quaternion.copy(q);b.cyl(1.06,.12,at(1),blk).quaternion.copy(q);
  // D handle
  const a=at(.835),e=at(.975),i=-s;b.pipe([a,[a[0]+.1,a[1]+.1,a[2]+i*6.9],[e[0]+.1,e[1]+.3,e[2]+i*6.9-i*.4],e],.5,bar,2.3,{sides:16});for(const p of[a,e]){bolt(p[0],p[1],p[2]+s*1,s>0?'z':'-z',.5,.26);b.cyl(.62,.2,[p[0],p[1]+.02,p[2]+i*1.06],bar,[90,0,0],{seg:18})}
  // swivel pulley that feeds this arm
  const z=s*2.3,c=[-17.1,57.2];pulley(...c,z);for(const k of[-1,1])strip([c[0],c[1]],[-20,57.2],1.7,.16,z+k*.62,frame);bolt(...c,z+s*.7,s>0?'z':'-z',.5,.3);b.bar([-20.2,55.7,z],[-20.2,58.7,z],.26,blk,{seg:10});b.cyl(.5,.12,[-20.2,58.4,z],zinc,null,{seg:14});b.cyl(.4,.35,[-20.2,55.7,z],blk,null,{seg:6});
  b.bar([-18.69,54,z],[-16.9,24.1,s*.22],.1,cable,{seg:7});rope([[-18.69,54],[c[0],c[1],1],[-13.4,59.6]],z*.999,.1);b.bar([-13.6,59.6,z],[-12.6,59.7,z*.8],.2,zinc,{seg:8});b.bar([-12.9,59.65,z*.9],[-11.6,59.8,s*1.1],.28,zinc,{seg:6});bolt(-11.8,59.85,s*1.05,s>0?'z':'-z',.5,.34);b.bar([-11,61.3,s*1],[-7,61.4,s*2.2],.12,cable,{seg:8})}
 b.rbox(.5,2.4,6,.1,[-19.5,57.2,0],frame);
 // ---- floating pulleys on the drilled link ----
 pulley(...P[6]);pulley(...P[7]);for(const s of[-1,1])strip([P[6][0],P[6][1]],[-21.6,46.6],1.6,.17,s*.6,frame,[[.49,.2],[.72,.27],[.83,.27],[.94,.27]]);thru(...P[6],.7,.3);thru(...P[7],.7,.28);b.rbox(2.6,.9,.16,.06,[-22.8,50,.78],frame);b.rbox(.18,.9,1.7,.05,[-24.1,50,0],frame);b.rbox(1.2,.9,.16,.06,[-22.9,54.2,.78],frame,[0,0,-35]);
 rope([[.4,by(-1.32)-1],[...P[0],-1],[...P[3],-1],[...P[4],1],[...P[5],-1],[...P[6],1],[...P[2],-1],[...P[1],-1],[-32.6,62]]);
 rope([[px(32)-1.9,32.2],[...P[7],-1],[...P[13],-1],[...P[9],1],[...P[10],-1],[...P[11],-1],[...P[12],-1],[22.2,9.5]]);
 b.ball(.5,[px(32)-1.9,32,0],blk);b.bar([px(32)-1.9,32,0],[px(32)-1,32,0],.22,blk);b.cyl(.2,1,[px(32)-1.95,32.8,0],zinc,null,{seg:8});
 // double cable pulley above the floor
 pulley(...P[9]);for(const s of[-1,1]){b.rbox(1.2,4.4,.15,.06,[-16.9,19,s*.62],frame);b.bar([-16.9+s*.15,21.4,s*.4],[-16.9+s*.15,24.2,s*.22],.2,blk,{seg:8});}thru(...P[9],.7,.28);b.rbox(1.2,.25,1.4,.05,[-16.9,21.2,0],frame);b.bar([-18,21.7,0],[-15.8,21.7,0],.16,blk,{seg:8});for(const s of[-1,1])b.cyl(.36,.4,[-16.9+s*.95,21.7,0],blk,[0,0,90],{seg:6});
 pulley(...P[13],0,1);for(const s of[-1,1])b.rbox(1.5,3.4,.2,.08,[-21.9,4.4,s*.7],frame);thru(...P[13],.8,.28);
 // ---- low pulleys in the post and leg ----
 pulley(...P[10],0,1);thru(...P[10],1.02,.34);b.rbox(2.72,4.6,.98,.04,[...P[10],0],blk,[0,0,tilt]);
 // ---- back pad and seat ----
 const vinyl=mat({map:drawTex(512,1024,(c,W,H)=>{c.fillStyle='#1a1b1d';c.fillRect(0,0,W,H);const nr=()=>(r(-1,1)+r(-1,1)+r(-1,1))/3;for(let i=0;i<900;i++){const q=r()<.5?-1:1,x=W*(.5+q*(.268+.07*nr())),y=H*r(),a=Math.pow(r(),3);c.strokeStyle=`rgba(188,188,180,${.08+a*.6})`;c.lineWidth=r(.5,1.3)+a*.7;c.beginPath();c.moveTo(x,y);c.lineTo(x+r(-2.5,2.5),y+r(-1,1)*(2+a*9));c.stroke()}for(let i=0;i<26;i++){const q=r()<.5?-1:1,x=W*(.5+q*r(.22,.4)),y=H*r();c.strokeStyle=`rgba(5,5,6,${r(.3,.7)})`;c.lineWidth=r(1,2.2);c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+r(-9,9),y+20,x+r(-16,16),y+r(24,70));c.stroke()}}),roughness:.34,bumpMap:TEX.smudge(),bumpScale:2,side:S2});
 const plain=e=>{e.geometry.attributes.uv.array.fill(.01)};
 const pad=(L,T,Wf,gf)=>{const se=(a,n)=>Math.pow(Math.max(0,1-Math.pow(Math.abs(a),n)),1/n),sm=a=>{const q=Math.abs(a);return Math.sign(a)*(1-Math.pow(1-q,2.6))},arc=(s,c)=>{const e=Math.max(0,(1-Math.abs(s))*L/2);return e>=c?0:c-Math.sqrt(c*c-(c-e)*(c-e))},W=s=>Wf(s)-arc(s,1.9),k=s=>1-arc(s,1),top=(x,s)=>{const w=W(s)||1e-4;return T*.5*k(s)*se(Math.min(1,Math.abs(x)/w),5)*(1+.09*(1-s*s)*(1-(x/w)**2))},g=s=>Math.min(gf(s),W(s)*.975);
  const nv=40,bb=(side)=>b.surface((u,v)=>{const s=sm(v*2-1),w=W(s),x=g(s)+(w-g(s))*(1-Math.pow(1-u,2.6));const wr=.03*Math.sin(s*31+x*3)*Math.sin(s*13)*(1-u);return[top(x,s)+wr*k(s),s*L/2,side*x]},vinyl,12,nv),
   un=b.surface((u,v)=>{const s=sm(v*2-1),w=W(s),x=sm(u*2-1)*w;return[-top(x,s)*.92,s*L/2,x]},vinyl,12,nv);
  for(const q of[bb(1),bb(-1),un]){const u=q.geometry.attributes.uv,p=q.geometry.attributes.position;for(let i=0;i<u.count;i++)u.setXY(i,.5+Math.sign(p.getZ(i))*(Math.abs(p.getZ(i))+T/2-p.getX(i))/20,.5+p.getY(i)/L)}
  b.surface((u,v)=>{const s=sm(v*2-1),x=(u*2-1)*g(s);return[top(x,s)+.012,s*L/2,x]},grey,10,nv,{inches:[8,L]});
  for(const q of[-1,1])plain(b.tube(Array.from({length:44},(_,i)=>{const s=sm(i/43*1.97-.985);return[top(g(s),s)+.015,s*L/2,q*g(s)]}),.055,vinyl,{seg:44,sides:5}));
  const rimPts=[];for(const q of[1,-1]){for(let i=0;i<30;i++){const s=q*sm(i/29*2-1);rimPts.push([0,s*(L/2+.02),q*(W(s)+.02)])}rimPts.push([0,q*(L/2+.02),q*W(1)*.5],[0,q*(L/2+.02),-q*W(1)*.5])}plain(b.tube(rimPts,.075,vinyl,{seg:130,sides:5,closed:true}))};
 const pc=33.6;b.group([px(pc)+1.35+1.65,pc,0],[0,0,tilt],()=>{pad(22.5,3.1,s=>5.75-.95*s-.55*s*s*(s>0?1:.4),s=>3.75-.7*s);pic(3.2,3.75,[1.72,4.6,0],[0,90,0],[930,60,500,586]);b.rbox(.6,19,7.5,.15,[-1.5,0,0],blk);for(const y of[-7,7])thru(-2.6,y,1.03,.28)});
 b.bar([px(17.2)+1,17.2,0],[15.6,17.2,0],1,frame,{seg:26});b.rbox(.25,5,2.6,.06,[px(17.2)+1.48,17.2,0],frame,[0,0,tilt]);for(const y of[15.4,19])bolt(px(y)+1.55,y,0,'x',.5,.3),bolt(px(y)-1.35,y,0,'-x',.5,.3);
 b.group([2.6,19.95,0],[0,0,88.6],()=>pad(17.2,3.4,s=>5.7+.35*s-.25*s*s,s=>3.9+.3*s));b.rbox(13,.6,8,.15,[2.6,18.5,0],blk);for(const x of[-2,7])b.rbox(1.6,.8,4.4,.1,[x,18,0],frame);
 // ---- leg developer ----
 const fx=y=>13.1+.165*(y-2.6);plate(fx(2.8));
 {const A=new THREE.Vector3(fx(2.8),2.8,0),B=new THREE.Vector3(fx(24),24,0),L=A.distanceTo(B),e=b.lathe([[.98,L/2-3],[.98,L/2],[.98,L/2],[1.17,L/2],[1.17,L/2],[1.17,-L/2]],A.clone().lerp(B,.5),frame,null,28);e.rotation.z=-Math.atan(.165);b.cyl(1.03,.1,[fx(22),22,0],blk,[0,0,-9.4])}
 pulley(...P[11],0,1);thru(...P[11],1.15,.34);thru(...P[12],1.12,.34);pulley(...P[12],0,1);
 const T=[20.8,20.9],Q=[19.45,8.1];for(const s of[-1,1])strip([fx(23)-.1,22.9],T,2.3,.22,s*1.3,frame);b.rbox(1.6,.2,2.6,.05,[18.6,23,0],frame,[0,0,-25]);
 b.bar([T[0]+.12,T[1]+1.1,0],[Q[0],Q[1]-.3,0],1.1,frame,{seg:26});b.ball(1.1,[T[0]+.12,T[1]+1.05,0],blk,[1,.35,1]);thru(...T,1.43,.36);
 bolt(fx(17.2)-.9,18.6,.6,'-x',.5,.27);bolt(fx(15)-.95,15,.6,'-x',.5,.27);for(const y of[19.8,13.6])for(const s of[-1,1])b.cyl(.36,.05,[fx(y),y,s*1.165],blk,[90,0,0],{seg:16});
 b.lathe([[0,3.7],[.4,3.7],[.55,3.55],[.97,.5],[.97,0]],[15.55,17.2,0],frame,[0,0,-90],24);
 b.bar([Q[0],Q[1],-8.2],[Q[0],Q[1],8.2],.72,frame,{seg:20});b.rbox(2.2,2,2,.3,[...Q,0],frame);for(const s of[-1,1])b.lathe(foamRoll(7.7,1.9,.62),[...Q,s*5.2],foam,[90,0,0],28);
 b.ball(.85,[22.4,9.5,0],blk);b.bar([23.1,9.5,0],[23.9,9.5,0],.22,zinc,{seg:10});b.ring(.42,.1,[24.2,9.5,0],zinc,[90,0,0]);
 // ---- lat bar, chain and clips ----
 const cx=.4,ly=by(-1.32)-1.6;b.ball(.95,[cx,ly,0],blk);b.cyl(.2,.8,[cx,ly-1.1,0],zinc);
 const loop=(W,L,R,at,rot,k=1)=>{const p=[];for(let i=0;i<20;i++){const a=i/20*PI*2,y=Math.sin(a),q=k!==1?1+(k-1)*(y+1)/2:1;p.push([Math.cos(a)*W*q,y*W+Math.sign(y)*(L/2-W)*Math.min(1,Math.abs(y)*3),0])}return b.group(at,rot,()=>b.tube(p,R,zinc,{closed:true,seg:26,sides:6}))};
 let y=ly-3;loop(.72,3.6,.17,[cx,y,0],[0,12,0],.62);b.bar([cx+.5,y-1,.05],[cx+.42,y+.6,.05],.2,zinc,{seg:8});y-=2.15;
 for(let i=0;i<7;i++){loop(.42,1.55,.14,[cx+.12*Math.sin(i*2.1),y,.08*Math.cos(i*1.7)],[i%2?4:-6,i%2?78:-8,i%3*4-4]);y-=1.02}const yb=y;
 for(let i=0;i<4;i++)loop(.42,1.55,.14,[cx+.62+.12*Math.sin(i*2),yb+1.6+i*1.04,.35],[8,i%2?20:105,i%2*9-4]);for(let i=0;i<2;i++)loop(.42,1.5,.14,[cx-.5,yb+2+i*1.1,-.3],[0,i?70:-15,8]);
 const LY=60.2;loop(.62,yb+.5-LY-1.1,.16,[cx-.05,(yb+.5+LY+1.1)/2,0],[0,60,0],.7);
 b.group([cx,LY,0],[0,3,0],()=>{const p=[[0,0],[2.3,-.15],[4.6,-1.4],[7,-3.1],[8.4,-3.5],[9.8,-2.9],[11.7,-1.1],[13.4,-.3],[15,-.75],[17.4,-2.35],[20.5,-4.4]];b.tube([...p.slice(1).reverse().map(q=>[0,q[1],-q[0]]),...p.map(q=>[0,q[1],q[0]])],.53,bar,{seg:90,sides:14});
  for(const s of[-1,1]){const A=new THREE.Vector3(0,-2.42,s*17.5),B=new THREE.Vector3(0,-4.45,s*20.6),e=b.lathe([[0,-1.95],[.45,-1.93],[.66,-1.75],[.7,-1.5],[.66,0],[.7,1.5],[.66,1.85],[.52,1.9]],A.clone().lerp(B,.5),foam,null,18);e.quaternion.setFromUnitVectors(new THREE.Vector3(0,-1,0),B.sub(A).normalize())}
  const s=Sh();s.moveTo(-2.1,-.2);s.lineTo(-1.9,1.2);s.quadraticCurveTo(-1.7,1.7,-1.2,1.7);s.lineTo(1.2,1.7);s.quadraticCurveTo(1.7,1.7,1.9,1.2);s.lineTo(2.1,-.2);s.closePath();for(const x of[-1.15,0,1.15]){const q=new THREE.Path();q.absarc(x,x?.95:1.2,x?.32:.26,0,PI*2,true);s.holes.push(q)}b.extrude(s,.3,[0,.2,0],bar,[0,90,0],{bevel:.05})});
 return b.g}
