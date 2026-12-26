function emblem(c,hp,i){
 const h=Math.max(0,Math.min(1,hp/40)),stage=hp>30?0:hp>20?1:hp>10?2:hp>5?3:4
 const id='res'+i,level=['Íntegro','Ferido','Danificado','Crítico','Agonizante'][stage]
 const name=['Frasco de sangue','Cruz','Caldeirão','Besta'][c]
 const cracks=[
 ['M28 37l9 5-3 6 6 4','M54 61l-12 2-4-6-5 7-4 9','M43 22l-5 7 4 5-7 7','M12 65l14-5 2-6 8 1'],
 ['M32 13l10 10-5 8 6 6','M7 25l14 6 5-5 12 4','M47 68l-11-9 6-8-5-9','M70 24l-12 6-6-5-11 8-6 6'],
 ['M11 40l12 4-2 6 8 6','M64 53l-10-3-4 7 5 9','M31 33l7 10-4 8 7 6-6 11','M57 36l-11 6 2 7-9 8'],
 ['M31 16l8 6-3 7 7 6','M12 20l11-4 4 6 8-1','M47 60l-10-8 5-7-5-6','M65 22l-9-5-6 6-9 1']
 ][c].slice(0,stage).map(d=>`<path d="${d}" stroke="#ffdfa1" opacity=".78" stroke-width="3"/><path d="${d}" stroke="#100703" stroke-width="2"/>`).join('')
 const y=71-34*h
 const accent=c===0?`<path d="M10 ${y}H70V74H10Z" fill="#b70016" opacity=".38"/><path d="M16 ${y}Q35 ${y-2} 64 ${y}" stroke="#ff9883" opacity=".8"/>`:c===2?`<ellipse cx="40" cy="30" rx="${19*h}" ry="${5*h}" fill="#e6a1ff" opacity=".7"/>`:''
 return `<svg class="relic wear${stage}" viewBox="0 0 80 80" role="img" aria-label="${name} · ${level}"><title>${name} · ${level}</title>
 <defs><image id="${id}" href="${art['hp'+c]}" width="80" height="80"/><mask id="mask${i}" style="mask-type:alpha"><use href="#${id}"/></mask><clipPath id="fill${i}"><rect y="${c===0?y:80*(1-h)}" width="80" height="80"/></clipPath></defs>
 <use href="#${id}" style="filter:brightness(${.55+.4*h}) saturate(${.1+.32*h})"/>
 <use href="#${id}" clip-path="url(#fill${i})"/>
 <g mask="url(#mask${i})" fill="none" stroke-linejoin="round">${accent}${cracks}</g></svg>`
}
function summary(){
 const r=g.phase===4?g.last:calc(g),atk=g.played[0],magic=g.played[2],mg=r.hit-r.attack
 if(!atk&&!magic)return ''
 return `<div class="impact"><span>Ataque <b>${r.hit-mg}</b></span>${mg?'<span>Magia <b>+'+mg+'</b></span>':''}<span class="blue">Bloqueio <b>${r.stopped>r.shield?'−'+(r.stopped-r.shield):'0'}</b></span>${r.shield?'<span>Proteção <b>−'+r.shield+'</b></span>':''}<span class="red">Dano <b>${r.hurt}</b></span></div>`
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
 if(!attacking)block=a.stopped-a.shield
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
