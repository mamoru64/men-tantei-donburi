'use strict';
const $=x=>document.querySelector(x), art=$('#art'), areaUI=$('#console'), popup=$('#popup'), bodyUI=$('.dialogBody');
const iconMap={
  book:'<path d="M12 6Q8 3 2 5v15q6 -2 10 1q4 -3 10 -1V5Q16 3 12 6v15M6 9h2m8 0h2"/>',
  help:'<path stroke-width="3.2" d="M6.8 7.3C7 1.5 17.6 1.2 17.6 7.8c0 4-5.6 3.4-5.6 7.2"/><circle cx="12" cy="20" r="1.8" fill="currentColor" stroke="none"/>',
  sound:'<path d="M3 9v6h4l5 4V5L7 9H3Zm13 -1q4 4 0 8m3 -11q6 7 0 14"/>',
  mute:'<path d="M2 9v6h4l5 4V5L6 9H2Zm14 0 6 6m0 -6 -6 6"/>',
  o:'<circle cx="12" cy="12" r="8.8" stroke-width="3.2"/>',
  x:'<path d="M4.8 4.8L19.2 19.2M4.8 19.2 19.2 4.8" stroke-width="3.7"/>',
  maybe:'<circle cx="12" cy="12" r="8.8" stroke-width="2.8" stroke-dasharray="3 4" transform="rotate(-17 12 12)"/>',
  unlikely:'<path d="M4 4L20 20M4 20 20 4" stroke-width="3" stroke-dasharray="2.4 4.3"/>',
  back:'<path d="M9 5 3 11l6 6M4 11h11q6 0 6 7"/>',
  reset:'<path d="M3 10a9 9 0 1 1 1 7M3 4v6h6"/>',
  medal:'<path d="M6 4v4q0 8 6 8t6 -8V4H6ZM11 16v4m-3 0h8M6 6H2q0 6 5 6M18 6h4q0 6 -5 6"/>',
  pin:'<path d="M12 22C-11 -2 35 -2 12 22Z"/><circle cx="12" cy="10" r="2"/>'
};
function icon(k){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.3" aria-hidden="true">'+iconMap[k]+'</svg>'}
function btn(act,t,cl='',ic=''){return '<button class="'+cl+'" data-action="'+act+'">'+(ic?'<i>'+icon(ic)+'</i>':'')+t+'</button>'}
const encode=str=>String(str).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const link=(url,t)=>'<a href="'+encode(url)+'" rel="noopener noreferrer" target="_blank">'+encode(t)+'</a>';
function read(k,def){try{return JSON.parse(localStorage.getItem('donburi-v1-'+k))??def}catch{return def}}
function save(k,v){try{localStorage.setItem('donburi-v1-'+k,JSON.stringify(v))}catch{}}
let sound=read('sound',false),ac,won=new Set(read('won',[]));
function setSound(){
 let b=$('[data-action="sound"]');b.innerHTML=icon(sound?'sound':'mute');b.setAttribute('aria-pressed',String(sound));b.title='効果音 '+(sound?'オン':'オフ');
}
function tone(notes){
 if(!sound)return;
 try{
  ac??=new (window.AudioContext||window.webkitAudioContext)();
  if(ac.state==='suspended')ac.resume().catch(()=>{});
  notes.forEach((freq,i)=>{
   let osc=ac.createOscillator(),gain=ac.createGain(),t=ac.currentTime+i*.095;
   osc.type='sine';osc.frequency.value=freq;gain.gain.setValueAtTime(.0001,t);gain.gain.exponentialRampToValueAtTime(.1,t+.015);gain.gain.exponentialRampToValueAtTime(.0001,t+.27);
   osc.connect(gain).connect(ac.destination);osc.start(t);osc.stop(t+.3);
  });
 }catch{}
}
let steps=[],rejected=[],start=0,state,mode='play',locked=false,scope=stores;
const intro=$('.instruction'),initial=intro.innerHTML;
const answerText={2:'はい',1:'たぶんそう',0:'わからない','-1':'たぶん違う','-2':'いいえ'};
const choices='<div class="choices">'+btn('a2','はい','answer main yes','o')+btn('a-2','いいえ','answer main no','x')+btn('a1','たぶんそう','answer maybe','maybe')+btn('a-1','たぶん違う','answer unlikely','unlikely')+btn('a0','わからない','answer unknown','help')+'</div>';
function toolsRow(noBack=false){return '<div class="tools">'+(noBack?'':btn('back','ひとつ戻る','','back').replace('<button','<button '+(!steps.length&&!rejected.length?'disabled':'')))+btn('reset','最初から','','reset')+'</div>'}
function ask(q){
 let n=steps.length-start+1,max=start?5:20;
 let msg=encode(q.text).replaceAll('\n','<br>');
 if(q.focus)msg=msg.replace(q.focus,'<strong>'+q.focus+'</strong>');
 let len=q.text.length;
 let cl=len>30?'longer':len>16?'long':'';
 return `<div class="bubble"><div class="meter"><div class="count">${start?'追加':'第'} <b>${n}</b> 問</div>
 <div class="segs" role="progressbar" aria-label="質問数" aria-valuenow="${n}" aria-valuemax="${max}">${repeat(max,i=>'<span class="'+(i<n?'on':'')+'"></span>')}</div>
 <span class="max">最大${max}問</span></div>
 <h2 class="ask ${cl}" aria-live="polite"><p>${msg}</p></h2></div>`+choices+toolsRow()
}
function address(s){return [s.pref+s.city,s.loc.endsWith('駅')?s.loc:''].filter(Boolean).join('・')}
function sheet(s){
 return '<div class="count">'+(mode==='win'?'大正解！　'+steps.length+'問で的中':'思い浮かべたのは…')+'</div><h2>'+encode(s.name)+'</h2><p>'+encode(address(s))+'</p><p class="fact">'+encode(s.q)+'<br>'+btn('detail','お店の情報と出典','link')+'</p>'
}
let pending=false,lost=false;
function render(){
 state=next(steps,rejected.map(r=>r.id),scope,start);
 if(mode!=='win')mode=state.done?(state.uncertain?'narrow':'guess'):'play';
 if(pending||lost)mode='narrow';
 const lead=state.list[0].s;
 const round=steps.length-start;
 let face=['regular','pensive','regular','pensive','regular','pensive'][round%6];
 let latest=steps.at(-1);
 let tip=scope===stores?initial:'<b>'+scope.length+'店</b>に絞って、もう一度挑戦！';
 if(latest?.a===0)face='unsure';
 if(round>=13||rejected.length&&round<2||steps.slice(-2).filter(x=>x.a===0).length===2)face='nervous';
 if(state.list[0].w>.62)face='smug';
 if(start)tip='別の手がかりで、<b>もう一度</b>推理するよ！';
 if(mode==='play')areaUI.innerHTML=ask(state.q);
 else if(mode==='narrow'){
  face='unsure';
  const end=lost||rejected.length>=2||(pending&&state.list.length===1);
  tip=end?'まいったなあ…':pending?'あれっ、違ったかあ…':'うーん、まだ迷ってるよ…';
  areaUI.innerHTML=end?'<div class="bubble result"><h2>ぼくの負けだよ！</h2><p>どのお店だったのかな？</p></div><div class="resultActions">'+btn('book','お店図鑑を見る','answer wide','book')+btn('again','もう一度遊ぶ','answer main yes wide','reset')+'</div>':'<div class="bubble result"><h2>もう少し質問させて！</h2><p>あと５問以内で当ててみせるよ。</p></div><div class="resultActions">'+btn('allow','いいよ','answer main yes','o')+btn('deny','ダメ','answer main no','x')+'</div>'+toolsRow();
 }else{
  let win=mode==='win';face=win?'happy':'smug';
  tip=win?'やった、当たった！　図鑑は <b>'+won.size+' / '+stores.length+'店</b>！':'<b>ピンときた！</b> このお店でしょ？';
  areaUI.innerHTML='<div class="bubble result" aria-live="polite">'+sheet(lead)+'</div><div class="resultActions">'+(win?btn('again','もう一度遊ぶ','answer main yes wide','reset')+btn('book','お店図鑑を見る','answer wide','book'):btn('win','正解！','answer main yes','o')+btn('wrong','違うお店','answer main no','x'))+'</div>'+(win?'':toolsRow());
 }
 art.dataset.face=face;
 let taste=broth(steps,state.list,mode==='guess'||mode==='win'||scope.every(s=>s.g===lead.g));
 if(mode==='narrow')taste='';
 if(taste==='その他')taste=({13:'油そば',21:'がんこ系',86:'スパイス',97:'清湯',113:'カレー',180:'牡蠣',205:'和えそば',289:'トマト'})[lead.id]||'';
 const colors=soups[taste]||({'油そば':['#d1941e','#ffca48','#ffe087'],'スパイス':soups.担々麺,'がんこ系':['#905020','#b8763a','#fbc671'],'清湯':soups.塩,'和えそば':['#d57924','#ffca39','#ffe7aa'],'カレー':['#6d3210','#9d521a','#eeb331'],'牡蠣':soups.煮干し,'トマト':soups.担々麺})[taste]||soups.その他;
 colors.forEach((c,i)=>art.style.setProperty('--s'+(i+1),c));
 if(art.dataset.taste!==taste){
  art.dataset.taste=taste;
  art.querySelector('#garnish').innerHTML=toppings(taste);
  art.querySelector('svg').setAttribute('aria-label','ラーメン探偵どんぶりくん'+(taste?'、'+taste+'の姿':''));
 }
 intro.innerHTML=tip;
 art.classList.remove('react');void art.offsetWidth;if(steps.length)art.classList.add('react');
 if(state.q&&state.q.kind==='secret')areaUI.querySelector?.('.ask')?.setAttribute('aria-label',state.q.text);
}
function reset(filter=stores){
 pending=lost=false;scope=filter;mode='play';steps=[];rejected=[];start=0;$('#confetti').innerHTML='';render();
}
function undo(){
 if(pending){pending=false;render();return}
 if(rejected.length&&steps.length===start){
  rejected.pop();start=rejected.at(-1)?.at||0;
 }else steps.pop();
 render()
}
function submit(a){
 if(locked||mode!=='play')return;
 locked=true;setTimeout(()=>locked=false,170);
 steps.push({id:state.q.id,a});render();
 tone(state.done?[523,659,784]:[a===0?370:a>0?698:494]);
}
function celebrate(){
 mode='win';won.add(state.list[0].s.id);save('won',[...won]);render();
 tone([523,659,784,1047,784,1047]);
 $('#confetti').innerHTML=repeat(58,i=>'<span style="left:'+Math.random()*99+'%;background:'+['#e7321c','#ffbf03','#149b82','#298ee5','#ff8254'][i%5]+';animation-delay:'+Math.random()+'s;animation-duration:'+(1.8+Math.random()*1.4)+'s"></span>');
}
const awardLink=(pref,year=2026)=>'https://award.tabelog.com/hyakumeiten/ramen_'+['tokyo','kanagawa',year===2025?'east':'saitama','east'][prefectures.indexOf(pref)]+'/'+year;
function fact(s){
 const host=new URL(s.url).hostname.replace(/^www\./,'');
 const routes=rail.filter(([name])=>bank.get('rail'+name).hit.has(s.id)).map(([name,,,url])=>link(url,name)).join(' ・ ');
 const local=factByName.get(s.name);
 const source=/wanderlog|restaurantguru|susurulab/.test(host)?'Google口コミ掲載（'+host+'）':host;
 const tryurl=s.award?'https://tokyoramenoftheyear.com/ja/article/26th-try-ramen-award-'+String(s.award[2]).padStart(3,'0'):'';
 return '<p>'+encode(address(s))+'</p>'+(routes?'<p>'+routes+'</p>':'')+'<p>'+s.t.slice(0,7).map(encode).join(' ・ ')+'</p><h3>どんぶりくんの手がかり</h3><p>'+encode(s.q)+'</p><p>'+link(s.url,source)+'</p><h3>収録基準・受賞歴</h3>'+(s.score?link(s.url,'食べログ '+s.score.toFixed(2)+'（2026年12月調査）'):s.top?link(s.url,'食べログ 全ジャンル TOP'+s.top)+'（2026年12月確認）':link(awardLink(s.pref),'ラーメン百名店 2026'+(s.pref==='千葉県'?' EAST':'')+(s.new?'（初選出）':'')))+(s.prev?'<br>'+link(awardLink(s.pref,2025),'ラーメン百名店 2025'):'')+(local?'<br>'+link(local.source,'系譜・製麺の参照先'):'')+(s.award?'<br>'+link(tryurl,'第26回TRY '+s.award[0]+' '+s.award[1]+'位'):'');
}
function openDialog(title,html){
 $('#dialogTitle').textContent=title;bodyUI.innerHTML=html;bodyUI.scrollTop=0;
 if(!popup.open)popup.showModal()
}
function help(){
 openDialog('遊び方',`<p>東京・神奈川・埼玉・千葉のラーメン百名店と食べログ全ジャンルTOP5000以上、東京以外の3県で3.50以上を確認したお店の計${stores.length}店から、知っているお店を１軒思い浮かべてね。</p>
 <h3>どんぶりくんの質問に答えよう</h3><p>まずは場所や味から。限定より、普段の看板メニューを思い出してね。迷ったら「たぶん」、知らない話は「わからない」で大丈夫。ひとつ戻って答えを直せるよ。</p>
 <h3>10〜20問でお店を推理</h3><p>味の見当がつくとスープとトッピングが変わるよ。推理が外れたり、迷ったりしたら、もう少し質問してもいいか聞くよ。「いいよ」で最大５問追加。「ダメ」ならぼくの負け！</p>
 <h3>お店図鑑を埋めよう</h3><p>正解したお店には「発見済」がつくよ。記録と効果音の設定はこのブラウザに保存されます。</p>
 <details><summary>出題データと参照先</summary><p>食べログ ラーメン 百名店 2026の東京・神奈川・埼玉各100店とEASTの千葉38店に、全ジャンルTOP5000以上のバッジを確認したラーメン・つけ麺店を重複を除いて${stores.filter(s=>s.top).length}店追加。さらに神奈川・埼玉・千葉の3.50以上を確認した${stores.filter(s=>s.score).length}店を追加。味の詳細が未確認の場合は「ラーメン」と表示します。2026年12月時点の調査で、ランキングには自動追従しません。営業状況やメニューは変わる場合があります。味は代表例で、記載がないメニューもあります。</p>
 <p>${prefectures.map(p=>link(awardLink(p),p)).join('　')}</p>
 <p>各店の手がかりは媒体記事、食べログ、個人ブログ、Google口コミの掲載記事などが出典です。各店舗の図鑑を開くと確認できます。</p><p>参考記事　${link('https://magazine.tabelog.com/articles/507668','食べログマガジン「横浜市の家系ラーメン5選」')}</p><p>本ゲームは個人制作の非公式作品です。</p></details>`+btn('close','ゲームに戻る','answer yes main'));
}
function filters(){
 let opts=arr=>arr.map(x=>'<option>'+encode(x)+'</option>').join('');
 return '<div class="filters"><select id="pref" aria-label="都県"><option value="">全エリア</option>'+opts(prefectures)+'</select><select id="genre" aria-label="看板の味"><option value="">全ジャンル</option>'+opts([...new Set(stores.map(s=>s.g))])+'</select></div><select id="basis" aria-label="収録基準"><option value="">すべての収録店</option><option value="award">百名店 2026</option><option value="top">TOP5000以上で追加</option><option value="regional">3県の3.50以上で追加</option></select>'
}
function matchFilter(s){
 return (!$('#basis').value||$('#basis').value===(s.score?'regional':s.top?'top':'award'))&&(!$('#pref').value||s.pref===$('#pref').value)&&(!$('#genre').value||s.g===$('#genre').value)
}
function catalogue(byRank=false){
 let deck=byRank?state.list.map(v=>v.s):stores;
 openDialog(byRank?'いまの候補':'お店図鑑','<input type="search" id="find" placeholder="店名・駅名・市区町村で検索" aria-label="お店を検索">'+filters()+'<div class="record"><span id="shown"></span><label><input type="checkbox" id="only">発見済のみ</label></div><div class="list"></div><p class="small">味は看板メニューの一例です。掲載時と現在の営業内容が異なる場合があります。</p>');
 const clean=normalizeShopName;
 function update(){
  const query=clean($('#find').value);
  const matches=deck.filter(s=>matchFilter(s)&&(!$('#only').checked||won.has(s.id))&&[s.name,s.alias||'',s.city,s.loc,s.pref,...s.t].some(value=>clean(value).includes(query)));
  $('#shown').innerHTML=matches.length+'店　<b>発見済 '+won.size+' / '+stores.length+'</b>';
  $('.list').innerHTML=matches.map(s=>'<details data-shop="'+s.id+'"><summary>'+encode(s.name)+'<span>'+(won.has(s.id)?'★ 発見済　':'')+encode(s.loc)+' ・ '+s.g+' ・ '+(s.score?'★'+s.score.toFixed(2):s.top?'TOP5000':'百名店')+'</span></summary><div></div></details>').join('')||'<p>該当するお店がありません。</p>';
  $('.list').scrollTop=0
 }
 $('#find').oninput=$('#pref').onchange=$('#genre').onchange=$('#basis').onchange=$('#only').onchange=update;
 $('.list').addEventListener('toggle',e=>{
  let d=e.target;if(!d.dataset.shop||!d.open)return;
  const s=stores[d.dataset.shop-1];d.querySelector('div').innerHTML=fact(s)+(byRank?btn('pick'+s.id,'このお店だった','answer'):'');
 },true);
 update();
}
function action(act){
 if(/^a-?\d$/.test(act))return submit(Number(act.slice(1)));
 if(act.startsWith('pick')){
  let s=stores[+act.slice(4)-1];openDialog('答え合わせ','<h3>'+encode(s.name)+'</h3><p>今回はどんぶりくんの負け！ 次は当てるぞ。</p>'+btn('again','もう一度遊ぶ','answer main yes'));return;
 }
 switch(act){
 case 'back':undo();tone([410]);break;
 case 'sound':sound=!sound;save('sound',sound);setSound();tone([660,880]);break;
 case 'book':catalogue();break;
 case 'candidates':catalogue(true);break;
 case 'help':help();break;
 case 'close':popup.close();break;
 case 'reset':if(!steps.length&&scope===stores){reset();tone([500]);break}
  openDialog('最初から遊ぶ？','<p>今の回答を消して、'+stores.length+'店から推理を始めます。発見済のお店は残ります。</p>'+btn('again','最初から遊ぶ','answer main yes')+btn('close','続ける','text'));break;
 case 'again':popup.close();reset();break;
 case 'win':celebrate();break;
 case 'wrong':pending=true;render();tone([330,260]);break;
 case 'allow':
  rejected.push({id:pending?state.list[0].s.id:0,at:steps.length});pending=false;start=steps.length;render();break;
 case 'deny':lost=true;render();break;
 case 'detail':openDialog(state.list[0].s.name,fact(state.list[0].s));break;
 }
}
document.addEventListener('click',e=>{
 let b=e.target.closest('button[data-action]');if(b&&!b.disabled)action(b.dataset.action)
});
popup.addEventListener('click',e=>{if(e.target===popup){let r=popup.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)popup.close()}});
document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));
landscape();art.innerHTML=bowlSVG();setSound();reset();
