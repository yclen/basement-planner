// X-ray silhouette range target: thin paper with splatter hits, held by a strip of clear tape and two oval stickers.
// The print is laid out in units of 1/100 inch, origin at the paper's top left corner, y down.
export default function(kit,{w,h,d}){const {builder,mat,TEX,THREE,drawTex,rng,noise}=kit;const b=builder();
 const PW=1130,PH=1760,BOT=1856,X=u=>(u-565)/100,Y=v=>(BOT-v)/100,WALL=-d/2;
 const S1=[559,98,206,133],S2=[560,1732,203,121];
 const FONT='"Arial Narrow","Helvetica Neue",Arial,sans-serif',RED='#80000b',INK='#0c0e0f';
 // hits: x, y, splatter radius, 1 = bright white, 0 = creamy
 const HITS=[[575,436,17,0],[565,490,32,0],[570,687,30,0],[500,812,16,1],[577,838,30,0],[641,879,27,0],[621,925,23,0],[605,961,23,0],[651,965,36,0],[715,1022,32,0],[795,917,33,1],[908,992,32,1],[602,1078,26,0],[615,1223,27,0],[825,1195,34,1],[285,891,18,1],[655,1577,18,1]];

 // ---------- how the sheet hangs ----------
 const sm=(a,c,x)=>{x=Math.min(1,Math.max(0,(x-a)/(c-a)));return x*x*(3-2*x)};
 const lift=(u,v)=>{const U=u/PW,V=v/PH;
  let z=.035+.15*Math.pow(1-sm(0,.45,U),1.4)*(.55+.45*Math.sin(V*3.6+.5))+.07*sm(.66,1,U)*(.5+.5*Math.sin(V*7+1));
  z+=.03*sm(.12,.35,V)*sm(1,.75,V)*(1+Math.sin(V*11+U*3))*.8+.007*noise(u*.11,v*.07+30);
  const curl=(cu,cv,r,a)=>{const q=Math.max(0,1-(Math.abs(u-cu)+Math.abs(v-cv)*.85)/r);z+=a*q*q};
  curl(0,0,260,.5);curl(0,PH,230,.3);curl(PW,PH,190,.24);curl(PW,0,160,.16);
  z+=.018*Math.exp(-Math.pow((u*.55+v-250)/9,2))*sm(330,60,u);          // soft dog-ear crease at the top left
  return WALL+z};
 const clampLift=(u,v)=>lift(Math.min(PW,Math.max(0,u)),Math.min(PH,Math.max(0,v)));

 // ---------- the print ----------
 const K=2,rr=(x,a,c,e,f,r)=>{x.beginPath();x.roundRect(a,c,e,f,r)};
 const poly=(x,p)=>{x.beginPath();p.forEach((q,i)=>i?(q.length>2?x.bezierCurveTo(...q):x.lineTo(...q)):x.moveTo(...q));x.closePath()};
 const body=x=>poly(x,[[412,130],[400,60,470,24,565,24],[660,24,728,60,720,130],[719,250,700,350,684,440],[676,490,668,545,680,562],[692,582,740,592,800,616],[870,643,950,680,975,708],[1004,742,1004,800,990,862],[960,1000,905,1200,884,1330],[874,1385,868,1415,868,1428],[878,1431],[878,1448],[864,1453],[858,1560,874,1640,888,1695],[207,1695],[220,1640,231,1550,226,1453],[215,1448],[215,1431],[226,1428],[226,1400,214,1345,206,1300],[180,1150,120,950,100,868],[84,800,84,745,118,710],[150,680,235,648,310,618],[380,592,428,584,438,560],[448,540,440,470,432,430],[420,360,412,280,412,130]]);
 const heart=x=>poly(x,[[566,700],[600,690,612,725,628,765],[645,800,676,820,674,852],[670,885,640,892,618,925],[602,955,586,984,556,976],[530,968,500,935,468,922],[430,908,410,880,414,850],[420,815,462,806,490,782],[522,752,530,712,566,700]]);
 const kidney=(x,s)=>{x.save();if(s<0){x.translate(1126,0);x.scale(-1,1)}poly(x,[[428,1430],[476,1426,512,1458,506,1500],[492,1506,470,1510,458,1530],[452,1556,476,1594,508,1640],[432,1646,384,1612,364,1562],[346,1512,352,1436,428,1430]]);x.fill();x.restore()};
 const words=(x,t,a,c,size,color,W,weight='')=>{x.font=`${weight} ${size}px ${FONT}`;x.fillStyle=color;x.textAlign='left';x.textBaseline='alphabetic';W?x.fillText(t,a,c,W):x.fillText(t,a,c)};
 const COPY=['Hang the sheet flat on cardboard.','Use a safe backstop and know what lies beyond it.','Each hit leaves a bright ring around the hole.','Aim for the marked zones and add the points.','Wear eye and ear protection at all times.','Replace the sheet when the print is worn.','Keep dry and store rolled.','For indoor and outdoor ranges.'];
 const lines=(x,seed,a,c,W,n,size,lead,color)=>{const T=COPY.slice(seed%8).concat(COPY,COPY).join(' ').split(' ');let k=0;x.fillStyle=color;x.font=`${size*1.12}px ${FONT}`;x.textAlign='left';for(let i=0;i<n;i++){const end=n>1&&i===n-1?W*.7:W;let s=T[k++];while(x.measureText(s+' '+T[k]).width<=end)s+=' '+T[k++];x.fillText(s,a,c+i*lead,end)}};
 const xray=(x,color,lw)=>{x.strokeStyle=color;x.lineWidth=lw;x.lineCap='square';x.lineJoin='miter';const P=(...l)=>{x.beginPath();l.forEach((q,i)=>i?x.lineTo(...q):x.moveTo(...q));x.stroke()};
  P([0,0],[62,64]);P([62,0],[38,25]);P([24,39],[0,64]);                                   // X
  P([88,0],[136,0],[143,7],[143,25],[136,32],[98,32]);P([116,34],[146,64]);P([88,20],[88,64]); // R
  P([160,64],[191,1],[222,64]);                                                           // A without a bar
  P([224,0],[253,32],[282,0]);P([253,34],[253,64])};                                        // Y
 const outline=(x,f,c,k,seed)=>{const r=rng(seed),n=15;x.beginPath();for(let i=0;i<n;i++){const a=i/n*6.283,q=f*r(1-k,1+k);i?x.lineTo(c[0]+Math.cos(a)*q,c[1]+Math.sin(a)*q):x.moveTo(c[0]+q,c[1])}x.closePath()};
 const front=drawTex(PW*K,PH*K,(x,W,H)=>{x.scale(K,K);
  rr(x,1,1,PW-2,PH-2,30);x.clip();x.fillStyle='#eef0ee';x.fillRect(0,0,PW,PH);
  {const r=rng(4);x.globalAlpha=.035;for(let i=0;i<900;i++){x.fillStyle=r()>.5?'#8f9a9c':'#fff';x.fillRect(r(0,PW),r(0,PH),r(4,60),r(1,3))}x.globalAlpha=1}
  // pale guide boxes behind the text
  x.strokeStyle='#b9c3c6';x.lineWidth=1.4;for(const q of[[70,432,352,598],[846,648,226,548],[900,1398,160,272],[36,432,1058,0]])x.strokeRect(...q);
  // top left: brand bar, XRAY, strap line
  x.fillStyle=RED;x.fillRect(34,82,98,54);x.fillStyle='#2a2d31';x.fillRect(132,82,200,54);words(x,'SPLAT',42,121,34,'#f3dede',80,'bold');
  x.save();x.translate(156,109);x.fillStyle='#e8eaea';x.beginPath();x.arc(0,0,18,0,7);x.fill();x.fillStyle='#2a2d31';x.beginPath();for(let i=0;i<10;i++){const q=i%2?6:15,a=i*Math.PI/5-Math.PI/2;x.lineTo(Math.cos(a)*q,Math.sin(a)*q)}x.fill();x.restore();
  words(x,'REACTIVE',184,106,21,'#dfe3e3',92,'bold');words(x,'RANGE PAPER',184,127,18,'#b9bfc0',92);words(x,'12',292,124,38,'#e8eaea',34,'bold');
  x.save();x.translate(42,164);xray(x,'#23272b',13);x.restore();
  poly(x,[[34,246],[336,246],[336,268],[320,286],[34,286]]);x.fillStyle='#24282c';x.fill();words(x,'ANATOMICAL  TARGET',46,276,29,'#dfe3e3',270,'bold');
  words(x,'HIGH CONTRAST IMPACT PRINT',92,312,14,'#6d7578',185);
  words(x,'FULL SIZE',42,374,27,'#33383c',136,'bold');lines(x,11,184,358,168,1,11,14,'#5f696e');lines(x,12,184,374,168,1,11,14,'#5f696e');
  words(x,'ZONE A',84,466,19,'#4a5154',0,'bold');lines(x,13,84,482,66,1,10,14,'#69737a');lines(x,14,84,518,108,4,10,15,'#69737a');words(x,'ZONE B',84,590,17,'#5c6467');
  // top right
  x.fillStyle='#24282c';x.fillRect(740,78,216,38);words(x,'IMPACT GUIDE',776,106,27,'#e4e7e7',170,'bold');words(x,'RAPID FIRE',878,141,16,RED,76,'bold');
  words(x,'DISTANCE',736,192,18,'#4a5154',0,'bold');lines(x,15,736,210,90,2,10,15,'#69737a');lines(x,16,736,262,122,4,10,15,'#69737a');lines(x,17,736,334,122,2,10,15,'#69737a');
  // small picture of the target
  x.save();x.translate(985,84);x.scale(.0955,.0955);x.fillStyle='#2b1a22';body(x);x.fill();x.strokeStyle='#7e2c3a';x.lineWidth=16;x.stroke();x.lineWidth=22;x.strokeStyle='#6a2733';for(let i=0;i<6;i++){x.beginPath();x.moveTo(300+i*12,820+i*90);x.quadraticCurveTo(560,900+i*90,830-i*12,820+i*90);x.stroke()}x.fillStyle=RED;heart(x);x.fill();kidney(x,1);kidney(x,-1);x.fillRect(500,160,130,60);x.fillRect(540,200,50,190);x.restore();
  lines(x,18,980,96,44,1,9,12,'#5f696e');lines(x,19,1068,100,42,3,9,14,'#69737a');lines(x,20,990,262,94,1,10,12,'#5f696e');
  // scoring table
  words(x,'SCORING',964,322,22,'#33383c',94,'bold');x.fillStyle='#24282c';x.fillRect(904,334,188,24);words(x,'ZONE',962,353,18,'#e4e7e7',0,'bold');words(x,'PTS',1044,353,18,'#e4e7e7',0,'bold');
  for(let i=0;i<3;i++){const y=370+i*64;x.fillStyle='#f0c9cb';x.fillRect(907,y-9,44,62);x.fillStyle='#2b1a22';x.fillRect(911,y,36,42);x.fillStyle=RED;x.beginPath();x.ellipse(929,y+22,i===1?9:11,i===2?13:9,.4*i,0,7);x.fill();lines(x,30+i,962,y+14,82,1,11,14,'#6d7578');lines(x,34+i,962,y+29,70,1,9,14,'#7a8488');words(x,String(10-i*2),1058,y+30,26,'#33383c',0,'bold');x.fillStyle='#b9c3c6';x.fillRect(907,y+53,182,1.4)}
  x.fillStyle='#24282c';x.fillRect(904,570,186,16);lines(x,40,914,582,162,1,10,12,'#d5d9d9');lines(x,41,904,608,180,1,10,12,'#69737a');
  // right side notes, bottom left marks
  words(x,'VITAL AREA',970,1028,18,'#4a5154',78,'bold');lines(x,42,970,1046,56,1,10,14,'#69737a');lines(x,43,970,1070,88,5,10,15,'#69737a');lines(x,44,970,1142,66,1,10,15,'#69737a');
  words(x,'LOW ZONE',940,1430,18,'#4a5154',66,'bold');lines(x,45,940,1448,50,1,10,14,'#69737a');lines(x,46,940,1484,104,4,10,15,'#69737a');lines(x,47,940,1552,86,1,10,15,'#69737a');
  lines(x,48,44,1524,98,3,9,13,'#69737a');x.fillStyle='#24282c';x.fillRect(44,1558,36,28);x.fillRect(88,1558,44,28);x.fillRect(140,1558,26,28);x.fillStyle='#e6e9e9';x.fillRect(50,1564,24,16);words(x,'RT',96,1580,22,'#e6e9e9',0,'bold');x.fillRect(146,1566,14,4);x.fillRect(146,1574,14,4);
  words(x,'MADE FOR RANGE USE',48,1630,13,'#6d7578',106);{const r=rng(9);x.fillStyle='#1d2023';for(let p=46;p<160;){const q=r(1.2,4.4);x.fillRect(p,1642,q,32);p+=q+r(1.4,3.8)}}lines(x,49,52,1686,96,1,9,12,'#4a5154');

  // the silhouette with its faint skeleton
  x.save();body(x);x.fillStyle=INK;x.fill();x.clip();
  const soft=(c,e,R,r2,col,rot=0)=>{x.save();x.translate(c,e);x.rotate(rot);x.scale(1,r2/R);const g=x.createRadialGradient(0,0,0,0,0,R);g.addColorStop(0,col);g.addColorStop(.35,col);g.addColorStop(1,col.replace(/[^,]+\)$/,'0)'));x.fillStyle=g;x.beginPath();x.arc(0,0,R,0,7);x.fill();x.restore()};
  for(const s of[-1,1]){soft(565+s*205,880,170,290,s>0?'rgba(66,52,78,.34)':'rgba(58,62,68,.34)',-s*.12);soft(565+s*200,1310,170,120,'rgba(52,62,68,.33)',s*.5)}
  soft(590,1130,130,170,'rgba(50,56,40,.5)');
  const page=x,bones=document.createElement('canvas');bones.width=W;bones.height=H;x=bones.getContext('2d');x.scale(K,K);
  x.lineCap='round';x.lineJoin='round';
  {const r=rng(88);r();r();
  for(const s of[-1,1]){
   for(let i=0;i<9;i++){const y=742+i*64+r(-13,13),O=[236,268,290,300,300,290,268,236,196][i]+r(-12,10),I=r(64,132)+i*5,dy=r(58,112),f=r(.55,1.15)*(i<4?1.15:.72)*(s<0?1:.8),c=s>0&&i<5?'128,108,140':i%3?'122,122,120':'112,124,126';
    // each rib is a chain of overlapping dabs, so its brightness drifts and it dies out before the breastbone
    const A=[565+s*O,y-34],B=[565+s*(O*.72),y-52+r(-14,10)],C=[565+s*I,y-34+dy],n=26,ph=r(0,6);
    for(let k=0;k<n;k++){const t=k/(n-1),q=1-t,a=f*.17*(.55+.45*Math.sin(ph+t*7))*Math.sin(Math.PI*Math.min(1,.12+t*.95));x.fillStyle=`rgba(${c},${Math.max(0,a)})`;x.beginPath();x.ellipse(q*q*A[0]+2*q*t*B[0]+t*t*C[0],q*q*A[1]+2*q*t*B[1]+t*t*C[1],26,10+6*Math.sin(ph+t*4),s*-.45*(1-t)+s*-.5*t,0,7);x.fill()}
    // back half of the rib, only a trace
    x.strokeStyle=`rgba(${c},${.07*f})`;x.lineWidth=r(13,24);x.beginPath();x.moveTo(565+s*52,y-50+r(-9,9));x.bezierCurveTo(565+s*O*.45,y-88,565+s*O*.85,y-70,565+s*O,y-26);x.stroke()}
   for(const [lw,a] of[[34,.12],[17,.15]]){x.strokeStyle=`rgba(126,126,130,${a*(s<0?1:.75)})`;x.lineWidth=lw;x.beginPath();x.moveTo(565+s*58,722);x.bezierCurveTo(565+s*140,680+s*7,565+s*230,734,565+s*340,700-s*6);x.stroke()}
   x.fillStyle=s>0?'rgba(108,88,116,.22)':'rgba(104,104,104,.2)';poly(x,[[565+s*236,768],[565+s*366,728],[565+s*346,850],[565+s*292,950+s*16]]);x.fill();
   x.strokeStyle='rgba(110,114,122,.11)';x.lineWidth=46;x.beginPath();x.moveTo(565+s*384,780);x.lineTo(565+s*346,965);x.stroke();
   // wing of the hip bone above the belt
   x.fillStyle=s>0?'rgba(116,104,124,.34)':'rgba(108,108,120,.26)';x.save();x.translate(565+s*222,1362);x.rotate(s*.62);x.beginPath();x.ellipse(0,0,74,29,0,0,7);x.fill();x.restore();
   x.fillStyle='rgba(104,106,110,.16)';poly(x,[[565+s*30,1640],[565+s*90,1560,565+s*210,1520,565+s*262,1560],[565+s*275,1620,565+s*200,1690,565+s*150,1720],[565+s*30,1720]]);x.fill()}
  // dark dome under the left lung, and the column fading in towards the belt
  x.fillStyle='rgba(4,9,9,.6)';x.beginPath();x.ellipse(405,1215,120,92,-.2,0,7);x.fill();
  const cg=x.createLinearGradient(0,1180,0,1500);cg.addColorStop(0,'rgba(112,108,100,0)');cg.addColorStop(1,'rgba(112,108,100,.36)');x.fillStyle=cg;x.fillRect(518,1180,96,540)}
  for(let i=0;i<31;i++){const y=250+i*47,hw=21+i*.75;const va=.1+.05*Math.sin(i*2.3)+.04*Math.sin(i*5.1);x.fillStyle=`rgba(116,120,112,${va})`;rr(x,565-hw+3*Math.sin(i*1.7),y,hw*2,35,8);x.fill();x.fillStyle='rgba(132,136,134,.07)';rr(x,565-hw*.42,y+5,hw*.84,38,6);x.fill();if(i>9){x.fillStyle='rgba(110,114,112,.06)';for(const s of[-1,1]){rr(x,565+s*hw*1.45-hw*.45,y+10,hw*.9,13,5);x.fill()}}}
  x.fillStyle='rgba(120,124,124,.16)';rr(x,538,716,54,250,20);x.fill();
  // jaw and cheek of the skull above
  x.strokeStyle='rgba(120,124,124,.2)';x.lineWidth=13;x.beginPath();x.moveTo(440,170);x.bezierCurveTo(446,290,500,384,565,392);x.bezierCurveTo(630,384,690,290,696,170);x.stroke();
  x=page;x.save();x.setTransform(1,0,0,1,0,0);x.globalAlpha=.4;x.filter='blur(15px)';x.drawImage(bones,0,0);x.filter='none';x.restore();
  // grey belt and grey panel
  for(const [a,c] of[[200,350],[896,780]]){const g=x.createLinearGradient(a,0,c,0);g.addColorStop(0,'#48484c');g.addColorStop(.72,'#424146');g.addColorStop(1,'rgba(60,58,62,0)');x.fillStyle=g;x.fillRect(Math.min(a,c),1455,Math.abs(c-a),60)}x.fillStyle='rgba(106,114,120,.36)';poly(x,[[708,968],[846,940],[851,1066],[712,1060]]);x.fill();lines(x,52,764,976,76,1,12,13,'rgba(16,18,20,.6)');for(const [y,q] of[[988,78],[1006,70],[1024,80],[1042,52]]){x.fillStyle='rgba(150,158,162,.16)';x.fillRect(764,y,q,7)}
  // red zones
  const glow=(f,c,w)=>{x.save();x.shadowColor=c;x.shadowBlur=w*K;f();x.restore()};
  x.fillStyle='#3b3a3e';soft(400,1545,128,150,'rgba(74,66,72,.5)');soft(726,1545,128,150,'rgba(70,62,70,.5)');
  const rg=x.createRadialGradient(450,868,10,450,868,250);rg.addColorStop(0,'#8a0013');rg.addColorStop(.4,'#7a000f');rg.addColorStop(.75,'#5e0009');rg.addColorStop(1,'#560209');
  glow(()=>{x.fillStyle=rg;heart(x);x.fill()},'rgba(90,20,26,.7)',12);
  x.save();heart(x);x.clip();x.strokeStyle='rgba(116,10,20,.5)';x.lineWidth=9;for(const q of[[566,700,540,800,440,880],[590,720,630,810,600,930],[470,820,500,880,560,960]]){x.beginPath();x.moveTo(q[0],q[1]);x.quadraticCurveTo(...q.slice(2));x.stroke()}x.strokeStyle='rgba(190,30,44,.4)';x.lineWidth=5;x.beginPath();x.moveTo(430,868);x.quadraticCurveTo(440,822,492,802);x.stroke();x.beginPath();x.moveTo(440,892);x.bezierCurveTo(490,900,500,950,556,964);x.stroke();x.restore();
  x.fillStyle='#0d0c0e';x.beginPath();x.arc(555,848,28,0,7);x.fill();
  glow(()=>{x.fillStyle='#7e0017';kidney(x,1);x.fillStyle='#93001a';kidney(x,-1)},'rgba(60,14,22,.9)',9);
  x.strokeStyle='rgba(70,0,14,.5)';x.lineWidth=7;for(const s of[-1,1]){x.beginPath();x.moveTo(563+s*95,1470);x.bezierCurveTo(563+s*160,1450,563+s*180,1530,563+s*112,1610);x.stroke()}
  x.fillStyle='#0d0c0e';for(const c of[[415,1500],[714,1500]]){x.beginPath();x.arc(...c,20,0,7);x.fill()}
  glow(()=>{x.fillStyle='#6e000a';poly(x,[[478,120],[660,120],[654,230,642,284,620,300],[606,312,604,340,599,400],[592,412,556,412,550,400],[544,340,540,312,522,300],[486,292,482,230,478,120]]);x.fill()},'rgba(90,20,26,.7)',10);
  x.fillStyle='#0d0c0e';x.beginPath();x.arc(577,262,21,0,7);x.fill();x.strokeStyle='rgba(60,2,8,.35)';x.lineWidth=4;for(let i=0;i<5;i++){x.beginPath();x.moveTo(552,322+i*17);x.lineTo(594,322+i*17);x.stroke()}
  // rub marks in the black ink
  {const r=rng(21);for(let i=0;i<90;i++){x.strokeStyle=`rgba(190,196,196,${r(.02,.07)})`;x.lineWidth=r(.6,2);const p=r(120,980),q=r(620,1690);x.beginPath();x.moveTo(p,q);x.lineTo(p+r(-40,40),q+r(-30,30));x.stroke()}}
  x.restore();
  // splatter around each hit: flaked halo, specks, dark ring, hole
  HITS.forEach(([c,e,R,wh],i)=>{const r=rng(100+i),hue=wh?'#f2f3ee':'#b9b99f',n=Math.round(R*.5);
   x.fillStyle=hue;for(let k=0;k<n;k++){const a=r(0,6.283),q=R*(.85+Math.pow(r(),3)*.5),s=r(.7,R*.07);x.beginPath();x.ellipse(c+Math.cos(a)*q,e+Math.sin(a)*q,s*1.7,s*.8,a,0,7);x.fill()}
   outline(x,R*.96,[c,e],.13,200+i);x.fill();x.save();x.clip();x.strokeStyle=wh?'rgba(130,138,136,.55)':'rgba(118,118,92,.5)';x.lineWidth=1.6;for(let k=0;k<9;k++){const a=r(0,6.283);x.beginPath();x.moveTo(c+Math.cos(a)*R*.3,e+Math.sin(a)*R*.3);x.lineTo(c+Math.cos(a+r(-.2,.2))*R,e+Math.sin(a+r(-.2,.2))*R);x.stroke()}x.restore();
   x.fillStyle=wh?'#b3b8b3':'#93937a';outline(x,R*.42,[c,e],.18,300+i);x.fill();x.fillStyle='#2c2d2a';outline(x,R*.23,[c,e],.2,300+i);x.fill();
   x.globalCompositeOperation='destination-out';outline(x,R*.17,[c,e],.25,400+i);x.fill();x.globalCompositeOperation='source-over'})});
 const blank=drawTex(PW/2,PH/2,x=>{x.scale(.5,.5);rr(x,1,1,PW-2,PH-2,30);x.fillStyle='#e2e4e0';x.fill();x.globalCompositeOperation='destination-out';HITS.forEach(([c,e,R],i)=>{outline(x,R*.17,[c,e],.25,400+i);x.fill()})});
 const sheet=mat({map:front,alphaTest:.5,clearcoat:.02,clearcoatRoughness:.7,specularIntensity:.12,roughness:.8,bumpMap:TEX.grain(),bumpScale:.08}),back=mat({map:blank,alphaTest:.5,roughness:.9,side:THREE.BackSide});
 const at=o=>(u,v)=>{const p=u*PW,q=(1-v)*PH;return[X(p),Y(q),lift(p,q)+o]};
 b.surface(at(0),sheet,100,150);b.surface(at(-.008),back,60,90);

 // the wall seen through each hole, in the sheet's own shade
 {const dim=mat({color:'#4b5233',roughness:1,envMapIntensity:.4});HITS.forEach(([c,e,R])=>b.add(new THREE.CircleGeometry(R*.0036,10),dim,[X(c),Y(e),lift(c,e)-.016]))}

 // torn paper lips standing up around the bullet holes
 {const lip=mat({color:'#d4d5c8',roughness:.95,side:THREE.DoubleSide}),pos=[];HITS.forEach(([c,e,R],i)=>{const r=rng(500+i),n=7,z=lift(c,e)+.004;for(let k=0;k<n;k++){const a=(k+r(-.2,.2))/n*6.283,w2=.34,q=R*.19,q2=R*r(.28,.4),o=r(.012,.03);const P=(t,m,h2)=>[X(c+Math.cos(t)*m),Y(e+Math.sin(t)*m),z+h2];pos.push(...P(a-w2,q2,0),...P(a+w2,q2,0),...P(a+r(-.15,.15),q*.95,o))}});const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.computeVertexNormals();b.add(g,lip)}

 // ---------- oval stickers ----------
 const oval=(x,f)=>{x.fillStyle='#f1f3f2';x.fillRect(0,0,1024,640);x.strokeStyle='#23282c';x.lineWidth=12;x.beginPath();x.ellipse(512,320,492,301,0,0,7);x.stroke();f(x)};
 const path=(x,l)=>{x.beginPath();l.forEach((q,i)=>i?x.lineTo(...q):x.moveTo(...q));x.stroke()};
 const tex1=drawTex(1024,640,x=>oval(x,x=>{x.strokeStyle='#16191c';x.lineCap='round';x.lineJoin='round';x.lineWidth=40;path(x,[[222,368],[300,150],[352,366]]);x.lineWidth=30;path(x,[[254,292],[338,286]]);x.lineWidth=40;path(x,[[492,158],[488,360],[548,366],[606,334]]);x.lineWidth=34;path(x,[[822,140],[748,262],[812,366]]);lines(x,58,262,446,500,1,30,30,'#3a4044');lines(x,59,236,494,500,1,30,30,'#3a4044')}));
 const tex2=drawTex(1024,640,x=>oval(x,x=>{x.strokeStyle='#14171a';x.lineCap='butt';x.lineJoin='miter';x.lineWidth=58;
   x.beginPath();x.roundRect(149,217,176,150,[0,48,48,0]);x.stroke();                                                        // D
   path(x,[[602,217],[438,217],[417,238],[417,346],[438,367],[579,367],[579,300],[490,300]]);                                 // G
   path(x,[[880,217],[698,217],[677,238],[677,346],[698,367],[880,367]]);                                                      // C
   x.fillStyle='#14171a';lines(x,57,172,440,700,1,33,30,'#4a5256');words(x,'EST. RANGE SUPPLY',356,498,38,'#2b3034',330,'bold')}));
 const vinyl=m=>mat({map:m,specularIntensity:.5,roughness:.3,clearcoat:.35,clearcoatRoughness:.25}),edge=mat({color:'#dfe2e0',roughness:.5});
 const sticker=([cx,cy,rx,ry],m,tilt,push)=>{const N=72,R=9,ca=Math.cos(tilt),sa=Math.sin(tilt);
  // vinyl bridges the paper edge instead of dropping straight to the wall
  const z=(p,q)=>{let s=0;for(const k of[-30,0,30])s+=clampLift(p+k,q+k*.6);const out=Math.max(0,-q,q-PH);return Math.max(s/3+.034,clampLift(p,q)+.026)-push*sm(0,110,out)},
  at=(r,a,o)=>{const u=Math.cos(a)*rx*r,v=Math.sin(a)*ry*r,p=cx+u*ca-v*sa,q=cy-(u*sa+v*ca);return[X(p),Y(q),z(p,q)+o]};
  b.surface((u,v)=>at(v,-u*6.28319,0),m,N,R);                                      // replaced UVs below
  const g=b.into.children.at(-1).geometry,uv=g.attributes.uv;for(let i=0;i<uv.count;i++){const a=-uv.getX(i)*6.28319,r=uv.getY(i);uv.setXY(i,.5+Math.cos(a)*r*.5,.5+Math.sin(a)*r*.5)}
  const n=g.attributes.normal;for(let i=0;i<n.count;i++)if(n.getZ(i)<0)n.setXYZ(i,-n.getX(i),-n.getY(i),-n.getZ(i));
  b.tube(Array.from({length:60},(q,i)=>at(1,i/60*6.28319,-.013)),.011,edge,{seg:120,sides:5,closed:true})};
 sticker(S1,vinyl(tex1),.03,.0);sticker(S2,vinyl(tex2),-.01,.02);

 // ---------- clear packing tape over the top ----------
 const tapeTex=drawTex(256,512,x=>{const r=rng(71);x.clearRect(0,0,256,512);x.fillStyle='rgba(214,224,218,.6)';x.beginPath();x.moveTo(0,6);for(let i=0;i<=32;i++)x.lineTo(i*8,i%2?0:8);x.lineTo(256,504);for(let i=32;i>=0;i--)x.lineTo(i*8,i%2?512:503);x.fill();
  x.globalCompositeOperation='source-atop';for(let i=0;i<70;i++){x.fillStyle=`rgba(255,255,255,${r(.03,.14)})`;x.fillRect(r(0,256),0,r(1,9),512)}for(let i=0;i<46;i++){x.fillStyle=`rgba(250,255,252,${r(.1,.3)})`;x.beginPath();x.ellipse(r(0,256),r(0,512),r(2,12),r(2,20),r(-.4,.4),0,7);x.fill()}
  x.fillStyle='rgba(255,255,255,.35)';x.fillRect(0,0,5,512);x.fillRect(251,0,5,512);x.fillStyle='rgba(255,255,255,.3)';x.fillRect(0,286,256,7);x.fillStyle='rgba(224,232,227,.5)';x.fillRect(0,293,256,219);x.fillRect(0,325,256,4)});
 const tape=mat({map:tapeTex,transparent:true,roughness:.22,clearcoat:.8,clearcoatRoughness:.2,depthWrite:false,side:THREE.DoubleSide});
 b.surface((u,v)=>{const q=-192+(1-v)*306,p=590+(u-.5)*164+(q+40)*-.03,over=sm(-74,-26,q);const st=clampLift(p,q)+.05;return[X(p),Y(q),(WALL+.012)*(1-over)+st*over+.006*Math.sin(u*17+q*.05)*(1-over)*.6]},tape,24,60);
 return b.g}
