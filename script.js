{
/* ---------- Content you may want to edit ---------- */
const TIERS=[
  {id:'near',  name:'Near-term',      v:'£366m', gdc:366, homes:'1,252 homes', note:'Eight schemes, with planning in 12 months.'},
  {id:'medium',name:'Medium-term',    v:'£562m', gdc:562, homes:'2,168 homes', note:'Ten schemes, with planning in 24 months.'},
  {id:'wider', name:'Wider pipeline', v:'£787m', gdc:787, homes:'2,892 homes', note:'Opportunities beyond the near and medium term.'},
  {id:'track', name:'Track record',   v:'£137m', gdc:137, homes:'',            note:'Shown separately from the £1.72bn pipeline.'}];
const TOTAL={v:'£1.72bn',name:'Total pipeline, 6,312 homes',note:'Identified and led by eight near-term schemes.'};
/* name, stage, longitude, latitude, label side, is it inside the North West view */
const PLACES=[
  ['Moston, Manchester','near',-2.187,53.518,'e',1],['Platt Bridge, Wigan','near',-2.583,53.521,'w',1],['Station Gardens, Rochdale','near',-2.154,53.611,'n',1],
  ['Bury TfGM site','near',-2.297,53.591,'w',1],['Victoria North Phase 2, Manchester','near',-2.235,53.495,'w',1],['Billingham, Stockton on Tees','near',-1.291,54.607,'e',0],
  ['Hurst Lane, South Yorkshire','near',-1.01,53.487,'e',0],['Thornhill, Southampton','near',-1.335,50.917,'e',0],
  ['Ashton','medium',-2.094,53.489,'e',1],['Tameside','medium',-2.07,53.452,'e',1],['Liverpool','medium',-2.98,53.402,'e',1],['Bradford','medium',-1.753,53.795,'n',1],
  ['Blackpool','medium',-3.045,53.817,'e',1],['Lake District','medium',-3.09,54.46,'w',0],['Milton Keynes','medium',-.76,52.04,'e',0],['Sunderland','medium',-1.383,54.905,'e',0],
  ['Swansea','medium',-3.943,51.62,'w',0],['Birmingham','medium',-1.9,52.48,'w',0],
  ['Together Housing, Blackburn','track',-2.483,53.748,'n',1,'349 affordable homes across three estates in Blackburn and Calderdale'],
  ['Together Housing, Calderdale','track',-1.863,53.722,'w',1,'349 affordable homes across three estates in Blackburn and Calderdale'],
  ['Cowlairs, Glasgow','track',-4.243,55.886,'e',0,'1,000 homes of masterplan capacity, in a JV brokered by PCG'],
  ['Vescock Street, Liverpool','track',-2.978,53.424,'n',1,'120 homes on public land, selected by Liverpool City Council']];
const WAYS=[
  ['Residential income','Forward fund or buy consented rental homes, held through stabilisation.'],
  ['Development joint venture','Equity alongside PCG and a landowner or developer partner, scheme by scheme or as a programme.'],
  ['Mixed-tenure regeneration','Staged joint venture or project investment across rental, affordable and sale homes.'],
  ['Enabling capital','Secured planning or predevelopment finance, where the mandate allows.']];
/* months counted from December 2026 = 0; the calendar shows 30 months */
const CAL=[
  {b:'31 March 2027',k:1,t:'Deadline for LGPS funds’ first strategies with a local investment target',at:4,c:'var(--ink)',l:'days'},
  {b:'Near-term, £366m',t:'Eight schemes, planning in 12 months',from:0,to:12,c:'var(--orange)'},
  {b:'October 2027',t:'Together Housing completion due',at:10.5,c:'var(--orange)',l:'349 homes'},
  {b:'£60bn from April 2028',k:1,t:'Council Housing Delivery Fund for social and affordable homes, over ten years',from:16,to:30,c:'var(--ink)',go:1},
  {b:'Medium-term, £562m',t:'Ten schemes, planning in 24 months',from:0,to:24,c:'var(--mid)'}];
const EMAIL='david.smith-milne@placecapitalgroup.co.uk';

const $=i=>document.getElementById(i), all=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const saved=(()=>{try{return JSON.parse(localStorage.getItem('pcg-choices'))||{}}catch{return{}}})();
const picks=new Set((saved.s||[]).filter(n=>PLACES.some(p=>p[0]===n&&p[1]!=='track'))), ways=new Set((saved.w||[]).filter(n=>WAYS.some(w=>w[0]===n)));

/* ---------- Opening: site to street ---------- */
const wipe=$('wipe'),range=$('wipe-range'),caps=all('.cap',wipe);
const setX=v=>{wipe.style.setProperty('--x',v+'%');range.value=v;caps[0].style.opacity=v<12?0:1;caps[1].style.opacity=v>88?0:1};
let touched=false;
range.addEventListener('input',()=>{touched=true;setX(+range.value)});
wipe.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;touched=true;const r=wipe.getBoundingClientRect();setX(Math.max(0,Math.min(100,(e.clientX-r.left)/r.width*100)))});
if(!calm){setX(100);const t0=performance.now()+500;requestAnimationFrame(function f(t){if(touched)return;const k=Math.max(0,Math.min(1,(t-t0)/1500));setX(100-50*(1-(1-k)**3));if(k<1)requestAnimationFrame(f)})}

