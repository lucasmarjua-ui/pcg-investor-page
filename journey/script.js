{
/* ---------- Content you may want to edit ---------- */
const TIERS=[
  {id:'near',  name:'Near-term',      v:'£366m', gdc:366, homes:'1,252', note:'Eight schemes, with planning in 12 months. £366m of gross development cost.'},
  {id:'medium',name:'Medium-term',    v:'£562m', gdc:562, homes:'2,168', note:'Ten schemes, with planning in 24 months. £562m of gross development cost.'},
  {id:'wider', name:'Wider pipeline', v:'£787m', gdc:787, homes:'2,892', note:'Opportunities beyond the near and medium term. £787m of gross development cost.'},
  {id:'track', name:'Track record',   v:'£137m', gdc:137, homes:'',      note:'Shown separately from the £1.72bn pipeline.'}];
const TOTAL={v:'6,312',name:'homes in the pipeline',note:'£1.72bn of gross development cost, led by eight near-term schemes.'};
/* name, stage, longitude, latitude, label side */
const PLACES=[
  ['Moston, Manchester','near',-2.187,53.518,'e'],['Platt Bridge, Wigan','near',-2.583,53.521,'n'],['Station Gardens, Rochdale','near',-2.154,53.611,'n'],
  ['Bury TfGM site','near',-2.297,53.591,'w'],['Victoria North Phase 2, Manchester','near',-2.235,53.495,'w'],['Billingham, Stockton on Tees','near',-1.291,54.607,'e'],
  ['Hurst Lane, South Yorkshire','near',-1.01,53.487,'e'],['Thornhill, Southampton','near',-1.335,50.917,'e'],
  ['Ashton','medium',-2.094,53.489,'e'],['Tameside','medium',-2.07,53.452,'e'],['Liverpool','medium',-2.98,53.402,'e'],['Bradford','medium',-1.753,53.795,'n'],
  ['Blackpool','medium',-3.045,53.817,'e'],['Lake District','medium',-3.09,54.46,'e'],['Milton Keynes','medium',-.76,52.04,'e'],['Sunderland','medium',-1.383,54.905,'e'],
  ['Swansea','medium',-3.943,51.62,'n'],['Birmingham','medium',-1.9,52.48,'w'],
  ['Blackburn','track',-2.483,53.748,'n'],['Calderdale','track',-1.863,53.722,'s'],['Cowlairs, Glasgow','track',-4.243,55.886,'e'],['Vescock Street, Liverpool','track',-2.978,53.424,'n']];
const STOPS=[
  {tab:'Britain',at:[],title:'Our places',text:'Choose any place on the map to go there. White squares are work under way or agreed. Circles are the schemes to come.',key:1},
  {tab:'Blackburn and Calderdale',at:['Blackburn','Calderdale'],title:'Blackburn and Calderdale',does:'Here we run the whole development.',fig:'349',unit:'affordable homes across three estates',
   text:'We are Together Housing’s sole development partner, from resident decant and multi-site planning to grant-supported viability, with £82m+ of approved budgets. Completion is due in October 2027.',pic:'assets/site.webp',cred:'Housing delivery in progress, PCG scheme in Blackburn'},
  {tab:'Glasgow',at:['Cowlairs, Glasgow'],title:'Cowlairs, Glasgow',does:'Here we brought the investors together.',fig:'1,000',unit:'homes of masterplan capacity',text:'PCG brokered the joint venture between Aviva Capital Partners and the Scottish National Investment Bank.'},
  {tab:'Liverpool',at:['Vescock Street, Liverpool'],title:'Vescock Street, Liverpool',does:'Here a council selected us for public land.',fig:'120',unit:'homes on public land',text:'Liverpool City Council made the selection.'},
  {tab:'Greater Manchester',list:1,at:['Moston, Manchester','Platt Bridge, Wigan','Station Gardens, Rochdale','Bury TfGM site','Victoria North Phase 2, Manchester','Ashton','Tameside'],title:'Greater Manchester',does:'Seven schemes, five of them with planning due in 12 months.'},
  {tab:'Coast and lakes',list:1,at:['Liverpool','Blackpool','Lake District'],title:'The coast and the lakes',does:'Three schemes in the North West.'},
  {tab:'Yorkshire, North East',list:1,at:['Billingham, Stockton on Tees','Hurst Lane, South Yorkshire','Bradford','Sunderland'],title:'Yorkshire and the North East',does:'Four schemes, two of them with planning due in 12 months.'},
  {tab:'Midlands, South, Wales',list:1,at:['Birmingham','Milton Keynes','Swansea','Thornhill, Southampton'],title:'Midlands, South and Wales',does:'Four schemes, from Birmingham to the south coast.'}];
/* months counted from December 2026 = 0; the calendar shows 30 months. say = the sentence shown while it is under way */
const CAL=[
  {b:'31 March 2027',t:'LGPS deadline',at:3,c:'#262626',d:'#c9c9c7',say:'LGPS funds’ first strategies with a local investment target are due on 31 March.'},
  {b:'October 2027',t:'Together Housing completion',at:10,c:'#ff4b00',d:'#ffc9b3',say:'Completion of 349 affordable homes for Together Housing is due.'},
  {b:'Near-term',t:'Eight schemes',from:0,to:12,c:'#ff4b00',d:'#ffd9c9',say:'Eight near-term schemes are working towards planning.'},
  {b:'Medium-term',t:'Ten schemes',from:0,to:24,c:'#ff9a70',d:'#ffe3d7',say:'Ten medium-term schemes are working towards planning.'},
  {b:'£60bn fund',t:'Council Housing Delivery Fund',from:16,to:30,c:'#262626',d:'#c9c9c7',say:'The £60bn Council Housing Delivery Fund for social and affordable homes is open. It runs for ten years from April 2028.'}];
const EMAIL='david.smith-milne@placecapitalgroup.co.uk';

const $=i=>document.getElementById(i), all=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches, touch=matchMedia('(hover:none)').matches;

/* ---------- Opening: site to street ---------- */
const wipe=$('wipe'),range=$('wipe-range'),caps=all('.cap',wipe);
const setX=v=>{wipe.style.setProperty('--x',v+'%');range.value=v;caps[0].style.opacity=v<12?0:1;caps[1].style.opacity=v>88?0:1};
let touched=false;
range.addEventListener('input',()=>{touched=true;setX(+range.value)});
wipe.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;touched=true;const r=wipe.getBoundingClientRect();setX(Math.max(0,Math.min(100,(e.clientX-r.left)/r.width*100)))});
if(!calm){setX(100);const t0=performance.now()+500;requestAnimationFrame(function f(t){if(touched)return;const k=Math.max(0,Math.min(1,(t-t0)/1500));setX(100-42*(1-(1-k)**3));if(k<1)requestAnimationFrame(f)})}

