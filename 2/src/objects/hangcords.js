// Hanging power strip (plugs on both faces, Wi-Fi extender, USB charger, taped cord) and an upside-down gooseneck lamp on its own cord.
export default function(kit,{w,h,d}){const{builder,M,mat,TEX,THREE,drawTex}=kit,b=builder(),rb=b.rbox,V=(a)=>new THREE.Vector3(...a);
 const blk=M.plastic('#1d1e21',.42),cord=mat({color:'#131416',roughness:.38}),pit=mat({color:'#040405',roughness:.95}),
  white=M.plastic('#eceee9',.38),shade=M.plastic('#a3a5a4',.5),wcord=white,
  satin=mat({color:'#1e1e1f',roughness:.42,metalness:.3,roughnessMap:TEX.smudge()}),chrome=mat({color:'#d6d5d0',roughness:.2,metalness:1}),
  tape=mat({color:'#d58a93',roughness:.7,side:THREE.DoubleSide}),
  green=M.glow('#7dff2a',2.4),blue=mat({color:'#1a6fa8',roughness:.35}),pink=tape;

 b.rbox=(w,h,d,r,at,m,rot,seg)=>rb(w,h,d,r,at,m,rot,seg||(Math.max(w,h,d)<.75?1:2));

 // ---- sweeps along a curve: round profile with any radius, and an optional offset that spirals (two-wire flex) ----
 const curve=(pts,t=.5)=>new THREE.CatmullRomCurve3(pts.map(V),false,'catmullrom',t);
 const sweep=(c,rad,m,{n=60,sides=8,off=0,turns=0,phase=0}={})=>{const len=c.getLength(),P=c.getSpacedPoints(n),F=c.computeFrenetFrames(n,false);
  const pos=[],nor=[],uv=[],ix=[],q=new THREE.Vector3(),dir=new THREE.Vector3();
  for(let i=0;i<=n;i++){const u=i/n,a=phase+turns*u*Math.PI*2,fn=typeof rad==='function',r=fn?rad(u):rad,k1=fn?(rad(u+.3/n)-rad(u-.3/n))*n/.6/len:0,tg=F.tangents[i],N=F.normals[i],B=F.binormals[i];
   q.copy(P[i]).addScaledVector(N,Math.cos(a)*off).addScaledVector(B,Math.sin(a)*off);
   for(let k=0;k<=sides;k++){const s=k/sides*Math.PI*2;dir.set(0,0,0).addScaledVector(N,-Math.cos(s)).addScaledVector(B,Math.sin(s));
    pos.push(q.x+dir.x*r,q.y+dir.y*r,q.z+dir.z*r);dir.addScaledVector(tg,-k1).normalize();nor.push(dir.x,dir.y,dir.z);uv.push(u*len,k/sides);
    if(i<n&&k<sides){const A=i*(sides+1)+k,D=A+sides+1;ix.push(A,D,A+1,D,D+1,A+1)}}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(nor,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(ix);
  return b.add(g,m)};
 // flat lamp flex: two joined wires that slowly twist
 const flex=(pts,r,m,turns=2,n=90)=>{const c=curve(pts);for(const p of[0,Math.PI])sweep(c,r,m,{n,off:r*.82,turns,phase:p,sides:7});return c};
 const round=(pts,r,m,n=70,sides=9)=>sweep(curve(pts),r,m,{n,sides});
 // ribbed strain relief between two points
 const relief=(a,c,r0,r1,m=cord)=>{sweep(curve([a,[(a[0]+c[0])/2,(a[1]+c[1])/2,(a[2]+c[2])/2],c]),u=>(r0+(r1-r0)*u)*(Math.sin(u*Math.PI*2*5)>0?1:.78),m,{n:30,sides:10});b.add(new THREE.SphereGeometry(r1*1.25,12,8),m,c)};

 // ================= POWER STRIP (own frame: y along it, outlets on the +x and -x faces, thin side to the room) =================
 const C=[-9.9,20.5,0],ROT=[0,13,9],E=new THREE.Euler(...ROT.map(q=>q*Math.PI/180));
 const W=(x,y,z)=>{const v=new THREE.Vector3(x,y,z).applyEuler(E);return[v.x+C[0],v.y+C[1],v.z+C[2]]};
 const T=1.3,DZ=2.6;
 const outlet=(side,y)=>{const x=side*T/2;b.group([x,y,0],[0,side*90,0],()=>{
   b.rbox(1.42,1.5,.1,.2,[0,0,.015],blk);
   for(const[sx,sh]of[[-.25,.32],[.25,.38]])b.box(.085,sh,.04,[sx,.2,.055],pit);
   b.cyl(.12,.04,[0,-.3,.055],pit,[90,0,0],{seg:16});b.box(.24,.1,.04,[0,-.36,.055],pit)})};
 b.group(C,ROT,()=>{
  b.rbox(T+.14,2.35,DZ-.28,.16,[0,3.6,-.1],blk,null,4);            // cord housing, a little fatter and set back
  b.rbox(T,7.3,DZ,.15,[0,-1.1,0],blk,null,4);
  b.rbox(T+.05,.09,DZ+.05,.03,[0,-2.3,0],pit);                    // seam
  for(const s of[-1,1])b.box(.03,7,.05,[s*(T/2+.005),-1.1,DZ/2-.3],pit);
  for(const s of[1,-1])for(const y of[1.75,-.75,-3.5])outlet(s,y);
  // pale switch block wrapped round the front right edge, just ahead of the round plug
  b.rbox(.86,1.07,.95,.1,[T/2-.28,2.1,DZ/2-.42],pit);b.rbox(.82,1.02,.95,.16,[T/2-.25,2.1,DZ/2-.34],white,null,4);
  for(const y of[-.6,-4.35]){b.cyl(.1,.04,[0,y,DZ/2+.005],pit,[90,0,0],{seg:16});b.cyl(.075,.05,[0,y,DZ/2+.005],chrome,[90,0,0],{seg:12})}
  b.rbox(.5,.3,.14,.05,[0,4.82,-1.0],blk);b.cyl(.09,.16,[0,4.83,-1.0],pit,[90,0,0],{seg:12}); // hanging ear
  b.cyl(.3,.4,[0,4.9,.2],blk,null,{r2:.2,seg:20});                  // cord gland

  // flat angled plug on the left face
  b.group([-T/2,1.15,.05],null,()=>{b.rbox(.62,1.05,1.15,.18,[-.33,0,0],blk,null,4);b.rbox(.52,1.55,.86,.2,[-.85,.5,0],blk,[0,0,24],4);
   b.rbox(.5,.16,.95,.06,[-.5,-.2,0],cord)});
  // white grounded plug low on the left face
  b.group([-T/2,-4.0,.1],[0,0,-4],()=>{b.rbox(.95,.82,1.12,.17,[-.5,0,0],white,null,4);b.rbox(.6,.62,.8,.16,[-1.1,-.01,0],white,null,4);
   for(const z of[-.2,0,.2])b.rbox(.4,.68,.07,.03,[-1.1,0,z],shade)});
  // round black plug, right face, upper outlet
  b.group([T/2,1.8,-.55],[0,0,0],()=>{b.cyl(.48,.5,[.28,0,0],blk,[0,0,-90],{r2:.48,seg:28});b.cyl(.5,.3,[.66,.0,0],blk,[0,0,-90],{r2:.24,seg:28});
   for(let i=0;i<10;i++){const a=i/10*Math.PI*2;b.box(.3,.07,.07,[.3,Math.cos(a)*.48,Math.sin(a)*.48],cord,[a*180/Math.PI,0,0])}});
  // USB wall charger: plug block on the outlet, body swung back toward the wall, green light at the end
  b.group([T/2,-.78,0],null,()=>{b.rbox(.95,1.12,1.4,.12,[.5,0,.15],blk,null,4);b.rbox(1.02,1.2,3.5,.2,[1.05,-.04,-1.35],cord,null,5);
   b.box(1.03,.04,3.1,[1.05,.2,-1.35],pit);
   b.rbox(.05,.5,.13,.02,[1.56,.08,-2.62],green,[18,0,0]);b.rbox(.5,.09,.3,.03,[1.05,-.66,-2.65],pit);b.rbox(.34,.5,.2,.06,[1.05,-.84,-2.65],cord)});

  // Wi-Fi extender: stepped white body, louvred sides, pale grey face to the right, two flip-up antennas
  b.group([T/2,-4.55,.1],null,()=>{const z=2.95,H=5.7;
   b.rbox(.85,4.5,2.6,.22,[.42,.5,0],white,null,4);                 // back part that plugs in
   b.rbox(.95,H,z,.3,[1.28,0,0],white,null,5);                      // front part, longer
   b.extrude((()=>{const p=new THREE.Shape(),X=(z-.46)/2,Y=(H-.42)/2,q=.26;p.moveTo(-X+q,-Y);p.lineTo(X-q,-Y);p.quadraticCurveTo(X,-Y,X,-Y+q);p.lineTo(X,Y-q);p.quadraticCurveTo(X,Y,X-q,Y);p.lineTo(-X+q,Y);p.quadraticCurveTo(-X,Y,-X,Y-q);p.lineTo(-X,-Y+q);p.quadraticCurveTo(-X,-Y,-X+q,-Y);p.isShape=true;return p})(),.12,[1.735,0,0],shade,[0,90,0],{bevel:.03,seg:6});       // grey face
   for(const s of[1,-1]){for(let i=0;i<17;i++)b.box(.6,.07,.05,[.47,-1.35+i*.2,s*1.3],shade,[0,0,-28]);
    for(let i=0;i<17;i++)b.box(.5,.07,.05,[1.22,-1.5+i*.2,s*1.465],shade,[0,0,-28])}
   const face=drawTex(260,540,(c,W,H)=>{c.strokeStyle='#eef0ee';c.lineWidth=5;c.lineCap='round';for(let i=0;i<5;i++){c.beginPath();c.moveTo(62+i*32,488);c.lineTo(74+i*32,470);c.stroke()}
     c.fillStyle='rgba(238,240,238,.75)';c.fillRect(100,108,60,5);for(let i=0;i<3;i++){c.beginPath();c.lineWidth=4;c.arc(130,92,9+i*10,-2.3,-.84);c.stroke()}});
   b.plane(2.3,5.1,[1.81,0,0],M.decal(face),[0,90,0]);
   b.rbox(.06,.3,.5,.03,[.6,-2.0,1.0],shade);
   // antennas, hinged at the top corners and folded out level
   for(const[s,up,yaw,L]of[[1,-8,3,5.0],[-1,-3,-5,5.3]]){b.cyl(.36,.5,[.95,2.42,s*1.5],white,[90,0,0],{seg:28});b.cyl(.14,.54,[.95,2.42,s*1.5],shade,[90,0,0],{seg:18});
    b.group([.95,2.42,s*1.52],[0,yaw,up],()=>{b.rbox(L,.72,.34,.14,[L/2-.2,0,0],white,null,4);b.box(L-1.6,.03,.35,[L/2+.2,-.18,0],shade)})}});
 });
 // diagonal cord: from the round plug, through the pink tape flag, up to the pipe end
 const p0=W(T/2+.78,1.8,-.55),p1=[p0[0]+1.15,p0[1]+.28,p0[2]+.02],D=[[...p1],[p1[0]+.9,p1[1]+.75,p1[2]],[p1[0]+2.7,p1[1]+2.5,p1[2]-.15],[-1.2,28.2,-.5],[4,33.0,-1.2],[9,37.9,-2.0],[14.5,44.0,-2.9],[17.6,47.7,-3.5],[19.5,h,-3.8]];
 relief(p0,[p1[0],p1[1],p1[2]],.24,.14);const dc=flex(D,.095,cord,3.5,110),tu=1.95/dc.getLength(),tp=dc.getPointAt(tu),tt=dc.getTangentAt(tu);
 b.group(tp.toArray(),[0,0,Math.atan2(tt.y,tt.x)*180/Math.PI],()=>{b.rbox(1.9,.54,.5,.2,[.12,-.03,0],tape,null,3);                             // tape wound around the cord
  // two layers stuck back to back, hanging down and toward the wall; the gap only ever opens, so they cannot cross
  const flag=(u,v,k)=>{const tear=.16*Math.sin(v*7+k*1.3)+.07*Math.sin(v*17+k),x=-1+u*(2+tear*v-(v>.55?.3*(v-.55):0)),q=v*(1+.07*Math.sin(u*9+k)),wr=(.07*Math.sin(u*6+v*2)+.03*Math.sin(u*15-v*4))*v+.12*v*v,g=k*(.03+.09*v);return[x+.08,-.05-q*.78-g*.75-wr*.5,-.04-q*.98+g*.62+wr*.6]};
  for(const k of[0,1])b.surface((u,v)=>flag(u,v,k),tape,28,20);
  for(const[u0,v0,du,dv]of[[.8,.2,.17,.26],[.86,.58,.13,.2]])b.surface((u,v)=>{const p=flag(u0+(1-u)*du,v0+v*dv,1);return[p[0],p[1]-.025,p[2]+.02]},white,8,8)});
 // two supply cords to the ceiling, upper left
 const top=W(0,5.1,.2),a1=W(0,5.9,.2);relief(top,a1,.2,.14);
 flex([a1,[a1[0]-.75,a1[1]+2.1,a1[2]],[-14.1,33.0,-.6],[-16.6,39.6,-1.6],[-18.7,45.2,-2.5],[-20.3,h,-3.2]],.11,cord,2.5,85);
 const q0=W(-T/2-1.15,2.45,.05),q1=W(-T/2-1.4,3.2,.05);relief(W(-T/2-1.05,2.2,.05),q1,.2,.13);
 flex([q1,[q1[0]-.75,q1[1]+2.6,q1[2]-.1],[-15.0,33.2,-.9],[-16.5,39.5,-2.3],[-18.0,45,-3.1],[-18.9,h,-3.6]],.085,cord,3,85);
 round([[-20.3,h,-3.2],[-19.6,48.9,-2.6],[-18.2,47.9,-2.2],[-16.6,47.8,-2.4],[-15.6,48.6,-2.9],[-15.3,h,-3.3]],.11,cord,50); // slack loop at the joists

 // white cord swings down to the bench
 const n0=W(-T/2-1.38,-4.0,.1),n1=[n0[0]-.75,n0[1]-.22,n0[2]+.05];relief(n0,n1,.24,.17,wcord);
 round([n1,[n1[0]-.95,n1[1]-.85,n1[2]+.1],[-14.7,11.9,.6],[-15.8,7.8,.9],[-17,4.2,1.2],[-18.7,1.6,1.4],[-20.9,.45,1.6],[-22,.2,1.7]],.155,wcord,90,10);
 // thin black USB cord from the charger, wandering down behind the strip
 const u0=W(T/2+1.05,-1.8,-2.65);
 round([u0,[u0[0]-.05,u0[1]-1.0,u0[2]],[u0[0]-.75,u0[1]-3.2,u0[2]+.4],[-9.5,14.2,-1.6],[-9.3,11.4,-1.3],[-9.55,8.8,-1.1],[-9.0,6.2,-1.2],[-9.15,3.4,-1.0],[-8.75,1.2,-1.1],[-8.7,0,-1.1]],.075,cord,130,8);

 // ================= UPSIDE-DOWN GOOSENECK LAMP =================
 const P=[18.5,20.9,0],PR=[6,0,9],PE=new THREE.Euler(...PR.map(q=>q*Math.PI/180)),Q=(x,y,z)=>{const v=new THREE.Vector3(x,y,z).applyEuler(PE);return[v.x+P[0],v.y+P[1],v.z+P[2]]};
 b.group(P,PR,()=>{
  // the weighted base: slightly tapered wall, lip at the top, open-looking underside now facing up
  b.lathe([[0,1.0],[1.9,1.0],[2.2,1.02],[2.36,1.12],[2.44,1.28],[2.52,1.27],[2.56,1.2],[2.57,.9],[2.55,.85],[2.5,.83],[2.49,.76],[2.4,-1.12],[2.34,-1.24],[2.2,-1.28],[0,-1.28]].reverse(),[0,0,0],satin,null,72);
  
  b.cyl(1.75,.06,[0,1.02,0],pit,null,{seg:48});for(let i=0;i<4;i++){const a=i*Math.PI/2+.5;b.cyl(.2,.2,[Math.cos(a)*2.0,1.1,Math.sin(a)*2.0],cord,null,{seg:18})}
  for(const a of[-34,-22])b.group(null,[0,a,0],()=>b.rbox(.26,.36,.08,.05,[0,.4,2.485],pit));       // two slots, front left
  b.group(null,[0,78,0],()=>b.rbox(.4,.3,.08,.04,[0,-.85,2.42],pit));
  for(const[x,z]of[[-.6,1.9],[1.5,-.7],[-1.4,-1]])b.rbox(.42,.16,.3,.05,[x,-1.32,z],blk);            // clips under it
  b.cyl(.36,.34,[.75,-1.4,1.55],blk,null,{r2:.42,seg:24});b.cyl(.24,.12,[.75,-1.6,1.55],chrome,null,{seg:20});
  b.rbox(.4,.22,.5,.08,[2.35,1.2,-1.1],blk,[0,25,0]);b.rbox(.4,.2,.5,.08,[.65,1.3,2.35],blk);
 });
 const l0=Q(.65,1.32,2.4);
 flex([l0,[l0[0]-.04,l0[1]+1.1,l0[2]+.03],[l0[0]-.12,l0[1]+5,l0[2]-.05],[l0[0]-.02,34,l0[2]-.5],[l0[0]-.1,42,l0[2]-1.1],[l0[0],h,l0[2]-1.6]],.075,cord,5,100);
 // chrome gooseneck: spiral ribs, black shrink sleeve at the top, then the cone shade
 const g0=Q(.75,-1.5,1.55),gc=curve([g0,[g0[0]+.42,g0[1]-1.7,g0[2]+.4],[g0[0]+.98,g0[1]-4.4,g0[2]+1.15],[g0[0]+.78,g0[1]-7.2,g0[2]+1.95],[g0[0]-.22,g0[1]-10.3,g0[2]+2.95]]),gl=gc.getLength(),ribs=Math.round(gl/.125);
 sweep(gc,u=>.168+.009*Math.sin(u*ribs*Math.PI*2),chrome,{n:ribs*6,sides:10});
 sweep(curve([0,.08,.16,.25].map(t=>gc.getPoint(t).toArray())),.2,cord,{n:24,sides:14});
 const e0=gc.getPoint(1),eT=gc.getTangent(1).add(new THREE.Vector3(-.12,0,.02)).normalize(),cone=new THREE.Group();cone.position.copy(e0);cone.quaternion.setFromUnitVectors(new THREE.Vector3(0,-1,0),eT);b.g.add(cone);
 b.into=cone;b.lathe([[0,.3],[.19,.3],[.26,.25],[.285,.12],[.3,-.3],[.45,-3.1],[.61,-5.9],[.64,-6.1],[.62,-6.16],[.57,-6.14],[.53,-5.8],[0,-5.75]].reverse(),[0,0,0],blk,null,40);
 b.ring(.315,.025,[0,-.32,0],pit);b.cyl(.48,.04,[0,-5.79,0],shade,null,{seg:28});b.into=b.g;
 // two black wires from the back rim, twisting down to a small blue dimmer board, then two thin bare leads
 const w0=Q(2.5,1.1,-1.2),B=[20.35,9.3,-.5],BR=[4,62,-26],BE=new THREE.Euler(...BR.map(q=>q*Math.PI/180)),BW=(x,y,z)=>{const v=new THREE.Vector3(x,y,z).applyEuler(BE);return[v.x+B[0],v.y+B[1],v.z+B[2]]},lead=(s,bul)=>round([[w0[0]-.15,w0[1],w0[2]+s*.1],[w0[0]+.22,w0[1]-.35,w0[2]+s*.12],[w0[0]+.2+bul*.6,w0[1]-2.4,w0[2]+s*.2],[w0[0]+.15+bul,w0[1]-5.5,w0[2]+.2-s*.22],[B[0]+.5+bul*.55,B[1]+3.2,-.6+s*.2],[B[0]+.22+s*.05,B[1]+1.2,-.5-s*.12],BW(-s*.17,.5,.07)],.08,cord,90,8);
 lead(1,-.15);lead(-1,.85);
 b.group(B,BR,()=>{b.rbox(1.0,1.15,.07,.02,[0,0,0],mat({color:'#15314a',roughness:.45}));b.rbox(.74,.8,.36,.05,[.04,.02,.2],blue);b.cyl(.2,.07,[.04,.02,.4],white,[90,0,0],{seg:20});b.box(.26,.05,.02,[.04,.02,.45],pit,[0,0,35]);
  for(const x of[-1,1])for(const y of[-1,1])b.cyl(.06,.09,[x*.41,y*.49,0],chrome,[90,0,0],{seg:12});
  for(const x of[-.17,.17]){b.ball(.085,[x,.5,.06],chrome,[1,1,.6]);b.ball(.07,[x*.6,-.5,.06],chrome,[1,1,.6])}b.rbox(.4,.46,.2,.06,[0,-.72,.03],blk)});
 const s0=BW(0,-.93,.03),wire=(s,x,y)=>{const e=[s0[0]+x,y,-.5+s*.5];round([[s0[0]-.02,s0[1]+.1,s0[2]+s*.05],[s0[0]+.15,s0[1]-.45,s0[2]+s*.06],[s0[0]+.5,s0[1]-2.0,-.5+s*.05],[s0[0]+.55,s0[1]-4,-.5+s*.07],e],.042,pink,50,7);b.bar(e,[e[0]+.12*s,e[1]-.5,e[2]+.06*s],.05,cord,{seg:8});b.bar([e[0]+.12*s,e[1]-.5,e[2]+.06*s],[e[0]+.16*s,e[1]-.72,e[2]+.08*s],.022,chrome,{seg:6})};
 wire(1,1.45,1.9);wire(-1,.95,1.6);
 return b.g}
