// Small things lying on the floor. Coordinates are room coordinates with 0,0 in the middle: x -120 west .. 120 east, z -81 north .. 81 south.
// The bowl, one printed plate and one star collar by the shipping box already belong to pileprinter.js, so they are not repeated here.
import {noise,toCreasedNormals,pixelTex} from '../kit.js';
export default function(kit){
 const {builder,M,mat,TEX,THREE,drawTex,rng}=kit,b=builder(),PI=Math.PI,S2=THREE.DoubleSide,mix=(a,c,t)=>a+(c-a)*t,cl=(x,a=0,c=1)=>Math.max(a,Math.min(c,x)),sm=(a,c,x)=>{x=cl((x-a)/(c-a));return x*x*(3-2*x)};
 // ---------- materials ----------
 const white=mat({color:'#e9eae6',roughness:.42,side:S2}),paper=mat({color:'#eceae2',roughness:.93,side:S2,bumpMap:TEX.grain(),bumpScale:.3}),
  blue=mat({color:'#0b3fb4',roughness:.27,clearcoat:.5,clearcoatRoughness:.2,side:S2}),black=mat({color:'#141517',roughness:.5,side:S2,bumpMap:TEX.grain(),bumpScale:.2}),
  rubber=mat({color:'#1b1c1e',roughness:.93,side:S2,bumpMap:TEX.pebble(),bumpScale:1.3}),orange=mat({color:'#e8400f',roughness:.4,side:S2}),steel=M.metal('#a9adb2',.32),
  tan=mat({color:'#c79a6e',roughness:.85,side:S2,bumpMap:TEX.wood(),bumpScale:.4});
 // clear PET: nearly invisible face-on, bright toward the silhouette and where light catches a crease
 // crumpled-sheet height: a tiling field of cones, so creases run in sharp straight-ish lines between dents. u,v repeat every 1
 const cells=(n,seed)=>{const q=rng(seed),S=Array.from({length:n},()=>[q(),q(),q(0,.1)]);return(u,v)=>{let m=9;for(const[a,c,o]of S){let x=Math.abs(u-a)%1,y=Math.abs(v-c)%1;x=Math.min(x,1-x);y=Math.min(y,1-y);m=Math.min(m,Math.hypot(x,y)+o)}return m*Math.sqrt(n)}},
  dent=cells(26,31),fine=cells(16,57),crinkle=pixelTex(192,192,(x,y)=>cl(.9-.62*fine(x/192,y/192)),{inches:.5}),
  pet=mat({color:'#e6f1e9',opacity:.5,transparent:true,roughness:.07,side:S2,depthWrite:false,envMapIntensity:1.8,bumpMap:crinkle,bumpScale:3.2});
 pet.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>','float rim=pow(1.-abs(dot(normal,normalize(vViewPosition))),1.8),lum=dot(reflectedLight.directSpecular+reflectedLight.indirectSpecular,vec3(.333));diffuseColor.a=clamp(.12+.5*rim+2.1*lum*lum+.9*lum,0.,.95);\n#include <opaque_fragment>')};
 // every small print lives on one sheet: [x,y,w,h] in 1024ths
 const A={box:[0,0,400,400],side:[400,0,300,400],label:[0,400,700,260],receipt:[700,0,300,400],green:[710,410,140,240],red:[860,410,60,60],grey:[930,410,80,240],chip:[870,500,50,60],strip:[0,670,700,130]};
 const sheet=mat({roughness:.62,side:S2,map:drawTex(1024,1024,c=>{const r=rng(12),R=(x,y,w,h,f)=>{c.fillStyle=f;c.fillRect(x,y,w,h)};
  for(const[k,f]of[['box','#239a2b'],['side','#1c8a28']]){const[x,y,w,h]=A[k];c.save();c.beginPath();c.rect(x,y,w,h);c.clip();R(x,y,w,h,f);c.globalAlpha=.2;for(let i=0;i<18;i++){c.strokeStyle=i%2?'#7fe05f':'#147d25';c.lineWidth=r(2,9);c.beginPath();c.moveTo(x,y+i*26);c.bezierCurveTo(x+w*.3,y+i*26-60,x+w*.6,y+i*26+60,x+w,y+i*26-20);c.stroke()}c.globalAlpha=1;
   if(k==='box'){c.fillStyle='#1897d4';c.beginPath();c.roundRect(150,70,260,190,22);c.fill();c.fillStyle='#e9f6fb';c.beginPath();c.ellipse(275,128,100,40,-.06,0,7);c.fill();c.fillStyle='#1b62b8';c.font='italic 800 54px sans-serif';c.textAlign='center';c.fillText('Clean',275,146);for(let i=0;i<4;i++)R(190,190+i*15,r(90,170),6,'#cfeaf6');
    c.fillStyle='#e6b594';c.beginPath();c.ellipse(310,330,96,46,-.35,0,7);c.fill();c.fillStyle='#d79c7c';for(let i=0;i<4;i++){c.beginPath();c.ellipse(255+i*34,318-i*8,12,44,.5,0,7);c.fill()}c.fillStyle='#f4f6f4';c.beginPath();c.ellipse(330,365,70,28,-.2,0,7);c.fill()}
   else for(let i=0;i<7;i++)R(440,90+i*15,r(60,130),5,'rgba(225,245,225,.6)');c.restore()}
  {const[x,y,w,h]=A.label;R(x,y,w,h,'#e9efe9');R(x,y,w,26,'#c8232c');R(x,y+h-26,w,26,'#c8232c');c.fillStyle='#2c8a4b';c.fillRect(x+30,y+38,300,h-76);c.fillStyle='#57b06c';for(let i=0;i<5;i++){c.beginPath();c.moveTo(40+i*60,y+h-38);c.lineTo(80+i*60,y+80+r(0,40));c.lineTo(130+i*60,y+h-38);c.fill()}c.fillStyle='#f5f7f4';c.beginPath();c.ellipse(180,y+120,112,42,0,0,7);c.fill();c.fillStyle='#b8202a';c.font='italic 800 48px serif';c.textAlign='center';c.fillText('Spring',180,y+136);
   for(let i=0;i<9;i++)R(370,y+50+i*18,r(60,150),7,'#5f6f68');for(let i=0;i<32;i++)R(560+i*3.6,y+60,r(1,3),120,'#111')}
  {const[x,y,w,h]=A.receipt;R(x,y,w,h,'#efeee8');R(x,y,w,20,'#d7584a');R(x+20,y+44,170,18,'#c24638');for(let i=0;i<18;i++)R(x+20,y+84+i*16,r(90,250),5,i%6?'#8b8d92':'#555')}
  R(...A.green,'#83966c');for(let i=0;i<900;i++){c.globalAlpha=.35;R(710+r(0,138),410+r(0,238),r(1,4),r(1,3),i%2?'#aebb98':'#76865f')}c.globalAlpha=1;
  R(...A.red,'#c5412d');R(...A.chip,'#d8bd9f');R(...A.grey,'#4b4d50');for(let i=0;i<300;i++){c.globalAlpha=.3;R(930+r(0,56),410+r(0,236),r(2,22),r(1,3),i%2?'#6a6d70':'#2c2d30')}c.globalAlpha=1;
  // outlet face of the power strip
  {const[x,y,w,h]=A.strip;R(x,y,w,h,'#17181a');for(let i=0;i<6;i++){const X=x+70+i*96;c.fillStyle='#232427';c.beginPath();c.roundRect(X-36,y+20,72,90,14);c.fill();R(X-18,y+38,9,28,'#000');R(X+9,y+38,9,28,'#000');c.fillStyle='#000';c.beginPath();c.arc(X,y+88,10,0,7);c.fill()}R(x+640,y+36,44,58,'#7e1410');R(x+646,y+42,32,24,'#d8281c')}})});
 const uvTo=(e,k,f)=>{const[x,y,w,h]=A[k],u=e.geometry.attributes.uv;for(let i=0;i<u.count;i++){let p=[u.getX(i),u.getY(i)];if(f)p=f(...p);u.setXY(i,(x+3+cl(p[0])*(w-6))/1024,1-(y+3+(1-cl(p[1]))*(h-6))/1024)}return e};
 // ---------- shape helpers ----------
 const rb=b.rbox;b.rbox=(w,h,d,q,at,m,rot,seg=2)=>rb(w,h,d,q,at,m,rot,seg);
 const V=p=>new THREE.Vector3(...p);
 const mesh=(pos,uv,idx,m)=>{const g=new THREE.BufferGeometry;g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();return b.add(g,m)};
 /** Sweep an oval (or twin-core "8") section along points; its wide side stays level with the floor. w,h = half sizes, numbers or functions of 0..1 */
 const sweep=(pts,w,h,m,{n,sides=8,twin=false}={})=>{const c=new THREE.CatmullRomCurve3(pts.map(V),false,'centripetal'),L=c.getLength();n=n||Math.ceil(cl(L/.62,24,400));c.arcLengthDivisions=n*3;c.updateArcLengths();const P=[],U=[],I=[],W=typeof w==='function'?w:()=>w,H=typeof h==='function'?h:()=>h,s=new THREE.Vector3,up=new THREE.Vector3,Y=new THREE.Vector3(0,1,0);let last=new THREE.Vector3(1,0,0);
  for(let i=0;i<=n;i++){const t=i/n,p=c.getPointAt(t),T=c.getTangentAt(t);s.crossVectors(T,Y);if(s.length()<.08)s.copy(last);s.normalize();last=s.clone();p.y=Math.max(p.y,H(t)+.01);up.crossVectors(s,T).normalize();for(let j=0;j<=sides;j++){const a=j/sides*PI*2,x=Math.cos(a)*W(t),y=Math.sin(a)*H(t)*(twin?.62+.5*Math.abs(Math.cos(a))**.8*Math.min(1,Math.abs(Math.sin(a))*2):1);P.push(p.x+s.x*x+up.x*y,p.y+s.y*x+up.y*y,p.z+s.z*x+up.z*y);U.push(j/sides,t*L)}}
  const q=sides+1;for(let i=0;i<n;i++)for(let j=0;j<sides;j++){const a=i*q+j;I.push(a,a+1,a+q,a+1,a+q+1,a+q)}
  for(const i of[0,n]){const a=i*q;for(let j=1;j<sides-1;j++)I.push(a,a+(i?j:j+1),a+(i?j+1:j))}return mesh(P,U,I,m)};
 /** Thin solid sheet from a middle surface f(u,v) -> [x,y,z], thickness th straight up */
 const slab=(f,m,nu,nv,th)=>{const P=[],U=[],I=[],q=nu+1,N=q*(nv+1);for(const o of[th/2,-th/2])for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const[x,y,z]=f(i/nu,j/nv);P.push(x,y+o,z);U.push(i/nu,j/nv)}
  for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=j*q+i;I.push(a,a+q,a+1,a+1,a+q,a+q+1);I.push(N+a,N+a+1,N+a+q,N+a+1,N+a+q+1,N+a+q)}
  const rim=[];for(let i=0;i<nu;i++)rim.push([i,i+1]);for(let j=0;j<nv;j++)rim.push([j*q+nu,(j+1)*q+nu]);for(let i=nu;i>0;i--)rim.push([nv*q+i,nv*q+i-1]);for(let j=nv;j>0;j--)rim.push([j*q,(j-1)*q]);for(const[a,c]of rim){const k=P.length/3;for(const v of[a,c,N+a,N+c]){P.push(P[v*3],P[v*3+1],P[v*3+2]);U.push(U[v*2],U[v*2+1])}I.push(k,k+1,k+2,k+1,k+3,k+2)}return mesh(P,U,I,m)};
 /** Smooth skin around a distance field (surface nets) */
 const skin=(f,[x0,y0,z0],[x1,y1,z1],s,m)=>{const X=Math.ceil((x1-x0)/s)+1,Y=Math.ceil((y1-y0)/s)+1,Z=Math.ceil((z1-z0)/s)+1,D=new Float32Array(X*Y*Z),id=(i,j,k)=>(k*Y+j)*X+i,at=new Int32Array(X*Y*Z).fill(-1),P=[],U=[],I=[];
  for(let k=0;k<Z;k++)for(let j=0;j<Y;j++)for(let i=0;i<X;i++)D[id(i,j,k)]=f(x0+i*s,y0+j*s,z0+k*s);
  const C=[[0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,0,1],[1,0,1],[0,1,1],[1,1,1]],E=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];
  for(let k=0;k<Z-1;k++)for(let j=0;j<Y-1;j++)for(let i=0;i<X-1;i++){let n=0,a=0,c=0,e=0;const d=C.map(q=>D[id(i+q[0],j+q[1],k+q[2])]);for(const[p,q]of E)if((d[p]<0)!==(d[q]<0)){const t=d[p]/(d[p]-d[q]);a+=mix(C[p][0],C[q][0],t);c+=mix(C[p][1],C[q][1],t);e+=mix(C[p][2],C[q][2],t);n++}
   if(n){at[id(i,j,k)]=P.length/3;P.push(x0+(i+a/n)*s,y0+(j+c/n)*s,z0+(k+e/n)*s);U.push(x0+(i+a/n)*s,z0+(k+e/n)*s)}}
  const quad=(a,c,d,e,flip)=>{if(a<0||c<0||d<0||e<0)return;flip?I.push(a,d,c,a,e,d):I.push(a,c,d,a,d,e)};
  for(let k=1;k<Z-1;k++)for(let j=1;j<Y-1;j++)for(let i=1;i<X-1;i++){const o=D[id(i,j,k)]<0;if(o!==(D[id(i+1,j,k)]<0))quad(at[id(i,j-1,k-1)],at[id(i,j,k-1)],at[id(i,j,k)],at[id(i,j-1,k)],!o);if(o!==(D[id(i,j+1,k)]<0))quad(at[id(i-1,j,k-1)],at[id(i-1,j,k)],at[id(i,j,k)],at[id(i,j,k-1)],!o);if(o!==(D[id(i,j,k+1)]<0))quad(at[id(i-1,j-1,k)],at[id(i,j-1,k)],at[id(i,j,k)],at[id(i-1,j,k)],!o)}
  return mesh(P,U,I,m)};
 const shape=pts=>{const s=new THREE.Shape(pts.map(p=>new THREE.Vector2(...p)));s.isShape=true;return s};

 // ---------- printed paper plate, half under the office chair ----------
 const R=5.02,plateMat=mat({roughness:.48,side:S2,map:drawTex(1024,1024,(c,W)=>{const r=rng(4),k=W/2/R;c.fillStyle='#f4f4ef';c.fillRect(0,0,W,W);c.translate(W/2,W/2);c.fillStyle='#fbfbfa';c.beginPath();c.arc(0,0,W/2,0,7);c.arc(0,0,3.72*k,0,7,true);c.fill();
  const leaf=(x,y,a,l,q)=>{c.save();c.translate(x*k,y*k);c.rotate(a);c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(-q*k*1.6,-l*k*.5,0,-l*k);c.quadraticCurveTo(q*k*1.6,-l*k*.5,0,0);c.fill();c.restore()};
  for(let i=0;i<18;i++){c.save();c.rotate(i/18*PI*2);c.strokeStyle='#b6c0d2';c.lineWidth=.12*k;c.lineJoin='round';c.beginPath();c.moveTo(-.78*k,4.78*k);c.lineTo(-.72*k,4.36*k);c.lineTo(0,4.1*k);c.lineTo(.72*k,4.36*k);c.stroke();c.beginPath();c.moveTo(0,4.1*k);c.lineTo(0,3.8*k);c.stroke();
   c.fillStyle='#0f1a50';leaf(0,4.94,0,.6,.16);leaf(-.12,4.9,-1,.45,.13);leaf(.12,4.9,1,.45,.13);leaf(-.47,4.74,-.25,.32,.08);leaf(.47,4.74,.25,.32,.08);c.rotate(PI/18);leaf(0,4.18,0,.36,.1);leaf(-.1,4.18,-.85,.36,.09);leaf(.1,4.18,.85,.36,.09);c.restore()}
  c.strokeStyle='#d9d5b9';c.lineWidth=.07*k;c.beginPath();c.arc(0,0,3.68*k,0,7);c.stroke();c.fillStyle='#8f949c';c.beginPath();c.roundRect(1.05*k,2.6*k,.5*k,.42*k,12);c.fill();
  c.fillStyle='#b99f6c';for(let i=0;i<60;i++){const a=r(0,6.3),q=r(0,1)**.6*3.4*k;c.globalAlpha=r(.15,.6);c.beginPath();c.arc(Math.cos(a)*q,Math.sin(a)*q,r(1,4),0,7);c.fill()}})});
 b.group([23.4,.06,-31.2],[0,70,0],()=>{const pr=[[0,.05],[1.2,.04],[2.4,.04],[3.3,.05],[3.6,.07],[3.72,.15],[3.86,.31],[4.02,.45],[4.2,.52],[4.5,.57],[4.75,.6],[4.9,.59],[4.98,.55],[5.02,.48],[4.97,.44]];
  for(const[m,o,nu,nv]of[[plateMat,0,112,14],[white,-.035,84,3]]){const e=b.surface((u,v)=>{const q=v*(pr.length-1),i=Math.min(pr.length-2,q|0),t=q-i,a=u*PI*2,r=mix(pr[i][0],pr[i+1][0],t),s=Math.max(0,(r-3.7)/1.3);return[Math.sin(a)*r,mix(pr[i][1],pr[i+1][1],t)+o+s*(.05*Math.sin(a*2+.6)+.04*Math.sin(a*3)+.014*Math.sin(a*56)),Math.cos(a)*r]},m,nu,nv),p=e.geometry.attributes.position,uv=e.geometry.attributes.uv;for(let i=0;i<p.count;i++)uv.setXY(i,.5+p.getX(i)/R/2*.996,.5+p.getZ(i)/R/2*.996)}});

 // ---------- long paper strips, a wood offcut ----------
 const strip=(x,z,rot,l,w,m,seed,lift=.18,th=.03)=>b.group([x,.03,z],[0,rot,0],()=>slab((u,v)=>{const s=(u-.5)*l,t=(v-.5)*w;return[s,.02+lift*Math.max(0,noise(seed*31+u*40,9+v*3)+.15)+lift*.9*Math.max(0,Math.abs(u-.5)*2-.75)**2*9*(u>.5?1:.4),t+.06*noise(u*60,seed*17+v)]},m,26,3,th));
 strip(21.5,-37.6,24,8.5,1.2,paper,1);strip(26.5,-13.2,-24,9.5,.9,paper,2);strip(43.4,-12.4,62,2.5,.95,paper,3,.05);strip(49.5,4.5,-58,4.4,1.35,tan,4,.02,.13);strip(-62,-20.6,-20,1.7,.8,paper,5,.06);

 // ---------- work glove ----------
 const knit=mat({roughness:.97,side:S2,bumpMap:TEX.weave(),bumpScale:2.2,map:drawTex(700,1200,(c,W,H)=>{const r=rng(8);c.fillStyle='#ded8cc';c.fillRect(0,0,W,H);for(let i=0;i<26000;i++){c.fillStyle=['#aaa398','#e6e1d6','#8d877d','#ded7c9','#f2eee4'][i%5];c.globalAlpha=r(.25,.7);c.fillRect(r(0,W),r(0,H),r(1,3),r(3,9))}c.globalAlpha=.12;for(let x=0;x<W;x+=8){c.fillStyle='#4b463e';c.fillRect(x,0,2,H)}
  c.globalAlpha=.25;for(let i=0;i<14;i++){const x=r(80,600),y=r(80,900),g=c.createRadialGradient(x,y,4,x,y,90);g.addColorStop(0,'#6a6256');g.addColorStop(1,'rgba(106,98,86,0)');c.fillStyle=g;c.fillRect(x-90,y-90,180,180)}c.globalAlpha=1;
  c.globalAlpha=.3;for(let x=0;x<W;x+=12){c.fillStyle='#857e72';c.fillRect(x,880,4,230)}c.globalAlpha=1;
  c.fillStyle='#1f9d4c';c.fillRect(0,1138,W,62);c.globalAlpha=.4;for(let x=0;x<W;x+=7){c.fillStyle='#0b5a28';c.fillRect(x,1138,2,62)}c.globalAlpha=1})});
 const felt=mat({color:'#33363a',roughness:.75,side:S2,bumpMap:TEX.weave(),bumpScale:1});
 // glove space: x across, z from the fingertips (-3.8) to the cuff (+3.9). The fingers are bunched up, so it lies short and wide.
 b.group([49.9,0,-19.6],[0,-7,0],()=>{
  const caps=(x,y,z,P,Q,ra,rb,f=.5)=>{const d=[Q[0]-P[0],Q[1]-P[1],Q[2]-P[2]],t=cl(((x-P[0])*d[0]+(y-P[1])*d[1]+(z-P[2])*d[2])/(d[0]**2+d[1]**2+d[2]**2)),r=mix(ra,rb,t);return Math.hypot(x-P[0]-d[0]*t,(y-P[1]-d[1]*t)/f,z-P[2]-d[2]*t)-r},su=(a,c,k)=>{const h=cl(.5+.5*(c-a)/k);return mix(c,a,h)-k*h*(1-h)};
  const F=[[[-1.55,.36,.2],[-2.0,.32,-3.2],.52,.46],[[-.5,.44,-.4],[-.28,.56,-3.35],.5,.46],[[.35,.44,-.4],[.72,.46,-3.1],.5,.45],[[1.15,.4,-.3],[1.65,.36,-2.5],.48,.42],[[1.5,.38,.6],[2.35,.3,-1.35],.5,.42]];
  const g=(x0,y,z)=>{const x=x0-.34*sm(1.2,4,z),w=2.0-.16*Math.exp(-(((z-1.1)/.9)**2))+.14*sm(2.6,4,z),q=[Math.abs(x)-w+.45,Math.abs(z-1.55)-1.9],p=Math.hypot(Math.max(q[0],0),Math.max(q[1],0))+Math.min(Math.max(...q),0)-.45,th=.52*(1-.3*sm(1.4,4,z));let d=Math.max(p,(Math.abs(y-.42)-th*Math.sqrt(cl(-p/.8+.15)))*.8);
   for(const f of F)d=su(d,caps(x0,y,z,...f),.18);
   d+=.1*noise(x*11+30,z*9)+.05*noise(x*30,z*26+y*20)+.05*Math.sin(z*4.2+x*1.3+2*noise(x*9,z*9))*sm(.2,.6,y)*sm(-1,1.6,z);return Math.max(d,.03-y)};
  const e=skin(g,[-2.8,-.14,-4.1],[3.1,1.35,4.3],.146,knit),u=e.geometry.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,(u.getX(i)+4)/7.2,1-(u.getY(i)+6.65)/10.8);
  // dark cuff opening, size tag, wide black strap lying over the fingers
  sweep([[-1.3,.3,3.86],[-.5,.36,3.93],[.9,.36,3.93],[2.0,.3,3.86]],.05,.14,rubber,{n:14});
  const top=(x,z)=>{let y=1.5;while(y>.05&&g(x,y,z)>0)y-=.02;return y};
  slab((u,v)=>{const x=-.55+u*1.3,z=2.05+v*.95;return[x,top(x,z)+.035,z]},felt,10,8,.05);
  const bx=u=>mix(-1.62,-.3,u),bz=u=>mix(.1,-2.75,u),sag=u=>Math.max(...[-.3,0,.3].map(o=>top(bx(u)+o,bz(u)+o*.45)));
  slab((u,v)=>[bx(u)+(v-.5)*.68,mix(.98,.95,u)+.12*Math.sin(u*PI)**2*(sag(.5)>.9?1:.4)+.02*Math.sin(u*9),bz(u)+(v-.5)*.32],rubber,18,4,.1);
 });
 // black corded hand tool: thin shaft resting on the glove, flat-sided grip with a bright rib, orange band at its heel
 b.group([49.15,1.42,-19.3],[0,-3,-9.5],()=>{const ax=(l,x,m,s=20)=>b.lathe(l,[x,0,0],m,[0,0,-90],s);ax([[0,0],[.08,0],[.1,.08],[.1,2.95]],0,black,12);ax([[.1,0],[.15,.03],[.17,.16],[.1,.2]],2.45,steel,14);
  const grip=ax([[.1,0],[.3,.05],[.4,.3],[.44,.9],[.4,1.4],[.5,1.85],[.56,2.2],[.54,2.6],[.44,2.72],[0,2.74]],2.75,black,26);grip.scale.set(.82,1,1.18);const band=ax([[.5,0],[.6,.04],[.6,.22],[.5,.26]],4.75,orange,26);band.scale.set(.84,1,1.18);
  b.rbox(1.5,.05,.09,.02,[3.75,.345,-.12],steel,[0,0,-1],1);b.rbox(.6,.12,.3,.05,[3.5,.33,.2],rubber,null,1);for(let i=0;i<5;i++)b.rbox(.07,.06,.62,.02,[3.15+i*.16,-.345,0],rubber,null,1)});
 // its lead, and the snarl of thin black leads behind it
 sweep([[53.9,.6,-19.05],[54.6,.42,-19],[55.6,.14,-18.9],[56.6,.1,-20],[56.2,.1,-22],[54.6,.12,-23],[53.2,.2,-22.4],[53.4,.3,-21.2],[55,.2,-20.9],[57.4,.1,-22.6],[58.8,.1,-25.5]],.085,.085,black,{n:80,sides:7});
 sweep([[49.6,1.12,-21.3],[50.9,1.1,-21.9],[52.2,.75,-22],[53.4,.3,-22.8],[54.8,.1,-24.4],[53.6,.1,-25.6],[51.6,.1,-25],[52,.2,-23.4],[54,.3,-21.8],[56.4,.1,-21.4],[58.4,.1,-22.8]],.065,.065,black,{n:80,sides:6});
 sweep([[50,1.16,-20.7],[51.6,1.04,-21],[52.8,.65,-21.4],[54.2,.3,-22.6],[54,.25,-24.2],[52.6,.2,-24],[52.9,.28,-22.2],[55.2,.2,-23.4],[58,.1,-24.2]],.05,.05,black,{n:70,sides:5});

 // ---------- plastic fork ----------
 b.group([49.1,0,-12.9],[0,-40,0],()=>{ // tines toward -x
  const yy=s=>.11+.3*Math.exp(-(((s+.9)/.75)**2))+.32*sm(-1.9,-3.4,s)+.04*sm(2,-.5,s),hw=s=>s<-1.15?mix(.2,.52,sm(-1.15,-1.75,s)):mix(.2,.29,sm(-1.1,2.6,s))*Math.sqrt(1-cl((s-2.85)/.45)**2*.9);
  slab((u,v)=>{const s=mix(-2.15,3.3,u),t=v*2-1;return[s,yy(s)+(s<-1.3?.13*t*t*sm(-1.3,-1.8,s):.05*Math.abs(t)**3-.02),t*hw(s)]},white,60,10,.06);
  for(let i=0;i<4;i++)slab((u,v)=>{const s=mix(-2.1,-3.35,u),c=(i-1.5)*.278,w=mix(.105,.05,u**1.6),t=(c+(v*2-1)*w)/.52;return[s,yy(s)+.13*t*t-.02*u,c+(v*2-1)*w]},white,14,3,.06);
  slab((u,v)=>[mix(-.4,2.6,u),yy(mix(-.4,2.6,u))+.035,(v-.5)*.12*Math.sin(u*PI)],white,24,2,.03)});

 // ---------- blue lock-jaw collars ----------
 const collar=(x,z,rot,open)=>b.group([x,0,z],[0,rot,0],()=>{const N=96,gap=open?.34:.05,q=a=>1.32+.12*Math.tanh(2.6*Math.cos(a*8)),pt=(a,l)=>[Math.cos(a)*l,Math.sin(a)*l],o=[];
  for(let i=0;i<=N;i++){const a=gap+(PI*2-gap*2)*i/N;o.push(pt(a,q(a)))}for(let i=N;i>=0;i-=2){const a=gap*1.25+(PI*2-gap*2.5)*i/N;o.push(pt(a,.86))}
  b.extrude(shape(o),1.3,[0,.67,0],blue,[-90,0,0],{bevel:.06});
  // black pads lining the bore, a moulded lip around the top
  for(let i=0;i<3;i++){const a=.7+i*1.75;b.add(new THREE.CylinderGeometry(.79,.79,1.1,16,1,true,PI/2+a,1.4),rubber,[0,.67,0])}
  b.add(new THREE.TorusGeometry(1.02,.05,6,60,PI*2-gap*2.6),blue,[0,1.32,0],[-90,0,gap*1.3*57.3]);
  for(const s of[-1,1]){const a=s*(gap+.1);b.rbox(.62,1.05,.3,.07,[Math.cos(a)*1.45,.68,-Math.sin(a)*1.45],blue,[0,s*gap*40,0],2)}
  const z1=-Math.sin(gap+.1)*1.45,z2=-z1;
  if(open){ // links swung out, ribbed lever lying on the floor
   for(const y of[.4,.96]){sweep([[1.6,y,z1],[2.05,y,z1-.12],[2.5,y*.9,-.05]],.13,.09,blue,{n:10});sweep([[1.6,y,z2],[1.95,y,.5],[2.5,y*.9,-.05]],.11,.08,blue,{n:10})}
   for(const[p,w]of[[1.62,z1],[1.62,z2],[2.5,-.05]]){b.cyl(.13,1.2,[p,.66,w],blue,null,{seg:14});b.cyl(.07,1.26,[p,.66,w],steel,null,{seg:10})}
   b.group([2.6,.5,.1],[0,-28,-9],()=>{b.rbox(.95,.34,.62,.08,[.4,.02,0],blue);b.rbox(1.25,.26,1.2,.1,[1.4,-.05,0],blue);for(let i=0;i<4;i++)b.rbox(.1,.1,1.05,.04,[.95+i*.22,.1,0],blue,null,1)})
  }else{b.rbox(.34,.95,1.5,.1,[1.68,.67,.1],blue,[0,6,0]);for(let i=0;i<4;i++)b.rbox(.08,.8,.07,.03,[1.87,.67,-.35+i*.24],blue,[0,6,0],1);b.cyl(.14,1.22,[1.58,.67,z1],blue,null,{seg:14});b.cyl(.07,1.28,[1.58,.67,z1],steel,null,{seg:10})}});
 collar(-72,-25,200,true);collar(-30.6,40.6,35,false);

 // ---------- flush cutters and the black strap beside them ----------
 b.group([47.6,0,45.8],null,()=>{ // jaws toward -z
  for(const s of[-1,1]){sweep([[s*.1,.34,.05],[s*.3,.36,.5],[s*.62,.36,1.25],[s*.98,.35,2.3],[s*1.22,.33,3.3],[s*1.28,.3,3.95]],t=>.15+.06*Math.sin(t*PI)+(t>.97?-.05:0),t=>.2+.05*Math.sin(t*PI)-(t>.97?.06:0),orange,{n:34,sides:14});
   b.extrude([[s*.03,-1.12],[s*.1,-1.1],[s*.3,-.62],[s*.36,-.2],[s*.3,.14],[s*.22,.42],[-s*.14,.36],[-s*.2,0],[s*.03,-.3]],.2,[0,s>0?.41:.25,0],black,[90,0,0],{bevel:.03,seg:2});
   b.box(.04,.12,.5,[s*.05,.34,-.82],steel,[0,s*8,0])}
  b.cyl(.16,.46,[.03,.34,-.03],steel,null,{seg:18});b.box(.2,.02,.05,[.03,.575,-.03],black,[0,30,0]);sweep([[-.28,.34,.75],[0,.34,1.05],[.28,.34,.75]],.02,.07,steel,{n:10,sides:6})});
 b.group([49.8,0,41.4],[0,-76,0],()=>{slab((u,v)=>[(u-.5)*5,.06+.16*Math.sin(u*PI)**2*(.6+noise(u*20,4)),(v-.5)*1.05+.08*Math.sin(u*4)],rubber,26,4,.09);b.rbox(.55,.2,1.3,.06,[2.35,.14,.02],black)});

 // ---------- crushed water bottles ----------
 const bottle=(x,z,rot,seed,crush,lab)=>b.group([x,0,z],[0,rot,0],()=>{ // cap toward +x
  const L=8,H=.98,prof=v=>v<.02?mix(.5,1.12,v/.02):v<.5?1.26-.13*Math.abs(Math.cos((v-.04)/.46*PI*6))**5:v<.69?1.2:v<.89?mix(1.22,.46,sm(.69,.89,v)**.9):.43;
  const f=(u,v,o=0)=>{const a=u*PI*2,k=v<.86?sm(0,.06,v):0,c=noise(seed*40+Math.cos(a)*22,v*110+Math.sin(a)*22),q=noise(seed*9+Math.cos(a)*60,v*260+Math.sin(a)*60),fold=dent(u+seed*.13,v*1.9),p=lab&&v>.47&&v<.71?.45:1;
   const r=prof(v)*(1+crush*k*p*(.24*c+.05*q-.3*(fold-.35)))+o,pin=1-crush*.72*Math.exp(-(((v-.4)/.12)**2))*Math.max(0,Math.sin(a+.4))**1.5;
   return[(v-.5)*L+.35*c*crush*k,Math.max(-H+.02,Math.sin(a)*r*.93*pin),Math.cos(a)*r*1.06+.35*crush*Math.sin(v*PI*2)]};
  b.group([0,H,0],null,()=>{const body=b.surface((u,v)=>f(u,v*.955),pet,lab?46:34,lab?66:50);body.geometry=toCreasedNormals(body.geometry,.42);b.surface((u,v)=>{const q=f(u,.002);return[q[0]+.22*Math.cos(v*PI/2),q[1]*v,q[2]*v]},pet,32,4);
   if(lab)uvTo(b.surface((u,v)=>f(u+.5,.49+v*.17,.03),sheet,44,10),'label',(u,v)=>[1-u,v]);
   b.group([L*.455-.35,0,.35*crush*Math.sin(.95*PI*2)],[0,0,-90],()=>{b.lathe([[.43,-.1],[.62,-.08],[.62,0],[.43,.02]],null,pet,null,32);b.lathe([[0,.62],[.5,.62],[.56,.57],[.57,.12],[.55,.1],[.45,.1]],null,white,null,48);for(let i=0;i<28;i++){const a=i/28*PI*2;b.box(.03,.4,.03,[Math.cos(a)*.572,.34,Math.sin(a)*.572],white,[0,-a*57.3,0])}});
  })});
 bottle(-44.3,-52.4,-83,3,1.05,true);bottle(-113.2,-12.5,-66,7,.55,false);

 // ---------- cable tangle by the gym and the cart ----------
 // every loose end carries something: w = white two-pin plug, k = black barrel connector, j = network plug
 const tip=(p,q,k)=>{const d=[p[0]-q[0],p[2]-q[2]],a=-Math.atan2(d[1],d[0])*180/PI;b.group([p[0],Math.max(p[1],k==='w'?.3:.2),p[2]],[0,a,0],()=>{if(k==='w'){b.rbox(1.05,.56,.8,.14,[.45,0,0],white);for(const s of[-1,1])b.box(.62,.05,.24,[1.25,0,s*.25],steel,[90,0,0])}else if(k==='j'){b.rbox(.95,.3,.46,.04,[.4,0,0],pet,null,1);b.rbox(.5,.24,.36,.08,[-.1,0,0],blue,null,1)}else{b.bar([-.25,0,0],[.75,0,0],.19,black,{seg:12});b.bar([.75,0,0],[1.15,0,0],.1,steel,{seg:10})}})},
  ends=(pts,a,z)=>{if(a)tip(pts[0],pts[1],a);if(z)tip(pts[pts.length-1],pts[pts.length-2],z)},
  flat=(pts,a,z,r=.072)=>{sweep(pts,r*2,r,white,{twin:true,sides:8});ends(pts,a,z)},cord=(pts,m=black,r=.11,a,z)=>{sweep(pts,r,r,m,{sides:r<.1?5:6});ends(pts,a,z)};
 // big lazy loops of white lamp cord
 flat([[-46.5,1.8,-69],[-48.2,2,-70.8],[-52,.6,-71.6],[-57,.1,-71.4],[-61.5,.1,-70.2],[-62.6,.1,-67.8],[-60,.1,-66.2],[-56,.12,-66],[-51.5,.16,-65.8],[-47.6,.18,-65.2],[-45.8,.12,-63.2],[-46.2,.1,-60.2],[-49,.1,-58.8],[-53,.1,-59],[-56.6,.12,-61],[-58.8,.1,-64.6],[-58.6,.1,-69],[-56.2,.3,-72.6],[-52.4,.1,-76.4],[-47,.1,-78.2],[-40,.1,-78.6],[-33,.1,-77.5]],0,'w');
 flat([[-44.5,.35,-64.6],[-43.4,.12,-62.6],[-42.2,.1,-60.6],[-39.6,.1,-60.8],[-37,.1,-63.4],[-34,.1,-66.6],[-29.5,.1,-69],[-26,.1,-73]],0,'w');
 flat([[-45.4,.12,-59.6],[-43,.1,-60.2],[-41.2,.1,-61.6],[-40.2,.16,-63.4],[-38.4,.5,-65.6],[-38.2,.7,-67]]);
 flat([[-43.3,1,-69.9],[-42.9,2.3,-68.4],[-41.2,2.8,-66.2],[-39.9,1.8,-65.6],[-39.4,.5,-66.4]]);flat([[-38,.5,-68.4],[-36.4,1.9,-69],[-34.8,1.5,-68.4],[-34,.1,-67.2],[-34.4,.1,-64.4],[-31.5,.1,-61],[-29,.1,-57]],0,'w');
 flat([[-46.25,2.5,-68.75],[-46.1,3.6,-68.1],[-45.2,3.6,-66.9],[-43.6,2.3,-65.8],[-42.2,.95,-64.4],[-40.2,.1,-63.4],[-37.2,.1,-65.2],[-33.6,.22,-63.4],[-30.4,.1,-64.8],[-27.6,.1,-69.4],[-24,.1,-74.5],[-16,.1,-79.4]],0,0,.06);
 // the tied hank
 b.group([-45.5,.06,-61.6],[0,74,0],()=>{const r=rng(6),P=[];for(let i=0;i<13;i++){const o=(i%5-2)*.46+r(-.1,.1),ly=.1+(i%3)*.17+r(0,.05),l=3.45+r(-.5,.45),k=.5+r(0,.35);for(let j=0;j<16;j++){const a=j/16*PI*2,s=Math.cos(a),e=Math.abs(s)**1.2;P.push([s*l+i*.02,ly+.26*(1-e)+.16*Math.max(0,Math.sin(a))*e,(o*(.22+.95*e)+Math.sin(a)*k*(.35+1.5*e))*(s<0?1:.8)])}}
  sweep(P,.17,.07,white,{n:490,sides:6});b.add(new THREE.TorusGeometry(.5,.07,8,24),rubber,[.05,.42,0],[0,90,0]).scale.set(1.35,.82,2.6);sweep([[.1,.83,.1],[.5,1,.5],[.9,.85,.95]],.07,.04,rubber,{n:10})});
 // black cords: under the roller, round the paper, over the strip, under the cart
 cord([[-77,.14,-79.6],[-67,.14,-78.4],[-62,.14,-74.4],[-57,.14,-69.6],[-54.4,.14,-66.4],[-53.4,.3,-63.6],[-55,.14,-58.6],[-57.6,.14,-54.4]]);cord([[-60.4,.15,-78.6],[-56,.15,-78],[-51.6,.15,-74],[-52.4,.15,-71.2],[-55.4,.15,-68.6],[-55,.15,-65],[-51.6,.15,-63.4],[-48.4,.3,-65.2],[-47,.5,-67.2],[-46.4,1.1,-68.4]],black,.15);
 cord([[-43.1,1.8,-71.7],[-43.2,3,-73],[-41.6,3,-72.4],[-40.2,1.6,-71.4],[-39,.3,-72],[-35.5,.12,-74],[-30.5,.12,-73.4]],black,.11,0,'k');cord([[-43.6,1.3,-71.4],[-42,2.4,-71],[-40.4,2.1,-69.8],[-39.4,.5,-70.6],[-37.8,.12,-73],[-38.6,.12,-76],[-43,.12,-77.4],[-50,.12,-79.2],[-60,.12,-79.6]],black,.09);
 cord([[-41.6,1.2,-71.6],[-40.6,3.3,-73.6],[-38.6,2.4,-75],[-36.8,.3,-74.8],[-33,.12,-71.6],[-30,.12,-66],[-31,.12,-60]],black,.08,0,'k');cord([[-43.7,.7,-69.7],[-43.5,.5,-68],[-43,.3,-66],[-41.4,.12,-63.6],[-38,.12,-61.6],[-33,.12,-61.4],[-27,.12,-62.6],[-20,.12,-66]],black,.07,0,'k');
 // springy snarl standing over the adapters
 cord([[-44.4,2.9,-70],[-43.6,4.5,-69.4],[-41.8,4.6,-69.8],[-40.9,2.9,-71],[-41.8,1.4,-72.6],[-44,2.6,-73.6],[-45.4,3.9,-72.6],[-44.4,4,-70.8],[-42,2.4,-70.4],[-39.6,.5,-69.2],[-36.8,.12,-70.6],[-34.8,.12,-73],[-37,.2,-75.6],[-41,.14,-75.2],[-40.4,.3,-72.6],[-36,.2,-71.2],[-31,.12,-70]],black,.075,0,'k');
 cord([[-42.6,2.8,-70.7],[-42.3,3.7,-69.8],[-41.2,4.2,-69.2],[-39.9,3.4,-70.6],[-39.6,1.2,-72.2],[-41.4,.3,-74.2],[-45,.14,-75.4],[-48.6,.14,-73.8],[-49.6,.14,-70.6],[-48.2,.2,-67.4],[-44.6,.2,-66.2],[-40.6,.3,-64.8],[-37.4,.14,-63],[-35.6,.14,-59.4]],black,.065,0,'k');
 // the long lead that wanders out of the tangle to the space heater
 cord([[-52.5,.14,-54.2],[-50.4,.14,-56.6],[-48.6,.14,-58.2],[-47.2,.5,-58.7],[-45.6,1.02,-59],[-43.9,.6,-58.4],[-42.4,.14,-54],[-42.9,.14,-47],[-43.4,.14,-38],[-40,.14,-32.6],[-36.6,.14,-29.4],[-37.4,.14,-26.2],[-43,.14,-22.4],[-48.6,.14,-18.4],[-51,.14,-12.6],[-50.4,.14,-5],[-47,.14,1.4],[-40,.14,5],[-31,.14,5.4],[-20,.14,3.6],[-12,.14,-.6],[-7,.14,-3.6],[-1.6,.16,-3.6],[1.6,.2,-1.4]],black,.13);
 // blue network cable
 tip([-38.9,.16,-58.2],[-40.4,.14,-57.6],'j');sweep([[-39.2,.14,-58.1],[-41,.14,-57.7],[-42.9,.14,-59.4],[-43.3,.18,-61.6],[-42.9,.85,-64.3],[-44.4,1.2,-66.6],[-45.1,1.6,-68],[-45.5,1.45,-69.4],[-45.6,1.2,-71.2],[-43,.2,-74.3],[-38,.1,-76.6],[-31,.1,-76]],.085,.085,blue,{sides:6});tip([-31,.16,-76],[-38,.1,-76.6],'j');
 // power strip with its plugs and adapters
 const plug=(at,rot,m,w=.95,h=1.5,d=.8)=>b.group(at,rot,()=>{b.rbox(w,h,d,.14,[0,h/2,0],m);b.rbox(w*.8,.25,d*.8,.08,[0,h+.08,0],m,null,2);for(let i=0;i<3;i++)b.rbox(w+.05,.07,d+.05,.03,[0,h*.35+i*.2,0],m,null,1)});
 b.group([-45,0,-69.6],[0,28,0],()=>{b.rbox(11.5,1.15,2.15,.2,[0,.6,0],black);uvTo(b.add(new THREE.PlaneGeometry(11,2),sheet,[0,1.185,0],[-90,0,0]),'strip');
  b.rbox(1.9,1.7,2.4,.16,[2.7,2.02,-.1],black);b.rbox(1.6,2,1.9,.16,[.75,2.17,-.15],black);b.rbox(1.5,1.2,1.5,.12,[-3.7,1.78,-.2],black);plug([-1.5,1.17,.1],[0,10,4],white);plug([4.3,1.17,0],[0,-20,-6],black,.8,1.2,.7);
  for(const s of[-1,1])b.cyl(.14,.03,[s*5.45,1.19,.7],steel,null,{seg:12})});
 // white three-way block and an inline socket
 b.group([-39.2,0,-67],[0,36,0],()=>{b.rbox(2.2,.95,1.35,.16,[0,.5,0],white);for(const s of[-1,0,1]){b.box(.05,.02,.28,[s*.62-.1,.985,0],black);b.box(.05,.02,.28,[s*.62+.1,.985,0],black)}});b.group([-42.4,0,-64.6],[0,18,0],()=>{b.rbox(1.9,.5,.62,.12,[0,.28,0],white);b.rbox(.4,.36,.46,.08,[1.1,.28,0],white)});
 // ---------- tissue box knocked against the wall ----------
 b.group([-49.4,.72,-76.4],[0,-14,-13],()=>{const g=new THREE.BoxGeometry(4.6,4.5,3.4);b.add(g,sheet,[0,2.05,0]);const u=g.attributes.uv;for(let i=0;i<24;i++){const[x,y,ww,h]=A[(i>>2)>3?'box':'side'],p=u.getX(i),q=u.getY(i);u.setXY(i,(x+3+p*(ww-6))/1024,1-(y+3+(1-q)*(h-6))/1024)}
  b.surface((u,v)=>[.1+(u-.5)*1.9+.12*noise(v*40,u*9),4.31+.55*Math.sin(v*PI)*(1+.5*noise(u*50,v*30)),(v-.5)*1.5+.3*noise(u*40+9,v*30)],paper,18,14);b.plane(1.5,.9,[1.2,4.335,1.1],paper,[-90,0,0])});
 // ---------- fallen foam roller ----------
 b.group([-55.6,1.98,-74.6],[0,13,90],()=>{b.lathe([[.55,-3.2],[.6,-3.9],[1.45,-3.98],[1.8,-3.85],[1.97,-3.5],[2,-2.5],[1.97,0],[2,2.5],[1.97,3.5],[1.8,3.85],[1.45,3.98],[.6,3.9],[.55,3.2],[.55,0],[.55,-3.2]],null,rubber,null,44);for(const s of[-1,1])b.cyl(.56,.02,[0,s*3.2,0],black,null,{seg:20})});
 // ---------- sheet of paper, creased receipt, rubber foot cover ----------
 b.group([-58.4,.03,-63],[0,38,0],()=>{const fy=(x,z)=>.04+.3*Math.max(0,(x+z*.4-3.6)/3)**2+.06*Math.max(0,noise(x*9,z*9));b.surface((u,v)=>{const x=(u-.5)*8.5,z=(v-.5)*11;return[x,fy(x,z),z]},paper,18,22);for(let i=0;i<34;i++)b.box(.12,.012,.17,[-4.3,.05,-5.3+i*.32],paper)});
 b.group([-50.6,.05,-65.4],[0,-32,0],()=>uvTo(b.surface((u,v)=>[(u-.5)*2.7,.12+1.25*Math.abs(v-.42)**1.2*(1.1+.4*u)+.1*noise(u*30,v*30),(v-.5)*3.2],sheet,14,20),'receipt'));
 b.group([-49.2,0,-47.2],[0,12,0],()=>{slab((u,v)=>{const V=(v-.5)*2,x=(u-.5)*4.8*(1-.13*Math.abs(V)**7),z=V*2.3*(1-.1*Math.abs(u*2-1)**6),k=1.04-Math.hypot((x+.2)/2.5,.17);return[x,.09+1.75*Math.max(0,k)*(1-.2*v)+.05*Math.sin(v*5+u*3),z+.35*k]},rubber,26,16,.17)});
 // black adapter brick by the treadmill post, and a twist of clear film
 b.group([-94.5,0,-41],[0,-18,0],()=>{b.rbox(4.4,1.35,2.2,.25,[0,.69,0],black);b.plane(2.6,1.2,[.2,1.375,0],felt,[-90,0,0])});cord([[-92.4,.7,-41.7],[-90.6,.2,-42.6],[-90,.12,-45.4],[-93,.12,-47.6],[-98,.12,-46.4],[-102,.12,-42]],black,.1);cord([[-96.6,.7,-40.4],[-98.6,.2,-39.2],[-98.4,.12,-36],[-95.2,.12,-34],[-95,.12,-30.6],[-99,.12,-28.4],[-103,.12,-22]],black,.09);
 b.group([-98.6,.05,-32.8],[0,20,0],()=>b.surface((u,v)=>{const x=(u-.5)*3.4,z=(v-.5)*2.6;return[x+.3*noise(u*70,v*50),.05+.85*Math.abs(noise(u*60+3,v*60))*Math.sin(u*PI)+.45*Math.sin(u*PI)*Math.sin(v*PI),z+.3*noise(v*70,u*50)]},pet,26,22));
 // cardboard core poking out from under the cart
 b.group([-30.6,.66,-32.6],[0,24,90],()=>{b.lathe([[.5,-2.6],[.64,-2.6],[.65,-2.55],[.65,2.55],[.64,2.6],[.5,2.6],[.5,-2.6]],null,tan,null,30)});

 // ---------- torn paper by the drawers, a square of grey film, the sage strip ----------
 b.group([-74,.03,70.5],[0,24,0],()=>{const s=shape([[-1.7,.1],[-1.1,-.5],[-.2,-.35],[.5,-.75],[1.5,-.6],[1.7,-.1],[1.2,.25],[1.5,.7],[.8,.55],[.5,.95],[.1,.5],[-.6,.55],[-1.1,.4]]);b.add(new THREE.ShapeGeometry(s),paper,[0,.05,0],[-90,0,0]);b.surface((u,v)=>[-.9+u*1.8,.07+.42*Math.sin(v*PI)*(.5+u*.5)+.1*noise(u*60,v*40),-.4+v*.75+.2*u],paper,14,10)});
 uvTo(strip(-60.5,68,8,5.6,5,sheet,11,.05,.02).children[0],'grey');
 const flake=(x,z,s,seed,m=paper,el=1,th=.05)=>{const r=rng(seed*97+13),n=9+(seed%5),a0=r(0,6.28),p=[];for(let i=0;i<n;i++){const a=i/n*PI*2,q=s*r(.55,1.05);p.push([Math.cos(a)*q*el,Math.sin(a)*q])}const g=new THREE.ExtrudeGeometry(shape(p),{depth:th,bevelEnabled:false});g.rotateX(-PI/2);return b.add(g,m,[x,.012,z],[r(-2,2),a0*57.3,r(-2,2)])};
 {const r=rng(44),p=[];for(let i=0;i<=24;i++)p.push([i/24*4.6-2.3,-.62*Math.min(1,(i+4)/10)-.16*Math.sin(i*.5)+r(-.1,.1)]);for(let i=24;i>=0;i--)p.push([i/24*4.6-2.3+r(-.05,.05),.6*Math.min(1,(27-i)/9)+.12*Math.sin(i*.7)+r(-.1,.1)]);uvTo(b.add(new THREE.ShapeGeometry(shape(p)),sheet,[-7.8,.035,39.2],[-90,0,130]),'green',(x,y)=>[.5+y/2,.5+x/4.9])}
 uvTo(flake(50.4,-40,.35,3,sheet),'red',()=>[.5,.5]);
 // crumbs of plaster: a spill below the fork, then a thin scatter on open floor
 const c=rng(19);let n=1;for(const[x,z,s]of[[54.2,-9.2,.5],[54.9,-9.9,.42],[53.6,-8.9,.45],[55.3,-8.8,.35],[53.1,-9.9,.26],[53.9,-8,.4],[52.4,-7.6,.17],[53,-7,.2],[53.3,-6.6,.16],[54.3,-6.8,.2],[55.8,-7.4,.28],[56.2,-6.5,.22],[55.4,-5.6,.34],[53,-3.4,.2],[57.4,-2.6,.42],[49,-17.1,.26]])flake(x-2.4,z,s,n++,paper,1.25,.1);
 for(const[x0,x1,z0,z1,k]of[[-14,14,14,40,15],[-58,-50,-32,-22,4],[-86,-62,-30,-20,6],[14,26,20,40,5],[50,70,-12,12,5],[-12,30,-74,-44,7]])for(let i=0;i<k;i++){const big=c()>.8,e=flake(c(x0,x1),c(z0,z1),big?c(.35,.75):c(.09,.22),n++,big?sheet:paper,c(1,1.6),.05);if(big)uvTo(e,'chip',()=>[.5,.5])}
 return b.g}