/* ---------- The message to David ---------- */
let place='',way='';
const letter=()=>{const about=[place,way].filter(Boolean);
  const t=`Dear David,\n\nWe would like to arrange a joint screening meeting with Place Capital Group.\n\n`+(about.length?`We would like to start with:\n${about.map(x=>'- '+x).join('\n')}\n\n`:'')+'Kind regards,';
  $('letter').textContent=t;$('mail').href=`mailto:${EMAIL}?subject=${encodeURIComponent('Joint screening meeting')}&body=${encodeURIComponent(t.replace(/\n/g,'\r\n'))}`};
document.addEventListener('click',e=>{const a=e.target.closest('[data-topic]');if(a)way=a.dataset.topic;const p=e.target.closest('[data-place]');if(p)place=p.dataset.place;if(a||p)letter()});
$('copy').addEventListener('click',async()=>{const s=$('said');try{await navigator.clipboard.writeText($('letter').textContent);s.textContent='Copied. Paste it into an email to '+EMAIL+'.'}
  catch{const r=document.createRange();r.selectNodeContents($('letter'));const q=getSelection();q.removeAllRanges();q.addRange(r);s.textContent='The text is selected. Press Ctrl+C or Cmd+C to copy it.'}});
letter();

/* ---------- Map ---------- */
/* GEO, the map outline, comes from assets/map.js */
$('uk').setAttribute('d',GEO.uk);$('near').setAttribute('d',GEO.near);
const D=180/Math.PI,mer=l=>Math.log(Math.tan(Math.PI/4+l/D/2))*D,proj=(x,y)=>[(x+12)*100,(mer(60)-mer(y))*100];
const field=$('field'),land=$('land'),card=$('card'),tabs=$('tabs'),idx=n=>PLACES.findIndex(p=>p[0]===n),short=n=>n.replace(/, .*/,'');
const pins=PLACES.map((p,i)=>{const el=document.createElement('button');el.className=`pin ${p[1]} ${p[4]}`;el.dataset.i=i;el.innerHTML='<span></span>';el.firstChild.textContent=short(p[0]);el.setAttribute('aria-label',p[0]);field.append(el);return el});
tabs.innerHTML='<button class="play" id="play">Play the tour</button>'+STOPS.map((s,i)=>`<button data-stop="${i}" aria-pressed="false">${s.tab}</button>`).join('');
let vb,raf,stop=0,pick=-1;
const setMap=v=>{vb=v;land.setAttribute('viewBox',v.join(' '));const k=v[2]/field.clientWidth;
  PLACES.forEach((p,i)=>{const [x,y]=proj(p[2],p[3]),X=(x-v[0])/k,Y=(y-v[1])/k;pins[i].style.transform=`translate(${X}px,${Y}px)`;pins[i].style.visibility=X<0||Y<0||X>field.clientWidth||Y>field.clientHeight?'hidden':'visible'})};
