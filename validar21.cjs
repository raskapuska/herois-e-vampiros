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
  if(k.t===2)assert((s.penalty||s.cost>0)&&s.power+s.ticks*s.dot<=4)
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
  const rare=cards[legends21[c]]
  p.hand=[rare,cards.find(k=>k.c===c&&k.t===2)]
  g.turn=12;assert(!legal(g).includes(rare))
  g.turn=13;p.hp=8;assert(!legal(g).includes(rare))
  p.hp=9;assert(play(g,rare));play(g,null);assert.equal(legal(g).length,0);play(g,null);resolve(g)
  assert.equal(p.hp,1);assert.equal(g.p[1].hp,28)
 }
 console.log('Beta 2.1 OK · 480 cartas · 4 clãs · migração e lendárias')
}
