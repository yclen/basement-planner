// One long folding storage bench in purple linen: loose padded lid, front end panel bowing open, clutter on top.
import {noise,pixelTex,toCreasedNormals,inchUV} from '../kit.js';
let linen;
export default function(kit,{w,h,d}){const{builder,M,mat,TEX,THREE,drawTex,rng}=kit,b=builder(),r=rng(41);
 // ---- materials
 const gr=rng(7);linen??=pixelTex(512,512,(x,y)=>{const th=((x>>2)+(y>>2))&1,a=noise(x*6,y*.5),c=noise(x*.5+90,y*6),q=.82+.05*(th?a:c)+.035*(th?1:-1)+.04*noise(x*.5,y*.5)+gr(-.09,.09);return[255*q,240*q,252*q]},{inches:6.4,color:true});
 const cloth=mat({color:'#551153',roughness:.94,map:linen,bumpMap:TEX.weave(),bumpScale:.45,sheen:.1,sheenRoughness:.55,sheenColor:'#b05cae',side:THREE.DoubleSide}),
  thread=mat({color:'#571a52',roughness:.9}),trim=mat({color:'#161518',roughness:.8,bumpMap:TEX.weave(),bumpScale:1}),liner=mat({color:'#0c0a0d',roughness:1,side:THREE.DoubleSide}),
  black=M.plastic('#131315',.5),slabM=mat({color:'#a7a59e',roughness:.75,map:pixelTexOnce()}),steel=M.metal('#9a9da0',.38),card=M.card('#b99468'),white=M.plastic('#e9e8e4',.4),red=M.plastic('#7d0c0c',.5),
  smoke=mat({color:'#76817f',opacity:.42,transparent:true,roughness:.2,side:THREE.DoubleSide,depthWrite:false});
 // ---- body: one continuous fabric shell around the four folding boards
 const W=15.1,H=14.1,zb=-14.85,zf=13.15,R=.42,ss=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)};
 const path=[];{const x=W/2,L=(a,c,n)=>{for(let i=0;i<n;i++)path.push([a[0]+(c[0]-a[0])*i/n,a[1]+(c[1]-a[1])*i/n])},C=(cx,cz,a0,n=7)=>{for(let i=0;i<n;i++){const a=(a0+90*i/n)*Math.PI/180;path.push([cx+R*Math.cos(a),cz+R*Math.sin(a)])}};
  L([0,zb],[-x+R,zb],14);for(let i=0;i<7;i++){const a=(270-90*i/7)*Math.PI/180;path.push([-x+R+R*Math.cos(a),zb+R+R*Math.sin(a)])}
  L([-x,zb+R],[-x,zf-R],60);for(let i=0;i<7;i++){const a=(180-90*i/7)*Math.PI/180;path.push([-x+R+R*Math.cos(a),zf-R+R*Math.sin(a)])}
  L([-x+R,zf],[x-R,zf],48);for(let i=0;i<7;i++){const a=(90-90*i/7)*Math.PI/180;path.push([x-R+R*Math.cos(a),zf-R+R*Math.sin(a)])}
  L([x,zf-R],[x,zb+R],60);for(let i=0;i<7;i++){const a=(-90*i/7)*Math.PI/180;path.push([x-R+R*Math.cos(a),zb+R+R*Math.sin(a)])}
  L([x-R,zb],[0,zb],14);path.push([0,zb])}
 const arc=[0];for(let i=1;i<path.length;i++)arc.push(arc[i-1]+Math.hypot(path[i][0]-path[i-1][0],path[i][1]-path[i-1][1]));const P=arc.at(-1);
 // outward movement of the cloth at a wall point
 const wall=(x,z,y,inset=0)=>{const t=y/H,u=x/(W/2),front=ss((z-(zf-5))/5),side=Math.abs(x)>W/2-R-.01;
  let X=x,Z=z;
  Z+=front*Math.pow(t,1.7)*(.42+1.18*Math.pow(Math.max(0,1-u*u),.55)*(1+.12*u));              // the end board leans and bows open
  if(z>zf-R){Z-=.17*Math.exp(-((x+.35)*(x+.35))/.35)*(1-ss(t))*ss(y/3);Z+=.05*noise(x*5+10,y*4)}              // fold crease down its middle
  if(side&&Math.abs(z)<zf-R){const k=Math.sin(Math.PI*(z-zb)/(zf-zb));X+=Math.sign(x)*(.16*k*Math.sin(Math.PI*Math.min(1,t*.9+.1))+.09*noise(z*1.5+x*9,y*1.6))}
  if(side&&x>0){const q=z-(zf-2.5-.5*(1-t));X-=.5*Math.exp(-q*q/.8)*Math.pow(t,1.1)+.16*Math.exp(-(q+3.2)*(q+3.2)/2)*t}      // right board buckles inward behind the front post
  const low=Math.exp(-y/.9);X-=Math.sign(x)*low*.05;
  if(inset){X*=1-inset/(W/2);Z-=Z>0?inset:-inset}
  return[X,y,Z]};
 {const g=new THREE.PlaneGeometry(1,1,path.length-1,24),p=g.attributes.position,u=g.attributes.uv,n=path.length;
  for(let i=0;i<p.count;i++){const k=i%n,v=1-Math.floor(i/n)/24,y=.12+v*(H-.12);p.setXYZ(i,...wall(path[k][0],path[k][1],y));u.setXY(i,arc[k],y)}
  g.computeVertexNormals();b.add(g,cloth);
  const q=new THREE.PlaneGeometry(1,1,n-1,4),pp=q.attributes.position;for(let i=0;i<pp.count;i++){const k=i%n,v=1-Math.floor(i/n)/4;pp.setXYZ(i,...wall(path[k][0],path[k][1],.3+v*(H-.3),.3))}q.computeVertexNormals();b.add(q,liner)}
 b.box(W-.5,.25,zf-zb-.5,[0,.13,(zf+zb)/2],liner);
 // top edge of the boards, purple along the sides and back
 b.tube(path.filter((q,i)=>(i%4===0||Math.abs(Math.abs(q[0])-W/2)<.4&&Math.abs(q[1])>zf-1)&&q[1]<zf-.5).filter(q=>q[0]<0).map(q=>wall(q[0],q[1],H-.16,.2)),.17,cloth,{seg:70,sides:6});
 b.tube(path.filter((q,i)=>(i%4===0||Math.abs(Math.abs(q[0])-W/2)<.4&&Math.abs(q[1])>zf-1)&&q[1]<zf-.5).filter(q=>q[0]>0).map(q=>wall(q[0],q[1],H-.16,.2)),.17,cloth,{seg:70,sides:6});
 b.tube([-3,-1.5,0,1.5,3].map(x=>wall(x,zb,H-.16,.2)),.17,cloth,{seg:12,sides:6});
 // black binding on the open front edge, worn through at the right end where the board shows
 const rim=(x,y=H-.04,out=-.14)=>{const q=wall(x,zf,y);q[2]+=out;return q},xs=[];for(let i=0;i<=26;i++)xs.push(-7.2+i/26*13.75);
 {const c=new THREE.CatmullRomCurve3(xs.map(x=>new THREE.Vector3(...rim(x)))),g=new THREE.TubeGeometry(c,110,.23,10);const p=g.attributes.position;for(let i=0;i<p.count;i++){const s=Math.floor(i/11)/110,o=c.getPointAt(s);p.setY(i,o.y+(p.getY(i)-o.y)*1.15+.025*noise(s*300,9))}g.computeVertexNormals();b.add(g,trim)}
 b.beam(rim(6.5,H-.06),rim(7.12,H-.12),.36,.22,card,.05);b.ball(.15,rim(7.12,H-.02),card,[1.2,.8,1]);b.ball(.2,rim(-7.2),trim);
 const stitches=(f,n,len=.11,rad=.014)=>{for(let i=0;i<n;i++){const a=f(i/n),c=f(i/n+.62/n);b.bar(a,c,rad,thread,{seg:4})}};
 stitches(t=>rim(-7+13.4*t,H-.36,.035),78);
 for(const s of[-1,1])stitches(t=>{const q=wall(s*(W/2-.62),zf,.4+t*(H-1));q[2]+=.018;return q},64);
 for(const s of[-1,1])stitches(t=>{const q=wall(s*W/2,zf-.75,.4+t*(H-1));q[0]+=s*.018;return q},64);
 // ---- things seen through the open end
 b.box(13.6,.3,5,[0,11.1,10.2],liner);
 b.cyl(.85,2.5,[-1.9,12.2,12.5],white,[18,0,74],{seg:28});b.cyl(.93,.7,[-.55,12.57,12.65],white,[18,0,74],{seg:28});
 b.rbox(2.6,1.7,1.5,.12,[-5,11.9,12.4],red,[14,22,9]);b.rbox(1.1,1.4,1.2,.15,[-3.5,12.4,12.9],slabM,[0,20,-12]);
 b.rbox(2.2,1.3,1.3,.12,[1.7,11.7,12.7],red,[0,-8,-7]);b.rbox(3,1.5,.12,.04,[4.6,12,13.1],black,[-15,6,4]);b.box(2.2,1.6,.14,[.4,13.4,13.95],card,[-8,3,-2]);
 // ---- padded lid
 const LW=15.75,LH=3.55,LD=28.3,Ly=H+.08,lz=-.74,top=Ly+LH;
 const crown=(x,z)=>{const u=x/(LW/2),v=(z-lz)/(LD/2),e=Math.max(0,1-Math.pow(Math.abs(u),3.2))*Math.max(0,1-Math.pow(Math.abs(v),7));
  return .42*e+.1*noise(x*3+30,z*3)*e-.16*Math.exp(-((x+3)*(x+3)+(z-7.3)*(z-7.3))/11)-.12*Math.exp(-((z+2.2)*(z+2.2))/.5)*e-.2*Math.exp(-((x-2)*(x-2)+(z+6)*(z+6))/26)};
 {const g=new THREE.BoxGeometry(2,2,2,44,12,72),p=g.attributes.position,e=t=>.55*t+.45*Math.sin(t*Math.PI/2);
  for(let i=0;i<p.count;i++){let x=e(p.getX(i))*LW/2,y=e(p.getY(i))*LH/2,z=e(p.getZ(i))*LD/2;const r3=.38+.46*ss((y+1.2)/2.2);
   const cx=Math.max(-LW/2+r3,Math.min(LW/2-r3,x)),cy=Math.max(-LH/2+r3,Math.min(LH/2-r3,y)),cz=Math.max(-LD/2+r3,Math.min(LD/2-r3,z)),dx=x-cx,dy=y-cy,dz=z-cz,l=Math.hypot(dx,dy,dz)||1;
   if(l>0&&(dx||dy||dz)){const m=Math.max(Math.abs(dx),Math.abs(dy),Math.abs(dz)),k=m/l;x=cx+dx*k;y=cy+dy*k;z=cz+dz*k}
   const t=(y+LH/2)/LH;
   // foam bulges above the hard board; cloth is pulled in at the hem
   const bulge=.16*Math.sin(Math.PI*Math.min(1,t))-.1;x+=Math.sign(x)*bulge*ss((Math.abs(x)/(LW/2)-.8)/.2);z+=Math.sign(z)*bulge*ss((Math.abs(z)/(LD/2)-.9)/.1);
   // loose cloth: shallow drag lines on the sides, folded corners
   const q=ss((.97-t)/.3)*(.09*noise((x+z)*4,y*5+60)+.07*noise((x+z*1.3)*2.5+y*6,y*5));const sx=ss((Math.abs(x)-LW/2+1.3)/1.1),sz=ss((Math.abs(z)-LD/2+1.3)/1.1);x+=Math.sign(x)*q*sx;z+=Math.sign(z)*q*sz;
   const cr=Math.abs(x)-LW/2+.75+(Math.abs(y)<2?.25*(y/1.8):0);if(z-0>LD/2-.9&&y<1.2){const f=.1*Math.exp(-cr*cr/.012);z-=f}
   y+=crown(x,z+lz)*ss((y+.3)/(LH/2+.3));
   p.setXYZ(i,x,y,z)}
  const o=inchUV(toCreasedNormals(g,2.2));b.add(o,cloth,[0,Ly+LH/2,lz])}
 b.box(LW-1.6,.3,LD-1.4,[0,Ly-.02,lz],liner);
 const Y=(x,z)=>top+crown(x,z);
 // ---- digital microscope box
 const prints=boxPrint(drawTex),bw=4.15,bh=1.95,bd=5.5;
 b.group([-3.3,Y(-3.3,8.2)+.0,9.0],[.4,3,.5],()=>{const blue=mat({color:'#1877b8',roughness:.42});b.rbox(bw,bh,bd,.045,[0,bh/2,0],blue,null,2);
  const o=.012,m=M.picture(prints,.4),face=(W,H,at,rot,[u0,v0,u1,v1])=>{const e=b.plane(W-.03,H-.03,at,m,rot),q=e.geometry.attributes.uv;for(let i=0;i<4;i++)q.setXY(i,u0+(u1-u0)*q.getX(i),v0+(v1-v0)*q.getY(i))};
  face(bw,bd,[0,bh+o,0],[-90,0,0],[0,.0,.5,1]);face(bw,bh,[0,bh/2,bd/2+o],null,[.5,.75,1,1]);face(bw,bh,[0,bh/2,-bd/2-o],[0,180,0],[.5,0,1,.25]);
  face(bd,bh,[bw/2+o,bh/2,0],[0,90,0],[.5,.5,1,.75]);face(bd,bh,[-bw/2-o,bh/2,0],[0,-90,0],[.5,.25,1,.5]);
});
 // ---- clear compartment case with label
 b.group([-2.5,Y(-2.5,2.6)-.03,3.15],[0,-12,0],()=>{const cw=6.9,cd=4.3,t=.07;
  const rr=(W,D,q)=>{const s=new THREE.Shape();s.isShape=true;const x=W/2,y=D/2;s.moveTo(-x+q,-y);s.lineTo(x-q,-y);s.quadraticCurveTo(x,-y,x,-y+q);s.lineTo(x,y-q);s.quadraticCurveTo(x,y,x-q,y);s.lineTo(-x+q,y);s.quadraticCurveTo(-x,y,-x,y-q);s.lineTo(-x,-y+q);s.quadraticCurveTo(-x,-y,-x+q,-y);return s};
  const ringy=(W,D,q,k)=>{const s=rr(W,D,q);s.holes.push(new THREE.Path(rr(W-k,D-k,q-k/3).getPoints(6)));return s};
  b.extrude(rr(cw,cd,.5),t,[0,.06,0],smoke,[-90,0,0],{bevel:.02});b.extrude(ringy(cw,cd,.5,.14),.62,[0,.4,0],smoke,[-90,0,0],{bevel:.02});
  b.extrude(rr(cw+.16,cd+.16,.55),.08,[0,.86,0],smoke,[-90,0,0],{bevel:.03});b.extrude(ringy(cw+.18,cd+.18,.55,.18),.2,[0,.8,0],smoke,[-90,0,0],{bevel:.03});
  b.extrude(ringy(cw-.5,cd-.5,.4,.09),.05,[0,.92,0],smoke,[-90,0,0],{bevel:.01});
  for(const x of[-1.7,0,1.7])b.box(.06,.6,cd-.3,[x,.42,0],smoke);b.box(cw-.3,.6,.06,[0,.42,.1],smoke);
  for(const x of[-2,2]){b.rbox(.8,.5,.12,.05,[x,.6,cd/2+.12],smoke);b.box(.6,.05,.1,[x,.36,cd/2+.15],smoke)}for(const x of[-2.2,2.2])b.bar([x-.5,.72,-cd/2-.08],[x+.5,.72,-cd/2-.08],.07,smoke,{seg:8});
  const G=trim;for(let i=0;i<30;i++){const q=Math.floor(r(0,4)),x=-2.55+q*1.7+r(-.5,.5),z=r(-1.7,1.7),s=i%3;if(s)b.box(r(.2,.6),r(.12,.28),r(.15,.5),[x,.22,z],i%2?G:black,[r(-10,10),r(0,90),0]);else b.cyl(.12,.2,[x,.22,z],steel,[90,r(0,180),0],{seg:10})}
  b.plane(2.1,1,[-.2,.935,-.1],M.picture(drawTex(256,122,(c,W,H)=>{c.fillStyle='#e4e4de';c.fillRect(0,0,W,H);c.fillStyle='#222';for(let x=24,q=3;x<226;x+=q+2){q=1+((x*7)%5);c.fillRect(x,22,q*.8,46)}c.fillStyle='#555';c.fillRect(24,78,150,6);c.fillRect(24,92,190,5)}),.7),[-90,0,2]);
  b.extrude([[0,0],[.16,.4],[.28,.4],[.14,0]],.012,[2.15,.94,.75],white,[-90,0,12],{bevel:0})});
 // ---- two little clear connectors
 const clr=mat({color:'#dfe7ea',opacity:.34,transparent:true,roughness:.08,side:THREE.DoubleSide,depthWrite:false});
 for(const[x,z,a]of[[1.75,4,20],[2.75,4.25,-35]])b.group([x,Y(x,z)+.02,z],[0,a,0],()=>{b.rbox(.5,.32,.4,.05,[0,.17,0],clr);b.cyl(.16,.5,[.2,.3,.1],clr,[60,0,30],{seg:12});b.cyl(.22,.1,[-.2,.4,-.05],clr,[20,0,0],{seg:12});b.box(.1,.5,.3,[-.1,.28,.14],clr,[0,0,25])});
 // ---- bundle of black slotted rods
 const rod=(a,c,s=.62)=>{const A=new THREE.Vector3(...a),C=new THREE.Vector3(...c),L=A.distanceTo(C),k=s/2,n=s*.13,q=s*.2,o=[];for(let i=0;i<4;i++){const an=i*Math.PI/2,R2=(x,y)=>o.push([x*Math.cos(an)-y*Math.sin(an),x*Math.sin(an)+y*Math.cos(an)]);R2(k,-k);R2(k,-n);R2(k-q,-n*1.6);R2(k-q,n*1.6);R2(k,n)}
  const e=b.extrude(o,L,A.clone().add(C).multiplyScalar(.5).toArray(),black,null,{bevel:.015});e.lookAt(C);const v=C.clone().sub(A).normalize();
  for(const[E,g]of[[A,-1],[C,1]]){const m=b.extrude(o.map(q=>[q[0]*.93,q[1]*.93]),.03,E.clone().addScaledVector(v,g*.012).toArray(),steel,null,{bevel:0});m.lookAt(E.clone().addScaledVector(v,g*5));const hole=b.cyl(s*.12,.02,E.clone().addScaledVector(v,g*.034).toArray(),liner,null,{seg:10});hole.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),v)}};
 const y0=top+.4;rod([-2.7,y0+.12,-4.8],[2.9,y0+.06,2.2]);rod([-2,y0+.14,-5.3],[3.75,y0+.08,1.7]);rod([-1.9,y0+.75,-4.6],[2.5,y0+.68,.4],.6);rod([-3.4,y0+.1,-4.3],[1.4,y0+.08,1.9],.5);
 b.rbox(1.5,1,1.3,.15,[1.7,y0+.95,-.6],black,[0,40,8]);b.cyl(.42,1.1,[2.6,y0+.85,.45],black,[90,38,0],{seg:20});b.cyl(.2,.06,[2.95,y0+.85,.92],steel,[90,38,0],{seg:14});b.cyl(.3,.9,[.9,y0+.85,.3],black,[90,-30,0],{seg:18});
 b.box(1.5,.03,.45,[-.55,y0+1.08,-3.0],white,[0,-49,0]);for(const[x,z]of[[1.2,-.3],[2,-1.1],[2.1,0]])b.cyl(.13,.12,[x,y0+1.45,z],steel,[0,0,8],{seg:6});
 // ---- pale board sticking out to the right
 const sy=Y(5,-3.5);b.group([4.4,sy+.08,-3.9],[0,21,-.6],()=>{b.rbox(6.1,.95,6.4,.07,[0,.5,0],slabM,null,2);b.box(6.06,.02,6.36,[0,.5,0],card);for(let i=0;i<18;i++)b.cyl(r(.015,.04),.012,[r(-2.9,2.9),.981,r(-3,3)],trim,null,{seg:7})});
 // ---- black padded case lying across the back
 b.group([1.3,sy+.5,-8.45],[0,19,1.5],()=>{const g=new THREE.BoxGeometry(2,2,2,40,14,14),p=g.attributes.position;for(let i=0;i<p.count;i++){let u=p.getX(i),v=p.getY(i),q=p.getZ(i);const k=u<-.25?(-.25-u)/.75:0,n=Math.pow(Math.pow(Math.abs(v),9)+Math.pow(Math.abs(q),9),-1/9)*Math.max(Math.abs(v),Math.abs(q))||1;v*=n;q*=n;
   const tip=1-Math.sqrt(1-Math.pow(Math.min(1,k),2.6)),HH=(3.6+.5*ss((u+.3)/1.3))*(1-.16*k-.5*tip),e=1-.06*Math.pow(Math.max(0,u),14);p.setXYZ(i,u*5.5,(v*e+1)*HH/2+.05*noise(u*40,q*20+v*9),q*1.75*e*(1-.06*k-.5*tip)+.05*noise(u*30+50,v*30))}
  b.add(inchUV(toCreasedNormals(g,.9)),trim,[0,-.45,0]);
  b.rbox(1.05,3.74,3.62,.12,[-1.4,1.4,0],trim,null,2);b.tube([[-.9,3.2,1.4],[2,3.42,1.45],[5.1,3.6,1.4]],.05,steel,{sides:6});b.box(.35,.1,.2,[4.2,3.6,1.45],steel)});
 // ---- reddish lead wires and a crumpled scrap of magenta cloth
 const wire=mat({color:'#b0655f',roughness:.5});b.tube([[-5.2,Y(-5.2,-4.1)+.06,-4.1],[-4,top+1,-4.2],[-2.4,top+1.6,-4.1],[-.6,top+1.8,-3.6],[.8,top+1.7,-2.4],[1.5,top+1.5,-1.1]],.05,wire,{sides:6,seg:50});b.tube([[-5.4,Y(-5.4,-4.5)+.05,-4.5],[-4.5,top+.5,-4.35],[-3.3,top+1.0,-4.2],[-2,top+1.2,-4],[-.9,top+1.25,-3.3]],.045,wire,{sides:6});
 {const rag=mat({color:'#7c2459',roughness:.9,side:THREE.DoubleSide,bumpMap:TEX.weave(),bumpScale:.6});
  const strip=(pts,wd,lift,sd)=>{const c=new THREE.CatmullRomCurve3(pts.map(q=>new THREE.Vector3(...q)));b.surface((u,v)=>{const q=c.getPointAt(u),t=c.getTangentAt(u),l=Math.hypot(t.x,t.z)||1,k=(v-.5)*wd*(.8+.35*noise(u*40+sd,sd));
    const x=q.x-t.z/l*k,z=q.z+t.x/l*k;return[Math.min(8.3,x),Y(Math.min(Math.abs(x),6.4),Math.max(z,-13.2))+.06+q.y+lift*(.55*Math.sin(Math.PI*v)+.9*noise(u*34+sd*3,v*16+sd)+.45*noise(u*80+sd,v*34)),Math.max(z,-14.6)]},rag,36,12,{inches:[5,wd]})};
  strip([[2.9,0,-12.6],[4.3,.15,-11.9],[5.8,.1,-12.4],[7.4,0,-11.6]],2,.3,3);
  strip([[4.1,.15,-13.2],[5,.5,-12.2],[6,.35,-11.3],[7.2,.2,-11.2],[7.5,.1,-12.6]],1.1,.35,21);
  strip([[3.4,.2,-11.8],[4.7,.7,-12.7],[6.2,.65,-12.6],[7.2,.35,-13.2]],.9,.3,47);
  strip([[4.9,.3,-11.4],[5.7,.95,-11.9],[6.6,.8,-12.4],[6.1,.4,-13.3]],.75,.25,66);
  strip([[6.3,.2,-10.6],[6.9,.6,-11.3],[7.6,.15,-12.1],[7.9,-.1,-12.9]],.6,.2,90)}
 return b.g}
