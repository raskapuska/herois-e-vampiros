const fs=require('node:fs'),vm=require('node:vm')
const files=['cartas','motor','revisao','editor','pack21']
const source=files.map(f=>fs.readFileSync(__dirname+'/'+f+'.js','utf8')).join('\n')
vm.runInNewContext(source+'\n('+verify.toString()+')()',{assert:require('node:assert/strict'),console})
function verify(){
 assert.equal(cards.length,480)
 for(const [i,k] of cards.entries()){
  const s=k.spec,v=manualStats(k)
  assert.equal(k.id,i)
  assert(!k.pending&&s.text===k.d&&s.block>=0&&s.heal>=0&&s.cost>=0)
  if(!s.rare)for(const key of ['cost','power','heal','block','lock','draw','break'])assert.equal(s[key],v[key],i+' '+key)
  if(k.t===1)assert(s.rare?s.block===8:s.block<=5&&(s.block!==5||s.cost>0)&&(s.extraBlock||0)<=5)
  if(k.t===2&&!s.rare)assert((s.penalty||s.cost>0)&&s.power+s.ticks*s.dot<=4)
  if(k.t===0)assert(s.rare?s.power===12&&s.cost===8:s.power<=9&&(s.power!==9||s.cost===7))
 }
 for(let c=0;c<4;c++){
  const ids=fixedDecks[c],old=original21[c]
  assert(valid21(c,ids)&&!valid21(c,old))
  assert.deepEqual(migrate21(c,old),ids)
  assert.deepEqual(count21(ids),[16,10,9])
  for(let t=0;t<3;t++){
   const extreme=cards.filter(k=>k.c===c&&k.t===t).slice(0,30).map(k=>k.id)
   assert(valid21(c,migrate21(c,extreme)))
  }
  const p=player(c,ids.map(i=>cards[i])),g=duel(p,player(c,ids.map(i=>cards[i])),{size:5})
  assert.equal(ids.filter(i=>cards[i].spec.rare).length,3)
  for(let t of [1,2]){
   const card=cards[t===1?guards23[c]:spells23[c]],q=g.p[1]
   g.phase=t;g.turn=t===1?8:10;g.played=[cards[legends21[c]]]
   q.hand=p.hand=[card]
   assert(!legal(g).length);g.turn++
   if(t===2){assert(!legal(g).length);g.played=[null,null]}
   assert(legal(g).includes(card));play(g,card)
   if(t===1){assert.equal(calc(g).stopped,8)}
   else{assert.equal(calc(g).hurt,[7,6,8,7][c]);assert.equal(calc(g).self,c===2?6:5)}
  }
  g.phase=0;g.played=[]
  const rare=cards[legends21[c]]
  p.hand=[rare,cards.find(k=>k.c===c&&k.t===2)]
  g.turn=12;assert(!legal(g).includes(rare))
  g.turn=13;p.hp=8;assert(!legal(g).includes(rare))
  p.hp=9;assert(play(g,rare));play(g,null);assert.equal(legal(g).length,0);play(g,null);resolve(g)
  assert.equal(p.hp,1);assert.equal(g.p[1].hp,28)
 }
 console.log('Beta 2.3 OK · 480 cartas · 4 clãs · migração e lendárias')
}

// Testa a renderização com as mesmas artes e a mesma ordem do site.
const scripts=Array.from(fs.readFileSync(__dirname+'/index.html','utf8').matchAll(/script src="([^"?]+)/g),m=>m[1])
const ui=scripts.filter(f=>!['mqtt.min.js','arena2.js'].includes(f)).map(f=>fs.readFileSync(__dirname+'/'+f,'utf8')).join('\n')
const arena=fs.readFileSync(__dirname+'/arena2.js','utf8')
const render=arena.slice(arena.indexOf('const image='),arena.indexOf('\n}',arena.indexOf('function card('))+2)
vm.runInNewContext(ui+'\n'+render+'\n('+checkDisplay.toString()+')()',{assert:require('node:assert/strict'),console})
function checkDisplay(){
 const pending=new Set([278,413,414,415,416])
 const illustrated=cards.filter(k=>art[k.id])
 for(const k of cards){
  if(!art[k.id])assert(pending.has(k.id),k.n)
  else assert(card(k,'type="button"').includes(art[k.id]),k.n)
 }
 assert.equal(new Set(illustrated.map(k=>art[k.id])).size,illustrated.length)
 console.log(illustrated.length,'artes únicas')
 const vampire=cards.filter(k=>k.c===0)
 assert.equal(new Set(vampire.map(k=>art[k.id])).size,120)
 for(const k of vampire){
  assert.match(art[k.id],/^data:image\//,k.n)
  assert(card(k).includes(art[k.id]),k.n)
 }
 const spells=cards.filter(k=>k.t===2)
 assert.equal(spells.length,160)
 for(const k of spells){
  const s=k.spec
  const expected=s.cost+'/'+(s.power+(s.dot||0)*(s.ticks||0))
  for(const action of ['','type="button"'])assert(card(k,action).includes('<span>'+expected+'</span>'),k.n)
 }
 console.log('120 artes do Vampiro e 160 mostradores de magia OK')
}
vm.runInNewContext(source+'\n('+freeDecks.toString()+')()',{assert:require('node:assert/strict'),console})
function freeDecks(){
 for(let c=0;c<4;c++)for(let t=0;t<3;t++){
  const ids=cards.filter(k=>k.c===c&&k.t===t).slice(0,35).map(k=>k.id)
  assert(valid21(c,ids))
  assert.deepEqual(migrate21(c,ids),ids)
  assert(!valid21(c,ids.slice(1))&&!valid21(c,[ids[1],...ids.slice(1)]))
  const g=duel(player(c,ids.map(i=>cards[i])),player(c,fixedDecks[c].map(i=>cards[i])),{size:5})
  prepareDecision233(g)
  if(t===2){assert.equal(g.phase,2);assert(play(g,legal(g)[0]));assert(g.played[2])}
 }
 console.log('12 decks de um único tipo OK')
}
