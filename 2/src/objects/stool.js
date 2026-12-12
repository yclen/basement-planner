// Blow-moulded grey step stool (one smooth skin cut from a distance function), black mat, two teal neoprene dumbbells, a flat roll, a polka-dot cloth.
import{noise,pixelTex}from'../kit.js';
const {abs,max,min,hypot,SQRT1_2}=Math,clamp=(x,a=0,b=1)=>max(a,min(b,x)),mix=(a,b,t)=>a+(b-a)*t,ss=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)};
const smin=(a,b,k)=>{const h=max(k-abs(a-b),0)/k;return min(a,b)-h*h*k*.25},smax=(a,b,k)=>-smin(-a,-b,k);
const rect=(x,y,a,b,r)=>{const u=abs(x)-a+r,v=abs(y)-b+r;return hypot(max(u,0),max(v,0))+min(max(u,v),0)-r};

/** Turn a distance function into a smooth mesh (surface nets, normals from the function itself). */
function skin(THREE,f,lo,hi,s,tint,wrap,fine){
 // cell size can vary along each axis: fine(axis,position) returns it
 const G=lo.map((a,i)=>{const l=[a];while(l[l.length-1]<hi[i])l.push(l[l.length-1]+(fine?fine(i,l[l.length-1]):s));return l}),n=G.map(l=>l.length),[X,Y,Z]=n,F=new Float32Array(X*Y*Z),id=(i,j,k)=>(k*Y+j)*X+i;
 for(let k=0;k<Z;k++)for(let j=0;j<Y;j++)for(let i=0;i<X;i++)F[id(i,j,k)]=f(G[0][i],G[1][j],G[2][k]);
 const V=new Int32Array(X*Y*Z).fill(-1),P=[],Q=[];
 const grad=(x,y,z,e=.08)=>{const g=[f(x+e,y,z)-f(x-e,y,z),f(x,y+e,z)-f(x,y-e,z),f(x,y,z+e)-f(x,y,z-e)],l=hypot(...g)||1;return[g[0]/l,g[1]/l,g[2]/l,l/(2*e)]};
 for(let k=0;k<Z-1;k++)for(let j=0;j<Y-1;j++)for(let i=0;i<X-1;i++){let c=0,x=0,y=0,z=0,m=0;for(let q=0;q<8;q++)if(F[id(i+(q&1),j+(q>>1&1),k+(q>>2))]<0)m|=1<<q;if(!m||m===255)continue;
  for(let q=0;q<8;q++)for(const b of[1,2,4])if(!(q&b)&&(m>>q&1)!==(m>>(q|b)&1)){const A=F[id(i+(q&1),j+(q>>1&1),k+(q>>2))],r=q|b,B=F[id(i+(r&1),j+(r>>1&1),k+(r>>2))],t=A/(A-B);x+=(q&1)+(b===1?t:0);y+=(q>>1&1)+(b===2?t:0);z+=(q>>2)+(b===4?t:0);c++}
  const at=(g,i,t)=>g[i]+(g[i+1]-g[i])*t;let p=[at(G[0],i,x/c),at(G[1],j,y/c),at(G[2],k,z/c)];for(let q=0;q<2;q++){const g=grad(...p),d=clamp(f(...p)/max(g[3],.3),-s*.4,s*.4);p=p.map((a,w)=>a-g[w]*d)}
  V[id(i,j,k)]=P.length;P.push(p)}
 const face=(a,b,c,d,fl)=>{if(min(a,b,c,d)<0)return;fl?Q.push(a,d,c,a,c,b):Q.push(a,b,c,a,c,d)};
 for(let k=1;k<Z-1;k++)for(let j=1;j<Y-1;j++)for(let i=1;i<X-1;i++){const a=F[id(i,j,k)]<0;
  if(a!==F[id(i+1,j,k)]<0)face(V[id(i,j-1,k-1)],V[id(i,j,k-1)],V[id(i,j,k)],V[id(i,j-1,k)],!a);
  if(a!==F[id(i,j+1,k)]<0)face(V[id(i-1,j,k-1)],V[id(i-1,j,k)],V[id(i,j,k)],V[id(i,j,k-1)],!a);
  if(a!==F[id(i,j,k+1)]<0)face(V[id(i-1,j-1,k)],V[id(i,j-1,k)],V[id(i,j,k)],V[id(i-1,j,k)],!a)}
 const N=P.map(p=>grad(...p)),C=tint&&P.map((p,i)=>tint(p,N[i])),m=Q.length,po=new Float32Array(m*3),no=new Float32Array(m*3),uv=new Float32Array(m*2),co=new Float32Array(m*3);
 for(let t=0;t<m;t+=3){const g=[0,1,2].map(w=>abs(N[Q[t]][w]+N[Q[t+1]][w]+N[Q[t+2]][w])),ax=g.indexOf(max(...g));
  for(let q=t;q<t+3;q++){const v=Q[q],p=P[v];for(let w=0;w<3;w++){po[q*3+w]=p[w];no[q*3+w]=N[v][w];if(C)co[q*3+w]=C[v][w]}if(wrap&&ax!==1){let u=Math.atan2(p[0],p[2]);if(q>t&&abs(u-uv[t*2]/wrap)>3)u+=uv[t*2]>0?2*Math.PI:-2*Math.PI;uv[q*2]=u*wrap;uv[q*2+1]=p[1]}else{uv[q*2]=ax?p[0]:p[2]+5;uv[q*2+1]=ax===1?p[2]:p[1]}}}
 const o=new THREE.BufferGeometry(),A=(k,a,w)=>o.setAttribute(k,new THREE.BufferAttribute(a,w));A('position',po,3);A('normal',no,3);A('uv',uv,2);if(C)A('color',co,3);return o}

