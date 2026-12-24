const K='wha-progress-v1';
let P;try{P=JSON.parse(localStorage.getItem(K))||{}}catch(e){P={}}
P.seen=P.seen||{};P.best=P.best||{};P.known=P.known||{};P.unit=P.unit||0;P.badges=P.badges||{};
const save=()=>localStorage.setItem(K,JSON.stringify(P));
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let cur=Math.min(P.unit,UNITS.length-1),markers=[],layer;
const map=L.map('map',{worldCopyJump:true,minZoom:2}).setView([25,40],2);
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:18,attribution:'&copy; OpenStreetMap contributors'}).addTo(map);
layer=L.layerGroup().addTo(map);
const tl=$('#tl');tl.max=UNITS.length-1;
$('#tlTicks').innerHTML=UNITS.map((u,i)=>`<span data-i="${i}">${u.id=='f'?'Found.':u.id.replace('u','U').replace('U8','U8–9')}</span>`).join('');
$('#tlTicks').onclick=e=>{const i=e.target.dataset.i;if(i!=null)setUnit(+i)};
tl.oninput=()=>setUnit(+tl.value);
function setUnit(i,keep){cur=i;P.unit=i;save();tl.value=i;const u=UNITS[i];
 $('#tlName').textContent=u.name;$('#tlSpan').textContent=u.span;$('#unitIntro').textContent=u.intro;
 document.querySelectorAll('#tlTicks span').forEach((s,j)=>s.classList.toggle('on',j==i));
 layer.clearLayers();markers=u.e.map((e,j)=>L.circleMarker([e[2],e[3]],{radius:9,color:'#fff',weight:2,fillColor:u.color,fillOpacity:.95}).bindTooltip(e[0]).on('click',()=>guideTo(j)).addTo(layer));
 if(!keep){map.flyTo(u.center,u.zoom,{duration:.6});placeGuide(u.center)}$('#detail').hidden=true;renderSum();renderEvents();renderStudy();}
function renderEvents(sel){const u=UNITS[cur];
 $('#events').innerHTML=u.e.map((e,j)=>`<li data-j="${j}" class="${sel===j?'on':''}"><span class="dot" style="background:${u.color}"></span><span><b>${esc(e[0])}</b><small>${esc(e[1])}</small></span>${P.seen[u.id+j]?'<span class="seen">✓</span>':''}</li>`).join('');}
$('#events').onclick=e=>{const li=e.target.closest('li');if(li)show(+li.dataset.j,true)};
function show(j,fly){const u=UNITS[cur],e=u.e[j],x=EX[u.id+j]||{};P.seen[u.id+j]=1;save();
 const d=$('#detail');d.hidden=false;
 const rel=(x.r||[]).map(r=>{const t=ref(r);return t?`<button class="chip" data-r="${t.i},${t.j}">${esc(UNITS[t.i].e[t.j][0])}${t.i!=cur?` <small>${esc(UNITS[t.i].id=='f'?'Found.':UNITS[t.i].name.split(':')[0])}</small>`:''}</button>`:''}).join('');
 d.innerHTML=`<h2>${esc(e[0])}</h2><div class="muted"><b>${esc(e[1])}</b></div>${(x.p||[e[4]]).map(t=>`<p>${esc(t)}</p>`).join('')}
 ${x.ap?`<div class="ap"><b>Why it matters for the exam</b>${esc(x.ap)}</div>`:''}
 ${x.qt?`<blockquote>“${esc(x.qt[0])}”<cite>${esc(x.qt[1])}</cite></blockquote>`:''}
 <dl><dt>Key people</dt><dd>${esc(e[5])}</dd><dt>Causes</dt><dd>${esc(e[6])}</dd><dt>Effects</dt><dd>${esc(e[7])}</dd></dl>
 ${x.t?`<h4>Key terms</h4><ul class="terms">${x.t.map(t=>`<li><b>${esc(t[0])}</b> — ${esc(t[1])}</li>`).join('')}</ul>`:''}
 ${rel?`<h4>Connections</h4><div class="chips">${rel}</div>`:''}
 ${x.c?`<h4>Check yourself</h4>${x.c.map((q,k)=>`<div class="cy" data-k="${k}"><div class="cyq">${k+1}. ${esc(q[0])}</div>${q[1].map((c,m)=>`<button class="cyc" data-m="${m}">${esc(c)}</button>`).join('')}<div class="cyf"></div></div>`).join('')}`:''}`;
 d.querySelectorAll('.chip').forEach(b=>b.onclick=()=>{const[i,k]=b.dataset.r.split(',').map(Number);if(i!=cur)setUnit(i,true);show(k,true);d.scrollIntoView({block:'start'})});
 d.querySelectorAll('.cy').forEach(box=>{const q=x.c[+box.dataset.k];box.querySelectorAll('.cyc').forEach(b=>b.onclick=()=>{const m=+b.dataset.m,ok=m==q[2];
  box.querySelectorAll('.cyc').forEach((y,n)=>{y.disabled=true;if(n==q[2])y.classList.add('ok')});if(!ok)b.classList.add('bad');
  box.querySelector('.cyf').innerHTML=`<b class="${ok?'g':'r'}">${ok?'✓ Correct.':'✗ Not quite.'}</b> ${esc(q[3])}`})});
 if(fly){map.flyTo([e[2],e[3]],Math.max(map.getZoom(),4),{duration:.5});placeGuide([e[2],e[3]])}markers[j].openTooltip();renderEvents(j);
 $('.panel').scrollTop=0;if(innerWidth<=800&&fly)d.scrollIntoView({behavior:'smooth',block:'start'});renderProg();}
