let net=null, invite=location.hash.slice(1).toUpperCase()
const devBuild=typeof editor==='function'
const music=new Audio('menu.mp3?v=74')
music.loop=true
function roll(n){return crypto.getRandomValues(new Uint32Array(1))[0]%n}
let volume=0.52,muted=false
try{volume=Number(localStorage.getItem('hv-vol')??.52);muted=localStorage.getItem('hv-mute')==='1'}catch{}
function mix(){
 music.volume=volume;music.muted=muted
 try{localStorage.setItem('hv-vol',volume);localStorage.setItem('hv-mute',+muted)}catch{}
 if($('#song'))$('#song').textContent=muted?'Ativar música':music.paused?'Tocar música':'Silenciar'
}
function soundtrack(){
 if(g||muted)return
 music.play().then(mix).catch(mix)
}
document.addEventListener('pointerdown',e=>{if(!e.target.closest('#song'))soundtrack()})
document.addEventListener('keydown',()=>soundtrack(),{once:true})
window.addEventListener?.('hashchange',()=>{if(!net&&!g){invite=location.hash.slice(1).toUpperCase();menu()}})
function menu(){
 const join=/^[A-F0-9]{32}$/.test(invite)
 app.innerHTML=`<section class="lobby"><nav><small>◆ &nbsp; Beta 1.0</small><div class="mix"><button id="song" onclick="muted=!muted&&!music.paused;mix();soundtrack()"></button><input aria-label="Volume da música" type="range" min="0" max="1" step=".01" value="${volume}" oninput="volume=+this.value;muted=false;mix();soundtrack()"></div><button onclick="rules()">Regras do duelo</button></nav>
 <h1>Heróis <em>e</em> Vampiros</h1><div class="orn">${join?'Convite recebido · ':''}Escolha seu clã</div>
 <div class="clans">${clans.map((n,i)=>`<button aria-pressed="${i===clan}" class="clan ${i===clan?'on':''}" onclick="chooseClan(${i})">${image('portrait'+i)}<section>${image('hp'+i,'sig')}<strong>${n}</strong>${['Ataques fortes','Defesas fortes','Magias fortes','Deck equilibrado'][i]}</section></button>`).join('')}</div>
 <div class="slab">${scoreboard()}<div class="actions">
 ${devBuild?'<button class="primary" onclick="editor()">Editar cartas</button>':`<button class="primary" onclick="${join?'relayJoin()':'rooms(true)'}">${join?'Entrar no convite':'Jogar online'}</button><button onclick="rooms(false)">Desafiar amigo</button>`}
 <button onclick="begin()">Treinamento</button></div>
 <div class="under"><small>40 pontos de ${life[clan]}</small><button onclick="builder()">Montar deck · ${decks[clan].length}/30</button><button onclick="recentGames()">Partidas recentes</button></div></div>
 <div class="under"><span class="note">20 s por fase · Adversário aleatório no treino</span><button onclick="report()">Relatar problema</button></div></section>`
 mix();soundtrack()
}
function rules(){
 popup('Como jogar',`<div class="guide"><p>Escolha 30 cartas. Cada jogador começa com 40 pontos e 5 cartas na mão. O sorteio decide quem começa.</p>
 <p>${image('type0')}<b>1. Ataque</b> · Jogue uma carta ou passe. Em 2/5 você sofre 2 e causa 5.</p>
 <p>${image('type1')}<b>2. Defesa</b> · Quem recebeu o ataque pode bloquear ou passar. Sem ataque, pule a defesa.</p>
 <p>${image('type2')}<b>3. Magia</b> · Quem atacou pode usar uma magia, mesmo se passou o ataque.</p>
 <p><b>20 segundos por decisão.</b> O relógio recomeça em cada fase. Sem carta válida ou com o tempo esgotado, você passa.</p>
 <p>Some ataque e magia e desconte o bloqueio. Com 6 de ataque e 5 bloqueados, o rival perde 1. Autodano ignora bloqueio. A cura vai até 40.</p>
 <p>Depois, invertem-se os papéis e as mãos são repostas até 5. Sem mana ou descarte voluntário. Observe os ícones de impedimento.</p>
 <p>Perde quem chega a zero ou precisa comprar sem cartas no deck. Se os dois caírem juntos ou não houver mais jogadas, há empate.</p></div>`)
}
function report(){
 popup('Relatar problema',`<p>Descreva o que aconteceu e inclua o nome da carta. O relato abre no GitHub para revisão antes de publicar. Evite dados pessoais.</p><textarea id="issue" placeholder="O que aconteceu?" maxlength="850"></textarea><button onclick="window.open('https://github.com/raskapuska/herois-e-vampiros/issues/new?title=Beta%201.0&body='+encodeURIComponent(clans[clan]+' · '+document.querySelector('#issue').value),'_blank','noopener')">Revisar no GitHub</button>`)
}
function recentGames(){
 let a=[];try{a=JSON.parse(localStorage.getItem('hv-recentes')||'[]')}catch{}
 popup('Partidas recentes','<small>Neste navegador</small>'+ (a.map(x=>'<p>'+esc(x)+'</p>').join('')||'<p>Conclua um duelo para ver o resultado aqui.</p>'))
}
function present(first){
 stop();music.pause();g.active=first;g.total=[[0,0,0],[0,0,0]]
 const pair=[profile?.name||'Você',net?.other||'Computador']
 popup('Duelo',`<div class="vs">${g.p.map((p,i)=>`<div>${image('portrait'+p.c)}<b>${clans[p.c]}</b><br>${esc(pair[i])}</div>`).join('<b>×</b>')}</div><p style="text-align:center">${first?esc(pair[1])+' começa':'Você começa'} · 40 × 40</p>`)
 if(net)net.intro=true;timer=setTimeout(()=>{modal.close();if(net)net.intro=false;step()},2600)
}
function tally(){
 if(!g.total)return
 const a=g.active,b=1-a
 g.total[a][0]+=g.last.hurt;g.total[b][1]+=g.last.stopped
 g.played.forEach((k,i)=>{if(k)g.total[i===1?b:a][2]++})
}
function again(){if(net)rematch();else begin()}
function outcome(){
 if(testing){popup(g.end,'<button onclick="leaveTest()">Voltar ao editor</button>');return}
 if(!g.logged){
 g.logged=true
 if(!g.interrupted)recordGame(g.quit?'quit':'')
 try{let list=JSON.parse(localStorage.getItem('hv-recentes')||'[]');list.unshift(new Date().toLocaleString('pt-BR')+' · '+(net?'Online':'Treino')+' · '+clans[clan]+' × '+clans[rival]+' · '+(g.quit?'Desistência':g.end));localStorage.setItem('hv-recentes',JSON.stringify(list.slice(0,20)))}catch{}
 }
 modal.close()
 let t=g.total||[[0,0,0],[0,0,0]]
 popup(esc(g.end),`<p>${esc(g.reason||'')} · Turno ${g.turn}</p><div class="totals"><span></span><b>Você</b><b>Rival</b>${['Vida final','Dano direto causado','Bloqueado','Cartas jogadas','Dano direto recebido'].map((n,j)=>'<span>'+n+'</span>'+g.p.map((p,i)=>'<b>'+(j===4?t[1-i][0]:j?t[i][j-1]:Math.max(0,p.hp))+'</b>').join('')).join('')}</div><p id="vote">${net?.vote?'O adversário pediu revanche.':''}</p>${g.interrupted?'':'<button class="primary" onclick="again()">Revanche</button>'} <button onclick="lobby()">Voltar ao menu</button>`)
}
function deckOK(c,ids){
 return Number.isInteger(c)&&c>=0&&c<4&&Array.isArray(ids)&&ids.length===30&&new Set(ids).size===30&&ids.every(i=>Number.isInteger(i)&&cards[i]?.c===c&&!cards[i].pending)
}
function disconnect(){
 let n=net;net=null
 if(!n)return
 clearInterval(n.pulse);clearTimeout(n.limit)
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
function ready(n){
 if(net!==n)return
 clearTimeout(n.limit);n.ready=true;n.seen=Date.now()
 n.pulse=setInterval(()=>{
 if(net!==n)return
 let lag=Date.now()-n.seen
 if(lag>35000)return fail('Sem resposta há 35 segundos.')
 let el=$('#signal');if(el){el.style.color=lag>9000?'orange':'#95df96';el.textContent=lag>9000?'● Instável':'● Online'}
 send({t:'ping'})
 },3500)
 send({t:'hello',version:70,c:clan,name:profile?.name||'Visitante',ids:decks[clan]})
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
 net.vote=net.asked=false;net.unread=0;net.seq++;messages=[];chatText='';modal.close()
 g=duel(...pair,config);present(first)
}
function receive(m){
 const n=net
 if(!n||!m||typeof m!=='object')return
 n.seen=Date.now()
 if(m.t==='ping')return
 if(m.t==='hello'&&!g&&!n.ids){
  if(m.version!==70||!deckOK(m.c,m.ids))return fail('Deck ou versão incompatível. Atualizem a página.')
  n.other=String(m.name).slice(0,32);n.ids=m.ids;rival=m.c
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
 if(m.t==='move'&&!n.host&&(n.intro||g.phase===4)){n.early=m;return}
 if(g.phase>2)return
 if(m.t==='pick'&&n.host&&actor(g)===1&&deadline)commitMove(m.id)
 if(m.t==='move'&&!n.host)applyMove(m.id,m.late)
}
function localMove(k){
 if(!g||g.end||!deadline||actor(g)!==0||g.phase>2||k&&!legal(g).includes(k))return
 if(net.host)commitMove(k?.id??null)
 else{send({t:'pick',id:k?.id??null,seq:net.seq});deadline=0;document.querySelectorAll('aside button').forEach(b=>b.disabled=true)}
}
function commitMove(id){
 if(!net?.host||!g||g.end)return
 const late=!!deadline&&performance.now()>=deadline
 if(late)id=null
 if(id!==null&&!legal(g).some(k=>k.id===id))return
 send({t:'move',id,seq:net.seq,late})
 if(net)applyMove(id,late)
}
function applyMove(id,late){
 let k=id===null?null:legal(g).find(x=>x.id===id)
 if((id!==null&&!k)||!play(g,k,late?'Tempo esgotado':null))return fail('Partida fora de sincronia.')
 net.seq++;stop();onlinePhase()
}
function onlinePhase(){
 stop()
 if(g.phase===3){resolve(g);tally()}
 const list=legal(g)
 selected=(actor(g)===0&&list[0])||g.played.filter(Boolean).at(-1)||g.p[0].hand[0]
 if(g.phase===4&&g.reveal.length&&g.active===0)g.log.push('Mão revelada · '+g.reveal.map(k=>k.n).join(', '))
 g.log=g.log.map(t=>t.replaceAll('CPU','Rival'))
 if(list.length){deadline=performance.now()+20000;lastBeep=0}
 render();showChanges();g.initial=null
 $('.clock').insertAdjacentHTML('beforeend','<small id="signal">● Online</small>')
 if(g.end){recordGame();timer=setTimeout(outcome,2500);return}
 if(g.phase===4){timer=setTimeout(()=>{g.initial=g.p.map(p=>p.hp);advance(g);onlinePhase()},3500);return}
 if(net.early){let next=net.early;net.early=null;receive(next);return}
 if(!list.length){if(net.host)timer=setTimeout(()=>commitMove(null),650);return}
 tickId=setInterval(()=>{if(net?.host&&performance.now()>=deadline)commitMove(null);else paintClock()},100)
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
 const n=newNet(false),id=crypto.randomUUID(),topic='hvbeta/queue/74',algo={name:'ECDH',namedCurve:'P-256'}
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
