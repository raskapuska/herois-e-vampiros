const vm=require('node:vm'),fs=require('fs'),assert=require('assert')
const src=['cartas','motor','duelo','revisao','editor','pack21','arena2'].map(f=>fs.readFileSync(__dirname+'/'+f+'.js','utf8')).join('\n')
function instance(c){
 const noop=()=>{},d={setAttribute:noop,pause:noop,querySelector:s=>s===".arena"?null:d,classList:{toggle:noop},style:{setProperty:noop},addEventListener:noop,close:noop,showModal:noop,insertAdjacentHTML:noop}
 let ctx=vm.createContext({crypto:require('crypto').webcrypto,matchMedia:()=>({matches:true}),location:{hash:''},document:{addEventListener:noop,documentElement:d,querySelector:()=>d,querySelectorAll:()=>[]},window:{},Audio:class{play(){return Promise.resolve()}pause(){}},art:{},localStorage:{getItem:()=>null,setItem:noop},console,performance,setTimeout:noop,setInterval:noop,clearTimeout:noop,clearInterval:noop})
 let f=code=>vm.runInContext(code,ctx)
 f(src+';showChanges=()=>{};paintClock=()=>{};clan='+c+';let queue=[];send=m=>queue.push(JSON.stringify(m));')
 return f
}
const a=instance(0),b=instance(1)
function tx(p,q){for(let m of p('queue.splice(0)'))q('receive('+m+')')}
for(let i=0;i<36;i++){
 a('clan='+i%4+';g=null;net=null;newNet(true);net.ready=true')
 b('clan='+((i>>2)%4)+';g=null;net=null;newNet(false);net.ready=true')
 for(let [p,q] of [[b,a],[a,b]])p("send({t:'hello',version:230,c:clan,name:'Peer',ids:decks[clan]})")
 tx(b,a);tx(a,b)
 for(let p of [a,b])p('net.intro=false;onlinePhase()')
 for(let j=0;j<230;j++){
 assert.equal(a('g.phase'),b('g.phase'))
 assert.equal(a('g.p[1].hp'),b('g.p[0].hp'))
 assert.equal(a('g.p[0].hp'),b('g.p[1].hp'))
 if(a('g.end'))break
 if(a('g.phase===4')){for(let p of [a,b])p('advance(g);onlinePhase()');continue}
 if(a('!legal(g).length'))a('commitMove(null)')
 else (a('actor(g)')?b:a)('localMove(bot(g))')
 tx(b,a);tx(a,b)
 }
 assert(a('g.end')&&b('g.end'))
 for(let p of [a,b])p('outcome();rematch()')
 tx(a,b);tx(b,a);tx(a,b);assert(!a('g.end')&&!b('g.end'))
}
console.log('36 duels & rematches ok')
// Simula um convidado que terminou a animação antes do anfitrião.
function setup(){
 a('g=null;net=null;newNet(true);net.ready=true;roll=()=>0;queue=[]')
 b('g=null;net=null;newNet(false);net.ready=true;queue=[]')
 for(let p of [a,b])p("send({t:'hello',version:230,c:clan,name:'Peer',ids:decks[clan]})")
 tx(b,a);tx(a,b)
 for(let p of [a,b])p('net.intro=false;onlinePhase()')
 tx(b,a)
}
setup()
for(let i=0;i<3;i++){a('commitMove(null)');tx(a,b);tx(b,a)}
a('g.p[1].hand=[cards[fixedDecks[rival][1]]]')
b('g.p[0].hand=[cards[fixedDecks[clan][1]]];advance(g);onlinePhase();localMove(legal(g)[0])')
tx(b,a)
assert(a('net.inbox.has(net.seq)'))
a('advance(g);onlinePhase()')
tx(a,b);tx(b,a)
assert(a('g.phase===1')&&b('g.phase===1&&!net.pending'))
// Perda de escolha, resposta e confirmação em sequência.
setup()
a('commitMove(null)');tx(a,b);tx(b,a)
a('commitMove(null)');tx(a,b);tx(b,a)
a('commitMove(null)');tx(a,b);tx(b,a)
for(let p of [a,b])p('advance(g);g.p[g.active].hand=[cards[fixedDecks[g.p[g.active].c][1]]];onlinePhase()')
tx(b,a)
b('localMove(legal(g)[0]);queue=[];retry23(net)')
tx(b,a);a('queue=[];retry23(net)');tx(a,b)
b('queue=[]');a('retry23(net)');tx(a,b);tx(b,a)
assert(a('net.outbox.size===0&&g.phase===1'))
assert(b('!net.pending&&g.phase===1'))
assert.equal(a('g.played[0].id'),b('g.played[0].id'))
console.log('Transição, reenvio e confirmação sem duplicação OK')
