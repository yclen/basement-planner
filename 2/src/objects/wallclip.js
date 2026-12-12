// Red-rimmed round wall clock with a cartoon face, and an eight-sided dry-erase/cork board with loose papers, magnets and a marker.
// The "to do" frame hides the clock's lower half and the left side of the board. Wall is at z = -d/2.
export default function(kit,{w,h,d}){const{builder,M,mat,drawTex,THREE,rng,TEX,noise}=kit,b=builder(),Z=-d/2,S=(a,c,t)=>{t=Math.min(1,Math.max(0,(t-a)/(c-a)));return t*t*(3-2*t)};
 const black=M.plastic('#131315',.42),silver=M.metal('#c9cdd0',.22),glass=mat({color:'#26384a',opacity:.07,transparent:true,roughness:.04,depthWrite:false}),
  white=mat({color:'#e9e8e4',roughness:.24,roughnessMap:TEX.smudge()}),red=mat({color:'#4a0309',roughness:.3,clearcoat:.5,clearcoatRoughness:.2}),
  cork=mat({color:'#54300c',roughness:.95,bumpMap:TEX.grain(),bumpScale:1.6}),magnet=mat({color:'#030304',roughness:.85});

 // ---------- clock ----------
 const R=4.25,cx=-8.3,cy=22.45;
 const face=drawTex(1024,1024,(c,W)=>{const q=rng(9);let g;
  g=c.createRadialGradient(680,470,30,512,512,540);g.addColorStop(0,'#3a7f9f');g.addColorStop(.5,'#1f629b');g.addColorStop(1,'#153f7c');c.fillStyle=g;c.fillRect(0,0,W,W);
  for(let i=0;i<500;i++){const a=q(0,6.28),r=q(0,520);c.fillStyle=`rgba(${q()>.5?'160,210,230':'20,60,120'},.035)`;c.beginPath();c.ellipse(512+r*Math.cos(a),512+r*Math.sin(a),q(10,60),q(6,24),q(0,3),0,7);c.fill()}
  // swirls of cloud low on the dial
  c.strokeStyle='rgba(150,200,220,.22)';c.lineWidth=5;c.lineCap='round';for(const[x,y,s]of[[790,470,1],[820,560,.8],[200,640,.9],[760,760,1.1]]){c.beginPath();c.arc(x,y,34*s,2.6,6.6);c.arc(x+52*s,y+8,24*s,3.4,7);c.stroke()}
  // chunky cartoon numerals
  c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';
  for(let n=1;n<=12;n++){const a=(n===10?-1.19:n*Math.PI/6),x=512+(n===12?-8:0)+400*Math.sin(a),y=512-400*Math.cos(a);c.save();c.translate(x,y);c.rotate([0,.07,.14,.08,-.05,.06,0,-.07,.06,-.05,-.04,-.02,.05][n]);c.scale(n===12?.88:n>9?.74:.9,n===12?1.22:1.1);
   c.font='900 112px "Arial Black",Impact,sans-serif';const t=n===12;c.lineWidth=30;c.strokeStyle=t?'rgba(190,120,60,.45)':'rgba(120,50,70,.4)';c.strokeText(n,0,4);c.lineWidth=20;c.strokeStyle=t?'#b9763a':'#7d3443';c.strokeText(n,0,4);c.lineWidth=6;c.strokeStyle=t?'#6e2c1c':'#4d1421';c.strokeText(n,0,4);c.fillStyle=t?'#c07a25':'#8f2e2c';c.fillText(n,0,4);c.restore()}
  // figure: yellow hat, long face turned down, hands up on the left, dark bird on the right arm
  const P=(pts,f,s,lw=5)=>{c.beginPath();c.moveTo(...pts[0]);for(let i=1;i<pts.length;i++){const p=pts[i];p.length===2?c.lineTo(...p):p.length===4?c.quadraticCurveTo(...p):c.bezierCurveTo(...p)}c.closePath();if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=lw;c.stroke()}};
  const line='rgba(40,44,58,.55)',lg=(x0,y0,x1,y1,...k)=>{const g=c.createLinearGradient(x0,y0,x1,y1);k.forEach((q,i)=>g.addColorStop(i/(k.length-1),q));return g},shade=(x,y,rx,ry,col,a=0)=>{c.save();c.translate(x,y);c.rotate(a);c.scale(rx,ry);const g=c.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,col);g.addColorStop(1,col.replace(/[\d.]+\)$/,'0)'));c.fillStyle=g;c.beginPath();c.arc(0,0,1,0,7);c.fill();c.restore()};
  // work shirt and blue bib overalls, mostly behind the frame
  P([[452,500],[400,520,372,590],[350,720,352,838],[512,900,700,826],[704,690,676,580],[650,510,590,492]],lg(350,600,700,640,'#a89a7c','#cfc2a2','#9c8f74'),line,4);
  P([[436,640],[520,664,622,632],[640,740,652,846],[520,890,404,858],[410,740,436,640]],lg(400,700,650,720,'#1d3350','#34557c','#1c304c'),line,4);
  for(const[x,y,X,Y]of[[440,646,448,516],[618,638,604,502]]){c.strokeStyle='#27436a';c.lineWidth=26;c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke();c.fillStyle='#b08a3a';c.beginPath();c.arc(x,y+8,10,0,7);c.fill()}
  P([[478,700],[530,710,584,696],[586,740,580,772],[532,786,484,776]],null,'rgba(150,175,205,.45)',4);
  // dark hair falling to the left of the face
  P([[446,330],[420,400,410,470],[440,512,512,500],[540,470,500,400],[490,350,446,330]],lg(415,400,520,400,'#22364c','#1d2836'));shade(450,420,26,70,'rgba(70,100,130,.5)',.2);
  // long face tipped down to the right
  P([[478,346],[476,392,500,430],[520,462,548,462],[576,452,580,404],[582,360,570,326],[520,322,478,346]],lg(478,380,584,400,'#9c7a6c','#c9a78e','#a5836f'),line,3);
  P([[540,366],[562,400,568,420],[560,430,546,424],[538,396,540,366]],'rgba(228,198,172,.55)');shade(508,420,22,40,'rgba(95,55,55,.4)',-.4);shade(520,372,18,10,'rgba(40,28,40,.7)',-.15);shade(562,366,12,9,'rgba(40,28,40,.65)',-.15);
  c.strokeStyle='rgba(95,40,40,.7)';c.lineWidth=5;c.beginPath();c.moveTo(534,440);c.quadraticCurveTo(550,445,564,436);c.stroke();
  // yellow hat with a soft point, brim shadow arching over the brow
  P([[436,360],[426,262,470,216],[500,186,520,190],[552,222,574,300],[580,318,584,326],[530,296,486,312],[452,330,436,360]],lg(430,230,580,330,'#a88f3e','#d2bb62','#b69748'),line,3);shade(480,256,26,44,'rgba(240,224,150,.55)',.35);
  c.strokeStyle='rgba(120,92,40,.5)';c.lineWidth=5;c.beginPath();c.moveTo(514,196);c.quadraticCurveTo(528,240,532,296);c.stroke();
  P([[436,362],[456,322,496,306],[540,294,588,322],[592,338,584,346],[540,320,500,330],[462,344,436,362]],'#1e2838');P([[494,196],[508,168,534,192],[514,200,494,196]],'#2b7a76');
  // raised hand: two pale fingers curling toward each other, palm and sleeve under them
  P([[392,650],[300,640,262,560],[268,520,300,500],[360,540,400,500],[452,540,470,600],[440,650,392,650]],lg(270,520,450,640,'#b7a888','#8b7d62'),line,4);
  P([[282,322],[316,346,322,400],[324,450,312,500],[296,530,262,520],[270,470,290,440],[304,390,282,322]],lg(270,320,320,520,'#d8bd7c','#c59a63','#b07f5c'),'rgba(90,50,40,.4)',3);
  P([[352,336],[372,376,378,420],[392,460,412,500],[396,530,362,522],[346,470,348,420],[342,380,352,336]],lg(350,340,400,520,'#cf9f80','#b98468','#a37258'),'rgba(90,50,40,.4)',3);
  P([[262,512],[300,470,330,492],[372,470,414,498],[410,560,350,580],[280,574,262,512]],'#b5855f','rgba(90,50,40,.35)',3);
  // folded arm in a pale sleeve with a dark bird sitting on it
  P([[500,492],[560,440,640,420],[720,396,772,440],[786,500,730,524],[620,560,512,548],[494,520,500,492]],lg(520,430,560,550,'#cdc1a6','#a8997c'),line,3);shade(640,500,90,20,'rgba(90,78,62,.4)',-.12);c.strokeStyle='rgba(95,82,66,.5)';c.lineWidth=4;for(const x of[590,656,704]){c.beginPath();c.moveTo(x,436);c.quadraticCurveTo(x+16,460,x+4,492);c.stroke()}
  P([[650,306],[680,342,728,364],[734,396,700,418],[676,440,650,418],[626,380,650,306]],lg(630,320,730,420,'#3a4650','#1b232b'),'rgba(15,20,26,.6)',3);shade(676,380,16,34,'rgba(105,118,128,.5)',-.5);c.strokeStyle='#2a2520';c.lineWidth=6;c.beginPath();c.moveTo(672,424);c.lineTo(668,446);c.stroke();
  c.lineWidth=20;c.strokeStyle='rgba(10,25,60,.35)';c.beginPath();c.arc(512,512,506,0,7);c.stroke()});
 b.group([cx,cy,Z],null,()=>{
  b.cyl(R-.25,.4,[0,0,.22],black,[90,0,0],{seg:64});
  b.lathe([[R-.2,.04],[R-.04,.1],[R,.24],[R,.72],[R-.05,.92],[R-.17,1.06],[R-.34,1.12],[R-.5,1.1],[R-.64,1.0],[R-.72,.86],[R-.78,.62],[R-.8,.45]],[0,0,0],red,[90,0,0],128);
  b.add(new THREE.CircleGeometry(R-.76,96),M.picture(face,.55),[0,0,.5]);
  b.ring(R-.79,.035,[0,0,.66],red,[0,0,0]);
  b.lathe([[0,.98],[1.2,.965],[2.4,.92],[3.1,.86],[R-.75,.76]],[0,0,0],glass,[90,0,0],72);
  // hands sit in the half the frame hides
  for(const[a,l,t]of[[122,1.7,.13],[226,2.5,.09]])b.group([0,0,.58+t*.2],[0,0,-a],()=>{b.extrude([[-t/2,-.22],[t/2,-.22],[t*.6,l*.7],[0,l],[-t*.6,l*.7]],.03,[0,0,0],black,null,{bevel:.008})});
  b.cyl(.12,.12,[0,0,.64],black,[90,0,0],{seg:24})});

 // ---------- board ----------
 const X=x=>x/63.6-4.02,Y=y=>28.9-y/63.6; // close-up picture position -> inches
 const L=-.95,Rr=8.85,T=26.1,B=9.2,cX=2.05,cY=2.15,F=Z+.5,oct=(k,lo=B)=>[[L+k+cX,B+k],[Rr-k-cX,B+k],[Rr-k,B+k+cY],[Rr-k,T-k-cY],[Rr-k-cX,T-k],[L+k+cX,T-k],[L+k,T-k-cY],[L+k,B+k+cY]];
 b.extrude(oct(.04),.36,[0,0,Z+.27],black,null,{bevel:.05});
 const split=12.4,k=.1;
 b.extrude([[L+k,split],[Rr-k,split],[Rr-k,T-k-cY],[Rr-k-cX,T-k],[L+k+cX,T-k],[L+k,T-k-cY]],.08,[0,0,F-.03],white,null,{bevel:.02});
 b.extrude([[L+k,split-.03],[Rr-k,split-.03],[Rr-k,B+k+cY],[Rr-k-cX,B+k],[L+k+cX,B+k],[L+k,B+k+cY]],.06,[0,0,F-.03],cork,null,{bevel:.015});

 // ---------- one sheet of artwork for every paper ----------
 const q=rng(41),scrib=(c,x,y,l,a,col,lw)=>{c.strokeStyle=col;c.lineWidth=lw;c.beginPath();for(let i=0;i<=l/3;i++){const X=x+i*3,Yy=y+q(-a,a);i?c.lineTo(X,Yy):c.moveTo(X,Yy)}c.stroke()};
 const REG={top:[0,0,1024,900],form:[1024,0,1024,1000],slip:[0,900,1024,620],back:[1024,1000,500,500],gold:[1540,1000,500,500],ivory:[0,1530,1024,510],backy:[1024,1540,500,500]};
 const atlas=drawTex(2048,2048,(c)=>{c.lineCap=c.lineJoin='round';const fill=(r,col,j)=>{const[x,y,W,H]=REG[r];c.fillStyle=col;c.fillRect(x,y,W,H);for(let i=0;i<90;i++){c.fillStyle=`rgba(${q()>.5?'255,255,255':'110,90,60'},${j})`;c.beginPath();c.ellipse(x+q(60,W-60),y+q(60,H-60),q(20,60),q(10,50),q(0,3),0,7);c.fill()}};
  fill('top','#e8e6e1',.02);fill('form','#ece8dc',.015);fill('slip','#bd8c00',.012);fill('back','#dfdcd4',.02);fill('gold','#b98600',.012);fill('ivory','#d5cbb8',.03);fill('backy','#9c6c00',.012);
  // top note: greyer middle panel between its two folds, and an ink scrawl that spells nothing
  let g=c.createLinearGradient(0,0,1024,0);for(const[t,a]of[[0,0],[.262,0],[.272,.34],[.31,.27],[.56,.22],[.63,.3],[.69,.1],[1,.05]])g.addColorStop(t,`rgba(92,82,70,${a})`);c.fillStyle=g;c.fillRect(0,0,1024,900);
  for(const[lw,al]of[[15,.9],[8,1]]){c.strokeStyle=`rgba(16,15,78,${al})`;c.lineWidth=lw;c.beginPath();c.moveTo(372,470);c.bezierCurveTo(392,540,440,470,462,430);c.bezierCurveTo(470,560,420,730,372,700);c.bezierCurveTo(350,650,470,560,540,500);
   for(const[x,y,w]of[[560,455,34],[612,500,40],[668,440,30],[716,492,44],[775,436,36],[836,478,40],[890,430,30],[945,470,36]]){c.quadraticCurveTo(x-w*.9,y-42,x,y-30);c.quadraticCurveTo(x+w*.2,y+46,x+w*.75,y-12)}c.stroke()}
  // printed form: tinted upper part, rules, grey blocks instead of words
  const[fx,fy,fw,fh]=REG.form;g=c.createLinearGradient(fx,0,fx+fw,0);g.addColorStop(0,'rgba(190,195,180,.35)');g.addColorStop(1,'rgba(226,190,105,.6)');c.fillStyle=g;c.fillRect(fx,fy,fw,520);c.fillStyle='rgba(252,251,248,.75)';c.fillRect(fx,fy+520,fw,480);
  c.strokeStyle='rgba(150,160,150,.25)';c.lineWidth=2;for(let i=0;i<26;i++){c.beginPath();for(let x=0;x<=fw;x+=16)c.lineTo(fx+x,fy+14+i*19+5*Math.sin(x*.03+i));c.stroke()}
  const ln=(y,x0=0,x1=fw-40,lw=4,col='#55534f')=>{c.strokeStyle=col;c.lineWidth=lw;c.beginPath();c.moveTo(fx+x0,fy+y);c.lineTo(fx+x1,fy+y);c.stroke()},txt=(x,y,l,lw=7,col='rgba(60,58,58,.75)')=>{c.setLineDash([9,5,17,6,13,5]);ln(y,x,x+l,lw,col);c.setLineDash([])};
  ln(8,0,fw,6,'#6f6c66');txt(160,70,210,8);txt(170,98,190);txt(480,62,170);txt(640,84,120);txt(890,70,60,9);txt(820,135,80,9);txt(780,190,110,9);txt(130,170,200);txt(130,196,150);txt(130,235,230);txt(120,262,170);ln(290,330,fw-30,3);txt(130,310,120,9,'rgba(60,60,70,.55)');txt(130,330,120,9,'rgba(60,60,70,.55)');
  txt(480,400,290,6);ln(440,0,fw-50,4);txt(150,470,160);txt(480,470,200,8);ln(525,0,fw-40,5);txt(130,560,90);txt(390,575,160,12,'rgba(60,60,60,.55)');txt(850,560,70);txt(130,600,120);ln(640,0,fw-80,4);ln(656,0,fw-80,7,'#4a4846');txt(770,612,130,16,'rgba(70,70,70,.5)');
  // yellow slip: boxed block of small print
  const[sx,sy,sw,sh]=REG.slip;c.strokeStyle='#7a5a20';c.lineWidth=4;c.strokeRect(sx-20,sy+205,sw-60,300);for(let i=0;i<13;i++){if(i===6)continue;c.setLineDash([11,4,23,5,16,4,7,5]);c.lineWidth=7;c.strokeStyle='rgba(82,58,20,.8)';c.beginPath();c.moveTo(60,sy+228+i*21);c.lineTo(i%5===4?640:930,sy+228+i*21);c.stroke()}c.setLineDash([]);
  // small print on the yellow strip
  const[ox,oy]=REG.gold;for(let i=0;i<4;i++){c.setLineDash([12,5,20,6]);c.lineWidth=7;c.strokeStyle='rgba(80,56,20,.65)';c.beginPath();c.moveTo(ox+20,oy+190+i*34);c.lineTo(ox+170+i%2*40,oy+190+i*34);c.stroke()}c.setLineDash([]);
 });
 const pap=mat({map:atlas,roughness:.82});
 const sheet=(r,f,nu=30,nv=24,bk='back')=>{for(const flip of[0,1]){const e=b.surface((u,v)=>{const p=f(flip?1-u:u,v);if(flip)p[2]-=.012;return p},pap,nu,nv),a=e.geometry.attributes.uv,[x,y,W,H]=REG[flip?bk:r],m=4;for(let i=0;i<a.count;i++)a.setXY(i,(x+m+a.getX(i)*(W-2*m))/2048,1-(y+m+(1-a.getY(i))*(H-2*m))/2048)}};
 const mix=(a,c,t)=>a+(c-a)*t,quad=(p,u,v)=>{const[tl,tr,br,bl]=p;return[mix(mix(bl[0],br[0],u),mix(tl[0],tr[0],u),v),mix(mix(bl[1],br[1],u),mix(tl[1],tr[1],u),v)]};
 const wob=(x,y,a=.03)=>a*noise(x*9+40,y*9+90);
 // long ivory sheet at the back, hanging past the bottom edge
 sheet('ivory',(u,v)=>{const[x,y]=quad([[X(330),Y(640)],[X(692),Y(640)],[X(655),Y(1362)],[X(290),Y(1372)]],u,v);return[x,y,F+.05+.05*(1-v)+wob(x,y,.015)+.1*S(9.6,7.3,y)*u]});
 // white sheet under the form
 sheet('back',(u,v)=>{const[x,y]=quad([[X(300),Y(700)],[X(738),Y(745)],[X(694),Y(1045)],[X(260),Y(1010)]],u,v);return[x,y,F+.1+wob(x,y,.015)]},16,12);
 // yellow strip
 sheet('gold',(u,v)=>{const[x,y]=quad([[X(270),Y(652)],[X(655),Y(646)],[X(650),Y(850)],[X(265),Y(850)]],u,v);return[x,y,F+.13+wob(x,y,.012)]},16,10,'backy');
 // yellow slip of small print at the bottom, its free corner lifting off the wall
 sheet('slip',(u,v)=>{const[x,y]=quad([[X(180),Y(1020)],[X(628),Y(1040)],[X(603),Y(1370)],[X(170),Y(1358)]],u,v),e=S(10.4,7.3,y);return[x,y,F+.15+wob(x,y,.02)+e*(.1+.24*u*u)]},30,24,'backy');
 // form: held by its magnet, lower right corner curls out
 sheet('form',(u,v)=>{let[x,y]=quad([[X(215),Y(694)],[X(737),Y(760)],[X(690),Y(1210)],[X(200),Y(1155)]],u,v);const r=.2,du=(u-(1-r))/r,dv=((r*.95)-v)/(r*.95);
   if(du>0&&dv>0){const m=Math.max(du,dv),l=Math.hypot(du,dv)||1,s=m/l;const[a,c]=quad([[X(215),Y(694)],[X(737),Y(760)],[X(690),Y(1210)],[X(200),Y(1155)]],1-r+r*du*s,r*.95*(1-dv*s));x=a;y=c}
   const e=S(14.5,10,y);return[x,y,F+.2+wob(x,y,.03)+e*(.12+.8*S(.35,1,u)**1.5)]},44,40);
 // top note: flat left part tucked under the magnet, right part springs out toward the room
 sheet('top',(u,v)=>{const x0=X(143),flat=X(455)-x0,len=8.15,s=u*len,y0=mix(Y(660),Y(268),v);let x,z=F+.1+.05*(1-v);if(s<flat)x=x0+s;else{const t=(s-flat)/(len-flat),a=1.12;x=x0+flat+2.35*(t-.1*t*t);z+=1.13*(t*t*(1.9-.9*t))}
   const lift=.15*Math.min(s,flat)+.1*Math.max(0,s-flat)*.3;z+=.1*Math.max(0,1-Math.abs(s-2.16)/.5)+wob(s,y0,.03);return[x+.18*(1-v)*(1-u),y0+lift-.5*u*(1-v)*(1-u*.4),z]},64,36);

 // ---------- magnets, marker, odds and ends ----------
 const mag=(x,y,z,m)=>{b.lathe([[0,.2],[.5,.2],[.58,.185],[.625,.14],[.635,.08],[.625,0],[0,0]],[X(x),Y(y),z],m,[90,0,0],56);if(m===magnet)b.ring(.5,.012,[X(x),Y(y),z+.2],m,[0,0,0])};
 mag(432,282,F+.3,magnet);mag(755,330,F+.03,magnet);mag(482,777,F+.27,magnet);
 b.lathe([[0,.13],[.44,.13],[.5,.17],[.57,.2],[.63,.17],[.65,.09],[.64,0],[0,0]],[X(750),Y(677),F+.03],silver,[90,0,0],56);
 b.rbox(.5,.62,.08,.035,[X(495),Y(893),F+.27],white,[0,0,-6]);
 b.rbox(1.35,1.1,.04,.02,[X(296),Y(690),F+.16],black,[0,0,4]);
 b.rbox(.42,.1,.05,.02,[X(634),Y(1212),F+.17],black,[0,0,-2]);
 // dry-erase marker resting on the top edge
 b.group([X(493),Y(154),Z+.42],[0,0,3],()=>{const g=(p,m)=>b.lathe(p,[0,0,0],m,[0,0,-90],40);
  g([[0,-2.56],[.2,-2.56],[.25,-2.5],[.26,-2.32],[.3,-2.3],[.3,-2.2]],black);g([[.3,-2.3],[.335,-2.24],[.335,.26],[.3,.34],[.27,.36]],white);
  g([[.3,.3],[.355,.34],[.37,.42],[.37,.62],[.35,.66],[.345,2.1],[.36,2.16],[.36,2.36],[.3,2.5],[.15,2.56],[0,2.57]],black);
  for(let i=0;i<14;i++)b.box(1.3,.02,.045,[1.38,.352*Math.sin(i/14*6.283),.352*Math.cos(i/14*6.283)],black,[-i/14*360,0,0]);
  b.rbox(.9,.12,.06,.025,[.95,0,.38],black)});
 // handwriting left on the board: unreadable marks
 const ink=drawTex(700,1024,(c)=>{c.lineCap='round';c.scale(1024/13.7,1024/13.7);const px=(x,y)=>[X(x)-L,T-Y(y)],w=(x,y,l,a=.07,lw=.035)=>{const[p,r]=px(x,y);c.strokeStyle='rgba(38,36,46,.88)';c.lineWidth=lw;let i=0;while(i<l){c.beginPath();const s=q(.08,.13);c.ellipse(p+i+s/2,r+q(-.02,.02),s*.5,a*q(.8,1.4),q(-.4,.4),q(0,2),q(3.5,7));c.stroke();if(q()>.4){c.beginPath();c.moveTo(p+i+s,r-a*1.3);c.lineTo(p+i+s*.9,r+a*1.2);c.stroke()}i+=s+.06}},r=(x,y,l)=>{const[p,s]=px(x,y);c.lineWidth=.035;c.beginPath();c.moveTo(p,s);c.lineTo(p+l,s-.05);c.stroke()};
  w(630,440,.85,.1);w(622,476,.65,.09);r(630,500,.55);w(625,526,.65,.09);w(624,568,.65,.1);r(615,592,.8);w(622,606,.55,.09);w(745,760,.6,.1);w(752,902,.55,.08);w(728,946,.5,.07);r(728,958,.5)});
 b.plane(13.7*700/1024,13.7,[L+13.7*700/2048,T-6.85,F+.025],M.decal(ink,.5));
 return b.g}
