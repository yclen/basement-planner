// Torn-open wholesale carton with a chimney starter lying on an upturned kettle lid, and a half-empty charcoal bag.
export default function(kit){
const{builder,M,mat,drawTex,THREE,rng,noise,TEX}=kit,b=builder(),PI=Math.PI;
const clamp=(x,a=0,c=1)=>Math.min(c,Math.max(a,x)),smooth=(a,c,x)=>{x=clamp((x-a)/(c-a));return x*x*(3-2*x)},mix=(a,c,t)=>a+(c-a)*t;
const lineDist=(s,t,[x1,y1,x2,y2])=>{const dx=x2-x1,dy=y2-y1,k=clamp(((s-x1)*dx+(t-y1)*dy)/(dx*dx+dy*dy));return Math.hypot(s-x1-dx*k,t-y1-dy*k)};

// ---------- cardboard textures (canvas px per inch = P; the canvas covers s -1..sw-1, t 0..th) ----------
const P=72;
function kraft(sw,th,creases,paint,seed,tone=[146,113,76]){return drawTex(sw*P,th*P,(c,W,H)=>{
 c.fillStyle=`rgb(${tone})`;c.fillRect(0,0,W,H);c.save();c.translate(P,H);c.scale(P,-P);
 const r=rng(seed);paint&&paint(c);c.lineCap='round';
 // folds: a soft dark valley, with worn fibre showing only where the fold was rubbed
 creases.forEach((k,z)=>{const[x1,y1,x2,y2]=k,n=60,at=q=>{const j=Math.sin(q*PI)*noise(q*46+z*29,seed*17+z*7)*.75+noise(q*190,z*31+seed)*.015;return[mix(x1,x2,q)+j*(y2-y1)/8,mix(y1,y2,q)+j]};
  for(let i=0;i<n;i++){const p=at(i/n),e=at((i+1)/n),w=clamp(noise(i*5.3+z*71,seed*11)*.9+.45),end=Math.min(1,Math.sin((i+.5)/n*PI)*2.2),kk=k[4]>.095?1:.75;
   for(const[lw,col,o,al]of[[.5,'70,44,20',-.2,.1],[.22,'70,44,20',-.1,.13],[.2,'214,178,128',.07,.2*w],[.045,'226,194,146',0,.12+.5*w*w]]){c.strokeStyle=`rgba(${col},${al*end*kk})`;c.lineCap='butt';c.lineWidth=lw;c.beginPath();c.moveTo(p[0],p[1]+o);c.lineTo(e[0],e[1]+o);c.stroke()}}});
 c.lineCap='round';
 for(let i=0;i<46;i++){const x=r(-1,sw),y=r(0,th),a=r(0,6.3),l=r(.15,1.3);c.strokeStyle=r()<.5?'rgba(232,203,160,.35)':'rgba(96,64,36,.2)';c.lineWidth=r(.012,.035);c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l);c.stroke()}
 c.restore();const d=c.getImageData(0,0,W,H),a=d.data,q=rng(seed+9);
 for(let y=0,n=0;y<H;y++)for(let x=0;x<W;x++,n+=4){const fl=Math.sin(x/P*2*PI/.31)*.006,k=1+fl+.12*noise(x*.22+seed*13,y*.16)+.07*noise(x*.7,y*.5+seed*31)+.035*noise(x*2,y*.7)+q(-.028,.028);a[n]*=k;a[n+1]*=k*.995;a[n+2]*=k*.985}
 c.putImageData(d,0,0)})}
const cardMat=map=>mat({map,roughness:1,envMapIntensity:.8,bumpMap:TEX.grain(),bumpScale:.2});

