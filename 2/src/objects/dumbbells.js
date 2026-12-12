// Two adjustable dumbbells: hammered-grey cast grip plates ("10 LB", three cutout grips), black sleeve handles, threaded chrome ends, star collars.
import {pixelTex,noise} from '../kit.js';
export default function(kit){const{builder,mat,TEX,THREE}=kit,b=builder(),P=Math.PI,R=4.78,T=1.12;
 // hammertone casting paint: worm-like wrinkles for the bump, mottled grey with grime and blue floor-paint scuffs for the color
 const ham=pixelTex(512,512,(x,y)=>{const n=noise(x*2+14*noise(x*2,y*2),y*2+14*noise(x*2+70,y*2+30));return .5+.32*Math.min(1,Math.abs(n)*2.6)+.16*noise(x*6,y*6)},{inches:1.7});
 const tint=pixelTex(512,512,(x,y)=>{const n=noise(x*.5,y*.5),g=noise(x*3+40,y*3),c=Math.max(0,.1-Math.abs(noise(x*5+9,y*5)))*Math.max(0,noise(x+60,y+20)+.1)*260,q=Math.max(0,Math.min(.2,(noise(x*4+90,y*1.5+30)-.5)*1.2)),k=218+12*n+14*g-c;return[k*(1-q)+84*q,(k+1)*(1-q)+98*q,(k-2)*(1-q)+126*q]},{inches:9,color:true});
 // lightly wavy plating, so flat chrome faces don't mirror as one dead grey
 const wavy=pixelTex(256,256,(x,y)=>.5+.45*noise(x,y),{inches:5});
 const cast=mat({color:'#8f9698',map:tint,bumpMap:ham,bumpScale:.65,roughness:.45,metalness:.5}),
  web=mat({color:'#767c7d',map:tint,bumpMap:ham,bumpScale:.8,roughness:.5,metalness:.5}),
  blk=mat({color:'#18191a',roughness:.5,bumpMap:TEX.grain(),bumpScale:.2}),chrome=mat({color:'#c6cacd',roughness:.07,metalness:1}),thread=mat({color:'#ffffff',roughness:.13,metalness:1,vertexColors:true}),
  nut=mat({color:'#c4c9cd',roughness:.1,metalness:1,bumpMap:wavy,bumpScale:1.1}),
  steel=mat({color:'#a9adb0',roughness:.3,metalness:1,roughnessMap:TEX.smudge()}),bore=mat({color:'#0c0c0d',roughness:.9});
 // the kit checks isShape, which this three.js version no longer sets
 const shape=p=>Object.assign(new THREE.Shape(p),{isShape:true}),V=(x,y)=>new THREE.Vector2(x,y);
 /** polygon with rounded corners -> evenly detailed outline */
 const round=(p,r,n=5)=>p.flatMap((c,i)=>{const a=p[(i+p.length-1)%p.length],e=p[(i+1)%p.length],u=a.clone().sub(c),w=e.clone().sub(c),q=Math.min(r,u.length()*.48,w.length()*.48);u.setLength(q).add(c);w.setLength(q).add(c);return Array.from({length:n+1},(_,k)=>{const t=k/n,s=1-t;return V(s*s*u.x+2*s*t*c.x+t*t*w.x,s*s*u.y+2*s*t*c.y+t*t*w.y)})});
 // lathe with UVs in inches so the casting texture keeps its scale
 const spin=(pts,at,m,rot,seg=72)=>{const e=b.lathe(pts,at,m,rot,seg),o=e.geometry.attributes,l=[0];for(let i=1;i<pts.length;i++)l[i]=l[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);const per=Math.max(1,Math.round(2*P*Math.max(...pts.map(q=>q[0]))/9))*9;for(let i=0;i<o.uv.count;i++)o.uv.setXY(i,o.uv.getX(i)*per,l[i%pts.length]);return e};
 const arc=(cx,cy,r,a,c,n)=>Array.from({length:n+1},(_,i)=>{const t=(a+(c-a)*i/n)*P/180;return[cx+r*Math.cos(t),cy+r*Math.sin(t)]});
 // shield-shaped grip opening, pointing at the hub
 const pol=(r,a)=>V(r*Math.sin(a*P/180),r*Math.cos(a*P/180)),
  grip=round([pol(3.8,-23),pol(3.93,-11.5),pol(3.96,0),pol(3.93,11.5),pol(3.8,23),V(1.34,2.62),V(.12,1.95),V(-.12,1.95),V(-1.34,2.62)],.2,3);
 const turn=(p,a)=>p.map(q=>q.clone().rotateAround(V(0,0),a));
 const glyph={1:[[[-.24,.42],[.02,.66],[.24,.66],[.24,-.46],[.42,-.46],[.42,-.66],[-.3,-.66],[-.3,-.46],[-.04,-.46],[-.04,.3],[-.24,.18]]],
  0:[Array.from({length:24},(_,i)=>[.45*Math.sign(Math.cos(i*P/12))*Math.abs(Math.cos(i*P/12))**.8,.66*Math.sin(i*P/12)]),Array.from({length:14},(_,i)=>[.19*Math.cos(i*P/7),.4*Math.sin(i*P/7)])],
  L:[[[-.36,.66],[-.08,.66],[-.08,-.42],[.38,-.42],[.38,-.66],[-.36,-.66]]],
  B:[[[-.4,.66],[.1,.66],[.34,.55],[.38,.3],[.26,.06],[.42,-.1],[.42,-.45],[.22,-.66],[-.4,-.66]],[[-.13,.43],[.06,.43],[.13,.3],[.05,.13],[-.13,.13]],[[-.13,-.09],[.1,-.09],[.16,-.25],[.08,-.43],[-.13,-.43]]]};
 const text=(s,a,z,size)=>{const back=z<0;b.group([0,0,z],[0,back?180:0,0],()=>b.group(null,[0,0,a],()=>[...s].forEach((c,i)=>{const g=glyph[c],k=shape(g[0].map(q=>V(q[0]*size,q[1]*size)));for(const h of g.slice(1))k.holes.push(new THREE.Path(h.map(q=>V(q[0]*size,q[1]*size))));b.extrude(k,.14,[(i-(s.length-1)/2)*1.04*size,3.02,0],cast,null,{bevel:.035})})))};
 const plate=(x,roll)=>b.group([x,0,0],[0,90,0],()=>b.group(null,[0,0,roll],()=>{const t=T/2,w=.2;
  // rim: rounded tread with a faint mould seam, flat lips, drafted inner walls running into the web with a fillet
  spin([[4.0,-w],[4.12,-w-.02],[4.22,-w-.1],[4.27,-w-.2],...arc(4.39,-t+.09,.09,180,270,2),...arc(R-.15,-t+.15,.15,-90,0,4),[R,.06],[R-.008,.08],[R-.008,.1],[R,.12],...arc(R-.15,t-.15,.15,0,90,4),...arc(4.39,t-.09,.09,90,180,2),[4.27,w+.2],[4.22,w+.1],[4.12,w+.02],[4.0,w]],[0,0,0],cast,[90,0,0]);
  const s=shape();s.absarc(0,0,4.16,0,2*P);for(const a of[0,1,2])s.holes.push(new THREE.Path(turn(grip,a*2*P/3)));
  const hole=new THREE.Path();hole.absarc(0,0,.6,0,2*P);s.holes.push(hole);b.extrude(s,w*2,[0,0,0],web,null,{bevel:.06,seg:40});
  for(const z of[-1,1]){for(const a of[0,1,2])b.tube(turn(grip,a*2*P/3).map(q=>[q.x,q.y,z*(w-.01)]),.075,cast,{seg:48,sides:5,closed:true});
   // hub boss
   spin([[1.68,0],[1.57,.025],[1.5,.09],[1.46,.2],[1.43,t-w-.07],[1.41,t-w-.025],[1.36,t-w],[.62,t-w],[.56,t-w-.05],[.56,-.1]],[0,0,z*w],cast,[z*90,0,0],36);
   text('10',60,z*(w+.03),1.02);text('10',180,z*(w+.03),1.02);text('LB',300,z*(w+.03),.82)}}));
 const D=.5,pitch=.178;
 const end=(s)=>{// one end, s=±1: thread, star collar
  // rows follow the helix so the ridges stay crisp
  const x0=4.2,x1=6.98,n=Math.ceil((x1-x0)/pitch+1)*6;
  const th=b.surface((u,v)=>{const x=Math.min(x1,x0+(v*n/6-1+u)*pitch),a=s*u*2*P,f=((x/pitch-u)%1+1)%1,k=Math.max(0,Math.min(1,Math.abs(f-.5)*3-.35)),fade=Math.min(1,(x1-x)/.12+.35);return[s*x,(D-.11*(1-k*fade))*Math.cos(a),(D-.11*(1-k*fade))*Math.sin(a)]},thread,16,n);
  // oily dirt in the thread roots
  const q=th.geometry.attributes.position,vc=new Float32Array(q.count*3);for(let i=0;i<q.count;i++){const h=Math.max(0,Math.min(1,(Math.hypot(q.getY(i),q.getZ(i))-D+.11)/.1)),k=.16+.62*h;vc[i*3]=k;vc[i*3+1]=k*.99;vc[i*3+2]=k*(.94+.05*h)}th.geometry.setAttribute('color',new THREE.BufferAttribute(vc,3));
  b.lathe([[.455,0],[.43,.06],[.36,.1],[.1,.1],[.07,.07],[0,.07]],[s*x1,0,0],steel,[0,0,-s*90],28);
  const a=3.67;b.cyl(.98,.07,[s*(a+.035),0,0],blk,[0,0,90]);
  // star nut: six square lugs on a round body, then a stepped neck
  const p=[];for(let i=0;i<6;i++){const c=i*P/3;for(const[r,o]of[[.86,-.36],[1.2,-.26],[1.24,0],[1.2,.26],[.86,.36],[.83,P/6]])p.push(V(r*Math.cos(c+o),r*Math.sin(c+o)))}
  b.group([s*(a+.28),0,0],[s*17,s*90,0],()=>{b.extrude(shape(round(p,.06,2)),.42,[0,0,0],nut,[0,0,11],{bevel:.085});
   // six-sided neck with softened corners
   const hx=round(Array.from({length:6},(_,i)=>V(.95*Math.cos(i*P/3),.95*Math.sin(i*P/3))),.3,4);b.extrude(shape(hx),.36,[0,0,.36],nut,[0,0,11],{bevel:.07})});
  b.lathe([[.74,0],[.7,.05],[.62,.07],[.55,.06],[.49,-.02]],[s*(a+.81),0,0],nut,[0,0,-s*90],40)};
 const dumbbell=(x,z,yaw,r)=>b.group([x,R,z],[0,yaw,0],()=>{plate(-3.11,r[0]);plate(3.11,r[1]);end(-1);end(1);
  // sleeve: straight, small end flanges, moulding seam
  const q=[[.5,-2.56],[.74,-2.56],[.78,-2.52],[.78,-2.42],[.74,-2.37],[.64,-2.34],[.6,-2.27],[.585,-2.15],[.585,-1],[.595,0]];b.lathe([...q,...q.slice(0,-1).reverse().map(c=>[c[0],-c[1]])],[0,0,0],blk,[0,0,90],40);
  b.box(4.2,.02,.03,[0,-.348,.478],blk,[-36,0,0]);b.cyl(.45,7.3,[0,0,0],bore,[0,0,90],{seg:16})});
 dumbbell(-.1,-6.5,5,[14,-18]);dumbbell(.15,6.5,-4,[-32,22]);return b.g}
