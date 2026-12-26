// Beta 2.3. Arte é só a ilustração. Nunca carregar atributos de uma imagem.
// O catálogo do manual 1 é convertido uma vez, após todas as revisões.
const limits21=[[15,18],[9,11],[6,10]]
const legends21=[478,32,77,193]
const guards23=[326,414,101,217],spells23=[389,469,156,276]
const names23=['Manto da Eternidade','Intervenção Divina','Pacto das Sombras','Fortaleza Selvagem','Eclipse de Sangue','Juízo Final','Ritual Proibido','A Grande Caçada']
const original21=fixedDecks.map(d=>d.slice())
function convert21(k){
 const id=k.id,c=k.c,d=k.d
 const s=manualStats(k),starter=original21[c].includes(id)
 s.rare=id===[legends21,guards23,spells23][k.t][c]
 s.unlock=s.rare?[13,9,11][k.t]:1
 if(s.rare&&k.t){
  k.formerName=k.n;k.n=names23[c+4*(k.t-1)]
  const magic=k.t===2,power=magic?[7,6,8,7][c]:0,cost=magic?(c===2?6:5):0
  const extra=['Sem magia no próximo turno.','Remova uma maldição.','Sem magia no próximo turno.','O inimigo revela a mão.'][c]
  const text=magic?'T11+ · Passe o ataque. Sofra '+cost+' e cause '+power+' de dano. '+extra:'Do turno 9 em diante. Ganhe 8 de bloqueio.'
  return Object.freeze({...manualStats(),rare:true,unlock:s.unlock,block:magic?0:8,power,cost,penalty:magic&&(c===0||c===2),cleanse:magic&&c===1,text})
 }
 s.reflect=0
 s.penalty=false
 s.ticks=/no início/.test(d)?number(d,/próximos (\d+)/)||1:0
 s.dot=number(d,/sofre (\d+) de dano no início/)
 s.bonus=number(d,/, cause (\d+)/)
 s.extraBlock=Math.min(6,number(d,/, ganhe (\d+)/))
 s.threshold=number(d,/menos de (\d+)/)
 s.first=/primeiro turno/.test(d)
 if(k.t===0){
  const h=s.power
  s.power=h>=12?9:h>=10?8:h>=8?7:h>=7?6:h
  s.cost=s.power===9?7:s.power===8?4:s.power===7?2:s.power===6?Math.min(s.cost,1):0
  if(s.power>=8)s.lock=false
  s.heal=Math.min(2,s.heal)
  s.bonus=Math.min(7,s.bonus)
  if([309,296].includes(id)&&s.power<7)s.cost=0
  if(!starter&&c===0&&h>0&&h<=5)s.power++
  if(!starter&&c===0&&s.power===6)s.cost=0
  if(!starter&&c===2&&s.power>=5&&s.power<=6)s.power--
  if(s.rare)Object.assign(s,{power:12,cost:8,lock:false,heal:0,bonus:0})
 }else if(k.t===1){
  s.block=Math.min(6,s.block)
  s.heal=Math.min(3,s.heal)
  if([327,407,94,213,322,393,80,200].includes(id)){
   s.block=Math.max(1,s.block-1);s.reflect=1
  }
  if([402,409,414].includes(id))s.block=5
  if([209,217,224].includes(id))s.block--
  if([80,94].includes(id))s.block++
  if(!starter&&s.block>=4)s.block--
  if(!starter&&c===2&&s.heal>=2&&id%2===0)s.heal--
  if(s.block>3)s.block=(s.reflect||s.heal||s.draw||d.includes('Todo dano'))?3:4
  if([313,327,333,316,323,332,393,407,413,396,402,412,409,237,209,203].includes(id))s.block=4
  if(s.cost&&s.block)s.block=5
  if(s.extraBlock)s.extraBlock=4
  s.block=Math.max(0,s.block)
 }else{
  s.power=Math.min(s.power,4)
  s.penalty=!s.ticks&&(s.power<4||c===2&&starter)
  s.cost=s.penalty?0:s.power===4?2:1
  if([130,151].includes(id))s.cost=1
  if(s.ticks)s.dot=Math.min(s.dot,Math.floor((4-s.power)/s.ticks))
 }
 let text=d.replace(/^Sofra \d+ pontos? de dano\. /,'')
  .replace(/Cause \d+ (?:pontos? )?de dano(?: duas vezes)?/,'Cause '+s.power+' de dano')
  .replace(/Ganhe \d+ de bloqueio/,'Ganhe '+s.block+' de bloqueio')
  .replace(/(cure )\d+(?: pontos? de (?:sangue|magia|fé|caça))?/i,(_,a)=>a+s.heal)
  .replace(/, cause \d+/,', cause '+s.bonus)
  .replace(/, ganhe \d+/,', ganhe '+s.extraBlock)
  .replace(/sofre \d+ de dano no início/,'sofre '+s.dot+' de dano no início')
 if(!s.lock)text=text.replace(' Não pode atacar no próximo turno.','')
 if(s.cost)text='Sofra '+s.cost+' de dano. '+text
 if(s.penalty)text+=' Sem magia no seu próximo turno.'
 if(s.reflect)text+=' Se bloquear, devolva 1 de dano.'
 if(s.rare)text='Do turno 13 em diante. Sofra 8 e cause 12 de dano. Sem magia neste turno.'
 return Object.freeze({...s,text})
}
for(const k of cards){
 const spec=convert21(k)
 if(!k.t&&!spec.power||k.t===2&&!spec.cost&&!spec.penalty||spec.power>9&&!spec.rare||spec.power===9&&spec.cost!==7)throw Error('Revise a carta '+k.id)
 Object.defineProperties(k,{spec:{value:spec},d:{get:()=>spec.text,configurable:false}})
}
function stats(k){return k?{...k.spec}:manualStats()}
const count21=ids=>types.map((_,t)=>ids.filter(i=>cards[i].t===t).length)
function valid21(c,ids){
 return Number.isInteger(c)&&c>=0&&c<4&&Array.isArray(ids)&&ids.length===35&&new Set(ids).size===35&&
 ids.every(i=>Number.isInteger(i)&&cards[i]?.c===c&&!cards[i].pending)&&
 types.every((_,t)=>ids.filter(i=>cards[i].t===t&&cards[i].spec.rare).length<=1)&&count21(ids).every((n,t)=>n>=limits21[t][0]&&n<=limits21[t][1])
}
const additions21=[[280,286,288,365,368],[0,4,5,445,448],[40,66,68,127,132],[160,162,164,252,255]]
fixedDecks.forEach((d,c)=>d.push(...additions21[c]))
function migrate21(c,ids){
 if(valid21(c,ids))return ids.slice()
 if(ids.length===30&&original21[c].every(i=>ids.includes(i)))return fixedDecks[c].slice()
 const old=[...new Set(ids)].filter(i=>Number.isInteger(i)&&cards[i]?.c===c&&!cards[i].pending)
 const all=[...new Set([...old,...fixedDecks[c],...cards.filter(k=>k.c===c&&!k.pending).map(k=>k.id)])]
 const keep=[],n=[0,0,0]
 for(const i of all){
  const t=cards[i].t
  if(n[t]>=limits21[t][1])continue
  n[t]++
  if(n.reduce((sum,x,j)=>sum+Math.max(x,limits21[j][0]),0)>35){n[t]--;continue}
  keep.push(i)
  if(keep.length===35)break
 }
 return keep
}
