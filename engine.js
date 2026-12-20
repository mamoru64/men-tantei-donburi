'use strict';
// Positive numbers support "yes". Uncertain answers carry less weight.
// No shop is eliminated by a clue, only by a rejected guess.
const bank=new Map(), general=[];
function question(id,kind,text,match,power,priority=1,focus=''){
 const q={id,kind,text,hit:new Set(stores.filter(match).map(s=>s.id)),power,priority,focus};
 bank.set(id,q);
 if(!['secret','award','station','city'].includes(kind))general.push(q);
 return q;
}
const prefectures=['東京都','神奈川県','埼玉県','千葉県'];
prefectures.forEach((p,i)=>question('pref'+i,'pref','そのお店は、\n'+p+'にある？',s=>s.pref===p,7,1,p));
function area(id,text,regex,focus){question('area'+id,'area',text,s=>regex.test(s.city),4.2,1,focus)}
area(0,'都内でも、\n東京23区内にある？',/^[^市]+区$/,'東京23区内');
area(1,'横浜市内のお店かな？',/^横浜市/,'横浜市内');
area(2,'大宮や浦和のある、\nさいたま市内のお店？',/^さいたま市/,'さいたま市内');
area(3,'湘南方面の藤沢・茅ヶ崎・寒川、もしくは小田原・湯河原にある？',/藤沢市|茅ヶ崎市|寒川町|小田原市|湯河原町/,'湘南');
area(4,'県央の大和・厚木・愛川か、相模原市にある？',/大和市|厚木市|愛川町|相模原市/,'県央');
area(5,'多摩川を渡れば東京。\n川崎市内にある？',/川崎市/,'川崎市内');
area(6,'新宿・渋谷・池袋のどれかと同じ区にある？\n（新宿区・渋谷区・豊島区）',/^(新宿区|渋谷区|豊島区)$/,'新宿・渋谷・池袋');
area(7,'東京の西側、杉並・中野・練馬・世田谷のどこか？',/^(杉並区|中野区|練馬区|世田谷区)$/,'東京の西側');
area(8,'品川区・大田区・目黒区のどこかに食べに行く？',/^(品川区|大田区|目黒区)$/,'品川区・大田区・目黒区');
area(9,'浅草や両国のある台東・墨田、または江東・葛飾・荒川・江戸川区？',/^(台東区|墨田区|江東区|葛飾区|荒川区|江戸川区)$/,'下町');
area(10,'皇居を囲む都心の３区、千代田・中央・港のどこか？',/^(千代田区|中央区|港区)$/,'都心の３区');
area(11,'杉並区か中野区にある？',/^(杉並区|中野区)$/,'杉並区か中野区');
area(12,'多摩地区の町田・八王子・日野のどこかにある？',/町田市|八王子市|日野市/,'多摩地区');
area(13,'横浜駅や中華街と同じ、西区・中区・神奈川区のどこか？',/^横浜市(西|中|神奈川)区/,'横浜駅や中華街');
area(14,'横浜の北のほう。港北区・鶴見区・青葉区・都筑区・緑区にある？',/^横浜市(港北|鶴見|青葉|都筑|緑)区/,'横浜の北');
area(15,'埼玉の東側、草加・越谷・春日部・八潮・幸手・久喜・加須のどれか？',/草加市|越谷市|春日部市|八潮市|幸手市|久喜市|加須市/,'埼玉の東側');
area(16,'埼玉の西側、所沢・入間・飯能・日高・川越・坂戸あたり？',/所沢市|入間市|飯能市|日高市|川越市|坂戸市/,'埼玉の西側');
area(17,'荒川沿いの川口市・戸田市か、お隣の蕨市にある？',/^(川口市|戸田市|蕨市)$/,'川口市・戸田市');
area(18,'小江戸の川越か、飛行機の街・所沢にある？',/川越市|所沢市/,'川越');
area(19,'越谷・草加・八潮の３市に絞ってもよさそう？',/越谷市|草加市|八潮市/,'越谷・草加・八潮');
area(20,'横浜の中心部、中区か西区にある？',/^横浜市(中|西)区/,'中区か西区');
area(21,'大宮駅や鉄道博物館のある、大宮区・北区のどちらか？',/^さいたま市(大宮|北)区/,'大宮区・北区');
area(22,'千葉市内のお店かな？',/^千葉市/,'千葉市内');
area(23,'松戸・柏・流山・野田のどこかにある？',/^(松戸|柏|流山|野田)市$/,'松戸・柏・流山・野田');
area(24,'船橋・市川・八千代のどこかにある？',/^(船橋|市川|八千代)市$/,'船橋・市川・八千代');
area(25,'松戸駅や新松戸駅のある松戸市のお店？',/^松戸市$/,'松戸市');
area(26,'豊島区・新宿区・渋谷区・中野区・杉並区のどこか？',/^(豊島|新宿|渋谷|中野|杉並)区$/,'豊島区・新宿区・渋谷区・中野区・杉並区');
area(27,'北区・文京区・台東区・豊島区・板橋区・練馬区のどこか？',/^(北|文京|台東|豊島|板橋|練馬)区$/,'');
area(28,'中央線沿いの武蔵野・三鷹・小金井・国分寺・立川・八王子のどこか？',/^(武蔵野|三鷹|小金井|国分寺|立川|八王子)市$/,'中央線沿い');
const rail=[["小田急江ノ島線","海に向かって走る小田急江ノ島線。最寄り駅はその沿線？","相模大野 高座渋谷 南林間 鶴間 大和 桜ケ丘 藤沢 本鵠沼","https://www.odakyu.jp/station/timetables-download.html"],["京王線","新宿から京王八王子へ。京王線の駅が最寄り？","千歳烏山 調布 府中 桜上水 上北沢 八幡山 芦花公園 つつじケ丘 柴崎 分倍河原 京王八王子","https://www.keio.co.jp/company/corporate/summary/corporate_manual/pdf/2023/2023_p133_p134.pdf"],["東武スカイツリーライン","草加や春日部を通る東武スカイツリーラインが最寄り路線？","草加 獨協大学前 新越谷 越谷 大袋 武里 一ノ割 春日部","https://www.tobu.co.jp/railway/guide/line/isesaki_line.html/"],["ブルーライン","横浜の地下を走るブルーラインで最寄り駅まで行ける？","中田 戸塚 下永谷 港南中央 上大岡 弘明寺（横浜市営） 吉野町 阪東橋 伊勢佐木長者町 関内 桜木町 横浜 新横浜 センター北 あざみ野","https://www.city.yokohama.lg.jp/city-info/yokohamashi/gaiyo/kiroku/shiseikiroku2023.files/0268_20240214.pdf"],["西武池袋線","池袋と所沢を結ぶ西武池袋線。最寄り駅はその沿線？","池袋 練馬 中村橋 ひばりケ丘 江古田 東久留米 所沢 小手指 狭山ケ丘","https://www.seiburailway.jp/company/youran/file/2025youran.pdf"]];
for (const [name,text,stations] of rail){
 const stops=stations.split(' ').map(v=>v+'駅');
 question('rail'+name,'rail',text,s=>stops.includes(s.loc),2.85,1.32,name);
}
const genres={
 油そば:'スープのない油そばが看板のお店？',
 家系:'海苔をスープに浸して、ご飯を巻きたい！ 家系ラーメンのお店？',
 二郎系:'「ニンニク入れますか？」が似合う、二郎系のお店？',
 豚骨:'豚骨の白く濁ったスープが看板？（家系・二郎系は除くよ）',
 醤油:'看板の一杯といえば、\n王道の醤油ラーメン？',
 塩:'最初の一杯に塩ラーメンを推したくなるお店？',
 味噌:'寒い日に恋しくなる、\n味噌ラーメンが看板？',
 つけ麺:'麺をつけ汁にくぐらせる、つけ麺が主役のお店？',
 煮干し:'店に入った瞬間から魚の香り。煮干しが主役のお店？',
 鶏白湯:'鶏の旨みがぎゅっと詰まった、鶏白湯が看板？',
 豚骨魚介:'動物と魚のダブルパンチ。豚骨魚介のラーメンが看板？',
 担々麺:'辛さと香りがクセになる、担々麺で有名なお店？'
};
for(const [g,text] of Object.entries(genres))question('g'+g,'genre',text,s=>s.g===g,3.1,1.07,g);
const features=[
 ['濃厚','スープはどちらかというと、\n濃厚でコクのあるタイプ？',2.5],
 ['太麺','すするより、噛んで楽しみたい。太麺の印象が強い？',2.25],
 ['細麺','麺を持ち上げたとき、きれいに揃う細麺が印象的？',1.75],
 ['魚介','ひと口目から、魚介のだしがしっかり香る？',1.8],
 ['鶏','スープの決め手のひとつは、鶏の旨み？',1.6],
 ['豚','スープのコクを支えるのは、豚の骨やお肉？',1.5],
 ['煮干し','あのほろ苦さがたまらない。煮干しを使った一杯がある？',2.1],
 ['貝','しじみ、蛤、牡蠣など、貝のだしが得意なお店？',2.4],
 ['ワンタン','特製にするか、ワンタンにするか。券売機の前で迷うお店？',2.05],
 ['手打ち','打ったり、揉んだり。手打ちや手揉みの麺が自慢？',2.3],
 ['自家製麺','製麺までお店で手がける、自家製麺の印象がある？',1.4],
 ['つけ麺','麺とスープが別々に登場。つけ麺も人気？',1.75],
 ['汁なし','麺とタレを底から混ぜる、汁なしや油そばも評判？',1.8],
 ['生姜','食べ進めると体が温まる、生姜がいい仕事をしてる？',1.7],
 ['辛い','食べると額に汗がにじむような、辛い一杯がある？',1.7],
 ['丼もの','お腹に余裕がなくても、サイドの丼ものを頼みたくなる？',1.2],
 ['チャーシュー','厚さや種類、盛り付けで、チャーシューが主役級？',1.2],
 ['和え玉','替え玉のつもりがもう一品！ 味付きの和え玉が名物？',2.15],
 ['塩','スープをじっくり味わいたい人に、塩のメニューも人気？',1.7],
 ['味噌','看板の一杯以外にも、味噌を使ったメニューがある？',1.5]
];
for(const [f,t,p] of features)question('t'+f,'tag',t,s=>s.t.includes(f),p,0.87+p*.08,f);
for(const [id,t,pattern,focus] of [
 ['abc','看板の店名に、アルファベットが入っている？',/[a-z]/i,'アルファベット'],
 ['noodle','店名の文字に「麺」か「麵」が隠れてる？',/[麺麵]/,'「麺」'],
 ['soba','ラーメンなのに、店名には「そば」か「蕎麦」と書いてある？',/そば|蕎麦/,'「そば」'],
 ['ramen','店名にカタカナで「ラーメン」と入ってる？',/ラ[ー－]メン/,'「ラーメン」'],
 ['mild','店名にひらがなで「らーめん」や「らぁめん」が入ってる？',/ら[ーぁあ]めん/,'「らーめん」'],
 ['hira','看板を思い出してみて。店名にひらがなはある？',/[ぁ-ん]/,'ひらがな'],
 ['branch','本店や支店のように、店名の最後は「店」で終わる？',/店$/,'「店」'],
 ['home','のれんに「家」の一文字が入るお店？',/家/,'「家」'],
 ['china','「中華」の２文字が店名に入ってる？',/中華/,'「中華」'],
 ['jiro','看板に大きく「二郎」と書いてある？',/二郎/,'「二郎」']
])question('n'+id,'name',t,s=>pattern.test(s.name.normalize('NFKC')),3.25,.86,focus);
question('hundred','award','食べログのラーメン百名店 2026に選ばれた？',s=>!s.top&&!s.score,4,1,'百名店 2026');
question('first','award','2026年に食べログのラーメン百名店に初選出されたお店？',s=>s.new,2.4,1,'初選出');
question('prev','award','2025年と2026年、２年続けてラーメン百名店に選ばれた？',s=>s.prev,2,1,'２年続けて');
for(const s of stores){
 question('secret'+s.id,'secret',s.q,x=>x===s,8);
 if(!bank.has('city'+s.city))question('city'+s.city,'city','お店があるのは、\n'+s.city+'かな？',x=>x.city===s.city,5.3,1,s.city);
 if(s.loc.endsWith('駅')&&!bank.has('st'+s.loc))question('st'+s.loc,'station','食べに行くなら、\n'+s.loc+'で降りると近い？',x=>x.loc===s.loc,5.7,1,s.loc);
 if(s.award){
  let [cat,r]=s.award;
  question('try'+s.id,'award','第26回TRYラーメン大賞で「'+cat+'」の'+r+'位に輝いたお店？',x=>x.award?.[0]===cat&&x.award[1]===r,4.4,1,cat);
 }
}

