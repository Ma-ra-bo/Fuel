/* Fuel: knife-skill and prep technique animations.
   Each technique is a list of stages. A stage shows the food, then the tool makes each cut in order. */
(function(){
const p=(d,f,s,w)=>`<path d="${d}" fill="${f||'none'}"${s?` stroke="${s}" stroke-width="${w||1.2}"`:''} stroke-linejoin="round"/>`;
const c=(x,y,r,f,s,w)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"${s?` stroke="${s}" stroke-width="${w||1}"`:''}/>`;
const e=(x,y,rx,ry,f,s,rot,w)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}"${s?` stroke="${s}" stroke-width="${w||1}"`:''}${rot?` transform="rotate(${rot} ${x} ${y})"`:''}/>`;
const r=(x,y,w,h,f,s,rx,rot)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx||1.5}" fill="${f}"${s?` stroke="${s}" stroke-width="1"`:''}${rot?` transform="rotate(${rot} ${x+w/2} ${y+h/2})"`:''}/>`;
let seed=1;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
// scattered pile of small pieces, for results
function pile(n,cx,cy,sx,sy,draw,s0){seed=s0||7;let o='';for(let i=0;i<n;i++){const a=rnd()*6.283,d=Math.sqrt(rnd());o+=draw(cx+Math.cos(a)*sx*d,cy+Math.sin(a)*sy*d,rnd()*180,i)}return o}
const lines=(x1,x2,y1,y2,n,vert)=>{const o=[];for(let i=0;i<n;i++){if(vert){const x=x1+(x2-x1)*(i+.5)/n;o.push([x,y1,x,y2])}else{const y=y1+(y2-y1)*(i+.5)/n;o.push([x1,y,x2,y])}}return o};
const vcuts=(x1,x2,n,y1,y2)=>lines(x1,x2,y1,y2,n,true),hcuts=(y1,y2,n,x1,x2)=>lines(x1,x2,y1,y2,n,false);
const lab=(x,y,t)=>`<text x="${x}" y="${y}" font-size="9" font-weight="700" fill="#6b4a33" text-anchor="middle">${t}</text>`;
/* ---- foods ---- */
const ON={sk:'#d79a55',skE:'#a86a2c',in:'#f6efd9',inE:'#d9cfae',ring:'#e6dcbc'};
const onionWhole=`${e(120,75,46,42,ON.sk,ON.skE,0,1.5)}${p('M84 60 Q120 40 158 62 M80 76 Q120 60 162 78 M84 92 Q120 80 158 94','',ON.skE,.8)}${p('M74 70 l-8 -4 M74 75 l-9 0 M74 80 l-8 4','','#8a5a2b',1.4)}${lab(66,100,'root')}`;
const onionHalf=`${p('M70 75 C70 46 96 36 125 36 C160 36 176 54 176 75 C176 96 160 114 125 114 C96 114 70 104 70 75Z',ON.in,ON.inE,1.4)}${p('M78 60 Q125 48 170 62 M76 75 H174 M78 90 Q125 102 170 88','',ON.ring,1)}${p('M70 68 C64 70 64 80 70 82','#c9a46a','#8a5a2b',1.2)}${lab(58,62,'root')}`;
const onionDice=pile(46,120,78,44,28,(x,y,a)=>r(x-3,y-3,6,6,ON.in,ON.inE,1,a));
const onionMoons=pile(16,120,78,40,26,(x,y,a)=>p(`M${x-9} ${y} A9 7 0 0 1 ${x+9} ${y}`,'',ON.inE,2.4).replace('<path',`<path transform="rotate(${a} ${x} ${y})"`));
const onionWedges=[0,1,2,3,4,5,6,7].map(i=>{const a=i*45;return p('M120 75 L162 75 A42 42 0 0 0 150 45 Z',ON.in,ON.inE).replace('<path',`<path transform="rotate(${a} 120 75) translate(4 0)"`)}).join('');
const garlic=`${p('M80 90 C76 64 96 48 130 50 C158 52 170 70 166 86 C162 98 132 100 110 98 C94 97 82 96 80 90Z','#f4eedd','#cbbf9f',1.4)}${p('M88 82 Q124 62 160 76','','#ded2b2',1)}`;
const garlicSquash=`${p('M74 92 C72 76 96 66 128 66 C160 66 176 78 172 90 C168 100 132 102 108 100 C90 99 76 98 74 92Z','#fbf6e6','#cbbf9f',1.4)}${p('M150 68 C160 60 176 62 180 70','#d9cba7','#b9a983',1)}`;
const garlicMince=pile(70,120,82,30,14,(x,y)=>c(x,y,1.6,'#f6f0db','#d6cba9',.5));
const garlicSlices=pile(12,120,80,36,16,(x,y,a)=>e(x,y,7,4.5,'#fbf6e6','#cbbf9f',a));
const ginger=`${p('M60 88 C56 70 70 62 86 66 C92 52 112 50 120 62 C134 54 150 58 152 70 C168 70 178 82 172 94 C164 106 72 106 60 88Z','#e7c58e','#b58c4f',1.4)}`;
const gingerPeeled=ginger.replace('#e7c58e','#f6e2a6');
const gingerGrated=`${pile(80,120,80,30,16,(x,y,a)=>r(x-2.5,y-.8,5,1.6,'#f2d885','',1,a))}`;
const carrot=`${p('M30 66 C30 60 36 58 44 58 L196 66 C202 67 204 72 200 76 L44 90 C36 91 30 88 30 82Z','#f08a24','#c86a12',1.4)}${p('M60 66 l4 3 M90 64 l4 3 M130 70 l3 2 M160 70 l3 2','','#c86a12',1)}${p('M30 70 C22 64 14 66 10 60 M30 74 C20 74 14 80 8 78','','#5aa13a',2.5)}`;
const carrotPiece=`${p('M70 60 L170 62 L170 88 L70 90Z','#f08a24','#c86a12',1.4)}`;
const carrotEnd=`${c(120,75,34,'#f08a24','#c86a12',1.6)}${c(120,75,15,'#f6a650','',0)}${lab(120,128,'looking at the cut end')}`;
const carrotSquare=`${r(94,49,52,52,'#f08a24','#c86a12',2)}${c(120,75,15,'#f6a650','',0)}`;
const carrotPlanks=`${[0,1,2,3,4,5].map(i=>r(94+i*1.5,49+i*9,52,8,'#f08a24','#c86a12',1)).join('')}`;
const carrotSticks=`${r(60,58,120,34,'#f08a24','#c86a12',2)}${hcuts(58,92,6,60,180).map(([a,b,x,d])=>`<line x1="${a}" y1="${b}" x2="${x}" y2="${d}" stroke="#c86a12" stroke-width=".8"/>`).join('')}`;
const carrotMatch=pile(26,120,78,48,26,(x,y,a)=>r(x-16,y-1.5,32,3,'#f08a24','#c86a12',1,a));
const carrotBrun=pile(60,120,80,36,22,(x,y,a)=>r(x-2,y-2,4,4,'#f08a24','#c86a12',.8,a));
const carrotCoins=pile(16,120,78,46,26,(x,y)=>c(x,y,8,'#f08a24','#c86a12',1)+c(x,y,3.5,'#f6a650'));
const carrotDice=pile(30,120,78,42,26,(x,y,a)=>r(x-4.5,y-4.5,9,9,'#f08a24','#c86a12',1.5,a));
const carrotDiag=pile(14,120,78,46,26,(x,y,a)=>e(x,y,12,6,'#f08a24','#c86a12',a)+e(x,y,5,2.5,'#f6a650','',a));
const carrotRoll=pile(12,120,78,46,26,(x,y,a)=>p(`M${x-10} ${y-6} L${x+8} ${y-8} L${x+12} ${y+6} L${x-6} ${y+8}Z`,'#f08a24','#c86a12').replace('<path',`<path transform="rotate(${a} ${x} ${y})"`));
const celery=`${p('M26 64 L208 60 C214 60 216 66 214 72 L210 86 L26 88 C20 88 18 66 26 64Z','#b9dc7a','#79a53b',1.4)}${hcuts(64,88,4,30,208).map(([a,b,x,d])=>`<line x1="${a}" y1="${b}" x2="${x}" y2="${d}" stroke="#8fbc4e" stroke-width="1"/>`).join('')}${p('M208 62 C216 52 228 54 230 48 M212 70 C222 70 228 78 232 74','','#5aa13a',2.2)}`;
const celeryDice=pile(40,120,78,40,24,(x,y,a)=>p(`M${x-4} ${y+3} Q${x} ${y-4} ${x+4} ${y+3}Z`,'#b9dc7a','#79a53b').replace('<path',`<path transform="rotate(${a} ${x} ${y})"`));
const soffritto=pile(36,90,80,26,22,(x,y,a)=>r(x-2.5,y-2.5,5,5,ON.in,ON.inE,1,a),3)+pile(36,150,70,26,20,(x,y,a)=>r(x-2.5,y-2.5,5,5,'#f08a24','#c86a12',1,a),5)+pile(30,140,104,26,14,(x,y,a)=>r(x-2.5,y-2.5,5,5,'#b9dc7a','#79a53b',1,a),9)+lab(90,124,'onion')+lab(196,64,'carrot')+lab(196,120,'celery');
const pepperTop=`${p('M72 46 C84 30 108 34 120 38 C132 34 156 30 168 46 C180 62 178 98 166 110 C152 122 132 116 120 114 C108 116 88 122 74 110 C62 98 60 62 72 46Z','#e2402c','#a92716',1.5)}${c(120,72,11,'#6aa64a','#3e7a28',1.4)}${p('M96 50 Q92 75 98 102 M144 50 Q148 75 142 102','','#c13421',1)}`;
const pepperFlat=`${p('M70 54 C90 50 150 50 172 56 C176 70 176 84 172 98 C150 104 90 104 70 98 C66 84 66 68 70 54Z','#e2402c','#a92716',1.5)}${p('M74 60 C100 56 140 56 168 61','','#f06a55',2)}`;
const pepperStrips=pile(14,120,78,40,22,(x,y,a)=>r(x-17,y-3,34,6,'#e2402c','#a92716',3,a*.3-27));
const pepperDice=pile(34,120,78,40,24,(x,y,a)=>r(x-4,y-4,8,8,'#e2402c','#a92716',1.5,a));
const pepperSide=`${p('M44 70 C44 50 70 42 110 42 C160 42 196 50 198 72 C200 96 164 108 110 108 C70 108 44 96 44 70Z','#e2402c','#a92716',1.5)}${p('M198 66 C210 62 214 54 220 50','','#3e7a28',4)}`;
const pepperHalf=`${p('M44 74 C44 58 70 50 110 50 C160 50 196 56 198 74 C196 92 160 100 110 100 C70 100 44 92 44 74Z','#f06a55','#a92716',1.5)}${p('M56 74 C60 64 160 62 186 74 C160 88 60 86 56 74Z','#f7c9bf','',0)}${pile(14,182,74,8,7,(x,y)=>e(x,y,2.4,1.6,'#f4e3a1','#cdb768',.5),4)}${p('M100 66 Q120 74 100 82 M140 66 Q160 74 140 82','','#fff',2.5)}`;
const pepperClean=`${p('M44 74 C44 58 70 50 110 50 C160 50 196 56 198 74 C196 92 160 100 110 100 C70 100 44 92 44 74Z','#f06a55','#a92716',1.5)}${p('M56 74 C60 64 160 62 186 74 C160 88 60 86 56 74Z','#f7c9bf','',0)}`;
const floret=(x,y,s,col,dk)=>`${p(`M${x} ${y} L${x-3*s} ${y+18*s} L${x+3*s} ${y+18*s}Z`,'#a8cf7c','#6f9b44',1)}${c(x-6*s,y-2*s,7*s,col,dk)}${c(x+6*s,y-3*s,7.5*s,col,dk)}${c(x,y-8*s,7*s,col,dk)}`;
const broc=(col,dk)=>`${p('M112 128 L128 128 L126 92 L114 92Z','#a8cf7c','#6f9b44',1.2)}${p('M120 96 L86 66 M120 96 L154 66 M120 96 L120 56 M120 100 L98 80 M120 100 L144 80','','#8bb85b',5)}${floret(84,60,1.2,col,dk)}${floret(156,60,1.2,col,dk)}${floret(120,46,1.3,col,dk)}${floret(98,76,1,col,dk)}${floret(144,76,1,col,dk)}`;
const florets=(col,dk)=>[[50,60],[90,48],[130,54],[176,52],[70,104],[118,100],[166,104]].map(([x,y])=>floret(x,y,1,col,dk)).join('');
const potato=(col,dk)=>`${e(120,76,58,38,col,dk,0,1.5)}${c(96,66,1.5,dk)}${c(140,86,1.5,dk)}${c(150,62,1.5,dk)}`;
const potHalf=(col,inn,dk)=>`${e(120,76,58,26,inn,dk,0,1.5)}${p('M62 76 C62 60 178 60 178 76','',col,3)}`;
const chunks=(inn,dk)=>pile(16,120,78,44,26,(x,y,a)=>r(x-8,y-8,16,16,inn,dk,4,a));
const tomato=`${c(120,76,40,'#e2402c','#a92716',1.5)}${p('M120 76 l-10 -6 M120 76 l10 -6 M120 76 l0 -12 M120 76 l-8 8 M120 76 l8 8','','#3e7a28',2.4)}`;
const tomHalf=`${c(120,76,40,'#e2402c','#a92716',1.5)}${p('M92 54 Q120 46 148 54','','#f2715c',3)}${lab(120,132,'cut side down')}`;
const tomDice=pile(32,120,78,40,24,(x,y,a)=>r(x-4.5,y-4.5,9,9,'#e2402c','#a92716',2,a));
const tomSlices=pile(7,120,78,44,24,(x,y)=>c(x,y,15,'#e2402c','#a92716',1)+c(x,y,11,'#f2715c')+e(x-4,y,3,2,'#f7d3a0')+e(x+4,y,3,2,'#f7d3a0'));
const cherry=[[78,60],[110,56],[146,60],[92,92],[128,94],[162,90]].map(([x,y])=>c(x,y,13,'#e2402c','#a92716',1.4)+c(x,y-11,2.5,'#3e7a28')).join('');
const cherryHalf=[[70,60],[94,62],[118,58],[142,60],[166,62],[82,94],[106,96],[130,92],[154,96],[178,94]].map(([x,y])=>c(x,y,10,'#f2715c','#a92716',1)+e(x,y,5,3,'#f7d3a0')).join('');
const cuc=`${p('M24 66 C24 58 32 56 40 56 L200 56 C210 56 216 62 216 70 C216 78 210 84 200 84 L40 84 C32 84 24 82 24 74Z','#4f8a3a','#2f5e22',1.4)}${p('M40 62 H200','','#6fae55',1.5)}`;
const cucHalf=`${p('M24 70 C24 60 32 56 40 56 L200 56 C210 56 216 62 216 70 C216 80 210 84 200 84 L40 84 C32 84 24 80 24 70Z','#d9edc2','#2f5e22',1.4)}${p('M34 70 H206','','#bcd9a0',8)}${pile(18,120,70,80,2,(x,y)=>e(x,y,2.4,1.3,'#f3f1d6','#c7c49a',.4),2)}`;
const cucSeedless=`${p('M24 70 C24 60 32 56 40 56 L200 56 C210 56 216 62 216 70 C216 80 210 84 200 84 L40 84 C32 84 24 80 24 70Z','#d9edc2','#2f5e22',1.4)}${p('M34 70 H206','','#c6e3a8',6)}`;
const cucDice=pile(36,120,78,42,24,(x,y,a)=>r(x-4,y-4,8,8,'#d9edc2','#2f5e22',1.5,a));
const cucSticks=pile(12,120,78,40,24,(x,y,a)=>r(x-24,y-3.5,48,7,'#d9edc2','#2f5e22',3,a*.2-18));
const cucRounds=pile(14,120,78,46,26,(x,y)=>c(x,y,11,'#d9edc2','#2f5e22',1.6)+c(x,y,4.5,'#eef7e0'));
const cucThin=pile(22,120,78,48,28,(x,y)=>c(x,y,10,'#e6f3d6','#4f8a3a',1.1));
const zuc=cuc.replace(/#4f8a3a/g,'#3e7d2e').replace('#6fae55','#8fc06b');
const zucRibbons=pile(10,120,78,40,24,(x,y,a)=>p(`M${x-30} ${y} C${x-15} ${y-10} ${x} ${y+10} ${x+15} ${y} S${x+30} ${y-8} ${x+34} ${y}`,'',a>90?'#cfe6b5':'#8fc06b',4).replace('<path',`<path transform="rotate(${a*.2-18} ${x} ${y})"`));
const zucDice=pile(34,120,78,42,24,(x,y,a)=>r(x-4.5,y-4.5,9,9,'#eaf3d6','#3e7d2e',1.5,a));
const herbs=`${[...Array(9)].map((_,i)=>p(`M${70+i*3} 120 C${80+i*5} 90 ${96+i*8} 70 ${110+i*10} ${46+(i%3)*8}`,'','#4f9a3a',1.6)).join('')}${pile(40,140,60,38,22,(x,y,a)=>e(x,y,5,1.6,'#5fae48','',a))}`;
const herbBunch=`${p('M80 88 C100 70 150 56 176 70 C178 86 150 98 112 100 C96 100 84 96 80 88Z','#4f9a3a','#2f6e22',1.2)}${pile(30,130,82,40,12,(x,y,a)=>e(x,y,5,1.6,'#7cc463','',a))}`;
const herbChopped=pile(80,120,82,32,14,(x,y,a)=>e(x,y,2,1,'#4f9a3a','',a));
const basilLeaf=(x,y,a,s)=>p(`M${x} ${y} C${x+14*s} ${y-16*s} ${x+40*s} ${y-12*s} ${x+48*s} ${y} C${x+40*s} ${y+12*s} ${x+14*s} ${y+16*s} ${x} ${y}Z`,'#3f9a3a','#2a6e24',1.1).replace('<path',`<path transform="rotate(${a} ${x+24*s} ${y})"`)+`<path d="M${x} ${y} H${x+46*s}" stroke="#7cc463" stroke-width="1" transform="rotate(${a} ${x+24*s} ${y})"/>`;
const leaves=basilLeaf(70,76,-8,1.9)+basilLeaf(78,72,4,1.6)+basilLeaf(86,78,-2,1.4);
const cigar=`${r(70,62,100,26,'#3f9a3a','#2a6e24',13)}${p('M76 75 H166','','#2a6e24',.8)}${p('M80 66 C100 72 140 70 162 66','','#7cc463',1)}`;
const ribbons=pile(28,120,78,42,24,(x,y,a)=>p(`M${x-9} ${y} q4 -3 9 0 t9 0`,'','#3f9a3a',2.4).replace('<path',`<path transform="rotate(${a} ${x} ${y})"`));
const lettuce=`${[0,1,2].map(i=>p(`M${60+i*6} ${110-i*4} C${70+i*6} 60 ${150+i*4} 40 ${186-i*6} ${62+i*8} C${170-i*4} ${96+i*2} ${110} ${114-i*4} ${60+i*6} ${110-i*4}Z`,['#cfe8a7','#b9dc7a','#9fcd62'][i],'#6f9b44',1.1)).join('')}`;
const kale=`${p('M40 78 H200','','#9fc06a',4)}${p('M50 78 C60 50 90 40 110 52 C126 36 160 40 168 58 C186 56 200 66 196 78 C200 90 186 100 168 98 C160 116 126 120 110 104 C90 116 60 106 50 78Z','#3d7a3a','#255524',1.2)}`;
const kaleTorn=pile(14,120,78,46,26,(x,y,a)=>p(`M${x-12} ${y} C${x-8} ${y-10} ${x+6} ${y-10} ${x+12} ${y-2} C${x+8} ${y+8} ${x-6} ${y+10} ${x-12} ${y}Z`,'#3d7a3a','#255524').replace('<path',`<path transform="rotate(${a} ${x} ${y})"`))+`${p('M150 128 H226','','#9fc06a',4)}`;
const avoWhole=`${p('M120 30 C150 30 168 70 168 92 C168 116 146 128 120 128 C94 128 72 116 72 92 C72 70 90 30 120 30Z','#3d5a2a','#22361a',1.6)}`;
const avoHalves=`${p('M64 40 C84 40 96 66 96 82 C96 100 82 108 64 108 C46 108 32 100 32 82 C32 66 44 40 64 40Z','#c6dc7c','#3d5a2a',3)}${c(64,84,14,'#8a5a2b','#5e3a18',1.2)}${p('M176 40 C196 40 208 66 208 82 C208 100 194 108 176 108 C158 108 144 100 144 82 C144 66 156 40 176 40Z','#c6dc7c','#3d5a2a',3)}${e(176,84,15,15,'#b5cf6a','',0)}`;
const avoHalf=`${p('M120 34 C146 34 160 66 160 86 C160 110 142 122 120 122 C98 122 80 110 80 86 C80 66 94 34 120 34Z','#c6dc7c','#3d5a2a',3)}${e(120,90,15,15,'#b5cf6a','',0)}`;
const avoSlices=pile(8,120,78,40,22,(x,y,a)=>p(`M${x-18} ${y} C${x-12} ${y-6} ${x+12} ${y-6} ${x+18} ${y} C${x+12} ${y+3} ${x-12} ${y+3} ${x-18} ${y}Z`,'#c6dc7c','#93ad4e').replace('<path',`<path transform="rotate(${a*.3} ${x} ${y})"`));
const straw=`${p('M120 120 C96 112 84 86 86 66 C88 52 102 46 120 48 C138 46 152 52 154 66 C156 86 144 112 120 120Z','#e2402c','#a92716',1.4)}${pile(16,120,82,24,26,(x,y)=>e(x,y,1.2,1.8,'#f6e08a'),6)}${p('M98 50 L104 34 L114 46 L120 30 L126 46 L136 34 L142 50Z','#4f9a3a','#2f6e22',1)}`;
const strawHulled=`${p('M120 120 C96 112 84 86 86 66 C88 58 100 54 120 54 C140 54 152 58 154 66 C156 86 144 112 120 120Z','#e2402c','#a92716',1.4)}${e(120,58,26,5,'#f7b4a4','',0)}`;
const strawSlices=pile(9,120,78,44,24,(x,y,a)=>p(`M${x} ${y+14} C${x-12} ${y+8} ${x-14} ${y-6} ${x-10} ${y-12} C${x-4} ${y-16} ${x+4} ${y-16} ${x+10} ${y-12} C${x+14} ${y-6} ${x+12} ${y+8} ${x} ${y+14}Z`,'#f26a55','#a92716').replace('<path',`<path transform="rotate(${a*.4-36} ${x} ${y})"`)+e(x,y-2,5,7,'#fbd3c9','',0));
const apple=`${c(120,78,44,'#d8433a','#9c2a22',1.6)}${c(120,78,4,'#6b4a2a')}${p('M120 74 C122 60 128 52 136 46','','#6b4a2a',2.4)}${p('M128 56 C140 46 154 50 158 56 C148 62 136 62 128 56Z','#5aa13a','#3e7a28',1)}`;
const appleQuarters=[[90,58,0],[150,58,90],[150,100,180],[90,100,270]].map(([x,y,a])=>p(`M${x-20} ${y+16} L${x-20} ${y-16} A32 32 0 0 1 ${x+12} ${y+16}Z`,'#f7efcf','#d8433a',2).replace('<path',`<path transform="rotate(${a} ${x} ${y})"`)+e(x-12,y+8,6,4,'#e7d49c','',0)).join('');
const appleWedges=pile(8,120,78,42,24,(x,y,a)=>p(`M${x-20} ${y+4} C${x-10} ${y-8} ${x+10} ${y-8} ${x+20} ${y+4}Z`,'#f7efcf','#d8433a',2).replace('<path',`<path transform="rotate(${a*.3-27} ${x} ${y})"`));
const appleCored=`${c(120,78,44,'#d8433a','#9c2a22',1.6)}${c(120,78,10,'#f4e9c4','#c7b07a',1.2)}${c(120,78,6,'#8a5a2b')}`;
const chicken=`${p('M40 70 C40 44 90 36 140 44 C186 52 210 70 204 90 C198 108 150 114 100 108 C60 104 40 92 40 70Z','#f4c6b8','#cf8f7e',1.5)}${[0,1,2,3,4].map(i=>p(`M${60+i*10} ${52+i*2} C${100+i*8} ${70} ${150+i*6} ${78+i*3} ${190} ${86+i*2}`,'','#e7aa98',1)).join('')}${lab(120,128,'grain runs this way →')}`;
const chickenStrips=pile(10,120,76,44,24,(x,y,a)=>r(x-6,y-18,12,36,'#f4c6b8','#cf8f7e',5,a*.2-18));
const chickenCubes=pile(16,120,78,44,26,(x,y,a)=>r(x-8,y-8,16,16,'#f4c6b8','#cf8f7e',4,a));
const chickenCooked=chicken.replace('#f4c6b8','#ecd5b8').replace('#cf8f7e','#b88f62').replace(/#e7aa98/g,'#d8b98e');
const chickenSlices=pile(9,120,78,44,24,(x,y,a)=>r(x-5,y-16,10,32,'#ecd5b8','#b88f62',4,a*.2-18));
const salmon=`${p('M30 72 C30 54 70 46 130 46 C180 46 212 56 212 74 C212 92 180 104 130 104 C70 104 30 92 30 72Z','#f39a70','#c9663e',1.5)}${[0,1,2,3,4,5,6].map(i=>p(`M${60+i*20} 50 C${52+i*20} 66 ${56+i*20} 86 ${66+i*20} 100`,'','#fbd2bd',2)).join('')}`;
const salmonSkinless=salmon.replace('#c9663e','#e58460');
const salmonCubes=pile(20,120,78,44,26,(x,y,a)=>r(x-7,y-7,14,14,'#f39a70','#c9663e',3,a)+p(`M${x-5} ${y-4} q3 4 0 8`,'','#fbd2bd',1.4));
const springOnion=`${p('M20 72 H160','','#f2f4e6',12)}${p('M160 72 C180 70 200 62 226 54 M160 72 C184 74 204 80 226 86','','#4f9a3a',6)}${p('M20 66 L10 62 M20 72 L8 72 M20 78 L10 82','','#c9b98a',1.4)}`;
const soRings=pile(40,120,78,42,24,(x,y)=>c(x,y,3.6,x>140?'#7cc463':'#f8faef',x>140?'#3f8a2c':'#b8c28e',1.1)+c(x,y,1.4,x>140?'#cfe6b5':'#fff'));
const mush=`${p('M70 80 C70 50 96 36 120 36 C144 36 170 50 170 80Z','#c9a37a','#8a6a46',1.4)}${r(104,80,32,34,'#efe2cc','#bca784',6)}${c(98,56,3,'#b28c62')}${c(136,52,2.5,'#b28c62')}`;
const mushSlices=pile(10,120,78,42,24,(x,y,a)=>`<g transform="rotate(${a*.2-18} ${x} ${y})">${p(`M${x-14} ${y} C${x-14} ${y-12} ${x+14} ${y-12} ${x+14} ${y}Z`,'#f2e6d1','#8a6a46',1)}${r(x-4,y,8,10,'#f2e6d1','#bca784',2)}</g>`);
const beans=[0,1,2,3,4,5,6].map(i=>p(`M40 ${56+i*7} C90 ${52+i*7} 150 ${60+i*7} 200 ${56+i*7}`,'','#4f9a3a',5)).join('')+[0,1,2,3,4,5,6].map(i=>c(40,56+i*7,2.6,'#7a6a3a')).join('');
const beansCut=pile(20,120,80,44,24,(x,y,a)=>r(x-12,y-2.5,24,5,'#4f9a3a','#2f6e22',2.5,a));
const beet=`${c(120,76,40,'#8e1f4a','#5e1030',1.6)}${p('M120 36 C118 24 112 18 104 14 M122 36 C126 24 134 18 142 16','','#5aa13a',3)}`;
const grater=`${p('M88 14 h64 l10 116 h-84z','#d8dde2','#8a94a1',2)}${[...Array(7)].map((_,y)=>[0,1,2,3].map(x=>r(96+x*13,26+y*14,7,3,'#8a94a1','',1.5)).join('')).join('')}`;
const lemon=`${e(120,76,50,38,'#f6d63c','#c9a81c',0,1.5)}${c(170,76,5,'#c9a81c')}${c(70,76,5,'#c9a81c')}`;

const cab=`${c(120,76,52,'#cfe3a2','#8db05a',1.6)}${p('M120 28 C110 50 110 100 120 124 M84 40 C100 60 100 92 84 112 M156 40 C140 60 140 92 156 112','','#a9c77a',1.6)}${c(120,76,6,'#e6efc9','#a9c77a')}`;
const cabQuarter=`${p('M70 110 L70 46 C110 46 160 60 176 110 Z','#e3efc4','#8db05a',1.6)}${p('M70 100 L96 100 L70 74 Z','#f2f5df','#b9c98a',1.2)}${[0,1,2,3].map(i=>p(`M${74+i*4} ${50+i*14} C${110} ${54+i*14} ${150} ${70+i*10} ${170} ${108}`,'','#c9dca0',1)).join('')}${lab(84,124,'core')}`;
const cabShred=pile(40,120,78,46,26,(x,y,a)=>p(`M${x-14} ${y} q7 -4 14 0 t14 0`,'',(a|0)%2?'#cfe3a2':'#e3efc4',2.6).replace('<path',`<path transform="rotate(${a*.25-22} ${x} ${y})"`));
const cauliRice=pile(120,120,80,40,22,(x,y,a)=>e(x,y,2.4,1.6,'#f4efe0','#d6ccb0',a,.5));
const cucShreds=pile(30,120,78,44,24,(x,y,a)=>r(x-12,y-1.4,24,2.8,'#d9edc2','#7ea85e',1,a));
const towel=`${p('M70 60 C70 40 170 40 170 60 L176 104 C150 120 90 120 64 104Z','#eef1f4','#b9c2cc',1.6)}${p('M120 44 L120 26 M110 30 Q120 20 130 30','','#b9c2cc',3)}${[0,1,2,3].map(i=>e(96+i*16,124+(i%2)*6,2.5,4,'#9fd3e6')).join('')}${lab(120,140,'twist and squeeze hard')}`;
const egg=`${e(120,76,30,40,'#f6ead8','#cdb995',0,1.5)}`;
const eggSep=`${c(120,96,40,'#eef1f4','#b9c2cc',2)}${e(120,98,30,10,'#fbfbf2','',0)}${p('M78 54 C78 34 102 30 104 50 L100 60 C92 66 82 64 78 54Z','#f6ead8','#cdb995',1.2)}${p('M162 54 C162 34 138 30 136 50 L140 60 C148 66 158 64 162 54Z','#f6ead8','#cdb995',1.2)}${c(96,52,9,'#f4b223','#d68f12')}${lab(120,144,'white drips into the bowl')}`;
const eggDone=`${c(90,80,40,'#eef1f4','#b9c2cc',2)}${e(90,82,30,10,'#fbfbf2','',0)}${lab(90,132,'whites')}${c(176,84,24,'#eef1f4','#b9c2cc',2)}${c(176,84,10,'#f4b223','#d68f12')}${lab(176,124,'yolk')}`;
const romaine=`${[0,1,2,3,4].map(i=>p(`M${36} ${76+(i-2)*3} C${80} ${50+(i-2)*10} ${160} ${44+(i-2)*12} ${210} ${60+(i-2)*14} C${196} ${84+(i-2)*8} ${120} ${104+(i-2)*6} ${36} ${80+(i-2)*3}Z`,['#9fcd62','#b9dc7a','#cfe8a7','#b9dc7a','#9fcd62'][i],'#6f9b44',1)).join('')}${p('M30 64 L44 64 L44 92 L30 92Z','#e9e2c4','#b9a983',1.2)}`;
const cups=[[64,56],[120,52],[176,58],[92,102],[150,104]].map(([x,y])=>p(`M${x-24} ${y} C${x-20} ${y-18} ${x+20} ${y-18} ${x+24} ${y} C${x+16} ${y+16} ${x-16} ${y+16} ${x-24} ${y}Z`,'#cfe8a7','#6f9b44',1.2)+p(`M${x-18} ${y} H${x+18}`,'','#9fcd62',1.2)).join('');
const pork=`${p('M24 80 C24 62 60 56 120 56 C180 56 216 64 218 78 C220 92 184 100 120 100 C60 100 24 96 24 80Z','#e58f8a','#b9605a',1.5)}${p('M60 66 C100 62 150 62 190 68','','#e8eef2',5)}${p('M60 66 C100 62 150 62 190 68','','#cfd9e0',1.5)}${lab(120,120,'silver skin')}`;
const porkClean=`${p('M24 80 C24 62 60 56 120 56 C180 56 216 64 218 78 C220 92 184 100 120 100 C60 100 24 96 24 80Z','#e58f8a','#b9605a',1.5)}`;
const medallions=pile(9,120,78,44,24,(x,y)=>c(x,y,13,'#e58f8a','#b9605a',1.4)+c(x-3,y-2,4,'#f0aca6'));
const shrimp=`${p('M60 100 C40 80 50 44 90 36 C130 28 170 44 176 76 C180 96 168 112 150 112 C154 96 148 70 120 64 C96 60 80 76 84 96 Z','#f3c7bd','#c98d80',1.4)}${[0,1,2,3,4].map(i=>p(`M${82+i*18} ${42+(i>2?i*4:0)} C${78+i*18} ${56} ${84+i*16} ${66} ${92+i*14} ${70}`,'','#e3a99c',1)).join('')}${p('M64 104 L48 118 L70 116Z','#e88f7c','#c96a58',1)}${p('M88 46 C120 38 160 50 166 80','','#6b5a4a',2)}`;
const shrimpClean=shrimp.replace('#6b5a4a','#f6d9d1');

const potLong=`${e(120,76,70,30,'#d9b072','#a37c3e',0,1.5)}${c(90,70,1.5,'#a37c3e')}${c(150,84,1.5,'#a37c3e')}`;
const potPlanks=`${r(52,50,136,52,'#f4e3b0','#a37c3e',8)}`;
const fries=pile(22,120,78,44,26,(x,y,a)=>r(x-22,y-3.5,44,7,'#f4e3b0','#c9a25e',2,a*.2-18));
const potGrated=pile(70,120,80,40,22,(x,y,a)=>r(x-6,y-1,12,2,'#f4e3b0','#c9a25e',1,a));
const steakS=`${p('M40 76 C40 54 80 44 130 46 C180 48 204 62 202 80 C200 98 168 108 120 106 C76 104 40 96 40 76Z','#b8433a','#7e2a22',1.5)}${p('M70 60 C110 72 150 78 186 92','','#e8b0a6',3)}${[0,1,2,3,4,5].map(i=>p(`M${60+i*24} ${54} L${86+i*22} ${100}`,'','#9a352d',1)).join('')}${lab(120,126,'grain runs this way ↘')}`;
const steakSlices=pile(10,120,78,44,24,(x,y,a)=>`<g transform="rotate(${a*.2-18} ${x} ${y})">${r(x-5,y-16,10,32,'#b8433a','#7e2a22',3)}${r(x-2,y-14,4,28,'#e07a6a','',2)}</g>`);
const baconStrips=`${[0,1,2,3].map(i=>`${r(40,50+i*14,160,11,'#e9a19a','#b9605a',3)}${p(`M44 ${55+i*14} C80 ${52+i*14} 120 ${58+i*14} 196 ${54+i*14}`,'','#f7ded6',3)}`).join('')}`;
const lardons=pile(36,120,78,42,24,(x,y,a)=>r(x-5,y-2.5,10,5,'#e9a19a','#b9605a',1.5,a)+r(x-4,y-1,8,1.6,'#f7ded6','',.8,a));
const doughBall=`${e(120,80,46,30,'#f3dfb8','#d6bd8a',0,1.6)}${p('M90 74 q30 -12 60 0','','#e5cd9c',2)}`;
const doughFlat=`${e(130,82,66,22,'#f3dfb8','#d6bd8a',0,1.6)}`;
const doughSmooth=`${e(120,80,44,30,'#f6e6c4','#d6bd8a',0,1.6)}${e(108,70,14,6,'#fff8e8','',0)}`;
const station=`${[[50,'#f4efe0','flour'],[120,'#f6d77a','egg'],[190,'#d9a35b','crumbs']].map(([x,f,l])=>`${c(x,72,30,'#eef1f4','#b9c2cc',2)}${c(x,72,22,f,'',0)}${lab(x,118,l)}`).join('')}`;
const breaded=pile(6,120,78,40,22,(x,y,a)=>e(x,y,18,10,'#d9a35b','#a8742f',a)+pile(8,x,y,12,6,(u,v)=>c(u,v,1.2,'#b9864a'),(x|0)));
/* ---- techniques ---- */
const CLAW='Claw grip: curl your fingertips under and let your knuckles guide the side of the blade.';
const T={
onion_dice:{n:'Dice an onion',size:'5 mm or 1 cm dice',
 how:['Trim the top, keep the root on – it holds the layers together.','Halve through the root and peel.','Lay it flat. Make 1–2 cuts parallel to the board, towards the root but not through it.','Cut down lengthwise, close together, again stopping short of the root.','Now slice across: the onion falls into even dice. Throw away the root end.',CLAW],
 st:[{c:'Trim the top end, then halve through the root',d:onionWhole,cut:[[160,40,160,110],[72,75,168,75]]},
     {c:'Peel, lay flat. Cut parallel to the board (not through the root)',d:onionHalf,cut:[[176,62,84,62],[176,88,84,88]],m:'flat'},
     {c:'Cut lengthwise, stopping short of the root',d:onionHalf,cut:hcuts(42,108,7,84,178)},
     {c:'Slice across to release the dice',d:onionHalf,keep:1,cut:vcuts(88,172,9,38,112).reverse(),r:onionDice}]},
onion_slice:{n:'Slice an onion (half-moons)',size:'3 mm slices',how:['Halve the onion through the root and peel.','Lay it flat and trim off the root.','Slice across, keeping slices thin and even.',CLAW],
 st:[{c:'Halve through the root and peel',d:onionWhole,cut:[[72,75,168,75]]},{c:'Lay flat and slice thinly across',d:onionHalf,cut:vcuts(80,174,11,36,114),r:onionMoons}]},
onion_wedge:{n:'Cut onion wedges',size:'8 wedges',how:['Halve through the root and peel.','Cut each half into 4 wedges through the root, so the layers stay together when roasting.'],
 st:[{c:'Halve through the root and peel',d:onionWhole,cut:[[72,75,168,75]]},{c:'Cut wedges through the root',d:onionWhole.replace(ON.sk,ON.in),cut:[[120,75,166,75],[120,75,152,42],[120,75,120,32],[120,75,88,42],[120,75,74,75],[120,75,88,108],[120,75,120,118],[120,75,152,108]],r:onionWedges}]},
garlic_mince:{n:'Crush and mince garlic',size:'very fine',how:['Put the clove under the flat of the knife and press down with the heel of your hand. The skin cracks and slips off.','Slice it thinly.','Rock the knife over the pile, keeping the tip on the board, until it is very fine. Scrape it together and repeat.'],
 st:[{c:'Press with the flat of the blade to crack the skin',d:garlic,cut:[[78,74,168,74]],m:'press'},{c:'Peel off the skin, slice thinly',d:garlicSquash,cut:vcuts(80,168,9,62,104)},{c:'Rock the knife over the pile until fine',d:garlicSlices,m:'rock',r:garlicMince}]},
garlic_slice:{n:'Slice garlic thinly',size:'1–2 mm',how:['Crush lightly to peel, or peel with your nails.','Hold the clove flat and slice as thinly as you can.',CLAW],
 st:[{c:'Peel the clove',d:garlic,cut:[[78,74,168,74]],m:'press'},{c:'Slice thinly across',d:garlicSquash.replace('#d9cba7','#fbf6e6'),cut:vcuts(80,168,10,62,104),r:garlicSlices}]},
ginger:{n:'Peel and grate ginger',size:'fine paste',how:['Scrape the skin off with the edge of a teaspoon. It follows the bumps and wastes nothing.','Grate on the finest side of the grater, across the fibres.','Squeeze or chop any stringy bits left over.'],
 st:[{c:'Scrape off the skin with a teaspoon',d:ginger,cut:[[66,80,96,70],[92,68,118,60],[118,64,148,66],[146,74,170,90],[80,96,160,96]],m:'scrape',r:gingerPeeled},{c:'Grate on the fine side',d:grater,m:'grate',food:'#f6e2a6',r:gingerGrated}]},
soffritto:{n:'Soffritto: fine-dice onion, carrot, celery',size:'3–5 mm',how:['Soffritto is the base of most Italian sauces and soups: equal-ish amounts of onion, carrot and celery, diced small.','Dice the onion fine (see “Dice an onion”).','Cut the carrot into planks, then thin sticks, then tiny cubes.','Split celery lengthwise into thin strips, then slice across.','Small, even pieces melt into the sauce. Cook them slowly 8–10 minutes until soft and sweet, not brown.'],
 st:[{c:'Carrot: cut into 5 cm pieces',d:carrot,cut:[[38,54,38,92],[92,54,92,96],[146,56,146,92],[196,58,196,82]]},
     {c:'Square off the sides (look at the cut end)',d:carrotEnd,cut:[[94,40,94,110],[146,40,146,110],[85,49,155,49],[85,101,155,101]]},
     {c:'Slice into thin planks',d:carrotSquare,cut:hcuts(49,101,6,90,150)},
     {c:'Stack and cut into thin sticks',d:carrotSquare+hcuts(49,101,6,94,146).map(([a,b,x,d])=>`<line x1="${a}" y1="${b}" x2="${x}" y2="${d}" stroke="#c86a12" stroke-width=".8"/>`).join(''),cut:vcuts(94,146,6,44,106)},
     {c:'Line the sticks up and cut across into tiny cubes',d:carrotSticks,cut:vcuts(62,178,18,52,98),r:carrotBrun},
     {c:'Celery: split lengthwise into strips',d:celery,cut:hcuts(64,88,3,28,212)},
     {c:'Slice across, close together',d:celery,cut:vcuts(30,206,20,58,92),r:celeryDice},
     {c:'Onion, carrot and celery ready to fry slowly',d:'',r:soffritto,hold:2400}]},
carrot_brunoise:{n:'Fine-dice a carrot (brunoise)',size:'3 mm cubes',how:['Cut the carrot into 5 cm pieces.','Trim the round sides off to make a block, so it sits flat and safe.','Slice into 3 mm planks, stack them and cut 3 mm sticks.','Cut across the sticks into tiny cubes.',CLAW],
 st:[{c:'Cut into 5 cm pieces',d:carrot,cut:[[38,54,38,92],[92,54,92,96],[146,56,146,92],[196,58,196,82]]},{c:'Square off the round sides',d:carrotEnd,cut:[[94,40,94,110],[146,40,146,110],[85,49,155,49],[85,101,155,101]]},{c:'Slice into planks',d:carrotSquare,cut:hcuts(49,101,6,90,150)},{c:'Stack, cut into sticks',d:carrotSquare+hcuts(49,101,6,94,146).map(([a,b,x,d])=>`<line x1="${a}" y1="${b}" x2="${x}" y2="${d}" stroke="#c86a12" stroke-width=".8"/>`).join(''),cut:vcuts(94,146,6,44,106)},{c:'Cut across into tiny cubes',d:carrotSticks,cut:vcuts(62,178,18,52,98),r:carrotBrun}]},
carrot_dice:{n:'Dice a carrot',size:'1 cm cubes',how:['Peel and cut into 5 cm pieces.','Halve lengthwise, lay flat, then cut each half into 1 cm strips.','Cut across into 1 cm cubes.',CLAW],
 st:[{c:'Cut into 5 cm pieces',d:carrot,cut:[[38,54,38,92],[92,54,92,96],[146,56,146,92],[196,58,196,82]]},{c:'Cut lengthwise into 1 cm strips',d:carrotPiece,cut:hcuts(60,90,3,64,176)},{c:'Cut across into cubes',d:carrotPiece,keep:1,cut:vcuts(72,168,8,56,94),r:carrotDice}]},
carrot_julienne:{n:'Julienne (matchsticks)',size:'3 × 3 × 50 mm',how:['Cut into 5 cm pieces and square off.','Slice into 3 mm planks.','Stack and cut into 3 mm matchsticks.'],
 st:[{c:'Cut into 5 cm pieces',d:carrot,cut:[[38,54,38,92],[92,54,92,96],[146,56,146,92],[196,58,196,82]]},{c:'Slice into planks',d:carrotSquare,cut:hcuts(49,101,6,90,150)},{c:'Stack and cut into matchsticks',d:carrotSquare,cut:vcuts(94,146,6,44,106),r:carrotMatch}]},
carrot_coins:{n:'Slice carrot rounds',size:'5 mm rounds',how:['Peel, top and tail.','Slice straight across into even rounds.',CLAW],st:[{c:'Slice straight across',d:carrot,cut:vcuts(40,196,14,52,96),r:carrotCoins}]},
carrot_diag:{n:'Slice carrot on the diagonal',size:'3 mm ovals',how:['Hold the knife at about 45° to the carrot.','Slice thinly. Bigger, thinner pieces cook fast in a stir-fry.'],st:[{c:'Angle the knife and slice thinly',d:carrot,cut:Array.from({length:12},(_,i)=>[44+i*13,54,58+i*13,96]),r:carrotDiag}]},
grate:{n:'Grate on a box grater',size:'coarse shreds',how:['Stand the grater on a board, hold the handle firmly.','Push the food down the coarse side with long strokes.','Stop when the piece gets small – your knuckles are next.'],st:[{c:'Long strokes down the coarse side',d:grater,m:'grate',food:'#f08a24',r:carrotMatch}]},
beet_grate:{n:'Grate cooked beets',size:'coarse',how:['Use cooked, peeled beets. Wear gloves or rub your hands with oil – beet stains.','Grate on the coarse side with long strokes.'],st:[{c:'Grate cooked beets on the coarse side',d:grater,m:'grate',food:'#8e1f4a',r:pile(26,120,78,48,26,(x,y,a)=>r(x-14,y-1.5,28,3,'#8e1f4a','',1,a))}]},
celery_dice:{n:'Dice celery',size:'5 mm',how:['Trim the base and leaves.','Split each stick lengthwise into 2–3 strips.','Line them up and slice across.'],st:[{c:'Split lengthwise into strips',d:celery,cut:hcuts(64,88,3,28,212)},{c:'Slice across',d:celery,cut:vcuts(30,206,20,58,92),r:celeryDice}]},
pepper_strips:{n:'Cut a pepper into strips',size:'1 cm strips',how:['Stand the pepper on its base and cut the four sides off around the core.','Throw away the core and seeds.','Lay each piece skin-side down (the knife grips better) and cut into strips.'],
 st:[{c:'Cut the 4 sides off around the core',d:pepperTop,cut:[[96,34,96,114],[144,34,144,114],[74,56,166,56],[74,90,166,90]]},{c:'Skin-side down, cut into strips',d:pepperFlat,cut:vcuts(72,170,9,50,104),r:pepperStrips}]},
pepper_dice:{n:'Dice a pepper',size:'1 cm',how:['Cut the four sides off around the core.','Cut each piece into strips, skin-side down.','Turn the strips and cut across into squares.'],
 st:[{c:'Cut the 4 sides off around the core',d:pepperTop,cut:[[96,34,96,114],[144,34,144,114],[74,56,166,56],[74,90,166,90]]},{c:'Cut into strips',d:pepperFlat,cut:vcuts(72,170,9,50,104)},{c:'Cut across into squares',d:pepperFlat,keep:1,cut:hcuts(52,102,4,68,174),r:pepperDice}]},
pepper_halve:{n:'Halve and deseed a pepper',size:'2 boats',how:['Lay the pepper on its side and cut lengthwise through the stem.','Scoop out the seeds and cut away the white ribs with a small knife.','Leave the stem on – it helps the halves keep their shape when stuffed.'],
 st:[{c:'Cut lengthwise through the stem',d:pepperSide,cut:[[40,74,220,74]]},{c:'Cut out the white ribs and seeds',d:pepperHalf,cut:[[96,66,104,82],[136,66,144,82],[176,66,190,82]],m:'scrape',r:pepperClean}]},
broccoli:{n:'Cut broccoli into florets',size:'bite-sized',how:['Turn the head upside down.','Cut each small branch off where it meets the main stalk.','Split big florets through their stems.','Peel the thick stalk and slice it – it is just as good to eat.'],
 st:[{c:'Cut each floret where it joins the stalk',d:broc('#4f8a3a','#2f5e22'),cut:[[94,76,108,90],[132,90,146,76],[112,70,128,70],[104,86,114,96],[126,96,136,86]],r:florets('#4f8a3a','#2f5e22')}]},
cauli:{n:'Cut cauliflower into florets',size:'bite-sized',how:['Pull off the leaves and cut out the core with the tip of the knife.','Cut each floret off at its stem.','Halve big florets so they cook at the same speed.'],
 st:[{c:'Cut out the core, then each floret',d:broc('#f4efe0','#cfc5a6'),cut:[[94,76,108,90],[132,90,146,76],[112,70,128,70],[104,86,114,96],[126,96,136,86]],r:florets('#f4efe0','#cfc5a6')}]},
potato_chunks:{n:'Cut potato chunks',size:'3 cm chunks',how:['Halve the potato lengthwise and lay it flat – it can’t roll.','Cut each half lengthwise into 2–3 strips.','Cut across into even chunks so they cook at the same time.'],
 st:[{c:'Halve lengthwise',d:potato('#d9b072','#a37c3e'),cut:[[58,76,182,76]]},{c:'Flat side down, cut into strips',d:potHalf('#d9b072','#f4e3b0','#a37c3e'),cut:hcuts(52,100,3,62,178)},{c:'Cut across into chunks',d:potHalf('#d9b072','#f4e3b0','#a37c3e'),keep:1,cut:vcuts(64,176,4,48,104),r:chunks('#f4e3b0','#a37c3e')}]},
sweet_potato:{n:'Cut sweet potato chunks',size:'3 cm chunks',how:['Peel if you like (the skin roasts nicely).','Halve lengthwise and lay flat.','Cut into strips, then across into chunks.'],
 st:[{c:'Halve lengthwise',d:potato('#b9602e','#7f3e18'),cut:[[58,76,182,76]]},{c:'Cut into strips',d:potHalf('#b9602e','#f39a4c','#7f3e18'),cut:hcuts(52,100,3,62,178)},{c:'Cut across into chunks',d:potHalf('#b9602e','#f39a4c','#7f3e18'),keep:1,cut:vcuts(64,176,4,48,104),r:chunks('#f39a4c','#7f3e18')}]},
tomato_dice:{n:'Dice a tomato',size:'1 cm',how:['Use a sharp or serrated knife – a blunt one squashes it.','Cut out the core, halve and lay cut side down.','Slice into strips, then across into cubes.'],
 st:[{c:'Cut out the stem, halve',d:tomato,cut:[[76,76,164,76]]},{c:'Cut side down, slice into strips',d:tomHalf,cut:vcuts(82,158,6,38,114)},{c:'Turn and cut across into cubes',d:tomHalf,keep:1,cut:hcuts(38,114,6,80,160),r:tomDice}]},
tomato_slice:{n:'Slice a tomato',size:'5 mm slices',how:['Lay the tomato on its side.','Saw gently with a serrated or very sharp knife, letting the blade do the work.'],st:[{c:'Slice across with a sawing motion',d:tomato,cut:vcuts(82,158,7,34,118),r:tomSlices}]},
cherry_halve:{n:'Halve cherry tomatoes',size:'halves',how:['Quick way: put them between two plates, hold the top plate and slice through the gap.','Or halve them one by one on the board.'],st:[{c:'Halve each tomato',d:cherry,cut:[[78,46,78,74],[110,42,110,70],[146,46,146,74],[92,78,92,106],[128,80,128,108],[162,76,162,104]],r:cherryHalf}]},
cucumber_dice:{n:'Dice a cucumber',size:'1 cm',how:['Halve lengthwise.','For crunchier salads, scrape out the seeds with a teaspoon.','Cut each half into strips, then across into cubes.'],
 st:[{c:'Halve lengthwise',d:cuc,cut:[[22,70,218,70]]},{c:'Scrape out the seeds (optional)',d:cucHalf,cut:[[36,70,204,70]],m:'scrape',r:cucSeedless},{c:'Cut into strips, then across',d:cucSeedless,cut:hcuts(58,82,2,30,210).concat(vcuts(34,206,12,54,86)),r:cucDice}]},
cucumber_sticks:{n:'Cut cucumber sticks',size:'finger length',how:['Cut into 8 cm lengths.','Quarter each piece lengthwise.'],st:[{c:'Cut into lengths',d:cuc,cut:[[80,52,80,88],[140,52,140,88]]},{c:'Quarter lengthwise',d:cucHalf,cut:hcuts(56,84,4,26,214),r:cucSticks}]},
cucumber_rounds:{n:'Slice thick cucumber rounds',size:'1.5 cm',how:['Slice straight across into thick rounds that can hold a topping.'],st:[{c:'Slice straight across',d:cuc,cut:vcuts(30,210,10,52,88),r:cucRounds}]},
cucumber_thin:{n:'Slice cucumber thinly',size:'2 mm',how:['Use a mandoline if you have one, always with the hand guard.','Or slice slowly with a sharp knife, claw grip.','Salt and drain for 5 minutes for a crisp salad.'],st:[{c:'Slice as thinly as you can',d:cuc,cut:vcuts(30,210,22,52,88),r:cucThin}]},
zucchini_noodles:{n:'Make zucchini noodles',size:'long ribbons',how:['Use a spiraliser, or a vegetable peeler for wide ribbons.','Peel long strips from top to bottom, turning the zucchini as you go.','Stop at the seedy middle.'],st:[{c:'Peel long ribbons from end to end',d:zuc,cut:[[28,62,212,62],[28,70,212,70],[28,78,212,78]],m:'peel',r:zucRibbons}]},
zucchini_dice:{n:'Dice a zucchini',size:'1–1.5 cm',how:['Trim both ends and quarter lengthwise.','Line up the quarters and cut across.'],st:[{c:'Quarter lengthwise',d:zuc,cut:hcuts(56,84,2,26,214)},{c:'Cut across into cubes',d:zuc,keep:1,cut:vcuts(30,210,14,52,88),r:zucDice}]},
herbs:{n:'Chop fresh herbs',size:'fine',how:['Wash and dry well – wet herbs turn to mush.','Pick the leaves off woody stems (dill and parsley stems are fine to use).','Bunch tightly, slice across, then rock the knife over the pile.'],st:[{c:'Bunch the leaves tightly',d:herbs,hold:1200},{c:'Rock the knife over the pile',d:herbBunch,m:'rock',r:herbChopped}]},
chiffonade:{n:'Shred leaves (chiffonade)',size:'thin ribbons',how:['Stack the leaves.','Roll them up tightly like a cigar.','Slice thinly across the roll and fluff the ribbons apart.'],st:[{c:'Stack the leaves',d:leaves,hold:1100},{c:'Roll tightly into a cigar',d:cigar,hold:900},{c:'Slice thinly across',d:cigar,cut:vcuts(72,168,14,58,92),r:ribbons}]},
lettuce:{n:'Shred lettuce',size:'1 cm ribbons',how:['Stack a few leaves, fold or roll them.','Slice across into ribbons.'],st:[{c:'Stack the leaves and slice across',d:lettuce,cut:vcuts(64,186,9,40,118),r:ribbons.replace(/#3f9a3a/g,'#9fcd62')}]},
kale:{n:'Strip and tear kale',size:'bite-sized',how:['Hold the stem in one hand and pull the leaf off with the other – it strips right off.','Tear the leaves into pieces and throw away the stems.','Massage with lemon and salt to soften.'],st:[{c:'Pull the leaf off along the stem',d:kale,cut:[[46,78,200,78]],m:'scrape'},{c:'Tear into pieces',d:kale,hold:400,r:kaleTorn}]},
avocado:{n:'Cut an avocado',size:'slices',how:['Cut lengthwise around the stone.','Twist the halves apart.','Spoon the stone out (safer than hitting it with the knife).','Score slices through the flesh, not the skin, then scoop out with a spoon.'],
 st:[{c:'Cut lengthwise around the stone',d:avoWhole,cut:[[120,28,120,130]]},{c:'Twist apart, spoon out the stone',d:avoHalves,hold:1500},{c:'Score slices, scoop out with a spoon',d:avoHalf,cut:vcuts(88,152,6,40,118),r:avoSlices}]},
strawberry:{n:'Hull and slice strawberries',size:'slices',how:['Wash before hulling so they don’t get waterlogged.','Cut the green top off at a slight angle, or twist out the hull with a knife tip.','Slice from top to tip.'],st:[{c:'Cut off the green top',d:straw,cut:[[84,54,156,54]],r:strawHulled},{c:'Slice from top to tip',d:strawHulled,cut:vcuts(92,148,5,54,120),r:strawSlices}]},
apple_wedges:{n:'Core and wedge an apple',size:'8 wedges',how:['Halve through the stem, then quarter.','Cut the core out of each quarter with a diagonal cut.','Cut each quarter in two.'],st:[{c:'Quarter through the stem',d:apple,cut:[[120,32,120,124],[74,78,166,78]],r:appleQuarters},{c:'Cut out the cores, then halve each',d:appleQuarters,cut:[[74,72,96,52],[144,52,166,72],[166,84,144,106],[96,106,74,84]],r:appleWedges}]},
apple_core:{n:'Core a whole apple',size:'whole',how:['Push an apple corer down through the middle, or cut a cone around the core with a small knife.','Stop 1 cm before the bottom so the filling stays in when baking.'],st:[{c:'Cut a circle around the core',d:apple,cut:[[110,68,130,68],[130,68,130,88],[130,88,110,88],[110,88,110,68]],m:'scrape',r:appleCored}]},
chicken_strips:{n:'Cut chicken into strips',size:'1 cm strips',how:['Use a separate board for raw meat.','Look for the lines (the grain) in the meat.','Cut across the grain into strips of the same thickness so they cook evenly.','Wash the board, knife and your hands afterwards.'],st:[{c:'Slice across the grain',d:chicken,cut:Array.from({length:9},(_,i)=>[62+i*16,36,50+i*16,114]),r:chickenStrips}]},
chicken_cubes:{n:'Cut chicken into pieces',size:'3–4 cm',how:['Separate board for raw meat.','Cut into strips across the grain, then across into pieces.'],st:[{c:'Cut into wide strips',d:chicken,cut:Array.from({length:5},(_,i)=>[66+i*30,36,54+i*30,114])},{c:'Then across into pieces',d:chicken,keep:1,cut:hcuts(44,108,2,36,206),r:chickenCubes}]},
chicken_slice:{n:'Slice cooked chicken',size:'5 mm slices',how:['Let cooked chicken rest a few minutes first so it stays juicy.','Slice across the grain.'],st:[{c:'Slice across the grain',d:chickenCooked,cut:Array.from({length:12},(_,i)=>[60+i*12,38,50+i*12,112]),r:chickenSlices}]},
salmon_cube:{n:'Skin and cube salmon',size:'2 cm cubes',how:['Lay skin-side down. Cut down to the skin at the tail end.','Hold the skin and slide the knife flat along it, angled slightly down.','Cut into 2 cm strips, then across into cubes.'],st:[{c:'Slide the knife along the skin',d:salmon,cut:[[206,96,34,96]],m:'flat',r:salmonSkinless},{c:'Cut into strips, then cubes',d:salmonSkinless,cut:vcuts(40,206,8,44,106).concat(hcuts(50,100,2,32,210)),r:salmonCubes}]},
spring_onion:{n:'Slice spring onion',size:'thin rings',how:['Trim the roots and any limp tops.','Line up a few and slice thinly, on a slight angle if you like.'],st:[{c:'Slice thinly across',d:springOnion,cut:vcuts(28,214,20,48,96),r:soRings}]},
mushroom:{n:'Slice mushrooms',size:'5 mm',how:['Wipe with a damp towel instead of soaking.','Trim the stem end.','Lay flat on the cap side down and slice.'],st:[{c:'Slice from top to stem',d:mush,cut:vcuts(76,164,7,32,116),r:mushSlices}]},
green_beans:{n:'Top and tail green beans',size:'3–4 cm',how:['Line up a handful so the stem ends are level.','Cut the stem ends off in one go.','Cut into pieces if the recipe says.'],st:[{c:'Line up and trim the stem ends',d:beans,cut:[[46,50,46,104]]},{c:'Cut into short lengths',d:beans,keep:1,cut:vcuts(60,200,4,50,104),r:beansCut}]},
lemon:{n:'Juice a lemon',size:'about 2 tbsp',how:['Roll the lemon on the board, pressing down – it releases more juice.','Halve across the middle.','Squeeze over a sieve or your fingers to catch the pips.'],st:[{c:'Roll firmly, then halve across',d:lemon,cut:[[120,34,120,118]],r:`${e(96,76,24,34,'#f8e98c','#c9a81c',0,2)}${e(150,76,24,34,'#f8e98c','#c9a81c',0,2)}${[0,1,2,3,4,5,6,7].map(i=>`<line x1="96" y1="76" x2="${96+20*Math.cos(i*.785)}" y2="${76+28*Math.sin(i*.785)}" stroke="#e9d45e"/>`).join('')}`}]},
cabbage_shred:{n:'Shred cabbage',size:'3 mm ribbons',how:['Pull off the tough outer leaves.','Halve through the core, then quarter.','Cut the hard core out of each quarter with a diagonal cut.','Lay the quarter flat and slice as thinly as you can.',CLAW],
 st:[{c:'Halve and quarter through the core',d:cab,cut:[[120,22,120,130],[66,76,174,76]]},{c:'Cut the core out at an angle',d:cabQuarter,cut:[[70,74,96,100]],r:cabQuarter.replace(p('M70 100 L96 100 L70 74 Z','#f2f5df','#b9c98a',1.2),'').replace(lab(84,124,'core'),'')},{c:'Slice thinly across',d:cabQuarter.replace(p('M70 100 L96 100 L70 74 Z','#f2f5df','#b9c98a',1.2),'').replace(lab(84,124,'core'),''),cut:Array.from({length:11},(_,i)=>[80+i*9,44+i*1.6,80+i*9,110]),r:cabShred}]},
cauli_rice:{n:'Make cauliflower rice',size:'rice-sized',how:['Cut the cauliflower into florets and dry them well.','Grate on the coarse side of a box grater, or pulse in a food processor in short bursts.','Stop when it looks like rice – too long and it turns to mush.','Fry in a hot pan without a lid 5 minutes.'],
 st:[{c:'Cut into florets',d:broc('#f4efe0','#cfc5a6'),cut:[[94,76,108,90],[132,90,146,76],[112,70,128,70]],r:florets('#f4efe0','#cfc5a6')},{c:'Grate on the coarse side',d:grater,m:'grate',food:'#f4efe0',r:cauliRice}]},
tzatziki_cuc:{n:'Grate and squeeze cucumber',size:'for tzatziki',how:['Grate the cucumber on the coarse side, skin on.','Put it in a clean towel or sieve, twist and squeeze out as much water as you can.','Dry cucumber keeps tzatziki thick instead of watery.'],
 st:[{c:'Grate on the coarse side',d:grater,m:'grate',food:'#d9edc2',r:cucShreds},{c:'Squeeze out the water in a towel',d:towel,hold:1800}]},
egg_separate:{n:'Separate an egg',size:'white and yolk',how:['Cold eggs separate more easily.','Tap the egg on a flat surface (not the bowl edge) so shell doesn’t get in.','Over a bowl, pass the yolk between the two shell halves and let the white fall into the bowl.','Or tip the egg into your clean hand and let the white run through your fingers.','Cartons of egg whites save time and waste.'],
 st:[{c:'Tap on a flat surface to crack',d:egg,cut:[[86,76,154,76]],m:'press'},{c:'Pass the yolk between the shell halves',d:eggSep,hold:2000},{c:'Whites in one bowl, yolk in another',d:eggDone,hold:1500}]},
lettuce_cups:{n:'Make lettuce cups',size:'whole leaves',how:['Cut off the base of the lettuce.','Peel the leaves off one by one, keeping them whole.','Wash and dry well. The curved inner leaves make the best cups.'],
 st:[{c:'Cut off the base',d:romaine,cut:[[46,50,46,104]]},{c:'Separate the leaves into cups',d:romaine,hold:500,r:cups}]},
pork_trim:{n:'Trim and slice pork tenderloin',size:'2 cm medallions',how:['Find the shiny, silvery skin on one side – it goes tough when cooked.','Slide the tip of the knife under it, angle the blade up slightly and cut along it, pulling the strip taut.','After cooking and resting, slice into medallions.'],
 st:[{c:'Slide the knife under the silver skin',d:pork,cut:[[60,66,190,68]],m:'flat',r:porkClean},{c:'Rest, then slice into medallions',d:porkClean,cut:vcuts(32,212,9,52,104),r:medallions}]},
shrimp_devein:{n:'Peel and devein shrimp',size:'whole',how:['Pull off the legs, then peel the shell away. Leave the tail on if you like.','Run a small knife shallowly along the back.','Lift out the dark vein with the knife tip and rinse.'],
 st:[{c:'Cut shallowly along the back',d:shrimp,cut:[[88,46,164,70]],m:'scrape'},{c:'Lift out the dark vein',d:shrimp,hold:300,r:shrimpClean}]},
potato_fries:{n:'Cut potato fries',size:'1 cm sticks',how:['Square off the sides so the potato sits flat.','Slice into 1 cm planks.','Stack a few planks and cut into 1 cm sticks.','Soak 15 minutes in cold water and dry very well for crispier fries.'],
 st:[{c:'Trim the sides flat',d:potLong,cut:[[50,50,190,50],[50,102,190,102]]},{c:'Slice into 1 cm planks',d:potPlanks,cut:hcuts(50,102,5,48,192)},{c:'Stack and cut into sticks',d:potPlanks,keep:1,cut:vcuts(56,184,12,46,106),r:fries}]},
potato_grate:{n:'Grate and squeeze potatoes',size:'fine or coarse',how:['Peel and grate the potatoes (fine for cepelinai and kugelis, coarse for hash browns).','Work fast or add a little lemon or hot milk – grated potato goes grey quickly.','Squeeze out the liquid in a cloth. For cepelinai, let the liquid settle and keep the white starch at the bottom.'],
 st:[{c:'Grate the potatoes',d:grater,m:'grate',food:'#f4e3b0',r:potGrated},{c:'Squeeze out the liquid in a cloth',d:towel.replace('twist and squeeze hard','keep the starch that settles'),hold:1800}]},
steak_slice:{n:'Slice meat across the grain',size:'thin slices',how:['Find the grain: the lines of muscle fibre running through the meat.','Cut across those lines, not along them – this makes every bite tender.','For stir-fries, freeze the meat 30 minutes first so it slices thinly.','Rest cooked steak 5 minutes before slicing so the juices stay in.'],
 st:[{c:'Slice across the grain',d:steakS,cut:Array.from({length:9},(_,i)=>[70+i*15,42,56+i*15,108]),r:steakSlices}]},
bacon_dice:{n:'Cut bacon into lardons',size:'1 cm strips',how:['Stack the rashers.','Cut across into 1 cm strips.','Start them in a cold pan so the fat melts slowly and they crisp evenly.'],
 st:[{c:'Stack the rashers, cut across',d:baconStrips,cut:vcuts(44,196,12,46,106),r:lardons}]},
knead_dough:{n:'Knead dough',size:'smooth and stretchy',how:['Push the dough away with the heel of your hand.','Fold it back over itself.','Turn it a quarter turn and repeat.','After 5–10 minutes it turns smooth and springs back when poked.','Sticky dough? Oil your hands instead of adding lots of flour.'],
 st:[{c:'Push away with the heel of your hand',d:doughBall,hold:500,r:doughFlat},{c:'Fold back and give it a quarter turn',d:doughFlat,hold:400,r:doughBall},{c:'Repeat until smooth and springy',d:doughBall,hold:500,r:doughSmooth}]},
breading:{n:'Bread and coat (flour, egg, crumbs)',size:'even coating',how:['Set up three plates: seasoned flour, beaten egg, breadcrumbs.','Use one hand for dry and the other for wet, so your fingers don’t get clumpy.','Flour, shake off, egg, let drip, then press into the crumbs on both sides.','Rest 10 minutes before frying so the coating sticks.'],
 st:[{c:'Flour → egg → crumbs',d:station,hold:2200},{c:'Press the crumbs on firmly',d:station,hold:300,r:breaded}]},
};
const BOARD=`<rect x="4" y="4" width="232" height="142" rx="12" fill="#d9a86c"/><rect x="4" y="4" width="232" height="142" rx="12" fill="url(#tqWood)"/>`;
const KNIFE=`<g class="tq-k"><path d="M-60 0 L48 0 L48 -15 L-44 -15 C-54 -15 -60 -8 -60 0Z" fill="#e7ebef" stroke="#8a94a1" stroke-width="1.1"/><path d="M-58 -1 L48 -1" stroke="#fff" stroke-width="1.4"/><rect x="48" y="-17" width="40" height="15" rx="5" fill="#2f3337"/><circle cx="60" cy="-9.5" r="1.6" fill="#b9c0c7"/><circle cx="76" cy="-9.5" r="1.6" fill="#b9c0c7"/></g>`;
const SPOON=`<g class="tq-k"><ellipse cx="0" cy="-5" rx="9" ry="6" fill="#d8dde2" stroke="#8a94a1"/><rect x="8" y="-7" width="42" height="4" rx="2" fill="#b9c0c7"/></g>`;
const PEELER=`<g class="tq-k"><rect x="-14" y="-9" width="28" height="7" rx="2" fill="#d8dde2" stroke="#8a94a1"/><rect x="-4" y="-2" width="8" height="34" rx="4" fill="#e5533d"/></g>`;
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
function play(host,id){const t=T[id];if(!host||!t)return;const tok={};host._tq=tok;
  host.innerHTML=`<svg viewBox="0 0 240 150" class="tqsvg"><defs><pattern id="tqWood" width="60" height="12" patternUnits="userSpaceOnUse"><path d="M0 6 Q15 3 30 6 T60 6" stroke="#c4935a" stroke-width="1" fill="none" opacity=".5"/></pattern></defs>${BOARD}<g class="tq-d"></g><g class="tq-c"></g><g class="tq-r"></g><g class="tq-t"></g></svg><div class="tqcap"></div>`;
  const svg=host.querySelector('svg'),D=svg.querySelector('.tq-d'),C=svg.querySelector('.tq-c'),R=svg.querySelector('.tq-r'),TL=svg.querySelector('.tq-t'),cap=host.querySelector('.tqcap');
  const alive=()=>host._tq===tok&&host.isConnected;
  const place=(g,x,y,a,lift)=>{g.setAttribute('transform',`translate(${x} ${y}) rotate(${a}) translate(0 ${-lift})`)};
  (async()=>{while(alive()){for(let si=0;si<t.st.length&&alive();si++){const s=t.st[si];
      cap.textContent=`${si+1}/${t.st.length} · ${s.c}`;
      if(!s.keep)C.innerHTML='';R.innerHTML='';D.style.opacity=1;D.innerHTML=s.d;TL.innerHTML='';
      D.animate&&D.animate([{opacity:.2},{opacity:1}],{duration:250});
      const m=s.m||'chop',cuts=s.cut||[];
      if(m==='grate'){TL.innerHTML=`<g class="tq-g"><rect x="-14" y="-18" width="28" height="36" rx="7" fill="${s.food}" stroke="rgba(0,0,0,.25)"/></g>`;const g=TL.firstChild;
        for(let k=0;k<5&&alive();k++){g.animate([{transform:'translate(120px,30px)'},{transform:'translate(120px,110px)'}],{duration:520,easing:'ease-in-out'});await sleep(560)}
        TL.innerHTML='';}
      else if(m==='rock'){TL.innerHTML=KNIFE;const g=TL.firstChild;
        for(let k=0;k<10&&alive();k++){const x=86+k*7,ang=k%2?-4:-18;place(g,x+56,86,ang,0);await sleep(170)}
        TL.innerHTML='';}
      else if(cuts.length){TL.innerHTML=m==='scrape'?SPOON:m==='peel'?PEELER:KNIFE;const g=TL.firstChild;
        for(const[x1,y1,x2,y2] of cuts){if(!alive())break;const mx=(x1+x2)/2,my=(y1+y2)/2,ang=Math.atan2(y2-y1,x2-x1)*180/Math.PI;
          const L=document.createElementNS('http://www.w3.org/2000/svg','line');Object.entries({x1,y1,x2,y2}).forEach(([k,v])=>L.setAttribute(k,v));
          L.setAttribute('class',m==='flat'?'tq-cut tq-flat':'tq-cut');
          if(m==='chop'||m==='flat'||m==='press'){const a2=m==='press'?ang:ang;place(g,mx,my,a2,10);g.style.opacity=.95;await sleep(m==='press'?260:150);place(g,mx,my,a2,0);
            if(m!=='press'){C.appendChild(L)}await sleep(m==='press'?420:180);place(g,mx,my,a2,10);await sleep(70)}
          else{const len=Math.hypot(x2-x1,y2-y1);L.style.strokeDasharray=len;L.style.strokeDashoffset=len;C.appendChild(L);
            const steps=14;for(let q=0;q<=steps&&alive();q++){const f=q/steps;place(g,x1+(x2-x1)*f,y1+(y2-y1)*f,m==='peel'?0:ang,0);L.style.strokeDashoffset=len*(1-f);await sleep(40)}}}
        TL.innerHTML='';}
      if(!alive())break;
      if(s.r){await sleep(240);R.innerHTML=s.r;D.style.opacity=0;C.innerHTML='';R.animate&&R.animate([{opacity:0,transform:'scale(.96)'},{opacity:1,transform:'none'}],{duration:350});await sleep(s.hold||1300)}
      else await sleep(s.hold||700);
    }
    await sleep(500)}})();
}
window.TQ=T;window.tqPlay=play;window.tqStop=h=>{if(h)h._tq=null};
})();
