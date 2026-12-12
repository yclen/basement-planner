// Loose chrome weight plates (satin white faces, fat chrome rims) heaped beside the heater, with an empty sports-drink bottle lying in front.
// Every plate is dropped in order and settles on whatever is already there, so overlaps tilt and nothing intersects.
// The real heap is about 24 x 13 inches; give it w>=18 and it spreads out as in the photos, otherwise it packs tighter.
const R=2.28,T=.92,PI=Math.PI;
export default function(kit,{w,h,d}){const{builder,mat,drawTex,rng,noise,THREE}=kit,b=builder(),r=rng(41);
 const chrome=mat({color:'#eceef0',roughness:.06,metalness:1,vertexColors:true}),
  hub=mat({color:'#6b6452',roughness:.36,metalness:.5,side:THREE.DoubleSide});
 // ---- satin face: lathe-turned rings, dull blotches, small dings
 const face=drawTex(1024,1024,(c,W)=>{const q=rng(7),C=W/2;c.fillStyle='#e9eae8';c.fillRect(0,0,W,W);
  for(let i=0;i<420;i++){c.strokeStyle=q()<.55?`rgba(120,124,126,${q(.05,.26)})`:`rgba(255,255,255,${q(.05,.3)})`;c.lineWidth=q(.5,2.2);const a=q(0,7);c.beginPath();c.arc(C,C,q(.38,.83)*C,a,a+q(1,6.2));c.stroke()}
  for(let i=0;i<150;i++){const a=q(0,7),l=q(.4,.82)*C,s=q(4,34),g=c.createRadialGradient(0,0,0,0,0,s);g.addColorStop(0,`rgba(96,97,92,${q(.08,.3)})`);g.addColorStop(1,'rgba(112,112,104,0)');c.save();c.translate(C+Math.cos(a)*l,C+Math.sin(a)*l);c.fillStyle=g;c.fillRect(-s,-s,2*s,2*s);c.restore()}
  for(let i=0;i<420;i++){const e=q()<.62?q(.765,.81):q(.4,.46),a=q(0,7),s=q(.8,4);c.fillStyle=`rgba(70,70,64,${q(.15,.6)})`;c.beginPath();c.ellipse(C+Math.cos(a)*e*C,C+Math.sin(a)*e*C,s,s*q(.4,1),a,0,7);c.fill()}
  for(let i=0;i<46;i++){const a=q(0,7),l=q(.45,.78)*C,t=q(0,7),n=q(6,46);c.strokeStyle=`rgba(80,82,82,${q(.15,.5)})`;c.lineWidth=q(.6,1.6);c.beginPath();c.moveTo(C+Math.cos(a)*l,C+Math.sin(a)*l);c.lineTo(C+Math.cos(a)*l+Math.cos(t)*n,C+Math.sin(a)*l+Math.sin(t)*n);c.stroke()}});
 const white=mat({map:face,roughness:.34,metalness:.2});
 // ---- one plate, resting on y=0
 const half=[];{const H=T/2,rIn=1.83; // outline of the upper half, from the ring's outer edge round to the belly
  half.push([1.815,H-.05],[rIn,H-.045],[1.855,H-.012],[1.89,H]);
  for(let i=1;i<=8;i++){const a=i/8*PI/2;half.push([1.9+.38*Math.sin(a),H-.36+.36*Math.cos(a)])}}
 const rim=[...half.map(([x,y])=>[x,-y]),...half.slice().reverse()];
 // hub: a nearly flat dark ring one shallow step below the white face, then a small rolled lip round the bore
 const hole=[[.5,-.12],[.5,-.3],[.515,-.335],[.55,-.35],[.59,-.34],[.62,-.305],[.66,-.295],[.8,-.305],[.92,-.318],[.945,-.335],[.965,-.4],[.985,-.418],[1.0,-.42]];
 const bore=[...hole.slice().reverse(),...hole.map(([x,y])=>[x,-y])];
 // underside shading baked into the chrome: the belly of a plate only ever mirrors the dark gap below it
 const rimG=new THREE.LatheGeometry(rim.map(q=>new THREE.Vector2(...q)),80);{const p=rimG.attributes.position,c=new Float32Array(p.count*3);for(let i=0;i<p.count;i++){const y=p.getY(i)/(T/2),k=Math.max(0,Math.min(1,(y+.75)/1.05)),v=.1+.9*k*k*(3-2*k);c.set([v*.97,v*.985,v],i*3)}rimG.setAttribute('color',new THREE.BufferAttribute(c,3))}
 const plate=(x,z,y,nx,nz,spin,s=1)=>{const q=b.group([x,y,z],null,()=>{b.add(rimG,chrome);b.lathe(bore,null,hub,null,40);
   for(const k of[1,-1]){const g=new THREE.RingGeometry(.99,1.82,64,1),u=g.attributes.uv,p=g.attributes.position;for(let i=0;i<u.count;i++)u.setXY(i,p.getX(i)/R/2+.5,p.getY(i)/R/2+.5);b.add(g,white,[0,k*(T/2-.048),0],[-90*k,0,0])}});
  q.scale.setScalar(s);q.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),new THREE.Vector3(nx,1,nz).normalize()).multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,1,0),spin))};
 // ---- settle: lowest plane through the plate's center that clears the heap (that is where it balances)
 const G=.16,N=200,top=new Float32Array(N*N),at=(x,z)=>top[(Math.round(z/G)+N/2)*N+Math.round(x/G)+N/2];
 const drop=(x,z,s=1)=>{const S=[],Rs=R*s;for(const l of[.35,.6,.8,.92])for(let i=0;i<48;i++){const a=i/48*2*PI,u=Math.cos(a)*l*Rs,v=Math.sin(a)*l*Rs;S.push([u,v,at(x+u,z+v)])}
  const f=(a,c)=>{let m=-9;for(const q of S){const e=q[2]-a*q[0]-c*q[1];if(e>m)m=e}return m};
  let a=0,c=0,st=.3,best=f(0,0);while(st>.002){let hit=0;for(let k=0;k<16;k++){const A=a+st*Math.cos(k*PI/8),C=c+st*Math.sin(k*PI/8),e=f(A,C);if(e<best-1e-6){best=e;a=A;c=C;hit=1;break}}if(!hit)st*=.6}
  const t=T*s*Math.sqrt(1+a*a+c*c);
  plate(x,z,best+t/2+.004,-a,-c,r(0,6.3),s);
  for(let j=0;j<N;j++)for(let i=0;i<N;i++){const u=(i-N/2)*G-x,v=(j-N/2)*G-z,l=Math.hypot(u,v);if(l<Rs){const y=best+a*u+c*v+t-(l>1.9*s?.36*s*(1-Math.sqrt(Math.max(0,1-((l-1.9*s)/(.38*s))**2))):0),k=j*N+i;if(y>top[k])top[k]=y}}};
 const wide=w>=18;
 // positions read off the video frame that looks down on the heap: pair at the left, pair behind, three in front, one strayed right
 (wide?[[-8,.3],[-4,-2.35],[.7,-3.1],[-3.4,2.3],[-7.1,-1.5],[-3.5,-2.7],[1.6,-3.9],[-.1,.6],[4.1,.2],[9.7,3.2]]
  :[[-4,.7],[-1.0,-3.95],[3.6,-3.9],[.4,1.2],[-4,-1.1],[-1.7,-3.2],[4,-3.0],[.9,.1],[4,1.15]]).forEach(p=>drop(...p));
 // ---- bottle lying on its side: axis along local x, base at left, cap at right
 const clear=mat({color:'#eef5f9',opacity:.5,transparent:true,roughness:.07,side:THREE.DoubleSide,depthWrite:false,envMapIntensity:1.5});
 // thin PET: almost invisible face-on, bright toward the silhouette and on highlights
 clear.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`float rim=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.2),lum=dot(reflectedLight.directSpecular+reflectedLight.indirectSpecular,vec3(.333));diffuseColor.a=clamp(.13+.55*rim+.9*lum,0.,.9);\n#include <opaque_fragment>`)};
 const orange=mat({color:'#e42a06',roughness:.4}),wet=mat({color:'#f4fbff',roughness:.05,opacity:.6,transparent:true,depthWrite:false});
 const Lw=1024,Lh=512,label=mat({alphaTest:.5,roughness:.62,side:THREE.DoubleSide,map:drawTex(Lw,Lh,(c,W,H)=>{const q=rng(5);
   // u runs round the bottle, v along it. The film itself is clear: only the white logo badge and the slate facts panel are printed.
   c.fillStyle='rgb(27,28,38)';c.fillRect(W*.4,0,W*.34,H);
   c.save();c.translate(W*.2,H*.5);c.rotate(-PI/2);c.fillStyle='rgba(248,250,250,.96)';c.beginPath();c.ellipse(0,0,185,120,0,0,7);c.fill();
   c.fillStyle='#a9b4bb';c.font='900 190px Arial Black,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('G',0,8);
   c.fillStyle='#e02a12';c.beginPath();c.moveTo(62,-78);c.lineTo(8,4);c.lineTo(34,0);c.lineTo(24,54);c.lineTo(78,-20);c.lineTo(48,-16);c.closePath();c.fill();c.restore();
   c.fillStyle='rgba(246,249,250,.95)';for(const y of[26,H-70])for(let i=0;i<17;i++)c.fillRect(W*(.03+i*.0205),y,q(5,9),q(26,40)); // white print above and below the badge
   c.fillStyle='rgba(150,154,164,1)';for(let i=0;i<15;i++){const x=W*(.42+i*.021);for(let y=34;y<H-150;){const l=q(14,60);c.fillRect(x,y,i%5?5:9,Math.min(l,H-150-y));y+=l+9}}
   c.fillStyle='#f3f4f4';c.fillRect(W*.5,H-120,110,86);c.fillStyle='#17181a';for(let i=0;i<13;i++)c.fillRect(W*.5+10+i*7,H-112,q(2,5),70)})});
 const prof=[[0,-4.12],[.5,-4.1],[.85,-4.22],[1.15,-4.3],[1.32,-4.22],[1.42,-4.02],[1.45,-3.75],[1.43,-3.6],[1.38,-3.52],[1.38,-.62],[1.43,-.52],[1.46,-.36],[1.45,-.2],[1.36,-.1],[1.35,0],[1.44,.1],[1.45,.24],[1.36,.34],[1.34,.42],[1.42,.52],[1.42,.66],[1.33,.78],[1.28,1.0],[1.24,1.3],[1.18,1.65],[1.08,2.05],[.96,2.4],[.84,2.68],[.79,2.85],[.79,2.95],[.9,3.0],[.9,3.07],[.78,3.1],[.76,3.6],[.7,3.62]];
 const ang=.13;
 b.group(wide?[2.8,1.47,5.0]:[-.1,1.47,4.75],[0,wide?7:0,-1.2],()=>b.group(null,[0,0,-90],()=>b.group(null,[0,200,0],q=>{q.scale.y=1.07; // 20 oz bottle: 8.8 long, 2.9 across
  const dent=(g,k=1)=>{const p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),l=Math.hypot(x,z);if(l<.3)continue;const a=Math.atan2(z,x),m=Math.max(0,1-Math.abs(y+1.2)/3.6),f=1+k*m*(.02*Math.sin(a*3+y*1.1)+.014*noise(40+Math.cos(a)*9+y*6,90+Math.sin(a)*9));p.setX(i,x*f);p.setZ(i,z*f)}g.computeVertexNormals();return g};
  const body=b.lathe(prof.flatMap((q,i)=>{const n=prof[i+1];const c=n&&q[1]===-3.52?12:n&&q[1]>.7&&q[1]<2.5?3:1;return Array.from({length:c},(_,k)=>k?[q[0]+(n[0]-q[0])*k/c,q[1]+(n[1]-q[1])*k/c]:q)}),null,clear,null,96);
  {const p=body.geometry.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),e=Math.max(0,1-((y-1.65)/.85)**2),f=1-.05*e*Math.max(0,Math.sin(Math.atan2(z,x)*12))**2;p.setX(i,x*f);p.setZ(i,z*f);const l=Math.hypot(x,z);if(y<-4&&l>.3)p.setY(i,y+.2*Math.max(0,Math.cos(Math.atan2(z,x)*5))**3)}} // grip flutes on the shoulder, five-lobed foot
  dent(body.geometry);
  const lab=new THREE.CylinderGeometry(1.415,1.415,2.82,96,12,true);lab.translate(0,-2.07,0);b.add(dent(lab),label).castShadow=true;
  for(let i=0;i<40;i++){const a=r(0,6.28),y=r(.9,2.5),q=1.3-.05-(y-.9)*.23;b.add(new THREE.SphereGeometry(r(.015,.04),6,4),wet,[Math.cos(a)*q,y,Math.sin(a)*q])}
  // cap: ribbed skirt, tamper band, domed top
  b.lathe([[.79,3.0],[.86,3.0],[.87,3.14],[.84,3.17],[.79,3.17],[.79,3.0]],null,orange);
  b.lathe([[.74,3.7],[.79,3.2],[.85,3.2],[.85,3.72],[.82,3.83],[.74,3.88],[.6,3.885],[.58,3.86],[0,3.86]],null,orange);
  for(let i=0;i<60;i++){const a=i/60*2*PI;b.box(.045,.5,.04,[Math.cos(a)*.86,3.46,Math.sin(a)*.86],orange,[0,-a*180/PI,0])}
 })));
 return b.g}