function ref(r){let id,k;if(r.includes(':'))[id,k]=r.split(':');else{id=r.replace(/\d+$/,'');k=r.slice(id.length)}const i=UNITS.findIndex(u=>u.id==id);return i<0||!UNITS[i].e[+k]?null:{i,j:+k}}
function renderSum(){const u=UNITS[cur],s=SUM[u.id];$('#sum').innerHTML=s?`<details class="sumcard"><summary>📋 Unit review</summary><p>${esc(s.big)}</p><b>Know for the exam</b><ul>${s.know.map(k=>`<li>${esc(k)}</li>`).join('')}</ul><div class="muted">Themes: ${esc(s.themes)}</div></details>`:''}
// tabs
function tab(m){[['map','#tabMap','#mapView'],['study','#tabStudy','#studyView'],['badges','#tabBadges','#badgeView']].forEach(([k,t,v])=>{$(t).classList.toggle('on',m==k);$(v).hidden=m!=k});if(m=='badges')renderShelf();if(m=='map')setTimeout(()=>map.invalidateSize(),50)}
$('#tabMap').onclick=()=>tab('map');$('#tabStudy').onclick=()=>tab('study');$('#tabBadges').onclick=()=>tab('badges');
// study
let mode='flash',fi=0,qs=null;
$('#mFlash').onclick=()=>{mode='flash';renderStudy()};$('#mQuiz').onclick=()=>{mode='quiz';qs=null;renderStudy()};
function renderStudy(){$('#mFlash').classList.toggle('on',mode=='flash');$('#mQuiz').classList.toggle('on',mode=='quiz');
 $('#flash').hidden=mode!='flash';$('#quiz').hidden=mode!='quiz';const u=UNITS[cur];
 $('#best').textContent=P.best[u.id]!=null?`Best quiz: ${P.best[u.id]}/${u.q.length}`:'No quiz yet';
 if(mode=='flash'){fi=Math.min(fi,u.e.length-1);flash()}else{if(!qs||qs.u!=cur)startQuiz();quiz()}renderProg();}