/* ---------- Six steps: tap support ---------- */
all('#steps li').forEach(li=>li.addEventListener('click',()=>{all('#steps li').forEach(x=>x.classList.toggle('on',x===li))}));

/* ---------- Pipeline houses ---------- */
const house=(id,i)=>`<svg class="${id}" data-t="${id}" viewBox="0 0 40 46" aria-hidden="true"><use href="#h${(i*7+(i>>2))%3?0:1}"/></svg>`;
const row=t=>Array.from({length:Math.round(t.gdc/10)},(_,i)=>house(t.id,i)).join('');
$('street').innerHTML=TIERS.slice(0,3).map(row).join('');$('done').innerHTML=row(TIERS[3]);
$('tiers').innerHTML=TIERS.map(t=>`<button data-t="${t.id}" aria-pressed="false">${house(t.id,1)}<span class="n">${t.name}</span><span class="v">${t.v}</span>${t.homes?`<span class="h">${t.homes}</span>`:''}</button>`).join('');
let held='',shown='';
const show=id=>{if(id===shown)return;shown=id;const t=TIERS.find(t=>t.id===id),c=$('chart');if(t)c.dataset.on=id;else delete c.dataset.on;
  $('r-v').textContent=t?t.v:TOTAL.v;$('r-n').textContent=t?t.name+(t.homes?', '+t.homes:''):TOTAL.name;$('r-d').textContent=t?t.note:TOTAL.note};