// ---------- bent sheet of board: grid in (s,t), pos(s,t) is its outer face ----------
function sheet({us,vs,map=(u,v)=>[u,v],pos,thick=.17,keep,snap,uv,uvIn,out,inn,edge}){
 const nu=us.length-1,nv=vs.length-1,id=(i,j)=>j*(nu+1)+i,st=[],k=[];
 for(const v of vs)for(const u of us)st.push(map(u,v));
 for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const A=st[id(i,j)],C=st[id(i+1,j+1)];k.push(!keep||keep((A[0]+C[0])/2,(A[1]+C[1])/2))}
 if(snap){const has=new Uint8Array(st.length);for(let j=0;j<nv;j++)for(let i=0;i<nu;i++)for(const q of[id(i,j),id(i+1,j),id(i,j+1),id(i+1,j+1)])has[q]|=k[j*nu+i]?1:2;st.forEach((p,i)=>{if(has[i]===3)st[i]=snap(...p)})}
 const O=[],I=[],Nn=[],e=.04;
 for(const[s,t]of st){const a=pos(s-e,t),c=pos(s+e,t),d=pos(s,t-e),f=pos(s,t+e),p=pos(s,t);
  const n=new THREE.Vector3(c[0]-a[0],c[1]-a[1],c[2]-a[2]).cross(new THREE.Vector3(f[0]-d[0],f[1]-d[1],f[2]-d[2])).normalize();
  O.push(p);Nn.push([n.x,n.y,n.z]);I.push([p[0]-n.x*thick,p[1]-n.y*thick,p[2]-n.z*thick])}
 const mk=(P,sgn,U)=>{const g=new THREE.BufferGeometry(),ix=[];g.setAttribute('position',new THREE.Float32BufferAttribute(P.flat(),3));g.setAttribute('normal',new THREE.Float32BufferAttribute(Nn.flat().map(x=>x*sgn),3));g.setAttribute('uv',new THREE.Float32BufferAttribute(st.map(q=>U(...q)).flat(),2));
  for(let j=0;j<nv;j++)for(let i=0;i<nu;i++)if(k[j*nu+i]){const a=id(i,j),c=id(i+1,j),d=id(i,j+1),f=id(i+1,j+1);sgn>0?ix.push(a,c,f,a,f,d):ix.push(a,f,c,a,d,f)}g.setIndex(ix);return g};
 b.add(mk(O,1,uv),out);b.add(mk(I,-1,uvIn||uv),inn);
 const pp=[],nn=[],uu=[],on=(i,j)=>i>=0&&j>=0&&i<nu&&j<nv&&k[j*nu+i];
 const wall=(a,c)=>{const A=O[a],C=O[c],D=I[c],E=I[a],x=new THREE.Vector3(C[0]-A[0],C[1]-A[1],C[2]-A[2]).cross(new THREE.Vector3(Nn[a][0],Nn[a][1],Nn[a][2])).normalize();
  const ua=(st[a][0]+st[a][1])*1.1,uc=ua+Math.hypot(C[0]-A[0],C[1]-A[1],C[2]-A[2])*1.1;
  for(const[q,w]of[[A,[ua,1]],[E,[ua,0]],[D,[uc,0]],[A,[ua,1]],[D,[uc,0]],[C,[uc,1]]]){pp.push(...q);nn.push(x.x,x.y,x.z);uu.push(...w)}};
 for(let j=0;j<nv;j++)for(let i=0;i<nu;i++)if(on(i,j)){if(!on(i,j-1))wall(id(i,j),id(i+1,j));if(!on(i+1,j))wall(id(i+1,j),id(i+1,j+1));if(!on(i,j+1))wall(id(i+1,j+1),id(i,j+1));if(!on(i-1,j))wall(id(i,j+1),id(i,j))}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pp,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(nn,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uu,2));b.add(g,edge)}
const lin=(n,a=0,c=1)=>Array.from({length:n+1},(_,i)=>a+(c-a)*i/n);

