// Blue storage tote of cleaning things, with the red and black mop bucket standing at its left.
// The tote is centered on the origin, label facing +z. The duster leans out past the top right.
export default function(kit){
 const{builder,M,mat,THREE,drawTex,rng,noise,pixelTex}=kit,b=builder(),r=rng(2411),{sin,cos,PI,abs,hypot,min,max,sign,pow}=Math,DS=THREE.DoubleSide,S=(a,c,t)=>{t=min(1,max(0,(t-a)/(c-a)));return t*t*(3-2*t)};
 // ---- materials
 // solid('#color') marks a plastic; at the end they all become one vertex-colored material, so one draw call.
 const inks=new Map(),solid=c=>{const m=new THREE.MeshBasicMaterial();inks.set(m,new THREE.Color(c));return m};
 const blue=mat({color:'#0b2e44',roughness:.4,bumpMap:kit.TEX.grain(),bumpScale:.2,side:DS}),plastic=mat({color:'#ffffff',vertexColors:true,roughness:.43,bumpMap:kit.TEX.grain(),bumpScale:.2,side:DS}),
  white=solid('#e6e6e1'),amber=solid('#7d3208'),grey=solid('#5a5551'),sky=solid('#07508f'),navy=solid('#0d3f8a'),red=solid('#860204'),black=solid('#0c0e11'),yellow=solid('#e58c00'),core=solid('#a98757'),
  clear=mat({color:'#e2ebee',roughness:.1,transparent:true,opacity:.22,side:DS,depthWrite:false}),
  quilt=pixelTex(128,128,(x,y)=>{const u=x/128,v=y/128,a=abs(sin((u+v)*PI*2)),c=abs(sin((u-v)*PI*2));return .35+.5*pow(min(a,c),.45)+.1*noise(x*3,y*3)},{inches:1.1}),
  paper=mat({color:'#f3f1ec',roughness:.96,bumpMap:quilt,bumpScale:.7,side:DS}),tuft=drawTex(256,256,c=>{const q=rng(31);c.lineCap='round';for(let i=0;i<46;i++){const x=128+q(-34,34),e=x+(x-128)*q(.8,2.2)+q(-26,26),h=q(8,120),g=200+q(0,55)|0;c.strokeStyle=`rgb(${g},${g},${g})`;c.lineWidth=q(3,7);c.beginPath();c.moveTo(x,254);c.bezierCurveTo(x+q(-14,14),190,e+q(-40,40),h+60,min(250,max(6,e)),h);c.stroke()}c.fillStyle='#fff';c.fillRect(0,216,40,40)}),
  fluff=mat({color:'#ffffff',map:tuft,alphaTest:.4,vertexColors:true,roughness:.95,side:DS}),rag=mat({color:'#8d9399',roughness:.95,bumpMap:kit.TEX.weave(),bumpScale:1.6,side:DS});
 // ---- one sheet with every print on it
 const A=1024,reg={label:[0,0,420,420],scuff:[430,0,594,400],cedar:[0,430,500,170],amb:[0,610,300,300],wht:[310,610,300,300],tag:[620,610,70,90],end:[700,690,324,324]};
 const art=M.decal(drawTex(A,A,c=>{const at=(k,f)=>{const[x,y,w,h]=reg[k];c.save();c.beginPath();c.rect(x,y,w,h);c.clip();c.translate(x,y);f(w,h);c.restore()},rr=(x,y,w,h,q,f)=>{c.fillStyle=f;c.beginPath();c.roundRect(x,y,w,h,q);c.fill()},q=rng(9);
  at('label',()=>{rr(6,90,408,140,20,'#4a2768');rr(14,8,392,160,78,'#f4e9ee');rr(26,20,368,136,66,'#e3a3b4');rr(40,34,340,108,54,'#f0c9d2');c.fillStyle='#5a2148';c.font='italic 700 78px Georgia';c.textAlign='center';c.fillText('Sterilite',210,114);
   rr(6,190,408,222,22,'#e9eaec');c.fillStyle='#4a2768';c.fillRect(6,186,408,16);c.fillStyle='#8f97a3';for(let i=0;i<8;i++)c.fillRect(26,224+i*21,q(80,150),8);c.fillStyle='#5f6876';c.fillRect(26,224,60,22);c.fillStyle='#f8f8f8';c.fillRect(216,216,180,176);c.fillStyle='#15161a';for(let x=226;x<384;){const w=q(2,8);c.fillRect(x,224,w,140);x+=w+q(3,7)}for(let i=0;i<11;i++)c.fillRect(230+i*14,372,8,12)});
  at('scuff',(W,H)=>{for(let i=0;i<150;i++){const x=q(20,W-20),y=q(20,H-20),a=q(-.9,.5)-.6,l=q(4,q(10,60));c.strokeStyle=`rgba(190,212,226,${q(.05,.3)})`;c.lineWidth=q(.6,2.4);c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+cos(a)*l*.5+q(-4,4),y+sin(a)*l*.5+q(-4,4),x+cos(a)*l,y+sin(a)*l);c.stroke()}
   for(const[X,Y,R]of[[109,226,30],[262,150,17],[330,235,12]])for(let i=0;i<46;i++){const x=X+q(-.5,.5)*R+q(-.4,.4)*R,y=Y+q(-1,1)*R,l=R*q(.2,.9);c.strokeStyle=`rgba(196,216,228,${q(.04,.2)})`;c.lineWidth=q(1,5);c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+q(-3,3),y+l*.5,x-l*.35,y+l);c.stroke()}});
  at('cedar',(W,H)=>{c.fillStyle='#e8ecee';c.font='italic 800 108px Arial';c.textAlign='center';c.fillText('O·Cedar',W/2,118);c.fillStyle='#b9bfc4';c.fillRect(70,142,360,6)});
  at('amb',(W,H)=>{rr(0,0,W,H,10,'#b8501c');rr(0,0,W,74,10,'#f3ead9');c.fillStyle='#f6e3c0';c.beginPath();c.ellipse(150,160,110,52,-.12,0,7);c.fill();c.fillStyle='#8c2d10';c.font='italic 800 50px Georgia';c.textAlign='center';c.fillText('Orange',150,176);c.fillStyle='#f6e3c0';for(let i=0;i<5;i++)c.fillRect(40+i*6,232+i*12,220-i*12,5)});
  at('wht',(W,H)=>{rr(0,0,W,H,14,'#c96a2b');rr(12,12,W-24,88,10,'#fbfaf4');c.fillStyle='#244f8f';c.font='800 58px Arial';c.textAlign='center';c.fillText('CLEAN',150,78);c.fillStyle='#fff1d6';for(let i=0;i<9;i++)c.fillRect(30,128+i*18,q(130,240),6)});
  at('tag',(W,H)=>{rr(0,0,W,H,8,'#f0dcd2');c.fillStyle='#c9a99c';for(let i=0;i<7;i++)c.fillRect(8,12+i*11,q(25,54),3)});
  at('end',(W)=>{const m=W/2;c.fillStyle='#f1efe9';c.beginPath();c.arc(m,m,m,0,7);c.fill();for(let i=0;i<64;i++){c.strokeStyle=`rgba(120,112,100,${q(.1,.42)})`;c.lineWidth=q(.5,1.3);c.beginPath();const R=48+i*1.8;for(let a=0;a<=6.3;a+=.15)c.lineTo(m+cos(a)*(R+noise(a*9+i*3,i*7)*3),m+sin(a)*(R+noise(a*9+i*3,i*7)*3));c.stroke()}c.globalCompositeOperation='destination-out';c.beginPath();c.arc(m,m,44,0,7);c.fill()})}),.55);
 /** Print a region of the sheet onto a surface f(u,v). */
 const print=(k,f,nu=10,nv=10)=>{const e=b.surface(f,art,nu,nv),[x,y,w,h]=reg[k],t=e.geometry.attributes.uv;for(let i=0;i<t.count;i++)t.setXY(i,(x+w*t.getX(i))/A,1-(y+h*(1-t.getY(i)))/A);e.castShadow=false;return e};
 // ---- lofting: every ring is the same number of [x,z] points at height y
 const loft=(rings,m,at)=>{const n=rings[0].p.length,P=[],U=[],I=[];let L=0;rings.forEach((R,j)=>{if(j){const Q=rings[j-1];L+=hypot(R.y-Q.y,R.p[0][0]-Q.p[0][0],R.p[0][1]-Q.p[0][1])}let s=0;for(let i=0;i<=n;i++){const[x,z]=R.p[i%n];if(i)s+=hypot(x-R.p[i-1][0],z-R.p[i-1][1]);P.push(x,typeof R.y==='function'?R.y(x,z):R.y,z);U.push(s,L);if(j&&i<n){const a=(j-1)*(n+1)+i,c=a+n+1;I.push(a,c,a+1,a+1,c,c+1)}}});
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setIndex(I);g.computeVertexNormals();const N=g.attributes.normal;rings.forEach((R,j)=>{const a=j*(n+1),c=a+n,v=new THREE.Vector3().fromBufferAttribute(N,a).add(new THREE.Vector3().fromBufferAttribute(N,c)).normalize();N.setXYZ(a,v.x,v.y,v.z);N.setXYZ(c,v.x,v.y,v.z)});return b.add(g,m,at)};
 /** Rectangle with cut-off, softened corners. */
 const tub=(W,D,ch,R,bow=0)=>{const C=[[-W+ch,D],[W-ch,D],[W,D-ch],[W,-D+ch],[W-ch,-D],[-W+ch,-D],[-W,-D+ch],[-W,D-ch]],p=[];for(let i=0;i<8;i++){const a=C[(i+7)%8],c=C[i],e=C[(i+1)%8],la=hypot(a[0]-c[0],a[1]-c[1]),le=hypot(e[0]-c[0],e[1]-c[1]),q=min(R,la*.48,le*.48),s=[c[0]+(a[0]-c[0])*q/la,c[1]+(a[1]-c[1])*q/la],t=[c[0]+(e[0]-c[0])*q/le,c[1]+(e[1]-c[1])*q/le];
   for(let k=0;k<=6;k++){const u=k/6,v=1-u;p.push([v*v*s[0]+2*v*u*c[0]+u*u*t[0],v*v*s[1]+2*v*u*c[1]+u*u*t[1]])}const q2=min(R,le*.48,hypot(C[(i+2)%8][0]-e[0],C[(i+2)%8][1]-e[1])*.48),z=[e[0]+(c[0]-e[0])*q2/le,e[1]+(c[1]-e[1])*q2/le],m=i%2?3:9;for(let k=1;k<m;k++)p.push([t[0]+(z[0]-t[0])*k/m,t[1]+(z[1]-t[1])*k/m])}
  return p.map(([x,z])=>[x+sign(x)*bow*.6*pow(max(0,1-pow(z/D,2)),1),z+sign(z)*bow*max(0,1-pow(x/W,2))])};
 const oval=(W,D,e=2.5,n=72,dz=0,spout=0)=>Array.from({length:n},(_,i)=>{const a=i/n*2*PI,c=cos(a),s=sin(a),E=s>0?e-(e-1.5)*spout:e;return[sign(s)*pow(abs(s),2/E)*(W+(s>0?spout*1:0)),sign(c)*pow(abs(c),2/E)*D+dz]});
 // ---- the tote
 const wall=y=>{const t=y/12.4;return[7.85+.95*t,5.25+.9*t,2.5+.35*t]},W=(y,o=0)=>{const[w,d,c]=wall(y);return{y,p:tub(w+o,d+o,c+.6,.95,.16*t01(y))}};function t01(y){return S(0,12,y)}
 {const R=[{y:.22,p:tub(.05,.04,.02,.01)},{y:.22,p:tub(6.9,4.3,2.75,1)},{y:0,p:tub(7.15,4.55,2.85,1)},{y:0,p:tub(7.45,4.85,2.97,1)},{y:.09,p:tub(7.7,5.1,3.05,.97)},{y:.35,p:tub(7.85,5.25,3.1,.95)}];
  for(const y of[.8,3,5.5,8,10,11.35])R.push(W(y));R.push(W(11.5,.02),W(11.62,.13),W(11.8,.16),W(12.2,.17),W(12.45,.2));
  const lip=(y,o)=>R.push({y,p:tub(8.8+o,6.15+o,2.85+o*.5,2.1,.16)});lip(12.6,.3);lip(12.6,.5);lip(12.42,.58);lip(12.4,.68);lip(12.46,.75);lip(12.85,.79);lip(13.22,.8);lip(13.4,.74);lip(13.5,.6);lip(13.53,.4);lip(13.5,.16);lip(13.4,0);lip(13.2,-.07);lip(12.9,-.08);
  for(const y of[12,10,8,5,2,.7])R.push(W(y,-.12));R.push({y:.5,p:tub(7.4,4.8,3,.95)},{y:.5,p:tub(.05,.04,.02,.01)});loft(R,blue)}
 for(const s of[-1,1])b.rbox(.62,1.05,6.4,.2,[s*9.12,12.2,0],blue);
 const front=(x,y,o)=>{const[w,d]=wall(y);return[x,y,d+o+.16*t01(y)*(1-pow(x/w,2))]};
 print('label',(u,v)=>front(-4.4+u*3.6+(v-.5)*.06,7.35+v*3.6-u*.05,.035));
 print('scuff',(u,v)=>front(-5.1+u*10.4,.75+v*4.7,.03),16,8);
 // ---- paper towel roll, leaning out of the top left
 const aim=(at,to,fn,spin=0)=>{const q=b.group(at,null,()=>fn());q.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),new THREE.Vector3(to[0]-at[0],to[1]-at[1],to[2]-at[2]).normalize()).multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,1,0),spin));return q};
 aim([2.75,12.3,1.1],[-6.4,20.2,-1.5],()=>{const H=11,R=(a,y)=>2.72+.1*a/(2*PI)+.035*noise(a*14,y*9)-.07*pow(abs(y/H*2-1),14);
  b.surface((u,v)=>{const a=u*2*PI,y=v*H,q=R(a,y);return[sin(a)*q,y,cos(a)*q]},paper,72,20,{inches:[17.5,11]});
  b.surface((u,v)=>{const y=.02+v*(H-.04),k=u*u*.2;return[-k*.2+.002,y+.015*noise(v*90,3),R(6.28,y)+.02+k*.45+.03*u*noise(v*200,40)]},paper,5,20,{inches:[.5,11]}).rotation.y=-.1;
  for(const[y,s]of[[0,-1],[H,1]]){b.surface((u,v)=>{const a=u*2*PI,q=.76+v*(R(a,y)-.76);return[sin(a)*q,y-s*.05*(1-v)+s*.02*noise(v*60,a*5),cos(a)*q]},paper,64,6);print('end',(u,v)=>[(u-.5)*5.45,y+s*.045,(v-.5)*5.45],2,2).material=art}
  b.cyl(.77,H-.1,[0,H/2,0],core,null,{seg:32,open:true})},.5);
 const flat=s=>{const p=s.getPoints(8).map(q=>[q.x,q.y]);if(hypot(p[0][0]-p.at(-1)[0],p[0][1]-p.at(-1)[1])<.001)p.pop();return p};
 // ---- bottles
 const ridge=(R,h,y,m,n=28)=>{b.cyl(R,h,[0,y+h/2,0],m,null,{r2:R*.97,seg:n});for(let i=0;i<n;i++){const a=i/n*2*PI;b.box(.05,h*.82,.05,[sin(a)*R,y+h/2,cos(a)*R],m,[0,a*180/PI,0])}},
  bottle=(R,H,n,m)=>b.lathe([[.01,.12],[R*.7,.1],[R*.8,0],[R*.94,.06],[R,.3],[R,H*.2],[R*.985,H*.22],[R*.985,H*.66],[R,H*.68],[R*.98,H*.75],[R*.86,H*.83],[R*.6,H*.91],[n*1.12,H*.96],[n,H*.985],[n,H+.45]],null,m,null,40),
  trigger=(m,tip)=>{ridge(.62,.62,0,m);b.lathe([[.5,.6],[.46,.8],[.34,.95],[.34,1.2]],null,m,null,24);
   const s=new THREE.Shape();s.moveTo(-.75,1.1);s.lineTo(.55,1.08);s.lineTo(1.35,1.3);s.lineTo(1.42,1.95);s.quadraticCurveTo(.9,2.12,.2,2.1);s.quadraticCurveTo(-.75,2.08,-1.05,1.6);s.quadraticCurveTo(-1.1,1.2,-.75,1.1);b.extrude(flat(s),.78,null,m,null,{bevel:.16,seg:10});
   b.cyl(.28,.4,[1.6,1.62,0],m,[0,0,-90]);b.cyl(.42,.42,[1.92,1.62,0],tip,[0,0,-90],{seg:8});b.cyl(.1,.05,[2.14,1.62,0],black,[0,0,-90]);
   const t=new THREE.Shape();t.moveTo(.72,1.2);t.quadraticCurveTo(.95,.5,1.42,-.12);t.quadraticCurveTo(1.56,-.2,1.6,-.02);t.quadraticCurveTo(1.22,.6,1.12,1.2);t.closePath();b.extrude(flat(t),.46,null,m,null,{bevel:.07})};
 const wrap=(k,R,y0,y1,a0,a1)=>print(k,(u,v)=>{const a=a0+(a1-a0)*u;return[sin(a)*R,y0+(y1-y0)*v,cos(a)*R]},18,3);
 // amber sprayer standing at the left end, nozzle toward the left
 aim([-6.1,.55,-.9],[-6.35,13,-1.1],()=>{bottle(1.6,13,.5,amber);wrap('amb',1.63,3.2,8.6,-1,1);b.group([0,13.1,0],[0,195,0],()=>trigger(white,white))});
 // white sprayer slumped across the front left corner
 aim([-2.2,6.2,1.6],[-5.7,14.2,3],()=>{bottle(1.5,8.4,.5,white);wrap('wht',1.53,1.9,5.5,-.2,1.9);b.group([0,8.4,0],[0,150,0],()=>trigger(white,red))});
 // squat amber bottle between the two
 aim([-3.9,4,3.1],[-3.7,14,3.9],()=>{bottle(1.35,8.6,.5,amber);wrap('amb',1.38,3.4,5.7,-1,1);ridge(.62,.7,8.65,white)});
 // clear sprayer whose head shows under the grey arm
 aim([-1.9,2.5,2.3],[-2.3,14,3],()=>{bottle(1.25,9,.45,clear);b.cyl(1.18,4,[0,2.3,0],clear);b.group([0,9.05,0],[0,25,0],()=>trigger(clear,white))});
 ridgeAt([-.5,12.75,4.9],[-.4,14,5.1],.62,.75,white);
 function ridgeAt(at,to,R,h,m){aim(at,to,()=>{ridge(R,h,0,m);b.cyl(R*.9,.06,[0,h+.02,0],m)})}
 // big empty drink bottle lying over the right side, dark blue cap up
 aim([.9,13,-4.1],[6.9,16.7,-3.4],()=>{const P=[[.02,.35],[.5,.1],[1.1,0],[1.5,.2],[1.62,.7]];for(let y=1.1;y<4.2;y+=.5)P.push([1.6,y],[1.5,y+.2],[1.6,y+.4]);P.push([1.62,4.4],[1.55,4.9],[1.2,5.6],[.75,6.2],[.5,6.5],[.48,7]);b.lathe(P,null,clear,null,40);b.ring(.62,.07,[0,6.62,0],clear);ridge(.6,.62,6.75,navy)});
 // blue-capped wipes tub, red cap, small clear tub
 aim([5.5,3.2,1.9],[6.6,14,2.5],()=>{b.lathe([[.01,0],[1.5,0],[1.6,.15],[1.6,9],[1.45,9.25]],null,white,null,40);ridge(1.62,1.05,9.2,sky,44);b.lathe([[1.6,10.2],[1.5,10.38],[1.2,10.42],[1.12,10.34],[.01,10.34]],null,sky,null,40);b.rbox(.8,.14,.5,.06,[0,10.42,.3],sky)}).scale.set(.88,1,.88);
 aim([5.5,4.8,-.9],[5.7,13.8,-.5],()=>{bottle(1.1,8.6,.42,white);ridge(.55,.95,8.6,red);b.cyl(.24,.5,[0,9.75,0],red,null,{r2:.14})});
 aim([3.6,3,3.1],[3.7,14,3.6],()=>{b.lathe([[.01,.05],[1.3,0],[1.42,.2],[1.45,9.9],[1.55,9.95],[1.55,10.15],[1.4,10.2],[1.35,9.9],[1.32,.3]],null,clear,null,36);b.cyl(1.28,6.2,[0,3.4,0],white,null,{seg:28})});
 // crumpled shopping bag and rags filling the gaps
 const heap=(at,sx,sy,sz,m,seed,amp)=>b.surface((u,v)=>{const X=(u-.5)*2,Z=(v-.5)*2,q=max(abs(X),abs(Z)),x=X*Math.sqrt(1-Z*Z/2),z=Z*Math.sqrt(1-X*X/2),n=noise(u*70+seed,v*70)*.8+abs(noise(u*150+seed,v*150+9))*.9;return[at[0]+x*sx+n*.2,at[1]+sy*(1-pow(q,3)*1.4)+n*amp,at[2]+z*sz+n*.15]},m,30,30,{inches:[sx*2,sz*2]});
 heap([0,8.6,0],7.4,2.4,4.9,rag,5,1.5);heap([6.2,11.9,.6],1.9,2.1,3.2,clear,31,1.6);heap([5.6,10.9,1.2],2,1.6,2.6,clear,80,1.5);heap([-4.4,10.4,-3],2.6,1.8,2,rag,40,1.1);
 // grey arm lying across everything, flat and a little arched
 {const c=new THREE.QuadraticBezierCurve3(new THREE.Vector3(-4.1,13.5,4.5),new THREE.Vector3(2,17.4,4.2),new THREE.Vector3(8.4,18.6,.6)),sec=(o,y0,y1,m)=>b.surface((U,v)=>{const u=.5-.5*cos(U*PI),p=c.getPoint(u),a=v*2*PI,w=(.46-.06*u)*pow(max(.0004,1-pow(abs(u*2-1),46)),.5);return[p.x-sin(a)*w*.45,p.y+sign(sin(a))*pow(abs(sin(a)),.5)*w,p.z+sign(cos(a))*pow(abs(cos(a)),.5)*.13+.05*sin(a)]},m,50,20);sec(0,0,1,grey);
  const p=c.getPoint(.04);b.cyl(.5,.42,[p.x+.1,p.y,p.z],grey,[86,0,0]);b.cyl(.17,.46,[p.x+.1,p.y,p.z],black,[86,0,0],{seg:16})}
 // ---- duster: yellow handle, white neck, fluffy head still in its plastic sleeve
 aim([5.6,10.5,-1.6],[12.3,32,-4.2],()=>{
  b.lathe([[.01,0],[.3,.03],[.36,.3],[.34,2],[.42,2.5],[.35,3],[.33,5],[.46,5.6],[.3,6.2],[.33,7.2],[.5,7.7],[.34,8.3],[.36,9.2],[.5,9.7],[.44,10.2],[.22,10.5],[.2,10.7]],null,yellow,null,24);
  b.ring(.46,.13,[.62,9.65,0],yellow,[0,0,0]);b.box(.12,3.4,.1,[0,4.2,.41],yellow);b.rbox(.34,.9,.16,.07,[.1,8.2,.36],white);
  b.bar([0,10.4,0],[0,14.6,0],.2,white);b.rbox(.95,7,.18,.08,[.1,17,0],white);
  // fluff: a lumpy core covered in short curling locks
  const P=[],C=[],I=[],Q=[],col=h=>new THREE.Color(h),mint=col('#7fae9f'),pale=col('#e2efe9'),cream=col('#dccbbf'),deep=col('#4c7d70'),Y0=13.6,LEN=8.7,
   rad=(a,t)=>(.55+1.4*S(0,.5,t))*pow(max(0,1-pow(t,7)),.5)*(1+.42*noise(cos(a)*24+60,t*64+sin(a)*24)),
   pt=(a,t,k)=>{const R=rad(a,t)*k;return[.1+sin(a)*R+.25*t,Y0+t*LEN,cos(a)*R*.74]},
   tint=(a,t,q)=>{const c=mint.clone().lerp(pale,min(1,max(0,.4+1.7*noise(cos(a)*30+80,t*150+sin(a)*30+q*5)))).lerp(deep,.25*q);const w=S(.1,.8,sin(a)+.6*noise(t*70,a*14));return c.lerp(cream,w*.85)},
   T=[],put=(p,n,c,h,u=.05,v=.06)=>{P.push(...p);T.push(u,v);const l=hypot(...n)||1;Q.push(n[0]/l,n[1]/l,n[2]/l);C.push(min(1,c.r*h),min(1,c.g*h),min(1,c.b*h))};
  for(let j=0;j<=24;j++)for(let i=0;i<=32;i++){const a=i/32*2*PI,t=j/24;put(pt(a,t,.9),[sin(a),.3*t,cos(a)],tint(a,t,.5),.62);if(i&&j){const n=j*33+i;I.push(n-34,n-33,n-1,n-33,n,n-1)}}
  // tufts: curved cards of fine fibers, lying over each other like feathers
  for(let i=0;i<3400;i++){const t=r(.0,.97),a=r(0,2*PI),s0=P.length/3,c=tint(a,t,r()),o=pt(a,t,.86),n=new THREE.Vector3(sin(a),.25,cos(a)*1.2).normalize(),th=r(0,2*PI),e1=new THREE.Vector3(cos(a),0,-sin(a)),e2=new THREE.Vector3().crossVectors(n,e1),f=e1.clone().multiplyScalar(cos(th)).addScaledVector(e2,sin(th)*.8+.35).normalize(),side=new THREE.Vector3().crossVectors(f,n).normalize().multiplyScalar(r(.28,.5)),L=r(.55,1.05)*(.5+.5*S(0,.3,t)),lift=r(.3,.75);
   for(let k=0;k<=3;k++){const q=k/3,x=f.clone().multiplyScalar(L*q).addScaledVector(n,lift*sin(q*2.1)*L*.9),m=n.clone().addScaledVector(f,.45*(q-.4)).addScaledVector(side,.2);for(const z of[-1,1])put([o[0]+x.x+side.x*z,o[1]+x.y+side.y*z,o[2]+x.z+side.z*z],[m.x,m.y,m.z],c,.66+.42*q,.5+.49*z,.02+.96*q);if(k){const w=s0+k*2;I.push(w-2,w-1,w,w-1,w+1,w)}}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(Q,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(T,2));g.setIndex(I);b.add(g,fluff);
  b.surface((u,v)=>{const a=u*2*PI,y=12.7+v*10.5,f=S(0,.42,v),n=noise(u*256,v*90)*.5+abs(noise(u*256+40,v*200))*.35,R=1.55+.9*f;return[.1+.3*v+sin(a)*(R+n*.45),y+.3*noise(u*256,80)*v,cos(a)*(R*.72*(1-.75*S(.8,1,v))+n*.4)]},clear,72,36);
  print('tag',(u,v)=>[.2+u*1.4,13+v*1.8+u*.15,.98+.12*sin(u*2.2)],4,4)},.25);
 // ---- mop bucket: narrow black body, red wringer top drawn out to a pouring point beside the tote
 b.group([-17.4,0,3.1],[0,-20,0],()=>{const k=(y,w,d,e=2.6,dz=0,sp=0)=>({y,p:oval(w,d,e,72,dz,sp)}),by=y=>{const t=(y-1)/10;return[3.75+2.25*t,3.55+1.75*t]};
  const B=[k(.2,.05,.05),k(.2,3.9,3.7),k(0,4.1,3.9),k(0,4.4,4.2),k(.12,4.55,4.35),k(.65,4.55,4.35),k(.85,4.4,4.2),k(1.05,3.95,3.75)];for(const y of[1.3,4,7,10,11])B.push(k(y,...by(y)));for(const y of[11,7,2])B.push(k(y,by(y)[0]-.2,by(y)[1]-.2));B.push(k(1.2,.05,.05));loft(B,black);
  loft([k(10.5,5.9,5.2),k(10.35,6.5,5.75,2.5,0,.8),k(10.4,6.65,5.9,2.5,0,.9),k(11.2,6.9,6.15,2.5,0,1),k(12.2,7.1,6.35,2.5,0,1),k(12.5,7.12,6.37,2.5,0,1),k(12.65,7,6.25,2.5,0,1),k(12.6,6.8,6.05,2.5,0,1),k(12.3,6.65,5.9,2.5,0,1),k(12.15,6.4,5.65,2.5,0,.9),k(11.8,5.8,4.9,2.4,-.1,.6),k(11.35,5.1,4.1,2.2,-.25,.25),k(10.95,4.65,3.55,2.1,-.35),k(10.75,4.5,3.4,2,-.4),k(10.5,4.45,3.35,2,-.4)],red);
  loft([k(10.6,4.45,3.35,2,-.4),k(9.2,4,2.95,2,-.4),k(7.4,3.3,2.5,2,-.4),k(7.2,.05,.05,2,-.4)],black);for(let i=0;i<28;i++){const a=i/28*2*PI;b.bar([sin(a)*4.32,10.4,cos(a)*3.22-.4],[sin(a)*3.25,7.5,cos(a)*2.45-.4],.09,black,{seg:6})}
  // carrying handle folded down behind the rim
  const hp=t=>{const a=t*PI/2,e=.8;return[sign(sin(a))*pow(abs(sin(a)),e)*7.4,11.2-.5*pow(cos(a),2),-pow(abs(cos(a)),e)*6.62]},seg=(a,c,m,w,q)=>b.surface((u,v)=>{const t=a+(c-a)*u,o=hp(t),g=-v*2*PI,n=[sin(t*PI/2),-cos(t*PI/2)];return[o[0]+n[0]*cos(g)*q,o[1]+sin(g)*w,o[2]+n[1]*cos(g)*q]},m,30,16);
  seg(-.48,-.2,red,.4,.18);seg(.2,.48,red,.4,.18);seg(-.22,.22,grey,.48,.27);for(const t of[-.48,.48]){const o=hp(t),n=[sin(t*PI/2),-cos(t*PI/2)];b.bar([o[0]-n[0]*.9,o[1],o[2]-n[1]*.9],[o[0]+n[0]*.2,o[1],o[2]+n[1]*.2],.55,red);b.bar([o[0],o[1],o[2]],[o[0]+n[0]*.32,o[1],o[2]+n[1]*.32],.26,black)}
  const body=(x,y,o)=>{const[w,d]=by(y);return[x,y,d*pow(max(0,1-pow(abs(x)/w,2.6)),1/2.6)+o]};print('cedar',(u,v)=>body(-2.2+u*4.4,5+v*1.5,.035),20,6);
  // red pedal low at the back, black foot loop on the floor at the tote side
  const s=new THREE.Shape();s.moveTo(0,0);s.lineTo(3.2,2.9);s.quadraticCurveTo(3.6,3.4,3,3.6);s.lineTo(0,4.7);s.closePath();b.extrude(flat(s),1.7,[3.4,1.5,-1.6],red,[0,14,0],{bevel:.18});
  b.tube([[3.6,.42,-.2],[5.6,.4,.7],[7.2,.38,1.9],[6.6,.38,2.6],[4.8,.4,3],[3,.42,3.1]],.38,black,{seg:40,sides:10});b.extrude([[3.2,.2],[6.6,-1.9],[6.2,-2.4],[2.8,-3]],.12,[0,.12,0],black,[-90,0,0],{bevel:.02})});
 b.g.traverse(e=>{if(!e.isMesh||!inks.has(e.material))return;const c=inks.get(e.material),n=e.geometry.attributes.position.count,a=new Float32Array(n*3);for(let i=0;i<n;i++)a.set([c.r,c.g,c.b],i*3);e.geometry.setAttribute('color',new THREE.BufferAttribute(a,3));e.material=plastic});
 return b.g}