function flash(){const u=UNITS[cur],e=u.e[fi],k=P.known[u.id+fi];
 $('#flash').innerHTML=`<div class="muted" style="margin-bottom:6px">${esc(u.name)} · card ${fi+1} of ${u.e.length} · tap to flip</div>
 <div class="fc" id="fc"><div class="fc-in"><div class="fc-f"><h2>${esc(e[0])}</h2><p class="muted">What happened, why, and why it matters?</p></div>
 <div class="fc-b"><b>${esc(e[1])}</b><p>${esc(e[4])}</p><small><b>Effect:</b> ${esc(e[7])}</small></div></div></div>
 <div class="row"><button class="btn ghost" id="fPrev" ${fi==0?'disabled':''}>‹ Prev</button><button class="btn ${k?'':'ghost'}" id="fKnow">${k?'✓ Known':'Mark known'}</button><button class="btn ghost" id="fNext" ${fi==u.e.length-1?'disabled':''}>Next ›</button></div>`;
 $('#fc').onclick=()=>$('#fc').classList.toggle('flip');
 $('#fPrev').onclick=()=>{fi--;flash()};$('#fNext').onclick=()=>{fi++;flash()};
 $('#fKnow').onclick=()=>{const id=u.id+fi;P.known[id]=P.known[id]?0:1;save();flash();renderProg()};}
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
function mkItems(qq){return shuf(qq).map(q=>({q:q[0],x:q[3],ch:shuf(q[1].map((c,j)=>({c,ok:j==q[2]})))}))}
function startQuiz(sub){const u=UNITS[cur];qs={u:cur,i:0,score:0,retry:!!sub,log:[],items:sub||mkItems(u.q)}}
function quiz(){const u=UNITS[cur],z=$('#quiz');
 if(qs.i>=qs.items.length){const s=qs.score,n=qs.items.length;if(!qs.retry&&(P.best[u.id]==null||s>P.best[u.id]))P.best[u.id]=s;let newB=!qs.retry&&s==n&&n>0&&!P.badges[u.id];if(newB)P.badges[u.id]=Date.now();save();if(newB)setTimeout(()=>celebrate(u),300);
  const wrong=qs.log.filter(l=>!l.ok);
  z.innerHTML=`<div class="big">${s} / ${n}</div><p style="text-align:center">${qs.retry?'Retry round. ':''}${s==n?'Perfect! 🎉':s>=n*.7?'Nice work!':'Keep studying — try again!'}</p>
  <h3>Review</h3><ol class="rev">${qs.log.map(l=>`<li class="${l.ok?'rok':'rbad'}"><div class="rq"><span class="mk ${l.ok?'g':'r'}">${l.ok?'✓':'✗'}</span>${esc(l.it.q)}</div>
  <div>Your answer: <b class="${l.ok?'g':'r'}">${esc(l.pick)}</b></div>${l.ok?'':`<div>Correct: <b class="g">${esc(l.right)}</b></div>`}<div class="muted">${esc(l.it.x)}</div></li>`).join('')}</ol>
  <div class="row" style="justify-content:center;flex-wrap:wrap">${wrong.length?`<button class="btn" id="qWrong">Retry wrong answers (${wrong.length})</button>`:''}<button class="btn ${wrong.length?'ghost':''}" id="qAgain">New full quiz</button></div>`;
  $('#qAgain').onclick=()=>{startQuiz();quiz();z.scrollIntoView({block:'start'})};
  if(wrong.length)$('#qWrong').onclick=()=>{startQuiz(shuf(wrong.map(l=>({q:l.it.q,x:l.it.x,ch:shuf(l.it.ch)}))));quiz();z.scrollIntoView({block:'start'})};
  $('#best').textContent=`Best quiz: ${P.best[u.id]!=null?P.best[u.id]+'/'+u.q.length:'—'}`;renderProg();return}
 const it=qs.items[qs.i];
 z.innerHTML=`<div class="qhead"><span class="muted">Question ${qs.i+1} of ${qs.items.length}${qs.retry?' · retry':''}</span><span class="score">✓ ${qs.score} &nbsp; ✗ ${qs.i-qs.score}</span></div><div class="bar"><i style="width:${qs.i/qs.items.length*100}%"></i></div>
 <div class="qq">${esc(it.q)}</div>${it.ch.map((c,j)=>`<button class="ch" data-j="${j}"><span class="mk"></span><span>${esc(c.c)}</span></button>`).join('')}<div id="fbk"></div>`;
 z.querySelectorAll('.ch').forEach(b=>b.onclick=()=>{const c=it.ch[+b.dataset.j];if(c.ok)qs.score++;
  qs.log.push({it,ok:c.ok,pick:c.c,right:it.ch.find(y=>y.ok).c});
  z.querySelectorAll('.ch').forEach((x,j)=>{x.disabled=true;if(it.ch[j].ok){x.classList.add('ok');x.querySelector('.mk').textContent='✓'}});if(!c.ok){b.classList.add('bad');b.querySelector('.mk').textContent='✗'}
  z.querySelector('.score').innerHTML=`✓ ${qs.score} &nbsp; ✗ ${qs.i+1-qs.score}`;
  $('#fbk').innerHTML=`<div class="fb"><b class="${c.ok?'g':'r'}">${c.ok?'✓ Correct!':'✗ Not quite.'}</b> ${esc(it.x)}</div><div class="row" style="justify-content:flex-end"><button class="btn" id="qNext">${qs.i==qs.items.length-1?'See results':'Next ›'}</button></div>`;
  $('#qNext').onclick=()=>{qs.i++;quiz()}});}
