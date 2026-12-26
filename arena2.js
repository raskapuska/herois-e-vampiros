const esc=v=>String(v).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]))
let storageKey='hv-personagens-v1'
function readProfiles(){
 try{let data=JSON.parse(localStorage.getItem(storageKey));if(data&&Array.isArray(data.list))return data}catch{}
 return {list:[],last:null}
}
let accounts=readProfiles(),profile=accounts.list.find(x=>x.id===accounts.last)
function storeProfiles(){
 try{localStorage.setItem(storageKey,JSON.stringify(accounts));return true}catch{return false}
}
function loadCharacters(){
 if(profile)clan=profile.c
 let changed=false
 for(let x of accounts.list)if(Array.isArray(x.deck)&&original21[x.c]){
  if(!valid21(x.c,x.deck)){
   x.deckBefore21??=x.deck.slice()
   x.deck=migrate21(x.c,x.deck)
   changed=true
  }
  decks[x.c]=x.deck.slice()
 }
 if(changed)storeProfiles()
}
function chooseClan(c){
 clan=c;profile=accounts.list.find(x=>x.c===c)
 accounts.last=profile?.id||null;storeProfiles();lobby()
}
function scoreboard(){
 if(!profile)return '<div class="heroLine"><span>Convidado · '+clans[clan]+'</span><button onclick="createHero()">Criar personagem</button><small>Histórico local</small></div>'
 const count=t=>profile.matches.filter(m=>m.result===t).length
 return `<div class="heroLine"><b>${esc(profile.name)}</b><span>${count('Vitória')} vitórias &nbsp; ◆ &nbsp; ${count('Derrota')} derrotas &nbsp; ◆ &nbsp; ${count('Empate')} empates</span><button onclick="showMatches()">Meu histórico</button></div>`
}
const alternatives233=['Vampira','Freira','Bruxo','Caçadora']
const preview233=[false,false,false,false]
function alt233(c){return accounts.list.find(x=>x.c===c)?.alt??preview233[c]}
function role233(c,alt=alt233(c)){return alt?alternatives233[c]:clans[c]}
function face233(c,alt=alt233(c)){return (alt?'alternate':'portrait')+c}
function change233(c){
 const next=!alt233(c),hero=accounts.list.find(x=>x.c===c)
 if(hero){
  const fresh=readProfiles(),saved=fresh.list.find(x=>x.id===hero.id)
  if(!saved)return popup('Personagem indisponível','<p>Reabra a seleção de personagens.</p>')
  saved.alt=next
  try{localStorage.setItem(storageKey,JSON.stringify(fresh))}catch{return popup('Avatar','<p>Não foi possível salvar o avatar neste navegador.</p>')}
  hero.alt=next
 }else preview233[c]=next
 menu()
 document.querySelector('#swap'+c)?.focus({preventScroll:true})
}
function createHero(){
 popup('Criar personagem',`<form onsubmit="registerHero(event)"><div class="row">${image(face233(clan),'mini')}<h3>${role233(clan)}</h3></div><p><label>Nome <input required maxlength="32" name="nickname" autocomplete="off" placeholder="Nome do personagem" autofocus></label></p><p>Um personagem por clã. O nome, o deck e os resultados dos duelos ficam neste navegador. Limpar os dados do site apaga o histórico.</p><p role="alert" id="error"></p><button class="primary">Salvar personagem</button></form>`)
}
function registerHero(e){
 e.preventDefault()
 let name=e.target.elements.nickname.value.trim()
 if(!name){$('#error').textContent='Informe um nome.';return}
 let fresh=readProfiles()
 if(fresh.list.some(x=>x.c===clan)){accounts=fresh;loadCharacters();chooseClan(clan);return}
 let hero={created:Date.now(),id:crypto.randomUUID(),name,c:clan,alt:alt233(clan),deck:decks[clan].slice(),matches:[]}
 accounts={list:[...fresh.list,hero],last:hero.id}
 if(!storeProfiles()){accounts=fresh;$('#error').textContent='Armazenamento indisponível. Permita dados locais para salvar.';return}
 profile=hero;screenHV='hall';lobby()
}
function recordGame(reason=''){
 if(!profile||g.recorded)return
 let result=reason?'Desistência':['Vitória','Derrota'].includes(g.end)?g.end:'Empate'
 let fresh=readProfiles(),who=fresh.list.find(x=>x.id===profile.id)
 if(!who)return
 who.matches.unshift({online:!!net,time:Date.now(),result,opponent:rival,hp:g.p.map(p=>Math.max(0,p.hp)),turn:g.turn,reason:reason?'':g.reason||''})
 profile=who;accounts=fresh;g.recorded=true
 if(!storeProfiles())g.saveError=true
}
function showMatches(){
 popup(esc(profile.name)+' · '+clans[clan],'<small>Neste navegador · '+profile.matches.length+(profile.matches.length===1?' partida':' partidas')+'</small>'+(profile.matches.map(m=>`<p class="entry"><b>${esc(m.result)}</b> · ${m.online?'Online':'Treino'} · ${clans[m.opponent]} · ${m.hp.join(' × ')}<br>${new Date(m.time).toLocaleString('pt-BR')} · Turno ${m.turn} ${esc(m.reason)}</p>`).join('')||'<p>Conclua uma partida para registrar o resultado.</p>'))
}

