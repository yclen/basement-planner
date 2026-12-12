import {reflector} from '../glass.js';
// Leaning mirror: four mitred lengths of painted moulding around one sheet of glass. The glass faces +x, the top leans toward -x.
export default function(kit,{w=8,h=62,d=18}={}){const{builder,M,mat,drawTex,rng,noise,pixelTex,THREE}=kit,b=builder();
 const W=d,LEAN=6,H=(h-.25)/Math.cos(LEAN*Math.PI/180),GZ=.42,FW=2.5;
 // ---- moulding cross-section: [in from the outer edge, height], split into smooth runs at every sharp crease
 const arc=(cx,cy,rx,ry,a,c,n)=>Array.from({length:n+1},(_,i)=>{const t=(a+(c-a)*i/n)*Math.PI/180;return[cx+rx*Math.cos(t),cy+ry*Math.sin(t)]});
 const runs=[
  [[.35,0],[.05,0]],[[0,.05],[0,.45],[0,.875]],            // back edge and flat outer side
  arc(.045,.875,.045,.045,180,35,6),                           // thin outer lip
  [[.082,.901],[.1,.87],[.125,.868]],                      // little groove behind it
  arc(.6,.865,.475,.345,179,28,20),                         // the broad round
  [[1.019,1.027],[1.08,.985],[1.13,.957],[1.18,.945]],       // its hollow tail
  [[1.18,.945],[1.215,.922],[1.245,.872],[1.275,.85]],                                // step
  arc(1.36,.83,.085,.07,165,15,8),                        // small bead
  [[1.422,.848],[1.475,.813],[1.505,.8],[1.54,.80]],        // groove
  [[1.54,.80],[1.75,.79],[1.98,.745],[2.17,.672],[2.35,.60]], // wide flat band falling to the glass
  [[2.35,.60],[2.36,.575],[2.375,.572]],
  arc(2.425,.57,.05,.04,175,10,7),                      // inner bead
  [[2.474,.577],[2.5,.54],[2.5,GZ-.06]]];
 runs.forEach((q,i)=>{if(i>1)q[0]=[...runs[i-1].at(-1)]});runs[0].push([0,.05]);  // close every seam between runs
 const creaseDark=u=>{let k=0;for(const[c,r,s]of[[.1,.04,.2],[1.25,.06,.16],[1.475,.07,.14],[2.365,.04,.16],[2.5,.03,.3]])k=Math.max(k,s*Math.max(0,1-Math.abs(u-c)/r));return k};
 const r=rng(41);
 const brush=pixelTex(512,256,(x,y)=>.5+.28*noise(x*.25,y*5)+.16*noise(x*2,y*9),{inches:14,inchesY:4});
 const paint=mat({color:'#ffffff',vertexColors:true,roughness:.46,bumpMap:brush,bumpScale:.45});
 const raw=mat({color:'#9b7a55',roughness:.9}),seam=mat({color:'#8d7152',roughness:.95,side:THREE.DoubleSide});
 const cream=new THREE.Color('#fdf1dc'),dirt=new THREE.Color('#8f7d62');
 /** One mitred length; `at(s,u,z)` puts a point of the section on the frame, s = 0..1 along the side. */
 function side(L,n,place,seed){const P=[],N=[],C=[],U=[],I=[],c=new THREE.Color();let path=0;
  for(const run of runs){const base=P.length/3,m=run.length;
   run.forEach((q,i)=>{const a=run[Math.max(0,i-1)],e=run[Math.min(m-1,i+1)];let nu=-(e[1]-a[1]),nz=e[0]-a[0];if(q[0]>.06&&q[0]<2.49)nu*=.65; /* thick paint softens the creases */ const l=Math.hypot(nu,nz)||1;nu/=l;nz/=l;if(i)path+=Math.hypot(q[0]-run[i-1][0],q[1]-run[i-1][1]);
    for(let j=0;j<=n;j++){const s=j/n,long=q[0]+(L-2*q[0])*s,wob=.012*noise(long*3+seed*31,seed*17)*(q[1]>.3?1:0);
     const p=place(long,q[0],q[1]+wob),v=place(0,nu,nz,true);P.push(...p);N.push(...v);U.push(long+seed*5,path+seed*1.7);
     const y=p[1];let k=creaseDark(q[0])*(.75+.5*noise(long*9+seed*50,q[0]*20));k+=.01+.05*noise(long*4+seed*70,q[0]*14+seed*9);
     k+=.2*Math.max(0,1-y/5)*(.6+.8*noise(long*13,q[0]*25));                 // handled, dusty foot
     const cd=Math.max(0,1-Math.hypot(Math.min(long,L-long),q[0])/.16);k+=cd*(.35+.6*noise(long*40+seed*60,seed*23)); // rubbed corners
     c.copy(cream).lerp(dirt,Math.min(.75,Math.max(0,k)));C.push(c.r,c.g,c.b)}});
   for(let i=0;i<m-1;i++)for(let j=0;j<n;j++){const A=base+i*(n+1)+j,B=A+n+1;I.push(A,A+1,B,A+1,B+1,B)}}
  const g=new THREE.BufferGeometry();for(const[k,a,z]of[['position',P,3],['normal',N,3],['color',C,3],['uv',U,2]])g.setAttribute(k,new THREE.Float32BufferAttribute(a,z));g.setIndex(I);b.add(g,paint)}
 const x0=W/2;
 const glass=realGlass(kit);
 b.group([w/2-1.35,0,0],[0,90,0],()=>b.group([0,0,0],[-LEAN,0,0],()=>{
  side(W,60,(s,u,z,n)=>n?[0,u,z]:[-x0+s,u,z],1);                              // bottom
  side(H,130,(s,u,z,n)=>n?[-u,0,z]:[x0-u,s,z],2);                             // right
  side(W,60,(s,u,z,n)=>n?[0,-u,z]:[x0-s,H-u,z],3);                            // top
  side(H,130,(s,u,z,n)=>n?[u,0,z]:[-x0+u,H-s,z],4);                           // left
  // mitre joints: a thin brown crack that follows every step of the section
  const flat=runs.slice(1).flat();
  [[-1,0,1],[1,0,.8],[-1,1,1.35],[1,1,.9]].forEach(([sx,top,k],ci)=>{const P=[],I=[];
   const fine=[];for(let i=0;i<flat.length-1;i++){const a=flat[i],c=flat[i+1],n=Math.max(1,Math.ceil(Math.hypot(c[0]-a[0],c[1]-a[1])/.05));for(let j=0;j<n;j++)fine.push([a[0]+(c[0]-a[0])*j/n,a[1]+(c[1]-a[1])*j/n])}fine.push(flat.at(-1));
   fine.forEach(([u,z],i)=>{const t=k*(.008+.011*Math.abs(noise(i*5+ci*60,ci*40))),o=.007,q=u-(u<.02?.008:0),cx=sx*(x0-q),cy=top?H-q:q,e=top?1:-1;
    P.push(cx-sx*t,cy-0*e,z+o,cx+sx*0,cy-e*-t*0-e*t,z+o);if(i){const a=i*2;I.push(a-2,a-1,a,a-1,a+1,a)}});
   const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();b.add(g,seam)});
  // glass, with the dust and wiped smears you see when light rakes across it
  const gw=W-2*FW+.1,gh=H-2*FW+.1;b.plane(gw,gh,[0,H/2,GZ],glass);
  b.plane(gw,gh,[0,H/2,GZ+.02],M.decal(drawTex(512,2048,(c,X,Y)=>{const q=rng(9);c.clearRect(0,0,X,Y);const px=X/gw;
   for(const[a,e,f,g,v]of[[0,0,.1*px,0,.5],[X,0,X-.1*px,0,.5],[0,0,0,.1*px,.55],[0,Y,0,Y-.1*px,.45]]){const l=c.createLinearGradient(a,e,f,g);l.addColorStop(0,`rgba(22,20,16,${v})`);l.addColorStop(.45,`rgba(22,20,16,${v*.6})`);l.addColorStop(1,'rgba(22,20,16,0)');c.fillStyle=l;c.fillRect(0,0,X,Y)}
   c.lineCap='round';for(let i=0;i<26;i++){const x=q(40,X-40),y=q(60,Y*.6),R=q(20,90),a=q(0,6);c.strokeStyle=`rgba(225,228,222,${q(.012,.04)})`;c.lineWidth=q(5,22);c.beginPath();c.arc(x,y,R,a,a+q(.6,2));c.stroke()}
   for(let i=0;i<520;i++){const y=Y*Math.pow(q(),1.35);c.fillStyle=`rgba(236,236,228,${q(.12,.5)})`;c.beginPath();c.ellipse(q(6,X-6),y,q(.5,1.5),q(.5,1.9),q(0,3),0,7);c.fill()}
   for(let i=0;i<9;i++){c.fillStyle='rgba(240,238,230,.7)';c.beginPath();c.ellipse(q(20,X-20),q(30,Y*.5),q(1.4,2.6),q(1.6,4),q(0,3),0,7);c.fill()}
   const l=c.createLinearGradient(0,Y,0,Y-130);l.addColorStop(0,'rgba(205,200,186,.2)');l.addColorStop(1,'rgba(205,200,186,0)');c.fillStyle=l;c.fillRect(0,Y-130,X,130)}),.7));
  // back: hardboard panel, retaining points, hangers
  const board=mat({color:'#7a5a3c',roughness:.85,bumpMap:kit.TEX.pebble(),bumpScale:.4}),zinc=M.metal('#a9adb0',.4);
  const sh=new THREE.Shape([[-x0+.3,.3],[x0-.3,.3],[x0-.3,H-.3],[-x0+.3,H-.3]].map(q=>new THREE.Vector2(...q))),ho=new THREE.Path([[-x0+1.9,1.9],[-x0+1.9,H-1.9],[x0-1.9,H-1.9],[x0-1.9,1.9]].map(q=>new THREE.Vector2(...q)));sh.holes.push(ho);sh.isShape=true;
  b.extrude(sh,.3,[0,0,.16],raw,null,{bevel:.01});b.box(W-3.5,H-3.5,.12,[0,H/2,.2],board);
  for(const s of[-1,1]){for(let i=0;i<8;i++)b.box(.75,.3,.03,[s*(x0-2),4+i*(H-8)/7,.115],zinc,[0,0,r(-7,7)]);
   b.box(.5,1.5,.04,[s*(x0-1.1),H-11,.0],zinc);b.ring(.38,.045,[s*(x0-1.1),H-10.1,.03],zinc,[0,0,0]);for(const y of[-.4,.25])b.ball(.11,[s*(x0-1.1),H-11+y,-.01],zinc,[1,1,.4])}
  for(const s of[-1,1])for(const y of[2,H-2])b.box(.75,.3,.03,[s*3.5,y,.115],zinc,[0,0,90+r(-6,6)]);
 }));return b.g}

