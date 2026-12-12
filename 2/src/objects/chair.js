// Black mesh task chair. Modelled with the seat front at +z, then turned 180 so the backrest sits at +z like the first version.
export default function(kit){const{builder,M,mat,THREE,pixelTex,noise,rng,inchUV}=kit,b=builder(),{sin,cos,PI,abs,pow,sign,max,min,hypot}=Math;
 const mix=(a,c,t)=>a+(c-a)*t,clamp=(x,a=0,c=1)=>max(a,min(c,x)),sm=(a,c,x)=>{x=clamp((x-a)/(c-a));return x*x*(3-2*x)},sp=(x,n)=>sign(x)*pow(abs(x),2/n);
 // ---- materials ----
 const hex=(x,y,p)=>{const a=p*.8660254;y*=.8660254;let best=1e9;const j0=Math.round(y/a);for(let j=j0-1;j<=j0+1;j++){const o=(j&1)?p/2:0,i=Math.round((x-o)/p);best=min(best,hypot(x-o-i*p,y-j*a))}return best/p};
 const holes=pixelTex(512,512,(x,y)=>{const d=hex(x,y,64);return sm(.225,.32,d)},{inches:1.6,inchesY:1.386});holes.anisotropy=16;
 const weave=(lo,hi)=>pixelTex(512,512,(x,y)=>{const d=hex(x,y,64),q=mix(lo,hi,sm(.2,.42,d));return[q,q,q*1.03]},{inches:1.04,inchesY:.9,color:true});
 const dimple=pixelTex(512,512,(x,y)=>sm(.14,.46,hex(x,y,64)),{inches:1.04,inchesY:.9});
 // the net's shadow: an invisible sheet with coarser holes that a shadow map can resolve, so the floor gets a half shadow
 const gaps=pixelTex(256,256,(x,y)=>sm(.31,.35,hex(x,y,32)),{inches:2.8,inchesY:2.425});gaps.generateMipmaps=false;gaps.minFilter=THREE.LinearFilter;
 const veil=mat({alphaMap:gaps,alphaTest:.5,side:THREE.DoubleSide,colorWrite:false,depthWrite:false});
 const net=mat({color:'#2c2e31',roughness:.7,alphaMap:holes,transparent:true,alphaTest:.02,side:THREE.DoubleSide,depthWrite:false});
 const cloth=mat({map:weave(3,16),roughness:.78,bumpMap:dimple,bumpScale:1,specularIntensity:.5,sheen:.04,sheenRoughness:.5,sheenColor:'#9aa0a8'});
 const blk=M.plastic('#17181a',.46),pad=M.plastic('#1d1f20',.42),dark=M.plastic('#0b0c0d',.72),steel=M.painted('#141517',.34),chrome=M.metal('#9a9ea3',.28),dust=M.plastic('#6f6e69',.9);
 // ---- closed skin: f(u,v) with v running around the section; outward facing is worked out from the volume ----
 const add=(g,m)=>{const e=new THREE.Mesh(g,m);e.castShadow=e.receiveShadow=true;b.into.add(e);return e};
 const loft=(f,m,nu=30,nv=20,loop=false)=>{const P=[],I=[],W=nv+1;for(let i=0;i<=nu;i++)for(let j=0;j<=nv;j++)P.push(...f(i/nu,(j%nv)/nv));
  let vol=0;const V=k=>[P[k*3],P[k*3+1],P[k*3+2]],tri=(a,c,d)=>{I.push(a,c,d);const A=V(a),B=V(c),C=V(d);vol+=A[0]*(B[1]*C[2]-B[2]*C[1])+A[1]*(B[2]*C[0]-B[0]*C[2])+A[2]*(B[0]*C[1]-B[1]*C[0])};
  for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const a=i*W+j,c=a+W;tri(a,a+1,c);tri(a+1,c+1,c)}
  if(vol<0)for(let i=0;i<I.length;i+=3)[I[i],I[i+1]]=[I[i+1],I[i]];
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(new Float32Array(P.length/3*2),2));g.setIndex(I);g.computeVertexNormals();
  const n=g.attributes.normal,weld=(a,c)=>{const q=[n.getX(a)+n.getX(c),n.getY(a)+n.getY(c),n.getZ(a)+n.getZ(c)],l=hypot(...q)||1;n.setXYZ(a,q[0]/l,q[1]/l,q[2]/l);n.setXYZ(c,q[0]/l,q[1]/l,q[2]/l)};
  for(let i=0;i<=nu;i++)weld(i*W,i*W+nv);if(loop)for(let j=0;j<=nv;j++)weld(j,nu*W+j);
  // points that meet at a closed end share one normal, so tips stay smooth
  else for(const q of[0,nu*W]){const o=[];for(let j=0;j<=nv;j++){const t=[0,0,0];for(let k=0;k<=nv;k++)if(hypot(...V(q+j).map((c,i)=>c-V(q+k)[i]))<1e-3){t[0]+=n.getX(q+k);t[1]+=n.getY(q+k);t[2]+=n.getZ(q+k)}const l=hypot(...t)||1;o.push(t.map(c=>c/l))}o.forEach((t,j)=>n.setXYZ(q+j,...t))}
  return add(inchUV(g),m)};
 /** Flat bar swept through points: [x,y,z,width,thick]; `side` is the width direction. */
 const strap=(pts,side,m,{nu=40,nv=16,n=4,round=0}={})=>{const c=new THREE.CatmullRomCurve3(pts.map(p=>new THREE.Vector3(p[0],p[1],p[2])),false,'centripetal'),S=new THREE.Vector3(...side),L=pts.length-1;const at=u=>{const q=u*L,i=min(L-1,q|0),t=q-i;return[3,4].map(k=>{const P=j=>pts[clamp(j,0,L)][k],a=P(i),c=P(i+1),m=(c-P(i-1))/2,n=(P(i+2)-a)/2,t2=t*t,t3=t2*t;return(2*t3-3*t2+1)*a+(t3-2*t2+t)*m+(3*t2-2*t3)*c+(t3-t2)*n})};
  return loft((U,v)=>{let k=1,u=U;const row=Math.round(U*nu);if(!round)u=clamp((row-2)/(nu-4)); /* two spare rows at each end make a crisp flat cap */if(round){const e=min(U,1-U)*nu;if(e<4){k=sin(max(.001,e/4)*PI/2);k=pow(k,.7)}}
   const p=c.getPoint(u),T=c.getTangent(u),N=new THREE.Vector3().crossVectors(T,S).normalize(),w=new THREE.Vector3().crossVectors(N,T).normalize(),[W,H]=at(u),a=v*2*PI,x=sp(cos(a),n)*W/2*k,y=sp(sin(a),n)*H/2*k;
   if(!round&&(row===0||row===nu))return[p.x,p.y,p.z];return[p.x+w.x*x+N.x*y,p.y+w.y*x+N.y*y,p.z+w.z*x+N.z*y]},m,nu,nv)};
 b.group(null,[0,180,0],()=>{
  // ================= backrest =================
  const Y0=22.6,Y1=39.7,YC=(Y0+Y1)/2,HH=(Y1-Y0)/2;
  const edge=(t,k=0)=>{const c=cos(t),s=sin(t),n=s>0?3.9:4.8,y=sp(s,n),hw=8.95+.85*y-.4*y*y;return[sp(c,n)*(hw-k),YC+y*(HH-k)]};
  const Z=(x,y)=>{const v=(y-Y0)/(Y1-Y0);return-9.05-(y-Y0)*.155+1.9*pow(abs(x)/9,2.1)+.75*Math.exp(-pow((v-.3)/.28,2))-.45*pow(clamp(v-.6,0,1)/.4,2)};
  // net: a polar sheet pulled over the frame, wrapped round its rim and hemmed behind
  {const nr=20,nt=112,P=[],U=[],I=[];for(let i=0;i<=nr;i++)for(let j=0;j<=nt;j++){const t=j/nt*2*PI,f=i/nr;let x,y,z;
    if(f<.8){const k=f/.8,[ex,ey]=edge(t,.2);x=ex*k;y=YC+(ey-YC)*k;z=Z(x,y)+.05}else{const a=(f-.8)/.2,[ex,ey]=edge(t,a<.75?.2*pow(cos(a/.75*PI/2),2)*1:0),q=edge(t,(a>.75?(a-.75)*5.2:0));x=a>.75?q[0]:ex;y=a>.75?q[1]:ey;z=Z(ex,ey)+.05-(a<.75?1.02*sm(0,.75,a):1.02)}
    P.push(x,y,z);const o=f<.8?0:(f-.8)*5,l=hypot(x,y-YC)||1;U.push(x+x/l*o,y+(y-YC)/l*o)}
   for(let i=0;i<nr;i++)for(let j=0;j<nt;j++){const a=i*(nt+1)+j,c=a+nt+1;I.push(a,c,a+1,a+1,c,c+1)}
   const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setIndex(I);g.computeVertexNormals();add(g,net).castShadow=false;
   const q=[],w=[],x=[];for(let i=0;i<=6;i++)for(let j=0;j<=32;j++){const[ex,ey]=edge(j/32*2*PI,.5),X=ex*i/6,Y=YC+(ey-YC)*i/6;q.push(X,Y,Z(X,Y)-.1);w.push(X,Y);if(i<6&&j<32){const a=i*33+j,c=a+33;x.push(a,c,a+1,a+1,c,c+1)}}
   const h=new THREE.BufferGeometry();h.setAttribute('position',new THREE.Float32BufferAttribute(q,3));h.setAttribute('uv',new THREE.Float32BufferAttribute(w,2));h.setIndex(x);h.computeVertexNormals();add(h,veil).receiveShadow=false}
  // frame ring under the net
  loft((u,v)=>{const t=u*2*PI,a=v*2*PI,w=.7+.14*pow(abs(cos(t)),2),[x,y]=edge(t,.04+w+sp(cos(a),4.5)*w);const q=edge(t,.05+w);return[x,y,Z(q[0],q[1])-.48+sp(sin(a),4.5)*.47+(Z(x,y)-Z(q[0],q[1]))]},dark,120,16,true);
  // stitched rim cord
  b.tube(Array.from({length:72},(_,i)=>{const[x,y]=edge(i/72*2*PI,.0);return[x,y,Z(x,y)-.62]}),.11,dark,{seg:144,sides:6,closed:true});
  // curved lumbar bar: the lower lip of the oval window
  const smile=x=>30.3+4.6*pow(abs(x)/7.9,2.5);
  loft((u,v)=>{const x=mix(-8,8,u),dy=(smile(x+.01)-smile(x-.01))/.02,l=hypot(1,dy),a=v*2*PI,w=.52+.25*pow(abs(x)/8,3),q=sp(cos(a),3)*w,X=x-dy/l*q,Y=smile(x)+q/l;return[X,Y,Z(X,Y)-.42+sp(sin(a),3)*.3]},dark,56,14);
  // two flat steel uprights, from under the seat to the lumbar bar
  for(const s of[-1,1]){const x=s*1.68,zb=y=>Z(x,y)-1.0;
   strap([[x,14.55,-2.5,.95,.34],[x,14.55,-7,.95,.34],[x,14.8,-9.6,.95,.34],[x,16.2,-10.75,.95,.34],[x,18.5,-10.75,.95,.34],[x,22.6,zb(22.6)-.12,.95,.34],[x,26.5,zb(26.5),.95,.34],[x,30.5,zb(30.5)+.12,.95,.34]],[1,0,0],steel,{nu:60,nv:12,n:7});
   b.cyl(.27,.22,[x,30.1,zb(30.1)-.1],chrome,[90,0,0],{seg:14});b.cyl(.27,.22,[x,23.6,zb(23.6)-.22],chrome,[90,0,0],{seg:14})}
  // carrier plate joining uprights to the lower rim
  b.rbox(4.7,1.5,.3,.12,[0,23.1,Z(0,23.1)-.85],blk,[-8,0,0],3);
  // ================= seat =================
  const ST=18.75;const out=t=>{const s=sin(t),c=cos(t),n=s>0?3.3:3.7,zz=sp(s,n),xx=sp(c,n);return[xx*(9.75+.75*zz-.55*zz*zz),zz*9.35+.35]};
  const prof=[[0,0],[.3,0],[.55,0],[.72,-.04],[.84,-.2],[.92,-.52],[.97,-1.02],[.995,-1.7],[.99,-2.35],[.955,-2.92],[.9,-3.2],[.84,-3.25]],pc=new THREE.SplineCurve(prof.map(p=>new THREE.Vector2(...p)));
  const seatY=(x,z)=>-.42*Math.exp(-pow(x/6.2,2)-pow((z+1.8)/5,2))-.95*pow(sm(4.2,10.2,z),1.5)+.12*Math.exp(-pow(x/1.8,2)-pow((z-5.5)/3,2))+.22*sm(-5,-9,z)*(1-abs(x)/14);
  const seatP=(t,k)=>{const[x,z]=out(t),q=pc.getPoint(k),X=x*q.x,Zz=z*q.x,fade=sm(-3.2,-.6,q.y);return[X,ST+q.y+seatY(X,Zz)*mix(.35,1,fade)+noise(X*7,Zz*7)*.045,Zz]};
  {const nr=36,nt=112,P=[],U=[],I=[];for(let j=0;j<=nt;j++){const t=j/nt*2*PI;let arc=0,last=null;for(let i=0;i<=nr;i++){const p=seatP(t,i/nr);if(last)arc+=hypot(p[0]-last[0],p[1]-last[1],p[2]-last[2]);last=p;const[x,z]=out(t),l=hypot(x,z);P.push(...p);U.push(x/l*arc,z/l*arc)}}
   for(let j=0;j<nt;j++)for(let i=0;i<nr;i++){const a=j*(nr+1)+i,c=a+nr+1;I.push(a,c,a+1,a+1,c,c+1)}
   const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setIndex(I);g.computeVertexNormals();const n=g.attributes.normal;for(let i=0;i<=nr;i++){const a=i,c=nt*(nr+1)+i,q=[n.getX(a)+n.getX(c),n.getY(a)+n.getY(c),n.getZ(a)+n.getZ(c)],l=hypot(...q)||1;for(const k of[a,c])n.setXYZ(k,q[0]/l,q[1]/l,q[2]/l)}for(let j=0;j<=nt;j++)n.setXYZ(j*(nr+1),0,1,0);add(g,cloth)}
  // moulded pan under the cushion
  loft((u,v)=>{const k=[[0,15.9],[.9,15.75],[.9,15.45],[.86,15.2],[.7,15.0],[.35,14.95],[0,14.95]],q=u*6,i=min(5,q|0),r=mix(k[i][0],k[i+1][0],q-i),[x,z]=out(v*2*PI);return[x*r,mix(k[i][1],k[i+1][1],q-i)-.25*sm(4,10,z*r)*sm(0,.16,u),z*r]},dark,18,64);
  // lint specks, as in the photos
  {const r=rng(31);for(let i=0;i<9;i++){const x=r(-6,6),z=r(-5,6),p=ST+seatY(x,z)+noise(x*7,z*7)*.045;b.box(r(.04,.11),.02,.035,[x,p+.015,z],dust,[0,r(0,180),0])}}
  // ================= tilt mechanism =================
  b.rbox(8.6,.22,8.4,.08,[0,14.82,-.4],steel,null,2);
  strap([[0,14.2,-4.6,4.6,1.0],[0,14.1,-1.5,4.8,1.5],[0,14.1,2,4.6,1.5],[0,14.3,4.2,3.6,.9]],[1,0,0],steel,{nu:24,nv:24,n:7});
  for(const x of[-3.6,3.6])for(const z of[-3.8,3])b.cyl(.3,.2,[x,14.64,z],chrome,null,{seg:6});
  b.cyl(.95,1.2,[0,12.95,2.9],blk,null,{seg:24});for(let i=0;i<12;i++){const a=i*PI/6;b.cyl(.14,1.15,[sin(a)*.93,12.95,2.9+cos(a)*.93],blk,null,{seg:8})}b.cyl(.3,.6,[0,13.7,2.9],chrome,null,{seg:12});
  b.tube([[-1.5,14.1,1],[-5,14.05,1.2],[-8.2,13.85,1.5],[-9.4,13.7,1.6]],.19,steel,{sides:8,seg:24});strap([[-8.6,13.82,1.55,.5,.35],[-9.6,13.68,1.6,.85,.36],[-10.9,13.55,1.7,.95,.3]],[0,0,1],blk,{nu:20,nv:12,n:3,round:1});
  // back bracket clamp and height knob
  b.rbox(5,.75,2.6,.15,[0,14.5,-6.3],blk,null,3);b.rbox(4.6,1.2,.6,.18,[0,15.5,-10.55],blk,null,3);for(const x of[-1.68,1.68])b.cyl(.28,.2,[x,15.5,-10.9],chrome,[90,0,0],{seg:6});
  // ================= arms =================
  for(const s of[-1,1]){
   // blade: bolts under the seat, curls round the cushion, flares into the pad
   strap([[s*5.2,14.55,-.8,2.9,.42],[s*8.6,14.6,-.9,2.8,.6],[s*10.35,15.15,-1,2.6,.9],[s*11.05,16.9,-1.1,2.35,1],[s*11.3,19.8,-1,2.25,1],[s*11.5,22.9,-.75,2.5,1],[s*11.62,25.2,-.5,3.4,1.15],[s*11.62,26.3,-.4,4.7,1.6],[s*11.6,26.86,-.4,5.2,1.8]],[0,0,1],blk,{nu:60,nv:24,n:3.6});
   for(const z of[-1.7,.1])b.cyl(.32,.2,[s*6.2,14.25,z],chrome,null,{seg:6});
   // pad: narrow and tucked in at the back, broad and square at the front, arched along its length
   const pf=(drop,thin)=>(u,v)=>{u-=.82*sin(2*PI*u)/(2*PI);const a=v*2*PI,z0=mix(-5.5+2.6*thin,5.3-2.2*thin,u),e=min(u,1-u)*(10.8-4.8*thin),U=(z0+5.5)/10.8,nose=u>.5,R=nose?.95:1.1,k=e<R?pow(1-pow(1-e/R,nose?3:2.2),nose?1/3:1/2.2):1,ke=e<.45?pow(max(0,1-pow(1-e/.45,2)),.5):1,w=mix(2.0,3.4,sm(0,.75,U))/2-thin,cx=11.6-.95*pow(clamp((.55-U)/.55),2)-.12*pow(clamp((U-.6)/.4),2),y=27.25-1.0*pow(clamp((.42-U)/.42),2)-.8*pow(clamp((U-.42)/.58),1.9),X=sp(cos(a),4)*w*k,h=sp(sin(a),2.5)*(drop?.2:.42)*ke;
     return[s*(cx+X),y-drop+h-.06*pow(X/1.6,2),z0]};
   loft(pf(0,0),pad,56,32);loft(pf(.36,.6),dark,30,18)}
  // ================= column =================
  b.cyl(.55,1.4,[0,13.2,0],chrome,null,{seg:20});
  b.lathe([[.95,5],[1.38,6.2],[1.38,6.5],[1.3,6.6],[1.3,9.0],[1.33,9.04],[1.33,9.2],[1.21,9.28],[1.21,11.2],[1.24,11.24],[1.24,11.4],[1.12,11.48],[1.12,12.9],[1.15,12.95],[1.15,13.1],[.55,13.15]],[0,0,0],blk,null,36);
  // ================= five-star base =================
  b.lathe([[0,2.7],[1.6,2.7],[2.0,3.0],[2.15,3.9],[2.05,4.9],[1.75,5.45],[1.5,5.75],[1.42,6.15],[1.2,6.25]],[0,0,0],blk,null,40);
  const swivel=[196,166,212,181,150]; // wheels trail inward, hoods outward, as left in the photos
  for(let i=0;i<5;i++)b.group(null,[0,25+i*72,0],()=>{const top=u=>mix(5.35,4.05,pow(u,.85));
   loft((u,v)=>{const a=v*2*PI,z=mix(.9,12.35,u<.8?u/.8*.9:.9+.1*sin((u-.8)/.2*PI/2)),f=(z-.9)/11.45,e=12.35-z,R=1.05,k=e<R?pow(max(0,1-pow(1-e/R,2)),.5):1,w=mix(1.2,.93,f)+.12*sm(.75,.92,f),H=mix(2.35,1.45,f),x=sp(cos(a),sin(a)>0?3:6)*w*k*(sin(a)>0?.94:1),yy=sp(sin(a),sin(a)>0?3:6),t=top(f)-.5*pow(clamp(1-e/1.3),2);return[x,t-H/2+yy*H/2*(e<.35?mix(.72,1,sqrt(e/.35)):1),z]},blk,40,22);
   // hollow underside, socket and split line at the toe
   const low=z=>{const f=(z-.9)/11.45;return top(f)-mix(2.35,1.45,f)};strap([2,3.5,5,6.5,8,9.4].map(z=>[0,low(z),z,mix(1.75,1.35,(z-2)/7.4),.05]),[1,0,0],dark,{nu:20,nv:8,n:8});for(const z of[3.4,4.9,6.4,7.9])b.box(1.35,.08,.13,[0,low(z)-.02,z],blk);
   b.cyl(.86,.14,[0,2.52,11.15],dark,null,{seg:24});b.cyl(.23,.5,[0,2.35,11.15],chrome,null,{seg:12});
   // twin-wheel caster
   b.group([0,0,11.15],[0,swivel[i],0],()=>{const r=1.13,cz=.38;
    // hood: a rounded fender over both wheels, longer behind than in front
    loft((u,v)=>{const a=mix(-.54,PI*.78,u),q=v*2*PI,e=min(u,1-u)*4,k=e<.12?pow(max(0,1-pow(1-e/.12,2)),.5):1,R=1.265+sp(sin(q),3)*.085*k,x=sp(cos(q),5)*.9*(e<.3?mix(.72,1,sqrt(1-pow(1-e/.3,2))):1);const kk=1/pow(pow(abs(cos(a)),3)+pow(max(0,sin(a)),3)+(a<0?pow(-sin(a),3):0),1/3),K=a<0?1/cos(a):a<PI/2?min(kk,1.16):1;return[x,min(2.5+(R-1.265)*.6,r+sin(a)*R*K),cz-cos(a)*R*K]},blk,32,16);
    const web=new THREE.Shape();web.absarc(0,0,1.18,-.2,PI,false);web.lineTo(-.3,-.35);web.lineTo(.4,-.35);b.extrude(web.getPoints(9).map(p=>[p.x,p.y]),.3,[0,r,cz],blk,[0,90,0],{bevel:.03,seg:16});
    b.lathe([[0,2.1],[.62,2.1],[.6,2.36],[.45,2.46],[0,2.46]],[0,0,0],blk,null,20);b.cyl(.16,1.2,[0,r,cz],chrome,[0,0,90],{seg:10});
    for(const q of[-1,1]){b.lathe([[.2,.0],[1.02,.0],[1.11,.07],[1.13,.16],[1.13,.5],[1.08,.6],[.98,.64],[.92,.6],[.86,.64],[.5,.77],[0,.81]],[q*.22,r,cz],blk,[0,0,-q*90],24);b.tube(Array.from({length:18},(_,i)=>{const a=i/17*4.4+.5;return[q*.79,r+cos(a)*1.112,cz+sin(a)*1.112]}),.034,dust,{seg:34,sides:5})}})})
 });return b.g;
 function sqrt(x){return Math.sqrt(max(0,x))}}