// ---------- printed logo, drawn from shapes ----------
const NAVY='#0c1530',RED='#820709';
function logo(c){
 c.lineJoin='round';c.lineCap='butt';c.strokeStyle=NAVY;c.lineWidth=.17;
 // frame, open where the small word sits
 const F=(x1,y1,x2,y2,x3,y3,x4,y4,r)=>{c.beginPath();c.moveTo(9.3,y4+(y3-y4)*.47-.08);c.lineTo(x4+r,y4+.08);c.quadraticCurveTo(x4,y4,x4,y4-r);c.lineTo(x1,y1+r);c.quadraticCurveTo(x1,y1,x1+r,y1+.05);c.lineTo(x2-r,y2-.06);c.quadraticCurveTo(x2,y2,x2,y2+r);c.lineTo(x3,y3-r);c.quadraticCurveTo(x3,y3,x3-r,y3-.16);c.lineTo(13.75,y3-.72);c.stroke()};
 F(2.5,3.55,15.0,5.0,15.0,9.5,2.5,6.9,.45);
 // letters: unit = cap height, slanted and climbing to the right
 c.save();c.translate(3.35,4.15);c.transform(1,Math.tan(8.6*PI/180),.16,1,0,0);c.scale(2.38,2.38);
 c.fillStyle=c.strokeStyle=NAVY;
 const poly=p=>{c.beginPath();p.forEach(q=>c.lineTo(...q));c.closePath();c.fill()};
 // B
 c.beginPath();c.moveTo(0,0);c.lineTo(.5,0);c.bezierCurveTo(1.0,0,1.0,.5,.7,.54);c.bezierCurveTo(.93,.62,.9,1,.5,1);c.lineTo(0,1);c.closePath();
 c.moveTo(.28,.2);c.lineTo(.28,.42);c.lineTo(.47,.42);c.bezierCurveTo(.66,.42,.66,.2,.47,.2);c.closePath();
 c.moveTo(.28,.61);c.lineTo(.28,.81);c.lineTo(.45,.81);c.bezierCurveTo(.6,.81,.6,.61,.45,.61);c.closePath();c.fill('evenodd');
 // i with its red dot
 poly([[1.0,0],[1.28,0],[1.28,.7],[1.0,.7]]);c.fillStyle=RED;c.beginPath();c.arc(1.14,.93,.165,0,7);c.fill();c.fillStyle=NAVY;
 // N
 poly([[1.42,0],[1.69,0],[1.69,.55],[2.08,0],[2.35,0],[2.35,1],[2.08,1],[2.08,.45],[1.69,1],[1.42,1]]);
 // G and O
 c.lineWidth=.27;c.beginPath();c.ellipse(2.94,.5,.385,.385,0,.75,2*PI-.02,false);c.stroke();poly([[2.95,.36],[3.46,.36],[3.46,.6],[2.95,.6]]);
 c.beginPath();c.ellipse(4.06,.5,.4,.385,0,0,7);c.stroke();c.restore();
 // red blade under the word
 c.fillStyle=RED;c.beginPath();c.moveTo(3.1,3.88);c.quadraticCurveTo(8.8,4.25,14.1,6.2);c.lineTo(14.15,5.35);c.quadraticCurveTo(8.8,3.95,3.1,3.74);c.fill();
 // WHOLESALE, thin stroked capitals
 c.save();c.translate(9.55,7.95);c.transform(1,Math.tan(10.5*PI/180),.2,1,0,0);c.scale(.5,.5);c.strokeStyle=NAVY;c.lineWidth=.15;c.lineJoin='miter';
 const L={W:[[[0,1],[.22,0],[.45,.85],[.68,0],[.9,1]]],H:[[[0,0],[0,1]],[[.6,0],[.6,1]],[[0,.5],[.6,.5]]],L:[[[0,1],[0,.05],[.45,.05]]],E:[[[.48,.95],[0,.95],[0,.05],[.48,.05]],[[0,.5],[.42,.5]]],A:[[[0,0],[.37,1],[.74,0]],[[.14,.33],[.6,.33]]]};let x=0;
 for(const ch of'WHOLESALE'){c.beginPath();if(ch==='O')c.ellipse(.42,.5,.4,.46,0,0,7);else if(ch==='S'){c.moveTo(.48,.8);c.bezierCurveTo(.3,1.1,-.1,.85,.1,.62);c.bezierCurveTo(.25,.48,.55,.5,.48,.2);c.bezierCurveTo(.4,-.1,.05,0,0,.2)}else for(const s of L[ch])s.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.stroke();c.translate({W:1.12,H:.84,O:1.04,L:.64,E:.7,S:.72,A:.92}[ch],0)}
 c.restore()}

const crF=[[-.2,9.7,17.4,9.75,.1,.3],[3.2,10.2,7.1,14.2,.09,.5],[7,14.1,10.2,11.4,.05,.5],[-.3,7.9,3.6,5.6,.1,.6],[3.6,5.6,8.2,2.9,.05,.6],[11.2,2.1,17.2,4.6,.09,.6],[1,12.6,4.3,10.6,.05,.4],[-.2,11.2,2.4,13.3,.05,.4],[14.2,9.9,17.6,13.6,.05,.5],[8,10.6,12.5,10.2,.04,.3]],
 crL=[[-.2,9,12.6,8.6,.12,.3],[7.6,9.2,11.2,13.2,.05,.4],[8.5,3,12.6,6.2,.05,.5],[0,13,3.4,9.4,.06,.5]];
const texF=kraft(20,16,crF,c=>{logo(c);c.fillStyle='rgba(112,74,40,.5)';c.beginPath();c.moveTo(8.1,0);c.lineTo(10.2,0);c.lineTo(10.4,2.8);c.lineTo(8.5,2.95);c.fill();c.fillStyle='rgba(120,80,45,.13)';c.fillRect(-1,0,20,1.1)},3);
const texL=kraft(15,16,crL,c=>{c.strokeStyle='#2b3760';c.lineWidth=.07;c.strokeRect(3.6,11.5,3.1,1.05);c.globalAlpha=.75;c.fillStyle='#2b3760';c.fillRect(4.1,11.66,2.1,.72);c.globalAlpha=1;c.fillStyle='rgba(214,180,136,.55)';for(let i=0;i<27;i++)c.fillRect(4.16+i*.074,11.74,.02+.012*(i%3),.56);
 c.fillStyle='rgba(112,62,42,.5)';c.beginPath();c.moveTo(5,0);c.lineTo(6.9,0);c.lineTo(6.8,2.7);c.lineTo(5.05,2.8);c.fill();c.strokeStyle='rgba(90,58,32,.5)';c.lineWidth=.05;c.beginPath();c.roundRect(3.35,6.0,3.7,1.02,.5);c.stroke()},21,[145,114,80]);
