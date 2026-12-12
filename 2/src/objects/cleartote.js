// Frosted see-through tote: milky lid with one blue latch on each short end, packed bags and a printed carton inside,
// a blue-zip freezer bag of cables sliding off the lid and three empty filament spools in a heap. The main latch end faces -x.
// Modeled at real size (24 x 17, lid 17 high, heap up to FULL) and scaled as a whole to fit the box height, so a taller box gives a bigger tote.
export default function(kit,{w,h,d}){const{builder,M,mat,TEX,THREE,drawTex,rng,noise}=kit,b=builder();
 const S=Math.sin,C=Math.cos,PI=Math.PI,cl=(v,a=0,c=1)=>Math.max(a,Math.min(c,v)),mix=(a,c,t)=>a+(c-a)*t,sm=(a,c,v)=>{v=cl((v-a)/(c-a));return v*v*(3-2*v)};
 const FULL=21.95,size=Math.min(1,(h+.5)/FULL),T=17,LX=w/2-.35,LZ=d/2-.35,YB=T-.95; // lid top, lid half sizes, lid skirt bottom
 const hx=y=>mix(w/2-2.15,w/2-.85,y/T),hz=y=>mix(d/2-1.95,d/2-.8,y/T); // tapered body
 // ---------- materials ----------
 const shell=mat({color:'#d3e0ec',emissive:'#8fa6b8',emissiveIntensity:.2,vertexColors:true,opacity:.99,transparent:true,roughness:.36,side:THREE.DoubleSide,depthWrite:false,bumpMap:TEX.grain(),bumpScale:.12});
 const film=mat({color:'#f4f9ff',vertexColors:true,opacity:.98,transparent:true,roughness:.12,side:THREE.DoubleSide,depthWrite:false});
 const blue=mat({color:'#0570ea',roughness:.28,clearcoat:.35,clearcoatRoughness:.2}),zip=mat({color:'#0648dc',roughness:.25,side:THREE.DoubleSide});
 const black=mat({color:'#141517',roughness:.72,roughnessMap:TEX.smudge()}),white=mat({color:'#eef1f2',roughness:.45}),grey=mat({color:'#5f6d79',roughness:.8});
 // ---------- one printed sheet ----------
 const sheet=drawTex(1024,1024,c=>{const r=rng(31),R=(x,y,W,H,f,q=0)=>{c.fillStyle=f;c.beginPath();c.roundRect(x,y,W,H,q);c.fill()};
  const scrib=(x,y,W,n,g,col,t)=>{c.fillStyle=col;for(let i=0;i<n;i++){let q=x;while(q<x+W-6){const l=Math.min(r(6,24),x+W-q);c.fillRect(q,y+i*g,l,t);q+=l+5}}};
  // carton face 0,0 512x512: white, then an orange panel fading to yellow
  R(0,0,512,512,'#f3f6f6');let g=c.createLinearGradient(0,0,0,512);g.addColorStop(0,'#ee6f4c');g.addColorStop(.55,'#f58a45');g.addColorStop(.75,'#fbc02c');g.addColorStop(1,'#ffd42e');c.fillStyle=g;c.beginPath();c.moveTo(285,0);c.lineTo(512,0);c.lineTo(512,512);c.lineTo(320,512);c.fill();
  scrib(40,60,200,5,26,'#dfe5e8',9);R(40,230,150,120,'#e9eef0',10);scrib(40,390,220,3,22,'#e2e7ea',7);R(345,90,120,60,'#fff3e4',12);scrib(350,190,120,4,20,'#ffe0c4',7);R(0,498,512,14,'#e2703f');
  // white grocery bag 512,0 512x512: teal and navy print
  R(512,0,512,512,'#f6f8f9');for(let k=0;k<4;k++){c.save();c.translate(512+k*128,k%2?95:130);c.scale(.5,.6);c.translate(0,0);const x=0;c.lineCap='round';c.lineWidth=20;c.strokeStyle='#2aa9dc';c.beginPath();c.ellipse(x+120,330,52,30,-.5,.4,5.6);c.stroke();c.lineWidth=13;c.strokeStyle='#1c86c8';c.beginPath();c.moveTo(x+60,400);c.bezierCurveTo(x+110,350,x+150,440,x+215,300);c.stroke();c.lineWidth=11;c.strokeStyle='#cf3550';c.beginPath();c.moveTo(x+90,425);c.lineTo(x+185,372);c.stroke();c.fillStyle='#5d76a5';c.beginPath();c.moveTo(x+110,170);c.lineTo(x+150,90);c.lineTo(x+196,120);c.bezierCurveTo(x+190,170,x+170,200,x+120,205);c.fill();c.fillRect(x+70,232,130,9);c.fillRect(x+90,250,90,8);c.restore()}
  // red bag 0,512 512x512 with big white swirls
  R(0,512,512,512,'#e2404a');c.strokeStyle='#f9e3e3';c.lineWidth=26;for(let k=0;k<3;k++){const x=k*171+20;c.beginPath();c.moveTo(x,800);c.bezierCurveTo(x+10,660,x+150,650,x+140,760);c.bezierCurveTo(x+130,850,x+50,830,x+70,770);c.stroke()}
  // soften everything that is only ever seen through the frosted wall
  for(const[x,y,q]of[[0,0,8],[512,0,5],[0,512,6]]){c.save();c.beginPath();c.rect(x,y,512,512);c.clip();c.filter=`blur(${q}px)`;c.drawImage(c.canvas,x,y,512,512,x,y,512,512);c.restore()}
  // cable label 512,512 256x96 ; spool sticker 512,640 ; plain white 800,800
  R(512,512,512,512,'#f2f4f4');scrib(530,530,220,3,24,'#8b9298',10);R(780,780,244,244,'#efe4e0');R(512,640,256,128,'#777f82');scrib(530,660,200,4,24,'#c9d0d2',8);
 });
 const print=mat({map:sheet,roughness:.62,emissive:'#ffffff',emissiveMap:sheet,emissiveIntensity:.18,side:THREE.DoubleSide});
 const uv=(e,x,y,W,H)=>{const u=e.geometry.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,(x+u.getX(i)*W)/1024,1-(y+(1-u.getY(i))*H)/1024);return e};
 const noSh=e=>{e.castShadow=false;return e};
 /** Grid from rows of points; each point is [x,y,z,alpha,white]. */
 const loft=(rows,m,wrap=true)=>{const n=rows[0].length,P=[],K=[],I=[],U=[];for(const r of rows)for(const p of r){P.push(p[0],p[1],p[2]);const q=p[4]??1;K.push(q,q,q,p[3]);U.push((p[0]+p[2])/6,(p[1]+p[2]*.6)/6)}
  for(let j=0;j<rows.length-1;j++)for(let i=0;i<(wrap?n:n-1);i++){const a=j*n+i,c=j*n+(i+1)%n,e=a+n,f=c+n;I.push(a,e,c,c,e,f)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setAttribute('color',new THREE.Float32BufferAttribute(K,4));g.setIndex(I);g.computeVertexNormals();
  // faces must point outward: the room's contact-shadow pass only sees front sides, and would shade what's behind instead
  {const q=g.attributes.normal;let s=0;for(let i=0;i<q.count;i++)s+=q.getX(i)*P[i*3]+q.getY(i)*(P[i*3+1]-T/2)+q.getZ(i)*P[i*3+2];if(s<0){for(let i=0;i<I.length;i+=3)[I[i],I[i+1]]=[I[i+1],I[i]];g.setIndex(I);g.computeVertexNormals()}}
  return noSh(b.add(g,m))};

 // ---------- what's inside (opaque, drawn first) ----------
 const wall=.16;
 const rid=(x,y)=>{const n=1-Math.abs(noise(x,y))*3.4;return n}; // sharp creases
 const blob=(at,rad,seed,amp,tex,rot=0,nu=68,nv=38,back=0)=>{const e=b.surface((u,v)=>{const a=u*PI*2,t=(v-.5)*PI,pw=(q,k)=>Math.sign(q)*Math.abs(q)**k,dx=C(t)*C(a),dz=-C(t)*S(a),dy=S(t);
   const s=seed*37,p=s+dx*70+dy*55,q=s*2+dz*70-dy*40,n1=noise(s+dx*26+dy*13,s+dz*26-dy*17),c1=rid(p,q),c2=rid(q*1.9+dy*60,p*1.9),k=1+amp*(n1*1.5+c1*.45+c2*.22);
   let x=pw(dx,.7)*rad[0]*k,y=pw(dy,.8)*rad[1]*k,z=pw(dz,.7)*rad[2]*k;const X=x*C(rot)+z*S(rot),Z=-x*S(rot)+z*C(rot);y=cl(at[1]+y,.25,T-1+.15*c1);const W=wall+back+.22*cl(1-c1),R=2;
   const ax=hx(y)-W-.5,az=hz(y)-W;x=cl(at[0]+X,-ax,ax);z=cl(at[2]+Z,-az,az);const ox=Math.abs(x)-ax+R,oz=Math.abs(z)-az+R,o=Math.hypot(ox,oz); // stay inside the rounded corners
   if(ox>0&&oz>0&&o>R){x=Math.sign(x)*(ax-R+ox/o*R);z=Math.sign(z)*(az-R+oz/o*R)}return[x,y,z]},tex?print:grey,nu,nv);if(tex)uv(e,...tex);return e};
 // low dim layer: flat boxes and a dark folded thing
 b.rbox(10,3.4,7.5,.4,[-3.6,2.1,-2],grey,[0,6,0]);b.rbox(8,2.2,6,.4,[4.4,1.5,2.4],M.card('#6f6a66'),[0,-8,0]);b.rbox(7,3.8,4.2,.4,[4.8,2.3,-3.4],grey,[0,4,3]);
 blob([-5.6,4.6,.6],[3.6,1.9,4.6],5,.2,null,.3,44,24);
 blob([2.6,11,-2.8],[9.4,5.6,5.4],3,.17,[800,800,200,200]);            // pale sacks filling the upper back
 blob([-4.4,8,4.4],[7,6,3.9],8,.15,[512,0,511,511],.1,68,38,.22);            // white store bag, right of the latch end
 blob([2.1,12.9,3.9],[9.8,3.7,4.2],11,.13,[1,513,510,510],0,68,38,.04);              // red bag on the far side
 b.group([-hx(11.5)+2,11.2,-2.4],[-17,0,0],()=>{b.rbox(2.1,7.8,7.4,.06,[0,0,0],white);uv(b.plane(7.4,7.8,[-1.07,0,0],print,[0,-90,0]),0,0,512,512);uv(b.plane(2.1,7.8,[0,0,-3.73],print,[0,180,0]),0,0,270,512)}); // printed carton, tipped

 // ---------- frost: thin milky layers behind the wall, so things fade out the further they sit from it ----------
 const haze=(y,i)=>{const X=hx(y)-i,Z=hz(y)-i,r=1.3,o=[];for(const[a0,sx,sz]of[[0,1,1],[1,-1,1],[2,-1,-1],[3,1,-1]])for(let k=0;k<=5;k++){const a=(a0+k/5)*PI/2;o.push([sx*(X-r)+r*C(a),y,-(-sz*(Z-r)-r*S(a)),.12])}return o.reverse()};
 for(const i of[.62,.78,.95,1.15,1.4,1.7,2.05,2.5,3])loft([0,.25,.5,.75,1].map(q=>haze(mix(.3,T-.75,q),i)),shell);

 // ---------- tote body ----------
 const ring=(y,X,Z,r,al,rec=0,tone=1)=>{const o=[],p=mix(3.75,3.1,y/T),N=7; // half the outline, then the same turned 180 degrees
  for(const s of[-1,1]){const pt=(x,z,e=0)=>o.push([-s*x,y,-s*z,cl(al+e),tone]);
   for(const z of[-(Z-r),-(Z-r)*.82,-p-.2,-p-.05,-p+.12,-p+.3,-p*.5,0,p*.5,p-.3,p-.12,p+.05,p+.2,(Z-r)*.82,Z-r].map(z=>cl(z,r-Z,Z-r)).sort((a,c)=>a-c)){const q=Math.abs(z);pt(-(X-rec*sm(p+.1,p-.16,q)),z,rec>.1?.3*Math.exp(-(((q-p)/.1)**2)):0)}
   for(let i=1;i<N;i++){const a=i/N*PI/2;pt(-(X-r)-r*C(a),Z-r+r*S(a),.07)}
   for(let i=0;i<=14;i++)pt(mix(-1,1,i/14)*(X-r),Z);
   for(let i=1;i<N;i++){const a=i/N*PI/2;pt(X-r+r*S(a),Z-r+r*C(a),.07)}}
  return o};
 const rows=[];const A=.52;
 for(const[i,y,a]of[[6,.14,.4],[3,.1,.4],[1,.02,.45],[.45,.07,.5],[.14,.28,.5],[.02,.6,.45],[0,.95,A]])rows.push(ring(y,hx(y)-i,hz(y)-i,Math.max(.3,1.7-i*.8),a,i>2?0:.5));
 for(let i=1;i<=14;i++){const y=mix(.95,YB-.9,i/14);rows.push(ring(y,hx(y),hz(y),1.7,A+.05*sm(.6,1,i/14),.5*sm(YB-.9,YB-1.6,y)))}
 for(const[o,y]of[[0,YB-.5],[.05,YB-.36],[.3,YB-.3],[.34,YB-.1],[.34,YB+.3]])rows.push(ring(y,hx(y)+o,hz(y)+o,1.8,.5));
 loft(rows,shell);

 // The lid is too milky to see through: it is solid, with the tint of what lies right under it painted in.
 const lid=mat({color:'#dbe6f0',emissive:'#8fa6b8',emissiveIntensity:.14,vertexColors:true,roughness:.4,side:THREE.DoubleSide,bumpMap:TEX.grain(),bumpScale:.12});
 const milky=e=>{const p=e.geometry.attributes.position,q=e.geometry.attributes.color;for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),inn=sm(.6,3,Math.min(LX-Math.abs(x),LZ-Math.abs(z))),pink=inn*sm(0,3.5,z)*sm(-7,-2,x)*.2,k=.93-inn*(.13+.16*Math.abs(noise(x*3+9,z*3)));q.setXYZW(i,k,k*(1-pink),k*(1-pink*.75),1)}return e};
 // ---------- lid: rolled rim, stepped-down centre ----------
 const rl=[];for(const[i,y,a]of[[.16,YB-.02,.5],[.03,YB,.62],[0,YB+.08,.62],[0,T-.36,.5],[.05,T-.18,.6],[.18,T-.05,.66],[.36,T,.62],[1.15,T,.5],[1.32,T-.04,.62],[1.42,T-.2,.66],[1.55,T-.25,.55],[2.4,T-.25,.5],[4.5,T-.25,.5],[6.6,T-.25,.5],[LZ-.35,T-.25,.5]])rl.push(ring(y,LX-i,LZ-i,Math.max(.25,2.1-i*.75),a+.31,0,.8));
 milky(loft(rl,lid));milky(loft([[0,1,2,3,4].map(i=>[mix(-1,1,i/4)*(LX-LZ+.4),T-.25,-.36,.83,.8]),[0,1,2,3,4].map(i=>[mix(-1,1,i/4)*(LX-LZ+.4),T-.25,.36,.83,.8])],lid,false));
 const LT=T-.25;

 // ---------- blue latches ----------
 for(const s of[-1,1])b.group([0,0,0],[0,s<0?0:180,0],()=>{const x=-LX;
  const prof=[[x+1.75,T+.02],[x+1.75,T+.16],[x+.5,T+.2],[x+.12,T+.14],[x-.14,T-.1],[x-.2,T-.5],[x-.2,T-1.5],[x-.3,T-1.8],[x-.32,T-1.92],[x-.2,T-1.94],[x-.08,T-1.75],[x-.06,T-.5],[x+.02,T-.16],[x+.2,T+.04]];
  b.extrude(prof,6.4,[0,0,0],blue,null,{bevel:.035});
  for(let i=0;i<11;i++)b.rbox(.5,.1,.3,.04,[x+1.32,T+.2,-2.75+i*.55],blue,null,1);          // grip teeth
  b.bar([x+.72,T+.17,-3.1],[x+.72,T+.17,3.1],.085,blue,{seg:8});                               // hinge roll
  for(const z of[-3.02,3.02])b.rbox(.1,1.5,.2,.04,[x-.22,T-.85,z],blue,null,1);
  b.rbox(.07,.07,5.2,.03,[x-.22,T-1.35,0],blue,null,1);
  for(const z of[-2.2,2.2])b.rbox(.4,.5,.7,.08,[x+.12,T-1.45,z],white)});

 // ---------- three empty filament spools: two flat, one propped on the edge of another ----------
 const spool=(x,y,z,lean,turn,wound,slots,tag)=>b.group([x,y,z],[0,0,lean],()=>b.group(null,[0,turn,0],()=>{const R=3.85,arc=(q,n,a0,a1)=>Array.from({length:n},(_,i)=>{const a=mix(a0,a1,i/(n-1));return new THREE.Vector2(C(a)*q,S(a)*q)}),full=(q,n)=>arc(q,n+1,0,PI*2).slice(0,n),disc=new THREE.Shape(full(R,64));disc.isShape=true;const hole=new THREE.Path(full(1.08,28).reverse());disc.holes.push(hole);
  for(let i=0;i<slots;i++){const a=i/slots*PI*2,q=slots>4?.3:.22,p=new THREE.Path([...arc(3.3,7,a+q,a-q),...arc(2.6,7,a-q,a+q)]);disc.holes.push(p)}
  for(const y0 of[.07,2.13]){b.extrude(disc,.13,[0,y0,0],black,[90,0,0],{bevel:.03,seg:1})}
  b.cyl(1.95,2.02,[0,1.1,0],black,null,{open:true,seg:48});b.cyl(1.08,2.2,[0,1.1,0],black,null,{open:true,seg:36});for(let i=0;i<6;i++){const a=i*PI/3;b.box(.9,1.95,.07,[C(a)*1.5,1.1,S(a)*1.5],black,[0,-i*60,0])}
  if(wound)b.lathe(Array.from({length:53},(_,i)=>[2.45+.07*Math.abs(S(i/4*PI)),.22+i/52*1.78]),[0,0,0],black,null,32);if(tag)uv(b.plane(1.5,.75,[0,2.235,2.5],print,[-90,0,8]),512,640,256,128)}));
 spool(7.2,LT,-3.95,0,20,true,6);spool(7.5,LT,3.95,0,50,true,3);{const a=22*PI/180;spool(-1.45+3.88*C(a),LT+.12+3.88*S(a),1.1,22,-62,false,3,true)}

 // ---------- black lead with a plug, lying on the lid ----------
 b.tube([[4.6,LT+.36,-2.7],[2.6,LT+.34,-1.6],[.6,LT+.15,-1.1],[-1.6,LT+.12,-2],[-3.6,LT+.12,-4.2],[-2.6,LT+.12,-5.8],[-.6,LT+.12,-5.2],[0,LT+.2,-3.6]],.11,black,{seg:60,sides:8});
 b.rbox(1.15,.42,.62,.1,[0,LT+.26,-3.2],black,[0,70,0]);b.box(.45,.18,.4,[-.25,LT+.26,-2.5],M.metal(),[0,70,0]);

 // ---------- freezer bag contents ----------
 const r=rng(12),coil=[];for(let i=0;i<=130;i++){const a=i/130*PI*2*10.5,q=1+.12*S(a*.37+1)+r(-.04,.04);coil.push([-4.9+C(a)*(1.9+.75*S(a*.31))*q,LT+.3+1.2*(i/130)+.18*S(a*1.7),3.1+S(a)*(1.9+.7*S(a*.31+.5))*q])}
 b.tube(coil,.155,black,{seg:360,sides:6});b.tube([coil[130],[-6.8,LT+.9,.2],[-8.4,LT+.25,-.6],[-9,LT+.22,-1.1]],.13,black,{sides:8});{const t=[];for(let i=0;i<=70;i++){const a=i/70*PI*2*4.5;t.push([-5.3+C(a)*(2.5+.5*S(a*.43)),LT+.28+.5*(i/70)+.12*S(a*2.3),2.6+S(a)*(3+.4*S(a*.6))])}b.tube(t,.2,black,{seg:170,sides:6})}
 b.rbox(1.5,.8,2.1,.2,[-4.5,LT+.55,3.2],black,[0,25,0]);b.rbox(1,.4,.6,.1,[-9.1,LT+.25,-1.2],black,[0,40,0]);
 b.group([-6.6,LT+1.62,2.4],[0,-42,0],()=>{b.group(null,[0,0,9],()=>{b.rbox(.95,.5,3.4,.16,[0,0,.5],white);uv(b.plane(3.2,.82,[0,.265,.5],print,[-90,0,90]),512,512,256,96);b.rbox(.8,.36,1.5,.14,[0,-.05,-2.2],white);b.ring(.42,.07,[0,0,-1.35],black,[0,0,0]);
   b.tube([[-.3,0,-1.5],[-1.1,.05,-.6],[-1.2,0,1.2],[-.4,0,2.1]],.11,white,{sides:8});b.tube([[-.2,.1,-1.5],[-.85,.1,-.3],[-.9,.1,1],[-.2,.1,2]],.11,white,{sides:8})})});
 // white lead out of the bag, over the far side and back up
 b.tube([[-4.6,LT+1.5,4.2],[-2.2,LT+1.9,5.4],[-.4,LT+1.3,7],[.1,T-.1,8.25],[.35,T-2.2,8.42],[.7,T-6.2,8.3],[1.6,T-7.4,8.3],[2.5,T-6.4,8.3],[2.6,T-2,8.42],[2.5,T-.1,8.3],[2.4,LT+.5,7.5],[3,LT+.36,6.4],[3.4,LT+.34,5.8]],.1,white,{seg:130,sides:8});
 b.rbox(.42,1.2,.34,.12,[.28,T-1.7,8.42],white,[0,0,3]);

 // ---------- freezer bag ----------
 const nu=76,nv=66,SL=11.6,fr=[];const ys=u=>mix(T-1.62,T-.62,u)+.16*S(u*PI*2.2)*u,zs=u=>mix(-3.2,d/2+.42,u),xs=u=>-LX-.36+.1*S(u*5);
 const hump=(x,z)=>1.95*Math.exp(-(((x+5.1)/2.9)**4)-(((z-3)/2.9)**4))+.35*Math.exp(-(((x+6.8)/1.5)**2)-(((z-2.2)/1.2)**2));
 for(let j=0;j<=nv;j++){const v=j/nv,row=[];for(let i=0;i<=nu;i++){const u=i/nu,y0=ys(u),cb=T+.2-y0,s=v*SL,q=.25,over=s-cb,e=(over+Math.sqrt(over*over+q))/2;
   const x=xs(u)+e,z=mix(zs(u),mix(.2,7.6,u),sm(0,1,v)**1.1),fan=Math.atan2(z-3,x+5.1);
   const n=1-Math.abs(noise(fan*26+40,Math.hypot(z-3,x+5)*3+9))*3.2,n2=1-Math.abs(noise(x*9+z*5,z*13-x*4))*3,on=sm(.2,1.6,over),ed=Math.min(1,Math.min(u,1-u)*9,(1-v)*7);
   const y=y0+(s-e)+.03+on*(Math.max(0,hump(x,z))*(.25+.75*ed)+.10*Math.max(n,-.4)+.07*n2-sm(.5,2,over)*.1)-sm(LZ,LZ+1,z)*.15;
   const edge=Math.exp(-((Math.min(u,1-u)/.012)**2))+Math.exp(-(((1-v)/.014)**2)),streak=sm(.55,.95,n)*.75*(.4+.6*sm(-.1,.25,noise(x*14+7,z*14)))+sm(.7,1,n2)*.5*sm(0,.3,noise(z*12,x*12+50));
   const dk=on*sm(.35,-.5,n)*sm(-.15,.2,noise(x*11+90,z*11))*(1-cl(streak*3));
   row.push([x,Math.max(y,e>1.6?LT+.07:-9),z,cl(.12+.2*on+.5*edge+streak*(.3+.7*on)+.28*dk+.05*(1-on)),mix(mix(.6,.15,on)-.1*dk,1.2,cl(streak*2.4+edge))])}fr.push(row)}
 loft(fr,film,false);
 const at=(u,v)=>{const i=cl(u)*nu,j=cl(v)*nv,i0=Math.min(nu-1,i|0),j0=Math.min(nv-1,j|0),s=i-i0,t=j-j0;return[0,1,2].map(k=>mix(mix(fr[j0][i0][k],fr[j0][i0+1][k],s),mix(fr[j0+1][i0][k],fr[j0+1][i0+1][k],s),t))};
 for(const[u0,v0,u1,v1,W,bow]of[[.22,.22,.66,.40,.016,.03],[.62,.36,.93,.62,.012,-.02],[.42,.19,.84,.27,.014,.01],[.66,.16,.95,.2,.013,0],[.82,.12,.97,.13,.02,0],[.28,.17,.42,.19,.012,0],[.1,.28,.2,.56,.014,.02],[.08,.62,.3,.86,.007,.03],[.5,.9,.78,.95,.006,.01],[.70,.42,.84,.74,.014,.02],[.4,.46,.46,.6,.006,.01],[.9,.3,.96,.5,.007,0],[.05,.2,.09,.34,.008,.01],[.33,.72,.5,.78,.006,-.02]])
  loft([-1,-.35,.35,1].map(q=>Array.from({length:23},(_,i)=>{const t=i/22,k=S(t*PI),n=noise(t*90+u0*200,v0*200),u=mix(u0,u1,t)+q*.3*W*(.8+n*1.2)*k,v=mix(v0,v1,t)+bow*k+q*.42*W*k,p=at(u,v);return[p[0]-.02,p[1]+.035,p[2],Math.abs(q)===1?0:.9*k*cl(.75+noise(t*160+v0*90,u0*99)*1.6),1.5]})),film,false); // soft-edged glints
 const strip=(k0,k1,o)=>b.surface((u,v)=>[xs(u)-.05-o*S(v*PI),ys(u)+mix(k0,k1,v)-.1,zs(u)],zip,60,6);
 strip(-.2,.66,.05);strip(-.02,.1,.1);strip(.34,.46,.1);b.rbox(.12,.86,.12,.04,[xs(1)-.06,ys(1)+.12,zs(1)],zip);
 const out=new THREE.Group();b.g.scale.setScalar(size);out.add(b.g);return out}
