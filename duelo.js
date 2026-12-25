function emblem(c,hp,i){
 const h=hp/40,id='v'+i,cracks=['M40 3L34 14 42 21 36 30 43 40','M11 25L23 29 19 34 31 34 39 39','M38 41L45 48 36 55 43 64 38 79','M70 23L61 31 55 29 47 38 42 36','M25 14L35 22 30 29 36 46 28 56']
 const path='M21 11 C21 27 32 31 37 40 C32 48 21 51 21 69 H59 C59 51 48 48 43 40 C48 31 59 27 59 11Z'
 const brass='<linearGradient id="gold'+id+'"><stop stop-color="#754522"/><stop offset=".37" stop-color="#fff0a3"/><stop offset=".69" stop-color="#ab632d"/><stop offset="1" stop-color="#ffe0a2"/></linearGradient>'
 let pigment=c===2?'#bb48ff':'#df0f2c'
 const crack=cracks.slice(0,hp===40?0:hp<=5?5:Math.floor((40-hp)/10)+1).map(d=>'<path d="'+d+'" stroke="#fbe2b1" stroke-width="4" opacity=".7"/><path d="'+d+'" stroke="#100705" stroke-width="3"/>').join('')
 const href=art['hp'+c]
 const content=c===0?`<clipPath id="clip${id}"><path d="${path}"/></clipPath><path d="${path}" fill="#271b1c" stroke="#ffe4bc" stroke-width="2"/>
 <g clip-path="url(#clip${id})"><rect x="19" y="${69-58*h}" width="43" height="${58*h}" fill="url(#red${id})"/><path d="M22 ${69-58*h}h36" stroke="#ffb3a9" stroke-width="2"/><path d="M26 15Q26 25 34 30M26 65Q26 59 33 51" stroke="white" opacity=".6" fill="none" stroke-width="3"/></g>
 <path d="M16 10v60M64 10v60M12 8H68M12 72H68" stroke="url(#gold${id})" stroke-width="5" stroke-linecap="round"/>`:
 `<mask id="mask${id}"><image width="80" height="80" href="${href}"/></mask><image width="80" height="80" href="${href}" style="filter:brightness(${.44+.56*h}) saturate(${h*1.25})"/>`+
 (c===2?`<ellipse cx="40" cy="28" rx="23" ry="5.7" fill="#15091e"/><ellipse cx="40" cy="${32-4*h}" rx="${22*h}" ry="${5*h}" fill="url(#red${id})"/>`:
 `<g mask="url(#mask${id})" fill="none" transform="${c===3?'rotate(28 40 40)':''}">${crack}</g>`)
 return `<svg class="relic ${hp<=5?'critical':''}" viewBox="0 0 80 80" aria-hidden="true"><defs>${brass}<linearGradient id="red${id}"><stop stop-color="#410019"/><stop offset=".32" stop-color="${pigment}"/><stop offset=".55" stop-color="${c===2?'#f9dcff':'#ff545b'}"/><stop offset="1" stop-color="#4b041f"/></linearGradient></defs>${content}</svg>`
}
function summary(){
 const r=g.phase===4?g.last:calc(g),atk=g.played[0],magic=g.played[2],mg=r.hit-r.attack
 if(!atk&&!magic)return ''
 return `<div class="impact"><span>Ataque <b>${r.hit-mg}</b></span>${mg?'<span>Magia <b>+'+mg+'</b></span>':''}<span class="blue">Bloqueio <b>${r.stopped?'−'+r.stopped:'0'}</b></span><span class="red">Dano <b>${r.hurt}</b></span></div>`
}
function tableCards(){
 return '<div class="contest">'+g.played.map((k,j)=>{
 if(!k)return ''
 const who=(j===1?1-g.active:g.active)?(net?'Rival':'CPU'):'Você'
 return `<div class="playedCard"><small>${who} · ${types[j]}</small>${card(k,'aria-label="Ver '+k.n+'" onclick="selectCard('+k.id+')"')}</div>`
 }).join('')+'</div>'
}
function showChanges(){
 const impact=g.phase===4
 if(!impact&&!g.initial)return
 g.p.forEach((p,i)=>{
 let before=impact?g.last.before[i]:g.initial[i],after=Math.max(0,p.hp)
 let hit=before-after,heal=0,block=0
 if(impact){
 const a=g.last,attacking=g.active===i
 hit=attacking?a.self:a.hurt+a.back
 heal=Math.max(0,after-before+Math.min(hit,before+(attacking?a.heal:a.restore)))
 if(!attacking)block=a.stopped
 }
 const el=$('#life'+i)
 if(!el||(!hit&&!heal&&!block))return
 el.classList.toggle('shaken',hit>0)
 el.querySelector('.deltas').innerHTML=(block?'<strong class="blue">'+block+' bloqueado'+(block===1?'':'s')+'</strong>':'')+(hit?'<strong class="red">−'+hit+'</strong>':'')+(heal?'<strong class="green">+'+heal+'</strong>':'')
 const n=el.querySelector('.value'),start=performance.now()
 function update(now){
 if(!n.isConnected)return
 const f=Math.min(1,(now-start)/950)
 n.textContent=Math.round(before+(after-before)*f)
 if(f<1)requestAnimationFrame(update)
 }
 update(start)
 })
}
let messages=[],chatText=''
function submitChat(e){
 e.preventDefault()
 const text=chatText.trim()
 if(!text)return
 if(net)return sendText(text)
 messages.push(['Você',text])
 const reply=/\?|ajuda/i.test(text)?'Confira as regras no rodapé. O relógio continua correndo.':/boa|legal|valeu/i.test(text)?'Boa partida!':['Que a noite seja longa.','Que a fé me proteja.','O caldeirão já ferve.','Estou seguindo suas pistas.'][rival]
 messages.push(['CPU · automática',reply])
 chatText='';$('#msg').value='';showChat()
}
function showChat(){if(net)return onlineChat()

 popup('Chat local',`<small>Treino · Respostas automáticas do computador</small><div class="conversation">${messages.map(([from,text])=>'<p><b>'+from+'</b><br>'+esc(text)+'</p>').join('')||'<p>Escreva uma mensagem na barra inferior.</p>'}</div><button onclick="modal.close();document.querySelector(\'#msg\').focus()">Voltar à mesa</button>`)
 let d=$('.conversation');d.scrollTop=d.scrollHeight
}