const texG=kraft(19,16.5,[[-.5,9.6,18,9.8],[3,10,5.2,16],[12.5,16,16,10.4],[6,2,11,6.5]],null,40,[138,106,70]);
// wear is in the maps; sheen from the environment is kept low so the print stays dense
const mF=cardMat(texF),mL=cardMat(texL),mG=cardMat(texG);
const flute=drawTex(128,32,(c,W,H)=>{c.fillStyle='#6a4c2e';c.fillRect(0,0,W,H);c.strokeStyle='#a98457';c.lineWidth=5;c.beginPath();for(let x=0;x<=W;x+=2)c.lineTo(x,H/2+Math.sin(x/W*2*PI*4)*10);c.stroke();c.fillStyle='#a98457';c.fillRect(0,0,W,5);c.fillRect(0,H-5,W,5)});flute.wrapS=THREE.RepeatWrapping;
const mE=mat({map:flute,roughness:.95,side:THREE.DoubleSide}),uvG=(s,t)=>[(s+1)/19,t/16.5];
const groove=(list,s,t)=>list.reduce((a,k)=>{const q=lineDist(s,t,k)/k[5];return q>3?a:a-k[4]*Math.exp(-q*q)},0);
const edgeWob=(x,k,a=.09)=>noise(x*11+k*37,k*53)*a;

// front: sprung away from the torn left corner, flap standing and splayed
const FL=[-8.3,7.8],FR=[8.6,5.9];
const posF=(s,t)=>{const q=s/17,bow=Math.sin(clamp(q)*PI)*.35,tc=9.7,up=Math.max(0,t-tc);
 const o=bow+.38*Math.sin(clamp(t/tc)*PI)*(.4+.6*(1-q))+up*mix(-.03,.2,smooth(.2,1,q))-.012*up*up*(1-q)+groove(crF,s,t)+noise(s*5,t*5+40)*.1*smooth(0,2,t);
 return[mix(FL[0],FR[0],q)+.08*o,t-(up*up*.004),mix(FL[1],FR[1],q)+o]};
sheet({us:lin(40),vs:lin(44),map:(u,v)=>{const s0=v*15,top=14.75+edgeWob(u*17,1,.12)-.35*smooth(.12,0,u)+.35*smooth(.7,1,u);const t=v*top;
  const L=noise(s0*9,31)*.16+noise(s0*41,77)*.12*smooth(10,7,t)+(t>9.7?.25+.02*(t-9.7):0)-.35*smooth(9.6,8.6,t)*smooth(6.4,7.4,t)*0,R=17+(t>9.7?(t-9.7)*.13:0)-.9*smooth(13.6,15,t)*0;return[mix(L,R,u),t]},
 pos:posF,uv:(s,t)=>[(s+1)/20,t/16],uvIn:uvG,out:mF,inn:mG,edge:mE});

// left: hand slot, leaning outward, flap short of the corner and ripped beside it
const lean=(s,t)=>{const q=clamp(s/12.4),a=.3+.7*q,tc=8.9;return a*(t<tc?t/tc*1.75+.25*Math.sin(t/tc*PI):1.75-(t-tc)*.14)};
const posL=(s,t)=>[-8.5-lean(s,t)-groove(crL,s,t)*1-noise(s*6+9,t*5)*.1*smooth(0,2,t)-.25*Math.sin(clamp(s/12.4)*PI)*smooth(0,5,t),t,-7+s];
const slot=[3.75,6.65,6.5,.42];// s range, centre t, radius
const sd=(s,t)=>{const x=clamp(s,slot[0],slot[1]);return[x,Math.hypot(s-x,t-slot[2])]};
sheet({us:lin(46),vs:lin(50),map:(u,v)=>{const top=14.9+edgeWob(u*12,5,.12)-.5*smooth(.1,0,u),t=v*top;
  const tear=smooth(7,7.5,t)*.55+smooth(8,8.8,t)*.75,rag=noise(t*37,9)*.28*smooth(6.6,7.1,t)*smooth(9.3,8.8,t);return[mix(0,12.4-tear+rag+edgeWob(t,6,.1),u),t]},
 pos:posL,keep:(s,t)=>sd(s,t)[1]>slot[3],snap:(s,t)=>{const[x,q]=sd(s,t),k=slot[3]/(q||1);return[x+(s-x)*k,slot[2]+(t-slot[2])*k]},uv:(s,t)=>[(s+1)/15,t/16],uvIn:uvG,out:mL,inn:mG,edge:mE});

// back: flap rolls inward toward the left corner
sheet({us:lin(32),vs:lin(32),map:(u,v)=>{const top=16.1+edgeWob(u*17,8,.2)-1.2*smooth(.8,1,u)-.3*smooth(.08,0,u),t=v*top;return[mix(0,17+lean(0,t),u),t]},
 pos:(s,t)=>{const up=Math.max(0,t-9.8),q=s/17;return[8.5-s,t-up*up*.006*(1+q),-7-.15*Math.sin(clamp(t/9.8)*PI)+up*(.03+.13*smooth(.45,1,q))+.28*Math.sin(s*.75+1)*smooth(0,5,up)+noise(s*5+70,t*5)*.1*smooth(0,2,t)]},uv:uvG,out:mG,inn:mG,edge:mE});

