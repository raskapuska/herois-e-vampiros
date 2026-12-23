// A base publicada, a versão anterior e as alterações locais são independentes.
const legacy=cards.map(k=>({...k}))
for(const [id,d] of [...vampirePatch,...clanPatch])Object.assign(cards[id],{d,pending:false})
const official=cards.map(k=>({...k})),art0={...art}
const labKey='hv-oficina-1',fields={cost:'Autodano',power:'Dano',block:'Bloqueio',heal:'Cura',draw:'Compra',break:'Remover bloqueio',dot:'Dano por turno',turns:'Duração',reduce:'Reduzir próximo ataque',skip:'Impedir ataques rivais'}
const keysFor=t=>Object.keys(fields).filter(k=>t===1?!['power','break'].includes(k):k!=='block')
function readSpec(k){
 let s=stats(k),d=k.d
 return {name:k.n,...s,dot:number(d,/sofre (\d+) de dano no início/),turns:/no início/.test(d)?number(d,/próximos (\d+)/)||1:0,reduce:number(d,/causa (\d+) a menos/),skip:/turno.*de ataque/.test(d)?number(d,/próximos (\d+)/)||1:0,special:true,prior:false,picture:''}
}
function extra(k){
 return k.d.split(/\.\s*/).filter(d=>d&&!/^(Sofra|Cause|Ganhe|Compre|Cure|Não pode atacar no próximo|O inimigo perde (?:\d|o próximo|os próximos)|O próximo ataque inimigo causa|O inimigo sofre \d+ de dano no início|Em revisão)/i.test(d)).map(d=>d+'.').join(' ')
}
function makeCard(id,s){
 const base=official[id]
 if(s.prior)return {...legacy[id]}
 const v=[],n=s.name.trim()
 if(s.cost)v.push('Sofra '+s.cost+(s.cost===1?' ponto':' pontos')+' de dano.')
 if(s.power)v.push(s.special&&base.d.includes('duas vezes')&&s.power%2===0?'Cause '+s.power/2+' pontos de dano duas vezes.':'Cause '+s.power+' de dano.')
 if(s.block)v.push('Ganhe '+s.block+' de bloqueio.')
 if(s.heal)v.push('Cure '+s.heal+(s.heal===1?' ponto':' pontos')+' de '+life[base.c].toLowerCase()+'.')
 if(s.draw)v.push('Compre '+s.draw+(s.draw===1?' carta.':' cartas.'))
 if(s.break)v.push('O inimigo perde '+s.break+' de bloqueio.')
 if(s.dot)v.push('O inimigo sofre '+s.dot+' de dano no início '+(s.turns>1?'dos próximos '+s.turns+' turnos.':'do próximo turno.'))
 if(s.reduce)v.push('O próximo ataque inimigo causa '+s.reduce+' a menos.')
 if(s.skip)v.push(s.skip===1?'O inimigo perde o próximo turno de ataque.':'O inimigo perde os próximos '+s.skip+' turnos de ataque.')
 if(s.special&&extra(base))v.push(extra(base))
 if(s.lock)v.push('Não pode atacar no próximo turno.')
 const orig=readSpec(base)
 const same=Object.keys(orig).every(key=>['picture','name'].includes(key)||orig[key]===s[key])
 return {...base,n,d:same?base.d:v.join(' ')||'Em revisão',pending:same?base.pending:!v.length}
}
function validate(id,s){
 const k=official[id]
 if(!k||!s||Object.keys(s).sort().join()!==Object.keys(readSpec(k)).sort().join())throw Error('Formato de carta inválido.')
 if(typeof s.name!=='string'||!s.name.trim()||s.name.length>36||/[<>"&\x00-\x1F]/.test(s.name))throw Error('Use um nome de até 36 caracteres, sem aspas duplas ou sinais especiais.')
 if(typeof s.picture!=='string'||s.picture&&(!/^data:image\/webp;base64,[A-Za-z0-9+/]+=*$/.test(s.picture)||s.picture.length>300000))throw Error('Ilustração inválida ou muito grande.')
 for(let key of ['lock','prior','special'])if(typeof s[key]!=='boolean')throw Error('Opção inválida.')
 for(let key in fields)if(!Number.isInteger(s[key])||s[key]<0||s[key]>40||s[key]&&!keysFor(k.t).includes(key))throw Error(fields[key]+' de '+k.n+' fora do intervalo permitido.')
 if(Boolean(s.dot)!==Boolean(s.turns))throw Error('Defina o dano por turno e a duração juntos.')
 const projected=makeCard(id,s)
 if(projected.pending&&!k.pending&&!s.prior)throw Error('Mantenha algum efeito em '+k.n+'.')
 if(projected.d.length>160&&projected.d!==k.d)throw Error('Efeitos demais em '+k.n+'. Reduza a descrição para caber na carta.')
}
function validateSet(map){
 if(!map||typeof map!=='object'||Array.isArray(map))throw Error('Arquivo inválido.')
 for(let [key,s] of Object.entries(map)){if(!/^(0|[1-9]\d{0,2})$/.test(key))throw Error('ID inválido.');validate(+key,s)}
}
let edits={},undoLab=[],labId=311,labClan=0,labType=0,chosen=new Set(),labDraft={},dirty=false,testing=false
function syncLab(){
 for(const k of official){
 let s=edits[k.id]
 cards[k.id]=s?makeCard(k.id,s):{...k}
 art[k.id]=s?.picture||art0[k.id]
 }
}
try{
 const data=JSON.parse(localStorage.getItem(labKey))
 if(data){validateSet(data.map);edits=data.map;undoLab=Array.isArray(data.undo)?data.undo:[]}
}catch{}
syncLab()
function commitLab(next,title,back=false){
 validateSet(next)
 let history=back?undoLab.slice(1):[{title,date:new Date().toLocaleString('pt-BR'),map:edits},...undoLab].slice(0,12)
 while(true){
 try{localStorage.setItem(labKey,JSON.stringify({map:next,undo:history}));break}
 catch{if(history.length>1)history.pop();else throw Error('Sem espaço no navegador. Exporte o ajuste e use artes menores.')}
 }
 edits=next;undoLab=history;syncLab()
}
function changedMap(ids,fn){
 const next={...edits}
 for(let id of ids){let orig=readSpec(official[id]),v=fn(id,{...(edits[id]||orig)})
 if(JSON.stringify(v)===JSON.stringify(orig))delete next[id];else next[id]=v}
 return next
}
function attempt(fn){try{fn()}catch(e){notice(e.message,true)}}
function notice(t,bad=false){let box=$('#notice');if(box){box.textContent=t;box.className=bad?'bad':''}}
function discardOK(){return !dirty||confirm('Descartar a prévia ainda não salva?')}
function editor(resume=false){
 stop();modal.close();g=null;testing=false
 if(!resume){labClan=clan;labType=0;labId=clan===0?311:pool(clan).find(k=>k.t===0).id}
 chosen.clear()
 app.innerHTML=`<section class="lab"><nav><div><small>Heróis e Vampiros · Neste navegador</small><h2>Oficina de cartas</h2></div><div class="row"><button onclick="labHistory()">Histórico</button><button onclick="downloadLab()">Exportar</button><button onclick="document.querySelector('#fileLab').click()">Importar</button><input hidden id="fileLab" type="file" accept=".json" onchange="importLab(this)"><button onclick="if(discardOK())lobby()">Voltar ao jogo</button></div></nav>
 <div class="labGrid"><section class="catalog"><div class="row"><select aria-label="Clã" id="lc" onchange="filterLab()">${clans.map((n,i)=>`<option value="${i}" ${labClan===i?'selected':''}>${n}</option>`).join('')}</select><select id="lt" aria-label="Tipo" onchange="filterLab()">${types.map((n,i)=>`<option value="${i}" ${labType===i?'selected':''}>${n}</option>`).join('')}</select></div>
 <input id="findLab" type="search" placeholder="Buscar por nome" aria-label="Buscar por nome" oninput="listLab()"><div class="row multi"><button onclick="pickAll()">Marcar lista</button><button id="batch" onclick="batchLab()">Editar lote</button></div><div id="catalogList"></div></section>
 <section id="labForm"></section><section class="proof"><small>Prévia no jogo</small><div id="previewCard"></div><div id="notice" role="status"></div><button class="primary" id="commitLab" onclick="saveLab()">Salvar no navegador</button><button id="testLab" onclick="tryCard()">Testar em duelo</button><p>O teste coloca a carta na sua mão inicial e não conta no histórico do personagem.</p></section></div>
 <nav class="labFoot"><span id="customCount"></span><button onclick="resetLab('group')">Restaurar clã</button><button onclick="resetLab('prior')">Vampiros anteriores</button><button onclick="resetLab('all')">Limpar ajustes locais</button></nav></section>`
 openLab(labId)
}
function filtered(){return cards.filter(k=>k.c===labClan&&k.t===labType&&fold(k.n).includes(fold($('#findLab').value)))}
function filterLab(){
 if(!discardOK()){$('#lc').value=labClan;$('#lt').value=labType;return}
 labClan=+$('#lc').value;labType=+$('#lt').value;chosen.clear();$('#findLab').value='';openLab(filtered()[0].id)
}
function pickAll(){
 let list=filtered(),remove=list.every(k=>chosen.has(k.id))
 for(let k of list)if(remove)chosen.delete(k.id);else chosen.add(k.id)
 listLab()
}
function listLab(){
 const list=$('#catalogList'),pos=list.scrollTop
 list.innerHTML=filtered().map(k=>`<div class="pickRow ${k.id===labId?'active':''}"><input type="checkbox" aria-label="Marcar ${esc(k.n)}" ${chosen.has(k.id)?'checked':''} onchange="if(this.checked)chosen.add(${k.id});else chosen.delete(${k.id});listLab()"><button onclick="if(discardOK())openLab(${k.id})"><span>${edits[k.id]?'◆ ':''}${esc(k.n)}</span><b>${k.pending?'…':k.t===2?'✦':stats(k).cost+'/'+(k.t?stats(k).block:stats(k).power)}</b></button></div>`).join('')||'<p>Nenhum resultado.</p>'
 list.scrollTop=pos
 $('#batch').textContent='Editar lote ('+chosen.size+')';$('#batch').disabled=!chosen.size
 $('#customCount').textContent=Object.keys(edits).length+(Object.keys(edits).length===1?' ajuste local':' ajustes locais')+' · 480 cartas'
}
function openLab(id){
 labId=id;dirty=false
 let k=cards[id],o=official[id]
 labDraft=edits[id]?.prior?readSpec(k):{...(edits[id]||readSpec(k))}
 if(edits[id]?.prior)labDraft.special=Boolean(extra(k)&&extra(k)===extra(o))
 listLab()
 const active=$('#catalogList .active'),scroll=$('#catalogList')
 if(active){const a=active.getBoundingClientRect(),b=scroll.getBoundingClientRect();if(a.top<b.top||a.bottom>b.bottom)scroll.scrollTop+=a.top-b.top-b.height/2}
 $('#labForm').innerHTML=`<small>${clans[k.c]} · ${types[k.t]} · #${id+1}</small><label>Nome da carta<input maxlength="36" value="${esc(k.n)}" oninput="changeLab('name',this.value)"></label>
 <div class="nums">${keysFor(k.t).map(key=>`<label>${fields[key]}<input type="number" min="0" max="40" step="1" value="${labDraft[key]}" oninput="changeLab('${key}',this.valueAsNumber)"></label>`).join('')}</div>
 <label class="check"><input type="checkbox" ${labDraft.lock?'checked':''} onchange="changeLab('lock',this.checked)">Não pode atacar no próximo turno</label>
 ${extra(o)?`<label class="check"><input type="checkbox" ${labDraft.special?'checked':''} onchange="changeLab('special',this.checked)">${esc(extra(o))}</label>`:''}
 <div class="row"><button onclick="document.querySelector('#picture').click()">Trocar arte</button><input hidden type="file" id="picture" accept="image/png,image/jpeg,image/webp" onchange="changePicture(this)"><button onclick="changeLab('picture','')">Arte original</button></div>
 <details><summary>Comparar versões</summary><p><b>Publicada</b> · ${esc(o.d)}</p><p><b>Anterior</b> · ${esc(legacy[id].d)}</p></details>
 <div class="row"><button onclick="openLab(labId)">Cancelar edição</button><button onclick="resetLab('one')">Restaurar carta</button></div>`
 previewLab()
}
function changeLab(key,value){labDraft[key]=value;dirty=true;previewLab()}
function previewLab(){
 let el=$('#previewCard'),s=labDraft,o=official[labId],old=art[labId]
 try{
 validate(labId,s)
 let k=makeCard(labId,s)
 art[labId]=s.picture||art0[labId]
 el.innerHTML=card(k)
 $('#commitLab').disabled=!dirty;$('#testLab').disabled=k.pending
 notice(dirty?'Prévia · alterações não salvas':edits[labId]?'Ajuste local ativo':o.pending?'Defina um efeito para ativar':'Versão publicada')
 }catch(e){notice(e.message,true);$('#commitLab').disabled=$('#testLab').disabled=true}
 finally{art[labId]=old}
}
function saveLab(){
 attempt(()=>{commitLab(changedMap([labId],()=>({...labDraft})),labDraft.name);openLab(labId);notice('Salvo. O valor já vale nos seus duelos.')})
}
async function changePicture(input){
 let f=input.files[0],key=labId;if(!f)return
 try{
 if(!['image/webp','image/png','image/jpeg'].includes(f.type)||f.size>12000000)throw Error()
 let img=await createImageBitmap(f),cv=document.createElement('canvas'),ctx=cv.getContext('2d')
 cv.width=560;cv.height=336;let scale=Math.max(560/img.width,336/img.height)
 ctx.drawImage(img,(560-img.width*scale)/2,(336-img.height*scale)/2,img.width*scale,img.height*scale);img.close()
 if(key===labId&&input.isConnected)changeLab('picture',cv.toDataURL('image/webp',.82))
 }catch{notice('Escolha uma ilustração PNG, JPEG ou WebP de até 12 MB.',true)}
 input.value=''
}
function batchLab(){
 if(!discardOK()||!chosen.size)return
 popup('Editar '+chosen.size+' cartas',`<p>${clans[labClan]} · ${types[labType]} · Os campos vazios mantêm o valor de cada carta.</p>
 <div class="nums">${keysFor(labType).map(key=>`<label>${fields[key]}<input type="number" id="m_${key}" min="0" max="40" placeholder="Manter"></label>`).join('')}</div>
 <p><label>Impedir o próprio ataque seguinte<select id="mlock"><option value="">Manter</option><option value="1">Sim</option><option value="0">Não</option></select></label></p>
 <div id="batchError" role="alert"></div><button class="primary" onclick="applyBatch()">Salvar lote</button>`)
}
function applyBatch(){
 try{
 let patch={}
 for(const key of keysFor(labType)){let el=$('#m_'+key);if(!el.validity.valid)throw Error('Revise os números.');if(el.value!=='')patch[key]=el.valueAsNumber}
 if($('#mlock').value!=='')patch.lock=$('#mlock').value==='1'
 if(!Object.keys(patch).length)throw Error('Preencha pelo menos um campo.')
 let n=chosen.size
 commitLab(changedMap(chosen,(id,s)=>({...s.prior?{...readSpec(cards[id]),special:false}:s,...patch})),n+' cartas de '+types[labType])
 modal.close();chosen.clear();openLab(labId);notice('Lote salvo · '+n+' cartas')
 }catch(e){$('#batchError').textContent=e.message}
}
function resetLab(mode){
 const ids=mode==='one'?[labId]:official.filter(k=>mode==='all'||k.c===(mode==='prior'?0:labClan)).map(k=>k.id)
 if(!confirm(mode==='prior'?'Voltar às versões antigas das 120 cartas de Vampiro neste navegador? 13 voltarão a ficar em revisão.':'Restaurar a versão publicada de '+ids.length+' carta(s)?'))return
 attempt(()=>{
 commitLab(changedMap(ids,id=>({...readSpec(official[id]),prior:mode==='prior'})),mode==='prior'?'Vampiros anteriores':'Restauração de '+ids.length+' cartas')
 openLab(labId);notice('Versão restaurada.')
 })
}
function labHistory(){
 popup('Histórico local',undoLab.length?`<button onclick="undoChange()">Desfazer última alteração</button>`+undoLab.map(r=>'<p>'+esc(r.date)+' · '+esc(r.title)+'</p>').join(''):'<p>Nenhum ajuste salvo.</p>')
}
function undoChange(){
 if(!discardOK())return
 modal.close();attempt(()=>{commitLab(undoLab[0].map,'',true);openLab(labId);notice('Alteração desfeita.')})
}
function downloadLab(){
 let file=new Blob([JSON.stringify({format:'hv-1',map:edits,catalog:cards.map(({id,c,t,n,d})=>({id,c,t,n,d}))},null,2)],{type:'application/json'})
 let a=document.createElement('a');a.href=URL.createObjectURL(file);a.download='balanceamento-hv.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),10000)
}
async function importLab(input){
 const f=input.files[0];if(!f)return
 input.value=''
 try{
 if(f.size>6000000)throw Error('Arquivo maior que 6 MB.')
 let data=JSON.parse(await f.text())
 if(data.format!=='hv-1')throw Error('Escolha um arquivo JSON exportado pela oficina.')
 validateSet(data.map)
 if(!input.isConnected||!confirm('Substituir os ajustes locais pelos '+Object.keys(data.map).length+' ajustes deste arquivo?'))return
 commitLab(data.map,'Importação');openLab(labId);notice('Importação concluída.')
 }catch(e){notice(e.message,true)}
}
let returnFromTest
function tryCard(){
 if($('#testLab').disabled)return
 let k=makeCard(labId,labDraft)
 returnFromTest={clan,profile,rival,s:{...labDraft},dirty}
 testing=true;clan=labClan;profile=null
 cards[labId]=k;art[labId]=labDraft.picture||art0[labId]
 begin()
}
function testPlayers(){
 let deck=preset(clan).map(id=>cards[id])
 let item=cards[labId],at=deck.findIndex(k=>k.id===labId)
 deck.splice(at<0?deck.findIndex(k=>k.t===item.t):at,1)
 let a=player(clan,[item,...deck]),b=player(rival,preset(rival).map(id=>cards[id]))
 const front=(p,k)=>p.deck.unshift(...p.deck.splice(p.deck.indexOf(k),1))
 front(a,item)
 if(item.t===1)front(b,b.deck.find(k=>k.t===0))
 if(item.t===2)front(a,a.deck.find(k=>k.t===0))
 return [a,b]
}
function leaveTest(){
 const r=returnFromTest
 syncLab();clan=r.clan;profile=r.profile;rival=r.rival
 editor(true);labDraft=r.s;dirty=r.dirty;previewLab()
}
