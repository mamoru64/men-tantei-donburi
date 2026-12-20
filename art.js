// All pieces of the detective are drawn in the same coordinate system.
// The broth, face, steam, hands and loupe are independent game sprites.
const ink='#3d211c';
const soups={
  '油そば':['#bf6e12','#ecab27','#ffe087'],
  '醤油':['#542015','#a8420d','#ef9824'],'塩':['#e6a531','#ffe581','#fff6c0'],
  '味噌':['#aa4512','#da6b1b','#fcb442'],'豚骨':['#d6ae7c','#ffedc9','#fff8e6'],
  '鶏白湯':['#e0af45','#ffe595','#ffffd6'],'二郎系':['#ba6b2c','#dc9652','#ffdc82'],
  '家系':['#985321','#d48a44','#ffce7b'],'煮干し':['#736658','#a59a7a','#ebd89b'],
  'つけ麺':['#732b11','#b15220','#ed9d55'],'豚骨魚介':['#8b4f27','#c18141','#ffc680'],
  '担々麺':['#bd2011','#f0470e','#ff9d25'],'その他':['#c24a10','#ff9620','#ffcf50']
};
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const drops=(n,cx,cy,w,h)=>repeat(n,i=>'<ellipse cx="'+(cx+Math.sin(i*27)*w)+'" cy="'+(cy+Math.cos(i*8)*h)+'" rx="'+(2+i%4)+'" ry="'+(1.5+i%3)+'"/>');
function star(x,y,r,c='#ffbf21',b='#713919'){
 return '<path transform="translate('+x+' '+y+') scale('+r/24+')" fill="'+c+'" stroke="'+b+'" stroke-width="4" stroke-linejoin="round" d="M0 -27Q3 -4 20 0Q3 4 0 27Q-3 4 -20 0Q-3 -4 0 -27Z"/>';
}
function nori(x,y,a){return `<g transform="translate(${x} ${y}) rotate(${a})">
 <path d="M0 0 l4 -3 8 2 14 -2 8 2 15 -3 9 2 7 -2 11 2v120H0Z" fill="#26372c" stroke-width="6"/>
 <path d="M7 4h61l-4 12 -24 5 -5 10 -27 14Z" fill="#456343" stroke="none"/>
 <path d="M12 14h9m12 -4h8M10 30l7 -3m9 -5h4m22 -10h8M40 44l19 -9M14 54l8 -4" fill="none" stroke="#7a9258" stroke-width="4"/>
 </g>`}
