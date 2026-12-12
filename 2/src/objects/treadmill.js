// "Rhythm Fun" walking pad with its U handrail, and a hex dumbbell left on the belt. Motor hood at -x, tail at +x.
export default function(kit,{w,h,d}){
 const{builder,M,mat,TEX,THREE,drawTex,rng,noise,inchUV,toCreasedNormals}=kit,b=builder(),PI=Math.PI,R=rng(41);
 const silver=mat({color:'#a9aba5',roughness:.42,metalness:.75,roughnessMap:TEX.smudge()}),
  tubeM=mat({color:'#8f9598',roughness:.36,metalness:.6,roughnessMap:TEX.smudge()}),
  alu=mat({color:'#34363a',roughness:.34,metalness:.9,roughnessMap:TEX.smudge()}),
  black=mat({color:'#050607',roughness:.3,clearcoat:.001,specularIntensity:.6,bumpMap:TEX.grain(),bumpScale:.12}),belt=mat({color:'#0c0c0c',roughness:.8,clearcoat:.001,specularIntensity:.45,bumpMap:TEX.grain(),bumpScale:.5}),
  red=mat({color:'#8a0000',roughness:.55,clearcoat:.001,specularIntensity:.3}),foam=mat({color:'#d3d4cf',roughness:.95,bumpMap:TEX.pebble(),bumpScale:1.6,side:THREE.DoubleSide}),
  steel=M.metal('#d3d6d9',.2),rubber=mat({color:'#060606',roughness:.7,clearcoat:.001,specularIntensity:.4,bumpMap:TEX.grain(),bumpScale:.3});
 const tape=mat({color:'#e6deb8',roughness:.28,opacity:.5,transparent:true,side:THREE.DoubleSide});
 // window film, console face, dumbbell mark and warning sticker share one picture, so they cost one draw call
 const sheet=document.createElement('canvas');sheet.width=sheet.height=1024;const printM=mat({map:drawTex(1,1,()=>{}),roughness:.25,clearcoat:.001,specularIntensity:.6});
 const print=(e,tex,x,y)=>{const c=tex.image,u=e.geometry.attributes.uv;sheet.getContext('2d').drawImage(c,x,y);for(let i=0;i<u.count;i++)u.setXY(i,(x+.5+u.getX(i)*(c.width-1))/1024,1-(y+.5+(1-u.getY(i))*(c.height-1))/1024);return e};
 printM.map.image=sheet;
 const ss=(a,c,x)=>{x=Math.min(1,Math.max(0,(x-a)/(c-a)));return x*x*(3-2*x)};
 // ---- hood: plan outline extruded upward with round edges, then sloped at the front and swept down onto the rails
 const split=(g,max)=>{g=g.index?g.toNonIndexed():g;const P=g.attributes.position,Q=g.attributes.normal,op=[],on=[];
  const v=i=>[P.getX(i),P.getY(i),P.getZ(i),Q.getX(i),Q.getY(i),Q.getZ(i)],mid=(p,q)=>p.map((e,i)=>(e+q[i])/2),len=(p,q)=>Math.abs(p[0]-q[0]);
  const go=(p,q,r,n)=>{const a=len(p,q),c=len(q,r),e=len(r,p),m=Math.max(a,c,e);if(m<max||n>9){for(const k of[p,q,r]){op.push(k[0],k[1],k[2]);on.push(k[3],k[4],k[5])}return}
   if(m===a){const t=mid(p,q);go(p,t,r,n+1);go(t,q,r,n+1)}else if(m===c){const t=mid(q,r);go(p,q,t,n+1);go(p,t,r,n+1)}else{const t=mid(r,p);go(p,q,t,n+1);go(t,q,r,n+1)}};
  for(let i=0;i<P.count;i+=3)go(v(i),v(i+1),v(i+2),0);
  const o=new THREE.BufferGeometry();o.setAttribute('position',new THREE.Float32BufferAttribute(op,3));o.setAttribute('normal',new THREE.Float32BufferAttribute(on,3));return o};
 /** plan outline (x,-z) standing up from y0 to y1 with a round top edge of radius r */
 const slab=(shape,y0,y1,r,seg=6)=>{const g=new THREE.ExtrudeGeometry(shape,{depth:y1-y0-r*2,bevelEnabled:true,bevelSize:r,bevelThickness:r,bevelOffset:-r,bevelSegments:seg,curveSegments:14});g.translate(0,0,y0+r);g.rotateX(-PI/2);return toCreasedNormals(g,.6)};
 const H0=1.9,H1=5.35,fy=x=>-1.5*Math.pow(Math.max(0,(-22.1-x)/2.8),1.8)-.78*ss(-17,-13.6,x),df=x=>(fy(x+.02)-fy(x-.02))/.04;
 {const s=new THREE.Shape(),X0=-24.8,X1=-16.1,XE=-13.2,Z=9.95,Y=7.05,q=1.9,c=1.1;
  s.moveTo(X0,-Z+c);s.quadraticCurveTo(X0,-Z,X0+c,-Z);s.lineTo(XE,-Z);s.lineTo(XE,-Y);s.lineTo(X1+q,-Y);s.absarc(X1+q,-Y+q,q,-PI/2,-PI,true);s.lineTo(X1,Y-q);s.absarc(X1+q,Y-q,q,PI,PI/2,true);s.lineTo(XE,Y);s.lineTo(XE,Z);s.lineTo(X0+c,Z);s.quadraticCurveTo(X0,Z,X0,Z-c);s.closePath();
  const g=split(slab(s,H0,H1,.42),.7),p=g.attributes.position,n=g.attributes.normal;
  for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),t=Math.max(0,(y-H0)/(H1-H0)),f=fy(x),k=1+f/(H1-H0);p.setY(i,y+f*t);const ny=n.getY(i)/k,v=new THREE.Vector3(n.getX(i)-ny*df(x)*t,ny,n.getZ(i)).normalize();n.setXYZ(i,v.x,v.y,v.z)}
  b.add(inchUV(g),silver)}
 // smoked window under its wrinkled protective film
 const rr=(W,H,r)=>{const s=new THREE.Shape(),x=-W/2,y=-H/2;s.moveTo(x+r,y);s.lineTo(x+W-r,y);s.quadraticCurveTo(x+W,y,x+W,y+r);s.lineTo(x+W,y+H-r);s.quadraticCurveTo(x+W,y+H,x+W-r,y+H);s.lineTo(x+r,y+H);s.quadraticCurveTo(x,y+H,x,y+H-r);s.lineTo(x,y+r);s.quadraticCurveTo(x,y,x+r,y);return s};
 const film=drawTex(1024,320,(c,W,H)=>{c.fillStyle='#08090a';c.fillRect(0,0,W,H);c.lineCap='round';
  for(let i=0;i<110;i++){const x=R(0,1)<.6?R(40,420):R(420,1000),y=R(90,250),l=R(20,90),a=R(-.5,.5)+(x<400?1.2:.5);c.strokeStyle=`rgba(190,200,200,${R(.03,.16)})`;c.lineWidth=R(1,3.5);c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+l*.5*Math.cos(a)+R(-9,9),y+l*.5*Math.sin(a),x+l*Math.cos(a),y+l*Math.sin(a));c.stroke()}
  c.strokeStyle='rgba(205,210,205,.42)';c.lineWidth=2.5;c.beginPath();c.moveTo(0,222);for(let x=0;x<=W;x+=32)c.lineTo(x,222+10*Math.sin(x*.009)+R(-2,2));c.stroke()});
 const label=(sh,W,H,at,m)=>{const g=new THREE.ShapeGeometry(sh,8),p=g.attributes.position,u=g.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,p.getX(i)/W+.5,p.getY(i)/H+.5);const e=b.add(g,m,at);e.rotation.set(-PI/2,0,PI/2);return e};
 b.group([-20.55,H1,0],null,()=>{label(rr(14.3,4.2,.5),14.3,4.2,[0,.012,.35],black);print(label(rr(14.1,4,.45),14.1,4,[0,.035,.35],printM),film,0,0)});
 // logo, drawn as square-cut strokes like the print
 const logo=drawTex(1400,200,(c,W,H)=>{c.strokeStyle='#f4f5f3';c.lineWidth=20;c.lineJoin='round';c.setTransform(1,0,-.18,1,34,0);
  const G={R:'0,100 0,48 M0,12 70,12 82,24 82,42 70,54 24,54 82,100',H:'0,0M0,10 0,100M82,10 82,100M0,55 82,55',Y:'0,10 0,42 12,54 82,54M82,10 82,88 70,100 8,100',T:'0,12 86,12M43,12 43,100',M:'0,100 0,12 100,12 100,100M50,12 50,100',F:'0,100 0,24 12,12 80,12M0,56 66,56',U:'0,10 0,88 12,100 70,100 82,88 82,10',N:'0,100 0,12 20,12 66,100 82,100 82,10'};
  let x=4;for(const k of'RHYTHM FUN'){if(k===' '){x+=52;continue}for(const s of G[k].split('M')){const p=s.trim().split(' ').map(q=>q.split(',').map(Number));c.beginPath();p.forEach((q,i)=>c[i?'lineTo':'moveTo'](x+q[0],18+q[1]));c.stroke()}x+=(k==='M'?100:84)+35}
  c.setTransform(1,0,0,1,0,0);c.fillStyle='#c20a14';c.fillRect(150,158,1150,15)});
 {const e=b.plane(11.4,1.63,[-17.35,H1+.03,-.35],M.decal(logo,.45));e.rotation.set(-PI/2,0,PI/2)}
 // ---- base: black skirt, pan, transport wheels, feet, mains switch
 b.rbox(11.2,1.75,19.5,.3,[-18.9,1.65,0],black);b.rbox(7.4,2.2,14.6,.1,[-20.3,3,0],black);
 b.rbox(38,1.5,14.2,.2,[5.5,2.6,0],black);
 // dark inner wall under the hood lip, following the rounded notch
 {const N=[[-13.6,-7.02]],C=-14.2,q=1.87,Zc=5.15;for(let i=0;i<=10;i++){const a=i/10*PI/2;N.push([C-Math.sin(a)*q,-Zc-Math.cos(a)*q])}for(let i=0;i<=10;i++){const a=PI/2-i/10*PI/2;N.push([C-Math.sin(a)*q,Zc+Math.cos(a)*q])}N.push([-13.6,7.02]);
  b.surface((u,v)=>{const p=N[Math.round(u*(N.length-1))];return[p[0],3.7+v*(Math.max(3.75,4.78+fy(p[0]))-3.7),-p[1]]},black,N.length-1,1)}

 for(const z of[-1,1]){for(const x of[-20,5,21.5]){b.cyl(.75,.95,[x,.5,z*8.6],rubber,null,{r2:.6,seg:20})}
  b.cyl(.85,.7,[-23.2,.87,z*7.6],rubber,[90,0,0],{seg:28});b.cyl(.4,.8,[-23.2,.87,z*7.6],steel,[90,0,0],{seg:16});
  for(const x of[-22.4,-15.2]){b.cyl(.2,.09,[x,1.75,z*9.77],steel,[90,0,0],{seg:14});b.box(.26,.05,.04,[x,1.75,z*9.83],black,[0,0,35])}}
 for(let i=0;i<9;i++)b.box(.1,.7,.5,[-24.49,1.6,-2+i*.45],rubber);
 b.rbox(.2,.75,1,.06,[-24.5,1.65,5],red);b.rbox(.14,.6,.45,.05,[-24.62,1.65,4.8],black,[0,0,9]);
 b.tube([[-24.4,1.5,-5],[-24.9,1.2,-5.4],[-25,.3,-7],[-24.7,.17,-9.4],[-22,.17,-11],[-17,.17,-11.6],[-13,.17,-10.4],[-9.5,.17,-10.9],[-6,.17,-11.7],[-3.8,.3,-11.2]],.15,rubber,{seg:90,sides:8});
 b.rbox(1.5,.85,1,.2,[-3.1,.48,-11.1],black,[0,-20,0]);for(const z of[-.25,.25])b.box(.65,.05,.25,[-2.1,.5,-11.45+z],steel,[0,-20,0]);
 // ---- side rails: grooved extrusion, red stripe, skirt
 for(const s of[-1,1]){
  const prof=[[7.12,2.2],[7.12,4.22],[7.55,4.22]],top=4.22;// red channel then flat ribs
  for(const[z0,z1]of[[7.62,7.82],[7.9,8.1],[8.18,8.38],[8.46,9.02],[9.1,9.3],[9.38,9.58]])prof.push([z0,top],[z1,top],[z1+.02,top-.09],[z1+.06,top-.09]);
  prof.push([9.68,top],[9.86,top-.08],[9.92,top-.25],[9.92,3.3],[9.8,3.2],[9.8,2.2]);
  const sh=new THREE.Shape(prof.map(p=>new THREE.Vector2(s*p[0],p[1]))),g=new THREE.ExtrudeGeometry(sh,{depth:36.6,bevelEnabled:false});
  g.rotateY(PI/2);{const p=g.attributes.position,n=g.attributes.normal;for(let i=0;i<p.count;i++){p.setZ(i,-p.getZ(i));n.setZ(i,-n.getZ(i))}for(let i=0;i<p.count;i+=3)for(const a of[p,n,g.attributes.uv])for(let k=0;k<a.itemSize;k++){const q=a.array[i*a.itemSize+k];a.array[i*a.itemSize+k]=a.array[(i+1)*a.itemSize+k];a.array[(i+1)*a.itemSize+k]=q}}
  b.add(inchUV(g),alu,[-14,0,0]);
  b.rbox(36.4,.12,.34,.05,[4.2,4.23,s*7.3],red);
  b.rbox(36.4,1.5,.35,.1,[4.3,2,s*9.68],black);for(const x of[-6,6,17])b.cyl(.17,.08,[x,2.1,s*9.88],steel,[90,0,0],{seg:12});
  // tail cap
  const c=new THREE.Shape(),xa=22.1,xb=24.95,za=7.08,zb=9.98,q=1.35;
  c.moveTo(xa,za);c.lineTo(xb,za);c.lineTo(xb,zb-q);c.quadraticCurveTo(xb,zb,xb-q,zb);c.lineTo(xa,zb);c.closePath();
  const cp=slab(new THREE.Shape(c.getPoints(14).map(p=>new THREE.Vector2(p.x,-s*p.y)).slice(0,-1)),.75,4.5,.2,4);b.add(inchUV(cp),silver);
  b.rbox(2.5,.5,2.5,.1,[23.3,.5,s*8.5],rubber);
  b.group([xb+.005,2.5,s*8.15],[0,90,0],()=>{b.add(new THREE.ShapeGeometry(rr(.62,1.15,.3),8),black,[0,0,.01]);b.cyl(.24,.06,[0,.12,.03],steel,[90,0,0],{seg:18});b.cyl(.12,.02,[0,.12,.066],black,[90,0,0],{seg:6})});
  const st=drawTex(256,192,(x,W,H)=>{x.fillStyle='#141414';x.fillRect(0,0,W,H);x.fillStyle='#c20a14';x.beginPath();x.moveTo(0,0);x.lineTo(70,0);x.lineTo(0,90);x.fill();x.beginPath();x.moveTo(W,H);x.lineTo(W-60,H);x.lineTo(W,H-90);x.fill();x.fillStyle='#c20a14';x.beginPath();x.moveTo(50,150);x.lineTo(70,112);x.lineTo(90,150);x.fill();x.fillStyle='#cfcfc9';x.fillRect(84,22,120,14);for(let i=0;i<7;i++)x.fillRect(100,48+i*13,[104,92,110,80,100,88,60][i],5)});
  const p=b.plane(1.9,1.35,[22.95,4.53,s*8.5],printM);print(p,st,260,560);p.rotation.set(-PI/2,0,PI/2)}
 // ---- belt: one loop round the tail roller, a little uneven
 {const pts=[],r=1.62,cx=22.75,cy=4.1-r;for(let i=0;i<=44;i++)pts.push([-17.6+i*(cx+17.6)/44,4.1]);for(let i=1;i<=18;i++){const a=PI/2-i/18*PI;pts.push([cx+Math.cos(a)*r,cy+Math.sin(a)*r])}for(let i=1;i<=6;i++)pts.push([cx-i*6.5,cy-r+.05]);
  let L=[0];for(let i=1;i<pts.length;i++)L.push(L[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]));
  const e=b.surface((u,v)=>{const i=Math.round((1-v)*(pts.length-1)),p=pts[i],z=(u-.5)*13.96;return[p[0],p[1]+(i<44?.012*noise(p[0]*5+30,z*4):0),z]},belt,16,pts.length-1);
  const u=e.geometry.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*14,L[Math.round((1-u.getY(i))*(pts.length-1))]);
  const ix=e.geometry.index.array;e.geometry.computeVertexNormals();if(e.geometry.attributes.normal.getY(20)<0){for(let i=0;i<ix.length;i+=3)[ix[i],ix[i+1]]=[ix[i+1],ix[i]];e.geometry.computeVertexNormals()}
  b.cyl(1.5,13.7,[cx,cy,0],rubber,[90,0,0],{seg:32})}
 // lint and crumbs on the belt
 for(let i=0;i<5;i++)b.box(R(.04,.1),.02,R(.03,.09),[R(-13,21),4.125,R(-6,4)],foam,[0,R(0,180),0]);
 b.rbox(.45,.1,.16,.04,[-8,4.16,6.2],tape,[0,30,0]);
 // ---- handrail: flat oval tube, broad side along x, swept through a U that leans over the hood
 const ZP=10.62,TOP=36.4,RR=3.9,lean=y=>-11.8-(y-1)*.092,sec=(a,s=1)=>{const c=Math.cos(a),q=Math.sin(a),e=q>0?3.1:5,k=Math.pow(Math.pow(Math.abs(c),e)+Math.pow(Math.abs(q),e),-1/e);return[c*k*1.04*s,q*k*(q>0?.56:.48)]};
 const path=[];for(const y of[.9,10,20,31])path.push([ZP,y,1,0]);for(let i=0;i<=16;i++){const a=i/16*PI/2;path.push([ZP-RR+RR*Math.cos(a),TOP-RR+RR*Math.sin(a),Math.cos(a),Math.sin(a)])}
 {const m=path.slice().reverse().map(p=>[-p[0],p[1],-p[2],p[3]]);path.push(...m)}
 const ringAt=(p,a,g=0,k=0)=>{const[x,n]=sec(a),l=Math.hypot(x,n),X=x*(1+g/l),N=n*(1+g/l);return[lean(p[1])+X+k,p[1]+p[3]*N,p[0]+p[2]*N]};
 {const e=b.surface((u,v)=>ringAt(path[Math.round(v*(path.length-1))],-PI/2+u*2*PI),tubeM,36,path.length-1,{inches:[6,90]});const n=e.geometry.attributes.normal;
  // keep normals pointing out, and weld the seam
  const p=e.geometry.attributes.position;if(n.getX(9)*(p.getX(9)-lean(p.getY(9)))<0){const ix=e.geometry.index.array;for(let i=0;i<ix.length;i+=3)[ix[i],ix[i+1]]=[ix[i+1],ix[i]];e.geometry.computeVertexNormals()}}
 for(const s of[-1,1]){const x=lean(1.9);
  b.rbox(2.25,.55,1.3,.15,[lean(.8),.75,s*ZP],black);
  b.rbox(4.6,2.1,.22,.08,[x,2.5,s*9.97],alu);for(const q of[-1.75,1.75])b.cyl(.22,.14,[x+q,2.9,s*10.12],steel,[90,0,0],{seg:6});
  b.bar([x,2.1,s*9.9],[x,2.1,s*11.5],.2,steel,{seg:12});b.cyl(.42,.08,[x,2.1,s*11.24],steel,[90,0,0],{seg:20});
  const k=new THREE.Shape();for(let i=0;i<=60;i++){const a=i/60*2*PI,r=.68+.1*Math.cos(a*6);k[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)}b.extrude(k.getPoints(),.75,[x,2.1,s*11.75],black,null,{bevel:.1});b.cyl(.3,.1,[x,2.1,s*12.13],black,[90,0,0],{seg:16})}
 // ---- packing foam taped round both posts
 // every sheet is a closed fold, so its edges show real thickness
 const band=(c,q,v)=>Math.exp(-Math.pow((v-c)/q,2));
 const sheetOn=(s,f,mt=foam,T=.09,nu=56,nv=32)=>b.surface((u,v)=>{const out=v<.5,k=out?v/.47:(1-v)/.47,[a,y,g]=f(u,Math.min(1,k)),e=Math.min(1,u*25,(1-u)*25);return ringAt([s*ZP,y,s,0],a,g+(out?T*e:0))},mt,nu,nv,{inches:[9,10]});
 const crease=(u,v)=>.5-Math.abs(noise(u,v));
 // near post: one long sleeve, pinched by tape, its inner layer standing proud at the top corner
 sheetOn(1,(u,v)=>[u*(2*PI+1.1)-.6,12.7+v*6.3+.1*Math.sin(u*6.3)*(v-.5)*2+.75*band(.03,.07,u)*Math.pow(v,5)+.06*noise(u*80,v*9),.1+.09*u+.09*ss(.09,0,v)+.05*ss(.9,1,v)-.1*band(.52,.05,v)+.05*crease(u*60,v*34)+.05*noise(u*150,v*14)*band(.52,.16,v)+.06*ss(.47,.36,v)]);
 sheetOn(1,(u,v)=>[u*(2*PI+.5)-.6,15.55+v*.85,.19+.07*u+.03*noise(u*90,v*8)],tape,.015,48,8);
 // far post: upper sleeve closing in a diagonal V, then a loose collar with a folded strip slung across it
 sheetOn(-1,(u,v)=>{const a0=-2*PI-2.2,a1=-1.5+1.2*(1-v)+.1*noise(v*40,3),t=1-v;return[a0+u*(a1-a0),18.95+v*3.2+.12*noise(u*70,9)*v-.36*band(.22,.12,u)*v,.08+.05*u+.26*ss(.72,1,u)*ss(.15,.6,v)+.16*v*v+.06*crease(u*80,v*30)-.04*t]},foam,.09,64,30);
 sheetOn(-1,(u,v)=>{const a=-3.6-u*(2*PI+.3),x=Math.cos(a);return[a,17.45-.25*x*ss(.2,0,v)+.2*noise(u*50,4)*(1-v)+v*(1.65+.18*x),.16+.05*u+.26*band(.42,.32,v)+.22*crease(u*70+v*30,v*46)-.08*ss(.85,1,v)]},foam,.09,64,34);
 sheetOn(-1,(u,v)=>{const a=-3.45+u*5.2,t=Math.min(1,Math.max(0,(Math.cos(Math.min(0,Math.max(-PI,a)))+1)/2)),lo=16.75+1.15*t,hi=17.3+2*t+.1*noise(u*60,2);return[a,lo+v*(hi-lo),.4+.1*Math.sin(v*PI)+.16*crease(u*50+9,v*30)+.3*ss(.1,0,u)-.16*ss(.75,1,u)]},foam,.1,52,26);
 sheetOn(-1,(u,v)=>[u*(2*PI+.4)-1.1,18.95+v*.75,.3+.05*u+.04*noise(u*80,v*9)+.03*(1-v)],tape,.015,48,8);
 // ---- console on the crossbar
 const CX=lean(TOP);
 const face=drawTex(768,224,(c,W,H)=>{c.fillStyle='#070809';c.fillRect(0,0,W,H);const g=c.createLinearGradient(0,0,W,H);g.addColorStop(0,'rgba(120,130,130,.18)');g.addColorStop(.5,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(140,150,150,.16)');c.fillStyle=g;c.fillRect(0,0,W,H);
  const fog=c.createRadialGradient(60,60,5,60,60,190);fog.addColorStop(0,'rgba(170,180,172,.4)');fog.addColorStop(1,'rgba(150,160,150,0)');c.fillStyle=fog;c.fillRect(0,0,300,H);
  c.strokeStyle='#d9dcd9';[225,355,485].forEach((x,i)=>{c.lineWidth=7;c.beginPath();c.arc(x,112,36,0,7);c.stroke();c.lineWidth=6;c.beginPath();if(i===0){c.moveTo(x-14,112);c.lineTo(x+14,112)}else if(i===1){c.arc(x,114,13,-1,4.1);c.moveTo(x,96);c.lineTo(x,112)}else{c.moveTo(x-14,112);c.lineTo(x+14,112);c.moveTo(x,98);c.lineTo(x,126)}c.stroke()});
  c.fillStyle='rgba(196,202,198,.75)';c.beginPath();c.ellipse(676,104,22,42,0,0,7);c.fill();c.strokeStyle='rgba(205,212,206,.5)';c.lineWidth=3;c.strokeRect(5,5,W-10,H-10);
  for(let i=0;i<34;i++){c.strokeStyle=`rgba(210,218,216,${R(.06,.42)})`;c.lineWidth=R(1,3);const x=R(20,740),y=R(10,210);c.beginPath();c.moveTo(x,y);c.lineTo(x+R(-50,50),y+R(-20,20));c.stroke()}});
 b.group([CX,TOP,0],[0,0,-9],()=>{
  b.extrude([[-1.75,-.75],[-1.35,-.95],[1.15,-.95],[1.6,-.55],[1.75,.55],[1.6,.95],[-1.5,.95],[-1.8,.7]],8.3,[0,.05,0],black,null,{bevel:.12});
  for(const s of[-1,1]){b.extrude([[-1.4,-.7],[1.3,-.7],[1.4,.7],[-1.4,.7]],.5,[0,.02,s*4.3],black,null,{bevel:.14})}
  
  b.extrude(rr(2.75,7.7,.22).getPoints(8),.14,[.18,1.05,0],black,[-90,0,0],{bevel:.05});
  const f=b.plane(7.5,2.55,[.18,1.135,0],printM);print(f,face,0,330);f.rotation.set(-PI/2,0,PI/2);
  // hinge and phone/tablet rest
  b.bar([-1.55,1.05,-3.1],[-1.55,1.05,3.1],.2,black,{seg:14});for(const z of[-3.35,0,3.35])b.rbox(.55,.5,.5,.12,[-1.5,1,z],black);
  b.group([-1.6,1.05,0],[0,90,0],()=>b.group(null,[-40,0,0],()=>{const s=new THREE.Shape(),A=3.15,H=5.1,r=.75;
   s.moveTo(-A,0);s.lineTo(A,0);s.lineTo(A+.12,H-r);s.quadraticCurveTo(A+.12,H,A+.12-r,H);s.lineTo(-A-.12+r,H);s.quadraticCurveTo(-A-.12,H,-A-.12,H-r);s.closePath();
   b.extrude(s.getPoints(8),.24,[0,0,0],black,null,{bevel:.06});
   b.extrude(rr(3.15,1.95,.1).getPoints(8),.07,[0,2.95,.14],alu,null,{bevel:.02});
  
   for(let i=0;i<6;i++)for(let j=0;j<4;j++)b.add(new THREE.SphereGeometry(.15,9,4,0,2*PI,0,PI/2),black,[(i-2.5)*.5,2.95+(j-1.5)*.45,.17],[90,0,0])}));
  // red safety key and the cord heaped on top
  b.lathe([[0,0],[.56,0],[.6,.07],[.58,.19],[.46,.27],[.24,.3],[.21,.36],[.25,.52],[.2,.6],[0,.62]],[.3,1.15,-1.2],red,null,32);
  b.tube([[.3,1.66,-1.25],[.02,1.72,-1.6],[-.35,1.42,-1.95],[-.8,1.36,-2.35],[-.95,1.25,-2.75],[-.62,1.28,-2.85],[-.45,1.42,-2.3],[-.12,1.58,-1.85],[-.02,1.42,-1.6],[-.42,1.26,-1.75],[-.72,1.24,-2.1],[-.55,1.5,-2.45],[-.75,1.3,-3],[-.5,1.24,-3.7],[-.1,1.18,-4.3],[.25,.8,-5.1]],.085,red,{seg:90,sides:6})});
 // cord wound round the bar, tag hanging under it
 const onBar=(z,a,g)=>ringAt([z,TOP,0,1],a,g);
 {const pts=[];for(let i=0;i<=96;i++){const t=i/96;pts.push(onBar(-5.1-.75*t-.14*Math.sin(t*11),PI/2+t*2*PI*4,.09))}b.tube(pts,.085,red,{seg:150,sides:6})}
 b.tube([0,1,2,3,4,5,6,7,8].map(i=>onBar(-5.75+i*.1,PI*.15+i/8*PI*.8,.19)),.085,red,{seg:40,sides:8});
 {const z=-5.5,x=CX+.35;b.tube([[x,TOP-.6,z],[x+.05,TOP-1.1,z+.06],[x,TOP-1.7,z]],.05,black,{seg:16,sides:8});b.ring(.16,.05,[x,TOP-1.8,z],red,[0,90,0]);b.extrude(rr(1,2,.34).getPoints(8),.36,[x,TOP-2.9,z],red,[0,80,4],{bevel:.1});b.extrude(rr(.5,1.2,.2).getPoints(8),.4,[x,TOP-2.95,z],red,[0,80,4],{bevel:.03})}
 // ---- hex dumbbell resting on the belt edge
 const rub=rubber,AF=2.5;
 const out=[];for(let i=0;i<6;i++){const a=i*PI/3;for(const t of[-.09,-.045,0,.045,.09]){const q=a+t,k=AF/Math.cos(PI/6-Math.max(.052,Math.abs(t)));out.push([Math.cos(q)*k,Math.sin(q)*k])}}
 const head=()=>{const rings=[[-2.05,0],[-2.05,.6],[-1.98,.7],[-1.4,.97],[-1.3,1],[1.3,1],[1.4,.97],[1.98,.7],[2.05,.6],[2.05,0]],n=out.length,p=[],P=(i,j)=>{const q=out[(j+n)%n],[x,k]=rings[i];return[x,q[1]*k,q[0]*k]};
  for(let i=0;i<rings.length-1;i++)for(let j=0;j<n;j++){const A=P(i,j),B=P(i+1,j),C=P(i+1,j+1),D=P(i,j+1);p.push(...A,...B,...C,...A,...C,...D)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.computeVertexNormals();const c=toCreasedNormals(g,.35);return inchUV(c)};
 const num=drawTex(256,256,(c,W,H)=>{c.fillStyle='#0d0d0e';c.fillRect(0,0,W,H);c.strokeStyle='#020202';c.lineWidth=9;c.strokeRect(5,5,W-10,H-10);c.fillStyle='#a5a7a5';c.fillRect(24,22,208,10);c.translate(150,146);c.rotate(-Math.PI/2);c.textAlign='center';for(const[f,x,y]of[['#050506',3,3],['#77797a',-2,-2],['#3a3b3c',0,0]]){c.fillStyle=f;c.font='800 64px Arial';c.fillText('30 LB',x,y+6)}});
 b.group([15.6,4.12+AF,7.05],[2.2,3,0],()=>{
  for(const s of[-1,1]){b.add(head(),rub,[s*4.05,0,0]);
   for(const[x,y,z,e]of[[0,0,1.02,0],[0,0,-1.02,0],[.98,0,0,1],[-.98,0,0,1]])b.box(e?.07:2.02,.07,e?2.1:.07,[s*4.05+x,AF+.02,z],rub);
   const l=b.plane(1.9,1.96,[s*4.05,AF+.02,0],printM);print(l,num,0,560);l.rotation.set(-PI/2,0,0);b.lathe([[0,0],[.95,0],[.95,.08],[.8,.14],[0,.14]],[s*6.02,0,0],rub,[0,0,-90*s],28)}
  const ch=steel;b.lathe([[.5,-2.1],[.5,-1.75],[.6,-1.6],[.62,-1.35],[.52,-1.25],[.56,-1.1],[.64,-1.02],[.64,1.02],[.56,1.1],[.52,1.25],[.62,1.35],[.6,1.6],[.5,1.75],[.5,2.1]],[0,0,0],ch,[0,0,90],36);
  const kn=steel;for(let i=0;i<40;i++)for(const q of[-1,1]){const p=[];for(let k=0;k<=5;k++){const a=i/40*2*PI+q*k/5*1.5;p.push([-.98+k/5*1.96,Math.cos(a)*.64,Math.sin(a)*.64])}b.tube(p,.015,kn,{seg:5,sides:3})}});
 return b.g}
