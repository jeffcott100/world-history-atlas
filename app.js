const K='wha-progress-v1';
let P;try{P=JSON.parse(localStorage.getItem(K))||{}}catch(e){P={}}
P.seen=P.seen||{};P.best=P.best||{};P.known=P.known||{};P.unit=P.unit||0;
const save=()=>localStorage.setItem(K,JSON.stringify(P));
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let cur=Math.min(P.unit,UNITS.length-1),markers=[],layer;
const map=L.map('map',{worldCopyJump:true,minZoom:2}).setView([25,40],2);
L.tileLayer('https://{s}.basemap.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png',{subdomains:'abcd',maxZoom:18,attribution:'&copy; OpenStreetMap contributors &copy; CARTO'}).addTo(map);
layer=L.layerGroup().addTo(map);
const tl=$('#tl');tl.max=UNITS.length-1;
$('#tlTicks').innerHTML=UNITS.map((u,i)=>`<span data-i="${i}">${u.id=='f'?'Found.':u.id.replace('u','U').replace('U8','U8–9')}</span>`).join('');
$('#tlTicks').onclick=e=>{const i=e.target.dataset.i;if(i!=null)setUnit(+i)};
tl.oninput=()=>setUnit(+tl.value);
function setUnit(i){cur=i;P.unit=i;save();tl.value=i;const u=UNITS[i];
 $('#tlName').textContent=u.name;$('#tlSpan').textContent=u.span;$('#unitIntro').textContent=u.intro;
 document.querySelectorAll('#tlTicks span').forEach((s,j)=>s.classList.toggle('on',j==i));
 layer.clearLayers();markers=u.e.map((e,j)=>L.circleMarker([e[2],e[3]],{radius:9,color:'#fff',weight:2,fillColor:u.color,fillOpacity:.95}).bindTooltip(e[0]).on('click',()=>show(j)).addTo(layer));
 map.flyTo(u.center,u.zoom,{duration:.6});$('#detail').hidden=true;renderEvents();renderStudy();}
function renderEvents(sel){const u=UNITS[cur];
 $('#events').innerHTML=u.e.map((e,j)=>`<li data-j="${j}" class="${sel===j?'on':''}"><span class="dot" style="background:${u.color}"></span><span><b>${esc(e[0])}</b><small>${esc(e[1])}</small></span>${P.seen[u.id+j]?'<span class="seen">✓</span>':''}</li>`).join('');}
$('#events').onclick=e=>{const li=e.target.closest('li');if(li)show(+li.dataset.j,true)};
function show(j,fly){const u=UNITS[cur],e=u.e[j];P.seen[u.id+j]=1;save();
 const d=$('#detail');d.hidden=false;
 d.innerHTML=`<h2>${esc(e[0])}</h2><div class="muted"><b>${esc(e[1])}</b></div><p>${esc(e[4])}</p><dl><dt>Key people</dt><dd>${esc(e[5])}</dd><dt>Causes</dt><dd>${esc(e[6])}</dd><dt>Effects</dt><dd>${esc(e[7])}</dd></dl>`;
 if(fly)map.flyTo([e[2],e[3]],Math.max(map.getZoom(),4),{duration:.5});markers[j].openTooltip();renderEvents(j);
 $('.panel').scrollTop=0;if(innerWidth<=800&&fly)d.scrollIntoView({behavior:'smooth',block:'start'});renderProg();}
// tabs
function tab(m){$('#tabMap').classList.toggle('on',m=='map');$('#tabStudy').classList.toggle('on',m!='map');$('#mapView').hidden=m!='map';$('#studyView').hidden=m=='map';if(m=='map')setTimeout(()=>map.invalidateSize(),50)}
$('#tabMap').onclick=()=>tab('map');$('#tabStudy').onclick=()=>tab('study');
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
function startQuiz(){const u=UNITS[cur];qs={u:cur,i:0,score:0,ans:null,items:shuf(u.q).map(q=>({q:q[0],x:q[3],ch:shuf(q[1].map((c,j)=>({c,ok:j==q[2]})))}))}}
function quiz(){const u=UNITS[cur],z=$('#quiz');
 if(qs.i>=qs.items.length){const s=qs.score,n=qs.items.length;if(P.best[u.id]==null||s>P.best[u.id])P.best[u.id]=s;save();
  z.innerHTML=`<div class="big">${s} / ${n}</div><p style="text-align:center">${s==n?'Perfect! 🎉':s>=n*.7?'Nice work!':'Keep studying — try again!'}</p><div class="row" style="justify-content:center"><button class="btn" id="qAgain">Try again</button></div>`;
  $('#qAgain').onclick=()=>{startQuiz();quiz()};$('#best').textContent=`Best quiz: ${P.best[u.id]}/${n}`;renderProg();return}
 const it=qs.items[qs.i];
 z.innerHTML=`<div class="muted">Question ${qs.i+1} of ${qs.items.length} · Score ${qs.score}</div><div class="bar"><i style="width:${qs.i/qs.items.length*100}%"></i></div>
 <div class="qq">${esc(it.q)}</div>${it.ch.map((c,j)=>`<button class="ch" data-j="${j}">${esc(c.c)}</button>`).join('')}<div id="fbk"></div>`;
 z.querySelectorAll('.ch').forEach(b=>b.onclick=()=>{const c=it.ch[+b.dataset.j];if(c.ok)qs.score++;
  z.querySelectorAll('.ch').forEach((x,j)=>{x.disabled=true;if(it.ch[j].ok)x.classList.add('ok')});if(!c.ok)b.classList.add('bad');
  $('#fbk').innerHTML=`<div class="fb"><b>${c.ok?'✅ Correct!':'❌ Not quite.'}</b> ${esc(it.x)}</div><div class="row" style="justify-content:flex-end"><button class="btn" id="qNext">${qs.i==qs.items.length-1?'See score':'Next ›'}</button></div>`;
  $('#qNext').onclick=()=>{qs.i++;quiz()}});}
function renderProg(){$('#prog').innerHTML=UNITS.map(u=>{const seen=u.e.filter((_,j)=>P.seen[u.id+j]).length,kn=u.e.filter((_,j)=>P.known[u.id+j]).length,b=P.best[u.id];
 return `<div class="prow"><div><b>${esc(u.name.split(':')[0])}</b><span class="muted">${seen}/${u.e.length} explored · ${kn} known · quiz ${b==null?'—':b+'/'+u.q.length}</span></div><div class="bar"><i style="width:${(seen+kn+(b||0))/(u.e.length*2+u.q.length)*100}%"></i></div></div>`}).join('')}
$('#reset').onclick=()=>{if(confirm('Reset all progress?')){P={seen:{},best:{},known:{},unit:cur};save();renderStudy();renderEvents()}};
setUnit(cur);
