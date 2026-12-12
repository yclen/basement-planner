// Grey tower fan, seen from its slatted intake side (that side faces +x in the room, as in the photos).
// Built with the intake side on local +z, then turned a quarter turn. The wall side is never seen in the photos, so it is kept plain.
export default function(kit,{w,h,d}){const{builder,M,mat,TEX,THREE,drawTex}=kit,b=builder();
 const body=mat({color:'#5e5c5c',roughness:.36,metalness:.5,bumpMap:TEX.grain(),bumpScale:.12,side:THREE.DoubleSide}),
  baseM=mat({color:'#4d4b49',roughness:.5,metalness:.2,bumpMap:TEX.grain(),bumpScale:.2}),
  dark=mat({color:'#020203',roughness:1,side:THREE.DoubleSide}),drumM=mat({color:'#060304',roughness:.95,side:THREE.DoubleSide}),
  steel=M.metal('#8d8f94',.4),cord=M.plastic('#060607',.5);
 const{sin,cos,abs,PI,max,min,sign}=Math,mix=(a,c,t)=>a+(c-a)*t,ss=(a,c,x)=>{x=min(1,max(0,(x-a)/(c-a)));return x*x*(3-2*x)};
 const HW=3.7,SEAM=.95,Y0=1.15,CAP0=38.8,CAP1=40.85,TOP=h-.02,B0=9.4,B1=37.05,W0=13.9,W1=35.4;
 // plan curves; angle 0 points to +z, growing toward +x. Each returns [x,z].
 const bulge=a=>[3.38*sin(a),1.1+2.4*Math.pow(max(0,cos(a)),.86)];
 const front=a=>{const s=sin(a),c=cos(a);return[-HW*sign(s)*Math.pow(abs(s),.9),SEAM-4.4*Math.pow(max(0,c),.94)]};// a -90..90, 0 = middle of the wall side
 const rec=y=>mix(2.15,1.5,ss(7,38,y));// depth of the flat rear panel
 const wall=(f,a0,a1,y0,y1,nu,nv=1,m=body)=>b.surface((u,v)=>{const p=f(mix(a0,a1,u));return[p[0],mix(y0,y1,v),p[1]]},m,nu,nv,{inches:[8,y1-y0]});
 // frame of the curve at angle a: point and outward normal
 const at=(f,a)=>{const e=.01,p=f(a),q=f(a+e),r=f(a-e),tx=q[0]-r[0],tz=q[1]-r[1],l=Math.hypot(tx,tz)||1;return{p,n:[-tz/l,tx/l]}};
 // fix the sign of the normal so it always points away from the axis
 const atO=(f,a)=>{const r=at(f,a);if(r.n[0]*r.p[0]+r.n[1]*(r.p[1]-.6)<0){r.n[0]*=-1;r.n[1]*=-1}return r};
 const bar=(f,a0,a1,y,prof,m,nu)=>b.surface((u,v)=>{const{p,n}=atO(f,mix(a0,a1,u)),k=prof[Math.round(v*(prof.length-1))];return[p[0]+n[0]*k[0],y+k[1],p[1]+n[1]*k[0]]},m,nu,prof.length-1);
 const post=(f,a,r,y0,y1,m,depth)=>{const{p,n}=atO(f,a);b.bar([p[0]+n[0]*depth,y0,p[1]+n[1]*depth],[p[0]+n[0]*depth,y1,p[1]+n[1]*depth],r,m,{seg:8})};
 const ang=x=>Math.asin(x/3.38);

 b.group([0,0,0],[0,90,0],()=>{
 // ---- round weighted base with a raised collar
 b.lathe([[0,.06],[5.7,.06],[5.86,.13],[5.93,.28],[5.9,.8],[5.84,.94],[5.7,1.03],[5.3,1.08],[4.6,1.12],[0,1.16]],[0,0,0],baseM,null,96);
 b.lathe([[5.925,.31],[5.938,.335],[5.925,.36]],[0,0,0],dark,null,96);
 for(let i=0;i<5;i++)b.cyl(.5,.14,[4.6*sin(i*PI*.4),.07,4.6*cos(i*PI*.4)],dark,null,{seg:16});
 const foot=[];{const n=60;for(let i=0;i<n;i++){const a=i/n*PI*2,x=4.15*sign(cos(a))*Math.pow(abs(cos(a)),.6),y=3.75*sign(sin(a))*Math.pow(abs(sin(a)),.62);foot.push([x,y])}}
 b.extrude(foot,.34,[0,1.1,-.15],baseM,[-90,0,0],{bevel:.12});
 for(const s of[-1,1])b.box(.03,.03,1.1,[s*2.25,1.095,4.45],body,[2,s*12,0]);

 // ---- wall-side half shell
 wall(front,-PI/2,PI/2,Y0,CAP0+.06,64);
 // ---- side strips and flat rear panel, one strip per height band
 const lip=()=>.08;
 const pts=(y)=>{const R=rec(y),L=lip(y),k=[[-HW,SEAM+.025],[-HW,R+L-.2],[-HW,R+L-.16],[-HW+.05,R+L-.05],[-HW+.1,R+L],[-HW+.16,R+L-.01],[-HW+.2,R+L-.05],[-HW+.22,R],[-HW+.26,R+.005],[-HW+.7,R+.04]];
  const mid=[];for(let i=1;i<16;i++){const x=mix(-HW+.7,HW-.7,i/16);mid.push([x,R+.04+.07*cos(x/3*PI/2)])}
  return[...k,...mid,...k.map(q=>[-q[0],q[1]]).reverse()]};
 const N=34,strip=(i0,i1,y0,y1,nv)=>b.surface((u,v)=>{const y=mix(y0,y1,v),p=pts(y)[Math.round(mix(i0,i1,u))];return[p[0],y,p[1]]},body,i1-i0,nv,{inches:[7,y1-y0]});
 strip(0,N,Y0,B0+.4,14);strip(0,N,B1-.5,CAP0+.05,3);strip(0,9,B0+.4,B1-.5,20);strip(N-9,N,B0+.4,B1-.5,20);
 for(const s of[-1,1]){b.box(.05,CAP0-Y0,.05,[s*(HW-.04),(Y0+CAP0)/2,SEAM+.012],baseM)}

 // ---- rounded intake housing with its slatted window
 const E=PI/2,wa=ang(-1.6),wb=ang(3.08);
 const sec=[[-E,wa,34],[wa,wb,22],[wb,E,16]];// same breakpoints at every height, so no cracks
 sec.forEach(([a,c,k],i)=>{wall(bulge,a,c,W1,B1-.05,k);wall(bulge,a,c,B0+.05,W0,k);if(i!==1)wall(bulge,a,c,W0,W1,k)});
 // rolled edge, then the lens-shaped lid and underside
 for(const[ye,s]of[[B1,1],[B0,-1]]){
  for(const[a,c,k]of sec){bar(bulge,a,c,ye,[[0,-.05*s],[-.01,-.022*s],[-.03,-.006*s],[-.06,0]],body,k);
  b.surface((u,v)=>{const{p,n}=atO(bulge,mix(a,c,u)),q=[p[0]-n[0]*.06,p[1]-n[1]*.06];return[q[0],ye+(s>0?.07*v:0),mix(q[1],min(q[1],1.2),v)]},body,k,4)}}
 // window reveal
 const deep=.55,rim=.1;
 for(const[o,e,m]of[[0,rim,body],[rim,deep,dark]]){
  for(const a of[wa,wb]){const{p,n}=atO(bulge,a);b.surface((u,v)=>{const k=mix(o,e,u);return[p[0]-n[0]*k,mix(W0,W1,v),p[1]-n[1]*k]},m,1,1)}
  for(const y of[W0,W1])b.surface((u,v)=>{const{p,n}=atO(bulge,mix(wa,wb,u)),k=mix(o,e,v);return[p[0]-n[0]*k,y,p[1]-n[1]*k]},m,22,1)}
 // dark liner from the reveal back to the cavity
 for(const[a,s]of[[wa,-1],[wb,1]]){const{p,n}=atO(bulge,a);b.surface((u,v)=>[mix(p[0]-n[0]*deep,s*3.1,u),mix(W0-.3,W1+.3,v),mix(p[1]-n[1]*deep,.9,u)],dark,1,1)}
 const n=48,pitch=(W1-W0)/n,t=.066,prof=[[-.2,-t*.6],[-.03,-t],[.015,-t*.62],[.03,0],[.015,t*.62],[-.03,t],[-.2,t*.6]];
 for(let i=1;i<n;i++)bar(bulge,wa,wb,W0+i*pitch,prof,body,22);
 for(const x of[.4,1.9])post(bulge,ang(x),.055,W0,W1,body,-.06);
 // behind the slats: dark cavity and the tall blower drum
 b.surface((u,v)=>{const a=mix(-E,E,u);return[-3.1*sin(a),mix(W0-.3,W1+.3,v),.9-2.6*cos(a)]},dark,24,1);
 for(const y of[W0-.3,W1+.3])b.cyl(3.0,.04,[0,y,.2],dark,null,{seg:32});
 for(let i=0;i<34;i++){const a=i/34*PI*2;b.box(.05,W1-W0+.3,.42,[.5+1.75*sin(a),(W0+W1)/2,.75+1.75*cos(a)],drumM,[0,a*180/PI+28,0])}
 for(let i=0;i<7;i++)b.cyl(1.93,.1,[.5,W0+i*(W1-W0)/6,.75],drumM,null,{seg:32});

 // ---- top cap: band, bead, seam and dome
 const capE=a=>[HW*sign(sin(a))*Math.pow(abs(sin(a)),.84),SEAM+(3.5-SEAM)*Math.pow(max(0,cos(a)),.76)];
 const capZ=x=>SEAM+(3.5-SEAM)*Math.pow(cos(Math.asin(Math.pow(min(1,abs(x)/HW),1/.84))),.76);
 // closed outline, a 0..1 from the left seam across the intake side and back round the wall side
 const cap=a=>a<.5?capE(mix(-PI/2,PI/2,a*2)):front(mix(-PI/2,PI/2,a*2-1));
 const ringS=(prof,m,nu=128)=>b.surface((u,v)=>{const k=prof[Math.round(v*(prof.length-1))],p=cap(u);const t=1-ss(.1,1,k[0]),l=Math.hypot(p[0]/HW,p[1]/3.5)||1;return[p[0]*k[0]*mix(1,1/l,t),k[1],p[1]*k[0]*mix(1,1/l,t)]},m,nu,prof.length-1);
 ringS([[1,CAP0+.06],[1,CAP0+.4],[1,CAP1-.14],[.99,CAP1-.13]],body);
 ringS([[.99,CAP1-.14],[.99,CAP1-.08]],baseM);
 ringS([[.99,CAP1-.105],[1.002,CAP1-.085],[1.004,CAP1-.02],[.998,CAP1+.02],[.985,CAP1+.04]],body);
 // dome: the shape of a membrane blown up over the cap outline (solves laplace(u) = -1 with u = 0 on the rim), so it has no ridges
 const K=9,bas=(x,z)=>{const o=[1];let a=1,c=0;for(let k=1;k<K;k++){[a,c]=[(a*z-c*x)/4,(a*x+c*z)/4];o.push(a)}return o},S=.985,A=Array.from({length:K},()=>Array(K+1).fill(0));
 for(let i=0;i<160;i++){const p=cap(i/160),x=p[0]*S,z=p[1]*S,o=bas(x,z),t=x*x+z*z;for(let j=0;j<K;j++){for(let k=0;k<K;k++)A[j][k]+=o[j]*o[k];A[j][K]+=o[j]*t}}
 for(let i=0;i<K;i++)for(let j=0;j<K;j++)if(j!==i){const f=A[j][i]/A[i][i];for(let k=i;k<=K;k++)A[j][k]-=f*A[i][k]}
 const co=A.map((q,i)=>q[K]/q[i]),U=(x,z)=>bas(x,z).reduce((t,q,i)=>t+q*co[i],0)-x*x-z*z,u0=U(0,0);
 b.surface((u,v)=>{const p=cap(u),q=S*(1-v),x=p[0]*q,z=p[1]*q,e=v<.001?0:U(x,z)/u0;return[x,CAP1+.04+(TOP-CAP1-.06)*max(0,e),z]},body,128,20);
 b.surface((u,v)=>{const x=mix(-HW+.02,HW-.02,u);return[x,CAP0+.06,mix(.3,capZ(x)-.02,v)]},body,40,4);

 // ---- screws, latch and moulding details
 const hole=(p,nrm,r=.14)=>{const q=new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),new THREE.Vector3(...nrm).normalize()),put=(r1,hh,o,m,sg)=>{const e=b.cyl(r1,hh,[p[0]+nrm[0]*o,p[1]+nrm[1]*o,p[2]+nrm[2]*o],m,null,{seg:sg});e.quaternion.copy(q)};
  put(r*1.1,.03,-.006,baseM,20);put(r*.95,.03,.0,dark,20);put(r*.24,.012,.012,baseM,8)};
 const zAt=(x,y)=>{const p=pts(y);for(let i=1;i<p.length;i++)if(p[i][0]>=x&&p[i][0]>p[i-1][0])return mix(p[i-1][1],p[i][1],(x-p[i-1][0])/(p[i][0]-p[i-1][0]));return rec(y)};
 for(const s of[-1,1]){
  for(const[x,y]of[[3.12,38.3],[3.3,9.0],[3.2,3.3],[2.45,1.75]])hole([s*x,y,zAt(s*x,y)+.005],[0,0,1],.15);
  hole([s*1.65,CAP0+1.28,capZ(1.65)+.005],[s*.28,0,.96],.17);
  const a=ang(s*1.35),q=atO(bulge,a);hole([q.p[0],11.7,q.p[1]],[q.n[0],0,q.n[1]],.17);
  for(const y of[28,18.4]){const k=atO(bulge,ang(s*3.06)),e=b.rbox(.7,.2,.05,.098,[k.p[0],y,k.p[1]],dark,[0,Math.atan2(k.n[0],k.n[1])*180/PI,0],2);}
 }
 b.box(.5,.16,.12,[.1,B1-.04,3.48],dark);b.box(.3,.05,.12,[.1,B1-.1,3.5],steel);b.ball(.05,[.1,B1-1.05,3.49],body);
 // rating label
 const lab=drawTex(256,200,(c,W,H)=>{c.clearRect(0,0,W,H);c.fillStyle='rgba(22,22,24,.6)';for(let i=0;i<11;i++){let x=18;const e=i<5?140:232;while(x<e-12){const l=8+((i*37+x*13)%26);c.fillRect(x,20+i*15,min(l,e-x),6);x+=l+7}}c.beginPath();c.arc(198,52,30,0,7);c.fill();c.fillStyle='rgba(150,150,152,.9)';c.fillRect(184,44,28,5);c.fillRect(184,54,28,5)});
 b.plane(1.7,1.33,[.3,5,zAt(.35,5)+.03],M.decal(lab));

 // ---- wall side: plain framed outlet grille and a small control pad
 const skin=(a0,a1,y0,y1,o,m,k=14)=>b.surface((u,v)=>{const{p,n}=atO(front,mix(a0,a1,u));return[p[0]+n[0]*o,mix(y0,y1,v),p[1]+n[1]*o]},m,k,1);
 skin(-.46,.46,8.6,34.6,.02,dark);skin(-.3,.3,35.5,38.1,.025,dark);
 for(let i=1;i<40;i++)bar(front,-.46,.46,8.6+i*.65,[[.02,-.09],[.08,-.05],[.09,.04],[.02,.07]],body,12);
 const fr=[[0,-.12],[.09,-.09],[.11,0],[.09,.09],[0,.12]];
 for(const[q,y0,y1]of[[.46,8.6,34.6],[.3,35.5,38.1]]){for(const y of[y0,y1])bar(front,-q,q,y,fr,body,14);for(const a of[-q,q])post(front,a,.1,y0-.1,y1+.1,body,.0)}
 for(const a of[-.15,.15])post(front,a,.05,8.6,34.6,body,.03);
 for(let i=0;i<4;i++){const{p,n}=atO(front,(i<2?-1:1)*Math.asin(Math.pow(abs(-.75+i*.5)/HW,1/.9)));b.rbox(.34,.2,.08,.04,[p[0]+n[0]*.05,36.3,p[1]+n[1]*.05],steel,[0,Math.atan2(n[0],n[1])*180/PI,0],2)}

 // ---- power cord: leaves low on the rear, loops over the base
 b.cyl(.2,.5,[-3.55,1.55,1.4],cord,[0,0,90],{seg:14});
// lap round the column on the base, then out over the front edge to the floor
 b.tube([[-3.6,1.55,1.4],[-4.0,1.47,1.85],[-3.65,1.37,2.75],[-2.4,1.36,3.2],[-.5,1.36,3.35],[1.5,1.36,3.2],[3.1,1.36,2.8],[4.1,1.32,1.9],[4.75,1.2,.2],[4.6,1.2,-2],[3.5,1.2,-3.9],[1,1.2,-4.85],[-1.5,1.2,-4.75],[-3.8,1.2,-3.5],[-4.85,1.2,-1.2],[-4.8,1.2,1],[-4.15,1.2,2.95],[-2.6,1.2,4.2],[-.7,1.19,5.0],[1.2,1.12,5.45],[2.1,.8,5.72],[2.65,.22,5.8],[3.5,.085,5.75],[4.25,.14,5.6],[4.66,.28,5.3]],.075,cord,{sides:8,seg:340});
 b.group([4.75,.28,5.2],[0,-135,0],()=>{b.rbox(.95,.5,.6,.14,[-.3,0,0],cord);for(const z of[-.16,.16])b.box(.5,.24,.06,[-.95,0,z],steel)});
 });
 return b.g}