// Verified local facts. Unrecorded shops remain unknown for these questions.
// Sources are also shown in the shop catalogue.
const localFacts=[
 {name:'家系総本山 吉村家',line:'本家',source:'https://www.kanagawa-kankou.or.jp/spot/6382'},
 {name:'とらきち家 光',line:'王道家',noodle:'王道家製麺',source:'https://www.timeout.jp/tokyo/ja/レストラン/torakichiya-hikari'},
 {name:'ラーメン 末廣家',line:'吉村家直系',noodle:'酒井製麺',source:'https://tabelog.com/kanagawa/A1401/A140205/14051496/'},
 {name:'ラーメン 環2家',line:'吉村家直系',source:'https://kan2ya.com/'},
 {name:'ラーメン 杉田家 本店',line:'吉村家直系',noodle:'酒井製麺',source:'https://ramensugitaya.com/shopinfo/'}
];
const factByName=new Map(localFacts.map(f=>[f.name,f]));
for(const [id,field,value,text] of [
 ['lineYoshimura','line','吉村家直系','現在、吉村家の直系店として知られるお店？'],
 ['lineOdo','line','王道家','王道家の系譜に連なるお店？'],
 ['lineOrigin','line','本家','家系ラーメンの総本山・吉村家そのもの？'],
 ['noodleSakai','noodle','酒井製麺','麺は酒井製麺のものが使われている？']
]){
 const known=stores.filter(s=>factByName.get(s.name)?.[field]);
 if(!known.some(s=>factByName.get(s.name)[field]===value))continue;
 const q=question(id,'local',text,s=>factByName.get(s.name)?.[field]===value,3.5,1);
 q.known=new Set(known.map(s=>s.id));
}
// Station questions already exist in the bank and can distinguish nearby shops.
const broadClues=[
 ['魚の香りを追いかけたくなる、煮干しや貝が印象的な一杯？','煮干し 貝'],
 ['今日は麺を主役にしたい！ つけ麺や汁なしも選べる？','つけ麺 汁なし'],
 ['麺を食べ終えても、丼ものや和え玉でもうひと楽しみできる？','丼もの 和え玉'],
 ['肉好きなら、チャーシューやワンタンを追加したくなるお店？','チャーシュー ワンタン'],
 ['麺の食感が楽しみ。手打ち麺や太麺の印象がある？','手打ち 太麺'],
 ['スープに生姜や辛味のアクセントを効かせた一杯もある？','生姜 辛い'],
 ['湯気の向こうに麺が透けて見えるような、淡麗なスープがある？','淡麗'],
 ['醤油と塩、どっちを先に食べようか迷うお店？','醤油 塩',true],
 ['鶏の旨みに魚介のだしを重ねた味が思い浮かぶ？','鶏 魚介',true],
 ['豚のコクと魚介の香りを、一杯で楽しめる？','豚 魚介',true],
 ['麺からお店で作っていて、つけ麺でも味わえる？','自家製麺 つけ麺',true],
 ['白いご飯をお供にしたくなる家系や味噌、豚骨が看板？','家系 味噌 豚骨'],
 ['細い麺に、透き通ったスープを合わせるイメージ？','細麺 淡麗',true],
 ['麺をすすると濃いスープがついてくる、濃厚スープと太麺の組み合わせ？','濃厚 太麺',true],
 ['皮の食感まで楽しめるワンタンや手打ち麺で知られてる？','ワンタン 手打ち']
];
broadClues.forEach(([msg,tags,both],i)=>{
 const fields=tags.split(' ');
 const q=question('wide'+i,'wide',msg,s=>fields[both?'every':'some'](t=>i===11?s.g===t:s.t.includes(t)),1.85,1.16);
 q.fields=fields;q.both=both;
})
// Missing menu details must not eliminate a regional entry.
for(const q of bank.values()){
 if(['genre','tag','wide'].includes(q.kind)){
  q.known=new Set(stores.filter(s=>!s.score||q.hit.has(s.id)||q.kind==='genre'&&s.g!=='ラーメン').map(s=>s.id));
 }
}
const geographic=k=>['pref','area','city','station'].includes(k);
// Search spelling variants consistently across the catalogue.
function normalizeShopName(value){
 return String(value??'').normalize('NFKC').toLowerCase()
  .replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96))
  .replace(/[\s\p{P}\p{S}ー]/gu,'');
}
function rank(history,excluded=[],pool=stores){
 let list=pool.filter(s=>!excluded.includes(s.id)).map(s=>({s,score:0}));
 // Keep certain answers as constraints. If answers conflict, retain the last
 // nonempty set so the player can use Back to correct the conflicting answer.
 for(const {id,a} of history){
  const q=bank.get(id);
  if(!q||Math.abs(a)!==2)continue;
  if(geographic(q.kind)||q.kind==='secret'||q.kind==='genre'&&a>0){
   const valid=list.filter(v=>(q.known&&!q.known.has(v.s.id))||q.hit.has(v.s.id)===(a>0));
   if(valid.length)list=valid;
  }
 }
 for(const {id,a} of history){
  const q=bank.get(id);
  if(!q||!a)continue;
  const w=(Math.abs(a)===2?1:.38)*Math.sign(a)*q.power;
  for(const v of list){
   if(q.known){if(q.known.has(v.s.id))v.score+=(q.hit.has(v.s.id)?1:-1)*w/2}
   else if(q.hit.has(v.s.id))v.score+=w;
  }
 }
 list.sort((a,b)=>b.score-a.score||a.s.id-b.s.id);
 if(!list.length)return list;
 // Avoid making one candidate appear certain just because many weak clues agree.
 let total=0;
 for(const v of list){v.w=Math.exp((v.score-list[0].score)/1.35);total+=v.w}
 for(const v of list)v.w/=total;
 return list;
}
function next(history,excluded=[],pool=stores,start=0){
 const list=rank(history,excluded,pool);
 if(!list.length)return {list,done:true,uncertain:true};
 const lead=list[0],s=lead.s,n=history.length,round=n-start;
 const seen=new Map(history.map(h=>[h.id,h.a]));
 const has=id=>seen.has(id);
 const count=k=>history.filter(h=>bank.get(h.id)?.kind===k).length;
 const recent=history.slice(-2).map(h=>bank.get(h.id)?.kind);
 const answered=history.filter(h=>h.a).length;
 const limit=start?5:20;
 const exact=history.some(h=>h.a===2&&h.id==='secret'+s.id);
 if(round>=limit||exact||(round>=(start?3:10)&&lead.w>.76&&count('secret')>0&&answered>=3)){
  return {list,done:true,uncertain:!exact&&(answered<2||lead.w<.15)};
 }
 const use=id=>({list,q:bank.get(id)});
 const freq=q=>list.reduce((p,v)=>p+(q.hit.has(v.s.id)?v.w:0),0);
 const splits=q=>list.some(v=>q.hit.has(v.s.id))&&list.some(v=>!q.hit.has(v.s.id));
 function best(kinds){
  let pick,score=-1;
  for(const q of general){
   if(has(q.id)||!kinds.includes(q.kind)||!splits(q))continue;
   // Never ask about a region already ruled out or fully confirmed.
   const p=freq(q);
   if(p<.000001||p>.999999)continue;
   if(q.kind==='genre'&&history.some(h=>h.a===2&&bank.get(h.id)?.kind==='genre'))continue;
   if(q.kind==='wide'&&q.fields.some(f=>has('t'+f)||seen.get('g'+f)>0||
      history.some(h=>bank.get(h.id)?.fields?.includes(f))))continue;
   if(q.kind==='tag'&&history.some(h=>bank.get(h.id)?.fields?.includes(q.id.slice(1))))continue;
   if(q.kind==='tag'&&seen.get('g'+q.id.slice(1))>0)continue;
   if(q.kind==='area'&&count('area')>=3)continue;
   if(q.kind==='rail'&&count('rail')>=1)continue;
   if(q.kind==='name'&&count('name')>=3)continue;
   let value=4*p*(1-p)*q.priority;
   if(q.kind==='area'&&recent.includes('area'))value*=.35;
   if(q.kind==='name'&&recent.includes('name'))value*=.2;
   if(q.kind==='genre'&&recent.includes('genre'))value*=.35;
   if(q.kind==='tag'&&recent.every(k=>k==='tag')&&recent.length===2)value*=.55;
   if(value>score){score=value;pick=q}
  }
  return pick;
 }
 // The first questions establish the prefecture using only remaining shops.
 if(!start&&n<4&&new Set(list.map(v=>v.s.pref)).size>1){
  if(n===0&&bank.has('pref0')&&splits(bank.get('pref0')))return use('pref0');
  const q=best(['pref']);if(q)return use(q.id);
 }
 if(!start&&n<4){
  const q=best(['genre','wide','tag']);if(q)return use(q.id);
 }
 if(n>=4&&!recent.includes('city')&&count('city')<4){
  const cities=new Map();
  for(const v of list)cities.set(v.s.city,(cities.get(v.s.city)||0)+v.w);
  const choices=[...cities].filter(([c,p])=>p>.075&&p<.99999&&!has('city'+c)&&bank.has('city'+c));
  choices.sort((a,b)=>Math.abs(a[1]-.5)-Math.abs(b[1]-.5));
  if(choices.length)return use('city'+choices[0][0]);
 }
 const secret='secret'+s.id;
 // When similar shops remain in the same city, ask a fact that separates
 // them before trying a shop-specific clue. Unknown facts do not count as no.
 if(n>=4&&count('local')<2&&!recent.includes('local')){
  const nearby=list.filter(v=>v.s.city===s.city&&v.s.g===s.g).slice(0,6);
  const candidates=general.filter(q=>q.kind==='local'&&!has(q.id));
  for(const loc of new Set(nearby.map(v=>v.s.loc))){
   const q=bank.get('st'+loc);
   if(q&&!has(q.id)&&!recent.includes('station'))candidates.push(q);
  }
  let choice,quality=0;
  for(const q of candidates){
   let yes=0,no=0;
   for(const v of nearby){
    if(q.known&&!q.known.has(v.s.id))continue;
    if(q.hit.has(v.s.id))yes+=v.w;else no+=v.w;
   }
   // Both sides need meaningful probability within the nearby group.
   const value=yes+no?4*yes*no/(yes+no):0;
   if(value>quality&&yes>.025&&no>.025){choice=q;quality=value}
  }
  if(choice&&quality>.06)return use(choice.id);
 }
 // A shop-specific clue is useful once a small set of shops remains.
 if(!has(secret)&&(lead.w>.40||n>=10&&lead.w>.16||start&&round>0||round===limit-1)
    &&!recent.includes('secret'))return use(secret);
 if(exact)return {list,done:true,uncertain:false};
 if(n>=5&&count('area')<3&&!recent.includes('area')){
  const q=best(['area']);if(q&&freq(q)>.08&&freq(q)<.92)return use(q.id);
 }
 if(n>=7||start){
  const specific=['city'+s.city,'st'+s.loc].map(id=>bank.get(id))
   .filter(q=>q&&!has(q.id)&&splits(q)&&freq(q)>.18);
  if(specific.length&&!recent.some(k=>k==='city'||k==='station')){
   specific.sort((a,b)=>Math.abs(freq(a)-.5)-Math.abs(freq(b)-.5));
   return use(specific[0].id);
  }
 }
 let kinds=['tag','genre','wide'];
 if(n>=4)kinds.push('rail');
 if(n>=6)kinds.push('name');
 const q=best(kinds);if(q)return use(q.id);
 const fallback=best(['area','pref']);if(fallback)return use(fallback.id);
 for(const v of list)if(!has('secret'+v.s.id))return use('secret'+v.s.id);
 return {list,done:true,uncertain:lead.w<.15};
}
function broth(history,list,done){
 if(done)return list[0].s.g;
 if(!history.length)return '';
 let g=history.findLast(x=>x.a>0&&bank.get(x.id).kind==='genre');
 let counts={};
 for(let {s,w} of list)counts[s.g]=(counts[s.g]||0)+w;
 let probable=Object.keys(counts).sort((a,b)=>counts[b]-counts[a])[0];
 return counts[probable]>.71?probable:g?.id.slice(1)||'';
}
