// Chrome EZ curl bar (runs along z) with two gold cement-filled vinyl plates and star collars.
// Bend positions, tilt and length were solved from two photos at once.
export default function(kit,{w,h,d}){const{builder,M,mat,THREE,noise,pixelTex,rng}=kit,b=builder();
 const R=6,T=1.2,Z=16.75,TIP=22,BAR=.48,V=(x,y,z)=>new THREE.Vector3(x,y,z);
 // ---------- materials ----------
 const chrome=M.chrome(),cast=mat({color:'#cfd3d6',roughness:.2,metalness:1}),black=M.rubber('#141414'),grime=mat({color:'#17130d',roughness:1}),cream=mat({color:'#d9c98c',roughness:.4,metalness:.25});
 const knurl=mat({color:'#c9cdd0',roughness:.17,metalness:1,bumpScale:.8,bumpMap:pixelTex(64,64,(x,y)=>{const t=q=>Math.abs(((q%32)+32)%32/16-1);return Math.min(1,1.5*Math.min(t(x+y),t(x-y)))},{inches:.125,inchesY:.125})});
 const fade=mat({color:'#d4d8db',roughness:.13,metalness:1,bumpScale:.28,bumpMap:knurl.bumpMap});
 const base={color:'#93823f',metalness:.68,clearcoat:.1,clearcoatRoughness:.3};
 const rim=mat({...base,roughness:.38,bumpScale:.25,bumpMap:pixelTex(256,256,(x,y)=>.5+.35*noise(x,y)+.06*noise(x*7,y*7),{inches:9})});
 // ---------- plate face: embossed lettering, wear, and the radial sheen of a turned mould ----------
 const N=1536,SPAN=10,px=N/SPAN;
 const canvas=f=>{const c=document.createElement('canvas');c.width=c.height=N;const x=c.getContext('2d');f(x);const t=new THREE.CanvasTexture(c);t.anisotropy=8;return t};
 const arc=(x,s,r,mid,size,flip,gap=1.06)=>{x.font=`500 ${size*px}px Arial,sans-serif`;x.textAlign='center';x.textBaseline='middle';const a=[...s].map(q=>x.measureText(q).width*gap/px/r),tot=a.reduce((p,q)=>p+q,0);let t=mid+(flip?tot/2:-tot/2);
  [...s].forEach((q,i)=>{t+=(flip?-1:1)*a[i]/2;x.save();x.translate(N/2,N/2);x.rotate(t);x.translate(0,-r*px);if(flip)x.rotate(Math.PI);x.fillText(q,0,0);x.restore();t+=(flip?-1:1)*a[i]/2})};
 // Laid out like the photo: maker's words on arcs above and below, the weight beside the hole on both sides, all turned 44 degrees.
 const words=x=>{const D=Math.PI/180,A=44*D;arc(x,'STANDARD',3.36,A,.5);arc(x,'BARBELL PLATE',3.4,Math.PI+A,.58,true);x.save();x.translate(N/2,N/2);x.rotate(A);
  const put=(t,X,Y,q,wt)=>{x.font=`${wt} ${q*px}px Arial,sans-serif`;x.fillText(t,X*px,Y*px)};put('25',-3.2,-.36,1.1,400);put('POUNDS',-3.22,.42,.27,700);put('11.3',3.2,-.3,.72,400);put('KG',3.2,.36,.4,600);x.restore()};
 const bump=canvas(x=>{x.fillStyle='#555';x.fillRect(0,0,N,N);x.fillStyle='#e8e8e8';x.filter='blur(2.6px)';words(x);x.filter='none'});
 const tint=canvas(x=>{const g=x.createImageData(N,N),D=g.data;for(let j=0,n=0;j<N;j++)for(let i=0;i<N;i++,n+=4){const X=(i-N/2)/px,Y=(j-N/2)/px,r=Math.hypot(X,Y),e=Math.min(1,Math.max(0,(4.75-r)/.7)),hub=Math.exp(-((r-1.2)**2)/.07),s=1+e*(.045*noise(i*.12,j*.12)-.02+.02*noise(i*.9,j*.9))-hub*.42;D[n]=255*Math.min(1,s*.98);D[n+1]=255*Math.min(1,s*(.93+.07*e));D[n+2]=255*Math.min(1,s*(.705+.295*e));D[n+3]=255}x.putImageData(g,0,0);
  x.globalAlpha=.17;x.fillStyle='#fff6d8';x.filter='blur(1px)';words(x);x.filter='none';const r=rng(41);x.lineCap='round';for(let i=0;i<26;i++){const a=r(0,6.28),q=r(1.8,4.5)*px,X=N/2+Math.cos(a)*q,Y=N/2+Math.sin(a)*q,t=r(0,6.28),l=r(6,60);x.globalAlpha=r(.08,.28);x.strokeStyle=r()<.6?'#fffbe8':'#4a3f22';x.lineWidth=r(.8,2.2);x.beginPath();x.moveTo(X,Y);x.lineTo(X+Math.cos(t)*l,Y+Math.sin(t)*l);x.stroke()}});tint.colorSpace=THREE.SRGBColorSpace;
 const dir=(()=>{const n=128,c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d'),g=x.createImageData(n,n);for(let j=0,k=0;j<n;j++)for(let i=0;i<n;i++,k+=4){const X=i+.5-n/2,Y=n/2-j-.5,l=Math.hypot(X,Y);g.data.set([127.5+127.5*X/l,127.5+127.5*Y/l,255*Math.min(1,Math.max(0,(4.5-l/n*SPAN)/1.3)),255],k)}x.putImageData(g,0,0);return new THREE.CanvasTexture(c)})();
 const face=mat({...base,color:'#968c5c',roughness:.38,map:tint,bumpMap:bump,bumpScale:3.4,anisotropy:.6,anisotropyMap:dir});
 // ---------- plate, axis along y, built once and turned into place ----------
 const FR=4.6,prof=[[.56,T-.18],[.6,T-.08],[.72,T-.06],[1.6,T-.05]];
 for(const r of[2.5,4.1])prof.push([r-.06,T-.03],[r-.036,T],[r-.014,T+.028],[r+.014,T+.028],[r+.036,T],[r+.06,T-.03]);prof.push([4.4,T-.012],[FR,T]);
 const planar=g=>{const p=g.attributes.position,u=g.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,.5+p.getX(i)/SPAN,.5-p.getZ(i)/SPAN);return g};
 const faceGeo=planar(new THREE.LatheGeometry(prof.map(q=>new THREE.Vector2(...q)).reverse(),112)); // same segments as the rim, so no cracks between them
 const edge=[];for(let i=-16;i<=16;i++){const t=i/16*Math.PI/2,c=Math.cos(t)**.84,s=Math.sign(t)*Math.abs(Math.sin(t))**.84;edge.push([FR+(R-FR-.02)*c,T*s]);if(i===0)edge.pop()}
 edge.splice(16,0,[R-.02,-.06],[R-.018,-.035],[R,-.02],[R,.02],[R-.018,.035],[R-.02,.06]);
 const rimGeo=new THREE.LatheGeometry(edge.map(q=>new THREE.Vector2(...q)),112);{const u=rimGeo.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*36,u.getY(i)*5);const n=rimGeo.attributes.normal,m=edge.length;for(let i=0;i<n.count;i++)if(i%m===0||i%m===m-1)n.setXYZ(i,0,i%m?1:-1,0)} // rim flows into the face without a crease
 const nub=new THREE.SphereGeometry(1,16,10);{const p=nub.attributes.position;for(let i=0;i<p.count;i++){const q=[p.getX(i),p.getY(i),p.getZ(i)],l=q.reduce((a,v)=>a+Math.abs(v)**4,0)**(-1/4);p.setXYZ(i,...q.map(v=>v*l))}nub.computeVertexNormals()} // squarish lug;
 const plate=(z,spin,worn)=>b.group([0,R,z],[90,0,0],()=>{b.group([0,0,0],[0,spin,0],()=>{b.add(rimGeo,rim);
   for(const s of[1,-1])b.group([0,0,0],[0,0,s>0?0:180],()=>{b.add(faceGeo,face);
    b.lathe([[1.07,T-.07],[1.05,T-.02],[1.01,T],[.62,T]],[0,0,0],rim,null,48); // raised boss round the hole
    [...(s===worn?'cgdcgdccdcgd':worn>0?'dgddgdcddgdd':'ggdgggdggdgg')].forEach((q,i)=>{const j=rng(i*71+spin*spin+(s>0?9:500)+1),_=j()+j(),a=i/12*6.283+.2+j(-.05,.05),k=j(.88,1.08),rr=1.24+j(-.03,.04);
     const e=b.add(nub,q==='c'?cream:q==='g'?rim:grime,[Math.sin(a)*rr,T-.06,Math.cos(a)*rr]);e.scale.set(.215*k,q==='d'?.028:.085,.25*k);e.rotation.y=a+j(-.15,.15)})}); // lugs: whole, worn to cream, or broken out leaving a dark pocket
   b.cyl(.6,T*2-.2,[0,0,0],grime,null,{open:true,seg:32});
   b.box(.24,.1,.16,[0,.02,R-.03],rim)})}); // moulding sprue on the rim
 plate(Z,0,-1);plate(-Z,-70,1);
 // ---------- the bent bar ----------
 const a=.3,P=(y,z)=>V(Math.sin(a)*y,R+Math.cos(a)*y,z),corner=[[0,Z-1.1],[.59,10.15],[-1.53,5.3],[.5,0],[-1.53,-5.3],[.59,-10.15],[0,-Z+1.1]],cut=[0,.75,.8,3.4,.8,.75,0];
 const pts=[];corner.forEach((c,i)=>{const p=P(...c);if(!i||i===6){pts.push(p);return}const A=P(...corner[i-1]).sub(p).normalize().multiplyScalar(cut[i]).add(p),B=P(...corner[i+1]).sub(p).normalize().multiplyScalar(cut[i]).add(p),q=new THREE.QuadraticBezierCurve3(A,p,B);for(let k=0;k<=12;k++)pts.push(q.getPoint(k/12))});
 const run=(z0,z1,m,r)=>{const at=z=>{for(let i=1;i<pts.length;i++)if(pts[i].z<=z){const t=(pts[i-1].z-z)/(pts[i-1].z-pts[i].z);return pts[i-1].clone().lerp(pts[i],t)}return pts.at(-1).clone()};
  const c=new THREE.CurvePath();let was=at(z0);for(const p of pts)if(p.z<z0-.02&&p.z>z1+.02){c.add(new THREE.LineCurve3(was,p));was=p}c.add(new THREE.LineCurve3(was,at(z1)));const L=c.getLength(),n=Math.max(1,Math.round(L*5)),g=new THREE.TubeGeometry(c,n,r,24,false),u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*L,u.getY(i)*3);b.add(g,m)};
 for(const[a,c,m]of[[Z-1.1,10.72,chrome],[10.72,10.55,fade],[10.55,3.2,knurl],[3.2,3.03,fade],[3.03,-3.03,chrome],[-3.03,-3.2,fade],[-3.2,-10.55,knurl],[-10.55,-10.72,fade],[-10.72,-Z+1.1,chrome]])run(a,c,m,BAR);
 // ---------- ends: inner stop collar, sleeve, thread, star collar ----------
 const star=new THREE.Shape();star.isShape=true;for(let i=0;i<6;i++){const q=i/6*Math.PI*2,at=(r,t)=>[r*Math.cos(q+t),r*Math.sin(q+t)];[at(.8,-.36),at(1.2,-.22),at(1.25,-.17),at(1.25,.17),at(1.2,.22),at(.8,.36)].forEach((p,k)=>!i&&!k?star.moveTo(...p):star.lineTo(...p))}star.closePath();
 const hole=new THREE.Path();hole.absarc(0,0,.5,0,Math.PI*2,true);star.holes.push(hole);
 const end=(s,spin)=>b.group([0,R,0],[0,s>0?0:180,0],()=>{
  const I=Z-T; // inner face of the plate
  b.lathe([[.47,-.62],[.6,-.62],[.66,-.57],[.68,-.5],[.68,-.4],[.62,-.36],[.62,-.33],[.82,-.31],[.88,-.26],[.88,-.12],[.84,-.07]],[0,0,I+.06],chrome,[90,0,0],40);
  b.lathe([[.5,-.07],[.93,-.07],[.96,-.03],[.96,.06],[.9,.1],[.5,.1]],[0,0,I+.04],black,[90,0,0],32);
  b.bar([0,0,I-.1],[0,0,Z+T+.3],.485,chrome,{seg:28});
  const O=Z+T,z0=O+.2,L=TIP-z0,p=.21; // thread: a real helix
  b.surface((u,v)=>{const z=z0+v*(L-.05),q=u*Math.PI*2,f=((z/p+u)%1+1)%1,t=Math.abs(f*2-1),k=Math.min(1,Math.max(0,(t-.25)*2.2)),c=Math.min(1,(TIP-z)/.16),r=Math.min(.395+.095*k,.36+.13*c);return[Math.cos(q)*r,Math.sin(q)*r,z]},cast,26,170);
  b.lathe([[0,.012],[.06,0],[.1,.02],[.37,.02],[.375,-.06]].reverse(),[0,0,TIP-.02],chrome,[90,0,0],28);
  b.lathe([[.5,-.02],[.94,-.02],[.97,.02],[.97,.13],[.93,.16],[.5,.16]],[0,0,O],black,[90,0,0],32);
  b.group([0,0,O+.16],[0,0,spin],()=>{b.extrude(star,.5,[0,0,.25],cast,null,{bevel:.05,seg:10});
   b.lathe([[.8,0],[.8,.06],[.74,.2],[.7,.24],[.56,.24],[.5,.16],[.46,0]],[0,0,.48],cast,[90,0,0],36)})});
 end(1,12);end(-1,38);
 return b.g}
