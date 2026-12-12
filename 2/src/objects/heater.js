export default function(kit,{w,h,d}){const{builder,M,drawTex,mat}=kit,b=builder(),blk=M.plastic('#1b1c1e',.5),dark=M.plastic('#0d0e0f',.8),chrome=M.metal('#9a9ea3',.3);
 b.rbox(w-.6,h-.9,d-.6,1.5,[0,h/2+.25,0],blk,null,5);b.rbox(w-.2,.7,d-.2,.3,[0,.45,0],dark);
 for(let i=0;i<24;i++){b.box(w-2.6,.16,.18,[0,1.9+i*.42,d/2-.28],dark);if(i<16)b.box(w-3.6,.14,.16,[0,3+i*.42,-d/2+.28],dark)}
 for(let i=0;i<15;i++)b.box(.12,10,.16,[-(w-3)/2+i*(w-3)/14,6.8,d/2-.24],blk);
 for(const x of[-1.9,1.9]){b.ring(1.25,.1,[x,h-.18,0],chrome);b.cyl(1.05,.5,[x,h-.02,0],dark,null,{r2:.95});b.box(.2,.12,1.5,[x,h+.25,0],M.plastic('#d8d8d4'),[0,x*20,0])}
 b.plane(2.4,.5,[0,h-1.5,d/2-.27],M.decal(drawTex(256,64,(c,W,H)=>{c.fillStyle='#b9bcc0';c.font='600 40px sans-serif';c.textAlign='center';c.fillText('HEAT',W/2,46)})));
 b.tube([[0,1.4,-d/2+.3],[0,1,-d/2-.1],[1.5,.3,-d/2+.2],[3.6,.25,-d/2+.2]],.14,blk,{sides:8});return b.g}