function renderProg(){$('#prog').innerHTML=UNITS.map(u=>{const seen=u.e.filter((_,j)=>P.seen[u.id+j]).length,kn=u.e.filter((_,j)=>P.known[u.id+j]).length,b=P.best[u.id];
 return `<div class="prow"><div><b>${esc(u.name.split(':')[0])}</b><span class="muted">${seen}/${u.e.length} explored · ${kn} known · quiz ${b==null?'—':b+'/'+u.q.length}</span></div><div class="bar"><i style="width:${(seen+kn+(b||0))/(u.e.length*2+u.q.length)*100}%"></i></div></div>`}).join('')}
$('#reset').onclick=()=>{if(confirm('Reset all progress?')){P={seen:{},best:{},known:{},badges:{},unit:cur};save();renderStudy();renderEvents();renderShelf()}};
// badges
function renderShelf(){const got=UNITS.filter(u=>P.badges[u.id]).length;$('#bCount').textContent=got?`${got}/${UNITS.length}`:'';
 $('#shelf').innerHTML=UNITS.map(u=>{const has=!!P.badges[u.id],lbl=u.id=='f'?'Foundations':u.name.split(':')[0];
 return `<div class="bcard ${has?'got':'lock'}">${badgeSVG(u,!has)}<b>${esc(BADGE_NAMES[u.id])}</b><small>${has?'Earned · '+esc(lbl):'Score 10/10 on '+esc(lbl)}</small></div>`}).join('')}
function celebrate(u){const d=$('#unlock');
 d.innerHTML=`<div class="ubox" role="dialog" aria-modal="true" aria-label="Badge unlocked"><div class="conf">${Array.from({length:18},(_,i)=>`<i style="--x:${(i*37%100)}%;--d:${(i%6)*.12}s;--c:${['#f08a7e','#f0b43c','#7aa35a','#4f8fb5','#b35a7a'][i%5]}"></i>`).join('')}</div>
 <div class="ukick">Badge unlocked!</div>${badgeSVG(u,false,'bsvg ubig')}<h2>${esc(BADGE_NAMES[u.id])}</h2><p class="muted">Perfect 10/10 on ${esc(u.id=='f'?'Foundations':u.name.split(':')[0])}.</p>
 <div class="row" style="justify-content:center"><button class="btn" id="uShelf">See my badges</button><button class="btn ghost" id="uClose">Keep going</button></div></div>`;
 d.hidden=false;renderShelf();const close=()=>{d.hidden=true;d.innerHTML=''};$('#uClose').onclick=close;$('#uShelf').onclick=()=>{close();tab('badges')};d.onclick=e=>{if(e.target==d)close()};$('#uClose').focus()}
// guide
const RM=matchMedia('(prefers-reduced-motion: reduce)');
const LINES=["Hold on, let's learn about this part!","Ooh, this spot is important!","Follow me, explorer!","Let's dig into this one!","Here's a big moment in history!"];let li=0,gBusy=0,gTimer;
const guide=L.marker(UNITS[cur].center,{icon:L.divIcon({className:'guide',html:`<div class="gwrap"><div class="bubble" hidden></div>${GUIDE_SVG}</div>`,iconSize:[40,54],iconAnchor:[20,52]}),interactive:false,keyboard:false,zIndexOffset:1000}).addTo(map);
function placeGuide(ll){guide.setLatLng(ll)}
function say(t){const b=guide.getElement()&&guide.getElement().querySelector('.bubble');if(!b)return;b.textContent=t;b.hidden=false;clearTimeout(gTimer);gTimer=setTimeout(()=>b.hidden=true,2400)}
function guideTo(j){const u=UNITS[cur],e=u.e[j],to=L.latLng(e[2],e[3]),from=guide.getLatLng(),line=LINES[li++%LINES.length];
 const z=Math.max(map.getZoom(),4);if(RM.matches){placeGuide(to);map.setView(to,z,{animate:false});say(line);show(j);return}
 const tk=++gBusy,el=guide.getElement();el&&el.classList.add('walk');if(to.lng<from.lng)el&&el.classList.add('flip');else el&&el.classList.remove('flip');
 say(line);map.flyTo(to,z,{duration:1});const t0=performance.now(),D=1000;
 (function step(t){if(tk!=gBusy)return;let k=Math.min(1,(t-t0)/D);k=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;guide.setLatLng([from.lat+(to.lat-from.lat)*k,from.lng+(to.lng-from.lng)*k]);
  if(k<1)requestAnimationFrame(step);else{el&&el.classList.remove('walk');show(j)}})(t0)}
renderShelf();
setUnit(cur);