const wide=()=>innerWidth>1080;
const aim=()=>{const w=field.clientWidth,h=field.clientHeight,[l,r,t,b]=wide()?[.5,.84,.16,.76]:[.2,.74,.16,.86];
  const names=pick>=0?[PLACES[pick][0]]:STOPS[stop].at,pt=(names.length?names:['Cowlairs, Glasgow','Thornhill, Southampton','Swansea','Milton Keynes']).map(n=>proj(PLACES[idx(n)][2],PLACES[idx(n)][3])),X=pt.map(p=>p[0]),Y=pt.map(p=>p[1]);
  const x0=Math.min(...X),x1=Math.max(...X),y0=Math.min(...Y),y1=Math.max(...Y),k=Math.max((x1-x0)/(w*(r-l)),(y1-y0)/(h*(b-t)),(pick>=0?28:names.length===1?150:60)/(w*(r-l)));
  return[(x0+x1)/2-k*w*(l+r)/2,(y0+y1)/2-k*h*(t+b)/2,k*w,k*h]};
const fly=(to,ms=1200)=>{cancelAnimationFrame(raf);if(!vb||calm){setMap(to);return}
  const a=vb,A=[a[0]+a[2]/2,a[1]+a[3]/2],B=[to[0]+to[2]/2,to[1]+to[3]/2],lift=Math.min(.9,Math.hypot(A[0]-B[0],A[1]-B[1])/Math.max(a[2],to[2])*.8),r=a[3]/a[2],t0=performance.now();
  raf=requestAnimationFrame(function f(t){const k=Math.max(0,Math.min(1,(t-t0)/ms)),e=k<.5?4*k**3:1-(2-2*k)**3/2,w=a[2]*(to[2]/a[2])**e*(1+lift*Math.sin(Math.PI*e)),h=w*r;
    setMap([A[0]+(B[0]-A[0])*e-w/2,A[1]+(B[1]-A[1])*e-h/2,w,h]);if(k<1)raf=requestAnimationFrame(f);else setMap(to)})};