let net=null, invite=location.hash.slice(1).toUpperCase()
const devBuild=typeof editor==='function'
const themes22=[
 ['vampiro','Conde Órgão',.74],
 ['padre','Sinos da Sacristia',1],
 ['bruxa','Transe do Pântano',.45],
 ['cacador','A Caçada Selvagem',.56]
]
const hallMusic=new Audio('menu.mp3?v=74')
let music=hallMusic,theme22=-1
function changeTheme22(c){
 if(theme22===c)return
 music.pause()
 theme22=c
 music=c===-1?hallMusic:new Audio('deck-'+themes22[c][0]+'.mp3')
 music.loop=true
 if(c!==-1){
  const current=music
  current.onerror=()=>{
   if(current!==music)return
   changeTheme22(-1)
   const label=document.querySelector('.track22')
   if(label)label.textContent='Trilha do salão'
   soundtrack()
  }
 }
 mix()
}
music.loop=true
function roll(n){return crypto.getRandomValues(new Uint32Array(1))[0]%n}
let volume=0.52,muted=false
try{volume=Number(localStorage.getItem('hv-vol')??.52);muted=localStorage.getItem('hv-mute')==='1'}catch{}
function mix(){
 music.volume=Math.max(0,Math.min(1,volume))*(theme22<0?1:themes22[theme22][2])*(typeof g!=='undefined'&&g?0.48:1);music.muted=muted
 try{localStorage.setItem('hv-vol',volume);localStorage.setItem('hv-mute',+muted)}catch{}
 if($('#song')){
 let el=$('#song'),label=muted||music.paused?'Ativar música':'Silenciar'
 if(el.classList&&el.classList.contains?.('sound22')){
 el.setAttribute('aria-pressed',String(!muted&&!music.paused))
 el.querySelector('span').textContent=muted||music.paused?'Ativar':'Silenciar'
}
 el.setAttribute('aria-label',label);el.title=label;el.classList.toggle('quiet',muted||music.paused)
}
}
function soundtrack(){
 if(muted)return
 music.play().then(mix).catch(mix)
}
document.addEventListener('pointerdown',e=>{if(music.paused&&!e.target.closest('#song'))soundtrack()})
document.addEventListener('keydown',()=>soundtrack(),{once:true})
window.addEventListener?.('hashchange',()=>{if(!net&&!g){invite=location.hash.slice(1).toUpperCase();menu()}})
function rules(){
 popup('Como jogar · Beta 2.3.3',`<div class="guide"><p>Escolha 35 cartas únicas do seu clã. A composição é livre, inclusive 35 cartas do mesmo tipo. Para começar, sugerimos 15–18 ataques, 9–11 defesas e 6–10 magias. Cada jogador começa com 40 pontos e 5 cartas na mão. O sorteio decide quem começa.</p>
 <p>${image('type0')}<b>1. Ataque</b> · Jogue uma carta ou passe. Em 2/5 você sofre 2 e causa 5.</p>
 <p>${image('type1')}<b>2. Defesa</b> · Quem recebeu o ataque pode bloquear ou passar. Sem ataque, pule a defesa.</p>
 <p>${image('type2')}<b>3. Magia</b> · O jogador ativo pode usar magia mesmo sem atacar ou se o rival não puder defender. O mostrador indica custo em vida e dano total previsto. Ele soma os turnos de dano contínuo. Zero à direita indica uma magia sem dano fixo. Confira as penalidades no texto.</p>
 <p><b>25 segundos por decisão.</b> O relógio recomeça em cada fase. Sem carta válida ou com o tempo esgotado, você passa.</p>
 <p>O dano direto combinado é limitado a 9 antes do bloqueio. Ataques de 9 custam 7 e impedem magia no mesmo turno. Você precisa ter mais vida que o custo total.</p>
 <p>Até três lendárias, uma por tipo. A partir do turno 9, a defesa lendária bloqueia 8. No turno 11, a magia lendária fica disponível se você passar o ataque. No turno 13, o ataque lendário custa 8 e causa 12, sem magia.</p>
 <p>Defesas comuns costumam bloquear 3 ou 4. Bloquear 5 exige um custo. A proteção inicial aparece separadamente. As marcas no símbolo de vida mostram o desgaste e diminuem com a cura.</p>
 <p>O resultado permanece por 3 segundos. Consulte o histórico para ver o motivo de uma passagem automática. Defesas com contra-ataque devolvem 1 ao bloquear. Magias cobram vida ou impedem magia no seu próximo turno.</p>
 <p>Quem joga em segundo recebe 2 de proteção no turno 1 e 1 no turno 3, após o bloqueio. Após quatro turnos inteiros sem cartas jogadas e sem dano contínuo pendente, ambos descartam a primeira carta.</p>
 <p>Desconte o bloqueio do dano direto. Com 6 de ataque e 5 bloqueados, o rival perde 1. Autodano ignora bloqueio. A cura vai até 40.</p>
 <p>Depois, invertem-se os papéis e as mãos são repostas até 5. Sem mana ou descarte voluntário. Observe os ícones de impedimento.</p>
 <p>Perde quem chega a zero ou precisa comprar sem cartas no deck. Se os dois caírem juntos ou não houver mais jogadas, há empate.</p></div>`)
}
function report(){
 popup('Relatar problema',`<p>Descreva o que aconteceu e inclua o nome da carta. O relato abre no GitHub para revisão antes de publicar. Evite dados pessoais.</p><textarea id="issue" placeholder="O que aconteceu?" maxlength="850"></textarea><button onclick="window.open('https://github.com/raskapuska/herois-e-vampiros/issues/new?title=Beta%202.3&body='+encodeURIComponent(clans[clan]+' · '+document.querySelector('#issue').value),'_blank','noopener')">Revisar no GitHub</button>`)
}
function recentGames(){
 let a=[];try{a=JSON.parse(localStorage.getItem(storageKey+'-recentes')||'[]')}catch{}
 popup('Partidas recentes','<small>Neste navegador</small>'+ (a.map(x=>'<p>'+esc(x)+'</p>').join('')||'<p>Conclua um duelo para ver o resultado aqui.</p>'))
}
function present(first){
 changeTheme22(-1)
 stop();sound=!muted;mix();soundtrack();g.active=first;g.total=[[0,0,0],[0,0,0]]
 const pair=[profile?.name||'Você',net?.other||'Computador']
 popup('Duelo',`<div class="vs">${g.p.map((p,i)=>`<div>${image(face233(p.c,i?!!net?.alt:!!profile?.alt))}<b>${role233(p.c,i?!!net?.alt:!!profile?.alt)}</b><br>${esc(pair[i])}</div>`).join('<b>×</b>')}</div><p style="text-align:center">${first?esc(pair[1])+' começa':'Você começa'} · 40 × 40</p>`)
 if(net)net.intro=true;timer=setTimeout(()=>{modal.close();if(net)net.intro=false;step()},2600)
}
function tally(){
 if(!g.total)return
 const a=g.active,b=1-a
 g.total[a][0]+=g.last.hurt;g.total[b][1]+=g.last.stopped-g.last.shield
 g.played.forEach((k,i)=>{if(k)g.total[i===1?b:a][2]++})
}
function again(){if(net)rematch();else begin()}
function outcome(){
 if(testing){popup(g.end,'<button onclick="leaveTest()">Voltar ao editor</button>');return}
 if(!g.logged){
 g.logged=true
 if(!g.interrupted)recordGame(g.quit?'quit':'')
 try{let list=JSON.parse(localStorage.getItem(storageKey+'-recentes')||'[]');list.unshift(new Date().toLocaleString('pt-BR')+' · '+(net?'Online':'Treino')+' · '+clans[clan]+' × '+clans[rival]+' · '+(g.quit?'Desistência':g.end));localStorage.setItem(storageKey+'-recentes',JSON.stringify(list.slice(0,20)))}catch{}
 }
 modal.close()
 let t=g.total||[[0,0,0],[0,0,0]]
 popup(esc(g.end),`<p>${esc(g.reason||'')} · Turno ${g.turn}</p><div class="totals"><span></span><b>Você</b><b>Rival</b>${['Vida final','Dano direto causado','Bloqueado','Cartas jogadas','Dano direto recebido'].map((n,j)=>'<span>'+n+'</span>'+g.p.map((p,i)=>'<b>'+(j===4?t[1-i][0]:j?t[i][j-1]:Math.max(0,p.hp))+'</b>').join('')).join('')}</div><p id="vote">${net?.vote?'O adversário pediu revanche.':''}</p>${g.interrupted?'':'<button class="primary" onclick="again()">Revanche</button>'} <button onclick="lobby()">Voltar ao menu</button>`)
}
function deckOK(c,ids){
 return valid21(c,ids)
}
function disconnect(){
 let n=net;net=null
 if(!n)return
 clearInterval(n.retry);clearInterval(n.pulse);clearTimeout(n.limit)
 n.conn?.close();n.pc?.close();n.mq?.end(true);clearInterval(n.knock);clearInterval(n.matchInterval)
}
function relayJoin(){rooms(false)}
function rooms(auto=false){
 if(devBuild)return
 if(!deckOK(clan,decks[clan]))return builder()
 disconnect()
 popup(auto?'Jogar online':'Desafiar amigo',`<div id="rooms"><p>${auto?'Procure um jogador disponível. O primeiro par conectado joga junto.':'Crie uma sala ou cole o código recebido. Compartilhe o link somente com seu amigo.'}</p>
 <p class="note">${auto?'Busca casual em serviço público de teste. Seu apelido e deck são enviados ao oponente. Evite dados pessoais.':'O convite usa um serviço público de teste com mensagens cifradas. Evite dados pessoais.'} O anfitrião conduz a partida. Mantenham as abas abertas. Sem ranking.</p>
 ${auto?'<button class="primary" onclick="matchmake()">Buscar partida</button>':`<button class="primary" onclick="relay(true)">Criar sala</button><input id="code" aria-label="Código da sala" placeholder="Código ou link da sala" value="${/^[A-F0-9]{32}$/.test(invite)?invite:''}"><button onclick="relay(false)">Entrar na sala</button><details><summary>Convite manual sem servidor de salas</summary><p>Se o código não funcionar, troquem duas mensagens privadas. O convite e a resposta contêm dados de conexão.</p><button onclick="manual(true)">Gerar convite manual</button><textarea id="offer" placeholder="Ou cole um convite manual"></textarea><button onclick="manual(false)">Gerar resposta</button></details>`}</div>`)
}
document.querySelector('#modal').addEventListener('cancel',e=>{if(net&&!g){disconnect()}else if(net&&g?.end){e.preventDefault();lobby()}})
document.addEventListener('click',e=>{if(e.target.closest('[aria-label="Fechar"]')&&net){if(!g)disconnect();else if(g.end)lobby()}})
function box(html){if($('#rooms'))$('#rooms').innerHTML=html+'<p><button onclick="lobby()">Cancelar</button></p>'}
function fail(msg){
 if(!net)return
 if(g){
  stop();disconnect()
  if(!g.end){g.interrupted=true;g.end='Conexão perdida';g.reason=msg}
  modal.close();popup(esc(g.end),'<p>'+esc(msg)+'</p><button onclick="lobby()">Voltar ao menu</button>')
 }else{
 disconnect();box('<p role="alert">'+esc(msg)+'</p><button onclick="rooms()">Tentar outro convite</button>')
 }
}
function newNet(host){
 disconnect()
 return net={host,other:'Rival',unread:0,seq:0,seen:Date.now(),vote:false,asked:false}
}
async function copyField(id,b){
 let f=document.getElementById(id);f.select()
 try{await navigator.clipboard.writeText(f.value);b.textContent='Copiado'}catch{b.textContent='Use Ctrl+C para copiar'}
}
async function manual(host){
 const offer=$('#offer')?.value.trim(),n=newNet(host)
 try{
 n.limit=setTimeout(()=>{if(net===n&&!n.ready)fail('O convite expirou. Tente outro código.')},180000);const pc=n.pc=new RTCPeerConnection({iceServers:[{urls:'stun:stun.l.google.com:19302'}]})
 box('<p>Preparando conexão direta…</p>')
 function bind(ch){
 if(net!==n||n.conn)return ch.close()
 n.conn=ch;ch.onopen=()=>ready(n)
 ch.onmessage=e=>{if(net===n&&typeof e.data==='string'&&e.data.length<16000)try{receive(JSON.parse(e.data))}catch{}}
 ch.onclose=()=>{if(net===n)fail('A conexão foi encerrada.')}
 }
 pc.onconnectionstatechange=()=>{if(net===n&&pc.connectionState==='failed')fail('A rede bloqueou a conexão direta. Tente outra rede.')}
 if(host)bind(pc.createDataChannel('arena'))
 else{pc.ondatachannel=e=>bind(e.channel);await pc.setRemoteDescription({type:'offer',sdp:atob(offer)})}
 await pc.setLocalDescription(host?await pc.createOffer():await pc.createAnswer())
 if(pc.iceGatheringState!=='complete')await new Promise(done=>{pc.onicegatheringstatechange=()=>{if(pc.iceGatheringState==='complete')done()};setTimeout(done,3900)})
 if(net!==n||n.ready)return
 box('<p>Envie '+(host?'este convite':'esta resposta')+' por mensagem privada.</p><textarea id="share" readonly>'+btoa(pc.localDescription.sdp)+'</textarea><button onclick="copyField(\'share\',this)">Copiar</button>'+(host?'<textarea id="answer" placeholder="Cole a resposta aqui"></textarea><button onclick="acceptAnswer()">Conectar</button>':'<p>Aguardando o anfitrião…</p>'))
 }catch{if(net===n)fail('Convite inválido ou navegador incompatível.')}
}
async function acceptAnswer(){
 try{await net.pc.setRemoteDescription({type:'answer',sdp:atob($('#answer').value.trim())});if(!net.ready)box('<p>Conectando…</p>')}catch{fail('Resposta inválida. Gere um novo convite.')}
}
function send(m){
 if(!net?.ready)return
 try{net.conn.send(net.pc?JSON.stringify(m):m)}catch{fail('A conexão foi interrompida.')}
}
const decision23=25000,result23=3000
function signal23(){
 if(!net)return
 const el=$('#signal')
 if(!el)return
 const lag=Date.now()-net.seen,slow=lag>8000||net.rtt>850
 el.textContent=net.pending?'Enviando…':net.waitReady?'Sincronizando…':slow?'● Instável':net.rtt!=null?'● '+net.rtt+' ms':'● Online'
 el.style.color=slow?'#ffbd76':'#a1de9e'
}
function retry23(n){
 if(net!==n||!n.ready||!g)return
 if(n.pending)send(n.pending)
 if(n.host&&n.outbox?.size)send(n.outbox.values().next().value)
 if(!n.host&&!g.end&&!n.intro&&g.phase<3&&!n.pending)send({t:'phase',seq:n.seq})
 signal23()
}
function sync23(m,n){
 if(m.t==='ping'){send({t:'pong',at:m.at});return true}
 if(m.t==='pong'){if(Number.isFinite(m.at))n.rtt=Math.max(0,Math.round(performance.now()-m.at));signal23();return true}
 if(!g||!Number.isSafeInteger(m.seq))return false
 if(m.t==='seen'){
  if(n.host)n.outbox?.delete(m.seq)
  return true
 }
 if(m.t==='phase'){
  if(n.host&&m.seq===n.seq){
   n.peerPhase=m.seq
   if(n.waitReady){n.waitReady=false;deadline=performance.now()+decision23;paintClock();signal23()}
  }
  return true
 }
 if(m.t==='move'&&!n.host){
  if(m.seq<n.seq){send({t:'seen',seq:m.seq});return true}
  if(m.seq>n.seq||n.intro||g.phase===4){
   if(m.seq-n.seq<32)n.inbox.set(m.seq,m)
   return true
  }
 }
 if(m.t==='pick'&&n.host){
  if(m.seq<n.seq){const old=n.outbox.get(m.seq);if(old)send(old);return true}
  if(m.seq===n.seq&&(n.intro||g.phase===4)){n.inbox.set(m.seq,m);return true}
 }
 return false
}