export default function(kit,{w,h,d}){const{builder,M,mat,TEX,THREE,drawTex,rng}=kit,b=builder();
 const T=h*.635,bx=w/2-.1,bz=d/2-.1,tx=bx*.595,tz=bz*.6;
 // ---------- stool ----------
 // outline of the pressed panel: a tall pointed arch on a rounded base
 const arch=(S,y)=>y<1.5?rect(S,y-1.5,1.02,.95,.6):hypot(S/1.02,(y-1.5)/3.15)*1.02-1.02;
 const body=(x,y,z)=>{x=abs(x);z=abs(z);
  const t=clamp(y/T),X=mix(bx,tx,t),Z=mix(bz,tz,t),foot=1-ss(.3,4.8,y);
  const cr=mix(.95,1.8,foot),hull=smax(rect(x,z,X,Z,cr),y-T,.5);
  // a leg is the corner of the hull, waisted in the middle and swelling to the foot
  const lw=2.2+.75*foot-.15*ss(5,T-2,y),leg=smax(X-lw-x,Z-lw-z,.7);
  // hanging skirt under the top, and the top itself
  const inner=smax(x-X+1.3,z-Z+1.3,.6),skirt=smax(T-1.95-y,-inner,.5),slab=T-1.1-y;
  let q=smin(smin(leg,skirt,1.5),slab,.6);
  // lower rails: set back from the legs, sagging in the middle
  const rail=(a,c,A,C)=>{const u=c-(C-1.2),m=a/A,v=y-1.68;return smax(rect(u,v,.55,.7+1.2*m*m,.3),a-A+1,.6)};
  q=smin(q,smin(rail(x,z,X,Z),rail(z,x,Z,X),.5),.45);
  let s=smax(hull,q,.7);
  // flat tombstone panel pressed into the corner of every foot
  const D=(x-X+z-Z)*SQRT1_2,S=(x-X-z+Z)*SQRT1_2;s=smax(s,D+.414*cr+.2-.5*clamp(y/8),.5);
  if(y<6.5&&D>-2.4)s+=ss(-2.2,-1.4,D)*(.15*(1-ss(-.2,.12,arch(S,y)))-.05*(1-ss(0,.36,abs(arch(S,y)-.2))));
  // recess for the mat, arch under the foot edge
  s=smax(s,-max(rect(x,z,tx-.5,tz-.5,.75),T-.22-y),.1);
  return smax(s,.02-y,.14)};
 const r=rng(51),marks=[];for(let i=0;i<46;i++)marks.push([r(0,256),r(0,256),r(.6,2.6),r(.4,1),r(0,3.14),i<30?1:r(5,16)]);
 const wear=pixelTex(512,512,(i,j)=>{let v=.93+noise(i*.5,j*.5)*.05+noise(i*3+9,j*3)*.03;for(const[a,c,e,g,o,l]of marks){const x=i/2-a,y=j/2-c,u=(x*Math.cos(o)+y*Math.sin(o))/l,q=-x*Math.sin(o)+y*Math.cos(o);if(abs(u)<3&&abs(q)<5){const k=hypot(u,q)+noise(i*4,j*4)*.7;if(k<e*.55)v+=(l>1?.16:.5)*g*(1-ss(e*.25,e*.55,k))}}return[255*min(1,v),255*min(1,v),252*min(1,v)]},{inches:17,color:true});
 const grey=mat({color:'#50535d',roughness:.46,map:wear,vertexColors:true,roughnessMap:TEX.smudge(),bumpMap:TEX.grain(),bumpScale:.22});
 const tint=(p,n)=>{const[x,y,z]=p,q=noise(x*9+z*5+40,y*9+z*3),low=1-ss(0,2.6,y+q*1.5),under=1-.22*ss(.1,.8,-n[1]);let v=(1-.17*low)*under*(1+.05*q);
  // paint rubbed on the outside of the feet
  const e=ss(.42,.6,noise(x*13+90,y*11+z*13))*(1-ss(.8,2.2,y));return[mix(v,1.35,e*.8),mix(v,1.35,e*.8),mix(v,1.32,e*.8)]};
 b.add(skin(THREE,body,[-w/2-.21,-.2,-d/2-.21],[w/2+.1,T+.15,d/2+.1],.2,tint,8.117,(i,v)=>i===1?(v<.3?.09:v<4.7?.13:v<T-.7?.3:.105):(v=abs(v),v>(i?bz:bx)-2.9?.135:abs(v-(i?tz:tx)+.52)<.36?.105:.3)),grey);
 // black mat lying in the recess
 const sh=new THREE.Shape(),a=tx-.5,c=tz-.5,R=.87;sh.moveTo(-a+R,-c);sh.lineTo(a-R,-c);sh.quadraticCurveTo(a,-c,a,-c+R);sh.lineTo(a,c-R);sh.quadraticCurveTo(a,c,a-R,c);sh.lineTo(-a+R,c);sh.quadraticCurveTo(-a,c,-a,c-R);sh.lineTo(-a,-c+R);sh.quadraticCurveTo(-a,-c,-a+R,-c);
 const blk=mat({color:'#15161a',roughness:.24,bumpMap:TEX.grain(),bumpScale:.3});
 b.extrude(sh.getPoints(8).slice(0,-1).map(p=>[p.x,p.y]),.16,[0,T-.14,0],blk,[-90,0,0],{bevel:.05});const top=T-.06;
 // ---------- dumbbells ----------
 const HL=1.5,L=6.5,F=1.02;
 const bell=(x,y,z)=>{const e=abs(x),ay=abs(y),az=abs(z),hex=smax(smax(ay,az*.8660254+ay*.5,.2),az*.8660254-ay*.5,.2)-F,u=e-(L-HL)/2;
  let hd=smax(hex,abs(u)-HL/2,.38);hd=smax(hd,hypot(y,z)*.5+u*.866-1.14,.3);hd=smax(hd,hypot(y,z)*.5-u*.866-1.14,.3);
  return smin(hd,smax(hypot(y,z)-(.46+.04*(1-(x/1.8)**2)),e-L/2+.6,.1),.5)};
 const neo=mat({color:'#03505b',roughness:.62,bumpMap:TEX.grain(),bumpScale:.5}),g=skin(THREE,bell,[-L/2-.2,-1.5,-1.65],[L/2+.25,1.5,1.65],.125);
 const end=M.decal(drawTex(256,256,(c,W)=>{c.translate(W/2,W/2);c.fillStyle='#e9f1ee';c.textAlign='center';c.textBaseline='middle';c.font='700 100px sans-serif';c.fillText('3',0,-4);c.font='700 29px sans-serif';c.fillText('LB',0,58);
  const arc=(s,m)=>[...s].forEach((q,i)=>{c.save();c.rotate((i-(s.length-1)/2)*.235*m);c.fillText(q,0,m>0?-100:100);c.restore()});arc('NEOPRENE',1);arc('DUMBBELL',-1);
  c.globalCompositeOperation='destination-out';const r=rng(9);for(let i=0;i<190;i++){c.beginPath();c.arc(r(-120,120),r(-120,120),r(.6,3.4),0,7);c.fill()}}),.55);
 for(const[x,z,ry,rx,k]of[[-.4,1.72,-3,0,40],[.6,-2.08,-5,60,-15]])b.group([x,top+F,z],[0,ry,0],()=>b.group([0,0,0],[rx,0,0],()=>{b.add(g,neo);for(const s of[-1,1])b.group([s*(L/2+.012),0,0],[0,s*90,0],()=>b.plane(1.36,1.36,[0,0,0],end,[0,0,k*s]))}));
 // ---------- flat roll lying between them ----------
 const tape=mat({color:'#c3cf72',roughness:.2,clearcoat:.5}),edge=M.picture(drawTex(256,256,(c,W)=>{c.fillStyle='#e6e8de';c.fillRect(0,0,W,W);const r=rng(5);for(let i=0;i<30;i++){c.strokeStyle=r()>.5?'rgba(120,130,80,.35)':'rgba(255,255,255,.7)';c.lineWidth=r(.6,2);c.beginPath();c.arc(W/2,W/2,r(70,127),r(0,6),r(6,12));c.stroke()}c.strokeStyle='#b9c86a';c.lineWidth=5;c.beginPath();c.arc(W/2,W/2,125,0,7);c.stroke()}),.3),card=mat({color:'#8d8a7c',roughness:.8});
 b.group([.12,top,-.18],[0,20,0],()=>{const R=1.38,q=.74,H=.92;b.lathe([[R-.05,0],[R,.05],[R,H-.05],[R-.05,H]],[0,0,0],tape,null,72);
  b.add(new THREE.RingGeometry(q,R-.05,72,1),edge,[0,H,0],[-90,0,0]);b.lathe([[q,0],[q,H+.015],[q-.07,H+.015],[q-.07,0]],[0,0,0],card,null,56)});
 // ---------- soft white cloth with pink dots, slumped on the back-left corner and hanging over the rim ----------
 const dots=drawTex(512,512,(c,W)=>{c.fillStyle='#f1eeea';c.fillRect(0,0,W,W);const r=rng(23),P=['#d31c5c','#b23a92','#e0447c','#c2185b'];
  for(let j=0;j<4;j++)for(let i=0;i<4;i++){const x=(i+(j&1)*.5+.25)*W/4,y=(j+.5)*W/4,R=r(38,50);c.fillStyle=P[(i*3+j*2)%4];for(const o of[0,-W]){c.beginPath();c.ellipse(x+o,y,R,R*.92,r(0,3),0,7);c.fill()}}});
 dots.wrapS=dots.wrapT=THREE.RepeatWrapping;dots.repeat.set(1/6,1/6);
 const cloth=mat({map:dots,roughness:.95,bumpMap:TEX.weave(),bumpScale:.8,side:THREE.DoubleSide});
 b.surface((u,v)=>{const z=-4+Math.pow(v,1.4)*6.5+noise(u*30+4,v*20)*.35,end=ss(0,.27,v)*ss(0,.07,1-v),xi=mix(-2.85,-4,ss(-1.1,.35,z)),xo=-tx+.1,H=(mix(2.15,.28,ss(-2.6,.9,z))+noise(v*36,11)*.3)*end;
  const f=(noise(u*26+v*14,v*44+7)*.3+noise(u*62+v*20,v*80)*.13);
  if(u<.6){const q=u/.6,a=Math.pow(Math.sin(Math.PI*min(1,q*.93+.0)),.62);return[mix(xi,xo,q)+f*.4*a,top+.04+.12*q+max(0,H*a+f*a*min(1,H)),z]}
  const q=(u-.6)/.4,drop=q*(1.5+.9*noise(v*22+50,3)+.7*ss(.2,.7,v)*(1-ss(.8,1,v)));return[xo-.12-.32*Math.sin(min(1,drop/.55)*Math.PI/2)-drop*.295-abs(f)*.9*q-.06,top+.16-drop+.1*(1-q),z+f*.5*q]},cloth,64,64,{inches:[7,7]});
 // ---------- crumpled clear wrapper with a yellow-green tear strip, caught under the front-left foot ----------
 const film=mat({color:'#e6ecea',opacity:.5,transparent:true,roughness:.06,side:THREE.DoubleSide,depthWrite:false}),strip=mat({color:'#a9c22e',roughness:.35,side:THREE.DoubleSide});
 b.surface((u,v)=>{const e=min(1,5*min(v,1-v,u,1-u)+.12),k=abs(noise(u*60+20,v*34)+.6*noise(u*130,v*90+20));return[-6.1+u*3.3+noise(v*40+20,u*30)*.2,.03+1.3*e*k*ss(0,.4,v),5.9+v*(1.45-.8*(2*u-1)**2)+.2*noise(u*35,9)]},film,52,24);
 b.surface((u,v)=>{const a=u*2.6+.5;return[-4.1+u*1.3,.06+.5*u*u+.14*Math.sin(u*9)+(v-.5)*.26*Math.sin(a)+.12,7.12-.5*u*u+.08*Math.sin(u*14)+(v-.5)*.26*Math.cos(a)]},strip,36,4);
 return b.g}