const drawCard=()=>{const s=STOPS[stop],p=PLACES[pick];
  card.innerHTML=p?`<div class="in"><h2>${short(p[0])}</h2><p class="does">${p[0].includes(', ')?p[0].split(', ')[1]+'. ':''}${p[1]==='near'?'Near-term scheme, with planning due in 12 months.':'Medium-term scheme, with planning due in 24 months.'}</p>
    <a class="btn" href="#meeting" data-place="${p[0]}">Talk to David about ${short(p[0])}</a><ul><li><button data-stop="${stop}">Back to ${s.title}</button></li></ul></div>`
  :`${s.pic?`<img class="pic" src="${s.pic}" alt="${s.cred}"><p class="cred">${s.cred}</p>`:''}<div class="in"><h2>${s.title}</h2>${s.does?`<p class="does">${s.does}</p>`:''}${s.fig?`<div class="fig">${s.fig}</div><p>${s.unit}</p>`:''}${s.text?`<p class="t">${s.text}</p>`:''}
    ${s.list?`<ul>${s.at.map(n=>`<li><button data-i="${idx(n)}">${short(n)}</button></li>`).join('')}</ul>`:''}
    ${s.key||s.list?`<p class="key"><span style="--c:var(--orange)">Planning in 12 months</span><span style="--c:#ffb08f">Planning in 24 months</span>${s.key?'<span class="sq" style="--c:#fff">Under way or agreed</span>':''}</p>`:''}</div>`};
const show=()=>{const s=STOPS[stop];pins.forEach((el,i)=>{el.classList.toggle('on',s.at.length?s.at.includes(PLACES[i][0]):false);el.classList.toggle('pick',i===pick);el.classList.remove('hot')});
  if(!s.at.length)pins.forEach(el=>el.style.opacity=1);else pins.forEach(el=>el.style.opacity='');
  all('[data-stop]',tabs).forEach(b=>{const on=+b.dataset.stop===stop;b.setAttribute('aria-pressed',on);if(on)tabs.scrollTo({left:b.offsetLeft-tabs.clientWidth/2+b.offsetWidth/2,behavior:calm?'auto':'smooth'})});
  drawCard();if(field.clientWidth)fly(aim())};
const goStop=i=>{stop=i;pick=-1;show()};
const goPlace=i=>{const n=PLACES[i][0],home=STOPS.findIndex(s=>s.at.includes(n));if(PLACES[i][1]==='track'){goStop(home);return}stop=home;pick=i;show()};
/* the tour: moves on by itself until the visitor touches the map */
let timer;
const halt=()=>{clearInterval(timer);timer=0;$('play').textContent='Play the tour'};
const play=()=>{halt();goStop(1);$('play').textContent='Pause the tour';timer=setInterval(()=>{if(stop===STOPS.length-1){goStop(0);halt()}else goStop(stop+1)},8000)};
$('play').addEventListener('click',()=>timer?halt():play());
$('start').addEventListener('click',play);
$('stage').addEventListener('click',e=>{const b=e.target.closest('[data-stop],[data-i]');if(!b||moved)return;const inside=card.contains(b);halt();if(b.dataset.stop!=null)goStop(+b.dataset.stop);else goPlace(+b.dataset.i);if(inside){const h=card.querySelector('h2');h.tabIndex=-1;h.style.outline=0;h.focus({preventScroll:true})}});
/* pointing at a pin, a name or a region lights it up on the map */
const light=l=>{pins.forEach((el,i)=>el.classList.toggle('hot',l.includes(i)));all('[data-i]',card).forEach(b=>b.classList.toggle('hot',l.includes(+b.dataset.i)))};
for(const ev of ['mouseover','focusin'])$('stage').addEventListener(ev,e=>{const b=e.target.closest('[data-i],.tabs [data-stop]');light(!b?[]:b.dataset.i!=null?[+b.dataset.i]:touch?[]:STOPS[b.dataset.stop].at.map(idx))});
$('stage').addEventListener('mouseleave',()=>light([]));
/* drag with the mouse, zoom with the buttons */
let grab=null,moved=false;
field.addEventListener('pointerdown',e=>{moved=false;if(e.pointerType!=='mouse'||e.button||e.target.closest('.zoom'))return;grab={x:e.clientX,y:e.clientY,v:vb}});
addEventListener('pointermove',e=>{if(!grab)return;const dx=e.clientX-grab.x,dy=e.clientY-grab.y;if(!moved&&Math.hypot(dx,dy)<5)return;if(!moved){moved=true;halt();cancelAnimationFrame(raf);grab.v=vb;$('stage').classList.add('drag')}
  const k=vb[2]/field.clientWidth,[cx,cy]=[Math.max(250,Math.min(1500,grab.v[0]-dx*k+vb[2]/2)),Math.max(0,Math.min(1750,grab.v[1]-dy*k+vb[3]/2))];setMap([cx-vb[2]/2,cy-vb[3]/2,vb[2],vb[3]])});