/** Mirror glass that shows the actual scene. It hangs on the material, not the mesh, so it survives kit.bake().
 *  Each time the glass is drawn, the scene is first drawn from the camera's mirror image, cropped to the glass, then looked up in the shader.
 *  Light probes (90 degree cameras) skip that and get the plain smooth metal. */
function realGlass({mat,THREE}){const m=mat({color:'#eef3f1',roughness:.03,metalness:1});if(m.userData.mirror)return m;m.userData.mirror=true;
 const{on,map,mtx}=reflector(m);
 m.onBeforeCompile=s=>{Object.assign(s.uniforms,{reflOn:on,reflMap:map,reflMtx:mtx});
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nuniform mat4 reflMtx;varying vec4 vRefl;').replace('#include <project_vertex>','#include <project_vertex>\nvRefl=reflMtx*modelMatrix*vec4(transformed,1.);');
  // silvered glass loses a little light and leans faintly green
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform float reflOn;uniform sampler2D reflMap;varying vec4 vRefl;').replace('#include <opaque_fragment>','if(reflOn>.5)outgoingLight=texture2DProj(reflMap,vRefl).rgb*vec3(.87,.9,.88);\n#include <opaque_fragment>')};
 m.customProgramCacheKey=()=>'mirror-glass';
 return m}