const steam=d=>'<path stroke="#fffefa" stroke-width="12" fill="none" stroke-linecap="round" d="'+d+'"/>';
function toppings(taste){
let naruto=repeat(16,i=>{let a=i*Math.PI/8;return 'Q '+(47*Math.cos(a+Math.PI/16))+' '+(47*Math.sin(a+Math.PI/16))+' '+(36*Math.cos(a+Math.PI/8))+' '+(36*Math.sin(a+Math.PI/8))});
let green=repeat(19,i=>`<g transform="translate(${312+Math.sin(i*7)*37} ${183+Math.cos(4*i)*20-i%3*6}) rotate(${i*51})"><path d="M-10 6v-7h20v8c0 8-20 8-20-1Z" fill="#41974a" stroke="#344219" stroke-width="2"/><ellipse rx="10" ry="6" fill="#a3d944" stroke="#344219" stroke-width="2.5"/><ellipse rx="5" ry="3" fill="#f4f8a5" stroke="none"/></g>`);
const pork=` <!-- rolled pork -->
 <g transform="translate(218 167) rotate(-20)" stroke-width="5">
 <ellipse rx="70" ry="54" cy="13" fill="#9f4024"/>
 <ellipse rx="70" ry="54" fill="#e28450"/>
 <ellipse rx="60" ry="46" fill="#ffd194" stroke="#9d4926" stroke-width="4"/>
 <path d="M-43 24C-77 -22 -13 -60 32 -31C72 -6 39 38 -2 31C-48 25 -39 -18 -4 -17C27 -15 25 13 3 12Q-8 12 -9 5" stroke="#c25a37" stroke-width="15"/>
 <path d="M-48 5c-3 -20 29 -39 50 -36M42 -10q6 12 -2 22" stroke="#ffb17b" stroke-width="5"/>
 <path d="M-58 -16l9 -9M-34 -38l9 -3M47 -30l6 7" stroke="#fff1be"/>
 </g>`, egg=` <g transform="translate(395 153) rotate(32)">
 <path d="M-54 10C-54 -31 -29 -74 1 -74C37 -74 60 -26 60 9C60 83 -54 79 -54 10Z" fill="#ffcc74" stroke-width="6"/>
 <path d="M-54 8C-54 -33 -28 -73 0 -73C27 -73 50 -32 50 5C50 73 -54 72 -54 8Z" fill="#fffee5" stroke-width="5"/>
 <path d="M-33 5Q-30 -28 -2 -27Q28 -27 30 4Q30 35 -2 36Q-35 35 -33 5" fill="#ff9a10" stroke="#b75414" stroke-width="4"/>
 <path d="M-27 -2Q-8 -30 15 -14" stroke="#ffca24" stroke-width="7"/>
 <ellipse rx="9" ry="5" cx="-13" cy="-10" fill="#fff8c6" stroke="none"/></g>`, swirl=` <g transform="translate(267 209) rotate(-8) scale(1 .82)">
 <path d="M36 0 ${naruto}Z" stroke-width="5" fill="#fff8e5"/>
 <path d="M-13 22C-38 6 -19 -28 6 -23C34 -17 28 16 4 18C-14 20 -20 -6 -3 -8Q11 -10 8 4" stroke="#fb7180" stroke-width="7"/></g>`;
const at=(x,y,s,shape,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})" stroke-width="5">${shape}</g>`;
const meat=(x,y,s)=>at(x-218*s,y-167*s,s,pork);
const half=(x,y,s)=>at(x-395*s,y-153*s,s,egg);
const onion=(x,y,s)=>at(x-312*s,y-183*s,s,green);
const leaf=repeat(6,i=>at(0,0,1,'<path d="M0 0Q-54 -88 -13 -105Q27 -124 0 0" fill="'+(i%2?'#529526':'#94c83b')+'" stroke="#26431c"/><path d="M0 0L-12 -74" stroke="#d3ee70"/>',i*20-48));
const heap=(x,y,rows,color,line,w=29)=>repeat(rows,r=>repeat(r+3,i=>at(x+(i-1-r/2)*w,y+r*19,1,'<rect x="-16" y="-14" width="33" height="29" rx="10" fill="'+color+'" stroke="'+line+'" stroke-width="3"/><path d="M-8 -6h8" stroke="#fff" opacity=".6"/>',i*17%37-18)));
const noodles=repeat(10,i=>at(0,0,1,'<path d="M162 202Q260 '+(18+i*16)+' 380 205" stroke="#a75916" stroke-width="19"/><path d="M162 202Q260 '+(18+i*16)+' 380 205" stroke="#ffdc75" stroke-width="12"/>'));
const yolk='<circle cx="298" cy="170" r="49" fill="#ff8405"/><path d="M265 161q8 -23 31 -24" stroke="#fff191" stroke-width="12"/>';
const bamboo=repeat(3,i=>at(257+i*26,200,1,'<rect y="-105" width="25" height="107" rx="6" fill="#d98a37"/><path d="M8 -90v63" stroke="#ffce74"/>',12+i*9));
const spice=repeat(7,i=>at(0,0,1,'<path d="M326 157q30 -40 84 -5t-22 55" stroke="#981c10" stroke-width="10"/><path d="M326 157q30 -40 84 -5t-22 55" stroke="#ff5440" stroke-width="6"/>',0).replace('translate(0 0)','translate('+(i*7-18)+' '+(i*6-22)+')'));
const fish='<path d="M-55 0Q-23 -43 43 -4L70 -29V30L42 6Q-18 42 -55 0Z" fill="#92acbe"/><path d="M-43 6Q0 14 40 0" stroke="#f0ffff" stroke-width="10"/><circle cx="-28" cy="-6" r="5" fill="#222"/>';
const citrus='<circle r="51" fill="#95c438"/><circle r="42" fill="#ffe65a" stroke="#fffbd2"/>'+repeat(8,i=>at(0,0,1,'<path d="M0 0V-40" stroke="#fffee1"/>',45*i));
switch(taste){
case '家系':return nori(133,100,-17)+nori(203,55,-4)+nori(292,61,10)+half(404,166,.8)+meat(220,175,1)+at(336,225,.96,leaf);
case '二郎系':return '<path d="M159 204L290 56L429 204Z" fill="#fff6c9"/>'+repeat(8,r=>repeat(2+r,i=>at(290+(i-(r+1)/2)*30,62+r*19,.88,'<path d="M-34 8Q-17 -19 7 1T35 0" stroke="#af8640" stroke-width="22"/><path d="M-34 8Q-17 -19 7 1T35 0" stroke="#fff6ce" stroke-width="15"/><ellipse cx="33" rx="10" ry="7" fill="#ffda41" stroke="#cc9534" stroke-width="3"/>',((i+r)%3-1)*32)))+meat(190,183,.85)+meat(397,181,.85)+heap(291,177,3,'#fff2a9','#b77835',24);
case '味噌':return meat(204,163,.91)+onion(386,164,1.32)+heap(313,140,5,'#ffc507','#ac570e')+at(287,111,1,'<path d="M-56 -20L19 -35L57 -15V26L-20 39L-56 19Z" fill="#ffda54"/><path d="M-56 -20L-20 0L57 -15L19 -35Z" fill="#fff5ae"/>',-9);
case '豚骨':return meat(202,167,.91)+at(-66,-15,1,spice)+onion(397,178,1.35)+repeat(6,i=>at(264+i*10,200,.8,'<path d="M-27 0q12 -100 50 -45" stroke="#38201a" stroke-width="10"/>',i*8));
case '担々麺':return at(224,217,1.27,leaf,-15)+heap(340,122,6,'#ab4820','#702916',23)+onion(306,145,.8)+at(25,-47,1,spice);
case '煮干し':return nori(154,106,-11)+meat(211,175,.84)+heap(374,159,4,'#fff7ed','#bf9283',23)+at(314,122,1.15,fish,-20)+at(303,167,.95,fish,8);
case 'つけ麺':return noodles+meat(184,179,.65)+at(399,151,1,'<path d="M-73 0Q-66 87 0 86T73 0" fill="#bf3221"/><ellipse rx="74" ry="33" fill="#fff6df"/><ellipse rx="62" ry="23" fill="#703417"/>')+onion(400,151,.62);
case '油そば':case '和えそば':return noodles+meat(194,165,.78)+onion(382,169,1.24)+yolk;
case '鶏白湯':return at(288,204,1.13,leaf)+repeat(3,i=>at(213+55*i,151+i*17,1,'<ellipse rx="46" ry="64" fill="#fff3dc" stroke="#bd7148"/><ellipse rx="32" ry="51" fill="#f7c7af" stroke="none"/>',28))+half(408,162,.79);
case '塩':case '清湯':return bamboo+meat(214,178,.91)+at(379,147,1.17,citrus)+onion(299,199,.86);
case '醤油':case 'がんこ系':return nori(149,93,-10)+bamboo+meat(219,168,.93)+half(399,164,.81)+swirl;
case '豚骨魚介':return meat(199,169,.86)+half(404,160,.88)+nori(269,111,5)+heap(303,157,4,'#be854b','#734123',21);
case 'カレー':case 'スパイス':return meat(218,155,1)+at(375,210,.97,leaf)+yolk;
case 'トマト':return at(345,202,1,leaf)+at(238,157,1.4,citrus.replace('#95c438','#c02115').replace('#ffe65a','#ff4222'));
case '牡蠣':return at(316,205,1,leaf)+at(211,161,1,citrus)+half(393,165,.83);
default:return nori(118,112,-15)+nori(174,84,-5)+pork+egg+green+swirl;
}
}
function bowlSVG(){
let keys=repeat(13,i=>{let x=-204+i*34,y=282-x*x*.00138,s=Math.sqrt(Math.max(.2,1-x*x/50500));return `<path transform="translate(${298+x} ${y}) rotate(${-x*.175}) scale(${s} .88)" d="M-14 12v-25H11v19H-5v-10H3M-14 14h30v-28"/>`});
return `<svg class="detective" viewBox="0 0 560 485" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="虫眼鏡を持つラーメン探偵、どんぶりくん" role="img">
 <defs>
 <linearGradient id="china" x2=".65" y2="1"><stop stop-color="#fff7d8"/><stop offset=".37" stop-color="#fffdf1"/><stop offset=".7" stop-color="#fff7de"/><stop offset="1" stop-color="#ffc57a"/></linearGradient>
 <linearGradient id="red"><stop stop-color="#c32b1b"/><stop offset=".36" stop-color="#ff5439"/><stop offset=".72" stop-color="#ee3421"/><stop offset="1" stop-color="#be261a"/></linearGradient>
 <linearGradient id="lens" x2=".45" y2="1"><stop stop-color="#a4e0e3"/><stop offset=".55" stop-color="#e5fffa"/><stop offset="1" stop-color="#8ad8e4"/></linearGradient>
 <linearGradient id="broth" x2="0" y2="1"><stop style="stop-color:var(--s1,#b84311)"/><stop offset="1" style="stop-color:var(--s2,#ff9e19)"/></linearGradient>
 <clipPath id="soupclip"><ellipse cx="299" cy="211" rx="180" ry="47"/></clipPath>
 <clipPath id="band"><path d="M102 219Q299 309 495 219L475 256Q299 348 122 256Z"/></clipPath>
 </defs>
 <g stroke="${ink}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round">
 <g class="gleams">${star(60,129,18)}${star(90,98,9)}${star(511,146,22)}${star(536,177,10)}${star(464,402,14)}${star(97,413,12)}</g>
 <g class="vapour">${steam('M234 112c24 -28 -17 -35 -1 -63')}${steam('M279 83c-20 -23 26 -32 8 -65')}${steam('M326 110c-25 -29 21 -39 7 -62')}</g>
 <g id="bowlBody">
 <!-- foot -->
 <path d="M220 400l4 38q4 27 74 27t74 -27l5 -38Z" fill="url(#red)"/>
 <path d="M230 435q62 22 135 1" stroke="#9a2717" stroke-width="7"/>
 <path d="M240 445l13 4" stroke="#ffb47c" stroke-width="5"/>
 <!-- ceramic -->
 <path d="M104 214C127 368 193 439 299 440C405 439 470 366 494 214Z" fill="url(#china)" stroke-width="8"/>
 <path d="M133 286Q188 397 302 409Q405 409 459 315Q412 433 298 435Q180 433 133 286Z" fill="#f9b273" stroke="none" opacity=".5"/>
 <path d="M183 382Q290 445 418 372M197 397Q306 454 401 391" stroke="#e14327" stroke-width="5"/>
 <path d="M105 221Q299 306 493 221L481 260Q306 350 116 260Z" stroke-width="5" fill="url(#red)"/>
 <g clip-path="url(#band)" stroke="#ffeaaf" stroke-width="4">${keys}</g>
 <ellipse cx="299" cy="210" rx="200" ry="63" fill="#fff5d5" stroke-width="8"/>
 <ellipse cx="299" cy="210" rx="180" ry="47" fill="url(#broth)" stroke-width="5"/>
 <g clip-path="url(#soupclip)">
 <g stroke="none" style="fill:var(--s3,#ffe576)">${drops(39,307,213,160,38)}</g>
 <path stroke="#fff1b8" stroke-width="5" d="M139 220q18 12 38 14M410 235q14 -2 28 -9m9 -4 7 -4"/>
 <g stroke-width="9" stroke="#a64b16">${repeat(5,i=>'<path id="noodle'+i+'" d="M'+(174+i*9)+' '+(194+i*9)+'q28 -30 65 -6t62 8q38 -27 64 3t70 -5"/>')}</g>
 <g stroke="#ffdf58" stroke-width="5">${repeat(5,i=>'<use href="#noodle'+i+'"/>')}</g></g>
 <!-- chopsticks -->
 <g stroke-width="5">
 <path fill="#e38633" d="M338 161L437 9q4 -5 15 3q5 4 1 9L346 168Z"/>
 <path fill="#ffb84b" d="M357 171L493 35q5 -5 14 5q6 6 1 11L365 179Z"/>
 <path stroke="#ffec9b" d="M438 21l-29 42m86 -17 -35 33" stroke-width="4"/>
 <path stroke-width="8" d="M422 35l12 8m42 14 10 11M414 46l12 8m40 13 9 10"/></g>
 <g id="garnish">${toppings("")}</g>
 <!-- face -->
 <g transform="translate(299 347)">
 <g stroke="none"><ellipse fill="#ff937b" cx="-98" cy="9" rx="23" ry="12"/><ellipse fill="#ff937b" cx="98" cy="9" rx="23" ry="12"/></g>
 <path stroke="#e45843" stroke-width="3" d="M-105 5l-4 7m14 -7 -4 7m14 -7 -4 7m179 -7 -4 7m14 -7 -4 7m14 -7 -4 7"/>
 <g class="regular">
 <g class="eyes" fill="#38211f" stroke="none">${[-63,63].map(x=>`<g transform="translate(${x},-4)"><ellipse rx="16" ry="23"/><ellipse rx="6.4" ry="7" cx="-5" cy="-10" fill="white"/><circle r="3.6" cx="6" cy="6" fill="#ffdeb5"/></g>`).join('')}</g>
 <path d="M-86 -40q11 -8 26 -3M52 -38q13 -15 29 -11" stroke-width="7"/>
 <path d="M-25 2Q0 10 25 2Q21 36 0 36Q-20 36 -25 2" fill="#672522" stroke-width="6"/>
 <path d="M-15 21Q1 11 15 21Q0 45 -15 21" fill="#ff7973" stroke="none"/>
 </g>
 <g class="pensive">
 <path d="M-89 -26l33 -7M43 -38q14 2 31 -9M-22 22q15 -8 32 -1"/>
 <g transform="translate(6 -6)" fill="#351c16" stroke="none"><ellipse cx="-60" rx="13" ry="17"/><ellipse cx="62" rx="13" ry="17"/><g fill="white"><circle cx="-65" cy="-12" r="5"/><circle cx="57" cy="-12" r="5"/></g></g>
 <path d="M12 36l4 -2" stroke-width="4"/></g>
 <g class="unsure">
 <path d="M-93 -28q17 1 33 -12M93 -28q-17 1 -33 -12M-26 24q7 -14 24 -6q12 -9 26 5"/>
 <ellipse cx="-61" cy="-5" rx="7" ry="13" fill="${ink}"/><ellipse cx="61" cy="-5" rx="7" ry="13" fill="${ink}"/>
 </g>
 <g class="nervous">
 <path d="M-79 -19l28 14 -25 9M79 -19l-28 14 25 9M-96 -31q16 0 29 -10M96 -31q-16 0 -29 -10"/>
 <path d="M-24 30Q-21 -6 0 -5Q21 -6 24 30Q0 22 -24 30" fill="#e65f53"/>
 <path d="M105 -54q-28 33 0 33q28 0 0 -33" fill="#79d2f6" stroke-width="4"/></g>
 <g class="smug">
 <path d="M-88 -41l37 10M88 -41l-37 10M-85 -7q18 -3 41 2M85 -7q-18 -3 -41 2"/>
 <path d="M-29 16Q-4 37 32 4M26 1l10 7" stroke-width="6"/>
 ${star(104,-18,14)}</g>
 <g class="happy">
 <path d="M-88 0q20 -43 43 -2M88 0q-20 -43 -43 -2" stroke-width="10"/>
 <path d="M-31 1Q0 11 31 1Q25 43 0 43Q-26 43 -31 1" fill="#8b2718"/>
 <path d="M-19 25Q1 11 19 25Q0 53 -19 25" fill="#ff8173" stroke-width="2"/></g>
 </g>
 <!-- gloved hand, right -->
 <g class="hand">
 <path d="M434 343q18 -23 36 -17q22 10 38 -13" stroke-width="25"/>
 <path d="M434 343q18 -23 36 -17q22 10 38 -13" stroke="#fff8db" stroke-width="12"/>
 <path d="M485 315C462 290 489 274 498 290L501 258C503 237 531 243 525 263L519 281C544 277 552 308 532 323C514 338 497 333 485 315Z" fill="url(#china)"/>
 <path d="M498 290q8 10 -1 17m33 -23 -6 10" stroke-width="5"/></g>
 <!-- loupe, left -->
 <g class="loupe">
 <path d="M178 350Q139 330 125 354" stroke-width="27"/><path d="M178 350Q139 330 125 354" stroke="#fff4cc" stroke-width="13"/>
 <g transform="translate(90 249) rotate(-22)">
 <rect x="-12" y="60" width="24" height="52" fill="#ffbe35"/>
 <rect x="-17" y="83" width="34" height="74" rx="10" fill="#ae4d30"/>
 <path d="M-8 124v18" stroke="#ff9964" stroke-width="5"/>
 <circle r="73" fill="#c06820"/><circle r="69" cy="-4" fill="#ffbb25" stroke-width="5"/>
 <circle r="54" cy="-4" fill="url(#lens)" stroke-width="6"/>
 <path d="M-40 -15q6 -21 32 -27" stroke="#fff" stroke-width="10"/>
 <circle cy="-35" cx="13" r="5" fill="white" stroke="none"/>
 <path d="M41 6q-4 20 -21 26" stroke="#f6fffa" stroke-width="6"/>
 <path d="M-57 -31q21 -38 58 -36" stroke="#fff6ac" stroke-width="5"/>
 </g>
 <path d="M158 357Q153 379 130 373Q107 376 102 355Q95 344 108 336Q119 320 135 328Q149 326 155 341Q166 346 158 357Z" fill="url(#china)"/>
 <path d="M106 338q12 -4 17 5M102 355q7 -7 18 -2M155 341q-7 -4 -12 1" stroke-width="4"/></g>
 </g></g></svg>`
}
function landscape(){
 const panel='<div class="panel"></div>';
 document.querySelector('.curtain').innerHTML=panel.repeat(11);
 const cloud=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})">
 <path d="M0 0h180c16 0 16-19 0-19h-65c-13 0-13-14 0-14h119c17 0 17-21 0-21H93c-14 0-14 16 0 16h5c10 0 10 14 0 14H0C-19-24-19 0 0 0ZM219 -17h51c14 0 14 17 0 17h-51c-12 0-12-17 0-17Z"/>
 </g>`;
 document.querySelector('.clouds').innerHTML=`<svg viewBox="0 0 1440 760" preserveAspectRatio="none" fill="#fffaf0">
 ${cloud(-34,196,1.07)}${cloud(1210,246,1.27)}${cloud(590,350,.75)}${cloud(-95,386,.62)}${cloud(1290,510,.7)}
 </svg>`;
 const buildings=(offset,base)=>repeat(58,i=>{
 let h=38+Math.abs(Math.sin(i*17+offset)*92),w=35+Math.cos(i*11)*10;
 return `<g transform="translate(${i*31-50+offset} ${base-h})"><path d="M0 0h7v-7h15v7h${w-22}v${h+3}H0Z"/><path d="M5 9h${w-12}M5 19h${w-12}M5 29h${w-12}" stroke="#fff0bd" stroke-dasharray="5 4" stroke-width="4"/></g>`
 });
 const tower=`<g transform="translate(109 125) scale(.84)" stroke="currentColor" stroke-linejoin="round">
 <path d="M-76 224Q-21 139 -6 -52H6Q21 139 76 224L48 224Q0 114 -48 224Z" fill="none" stroke-width="11"/>
 <path d="M-36 132H36L-24 82H24L-15 43H15L-10 10H10L-15 43H15L-24 82H24L-36 132L44 160H-44L36 132" fill="none" stroke-width="5"/>
 <path d="M-28 44H28L25 63H-25ZM-14 -44H14V-32H-14ZM-6 -57L-2 -117H2L6 -57Z"/><path d="M-31 48H31M0 -75V0" stroke-width="6"/></g>`;
 const wheel=`<g transform="translate(1368 190)" stroke="currentColor"><circle r="108" fill="none" stroke-width="6"/>${repeat(24,i=>'<path transform="rotate('+i*15+')" d="M0 0V-108m-7 -7h14v14h-14Z" stroke-width="3"/>')}<path d="M-50 160L0 0 50 160" fill="none" stroke-width="11"/></g>`;
 document.querySelector('.skyline').innerHTML=`<svg viewBox="0 0 1440 340" preserveAspectRatio="none" fill="currentColor">${tower}${wheel}<g opacity=".68">${buildings(15,325)}</g><g color="#eca34b">${buildings(0,375)}</g></svg>`;
 const jars=`<svg viewBox="0 0 216 193" fill="#da311a" stroke="#5e2b17" stroke-width="4" stroke-linejoin="round">
 <ellipse cx="95" cy="181" rx="110" ry="10" stroke="none" fill="#8d3c1b" opacity=".3"/>
 <g transform="translate(44 143)">${repeat(10,i=>`<rect transform="rotate(${i*2.6-12})" x="${i*4.8-24}" y="${-135+i%3*7}" width="7" height="110" rx="2" stroke-width="2.5" fill="#ffcf83"/>`)}
 <path fill="#aa3924" d="M-43 -56h86l-6 90q-37 12 -74 0Z"/><path d="M-36 -31l4 54q29 12 34 0v-54Z" fill="#cd4927" stroke="none"/>
 <rect x="-44" y="-62" width="88" height="14" rx="4" fill="#752d1a"/><path d="M-34 -39l2 34" stroke="#ff955b" stroke-linecap="round"/>
 </g>
 <g transform="translate(112 105)">
 <path fill="#5e2920" d="M-15 -4h30l12 68q-24 9 -54 0Z"/><path d="M-18 -2q-1 -31 17 -29q16 0 19 17l14 -3 1 9 -16 5Z"/>
 <path d="M-23 45h46" stroke="#e38a3e" stroke-width="12"/><path d="M-10 7l-4 22" stroke="#ffc27b" stroke-width="5" stroke-linecap="round"/></g>
 <g transform="translate(166 133)"><rect width="49" height="51" x="-24" fill="#fae0ad" rx="6"/>
 <path d="M-19 17H19V44H-19Z" fill="#ca5a28" stroke="none"/><rect width="53" x="-26" y="-8" height="16" rx="6"/>
 <path d="M-12 14v21" stroke-linecap="round" stroke="white" opacity=".8"/></g>
 </svg>`;
 document.querySelector('.condiments').innerHTML=jars;
}