const hold=id=>{held=held===id?'':id;all('#tiers button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===held));show(held)};
for(const box of [$('chart'),$('tiers')]){
  box.addEventListener('mouseover',e=>{const t=e.target.closest('[data-t]');if(t)show(t.dataset.t)});
  box.addEventListener('mouseleave',()=>show(held));
  box.addEventListener('click',e=>{const t=e.target.closest('[data-t]');if(t)hold(t.dataset.t)})}

/* ---------- Households ---------- */
$('dots').innerHTML='<i></i>'.repeat(136);
const dots=all('#dots i');
$('dots').addEventListener('pointermove',e=>{for(const d of dots){const r=d.getBoundingClientRect();d.classList.toggle('hot',Math.hypot(r.left+r.width/2-e.clientX,r.top+r.height/2-e.clientY)<34)}});
$('dots').addEventListener('pointerleave',()=>dots.forEach(d=>d.classList.remove('hot')));

/* ---------- Calendar ---------- */
const SPAN=30,pc=m=>m/SPAN*100+'%',monthName=m=>new Date(2026,11+m,1).toLocaleDateString('en-GB',{month:'long',year:'numeric'});
const today=new Date(),left=Math.round((Date.UTC(2027,2,31)-Date.UTC(today.getFullYear(),today.getMonth(),today.getDate()))/864e5);
const dayText=left>1?left+' days from today':left===1?'Tomorrow':left===0?'Today':'';
$('axis').innerHTML=['Dec 2026','Jun 2027','Dec 2027','Jun 2028','Dec 2028'].map(t=>`<span>${t}</span>`).join('');
$('rows').innerHTML=CAL.map(r=>`<div class="row"><dt><b${r.k?' class="k"':''}>${r.b}</b>${r.t}</dt><dd class="track-l">${r.at!=null
  ?`<i class="pt" style="--a:${pc(r.at)};--c:${r.c}"></i><span style="left:calc(${pc(r.at)} + 6px)">${r.l==='days'?dayText:r.l}</span>`
  :`<i class="${r.go?'go':''}" style="--a:${pc(r.from)};--b:${pc(r.to)};--c:${r.c}"></i>${r.go?`<span style="left:${pc(r.from)};color:#fff">Runs to 2038</span>`:''}`}</dd></div>`).join('');
const gantt=$('gantt'),cross=$('cross'),rows=all('.row',gantt);
gantt.addEventListener('pointermove',e=>{const a=$('axis').getBoundingClientRect(),g=gantt.getBoundingClientRect(),k=(e.clientX-a.left)/a.width;
  if(k<0||k>1){off();return}const m=Math.min(SPAN-1,Math.floor(k*SPAN));gantt.classList.add('scrub');cross.style.left=e.clientX-g.left+'px';
  const b=cross.firstChild;b.textContent=monthName(m);b.style.transform=`translateX(${k<.12?'0':k>.88?'-100%':'-50%'})`;
  rows.forEach((el,i)=>{const r=CAL[i];el.classList.toggle('live',r.at!=null?Math.floor(r.at-(r.k?.5:0))===m:m>=r.from&&m<r.to)})});
const off=()=>{gantt.classList.remove('scrub');rows.forEach(r=>r.classList.remove('live'))};
gantt.addEventListener('pointerleave',off);

/* ---------- Map ---------- */
/* GEO, the map outline, comes from assets/map.js */
$('uk').setAttribute('d',GEO.uk);$('near').setAttribute('d',GEO.near);
const D=180/Math.PI,mer=l=>Math.log(Math.tan(Math.PI/4+l/D/2))*D,proj=(x,y)=>[(x+12)*100,(mer(60)-mer(y))*100];
const map=$('map'),svg=$('land'),STAGE={near:'Near-term scheme, planning in 12 months',medium:'Medium-term scheme, planning in 24 months'};
const VIEWS={gb:[[-6.1,56.35],[1.9,50.1]],nw:[[-3.2,53.93],[-1.62,53.33]]};
const box=v=>{const [a,b]=VIEWS[v].map(p=>proj(...p)),w=map.clientWidth,h=map.clientHeight,s=Math.max((b[0]-a[0])/w,(b[1]-a[1])/h);
  return[(a[0]+b[0])/2-s*w/2,(a[1]+b[1])/2-s*h/2,s*w,s*h]};
const pins=PLACES.map((p,i)=>{const el=document.createElement('button');el.className=`pin ${p[1]} ${p[4]}`;el.dataset.i=i;
  const label=p[0].replace(/, (Manchester|Wigan|Rochdale|Stockton on Tees|South Yorkshire|Southampton|Liverpool|Glasgow)$/,'').replace('Together Housing, ','');
  el.innerHTML='<span></span>';el.firstChild.textContent=label;el.setAttribute('aria-label',p[0]);map.append(el);return el});
let view='gb',vb,raf,filter='',hot=-1,pinned=-1;
const place=()=>{svg.setAttribute('viewBox',vb.join(' '));const k=map.clientWidth/vb[2];
  PLACES.forEach((p,i)=>{const [x,y]=proj(p[2],p[3]),X=(x-vb[0])*k,Y=(y-vb[1])*k;pins[i].style.transform=`translate(${X}px,${Y}px)`;
    pins[i].style.visibility=X<0||Y<0||X>map.clientWidth||Y>map.clientHeight?'hidden':'visible'});
  const [a,b]=[[-3.2,53.9],[-1.62,53.34]].map(p=>proj(...p)),L=$('lens').style;L.left=(a[0]-vb[0])*k+'px';L.top=(a[1]-vb[1])*k+'px';L.width=(b[0]-a[0])*k+'px';L.height=(b[1]-a[1])*k+'px'};
const paint=()=>{const nw=view==='nw';$('z-gb').setAttribute('aria-pressed',!nw);$('z-nw').setAttribute('aria-pressed',nw);$('lens').hidden=nw;
  pins.forEach((el,i)=>{const p=PLACES[i];el.classList.toggle('quiet',!nw&&!!p[5]);el.classList.toggle('mini',!nw&&!!p[5]);el.classList.toggle('off',!!filter&&p[1]!==filter);el.tabIndex=(!nw&&p[5])?-1:0;
    el.classList.toggle('hot',i===hot);if(p[1]!=='track')el.setAttribute('aria-pressed',picks.has(p[0]))});
  all('#lists [data-i]').forEach(el=>{const i=+el.dataset.i;el.classList.toggle('hot',i===hot);if(el.tagName==='BUTTON')el.setAttribute('aria-pressed',picks.has(PLACES[i][0]))});
  all('#lists section').forEach(s=>s.classList.toggle('off',!!filter&&s.dataset.s!==filter));
  const p=PLACES[hot],inf=$('info'),add=$('add');inf.textContent='';
  const b=document.createElement('b');b.textContent=p?p[0]:picks.size?`${picks.size} of 3 schemes chosen`:'Point at a place';inf.append(b,p?(p[6]||STAGE[p[1]]):picks.size?[...picks].join('; '):'Or pick a name from the list to find it on the map.');
  add.hidden=!(p&&p[1]!=='track');if(p)add.textContent=picks.has(p[0])?'Remove':picks.size>2?'Three chosen':'Discuss this scheme';add.disabled=!!p&&!picks.has(p[0])&&picks.size>2};
const fly=v=>{if(v===view||!vb)return;view=v;cancelAnimationFrame(raf);const from=vb,to=box(v),t0=performance.now();paint();
  if(calm){vb=to;place();return}
  raf=requestAnimationFrame(function f(t){const k=Math.max(0,Math.min(1,(t-t0)/800)),e=k<.5?4*k**3:1-(2-2*k)**3/2,s=(to[2]/from[2])**e,w=from[2]*s,h=from[3]*s,q=from[2]===to[2]?e:(from[2]-w)/(from[2]-to[2]);
    vb=[from[0]+(to[0]-from[0])*q,from[1]+(to[1]-from[1])*q,w,h];place();if(k<1)raf=requestAnimationFrame(f)})};
const heat=i=>{if(i===hot)return;hot=i;if(i>=0&&view==='nw'&&!PLACES[i][5])fly('gb');paint()};
const toggle=i=>{const n=PLACES[i][0];if(PLACES[i][1]==='track')return;if(picks.has(n))picks.delete(n);else if(picks.size<3)picks.add(n);else{$('info').lastChild.textContent='You have three schemes already. Remove one to add this.';return}paint();letter()};
const item=(p,i)=>p[1]==='track'?`<li><div data-i="${i}">${p[0]}</div></li>`:`<li><button data-i="${i}" aria-pressed="false"><span class="tick"></span>${p[0]}</button></li>`;
const list=id=>PLACES.map((p,i)=>p[1]===id?item(p,i):'').join('');
$('lists').innerHTML=`<section data-s="near"><h3>Near-term</h3><div class="fig">£366m</div>8 schemes, 1,252 homes<ul>${list('near')}</ul></section>
<section data-s="medium"><h3>Medium-term</h3><div class="fig">£562m</div>10 schemes, 2,168 homes<ul>${list('medium')}</ul></section>
<section data-s="track" class="full"><h3>Delivery and partner schemes</h3><ul>${list('track')}</ul></section>`;
let leaving;
for(const zone of [$('lists'),map]){
  zone.addEventListener('mouseover',e=>{const t=e.target.closest('[data-i]');if(t){clearTimeout(leaving);heat(+t.dataset.i)}});
  zone.addEventListener('focusin',e=>{const t=e.target.closest('[data-i]');if(t)heat(+t.dataset.i)});
  zone.addEventListener('click',e=>{const t=e.target.closest('[data-i]');if(!t)return;const i=+t.dataset.i;
    if(zone===map&&view==='gb'&&PLACES[i][5]){fly('nw');return}heat(i);if(zone!==map||matchMedia('(hover:hover)').matches)toggle(i)})}
$('add').addEventListener('click',()=>{if(hot>=0)toggle(hot)});
$('filters').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;filter=b.dataset.f;hot=-1;all('#filters button').forEach(x=>x.setAttribute('aria-pressed',x===b));paint()});
$('z-gb').onclick=()=>fly('gb');$('z-nw').onclick=$('lens').onclick=()=>fly('nw');
const mapSize=new ResizeObserver(()=>{if(!map.clientWidth||!map.clientHeight)return;cancelAnimationFrame(raf);vb=box(view);place()});

