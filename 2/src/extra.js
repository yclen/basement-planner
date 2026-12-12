// Extra objects the first version didn't have, and which model file each generic old shape uses.
// z = height off the floor. rot is degrees clockwise seen from above: 0 faces south, 90 faces west, 270 faces east.
export const FILES={20:'pilebench',24:'broomtote',28:'cleartote',30:'pileprinter'};
// Sizes corrected against the photos and video: old item id -> changes
export const FIX={13:{x:134,w:24,d:13},27:{w:32,x:153},28:{h:22},32:{h:73},33:{w:36,d:16,h:47},34:{x:76,w:24,d:16,h:36}};
export default [
 {file:'ledgewest',name:'Things on the west ledge',x:-2.5,y:122,z:46,w:44,d:4.5,h:9,rot:270},
 {file:'ledgenorth',name:'Things on the north ledge',x:150,y:-2.5,z:46,w:80,d:4.5,h:9},
 {file:'walltools',name:'Shovel, broom and stick',x:234.5,y:150,w:30,d:10,h:60,rot:90},
 {file:'hangcords',name:'Hanging power strip and lamp',x:224,y:74,z:34,w:44,d:14,h:50,rot:90},
 {file:'leancard',name:'Leaning cardboard',x:236,y:88,w:9,d:7,h:46,rot:90},
 {file:'wallclip',name:'Round plaque and clipboards',x:143,y:-4.4,z:49,w:24,d:1.2,h:30},
 {file:'target',name:'Paper target',x:230,y:-4.8,z:56,w:13,d:.3,h:20},
 {file:'floorstuff',name:'Small things on the floor',x:120,y:81,w:240,d:162,h:7},
];
