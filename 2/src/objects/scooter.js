// Black electric kick scooter, stem folded back over the deck. Front wheel at -x, handlebar at +x.
export default function(kit,{w,h,d}){const{builder,M,mat,TEX,THREE,drawTex,pixelTex,rng,noise}=kit,b=builder(),PI=Math.PI;
 const sr=rng(41),lines=Array.from({length:26},()=>[sr(0,512),sr(0,512),sr(-.5,.5),sr(14,70),sr(.2,.6)]),
  scuff=pixelTex(512,512,(x,y)=>{let v=.84+.14*noise(x,y);for(const[a,c,k,l,q]of lines){const t=x-a;if(t>0&&t<l&&Math.abs(y-c-t*k)<.7)v+=q}const g=Math.min(255,v*225);return[g,g,g]},{inches:14,color:true}),
  grey=mat({color:'#5b5c5f',map:scuff,roughness:.5,metalness:.35,roughnessMap:TEX.smudge(),bumpMap:TEX.grain(),bumpScale:.12}),
  blk=M.plastic('#17181a',.5),gloss=M.gloss('#1d1e20'),steel=M.metal('#aab0b5',.32),white=mat({color:'#f1f1ec',roughness:.38}),red=mat({color:'#b3122f',roughness:.35}),
  rub=M.rubber('#141517'),dark=rub;
 const tread=pixelTex(1024,128,(x,y)=>{const k=(x%32)/32,v=y/128,q=Math.abs(v-.5);if(q>.36)return .62+.05*noise(x,y);const s=(k+q*1.6)%1;return s<.11&&q>.16?.25:.8+.1*noise(x*2,y*2)},{inches:1}),
  tire=mat({color:'#ffffff',map:pixelTex(512,64,(x,y)=>{const q=Math.abs(y/64-.5),n=noise(x,y*2)*.5+.5,g=q<.3?44+24*n:30+9*n;return[g,g*.99,g*.97]},{inches:1,color:true}),roughness:.84,bumpMap:tread,bumpScale:2}),
  matTop=mat({color:'#ffffff',roughness:.92,map:pixelTex(256,256,(x,y)=>{const n=Math.max(0,noise(x,y)),g=23+34*n*n+6*noise(x*5,y*5);return[g,g,g*.97]},{inches:17,color:true}),bumpMap:pixelTex(128,128,(x,y)=>{const a=(x+y)%32,c=(x-y+128)%32;return a<5||c<5?.95:.3},{inches:1}),bumpScale:2.2});
 const rb0=b.rbox;b.rbox=(w,h,d,r,at,m,rot,seg=2)=>rb0(w,h,d,r,at,m,rot,seg);
 const mk=()=>{const s=new THREE.Shape();s.isShape=true;return s};
 const ring=(R,r,at,m,rot=[90,0,0],sg=30)=>b.add(new THREE.TorusGeometry(R,r,5,sg),m,at,rot);
 // screw head facing +y of its own frame
 const bolt=(at,r=.2,rot=null,m=steel)=>{b.group(at,rot,()=>{b.lathe([[0,0],[r,0],[r,r*.45],[r*.75,r*.75],[r*.5,r*.8],[r*.48,r*.3],[0,r*.3]],[0,0,0],m,null,10);b.cyl(r*.48,.02,[0,r*.32,0],dark,null,{seg:6})})};
 const sideBolt=(x,y,z,r=.2,m=steel)=>bolt([x,y,z],r,[z>0?90:-90,0,0],m);
 const spiral=(fn,r,m,n=90)=>b.tube(Array.from({length:n},(_,i)=>fn(i/(n-1))),r,m,{seg:n*2,sides:5});

 // ---------- wheels ----------
 const R=4.55,wheel=(x,motor)=>b.group([x,R,0],[90,0,0],()=>{
  const p=[];for(let i=0;i<=20;i++){const a=-PI*.62+i/20*PI*1.24,g=[.0,.5,-.5].some(q=>Math.abs(Math.sin(a)*1.42-q)<.09&&Math.abs(a)<1.2);p.push([R-1.12+Math.cos(a)*1.12-(g?.07:0),Math.sin(a)*1.42])}
  b.lathe(p,[0,0,0],tire,null,80);
  b.lathe([[3.0,-1.0],[3.2,-1.12],[3.42,-1.02],[3.42,-.85],[3,-.7],[2.9,0],[3,.7],[3.42,.85],[3.42,1.02],[3.2,1.12],[3.0,1.0],[2.8,.75],[2.72,0],[2.8,-.75],[3.0,-1.0]],[0,0,0],gloss,null,56);
  if(motor){b.lathe([[0,-1.2],[.9,-1.2],[1,-1.08],[2.5,-.95],[3.05,-.8],[3.05,.8],[2.5,.95],[1,1.08],[.9,1.2],[0,1.2]],[0,0,0],grey,null,48);
   for(const s of[-1,1]){for(let i=0;i<10;i++){const a=i/10*2*PI;bolt([Math.cos(a)*2.65,s*.93,Math.sin(a)*2.65],.13,s>0?null:[180,0,0])}ring(1.9,.05,[0,s*1.02,0],blk)}}
  else{b.cyl(.95,2.3,[0,0,0],grey);b.cyl(.8,.42,[0,1.3,0],grey);b.cyl(.6,.5,[0,-1.35,0],blk);b.cyl(.3,3.6,[0,0,0],steel,null,{seg:14});for(let i=0;i<6;i++)b.group([0,0,0],[0,i*60,0],()=>{b.extrude([[.7,-.42],[1.5,-.27],[2.4,-.27],[2.95,-.5],[2.95,.5],[2.4,.27],[1.5,.27],[.7,.42]],1.15,[0,0,0],grey,[90,0,0],{bevel:.1})})}
  // valve
  b.bar([2.95,0,0],[2.2,.55,0],.09,dark,{seg:10});b.bar([2.3,.48,0],[2.05,.66,0],.12,steel,{seg:10})});
 const FX=-16.1,RX=15.5,C=[-14.35,10.1,0],tilt=-18,STEER=-8;wheel(RX,false);
 // everything below the head tube is turned a little toward -z, about the tilted steering axis
 const steer=fn=>b.group(C,[0,0,tilt],()=>b.group(null,[0,STEER,0],()=>b.group(null,[0,0,-tilt],()=>b.group(C.map(q=>-q),null,fn))));
 steer(()=>wheel(FX,true));

 // curved mudguard around an axle: angles in degrees from +x, counter-clockwise in side view
 const guard=(x,r0,a0,a1,hw,drop,m,t=.13)=>{const sec=[];for(let i=0;i<=16;i++){const s=i/16*2-1;sec.push([s*hw,-drop*Math.pow(Math.abs(s),3.2)])}
  const ring=[...sec.map(q=>[q[0],q[1]]),...sec.slice().reverse().map(q=>[q[0]*(1-t/hw),q[1]-t])],n=ring.length;
  b.surface((u,v)=>{const A=(a0+(a1-a0)*u)*PI/180,e=Math.min(1,Math.min(u,1-u)*14),k=Math.round(v*n)%n,q=ring[k],w2=.9+.1*Math.sqrt(e),rr=r0+q[1]-.05*(1-e);return[x+Math.cos(A)*rr,R+Math.sin(A)*rr,q[0]*w2]},m,30,n);
  for(const a of[a0,a1]){const A=a*PI/180;b.tube(sec.map(q=>[x+Math.cos(A)*(r0+q[1]-.11),R+Math.sin(A)*(r0+q[1]-.11),q[0]*.89]),.09,m,{sides:6,seg:22})}};

 // ---------- steering column (tilted back 18 degrees) ----------
 b.group(C,[0,0,tilt],()=>{
  // fork crown, neck and head tube with a shoulder, seams and collar
  b.group(null,[0,STEER,0],()=>b.surface((u,v)=>{const a=v*2*PI,k=u<.12?u/.12:1,t=Math.max(0,(u-.12)/.88),q=t*t*(3-2*t),e=2+1.2*(1-q),hz=(2.12-.88*q)*(u<.12?.8+.2*Math.sqrt(k):1),hx=(.98+.26*q)*(u<.12?.75+.25*Math.sqrt(k):1),c=Math.cos(a),n=Math.sin(a);
   return[hx*Math.sign(c)*Math.pow(Math.abs(c),2/e),-1.15+u*2.75,hz*Math.sign(n)*Math.pow(Math.abs(n),2/e)]},blk,18,44));b.rbox(1.35,.1,2.9,.04,[0,-1.12,0],blk);ring(1.24,.06,[0,1.5,0],dark);
  b.lathe([[1.1,1.6],[1.27,1.64],[1.33,1.72],[1.33,5.35],[1.28,5.42],[1.1,5.44]],[0,0,0],grey,null,64);
  b.lathe([[1.1,5.4],[1.2,5.46],[1.2,6.1],[1.27,6.16],[1.27,6.4],[1,6.46],[0,6.46]],[0,0,0],blk,null,56);
  // badge wrapped on the front
  const badge=drawTex(512,512,(c,W,H)=>{const sh=g=>{c.beginPath();c.moveTo(24+g,418-g);c.lineTo(24+g,346+g*.6);c.lineTo(80+g,318);c.lineTo(80+g,250);c.arc(272,232,192-g,PI,0);c.lineTo(464-g,330);c.bezierCurveTo(452-g,440,380,490-g,290,490-g);c.bezierCurveTo(200,490-g,150,460-g,118,418-g);c.closePath()};
   sh(0);c.fillStyle='#e8edf0';c.fill();sh(13);c.fillStyle='#223f63';c.fill();c.strokeStyle='#dfe7ec';c.lineCap='round';
   for(const[r,l,p,q]of[[150,9,.86,2.06],[118,17,.8,2.14],[74,10,.0,2]]){c.lineWidth=l;c.beginPath();c.arc(272,232,r,PI*p,PI*q);c.stroke()}c.beginPath();c.arc(272,232,44,0,7);c.fillStyle='#f4f7f9';c.fill();
   c.fillStyle='#e8edf0';c.fillRect(37,340,414,74);c.fillStyle='#1b3658';c.fillRect(37,350,409,54);c.fillStyle='#e6edf2';let x=62;for(const q of[34,26,32,14,36,28,30,24,32]){c.fillRect(x,360,9,34);c.fillRect(x,q%3?360:385,q,9);c.fillRect(x+q-9,q%4?374:360,9,q%4?20:34);x+=q+12}
   c.lineWidth=7;for(const[y,l]of[[432,96],[454,62]]){c.beginPath();c.moveTo(284-l,y);c.lineTo(284+l,y);c.stroke()}});
  b.surface((u,v)=>{const a=(u-.5)*1.72;return[-1.352*Math.cos(a),3.6+(v-.5)*2.25,1.352*Math.sin(a)]},mat({map:badge,roughness:.35,transparent:true,polygonOffset:true,polygonOffsetFactor:-2}),24,4);
  // hinge: clamp plate, two ears, knuckle barrel
  b.rbox(2.5,.34,2.9,.14,[.1,6.62,0],blk,null,3);b.rbox(1.5,.3,3.3,.12,[-.35,6.95,0],gloss,null,3);
  for(const s of[-1,1]){b.extrude([[-1,6.7],[-1.05,7.6],[-.75,8.4],[-.1,8.85],[.75,8.75],[1.25,8.1],[1.3,6.7]],.42,[0,0,s*.98],blk,null,{bevel:.08});bolt([-.95,6.82,s*1.25],.2);sideBolt(.2,7.85,s*1.2,.33);ring(.5,.06,[.2,7.85,s*1.2],gloss,[0,0,0])}
  b.cyl(.72,1.5,[.2,7.85,0],gloss,[90,0,0]);b.cyl(.26,2.7,[.2,7.85,0],steel,[90,0,0],{seg:18});
  // silver latch pieces on the left of the lever
  b.rbox(.5,.3,.7,.08,[-1.08,7.75,-.72],steel,[0,0,8]);b.rbox(.45,.2,.8,.07,[-1.12,7.28,-.8],steel);b.rbox(.4,.22,.75,.07,[-1.1,7.15,.85],gloss);
  // white lever: round head, straight arm, lip, pivot screw
  b.group([-1.42,7.35,.16],[0,0,-3],()=>{b.group(null,[0,-90,0],()=>b.group([0,-.12,0],[0,0,-4],()=>{
   const s=mk();s.moveTo(-.4,-1.1);s.quadraticCurveTo(-.4,-1.28,-.24,-1.28);s.lineTo(.22,-1.28);s.quadraticCurveTo(.38,-1.28,.38,-1.1);s.lineTo(.4,.66);s.absarc(.2,1.3,.72,-1.2,PI+.35,false);s.lineTo(-.4,.82);s.closePath();
   b.extrude(s,.46,[0,0,0],white,null,{bevel:.09,seg:14});b.cyl(.22,.1,[.2,1.3,.24],white,[90,0,0],{seg:24});b.rbox(.26,.34,.5,.08,[-.48,1.05,0],white)}))});
  bolt([-1.2,9.0,-.1],.17,[0,0,50]);b.bar([-.5,8.6,-.1],[-1.2,9.0,-.1],.1,steel,{seg:10});
  // fork arms down both sides of the tyre, and axle nuts
 });
 steer(()=>{for(const s of[-1,1]){const z=s*1.72;
  b.pipe([[-14.5,10.3,s*.9],[-14.9,9.2,s*1.72],[-15.75,6.2,z],[FX+.02,R,z]],.4,blk,.9,{sides:14});
  b.extrude([...Array.from({length:17},(_,i)=>{const a=PI*(.96+i/16*1.08);return[Math.cos(a)*.86,Math.sin(a)*.86]}),[.66,1.45],[.5,1.68],[-.1,1.68],[-.3,1.45]],.42,[FX,R,z],blk,null,{bevel:.1});
  b.cyl(.6,.08,[FX,R,s*1.97],steel,[90,0,0],{seg:28});if(s>0)b.lathe([[.5,0],[.5,.2],[.42,.42],[.22,.55],[0,.58]],[FX,R,2],steel,[90,0,0],24);
  else b.lathe([[.62,0],[.6,.35],[.45,.55],[0,.58]],[FX,R,-1.95],blk,[-90,0,0],28)}
 guard(FX,5.15,38,132,1.33,.8,gloss);
 
 // motor lead down the right side of the fork with its metal sleeve
 b.tube([[-14.85,11.35,-.95],[-15.2,10.75,-1.35],[-15.55,9.95,-1.95],[-15.75,9.2,-2.4]],.17,steel,{sides:10});b.add(new THREE.SphereGeometry(.2,12,8),steel,[-14.85,11.35,-.95]);
 b.tube([[-15.75,9.25,-2.37],[-15.85,8.4,-2.55],[-15.85,6.4,-2.55],[-16,5.3,-2.45],[-16.08,4.7,-2.2]],.14,dark,{sides:9});
 b.lathe([[.17,-1.5],[.34,-1.4],[.42,-1.2],[.42,-.1],[.36,0],[.42,.1],[.42,.85],[.3,1.15],[.18,1.35]],[-15.85,7.35,-2.55],blk,null,22);for(const y of[6.4,7.35,8.1])ring(.42,.045,[-15.85,y,-2.55],dark);
 b.tube([[-15.7,8.5,-2.65],[-15.2,9.8,-2.85],[-14.5,11.2,-2.85],[-13.9,12.5,-2.6]],.09,grey,{sides:8});b.bar([-14,12.3,-2.64],[-13.75,12.8,-2.5],.15,steel,{seg:12});

 });
 // ---------- neck and deck ----------
 b.group(null,null,()=>{const path=new THREE.CatmullRomCurve3([[-13.9,11.6],[-12.4,10.3],[-10.9,8.2],[-9.6,6.5],[-8.2,5.8],[-6.2,5.7]].map(q=>new THREE.Vector3(q[0],q[1],0)));
  b.surface((u,v)=>{const p=path.getPoint(u),t=path.getTangent(u),a=v*2*PI,e=3,c=Math.cos(a),s=Math.sin(a),hw=1.02+1.35*u*u,hh=1.05+.1*u,z=hw*Math.sign(c)*Math.pow(Math.abs(c),2/e),n=hh*Math.sign(s)*Math.pow(Math.abs(s),2/e);return[p.x-t.y*n,p.y+t.x*n,z]},grey,24,36)});
 const DX=1.2,DL=19.6,top=6.95,half=[[-2.85,top],[-3.1,top-.12],[-3.3,top-.5],[-3.3,top-1.25],[-3.12,top-1.4],[-3.12,top-1.6],[-3.3,top-1.75],[-3.15,top-2.3],[-2.6,top-2.75]],sec=[...half,...half.map(q=>[-q[0],q[1]]).reverse()];
 b.extrude(sec,DL,[DX,0,0],grey,[0,90,0],{bevel:.12});
 b.group(null,null,()=>{const q=(L,W,r)=>{const s=mk();s.moveTo(-L+r,-W);s.lineTo(L-r,-W);s.quadraticCurveTo(L,-W,L,-W+r);s.lineTo(L,W-r);s.quadraticCurveTo(L,W,L-r,W);s.lineTo(-L+r,W);s.quadraticCurveTo(-L,W,-L,W-r);s.lineTo(-L,-W+r);s.quadraticCurveTo(-L,-W,-L+r,-W);return s};
  b.extrude(q(9.3,2.85,.7),.16,[DX,top+.17,0],rub,[-90,0,0],{bevel:.05});b.extrude(q(8.9,2.5,.5),.12,[DX,top+.24,0],matTop,[-90,0,0],{bevel:.03});
  b.extrude(q(8.8,2.3,.4),.14,[DX,top-2.88,0],blk,[90,0,0],{bevel:.04});for(const x of[-8.2,-4.1,0,4.1,8.2])for(const s of[-1,1])bolt([DX+x,top-2.95,s*2],.14,[180,0,0])});
 for(const s of[-1,1]){// end caps, orange reflectors, charging port
  if(s>0){b.rbox(.5,2.6,6.35,.22,[DX+9.95,top-1.38,0],blk,null,3);for(const z of[-2.5,2.5])bolt([DX+10.18,top-1.2,z],.15,[0,0,-90])}else b.rbox(3.4,3.1,7.3,1.1,[DX-9.45,top-1.42,0],grey,null,6);
  b.rbox(1.7,.42,.1,.04,[DX-6.5,top-.88,s*3.42],mat({color:'#c9701c',roughness:.2,clearcoat:.6}));}
 b.cyl(.38,.14,[DX-4.6,top-.88,3.44],rub,[90,0,0],{seg:28});b.rbox(.3,.14,.18,.05,[DX-4.6,top-.36,3.42],rub);
 // rear arms, cross plate, axle
 for(const s of[-1,1]){b.extrude([[10.6,6.5],[12.6,6.2],[14.6,5.35],[16.1,5.3],[16.4,4.6],[16,3.85],[14.8,3.8],[12.8,4.35],[10.6,4.4]],.42,[0,0,s*1.85],grey,null,{bevel:.09});
  b.rbox(2,2,1.3,.2,[11.4,5.45,s*1.45],blk,null,3);b.cyl(.38,.32,[RX,R,s*2.2],steel,[90,0,0],{seg:6});b.cyl(.2,.6,[RX,R,s*2.22],steel,[90,0,0],{seg:14});b.cyl(.56,.07,[RX,R,s*2.08],steel,[90,0,0],{seg:28});sideBolt(11.8,5.4,s*2.06,.17);sideBolt(12.9,5.2,s*2.06,.17)}
 // disc brake and caliper
 {const s=mk();s.absarc(0,0,2.1,0,2*PI);const hole=(x,y,r)=>{const p=new THREE.Path();p.absarc(x,y,r,0,2*PI,true);s.holes.push(p)};hole(0,0,.6);for(let i=0;i<18;i++){const a=i/18*2*PI;hole(Math.cos(a)*(1.78+(i%2?.1:-.1)),Math.sin(a)*(1.78+(i%2?.1:-.1)),.1)}for(let i=0;i<6;i++){const a=i/6*2*PI;hole(Math.cos(a)*1.12,Math.sin(a)*1.12,.3)}
  b.extrude(s,.08,[RX,R,1.45],steel,null,{bevel:0,seg:10});b.rbox(1.1,1.5,.75,.18,[13.95,6.05,1.45],blk,[0,0,38],3);for(const y of[5.75,6.4])sideBolt(13.95,y,1.82,.14)}
 b.tube([[14.2,6.8,1.5],[13.2,7.4,1.9],[11.8,6.6,2.6],[10.8,5.6,2.4]],.1,dark,{sides:8});
 // rear mudguard with tail light and hook
 guard(RX,5.0,4,150,1.5,.8,blk);
 b.group([RX+4.5,R+2.0,0],[0,0,-66],()=>{b.rbox(1.1,.36,1.5,.14,[0,.16,0],blk);b.rbox(.85,.14,1.25,.06,[0,.34,0],red)});
 b.group([RX-.6,R+4.86,0],[0,0,7],()=>{b.rbox(1.5,.26,1.1,.1,[0,.1,0],blk);b.tube([[-.3,.2,0],[-.35,.75,0],[.05,1,0],[.45,.85,0]],.13,steel,{sides:10});b.add(new THREE.SphereGeometry(.13,10,8),steel,[.45,.85,0]);bolt([.5,.22,.3],.13);bolt([.5,.22,-.3],.13)});
 for(const s of[-1,1])b.tube([[RX,R+.5,s*2.1],[RX+1.2,R+3,s*1.85],[RX+1.42,R+4.1,s*1.6]],.09,steel,{sides:8}),sideBolt(RX+1.42,R+4.15,s*1.56,.2);
 // kickstand, folded up along the side
 b.rbox(1.5,.5,.9,.14,[-3.4,top-2.9,2.5],blk);b.cyl(.24,.9,[-3.4,top-2.95,3.1],steel,[90,0,0],{seg:18});b.pipe([[-3.4,top-2.95,3.35],[-2.4,top-2.9,3.65],[3.6,top-2.45,3.65],[4.4,top-2.7,4]],.23,blk,.6,{sides:12});b.rbox(.9,.5,.5,.14,[4.5,top-2.72,3.95],rub,[0,0,-10]);
 spiral(t=>[-3.1+t*2.4,top-3.0+Math.cos(t*44)*.16,3.0+Math.sin(t*44)*.16],.035,steel,56);

 // ---------- folded stem, hinge to handlebar ----------
 const H=[-11.7,17.6],E=[19.1,17.3],ang=Math.atan2(E[1]-H[1],E[0]-H[0])*180/PI,L=Math.hypot(E[0]-H[0],E[1]-H[1]);
 b.group([H[0],H[1],0],[0,0,ang],()=>{
  b.lathe([[0,-.2],[.9,-.2],[1.05,.1],[1.08,1.6],[1.18,1.7],[1.18,2.5],[1.08,2.62],[.9,2.7]],[0,0,0],blk,[0,0,-90],48);
  b.lathe([[.9,2.6],[.98,2.66],[.98,L-1.6],[.9,L-1.5]],[0,0,0],grey,[0,0,-90],48);
  ring(1.2,.05,[2.1,0,0],steel,[0,90,0]);for(const s of[-1,1])sideBolt(2.1,0,s*1.15,.17);
  // latch catch for the mudguard hook, under the stem end
  b.rbox(1.6,.4,.9,.12,[L-5.5,-1.05,0],blk);
  // clamp around the bar, display and headlight
  b.rbox(1.9,2.1,2.2,.4,[L-.5,0,0],blk,null,4);b.rbox(.5,1.7,3.0,.2,[L+.75,.05,0],gloss,null,4);
  b.plane(2.5,1.25,[L+1.012,.05,0],M.picture(drawTex(512,256,(c,W,H2)=>{c.fillStyle='#060708';c.fillRect(0,0,W,H2);c.fillStyle='#26292c';c.font='700 120px sans-serif';c.textAlign='center';c.fillText('88',W/2,150);c.fillRect(120,190,270,14);for(let i=0;i<5;i++)c.fillRect(120+i*56,215,44,18)}),.12),[0,90,0]);
  b.cyl(.62,.5,[L-.6,1.15,0],gloss,null,{seg:32});b.cyl(.5,.06,[L-.6,1.42,0],steel,null,{seg:28});ring(.54,.06,[L-.6,1.42,0],blk);
 });
 // handlebar
 const bx=E[0]-.1,by=E[1],X=[90,0,0];b.bar([bx,by,-7.2],[bx,by,7.2],.42,grey,{seg:28});
 for(const s of[-1,1]){const g=[];for(let i=0;i<=54;i++)g.push([.56+(i%3<2?.045:0)+(i<3||i>51?.07:0),i/54*3.8]);b.lathe(g,[bx,by,s*3.5],rub,[s*90,0,0],20);
  b.lathe([[.63,0],[.66,.1],[.6,.22],[0,.26]],[bx,by,s*7.28],blk,[s*90,0,0],32);b.cyl(.6,.34,[bx,by,s*3.3],blk,X);bolt([bx-.3,by+.5,s*3.3],.12)}
 // brake lever at -z: perch, curved blade, cable
 b.rbox(1.1,1.2,.9,.22,[bx,by+.2,-2.6],blk,null,3);bolt([bx,by+.82,-2.45],.14);b.rbox(.6,.7,1.1,.18,[bx-.15,by+1,-2.75],blk,null,3);
 b.tube([[bx-.15,by+1.1,-2.7],[bx-.1,by+1.75,-3.4],[bx,by+1.95,-4.6],[bx,by+1.75,-5.9],[bx,by+1.95,-6.9]],.2,gloss,{sides:12});b.add(new THREE.SphereGeometry(.28,16,10),gloss,[bx,by+1.97,-6.95]);
 b.cyl(.2,.5,[bx-.2,by+1.15,-2.05],steel,X,{seg:16});b.tube([[bx-.2,by+1.15,-1.9],[bx-1,by+1.5,-1],[bx-2.6,by+1.35,-.6],[bx-5,by+1.1,-.35],[2,18.6,-.2],[-.5,18.55,-.55],[-3,18.1,-1.75],[-5.2,17.8,-2],[-7,18.05,-1.35],[-8.6,18.4,-.6],[-9.9,18.4,-.45]],.1,dark,{sides:8});
 for(const x of[14,6,.8,-8.4])ring(1.04,.05,[x,17.47,0],dark,[0,90,0]);
 // thumb throttle and bell at +z
 b.cyl(.72,.75,[bx,by,2.75],blk,X);b.group([bx,by,2.75],[0,0,0],()=>{b.rbox(.38,1.35,.5,.14,[.25,-.95,.15],gloss,[0,0,16],3)});
 b.lathe([[.62,0],[.6,.25],[.4,.5],[0,.6]],[bx-.1,by+.62,1.75],steel,null,32);b.cyl(.2,.3,[bx-.1,by+.5,1.75],blk);

 // ---------- the red lead that loops out of the open hinge ----------
 b.tube([[-12.75,18.5,.45],[-13.3,18.5,1.5],[-13.6,17.3,3.6],[-13.7,15.1,4.6],[-13.6,13,3.9],[-13.2,12.1,2.3],[-12.9,12,.9]],.115,red,{sides:9,seg:54});
 b.tube([[-12.6,18.4,.5],[-13.15,18.3,1.5],[-13.45,17.05,3.4],[-13.5,15.1,4.35],[-13.4,13.1,3.75],[-13.1,12.3,2.3],[-12.9,12.2,.9]],.055,grey,{sides:6,seg:54});
 b.add(new THREE.SphereGeometry(.22,14,8),blk,[-12.95,12.05,1.0]);
 return b.g}
