const app=document.querySelector('#app'),modal=document.querySelector('#modal')
document.documentElement.style.setProperty('--felt','url('+art.mesa+')')
let clan=0,rival=1,config={size:5,skip:false},g=null,selected,tab=0,query='',timer,only=false
const pool=c=>cards.filter(k=>k.c===c&&!k.pending)
function preset(c){return fixedDecks[c].slice()}
let decks=clans.map((_,i)=>{try{let a=JSON.parse(localStorage.getItem('hv-1-'+i));if(Array.isArray(a))return a.filter(id=>cards[id]?.c===i)}catch{}return preset(i)})
function save(){if(profile){profile.deck=decks[clan].slice();storeProfiles()}try{localStorage.setItem('hv-1-'+clan,JSON.stringify(decks[clan]))}catch{}}
const image=(key,cls='')=>'<img alt="" class="'+cls+'" src="'+art[key]+'">'
function lobby(){if(testing)return leaveTest()
 stop();g=null;modal.close()
 app.innerHTML=`<section class="lobby"><small>Duelo contra o computador</small><h1>Heróis <em>e</em> Vampiros</h1><div class="orn eyebrow">Escolha seu clã</div><div class="clans">${clans.map((n,i)=>`<button aria-pressed="${i===clan}" class="clan ${i===clan?'on':''}" onclick="chooseClan(${i})">${image('portrait'+i)}<section>${image('hp'+i,'sig')}<strong>${n}</strong>${['Ataques fortes','Defesas fortes','Magias fortes','Deck equilibrado'][i]}</section></button>`).join('')}</div>
 <div class="slab">${scoreboard()}<div class="row"><label>Adversário <select onchange="rival=+this.value">${clans.map((n,i)=>`<option value="${i}" ${i===rival?'selected':''}>${n}</option>`).join('')}</select></label><b>40 pontos de ${life[clan].toLowerCase()}</b><button onclick="builder()">Montar deck · ${decks[clan].length}/30</button></div>
 <p class="note">20 segundos por fase · Ataque, Defesa e Magia</p><div class="actions"><button onclick="editor()">Editar cartas</button><button onclick="rules()">Regras do duelo</button><button class="primary" onclick="begin()">${decks[clan].length===30?"Iniciar duelo":"Ajustar deck"}</button></div></div></section>`
}
function popup(title,body){modal.innerHTML='<nav><h2>'+title+'</h2><button aria-label="Fechar" onclick="modal.close()">×</button></nav>'+body;modal.showModal()}
function card(k,action='',cls=''){
 let s=stats(k),tag=action?'button':'div',label=k.t===2?'✦':s.cost+'/'+(k.t?s.block:s.power)
 return `<${tag} ${action} class="card t${k.t} ${cls}" style="--portrait:url(${art['portrait'+k.c]})" title="${k.n} • ${k.d}"><header class="${k.n.length>25?'longest':k.n.length>17?'long':''}">${k.n}<span>${k.pending?'':label}</span></header><figure>${art[k.id]?image(k.id):image('type'+k.t,'glyph')}</figure><div class="desc ${k.d.length>115?'tiny':k.d.length>87?'compact':''}">${k.d.replace(/\d+(?: pontos de (?:sangue|magia|fé|caça|dano)| de bloqueio| de dano| cartas?)?/gi,'<strong>$&</strong>')}</div><footer>◆ &nbsp; ${types[k.t]} &nbsp; ◆</footer></${tag}>`
}
const $=s=>document.querySelector(s)
let page=0,draft=[],focusCol=0
function rules(){popup('Regras do duelo',`<p>Comece com 40 pontos e um deck de 30 cartas. A mão volta a cinco no início de cada turno. Comprar a última carta é permitido. Quem precisar comprar sem cartas na reserva perde.</p>
<p><b>20 segundos por fase</b><br>O atacante escolhe um ataque. O adversário pode defender. Depois, o atacante pode usar uma magia. Cada decisão tem seu próprio relógio. Ao zerar, apenas aquela fase passa. Sem ataque não há defesa. O tempo continua correndo com menus abertos.</p>
<p><b>Resultado</b><br>O bloqueio reduz o dano combinado. O dano próprio ignora bloqueio. A cura vai até 40. Jogadas e compras são resolvidas automaticamente. Se ambos precisarem comprar sem reserva ou não houver mais jogadas possíveis, a partida termina em empate.</p>
<p>Selecione uma carta e clique em Jogar. Atalhos de 1 a 9 selecionam cartas. Enter joga a carta válida. Sem descarte voluntário ou bônus entre clãs.</p>`)}
const fold=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
function builder(){
 draft=decks[clan].slice();tab=page=0;only=false;query=''
 app.innerHTML=`<section class="book"><nav><div class="row">${image('portrait'+clan,'mini')}<div><small>Heróis e Vampiros</small><h2>Deck do ${clans[clan]}</h2></div></div><div class="count"><small>Cartas selecionadas</small><b id="total"></b></div></nav>
 <div class="tools"><div class="categories">${types.map((t,i)=>`<button id="cat${i}" onclick="tab=${i};page=0;fill()">${image('type'+i)}${t} <b></b></button>`).join('')}</div>
 <input type="search" placeholder="Buscar carta" aria-label="Buscar carta" oninput="query=this.value;page=0;fill()"><label><input type="checkbox" onchange="only=this.checked;page=0;fill()">No deck</label></div>
 <div class="row note"><span id="hint" role="status"></span><span class="push" id="range"></span></div>
 <div class="stacks"></div>
 <nav class="pages"><button id="prev" onclick="page--;fill()">‹ Anterior</button><b id="pg"></b><button id="after" onclick="page++;fill()">Próxima ›</button></nav>
 <nav class="foot"><button onclick="lobby()">Cancelar</button><button onclick="draft=[];only=false;document.querySelector('.tools input[type=checkbox]').checked=false;page=0;fill()">Desmarcar todas</button><button onclick="draft=preset(clan);page=0;fill()">Restaurar padrão</button><button class="primary push" id="ok" onclick="confirmDeck()">Confirmar deck</button></nav></section>`
 fill()
}
function confirmDeck(){if(draft.length!==30)return;decks[clan]=draft.slice();save();lobby()}
function updateCount(){
 let n=draft.length
 $('#total').textContent=n+' / 30';$('#ok').disabled=n!==30||draft.some(id=>cards[id].pending)
 $('#hint').textContent=draft.some(id=>cards[id].pending)?'Retire as cartas em revisão ou restaure o deck padrão.':n===30?'Deck completo. Retire uma carta para incluir outra.':n===31?'Retire uma carta.':n>30?'Retire '+(n-30)+' cartas.':'Escolha mais '+(30-n)+' • Clique para marcar ou desmarcar'
 types.forEach((t,i)=>{let b=$('#cat'+i);b.classList.toggle('on',i===tab);b.querySelector('b').textContent=draft.filter(id=>cards[id].t===i).length})
}
function toggle(id){
 if(cards[id].pending&&!draft.includes(id))return
 if(draft.includes(id))draft.splice(draft.indexOf(id),1)
 else if(draft.length<30)draft.push(id)
 else{$('#hint').textContent='Limite de 30 cartas. Desmarque uma para trocar.';return}
 if(only)return fill()
 let b=$('#pick'+id);b.classList.toggle('chosen',draft.includes(id));b.setAttribute('aria-pressed',draft.includes(id));updateCount()
}
function expand(b){b.parentElement.querySelector('.open')?.classList.remove('open');b.classList.add('open')}
function fill(){
 updateCount()
 let list=cards.filter(k=>k.c===clan&&k.t===tab&&(!only||draft.includes(k.id))&&fold(k.n).includes(fold(query)))
 const pages=Math.ceil(list.length/16)||1
 page=Math.min(pages-1,Math.max(0,page))
 let part=list.slice(page*16,page*16+16)
 $('#range').textContent=list.length? (page*16+1)+'–'+(page*16+part.length)+' de '+list.length:''
 $('#pg').textContent=types[tab]+'  ·  '+(page+1)+' / '+pages
 $('#prev').disabled=!page;$('#after').disabled=page===pages-1
 $('.stacks').innerHTML=part.length?Array.from({length:4},(_,col)=>{
 let group=part.filter((_,i)=>i%4===col)
 return '<div class="stack">'+group.map((k,i)=>{
 let checked=draft.includes(k.id)
 return card(k,`id="pick${k.id}" aria-pressed="${checked}" aria-disabled="${k.pending}" onpointerenter="if(event.pointerType==='mouse')expand(this)" onfocus="expand(this)" onclick="expand(this);toggle(${k.id})"`,(i===group.length-1?'open ':'')+(checked?'chosen ':'')+(k.pending?'pending':''))
 }).join('')+'</div>'
 }).join(''):'<p>Nenhuma carta encontrada.</p>'
}
let tickId,deadline,lastBeep=0,audio,sound=true
function stop(){clearTimeout(timer);clearInterval(tickId);deadline=0}
function begin(){
 if(!testing&&(decks[clan].length!==30||decks[clan].some(id=>cards[id].pending)))return builder()
 stop();modal.close()
 try{audio??=new AudioContext();audio.resume()}catch{}
 g=testing?duel(...testPlayers(),config):duel(player(clan,decks[clan].map(i=>cards[i])),player(rival,preset(rival).map(i=>cards[i])),config)
 if(testing&&cards[labId].t===1){g.active=1;g.blocked=[false,false,false]}
 messages=[];chatText='';step()
}
function bar(i){
 const p=g.p[i],hp=Math.max(0,p.hp),mine=actor(g)===i&&g.phase<3,
 locks=[p.skip>0||p.freeze>0||(i===g.active&&g.blocked?.[0]&&g.phase<3),p.freeze>0||(g.active!==i&&g.blocked?.[1]&&g.phase<3)]
 return `<div class="bar ${mine?'lit':''}">${image('portrait'+p.c,'face')}<div class="identity"><small>${i?'Computador':esc(profile?.name||'Você')}</small><h3>${clans[p.c]}</h3></div>
 <div class="orbs">${types.map((t,j)=>`<div class="orb ${mine&&j===g.phase?'lit':''}" style="--fire:${['#ff3615','#3998ff','#c25eff'][j]}">${image('type'+j)}<span>${t}</span></div>`).join('')}</div>
 <div class="vitals" id="life${i}">${emblem(p.c,hp,i)}<span class="value">${hp}</span><small>Pontos de<br>${life[p.c]}</small><div class="deltas"></div></div>
 <div class="locks">${locks.map((active,j)=>`<div class="lock ${active?'prohibited':''}" aria-label="${['Ataque','Defesa'][j]} ${active?'proibido':'livre'}"><div>${image('type'+j)}</div><span>Proibido<br>${j?'defender':'atacar'}</span></div>`).join('')}</div></div>`
}
function leave(){if(testing)return leaveTest();popup('Sair do duelo?','<p>Seu deck será mantido. A desistência fica registrada separadamente.</p><button onclick="if(!g.end)recordGame(1);lobby()">Sair da partida</button> <button onclick="modal.close()">Continuar</button>')}
function historyLog(){popup('Histórico',g.log.slice().reverse().map(t=>'<p>'+t+'</p>').join('')||'A partida começou.')}
function pile(p){return `<div class="pile" title="Cartas restantes" style="--back:url(${art['back'+p.c]})"><b>${p.deck.length}</b></div>`}
function selectCard(id){
 selected=cards[id]
 const preview=$('aside .card')
 if(preview)preview.outerHTML=card(selected)
 document.querySelectorAll('.mine .card').forEach((b,i)=>b.classList.toggle('on',g.p[0].hand[i]===selected))
 const playBtn=$('aside button.primary')
 if(playBtn&&!g.end)playBtn.disabled=!legal(g).includes(selected)
}
const glass='<svg viewBox="0 0 36 46" width="30" height="38" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M4 3h28M4 43h28M7 4c0 15 9 14 9 19S7 29 7 42M29 4c0 15-9 14-9 19s9 6 9 19M5 7v32M31 7v32"/><path d="M12 12h12l-6 8zM11 39l7-7 7 7z" fill="currentColor" stroke="none"/><path d="M18 22v5"/></svg>'
function render(){
 const [p,q]=g.p,list=legal(g),you=actor(g)===0,done=g.phase===4,can=you&&list.length&&!g.end,ready=can&&list.includes(selected),r=calc(g)
 const typing=document.activeElement?.id==='msg',cursor=typing?document.activeElement.selectionStart:0
 let shown=selected||g.played.filter(Boolean).at(-1)
 const activity=g.p.flatMap((p,i)=>[p.curse?'Maldição':null,p.silence||i===g.active&&g.blocked?.[2]?'Magia impedida':null,p.dots.length?'Dano contínuo':null].filter(Boolean).map(s=>(i?'CPU':'Você')+' · '+s)).join(' / ')
 app.innerHTML=`<section class="arena">${bar(1)}<div class="field"><div class="table"><div class="hand">${pile(q)}${q.hand.map(()=>image('back'+q.c,'back')).join('')}</div>
 <div class="middle"><div class="clock">${glass}<b id="seconds">—</b><div class="track"><i></i></div><small id="hold"></small></div>
 ${tableCards()}<div class="result" aria-live="polite">${summary()}</div></div>
 <div class="hand mine">${pile(p)}${p.hand.map(k=>card(k,'onclick="selectCard('+k.id+')"',(can&&list.includes(k)?'eligible ':'')+(k===selected?'on':''))).join('')}</div></div>
 <aside><small class="cue">${g.end|| (done?'Resultado':(you?'Sua vez':'CPU')+' · '+types[g.phase])}</small>${shown?card(shown):'<p>Nenhuma carta</p>'}<div class="actions">${g.end?'<button class="primary" onclick="begin()">Revanche</button><button onclick="lobby()">Voltar</button>':done?'<span>Resolvendo…</span>':can?`<button class="primary" onclick="move(selected)" ${ready?'':'disabled'}>Jogar ${types[g.phase]}</button><button onclick="move(null)">Passar</button>`:'<span>'+(list.length?'Vez do adversário':'Avançando…')+'</span>'}</div></aside></div>${bar(0)}
 <form class="chat" onsubmit="submitChat(event)"><button type="button" onclick="leave()">${testing?'Voltar ao editor':'Sair'}</button><button type="button" onclick="rules()">Regras</button><button type="button" onclick="historyLog()">Histórico</button><button type="button" aria-label="Som do relógio" aria-pressed="${sound}" onclick="sound=!sound;this.textContent=sound?'Som ligado':'Sem som';this.setAttribute('aria-pressed',sound)">${sound?'Som ligado':'Sem som'}</button><button type="button" onclick="showChat()">Chat local</button><label><input id="msg" autocomplete="off" aria-label="Mensagem" maxlength="200" oninput="chatText=this.value" value="${esc(chatText)}" placeholder="Mensagem para o computador · respostas automáticas"></label><button type="submit">Enviar</button></form></section>`
 if(typing){$('#msg').focus({preventScroll:true});$('#msg').setSelectionRange(cursor,cursor)}
 if(activity)$('.cue').title=activity
 paintClock()
}
function paintClock(){
 if(!g||!$('#seconds'))return
 const ms=Math.max(0,deadline-performance.now()),s=Math.ceil(ms/1000),def=g.phase===1
 $('#seconds').textContent=deadline?s+'s':'—'
 $('.clock').className='clock '+(deadline&&s<=5?'urgent':deadline&&s<=10?'warn':'')
 $('.track i').style.width=(deadline?ms/200:0)+'%'
 $('#hold').textContent=deadline?types[g.phase]:''
 if(s>0&&s<=5&&s!==lastBeep&&actor(g)===0&&audio&&sound){
 lastBeep=s
 try{let osc=audio.createOscillator(),gain=audio.createGain();osc.connect(gain);gain.connect(audio.destination);osc.frequency.value=540;gain.gain.value=.04;gain.gain.exponentialRampToValueAtTime(.0001,audio.currentTime+.15);osc.start();osc.stop(audio.currentTime+.16)}catch{}
 }
}
function move(k){if(g&&actor(g)===0&&deadline&&!g.end)finishPhase(k)}
function finishPhase(k){
 const left=deadline-performance.now(),expired=deadline>0&&left<=0
 if(!play(g,expired?null:k,expired?'Tempo esgotado':null))return
 
 stop();step()
}
function outcome(){
 recordGame();modal.close()
 popup(g.end,`<p>${g.reason||''}</p><p>Turno ${g.turn} · Você ${Math.max(0,g.p[0].hp)} × ${Math.max(0,g.p[1].hp)} CPU</p><p>${g.saveError?'Falha ao salvar o histórico local.':''}</p><button class="primary" onclick="begin()">Revanche</button> <button onclick="lobby()">${testing?"Voltar ao editor":"Trocar de clã"}</button>`)
}
function step(){
 stop()
 if(g.phase===3)resolve(g)
 let list=legal(g),cpu=actor(g)===1
 selected=(!cpu&&testing&&list.find(k=>k.id===labId))||(!cpu&&list[0])||g.played.filter(Boolean).at(-1)||g.p[0].hand[0]
 if(g.phase===4){
 if(g.end)recordGame()
 if(g.reveal.length&&g.active===0)g.log.push('Mão revelada · '+g.reveal.map(k=>k.n).join(', '))
 render();showChanges()
 timer=setTimeout(()=>{
 if(g.end)return outcome()
 g.initial=g.p.map(p=>p.hp);advance(g);step()
 },3500);return
 }
 if(g.end){render();showChanges();timer=setTimeout(outcome,1300);return}
 if(list.length){deadline=performance.now()+20000;lastBeep=0}
 render();showChanges();g.initial=null
 if(!list.length){timer=setTimeout(()=>{play(g,null);step()},550);return}
 if(document.activeElement?.id!=='msg')$('.mine .eligible.on')?.scrollIntoView({block:'nearest',inline:'nearest'})
 tickId=setInterval(()=>{if(performance.now()>=deadline)finishPhase(null);else paintClock()},100)
 if(cpu)timer=setTimeout(()=>finishPhase(bot(g)),1800)
}
window.onkeydown=e=>{if(e.target.id==="msg"||!g||modal.open||g.end||e.repeat)return;if(/^[1-9]$/.test(e.key)&&g.p[0].hand[e.key-1])selectCard(g.p[0].hand[e.key-1].id);if(e.key==='Enter'&&document.activeElement===document.body&&selected&&legal(g).includes(selected))move(selected)}
loadCharacters();lobby()
