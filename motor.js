const types=['Ataque','Defesa','Magia'],clans=['Vampiro','Padre','Bruxa','Caçador'],life=['Sangue','Fé','Magia','Caça']
const number=(s,re)=>+(s.match(re)?.[1]||0)
function manualStats(card){
 const d=card?.d||''
 return {cost:number(d,/^Sofra (\d+)/),power:number(d,/Cause (\d+)/)*(/duas vezes/.test(d)?2:1),block:number(d,/Ganhe (\d+) de bloqueio/),heal:number(d,/cure (\d+)/i),break:number(d,/perde (\d+) de bloqueio/),draw:number(d,/Compre (\d+)/),lock:/Não pode atacar no próximo turno/i.test(d)}
}
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function player(c,deck){return {c,hp:40,hand:[],deck:shuffle(deck),skip:0,silence:0,freeze:0,reduce:0,curse:false,dots:[]}}
function draw(p,n){if(n>p.deck.length)p.empty=true;p.hand.push(...p.deck.splice(0,Math.max(0,n)))}
function duel(a,b,config){
 if([a,b].some(p=>!valid21(p.c,p.deck.map(k=>k.id))))throw Error("Deck inválido para a Beta 2.3")
 const g={p:[a,b],turn:1,active:0,phase:0,played:[],log:[],config,end:'',reveal:[],last:null}
 for(const p of g.p)draw(p,config.size)
 start(g);return g
}
function actor(g){return g.phase===1?1-g.active:g.active}
function check(g){
 let [p,q]=g.p
 if(p.hp<=0||q.hp<=0)g.end=p.hp<=0?(q.hp<=0?'Queda simultânea': 'Derrota'):'Vitória'
 if(!g.end&&(p.empty||q.empty)){
   g.reason='Sem cartas para comprar'+(p.empty&&q.empty?' nos dois decks.':p.empty?' no seu deck.':' no deck do adversário.')
   g.end=p.empty?(q.empty?'Empate':'Derrota'):'Vitória'
 }
 return g.end
}
function start(g){
 let p=g.p[g.active];g.phase=0;g.played=[]
 if(g.turn>1)for(let x of g.p)draw(x,g.config.size-x.hand.length)
 if(check(g))return
 for(let dot of p.dots){p.hp-=dot.dmg;dot.left--;g.log.push('Dano contínuo em '+clans[p.c]+' −'+dot.dmg)}
 p.dots=p.dots.filter(d=>d.left>0)
 g.silenceFrom=p.silenceFrom;p.silenceFrom=''
 g.blocked=[p.skip>0||p.freeze>0,g.p[1-g.active].freeze>0,p.silence>0||p.freeze>0]
 for(let k of ['skip','silence','freeze'])p[k]=Math.max(0,p[k]-1)
 if(check(g))return
 if(g.p.every(x=>!x.dots.length&&!x.hand.some(k=>k.t!==1)&&(!x.deck.length||x.hand.length>=g.config.size)))g.end='Empate sem jogadas possíveis'
}
function legal(g){if(g.end||g.phase>2||g.blocked[g.phase]||g.phase===1&&!g.played[0])return []
 const p=g.p[actor(g)],a=g.played[0]?.spec
 if(g.phase===2&&a?.power>=9)return []
 return p.hand.filter(k=>k.t===g.phase&&!k.pending&&g.turn>=k.spec.unlock&&!(k.t===2&&k.spec.rare&&a)&&p.hp>k.spec.cost+(g.phase===2&&a?a.cost:0))}