/* ---------- Partners ---------- */
const tg=$('teamgrid'),deals=all('#deals button'),logos=all('#logos li');
const link=(ids,d)=>{if(ids.length)tg.dataset.on='';else delete tg.dataset.on;logos.forEach(l=>l.classList.toggle('hot',ids.includes(l.dataset.l)));deals.forEach(b=>b.classList.toggle('hot',b===d))};
deals.forEach(b=>{const on=()=>link(b.dataset.p.split(' ').filter(Boolean),b);b.addEventListener('mouseenter',on);b.addEventListener('focus',on);b.addEventListener('click',on);b.addEventListener('mouseleave',()=>link([]));b.addEventListener('blur',()=>link([]))});
logos.forEach(l=>{const d=deals.find(b=>b.dataset.p.split(' ').includes(l.dataset.l));if(d){l.addEventListener('mouseenter',()=>link(d.dataset.p.split(' '),d));l.addEventListener('mouseleave',()=>link([]))}});

/* ---------- Ways to invest and the message ---------- */
$('ways').innerHTML=WAYS.map(([n,t])=>`<button data-w="${n}" aria-pressed="false"><h3>${n}</h3><p>${t}</p><span class="pick"><span class="tick"></span><span>Fits our objectives</span></span></button>`).join('');
$('ways').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const n=b.dataset.w;ways.has(n)?ways.delete(n):ways.add(n);letter()});
function letter(){
  all('#ways button').forEach(b=>b.setAttribute('aria-pressed',ways.has(b.dataset.w)));
  $('count').textContent=picks.size?`(${picks.size})`:'';
  const li=s=>[...s].map(x=>'- '+x).join('\n');
  const t=`Dear David,\n\nWe would like to arrange a joint screening meeting with Place Capital Group.\n\n`+
    (ways.size?`Ways to invest that fit our objectives:\n${li(ways)}\n\n`:`We would like to discuss which ways to invest fit our objectives.\n\n`)+
    (picks.size?`Candidate schemes to discuss:\n${li(picks)}\n\n`:`We would like to agree candidate schemes at the meeting.\n\n`)+`Kind regards,`;
  $('letter').textContent=t;$('mail').href=`mailto:${EMAIL}?subject=${encodeURIComponent('Joint screening meeting')}&body=${encodeURIComponent(t.replace(/\n/g,'\r\n'))}`;
  try{localStorage.setItem('pcg-choices',JSON.stringify({s:[...picks],w:[...ways]}))}catch{}
}
$('copy').addEventListener('click',async()=>{const s=$('said');try{await navigator.clipboard.writeText($('letter').textContent);s.textContent='Copied. Paste it into an email to '+EMAIL+'.'}
  catch{const r=document.createRange();r.selectNodeContents($('letter'));const q=getSelection();q.removeAllRanges();q.addRange(r);s.textContent='The text is selected. Press Ctrl+C or Cmd+C to copy it.'}});

mapSize.observe(map);paint();letter(); /* the observer draws the map as soon as it has a size */

/* ---------- Current section in the menu ---------- */
const links=all('nav li a'),spy=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle('on',a.hash==='#'+e.target.id))}),{rootMargin:'-45% 0px -50% 0px'});
all('main section[id]').forEach(s=>spy.observe(s));
}