// right: flap cut to a point, a wedge of daylight between it and the front flap
sheet({us:lin(26),vs:lin(32),map:(u,v)=>{const top=14.3+1.6*smooth(0,.9,u)+edgeWob(u*13,12,.12),t=v*top;return[mix(Math.max(0,t-9.6)*.27,12.95,u),t]},
 pos:(s,t)=>{const up=Math.max(0,t-9.7),q=s/12.95;return[mix(8.55,8.5,q)+.15*Math.sin(clamp(t/9.7)*PI)+up*.17*(1-q*.8)+noise(s*5+20,t*5+90)*.09*smooth(0,2,t),t,5.85-s*.992]},uv:uvG,out:mG,inn:mG,edge:mE});

// floor of the box: two bottom flaps, one lifting where the corner tore
const floor=(poly,y,lift)=>{const[A,B2,C,D]=poly;sheet({us:lin(16),vs:lin(12),thick:.14,map:(u,v)=>[u*17,v*8],pos:(s,t)=>{const u=s/17,v=t/8;return[mix(mix(A[0],B2[0],u),mix(D[0],C[0],u),v),y+lift(u,v),mix(mix(A[1],B2[1],u),mix(D[1],C[1],u),v)]},uv:uvG,out:mG,inn:mG,edge:mE})};
floor([[-8.3,7.8],[8.5,5.9],[8.4,-.3],[-8.3,.3]],.32,(u,v)=>.35*Math.pow(1-u,6)*v);
floor([[-8.4,.9],[8.4,.9],[8.4,-6.9],[-8.4,-6.9]],.16,()=>0);
// ragged paper left on the torn corner
const torn=M.paper('#e2dfd8'),rT=rng(8);
for(let i=0;i<9;i++){const t=6.5+i*.3,s=12.3-smooth(7,8.8,t)*1.2,p=posL(s,t),l=rT(.14,.34),a=rT(-.5,.9),w=rT(.15,.3);b.surface((u,v)=>[p[0]+.05+u*l*.5*a,p[1]+(v-.5)*w*2*(1-u*.7)-u*l*.35,p[2]+u*l*(.7+.3*Math.sin(v*5+i))],torn,4,3)}

// ---------- kettle lid, dome up, tipped toward the torn corner ----------
const enamel=mat({color:'#0c0d0f',roughness:.16,clearcoat:.7,clearcoatRoughness:.1,roughnessMap:TEX.smudge()}),red=mat({color:'#6d0a12',roughness:.3,clearcoat:.5}),galv=M.metal('#ced1d4',.36),wire=galv,panM=M.metal('#a9adb1',.62),soot=mat({color:'#1a1918',roughness:.92,side:THREE.DoubleSide});
b.group([1.85,3.15,-.45],[13,0,-3],()=>{
 b.lathe([[6.42,-.35],[6.5,-.3],[6.5,.1],[6.4,.75],[6.15,1.7],[5.65,2.8],[4.9,3.75],[3.9,4.55],[2.7,5.1],[1.4,5.4],[.02,5.5]],[0,0,0],enamel,null,56);
 b.ring(6.5,.17,[0,-.3,0],red);b.ring(6.36,.1,[0,-.55,0],enamel);
 b.lathe([[.02,-2.4],[2.6,-2.32],[4.4,-1.9],[5.5,-1.2],[5.9,-.4]],[0,0,0],soot,null,40);
 // ash pan lying on the dome, with its pressed ring, rolled lip and hollow tube stub
 b.group([-.7,5.72,1.0],[-6,0,2],()=>{b.lathe([[.02,.1],[1.2,.1],[1.4,.17],[2.3,.17],[2.5,.08],[3.0,.14],[3.75,.5],[3.86,.52],[3.88,.43],[3.75,.38],[3.0,.04],[2.5,-.02],[.02,0]].reverse(),[0,0,0],panM,null,56);b.cyl(.09,.12,[0,.16,0],galv,null,{seg:12});
  b.group([0,.1,0],[0,-58,0],()=>{b.lathe([[.27,0],[.27,1.75],[.31,1.78],[.36,1.72],[.36,0]].reverse(),[2.75,.42,0],panM,[0,0,-82],20);b.cyl(.28,.04,[3.9,.58,0],soot,[0,0,-82],{seg:20});b.rbox(.7,.1,1,.04,[2.8,.1,0],panM)})});
 // vent boss near the pan
 const va=[3.95,4.35,1.6];b.group(va,[22,0,-42],()=>{b.lathe([[.62,-.1],[.6,.02],[.44,.1],[.4,.34],[.32,.36],[.3,-.1]],[0,0,0],enamel,null,24);b.cyl(.3,.03,[0,.06,0],soot,null,{seg:20})});
 // riveted handle tab near the rim
 b.group([4.15,1.95,4.15],[0,45,0],()=>{b.group([0,0,0],[-62,0,0],()=>{b.rbox(1.15,.62,.07,.05,[0,0,.04],galv);b.rbox(.5,.95,.07,.05,[.2,.1,.1],galv,[0,0,18]);for(const x of[-.38,.38])b.ball(.09,[x,0,.1],wire,[1,1,.6])})});
});