addEventListener('pointerup',()=>{grab=null;$('stage').classList.remove('drag');setTimeout(()=>{moved=false})});
const zoom=f=>{halt();const w=Math.max(60,Math.min(2600,vb[2]*f)),h=w*vb[3]/vb[2],fx=wide()?.67:.5;fly([vb[0]+(vb[2]-w)*fx,vb[1]+(vb[3]-h)/2,w,h],350)};
$('z-in').onclick=()=>zoom(.6);$('z-out').onclick=()=>zoom(1.6);
const mapSize=new ResizeObserver(()=>{if(!field.clientWidth||!field.clientHeight)return;cancelAnimationFrame(raf);setMap(aim())});
show();mapSize.observe(field);

/* ---------- Six steps: tap support ---------- */
all('#steps li').forEach(li=>li.addEventListener('click',()=>{all('#steps li').forEach(x=>x.classList.toggle('on',x===li))}));

/* ---------- The street ---------- */
const house=(id,i)=>`<svg class="${id}" data-t="${id}" viewBox="0 0 40 46" aria-hidden="true"><use href="#h${(i*7+(i>>2))%3?0:1}"/></svg>`;
const row=t=>Array.from({length:Math.round(t.gdc/10)},(_,i)=>house(t.id,i)).join('');
$('street').innerHTML=TIERS.slice(0,3).map(row).join('');$('done').innerHTML=row(TIERS[3]);
$('tiers').innerHTML=TIERS.map(t=>`<button data-t="${t.id}" aria-pressed="false">${house(t.id,1)}<span class="n">${t.name}</span><span class="v">${t.homes||t.v}</span><span class="h">${t.homes?'homes':'gross development cost'}</span></button>`).join('');
let held='',shown='';
const tier=id=>{if(id===shown)return;shown=id;const t=TIERS.find(t=>t.id===id),c=$('chart');if(t)c.dataset.on=id;else delete c.dataset.on;
  $('r-v').textContent=t?(t.homes||t.v):TOTAL.v;$('r-n').textContent=t?(t.homes?'homes, '+t.name.toLowerCase():t.name):TOTAL.name;$('r-d').textContent=t?t.note:TOTAL.note};