// Em ambos os clientes, fases sem escolha não geram mensagens nem cronômetros.
function prepareDecision233(g){
 while(!g.end&&g.phase<2&&!legal(g).length)play(g,null,noAction23(g))
}
function noAction23(g){
 const f=g.phase,p=g.p[actor(g)],a=g.played[0],hand=p.hand.filter(k=>k.t===f&&!k.pending)
 if(f===1&&!a)return 'Sem ataque para defender'
 if(g.blocked[f])return f===2&&g.silenceFrom?'Magia impedida por '+g.silenceFrom:types[f]+' impedida por efeito'
 if(f===2&&a?.spec.power>=9)return a.n+' impede magia'
 if(!hand.length)return 'Sem carta de '+types[f].toLowerCase()+' na mão'
 if(hand.every(k=>g.turn<k.spec.unlock))return 'Lendária disponível no turno '+hand[0].spec.unlock
 if(f===2&&a&&hand.every(k=>k.spec.rare))return 'A magia lendária exige passar o ataque'
 return 'Vida insuficiente para o custo'
}
function play(g,k,reason){
 const list=legal(g),i=actor(g),p=g.p[i]
 if(g.end||g.phase>2||(k&&!list.includes(k)))return false
 if(!k&&i===0&&(reason||(!list.length&&g.phase===2))&&typeof performance!=='undefined')
  g.lastPass23={at:performance.now(),reason:types[g.phase]+' · '+(reason||noAction23(g))}
 if(k)p.hand.splice(p.hand.indexOf(k),1)
 g.log.push(g.turn+' · '+(i?'CPU':'Você')+' · '+types[g.phase]+' — '+(k?k.n:reason|| (list.length?'Passou':noAction23(g))))
 g.played[g.phase++]=k||null
 return true
}
function calc(g){
 let [a,b,m]=g.played,[x,y,z]=[a,b,m].map(stats),p=g.p[g.active],q=g.p[1-g.active]
 let u=a?.d||'',v=b?.d||''
 if(x.bonus&&(x.first?g.turn===1:q.hp<x.threshold))x.power=x.bonus
 if(y.extraBlock&&q.hp<y.threshold)y.block=y.extraBlock
 if(a)x.power=Math.max(0,x.power-p.reduce-number(v,/inimigas em (\d+)/))
 let block=Math.max(0,y.block-x.break-z.break),hit=Math.min(x.rare?12:9,x.power+z.power),stopped=Math.min(hit,block)
 const counter=stopped&&y.reflect?1:0
 const shield=Math.min(hit-stopped,g.turn===1?2:g.turn===3?1:0)
 if(/todo dano bloqueado/i.test(v))y.heal+=stopped
 return {hit,attack:x.power,block,shield,counter,stopped:stopped+shield,hurt:hit-stopped-shield,self:counter+x.cost+z.cost+(p.curse?x.power:0),heal:x.heal+z.heal,back:y.cost,restore:y.heal}
}
function resolve(g){
 if(g.phase!==3||g.end)return
 let p=g.p[g.active],q=g.p[1-g.active],r=calc(g),before=g.p.map(x=>x.hp)
 let [a,b,m]=g.played
 if(a){p.reduce=0;p.curse=false}
 p.hp=Math.min(40,p.hp+r.heal-r.self);q.hp=Math.min(40,q.hp+r.restore-r.hurt-r.back)
 g.played.forEach((k,i)=>{
 if(!k)return
 const who=i===1?q:p,target=i===1?p:q,d=k.d,s=stats(k)
 if(s.penalty){who.silence=1;who.silenceFrom=k.n}
 if(s.cleanse){
  if(who.curse)who.curse=false
  else if(who.dots.length)who.dots.shift()
  else if(who.reduce)who.reduce=0
  else if(who.silence){who.silence=0;who.silenceFrom=''}
 }
 if(s.lock)who.skip=Math.max(1,who.skip)
 draw(who,s.draw)
 if(/revela a mão/.test(d))g.reveal=target.hand.slice()
 if(/descarta a mão/.test(d))target.hand=[]
 if(/turno.*de ataque/.test(d))target.skip=Math.max(target.skip,number(d,/próximos (\d+)/)||1)
 if(/não pode jogar cartas de magia/i.test(d)){target.silence=1;target.silenceFrom=k.n}
 if(/não pode jogar cartas nos próximos/i.test(d))target.freeze=number(d,/próximos (\d+)/)
 if(/sofre o dano da próxima/.test(d))target.curse=true
 if(s.dot)target.dots.push({dmg:s.dot,left:s.ticks})
 target.reduce+=number(d,/causa (\d+) a menos/)
 })
 g.last={...r,played:g.played.slice(),before,after:g.p.map(x=>Math.max(0,x.hp)),turn:g.turn}
 g.log.push('Dano '+r.hit+' − '+(r.stopped-r.shield)+' bloqueado'+(r.shield?' − '+r.shield+' proteção':'')+' = '+r.hurt+' · Você '+g.last.after[0]+' / CPU '+g.last.after[1])
 if(r.shield)g.log.push('Proteção inicial · '+r.shield)
 if(r.counter)g.log.push('Contra-ataque · 1 de dano')
 g.phase=4;check(g)
 g.idle=g.played.some(Boolean)?0:(g.idle||0)+1
 if(g.idle>=4&&!g.end&&!g.p.some(x=>x.dots.length)){
  for(const x of g.p)x.hand.shift()
  g.idle=0;g.log.push('Quatro turnos sem jogadas · ambos descartam a primeira carta.')
 }
}
function advance(g){if(g.phase!==4||g.end)return;g.turn++;g.active=1-g.active;g.reveal=[];start(g)}
function bot(g){
 let choices=legal(g),p=g.p[actor(g)]
 function score(k){let s=stats(k);if(k.t===2&&s.rare&&g.p[1-g.active].hp<=s.power)return 99;return s.power+Math.min(40-p.hp,s.heal)+Math.min(calc(g).hit,s.block)+s.draw-s.cost*.6+Math.random()*.75}
 if(g.phase===0&&g.turn>=11&&!g.blocked[2]&&!p.curse){
  const m=p.hand.find(k=>k.t===2&&k.spec.rare&&p.hp>k.spec.cost)
  if(m&&g.p[1-g.active].hp<=m.spec.power)return null
 }
 return choices.map(k=>[k,score(k)]).sort((a,b)=>b[1]-a[1])[0]?.[0]||null
}
