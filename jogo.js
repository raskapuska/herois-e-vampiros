const app=document.querySelector('#app'),modal=document.querySelector('#modal')
document.documentElement.style.setProperty('--felt','url('+art.mesa+')')
let clan=0,rival=1,config={size:5,skip:false},g=null,selected,tab=0,query='',timer,only=false
const pool=c=>cards.filter(k=>k.c===c&&!k.pending)
function preset(c){return [0,1,2].flatMap(t=>{let list=pool(c).filter(k=>k.t===t)
 if(t===2)list=list.filter(k=>stats(k).power||/início/.test(k.d))
 if(t===0)list.sort((a,b)=>stats(b).power-stats(a).power)
 if(t===1)list.sort((a,b)=>Math.abs(stats(a).block-5)-Math.abs(stats(b).block-5))
 return list.filter((_,i)=>i%2===0).slice(0,[13,10,7][t]).concat(list.filter((_,i)=>i%2)).slice(0,[13,10,7][t])
}).map(k=>k.id)}
let decks=clans.map((_,i)=>{try{let a=JSON.parse(localStorage.getItem('hv-1-'+i));if(Array.isArray(a))return a.filter(id=>pool(i).includes(cards[id]))}catch{}return preset(i)})
function save(){try{localStorage.setItem('hv-1-'+clan,JSON.stringify(decks[clan]))}catch{}}
const image=(key,cls='')=>'<img alt="" class="'+cls+'" src="'+art[key]+'">'
function lobby(){
 clearTimeout(timer);g=null;modal.close()
 app.innerHTML=`<section class="lobby"><small>Duelo contra o computador</small><h1>Heróis <em>e</em> Vampiros</h1><div class="orn eyebrow">Escolha seu clã</div><div class="clans">${clans.map((n,i)=>`<button aria-pressed="${i===clan}" class="clan ${i===clan?'on':''}" onclick="clan=${i};lobby()">${image('portrait'+i)}<section>${image('hp'+i,'sig')}<strong>${n}</strong>${['Ataques fortes','Defesas fortes','Magias fortes','Deck equilibrado'][i]}</section></button>`).join('')}</div>
 <div class="slab"><div class="row"><label>Adversário <select onchange="rival=+this.value">${clans.map((n,i)=>`<option value="${i}" ${i===rival?'selected':''}>${n}</option>`).join('')}</select></label><b>40 pontos de ${life[clan].toLowerCase()}</b><button onclick="builder()">Montar deck · ${decks[clan].length} cartas</button></div>
 <details><summary>Opções de teste · Repor até ${config.size} cartas por turno</summary><p>Você começa. Antes de cada turno, os dois jogadores completam a mão com cartas do próprio deck. A cura tem limite de 40. As vantagens de Magia entre clãs estão desligadas.</p><div class="row"><label>Cartas na mão <input type="number" value="${config.size}" min="1" max="120" onchange="config.size=Math.max(1,Math.min(120,Math.floor(+this.value)||5));this.value=config.size;this.closest('details').querySelector('summary').textContent='Opções de teste · Repor até '+config.size+' cartas por turno'"></label><label>Sem ataque <select onchange="config.skip=this.value==='sim'"><option>Permitir Magia</option><option value="sim" ${config.skip?'selected':''}>Pular o turno</option></select></label></div></details>
 <p class="note">Teste sem bônus de clã · Você começa · Limite de cura de 40</p><div class="actions"><button onclick="rules()">Regras do duelo</button><button class="primary" onclick="begin()">Iniciar duelo</button></div></div></section>`
}
function popup(title,body){modal.innerHTML='<nav><h2>'+title+'</h2><button aria-label="Fechar" onclick="modal.close()">×</button></nav>'+body;modal.showModal()}
function rules(){popup('Regras do duelo',`<p>Os dois começam com 40 pontos. Leve o adversário a zero para vencer.</p><p><b>1 · Ataque.</b> O primeiro número indica o dano que você sofre. O segundo indica o dano do ataque.</p><p><b>2 · Defesa.</b> O alvo pode bloquear com uma carta ou passar.</p><p><b>3 · Magia.</b> O atacante joga uma magia. Depois, o jogo calcula o dano, a cura e os efeitos das cartas e alterna os papéis.</p><p><b>Neste teste</b> cada fase usa uma carta disponível. Sem carta válida, a fase passa. Sem ataque, não há defesa. As mãos voltam a ${config.size} cartas a cada turno enquanto houver reserva. A cura alcança no máximo 40. O bloqueio vale para o dano combinado deste turno. O dano próprio ignora o bloqueio.</p><p>Com ataque proibido, ${config.skip?'o jogador perde o turno':'a Magia continua disponível'}. Sem bônus de clã nesta versão. Cartas em revisão ficam fora do duelo.</p><p>Selecione uma carta e clique em Jogar. Use números de 1 a 9 para selecionar, ou Enter para jogar.</p>`)}
function card(k,action='',cls=''){
 let s=stats(k),tag=action?'button':'div',label=k.t===2?'✦':s.cost+'/'+(k.t?s.block:s.power)
 return `<${tag} ${action} class="card t${k.t} ${cls}" style="--portrait:url(${art['portrait'+k.c]})" title="${k.n} • ${k.d}"><header class="${k.n.length>17?'long':''}">${k.n}<span>${k.pending?'':label}</span></header><figure>${art[k.id]?image(k.id):image('type'+k.t,'glyph')}</figure><div class="desc">${k.d.replace(/\d+(?: pontos de (?:sangue|magia|fé|caça|dano)| de bloqueio| de dano| cartas?)?/gi,'<strong>$&</strong>')}</div><footer>◆ &nbsp; ${types[k.t]} &nbsp; ◆</footer></${tag}>`
}
function builder(){tab=0;query='';only=false;app.innerHTML=`<section class="builder"><nav><h2>Deck · ${clans[clan]}</h2><button onclick="lobby()" class="primary">Voltar ao duelo</button></nav><p class="note">Clique nas cartas para incluir ou retirar. Seu deck fica salvo neste navegador. Cartas em revisão aguardam ajuste de efeito.</p><div class="row tabs">${types.map((t,i)=>`<button onclick="tab=${i};fill()" id="tab${i}">${t}</button>`).join('')}<input type="search" placeholder="Buscar carta" aria-label="Buscar carta" oninput="query=this.value;fill()"><label><input type="checkbox" onchange="only=this.checked;fill()">No deck</label><b id="count"></b></div><div class="row" style="margin-top:14px"><button onclick="allType(true)">Adicionar tipo</button><button onclick="allType(false)">Retirar tipo</button><button onclick="decks[clan]=preset(clan);save();fill()">Deck de teste</button></div><div class="grid"></div></section>`;fill()}
function allType(add){decks[clan]=decks[clan].filter(id=>cards[id].t!==tab);if(add)decks[clan].push(...pool(clan).filter(k=>k.t===tab).map(k=>k.id));save();fill()}
function toggle(id){let a=decks[clan];if(a.includes(id))a.splice(a.indexOf(id),1);else a.push(id);save();fill()}
function fill(){
 let a=decks[clan];types.forEach((t,i)=>{let b=document.querySelector('#tab'+i);b.className=tab===i?'on':'';b.textContent=t+' · '+a.filter(id=>cards[id].t===i).length})
 document.querySelector('#count').textContent=a.length+' no deck'
 let clean=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
 document.querySelector('.grid').innerHTML=cards.filter(k=>k.c===clan&&k.t===tab&&(!only||a.includes(k.id))&&clean(k.n).includes(clean(query))).map(k=>card(k,k.pending?'disabled':`onclick="toggle(${k.id})" aria-pressed="${a.includes(k.id)}"`,a.includes(k.id)?'on':'')).join('')||'<p>Nenhuma carta encontrada.</p>'
}
function begin(){
 modal.close();clearTimeout(timer)
 if(!decks[clan].length)return popup('Deck vazio','Adicione cartas antes de iniciar.')
 g=duel(player(clan,decks[clan].map(i=>cards[i])),player(rival,preset(rival).map(i=>cards[i])),config);step()
}
function bar(i){
 let p=g.p[i],hp=Math.max(0,p.hp),state=[(p.skip||g.active===i&&g.blocked[0])?'Ataque impedido':'',p.curse?'Ataque amaldiçoado':'',p.dots.length?'Dano contínuo':'',p.freeze?'Paralisado':'',p.silence?'Magia impedida':''].filter(Boolean).join(' · ')
 return `<div class="bar">${image('portrait'+p.c,'face')}<div><small>${i?'Computador':'Você'}</small><h3>${clans[p.c]}</h3></div>${image('hp'+p.c,'icon')}<span class="value">${hp}</span><div class="hp"><small>Pontos de ${life[p.c]}</small><div><i style="width:${hp*2.5}%"></i></div></div><span class="state">${state}</span><div class="push row">${i?'<button onclick="historyLog()">Histórico</button><button onclick="rules()">Regras</button>':'<button onclick="leave()">Sair</button>'}</div></div>`
}
function leave(){popup('Sair do duelo?','<p>O progresso desta partida será perdido. Seu deck será mantido.</p><button onclick="lobby()">Sair da partida</button> <button onclick="modal.close()">Continuar</button>')}
function historyLog(){popup('Histórico',g.log.slice().reverse().map(t=>'<p>'+t+'</p>').join('')||'A partida começou.')}
function pile(p){return `<div class="pile" title="Cartas restantes" style="--back:url(${art['back'+p.c]})"><b>${p.deck.length}</b></div>`}
function selectCard(id){selected=cards[id];let h=document.querySelector('.mine'),x=h.scrollLeft;render();document.querySelector('.mine').scrollLeft=x}
function render(){
 const [p,q]=g.p,list=legal(g),you=actor(g)===0,done=g.phase===4,can=you&&list.length&&!g.end,ready=can&&list.includes(selected),r=calc(g)
 let status=g.end|| (done?'Resultado':g.phase===3?'Calculando dano':(you?'Sua vez':'Computador')+' · '+types[g.phase])
 let msg=done?('Dano final '+r.hurt+' · Você '+g.last.before[0]+' → '+g.last.after[0]+' · CPU '+g.last.before[1]+' → '+g.last.after[1]):g.phase===0?'Escolha o ataque':('Dano '+r.hit+'  −  Bloqueio '+r.block+'  =  '+r.hurt)
 if(!done&&g.phase<3&&!list.length)msg=g.blocked[g.phase]?'Ação impedida':'Sem carta válida nesta fase'
 if(!done&&g.phase===0&&!you&&list.length)msg="O adversário está escolhendo o ataque"
 let shown=selected||g.played.filter(Boolean).at(-1)
 app.innerHTML=`<section class="arena">${bar(1)}<div class="field"><div class="table"><div class="hand">${pile(q)}${q.hand.map(()=>image('back'+q.c,'back')).join('')}</div>
 <div class="middle" aria-live="polite"><small>Turno ${g.turn} &nbsp; ◆ &nbsp; ${status}</small><div class="flow">${types.map((t,i)=>`<button class="phase ${g.phase===i?'current':''}" ${g.played[i]?'onclick="selectCard('+g.played[i].id+')"':'disabled'}>${image('type'+i)}<span><b>${t}</b>${g.played[i]?.n||(i<g.phase?'Passou':'—')}</span></button>`).join('')}</div>${msg}</div>
 <div class="hand mine">${pile(p)}${p.hand.map(k=>card(k,'onclick="selectCard('+k.id+')"',(can&&list.includes(k)?'eligible ':'')+(k===selected?'on':''))).join('')}</div></div>
 <aside>${shown?card(shown):'<p>Escolha uma carta</p>'}<div class="actions">${g.end?'<button class="primary" onclick="begin()">Revanche</button><button onclick="lobby()">Clãs</button>':done?'<button class="primary" onclick="nextTurn()">Próximo turno →</button>':can?`<button class="primary" onclick="move(selected)" ${ready?'':'disabled'}>Jogar ${types[g.phase]}</button>${g.phase===1?'<button onclick="move(null)">Passar</button>':''}`:'<span>Resolvendo…</span>'}</div></aside></div>${bar(0)}</section>`
}
function move(k){if(actor(g)===0&&play(g,k))step()}
function nextTurn(){advance(g);step()}
function step(){
 clearTimeout(timer)
 if(g.phase===3)resolve(g)
 const list=legal(g),cpu=actor(g)===1
 selected=(!cpu&&list[0])||g.played.filter(Boolean).at(-1)||g.p[0].hand[0]
 render()
 if(g.end){popup(g.end,`<p>Turno ${g.turn} · Você ${Math.max(0,g.p[0].hp)} × ${Math.max(0,g.p[1].hp)} CPU</p><button class="primary" onclick="begin()">Revanche</button> <button onclick="lobby()">Trocar de clã</button>`);return}
 if(g.phase===4){if(g.reveal.length&&g.active===0)popup('Mão revelada',g.reveal.map(k=>'<p>'+k.n+' · '+k.d+'</p>').join(''));return}
 if(cpu||!list.length)timer=setTimeout(()=>{if(modal.open){timer=setTimeout(step,400);return}play(g,cpu?bot(g):null);step()},cpu?1000:750)
}
window.onkeydown=e=>{if(!g||modal.open||g.end||e.repeat)return;if(/^[1-9]$/.test(e.key)&&g.p[0].hand[e.key-1])selectCard(g.p[0].hand[e.key-1].id);if(e.key==='Enter'&&document.activeElement===document.body){if(g.phase===4)nextTurn();else if(selected&&legal(g).includes(selected))move(selected)}}
lobby()