// ---------- charcoal bag, slumped along the left wall ----------
const bagTex=drawTex(1536,1024,(c,W,H)=>{const X=u=>u*W,Y=v=>(1-v)*H;c.fillStyle='#e9e6df';c.fillRect(0,0,W,H);
 c.fillStyle='#0a1230';c.beginPath();c.moveTo(0,H);c.lineTo(0,Y(.42));for(let i=0;i<=40;i++)c.lineTo(X(i/40),Y(.41+.045*Math.sin(i/40*PI*8)));c.lineTo(W,H);c.fill();
 c.strokeStyle='#47578a';c.lineWidth=5;c.beginPath();for(let i=0;i<=40;i++)c.lineTo(X(i/40),Y(.435+.045*Math.sin(i/40*PI*8)));c.stroke();
 const oval=(u,v,rx,ry,rot,word)=>{c.save();c.translate(X(u),Y(v));c.rotate(rot);for(const[k,f]of[[1.14,'#101c48'],[1.06,'#f1eee8'],[1,'#85060f']]){c.fillStyle=f;c.beginPath();c.ellipse(0,0,rx*k,ry*k,0,0,7);c.fill()}
  c.transform(1,-.06,-.16,1,0,0);c.font=`italic 900 ${ry*1.15}px Georgia`;c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';c.lineWidth=ry*.16;c.strokeStyle='#22060a';c.strokeText(word,ry*.04,ry*.1,rx*1.66);c.fillStyle='#f6f2ea';c.fillText(word,0,ry*.04,rx*1.66);c.restore()};
 for(const u of[0,.25,.5,.75,1]){const big=u===.25||u===.75;oval(u,.62,big?178:160,big?92:66,big?-.1:-1.3,'Ember');oval(u,.335,big?150:84,big?66:44,-.1,'Lump');
  c.save();c.translate(X(u),0);c.textAlign='center';c.fillStyle='#b9c4dc';c.font='800 30px Arial';c.fillText('HARDWOOD',0,Y(.235),190);c.fillText('CHARCOAL',0,Y(.2),190);c.fillStyle='#8391b5';for(let i=0;i<5;i++)c.fillRect(-70-((i*37)%16),Y(.165-i*.018),140+((i*53)%40),5);c.restore()}
 c.fillStyle='#d9d3c4';for(let k=0;k<4;k++)c.fillRect(X(k*.25+.03),Y(.06),150,26);
 const r=rng(5);c.globalAlpha=.16;for(let i=0;i<160;i++){c.strokeStyle=r()<.5?'#000':'#fff';c.lineWidth=r(1,4);const x=r(0,W),y=r(0,H);c.beginPath();c.moveTo(x,y);c.lineTo(x+r(-60,60),y+r(-70,70));c.stroke()}});
bagTex.wrapS=THREE.RepeatWrapping;// crumpled film: sharp-edged folds running several ways (whole turns in u so the seam closes)
const tri=x=>Math.abs(x-Math.floor(x)-.5)*4-1;
const crump=(u,v)=>{const w=noise(u*256,v*90)*.55,z=noise(u*256+90,v*120+50)*.5;return .34*tri(3*u+2.3*v+w)+.27*tri(-5*u+3.1*v+z+.3)+.2*tri(8*u+4.7*v+w*1.6)+.14*tri(-11*u+8.3*v+z*2)+.2*noise(u*512,v*200)};
const bagBump=kit.pixelTex?kit.pixelTex(512,512,(x,y)=>{const u=x/512,v=1-y/512;return clamp(.5+.2*tri(9*u+6*v+noise(u*256,v*256)*1.2)+.15*tri(-14*u+11*v+noise(u*256+70,v*256)*1.5)+.12*tri(21*u+17*v+noise(u*512,v*256)*1.4))},{inches:1}):null;
const bagM=mat({map:bagTex,...(bagBump?{bumpMap:bagBump,bumpScale:3.6}:{}),envMapIntensity:.85,roughness:.46,side:THREE.DoubleSide});
const bagX=y=>-7.0-.95*smooth(0,9,y)+.1*smooth(9,15,y);
const bagP=(u,v)=>{const a=2*PI*u,y=.3+v*14.3,p=.5,sn=Math.sin(a),cs=Math.cos(a),pinch=mix(1,.16,Math.pow(v,2.2)),f=1-.25*Math.pow(1-v,8);
 const un=((u%1)+1)%1,cr=crump(un,v)*mix(.55,1,smooth(.1,.5,v));// tiles around u
 const tx=(1.25+cr*.62*(.6+v*.5))*pinch*f,tz=4.75*f-Math.abs(cr)*.75;return[bagX(y)-Math.sign(sn)*Math.pow(Math.abs(sn),p)*tx,y+.5*noise(un*256,30)*v-.35*v*Math.max(0,-cs),-1.1-Math.sign(cs)*Math.pow(Math.abs(cs),.62)*tz]};
b.surface(bagP,bagM,116,64);
// kraft tear strip folded over the top, printed, its front end pulled loose
const strip=drawTex(1024,384,(c,W,H)=>{c.fillStyle='#bd8c4c';c.fillRect(0,0,W,H);c.fillStyle='#e6dcc8';c.fillRect(0,0,W,52);c.fillStyle=c.strokeStyle='#5e3216';c.textAlign='center';
 for(const x of[170,500,830]){c.font='800 30px Arial';c.fillText('PULL FROM END',x,250);c.fillText('ON FRONT OF BAG',x,286);c.lineWidth=4;c.strokeRect(x-105,120,90,58);c.beginPath();c.moveTo(x-15,130);c.bezierCurveTo(x+25,105,x+60,125,x+100,122);c.moveTo(x-15,150);c.bezierCurveTo(x+10,185,x+40,190,x+100,182);for(let i=0;i<3;i++){c.moveTo(x-8+i*14,132);c.quadraticCurveTo(x+8+i*14,146,x-6+i*14,162)}c.stroke()}
 c.globalAlpha=.8;for(let j=0;j<7;j++)for(let i=0;i<9;i++)c.fillRect(W-96+i*10,70+j*22,7,12);c.globalAlpha=.12;c.fillStyle='#6b3d1c';for(let i=0;i<40;i++)c.fillRect((i*211)%W,0,3,H)});
const stripM=mat({map:strip,roughness:.85,side:THREE.DoubleSide});
// u runs back to front, v from the hidden left edge, over the fold, down the right side
b.surface((u,v)=>{const tn=smooth(.8,1,u),jag=u>.97?noise(v*210,5)*.5:0,z=-6+u*(10.2-.9*v)+jag,x0=bagX(14)-.75+.5*smooth(.5,1,u),arch=Math.sin(u*PI);
 return[x0+v*(2.0+.7*Math.sin(u*4.4)+1.3*tn)+.12*Math.sin(v*9),15.0+.35*Math.sin(u*5+.4)+v*(1.5+.45*arch)-.9*v*v*(.5+tn)-.4*tn+noise(u*260,v*50+20)*.2,z+v*tn*.9]},stripM,44,14);
// silver inner liner poking out below the strip
b.surface((u,v)=>[bagX(12)+.9+.55*Math.sin(v*4+u*3)+noise(u*260,v*120)*.5+.3*tri(u*2.3+v*1.1)+.2*tri(u*4.1-v*1.7),11.2+v*2.6+noise(u*99,7)*.4,-2.5+u*5.4+.3*Math.sin(v*6)],torn,40,22);

// ---------- chimney starter ----------
const R=3.4,LEN=11.6,NS=24;
const bodyTex=drawTex(1024,560,(c,W,H)=>{const px=W/(2*PI*R),Y=t=>H-t*H/LEN,X=a=>a/360*W;c.fillStyle='#d2d5d8';c.fillRect(0,0,W,H);const r=rng(12);
 c.globalAlpha=.05;for(let i=0;i<420;i++){c.fillStyle=r()<.5?'#fff':'#5d646b';c.fillRect(0,r(0,H),W,r(.4,1.2))}
 c.globalAlpha=1;c.filter='blur(14px)';
 // straw and faint blue tint, strongest near the top of the slotted end and fading unevenly
 for(let i=0;i<70;i++){const a=r(0,360),t=r(-.2,2.6)*r(.4,1),k=.25+.75*Math.pow(.5+.5*Math.cos(a*PI/180),2);c.globalAlpha=k*r(.12,.4)*(1-t/3.2);c.fillStyle=r()<.8?'#b98f52':'#7f86a0';c.beginPath();c.ellipse(X(a),Y(t),r(14,60),r(10,34),r(-.5,.5),0,7);c.fill()}
 // milky burnt-on bloom drifting up from the air holes: many faint overlapping licks, no hard outline
 for(const a0 of[70,250]){for(let i=0;i<54;i++){const q=r(),t=mix(3.9,8.9,r()),a=a0-38+q*62+9*Math.sin(t*2.1);c.filter=`blur(${r(3,9)}px)`;const dk=i%5===0;c.globalAlpha=dk?r(.08,.2):r(.25,.6);c.fillStyle=dk?'#80705a':'#f3e9d2';c.beginPath();c.ellipse(X(a),Y(t),r(6,26),r(12,46),r(.2,1.1),0,7);c.fill()}
  c.filter='none';c.globalAlpha=1;for(const[da,o]of[[0,0],[42,.4]])for(const t of[4.55,5.85,7.15]){const x=X(a0+da),y=Y(t+o);c.fillStyle='#8a8f94';c.beginPath();c.arc(x,y,9,0,7);c.fill();c.fillStyle='#050505';c.beginPath();c.arc(x,y,7.6,0,7);c.fill()}}
 c.strokeStyle='rgba(60,64,70,.7)';c.lineWidth=2;c.beginPath();c.moveTo(X(200),0);c.lineTo(X(200),H);c.stroke();c.fillStyle='#4e5358';c.fillRect(X(62),Y(3.05),5,16)});
const bodyM=mat({map:bodyTex,roughness:.36,metalness:.88}),insideM=mat({color:'#777a7d',roughness:.5,metalness:.85,roughnessMap:TEX.smudge()}),grip=M.plastic('#42464c',.55);
b.group([.95,12.95,-1.05],[0,5,-1.2],()=>{b.group([-LEN/2,0,0],null,()=>{
 const us=[];for(let i=0;i<NS;i++)for(const f of[0,.14,.28,.5,.72,.86])us.push((i+f)*360/NS);us.push(360);
 sheet({us,vs:[0,.25,.55,1.2,1.85,2.3,4,6,8,10,LEN],thick:.06,pos:(a,t)=>{const q=a*PI/180;return[t,R*Math.cos(q),R*Math.sin(q)]},keep:(a,t)=>{const f=(a/360*NS)%1;return!(t>.55&&t<1.85&&f>.28&&f<.72)},uv:(a,t)=>[a/360,t/LEN],out:bodyM,inn:insideM,edge:galv});
 for(const t of[.03,LEN-.03])b.ring(R,.075,[t,0,0],galv,[0,90,0]);b.ring(R+.01,.04,[2.25,0,0],galv,[0,90,0]);
 // coiled cone grate and its two struts
 const co=[];for(let i=0;i<=150;i++){const q=i/150,a=q*2*PI*5,r=mix(3.2,.5,q);co.push([1.9+q*2.2,r*Math.cos(a),r*Math.sin(a)])}b.tube(co,.075,wire,{seg:200,sides:5});
 for(const a of[35,125]){const c=Math.cos(a*PI/180),s=Math.sin(a*PI/180);b.tube([[1.85,3.3*c,3.3*s],[4.15,.4*c,.4*s],[4.15,-.4*c,-.4*s],[1.85,-3.3*c,-3.3*s]],.075,wire,{seg:24,sides:6,tension:.1})}
 b.cyl(R-.08,.04,[LEN-.35,0,0],soot,[0,0,90],{seg:40});
 });
 // heat shield on top with folded edges
 const py=R+.16;b.box(8.9,.05,5.5,[1.25,py,0],galv);for(const z of[-2.75,2.75]){b.box(8.9,.3,.06,[1.25,py-.12,z],wire);b.box(8.9,.05,.3,[1.25,py-.27,z-Math.sign(z)*.14],galv)}
 for(const x of[-2,4.6])for(const z of[-.9,.9])b.box(.5,.2,.35,[x,py-.1,z],galv);
 // grip on two strap legs
 b.group([.75,py+.02,0],null,()=>{const top=3.62;
  const prof=q=>{const x=mix(-2.75,2.75,q),e=Math.pow(Math.abs(q-.5)*2,5);return[x,top-.55*e,.40+.10*Math.pow(Math.abs(q-.5)*2,3)]};
  b.surface((u,v)=>{const q=clamp((u-.06)/.88),[x,y,r]=prof(q),cap=u<.06?Math.sqrt(clamp(1-Math.pow(1-u/.06,2))):u>.94?Math.sqrt(clamp(1-Math.pow((u-.94)/.06,2))):1,ex=u<.06?-(1-u/.06)*.28:u>.94?(u-.94)/.06*.28:0,a=-v*2*PI,c=Math.cos(a),s=Math.sin(a);return[x+ex,y+(c>0?c*.34:c*(.36+(r-.4)*3))*cap,s*.47*cap]},grip,50,20);
  const strap=(p)=>{for(let i=1;i<p.length;i++)b.beam([p[i-1][0],p[i-1][1],0],[p[i][0],p[i][1],0],.07,.36,wire,.03)};
  strap([[-2.45,top-.6],[-4.1,.05],[-3.2,.05]]);strap([[2.45,top-.6],[3.5,.05],[2.4,.05]]);
  for(const x of[-3.5,2.8]){b.cyl(.15,.1,[x,.12,0],galv,null,{seg:6});b.cyl(.07,.2,[x,.16,0],wire,null,{seg:10})}
  // swinging wire bail leaning against the grip
  const B=[[3.75,.18,2.3],[3.3,.2,2.3],[-3.1,3.28,1.35],[-3.35,3.4,1.1],[-3.35,3.4,-1.1],[-3.1,3.28,-1.35],[3.3,.2,-2.3],[3.75,.18,-2.3]];b.pipe(B,.085,wire,.3,{sides:8});
  for(const z of[-2.3,2.3]){b.box(.55,.06,.5,[3.2,.04,z],galv);b.ring(.17,.06,[3.35,.18,z],wire,[0,0,0])}
 })});
return b.g}
