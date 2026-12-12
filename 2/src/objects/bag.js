// Free-standing reflex punching bag. Tape patch faces +z.
export default function(kit,{w,h,d}){
 const{builder,M,mat,TEX,THREE,rng,noise}=kit,b=builder(),PI=Math.PI,sin=Math.sin,cos=Math.cos;
 const R=Math.min(w,d)/2-.12,clamp=(x,a=0,c=1)=>Math.min(c,Math.max(a,x)),smooth=(a,c,x)=>{x=clamp((x-a)/(c-a));return x*x*(3-2*x)};
 const DY=1.43; // hub drop
 const gauss=(x,s)=>Math.exp(-x*x/(s*s));
 const canvas=(W,H,f,color)=>{const c=document.createElement('canvas');c.width=W;c.height=H;f(c.getContext('2d'),W,H);const t=new THREE.CanvasTexture(c);t.anisotropy=8;if(color)t.colorSpace=THREE.SRGBColorSpace;return t};

 // ---------- base: moulded dome, described by [radius,height] from the hub out and down ----------
 const prof=[[2.45,6.72],[2.6,7.02],[2.85,7.12],[4.5,7.06],[6.3,6.9],[7.8,6.6],[8.9,6.2],[9.72,5.5],[10.28,4.4],[10.64,3.2],[10.84,2.45],[10.97,2.16],[10.93,1.98],[10.62,1.9],[10.5,1.75],[10.38,.9],[10.22,.2],[10.05,.03]];
 const curve=new THREE.CatmullRomCurve3(prof.map(q=>new THREE.Vector3(q[0],q[1]<2?q[1]:2+(q[1]-2)*.72,0)),false,'catmullrom',.35),NV=62,line=curve.getSpacedPoints(NV);
 // keep the moulded lip crisp: the points above are dense there, so even spacing is enough
 const len=curve.getLength(),span=len+2.45; // texture radius = distance walked along the surface
 const lobe=(a,r,y=9)=>1-.01*smooth(5,10,r)*(1-cos(a*4-.5))-.022*smooth(6,9.4,r)*smooth(2.2,3.6,y)*(1-Math.pow(Math.abs(cos(a*4-.25)),.6));
 const topY=(x,z)=>{const r=Math.hypot(x,z);let i=1;while(i<line.length-1&&line[i].x<r)i++;const p=line[i-1],q=line[i],t=clamp((r-p.x)/(q.x-p.x||1));return p.y+(q.y-p.y)*t};
 {const NU=144,pos=[],uv=[],idx=[];
  for(let j=0;j<=NV;j++){const p=line[j],rt=(2.45+len*j/NV)/span*.5;for(let i=0;i<=NU;i++){const a=i/NU*PI*2,k=p.x/10.98*R*lobe(a,p.x,p.y),dent=.05*noise(cos(a)*p.x*5+90,sin(a)*p.x*5+40)*smooth(3,6,p.x)*smooth(1,3,p.y);
   pos.push(cos(a)*k,p.y+dent,sin(a)*k);uv.push(.5+cos(a)*rt,.5-sin(a)*rt)}}
  for(let j=0;j<NV;j++)for(let i=0;i<NU;i++){const q=j*(NU+1)+i;idx.push(q,q+1,q+NU+1,q+1,q+NU+2,q+NU+1)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();
  const n=g.attributes.normal;for(let j=0;j<=NV;j++){const q=j*(NU+1),e=q+NU,x=n.getX(q)+n.getX(e),y=n.getY(q)+n.getY(e),z=n.getZ(q)+n.getZ(e),l=Math.hypot(x,y,z);n.setXYZ(q,x/l,y/l,z/l);n.setXYZ(e,x/l,y/l,z/l)}
  // moulded step lines on the top, traced from the photos (inches, x right, z toward the tape)
  const lines=[[[1.5,-2.75],[2.15,-2.2],[2.85,-1.25],[3.15,-.95],[4.9,-1.75],[6.6,-2.15],[8.3,-2.2]],[[-.9,-3],[-1.8,-2.6],[-2.7,-1.75],[-4.1,-3],[-5.3,-4.1],[-6.5,-4.9]],
   [[-2.2,2.5],[-3.2,3.9],[-4.4,5.6],[-5.6,7]],[[-8.6,2.7],[-8.1,4],[-7.2,5.3],[-6.1,6.5]],[[1,3.1],[1.6,4.6],[2,6.3],[2.1,8.3]],[[8.2,3.2],[7.6,4.5],[6.6,5.7],[5.4,6.8]],
   [[.5,-3.2],[1.1,-5],[2.2,-6.9],[3.5,-8]],[[-3,.5],[-5,.2],[-7,.5],[-8.8,1.2]]];
  const S=1024,P=S*.5/span,draw=(c,wd,col,dx=0,dz=0)=>{c.strokeStyle=col;c.lineWidth=wd*P;c.lineCap=c.lineJoin='round';lines.forEach((l,n)=>{c.globalAlpha=n>5?.65:1;c.beginPath();l.forEach((q,i)=>{const X=S/2+(q[0]+dx)*P,Y=S/2+(q[1]+dz)*P;i?c.lineTo(X,Y):c.moveTo(X,Y)});c.stroke()});c.globalAlpha=1};
  const speck=(c,amt,seed)=>{const r=rng(seed),o=c.getImageData(0,0,S,S);for(let i=0,k=0;k<S*S;k++,i+=4){const v=r(-amt,amt);o.data[i]+=v;o.data[i+1]+=v;o.data[i+2]+=v}c.putImageData(o,0,0)};
  const bump=canvas(S,S,c=>{c.fillStyle='#a0a0a0';c.fillRect(0,0,S,S);c.filter='blur(3px)';draw(c,.34,'#6a6a6a');c.filter='blur(2px)';draw(c,.2,'#303030');c.filter='none';speck(c,7,3)});
  const map=canvas(S,S,c=>{const o=c.createImageData(S,S);for(let y=0,i=0;y<S;y++)for(let x=0;x<S;x++,i+=4){const X=(x-S/2)/P,Y=(y-S/2)/P,r=Math.hypot(X,Y),n=noise(X*9+50,Y*9+50),m=noise(X*30,Y*30);
     const dust=clamp(.5+n*.9)*(1-smooth(8,11,r)*.55)*22+m*5,e=33+dust*.8+gauss(r-13.1,.22)*26+clamp(noise(X*16+9,Y*16+70)*1.6-.25)*30*smooth(6,10,r);o.data[i]=e+1;o.data[i+1]=e;o.data[i+2]=e-1;o.data[i+3]=255}c.putImageData(o,0,0);
    c.filter='blur(3px)';draw(c,.22,'rgba(160,160,152,.16)',.16,.16);c.filter='blur(1.6px)';draw(c,.2,'rgba(6,6,6,.75)');c.filter='none';
    const r=rng(41);c.lineCap='round';for(let i=0;i<55;i++){const a=r(0,PI*2),q=r(3.5,12.5),x=S/2+cos(a)*q*P,y=S/2+sin(a)*q*P,l=r(.1,.9)*P,t=r(0,PI*2);c.strokeStyle=`rgba(190,188,178,${r(.03,.14)})`;c.lineWidth=r(.6,1.8);c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+cos(t)*l*.5+r(-1,1),y+sin(t)*l*.5,x+cos(t)*l,y+sin(t)*l);c.stroke()}
    for(let i=0;i<230;i++){const a=r(0,PI*2),q=r(3.2,13);c.fillStyle=`rgba(205,200,185,${r(.1,.4)})`;c.beginPath();c.ellipse(S/2+cos(a)*q*P,S/2+sin(a)*q*P,r(.5,2.4),r(.5,1.6),r(0,3),0,7);c.fill()}
    // pale rubbed patch by the rim, as in the photo
    for(let i=0;i<60;i++){c.fillStyle=`rgba(214,204,172,${r(.1,.3)})`;c.beginPath();c.ellipse(S/2+(4+r(-1,1.1))*P,S/2+(-7.4+r(-.4,.4))*P,r(3,14),r(2,7),r(-.4,.4),0,7);c.fill()}
   },true);
  b.add(g,mat({map,bumpMap:bump,bumpScale:2.2,roughness:.66}))}
 const blk=mat({color:'#121314',roughness:.6}),chrome=mat({color:'#d6d7d8',roughness:.1,metalness:1}),steel=mat({color:'#b5b3aa',roughness:.34,metalness:.9,roughnessMap:TEX.smudge()});
 const streak=canvas(256,4,(c,W,H)=>{for(let x=0;x<W;x++){const a=x/W*PI*2,v=238+16*sin(a*3+.6)-175*Math.pow(Math.max(0,sin(a*4+1)),7)-110*Math.pow(Math.max(0,cos(a*7+.4)),14);c.fillStyle=`rgb(${v+2|0},${v|0},${v-6|0})`;c.fillRect(x,0,1,H)}},true);streak.wrapS=THREE.RepeatWrapping;
 const pole=mat({color:'#ffffff',map:streak,roughness:.11,metalness:1});
 const tor=(Rr,t,at,m,rot=[90,0,0])=>b.add(new THREE.TorusGeometry(Rr,t,6,Rr>.3?32:14),m,at,rot),bead=(q,at,m,sc)=>{const e=b.add(new THREE.SphereGeometry(q,12,8),m,at);if(sc)e.scale.set(...sc)};
 b.cyl(9.55,.1,[0,.06,0],blk,null,{seg:64});
 // recess and steel hub plate with its pressed rings
 b.lathe([[2.6,7.06],[2.48,6.98],[2.36,6.74],[2.1,6.7]],[0,-DY,0],blk);
 b.lathe([[2.26,6.7],[2.26,6.95],[2.2,7.03],[2.1,7.04],[1.98,6.98],[1.66,6.97],[1.58,6.92],[1.5,6.85],[1.28,6.86],[1.2,6.93],[1.1,6.96],[0,6.96]],[0,-DY,0],steel,null,64);

 // ---------- crumpled duct tape patch ----------
 const ridge=(x,y)=>1-Math.min(1,Math.abs(noise(x,y))*3.2); // long soft creases running across the tape
 const tapeBump=canvas(512,512,(c,W,H)=>{const o=c.createImageData(W,H);for(let y=0,i=0;y<H;y++)for(let x=0;x<W;x++,i+=4){const w=noise(x*.12,y*.2)*22,v=100+95*Math.pow(ridge(x*.11+20,y*.62+w),3)+60*Math.pow(ridge(x*.2+120,y*1.1-w+60),4)+9*noise(x*.5,y*2);o.data[i]=o.data[i+1]=o.data[i+2]=v;o.data[i+3]=255}c.putImageData(o,0,0)});
 const tape=mat({color:'#a2a39f',roughness:.24,metalness:.8,bumpMap:tapeBump,bumpScale:5,side:THREE.DoubleSide});
 b.surface((u,v)=>{const z0=2.5,z1=8.9,lap=(q)=>.03*smooth(q-.015,q+.015,1-v)*(1-smooth(q+.015,q+.3,1-v)),e=.07*noise(v*70,9),side=u-.5,round=.3*Math.pow(Math.abs(side)*2,6)*smooth(.86,1,v);
   const x=-.25+side*(4.1-.45*v)+(side>0?-1:1)*(e+smooth(.74,1,v)*(side>0?.75:.12)),z=z1+(z0-z1)*v+round+.1*noise(u*50,v*4+60);
   const ed=smooth(0,.1,u)*smooth(0,.1,1-u)*smooth(0,.06,v)*smooth(0,.06,1-v),wr=Math.max(0,noise(u*34+70,v*95+33))*.2+.1*gauss(v-.55-.06*sin(u*7),.035)+.07*gauss(v-.3-.05*u,.02);
   return[x,topY(x,z)+.035+lap(.36)+lap(.68)+wr*ed,z]},tape,52,56);

 // ---------- coil spring ----------
 const S0=7-DY,S1=11.9,turns=16,pts=[];{const N=turns*18;for(let i=0;i<=N;i++){const t=i/N,e=t*turns,y=S0+.16+(S1-S0-.32)*clamp((e-.6)/(turns-1.2));pts.push([cos(e*PI*2)*.7,y,sin(e*PI*2)*.7])}}
 b.add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p=>new THREE.Vector3(...p))),Math.round(turns*28),.165,9),chrome);
 for(const p of[pts[0],pts[pts.length-1]])bead(.165,p,chrome);
 b.cyl(.5,S1-S0,[0,(S0+S1)/2,0],blk,null,{seg:24});                              // dark inside the coils
 b.lathe([[.5,0],[1.02,0],[1.06,.05],[1.02,.12],[.5,.14]],[0,6.96-DY,0],chrome);            // washer the spring sits on
 b.lathe([[.5,-.1],[.8,-.1],[.86,-.02],[.86,.16],[.78,.26],[.55,.3]],[0,S1,0],chrome);      // cap where the pole enters

 // ---------- pole, very slightly out of true like the real one ----------
 b.group([0,S1,0],[-.5,0,-.7],()=>{const Y=y=>y-S1,top=h-13.9,J1=19.8,J2=34.9;
  b.lathe([[.54,Y(S1)],[.54,Y(J1)-.05],[.585,Y(J1)],[.585,Y(J1)+.1],[.54,Y(J1)+.16],[.54,Y(J2)-1.5],[.6,Y(J2)-1.38],[.61,Y(J2)-.1],[.585,Y(J2)],[.45,Y(J2)+.02]],null,pole,null,32);
  tor(.63,.05,[0,Y(J2)-.12,0],chrome);tor(.6,.022,[0,Y(J2)-1.4,0],blk);tor(.551,.018,[0,Y(J1)-.07,0],blk);
  b.lathe([[.44,Y(J2)-.4],[.44,Y(top)+1.4]],null,pole,null,28);
  // spring button in the collar, spare height holes above it
  const pin=(y,r,a,out=.1,q=.14)=>b.group([0,Y(y),0],[0,a,0],()=>{tor(q+.03,.022,[0,0,r],blk,[0,0,0]);b.cyl(q,out+.1,[0,0,r+out/2-.05],chrome,[90,0,0],{seg:16});bead(q,[0,0,r+out],chrome,[1,1,.7])});
  pin(J2-.75,.585,-78,.2,.17);pin(J2+.75,.43,-78,.2);pin(J1-1.5,.52,12,.02,.1);pin(J1+1.3,.52,12,.02,.1);
  for(const y of[J2+2.7,J2+5])b.group([0,Y(y),0],[0,-78,0],()=>{b.cyl(.14,.03,[0,0,.432],blk,[90,0,0],{seg:16});tor(.145,.016,[0,0,.436],chrome,[0,0,0])});

  // ---------- black vinyl neck: a soft cone sewn from panels, gathered at the pole ----------
  const vinyl=mat({color:'#131416',roughness:.34,bumpMap:TEX.pebble(),bumpScale:.35,side:THREE.DoubleSide}),C0=Y(top),CH=2.95;
  const q4=a=>{const k=PI/4,f=((a%k)+k)%k/k*2-1;return Math.abs(f)};
  b.surface((u,v)=>{const a=-u*PI*2,f=q4(a),wr=noise(u*256,v*25+12),t=v,r=1.06+(2.42-1.06)*Math.pow(t,.92)-.03*Math.pow(f,12)-.07*(1-f)*t+.06*wr*(1-t*.5);
   return[cos(a)*r,C0+CH*t+.07*noise(u*256,90)*(1-t),sin(a)*r]},vinyl,96,16);
  b.surface((u,v)=>{const a=-u*PI*2,r=.43+(1.06-.43+.06*noise(u*256,12))*v;return[cos(a)*r,C0+.12-.12*v+.07*noise(u*256,90)*v,sin(a)*r]},vinyl,64,4);
  b.cyl(.56,.3,[0,C0+.1,0],blk);

  // ---------- red ball: 8 panels, seams pinched out at two points by the equator ----------
  const BR=6.12,yb=C0+CH-.22,yt=Y(h)-.06,H=yt-yb,yc=yb+H*.5,N=8,K=PI/N;
  // radius on the seam (angular) and in the middle of a panel (round), s = -1 bottom .. 1 top
  const seamR=s=>2.36+3.78*(1-Math.pow(Math.abs(s),s<0?2.1:2.45));
  const midR=s=>seamR(s)*(.975-.022*(1-s*s));
  const red=mat({color:'#82000a',side:THREE.DoubleSide,roughness:.36,bumpMap:canvas(512,1024,(c,W,H)=>{c.fillStyle='#909090';c.fillRect(0,0,W,H);const r=rng(8);
     for(let i=0;i<26000;i++){c.fillStyle=r()<.5?'rgba(255,255,255,.05)':'rgba(0,0,0,.06)';c.fillRect(r(0,W),r(0,H),r(1,3),r(1,3))}
     for(const m of[0,1])for(let y=6;y<H;y+=11){const x=m?W:0,g=m?-1:1;c.strokeStyle='rgba(0,0,0,.2)';c.lineWidth=2;c.beginPath();c.moveTo(x+g*9,y);c.lineTo(x+g*15,y+1);c.stroke();c.strokeStyle=`rgba(0,0,0,${r(0,.035)})`;c.lineWidth=7;c.beginPath();c.moveTo(x+g*6,y);c.lineTo(x+g*r(22,60),y+r(-5,5));c.stroke()}
     for(const x of[0,W]){const g=c.createLinearGradient(x-6,0,x+6,0);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.5,'rgba(0,0,0,.45)');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(x-6,0,12,H)}}),bumpScale:1.3,
   map:canvas(256,512,(c,W,H)=>{c.fillStyle='#fff';c.fillRect(0,0,W,H);for(const x of[0,W]){const g=c.createLinearGradient(x-3,0,x+3,0);g.addColorStop(0,'rgba(60,0,4,0)');g.addColorStop(.5,'rgba(60,0,4,.5)');g.addColorStop(1,'rgba(60,0,4,0)');c.fillStyle=g;c.fillRect(x-3,0,6,H)}const r=rng(33);for(let i=0;i<14;i++){c.strokeStyle=`rgba(70,0,6,${r(.08,.2)})`;c.lineWidth=r(.5,1.3);const x=r(20,W-20),y=r(40,H-40);c.beginPath();c.moveTo(x,y);c.lineTo(x+r(-14,14),y+r(-8,8));c.stroke()}},true)});
  const cols=[0,.012,.03,.06,.1,.16,.24,.34,.43,.5,.57,.66,.76,.84,.9,.94,.97,.988,1],NVb=72,r0=rng(55),
   pin2=Array.from({length:N},()=>[r0(.12,.42),-r0(.1,.36),r0(.7,1.5),r0(.7,1.5)]);
  const ballR=(n,u,s)=>{const t=Math.min(u,1-u)*2,q=u<.5?pin2[n]:pin2[(n+1)%N],k=1-(1-t)*(1-t),eq=1-s*s;
   let r=seamR(s)*(1-k)+midR(s)*k;r+=.05*sin(PI*t)*eq;                                     // pillowing
   const ds=(s-q[0]),de=(s-q[1]),fold=t*1.0;
   r+=.15*q[2]*gauss(ds,.045+fold*.2)*Math.exp(-t*3.4)+.15*q[3]*gauss(de,.045+fold*.2)*Math.exp(-t*3.4);   // the two pinch points, fading into the panel
   r-=.09*gauss(s-(q[0]+q[1])/2,.08)*gauss(t-.06,.1);
   return r+.022*noise(n*31+u*40,s*70+80)-.03*gauss(t,.03)};
  for(let n=0;n<N;n++){const g=new THREE.BufferGeometry(),P=[],U=[],I=[],cn=cols.length;
   for(let j=0;j<=NVb;j++){const s=-cos(j/NVb*PI)*.45+(j/NVb*2-1)*.55;for(const u of cols){const a=(n+u)*2*K+.22,r=ballR(n,u,s);P.push(cos(a)*r,yc+s*H/2,sin(a)*r);U.push(u,j/NVb)}}
   for(let j=0;j<NVb;j++)for(let i=0;i<cn-1;i++){const q=j*cn+i;I.push(q,q+cn,q+1,q+1,q+cn,q+cn+1)}
   g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setIndex(I);g.computeVertexNormals();b.add(g,red)}
  const plain=mat({color:'#82000a',roughness:.4,bumpMap:TEX.grain(),bumpScale:.3,side:THREE.DoubleSide});
  // hem over the neck, and the eight-sided cap patch with its eyelet
  b.surface((u,v)=>{const a=-u*PI*2,f=q4(a-.22),r=2.33-.02*v+.02*noise(u*256,30);return[cos(a)*r,yb-.12+.16*v+.07*noise(u*256,3)*(1-v),sin(a)*r]},plain,96,4);
  const capE=f=>2.6*cos(K)/cos(f*K),capY=(u,r)=>yt+.1-.15*Math.pow(r/2.6,4)+.035*noise(u*256,r*24)*Math.min(1,r/2);
  b.surface((u,v)=>{const a=-u*PI*2+.22,q=1-v,r=.14+(capE(q4(a-.22))-.14)*Math.min(1,q*1.07);return[cos(a)*r,capY(u,r)-(q>.95?.3:0),sin(a)*r]},plain,96,15);
  b.surface((u,v)=>{const a=-u*PI*2+.22,e=capE(q4(a-.22))-.26+v*.045;return[cos(a)*e,capY(u,e)+((u*96%1)<.6?.018:-.04),sin(a)*e]},mat({color:'#4a0409',roughness:.7,side:THREE.DoubleSide}),384,1);
  tor(.19,.055,[0,yt+.085,0],blk);b.cyl(.17,.03,[0,yt+.075,0],blk,null,{seg:16});
 });
 return b.g}
