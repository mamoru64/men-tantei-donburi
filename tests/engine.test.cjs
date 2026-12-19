const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const context=vm.createContext({});
vm.runInContext(fs.readFileSync('stores.js','utf8')+'\n'+fs.readFileSync('engine.js','utf8')+'\nthis.api={stores,bank,rank,next,normalizeShopName};',context);
const {stores,bank,rank,next,normalizeShopName}=context.api;
const target=stores.find(s=>s.name.includes('Japanese Ramen 五感'));
assert(target);
assert.equal(normalizeShopName('JapaneseRamen五感'),normalizeShopName(target.name));
assert.equal(normalizeShopName('ジャパニーズラーメン五感'),normalizeShopName(target.alias));
assert.equal(normalizeShopName('ｊａｐａｎｅｓｅ・ｒａｍｅｎ 五感'),normalizeShopName(target.name));
const pref=bank.get('pref1');
const history=[{id:'pref1',a:2}];
assert(rank(history).every(v=>v.s.pref==='神奈川県'));
const area=bank.get('area1');
assert(rank([...history,{id:'area1',a:2}]).every(v=>v.s.city.startsWith('横浜市')));
assert(!rank([...history,{id:'area1',a:-2}]).some(v=>v.s.city.startsWith('横浜市')));
assert(rank([...history,{id:'area1',a:1}]).some(v=>!area.hit.has(v.s.id)));
let stats={total:0,correct:0,over:[],sum:0,max:0,wrong:[],redundant:[]};
for(const s of stores){
 const h=[];let state;
 for(let n=0;n<=20;n++){
  state=next(h);
  if(state.done)break;
  assert(state.q,'missing question');
  assert(!h.some(x=>x.id===state.q.id),'repeated question '+state.q.id);
  if(['pref','area','city','station'].includes(state.q.kind)){
   const candidates=state.list;
   if(candidates.every(v=>state.q.hit.has(v.s.id))||candidates.every(v=>!state.q.hit.has(v.s.id)))stats.redundant.push([s.id,state.q.id]);
  }
  h.push({id:state.q.id,a:state.q.hit.has(s.id)?2:-2});
 }
 stats.total++;stats.sum+=h.length;stats.max=Math.max(stats.max,h.length);
 if(state.list[0].s.id===s.id&&!state.uncertain)stats.correct++;
 else stats.wrong.push([s.id,state.list[0].s.id,h.length]);
}
console.log(JSON.stringify({...stats,wrong:stats.wrong.slice(0,20),redundant:stats.redundant.slice(0,10),average:stats.sum/stats.total}));
assert.equal(stats.redundant.length,0);
assert.equal(stats.correct,stats.total);

// Nearby Iekei shops should receive a distinguishing question before a guess.
for(const id of [147,183]){
 const history=[];
 for(let i=0;i<20;i++){
  const state=next(history);
  if(state.done){assert.equal(state.list[0].s.id,id);break}
  history.push({id:state.q.id,a:state.q.hit.has(id)?2:-2});
 }
 assert(history.some(h=>h.id==='lineYoshimura'||h.id==='lineOdo'||h.id==='noodleSakai'||h.id==='st東白楽駅'||h.id==='st白楽駅'));
}
const unknown=rank([{id:'lineYoshimura',a:2}]).find(v=>v.s.id===1);
assert.equal(unknown.score,0,'unknown lineage should remain neutral');