$('tiers').addEventListener('mouseover',e=>{const t=e.target.closest('[data-t]');if(t)tier(t.dataset.t)});
$('tiers').addEventListener('mouseleave',()=>tier(held));
for(const box of [$('chart'),$('tiers')])box.addEventListener('click',e=>{const t=e.target.closest('[data-t]');if(!t)return;held=held===t.dataset.t?'':t.dataset.t;all('#tiers button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===held));shown='-';tier(held)});
const homes=all('#chart svg');
$('chart').addEventListener('pointermove',e=>{for(const h of homes){const r=h.getBoundingClientRect();h.classList.toggle('lit',Math.hypot(r.left+r.width/2-e.clientX,r.top+r.height/2-e.clientY)<95)}});
$('chart').addEventListener('pointerleave',()=>homes.forEach(h=>h.classList.remove('lit')));

/* ---------- Households ---------- */
$('dots').innerHTML='<i></i>'.repeat(136);
const dots=all('#dots i');
$('dots').addEventListener('pointermove',e=>{for(const d of dots){const r=d.getBoundingClientRect();d.classList.toggle('hot',Math.hypot(r.left+r.width/2-e.clientX,r.top+r.height/2-e.clientY)<34)}});
$('dots').addEventListener('pointerleave',()=>dots.forEach(d=>d.classList.remove('hot')));

/* ---------- Calendar ---------- */
const LAST=29,pc=m=>Math.min(100,m/LAST*100)+'%',monthName=m=>new Date(2026,11+m,1).toLocaleDateString('en-GB',{month:'long',year:'numeric'});
$('rows').innerHTML=CAL.map(r=>`<div class="row"><dt><b>${r.b}</b>${r.t}</dt><dd class="bar"><i class="${r.at!=null?'pt':''}" style="--a:${pc(r.at??r.from)};--b:${pc(r.to??0)};--c:${r.c};--d:${r.d}"></i></dd></div>`).join('');
const month=$('month'),gantt=$('gantt'),rows=all('.row',gantt);
const setMonth=m=>{month.value=m;month.setAttribute('aria-valuetext',monthName(m));gantt.style.setProperty('--now',pc(m));$('n-m').textContent=monthName(m);
  const live=CAL.filter(r=>r.at!=null?r.at===m:m>=r.from&&m<r.to);$('n-t').textContent=live.map(r=>r.say).join(' ');
  rows.forEach((el,i)=>{const r=CAL[i],b=el.querySelector('i');el.classList.toggle('live',live.includes(r));if(r.at!=null)b.classList.toggle('did',m>=r.at);else b.style.setProperty('--f',Math.max(0,Math.min(100,(m-r.from)/(Math.min(r.to,LAST)-r.from)*100))+'%')})};
month.addEventListener('input',()=>setMonth(+month.value));
$('rows').addEventListener('pointermove',e=>{const b=e.target.closest('.row');if(!b||(e.pointerType!=='mouse'))return;const a=b.querySelector('.bar').getBoundingClientRect(),k=(e.clientX-a.left)/a.width;if(k>=0&&k<=1)setMonth(Math.round(k*LAST))});
setMonth(0);

/* ---------- Partners ---------- */
const tg=$('teamgrid'),deals=all('#deals button'),logos=all('#logos li');
const link=(ids,d)=>{if(ids.length)tg.dataset.on='';else delete tg.dataset.on;logos.forEach(l=>l.classList.toggle('hot',ids.includes(l.dataset.l)));deals.forEach(b=>b.classList.toggle('hot',b===d))};
deals.forEach(b=>{const on=()=>link(b.dataset.p.split(' ').filter(Boolean),b);b.addEventListener('mouseenter',on);b.addEventListener('focus',on);b.addEventListener('click',on);b.addEventListener('mouseleave',()=>link([]));b.addEventListener('blur',()=>link([]))});
logos.forEach(l=>{const d=deals.find(b=>b.dataset.p.split(' ').includes(l.dataset.l));if(d){l.addEventListener('mouseenter',()=>link(d.dataset.p.split(' '),d));l.addEventListener('mouseleave',()=>link([]))}});

/* ---------- On touch screens the drawings play when they come into view ---------- */
if(touch){const seen=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('on',e.isIntersecting)),{rootMargin:'-35% 0px -35% 0px'});all('.way').forEach(w=>seen.observe(w))}

/* ---------- Current section in the menu ---------- */
const links=all('nav li a'),spy=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle('on',a.hash==='#'+e.target.id))}),{rootMargin:'-45% 0px -50% 0px'});
all('main section[id]').forEach(s=>spy.observe(s));
}