function ready(n){
 if(net!==n)return
 clearTimeout(n.limit);n.ready=true;n.seen=Date.now()
 n.pulse=setInterval(()=>{
 if(net!==n)return
 let lag=Date.now()-n.seen
 if(lag>35000)return fail('Sem resposta há 35 segundos.')
 send({t:'ping',at:performance.now()})
 },3000)
 n.retry=setInterval(()=>retry23(n),1250)
 send({t:'hello',version:233,alt:profile?.alt===true,c:clan,name:profile?.name||'Visitante',ids:decks[clan]})
}
function startOnline(){
 let n=net
 const first=roll(2)
 const pair=[player(clan,decks[clan].map(i=>cards[i])),player(rival,n.ids.map(i=>cards[i]))]
 const order=pair.map(p=>p.deck.map(k=>k.id))
 send({t:'start',first:1-first,order:order.reverse()})
 launch(pair,first)
}
function launch(pair,first){
 net.inbox=new Map();net.outbox=new Map();net.pending=null;net.peerPhase=-1;net.waitReady=false
 net.vote=net.asked=false;net.unread=0;net.seq++;messages=[];chatText='';modal.close()
 g=duel(...pair,config);present(first)
}
function receive(m){
 const n=net
 if(!n||!m||typeof m!=='object')return
 n.seen=Date.now()
 if(sync23(m,n))return
 if(m.t==='hello'&&!g&&!n.ids){
  if(m.version!==233||!deckOK(m.c,m.ids))return fail('Deck ou versão incompatível. Atualizem a página.')
  n.alt=m.alt===true;n.other=String(m.name).slice(0,32);n.ids=m.ids;rival=m.c
  invite='';if(location.hash)history.replaceState(null,'',location.href.split('#')[0])
  if(n.host)startOnline()
  return
 }
 if(m.t==='start'&&!n.host&&n.ids&&(!g||g.end&&n.asked)){
 let order=m.order
 if(![0,1].includes(m.first)||!Array.isArray(order)||order.length!==2||![clan,rival].every((c,i)=>deckOK(c,order[i])&&order[i].every(id=>(i?n.ids:decks[clan]).includes(id))))return fail('Deck recebido inválido.')
 launch(order.map((a,i)=>({...player(i?rival:clan,[]),deck:a.map(id=>cards[id])})),m.first)
 return
 }
 if(!g)return
 if(m.t==='chat'&&!g.end&&typeof m.text==='string'){messages.push([n.other,m.text.slice(0,200)]);messages=messages.slice(-70);n.unread++;if($('.conversation'))onlineChat();else{let b=$('.chat button[onclick="showChat()"]');if(b)b.textContent='Chat ('+n.unread+')'}return}
 if(m.t==='again'&&g.end){n.vote=true;if($('#vote'))$('#vote').textContent='O adversário pediu revanche.';if(n.asked&&n.host)startOnline();return}
 if(g.end)return
 if(m.t==='quit'){stop();g.end='Vitória';g.reason='Oponente desistiu';outcome();return}
 if(m.seq!==n.seq)return

 if(g.phase>2)return
 if(m.t==='pick'&&n.host&&actor(g)===1&&deadline)commitMove(m.id)
 if(m.t==='move'&&!n.host)applyMove(m.id,m.late)
}
function localMove(k){
 if(!g||g.end||!deadline||actor(g)!==0||g.phase>2||k&&!legal(g).includes(k))return
 if(performance.now()>=deadline)return
 if(net.host)commitMove(k?.id??null)
 else{net.pending={t:'pick',id:k?.id??null,seq:net.seq};send(net.pending);deadline=0;signal23();document.querySelectorAll('aside button').forEach(b=>b.disabled=true)}
}
function commitMove(id){
 if(!net?.host||!g||g.end||g.phase>2)return
 const late=!!deadline&&performance.now()>=deadline
 if(late)id=null
 if(id!==null&&!legal(g).some(k=>k.id===id))return
 const packet={t:'move',id,seq:net.seq,late}
 net.outbox.set(net.seq,packet);send(packet)
 if(net)applyMove(id,late)
}
function applyMove(id,late){
 let k=id===null?null:legal(g).find(x=>x.id===id)
 if((id!==null&&!k)||!play(g,k,late?'Tempo esgotado':null))return fail('Partida fora de sincronia.')
 if(!net.host){
  net.pending=null
  send({t:'seen',seq:net.seq})
  if(!net)return
 }
 net.waitReady=false
 net.seq++;stop();onlinePhase()
}
function onlinePhase(){
 stop()
 prepareDecision233(g)
 if(g.phase===3){resolve(g);tally()}
 const list=legal(g)
 selected=(actor(g)===0&&list[0])||g.played.filter(Boolean).at(-1)||g.p[0].hand[0]
 if(g.phase===4&&g.reveal.length&&g.active===0)g.log.push('Mão revelada · '+g.reveal.map(k=>k.n).join(', '))
 for(let j=g.translated||0;j<g.log.length;j++)g.log[j]=g.log[j].replaceAll('CPU','Rival')
 g.translated=g.log.length
 if(!net.host&&!g.end&&g.phase<3)send({t:'phase',seq:net.seq})
 if(!net)return
 net.waitReady=!!(list.length&&net.host&&actor(g)===1&&net.peerPhase!==net.seq)
 net.syncUntil=performance.now()+8000
 if(list.length){deadline=performance.now()+decision23;lastBeep=0}
 render();showChanges();g.initial=null
 if(!$('#signal'))$('.clock').insertAdjacentHTML('beforeend','<small id="signal">● Online</small>')
 signal23()
 if(g.end){recordGame();timer=setTimeout(outcome,result23);return}
 if(g.phase===4){timer=setTimeout(()=>{g.initial=g.p.map(p=>p.hp);advance(g);onlinePhase()},result23);return}
 const next=net.inbox.get(net.seq)
 if(next){
  const seq=net.seq;net.inbox.delete(seq);receive(next)
  if(!net||net.seq!==seq)return
 }
 if(!list.length){if(net.host)autoPass233();return}
 const epoch=decisionEpoch
 tickId=setInterval(()=>{if(epoch!==decisionEpoch)return;if(net?.waitReady){
  if(performance.now()>=net.syncUntil){net.waitReady=false;deadline=performance.now()+decision23;signal23()}
  return
 }if(net?.host&&performance.now()>=deadline)commitMove(null);else paintClock()},100)
}
function rematch(){
 if(!net||!g.end||net.asked)return
 net.asked=true;send({t:'again'});if($('#vote'))$('#vote').textContent='Aguardando o adversário…'
 if(net.host&&net.vote)startOnline()
}
function askExit(){
 if(g.end)return lobby()
 popup('Desistir do duelo?','<p>Seu adversário vence a partida.</p><button onclick="surrender()">Desistir</button> <button onclick="modal.close()">Continuar</button>')
}
function surrender(){if(!g||g.end)return;stop();send({t:'quit'});g.end='Derrota';g.quit=true;g.reason='Você desistiu';outcome()}
function sendText(text){if(!net||g.end)return;
 text=text.slice(0,200);send({t:'chat',text});messages.push(['Você',text]);messages=messages.slice(-70);chatText='';$('#msg').value='';onlineChat()
}
function onlineChat(){
 net.unread=0
 let b=$('.chat button[onclick="showChat()"]');if(b)b.textContent='Chat'
 popup('Chat da sala','<small>O relógio continua correndo</small><div class="conversation">'+(messages.map(([a,b])=>'<p><b>'+esc(a)+'</b><br>'+esc(b)+'</p>').join('')||'<p>Escreva na barra inferior.</p>')+'</div><button onclick="modal.close();document.querySelector(\'#msg\').focus()">Voltar à mesa</button>')
 $('.conversation').scrollTop=$('.conversation').scrollHeight
}
async function relay(host,matchCode){
 let code=matchCode||(host?crypto.randomUUID().replaceAll('-','').toUpperCase():$('#code').value.trim().split('#').pop().toUpperCase())
 if(!/^[A-F0-9]{32}$/.test(code)){$('#code').value='';$('#code').placeholder='Cole o link ou o código completo';return}
 const n=newNet(host),enc=new TextEncoder(),dec=new TextDecoder(),me=crypto.randomUUID()
 box('<p>Abrindo sala privada…</p>')
 try{
 let key=await crypto.subtle.importKey('raw',Uint8Array.from(code.match(/../g),h=>parseInt(h,16)),'AES-GCM',false,['encrypt','decrypt'])
 const digest=await crypto.subtle.digest('SHA-256',enc.encode(code))
 const topic='hvbeta/v1/'+Array.from(new Uint8Array(digest),v=>v.toString(16).padStart(2,'0')).join('')
 let inbound=Promise.resolve(),outbound=Promise.resolve(),counter=0,last=0,friend=null
 if(net!==n)return
 const client=n.mq=mqtt.connect('wss://broker.emqx.io:8084/mqtt',{reconnectPeriod:0,connectTimeout:9500,keepalive:18,clientId:'hv'+me.slice(0,17)})
 function post(body){
 const pack=enc.encode(JSON.stringify({from:me,to:friend,num:++counter,body}))
 outbound=outbound.then(async()=>{
 const iv=crypto.getRandomValues(new Uint8Array(12)),cipher=await crypto.subtle.encrypt({name:'AES-GCM',iv},key,pack)
 if(net===n)client.publish(topic,new Uint8Array([...iv,...new Uint8Array(cipher)]),{qos:1,retain:false})
 }).catch(()=>{if(net===n)fail('Falha ao enviar. Crie outra sala.')})
 }
 n.conn={send:post,close:()=>{}}
 n.limit=setTimeout(()=>{if(net===n&&!n.ready)fail('A sala expirou ou está indisponível.')},host&&!matchCode?300000:24000)
 client.on('connect',()=>client.subscribe(topic,{qos:1},(err,grants)=>{
 if(net!==n)return
 if(err||!grants?.length||grants[0].qos>2)return fail('Falha ao abrir a sala.')
 if(host&&matchCode)box('<p>Jogador encontrado. Preparando o duelo…</p>')
 else if(host)box('<small>Sala privada · 5 minutos</small><input id="url" aria-label="Link de convite" readonly value="'+esc(location.href.split('#')[0]+'#'+code)+'"><button onclick="copyField(\'url\',this)">Copiar link</button><input id="key" aria-label="Código de convite" readonly value="'+code+'"><button onclick="copyField(\'key\',this)">Copiar código</button><p>Aguardando seu amigo…</p>')
 else{post({t:'knock'});n.knock=setInterval(()=>post({t:'knock'}),2400)}
 }))
 client.on('message',(name,bytes)=>{
 if(name!==topic||bytes.length>5500||bytes.length<30||net!==n)return
 inbound=inbound.then(async()=>{
 let r=JSON.parse(dec.decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:bytes.subarray(0,12)},key,bytes.subarray(12))))
 if(net!==n||r.from===me||r.to&&r.to!==me||friend&&r.from!==friend||!Number.isSafeInteger(r.num)||r.num<=last)return
 if(!friend){
 if(host&&r.body.t==='knock'){friend=r.from;last=r.num;post({t:'accepted'});return}
 if(!host&&r.body.t==='accepted'){friend=r.from;last=r.num;clearInterval(n.knock);post({t:'ack'});ready(n);return}
 return
 }
 last=r.num
 if(!n.ready&&host&&r.body.t==='ack'){ready(n);return}
 if(n.ready)receive(r.body)
 }).catch(()=>{})
 })
 const lost=()=>{if(net===n)fail('Serviço de salas indisponível. Tente o convite manual ou outra rede.')}
 client.on('close',lost);client.on('error',lost)
 }catch{if(net===n)fail('Falha ao iniciar a sala. Use o convite manual.')}
}
// A fila só anuncia identificadores temporários e chaves públicas.
// O segredo do duelo não passa pelo canal de descoberta.
async function matchmake(){
 const n=newNet(false),id=crypto.randomUUID(),topic='hvbeta/queue/233',algo={name:'ECDH',namedCurve:'P-256'}
 box('<p>Buscando adversário…</p>')
 try{
 const keys=await crypto.subtle.generateKey(algo,true,['deriveBits'])
 const pub=await crypto.subtle.exportKey('jwk',keys.publicKey)
 if(net!==n)return
 const q=n.mq=mqtt.connect('wss://broker.emqx.io:8084/mqtt',{reconnectPeriod:0,connectTimeout:9500,clientId:'hvq'+id.slice(0,17)})
 const error=()=>{if(net===n)fail('Não encontramos uma partida. Tente novamente ou desafie um amigo.')}
 q.on('error',error);q.on('close',error)
 n.limit=setTimeout(error,90000)
 let pair=null,since=0,joining=false
 const announce=(kind,to)=>q.publish(topic,JSON.stringify({kind,id,pub,to}),{qos:1})
 q.on('connect',()=>q.subscribe(topic,{qos:1},err=>{
 if(err)return error()
 if(net!==n)return
 announce('wait')
 n.matchInterval=setInterval(()=>{if(Date.now()-since>7000)pair=null;if(!pair)announce('wait')},1800)
 }))
 async function enter(r){
 joining=true
 try{
 const other=await crypto.subtle.importKey('jwk',r.pub,algo,false,[])
 const secret=await crypto.subtle.deriveBits({name:'ECDH',public:other},keys.privateKey,256)
 const code=Array.from(new Uint8Array(secret).slice(0,16),v=>v.toString(16).padStart(2,'0')).join('').toUpperCase()
 if(net!==n)return
 if(id<r.id){announce('go',r.id);setTimeout(()=>{if(net===n)relay(true,code)},350)}
 else relay(false,code)
 }catch{error()}
 }
 q.on('message',(_,bytes)=>{
 if(net!==n||joining||bytes.length>900)return
 try{
 const r=JSON.parse(bytes.toString())
 if(typeof r.id!=='string'||r.id===id||r.id.length!==36||r.to&&r.to!==id||pair&&pair!==r.id)return
 if(r.kind==='wait'&&!pair&&id<r.id){pair=r.id;since=Date.now();announce('offer',pair)}
 else if(r.kind==='offer'&&id>r.id&&r.to===id){pair=r.id;since=Date.now();announce('ok',pair)}
 else if(r.id===pair&&r.to===id&&((r.kind==='ok'&&id<r.id)||(r.kind==='go'&&id>r.id)))enter(r)
 }catch{}
 })
 }catch{if(net===n)fail('Busca indisponível. Use um convite privado.')}
}

