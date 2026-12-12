// Folding rolling crate in a blue and grey nylon pocket cover, full of boxes and papers.
// Front (+z) is a long side with two rows of four pockets; the pull handle and wheels are on the left (-x), the zip pocket on the right (+x).
export default function(kit,{w,h,d}){const{builder,M,mat,TEX,THREE,drawTex,rng,noise,pixelTex}=kit,b=builder(),PI=Math.PI,S=Math.sin,C=Math.cos;
 const cl=(v,a=0,c=1)=>Math.max(a,Math.min(c,v)),sm=(a,c,v)=>{v=cl((v-a)/(c-a));return v*v*(3-2*v)},mix=(a,c,t)=>a+(c-a)*t,two={side:THREE.DoubleSide};
 // ---------- materials ----------
 const worn=pixelTex(256,256,(x,y)=>{const q=226+22*noise(x,y)+9*noise(x*5+40,y*5);return[q,q,q]},{inches:14,color:true});
 const nylon=(color,bumpScale=.4)=>mat({color,roughness:.6,map:worn,bumpMap:TEX.weave(),bumpScale,...two});
 const blue=nylon('#014db6'),grey=nylon('#5a5f63'),bind=mat({color:'#141a78',roughness:.75,bumpMap:TEX.weave(),bumpScale:.8,...two});
 const blk=mat({color:'#17181a',roughness:.5,roughnessMap:TEX.smudge(),bumpMap:TEX.grain(),bumpScale:.3}),rail=mat({color:'#525b5d',roughness:.45,roughnessMap:TEX.smudge(),bumpMap:TEX.grain(),bumpScale:.25});
 const rub=M.rubber('#131415'),white=mat({color:'#fbfaf6',roughness:.62,...two}),cyan=mat({color:'#0f7db0',roughness:.4,...two}),card=mat({color:'#8d8b87',roughness:.9,...two}),clear=mat({color:'#e8f2fa',opacity:.2,transparent:true,roughness:.06,depthWrite:false,...two});
 const rb0=b.rbox;b.rbox=(W,H,D,r,a,m,rot,seg=Math.max(W,H,D)>6||r>.3?2:1)=>rb0(W,H,D,r,a,m,rot,seg);
 const XL=-7.45,XR=6.9,ZF=6.5,Y0=3,YT=16.1,RC=.6,GAP=4.1; // fabric cover: ends, half depth, hem, rim, corner radius, half of the handle opening
 /** Cloth grid through measured parameter lists, so folds get points where they need them. */
 const grid=(U,Vv,f,m,uv)=>{const nu=U.length,nv=Vv.length,p=[],t=[],ix=[];for(const v of Vv)for(const u of U){p.push(...f(u,v));t.push(...uv(u,v))}
  for(let j=0;j<nv-1;j++)for(let i=0;i<nu-1;i++){const a=j*nu+i;ix.push(a,a+1,a+nu,a+1,a+nu+1,a+nu)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(t,2));g.setIndex(ix);g.computeVertexNormals();return b.add(g,m)};
 const lin=(a,c,n)=>Array.from({length:n+1},(_,i)=>a+(c-a)*i/n);
 /** Row of sewn stitches along fn(t), t 0..1. */
 const stitch=(fn,n,m,r=.02)=>{for(let i=0;i<n;i++){const A=new THREE.Vector3(...fn((i+.18)/n)),B=new THREE.Vector3(...fn((i+.8)/n));const e=b.bar(A,B,r,m,{seg:3});e.geometry=new THREE.CylinderGeometry(r,r,A.distanceTo(B),3,1,true)}};
 const line=(fn,n,r,m,sides=6)=>b.tube(lin(0,1,n).map(fn),r,m,{seg:n,sides});

 // ---------- cover: one long sheet, around the walls and folded over the rim ----------
 const path=(()=>{const L=[],W=XR-XL,arc=PI/2*RC,seg=[['l',[XL,GAP],[XL,ZF-RC],8,[-1,0]],['c',[XL+RC,ZF-RC],PI,PI/2],['l',[XL+RC,ZF],[XR-RC,ZF],52,[0,1]],['c',[XR-RC,ZF-RC],PI/2,0],['l',[XR,ZF-RC],[XR,-ZF+RC],26,[1,0]],['c',[XR-RC,-ZF+RC],0,-PI/2],['l',[XR-RC,-ZF],[XL+RC,-ZF],40,[0,-1]],['c',[XL+RC,-ZF+RC],-PI/2,-PI],['l',[XL,-ZF+RC],[XL,-GAP],8,[-1,0]]];let s=0;
  for(const q of seg){if(q[0]==='l'){const[,A,B,n,N]=q,len=Math.hypot(B[0]-A[0],B[1]-A[1]);for(let i=L.length?1:0;i<=n;i++)L.push({x:mix(A[0],B[0],i/n),z:mix(A[1],B[1],i/n),n:N,s:s+len*i/n});s+=len}
   else{const[,c,a0,a1]=q;for(let i=1;i<=7;i++){const a=mix(a0,a1,i/7);L.push({x:c[0]+C(a)*RC,z:c[1]+S(a)*RC,n:[C(a),S(a)],s:s+arc*i/7})}s+=arc}}return L})();
 // folds: lines the cloth creases along [x0,y0,x1,y1,width,height], in inches on the long sides
 const FOLD={1:[[-6.9,15.2,-2.6,12.6,.55,.2],[-6.6,14.2,-3.9,11.6,.4,-.16],[6.5,15.3,3,13.2,.6,.15],[-.2,14.6,2.6,13.2,.7,-.12],[.3,15.6,.5,11,.35,.09],[-7,12,-5,13.4,.5,.12]],
  [-1]:[[-6.8,14.9,-3.2,12.2,.6,.17],[6.4,15.2,2.2,12.8,.55,.18],[-1.5,13,1.2,14.4,.6,-.14],[5.8,12.2,3.8,13.9,.4,.12]]};
 const fold=(L,x,y)=>{let q=0;for(const[a,c,e,f,W,H]of L){const u=e-a,v=f-c,t=cl(((x-a)*u+(y-c)*v)/(u*u+v*v)),k=Math.hypot(x-a-u*t,y-c-v*t)/W;q+=1.75*H*Math.exp(-k*k)*S(PI*cl(t*.8+.15))}return q};
 const belly=(x,y)=>.22*S(PI*cl((y-Y0)/(YT-Y0)))*(1-.25*(x/7)**2);
 const wallOut=(sd,x,y)=>belly(x,y)+fold(FOLD[sd],x,y)+.13*noise(x*8+sd*31,y*6+50);
 const rimY=p=>{const a=Math.abs(p.n[1])>.9,q=a?1-((p.x+.28)/7.2)**2:p.x>0?1-(p.z/6.5)**2:0;return YT-(a?.42:.3)*cl(q)+.07*noise(p.s*7,9)};
 const outOf=(p,y)=>{const sd=p.n[1]>=0?1:-1,f=p.n[1]*p.n[1];return f*wallOut(sd,p.x,y)+(1-f)*(.12*S(PI*cl((y-Y0)/13))+(p.x>0?.12:.26)*noise(p.z*9+(p.x>0?90:20),y*(p.x>0?8:11)))};
 const R=.22,prof=[...lin(0,.6,34),...lin(.6,.7,6).slice(1),...lin(.7,1,9).slice(1)];
 const cover=(p,v)=>{const T=rimY(p)-R;let y,o;if(v<=.6){y=mix(Y0+.12*noise(p.s*6,70),T,v/.6);o=outOf(p,y)*sm(0,.12,(T-y)/8+.02)}else if(v<=.7){const a=(v-.6)/.1*PI;y=T+S(a)*R;const j=.09*noise(p.s*11,40);y+=j*S(a);o=-R+C(a)*(R+.05*noise(p.s*9,90))}else{const t=(v-.7)/.3;y=mix(T,4.2,t);o=-2*R-.1*S(PI*t)+.09*noise(p.s*8,y*7+130)*S(PI*t)}
  return[p.x+p.n[0]*o,y,p.z+p.n[1]*o]};
 grid(path,prof,cover,blue,(p,v)=>[p.s,v*26]);
 // rim hem stitching, taped edges beside the handle, corner seams
 const at=(u)=>{const k=u*(path.length-1),i=Math.min(path.length-2,k|0),t=k-i,A=path[i],B=path[i+1];return{x:mix(A.x,B.x,t),z:mix(A.z,B.z,t),n:[mix(A.n[0],B.n[0],t),mix(A.n[1],B.n[1],t)],s:mix(A.s,B.s,t)}};
 const face=(u,y,e=.02)=>{const p=at(u),T=rimY(p)-R,o=outOf(p,y)*sm(0,.12,(T-y)/8+.02)+e;return[p.x+p.n[0]*o,y,p.z+p.n[1]*o]};
 for(const p of[path[0],path[path.length-1]])line(t=>{const v=mix(0,.98,t),q=cover(p,v);return q},34,.1,blue);
 line(t=>{const p=at(t);return cover(p,0)},110,.07,bind,4);
 for(const i of[8+3,8+7+52+4,8+14+52+26+3,8+21+92+26+4]){const p=path[i],f=(t,e)=>{const y=mix(Y0,rimY(p)-R,t),o=outOf(p,y)*sm(0,.12,(rimY(p)-R-y)/8+.02)+e;return[p.x+p.n[0]*o,y,p.z+p.n[1]*o]};line(t=>f(t*.985,mix(.02,-.07,sm(.86,.985,t))),26,.06,blue,5)}

 // ---------- pockets: grey row behind, blue row in front, both long sides ----------
 const PL=XL+.22,PR=XR-.2,PW=(PR-PL)/4;
 const PF=[[[.15,1,.45,.2,.13,.3],[.8,.95,.6,.1,.1,-.22],[.35,.7,.3,.1,.1,-.2]],[[.2,.95,.55,.3,.13,.26],[.9,.9,.7,0,.09,-.25],[.6,.6,.35,.05,.1,.2]],[[.12,.9,.4,0,.1,.24],[.85,1,.5,.35,.12,.28],[.5,.5,.75,.02,.1,-.2]],[[.3,.85,.12,.1,.1,-.2],[.55,1,.8,.2,.14,.28],[.8,.6,.45,.05,.1,.2]]];
 const skin=(sd,x,y)=>{const X=sd>0?x:-.55-x,dx=cl(Math.max(x-(XR-RC),XL+RC-x),0,RC),nz=Math.sqrt(1-(dx/RC)**2);return ZF-RC*(1-nz)+nz*nz*wallOut(sd,X,y)};
 const tier=(sd,y0,y1,off,B,m,edge,seed,amp)=>{const peak=seed%2;
  const f=(g,v)=>{const k=Math.min(3,g|0),t=g-k,sh=sm(0,.42,t)*(1-sm(.91,1,t)),sg=sm(0,.3,t)*(1-sm(.7,1,t)),top=y1-[.2,.34,.26,.16][(k+seed)%4]*sg+[.05,.1,.14,.2][(k+seed*3)%4]*sm(.72,.96,t)*(1-sm(.97,1,t))+(peak&&k===2?.5*Math.exp(-(((t-.93)/.045)**2)):0)+.1*noise(g*31,seed*17);
   const y=mix(y0+.14*noise(g*22,seed*9),top,v),x=PL+PW*(k+t+.17*(.3+.7*v)*Math.exp(-(((t-.87)/.1)**2))*(k===3?.2:1));let z=0;
   for(const[a,c,e,q,W,H]of PF[(k+seed)%4]){const u=e-a,w2=q-c,l=cl(((t-a)*u+(v-c)*w2)/(u*u+w2*w2)),r=Math.hypot(t-a-u*l,(v-c-w2*l)*.8)/W;z+=H*Math.exp(-r*r)}
   const close=sm(0,.12,v),zf=z,ed=sm(0,.1,g)*(1-sm(3.9,4,g));z=skin(sd,x,y)+mix(seed>1&&y0<5?.1:.045,off,ed*close);let q=sh*(B*(.42+.58*v)*(.8+.35*noise(k*47+seed*13,5))*close)+amp*zf*sh*close+.2*sh*noise(g*45+seed*20,v*18)+sh*close*(y0<5?.42:.24)*(.3-Math.abs(noise(g*27+seed*41+v*7,v*8+seed*5)))*1.3;if(y0<5)q=(q+Math.sqrt((q-.3*sh*close)**2+.02*sh*close)+.3*sh*close)/2;else q*=sm(7.4,9.2,y);z+=q;
   return[x,y,z]};
  const pt=(g,v)=>{const q=f(g,v);return sd>0?q:[-.55-q[0],q[1],-q[2]]}; // the far side is the same cloth turned around
  const U=[];for(let k=0;k<4;k++)for(const t of[0,.04,.08,.12,.17,.22,.27,.33,.39,.45,.51,.57,.63,.69,.74,.78,.82,.85,.88,.91,.94,.96,.98])U.push(k+t);U.push(3.9999);
  grid(U,[0,.03,.06,.09,.13,...lin(.18,1,14)],pt,m,(g,v)=>[g*PW*1.2,v*(y1-y0)]);
  line(t=>{const q=pt(t*3.9999,1);q[2]+=sd*.02;return q},110,.06,edge,5);stitch(t=>{const q=pt(t*3.9999,.955);q[2]+=sd*.03;return q},52,edge,.014);
  for(const k of[1,2,3]){stitch(t=>{const q=pt(k+.004,mix(.06,.97,t));q[2]+=sd*.035;return q},16,edge,.02)}
  return pt};
 for(const sd of[1,-1]){const q=sd>0?0:2;tier(sd,7,11.05,.12,.8,grey,grey,1+q,1.05);tier(sd,3.02,8.35,.26,1.2,blue,bind,2+q,2)}

 // ---------- padded zip pocket on the right end ----------
 {const HW=5.35,y0=3.15,y1=12.9,rt=1.9,rb=.45,T=.85,x0=XR+.14;
  const hw=y=>{const a=y1-y,c=y-y0;let q=HW;if(a<rt)q-=rt-Math.sqrt(Math.max(0,rt*rt-(rt-a)**2));if(c<rb)q-=rb-Math.sqrt(Math.max(0,rb*rb-(rb-c)**2));return q};
  const pad=(y,z)=>{const e=Math.min(hw(y)-Math.abs(z),y1-y,y-y0);return .34*sm(-.2,1.8,e)+.07*noise(z*9,y*9+33)*sm(0,.8,e)};
  const part=(a,c,e,m,extra=()=>0)=>grid(lin(-1,1,30),[...(c===y1?[y0,y0+.06,y0+.2,y0+.45,...lin(y0+1.1,y1-rt,9),...lin(0,PI/2,10).slice(1).map(q=>y1-rt+S(q)*rt)]:[y0+.03,y0+.12,y0+.45,...lin(y0+1.1,c,11)])],(u,y)=>{const z=-u*hw(y);return[x0+T+pad(y,z)+e+extra(y,z),y,z]},m,(u,y)=>[u*HW,y]);
  part(y0,y1,0,grey);
  const slack=(z)=>.1*(1-(z/HW)**2);
  part(y0+.02,9.75,.05,blue,(y,z)=>slack(z)*sm(8,9.75,y));part(y0+.01,7.95,.1,grey,(y,z)=>(slack(z)+.05)*sm(5,7.95,y)+.12*Math.exp(-(((z-2+.6*(y-5))/.5)**2))*sm(8,6,y));
  const across=(y,e)=>t=>{const z=mix(1,-1,t)*hw(y);return[x0+T+pad(y,z)+e+slack(z),y,z]};
  line(across(9.75,.06),50,.06,bind);line(across(7.95,.16),50,.06,grey);stitch(across(9.5,.07),56,bind,.015);stitch(across(7.7,.17),56,card,.015);
  // outline, walked once around
  const O=[];for(const y of lin(y0+rb,y1-rt,16))O.push([y,HW]);for(const a of lin(0,PI/2,10).slice(1))O.push([y1-rt+S(a)*rt,HW-rt+C(a)*rt]);for(const z of lin(HW-rt,-HW+rt,16).slice(1))O.push([y1,z]);for(const a of lin(PI/2,PI,10).slice(1))O.push([y1-rt+S(a)*rt,-HW+rt+C(a)*rt]);for(const y of lin(y1-rt,y0+rb,16).slice(1))O.push([y,-HW]);for(const a of lin(PI,PI*1.5,5).slice(1))O.push([y0+rb+S(a)*rb,-HW+rb+C(a)*rb]);for(const z of lin(-HW+rb,HW-rb,16).slice(1))O.push([y0,z]);for(const a of lin(PI*1.5,PI*2,5).slice(1))O.push([y0+rb+S(a)*rb,HW-rb+C(a)*rb]);
  const c0=7.5,puff=(q,e)=>{const[y,z]=q,l=Math.hypot(y-c0,z);return[y+(y-c0)/l*e,z+z/l*e]};
  const gus=(a,c,m,bulge)=>grid(O.map((q,i)=>({q,i})),lin(0,1,5),(o,v)=>{const[y,z]=puff(o.q,bulge*S(PI*v));return[mix(a,c,v),y,z]},m,(o,v)=>[o.i*.45,v*.5]);
  gus(XR-.05,x0+T*.42,grey,.07);gus(x0+T*.42,x0+T*.62,bind,-.04);gus(x0+T*.62,x0+T,grey,.05);
  const loop=(x,e,r,m)=>b.tube(O.slice(0,-1).map(q=>{const[y,z]=puff(q,e);return[x,y,z]}),r,m,{seg:100,sides:5,closed:true});
  loop(x0+T,.05,.1,grey);loop(x0+T*.9,.07,.045,blue);loop(x0+.05,.06,.1,blue);loop(x0+T*.52,-.01,.035,blk);
  // zip pull
  b.group([x0+T*.52,10.4,HW+.1],[0,0,0],()=>{b.rbox(.26,.42,.16,.04,[0,0,.02],rail);b.rbox(.14,.75,.05,.03,[0,-.5,.1],rail,[6,0,4])})}

 // ---------- folding plastic crate underneath ----------
 b.rbox(13.4,.55,12.2,.12,[-.2,2.85,0],blk);b.rbox(12.9,.3,11.6,.05,[-.2,4.2,0],blk);
 b.rbox(.9,1.7,11.4,.14,[6.4,1.85,0],blk);b.rbox(.25,.3,11,.08,[6.78,2.45,0],blk);b.rbox(.2,.16,11,.06,[6.76,1.5,0],blk);
 for(const z of[-1,1]){b.lathe([[0,0],[.78,0],[.88,.1],[.9,.3],[.86,.4],[.88,1.05],[1,1.15],[1,3.1],[0,3.1]],[5.95,0,z*5.65],blk,null,30);b.rbox(1.75,1.75,2,.16,[5.95,2.15,z*5.6],blk)}
 const hole=(s,x,y,a,c)=>{const o=new THREE.Path;o.moveTo(x-a,y-c);o.lineTo(x-a,y+c);o.lineTo(x+a,y+c);o.lineTo(x+a,y-c);o.closePath();s.holes.push(o)},poly=q=>Object.assign(new THREE.Shape(q.map(a=>new THREE.Vector2(...a))),{isShape:true});
 for(const z of[-1,1])b.group([0,0,z*6.6],null,()=>{
  const r=poly([[.35,1.05],[5.2,1.3],[5.3,2.85],[.35,2.7]]);hole(r,2.15,1.95,.3,.2);b.extrude(r,.42,[0,0,0],rail,null,{bevel:.05,seg:3});
  const l=poly([[-5.5,1.75],[-4.9,1.5],[-.45,1.1],[-.45,2.35],[-5,2.75],[-5.5,2.6]]);hole(l,-2.6,1.8,.26,.17);hole(l,-4.3,2,.14,.14);b.extrude(l,.36,[0,0,0],rail,null,{bevel:.05,seg:3});
  b.box(10.4,.8,.08,[-.1,1.95,-z*.22],blk);
  const rib=(x0,y0,x1,y1,e)=>b.box(Math.hypot(x1-x0,y1-y0),.1,.1,[(x0+x1)/2,(y0+y1)/2,z*e],rail,[0,0,Math.atan2(y1-y0,x1-x0)*180/PI]);rib(.45,2.64,5.2,2.79,.24);rib(.45,1.12,5.1,1.36,.24);rib(-.6,2.3,-4.9,2.69,.2);rib(-.6,1.17,-4.9,1.55,.2);
  // centre hinge and latch
  for(const x of[-.34,.34])b.rbox(.17,2,.5,.04,[x,1.85,z*.1],rail);for(const y of[.98,1.5,2.1,2.72])b.rbox(.6,.17,.42,.04,[0,y,z*.1],rail);b.bar([-.5,1.25,z*.14],[.5,1.25,z*.14],.1,blk,{seg:10});b.bar([2.15,1.78,0],[2.15,2.12,0],.07,blk,{seg:8});
  for(const x of[-4.75,.85,4.8])b.add(new THREE.CylinderGeometry(.14,.14,.1,14),rail,[x,x<0?2.25:2.3,z*.24],[90,0,0]);
  // torn clear tape hanging from the hinge
  b.surface((u,v)=>[mix(-.65,1.35,u)+.16*noise(v*60,u*30),1.35-1.05*v+.22*noise(u*70,9+z),z*(.32+.3*S(v*3.1)+.28*noise(u*95,v*95+z*20))],clear,18,14);b.surface((u,v)=>[mix(-.2,1.05,u)+.15*noise(v*70,u*40+5),1.15-.85*v+.2*noise(u*80+30,9+z),z*(.42+.2*S(v*4)+.6*noise(u*170,v*170+z*30))],clear,18,14)});
 // wheels
 for(const z of[-1,1]){const X=-6.95,Zc=z*6.15;b.group([X,1.5,Zc],[90,0,0],()=>{const s=z;
   b.lathe([[1.02,-.36],[1.3,-.4],[1.43,-.33],[1.5,-.2],[1.5,-.05],[1.46,0],[1.5,.05],[1.5,.2],[1.43,.33],[1.3,.4],[1.02,.36],[1.02,-.36]],[0,0,0],rub,null,56);
   b.lathe([[0,-.22],[1.03,-.22],[1.03,.3],[.94,.33],[.9,.2],[.86,.12],[0,.12]],[0,0,0],rail,s<0?[180,0,0]:null,44);
   const f=s>0?1:-1;b.cyl(.34,.26,[0,f*.2,0],rail,s<0?[180,0,0]:null,{r2:.28,seg:24});b.cyl(.13,.1,[0,f*.36,0],white,null,{seg:14});
   for(let i=0;i<10;i++){const a=i*PI/5;b.box(.56,.1,.1,[C(a)*.6,f*.17,S(a)*.6],rail,[0,-a*180/PI,0]);b.cyl(.085,.04,[C(a+.314)*.66,f*.13,S(a+.314)*.66],blk,null,{seg:10})}});
  b.rbox(1.7,1.5,.7,.2,[-6.4,2.2,z*5.4],blk);b.bar([-6.95,1.5,z*5.1],[-6.95,1.5,z*6.1],.24,blk,{seg:12})}
 b.bar([-6.95,1.5,-5.3],[-6.95,1.5,5.3],.2,rail,{seg:12});b.rbox(.7,.9,11,.12,[-6.5,2.4,0],blk);
 // handle end: ribbed crate wall with the telescoping handle
 {const s=poly([[-4.6,0],[4.6,0],[4.6,12.2],[4.3,12.6],[-4.3,12.6],[-4.6,12.2]]);for(let i=0;i<6;i++)for(let j=0;j<7;j++)if(Math.abs(i-2.5)<2.1||j%2)hole(s,-3.5+i*1.4,1.5+j*1.6,.5,.6);b.extrude(s,.35,[-6.85,2.7,0],blk,[0,90,0],{bevel:.04,seg:2});
  b.rbox(.6,.45,8.2,.12,[-6.9,15.25,0],blk);b.rbox(.08,11.6,8.6,.03,[-6.6,8.9,0],blk);
  for(const z of[-1,1]){b.rbox(.75,12.4,1,.16,[-7.35,9,z*3.1],blk);b.rbox(.5,12.6,.12,.05,[-7.62,9,z*2.75],blk);b.rbox(.95,.8,1.25,.14,[-7.38,15.1,z*3.1],blk);b.add(new THREE.CylinderGeometry(.16,.16,.1,12),rail,[-7.76,4.2,z*3.1],[0,0,90])}
  const q=new THREE.Shape();q.moveTo(-3.45,14.2);q.lineTo(3.45,14.2);q.lineTo(3.5,16.2);q.quadraticCurveTo(3.5,17.25,2.5,17.36);q.quadraticCurveTo(0,17.62,-2.5,17.36);q.quadraticCurveTo(-3.5,17.25,-3.5,16.2);q.closePath();
  const o=new THREE.Path();o.moveTo(-2.1,15.35);o.lineTo(2.1,15.35);o.quadraticCurveTo(2.65,15.35,2.65,15.85);o.quadraticCurveTo(2.65,16.3,2.1,16.34);o.quadraticCurveTo(0,16.5,-2.1,16.34);o.quadraticCurveTo(-2.65,16.3,-2.65,15.85);o.quadraticCurveTo(-2.65,15.35,-2.1,15.35);q.holes.push(o);
  const e=new THREE.ExtrudeGeometry(q,{depth:.42,bevelEnabled:true,bevelSize:.27,bevelThickness:.32,bevelSegments:5,curveSegments:12});e.translate(0,0,-.21);b.add(kit.toCreasedNormals(kit.inchUV(e),.7),blk,[-7.3,0,0],[0,90,0]);
  for(const x of[-1,1])b.rbox(.05,.5,3.9,.02,[-7.3+x*.53,16.9,0],rub);b.rbox(.5,.16,1.1,.07,[-7.3,15.2,0],rail);
  for(const z of[-1,1])b.rbox(.3,.1,.5,.04,[-7.3,15.12,z*1.9],blk)}

 // ---------- what's inside ----------
 const scrib=(c,x,y,W,n,k=1,s=1)=>{const r=rng(n*31+s);for(let i=0;i<n;i++){let q=x;while(q<x+W*r(.55,1)){const l=r(8,30)*k;c.fillRect(q,y+i*11*k,l,3.4*k);q+=l+6*k}}};
 const printT=drawTex(1024,1024,(c,W,H)=>{const g=c.createLinearGradient(W*.1,0,W,H*.75);g.addColorStop(0,'#f8f0cc');g.addColorStop(.45,'#f2df86');g.addColorStop(1,'#e8c23e');c.fillStyle=g;c.fillRect(0,0,W,H);c.fillStyle='#fbfaf4';c.fillRect(0,0,W,120);c.fillRect(0,690,W,H);
  c.save();c.translate(60,640);c.rotate(-PI/2);c.fillStyle='#a88a3a';for(let i=0;i<4;i++)scrib(c,0,i*62,430,2,1.9,i+3);c.restore();
  c.strokeStyle='#3f3419';c.lineCap='round';const brush=(x,y,a0,a1,rx,ry,k)=>{let px,py;for(let i=0;i<=60;i++){const t=i/60,a=mix(a0,a1,t),X=x+C(a)*rx,Y=y+S(a)*ry;if(i){c.lineWidth=k*(.35+S(t*PI)*.9);c.beginPath();c.moveTo(px,py);c.lineTo(X,Y);c.stroke()}px=X;py=Y}};
  brush(610,320,-.5,-5.1,105,120,24);brush(690,440,-2.6,.9,40,30,15);for(let i=0;i<4;i++)brush(830+i%2*8,230+i*62,i-.5,i+4.4,30,26,9);
  c.fillStyle='#8f7a38';scrib(c,560,560,380,4,1.9);c.fillStyle='#9a9a94';scrib(c,80,770,800,9,2,5);c.fillStyle='#b9b4a4';c.fillRect(905,600,90,60);c.strokeStyle='#d8d0b2';c.lineWidth=5;c.strokeRect(2,2,W-4,H-4)});
 const pr=mat({map:printT,roughness:.55,...two}),r=rng(19);
 // lower layers so the crate reads full
 b.rbox(6.4,5.2,8.6,.08,[-2.6,7,-.6],card,[0,4,0]);b.rbox(4.2,3.6,6.5,.08,[3.3,6.2,-1.8],white,[0,-7,0]);
 for(let i=0;i<16;i++){const X=r(-1.7,2),Z=r(-1.9,1.9),a=r(-14,14)+(i%2)*90,Y=9.8+i*.17,c1=r(-.35,.35),tl=r(-9,9),w1=r(5,6.6),l1=r(6,7.6),o=r(0,99);b.group([X,Y,Z],[tl,a,r(-8,8)],()=>b.surface((u,v)=>[(u-.5)*w1,c1*((u-.5)**2*5)+.18*noise(u*40+o,v*40),(.5-v)*l1],i%5===3?cyan:i%3?white:pr,8,8))}
 /** Thin board with a visible edge. */
 const board=(W,H,at,rot,m=white,t=.07)=>b.rbox(W,H,t,.02,at,m,rot,1);
 // big white carton on its corner: plain face to the front left, end flap with a thumb notch to the right
 b.group([-.9,15.1,-1],[-17,-27,-11],()=>{const W=4.7,H=4.3,D=4.9;
  board(W,H,[0,0,D/2]);board(W,H,[0,0,-D/2]);board(W,D,[0,-H/2,0],[90,0,0]);board(W,D,[0,H/2,0],[90,0,0]);board(D,H,[-W/2,0,0],[0,90,0]);
  const f=poly([[-D/2+.1,-H/2+.05],[D/2-.1,-H/2+.05],[D/2-.04,H/2-.05],[-D/2+.04,H/2-.05]]),n=new THREE.Path;n.absellipse(.2,-H/2+.5,.62,.5,0,PI*2);f.holes.push(n);b.extrude(f,.07,[W/2-.02,0,0],white,[0,90,4],{bevel:.015,seg:10});b.box(.05,1.6,2,[W/2-.3,-H/2+.8,-.2],card);
  b.group([W/2+.05,H/2-.1,-.5],[0,0,-38],()=>{b.rbox(1.25,.06,1.9,.02,[.6,0,0],white,null,1);b.rbox(.62,.05,1.94,.02,[.35,.05,0],cyan,null,1)});
  b.group([W/2,-.2,D/2],[0,24,0],()=>b.extrude([[0,-1.9],[1.1,-1.5],[1.15,1.5],[0,1.95]],.06,[0,0,0],white,null,{bevel:.015,seg:2}))});
 b.group([2.1,13.5,-2.9],[8,-14,-9],()=>{b.rbox(2.4,3.6,1.7,.05,[0,0,0],white);b.rbox(2.42,.6,1.72,.05,[0,1.52,0],cyan)});
 // cream printed carton leaning on the front wall
 b.group([-2.6,13.7,3.15],[-34,10,-7],()=>{b.rbox(4.7,4.9,1.5,.05,[0,0,0],white);b.plane(4.6,4.8,[0,0,.765],pr);b.plane(1.4,4.8,[-2.365,0,0],pr,[0,-90,0])});
 b.group([.5,13.45,3.3],[-58,-16,9],()=>{b.rbox(3.1,3.9,.35,.05,[0,0,0],pr)});
 // blue folder and pale packet, grey sleeve
 b.group([2.5,13.9,2.3],[-24,-18,-12],()=>{b.rbox(2.9,3.6,.22,.05,[0,0,0],cyan);b.plane(1.7,.8,[.1,.5,.13],white)});
 b.group([1.9,14.2,4.35],[-66,12,-5],()=>{b.surface((u,v)=>[(u-.5)*4,(v-.5)*2.7,.3*S(PI*u)*S(PI*v)+.14*noise(u*70,v*60)],cyan,24,18);b.surface((u,v)=>[(u-.5)*4.3,(v-.5)*3,.05+.34*S(PI*u)*S(PI*v)+.18*noise(u*80+9,v*70)],clear,24,18)});
 b.group([4.1,13.6,-.6],[-5,-24,-8],()=>{b.rbox(2.3,6,.12,.04,[0,0,.45],card);b.rbox(2.3,6,.12,.04,[0,0,-.45],card);b.rbox(.12,6,.9,.04,[-1.1,0,0],card)});
 // crinkled plastic-wrapped packet in the back corner by the handle
 const bagT=drawTex(256,256,(c,W,H)=>{c.fillStyle='#1c5fb0';c.fillRect(0,0,W,H);const q=rng(8);for(let i=0;i<46;i++){c.fillStyle=['#2f6fc0','#7fa9dc','#123f80','#dfe9f5'][i%4];c.beginPath();const x=q(0,W),y=q(0,H);c.moveTo(x,y);c.lineTo(x+q(-44,44),y+q(-34,34));c.lineTo(x+q(-44,44),y+q(-34,34));c.fill()}}),bagM=mat({map:bagT,roughness:.35});
 const lump=(k,m,a,s)=>b.group(a,[12,30,-14],()=>{const g=new THREE.SphereGeometry(1,34,22),p=g.attributes.position;for(let i=0;i<p.count;i++){const X=p.getX(i),Y=p.getY(i),Z=p.getZ(i),q=k/Math.pow(Math.abs(X)**3.5+Math.abs(Y)**3.5+Math.abs(Z)**3.5,1/3.5)*(1+.3*noise(X*19+90,Y*21+Z*20)+.5*Math.abs(noise(X*30+Z*22+k*50,Z*29+Y*33))-.1);g.attributes.uv.setXY(i,X*.5+.5+.05*Y,Y*.5+.5+.16*Z);p.setXYZ(i,X*q*s[0],Y*q*s[1],Z*q*s[2])}g.computeVertexNormals();b.add(g,m)});
 lump(.92,bagM,[-4.5,14.2,-3.6],[1.5,2.1,1.2]);lump(1.02,clear,[-4.5,14.3,-3.6],[1.6,2.2,1.35]);
 return b.g}
