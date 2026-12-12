// Long flat-pack carton (open at the top, banded with parcel tape) leaning on the wall, and a black aluminium rail beside it.
export default function(kit,{w,h,d}){const{builder,M,mat,TEX,THREE,drawTex,rng,noise}=kit,b=builder(),D2=THREE.DoubleSide;
 const W=3.9,D=2.35,L=44.2,T=.15,sm=(a,c,x)=>{x=Math.min(1,Math.max(0,(x-a)/(c-a)));return x*x*(3-2*x)};
 // ---------- carton cross-section: [x, z, outward x, outward z, arc length], starting at the front left edge
 const prof=[];{const R=.13,X=W/2;
  const line=(ax,az,bx,bz,n)=>{for(let i=0;i<n;i++)prof.push([ax+(bx-ax)*i/n,az+(bz-az)*i/n])};
  const arc=(cx,cz,a0,a1,n=6)=>{for(let i=0;i<n;i++){const a=(a0+(a1-a0)*i/n)*Math.PI/180;prof.push([cx+R*Math.cos(a),cz+R*Math.sin(a)])}};
  line(-X+.15,D,X-R,D,34);arc(X-R,D-R,90,0);line(X,D-R,X,R,18);arc(X-R,R,0,-90);line(X-R,0,-X+R,0,24);arc(-X+R,R,-90,-180);line(-X,R,-X,D-.07,16);
  // the front panel is a separate glued-on sheet: a dark slit runs down the left corner between it and the side wall
  line(-X,D-.07,-X+.06,D-.02,2);line(-X+.06,D-.02,-X+.07,D-.17,3);line(-X+.07,D-.17,-X+.14,D-.17,2);line(-X+.14,D-.17,-X+.15,D,3);prof.push([-X+.15,D]);
  let s=0;prof.forEach((p,i)=>{const n=prof.length,q=prof[(i+1)%n===0?1:i+1]||prof[1],o=prof[i-1]||prof[n-2];let tx=q[0]-o[0],tz=q[1]-o[1],l=Math.hypot(tx,tz)||1;p[2]=-tz/l;p[3]=tx/l;if(i)s+=Math.hypot(p[0]-prof[i-1][0],p[1]-prof[i-1][1]);p[4]=s})}
 for(const p of prof){const l=Math.hypot(p[2],p[3]);if(p[2]*(p[0])+p[3]*(p[1]-D/2)<0&&p[0]>-W/2+.2){p[2]*=-1;p[3]*=-1}}
 const P=prof[prof.length-1][4],np=prof.length-1;
 /** point on the carton wall: i = place in the cross-section, y = height, o = distance outward */
 const dents=[[-.6,31,1.5,.05],[1.5,17.5,1,.06],[.4,9,2,.05],[W/2,26.5,.8,.11],[W/2,12,1,.09]];
 const wall=(i,y,o=0)=>{let p=prof[i];if(o<0&&i>np-11){p=[-W/2+.05,Math.min(p[1],D-.2),-1,0]}let x=p[0],z=p[1],q=y/L;const front=sm(D-.4,D,z),fx=1-Math.min(1,(x/(W/2))**2);
  let k=o+noise(x*9+30,y*3.1)*.018+noise(y*1.7,z*12+90)*.012;
  if(z>D-.3)k+=.05*fx*Math.sin(q*Math.PI)+.035*fx*noise(y*2.3,7);
  if(x>W/2-.02)k+=.035*noise(y*2.1,55);
  for(const[a,c,r,e]of dents){const g=Math.exp(-((x-a)**2+(y-c)**2+(z-D)**2)/(r*r));k-=e*g}
  x+=p[2]*k;z+=p[3]*k;return[x+.10*Math.sin(q*3.1)*q,y,z-.16*Math.sin(q*Math.PI)]};
 /** wrap a skin round the carton between two heights */
 const skin=(m,y0,y1,nv,{o=0,a=0,c=np,f}={})=>{const n=c-a,e=b.surface((u,v)=>{const i=a+Math.round(u*n),A=typeof y0==='function'?y0(prof[i],i):y0,B=typeof y1==='function'?y1(prof[i],i):y1,y=A+(B-A)*v;return wall(i,y,typeof o==='function'?o(i,v,y):o)},m,n,nv),u=e.geometry.attributes.uv,q=e.geometry.attributes.position;
  for(let i=0;i<u.count;i++)u.setXY(i,prof[a+Math.round(u.getX(i)*n)][4],q.getY(i));return e};
 // ---------- cardboard print: fibres, flute shadows, scuffs, crushed edges
 const print=drawTex(1024,3584,(c,X,Y)=>{const r=rng(41),sx=X/P,sy=Y/L;c.fillStyle='#93795c';c.fillRect(0,0,X,Y);
  for(let i=0;i<70;i++){const x=r(0,X),y=r(0,Y),q=r(60,260),g=c.createRadialGradient(x,y,0,x,y,q);g.addColorStop(0,r()<.5?'rgba(150,118,82,.13)':'rgba(172,142,108,.13)');g.addColorStop(1,'rgba(180,150,115,0)');c.fillStyle=g;c.fillRect(x-q,y-q,q*2,q*2)}
  for(let i=0;i<9000;i++){c.strokeStyle=r()<.55?`rgba(112,82,52,${r(.05,.22)})`:`rgba(196,168,134,${r(.05,.2)})`;c.lineWidth=r(.6,1.5);const x=r(0,X),y=r(0,Y);c.beginPath();c.moveTo(x,y);c.lineTo(x+r(-9,9),y+r(-5,5));c.stroke()}
  for(let x=0;x<X;x+=.3*sx){c.fillStyle='rgba(80,56,34,.028)';c.fillRect(x,0,.13*sx,Y)}
  const edge=(s,l,k)=>{for(let y=0;y<Y;y+=4){const q=Math.max(0,.35+.65*noise(y*.12,s*40));for(let a=0;a<4;a++){c.fillStyle=`rgba(${l},${k*q*.4})`;const z=2+a*2+r(0,2);c.fillRect(s*sx-z,y,z*2,5)}}};
  edge(W,'196,166,130',.4);edge(W+D-.1,'196,166,130',.3);edge(2*W+D-.2,'120,90,60',.3);edge(.03,'196,166,130',.45);
  c.fillStyle='rgba(22,13,9,.97)';c.fillRect((P-.37)*sx,0,.34*sx,Y);
  for(let i=0;i<34;i++){c.strokeStyle=r()<.5?`rgba(98,68,42,${r(.12,.3)})`:`rgba(205,178,144,${r(.15,.4)})`;c.lineWidth=r(1,2.6);const x=r(0,X),y=r(0,Y);c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+r(-25,25),y+r(-30,30),x+r(-50,50),y+r(-70,70));c.stroke()}
  // grime near the floor
  const g=c.createLinearGradient(0,Y,0,Y-5*sy);g.addColorStop(0,'rgba(58,48,42,.5)');g.addColorStop(.25,'rgba(80,64,50,.2)');g.addColorStop(1,'rgba(90,70,50,0)');c.fillStyle=g;c.fillRect(0,0,X,Y)});
 print.wrapS=print.wrapT=THREE.RepeatWrapping;print.repeat.set(1/P,1/L);
 const card=mat({color:'#ffffff',map:print,roughness:.93,bumpMap:TEX.flute(),bumpScale:.2,side:D2}),inner=mat({color:'#665039',roughness:.95,bumpMap:TEX.flute(),bumpScale:.8,side:D2}),medium=mat({color:'#4a3524',roughness:1,side:D2});
 const tapeMap=drawTex(512,1024,(c,X,Y)=>{const r=rng(9);c.fillStyle='#74593e';c.fillRect(0,0,X,Y);
  for(let i=0;i<60;i++){const x=r(0,X),y=r(0,Y),q=r(20,90),g=c.createRadialGradient(x,y,0,x,y,q);g.addColorStop(0,r()<.5?'rgba(98,70,42,.16)':'rgba(146,114,80,.14)');g.addColorStop(1,'rgba(116,89,62,0)');c.fillStyle=g;c.fillRect(x-q,y-q,q*2,q*2)}
  for(let i=0;i<2600;i++){c.fillStyle=r()<.5?`rgba(98,70,42,${r(.03,.12)})`:`rgba(158,124,88,${r(.03,.10)})`;c.fillRect(r(0,X),r(0,Y),r(4,46),r(.7,2))}
  c.fillStyle='rgba(22,13,9,.97)';c.fillRect((P-.37)*X/P,0,.34*X/P,Y)});
 tapeMap.wrapS=tapeMap.wrapT=THREE.RepeatWrapping;tapeMap.repeat.set(1/P,1/39);
 const tape=mat({color:'#ffffff',map:tapeMap,roughness:.62,clearcoat:.1,clearcoatRoughness:.28,specularIntensity:.45,side:D2});

 b.group([2.8,.07,1.05],[-5.2,0,1.75],()=>{
  const ix=(x)=>{let k=0;while(prof[k][0]<x)k++;return k};
  // top rim: the front edge wanders a little where the flap was creased
  const rim=p=>L+(p[1]>D-.05?.03*noise(p[0]*25,3)-.03:p[1]<.05?.16-.16*(p[0]/(W/2))**6:0);
  skin(card,0,rim,110);
  skin(inner,L-5,rim,14,{o:-T});
  // fluted core showing in the cut edges, and the thin paper edges either side of it
  {const n=Math.round(P*.65/.3)*10,at=(u,y,o)=>{const s=u*P;let i=1;while(i<np&&prof[i][4]<s)i++;const t=(s-prof[i-1][4])/Math.max(1e-6,prof[i][4]-prof[i-1][4]),A=wall(i-1,y,o),B=wall(i,y,o);return A.map((q,k)=>q+(B[k]-q)*t)};
   b.surface((u,v)=>{u=.31+u*.65;return at(u,L-.13+v*.1,-T/2+(T/2-.03)*Math.sin(u*P/.3*2*Math.PI))},medium,n,1)}
  // ---------- tape bands; the loose end climbs a little past the start, so the top edge steps on the front
  const r=rng(17);const bands=[[35.1,2.55,.61,.34],[28.6,2.6,.51,.38],[21.9,2.5,.45,.17],[14.6,2.7,.6,.015],[6.6,2.6,.45,.3]];
  bands.forEach(([y,t,f,st],k)=>{const slope=r(-.05,.05),wr=[[r(-1.2,1.2),r(.6,2.2),r(-.7,.7)],[r(-1.6,1.6),r(.5,2.4),r(-.9,.9)],[r(-1.5,1.5),r(.5,2.3),r(.4,1.2)]];
   const ridge=(i,yy)=>{const x=prof[i][0];let q=0;for(const[a,c,s]of wr){const dx=x-a,dy=yy-y-c,al=dx*Math.cos(s)+dy*Math.sin(s),ac=-dx*Math.sin(s)+dy*Math.cos(s);q+=.013*Math.exp(-(ac*ac)/.0035-(al*al)/.06)}return q};
   skin(tape,p=>y+slope*p[0]*.4,p=>y+t+slope*p[0]*.4,16,{o:(i,v,yy)=>.02+ridge(i,yy)+(v<.001||v>.999?-.016:0)});
   const end=ix((f-.5)*W);
   const e=skin(tape,p=>y+st+.1+slope*p[0]*.4,p=>y+t+st+slope*p[0]*.4,16,{a:0,c:end,o:(i,v,yy)=>.027+ridge(i,yy)+(v<.001||v>.999?-.012:0)+(i===end?.012:0)});
   // saw-toothed cut where the tape was torn off
   const q=e.geometry.attributes.position;for(let j=0;j<=16;j++){const i=j*(end+1)+end;q.setX(i,q.getX(i)+(j%2?.05:-.02)+.05*noise(j*9,k*31))}e.geometry.computeVertexNormals();
   // the same tail also laps round the left side
   skin(tape,p=>y+st+.1,p=>y+t+st,12,{a:np-26,c:np,o:(i,v)=>.034+(v<.001||v>.999?-.012:0)})});
  // ---------- flaps: two paper faces with the fluted core between. f(x,y,o) places a point; x across, y up the flap, o through it
  const flap=(x0,x1,H,f,mo=card)=>{const X=x1-x0,hh=typeof H==='function'?H:()=>H;
   for(const[o,m]of[[0,mo],[-T,inner]]){const e=b.surface((u,v)=>f(x0+u*X,v*hh(u),o),m,28,12),a=e.geometry.attributes.uv;for(let i=0;i<a.count;i++)a.setXY(i,a.getX(i)*X+.8,L-8+a.getY(i)*1.3)}
   b.surface((u,v)=>f(x0+u*X,v*hh(u)-.004,-T/2+(T/2-.01)*Math.sin(u*X/.3*2*Math.PI)),medium,Math.round(X/.3)*10,4)};
  const top=wall(16,L),ty=L-.03,tz=top[2];
  // front tuck flap, standing up behind the creased front edge
  flap(-W/2+.06,W/2-.1,u=>1.2-.05*u+.02*Math.sin(u*9)-.1*Math.max(0,(u-.96)/.04)**2-.06*Math.max(0,(.04-u)/.04)**2,(x,y,o)=>{const a=.06-.10*y;return[x-.0,ty-.08+y,tz-.1+o-.09*y*y+a*.1+.03*noise(x*14,y*20)]},inner);
  // paper lip pushed up along the crease
  b.surface((u,v)=>{const x=-.35+u*1.75,k=Math.sin(Math.PI*Math.min(1,u*1.02))**.8,a=v*2.5;return[x,ty-.05+k*.16*Math.sin(a)+.02*noise(u*70,4),tz+.02-.07*(1-Math.cos(a))*k]},card,30,10);
  // right dust flap, folded over the opening but sprung half open
  const fold=(sx,ang,H,z0,z1)=>{const c=Math.cos(ang),s=Math.sin(ang);flap(0,z1-z0,H,(q,y,o)=>{const bend=Math.min(1,y/.18),yy=y,k=sx*(W/2-.02);return[k-sx*(s*yy*bend-o*c),L+.05+c*yy+o*s,z0+q+.02*noise(yy*20,q*15)-.02]})};
  fold(1,1.2,u=>1.55-.12*u-.3*Math.max(0,(.12-u)/.12)**2,.2,D-.56);
  fold(-1,1.45,u=>1.5-.1*u,.22,D-.5);
  // rear flap, short and round-cornered, curling toward the wall
  flap(-W/2+.15,W/2-.1,u=>.55*Math.sqrt(Math.max(.02,1-Math.abs(2*u-1)**7)),(x,y,o)=>{const q=wall(60,L);return[x,L+.11+y,.0+o-.12*y+T-.035+.02*Math.min(1,y*5)]},inner);
  // ---------- closed bottom: two end flaps with a seam and tape over it
  for(const z of[D*.26,D*.745]){const e=b.box(W-.1,.13,D*.485-.07,[0,.075,z],card),u=e.geometry.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)+2.2,u.getY(i)+20)}
  {const e=b.box(W-.12,.02,1.7,[0,.005,D*.5],tape),u=e.geometry.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)+2.2,u.getY(i)+3)}
 });

 // ---------- black slotted aluminium rail with a small carriage block clamped to it
 const black=mat({color:'#0f1011',roughness:.42,metalness:.55,roughnessMap:TEX.smudge()}),raw=M.metal('#8d9196',.3),plast=mat({color:'#050607',roughness:.7,clearcoat:.001,specularIntensity:.45});
 const RL=26,S=.475;
 const railShape=()=>{const s=S,lip=.15,in1=.27,deep=.2,t=.075,q=[];
  // one side's slot outline, turned four times
  const side=[[-s+.05,s],[-lip-.07,s],[-lip,s-.07],[-lip,s-t],[-in1,s-t],[-in1,s-t-.05],[-deep*.6,deep],[deep*.6,deep],[in1,s-t-.05],[in1,s-t],[lip,s-t],[lip,s-.07],[lip+.07,s],[s-.05,s]];
  for(let k=0;k<4;k++)for(const[x,y]of side){const a=-k*Math.PI/2;q.push([x*Math.cos(a)-y*Math.sin(a),x*Math.sin(a)+y*Math.cos(a)])}
  const sh=new THREE.Shape(q.map(p=>new THREE.Vector2(...p))),hole=new THREE.Path();hole.absarc(0,0,.095,0,Math.PI*2,true);sh.holes.push(hole);sh.isShape=true;return sh};
 b.group([-4.2,.06,-1.15],[-4.1,0,-2.6],()=>{
  const sh=railShape();b.extrude(sh,RL,[0,RL/2,0],black,[-90,0,0],{bevel:0,seg:10});
  for(const y of[-.0,RL])b.extrude(sh,.03,[0,y,0],raw,[-90,0,0],{bevel:0,seg:10});
  // tapped end hole and screw at the top
  b.cyl(.085,.04,[0,RL-.05,0],M.plastic('#050506',.9),null,{seg:14});
  // clamped housing at mid height: it sits on the right side of the rail, all black, with rounded ends and a seam down its middle
  const y=12.4,H=3.7,x0=S-.06,x1=S+.66,hs=new THREE.Shape(),q=.2;hs.isShape=true;
  hs.moveTo(x0,-H/2);hs.lineTo(x1-q,-H/2);hs.quadraticCurveTo(x1,-H/2,x1,-H/2+q);hs.lineTo(x1,H/2-q*1.5);hs.quadraticCurveTo(x1,H/2,x1-q,H/2);hs.lineTo(x0+.2,H/2);hs.quadraticCurveTo(x0+.02,H/2-.02,x0,H/2-.14);hs.closePath();
  b.extrude(hs,.46,[0,y,.27],plast,null,{bevel:.035});b.extrude(hs,.46,[0,y,-.23],plast,null,{bevel:.035});
  b.box(.6,H-.14,.1,[S+.28,y,.02],black);
  // thin clamp strap over the rail's front face, stopping short of its left edge
  b.rbox(.86,H-.5,.07,.03,[.09,y,S+.03],plast);
  for(const yy of[-1.25,1.25]){b.cyl(.12,.07,[0,y+yy,S+.095],black,[90,0,0],{seg:18});b.cyl(.06,.02,[0,y+yy,S+.125],M.plastic('#050506',.9),[90,0,0],{seg:6})}
  for(const yy of[-1.4,0,1.4]){b.cyl(.1,.04,[x1-.3,y+yy,S+.065],black,[90,0,0],{seg:16});b.cyl(.05,.02,[x1-.3,y+yy,S+.08],M.plastic('#050506',.9),[90,0,0],{seg:6})}
 });
 return b.g}
