const esc=v=>String(v).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]))
const storageKey='hv-personagens-v1'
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
 for(let x of accounts.list)if(Array.isArray(x.deck))decks[x.c]=x.deck.slice()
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
function createHero(){
 popup('Criar personagem',`<form onsubmit="registerHero(event)"><div class="row">${image('portrait'+clan,'mini')}<h3>${clans[clan]}</h3></div><p><label>Nome <input required maxlength="32" name="nickname" autocomplete="off" placeholder="Nome do personagem" autofocus></label></p><p>Um personagem por clã. O nome, o deck e os resultados dos duelos ficam neste navegador. Limpar os dados do site apaga o histórico.</p><p role="alert" id="error"></p><button class="primary">Salvar personagem</button></form>`)
}
function registerHero(e){
 e.preventDefault()
 let name=e.target.elements.nickname.value.trim()
 if(!name){$('#error').textContent='Informe um nome.';return}
 let fresh=readProfiles()
 if(fresh.list.some(x=>x.c===clan)){accounts=fresh;loadCharacters();chooseClan(clan);return}
 let hero={id:crypto.randomUUID(),name,c:clan,deck:decks[clan].slice(),matches:[]}
 accounts={list:[...fresh.list,hero],last:hero.id}
 if(!storeProfiles()){accounts=fresh;$('#error').textContent='Armazenamento indisponível. Permita dados locais para salvar.';return}
 profile=hero;lobby()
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
