/* Malaysia CNY planner. Data lives in data/*.js; this file only draws and edits it. */
{
const D=window.TRIP; D.photos??={}; const G=window.GEO, R=window.ROUTES||{geo:{},mat:{ids:[],min:[],km:[]}};
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const clone=o=>JSON.parse(JSON.stringify(o));
const hm=m=>{m=Math.round(m/5)*5;const h=Math.floor(m/60)%24,n=m%60;return(h%12||12)+(n?'.'+String(n).padStart(2,'0'):'')+(h<12?'am':'pm')};
const hh=m=>{m=Math.round(m);return String(Math.floor(m/60)%24).padStart(2,'0')+':'+String(m%60).padStart(2,'0')};
const mins=s=>{const[a,b]=String(s||'0:0').split(':');return a*60+ +b};
const dur=m=>{m=Math.round(m/5)*5;return m<60?m+' min':Math.floor(m/60)+' h'+(m%60?' '+m%60:'')};
const DOW=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
const dt=d=>{const x=new Date(2027,+d.slice(0,2)-1,+d.slice(3));return{w:DOW[x.getDay()],n:x.getDate()}};
const nice=d=>dt(d).w+' '+dt(d).n+' Feb';
const LANT='<svg class="lant" viewBox="0 0 17 20" aria-label="Festival day" role="img"><path d="M8.5 0v3M5 3h7v2H5z" stroke="#ffd98a" fill="#ffd98a"/><ellipse cx="8.5" cy="9.5" rx="7.5" ry="5.5" fill="#d8245f"/><path d="M8.5 4v11M4.8 5c-1.6 3-1.6 6 0 9M12.2 5c1.6 3 1.6 6 0 9" stroke="#ffb3cf" fill="none" stroke-width=".9"/><path d="M6 15h5v1.6H6zM8.5 16v4" stroke="#ffd98a" fill="#ffd98a"/></svg>';
const TR=['','Clear','Light','Busy','Heavy','Jammed'];
const MODE={train:'Train',ferry:'Ferry',fly:'Flight'};
const OPEN=['Shut','Few','Half','Most','Normal'];
const pie=n=>`<i class="pie p${n}" style="--p:${n*25}%"></i>`;
const cars=n=>`<span class="cars t${n}" role="img" aria-label="Traffic ${n} of 5, ${TR[n]}">${'<i></i>'.repeat(5)}</span>`;

/* ---------- state ---------- */
let S={opts:{},days:{},hotels:{},booked:{},checks:{},notes:{},custom:{}};
const UI={plan:'A',view:'trip',day:null,edit:false,base:null};
const LS='my-cny-2027',LU='my-cny-2027-ui';
try{Object.assign(S,JSON.parse(localStorage.getItem(LS)||'{}'));Object.assign(UI,JSON.parse(localStorage.getItem(LU)||'{}'))}catch{}
UI.edit=false; if(!D.plans[UI.plan])UI.plan='A';
const undo=[];
let db=null,ready=false,dirty=new Set(),writing=false;
const save=$('#save');
const status=(c,t,why)=>{save.className=c;save.title=why||t;save.textContent=(c==='wait'?'… ':'✓ ')+t};
const here=()=>status('here','Saved here','Saved in this browser only');
/* Shared copy: one doc per edited day, one for everything ticked or picked. */
const docOf=k=>k==='main'?{opts:S.opts,hotels:S.hotels,booked:S.booked,checks:S.checks,notes:S.notes,custom:S.custom}:{day:S.days[k.slice(4)]||null};
async function push(){
  if(!db||!ready||writing)return; writing=true;
  while(dirty.size){const k=[...dirty][0];dirty.delete(k);status('wait','Saving');
    try{await db.doc('trip/'+k).set(clone(docOf(k)))}catch(e){here();writing=false;return}}
  writing=false;status('ok','Saved');
}
function touch(...keys){try{localStorage.setItem(LS,JSON.stringify(S))}catch{}keys.forEach(k=>dirty.add(k));push()}
function keepUI(){try{localStorage.setItem(LU,JSON.stringify({plan:UI.plan}))}catch{}}
function mark(){undo.push(JSON.stringify(S));if(undo.length>40)undo.shift();$('#undo').hidden=false}
$('#undo').onclick=()=>{const b=undo.pop();if(!b)return;const old=S;S=JSON.parse(b);
  touch('main',...new Set([...Object.keys(old.days),...Object.keys(S.days)].map(k=>'day_'+k)));$('#undo').hidden=!undo.length;draw()};
(async()=>{let u=null;try{u=await window.claude?.use?.('db')}catch{}
  if(!u){here();return}
  db=u;status('wait','Loading');
  const slow=setTimeout(()=>here(),10000);
  db.collection('trip').onSnapshot(q=>{clearTimeout(slow);
    if(q.metadata?.fromCache&&!q.docs.length)return;
    let ch=false;q.docs.forEach(d=>{if(dirty.has(d.id))return;const v=clone(d.data());
      if(d.id==='main')for(const k of['opts','hotels','booked','checks','notes','custom']){if(v[k]&&JSON.stringify(v[k])!==JSON.stringify(S[k])){S[k]=v[k];ch=true}}
      else if(d.id.startsWith('day_')){const k=d.id.slice(4);if(JSON.stringify(S.days[k]||null)!==JSON.stringify(v.day)){if(v.day)S.days[k]=v.day;else delete S.days[k];ch=true}}});
    if(!q.metadata?.fromCache){if(!ready){ready=true;push()}if(!dirty.size)status('ok','Saved')}
    if(ch){try{localStorage.setItem(LS,JSON.stringify(S))}catch{};if(!document.activeElement?.matches('input,textarea,select'))draw()}
  },()=>here());
})();

/* ---------- plan model ---------- */
const place=id=>D.places[id]||D.bases[id]||S.custom[id]||{name:id,lat:0,lng:0};
const optId=(plan,st)=>{const c=S.opts[plan+'~'+st];return D.stages[st].opts.includes(c)?c:D.stages[st].opts[0]};
/* Options with the same group go together, so choosing one switches the others. */
function choose(plan,st,o){const g=D.options[o].group,was=D.options[optId(plan,st)].group;S.opts[plan+'~'+st]=o;
  for(const x of D.plans[plan].stages){if(x===st)continue;const L=D.stages[x].opts,m=g&&L.find(i=>D.options[i].group===g),cur=D.options[optId(plan,x)].group;
    if(m)S.opts[plan+'~'+x]=m;else if(cur&&cur!==g)S.opts[plan+'~'+x]=L.find(i=>!D.options[i].group)}}
function planDays(plan,force={}){
  const out=[];let prev='sg',patch={};
  for(const st of D.plans[plan].stages){const oid=force[st]||optId(plan,st),o=D.options[oid];
    for(const date of D.stages[st].dates){
      const def=o.days[date],key=oid+'~'+date,mine=force.raw?null:S.days[key];
      const d=clone(mine||def);d.title=def.title;d.say=def.say;d.fest=def.fest;d.expect=def.expect;d.img=def.img;
      const p=patch[date]?.only&&!patch[date].only.includes(oid)?null:patch[date]; // 'only' limits a patch to some options
      if(p?.title)d.title=p.title;if(p?.say)d.say=p.say;
      if(!mine&&p){if(p.start)d.start=p.start;if(p.drop)d.items=d.items.filter(i=>!p.drop.includes(i.p));if(p.set)d.items.forEach(i=>Object.assign(i,p.set[i.p]));if(p.add)d.items.unshift(...clone(p.add))}
      out.push({date,st,oid,key,edited:!!mine,from:prev,base:def.base||null,...d});
      if(def.base)prev=def.base;
    }
    if(o.patch)patch={...patch,...o.patch};
  }
  return out;
}
const rad=x=>x*Math.PI/180;
const crow=(a,b)=>{const h=Math.sin(rad(b.lat-a.lat)/2)**2+Math.cos(rad(a.lat))*Math.cos(rad(b.lat))*Math.sin(rad(b.lng-a.lng)/2)**2;return 12742*Math.asin(Math.sqrt(h))};
const mi={};R.mat.ids.forEach((x,i)=>mi[x]=i);
function route(a,b,date){
  if(a===b)return null;const A=place(a),B=place(b);if(!A.lat||!B.lat)return null;
  const L=D.legs[a+'|'+b]||{},c=crow(A,B);if(c<.12)return null;
  let km,n,est=false,g=R.geo[a+'|'+b];
  if(L.mode)return{a,b,mode:L.mode,km:Math.round(c),n:L.n,x:0,min:L.n,line:[[A.lat,A.lng],...(L.via||[]),[B.lat,B.lng]],r:1,name:L.name};
  if(mi[a]!=null&&mi[b]!=null&&R.mat.min[mi[a]]?.[mi[b]]!=null){n=R.mat.min[mi[a]][mi[b]];km=R.mat.km[mi[a]][mi[b]]}
  else{km=c*1.35;n=km/50*60;est=true}
  if(L.n)n=L.n;
  if(c<.7&&!L.n)return{a,b,walk:true,km:Math.round(c*13)/10,n:Math.max(4,Math.round(c*1.3*14)),x:0,min:Math.max(4,Math.round(c*1.3*14)),line:[[A.lat,A.lng],[B.lat,B.lng]],r:1};
  const T=D.dayInfo[date].traffic,south=B.lat<A.lat-.05,north=B.lat>A.lat+.05;
  let r=km<60?T.city:(north?(A.lat<2.9?T.jbN:T.klN):south?(B.lat>=2.9?T.klS:(A.lat>3.3?Math.max(T.klS,T.jbS):T.jbS)):T.city);
  if(L.r?.[date])r=L.r[date];
  const f=[1,1,1.08,1.2,1.4,1.65][r];
  let m=L.cny?.[date]??Math.round(n*f);if(m<n)m=n;
  return{a,b,km:Math.round(km),n:Math.round(n),x:Math.round(m-n),min:m,r,est,line:g||[[A.lat,A.lng],[B.lat,B.lng]],rough:!g,name:L.name,tip:L.tip};
}
function walkDay(d){
  let t=mins(d.start),loc=d.from;const rows=[],legs=[];
  d.items.forEach((it,i)=>{const id=it.p==='@base'?d.base:it.p,l=route(loc,id,d.date);
    if(l){t+=l.min;legs.push(l)}
    const arr=t;if(it.at&&mins(it.at)>t)t=mins(it.at);
    rows.push({i,it,id,leg:l,arr,start:t,gap:t-arr,late:it.by&&t>mins(it.by)+4});
    t+=it.m;if(id!=='rest')loc=id});
  let end=null;const to=d.base||(d.date==='02-14'?'sg':null);
  if(to&&loc!==to){const l=route(loc,to,d.date);if(l){t+=l.min;legs.push(l)}end={leg:l,t}}else end={leg:null,t};
  return{rows,legs,end,drive:legs.filter(l=>!l.walk&&!l.mode).reduce((s,l)=>s+l.min,0),km:legs.filter(l=>!l.walk&&!l.mode).reduce((s,l)=>s+l.km,0)};
}
window.TRIPLIB={planDays,walkDay,route,place,choose,optId};
const worst=(w,date)=>{const big=w.legs.filter(l=>l.km>=35&&!l.mode);return Math.max(1,...(big.length?big.map(l=>l.r):[Math.min(3,D.dayInfo[date].traffic.city)]))};
const pic=(p,t)=>p&&D.photos[p]?`img/${t?'t/':''}${p}.jpg`:null;
const img=(p,alt,t)=>pic(p,t)?`<img src="${pic(p,t)}" alt="${esc(alt)}" loading="lazy">`:'';
const imgOf=id=>place(id).photo||(D.photos[id]?id:null);

/* ---------- ribbon ---------- */
function ribbon(days,W){
  const spans=[];days.forEach((d,i)=>{const s=spans.at(-1);if(s&&s.base===d.base&&d.base)s.n++;else spans.push({base:d.base,n:1})});
  $('#ribbon').innerHTML=`<div class="rgrid">${spans.map(s=>`<div class="span" style="grid-column:span ${s.n}">${s.base?`${esc(D.bases[s.base].name)} ${s.n>1?`<small>${s.n} nights</small>`:''}`:'Home'}</div>`).join('')}
  ${days.map((d,i)=>`<button class="dtile" data-day="${d.date}" aria-current="${UI.view==='trip'&&UI.day===d.date}" title="${esc(d.title)}" aria-label="${nice(d.date)}: ${esc(d.title)}">${img(d.img,'',1)}<b>${dt(d.date).w} ${dt(d.date).n}</b>${d.fest?LANT:''}<span>${W[i].drive>=20?dur(W[i].drive):''}${cars(worst(W[i],d.date))}</span></button>`).join('')}</div>`;
  if(UI.day){const c=$('#ribbon [aria-current=true]');if(c){const r=$('#ribbon');r.scrollLeft=Math.max(0,c.offsetLeft-r.clientWidth/2+50)}}
}

/* ---------- overview ---------- */
const kind=(it,id)=>it.p==='@base'?'rest':it.fest?'fest':/lunch|dinner|breakfast|brunch|supper/i.test(it.name||'')?'eat':place(id).kind||'see';
const label=(it,id,base,from)=>it.s||(it.p==='@base'?(base===from?'Rest':it.m<45?'':'Check in'):place(id).s||it.name||place(id).name);
/* Every day on one clock, 6am to 1am. Thin line = on the road, block = at a stop. Names are blanked by fit() when a block is too narrow. */
function clock(days,W){
  const a=360,z=1500,x=t=>Math.max(0,Math.min(100,(t-a)/(z-a)*100));
  const T=[[360,'6am'],[540,'9'],[720,'noon'],[900,'3pm'],[1080,'6'],[1260,'9'],[1440,'12']];
  const row=(d,w)=>{const seg=[];
    const put=(k,s,e,n,tip)=>{const p=seg.at(-1);if(k==='go'&&p?.k==='go'&&s-p.e<=2)p.e=e;else seg.push({k,s,e,n,tip})};
    const leg=(l,e)=>{if(!l||l.walk)return;put(l.mode?'ride':'go',e-l.min,e,l.mode?MODE[l.mode]:'')};
    w.rows.forEach(r=>{leg(r.leg,r.arr);const k=kind(r.it,r.id),n=r.it.name||(r.it.p==='@base'?'Hotel':place(r.id).name);put(k,r.start,r.start+r.it.m,label(r.it,r.id,d.base,d.from),n)});leg(w.end.leg,w.end.t);
    return seg.filter(s=>x(s.e)>x(s.s)&&(s.k!=='go'||s.e-s.s>=10)).map(s=>`<i class="k-${s.k}" style="left:${x(s.s).toFixed(2)}%;width:${(x(s.e)-x(s.s)).toFixed(2)}%" title="${esc(`${hm(s.s)} to ${hm(s.e)}, ${s.tip||s.n||'on the road'}`)}"${s.k==='go'?'':` data-s="${esc(s.n)}"`}></i>`).join('')};
  return`<section class="clock"><h2>Hour by hour</h2><p class="lg"><span><i class="k-go"></i>On the road</span><span><i class="k-see"></i>See</span><span><i class="k-eat"></i>Eat</span><span><i class="k-fest"></i>Festival</span><span><i class="k-rest"></i>Hotel</span><span style="margin-left:auto">Chinese shops open</span></p>
  ${days.map((d,i)=>{const o=D.dayInfo[d.date].open.zh;return`<button class="cr" data-day="${d.date}"><b>${dt(d.date).w} ${dt(d.date).n}</b><span class="ct">${esc(d.title)}</span><span class="co">${pie(o)}${OPEN[o]}</span><span class="trk">${row(d,W[i])}</span></button>`}).join('')}
  <div class="cr ax" aria-hidden="true"><span class="trk">${T.map(([t,n])=>`<u style="left:${x(t)}%">${n}</u>`).join('')}</span></div></section>`}
const fit=()=>$$('.trk i[data-s]').forEach(e=>{for(const s of[...e.dataset.s.split('|'),'']){e.textContent=s;if(e.scrollWidth<=e.clientWidth)break}});
const optTabs=(st,oid)=>{const F=st===D.plans[UI.plan].stages.find(x=>D.stages[x].opts.some(i=>D.options[i].group)),o=D.stages[st].opts.filter(x=>x===oid||!D.options[x].group||F);return o.length<2?'':`<div class="opts" role="group" aria-label="Alternatives">${o.map((x,i)=>`<button data-opt="${st}~${x}" aria-pressed="${x===oid}">${esc(D.options[x].label)}</button>`).join('')}</div>`};
const procon=o=>`<div class="pc"><p>${esc(o.why)}</p>${o.catch?`<p class="con">${esc(o.catch)}</p>`:''}</div>`;
function overview(days,W){
  const st=D.plans[UI.plan].stages;
  return`<p class="lg key"><span><b>2 h 35</b> driving that day</span><span>${cars(3)}Traffic</span><span>${LANT}Festival day</span></p>`+clock(days,W)+'<div id="mslot"></div>'+compare()+st.map(s=>{const oid=optId(UI.plan,s),o=D.options[oid],ds=days.filter(d=>d.st===s);
    return `<section class="stage" id="st-${s}"><button data-day="${ds[0].date}" aria-label="Open ${esc(o.head)}">${img(o.img,o.head)}</button><div>
    <header><h2>${esc(o.head)}</h2><span class="mute">${ds.length>1?`${dt(ds[0].date).n}–${dt(ds.at(-1).date).n} Feb`:nice(ds[0].date)}</span></header>
    ${optTabs(s,oid)}${procon(o)}
    ${D.stages[s].score?score():''}</div></section>`}).join('');
}
const score=()=>{const C=D.cnyScore;return`<details class="cmp"><summary>Why KL for New Year</summary><table class="sc"><thead><tr><th></th>${C.cols.map(c=>`<th>${c}</th>`).join('')}</tr></thead><tbody>${C.rows.map(r=>`<tr><td>${r[0]}</td>${r.slice(1).map(n=>`<td><span class="pips" role="img" aria-label="${n} of 5" title="${n} of 5">${'<i class="on"></i>'.repeat(n)}${'<i></i>'.repeat(5-n)}</span></td>`).join('')}</tr>`).join('')}</tbody></table></details>`};
/* Hotels in the budget follow the stays picked on the Stays page. */
const budget=(plan,ds=planDays(plan))=>{const h=ds.reduce((s,d)=>{const r=d.base&&hotelPick(d.base)?.rm;return r?[s[0]+r[0],s[1]+r[1]]:s},[0,0]);return D.budget[plan].map(x=>x.hotel?{...x,lo:h[0],hi:h[1]}:x)};
function stats(plan){const ds=planDays(plan),W=ds.map(walkDay),dr=W.map(w=>w.drive),b=budget(plan,ds),N=f=>ds.filter(d=>d.base&&D.bases[d.base][f]).length;
  return{drive:dr.reduce((a,b)=>a+b,0),boat:W.flatMap(w=>w.legs).filter(l=>l.mode==='ferry').reduce((s,l)=>s+l.min,0),max:Math.max(...dr),maxd:ds[dr.indexOf(Math.max(...dr))].date,
    fresh:N('fresh'),sea:N('sea'),hill:N('hill'),moves:new Set(ds.map(d=>d.base).filter(Boolean)).size,lo:b.reduce((s,x)=>s+x.lo,0),hi:b.reduce((s,x)=>s+x.hi,0)}}
const pips=(n,of)=>`<span class="pips" role="img" aria-label="${n} of ${of}">${'<i class="on"></i>'.repeat(n)}${'<i></i>'.repeat(of-n)}</span>`;
function compare(){const a=stats('A'),b=stats('B'),K=[['Nights somewhere new',x=>pips(x.fresh,10)],['Nights by the sea',x=>pips(x.sea,10)],['Nights in the hills',x=>pips(x.hill,10)],['Driving',x=>dur(x.drive)+(x.boat?`, plus ${dur(x.boat)} by ferry`:'')],['Longest drive',x=>`${dur(x.max)}, ${nice(x.maxd)}`],['Budget for four',x=>`RM ${(x.lo/1000).toFixed(1)}k–${(x.hi/1000).toFixed(1)}k`]];
  return`<section class="sec" id="cmp"><h2>Which plan?</h2><div class="scroll"><table class="vs"><thead><tr><th></th>${['A','B'].map(p=>`<th><button class="btn" data-plan="${p}" aria-pressed="${p===UI.plan}">${esc(D.plans[p].name)}</button></th>`).join('')}</tr></thead><tbody>
  <tr><td>Only in this plan</td>${['A','B'].map(p=>`<td><div class="hl">${D.plans[p].shots.filter(x=>pic(x)).map(x=>`<button data-zoom="${x}" title="${esc(D.photos[x].title)}">${img(x,D.photos[x].title,1)}</button>`).join('')}</div></td>`).join('')}</tr>
  ${K.map(([n,f])=>`<tr><td>${n}</td><td>${f(a)}</td><td>${f(b)}</td></tr>`).join('')}</tbody></table></div></section>`}

/* ---------- day ---------- */
const conf={pattern:['m','Past years'],unverified:['b','Call to check']};
function legRow(l,i){if(!l)return'';
  const g=`https://www.google.com/maps/dir/?api=1&origin=${place(l.a).lat},${place(l.a).lng}&destination=${place(l.b).lat},${place(l.b).lng}&travelmode=${l.walk?'walking':'driving'}`;
  const big=l.km>=35&&!l.mode;
  return`<li class="leg"><span></span><span class="rail"></span><div class="lb"><b>${l.mode?MODE[l.mode]+' ':l.walk?'Walk ':''}${dur(l.min)}</b>${l.walk||l.mode?'':`<span>${l.est?'about ':''}${l.km} km</span>`}${big?`<span>${cars(l.r)}${l.x>=10?` incl. ${dur(l.x)} jams`:''}</span>`:''}${l.name?`<span>${esc(l.name)}</span>`:''}${l.mode?'':`<a href="${g}" target="_blank" rel="noopener">Directions</a>`}${l.tip?`<span style="flex-basis:100%">${esc(l.tip)}</span>`:''}</div></li>`}
function dayView(d,w,days){
  const I=D.dayInfo[d.date],o=D.options[d.oid],T=worst(w,d.date),i=days.indexOf(d);
  let n=0;const seen=new Set();
  const rows=w.rows.map(r=>{const p=place(r.id),it=r.it,isBase=it.p==='@base';if(!isBase)n++;
    const name=it.name||(isBase?(d.base===d.from?'Rest at the hotel':'Check in and rest'):p.name),ph=[it.img||(isBase?null:imgOf(r.id))].find(x=>x&&pic(x)&&!seen.has(x)&&seen.add(x)),c=conf[p.confidence]||null;
    const more=[p.tip&&`<span>${esc(p.tip)}</span>`,p.min_core>=45&&`<span>${p.min_core} min from the city core</span>`,p.source&&`<a href="${esc(p.source)}" target="_blank" rel="noopener">Source</a>`].filter(Boolean);
    return legRow(r.leg)+(r.gap>=20?`<li class="leg"><span></span><span class="rail"></span><div class="lb">Free time ${dur(r.gap)}</div></li>`:'')+
    `<li class="it${it.fest?' fest':''}" data-n="${r.i}"><time>${hm(r.start)}</time><span class="rail">${isBase?'<b class="bed">⌂</b>':`<b>${n}</b>`}</span><div class="body"><h3>${esc(name)} <span class="dur">${dur(it.m)}</span>${it.opt?'<span class="opt">Optional</span>':''}${r.late?`<span class="late">Late: be there by ${hm(mins(it.by))}</span>`:''}</h3>
    ${UI.edit?'':it.note?`<p>${esc(it.note)}</p>`:!isBase&&p.what?`<p>${esc(p.what)}</p>`:''}
    ${isBase||UI.edit?'':`<div class="meta">${p.open?`<span>${c?`<b class="chip ${c[0]}">${c[1]}</b> `:''}${esc(p.open)}</span>`:''}${p.cost?`<span>${esc(p.cost)}</span>`:''}${p.effort&&p.effort!=='easy'?`<span>${p.effort==='hard'?'Hard on the knees':'Some walking or steps'}</span>`:''}</div>${more.length?`<details><summary>More</summary><div class="more">${more.join('')}</div></details>`:''}`}
    ${UI.edit?`<div class="ed" data-i="${r.i}"><input type="time" data-at="${r.i}" value="${hh(it.at?mins(it.at):Math.round(r.start/5)*5)}" title="Start no earlier than this" aria-label="Start no earlier than"><span class="nw"><button data-e="less" aria-label="15 minutes less">−</button> ${dur(it.m)} <button data-e="more" aria-label="15 minutes more">+</button></span><span class="nw"><button data-e="up" aria-label="Move earlier">↑</button> <button data-e="dn" aria-label="Move later">↓</button></span>${isBase?'':`<select data-move="${r.i}" aria-label="Move ${esc(name)} to another day"><option value="">Move to…</option>${days.filter(x=>x!==d).map(x=>`<option value="${x.date}">${nice(x.date)}</option>`).join('')}</select>`}<button data-e="rm">Remove</button><input id="note-${r.i}" data-note="${r.i}" value="${esc(it.note||'')}" placeholder="Your note" aria-label="Note"></div>`:''}</div>
    ${ph?`<button class="ph" data-zoom="${ph}" aria-label="Enlarge photo of ${esc(name)}">${img(ph,name)}</button>`:'<span></span>'}</li>`}).join('');
  const pick=d.base&&hotelPick(d.base),stops=w.rows.filter(r=>place(r.id).lat).map(r=>place(r.id));
  const seq=[place(d.from),...stops,...(d.base?[place(d.base)]:[place('sg')])].filter((p,j,a)=>!j||p!==a[j-1]);
  const gm=`https://www.google.com/maps/dir/?api=1&origin=${seq[0].lat},${seq[0].lng}&destination=${seq.at(-1).lat},${seq.at(-1).lng}&waypoints=${encodeURIComponent(seq.slice(1,-1).slice(0,9).map(p=>p.lat+','+p.lng).join('|'))}&travelmode=driving`;
  return`<div class="dh"><h1>${nice(d.date)}: ${esc(d.title)}</h1>${I.cny?`<span class="pill">${esc(I.cny)}</span>`:''}</div>
  ${optTabs(d.st,d.oid)}
  ${d.say?`<p class="say">${esc(d.say)}</p>`:''}
  <div class="gauges"><span>${cars(T)} ${TR[T]} roads</span>${[['Chinese food',I.open.zh],['Malay by day',I.open.md],['Malay at night',I.open.mn],['Indian food',I.open.ind],['Malls',I.open.mall]].map(([a,b])=>`<span>${pie(b)}${a} <span class="mute">${OPEN[b].toLowerCase()}</span></span>`).join('')}</div>
  <details class="exp"${['02-05','02-06'].includes(d.date)?' open':''}><summary>What to expect</summary><div>${[...(d.expect||[]),...(I.window&&w.drive>=60?[['Roads',I.window]]:[]),['Food',I.food]].map(e=>`<p><b>${esc(e[0])}</b><br>${esc(e[1])}</p>`).join('')}</div></details>
  <div id="mslot"></div>
  ${UI.edit?`<div class="ed"><label>Set off <input id="setoff" type="time" value="${d.start}" style="flex:none"></label>${d.edited?'<button data-reset>Reset this day</button>':''}</div>`:''}
  <ol class="tl"><li class="it"><time>${hm(mins(d.start))}</time><span class="rail"><b class="bed">⌂</b></span><div class="body"><h3>Leave ${esc(place(d.from).name)}</h3></div><span></span></li>${rows}${legRow(w.end.leg)}
  <li class="it"><time>${hm(w.end.t)}</time><span class="rail"><b class="bed">⌂</b></span><div class="body"><h3>${d.base?`${esc(D.bases[d.base].name)} for the night`:'Home'}</h3>${pick?`<p>${esc(pick.name)} <a class="link" href="#stays" data-base="${d.base}">${D.hotels[d.base].length-1} other stays</a></p>`:''}</div><span></span></li></ol>
  <p style="display:flex;gap:10px;flex-wrap:wrap"><a class="btn" style="text-decoration:none" href="${gm}" target="_blank" rel="noopener">Open day in Google Maps</a><button class="btn" data-copy>Copy day as text</button></p>
  ${UI.edit?addBox(d):''}
  <section class="sec"><h2>Our notes</h2><textarea id="daynote" aria-label="Notes for ${nice(d.date)}" placeholder="Anything to remember for this day">${esc(S.notes[d.date]||'')}</textarea></section>
  <div class="pn">${days[i-1]?`<button class="btn" data-day="${days[i-1].date}">← ${nice(days[i-1].date)}</button>`:'<span></span>'}${days[i+1]?`<button class="btn" data-day="${days[i+1].date}">${nice(days[i+1].date)} →</button>`:''}</div>`;
}
function nearby(d){const used=new Set(d.items.map(i=>i.p)),anch=[...d.items.map(i=>place(i.p)),d.base&&place(d.base)].filter(p=>p&&p.lat);
  return Object.entries({...D.places,...S.custom}).filter(([id,p])=>!used.has(id)&&p.lat&&!p.hidden).map(([id,p])=>({id,p,k:Math.min(...anch.map(a=>crow(a,p)))})).filter(x=>x.k<45).sort((a,b)=>a.k-b.k).slice(0,24)}
function addBox(d){return`<section class="sec"><h2>Add a stop</h2><div class="ideas">${nearby(d).map(x=>`<button data-add="${x.id}" title="${esc(x.p.what||'')}">${img(imgOf(x.id),'')?`<span class="add">${img(imgOf(x.id),'',1)}</span>${esc(x.p.name)}`:`<span class="add tile">${esc(x.p.name)}</span>`}<br><span class="mute">${Math.round(x.k)} km away</span></button>`).join('')}</div>
  <form class="ed" id="own"><input id="own-name" required placeholder="Your own stop" aria-label="Name"><input id="own-url" placeholder="Paste a Google Maps link (optional)" aria-label="Location" style="flex:2 1 220px"><label class="nw"><input id="own-min" type="number" min="5" step="5" value="60" style="width:70px"> min</label><button>Add</button></form></section>`}

/* ---------- stays ---------- */
const rm=(a,b)=>'RM '+a.toLocaleString('en')+(b>a?'–'+b.toLocaleString('en'):'');
const hotelPick=b=>{const L=D.hotels[b]||[];return L.find(h=>h.id===S.hotels[b])||L[0]};
function stays(){
  const all=[...new Set(['A','B'].flatMap(p=>D.plans[p].stages.flatMap(s=>D.stages[s].opts.flatMap(o=>D.stages[s].dates.map(x=>D.options[o].days[x].base)))))].filter(b=>b&&D.hotels[b]);
  const days=planDays(UI.plan),mine=[...new Set(days.map(d=>d.base).filter(Boolean))];
  const b=UI.base&&D.hotels[UI.base]?UI.base:mine[0],n=days.filter(d=>d.base===b),L=D.hotels[b],sel=hotelPick(b);
  const top=Math.max(...L.map(h=>h.rm?(h.rm[0]+h.rm[1])/2:0));
  const done=mine.filter(x=>S.booked[UI.plan+'~'+x]).length;
  const link=h=>{const a=n[0]?.date,z=n.length?n.at(-1).date:null;return`https://www.booking.com/searchresults.html?ss=${encodeURIComponent(h.name+' '+(h.area||''))}${a?`&checkin=2027-${a}&checkout=2027-02-${String(+z.slice(3)+1).padStart(2,'0')}`:''}&group_adults=4&no_rooms=2`};
  const tab=x=>{const q=days.filter(d=>d.base===x);return`<button data-pickbase="${x}" aria-pressed="${x===b}" class="btn">${S.booked[UI.plan+'~'+x]?'✓ ':''}${esc(D.bases[x].name)}${q.length?` · ${q.map(d=>dt(d.date).n).join(', ')}`:''}</button>`};
  return`<div class="dh" style="margin-top:8px"><h1>Where to sleep</h1><span class="mute">${done} of ${mine.length} booked</span></div><div class="prog"><i style="width:${done/mine.length*100}%"></i></div>
  <div class="bases">${mine.map(tab).join('')}</div><details style="margin-bottom:12px"${mine.includes(b)?'':' open'}><summary>Stays for the alternatives</summary><div class="bases" style="margin-top:8px">${all.filter(x=>!mine.includes(x)).map(tab).join('')}</div></details>
  <div class="dh"><h2>${esc(D.bases[b].name)}</h2><span class="mute">${n.length?`${n.length} night${n.length>1?'s':''} from ${nice(n[0].date)}`:'Not in your current route'}</span>${n.length?`<button class="btn" data-booked="${b}" aria-pressed="${!!S.booked[UI.plan+'~'+b]}">${S.booked[UI.plan+'~'+b]?'✓ Booked':'Mark as booked'}</button>`:''}</div>
  ${D.bases[b].stay?`<p class="say">${esc(D.bases[b].stay)}</p>`:''}
  <div class="hs"><div class="hrow hh"><span></span><span></span><span>Guests say</span><span>For four, a night</span><span></span></div>${L.map(h=>`<div class="hrow${h===sel?' on':''}"><input type="radio" name="h" id="h-${h.id}" data-h="${h.id}" ${h===sel?'checked':''}><label for="h-${h.id}"><h3>${esc(h.name)}${h===L[0]?' <span class="chip g">Our pick</span>':''}</h3><span>${esc(h.why)}</span><br><span class="mute">${esc(h.watch)}</span></label>
  <span><b title="${esc(h.rating)}">${h.score.toFixed(1)}</b> <span class="mute">${esc(h.area)}</span></span><span>${h.rm?`<i class="bar" style="width:${(h.rm[0]+h.rm[1])/2/top*100}%"></i><b title="${esc(h.price)}">${rm(...h.rm)}</b>`:`<b>${esc(h.price)}</b>`}<br><span class="mute">${esc(h.setup)}${/breakfast in/.test(h.price)?', breakfast in':''}. ${esc(h.parking||'')}</span></span><a href="${esc(h.url||link(h))}" target="_blank" rel="noopener">Check price</a></div>`).join('')}</div>`;
}

/* ---------- car, prep ---------- */
const ul=a=>`<ul>${a.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`;
function car(){const C=D.car;return`<h1 style="margin-top:8px">Car and border</h1>
 <table class="picks"><tbody>${C.picks.map(x=>`<tr><td class="mute">${esc(x[0])}</td><td><h2>${esc(x[1])}</h2>${x[4]?`<a href="${esc(x[4])}" target="_blank" rel="noopener">Book</a>`:''}</td><td><b>${esc(x[2])}</b></td><td>${esc(x[3])}</td></tr>`).join('')}</tbody></table>
 <details class="sec"><summary>${C.cross.length} ways to cross on Thu 4 Feb</summary><div class="scroll"><table class="stack"><thead><tr><th>Way across</th><th>Price for four</th><th>Bags</th><th>Verdict</th></tr></thead><tbody>${C.cross.map(x=>`<tr><td><b>${x.best?'✓ ':''}${esc(x.name)}</b></td><td>${esc(x.price)}</td><td>${esc(x.bags)}</td><td>${esc(x.say)}</td></tr>`).join('')}</tbody></table></div></details>
 <details class="sec"><summary>${C.models.length} cars: will four suitcases fit?</summary><div class="scroll"><table class="stack"><thead><tr><th>Car</th><th>Fit</th><th>Per day</th><th>Boot</th></tr></thead><tbody>${C.models.map(x=>`<tr><td><b>${x.best?'✓ ':''}${esc(x.name)}</b></td><td class="nw"><i class="dot ${{yes:'',tight:'h',no:'o'}[x.fit]}"></i>${{yes:'Yes',tight:'Tight',no:'No'}[x.fit]}</td><td>${esc(x.price)}</td><td>${esc(x.note)}</td></tr>`).join('')}</tbody></table></div></details>
 <details class="sec"><summary>${C.vendors.length} rental companies in JB</summary><div class="scroll"><table class="stack"><thead><tr><th>Company</th><th>Pickup</th><th>Hours</th><th>Price</th><th>Deposit and cover</th><th>Langkawi</th><th>Watch</th></tr></thead><tbody>${C.vendors.map(x=>`<tr><td><b>${x.best?'✓ ':''}${x.url?`<a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.name)}</a>`:esc(x.name)}</b></td><td>${esc(x.pickup)}</td><td>${esc(x.hours)}</td><td>${esc(x.price)}</td><td>${esc(x.cover)}</td><td>${esc(x.lgk)}</td><td>${esc(x.watch)}</td></tr>`).join('')}</tbody></table></div></details>
 <div class="cols"><section class="sec"><h2>Before you drive off</h2>${ul(C.pickup)}</section><div><section class="sec"><h2>Going home on Sun 14 Feb</h2>${ul(C.home)}</section>${UI.plan==='A'?`<section class="sec"><h2>Langkawi ferry</h2>${ul(C.ferry)}</section>`:''}</div></div>`}
const byDate=s=>s==='Now'?0:+new Date(`${s} ${/Dec/.test(s)?2026:2027}`);
function prep(){const P=D.prep,L=P.checks.filter(c=>c.plan==='both'||c.plan===UI.plan).sort((a,b)=>byDate(a.by)-byDate(b.by)),n=L.filter(c=>S.checks[c.id]).length;
 return`<div class="dh" style="margin-top:8px"><h1>To do before you go</h1><span class="mute">${n} of ${L.length}</span></div><div class="prog"><i style="width:${n/L.length*100}%"></i></div>
 <div>${L.map(c=>{const ok=S.checks[c.id],late=!ok&&byDate(c.by)&&byDate(c.by)+864e5<Date.now();return`<div class="ck${ok?' done':''}"><input type="checkbox" id="c-${c.id}" data-ck="${c.id}" ${ok?'checked':''}><b class="nw${late?' late':''}">${esc(c.by)}${late?', overdue':''}</b><label for="c-${c.id}"><h3>${esc(c.item)}</h3><span class="mute">${esc(c.why)}</span>${c.link?` <a href="${esc(c.link)}" target="_blank" rel="noopener">Open</a>`:''}</label></div>`}).join('')}</div>`}
function info(){const P=D.prep,b=budget(UI.plan),tot=k=>b.reduce((s,x)=>s+x[k],0);
 return`<h1 style="margin-top:8px">Budget, weather and safety</h1>
 <div class="cols"><section class="sec"><h2>Budget for four, ${esc(D.plans[UI.plan].name)} plan</h2><table class="num"><tbody>${b.map(x=>`<tr><td>${esc(x.item)}<br><span class="mute">${esc(x.basis)}</span></td><td>${rm(x.lo,x.hi)}</td></tr>`).join('')}<tr><td><b>Total</b></td><td><b>${rm(tot('lo'),tot('hi'))}</b></td></tr></tbody></table><p class="mute">${esc(P.fx)}</p></section>
 <section class="sec"><h2>Weather in early February</h2><table><tbody>${P.weather.map(w=>`<tr><td><b>${esc(w.base)}</b></td><td class="nw"><span class="rng"><i style="left:${(w.lo-12)/24*100}%;width:${(w.hi-w.lo)/24*100}%"></i></span>${w.lo}–${w.hi}°C</td><td>${/\d/.test(w.rain)?`${esc(w.rain)} of rain. `:`${esc(w.rain)}. `}${esc(w.note)}</td></tr>`).join('')}</tbody></table></section></div>
 <section class="sec"><h2>Staying safe</h2><table class="stack"><thead><tr><th>Where</th><th>Good areas</th><th>Avoid</th><th>Watch for</th></tr></thead><tbody>${P.safety.map(s=>`<tr><td><b>${esc(s.place)}</b></td><td>${esc(s.ok)}</td><td>${esc(s.avoid)}</td><td>${esc(s.note)}</td></tr>`).join('')}</tbody></table></section>
 <div class="cols"><section class="sec"><h2>Numbers to save</h2><table class="num"><tbody>${P.contacts.map(c=>`<tr><td>${esc(c[0])}<br><span class="mute">${esc(c[2]||'')}</span></td><td><a href="tel:${esc(c[1].replace(/[^+\d]/g,''))}"><b>${esc(c[1])}</b></a></td></tr>`).join('')}</tbody></table></section><div><section class="sec"><h2>Good manners</h2>${ul(P.manners)}</section><section class="sec"><h2>Still to be confirmed</h2>${ul(P.unsure)}</section></div></div>
 <details class="sec"><summary>Sources</summary><div class="more">${P.sources.map(s=>`<a href="${esc(s[1])}" target="_blank" rel="noopener">${esc(s[0])}</a>`).join('')}</div></details>
 <details class="sec" style="margin-bottom:60px"><summary>Photo and map credits</summary><div class="more">${Object.entries(D.photos).map(([k,p])=>`<a href="${esc(p.page)}" target="_blank" rel="noopener">${esc(p.title)}, ${esc(p.by)}, ${esc(p.lic)}</a>`).join('')}<span>Map data © OpenStreetMap contributors (ODbL), geoBoundaries, Natural Earth. Routes by OSRM.</span></div></details>`}

/* ---------- map ---------- */
let map,layer,plate,pins={},stops=null;
function initMap(){
  if(!window.L){$('#map').textContent='Map library did not load. Check your connection and refresh.';return}
  map=L.map('map',{zoomControl:false,minZoom:6,maxZoom:15,zoomSnap:.25,attributionControl:true,scrollWheelZoom:true,maxBounds:[[-1.5,96],[9.5,108]]});
  L.control.zoom({position:'topright'}).addTo(map);map.attributionControl.setPrefix(false).addAttribution('© OpenStreetMap contributors');
  map.createPane('land').style.zIndex=200;map.createPane('roads').style.zIndex=300;
  const sv=L.svg({pane:'land',padding:.6}),rv=L.svg({pane:'roads',padding:.6});
  L.geoJSON({type:'FeatureCollection',features:G.land.nb},{pane:'land',renderer:sv,interactive:false,style:{className:'nbr'}}).addTo(map);
  L.geoJSON({type:'FeatureCollection',features:G.land.my},{pane:'land',renderer:sv,interactive:false,style:{className:'lnd'}}).addTo(map);
  const flip=a=>a.map(l=>l.map(p=>[p[1],p[0]]));
  L.polyline(flip(G.roads.m),{pane:'roads',renderer:rv,interactive:false,className:'mw',weight:2.2}).addTo(map);
  const minor=L.polyline(flip([...G.roads.t,...G.roads.p,...G.roads.s]),{pane:'roads',renderer:rv,interactive:false,className:'mw2',weight:1.6});
  const z=()=>{map.getZoom()>=8.5?minor.addTo(map):minor.remove()};map.on('zoomend',z);
  layer=L.layerGroup().addTo(map);plate=L.layerGroup().addTo(map);map.setView([4.2,101.8],7);z();map.on('zoomend',drawPins);
  new ResizeObserver(()=>map.invalidateSize()).observe($('#map'));
}
const lab=(p,t,s,left)=>L.marker([p.lat,p.lng],{interactive:false,icon:L.divIcon({className:'',iconSize:[0,0],html:`<div class="lab${left?' l':''}${s==='town'?' town':''}" style="position:absolute;${left?'right:auto;left:-20px':'left:20px'};top:-9px">${esc(t)}${s&&s!=='town'?`<small>${esc(s)}</small>`:''}</div>`})});
const path=(l,cls)=>{L.polyline(l.line,{className:'rt rt0',weight:7,interactive:false}).addTo(layer);
  return L.polyline(l.line,{className:'rt '+cls,weight:4,dashArray:l.mode?'2 9':l.rough?'7 8':null}).addTo(layer).bindTooltip(`${esc(place(l.a).name)} to ${esc(place(l.b).name)}: ${dur(l.min)}${l.walk?'':', '+l.km+' km'}`,{sticky:true})};
/* Day pins: stops that would overlap share one pin ("7·8"), and a name is drawn only where there is room for it. */
const pen=document.createElement('canvas').getContext('2d');const wide=t=>{pen.font='600 13px Barlow,sans-serif';return pen.measureText(t).width};
const join=n=>n.length>2&&n.at(-1)-n[0]===n.length-1?n[0]+'–'+n.at(-1):n.join('·');
function drawPins(){
  plate.clearLayers();pins={};if(!stops)return;
  const C=[],box=[],Z=map.getSize(),hit=r=>box.some(b=>r[0]<b[2]&&r[2]>b[0]&&r[1]<b[3]&&r[3]>b[1]),out=r=>r[0]<4||r[2]>Z.x-4||r[1]<4||r[3]>Z.y-14;
  stops.forEach(s=>{const q=map.latLngToContainerPoint([s.lat,s.lng]),c=C.find(c=>Math.hypot(c.q.x-q.x,c.q.y-q.y)<27);c?c.L.push(s):C.push({q,L:[s]})});
  C.forEach(c=>{const n=c.L.filter(s=>s.n).map(s=>s.n),bed=c.L.some(s=>!s.n);c.t=(bed?'⌂ ':'')+join(n);c.t=c.t.trim();c.w=Math.max(26,wide(c.t)+14);box.push([c.q.x-c.w/2,c.q.y-13,c.q.x+c.w/2,c.q.y+13])});
  C.forEach(c=>{const a=c.L[0],cls='pin'+(c.L.some(s=>s.fest)?' fest':c.L.every(s=>!s.n)?' bed':'');
    const m=L.marker([a.lat,a.lng],{zIndexOffset:500,icon:L.divIcon({className:cls,iconSize:[c.w,26],html:c.t})}).addTo(plate).bindTooltip(c.L.map(s=>(s.n?s.n+'. ':'⌂ ')+esc(s.full)).join('<br>'));
    const f=c.L.find(s=>s.n);if(f)m.on('click',()=>$(`.it[data-n="${f.i}"]`)?.scrollIntoView({behavior:'smooth',block:'center'}));
    c.L.forEach(s=>{if(s.n)pins[s.i]=m})});
  const write=(lat,lng,q,w0,t,town)=>{const w=wide(t)+4,h=17,at=[[q.x+w0/2+5,q.y-8],[q.x-w0/2-5-w,q.y-8],[q.x-w/2,q.y+15],[q.x-w/2,q.y-31]].slice(0,town?1:4).find(p=>{const r=[p[0],p[1],p[0]+w,p[1]+h];return!hit(r)&&!out(r)});if(!at)return;
    box.push([at[0],at[1],at[0]+w,at[1]+h]);L.marker([lat,lng],{interactive:false,icon:L.divIcon({className:'',iconSize:[0,0],html:`<div class="lab${town?' town':''}" style="position:absolute;left:${at[0]-q.x}px;top:${at[1]-q.y}px">${esc(t)}</div>`})}).addTo(plate)};
  C.forEach(c=>{const n=[...new Set(c.L.map(s=>s.name).filter(Boolean))];for(const t of[n.join(', '),n[0]&&n.length>1?n[0]+' +'+(n.length-1):'']){if(!t||t.length>34)continue;const k=box.length;write(c.L[0].lat,c.L[0].lng,c.q,c.w,t);if(box.length>k)break}});
  D.towns.forEach(t=>{const q=map.latLngToContainerPoint([t[1],t[2]]);write(t[1],t[2],q,0,t[0],true)});
}
function drawMap(days,W){
  if(!map)return;layer.clearLayers();stops=null;let B=[];
  const d=UI.view==='trip'&&days.find(x=>x.date===UI.day);
  if(!d){
    W.forEach((w,i)=>w.legs.forEach(l=>{if(l.walk||(l.km<9&&!l.mode))return;path(l,'rt1').on('click',()=>go(days[i].date));B.push(...l.line)}));
    const seen={};days.forEach(x=>{if(x.base)(seen[x.base]=seen[x.base]||[]).push(x)});
    Object.entries(seen).forEach(([b,x])=>{const p=D.bases[b],z=x.length>1?50:40,im=pic(p.img,1);
      L.marker([p.lat,p.lng],{icon:L.divIcon({className:'bpin',iconSize:[z,z],html:im?`<img src="${im}" alt="">`:''}),title:p.name}).addTo(layer).on('click',()=>go(x[0].date));
      const left=p.side==='l';L.marker([p.lat,p.lng],{interactive:false,icon:L.divIcon({className:'',iconSize:[0,0],html:`<div class="lab${left?' l':''}" style="position:absolute;left:${left?-z/2-8:z/2+8}px;top:-17px">${esc(p.short||p.name)}<small>${x.length>1?`${dt(x[0].date).n}–${dt(x.at(-1).date).n+1} Feb`:nice(x[0].date)}</small></div>`})}).addTo(layer);B.push([p.lat,p.lng])});
    if(innerWidth>=900)lab({lat:place('sg').lat-.24,lng:place('sg').lng-.35},'Singapore','town').addTo(layer);B.push([place('sg').lat,place('sg').lng]);
  }else{
    const w=W[days.indexOf(d)];
    w.legs.forEach(l=>{path(l,l.walk||l.mode||l.km<35?'rt1':l.r<=2?'g':l.r===3?'m':'b');B.push(...l.line)});
    const f=place(d.from),home=p=>({lat:p.lat,lng:p.lng,name:p.short||p.name,full:p.name});stops=[home(f)];B.push([f.lat,f.lng]);
    if(d.base&&d.base!==d.from){const p=D.bases[d.base];stops.push(home(p));B.push([p.lat,p.lng])}
    let n=0;w.rows.forEach(r=>{if(r.it.p==='@base')return;n++;const p=place(r.id);if(!p.lat)return;stops.push({n,i:r.i,lat:p.lat,lng:p.lng,fest:r.it.fest,name:(r.it.s||p.s||r.it.name||p.name).split('|')[0],full:r.it.name||p.name});B.push([p.lat,p.lng])});
  }
  if(B.length&&!d)D.towns.forEach(t=>{if(days.some(x=>x.base&&crow(D.bases[x.base],{lat:t[1],lng:t[2]})<(innerWidth<900?100:30)))return;lab({lat:t[1],lng:t[2]},t[0],'town').addTo(layer)});
  map.invalidateSize();if(B.length)map.fitBounds(L.latLngBounds(B),{paddingTopLeft:d?[46,46]:[96,40],paddingBottomRight:d?[60,46]:innerWidth<900?[92,56]:[112,34],maxZoom:13.5,animate:false});
  drawPins();
}

/* ---------- draw + events ---------- */
function draw(){
  const days=planDays(UI.plan),W=days.map(walkDay),trip=UI.view==='trip';
  if(!UI.day||!days.some(d=>d.date===UI.day))UI.day=null;
  $$('#plans button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.plan===UI.plan));
  $$('.top nav a').forEach(a=>{const on=a.hash==='#'+UI.view||(a.hash==='#trip'&&trip);on?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')});
  $('#split').classList.toggle('hide',!trip);$('#ribbon').classList.toggle('hide',!trip);$('#wide').classList.toggle('hide',trip);$('#edit').hidden=!(trip&&UI.day);
  $('#edit').setAttribute('aria-pressed',UI.edit);$('#edit').textContent=UI.edit?'Done':'Edit day';
  const mb=$('.mapbox');$('#split').append(mb);
  if(trip){ribbon(days,W);const i=days.findIndex(d=>d.date===UI.day);$('#left').innerHTML=i<0?overview(days,W):dayView(days[i],W[i],days);if(innerWidth<=900)$('#mslot')?.append(mb);fit();drawMap(days,W)}
  else{$('#left').innerHTML='';$('#wide').innerHTML={stays,car,prep,info}[UI.view]();
    $$('#wide .stack').forEach(t=>{const h=$$('th',t).map(x=>x.textContent);$$('tbody tr',t).forEach(r=>$$('td',r).forEach((c,i)=>c.dataset.l=h[i]))})}
}
function go(day){UI.view='trip';UI.day=day;const h=day?'#feb-'+(+day.slice(3)):'#trip';if(location.hash!==h)location.hash=h;else draw();
  if(innerWidth>900)scrollTo({top:$('#ribbon').offsetTop?Math.min(scrollY,60):0});else scrollTo({top:0})}
function route0(){const h=location.hash.slice(1),m=h.match(/^feb-(\d+)$/);if(m){UI.view='trip';UI.day='02-'+m[1].padStart(2,'0')}else if(['stays','car','prep','info'].includes(h)){UI.view=h}else{UI.view='trip';UI.day=null}UI.edit=UI.edit&&!!UI.day;draw()}
addEventListener('hashchange',()=>{route0();if(UI.view!=='trip')scrollTo(0,0)});
let tt;const toast=t=>{$('#toast').textContent=t;$('#toast').classList.add('on');clearTimeout(tt);tt=setTimeout(()=>$('#toast').classList.remove('on'),2200)};
const curDay=()=>planDays(UI.plan).find(d=>d.date===UI.day);
function editDay(fn){const d=curDay();mark();const x=S.days[d.key]?clone(S.days[d.key]):{start:d.start,items:clone(d.items)};fn(x);S.days[d.key]=x;touch('day_'+d.key);const y=scrollY;draw();scrollTo(0,y)}
document.addEventListener('click',e=>{
  const t=e.target.closest('button,a');if(!t)return;const s=t.dataset;
  if('cmp' in s){e.preventDefault();if(UI.view!=='trip'||UI.day)go(null);setTimeout(()=>$('#cmp')?.scrollIntoView({behavior:'smooth'}),60)}
  else if(s.plan){UI.plan=s.plan;UI.base=null;keepUI();draw()}
  else if(s.day)go(s.day);
  else if(s.opt){const[st,o]=s.opt.split('~');mark();choose(UI.plan,st,o);touch('main');const y=scrollY;draw();scrollTo(0,y);toast('Switched to '+D.options[o].label)}
  else if(s.base){UI.base=s.base}
  else if(s.pickbase){UI.base=s.pickbase;draw()}
  else if(s.booked){const k=UI.plan+'~'+s.booked;mark();S.booked[k]=!S.booked[k];touch('main');draw()}
  else if(s.zoom){const p=D.photos[s.zoom];$('#zoom').innerHTML=`<img src="${pic(s.zoom)}" alt="${esc(p.title)}"><p><span>${esc(p.title)} <span class="mute">${esc(p.by)}, ${esc(p.lic)}</span></span><button class="link" onclick="this.closest('dialog').close()">Close</button></p>`;$('#zoom').showModal()}
  else if(s.e){const i=+t.closest('.ed').dataset.i;editDay(d=>{const a=d.items;if(s.e==='rm')a.splice(i,1);if(s.e==='up'&&i>0)[a[i-1],a[i]]=[a[i],a[i-1]];if(s.e==='dn'&&i<a.length-1)[a[i+1],a[i]]=[a[i],a[i+1]];if(s.e==='less')a[i].m=Math.max(5,a[i].m-15);if(s.e==='more')a[i].m+=15})}
  else if(s.add){editDay(d=>{const last=d.items.at(-1);d.items.splice(last?.p==='@base'?d.items.length-1:d.items.length,0,{p:s.add,m:D.places[s.add]?.m||60})});toast('Added. Move it with the arrows.')}
  else if('reset' in s){const d=curDay();mark();delete S.days[d.key];touch('day_'+d.key);draw()}
  else if('copy' in s){const d=curDay(),w=walkDay(d);let x=`${nice(d.date)}: ${d.title}\n`;w.rows.forEach(r=>{if(r.leg)x+=`   ${r.leg.mode||(r.leg.walk?'walk':'drive')} ${dur(r.leg.min)}\n`;x+=`${hm(r.start)} ${r.it.name||(r.it.p==='@base'?'Check in and rest':place(r.id).name)}\n`});if(d.base)x+=`${hm(w.end.t)} Sleep: ${hotelPick(d.base)?.name||D.bases[d.base].name}`;navigator.clipboard.writeText(x).then(()=>toast('Copied'),()=>toast('Copy was blocked by the browser'))}
});
$('#edit').onclick=()=>{UI.edit=!UI.edit;draw()};
$('#zoom').onclick=e=>{if(e.target===e.currentTarget)e.currentTarget.close()};
document.addEventListener('change',e=>{const t=e.target,s=t.dataset;
  if(s.h){const b=UI.base&&D.hotels[UI.base]?UI.base:planDays(UI.plan)[0].base;mark();S.hotels[b]=s.h;touch('main');draw();$('#h-'+s.h)?.focus()}
  else if(s.ck){mark();S.checks[s.ck]=t.checked;touch('main');draw();$('#c-'+s.ck)?.focus()}
  else if(s.at&&t.value){const i=+s.at;editDay(d=>{d.items[i].at=t.value});const r=walkDay(curDay()).rows[i];if(r&&r.start>mins(t.value)+4)toast('The earliest you can be there is '+hm(r.start))}
  else if(s.move&&t.value){const i=+s.move,to=planDays(UI.plan).find(x=>x.date===t.value),x=S.days[to.key]?clone(S.days[to.key]):{start:to.start,items:clone(to.items)};
    editDay(d=>{const[it]=d.items.splice(i,1);delete it.at;delete it.by;x.items.splice(x.items.at(-1)?.p==='@base'?x.items.length-1:x.items.length,0,it);S.days[to.key]=x});touch('day_'+to.key);toast('Moved to '+nice(to.date))}
  else if(s.note!=null)editDay(d=>{d.items[+s.note].note=t.value});
  else if(t.id==='setoff'&&t.value)editDay(d=>{d.start=t.value});
  else if(t.id==='daynote'){mark();S.notes[UI.day]=t.value;touch('main')}
});
document.addEventListener('submit',e=>{if(e.target.id!=='own')return;e.preventDefault();
  const u=$('#own-url').value,m=u.match(/!3d(-?\d+\.\d+)!4d(-?\d+\.\d+)/)||u.match(/@(-?\d+\.\d+),(-?\d+\.\d+)/)||u.match(/(-?\d+\.\d+)[, ]+(-?\d+\.\d+)/),id='own-'+Date.now().toString(36);
  const nm=$('#own-name').value.trim(),mn=Math.max(5,+$('#own-min').value||60);
  S.custom[id]={name:nm,lat:m?+m[1]:0,lng:m?+m[2]:0};editDay(d=>d.items.push({p:id,m:mn}));touch('main');toast(m?'Added':'Added without a map pin')});
const hot=(e,on)=>{const r=e.target.closest?.('.it[data-n]');if(r)pins[r.dataset.n]?.getElement()?.classList.toggle('hot',on)};
document.addEventListener('mouseover',e=>hot(e,true));document.addEventListener('mouseout',e=>hot(e,false));
addEventListener('keydown',e=>{if(e.target.matches?.('input,textarea,select')||!UI.day||UI.view!=='trip'||$('#zoom').open)return;const L=planDays(UI.plan).map(d=>d.date),i=L.indexOf(UI.day);if(e.key==='ArrowRight'&&L[i+1])go(L[i+1]);if(e.key==='ArrowLeft'&&L[i-1])go(L[i-1])});
addEventListener('claude:export',()=>{});
window.claude?.hot?.snapshot?.(()=>({plan:UI.plan,edit:UI.edit,base:UI.base,y:scrollY,note:$('#daynote')?.value}));
matchMedia('(max-width:900px)').addEventListener('change',()=>draw());document.fonts?.ready.then(()=>{fit();if(map)drawPins()});addEventListener('resize',fit);
const boot=h=>{if(h?.plan){UI.plan=h.plan;UI.base=h.base;UI.edit=h.edit}initMap();route0();if(h?.note!=null&&$('#daynote'))$('#daynote').value=h.note;if(h?.y)scrollTo(0,h.y)};
window.claude?.hot?.ready?window.claude.hot.ready(boot):boot(window.claude?.hot?.data);
}
