const types=['Ataque','Defesa','Magia'],clans=['Vampiro','Padre','Bruxa','Caçador'],life=['Sangue','Fé','Magia','Caça']
const number=(s,re)=>+(s.match(re)?.[1]||0)
function stats(card){
 const d=card?.d||''
 return {cost:number(d,/^Sofra (\d+)/),power:number(d,/Cause (\d+)/)*(/duas vezes/.test(d)?2:1),block:number(d,/Ganhe (\d+) de bloqueio/),heal:number(d,/cure (\d+)/i),break:number(d,/perde (\d+) de bloqueio/),draw:number(d,/Compre (\d+)/),lock:/Não pode atacar no próximo turno/i.test(d)}
}
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function player(c,deck){return {c,hp:40,hand:[],deck:shuffle(deck),skip:0,silence:0,freeze:0,reduce:0,curse:false,dots:[]}}
function draw(p,n){if(n>p.deck.length)p.empty=true;p.hand.push(...p.deck.splice(0,Math.max(0,n)))}
function duel(a,b,config){
 if([a,b].some(p=>p.deck.length!==30))throw Error("Use exatamente 30 cartas")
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
 g.blocked=[p.skip>0||p.freeze>0,g.p[1-g.active].freeze>0,p.silence>0||p.freeze>0||(g.config.skip&&(p.skip>0))]
 for(let k of ['skip','silence','freeze'])p[k]=Math.max(0,p[k]-1)
 if(check(g))return
 if(g.p.every(x=>!x.dots.length&&!x.hand.some(k=>k.t!==1)&&(!x.deck.length||x.hand.length>=g.config.size)))g.end='Empate sem jogadas possíveis'
}
function legal(g){if(g.end||g.phase>2||g.blocked[g.phase]||g.phase===1&&!g.played[0])return []
 return g.p[actor(g)].hand.filter(k=>k.t===g.phase&&!k.pending)}
function play(g,k,reason){
 const list=legal(g),i=actor(g),p=g.p[i]
 if(g.end||g.phase>2||(k&&!list.includes(k)))return false
 if(k)p.hand.splice(p.hand.indexOf(k),1)
 g.log.push(g.turn+' · '+(i?'CPU':'Você')+' · '+types[g.phase]+' — '+(k?k.n:reason?reason:g.blocked[g.phase]?'Impedido':list.length?'Passou':'Sem jogada'))
 g.played[g.phase++]=k||null
 return true
}
function calc(g){
 let [a,b,m]=g.played,[x,y,z]=[a,b,m].map(stats),p=g.p[g.active],q=g.p[1-g.active]
 let u=a?.d||'',v=b?.d||''
 if(g.turn===1&&/primeiro turno/.test(u)||/se o inimigo tiver/i.test(u)&&q.hp<number(u,/menos de (\d+)/))x.power=number(u,/, cause (\d+)/)
 if(q.hp<number(v,/menos de (\d+)/))y.block=number(v,/, ganhe (\d+)/)
 if(a)x.power=Math.max(0,x.power-p.reduce-number(v,/inimigas em (\d+)/))
 let block=Math.max(0,y.block-x.break-z.break),hit=x.power+z.power,stopped=Math.min(hit,block)
 if(/todo dano bloqueado/i.test(v))y.heal+=stopped
 return {hit,block,stopped,hurt:hit-stopped,self:x.cost+z.cost+(p.curse?x.power:0),heal:x.heal+z.heal,back:y.cost,restore:y.heal}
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
 if(s.lock)who.skip=Math.max(1,who.skip)
 draw(who,s.draw)
 if(/revela a mão/.test(d))g.reveal=target.hand.slice()
 if(/descarta a mão/.test(d))target.hand=[]
 if(/turno.*de ataque/.test(d))target.skip=Math.max(target.skip,number(d,/próximos (\d+)/)||1)
 if(/não pode jogar cartas de magia/i.test(d))target.silence=1
 if(/não pode jogar cartas nos próximos/i.test(d))target.freeze=number(d,/próximos (\d+)/)
 if(/sofre o dano da próxima/.test(d))target.curse=true
 if(/no início/.test(d))target.dots.push({dmg:number(d,/sofre (\d+)/),left:number(d,/próximos (\d+)/)||1})
 target.reduce+=number(d,/causa (\d+) a menos/)
 })
 g.last={...r,played:g.played.slice(),before,after:g.p.map(x=>Math.max(0,x.hp)),turn:g.turn}
 g.log.push('Dano '+r.hit+' − '+r.stopped+' bloqueado = '+r.hurt+' · Você '+g.last.after[0]+' / CPU '+g.last.after[1])
 g.phase=4;check(g)
}
function advance(g){if(g.phase!==4||g.end)return;g.turn++;g.active=1-g.active;g.reveal=[];start(g)}
function bot(g){
 let choices=legal(g),p=g.p[actor(g)]
 function score(k){let s=stats(k);return s.power+Math.min(40-p.hp,s.heal)+Math.min(calc(g).hit,s.block)+s.draw-s.cost*.6+Math.random()*.75}
 return choices.map(k=>[k,score(k)]).sort((a,b)=>b[1]-a[1])[0]?.[0]||null
}
