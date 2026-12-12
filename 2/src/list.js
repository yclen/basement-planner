// Everything in the room, with corrected sizes.
import {original} from './legacy.js';
import extra,{FILES,FIX} from './extra.js';
export const list=[...original().items.map(i=>({...i,...FIX[i.id],...(FILES[i.id]&&{file:FILES[i.id]})})),...extra];
