// Which things you can't walk through.
import {W,D,X0,X1,SW,T} from './dims.js';
export const isSolid=i=>i.h>21&&!i.z&&!['walltools','cleartote','leancard','parts'].includes(i.file||i.shape);
export const makeBlocked=solid=>(x,z)=>{const r=7;if(x<r||x>W-r||z<r||z>T-r)return true;if(x>X0-r&&x<X1+r&&z>D-r&&z<D+SW+r&&!(x<X0+20))return true;if(Math.hypot(x-(W-34),z-84)<r+3)return true;
 return solid.some(i=>{const a=(i.rot||0)*Math.PI/180,c=Math.cos(a),s=Math.sin(a),dx=x-i.x,dz=z-i.y;return Math.abs(dx*c+dz*s)<i.w/2+1.5&&Math.abs(-dx*s+dz*c)<i.d/2+1.5})};
