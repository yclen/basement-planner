// Folding X-frame keyboard bench with a ribbed knit hat lying on it. Long side faces +z; hat opening points to -x.
import {inchUV,noise,pixelTex} from '../kit.js';
export default function(kit,{w,h}){const{builder,M,mat,TEX,THREE,rng}=kit,b=builder(),r=rng(41);
 const W=w,D=12,TOP=h-2.6,BOT=TOP-2.85,hw=W/2,hd=D/2,lerp=(a,c,t)=>a+(c-a)*t,clamp=(x,a=0,c=1)=>Math.min(c,Math.max(a,x)),step=(a,c,x)=>{const t=clamp((x-a)/(c-a));return t*t*(3-2*t)},g2=(x,z,sx,sz)=>Math.exp(-x*x/sx/sx-z*z/sz/sz);
 // ---- materials
 const wrinkles=(()=>{const L=[];
   for(let i=0;i<60;i++){const x=r(1.2,6);L.push([x,r(4.3,5.6),r(.3,.75),(x-3.4)*-.16+r(-.45,.45),r(.12,.42)])} // pulled vinyl at the front edge, right of the hat
   for(let i=0;i<46;i++){const z=r(-5,5.3);L.push([r(-8.7,-7.4),z,r(.25,.6),Math.PI/2+z*.07+r(-.2,.2),r(.1,.36)])} // worn left end
   for(let i=0;i<26;i++)L.push([r(7.5,8.7),r(-5,5),r(.2,.55),Math.PI/2+r(-.25,.25),r(.08,.28)]);
   return L})();
 const topBump=pixelTex(1024,704,(i,j)=>{let x=i/1024*18,z=-j/704*12;if(x>9)x-=18;if(z<-6)z+=12;
   let q=.62+.08*noise(x*118,z*118)+.05*noise(x*50+40,z*50)+.1*noise(x*5+128,z*5+128);
   for(const[a,c,l,t,s]of wrinkles){const dx=x-a,dz=z-c;if(Math.abs(dx)>1.3||Math.abs(dz)>1.3)continue;const C=Math.cos(t),S=Math.sin(t),u=dx*C+dz*S+.09*noise(dz*26,a*9),v=-dx*S+dz*C;q-=s*.5*Math.exp(-u*u/.0045)*Math.exp(-v*v/l/l*3)}
   return clamp(q)},{inches:18,inchesY:12});
 const vinylTop=mat({color:'#1c1d1f',roughness:.34,bumpMap:topBump,bumpScale:1.9,roughnessMap:TEX.smudge()}),vinyl=mat({color:'#141517',roughness:.42,bumpMap:TEX.pebble(),bumpScale:.22}),steel=M.painted('#1a1b1d',.42),cap=M.plastic('#0c0d0e',.6),zinc=M.metal('#c4c7ca',.28),cloth=mat({color:'#0d0d0e',roughness:1,bumpMap:TEX.weave(),bumpScale:1});
 // ---- cushion: rings that follow a rounded rectangle
 const N=180,loop=(()=>{const R=1.15,a=hw-R,c=hd-R,arc=Math.PI*R/2,seg=[2*c,arc,2*a,arc,2*c,arc,2*a,arc],P=seg.reduce((x,y)=>x+y),o=[];
   for(let i=0;i<N;i++){let t=i/N*P,k=0;while(t>seg[k]){t-=seg[k++]}const q=k>>1,e=k%2?t/R:0,ang=-q*Math.PI/2-e,nx=Math.cos(ang),nz=Math.sin(ang);
    const cx=[a,-a,-a,a],cz=[-c,-c,c,c];// walk: right side back, then left, front
    let x,z;if(k%2){x=cx[q]+R*nx;z=cz[q]+R*nz}else{const s=t;x=[hw,a-s,-hw,-a+s][q];z=[c-s,-hd,-c+s,hd][q]}
    o.push([x,z,nx,nz])}return o})();
 const dish=(x,z)=>.24*(1-(x/hw)**2)*(1-(z/hd)**2)-.13*g2(x+1.3,z+.2,5,4)+.03*noise(x*7+9,z*7);
 const topY=(x,z)=>TOP-.2+dish(x,z);
 const rings=(rows,m,flat)=>{const pos=[],idx=[],n=rows.length;for(const f of rows)for(let i=0;i<N;i++)pos.push(...f(loop[i],i));for(let j=0;j<n-1;j++)for(let i=0;i<N;i++){const k=(i+1)%N,A=j*N+i,B=j*N+k,C=A+N,E=B+N;idx.push(A,C,B,B,C,E)}
   const g=new THREE.BufferGeometry();if(flat)g.setAttribute('uv',new THREE.Float32BufferAttribute(pos.flatMap((q,i)=>i%3?[]:[q,pos[i+2]]),2));g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();return b.add(flat?g:inchUV(g),m)};
 const roll=.42,top=[];
 for(const k of[0.001,.15,.3,.44,.56,.67,.76,.84,.9,.95,1])top.push(([x,z,nx,nz])=>{const X=(x-nx*roll)*k,Z=(z-nz*roll)*k;return[X,topY(X,Z),Z]});
 for(let i=1;i<=7;i++){const a=i/7*Math.PI/2;top.push(([x,z,nx,nz])=>{const X=x-nx*roll,Z=z-nz*roll,s=Math.sin(a)*roll;return[X+nx*s,topY(X,Z)-roll*(1-Math.cos(a)),Z+nz*s]})}
 rings(top,vinylTop,true);
 const seamY=(x,z,nx,nz)=>topY(x-nx*roll,z-nz*roll)-roll,bulge=(x,z,t)=>.06*Math.sin(t*Math.PI)+.035*noise((x-z)*9,t*26+50)*Math.sin(t*Math.PI)-.02*Math.exp(-(((t-.06)/.07)**2));
 const side=[];for(let i=0;i<=12;i++){const t=i/12;side.push(([x,z,nx,nz])=>{const o=bulge(x,z,t);return[x+nx*o,lerp(seamY(x,z,nx,nz),BOT+.25,t),z+nz*o]})}
 for(let i=1;i<=5;i++){const a=i/5*Math.PI/2;side.push(([x,z,nx,nz])=>{const o=-.25*(1-Math.cos(a));return[x+nx*o,BOT+.25-.25*Math.sin(a),z+nz*o]})}
 side.push(([x,z,nx,nz])=>[x-nx*.95,BOT,z-nz*.95]);side.push(([x,z,nx,nz])=>[x-nx*.96,BOT+.12,z-nz*.96]);
 rings(side,vinyl);
 b.tube(loop.filter((_,i)=>i%2===0).map(([x,z,nx,nz])=>[x+nx*.012,seamY(x,z,nx,nz)-.015,z+nz*.012]),.055,vinyl,{closed:true,seg:180,sides:5});
 // underside: dust cloth, staples
 b.box(W-1.8,.06,D-1.8,[0,BOT+.02,0],cloth);
 for(let i=0;i<N;i+=4){const[x,z,nx,nz]=loop[i];b.box(.36,.03,.04,[x-nx*.72,BOT-.012,z-nz*.72],zinc,[0,Math.atan2(nx,nz)*180/Math.PI+r(-12,12),0])}
 // ---- X frame: two flat tubes that pass each other at a toothed lock
 const fx=7.5,tx=5.4,fy=1.15,ty=BOT-.75,cy=fy+(ty-fy)*fx/(fx+tx),bz=.82;
 const flat=(a,c,ww,t,m)=>b.beam(a,c,ww,t,m,.3);
 for(const s of[1,-1]){const z=s*bz;// s=1: front tube, low at -x
  flat([-s*fx,fy,z],[s*tx,ty,z],1.75,.95,steel);
  // foot rail, plastic ends, glide pads, weld
  b.rbox(1.35,1.05,11,.3,[-s*fx,.72,0],steel,null,4);
  for(const e of[-1,1]){b.rbox(1.5,1.2,.95,.34,[-s*fx,.72,e*5.75],cap,null,4);b.rbox(1.2,.2,.75,.09,[-s*fx,.1,e*5.75],cap);b.rbox(1.38,1.08,.1,.3,[-s*fx,.72,e*5.2],cap)}
  const A=Math.atan2(ty-fy,s*(tx+fx));for(const e of[-1,1]){const pts=[];for(let i=0;i<=10;i++)pts.push([-s*fx-.55+i*.11,1.22+.03*Math.sin(i*2.6),z+e*.5]);b.tube(pts,.08,steel,{seg:14,sides:5})}
  // head: cross plate and U bracket screwed to the seat board
  b.rbox(2.2,.14,7.6,.05,[s*tx,BOT-.07,0],steel);
  for(const e of[-1,1]){b.extrude([[-1,.05],[1,.05],[.55,-1.15],[.2,-1.4],[-.2,-1.4],[-.55,-1.15]],.13,[s*tx,BOT-.1,z+e*.57],steel,null,{bevel:.03});for(const q of[-.7,.7]){b.lathe([[0,-.1],[.1,-.09],[.17,-.05],[.2,0]],[s*tx+q,BOT-.14,e*3.2],zinc,null,14);b.box(.26,.02,.05,[s*tx+q,BOT-.235,e*3.2],cap,[0,30*q,0])}}
  b.cyl(.17,1.6,[s*tx,ty-.12,z],zinc,[90,0,0],{seg:16});for(const e of[-1,1])b.cyl(.31,.16,[s*tx,ty-.12,z+e*.72],zinc,[90,0,0],{seg:6});
 }
 // lock at the crossing: two toothed discs, bolt, spring pin with a pull loop
 const gear=[];for(let i=0;i<72;i++){const a=i/72*Math.PI*2,R=i%4<2?1.5:1.38;gear.push([Math.cos(a)*R,Math.sin(a)*R])}
 for(const e of[-1,1])b.extrude(gear,.3,[0,cy,e*.17],steel,null,{bevel:.04});
 for(let i=0;i<6;i++){const a=i*Math.PI/3+.4;b.cyl(.14,.02,[Math.cos(a)*1.12,cy+Math.sin(a)*1.12,.33],cap,[90,0,0],{seg:12})}
 for(const e of[-1,1]){b.cyl(.62,.06,[0,cy,e*(bz+.5)],steel,[90,0,0],{seg:28});b.cyl(.4,.26,[0,cy,e*(bz+.64)],steel,[90,0,0],{seg:6});b.lathe([[.26,0],[.22,.08],[.12,.13],[0,.15]],[0,cy,e*(bz+.76)],steel,[90*e,0,0],16)}
 b.group([-1.9,cy+1.75,-bz],null,()=>{b.cyl(.3,.7,[0,0,.8],zinc,[90,0,0],{seg:18});b.cyl(.13,.6,[0,0,1.3],zinc,[90,0,0],{seg:12});b.ring(.42,.07,[0,-.4,1.5],zinc,[0,90,0])});
 // ---- hat
 // ribs: one shared field, so the modelled relief and the fine knit picture line up. q counts ribs across, s runs opening -> crown.
 const RIB=74,ribQ=(s,p)=>p*RIB+1.1*noise(s*30,p*60)+.3*noise(s*80,p*200);
 const deep=(i,s)=>clamp(noise(i*37+5,s*26+i*11)*2.6+.1+.7*noise(i*7,s*9+90)); // only some grooves open up, and only for part of their length
 const knitPix=(()=>{const W=1024,H=2048,c=new Float32Array(W*H),d=new Float32Array(W*H);
  for(let j=0;j<H;j++)for(let i=0;i<W;i++){const s=i/W,p=1-j/H,q=ribQ(s,p),k=Math.round(q),o=q-k,g=deep(k,s),fine=Math.exp(-o*o/.03),wide=Math.exp(-o*o/.035),v=Math.abs(((s*95+Math.abs(o)*.9)%1)-.5)*2,fz=noise(i*23.3+j*5.1,j*19.7);
   d[j*W+i]=clamp(.72-.22*fine-.5*wide*g+.14*v+.4*fz);c[j*W+i]=clamp(.84-.3*fine-.74*wide*g+.08*v+.22*fz+.05*noise(i*.09,j*.05))}
  const f=(a,color)=>pixelTex(W,H,(i,j)=>{const v=a[j*W+i];return color?[v*255,v*255,v*255]:v},{inches:1,color});return{map:f(c,true),bumpMap:f(d)}})();
 const knit=mat({color:'#2d2e31',roughness:1,specularIntensity:.12,sheen:.04,sheenRoughness:.8,sheenColor:'#7d828a',...knitPix,bumpScale:2.2,vertexColors:true,side:THREE.DoubleSide});
 const x0=-6.55,LEN=10.5;
 const body=(s,p)=>{// s 0 opening .. 1 crown, p 0 back .. 1 front (runs under both edges)
  const f=-.95+p*(Math.PI+1.9),c=Math.cos(f),sn=Math.sin(f),fl=f<0?-f:f>Math.PI?2*Math.PI-f:f,a=-.55*c+.45*(2*fl/Math.PI-1),k=s>.76?clamp(1-((s-.76)/.24)**2.5):1,end=Math.sqrt(k);
  const half=lerp(4.9,3.6,step(.05,.85,s))*lerp(.04,1,end),mid=lerp(-.5,-1.0,step(.3,1,s))+.35*Math.sin(s*Math.PI);
  let x=x0+s*LEN+.95*a*a*(1-s)**2+(1-s)**9*(.16*noise(p*70,3)+.07*Math.abs(Math.sin(ribQ(0,p)*Math.PI))),z=mid+half*a;
  let H=lerp(1.0,2.95,step(.0,.7,s))*lerp(.1,1,k**.42);H*=.97+lerp(.1,.26,s)*a;
  const up=Math.max(0,sn),under=Math.max(0,-sn),yc=H*.27;let y=yc+(H-yc)*up**(a>0?lerp(.5,.36,s):.52)-yc*under**.7;
  const tp=up**.6;
  // turned-up cuff on the back half, its edge, and the crease beside it
  const edge=-1.7-.9*step(-2.1,-1.2,z)+.35*noise(z*9,3),back=1-step(-1.7,-1.25,z),on=(1-step(edge-.05,edge+.07,x));
  y+=tp*(.62*on*back-.6*g2(x-edge-.2,0,.26,1)*back);
  y-=tp*.8*step(0,1,(x+6.6)/3.4)*Math.exp(-(((z+1.0-.12*(x+4)-.2*noise(x*14,7))/.17)**2))*(1-step(-2,-1.2,x))*step(-6.1,-4.8,x);
  y+=tp*.2*Math.exp(-(((z+1.42-.12*(x+4)-.2*noise(x*14,7))/.3)**2))*(1-step(-2,-1.3,x))*step(-6.1,-4.6,x);y-=tp*.3*Math.exp(-(((z+2.35-.22*(x+3)-.25*noise(x*11,70))/.13)**2))*(1-step(-2.1,-1.7,x))*step(-4.6,-3.4,x); // swollen lip and a second short crease behind it
  y+=tp*(.16*(1-step(-1.95,-1.6,x+.16*(z+1)))*(1-back)*(1-step(1.2,3.2,z)));// the cuff line fades out toward the front
  y-=tp*.8*g2(x+.2,z+2.5,1.2,1.1);y-=tp*.6*g2(x-.2-.25*z,0,.75,1)*step(-3,-1,z)*(1-step(1,3.4,z));y+=tp*.28*g2(x-2.3,z+.4,1.3,1.6);y-=tp*.22*g2(x-3.2,z+2.6,.5,.9);
  // long soft folds that follow the ribs
  y+=tp*k*(.36*noise(z*13+4,x*4)+.34*noise(z*30,x*6+60)+.16*noise(x*17,z*13));
  if(s<.14)y+=tp*.16*noise(z*24+30,9)*(1-s/.14);
  return[x,y,z]};
 let shade=1;const tones=[],tint=m=>{m.geometry.setAttribute('color',new THREE.Float32BufferAttribute(tones.flatMap(t=>[t,t,t]),3));tones.length=0;return m};
 const skin=(s,p)=>{const A=body(s,p),e=.004,B=body(Math.min(1,s+e),p),B0=body(Math.max(0,s-e),p),C=body(s,Math.min(1,p+e)),C0=body(s,Math.max(0,p-e));
  const u=[B[0]-B0[0],B[1]-B0[1],B[2]-B0[2]],v=[C[0]-C0[0],C[1]-C0[1],C[2]-C0[2]];let n=[v[1]*u[2]-v[2]*u[1],v[2]*u[0]-v[0]*u[2],v[0]*u[1]-v[1]*u[0]];const l=Math.hypot(...n)||1;
  const q=ribQ(s,p),i=Math.round(q),o=q-i,g=deep(i,s),rb=(.02*Math.abs(Math.sin(q*Math.PI))-.17*g*Math.exp(-o*o/.05)+.03*noise(i*13,s*60))*(1-step(.9,1,s)),x=A[0],z=A[2],hi=A[1];
  const cz=z+1.0-.12*(x+4)-.2*noise(x*14,7),edge=-1.7-.9*step(-2.1,-1.2,z)+.35*noise(z*9,3),crease=.97*Math.exp(-((cz/(cz<0?.34:.13))**2))*(1-step(-2.1,-1.5,x))*step(-6.2,-4,x),lip=.85*Math.exp(-(((x-edge-.16)/(x<edge+.16?.1:.24))**2))*(1-step(-1.7,-.7,z)),dip=.45*g2(x+.2,z+2.7,1,1),low=.35+.65*step(0,1.1,hi);
  shade=Math.max(.1,(1-.6*g*Math.exp(-o*o/.06))*low*(1-crease)*(1-lip)*(1-dip)*(1+.1*noise(x*11,z*11)));
  return[A[0]+n[0]/l*rb,Math.max(.02,A[1]+n[1]/l*rb),A[2]+n[2]/l*rb]};
 const sit=q=>[q[0],q[1]+topY(clamp(q[0],-8.5,8.5),clamp(q[2],-5.5,5.5))-.03,q[2]];
 // more rows around the cuff edge, where the surface turns sharply
 const NU=78,rows=(()=>{const c=[0];for(let i=1;i<=400;i++)c.push(c[i-1]+1+2.6*Math.exp(-(((i/400-.45)/.07)**2))+2*Math.exp(-(((1-i/400)/.07)**2)));const o=[];for(let i=0,k=0;i<=NU;i++){const g=i/NU*c[400];while(k<399&&c[k+1]<g)k++;o.push((k+(g-c[k])/(c[k+1]-c[k]))/400)}return o})();
 const uvs=[],hat=tint(b.surface((u,v)=>{u=rows[Math.round(u*NU)];const p=.02+v*.96,o=put(u,p);tones.push(shade);uvs.push(clamp((u-.07)/.93),p);return o},knit,NU,312));
 hat.geometry.setAttribute('uv',new THREE.Float32BufferAttribute(uvs,2));
 function put(u,p){if(u<.07){const t=1-u/.07,q=skin(0,p),m=-.5;shade*=1-.8*step(.15,.5,t);return sit([q[0]+(t<.3?-.1*Math.sin(t/.3*Math.PI):(t-.3)*1.5),Math.max(.1,q[1]*(1-.22*step(0,.5,t))-.05*t),m+(q[2]-m)*(1-.05*t)])}return sit(skin((u-.07)/.93,p))}
 // lower layer of the opening, peeking out under the top one
 tint(b.surface((u,v)=>{const f=v*2-1,z=-.45+3.9*f,ed=x0-.62+1.9*f*f+.1*noise(f*40,5),t=u<.5?u*2:2-u*2,x=ed+(1-Math.sqrt(1-(1-t)**2)) *0+t*1.6,th=.36*Math.sqrt(clamp(1-(1-t)**8))*Math.sqrt(clamp(1.02-f**6));
  tones.push((.6+.3*noise(v*90,5))*(1-.75*step(.3,.9,t)));const rb=.022*Math.sin(v*RIB*Math.PI*1.1);return sit([x,u<.5?th+rb+.04:.04,z])},knit,16,130,{inches:[.2,.95]}));
 return b.g}