const app=document.querySelector('#app'),modal=document.querySelector('#modal')
document.documentElement.style.setProperty('--felt','url('+art.mesa+')')
let clan=0,rival=1,config={size:5,skip:false},g=null,selected,tab=0,query='',timer,only=false
const pool=c=>cards.filter(k=>k.c===c&&!k.pending)
function preset(c){return fixedDecks[c].slice()}
let decks=clans.map((_,i)=>{try{let a=JSON.parse(localStorage.getItem('hv-1-'+i));if(Array.isArray(a))return migrate21(i,a)}catch{}return preset(i)})
function save(){if(profile){profile.deck=decks[clan].slice();storeProfiles()}if(storageKey==='hv-personagens-v1')try{
 const old=localStorage.getItem('hv-1-'+clan)
 if(old&&!localStorage.getItem('hv-before21-'+clan))localStorage.setItem('hv-before21-'+clan,old)
 savedDecks[clan]=decks[clan].slice()
 localStorage.setItem('hv-1-'+clan,JSON.stringify(decks[clan]))}catch{}}
const image=(key,cls='')=>'<img alt="" class="'+cls+'" src="'+art[key]+'">'
function lobby(){if(testing)return leaveTest()
 stop();disconnect();g=null;modal.close();menu()
}
function popup(title,body){modal.innerHTML='<nav><h2>'+title+'</h2><button aria-label="Fechar" onclick="modal.close()">×</button></nav>'+body;modal.showModal()}
function card(k,action='',cls=''){
 let s=stats(k),tag=action?'button':'div'
 const damage=s.power+(s.dot||0)*(s.ticks||0)
 const label=s.cost+'/'+(k.t===1?s.block:k.t===2?damage:s.power)
 const hint=k.t===2?' • Custo em vida '+s.cost+' • Dano total previsto '+damage+(s.dot?' (inclui dano contínuo)':''):''
 return `<${tag} ${action} class="card ${s.rare?"legend21":""} t${k.t} ${cls}" style="--portrait:url(${art['portrait'+k.c]})" title="${k.n}${hint} • ${k.d}"><header class="${k.n.length>25?'longest':k.n.length>17?'long':''}">${k.n}<span>${k.pending?'':label}</span></header><figure>${art[k.id]?image(k.id):image('type'+k.t,'glyph')}</figure><div class="desc ${k.d.length>115?'tiny':k.d.length>87?'compact':''}">${k.d.replace(/\d+(?: pontos de (?:sangue|magia|fé|caça|dano)| de bloqueio| de dano| cartas?)?/gi,'<strong>$&</strong>')}</div><footer>◆ &nbsp; ${s.rare?'Lendária · '+types[k.t]:types[k.t]} &nbsp; ◆</footer></${tag}>`
}
const $=s=>document.querySelector(s)
let page=0,draft=[],focusCol=0
const fold=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
function toggleMotion22(){
 motionHV=!motionHV
 putHV('hv-motion',motionHV?'yes':'no')
 const v=$('.ambience22 video'),button=$('#motion22')
 if(!v||!button)return
 if(motionHV){if(!v.getAttribute('src'))v.src=v.dataset.movie;v.play().catch(()=>{})}else v.pause()
 button.setAttribute('aria-pressed',String(motionHV))
 button.title=motionHV?'Pausar cenário':'Animar cenário'
 button.setAttribute('aria-label',button.title)
}
function builder(){
 const [name,title]=themes22[clan]
 const base='deck-'+name
 draft=decks[clan].slice();tab=page=0;only=false;query=''
 app.innerHTML=`<div class="room22 ${name}">
 <div class="ambience22" aria-hidden="true" style="background-image:url(${base}.jpg)"><video muted playsinline loop poster="${base}.jpg" data-movie="${base}.mp4"></video></div>
 <section class="book deck22"><nav class="head22"><div class="row">${image(face233(clan),'mini')}<div><small>Heróis e Vampiros</small><h2>Deck ${(clan===2)!==!!alt233(clan)?'da':'do'} ${role233(clan)}</h2></div></div>
 <div class="music22"><div class="track22">${title}</div>
 <div class="control22"><button class="sound22" type="button" id="song" onclick="soundHV()"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9h4l5-5v16l-5-5H3Z" fill="currentColor"/><path class="waves22" d="M15 8q4 4 0 8m3-11q7 7 0 14"/><path class="off22" d="m16 9 6 6m0-6-6 6"/></svg><span>Som</span></button>
 <input type="range" title="Volume da trilha" aria-label="Volume da trilha" min="0" max="1" step=".01" value="${volume}" oninput="volume=+this.value;muted=volume===0;mix();soundtrack()">
 <button id="motion22" type="button" aria-pressed="${motionHV}" aria-label="${motionHV?'Pausar cenário':'Animar cenário'}" title="${motionHV?'Pausar cenário':'Animar cenário'}" onclick="toggleMotion22()"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="pause22" d="M8 5v14M16 5v14"/><path class="play22" d="M6 4v16l13-8Z" fill="currentColor"/></svg></button></div></div>
 <div class="count"><small>Cartas selecionadas</small><b id="total"></b></div></nav>
 <div class="tools"><div class="categories">${types.map((t,i)=>`<button id="cat${i}" onclick="tab=${i};page=0;fill()">${image('type'+i)}${t} <b></b></button>`).join('')}</div>
 <input type="search" placeholder="Carta ou lendária" aria-label="Buscar carta" oninput="query=this.value;page=0;fill()"><label><input type="checkbox" onchange="only=this.checked;page=0;fill()">No deck</label></div>
 <div class="row note"><span id="hint" role="status"></span><span class="push" id="range"></span></div>
 <div class="stacks"></div>
 <nav class="pages"><button id="prev" onclick="page--;fill()">‹ Anterior</button><b id="pg"></b><button id="after" onclick="page++;fill()">Próxima ›</button></nav>
 <nav class="foot"><button onclick="lobby()">Cancelar</button><button onclick="draft=[];only=false;document.querySelector('.tools input[type=checkbox]').checked=false;page=0;fill()">Desmarcar todas</button><button onclick="draft=preset(clan);page=0;fill()">Restaurar padrão</button><button class="primary push" id="ok" onclick="confirmDeck()">Confirmar deck</button></nav></section></div>`
 fill()
 changeTheme22(clan)
 const v=$('.ambience22 video')
 v.muted=true
 if(motionHV){v.src=v.dataset.movie;v.play().catch(()=>{})}
 mix();soundtrack()
}
function confirmDeck(){if(!valid21(clan,draft))return;decks[clan]=draft.slice();save();lobby()}
function updateCount(){
 let n=draft.length
 const ok=valid21(clan,draft),counts=count21(draft)
 $('#total').textContent=n+' / 35';$('#ok').disabled=!ok
 $('#hint').textContent=(ok?'Deck completo':(35-n)+' para completar')+' · Composição livre · Sugestão de '+types[tab].toLowerCase()+' '+suggested233[tab].join('–')
 types.forEach((t,i)=>{let b=$('#cat'+i);b.classList.toggle('on',i===tab);b.querySelector('b').textContent=counts[i]})
}
function toggle(id){
 if(cards[id].pending&&!draft.includes(id))return
 if(draft.includes(id))draft.splice(draft.indexOf(id),1)
 else if(draft.length<35)draft.push(id)
 else{$('#hint').textContent='Limite de 35 cartas. Desmarque uma para trocar.';return}
 if(only)return fill()
 let b=$('#pick'+id);b.classList.toggle('chosen',draft.includes(id));b.setAttribute('aria-pressed',draft.includes(id));updateCount()
}
function expand(b){b.parentElement.querySelector('.open')?.classList.remove('open');b.classList.add('open')}
function fill(){
 updateCount()
 let list=cards.filter(k=>k.c===clan&&k.t===tab&&(!only||draft.includes(k.id))&&fold(k.n+' '+(k.formerName||'')+(k.spec.rare?' lendária':'')).includes(fold(query)))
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
let tickId,deadline,lastBeep=0,audio,sound=!muted
let decisionEpoch=0
function stop(){decisionEpoch++;clearTimeout(timer);clearInterval(tickId);deadline=0}
function begin(){
 if(!testing&&!valid21(clan,decks[clan]))return builder()
 stop();modal.close();if(!testing)rival=roll(4);soundtrack()
 try{audio??=new AudioContext();audio.resume()}catch{}
 g=testing?duel(...testPlayers(),config):duel(player(clan,decks[clan].map(i=>cards[i])),player(rival,preset(rival).map(i=>cards[i])),config)
 if(testing&&cards[labId].t===1){g.active=1;g.blocked=[false,false,false]}
 messages=[];chatText='';if(testing)step();else present(roll(2))
}
function bar(i){
 const p=g.p[i],hp=Math.max(0,p.hp),mine=actor(g)===i&&g.phase<3,
 locks=[p.skip>0||p.freeze>0||(i===g.active&&g.blocked?.[0]&&g.phase<3),p.freeze>0||(g.active!==i&&g.blocked?.[1]&&g.phase<3)]
 return `<div class="bar ${mine?'lit':''}">${image(face233(p.c,i?!!net?.alt:!!profile?.alt),'face')}<div class="identity"><small>${i?esc(net?.other||'Computador'):esc(profile?.name||'Você')}</small><h3>${role233(p.c,i?!!net?.alt:!!profile?.alt)}</h3></div>
 <div class="orbs">${types.map((t,j)=>`<div class="orb ${mine&&j===g.phase?'lit':''}" style="--fire:${['#ff3615','#3998ff','#c25eff'][j]}">${image('type'+j)}<span>${t}</span></div>`).join('')}</div>
 <div class="vitals" id="life${i}">${emblem(p.c,hp,i)}<span class="value">${hp}</span><small>Pontos de<br>${life[p.c]}</small><div class="deltas"></div></div>
 <div class="locks">${locks.map((active,j)=>`<div class="lock ${active?'prohibited':''}" aria-label="${['Ataque','Defesa'][j]} ${active?'proibido':'livre'}"><div>${image('type'+j)}</div><span>Proibido<br>${j?'defender':'atacar'}</span></div>`).join('')}</div></div>`
}
function leave(){if(net)return askExit();if(testing)return leaveTest();popup('Sair do duelo?','<p>Seu deck será mantido. A desistência fica registrada separadamente.</p><button onclick="if(!g.end)recordGame(1);lobby()">Sair da partida</button> <button onclick="modal.close()">Continuar</button>')}
function historyLog(){popup('Histórico',g.log.slice().reverse().map(t=>'<p>'+esc(t)+'</p>').join('')||'A partida começou.')}
function pile(p){return `<div class="pile" title="Cartas restantes" style="--back:url(${art['back'+p.c]})"><b>${p.deck.length}</b></div>`}
function selectCard(id){
 if(net?.pending)return
 if(g.paintKeys)g.paintKeys[1]=null
 selected=cards[id]
 const preview=$('aside .card')
 if(preview)preview.outerHTML=card(selected)
 document.querySelectorAll('.mine .card').forEach((b,i)=>b.classList.toggle('on',g.p[0].hand[i]===selected))
 const playBtn=$('aside button.primary')
 if(playBtn&&!g.end)playBtn.disabled=actor(g)!==0||!legal(g).includes(selected)
}
const glass='<svg viewBox="0 0 36 46" width="30" height="38" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M4 3h28M4 43h28M7 4c0 15 9 14 9 19S7 29 7 42M29 4c0 15-9 14-9 19s9 6 9 19M5 7v32M31 7v32"/><path d="M12 12h12l-6 8zM11 39l7-7 7 7z" fill="currentColor" stroke="none"/><path d="M18 22v5"/></svg>'
function render(){
 const [p,q]=g.p,list=legal(g),you=actor(g)===0,done=g.phase===4,can=you&&list.length&&!g.end,ready=can&&list.includes(selected),r=calc(g)
 const typing=document.activeElement?.id==='msg',cursor=typing?document.activeElement.selectionStart:0
 let shown=selected||g.played.filter(Boolean).at(-1)
 const activity=g.p.flatMap((p,i)=>[p.curse?'Maldição':null,p.silence||i===g.active&&g.blocked?.[2]?'Magia impedida':null,p.dots.length?'Dano contínuo':null].filter(Boolean).map(s=>(i?(net?'Rival':'CPU'):'Você')+' · '+s)).join(' / ')
 const keys=[q.hand.length+'-'+q.deck.length,[p.deck.length,p.hand.map(k=>k.id),selected?.id,can&&list.map(k=>k.id)].join('|')]
 const drawEnemy=()=>`<div class="hand">${pile(q)}${q.hand.map(()=>image('back'+q.c,'back')).join('')}</div>`
 const drawMine=()=>`<div class="hand mine">${pile(p)}${p.hand.map(k=>card(k,'onclick="selectCard('+k.id+')"',(can&&list.includes(k)?'eligible ':'')+(k===selected?'on':''))).join('')}</div>`
 const middle=`<div class="middle"><div class="clock">${glass}<b id="seconds">—</b><div class="track"><i></i></div><small id="hold"></small></div>
 ${tableCards()}<div class="result" aria-live="polite">${summary()}</div></div>`,panel=`<aside><small class="cue">${g.end|| (done?'Resultado':(you?'Sua vez':net?'Adversário':'CPU')+' · '+types[g.phase])}</small>${shown?card(shown):'<p>Nenhuma carta</p>'}<div class="actions">${g.end?'<button class="primary" onclick="again()">Revanche</button><button onclick="lobby()">Voltar</button>':done?'<span>Resolvendo…</span>':can?`<button class="primary" onclick="if(decisionEpoch===${decisionEpoch})move(selected)" ${ready?'':'disabled'}>Jogar ${types[g.phase]}</button><button onclick="if(decisionEpoch===${decisionEpoch})move(null)">Passar</button>`:'<span class="reason23" role="status">'+(list.length?'Vez do adversário':you?esc(noAction23(g)):'Rival sem jogada')+'</span>'}</div></aside>`
 const board=app.querySelector?.('.arena')
 if(!board||g.screen!==board){
  app.innerHTML=`<section class="arena" data-clan="${clan}">${bar(1)}<div class="field"><div class="table">${drawEnemy()}${middle}${drawMine()}</div>${panel}</div>${bar(0)}
 <form class="chat" onsubmit="submitChat(event)"><button type="button" onclick="leave()">${testing?'Voltar ao editor':'Sair'}</button><button type="button" onclick="rules()">Regras</button><button type="button" onclick="historyLog()">Histórico</button><button type="button" aria-label="Som e música" aria-pressed="${sound}" onclick="sound=!sound;muted=!sound;mix();soundtrack();this.textContent=sound?'Som ligado':'Sem som';this.setAttribute('aria-pressed',sound)">${sound?'Som ligado':'Sem som'}</button><button type="button" onclick="showChat()">${net?'Chat'+(net.unread?' ('+net.unread+')':''):'Chat local'}</button><label><input id="msg" autocomplete="off" aria-label="Mensagem" maxlength="200" oninput="chatText=this.value" value="${esc(chatText)}" placeholder="${net?'Mensagem ao adversário':'Mensagem para o computador · respostas automáticas'}"></label><button type="submit">Enviar</button></form></section>`
  g.screen=app.querySelector?.('.arena')
 }else{
  const bars=board.querySelectorAll('.bar')
  bars[0].outerHTML=bar(1);bars[1].outerHTML=bar(0)
  if(keys[0]!==g.paintKeys[0])board.querySelector('.hand').outerHTML=drawEnemy()
  if(keys[1]!==g.paintKeys[1])board.querySelector('.mine').outerHTML=drawMine()
  board.querySelector('.middle').outerHTML=middle
  board.querySelector('aside').outerHTML=panel
  const chat=board.querySelector('button[onclick="showChat()"]')
  if(net&&chat)chat.textContent=net.unread?'Chat ('+net.unread+')':'Chat'
 }
 g.paintKeys=keys
 if(typing){$('#msg').focus({preventScroll:true});$('#msg').setSelectionRange(cursor,cursor)}
 if(activity)$('.cue').title=activity
 if(g.lastPass23&&performance.now()-g.lastPass23.at<3200){
  const hold=$('.clock')
  hold.insertAdjacentHTML('beforeend','<small class="pass23" role="status">'+esc(g.lastPass23.reason)+'</small>')
  const note=$('.pass23')
  setTimeout(()=>note?.remove?.(),Math.max(0,3200-performance.now()+g.lastPass23.at))
 }
 paintClock()
}
function autoPass233(){
 const epoch=decisionEpoch,match=g,turn=g.turn,phase=g.phase
 timer=setTimeout(()=>{
  if(epoch!==decisionEpoch||match!==g||turn!==g.turn||phase!==g.phase||g.end||legal(g).length)return
  if(net){if(net.host)commitMove(null)}
  else if(play(g,null))step()
 },g.p[g.active].hand.some(k=>k.t===2)?3500:1650)
}
function paintClock(){
 if(!g||!$('#seconds'))return
 const ms=Math.max(0,deadline-performance.now()),s=Math.ceil(ms/1000),def=g.phase===1
 $('#seconds').textContent=net?.waitReady?'…':deadline?s+'s':'—'
 $('.clock').className='clock '+(deadline&&s<=5?'urgent':deadline&&s<=10?'warn':'')
 $('.track i').style.width=(deadline?100*ms/decision23:0)+'%'
 $('#hold').textContent='T'+g.turn+(deadline?' · '+types[g.phase]:'')
 if(s>0&&s<=5&&s!==lastBeep&&actor(g)===0&&audio&&sound){
 lastBeep=s
 try{let osc=audio.createOscillator(),gain=audio.createGain();osc.connect(gain);gain.connect(audio.destination);osc.frequency.value=540;gain.gain.value=.04;gain.gain.exponentialRampToValueAtTime(.0001,audio.currentTime+.15);osc.start();osc.stop(audio.currentTime+.16)}catch{}
 }
}
function move(k){if(net)return localMove(k);if(g&&actor(g)===0&&deadline&&!g.end)finishPhase(k)}
function finishPhase(k){
 const left=deadline-performance.now(),expired=deadline>0&&left<=0
 if(!play(g,expired?null:k,expired?'Tempo esgotado':null))return
 
 stop();step()
}
function step(){if(net)return onlinePhase();
 stop()
 prepareDecision233(g)
 if(g.phase===3){resolve(g);tally()}
 let list=legal(g),cpu=actor(g)===1
 selected=(!cpu&&testing&&list.find(k=>k.id===labId))||(!cpu&&list[0])||g.played.filter(Boolean).at(-1)||g.p[0].hand[0]
 if(g.phase===4){
 if(g.end)recordGame()
 if(g.reveal.length&&g.active===0)g.log.push('Mão revelada · '+g.reveal.map(k=>k.n).join(', '))
 render();showChanges()
 timer=setTimeout(()=>{
 if(g.end)return outcome()
 g.initial=g.p.map(p=>p.hp);advance(g);step()
 },result23);return
 }
 if(g.end){render();showChanges();timer=setTimeout(outcome,result23);return}
 if(list.length){deadline=performance.now()+decision23;lastBeep=0}
 render();showChanges();g.initial=null
 if(!list.length){autoPass233();return}
 if(document.activeElement?.id!=='msg')$('.mine .eligible.on')?.scrollIntoView({block:'nearest',inline:'nearest'})
 const epoch=decisionEpoch
 tickId=setInterval(()=>{if(epoch!==decisionEpoch)return;if(performance.now()>=deadline)finishPhase(null);else paintClock()},100)
 if(cpu)timer=setTimeout(()=>{if(epoch===decisionEpoch)finishPhase(bot(g))},1800)
}
window.onkeydown=e=>{if(e.target.id==="msg"||!g||modal.open||g.end||e.repeat)return;if(/^[1-9]$/.test(e.key)&&g.p[0].hand[e.key-1])selectCard(g.p[0].hand[e.key-1].id);if(e.key==='Enter'&&document.activeElement===document.body&&selected&&legal(g).includes(selected))move(selected)}
let screenHV='login',userHV='',motionHV=!matchMedia('(prefers-reduced-motion: reduce)').matches
const legacyHV='hv-personagens-v1'
const getHV=k=>{try{return localStorage.getItem(k)||''}catch{return ''}}
const putHV=(k,v)=>{try{localStorage.setItem(k,v);return true}catch{return false}}
if(getHV('hv-motion'))motionHV=getHV('hv-motion')==='yes'
const savedDecks=decks.map(d=>d.slice())
const normHV=s=>s.trim().normalize('NFC').toLowerCase()
const identityHV=s=>'hv2-account-'+normHV(s)
const saltHV=()=>crypto.randomUUID().replaceAll('-','')
async function proofHV(secret,salt){
 const bytes=new TextEncoder()
 const key=await crypto.subtle.importKey('raw',bytes.encode(secret),'PBKDF2',false,['deriveBits'])
 const buf=await crypto.subtle.deriveBits({name:'PBKDF2',salt:bytes.encode(salt),iterations:600000,hash:'SHA-256'},key,256)
 return btoa(String.fromCharCode(...new Uint8Array(buf)))
}
function enterHV(id,name){
 preview233.fill(false);userHV=name;storageKey=id?'hv2-chars-'+id:legacyHV
 accounts=readProfiles();profile=undefined
 decks=clans.map((_,i)=>id?preset(i):savedDecks[i].slice())
 loadCharacters();screenHV='choose';lobby()
}
function logoutHV(){
 userHV='';profile=undefined;accounts={list:[],last:null};screenHV='login';lobby()
}
function authForm(reset=false){
 const saved=esc($('#usr')?.value||getHV('hv-last'))
 popup(reset?'Recuperar acesso':'Cadastro local',`<form class="account" onsubmit="authHV(event,'${reset?'reset':'new'}')">
 <p>Este acesso funciona só neste navegador. Limpar os dados do site apaga os personagens. Use uma senha exclusiva para o jogo.</p>
 <label>Usuário<input name="usr" required maxlength="32" autocomplete="username" value="${saved}"></label>
 ${reset?'<label>Código de recuperação<input required name="recovery" autocomplete="off"></label>':''}
 <label>${reset?'Nova senha':'Senha'} · mínimo de 8 caracteres<input name="pwd" type="password" minlength="8" maxlength="128" required autocomplete="new-password"></label>
 <label>Confirmar senha<input name="confirmPwd" required type="password" maxlength="128" autocomplete="new-password"></label>
 <p role="alert"></p><button class="primary">${reset?'Salvar nova senha':'Criar conta local'}</button></form>`)
}
async function authHV(e,mode){
 e.preventDefault()
 const form=e.target,f=form.elements,btn=form.querySelector('[type=submit],.primary'),name=f.usr.value.trim(),pwd=f.pwd.value,key=identityHV(name),initial=getHV(key)
 if(btn.disabled)return
 btn.disabled=true
 let fail=msg=>{throw new Error(msg)}
 try{
 if(!name)fail('Preencha o nome de usuário.')
 let rec=initial?JSON.parse(initial):null,token=''
 if(mode==='login'){
 if(!rec||await proofHV(pwd,rec.salt)!==rec.proof)fail('Confira usuário e senha. A conta deve ter sido criada neste navegador.')
 putHV('hv-last',f.remember.checked?rec.name:'')
 }else{
 if(mode==='new'&&rec)fail('Este usuário já existe neste navegador.')
 if(pwd.length<8||pwd!==f.confirmPwd.value)fail('Confira o tamanho e a confirmação da senha.')
 if(mode==='reset'&&(!rec||await proofHV(f.recovery.value.trim(),rec.salt)!==rec.recovery))fail('Usuário ou código inválido.')
 const salt=saltHV();token=saltHV()
 rec={id:rec?.id||saltHV(),name:rec?.name||name,salt,proof:await proofHV(pwd,salt),recovery:await proofHV(token,salt)}
 if(!form.isConnected||!modal.open)return
 if(getHV(key)!==initial||!putHV(key,JSON.stringify(rec)))fail('Não foi possível salvar. Confira o armazenamento e tente novamente.')
 }
 if(!form.isConnected||getHV(key)!==JSON.stringify(rec))return
 enterHV(rec.id,rec.name)
 if(token)popup('Guarde seu código',`<p>Use este código para redefinir a senha de <b>${esc(rec.name)}</b> neste navegador. Guarde-o em local seguro.</p><input class="codeHV" readonly onclick="this.select()" aria-label="Código de recuperação" value="${token}"><p>O código não restaura dados apagados.</p><button class="primary" onclick="modal.close()">Continuar</button>`)
 }catch(err){if(form.isConnected){if(mode==='login')popup('Acesso local','<p>'+esc(err.message)+'</p>');else form.querySelector('[role=alert]').textContent=err.message}}
 finally{btn.disabled=false}
}
function pickHV(i){
 clan=i;profile=accounts.list.find(p=>p.c===i)
 if(!profile)return createHero()
 screenHV='hall';chooseClan(i)
}
function switchHV(){screenHV='choose';lobby()}
function settingsHV(){
 popup('Preferências',`<p>Volume da trilha</p><input type="range" aria-label="Volume da trilha" min="0" max="1" step=".01" value="${volume}" oninput="volume=+this.value;muted=false;mix();soundtrack()">
 <p><label><input type="checkbox" ${motionHV?'checked':''} onchange="motionHV=this.checked;putHV('hv-motion',motionHV?'yes':'no');motionToggle()"> Cenários animados</label></p>
 <p>Progresso local · ${esc(userHV)}</p><div class="row"><button onclick="report()">Relatar problema</button><button onclick="logoutHV()">Sair da conta</button></div>`)
}
function motionToggle(){
 const v=$('.scene video');if(!v)return
 if(motionHV){if(!v.getAttribute('src'))v.src=v.dataset.movie;v.play().catch(()=>{})}else v.pause()
}
function heroHV(){
 const m=profile.matches,stat=s=>m.filter(a=>a.result===s).length
 popup('Meu personagem',`<div class="row">${image(face233(clan),'mini')}<b>${esc(profile.name)}</b> · ${role233(clan)}</div>
 <p>${m.length} batalhas · ${stat('Vitória')} vitórias · ${stat('Derrota')} derrotas · ${stat('Empate')} empates · ${stat('Desistência')} desistências</p>
 ${profile.deckBefore21?'<p>Deck adaptado à Beta 2.1. <button onclick="previous21()">Ver seleção anterior</button></p>':''}
 <p>Deck · ${types.map((t,i)=>t+' '+decks[clan].filter(id=>cards[id].t===i).length).join(' · ')}</p>
 ${profile.created?'<p>Desde '+new Date(profile.created).toLocaleDateString('pt-BR')+'</p>':''}
 <div class="row"><button onclick="showMatches()">Histórico</button><button onclick="switchHV()">Trocar personagem</button></div>`)
}
function previous21(){
 popup('Seleção anterior',profile.deckBefore21.filter(i=>cards[i]).map(i=>'<p>'+esc(cards[i].n)+(decks[clan].includes(i)?'':' · fora do deck atual')+'</p>').join(''))
}
function archiveHV(){
 app.innerHTML=`<section class="book"><nav><h2>Biblioteca de cartas</h2><button onclick="lobby()">Voltar ao salão</button></nav>
 <div class="row catalogHV"><select aria-label="Clã" onchange="listHV()" id="school">${clans.map((c,i)=>'<option '+(i===clan?'selected':'')+' value="'+i+'">'+c+'</option>').join('')}</select><select aria-label="Tipo" id="kind" onchange="listHV()"><option value="-1">Todos os tipos</option>${types.map((t,i)=>'<option value="'+i+'">'+t+'</option>').join('')}</select><input type="search" aria-label="Buscar carta" id="look" placeholder="Carta ou lendária" oninput="listHV()"></div><div id="indexHV"></div></section>`;listHV()
}
function listHV(n=0){
 const list=cards.filter(k=>k.c===+$('#school').value&&(+$('#kind').value<0||k.t===+$('#kind').value)&&fold(k.n+' '+(k.formerName||'')+(k.spec.rare?' lendária':'')).includes(fold($('#look').value)))
 $('#indexHV').innerHTML=`<nav class="pages"><button ${n?'':'disabled'} onclick="listHV(${n-1})">‹ Anterior</button><span>${list.length?1+8*n:0}–${Math.min(list.length,8*n+8)} de ${list.length}</span><button ${(n+1)*8>=list.length?'disabled':''} onclick="listHV(${n+1})">Próxima ›</button></nav><div class="libraryHV">${list.slice(n*8,n*8+8).map(k=>card(k,'onclick="inspectHV('+k.id+')"')).join('')}</div>`
}
function inspectHV(id){popup(esc(cards[id].n),'<div class="bigHV">'+card(cards[id])+'</div>')}
const zone=(label,fn,x,y,w,h,inside='',style='')=>`<button type="button" class="zone ${style}" aria-label="${label}" title="${label}" style="left:${x}%;top:${y}%;width:${w}%;height:${h}%" onclick="${fn}">${inside||'<span>'+label+'</span>'}</button>`
function soundHV(){
 muted=!(muted||music.paused)
 if(!muted&&volume===0){volume=.52;const slider=$('.control22 input');if(slider)slider.value=volume}
 mix();soundtrack()
}
function musicHV(){return '<button type="button" id="song" class="zone tune" onclick="soundHV()"><span>Música</span></button>'}
function loginHV(){
 return `<form class="gate" onsubmit="authHV(event,'login')">
 <label for="usr">Usuário</label><input id="usr" name="usr" aria-label="Usuário" autocomplete="username" required maxlength="32" value="${esc(getHV('hv-last'))}">
 <label for="pwd">Senha</label><input type="password" id="pwd" name="pwd" aria-label="Senha" autocomplete="current-password" maxlength="128" required>
 ${zone('Mostrar ou ocultar senha',"const el=document.getElementById('pwd');el.type=el.type==='password'?'text':'password'",87,45,3,4)}
 <label class="remember"><input name="remember" type="checkbox" ${getHV('hv-last')?'checked':''}> <span>Lembrar-me</span></label>
 <button class="zone submitHV" type="submit" aria-label="Entrar"><span>Entrar</span></button>
 ${zone('Cadastre-se',"authForm()",68,64.6,21,5.2)}
 ${zone('Esqueci minha senha',"authForm(true)",69,69.8,19.5,4)}
 <div class="legacyHV"><div>Conta local · só neste navegador</div><button type="button" onclick="enterHV('', 'Perfil local')">${getHV(legacyHV)?'Perfil da Beta 1.0':'Continuar sem conta'}</button></div></form>`
}
function chooseHV(){
 return `<h1>Escolha seu personagem</h1><div class="picksHV">${clans.map((c,i)=>{
 const hero=accounts.list.find(p=>p.c===i),alt=alt233(i),label=role233(i,alt),other=role233(i,!alt),x=[5.55,28.25,50.95,73.65][i]
 return '<div class="pair233">'+zone((hero?'Jogar':'Criar personagem')+' · '+label,'pickHV('+i+')',x,20.6,21.5,67.1,
 `<span class="choiceHV"><b>${label}</b>${image(face233(i,alt))}</span><div class="detailsHV"><strong>${hero?esc(hero.name):'Pontos de '+life[i]}</strong><div>${hero?hero.matches.length+' batalhas · '+hero.matches.filter(m=>m.result==='Vitória').length+' vitórias':['Especialista em ataque','Especialista em defesa','Especialista em magia','Deck equilibrado'][i]}</div><em>${hero?'Jogar':'Criar personagem'}</em></div>`,'pickHV c'+i+(hero?' exists':''))+`<button type="button" class="swap233 c${i}" id="swap${i}" style="left:${x+1.5}%" aria-label="Trocar para ${other}" onclick="change233(${i})">${image(face233(i,!alt))} ⇄ ${other}</button></div>`
 }).join('')}</div>`
}
function hallHV(){
 const navs=[['Jogar online','rooms(true)',29.8],['Treinamento','begin()',35.6],['Desafiar amigo','rooms(false)',40.75],['Meu deck','builder()',49.6],['Biblioteca','archiveHV()',54.8],['Meu personagem','heroHV()',59.9],['Ranking',"popup('Ranking','<p>A classificação geral e por clã estará disponível em uma próxima atualização.</p>')",68.35],['Histórico','showMatches()',73.45],['Regras','rules()',78.5]]
 return `<button class="badgeHV" onclick="switchHV()" title="Trocar personagem">${image(face233(clan))}<span><strong>${esc(profile.name)}</strong><i>${role233(clan)}</i></span> ▾</button><div class="linksHV">${navs.map(([name,fn,y])=>zone(name,fn,6.3,y,18.5,5.1)).join('')}</div>`
}
function menu(){
 changeTheme22(-1)
 const login=screenHV==='login',picks=screenHV==='choose',n=login?1:picks?3:2
 const join=/^[A-F0-9]{32}$/.test(invite)
 app.innerHTML=`<section class="scene s${n}" style="--still:url(hv${n}.jpg)">
 <video muted loop playsinline aria-hidden="true" poster="hv${n}.jpg" data-movie="hv${n}.mp4"></video>
 ${login?loginHV():picks?chooseHV():hallHV()}
 <div class="footHV">${musicHV()}${login?'':zone('Configurações','settingsHV()',picks?88.9:90.5,picks?1.7:91.5,4,6.2)+zone('Sair','logoutHV()',picks?93.2:94.7,picks?1.6:91.5,5,6.2)}</div>
 ${join?`<button class="inviteHV" onclick="${n===2?'rooms(false)':"popup('Convite recebido','<p>Entre e selecione um personagem para acessar a sala.</p>')"}">${n===2?'Entrar no convite':'Convite recebido'}</button>`:''}</section>`
 motionToggle();mix();soundtrack()
}

loadCharacters();lobby()
