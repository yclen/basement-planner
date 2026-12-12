// Floor pile beside the printer table: open shipping box with kraft paper spilling out over two black filament
// spools, a white bowl, a printed paper plate and a blue star collar.
// The table stands on the +z side of this pile, so (as in the photos) the box's printed face looks to -z, into the room.
import {noise,pixelTex,toCreasedNormals} from '../kit.js';
export default function(kit,{w,h,d}){
 const {builder,M,mat,TEX,THREE,drawTex,rng}=kit,b=builder(),rad=Math.PI/180;
 // ---------- materials ----------
 const speck=rng(31),cardMap=pixelTex(256,256,(x,y)=>{const q=.93+.05*noise(x,y)+.035*noise(x*.4,y*6)+speck(-.035,.035);return[198*q,151*q,104*q]},{inches:9,color:true});
 const card=mat({map:cardMap,roughness:.93,bumpMap:TEX.flute(),bumpScale:.35});
 const edge=mat({map:(()=>{const t=drawTex(64,16,(c,W,H)=>{c.fillStyle='#5f4026';c.fillRect(0,0,W,H);c.strokeStyle='#c39a6c';c.lineWidth=3;c.beginPath();for(let x=0;x<=W;x++)c.lineTo(x,H/2+Math.sin(x/W*Math.PI*4)*5);c.stroke();c.fillStyle='#c9a071';c.fillRect(0,0,W,3);c.fillRect(0,H-3,W,3)});t.wrapS=THREE.RepeatWrapping;return t})(),roughness:.95});
 // fine creases pressed into the paper: a normal map worked out from crease heights in inches (12" tile)
 const creases=(()=>{const n=1024,q=n/12,a=new Float32Array(n*n),r=rng(77);
  for(let i=0;i<330;i++){const t=r(0,Math.PI),c=Math.cos(t),s=Math.sin(t),cx=r(0,n),cy=r(0,n),big=i<70,l=(big?r(1,2.6):r(.3,1.1))*q,wa=(big?r(.35,.9):r(.1,.4))*q,wb=(big?r(.35,.9):r(.1,.4))*q,h=(big?r(.03,.085):r(.008,.032))*(r()>.35?1:-1),R=Math.ceil(Math.hypot(l,Math.max(wa,wb)));
   for(let y=-R;y<=R;y++)for(let x=-R;x<=R;x++){const g=Math.abs(x*c+y*s)/l;if(g>=1)continue;const d=y*c-x*s,w0=(d>0?wa:wb)*(1-.6*g),e=Math.sqrt(d*d+2)/w0;if(e<1)a[(((cy|0)+y+n)%n)*n+((cx|0)+x+n)%n]+=h*(1-e)*(1-g*g)}}
  const o=new Uint8Array(n*n*4);for(let y=0,k=0;y<n;y++)for(let x=0;x<n;x++,k+=4){const u=(a[y*n+(x+1)%n]-a[y*n+(x+n-1)%n])*q/2,v=(a[((y+1)%n)*n+x]-a[((y+n-1)%n)*n+x])*q/2,l=Math.hypot(u,v,1);o[k]=127.5-127.5*u/l;o[k+1]=127.5-127.5*v/l;o[k+2]=127.5+127.5/l;o[k+3]=255}
  const m=new THREE.DataTexture(o,n,n);m.wrapS=m.wrapT=THREE.RepeatWrapping;m.magFilter=THREE.LinearFilter;m.minFilter=THREE.LinearMipmapLinearFilter;m.generateMipmaps=true;m.anisotropy=8;m.repeat.set(1/12,1/12);m.needsUpdate=true;return m})();
 const kraft=mat({map:pixelTex(256,256,(x,y)=>{const q=.94+.05*noise(x*.7,y*.7)+.04*noise(x*9,y*1.2)+speck(-.03,.03);return[190*q,146*q,97*q]},{inches:6,color:true}),roughness:.86,side:THREE.DoubleSide,normalMap:creases});
 const white=mat({color:'#f1f2ef',roughness:.42,side:THREE.DoubleSide});
 const black=mat({color:'#131416',roughness:.42,side:THREE.DoubleSide,bumpMap:TEX.grain(),bumpScale:.12});
 const turns=drawTex(8,512,(c,W,HH)=>{for(let y=0;y<HH;y++){const q=Math.abs(Math.sin(y/HH*Math.PI*30));c.fillStyle=`rgb(${q*255},${q*255},${q*255})`;c.fillRect(0,y,W,1)}});
 const fil=mat({color:'#17181b',map:turns,roughness:.3,bumpMap:turns,bumpScale:1.5});
 const blue=mat({color:'#07309a',roughness:.24,clearcoat:.6,clearcoatRoughness:.15});
 const tape=mat({color:'#c9a273',roughness:.22,transparent:true,opacity:.5,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2});
 const bars=(c,x,y,W,hh,r,col)=>{c.fillStyle=col;for(let q=x;q<x+W;){const l=r(hh*.25,hh*.9);c.fillRect(q,y+r(0,hh*.2),Math.min(l,x+W-q),hh*r(.6,1));q+=l+hh*.22}};

 // ---------- cardboard box ----------
 const X0=-14.75,X1=-6.3,Z0=-3.5,Z1=7.55,H=7,T=.17,F=4.15,cx=(X0+X1)/2,cz=(Z0+Z1)/2,bw=X1-X0,bd=Z1-Z0;
 b.box(bw,H,T,[cx,H/2,Z0+T/2],card);b.box(bw,H,T,[cx,H/2,Z1-T/2],card);
 b.box(T,H,bd-T*2,[X0+T/2,H/2,cz],card);b.box(T,H,bd-T*2,[X1-T/2,H/2,cz],card);
 b.box(bw-T*2,T,bd-T*2,[cx,T/2+.02,cz],card);
 // the two bottom flaps meeting inside, with their seam
 b.box(bw/2-.2,.14,bd-.5,[cx-bw/4+.06,.28,cz],card,[0,0,.8]);b.box(bw/2-.2,.14,bd-.5,[cx+bw/4-.06,.28,cz],card,[0,0,-.8]);
 // flap: hinged at the rim, slightly bowed, narrower at its free edge, with the corrugation showing on the cut edges
 const flap=(at,yaw,tilt,len,bow,cut=.14)=>b.group(at,[0,yaw,0],()=>b.group([0,0,0],[tilt,0,0],()=>{
  const n=10,L=len/2,side=(s,off)=>(u,v)=>{const y=v*F,k=L-.05-cut*Math.min(1,y/.5)-.05*v,x=(u*2-1)*k;return[s*x,y,off+bow*Math.sin(v*1.7)*(1-.35*(u*2-1)**2)]};
  const tx=[len,F],f=side(1,T/2),k=side(-1,-T/2);b.surface(f,card,8,6,{inches:tx});b.surface(k,card,8,6,{inches:tx});
  const strip=(p,q,rep)=>{const e=b.surface((u,v)=>{const A=p(u),B=q(u);return A.map((a,i)=>a+(B[i]-a)*v)},edge,14,1);const uv=e.geometry.attributes.uv;for(let i=0;i<uv.count;i++)uv.setX(i,uv.getX(i)*rep)};
  strip(u=>f(u,1),u=>k(1-u,1),len*1.8);strip(u=>f(1,1-u),u=>k(0,1-u),F*1.1);strip(u=>f(0,u),u=>k(1,u),F*1.1);
  b.add(new THREE.CylinderGeometry(T*.56,T*.56,len-.1,10),card,[0,0,0],[0,0,90])}));
 flap([cx,H,Z0+T/2],180,-25,bw,.1);          // over the printed face, leaning in
 flap([cx,H,Z1-T/2],0,1,bw,.05,.03);              // table side, standing
 flap([X0+T/2,H,cz],-90,1,bd,.05,.03);            // far side, standing
 flap([X1-T/2,H,cz],90,-152,bd-.5,.15);     // folded down inside, under the paper
 // raw edges at the four rim corners and the glued joint
 b.box(1.3,H-.1,.05,[X0+.75,H/2,Z1-T-.03],card);
 // brown tape left along the bottom seam and up the faces
 b.plane(2,2.3,[cx,1.15,Z0-.012],tape,[0,180,0]);b.plane(2,2.6,[cx,1.3,Z1+.012],tape);
 // black printed panel on the face (neutral artwork) and the curved strokes beside it
 const print=M.decal(drawTex(768,640,(c,W,HH)=>{const r=rng(8);c.clearRect(0,0,W,HH);
  c.strokeStyle='#1d1c1d';c.lineCap='round';c.lineWidth=17;c.beginPath();c.moveTo(60,352);c.quadraticCurveTo(105,398,190,392);c.stroke();
  c.lineWidth=15;c.beginPath();c.moveTo(566,330);c.bezierCurveTo(660,290,700,220,672,178);c.quadraticCurveTo(640,160,588,192);c.stroke();
  c.fillStyle='#17171b';c.fillRect(184,96,394,544);c.fillStyle='rgba(255,220,180,.05)';for(let i=0;i<500;i++)c.fillRect(r(184,578),r(96,640),r(1,9),1);
  c.textAlign='center';c.font='700 54px sans-serif';c.fillStyle='#d9c3a3';c.fillText('free delivery',381,178,320);c.font='600 24px sans-serif';c.fillText('when you order online',381,212,290);
  c.fillStyle='#e6cfae';c.beginPath();c.arc(381,336,62,0,7);c.fill();c.fillStyle='#17171b';c.beginPath();c.moveTo(361,300);c.lineTo(416,336);c.lineTo(361,372);c.fill();
  c.font='700 48px sans-serif';c.fillStyle='#d9c3a3';c.fillText('video streaming',381,486,330);c.font='600 24px sans-serif';c.fillText('movies, shows and music',381,522,290);c.font='500 18px sans-serif';c.fillText('see details on the website',381,552,230)}),.75);
 b.plane(6.2,5.17,[cx+.1,2.6,Z0-.03],print,[0,180,0]);
 // shipping label on the side under the paper: barcode up the edge, a dark printed blotch, small type
 const ship=M.picture(drawTex(640,768,(c,W,HH)=>{const r=rng(15);c.fillStyle='#d9d9d6';c.fillRect(0,0,W,HH);c.fillStyle='#1c1c1e';
  for(let y=30;y<HH-30;){const k=r(3,13);c.fillRect(W-92,y,62,k);y+=k+r(3,10)}for(let i=0;i<24;i++)c.fillRect(W-120,40+i*29,9,r(9,20));
  c.beginPath();for(let i=0;i<40;i++){const a=i/40*6.283,q=92+26*Math.sin(a*3+1)+r(-9,9);c.lineTo(330+Math.cos(a)*q*1.25,300+Math.sin(a)*q)}c.fill();
  c.strokeStyle='#d9d9d6';c.lineWidth=9;c.beginPath();c.moveTo(300,245);c.lineTo(345,300);c.lineTo(392,262);c.moveTo(345,300);c.lineTo(338,372);c.stroke();
  bars(c,250,480,190,44,r,'#55565a');for(let i=0;i<7;i++)bars(c,44,560+i*26,r(250,430),13,r,'#6c6d70');for(let i=0;i<9;i++)bars(c,40,60+i*22,r(120,330),11,r,'#77787b')}),.5);
 b.plane(4.6,5.6,[X1+.02,3.05,Z0+2.45],ship,[0,90,0]);
 b.box(.5,.05,.1,[X1-.2,H-.35,Z0-.04],black,[0,0,14]); // torn scrap of black tape at the corner

 // ---------- bowl ----------
 const B=[-1.65,-3.8];
 b.group([B[0],.02,B[1]],[-2,0,1],()=>{
  b.lathe([[0,.2],[1.75,.2],[1.95,.24],[2.05,.36],[2.16,.78],[2.19,.82],[2.3,.83],[2.33,.87],[2.46,1.3],[2.49,1.34],[2.6,1.35],[2.63,1.39],[2.74,1.74],[2.8,1.81],[2.9,1.85],[3.1,1.87],[3.3,1.86]],null,white,null,56);
  b.lathe([[0,.1],[1.66,.1],[1.74,0],[1.9,0],[2.06,.12],[2.24,.6],[2.4,.75],[2.58,1.25],[2.85,1.7]],null,white,null,48);
  // ribbed outer lip
  b.surface((u,v)=>{const a=u*Math.PI*2,q=v*Math.PI*.95,k=Math.sin(Math.min(1,v*1.6)*Math.PI/2)*.008*Math.sin(a*60),r=v<.4?3.3+.3*Math.sin(v/.4*Math.PI/2):3.6-.75*((v-.4)/.6)**1.3,y=v<.4?1.86-.13*(1-Math.cos(v/.4*Math.PI/2)):1.73-.2*((v-.4)/.6);return[Math.sin(a)*(r+k),y-k*.8*(v>.35),Math.cos(a)*(r+k)]},white,300,7);
 });

 // ---------- printed paper plate ----------
 const P=[7.12,-3.5],R=5.02;
 const plateTex=drawTex(1536,1536,(c,W)=>{const r=rng(4),C=W/2,k=C/R;c.fillStyle='#f4f3ec';c.fillRect(0,0,W,W);c.translate(C,C);
  c.fillStyle='#fbfbfa';c.beginPath();c.arc(0,0,C,0,7);c.arc(0,0,3.72*k,0,7,true);c.fill();
  const N=18;for(let i=0;i<N;i++){c.save();c.rotate(i/N*6.2832);
   // pale grey-blue honeycomb between the sprigs
   c.strokeStyle='#b3bdd0';c.lineWidth=.13*k;c.lineJoin='round';c.beginPath();c.moveTo(-.78*k,4.78*k);c.lineTo(-.72*k,4.36*k);c.lineTo(0,4.1*k);c.lineTo(.72*k,4.36*k);c.stroke();c.beginPath();c.moveTo(0,4.1*k);c.lineTo(0,3.78*k);c.stroke();
   const leaf=(x,y,a,l,q)=>{c.save();c.translate(x*k,y*k);c.rotate(a);c.beginPath();c.ellipse(0,-l*k/2,q*k,l*k/2,0,0,7);c.fill();c.restore()};
   c.fillStyle='#0c1438';leaf(0,4.94,0,.58,.14);leaf(-.13,4.9,-1,.42,.1);leaf(.13,4.9,1,.42,.1);leaf(-.47,4.72,-.25,.3,.07);leaf(.47,4.72,.25,.3,.07);c.rotate(Math.PI/N);leaf(0,4.17,0,.34,.08);leaf(-.1,4.17,-.85,.34,.07);leaf(.1,4.17,.85,.34,.07);c.restore()}
  c.strokeStyle='#d9d5b9';c.lineWidth=.07*k;c.beginPath();c.arc(0,0,3.68*k,0,7);c.stroke();
  c.fillStyle='#8f949c';c.beginPath();c.roundRect(-.25*k+1.3*k,2.6*k,.5*k,.42*k,20);c.fill();c.strokeStyle='#eceae2';c.lineWidth=6;c.beginPath();c.arc(1.3*k,2.82*k,.12*k,0,5);c.stroke();
  c.fillStyle='#b9ac8c';for(let i=0;i<26;i++){const a=r(0,6.3),q=r(0,3.4)*k;c.globalAlpha=r(.2,.7);c.beginPath();c.arc(Math.cos(a)*q,Math.sin(a)*q,r(1,4),0,7);c.fill()}});
 const plate=mat({map:plateTex,roughness:.5}),under=white;
 const prof=[[0,.1],[1.2,.09],[2.4,.09],[3.3,.1],[3.6,.12],[3.72,.2],[3.86,.36],[4.02,.5],[4.2,.57],[4.5,.62],[4.75,.65],[4.9,.64],[4.98,.6],[5.02,.53],[4.97,.49]];
 b.group([P[0],.07,P[1]],[0,212,0],()=>{const f=(u,v)=>{const q=v*(prof.length-1),i=Math.min(prof.length-2,q|0),t=q-i,a=u*Math.PI*2,A=prof[i],Z=prof[i+1],r=A[0]+(Z[0]-A[0])*t,s=Math.max(0,(r-3.7)/1.3);return[Math.sin(a)*r*(1+.004*s*Math.sin(a*2)),A[1]+(Z[1]-A[1])*t+s*(.05*Math.sin(a*2+.6)+.035*Math.sin(a*3)+.012*Math.sin(a*60)),Math.cos(a)*r]};
  for(const[m,o]of[[plate,0],[under,-.03]]){const e=b.surface((u,v)=>{const p=f(u,v);p[1]+=o;return p},m,120,28),p=e.geometry.attributes.position,uv=e.geometry.attributes.uv;for(let i=0;i<p.count;i++)uv.setXY(i,.5+p.getX(i)/R/2*.998,.5+p.getZ(i)/R/2*.998);const n=e.geometry.attributes.normal;if((n.getY(181*14+9)<0)===(m===plate)){const x=e.geometry.index.array;for(let i=0;i<x.length;i+=3)[x[i],x[i+1]]=[x[i+1],x[i]];e.geometry.computeVertexNormals()}}});

 // ---------- filament spools ----------
 const SR=3.94,SH=2.65;
 const sticker=M.picture(drawTex(512,320,(c,W,HH)=>{const r=rng(23);c.fillStyle='#efeee9';c.fillRect(0,0,W,HH);c.fillStyle='#4b4a48';for(let i=0;i<19;i++)for(let j=0;j<19;j++)if(r()>.5)c.fillRect(36+i*9,96+j*9,9,9);for(const[x,y]of[[36,96],[153,96],[36,213]]){c.fillStyle='#4b4a48';c.fillRect(x,y,54,54);c.fillStyle='#efeee9';c.fillRect(x+9,y+9,36,36);c.fillStyle='#4b4a48';c.fillRect(x+18,y+18,18,18)}
  bars(c,36,30,380,34,r,'#2d2d2f');for(let i=0;i<6;i++)bars(c,236,104+i*29,r(130,230),14,r,'#77757a')}),.4);
 const torus=(R,r,y,n,m=black)=>b.add(new THREE.TorusGeometry(R,r,8,n),m,[0,y,0],[90,0,0]);
 const spool=(at,rot,wind,seed)=>b.group(at,rot,()=>{const r=rng(seed);
  for(const y of[.09,SH-.09]){const s=new THREE.Shape;s.isShape=true;for(let i=0;i<72;i++){const a=i/72*Math.PI*2;i?s.lineTo(Math.cos(a)*(SR-.06),Math.sin(a)*(SR-.06)):s.moveTo(SR-.06,0)}s.closePath();const hole=(x,yy,q)=>{const o=new THREE.Path;o.absarc(x,yy,q,0,Math.PI*2,true);s.holes.push(o)};hole(0,0,1.06);
   for(let i=0;i<6;i++){const a0=i*Math.PI/3+.14,a1=a0+Math.PI/3-.28,o=new THREE.Path;o.absarc(0,0,1.95,a0+.05,a1-.05,false);o.absarc(0,0,1.45,a1-.12,a0+.12,true);o.closePath();s.holes.push(o)}
   for(let i=0;i<4;i++)hole(Math.cos(i*1.571+.4)*3.62,Math.sin(i*1.571+.4)*3.62,.075);
   b.extrude(s,.17,[0,y,0],black,[90,0,0],{bevel:.025,seg:y>1?14:8});torus(SR-.08,.085,y,72);if(y>1)torus(1.14,.07,y+.07,32)}
  b.cyl(1.07,SH-.2,[0,SH/2,0],black,null,{open:true,seg:40});b.lathe([[1,.1],[1,SH-.1]],null,black,null,40);b.cyl(2.02,SH-.3,[0,SH/2,0],black,null,{open:true,seg:48});
  // wound filament, one bump per turn
  b.lathe([[wind-.02,.17],[wind,.6],[wind+.03,1.3],[wind-.01,2.1],[wind-.03,SH-.17]],null,fil,null,64);
  b.tube([[wind,.9,0],[wind*.8,1.1,wind*.66],[0,1.5,wind+.14],[-wind*.8,1.9,wind*.75],[-wind-.3,2.2,0]],.035,fil,{seg:40,sides:6})});
 const SA=[.3,2.6],SB=[11.15,4.5];
 spool([SA[0],.02,SA[1]],[0,20,0],2.12,3);spool([SB[0],.02,SB[1]],[0,-35,0],3.3,9);
 b.plane(2.3,1.35,[SA[0]-1.45,SH+.035,SA[1]-2.63],sticker,[-90,0,29]);
 b.plane(1.9,1.2,[SB[0]+2.9,SH+.035,SB[1]+.5],sticker,[-90,0,82]);

 // ---------- blue star collar ----------
 b.group([1.9,0,-6.75],[0,14,0],()=>{const s=new THREE.Shape,n=96;s.isShape=true;for(let i=0;i<n;i++){const a=i/n*Math.PI*2,q=1.13+.13*Math.tanh(2.2*Math.cos(a*6));i?s.lineTo(Math.cos(a)*q,Math.sin(a)*q):s.moveTo(Math.cos(a)*q,Math.sin(a)*q)}s.closePath();const o=new THREE.Path;o.absarc(0,0,.6,0,Math.PI*2,true);s.holes.push(o);
  b.extrude(s,1.25,[0,.66,0],blue,[90,0,0],{bevel:.12,seg:30});b.cyl(.86,.3,[0,1.36,0],blue,null,{r2:.8,open:true});torus(.71,.09,1.5,32,blue);
  b.lathe([[.6,.02],[.6,1.5]],null,black,null,30);b.lathe([[.62,1.5],[.58,1.4],[.6,.1],[0,.1]],null,black,null,30);for(let i=0;i<6;i++)b.add(new THREE.TorusGeometry(.59,.025,5,28),black,[0,.5+i*.17,0],[90,0,0])});

// ---------- crumpled kraft paper: big flat facets from hand-placed folds, then finer creases pressed into them ----------
 const inC=(x,z,c,r)=>Math.hypot(x-c[0],z-c[1])<r;
 const rest=(x,z)=>{let y=.05;if(inC(x,z,SA,4.05)||inC(x,z,SB,4.05))y=SH+.06;if(inC(x,z,B,3.75))y=Math.max(y,2);if(x>X1-.4&&x<X1+.15)y=H+.06;return y};
 const sheet=(rows,[nu,nv],[L,Wd],seed,[coarse,fine,amp],lift)=>{const r=rng(seed),R=rows.length-1,C=rows[0].length-1,cl=(x,a,z)=>Math.max(a,Math.min(z,x));
  // straight folds between the placed points; the mesh below has an edge on every one of them
  const base=(u,v)=>{const X=cl(u,0,1)*R,Y=cl(v,0,1)*C,i=Math.min(R-1,X|0),j=Math.min(C-1,Y|0),a=X-i,c=Y-j,p=rows[i][j],q=rows[i+1][j],s=rows[i][j+1],t=rows[i+1][j+1];
   return[0,1,2].map(k=>(i+j)&1?(a>c?p[k]+(q[k]-p[k])*a+(t[k]-q[k])*c:p[k]+(s[k]-p[k])*c+(t[k]-s[k])*a):(a+c<1?p[k]+(q[k]-p[k])*a+(s[k]-p[k])*c:t[k]+(s[k]-t[k])*(1-a)+(q[k]-t[k])*(1-c)))};
  // each crease: a tent along a short line; steeper on one side, fading out at both ends
  const cre=[];for(let i=0;i<coarse+fine;i++){const big=i<coarse,a=r(0,Math.PI);cre.push({x:r(0,L),y:r(0,Wd),c:Math.cos(a),s:Math.sin(a),l:big?r(1.5,4):r(.5,1.6),p:big?r(.5,1.5):r(.2,.55),q:big?r(.5,1.5):r(.2,.55),h:(big?r(.12,.36):r(.04,.1))*(r()>.4?1:-1)*amp})}
  const dent=(u,v)=>{const x=u*L,y=v*Wd;let h=0;for(const k of cre){const dx=x-k.x,dy=y-k.y,t=Math.abs(dx*k.c+dy*k.s)/k.l;if(t>=1)continue;const d=dy*k.c-dx*k.s,w0=(d>0?k.p:k.q)*(1-t*.6),e=Math.sqrt(d*d+.006)/w0;if(e<1)h+=k.h*(1-e)*(1-t*t)}return h};
  const wob=(v,k)=>.16*noise(v*Wd*9+k*71,k*37)+.07*noise(v*Wd*40,k*91+5);
  const e0=b.surface((u0,v0)=>{const u=cl(u0+(1-2*u0)*Math.abs(wob(v0,u0<.5?1:2))*(Math.abs(u0-.5)*2)**6*.12,0,1),v=v0,e=.004,p=base(u,v),a=base(u+e,v),a0=base(u-e,v),c=base(u,v+e),c0=base(u,v-e),U=a.map((q,k)=>q-a0[k]),W=c.map((q,k)=>q-c0[k]);
   const n=[W[1]*U[2]-W[2]*U[1],W[2]*U[0]-W[0]*U[2],W[0]*U[1]-W[1]*U[0]],l=Math.hypot(...n)||1,h=dent(u0,v0)+(v0<.04||v0>.96?.05*noise(u0*L*30,seed*9):0);let[X,Y,Z]=p.map((q,k)=>q+n[k]/l*h);
   if(X<X1-.2){X=Math.max(X0+.3,X);Z=cl(Z,Z0+.3+Math.max(0,Y-H)*.65,Z1-.5)}
   Z=Math.min(8.2,Z);if(lift)Y=Math.max(Y,rest(X,Z)+.02);return[X,Y,Z]},kraft,nu,nv,{inches:[L,Wd],exact:true}),ix=e0.geometry.index.array,su=nu/R,sv=nv/C;
  for(let y=0,k=0;y<nv;y++)for(let x=0;x<nu;x++,k+=6)if(!((x/su|0)+((nv-1-y)/sv|0)&1)){const p=ix[k],q=ix[k+1],s=ix[k+4],t=ix[k+2];ix.set([p,q,s,p,s,t],k)}
  e0.geometry=toCreasedNormals(e0.geometry,.42)};
 // rows run from inside the box to the far end; each goes from the room-side edge, over the ridge, to the table-side edge
 sheet([
  [[-12.5,2.2,-1.4],[-12.8,3.6,.8],[-12.9,3,2.9],[-12.8,4,4.8],[-12.4,2.4,6.4]],
  [[-11.2,5.4,-1.7],[-11.9,8,.2],[-11.5,7.1,2.2],[-11.7,9.1,4.2],[-11.4,6.4,5.9]],
  [[-8.9,6.6,-1.9],[-9.4,7.7,.5],[-8.5,10,2.9],[-9,8.6,4.5],[-9.2,6,5]],
  [[-6.15,7.3,-2.8],[-6.4,8.7,-.5],[-5.9,9,2.2],[-5.9,7.7,4.4],[-6.1,7.2,5.2]],
  [[-4,4.2,-1.2],[-3.9,6.6,.5],[-3.2,6.9,2.5],[-3.4,6.3,5.2],[-3.3,4.2,5.9]],
  [[-1.5,2.95,.75],[-1.7,5.4,1.5],[-.5,4.2,3.1],[-.7,5.7,6],[-.8,3.3,6.6]],
  [[1.2,3.2,.7],[.9,2.9,2.2],[1.8,4,4],[1.8,5.1,6.5],[1.8,2.9,7.2]],
  [[3.5,4.3,.9],[3.1,3.3,2.7],[3.8,4.4,4.4],[4.1,4.6,6.6],[4,2.8,7.4]],
  [[5.5,1.5,1.5],[5.7,2.6,3.2],[6.1,1.6,4.9],[6.3,2.9,6.6],[5.9,1.2,7.5]]],[128,64],[23,11],3,[40,40,1],true);
 // the part still standing in the box, leaning on the table-side flap
 sheet([
  [[-12.9,2,2.2],[-13.2,5,3.4],[-12.6,8.6,4.2]],
  [[-12.2,3,3.6],[-12.6,7,5.3],[-11.8,9.8,5.2]],
  [[-11,3,5],[-10.8,7.6,6.7],[-10.4,10.3,6.1]],
  [[-9.6,3,3.4],[-9.5,7,4.3],[-9.2,10.5,5.5]],
  [[-8.3,3.4,5.2],[-8.2,8,6.6],[-7.9,10.6,6.7]],
  [[-7.2,4.5,3.8],[-7.3,7.5,5.2],[-6.8,10,5.7]],
  [[-6.5,5.5,4.8],[-6.3,7.6,6.3],[-5.6,9.1,6.5]]],[72,24],[11,8],11,[14,12,.9],false);
 return b.g}
