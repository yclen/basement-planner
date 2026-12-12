// Things on the north ledge: bag of markers, Einstein bobblehead, 3D-printed skull and brain, blue dry-erase marker.
// The sculpted parts are distance fields turned into meshes by `sculpt` (surface nets).
const {sin,cos,abs,max,min,hypot,exp,atan2,PI}=Math;
const clamp=(x,a=0,b=1)=>x<a?a:x>b?b:x,sst=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)};
const un=(a,b,k)=>{const h=max(k-abs(a-b),0)/k;return min(a,b)-h*h*k/4},cut=(a,b,k)=>-un(-a,b,k);
const ell=(x,y,z,c,r)=>{const a=(x-c[0])/r[0],b=(y-c[1])/r[1],d=(z-c[2])/r[2],k=hypot(a,b,d),q=hypot(a/r[0],b/r[1],d/r[2]);return q<1e-6?-min(...r):k*(k-1)/q};
const cap=(x,y,z,a,b,r,r2=r)=>{const dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2],px=x-a[0],py=y-a[1],pz=z-a[2],t=clamp((px*dx+py*dy+pz*dz)/(dx*dx+dy*dy+dz*dz));return hypot(px-dx*t,py-dy*t,pz-dz*t)-r-(r2-r)*t};
export default function(kit,{w,h,d}){const{builder,M,mat,THREE,drawTex,rng,noise,pixelTex,mergeGeometries}=kit,b=builder();
 const resin=mat({vertexColors:true,color:'#ffffff',roughness:.62}),gloss=mat({vertexColors:true,color:'#ffffff',roughness:.28});
 const pla=mat({color:'#0e0f10',roughness:.5,bumpMap:pixelTex(8,32,(x,y)=>.5+.5*sin(y/32*PI*2),{inches:1,inchesY:.04}),bumpScale:.13});
 const tint=(g,f)=>{const p=g.attributes.position,a=new Float32Array(p.count*3),c=new THREE.Color(),flat=typeof f==='string'&&new THREE.Color(f),pal={};
  for(let i=0;i<p.count;i++){const q=flat||(k=>pal[k]??=new THREE.Color(k))(f(p.getX(i),p.getY(i),p.getZ(i)));a[i*3]=q.r;a[i*3+1]=q.g;a[i*3+2]=q.b}
  g.setAttribute('color',new THREE.BufferAttribute(a,3));return g};
 const col=(mesh,c)=>{tint(mesh.geometry,c);return mesh};
 /** Mesh the zero level of f inside lo..hi with cells of size s. */
 const sculpt=(f,lo,hi,s,es=.35,hid)=>{const n=[0,1,2].map(i=>Math.ceil((hi[i]-lo[i])/s)+1),[A,B,C]=n,F=new Float32Array(A*B*C),id=new Int32Array(A*B*C).fill(-1),P=[],I=[],at=(i,j,k)=>(k*B+j)*A+i;
  for(let k=0;k<C;k++)for(let j=0;j<B;j++)for(let i=0;i<A;i++)F[at(i,j,k)]=f(lo[0]+i*s,lo[1]+j*s,lo[2]+k*s);
  const ed=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];
  for(let k=0;k<C-1;k++)for(let j=0;j<B-1;j++)for(let i=0;i<A-1;i++){const v=[];for(let q=0;q<8;q++)v.push(F[at(i+(q&1),j+(q>>1&1),k+(q>>2))]);let m=0;for(const x of v)if(x<0)m++;if(!m||m===8)continue;
   let x=0,y=0,z=0,c=0;for(const[a,e]of ed)if(v[a]<0!==v[e]<0){const t=v[a]/(v[a]-v[e]);x+=(a&1)+((e&1)-(a&1))*t;y+=(a>>1&1)+((e>>1&1)-(a>>1&1))*t;z+=(a>>2)+((e>>2)-(a>>2))*t;c++}
   id[at(i,j,k)]=P.length/3;P.push(lo[0]+(i+x/c)*s,lo[1]+(j+y/c)*s,lo[2]+(k+z/c)*s)}
  const N=new Float32Array(P.length),e=s*es;for(let i=0;i<P.length;i+=3){const[x,y,z]=[P[i],P[i+1],P[i+2]],gx=f(x+e,y,z)-f(x-e,y,z),gy=f(x,y+e,z)-f(x,y-e,z),gz=f(x,y,z+e)-f(x,y,z-e),l=hypot(gx,gy,gz)||1;N[i]=gx/l;N[i+1]=gy/l;N[i+2]=gz/l}
  const quad=(a,c,q,r,fl)=>{if(a<0||c<0||q<0||r<0||hid&&[a,c,q,r].every(i=>hid(P[i*3],P[i*3+1],P[i*3+2])))return;fl?I.push(a,q,c,c,q,r):I.push(a,c,q,c,r,q)};
  for(let k=1;k<C-1;k++)for(let j=1;j<B-1;j++)for(let i=1;i<A-1;i++){const o=F[at(i,j,k)]<0;
   if(o!==F[at(i+1,j,k)]<0)quad(id[at(i,j-1,k-1)],id[at(i,j,k-1)],id[at(i,j-1,k)],id[at(i,j,k)],!o);
   if(o!==F[at(i,j+1,k)]<0)quad(id[at(i-1,j,k-1)],id[at(i-1,j,k)],id[at(i,j,k-1)],id[at(i,j,k)],!o);
   if(o!==F[at(i,j,k+1)]<0)quad(id[at(i-1,j-1,k)],id[at(i,j-1,k)],id[at(i-1,j,k)],id[at(i,j,k)],!o)}
  const g=new THREE.BufferGeometry(),U=[];for(let i=0;i<P.length;i+=3)U.push(P[i]+P[i+2],P[i+1]);
  g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(P),3));g.setAttribute('normal',new THREE.BufferAttribute(N,3));g.setAttribute('uv',new THREE.BufferAttribute(new Float32Array(U),2));g.setIndex(I);return g};
 const ball=(R,at,m,sc=[1,1,1])=>{const e=b.add(new THREE.SphereGeometry(R,12,8),m,at);e.scale.set(...sc);return e};
 const settle=(q,y=0)=>{b.g.updateMatrixWorld(true);q.position.y+=y-new THREE.Box3().setFromObject(q,true).min.y};

 // ---------- Einstein bobblehead ----------
 b.group([-29,0,-.35],[0,-36,0],()=>{const blk='#1d1e21',khaki='#b5ad8b',grey='#5f6166',skin='#b88663',white='#e9e8e0';
  col(b.lathe([[0,0],[1.1,0],[1.14,.03],[1.14,.1],[1.12,.12],[1.12,.4],[1.14,.42],[1.14,.48],[1.1,.52],[0,.52]],[0,0,0],resin,null,64),blk);
  const lab=new THREE.CylinderGeometry(1.145,1.145,.27,32,1,true,-.72,1.44);b.add(lab,M.decal(drawTex(768,128,(c,W,H)=>{c.fillStyle='#e8e8e6';c.textAlign='center';c.font='bold 84px Arial';c.fillText('Albert Einstein',W/2,90,W-30)})),[0,.26,0]);
  const n3=(x,y,z)=>noise(x*14+z*9,y*14-z*5);
  // shoes
  b.add(tint(sculpt((x,y,z)=>{let q=9;for(const s of[-1,1]){const X=x-s*.42,a=s*.22,u=X*cos(a)-z*sin(a),v=X*sin(a)+z*cos(a);q=min(q,un(ell(u,y,v,[0,.62,.28],[.25,.2,.48]),ell(u,y,v,[0,.68,-.08],[.24,.26,.28]),.12));q=max(q,0.515-y)}return q},[-.95,.4,-.6],[.95,1.1,1.05],.075),'#191817'),resin);
  // trousers
  b.add(tint(sculpt((x,y,z)=>{let q=9;for(const s of[-1,1]){const l=cap(x,y,z*1.02,[s*.31,2.75,-.02],[s*.39,.86,0],.385,.265)+.02*sin(y*9+s*2+z*3+x*2)*sst(2,.9,y)+.012*n3(x,y,z);q=s<0?l:un(q,l,.07)}
   q=un(q,ell(x,y,z,[0,2.85,0],[.63,.42,.46]),.15);q-=.014*exp(-((abs(x)-.4)**2)*300)*(z>0?1:0);return max(q,.72-y)},[-.95,.6,-.65],[.95,3.35,.65],.092),grey),resin);
  // sweater
  const sleeve=(x,y,z)=>{const fold=.022*sin((y*1.2+z)*13+x*4);return un(min(un(cap(x,y,z,[.6,4.5,0],[.93,3.78,-.1],.3,.25),cap(x,y,z,[.93,3.78,-.1],[.9,3.1,.12],.25,.19),.12)+fold*sst(4.4,3.9,y),9),min(un(cap(x,y,z,[-.6,4.5,0],[-.98,3.72,-.06],.3,.26),cap(x,y,z,[-.98,3.72,-.06],[-.74,3.86,.62],.26,.19),.1)+fold*sst(4.4,3.9,y),9),.01)};
  b.add(tint(sculpt((x,y,z)=>{const Z=z*1.22;let t=cap(x,y,Z,[0,3.3,.02],[0,4.2,0],.66,.72);t=un(t,cap(x,y,Z,[-.42,4.5,-.02],[.42,4.5,-.02],.4),.25);t=un(t,cap(x,y,z,[0,4.6,-.03],[0,5.0,.02],.42,.3),.2);
   t+=.02*sin(y*8+x*5+2*sin(z*3+x*2))*sst(4.3,3.7,y)*sst(3.15,3.4,y)+.008*n3(x,y,z);let q=un(t,sleeve(x,y,z),.1);q=max(q,2.94-y);q-=.04*sst(3.2,3.1,y);
   const neck=ell(x,y,z,[0,5.12,.1],[.31,.36,.36]);return cut(q,neck,.05)},[-1.35,2.85,-.9],[1.3,5.15,.95],.09),khaki),resin);
  col(b.add(new THREE.TorusGeometry(.31,.055,8,28),resin,[0,4.93,.06],[98,0,0]),'#d8d3bd');
  // hands
  b.add(tint(sculpt((x,y,z)=>{let q=ell(x,y,z,[.9,2.9,.17],[.12,.2,.17]);for(let i=0;i<4;i++)q=un(q,cap(x,y,z,[.9,2.84,.06+i*.075],[.84,2.58+abs(i-1.5)*.03,.1+i*.07],.05,.043),.035);q=un(q,cap(x,y,z,[.82,2.9,.3],[.8,2.7,.34],.05),.04);
   let r=ell(x,y,z,[-.68,3.96,.82],[.17,.2,.18]);for(let i=0;i<4;i++)r=un(r,cap(x,y,z,[-.8,3.86+i*.085,.94],[-.6,3.86+i*.085,.97],.052),.03);r=un(r,cap(x,y,z,[-.56,3.95,.86],[-.64,4.16,.95],.055),.04);return min(q,r)},[-1,2.45,-.1],[1.1,4.35,1.15],.045),skin),resin);
  // head, turned a little more than the body
  b.group([0,0,.04],[0,-13,0],()=>{
   const face=(x,y,z)=>{const X=abs(x);let q=un(ell(x,y,z,[0,6.5,-.08],[.8,.86,.9]),ell(x,y,z,[0,5.78,.18],[.6,.64,.64]),.3);
    q=un(q,ell(X,y,z,[.43,6.02,.58],[.22,.17,.2]),.16);q=un(q,ell(x,y,z,[0,5.36,.64],[.23,.17,.18]),.15);
    q=un(q,cap(X,y,z,[.1,6.57,.8],[.5,6.55,.62],.12,.1),.14);
    q=cut(q,-ell(X,y,z,[.3,6.36,.9],[.2,.13,.15])*-1,.1);
    q=un(q,cap(x,y,z,[0,6.5,.83],[0,6.1,1.07],.085,.125),.1);q=un(q,ell(X,y,z,[.12,6.06,.97],[.09,.085,.12]),.05);
    q=un(q,cap(X,y,z,[0,5.62,.83],[.15,5.63,.79],.055,.035),.04);q+=.045*exp(-(((y-5.7)/.025)**2))*sst(.32,.2,X)*(z>.5?1:0);
    q+=.035*exp(-(((X-.2-(6.05-y)*.55)/.035)**2))*sst(5.6,5.75,y)*sst(6.1,6,y)*(z>.4?1:0);
    if(z>.4&&y>6.65)q+=.016*sin(y*36+cos(x*4)*1.5)*sst(6.66,6.75,y)*sst(7.05,6.95,y)*sst(.55,.35,X);
    q+=.008*sin((X*.8+y*.5)*45)*exp(-(((X-.62)/.07)**2)-(((y-6.36)/.12)**2));
    let ear=ell(X,y,z,[.86,6.16,-.1],[.11,.3,.19]);ear=cut(ear,ell(X,y,z,[.98,6.2,-.06],[.09,.19,.1]),.05);q=un(q,ear,.05);
    return un(q,cap(x,y,z,[0,5.5,-.05],[0,4.8,.02],.3),.1)};
   const hair=(x,y,z)=>{const X=abs(x);let q=ell(x,y,z,[0,6.62,-.2],[1.0,1.04,1.06]);q=un(q,ell(x,y,z,[0,6.15,-.68],[1.05,1.05,.62]),.25);q=un(q,ell(X,y,z,[.6,5.6,-.66],[.46,.56,.5]),.35);q=un(q,ell(x,y,z,[0,7.28,.36],[.62,.3,.4]),.2);
    const hl=y>7.15?.42+(y-7.15)*2.2:y>6.6?.18+(y-6.6)*.44:y>6.35?.18:.18-sst(6.4,5.85,y)*.5; // hairline: how far forward hair reaches
    const front=(z-hl-.28*sst(.75,.1,X)*sst(6.6,7.1,y))*.8;q=-un(-q,-front,.1);
    const W=.5*noise(z*14+40,y*14+x*5),lo=sst(6.5,5.8,y),up=atan2(x,(y-5.85)*.74-(z+.2)*.67),dn=atan2(x,z+.35);q+=(1-lo)*(.034*sin(up*17+W*4)+.01*sin(up*33+W*6))+lo*(.04*sin(dn*13+W*3)+.01*sin(dn*29+W*5));return cut(q,y-5.3-.06*sin(dn*9),.12)};
   const HF=(x,y,z)=>y<4.87||hair(x,y,z)<-.09;b.add(tint(sculpt(face,[-1.05,4.75,-1.05],[1.05,7.45,1.3],.07,.35,HF),(x,y,z)=>z>.55&&y>5.85&&y<6.2&&abs(x)>.28&&abs(x)<.6?'#b87e5c':y<5.1?'#9c6f52':skin),resin);
   col(b.tube([[-.2,5.69,.77],[-.1,5.665,.83],[0,5.66,.85],[.1,5.665,.83],[.2,5.69,.77]],.05,resin,{sides:8,seg:14}),'#ad7460');
   for(const s of[-1,1]){col(ball(.122,[s*.283,6.36,.715],resin),'#e6e2d8');col(ball(.062,[s*.295,6.355,.828],resin,[1,1,.5]),'#3a2a20');
    col(b.tube([[s*.16,6.37,.82],[s*.23,6.42,.84],[s*.34,6.42,.825],[s*.45,6.34,.74]],.05,resin,{sides:6,seg:12}),'#a87a60');col(b.tube([[s*.18,6.33,.82],[s*.28,6.27,.83],[s*.42,6.32,.76]],.02,resin,{sides:6,seg:10}),'#a87a60')}
   b.add(tint(sculpt(hair,[-1.25,4.95,-1.5],[1.25,7.85,1.15],.081),white),resin);
   const mo=(x,y,z)=>{const X=abs(x);let q=un(cap(X,y,z,[.04,5.9,1.0],[.24,5.86,.9],.1,.1),cap(X,y,z,[.24,5.86,.9],[.43,5.74,.72],.1,.05),.06);q+=.007*sin(X*70+y*22);let e=un(cap(X,y,z,[.1,6.58,.92],[.32,6.63,.86],.05,.06),cap(X,y,z,[.32,6.63,.86],[.5,6.56,.72],.06,.045),.04)+.008*sin(X*60+y*30);return min(q,e)};
   b.add(tint(sculpt(mo,[-.65,5.6,.5],[.65,6.8,1.2],.036),'#f2f1ea'),resin)})});

 // ---------- 3D-printed skull, no lower jaw ----------
 const skull=b.group([.75,0,.05],[0,-24,0],()=>{b.group(null,[-5,0,0],()=>{const f=(x,y,z)=>{const X=abs(x);
  let q=ell(x,y,z,[0,2.4,-.35],[1.58,1.5,1.78]);q=un(q,ell(x,y,z,[0,1.35,-.75],[1.2,1.05,1.2]),.4);q=un(q,ell(x,y,z,[0,2.3,.75],[1.2,.95,.75]),.4);
  q=un(q,ell(x,y,z,[0,1.15,.85],[.78,.85,.62]),.25); // face
  q=un(q,cap(X,y,z,[.1,1.98,1.36],[.95,1.96,.98],.2,.16),.2); // brow
  q=cut(q,ell(X,y,z,[1.62,1.65,.6],[.42,.6,.55]),.2); // temples
  q=un(q,cap(X,y,z,[.5,1.12,1.22],[1.02,1.3,.92],.19,.17),.12);q=un(q,cap(X,y,z,[1.02,1.95,.95],[1.04,1.3,.92],.12,.13),.08); // cheek, orbit rim
  q=un(q,cap(X,y,z,[1.04,1.28,.9],[1.32,1.2,-.1],.12,.1),.05);q=un(q,cap(X,y,z,[1.08,1.1,-.4],[1.0,.72,-.3],.32,.22),.25); // arch, mastoid
  q=un(q,max(hypot(x,(z-.93)*.97)-.6,abs(y-.66)-.33),.16); // upper jaw
  q=cut(q,ell(X,y,z,[.51,1.55,1.4],[.39,.35,.95]),.07); // eyes
  const nx=X/(1+.7*clamp(1.35-y,0,.8));q=cut(q,ell(nx,y,z,[.06,1.08,1.5],[.14,.34,.5]),.05);q=un(q,cap(x,y,z,[0,1.62,1.4],[0,1.38,1.53],.11,.08),.06);
  q=cut(q,ell(x,y,z,[0,.15,.75],[.36,.35,.55]),.06); // palate
  q=cut(q,ell(x,y,z,[0,.3,-.55],[.3,.45,.36]),.08);return q};b.add(sculpt(f,[-1.75,-.05,-2.3],[1.75,2.42,1.8],.094),pla);b.add(sculpt(f,[-1.75,2.0,-2.3],[1.75,4.1,1.8],.16),pla);for(let i=-7;i<7;i++){const a=(i+.5)*.225,k=abs(i+.5),e=ball(.1,[sin(a)*.5,.3,.93+cos(a)*.53],pla,[k<1?1.1:k<3?.9:1.05,k<3?2.1:1.8,.8]);e.rotation.y=a}})});settle(skull);

 // ---------- 3D-printed brain ----------
 const wave=(()=>{const r=rng(91);return Array.from({length:22},()=>{const z=r(-1,1),a=r(0,2*PI),q=Math.sqrt(1-z*z),k=r(9.6,11.2);return[cos(a)*q*k,sin(a)*q*k,z*k,r(0,6.28)]})})();
 const brain=b.group([5.0,0,-.02],[0,-5,0],()=>{b.group(null,[0,0,12],()=>{const f=(x,y,z)=>{const Z=abs(z),sh=1-.1*clamp(-x/2.7);
   let q=ell(x,y/sh,Z/sh,[0,0,.92],[2.8,2.08,1.2]);q=un(q,ell(x,y,Z,[-.35,-1.0,1.2],[1.75,.8,.85]),.12);
   if(q<.4){const t=1/(hypot(x/2.8,y/2.08,z/2.1)||1),X=x*t,Y=y*t,W=z*t,wx=X+.1*sin(Y*3),wy=Y+.1*sin(W*3+X);let n=0;for(const k of wave)n+=cos(wx*k[0]+wy*k[1]+W*k[2]+k[3]);n/=3.3;q+=.2*(1-clamp(hypot(n,.12)/1.15))**1.7-.05+.22*exp(-((Z/.1)**2))} // folds and the middle split
   let c=ell(x,y,Z,[1.6,-1.5,.55],[1.1,.75,1.0]);if(c<.2)c+=.035*sin((y*1+.25*(x-1.6)**2)*24);q=min(q,c);
   return un(q,cap(x,y,z,[.5,-1.2,0],[.75,-2.15,0],.42,.34),.1)};b.add(sculpt(f,[-2.95,-2.4,-.72],[2.95,2.3,2.3],.105,.45),pla);b.add(sculpt(f,[-2.95,-2.4,-2.4],[2.95,2.3,-.28],.145,.4),pla)})});settle(brain);

 // ---------- markers ----------
 // one label sheet, four strips: blue marker, white marker, brown marker, pen
 const r0=rng(8),sheet=drawTex(1024,1280,(c,W,H)=>{const S=256;c.fillStyle='#0c5f7a';c.fillRect(0,0,W,S);c.fillStyle='#0d6a83';c.fillRect(0,0,W,70);c.fillRect(0,196,W,60);
   c.fillStyle='#f2f4f3';c.fillRect(0,0,120,S);c.save();c.translate(330,158);c.transform(1,-.04,-.25,1,0,0);c.scale(1.75,1);c.font='italic 900 92px "Segoe Script","Comic Sans MS",cursive';c.fillText('expo',10,0);c.restore();c.fillRect(780,108,170,8);c.fillStyle='#bcd9e8';for(let i=0;i<3;i++)c.fillRect(780,130+i*18,200-i*50,6);
   c.fillStyle='#ecebe6';c.fillRect(0,S,W,S);c.fillStyle='#55585e';c.beginPath();c.moveTo(250,S+96);c.lineTo(500,S+104);c.lineTo(500,S+112);c.closePath();c.fill();c.font='italic 800 25px Arial';c.save();c.scale(2.2,1);c.fillText('dry erase',180,S+136);c.restore();c.beginPath();c.ellipse(720,S+128,34,13,0,0,7);c.fill();for(let i=0;i<26;i++)c.fillRect(390+(i%13)*28,S+150+(i>12)*13,r0(10,25),5);c.fillStyle='#8a8d92';for(let i=0;i<4;i++)c.fillRect(920,S+112+i*15,90-i*12,5);
   c.fillStyle='#3d140f';c.fillRect(0,2*S,W,S);c.fillStyle='#cfc3b4';c.font='italic 800 34px Arial';c.save();c.scale(2,1);c.fillText('permanent',85,2*S+128);c.restore();for(let i=0;i<40;i++)c.fillRect(120+r0(0,760),2*S+165+((i%4)*16),r0(14,60),6);c.fillStyle='#290c0a';c.fillRect(0,2*S,W,60);
   c.fillStyle='#0a5068';c.fillRect(0,3*S,W,S);
   // small clock screen: grey glass with unlit digit bars
   const q=c.createLinearGradient(0,4*S,0,5*S);q.addColorStop(0,'#83857f');q.addColorStop(1,'#5c5f5c');c.fillStyle=q;c.fillRect(0,4*S,W,S);for(const x of[110,320,590,800]){c.fillStyle='rgba(40,42,42,.55)';for(const[a,e,f,g]of[[0,40,22,80],[110,40,22,80],[0,134,22,80],[110,134,22,80],[18,28,96,16],[18,119,96,16],[18,208,96,16]])c.fillRect(x+a,4*S+e,f,g)}c.fillStyle='rgba(225,228,222,.28)';for(const x of[60,250,300,520,760])c.fillRect(x,4*S,40,S)}),labels=M.picture(sheet,.32);
 /** Marker from left to right along x: parts are [length, radius left, radius right, colour or label row]. */
 const marker=(at,rot,roll,parts)=>b.group(at,rot,()=>b.group(null,[roll,0,0],()=>{let x=-parts.reduce((s,p)=>s+p[0],0)/2;for(const[L,r,R,c]of parts){if(typeof c==='number'){const g=new THREE.CylinderGeometry(R,r,L,24,1,true,-PI,2*PI),u=g.attributes.uv;for(let i=0;i<u.count;i++){const a=u.getX(i),v=u.getY(i);u.setXY(i,.002+v*.996,1-(c+.01+a*.98)/5)}b.add(g,labels,[x+L/2,0,0],[0,0,-90])}
    else{const e=min(.05,L/4);col(b.lathe([...(x<-2?[[0,0]]:[]),[r-e,0],[r,e*.7],[R,L-e*.7],[R-e,L],[0,L]],[x,0,0],gloss,[0,0,-90],22),c)}x+=L}}));
 const ribs=(c,r,n=3)=>Array.from({length:n*2},(q,i)=>[.06,r-(i%2)*.018,r-(i%2)*.018,c]);
 // blue dry-erase marker and the slim pen lying against it
 marker([32,.37,-.35],[0,-3,0],-14,[[.1,.2,.27,'#12788a'],[.95,.31,.345,'#0c6b7e'],...ribs('#0c6b7e',.355,2),[3.0,.335,.335,0],[.12,.345,.345,'#e9ebe8'],[.62,.335,.3,'#e9ebe8'],[.1,.22,.2,'#dcdfdc']]);
 b.group([31.2,.21,.28],[0,-4,0],()=>{marker([0,0,0],null,0,[[.08,.12,.17,'#12516f'],[2.2,.2,.2,'#0a5068'],[.14,.205,.205,'#2aa0a8'],[.5,.195,.17,'#121315'],[.42,.15,.07,'#7f8a8c'],[.1,.04,.03,'#26282a']]);col(b.rbox(1.15,.05,.12,.02,[-.75,.22,.03],gloss),'#12516f')});

 // ---------- bag of markers ----------
 b.group([-35.35,0,0],null,()=>{const wht='#eceae4',mar='#260b13',list=[
   [[.35,.37,1.35],[0,2,1],-12,[[.1,.2,.24,mar],[.14,.3,.31,wht],[3.35,.315,.315,1],[.08,.3,.3,'#2a1218'],[1.15,.345,.32,mar],[.06,.22,.2,mar]]],
   [[.2,.5,.66],[0,3,2],-12,[[.12,.2,.24,'#8e9088'],[.2,.3,.31,wht],[3.1,.315,.315,1],[.08,.3,.3,'#1c2f78'],[1.05,.345,.32,'#182c90'],[.06,.22,.2,'#182c90']]],
   [[-.05,1.02,-.02],[0,2,1.5],-6,[[.12,.2,.24,'#332e1c'],[.75,.31,.33,'#3d3822'],[.55,.34,.34,wht],[2.35,.325,.325,2],[.62,.335,.32,wht],[.08,.24,.2,wht]]],
   [[-.45,.36,-.1],[0,8,0],0,[[1.1,.31,.335,'#452a1b'],[.1,.3,.3,wht],[2.9,.31,.31,2],[.3,.3,.27,wht]]],
   [[-.3,.36,-.95],[0,-5,0],0,[[.3,.27,.3,wht],[2.9,.31,.31,1],[1.05,.34,.32,'#3a3621']]]];
  for(const[p,r,o,k]of list)marker(p,r,o,k);
  const rf=rng(44),filmTex=drawTex(1024,1024,(c,W,H)=>{c.fillStyle='rgba(226,236,222,.10)';c.fillRect(0,0,W,H);c.lineCap='round';
   for(let i=0;i<150;i++){const x=rf(0,W),y=rf(0,H),a=rf(-.9,.9)+(i%3?0:1.5),L=rf(30,170),lite=i%5>0;c.strokeStyle=lite?`rgba(255,255,255,${rf(.08,.42)})`:`rgba(92,98,66,${rf(.1,.35)})`;c.lineWidth=rf(2,lite?9:16);c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+cos(a)*L*.5+rf(-20,20),y+sin(a)*L*.5+rf(-20,20),x+cos(a)*L,y+sin(a)*L);c.stroke()}
   c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=7;c.strokeRect(0,0,W,H)});
  const film=mat({map:filmTex,transparent:true,roughness:.06,metalness:0,side:THREE.DoubleSide,depthWrite:false,envMapIntensity:2.2});
  const murk=mat({map:drawTex(512,512,(c,W,H)=>{c.fillStyle='rgba(98,98,58,.46)';c.fillRect(0,0,W,H);for(let i=0;i<110;i++){const x=rf(0,W),y=rf(0,H),a=rf(0,6.3),L=rf(20,90),o=i%5<2;c.strokeStyle=o?`rgba(244,246,226,${rf(.3,.75)})`:`rgba(62,60,34,${rf(.15,.45)})`;c.lineWidth=rf(2,o?7:20);c.beginPath();c.moveTo(x,y);c.lineTo(x+cos(a)*L,y+sin(a)*L);c.lineTo(x+cos(a+.8)*L*1.3,y+sin(a+.8)*L*1.3);c.stroke()}}),transparent:true,roughness:.12,side:THREE.DoubleSide,depthWrite:false,envMapIntensity:1.6});
  // height of the film at x,z: draped over the markers, pulled up to the zip strip at the back
  const top=(x,z)=>{let y=.04;for(const[p,r,,k]of list){const L=k.reduce((s,q)=>s+q[0],0)/2,X=x-p[0],zz=p[2]-X*sin(r[1]*PI/180),yy=p[1]+X*sin(r[2]*PI/180),e=max(abs(X)-L,0),dz=max(abs(z-zz)-.2,0);y=max(y,yy+.4-dz*.95-e*1.5)}return y};
  const crease=(u,v)=>.07*noise(u*150+v*40,v*90)+.05*(abs(noise(u*90-v*70+60,v*130+u*50))*2-.5)+.03*noise(u*420,v*300);
  b.surface((u,v)=>{const s=1-v,x=-3.3+6.1*u+.55*s+.12*noise(v*130,u*60)*min(1,s*4),q=x-.15,z=-1.55+s*3.35+.14*noise(u*150+9,20)*s,e=min(1,min(u,1-u)*9),front=min(1,v*9);const c=crease(u,v);
    const y0=max(top(q,z),1.72*sst(.72,1,v)+(v>.72?0:0)),y=.03+(y0*.96+.02)*(.12+.88*sst(0,1,e))*(.04+.96*front)+c*1.1*front;const back=sst(.85,1,v);return[q*(1-back)+(-4.0+6.45*u)*back+c*.4,max(.03,y*(1-back)+1.72*back),z+c*.5*(1-back)]},film,44,34);
  b.surface((u,v)=>[-3.2+5.9*u+.5*(1-v),.025+.02*noise(u*80,v*60),-1.55+3.4*(1-v)],film,12,8);
  // loose empty tail of the bag, crumpled at the left
  b.surface((u,v)=>{const a=v*PI;return[-2.35-1.2*(1-u)+.14*noise(v*90,u*60),max(.04,(.25+.75*u)*sin(a)*.95+.22*noise(u*120,v*140)),cos(a)*(.6+.8*u)+.2*noise(v*130+30,u*90)]},murk,22,22);
  b.surface((u,v)=>{const a=v*PI;return[-1.55-1.35*(1-u)+.22*noise(v*140+9,u*110),max(.05,(.45+1.1*u)*sin(a)+.26*noise(u*150+70,v*170)),cos(a)*(.35+.75*u)-.1+.2*noise(v*150,u*120)]},murk,20,20);
  // zip strip
  const teal=mat({color:'#00706c',roughness:.85,side:THREE.DoubleSide}),S=(v0,v1,o)=>(u,v)=>{const q=v0+(v1-v0)*v;return[-4.0+6.45*u+q*.05,1.66+q*.74+.03*sin(u*9)+u*.05,-1.5-.32*q+.05*sin(u*7+1)+.025*noise(u*300,q*60)+o]};
  b.surface(S(0,.86,0),teal,60,8);
  b.surface(S(.84,1.02,.012),mat({color:'#b9b2a6',roughness:.3,side:THREE.DoubleSide}),40,2);
  for(const q of[.16,.26])col(b.tube([0,.25,.5,.75,1].map(u=>S(q,q,.034)(u,0)),.022,gloss,{sides:6,seg:30}),'#8fd6cf')});
 // ---------- little black clock with a grey screen ----------
 b.group([-31.3,0,.1],[0,-7,0],()=>{const k='#17181b';col(b.rbox(1.5,.95,.86,.07,[0,.5,0],resin),k);
  const fr=new THREE.Shape([[-.75,-.475],[.75,-.475],[.75,.475],[-.75,.475]].map(q=>new THREE.Vector2(...q)));fr.isShape=true;fr.holes.push(new THREE.Path([[-.6,-.3],[-.6,.34],[.6,.34],[.6,-.3]].map(q=>new THREE.Vector2(...q))));col(b.extrude(fr,.14,[0,.5,.46],resin,null,{bevel:.025}),'#1f2023');
  const g=new THREE.PlaneGeometry(1.26,.7),u=g.attributes.uv;for(let i=0;i<4;i++)u.setY(i,.004+u.getY(i)*.192);b.add(g,labels,[0,.52,.45]);
  for(const x of[-.35,0,.35])col(b.rbox(.2,.05,.12,.02,[x,.985,-.1],resin),'#2b2c30');for(const x of[-.55,.55])for(const z of[-.3,.3])col(b.cyl(.07,.04,[x,.02,z],resin,null,{seg:10}),'#0c0c0d')});
 // ---------- crumbs: a pale flake and a crumpled clear bit right of the brain, a grey chip left of the skull ----------
 const lump=(R,sc,at,m,c,sd,n=2)=>{const g=new THREE.IcosahedronGeometry(R,n),p=g.attributes.position;for(let i=0;i<p.count;i++){const[x,y,z]=[p.getX(i),p.getY(i),p.getZ(i)],k=1+.5*noise(x/R*22+sd,y/R*22+z/R*17);p.setXYZ(i,x*k*sc[0],y*k*sc[1],z*k*sc[2])}g.computeVertexNormals();const e=b.add(g,m,at);if(c)tint(g,c);settle(e);return e};
 lump(.5,[1,.24,.6],[10.6,0,.2],resin,'#dcdccb',5);lump(.2,[1,.5,.8],[11.0,0,.5],resin,'#d3d2bd',31,1);
 const clr=mat({color:'#eef1e6',transparent:true,opacity:.42,roughness:.04,side:THREE.DoubleSide,depthWrite:false,envMapIntensity:2.4,flatShading:true});
 lump(.36,[1.1,.7,.8],[12.9,0,.1],clr,0,12);lump(.26,[1,.6,1],[13.15,0,.55],clr,0,60,1);lump(.1,[1,.7,1],[12.75,0,.42],resin,'#f2f2ea',8,1);
 lump(.2,[1,.4,.7],[-1.75,0,.5],resin,'#75766a',3,1);
 return b.g}