let sp;function pixelTexOnce(){return sp??=pixelTex(256,256,(x,y)=>{const q=.9+.1*noise(x,y)+.04*noise(x*7,y*7);return[255*q,255*q,252*q]},{inches:9,color:true})}
// Atlas: left half = lid art, right half = four side faces (front, right, left, back from top to bottom).
let bp;function boxPrint(drawTex){return bp??=drawTex(1536,1024,(c,W,H)=>{const T=768;
 c.save();c.beginPath();c.rect(0,0,T,H);c.clip();let g=c.createLinearGradient(500,0,260,H);g.addColorStop(0,'#f6e50d');g.addColorStop(.22,'#d5e01c');g.addColorStop(.42,'#63cf7c');g.addColorStop(.62,'#1cc3dc');g.addColorStop(1,'#14a3dd');c.fillStyle=g;c.fillRect(0,0,T,H);
 c.fillStyle='#f5f7f5';c.beginPath();c.moveTo(0,0);c.lineTo(250,0);c.bezierCurveTo(90,270,90,560,215,H);c.lineTo(0,H);c.fill();c.beginPath();c.moveTo(T,330);c.bezierCurveTo(540,470,470,760,560,H);c.lineTo(T,H);c.fill();
 c.save();c.translate(74,900);c.rotate(-Math.PI/2);c.fillStyle='#39434a';c.font='600 50px sans-serif';c.fillText('USB Digital Microscope',0,14);c.restore();
 c.fillStyle='#f3c311';c.beginPath();c.arc(622,235,86,0,7);c.fill();c.save();c.translate(622,235);c.rotate(.3);c.fillStyle='#2c7a36';c.fillRect(-56,-34,104,62);c.fillStyle='#74b64a';c.fillRect(-46,-26,84,20);c.restore();
 const scope=(x,y,a,s)=>{c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);c.fillStyle='#17191b';c.beginPath();c.roundRect(-34,-90,68,130,20);c.fill();c.fillStyle='#4a5054';c.fillRect(-34,-40,68,14);c.fillStyle='#0c0d0e';c.fillRect(-24,40,48,34);c.fillStyle='#c9d2d6';c.beginPath();c.ellipse(0,76,24,9,0,0,7);c.fill();c.restore()};
 scope(372,330,.25,1.15);for(const[x,y,q]of[[392,130,36],[322,190,28],[462,84,26]]){c.fillStyle='#2a2f31';c.beginPath();c.ellipse(x,y,q,q*.75,0,0,7);c.fill();c.fillStyle='#82908f';c.beginPath();c.ellipse(x,y,q*.5,q*.36,0,0,7);c.fill()}
 c.strokeStyle='#22282a';c.lineWidth=9;c.beginPath();c.moveTo(390,440);c.bezierCurveTo(440,520,500,420,540,520);c.stroke();
 for(const[x,y,q,k]of[[235,690,52,'#8ea32a'],[330,640,42,'#c9d23f'],[322,762,50,'#6f7d25'],[220,800,46,'#bfe9ee'],[410,700,34,'#a9d7c0']]){c.fillStyle=k;c.beginPath();c.arc(x,y,q,0,7);c.fill();c.strokeStyle='#ffffffaa';c.lineWidth=6;c.stroke();c.fillStyle='#ffffff55';c.beginPath();c.arc(x-q*.3,y-q*.3,q*.35,0,7);c.fill()}
 c.fillStyle='#1c2022';for(const[x,y,a]of[[640,560,.4],[700,505,-.4],[668,640,.9],[610,650,0]]){c.save();c.translate(x,y);c.rotate(a);c.fillRect(-34,-9,68,18);c.beginPath();c.arc(30,0,20,0,7);c.fill();c.restore()}
 c.fillStyle='#2b3338';c.fillRect(600,905,24,34);c.fillRect(640,905,60,12);c.fillRect(640,926,90,9);c.restore();
 const base=(i,f)=>{c.save();c.translate(T,i*256);c.beginPath();c.rect(0,0,T,256);c.clip();const g=c.createLinearGradient(0,0,T,200);g.addColorStop(0,'#1c8dcb');g.addColorStop(1,'#1566a8');c.fillStyle=g;c.fillRect(0,0,T,256);f();c.restore()};
 base(0,()=>{c.fillStyle='#e6e6df';c.fillRect(105,48,170,158);c.fillStyle='#1a1c1e';for(let y=0;y<21;y++)for(let x=0;x<21;x++){const e=(a,d)=>x>=a&&x<a+7&&y>=d&&y<d+7?((x===a||x===a+6||y===d||y===d+6||(x>a+1&&x<a+5&&y>d+1&&y<d+5))?1:2):0,q=e(0,0)||e(14,0)||e(0,14);if(q===1||(!q&&((x*37+y*91+x*y*13)%7)<3))c.fillRect(113+x*7.3,52+y*7.1,7.4,7.2)}
  c.strokeStyle='#e8f2f6';c.lineWidth=9;c.beginPath();c.arc(478,164,28,.9,5.4);c.stroke();c.beginPath();c.arc(538,164,28,.9,5.4);c.stroke();c.beginPath();c.moveTo(512,164);c.lineTo(534,164);c.stroke();c.lineWidth=6;c.strokeRect(618,146,36,34);c.beginPath();c.moveTo(606,134);c.lineTo(668,196);c.moveTo(668,134);c.lineTo(606,196);c.stroke();c.fillStyle='#e8f2f6';c.fillRect(614,202,46,8);c.globalAlpha=.6;c.fillRect(90,228,300,7);c.fillRect(440,228,230,7)});
 base(1,()=>{c.strokeStyle='#d7eaf3';c.fillStyle='#d7eaf3';c.lineWidth=5;for(let i=0;i<5;i++){const x=110+i*138;c.beginPath();c.arc(x,112,34,0,7);c.stroke();c.fillRect(x-12,94,24,36);c.globalAlpha=.7;c.fillRect(x-40,164,80,8);c.fillRect(x-28,182,56,7);c.globalAlpha=1}});
 base(2,()=>{c.fillStyle='#64bddf';c.fillRect(60,66,650,150);c.fillStyle='#e9f5f9';c.fillRect(60,30,360,18);c.fillStyle='#15557f';for(let y=0;y<6;y++){c.fillRect(80,82+y*22,120+((y*53)%60),6);c.fillRect(290,82+y*22,130+((y*71)%70),6);c.fillRect(520,82+y*22,90+((y*37)%80),6)}c.fillStyle='#ffffff88';c.fillRect(264,66,4,150);c.fillRect(498,66,4,150)});
 base(3,()=>{c.fillStyle='#eef6f8';c.font='600 56px sans-serif';c.textAlign='center';c.fillText('Digital Microscope',T/2,120);c.fillRect(190,160,390,9);c.fillRect(250,184,270,8)});
 })}
