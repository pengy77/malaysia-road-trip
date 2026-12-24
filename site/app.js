/* Malaysia CNY planner. Data lives in data/*.js; this file only draws it. */
{
const D=window.TRIP; D.photos??={}; D.gpics??={}; const G=window.GEO, R=window.ROUTES||{geo:{},mat:{ids:[],min:[],km:[]}};
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const clone=o=>JSON.parse(JSON.stringify(o));
const hm=m=>{m=Math.round(m/5)*5;const h=Math.floor(m/60)%24,n=m%60;return(h%12||12)+(n?'.'+String(n).padStart(2,'0'):'')+(h<12?'am':'pm')};
const CAR='<svg class="car" viewBox="0 0 16 11" role="img" aria-label="Driving"><path fill="currentColor" d="M3.2 1.3C3.4.5 4 0 4.8 0h6.4c.8 0 1.4.5 1.6 1.3L13.6 4c.9.2 1.4.9 1.4 1.8V9h-1v1.2c0 .4-.4.8-.8.8h-.9c-.4 0-.8-.4-.8-.8V9h-7v1.2c0 .4-.4.8-.8.8h-.9c-.4 0-.8-.4-.8-.8V9H1V5.800C1 4.900 1.500 4.200 2.400 4zM3.700 4h8.600l-.7-2.300H4.400z"/></svg>';
const BED='<svg class="bd" viewBox="0 0 18 13" aria-hidden="true"><path fill="currentColor" d="M0 0h2v7h14V5.500h2V13h-2v-2.500H2V13H0zM8 2h6a3 3 0 0 1 3 3v1H8z"/><circle cx="5" cy="4" r="1.900" fill="currentColor"/></svg>';
const PIN='<svg class="mk" viewBox="0 0 10 13" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="M5 0a5 5 0 0 1 5 5c0 3.3-3.6 6.7-5 8C3.6 11.7 0 8.3 0 5a5 5 0 0 1 5-5zm0 3.2a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6z"/></svg>';
const ico=(d,w=16)=>`<svg class="vi" viewBox="0 0 ${w} 16" aria-hidden="true">${d}</svg>`;
const VEH={drive:ico('<path fill="currentColor" d="M3.3 3.6C3.5 2.900 4.100 2.400 4.900 2.400h6.200c.8 0 1.400.5 1.600 1.200l.8 2.700c.9.2 1.500.9 1.500 1.800v3.200h-1v1.300c0 .5-.4.9-.9.9h-.8c-.5 0-.9-.4-.9-.9v-1.300H4.600v1.300c0 .5-.4.9-.9.9h-.8c-.5 0-.9-.4-.9-.9v-1.300H1V8.100c0-.9.600-1.600 1.500-1.800zM3.900 6.200h8.200l-.7-2.300H4.600zM4 9.700a.9.9 0 1 0 0-1.800.9.9 0 0 0 0 1.800zm8 0a.9.9 0 1 0 0-1.800.9.9 0 0 0 0 1.800z"/>'),
  walk:ico('<circle cx="9" cy="2.300" r="1.600" fill="currentColor"/><path d="M8.600 5.500 7.700 9.600l2.400 2 .8 3.200M7.700 9.600 6.800 12l-2.200 2.700M8.600 5.500 6 6.700l-.7 2.500M8.600 5.500l1.500 2.200 2.200.7" fill="none" stroke="currentColor" stroke-width="1.600" stroke-linecap="round" stroke-linejoin="round"/>'),
  ferry:ico('<path fill="currentColor" d="M7 1.500h2V4h2.500v2.700L14 7.800l-1.700 4c-.8 0-1.400-.6-2.200-.6s-1.300.6-2.100.6-1.300-.6-2.100-.6-1.400.6-2.200.6L2 7.800l2.500-1.100V4H7z"/><path d="M1.500 13.800c1.100 0 1.100.8 2.200.8s1.100-.8 2.200-.8 1.100.8 2.200.8 1.100-.8 2.200-.8 1.100.8 2.200.8 1.100-.8 2-.8" fill="none" stroke="currentColor" stroke-width="1.200" stroke-linecap="round"/>'),
  train:ico('<path fill="currentColor" fill-rule="evenodd" d="M5 1h6a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2l1.500 2.500h-1.700L9.900 12.800H6.100l-.9 1.700H3.500L5 12a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2zm-.5 2.500v3.500h7V3.500zM6 10.500a.9.9 0 1 0 0-1.800.9.9 0 0 0 0 1.800zm4 0a.9.9 0 1 0 0-1.800.9.9 0 0 0 0 1.800z"/>')};
VEH.boat=VEH.ferry;VEH.fly=VEH.drive;
const mins=s=>{const[a,b]=String(s||'0:0').split(':');return a*60+ +b};
const dur=m=>{m=m>0?Math.max(5,Math.round(m/5)*5):0;return m<60?m+' min':Math.floor(m/60)+' h'+(m%60?' '+m%60:'')};
const DOW=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
const dt=d=>{const x=new Date(2027,+d.slice(0,2)-1,+d.slice(3));return{w:DOW[x.getDay()],n:x.getDate()}};
const nice=d=>dt(d).w+' '+dt(d).n+' Feb';
const LANT='<svg class="lant" viewBox="0 0 17 20" aria-label="New Year" role="img"><path d="M8.5 0v3M5 3h7v2H5z" stroke="var(--gold)" fill="var(--gold)"/><ellipse cx="8.5" cy="9.5" rx="7.5" ry="5.5" fill="var(--lant)"/><path d="M8.5 4v11M4.8 5c-1.6 3-1.6 6 0 9M12.2 5c1.6 3 1.6 6 0 9" stroke="#ffb3cf" fill="none" stroke-width=".9"/><path d="M6 15h5v1.6H6zM8.5 16v4" stroke="var(--gold)" fill="var(--gold)"/></svg>';
const TR=['','Clear','Light','Busy','Heavy','Jammed'];
const MODE={train:'Train',ferry:'Ferry',fly:'Flight',boat:'Boat'};
const OPEN=['Shut','Few','Half','Most','Normal'];
const pie=n=>`<i class="pie p${n}" style="--p:${n*25}%"></i>`;
const cars=n=>`<span class="cars t${n}" role="img" aria-label="Traffic ${n} of 5, ${TR[n]}">${'<i></i>'.repeat(5)}</span>`;

/* ---------- state ---------- */
let S={opts:{},hotels:{},food:{},booked:{},checks:{}};
const UI={plan:Object.keys(D.plans)[0],view:'trip',day:null,sel:null,alt:null}; // alt = another place to eat, being looked at
const LS='my-cny-2027',LU='my-cny-2027-ui';
try{Object.assign(S,JSON.parse(localStorage.getItem(LS)||'{}'));Object.assign(UI,JSON.parse(localStorage.getItem(LU)||'{}'))}catch{}
if(!D.plans[UI.plan])UI.plan=Object.keys(D.plans)[0];
const undo=[];
let db=null,ready=false,dirty=false,writing=false;
const save=$('#save');
const status=(c,t,why)=>{save.className=c;save.title=why||t;save.textContent=(c==='wait'?'… ':'✓ ')+t};
const here=()=>status('here','Saved here','Saved in this browser only');
/* Shared copy: one doc for everything ticked or picked. */
const KEEP=['opts','hotels','food','booked','checks'];
async function push(){
  if(!db||!ready||writing)return; writing=true;
  while(dirty){dirty=false;status('wait','Saving');
    try{await db.doc('trip/main').set(clone(Object.fromEntries(KEEP.map(k=>[k,S[k]]))))}catch(e){here();writing=false;return}}
  writing=false;status('ok','Saved');
}
function touch(){try{localStorage.setItem(LS,JSON.stringify(S))}catch{}dirty=true;push()}
function keepUI(){try{localStorage.setItem(LU,JSON.stringify({plan:UI.plan}))}catch{}}
function mark(){undo.push(JSON.stringify(S));if(undo.length>40)undo.shift();$('#undo').hidden=false}
$('#undo').onclick=()=>{const b=undo.pop();if(!b)return;S=JSON.parse(b);touch();$('#undo').hidden=!undo.length;draw()};
(async()=>{let u=null;try{u=await window.claude?.use?.('db')}catch{}
  if(!u){here();return}
  db=u;status('wait','Loading');
  const slow=setTimeout(()=>here(),10000);
  db.collection('trip').onSnapshot(q=>{clearTimeout(slow);
    if(q.metadata?.fromCache&&!q.docs.length)return;
    let ch=false;q.docs.forEach(d=>{if(dirty||d.id!=='main')return;const v=clone(d.data());
      for(const k of KEEP)if(v[k]&&JSON.stringify(v[k])!==JSON.stringify(S[k])){S[k]=v[k];ch=true}});
    if(!q.metadata?.fromCache){if(!ready){ready=true;push()}if(!dirty)status('ok','Saved')}
    if(ch){try{localStorage.setItem(LS,JSON.stringify(S))}catch{};if(!document.activeElement?.matches('input,select'))draw()}
  },()=>here());
})();

/* ---------- plan model ---------- */
const place=id=>D.places[id]||D.bases[id]||{name:id,lat:0,lng:0};
const optId=(plan,st)=>{const c=S.opts[plan+'~'+st];return D.stages[st].opts.includes(c)?c:D.stages[st].opts[0]};
/* Options with the same group go together, so choosing one switches the others. */
function choose(plan,st,o){const g=D.options[o].group,was=D.options[optId(plan,st)].group;S.opts[plan+'~'+st]=o;
  for(const x of D.plans[plan].stages){if(x===st)continue;const L=D.stages[x].opts,m=g&&L.find(i=>D.options[i].group===g),cur=D.options[optId(plan,x)].group;
    if(m)S.opts[plan+'~'+x]=m;else if(cur&&cur!==g)S.opts[plan+'~'+x]=L.find(i=>!D.options[i].group)}}
/* What a stop says. The visit's own words win over the place's; tonight's hotel is "Check in" once, then a rest. */
const titleOf=(it,d)=>it.p==='@base'?(d.base!==d.from&&d.items.find(x=>x.p==='@base')===it?'Check in':it.m<=45?'Freshen up at the hotel':'Rest at the hotel'):it.name||place(it.p).do||place(it.p).name;
const aboutOf=it=>it.what??(it.p==='@base'?'':place(it.p).what||'');
/* Other places to eat (food.js). S.food[date~stop] = the one picked instead. It takes over the stop's slot; the words, cost and pin are its own. */
const weekday=d=>['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][new Date(2027,+d.slice(0,2)-1,+d.slice(3)).getDay()];
const others=({date,oid},id)=>(D.alts?.[oid+'~'+date+'~'+id]||D.alts?.[date+'~'+id]||D.alts?.[id]||[]).filter(x=>D.places[x]&&!D.places[x].shut?.includes(weekday(date)));
function swap(it,id){const p=place(id),o=place(it.p),meal=([it.name,o.do,it.s].join(' ').match(/reunion dinner|breakfast|brunch|lunch|dinner|supper/i)||['meal'])[0].toLowerCase(),here=crow(o,p)<.15,{name,what,cost,open,tip,img,top,note,s,by,fest,...r}=it;
  return{...r,p:id,was:it,name:p.do||p.dish+' '+meal,s:p.do?p.s:meal[0].toUpperCase()+meal.slice(1),...(here&&by&&{by}),...(fest&&(here||/reunion/.test(meal))&&{fest})}}
/* Minutes from midnight when it next opens, at or after t. hrs can hold two sittings: "11:00-15:00,17:30-21:00". */
const opens=(hrs,t,m=30)=>{const L=(hrs||'').split(',').filter(Boolean).map(x=>x.split('-').map(mins));return!L.length||L.some(([a,z])=>t>=a&&t+m<=z)?t:L.map(x=>x[0]).find(a=>a>t)??t};
function planDays(plan,force={}){
  const out=[];let prev='sg',patch={};
  for(const st of D.plans[plan].stages){const oid=force[st]||optId(plan,st),o=D.options[oid];
    for(const date of D.stages[st].dates){
      const def=o.days[date],d=clone(def);
      const p=[].concat(patch[date]||[]).find(x=>!x.only||x.only.includes(oid)); // one patch or a list. 'only' limits it to some options
      if(p){if(p.title)d.title=p.title;if(p.say)d.say=p.say;if(p.start)d.start=p.start;if(p.drop)d.items=d.items.filter(i=>!p.drop.includes(i.p));if(p.set)d.items.forEach(i=>Object.assign(i,p.set[i.p]));if(p.add)d.items.unshift(...clone(p.add))}
      out.push({date,st,oid,from:prev,base:def.base||null,...d});
      if(def.base)prev=def.base;
    }
    if(o.patch)patch={...patch,...o.patch};
  }
  for(const d of out)d.items=d.items.map(i=>{const id=S.food?.[d.date+'~'+i.p];return id&&others(d,i.p).includes(id)?swap(i,id):i});
  return out;
}
const rad=x=>x*Math.PI/180;
const crow=(a,b)=>{const h=Math.sin(rad(b.lat-a.lat)/2)**2+Math.cos(rad(a.lat))*Math.cos(rad(b.lat))*Math.sin(rad(b.lng-a.lng)/2)**2;return 12742*Math.asin(Math.sqrt(h))};
const mi={};R.mat.ids.forEach((x,i)=>mi[x]=i);
function route(a,b,date,a0=a,b0=b){ // a0, b0 = the plan's own stops, when another place to eat stands in for one
  if(a===b)return null;const A=place(a),B=place(b);if(!A.lat||!B.lat)return null;
  const L=D.legs[a+'|'+b]||(crow(A,place(a0))<4&&crow(B,place(b0))<4&&D.legs[a0+'|'+b0])||{},c=crow(A,B);if(c<.12)return null;
  let km,n,est=false,g=R.geo[a+'|'+b];
  if(L.mode)return{a,b,mode:L.mode,km:Math.round(c),n:L.n,x:0,min:L.n,line:[[A.lat,A.lng],...(L.via||[]),[B.lat,B.lng]],r:1,name:L.name};
  if(mi[a]!=null&&mi[b]!=null&&R.mat.min[mi[a]]?.[mi[b]]!=null){n=R.mat.min[mi[a]][mi[b]];km=R.mat.km[mi[a]][mi[b]]}
  else if(R.pair?.[a+'|'+b])[n,km]=R.pair[a+'|'+b];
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
  let t=mins(d.start),loc=d.from,loc0=loc;const rows=[],legs=[];
  d.items.forEach((it,i)=>{const id=it.p==='@base'?d.base:it.p,id0=it.was?.p||id,l=route(loc,id,d.date,loc0,id0);
    if(l){t+=l.min;legs.push(l)}
    const arr=t;if(it.at&&mins(it.at)>t)t=mins(it.at);if(it.was)t=opens(place(id).hrs,t);
    rows.push({i,it,id,leg:l,arr,start:t,gap:t-arr,late:it.by&&t>mins(it.by)+4});
    t+=it.m;if(id!=='rest'){loc=id;loc0=id0}});
  let end=null;const to=d.base||(d.date===D.home?'sg':null);
  if(to&&loc!==to){const l=route(loc,to,d.date,loc0);if(l){t+=l.min;legs.push(l)}end={leg:l,t}}else end={leg:null,t};
  return{rows,legs,end,drive:legs.filter(l=>!l.walk&&!l.mode).reduce((s,l)=>s+l.min,0),km:legs.filter(l=>!l.walk&&!l.mode).reduce((s,l)=>s+l.km,0)};
}
window.TRIPLIB={planDays,walkDay,route,place,choose,optId,titleOf,aboutOf,others,swap,opens};
const worst=(w,date)=>{const big=w.legs.filter(l=>l.km>=35&&!l.mode);return Math.max(1,...(big.length?big.map(l=>l.r):[Math.min(3,D.dayInfo[date].traffic.city)]))};
/* A photo is a key in photos.js, or 'g/' + a place for the cover of its Google listing. t = 1 small, 'full' uncropped. If Google's fails, our own steps in. */
const isG=k=>k.startsWith('g/'),gcover=(u,...x)=>`https://lh3.googleusercontent.com/${u}=${x.at(-1)==='full'?'w1600-h1200':(x.at(-1)?'w480-h320-':'w960-h640-')+(x.length>1?x[0]:'n')}`,pic=(k,t)=>!k?null:isG(k)?gcover(...D.gpics[k.slice(2)].split('#'),t):D.photos[k]?`img/${t===1?'t/':''}${k}.jpg`:null;
const credit=k=>isG(k)?{title:place(k.slice(2)).name,by:'Google Maps'}:D.photos[k];
const img=(k,alt,t)=>{const u=pic(k,t);if(!u)return'';const o=isG(k)&&pic(own(k.slice(2))[0],t);return`<img src="${u}" alt="${esc(alt)}" loading="lazy"${isG(k)?` referrerpolicy="no-referrer" onerror="${o?`this.onerror=null;this.src='${o}'`:'this.remove()'}"`:''}>`};
const own=id=>{const p=place(id);return(p.photos||[p.photo||p.img||id]).filter(x=>pic(x))};
const shots=(id,it)=>D.gpics[id]?['g/'+id]:it?.img?[it.img,...own(id).filter(k=>k!==it.img)]:own(id);

/* ---------- Google Maps ---------- */
/* cid = the exact Google listing. Without one, find (or the name) is searched near the pin. */
const GM='https://www.google.com/maps',enc=encodeURIComponent;
const spot=id=>{const p=place(id),b=D.bases[p.hotel||id]?p.hotel||id:null,h=b&&hotelPick(b);return h?{...h,h,lat:h.lat||p.lat,lng:h.lng||p.lng,find:h.name.replace(/\(.*?\)/g,'')+', '+D.bases[b].name,photos:h.pic?['h/'+h.id]:[],b}:{...p,photos:shots(id),find:p.find||p.name}};
/* A hotel's own picture comes from its booking site, with a local copy as the spare. */
const himg=h=>`<img src="${esc(h.pic)}" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.onerror=()=>this.remove();this.src='img/h/${h.id}.jpg'">`;
const shot=(k,alt,sm)=>k.startsWith('h/')?himg(Object.values(D.hotels).flat().find(h=>'h/'+h.id===k)):img(k,alt,sm);
/* Every hotel price on the page means the same thing: one night, all four of us, both rooms (or tents) or the one place we share. */
const covers=h=>{const t=/tent/.test(h.setup)?'tent':'room';return h.units?h.setup.match(/^Whole \w+/)?.[0].toLowerCase()||'one '+t:`both ${t}s`},nightly=(h,s=h.sites[0])=>`S$${s.sgd}/night for 4, ${covers(h)}`;
const gurl=s=>s.cid?`${GM}?cid=${s.cid}`:`${GM}/search/?api=1&query=${enc(s.find)}`;
const gmap=s=>`${GM}?${s.cid?'cid='+s.cid:'q='+enc(s.find)+(s.lat?`&ll=${s.lat},${s.lng}`:'')}&z=14&hl=en&output=embed`;
const stars=s=>s.g?`<span class="g" title="Google rating on 21 Dec 2026, ${s.g[1].toLocaleString('en')} reviews">★ ${s.g[0].toFixed(1)} <small>(${s.g[1].toLocaleString('en')})</small></span>`:'';
const TEL=/\+60 [\d -]{7,13}\d/,dial=n=>'tel:'+n.replace(/[^+\d]/g,'');
const tl=t=>esc(t).replace(new RegExp(TEL,'g'),n=>`<a href="${dial(n)}">${n}</a>`);

/* ---------- the pinned top: every day as a photo, with the stay as a bar under its nights ---------- */
/* No modes: a photo always opens that day, a bar always opens that stay. Only the one that is open keeps its colour. */
let strip='';
/* The way back from any day: the whole route drawn small. It stays put while the days scroll on a phone. */
function mini(days){const P=[...new Set(['jb',...days.map(d=>d.base).filter(Boolean)])].map(place).filter(p=>p.lat),X=P.map(p=>p.lng),Y=P.map(p=>-p.lat),x0=Math.min(...X),y0=Math.min(...Y),k=44/Math.max(Math.max(...X)-x0,Math.max(...Y)-y0),w=(Math.max(...X)-x0)*k,q=P.map(p=>[(p.lng-x0)*k+4,(-p.lat-y0)*k+4].map(n=>n.toFixed(1)));
  return`<svg viewBox="0 0 ${(w+8).toFixed(1)} 52" aria-hidden="true"><polyline points="${q.concat([q[0]]).map(p=>p.join()).join(' ')}"/>${q.map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="3"/>`).join('')}</svg>`}
function pinned(days,W){
  const spans=[],stay=UI.view==='stays',cur=days.find(d=>d.date===UI.day);days.forEach(d=>{const s=spans.at(-1);if(s&&s.base===d.base&&d.base)s.days.push(d);else spans.push({base:d.base,days:[d]})});
  const wide=s=>`style="grid-column:span ${s.days.length}"`,town=s=>{const b=D.bases[s.base];return!b?'Home':s.days.length<2&&b.short?`<span class="full">${esc(b.name)}</span><span class="brief" title="${esc(b.name)}">${esc(b.short)}</span>`:esc(b.name)};
  const h=`<div class="strip"><a class="all" href="#trip" data-all>${mini(days)}<b>Overview</b></a><div class="rgrid" style="--n:${days.length}">${spans.map(s=>`<div class="span" ${wide(s)}>${town(s)}</div>`).join('')}
  ${days.map((d,i)=>`<button class="dtile" data-day="${d.date}" title="${esc(d.title)}" aria-label="${nice(d.date)}: ${esc(d.title)}">${img(d.img,'',1)}<b>${dt(d.date).w} ${dt(d.date).n}</b><span>${W[i].drive>=20?`<em>${CAR}${dur(W[i].drive)}</em>`:''}</span></button>`).join('')}
  ${spans.map(s=>s.base?`<a class="night" ${wide(s)}></a>`:'').join('')}</div></div>`;
  if(h!==strip)$('#ribbon').innerHTML=strip=h; // redrawn only when it changes, so the photos never blink
  const on=(e,k)=>k?e.setAttribute('aria-current','true'):e.removeAttribute('aria-current');
  $$('#ribbon .dtile').forEach((e,i)=>{on(e,!stay&&days[i]===cur)});on($('#ribbon .all'),!cur);
  $$('#ribbon .span').forEach((e,i)=>e.toggleAttribute('data-on',spans[i].days.includes(cur)));
  /* A stay opened from one of its own days keeps that day, so going back lands where you were reading. */
  const beds=spans.filter(s=>s.base);
  $$('#ribbon .night').forEach((e,i)=>{const s=beds[i],p=hotelPick(s.base),ok=isBooked(s.base),t=`${p.name}, ${nightly(p)}${ok?', booked':''}`;
    e.href='#stay-'+(+(s.days.includes(cur)?cur:s.days[0]).date.slice(3));e.title=t;e.setAttribute('aria-label',`Stays in ${D.bases[s.base].name}: ${t}`);on(e,stay&&s.days.includes(cur));
    e.innerHTML=`${ok?'<i class="tick">✓</i>':BED}<b>${esc(p.name)}</b><span>S$${p.sites[0].sgd}<i>/night</i> for 4</span>`});
  const c=$('#ribbon .rgrid [aria-current]'),r=$('#ribbon'),o=$('#ribbon .all');if(c&&(c.offsetLeft<r.scrollLeft+o.offsetWidth+24||c.offsetLeft+c.offsetWidth>r.scrollLeft+r.clientWidth))r.scrollLeft=Math.max(0,c.offsetLeft-r.clientWidth/2+50);
}

/* ---------- overview ---------- */
const kind=(it,id)=>it.p==='@base'?'rest':it.fest?'fest':place(id).kind==='see'?'see':/lunch|dinner|breakfast|brunch|supper/i.test(it.name||place(id).do||'')?'eat':place(id).kind||'see';
const label=(it,id)=>it.top||(it.s||place(id).s||it.name||place(id).name).split('|')[0];
/* The trip as a wall of photos: a row a day, with the main moment of its morning, afternoon and evening and the other stops in small type.
   A stretch that is nearly all driving is a plain tile with a car, so road and fun tell themselves apart. `top` on a stop in plan.js names it here and puts it first. */
const PARTS=[['Morning',0,720,'<path d="M2 17h20M5.500 13.500a6.500 6.500 0 0 1 13 0M12 3v2.500M4.200 6.700 6 8.500M19.800 6.700 18 8.500"/>'],['Afternoon',720,1050,'<circle cx="12" cy="12" r="4.500"/><path d="M12 2.500v2M12 19.500v2M2.500 12h2M19.500 12h2M5.300 5.300l1.400 1.400M17.300 17.300l1.400 1.400M5.300 18.700l1.400-1.400M17.300 6.700l1.400-1.400"/>'],['Evening',1050,9999,'<path d="M20 14.500A8.500 8.500 0 1 1 9.500 4a7 7 0 0 0 10.500 10.500z"/>']];
function wall(days,W){
  const used=new Set(),worth={fest:2,see:1.6,eat:.5,go:0};
  const tile=(d,w,[,a,z])=>{const mid=(s,e)=>(s+e)/2>=a&&(s+e)/2<z,L=[...w.rows.map(r=>[r.leg,r.arr]),[w.end.leg,w.end.t]].filter(([l])=>l&&!l.walk);
    const road=L.reduce((n,[l,e])=>n+(l.mode?0:Math.max(0,Math.min(e,z)-Math.max(e-l.min,a))),0);
    const stops=w.rows.filter(r=>mid(r.start,r.start+r.it.m)&&(r.it.p!=='@base'||/dinner|lunch/i.test(r.it.s||''))).map(r=>{const k=r.it.p==='@base'?'eat':kind(r.it,r.id);
      return{t:r.start,m:r.it.m,k,n:label(r.it,r.id),full:titleOf(r.it,d),fest:r.it.fest,v:r.it.top?1e4:r.it.m*(worth[k]??1.6)*(r.it.opt?.8:1),pics:r.it.img?shots(r.id,r.it).slice(0,1):shots(r.id)}});
    L.forEach(([l,e])=>{if(l.mode==='ferry'&&mid(e-l.min,e))stops.push({t:e-l.min,m:l.min,k:'see',n:crow(place(l.b),place(d.base))<40?'Ferry to '+place(d.base).name:'Ferry back',full:'Ferry',v:l.min*1.6,pics:['ferry-lgk',...shots(l.a),...shots(l.b)]})});
    stops.sort((p,q)=>p.t-q.t);const show=stops.filter(s=>s.v),top=[...show].sort((p,q)=>q.v-p.v)[0],tip=esc(stops.map(s=>hm(s.t)+' '+s.full).join('\n'));
    const more=show.filter(s=>s!==top&&!/^((early|late|mall) )?(breakfast|lunch|dinner|supper)$/i.test(s.n)).sort((p,q)=>q.v-p.v).slice(0,2).sort((p,q)=>p.t-q.t); // plain meals go without saying
    const words=(t,rest)=>`<span class="mc"><b>${esc(t)}</b>${rest.length?`<small>${rest.map((s,i)=>`<i>${i?' · ':''}${s.fest?LANT:''}${esc(s.n)}</i>`).join('')}</small>`:''}</span>`;
    if(road>=60&&!show.some(s=>s.k!=='eat')&&road>1.5*show.reduce((n,s)=>n+s.m,0))return`<span class="mo rd" title="${tip}">${CAR}${words(d.base?'Drive to '+(D.bases[d.base].short||D.bases[d.base].name):'Drive home',[])}</span>`;
    if(!top)return'<span class="mo nil"></span>';
    const P=top.pics.filter(k=>pic(k)),ph=P.find(k=>!used.has(k))||P[0];used.add(ph);
    return`<span class="mo" title="${tip}">${img(ph,'',1)}${top.fest?`<em class="cn" title="New Year">${LANT}</em>`:''}${road>=120?`<em title="${dur(road)} of driving">${CAR}</em>`:''}${words(top.n,more)}</span>`};
  return`<section class="wall"><div class="wr wh"><h2>Day by day</h2>${PARTS.map(([n,,,i])=>`<span><svg viewBox="0 0 24 24">${i}</svg>${n}</span>`).join('')}</div>
  ${days.map((d,i)=>`<button class="wr" data-day="${d.date}"><span class="wd"><small>${dt(d.date).w} ${dt(d.date).n}</small><b>${esc(d.title)}</b></span>${PARTS.map(p=>tile(d,W[i],p)).join('')}</button>`).join('')}</section>`}
const optTabs=(st,oid)=>{const F=st===D.plans[UI.plan].stages.find(x=>D.stages[x].opts.some(i=>D.options[i].group)),o=D.stages[st].opts.filter(x=>x===oid||!D.options[x].group||F);return o.length<2?'':`<div class="opts" role="group" aria-label="Alternatives">${o.map((x,i)=>`<button data-opt="${st}~${x}" aria-pressed="${x===oid}">${esc(D.options[x].label)}</button>`).join('')}</div>`};
const procon=o=>`<div class="pc"><p>${esc(o.why)}</p>${o.catch?`<p class="con">${esc(o.catch)}</p>`:''}</div>`;
function overview(days,W){
  const st=D.plans[UI.plan].stages;
  return wall(days,W)+'<div id="mslot"></div>'+compare()+st.map(s=>{const oid=optId(UI.plan,s),o=D.options[oid],ds=days.filter(d=>d.st===s);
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
function compare(){const P=Object.keys(D.plans);if(P.length<2)return'';const a=stats(P[0]),b=stats(P[1]),K=[['Nights somewhere new',x=>pips(x.fresh,10)],['Nights by the sea',x=>pips(x.sea,10)],['Nights in the hills',x=>pips(x.hill,10)],['Driving',x=>dur(x.drive)+(x.boat?`, plus ${dur(x.boat)} by ferry`:'')],['Longest drive',x=>`${dur(x.max)}, ${nice(x.maxd)}`],['Budget for four',x=>`RM ${(x.lo/1000).toFixed(1)}k–${(x.hi/1000).toFixed(1)}k`]];
  return`<section class="sec" id="cmp"><h2>Which plan?</h2><div class="scroll"><table class="vs"><thead><tr><th></th>${P.map(p=>`<th><button class="btn" data-plan="${p}" aria-pressed="${p===UI.plan}">${esc(D.plans[p].name)}</button></th>`).join('')}</tr></thead><tbody>
  <tr><td>Only in this plan</td>${P.map(p=>`<td><div class="hl">${D.plans[p].shots.filter(x=>pic(x)).map(x=>`<button data-zoom="${x}" title="${esc(D.photos[x].title)}">${img(x,D.photos[x].title,1)}</button>`).join('')}</div></td>`).join('')}</tr>
  ${K.map(([n,f])=>`<tr><td>${n}</td><td>${f(a)}</td><td>${f(b)}</td></tr>`).join('')}</tbody></table></div></section>`}

/* ---------- day ---------- */
/* The day reads in one pass, on one fixed grid: time, numbered line, what, photo. Every photo is the same size and every trip the same height.
   A stop says what we do, then where: the place as Google lists it, with a pin and its rating, then one line about it.
   A solid coloured line = time at a place, a dashed one with a car = getting to the next. Errands such as check-in are one plain row.
   Cost, hours, warnings and jams wait behind a click: in the stop's panel, on the drive, or under Good to know. */
const errand=(it,id)=>it.p==='@base'||place(id).kind==='go';
const pause=r=>/rnr/.test(r.id)&&r.it.m<=20&&r.leg&&!r.gap; // a short rest stop is part of the drive
const when=(t,m)=>`<span class="when"><time>${hm(t)}</time>${m?`<small>${dur(m)}</small>`:''}</span>`;
function legInfo(l){const big=l.km>=35&&!l.mode;
  const g=`https://www.google.com/maps/dir/?api=1&origin=${place(l.a).lat},${place(l.a).lng}&destination=${place(l.b).lat},${place(l.b).lng}&travelmode=${l.walk?'walking':'driving'}`;
  return[l.walk||l.mode?'':`<span>${l.est?'About ':''}${l.km} km</span>`,big?`<span>${cars(l.r)}${TR[l.r]} traffic${l.x>=10?`, ${dur(l.x)} of it in jams`:''}</span>`:'',l.name&&`<span>${esc(l.name)}</span>`,l.tip&&`<span>${esc(l.tip)}</span>`,l.mode?'':`<a href="${g}" target="_blank" rel="noopener">Directions</a>`].filter(Boolean).join('')}
/* One trip between two stops. rests = the short rest stops on the way. */
function legRow(l,free,rests=[]){const spare=free>=30?`${dur(free)} to spare`:'';if(!l)return spare?`<li class="leg wait"><span class="rail"></span><p class="lb">${spare}</p></li>`:'';
  const how=l.mode||(l.walk?'walk':'drive'),n=rests.length,min=l.min+rests.reduce((t,r)=>t+r.leg.min+r.it.m,0),all=[...rests.map(r=>r.leg),l],keys=all.map(x=>x.a+'|'+x.b).join(' ');
  const say=`<b>${dur(min)}</b> ${how==='fly'?'flight':how}${n?` with ${n>1?n+' rest stops':'a rest stop'}`:''}${spare?`, then ${spare}`:''}`;
  const more=n?rests.map(r=>`<p><b>${dur(r.leg.min)}</b>${legInfo(r.leg)}</p><p><span class="t">${hm(r.start)}</span><button class="link" data-pick="${r.i}">${esc(place(r.id).name)}</button><span>${dur(r.it.m)}</span></p>`).join('')+`<p><b>${dur(l.min)}</b>${legInfo(l)}</p>`:legInfo(l)&&`<p>${legInfo(l)}</p>`;
  return`<li class="leg"><span class="rail">${VEH[how]}</span>${more?`<details class="lb" data-legs="${keys}"><summary>${say}</summary>${more}</details>`:`<p class="lb">${say}</p>`}</li>`}
/* Checks on a stop we could not confirm for these dates. */
const sure=(p,it)=>{const n=p.tel||[it.note,p.tip,p.open].join(' ').match(TEL)?.[0];return p.confidence==='pattern'?'Based on past years':p.confidence!=='unverified'?'':n?`Not confirmed, call <a href="${dial(n)}">${n}</a>`:'Not confirmed yet'};
function dayView(d,w,days){
  const I=D.dayInfo[d.date],T=worst(w,d.date),i=days.indexOf(d),alt=optTabs(d.st,d.oid);
  let n=0;const seen=new Set(),fresh=L=>{const x=L.find(k=>!seen.has(k))||L[0];if(x)seen.add(x);return x};
  const plain=(t,m,bed,name,i,x='',at='')=>`<li class="it errand"${i==null?'':` data-n="${i}"`}>${when(t,m)}<span class="rail">${bed?`<b class="bed">${/^(leave )?home$/i.test(name)?'⌂':BED}</b>`:'<b class="pt"></b>'}</span><h3>${i==null?esc(name):`<button class="ttl" data-pick="${i}">${esc(name)}</button>`}${at&&at!==name?`<span class="pl">${PIN}${esc(at)}</span>`:''}${x}</h3></li>`;
  let rests=[];
  const rows=w.rows.map((r,x)=>{const p=place(r.id),it=r.it,name=titleOf(it,d),late=r.late?`<span class="late">Late: be there by ${hm(mins(it.by))}</span>`:'';
    if(pause(r)&&(w.rows[x+1]?w.rows[x+1].leg:w.end.leg)){rests.push(r);return''}
    const way=legRow(r.leg,r.gap,rests);rests=[];if(errand(it,r.id))return way+plain(r.start,it.m,it.p==='@base',name,r.i,late,it.p==='@base'?'':p.name);
    n++;const s=spot(r.id),what=aboutOf(it),ph=fresh(shots(r.id,it)),star=s.g?`<span class="g" title="Google rating on 21 Dec 2026">★ ${s.g[0].toFixed(1)}</span>`:'',where=s.name!==name;
    return way+`<li class="it${it.fest?' fest':''}${it.opt?' opt':''}" data-n="${r.i}">${when(r.start,it.m)}<span class="rail"><b${it.fest?' title="New Year event"':''}>${n}</b></span><div class="body">
    <h3><button class="ttl" data-pick="${r.i}">${esc(name)}</button>${it.fest?'<span class="vh">New Year event</span>':''}${where?'':star}${it.opt?'<small class="maybe">Optional</small>':''}${late}</h3>${where?`<p class="pl">${PIN}${esc(s.name)}${star}</p>`:''}${what?`<p>${esc(what)}</p>`:''}</div>
    ${ph?`<button class="ph" data-pick="${r.i}" tabindex="-1" aria-hidden="true">${shot(ph,'')}</button>`:''}</li>`}).join('');
  const stops=w.rows.filter(r=>place(r.id).lat).map(r=>place(r.id));
  const seq=[place(d.from),...stops,...(d.base?[place(d.base)]:[place('sg')])].filter((p,j,a)=>!j||p!==a[j-1]);
  const gm=`https://www.google.com/maps/dir/?api=1&origin=${seq[0].lat},${seq[0].lng}&destination=${seq.at(-1).lat},${seq.at(-1).lng}&waypoints=${encodeURIComponent(seq.slice(1,-1).slice(0,9).map(p=>p.lat+','+p.lng).join('|'))}&travelmode=driving`;
  const know=[...(d.say?[['Tip',d.say]]:[]),...(d.expect||[]),...(w.drive>=60?[['Roads',I.window||TR[T]+' traffic']]:[]),['Food',I.food]];
  return`<div class="aside"><h1><span class="vh">${nice(d.date)}: </span>${esc(d.title)}</h1>${I.cny&&d.items.some(x=>x.fest)?`<span class="pill">${LANT}${esc(I.cny)}</span>`:''}<details><summary>Good to know</summary><div class="gtk">${know.map(e=>`<p><b>${esc(e[0])}</b><br>${esc(e[1])}</p>`).join('')}</div>
   <p class="open"><b>Open today</b>${[['Chinese food',I.open.zh],['Malay by day',I.open.md],['Malay at night',I.open.mn],['Indian food',I.open.ind],['Malls',I.open.mall]].map(([a,b])=>`<span>${pie(b)}${a}, ${OPEN[b].toLowerCase()}</span>`).join('')}</p></details>${alt?`<details><summary>Change route</summary>${alt}</details>`:''}</div>
  <ol class="tl">${plain(mins(d.start),0,1,d.from==='sg'?'Leave home':'Leave the hotel')}${rows}${legRow(w.end.leg,0,rests)}${plain(w.end.t,0,1,d.base?'Sleep at '+hotelPick(d.base).name:'Home',d.base?w.rows.length:null)}</ol>
  <div id="mslot"></div>
  <p class="row"><a class="btn" href="${gm}" target="_blank" rel="noopener">Open day in Google Maps</a><button class="btn" data-copy>Copy day as text</button></p>
  <div class="pn">${days[i-1]?`<button class="btn" data-day="${days[i-1].date}">← ${nice(days[i-1].date)}</button>`:'<span></span>'}${days[i+1]?`<button class="btn" data-day="${days[i+1].date}">${nice(days[i+1].date)} →</button>`:''}</div>`;
}
/* ---------- stays ---------- */
const rm=(a,b)=>'RM '+a.toLocaleString('en')+(b>a?'–'+b.toLocaleString('en'):'');
const hotelPick=b=>{const L=D.hotels[b]||[];return L.find(h=>h.id===S.hotels[b])||L[0]};
const isBooked=b=>!!S.booked[UI.plan+'~'+b];
/* Same frame as a day: the choices on the left, the picked one on Google's map on the right. */
function stays(d,days){
  let a=days.indexOf(d),z=a;const b=d.base;while(days[a-1]?.base===b)a--;while(days[z+1]?.base===b)z++; // the nights in a row, as a town can come twice
  const q=days.slice(a,z+1),n=q.length,L=D.hotels[b],sel=hotelPick(b),seen=D.seen[b];
  const day=(x,k)=>new Date(Date.UTC(2027,+x.slice(0,2)-1,+x.slice(3)+k)).toISOString().slice(0,10),range=(x,k)=>`${dt(x).n}–${+day(x,k).slice(8)} Feb`;
  const link=(h,s)=>{const i=day(q[0].date,0),o=day(q[0].date,n),r=h.units||2;return{
    'Booking.com':`https://www.booking.com/hotel/my/${s.at}.en-gb.html?checkin=${i}&checkout=${o}&group_adults=4&no_rooms=${r}&group_children=0&selected_currency=SGD`,
    'Trip.com':`https://sg.trip.com/hotels/detail/?hotelId=${s.at}&checkIn=${i}&checkOut=${o}&crn=${r}&adult=4&children=0&curr=SGD&locale=en-SG`,
    'Airbnb':`https://www.airbnb.com.sg/rooms/${s.at}?check_in=${i}&check_out=${o}&adults=4`,
    'Agoda':`https://www.agoda.com/en-sg/${s.at}.html?checkIn=${i}&los=${n}&rooms=${r}&adults=4&children=0&currency=SGD`}[s.name]||s.at.replace('{in}',i).replace('{out}',o)};
  const mine=range(q[0].date,n),asked=range(...seen);
  return`<div class="aside beds"><h1>${BED}Stays in ${esc(D.bases[b].name)}</h1><b>${n} night${n>1?'s':''}, ${mine}</b></div>
  ${D.bases[b].stay?`<p class="say">${esc(D.bases[b].stay)}</p>`:''}
  <p class="mute">Seen ${D.seen.on}${asked===mine?'':` for ${asked}`}, guest scores out of 10. Tourism tax adds about S$3 a room a night. The sites may quote ${n>1?'one room or the whole stay':'just one room'}.</p>
  <div class="hs">${L.map(h=>`<div class="hrow${h===sel?' on':''}"><input type="radio" name="h" id="h-${h.id}" data-h="${h.id}" title="Use this stay in the trip and budget" ${h===sel?'checked':''}><label for="h-${h.id}" class="hp">${h.pic?himg(h):''}</label>
  <div><h3><label for="h-${h.id}">${esc(h.name)}</label>${h===L[0]?' <span class="chip g">Our pick</span>':''}</h3>${h.g?`<a class="at" href="${gurl({...h,find:h.name})}" target="_blank" rel="noopener" title="Reviews on Google Maps">${stars(h)} <i>↗</i></a>`:''}
  <label for="h-${h.id}">${esc(h.setup)} <span class="mute">· ${esc(h.area)}</span><br>${[h.why,h.parking].filter(Boolean).map(esc).join(' <span class="mute">·</span> ')}</label>${h.watch?`<p class="do">${esc(h.watch)}</p>`:''}</div>
  <span class="ps"><span class="per">Per night for 4, ${covers(h)}</span>${h.sites.map(s=>`<a href="${link(h,s)}" target="_blank" rel="noopener" title="${s.score?`${s.score.toFixed(1)} out of 10 from ${s.n.toLocaleString('en')} reviews`:'No score on this site'}" aria-label="${esc(h.name)} on ${s.name}${s.score?`, scored ${s.score.toFixed(1)}`:''}, ${nightly(h,s)}"><span class="sn">${s.name}</span><span class="sc">${s.score?s.score.toFixed(1):''}</span><b>S$${s.sgd}</b></a>`).join('')}<label class="bk"><input type="checkbox" data-booked="${b}" ${isBooked(b)?'checked':''}> Booked</label></span></div>`).join('')}</div>`;
}

/* ---------- car, prep ---------- */
const ul=a=>`<ul>${a.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`;
function car(){const C=D.car;return`<h1 style="margin-top:8px">Car and border</h1>
 <table class="picks"><tbody>${C.picks.map(x=>`<tr><td class="mute">${esc(x[0])}</td><td><h2>${esc(x[1])}</h2>${x[4]?`<a href="${esc(x[4])}" target="_blank" rel="noopener">Book</a>`:''}</td><td><b>${esc(x[2])}</b></td><td>${esc(x[3])}</td></tr>`).join('')}</tbody></table>
 <details class="sec"><summary>${C.models.length} cars: will four suitcases fit?</summary><div class="scroll"><table class="stack"><thead><tr><th>Car</th><th>Fit</th><th>Per day</th><th>Boot</th></tr></thead><tbody>${C.models.map(x=>`<tr><td><b>${x.best?'✓ ':''}${esc(x.name)}</b></td><td class="nw"><i class="dot ${{yes:'',tight:'h',no:'o'}[x.fit]}"></i>${{yes:'Yes',tight:'Tight',no:'No'}[x.fit]}</td><td>${esc(x.price)}</td><td>${esc(x.note)}</td></tr>`).join('')}</tbody></table></div></details>
 <details class="sec"><summary>${C.vendors.length} rental companies in JB</summary><div class="scroll"><table class="stack"><thead><tr><th>Company</th><th>Pickup</th><th>Hours</th><th>Price</th><th>Deposit and cover</th><th>Watch</th></tr></thead><tbody>${C.vendors.map(x=>`<tr><td><b>${x.best?'✓ ':''}${x.url?`<a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.name)}</a>`:esc(x.name)}</b></td><td>${esc(x.pickup)}</td><td>${esc(x.hours)}</td><td>${esc(x.price)}</td><td>${esc(x.cover)}</td><td>${esc(x.watch)}</td></tr>`).join('')}</tbody></table></div></details>
 <div class="cols"><section class="sec"><h2>Before you drive off</h2>${ul(C.pickup)}</section><div><section class="sec"><h2>Going home on ${nice(D.home)}</h2>${ul(C.home)}</section></div></div>`}
const byDate=s=>s==='Now'?0:+new Date(`${s} ${/Dec/.test(s)?2026:2027}`);
function prep(){const P=D.prep,L=P.checks.filter(c=>c.plan==='both'||c.plan===UI.plan).sort((a,b)=>byDate(a.by)-byDate(b.by)),n=L.filter(c=>S.checks[c.id]).length;
 return`<div class="dh" style="margin-top:8px"><h1>To do before you go</h1><span class="mute">${n} of ${L.length}</span></div><div class="prog"><i style="width:${n/L.length*100}%"></i></div>
 <div>${L.map(c=>{const ok=S.checks[c.id],late=!ok&&byDate(c.by)&&byDate(c.by)+864e5<Date.now();return`<div class="ck${ok?' done':''}"><input type="checkbox" id="c-${c.id}" data-ck="${c.id}" ${ok?'checked':''}><b class="nw${late?' late':''}">${esc(c.by)}${late?', overdue':''}</b><label for="c-${c.id}"><h3>${esc(c.item)}</h3><span class="mute">${esc(c.why)}</span>${c.link?` <a href="${esc(c.link)}" target="_blank" rel="noopener">Open</a>`:''}</label></div>`}).join('')}</div>`}
function info(){const P=D.prep,b=budget(UI.plan),tot=k=>b.reduce((s,x)=>s+x[k],0);
 return`<h1 style="margin-top:8px">Budget, weather and safety</h1>
 <div class="cols"><section class="sec"><h2>Budget for four${Object.keys(D.plans).length>1?`, ${esc(D.plans[UI.plan].name)} plan`:''}</h2><table class="num"><tbody>${b.map(x=>`<tr><td>${esc(x.item)}<br><span class="mute">${esc(x.basis)}</span></td><td>${rm(x.lo,x.hi)}</td></tr>`).join('')}<tr><td><b>Total</b></td><td><b>${rm(tot('lo'),tot('hi'))}</b></td></tr></tbody></table><p class="mute">${esc(P.fx)}</p></section>
 <section class="sec"><h2>Weather in early February</h2><table><tbody>${P.weather.map(w=>`<tr><td><b>${esc(w.base)}</b></td><td class="nw"><span class="rng"><i style="left:${(w.lo-12)/24*100}%;width:${(w.hi-w.lo)/24*100}%"></i></span>${w.lo}–${w.hi}°C</td><td>${/\d/.test(w.rain)?`${esc(w.rain)} of rain. `:`${esc(w.rain)}. `}${esc(w.note)}</td></tr>`).join('')}</tbody></table></section></div>
 <section class="sec"><h2>Staying safe</h2><table class="stack"><thead><tr><th>Where</th><th>Good areas</th><th>Avoid</th><th>Watch for</th></tr></thead><tbody>${P.safety.map(s=>`<tr><td><b>${esc(s.place)}</b></td><td>${esc(s.ok)}</td><td>${esc(s.avoid)}</td><td>${esc(s.note)}</td></tr>`).join('')}</tbody></table></section>
 <div class="cols"><section class="sec"><h2>Numbers to save</h2><table class="num"><tbody>${P.contacts.map(c=>`<tr><td>${esc(c[0])}<br><span class="mute">${esc(c[2]||'')}</span></td><td><a href="tel:${esc(c[1].replace(/[^+\d]/g,''))}"><b>${esc(c[1])}</b></a></td></tr>`).join('')}</tbody></table></section><div><section class="sec"><h2>Good manners</h2>${ul(P.manners)}</section><section class="sec"><h2>Still to be confirmed</h2>${ul(P.unsure)}</section></div></div>
 <details class="sec"><summary>Sources</summary><div class="more">${P.sources.map(s=>`<a href="${esc(s[1])}" target="_blank" rel="noopener">${esc(s[0])}</a>`).join('')}</div></details>
 <details class="sec" style="margin-bottom:60px"><summary>Photo and map credits</summary><div class="more">${Object.entries(D.photos).map(([k,p])=>`<a href="${esc(p.page)}" target="_blank" rel="noopener">${esc(p.title)}, ${esc(p.by)}, ${esc(p.lic)}</a>`).join('')}<span>Photos of places: Google Maps contributors. Map data © OpenStreetMap contributors (ODbL), geoBoundaries, Natural Earth. Routes by OSRM.</span></div></details>`}

/* ---------- map ---------- */
let map,layer,plate,pins={},stops=null,roads={},drawn=null,streets=null,framed='',fsize=null;
/* Up close the drawn map runs out of detail, so OpenStreetMap's streets take over. A stop's close-up is there to show the roads, so it has them from zoom 11.5.
   Everywhere else they wait until zoom 13.5, which only zooming in by hand reaches: a day's own map is always the drawn one.
   If the streets cannot load (offline, or a host that blocks them) the drawn map stays everywhere. */
const lanes=()=>!!streets&&map.getZoom()>=streets.options.minZoom-.5;
/* Streets are pictures, only sharp on whole zoom steps: a view that lands among them is rounded down, and one just short of them stays clear of them. t = the first step with streets. */
const snug=(z,t)=>!streets||z<t-.5?z:z<t?t-.75:Math.floor(z);
function addStreets(){
  let ok=0,bad=0;streets=L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{pane:'streets',minZoom:14,maxNativeZoom:19,maxZoom:20}).addTo(map);
  streets.on('tileload',()=>ok++).on('tileerror',()=>{if(!ok&&++bad>3){streets.remove();streets=null;map.options.zoomSnap=.25;map.setMaxZoom(15);drawPins()}});
  /* Zooming by hand also stops on whole steps while the streets show. */
  const lim=map._limitZoom;map._limitZoom=function(z){z=lim.call(this,z);return streets&&z>=streets.options.minZoom-.5?Math.min(this.getMaxZoom(),Math.round(z)):z};
  map.on('zoomend',()=>{map.options.zoomSnap=lanes()?1:.25});
}
function initMap(){
  if(!window.L){$('#map').textContent='Map library did not load. Check your connection and refresh.';return}
  map=L.map('map',{zoomControl:false,minZoom:6,maxZoom:17,zoomSnap:.25,attributionControl:true,scrollWheelZoom:true,maxBounds:[[-1.5,96],[9.5,108]]});
  L.control.zoom({position:'topright'}).addTo(map);map.attributionControl.setPrefix(false).addAttribution('© OpenStreetMap contributors');
  map.createPane('land').style.zIndex=200;map.createPane('roads').style.zIndex=300;map.createPane('streets').style.zIndex=350;
  const sv=L.svg({pane:'land',padding:.6}),rv=L.svg({pane:'roads',padding:.6});
  L.geoJSON({type:'FeatureCollection',features:G.land.nb},{pane:'land',renderer:sv,interactive:false,style:{className:'nbr'}}).addTo(map);
  L.geoJSON({type:'FeatureCollection',features:G.land.my},{pane:'land',renderer:sv,interactive:false,style:{className:'lnd'}}).addTo(map);
  const flip=a=>a.map(l=>l.map(p=>[p[1],p[0]]));
  L.polyline(flip(G.roads.m),{pane:'roads',renderer:rv,interactive:false,className:'mw',weight:2.2}).addTo(map);
  const minor=L.polyline(flip([...G.roads.t,...G.roads.p,...G.roads.s]),{pane:'roads',renderer:rv,interactive:false,className:'mw2',weight:1.6});
  const z=()=>{map.getZoom()>=8.5?minor.addTo(map):minor.remove()};map.on('zoomend',z);
  layer=L.layerGroup().addTo(map);plate=L.layerGroup().addTo(map);map.setView([4.2,101.8],7);z();map.on('moveend',drawPins);addStreets();
  new ResizeObserver(()=>{map.invalidateSize();more();under()}).observe($('#map'));
}
const frame=(pts,o,glide,t=14)=>{map.options.zoomSnap=.25;const B=L.latLngBounds(pts),pad=L.point(o.paddingTopLeft).add(o.paddingBottomRight),z=snug(Math.min(o.maxZoom,map.getBoundsZoom(B,false,pad)),t);
  if(streets&&streets.options.minZoom!==t){streets.remove();streets.options.minZoom=t;streets.addTo(map)}
  if(glide)map.flyToBounds(B,{...o,maxZoom:z,duration:.6});else{map.fitBounds(B,{...o,maxZoom:z,animate:false});map.options.zoomSnap=lanes()?1:.25}};
const lab=(p,t,s,left)=>L.marker([p.lat,p.lng],{interactive:false,icon:L.divIcon({className:'',iconSize:[0,0],html:`<div class="lab${left?' l':''}${s==='town'?' town':''}" style="position:absolute;${left?'right:auto;left:-20px':'left:20px'};top:-9px">${esc(t)}${s&&s!=='town'?`<small>${esc(s)}</small>`:''}</div>`})});
const path=(l,cls)=>{const under=L.polyline(l.line,{className:'rt rt0',weight:7,interactive:false}).addTo(layer);
  return Object.assign(L.polyline(l.line,{className:'rt '+cls,weight:4,dashArray:l.mode?'2 9':l.rough?'7 8':null}).addTo(layer).bindTooltip(`${esc(place(l.a).name)} to ${esc(place(l.b).name)}: ${dur(l.min)}${l.walk?'':', '+l.km+' km'}`,{sticky:true}),{under})};
/* Day pins: stops that would overlap share one pin ("7·8"), and a name is drawn only where there is room for it.
   With a stop picked (s.me), that stop has a pin to itself in its own colour and every other pin and name goes grey. */
const pen=document.createElement('canvas').getContext('2d');const wide=t=>{pen.font='600 13px Barlow,sans-serif';return pen.measureText(t).width};
const join=n=>{const R=[];n.forEach(x=>{const r=R.at(-1);r&&x===r.at(-1)+1?r.push(x):R.push([x])});return R.map(r=>r.length>2?r[0]+'–'+r.at(-1):r.join('·')).join('·')}; // 2–6·8–10
function drawPins(){
  plate.clearLayers();pins={};if(!stops)return;
  const C=[],box=[],Z=map.getSize(),hit=r=>box.some(b=>r[0]<b[2]&&r[2]>b[0]&&r[1]<b[3]&&r[3]>b[1]),out=r=>r[0]<4||r[2]>Z.x-4||r[1]<4||r[3]>Z.y-14;
  stops.forEach(s=>{const q=map.latLngToContainerPoint([s.lat,s.lng]),c=!s.me&&C.find(c=>!c.me&&Math.hypot(c.q.x-q.x,c.q.y-q.y)<27);c?c.L.push(s):C.push({q,L:[s],me:s.me})});
  const one=C.some(c=>c.me);
  const size=c=>{const n=c.L.filter(s=>s.n).map(s=>s.n).sort((a,b)=>a-b),bed=c.L.find(s=>s.ico)?.ico,t=join(n),some=c.L.some(s=>s.fest);c.fest=some&&c.L.every(s=>!s.n||s.fest);c.t=[bed,t,some&&!c.fest&&`<i>${LANT}</i>`].filter(Boolean).join(' ');c.w=c.t?Math.max(c.fest?32:26,wide(t)+(c.fest?20:14)+(bed&&t?19:0)+(some&&!c.fest?21:0)):14};
  C.forEach(size);
  for(let i=0;i<C.length;i++)for(let j=i+1;j<C.length;j++){const a=C[i],b=C[j];if(!a.me&&!b.me&&Math.abs(a.q.x-b.q.x)<(a.w+b.w)/2&&Math.abs(a.q.y-b.q.y)<22){const[k,g]=a.L.length<b.L.length?[b,a]:[a,b];k.L.push(...g.L);size(k);C.splice(C.indexOf(g),1);i=-1;break}} // a wide pin takes in any pin it would cover
  const M=C.find(c=>c.me);if(M)C.forEach(c=>{if(c===M)return;const dx=c.q.x-M.q.x,dy=c.q.y-M.q.y,d=Math.hypot(dx,dy),gap=(c.w+M.w)/2-5;if(d>=gap)return;
    const u=d>3?[dx/d,dy/d]:[-.8,-.6];c.o=L.point(M.q.x+u[0]*gap-c.q.x,M.q.y+u[1]*gap-c.q.y);c.q=c.q.add(c.o)}); // a pin under the picked one steps out from behind it
  C.forEach(c=>box.push([c.q.x-c.w/2,c.q.y-13,c.q.x+c.w/2,c.q.y+13]));
  C.forEach(c=>{const a=c.L[0],cls='pin'+(c.fest?' fest':!c.t?' dot':c.L.every(s=>!s.n)?' bed':'')+(one&&!c.me?' off':'');
    const m=L.marker([a.lat,a.lng],{zIndexOffset:c.me?900:500,icon:L.divIcon({className:cls,iconSize:[c.w,c.fest?24:c.t?26:14],iconAnchor:c.o&&[c.w/2-c.o.x,(c.fest?24:c.t?26:14)/2-c.o.y],html:c.t})}).addTo(plate).bindTooltip(c.L.map(s=>(s.n?s.n+'. ':s.ico?s.ico+' ':'')+esc(s.full)+(s.fest?' '+LANT:'')).join('<br>'));
    const f=c.L.find(s=>s.n)||c.L.find(s=>s.dot);if(f)m.on('click',()=>{pick(f.i);$(`.it[data-n="${f.i}"]`)?.scrollIntoView({behavior:'smooth',block:'center'})});
    c.L.forEach(s=>{if(s.i!=null)pins[s.i]=m})});
  const write=(lat,lng,q,w0,t,town,off,o)=>{const w=wide(t)+4,h=17,at=[[q.x+w0/2+5,q.y-8],[q.x-w0/2-5-w,q.y-8],[q.x-w/2,q.y+15],[q.x-w/2,q.y-31]].slice(0,town?1:4).find(p=>{const r=[p[0],p[1],p[0]+w,p[1]+h];return!hit(r)&&!out(r)});if(!at)return;
    box.push([at[0],at[1],at[0]+w,at[1]+h]);L.marker([lat,lng],{interactive:false,icon:L.divIcon({className:'',iconSize:[0,0],html:`<div class="lab${town?' town':off?' off':''}" style="position:absolute;left:${at[0]-q.x+(o?o.x:0)}px;top:${at[1]-q.y+(o?o.y:0)}px">${esc(t)}</div>`})}).addTo(plate)};
  [...C].sort((a,b)=>!!b.me-!!a.me).forEach(c=>{const n=[...new Set(c.L.map(s=>s.name).filter(Boolean))];for(const t of[n.join(', '),n[0]&&n.length>1?n[0]+' +'+(n.length-1):'']){if(!t||t.length>34)continue;const k=box.length;write(c.L[0].lat,c.L[0].lng,c.q,c.w,t,0,one&&!c.me,c.o);if(box.length>k)break}});
  if(!lanes())D.towns.forEach(t=>{const q=map.latLngToContainerPoint([t[1],t[2]]);write(t[1],t[2],q,0,t[0],true)});
}
function drawMap(days,W){
  if(!map)return;layer.clearLayers();stops=null;drawn=null;framed='';let B=[];
  const d=days.find(x=>x.date===UI.day);
  if(!d){
    W.forEach((w,i)=>w.legs.forEach(l=>{if(l.walk||(l.km<9&&!l.mode))return;path(l,'rt1').on('click',()=>go(days[i].date));B.push(...l.line)}));
    const seen={};days.forEach(x=>{if(x.base)(seen[x.base]=seen[x.base]||[]).push(x)});
    Object.entries(seen).forEach(([b,x])=>{const p=D.bases[b],z=x.length>1?50:40,im=pic(p.img,1);
      L.marker([p.lat,p.lng],{icon:L.divIcon({className:'bpin',iconSize:[z,z],html:im?`<img src="${im}" alt="">`:''}),title:p.name}).addTo(layer).on('click',()=>go(x[0].date));
      const left=p.side==='l';L.marker([p.lat,p.lng],{interactive:false,icon:L.divIcon({className:'',iconSize:[0,0],html:`<div class="lab${left?' l':''}" style="position:absolute;left:${left?-z/2-8:z/2+8}px;top:-17px">${esc(p.short||p.name)}<small>${x.length>1?`${dt(x[0].date).n}–${dt(x.at(-1).date).n+1} Feb`:nice(x[0].date)}</small></div>`})}).addTo(layer);B.push([p.lat,p.lng])});
    if(innerWidth>=900)lab({lat:place('sg').lat-.24,lng:place('sg').lng-.35},'Singapore','town').addTo(layer);B.push([place('sg').lat,place('sg').lng]);
  }else{
    const w=W[days.indexOf(d)];drawn={d,w,B};
    roads={};w.legs.forEach(l=>{roads[l.a+'|'+l.b]=[l.pl=path(l,'rt1'),l.walk||l.mode||l.km<35?'on':l.r<=2?'g':l.r===3?'m':'b'];B.push(...l.line)});
    const f=place(d.from),home=(p,k)=>({k,lat:p.lat,lng:p.lng,name:p.short||p.name,full:p.name,ico:p===place('sg')?'⌂':BED});stops=[home(f,d.from)];B.push([f.lat,f.lng]);
    if(d.base&&d.base!==d.from){const p=D.bases[d.base];stops.push(home(p,d.base));B.push([p.lat,p.lng])}
    let n=0;w.rows.forEach(r=>{if(r.it.p==='@base')return;const dot=errand(r.it,r.id);if(!dot)n++;const p=place(r.id);if(!p.lat)return;stops.push({n:dot?0:n,dot,i:r.i,lat:p.lat,lng:p.lng,fest:r.it.fest,name:(r.it.s||p.s||titleOf(r.it,d)).split('|')[0],full:titleOf(r.it,d)});B.push([p.lat,p.lng])});
  }
  if(B.length&&!d)D.towns.forEach(t=>{if(days.some(x=>x.base&&crow(D.bases[x.base],{lat:t[1],lng:t[2]})<(innerWidth<900?100:30)))return;lab({lat:t[1],lng:t[2]},t[0],'town').addTo(layer)});
  map.invalidateSize();if(B.length)frame(B,{paddingTopLeft:d?[46,46]:[96,40],paddingBottomRight:d?[60,46]:innerWidth<900?[92,56]:[112,34],maxZoom:13.5});
  drawPins();
}

/* ---------- one stop, up close ---------- */
/* Picking a stop puts its photo and what to know above the day's route map, and the map stays on the route: that stop's pin and the two
   trips around it keep their colour, everything else goes grey. The strip right above the map is the same slice in words, its two lines drawn like the two trips:
   the stop before, the trip, this stop, the trip, the stop after. Its ends step to those stops. A stay still shows Google's own map of the hotel; claude.ai blocks that frame, so there the built-in map zooms to it. */
let frames=!window.claude;
addEventListener('securitypolicyviolation',e=>{if(/frame|child/.test(e.effectiveDirective||e.violatedDirective)){frames=false;$('#gmap').innerHTML='';zoomTo()}});
const picked=()=>{const d=curDay();if(UI.view==='stays')return d?.base&&innerWidth>900?{d,it:{p:'@base'},id:d.base,stay:hotelPick(d.base).id,t:hotelPick(d.base).name}:null;if(!d||UI.sel==null)return null;let r=d.items[UI.sel];if(r&&UI.alt){const o=r.was||r;d.items[UI.sel]=r=UI.alt===o.p?o:swap(o,UI.alt)}return r?{d,it:r,id:r.p==='@base'?d.base:r.p,t:titleOf(r,d)}:UI.sel===d.items.length&&d.base?{d,it:{p:'@base'},id:d.base,t:'Sleep at '+hotelPick(d.base).name}:null};
const zoomTo=()=>{const x=picked(),p=x&&place(x.id);if(!map||!p?.lat)return;map.invalidateSize();map.setView([p.lat,p.lng],14,{animate:false});drawPins()};
/* Close-up: this stop with the one before and the one after, each when it is a short hop away (under 25 km). A long drive runs off the edge instead, unless the stop stands alone on the road. */
function slice(){const{d,w}=drawn,end=d.base||(d.date===D.home?'sg':null),at=p=>place(p.id);
  const P=[{id:d.from},...w.rows.filter(r=>place(r.id).lat).map(r=>({id:r.id,i:r.i})),...(end?[{id:end,i:w.rows.length}]:[])],j=P.findIndex(p=>p.i===UI.sel),n=P.length-1;
  if(j<0)return null;
  let a=j&&crow(at(P[j-1]),at(P[j]))<25?j-1:j,z=j<n&&crow(at(P[j]),at(P[j+1]))<25?j+1:j;if(a===z){a=Math.max(0,j-1);z=Math.min(n,j+1)}
  const ids=new Set(P.slice(a,z+1).map(p=>p.id));
  return{key:a+'-'+z,all:!a&&z===n,pts:[...P.slice(a,z+1).map(p=>[at(p).lat,at(p).lng]),...w.legs.filter(l=>ids.has(l.a)&&ids.has(l.b)).flatMap(l=>l.line)]}}
/* The map opens on the whole day, as it was before the stop was picked, so only the colours change. glide = it was already on a stop of this day:
   it then moves only when it must (a pin out of sight, a map that has changed size), so stepping through the day keeps the map still, and in close-up it travels along the route. */
function focus(glide){
  if(!map||!drawn)return;const{d,w}=drawn,i=UI.sel,r=w.rows[i],bed=!r||r.it.p==='@base',near=r?[r.leg,(w.rows[i+1]||w.end).leg]:[w.end.leg];
  w.legs.forEach(l=>{const on=near.includes(l),e=l.pl.getElement();if(!e)return;e.classList.toggle('near',on);e.classList.toggle('dim',!on);if(on){l.pl.under.bringToFront();l.pl.bringToFront()}});
  stops.forEach(s=>s.me=bed?!!s.ico&&s.k===d.base:s.i===i);
  map.invalidateSize();
  const me=stops.find(s=>s.me),S=slice(),tight=UI.near&&S&&!S.all,key=d.date+(tight?S.key:'all'),z=map.getSize(),small=fsize&&(Math.abs(z.x-fsize.x)>20||Math.abs(z.y-fsize.y)>20),fit=$('#fit');
  fit.hidden=!S||S.all;$$('button',fit).forEach(b=>b.setAttribute('aria-pressed',!!+b.dataset.fit===!!UI.near));
  if(key!==framed||small||!me||!map.getBounds().pad(-.08).contains([me.lat,me.lng])){
    frame(tight?S.pts:drawn.B,{paddingTopLeft:[46,54],paddingBottomRight:[60,30],maxZoom:tight?streets?16:15:13.5},glide&&framed&&!matchMedia('(prefers-reduced-motion:reduce)').matches,tight?12:14);framed=key;fsize=z}
  drawPins();
}
function hop(x,w){const d=x.d,R=w.rows,i=UI.sel;let n=0;const N=R.map(r=>errand(r.it,r.id)?0:++n),bed=t=>`<b class="n bed">${t}</b>`;
  const at=j=>{const r=R[j];
    if(r)return{i:j,pin:r.it.p==='@base'?bed(BED):N[j]?`<b class="n${r.it.fest?' fest':''}">${N[j]}</b>`:'<b class="n pt"></b>',t:(r.it.s||place(r.id).s||titleOf(r.it,d)).split('|')[0],full:titleOf(r.it,d)};
    if(j<0)return d.from==='sg'?{pin:bed('⌂'),t:'Home'}:{pin:bed(BED),t:'Hotel'};
    return j>R.length?null:d.base?{i:j,pin:bed(BED),t:'Hotel',full:'Sleep at '+hotelPick(d.base).name}:d.date===D.home?{pin:bed('⌂'),t:'Home'}:null};
  const trip=l=>l?`<em>${VEH[l.mode||(l.walk?'walk':'drive')]}${dur(l.min)}</em>`:'<em class="nil"></em>';
  const to=(e,k)=>{if(!e)return'<span class="to"></span>';const a=`<i>${k<0?'‹':'›'}</i>`,t=`<span>${esc(e.t)}</span>`,h=k<0?a+t+e.pin:e.pin+t+a;
    return e.i==null?`<span class="to">${k<0?t+e.pin:e.pin+t}</span>`:`<button class="to" data-pick="${e.i}" data-hop="${k}" title="${esc(e.full)}" aria-label="${k<0?'Stop before':'Stop after'}: ${esc(e.full)}">${h}</button>`};
  return`<nav class="hop" aria-label="The stops before and after">${to(at(i-1),-1)}${trip(i<R.length?R[i].leg:w.end.leg)}${at(i).pin}${i<R.length?trip((R[i+1]||w.end).leg):''}${to(at(i+1),1)}</nav>`}
function pick(i){const h='#feb-'+(+UI.day.slice(3))+(i==null?'':'-'+i);if(location.hash===h)return;UI.sel==null&&i!=null?location.hash=h:location.replace(h)}
const drop=()=>{if(UI.sel!=null){pick(null);UI.sel=null}};
let panel='',alted=false;
/* Beside its photo a stop says only what fits the photo's height, so the map under it keeps its size from stop to stop. The rest waits behind More.
   UI.full = More was pressed, and it stays pressed from stop to stop. A phone's sheet scrolls, so there nothing is held back. */
function more(){const sp=$('#spot'),t=$('.txt',sp),b=t&&$('.xp',t);if(!b)return;const had=document.activeElement===b;fit();if(had&&!b.hidden)b.focus({preventScroll:true})
 function fit(){
  const K=$$('.know>p:not(.who),.facts>div',t),F=$('.facts',t),g=$('.gal',sp),kn=$('.know',t);K.forEach(k=>k.hidden=false);if(F)F.hidden=false;b.hidden=true;sp.classList.remove('full');
  if(!g||innerWidth<=900)return;const lim=g.offsetHeight;if(kn.offsetTop+kn.offsetHeight<=lim+2)return;
  b.hidden=false;b.textContent=UI.full?'Less':'More';b.setAttribute('aria-expanded',!!UI.full);sp.classList.toggle('full',!!UI.full);if(UI.full)return;
  const room=lim-b.offsetHeight-6;let cut=false;K.map(k=>k.offsetTop+k.offsetHeight).forEach((y,i)=>{if(cut||y>room)cut=K[i].hidden=true});
  if(F&&[...F.children].every(k=>k.hidden))F.hidden=true}}
/* With More pressed a long panel scrolls under the strip. A fade over its foot says so, until the end is reached. */
const under=()=>{const e=$('#spot');e.classList.toggle('under',e.scrollHeight-e.scrollTop>e.clientHeight+6)};
document.addEventListener('scroll',e=>{if(e.target.id==='spot')under()},true);
/* A food stop opens with its other choices in a row: the one shown below keeps its colour, ✓ is the one in the plan. */
const VEG=[['o','Few veg'],['h','Some veg'],['','All veg']];
function eats(x){if(x.it.p==='@base')return'';const now=curDay().items[UI.sel],o=(now.was||now).p,L=[o,...others(x.d,o)];if(L.length<2)return'';
  return`<div class="eat" role="group" aria-label="Places to choose from">${L.map(id=>{const p=place(id),v=VEG[p.veg],s=spot(id);return`<button data-see="${id}" aria-current="${id===x.id}" title="${esc(p.name)}">${img(shots(id)[0],'',1)}<b>${id===now.p?'<i class="tick" title="In the plan">✓</i> ':''}${esc(p.name.split(',')[0])}</b><small>${v?`<span><i class="dot ${v[0]}"></i>${p.beef?'Beef shop':v[1]}</span>`:''}${s.g&&!p.area?`<span class="g">★ ${s.g[0].toFixed(1)}</span>`:''}</small></button>`}).join('')}</div>`}
/* What the day gains or loses against the plan as it stands. */
function swapped(x){const now=curDay();if(now.items[UI.sel].p===x.id)return{facts:[],warn:[]};const a=walkDay(now),b=walkDay(x.d),dm=b.drive-a.drive,r=b.rows[UI.sel],bad=b.rows.filter((r,i)=>r.late&&!a.rows[i].late).map(r=>titleOf(r.it,x.d)),h=place(x.id).hrs;
  return{facts:[['Driving that day',Math.abs(dm)>=5&&dur(Math.abs(dm))+(dm>0?' more':' less')]],warn:[h&&opens(h,r.start)!==r.start||h&&!h.split(',').some(w=>{const[p,q]=w.split('-').map(mins);return r.start>=p&&r.start<q})?'Shut at the time you would get there.':'',bad.length?'Makes you late for: '+bad.join(', ')+'.':''].filter(Boolean)}}
function paint(){
  const x=picked(),key=x?x.stay||UI.day+x.id+UI.sel:'',box=$('.mapbox'),was=panel;
  $$('.it[data-n]').forEach(e=>e.toggleAttribute('data-on',!!x&&+e.dataset.n===UI.sel));
  const up=!!x&&!x.stay;box.classList.toggle('sel',up);document.body.classList.toggle('sheet',up);
  if(key===panel)return;panel=key;$('#spot').hidden=!x;$('#gmap').innerHTML='';$('#fit').hidden=true;
  const glide=up&&was&&was!=='-',hopped=$('.hop :focus')?.dataset.hop;
  const show=(d)=>{const L=planDays(UI.plan),i=L.findIndex(y=>y.date===UI.day);if(d)L[i]=d;drawMap(L,L.map(walkDay))};
  if(!x){if(was&&map)show();alted=false;return}
  let redrawn=!drawn;if(!x.stay&&map&&(UI.alt||alted)){show(x.d);alted=!!UI.alt;redrawn=true}
  const s=spot(x.id),h=s.h,p=place(x.id),L=h?[x.it.img,...s.photos].filter(Boolean):shots(x.id,x.it);
  const sleep=h&&UI.sel===x.d.items.length,what=sleep?h.why:aboutOf(x.it),open=h?'':x.it.open??p.open,ask=h?'':sure(p,x.it);
  const W=x.stay?null:walkDay(x.d),row=sleep?null:W?.rows[UI.sel],when=row?[['When',`${hm(row.start)}, ${dur(row.it.m)}`]]:[];
  const now=x.stay?null:curDay().items[UI.sel],dif=now?swapped(x):{facts:[],warn:[]},note=[...dif.warn,h?sleep&&h.watch:x.it.note].filter(Boolean),facts=when.concat(h?sleep?[['Price',esc(nightly(h))],['Rooms',esc(h.setup)],['Parking',esc(h.parking||'')]]:[]
    :[['Cost',esc(x.it.cost??p.cost??'')],['Vegetarian',p.vegSay&&esc(p.vegSay)],['Open',(open?tl(open):'')+(ask?`${open?'<br>':''}<span class="ask">${ask}</span>`:'')],['On foot',{hard:'Hard on the knees',moderate:'Some walking or steps'}[p.effort]],['Nearest city',p.min_core>=45&&p.min_core+' min away'],['Phone',s.tel&&!ask.includes(s.tel)&&`<a href="${dial(s.tel)}">${esc(s.tel)}</a>`],...dif.facts]).filter(f=>f[1]);
  const head=x.stay?'':`<header><button class="btn" data-unpick aria-label="Back to the day" title="Close (Esc)"><span class="lg">✕</span><span class="sm">← Back</span></button><h2>${esc(x.t)}</h2>${now&&now.p!==x.it.p?`<button class="btn" data-eat="${x.id}">Eat here instead</button>`:''}</header>`;
  $('#spot').innerHTML=`${L.length?`<div class="gal" tabindex="0" aria-label="Photos">${L.map(k=>{const c=credit(k);return c?`<button data-zoom="${k}">${img(k,c.title)}${isG(k)?'':`<span>${esc(c.title)}${c.like?' (similar)':''}</span>`}</button>`:`<figure>${shot(k)}</figure>`}).join('')}</div>`:''}${x.stay?'':`<div class="txt">${head}<div class="know"><p class="who"><b>${esc(s.name)}</b><a href="${gurl(s)}" target="_blank" rel="noopener">${stars(s)} <u>Google reviews ↗</u></a></p>${what?`<p${h||errand(x.it,x.id)||now?.p!==x.it.p?'':' class="sm"'}>${tl(what)}</p>`:''}${note.map(t=>`<p class="do">${tl(t)}</p>`).join('')}${facts.length?`<dl class="facts">${facts.map(([k,v])=>`<div><dt>${k}</dt><dd>${v.replace(/(\d\w*)–(\d)/g,'$1\u2060–\u2060$2')}</dd></div>`).join('')}</dl>`:''}${!h&&(x.it.tip??p.tip)?`<p>${tl(x.it.tip??p.tip)}</p>`:''}${!h&&p.source?`<p><a href="${esc(p.source)}" target="_blank" rel="noopener">${esc(new URL(p.source).hostname.replace(/^www\./,''))} ↗</a></p>`:''}</div><button class="xp" data-full hidden></button></div>${eats(x)+hop(x,W)}`}`;
  if(x.stay&&frames&&navigator.onLine){const f=document.createElement('iframe');f.title=s.name+' on Google Maps';f.src=gmap(s);f.allowFullscreen=true;f.onload=()=>f.classList.add('on');$('#gmap').append(f)}
  if(x.stay){if(!$('#gmap iframe'))zoomTo();return}
  more();focus(glide&&!redrawn);under();$(`.it[data-n="${UI.sel}"]`)?.scrollIntoView({block:'nearest',behavior:glide?'smooth':'auto'});
  const b=hopped&&$(`.hop [data-hop="${hopped}"]`)||(hopped||innerWidth<=900)&&$('#spot [data-unpick]');if(b)b.focus({preventScroll:true});
}

/* ---------- draw + events ---------- */
let shown='';const seenAt={};
function draw(){
  const days=planDays(UI.plan),W=days.map(walkDay),stay=UI.view==='stays',trip=UI.view==='trip'||stay;panel='-';
  if(stay&&!days.find(d=>d.date===UI.day)?.base)UI.day=days[0].date;
  if(!days.some(d=>d.date===UI.day))UI.day=null;
  shown=UI.view+UI.day;
  $$('#plans button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.plan===UI.plan));
  $$('.top nav a').forEach(a=>{const on=a.hash==='#'+(trip?'trip':UI.view);on?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')});
  $('#split').classList.toggle('hide',!trip);$('#split').classList.toggle('stay',stay);$('#pin').classList.toggle('hide',!trip);$('#wide').classList.toggle('hide',trip);
  const mb=$('.mapbox');$('#split').append(mb);
  if(trip){pinned(days,W);const i=days.findIndex(d=>d.date===UI.day);$('#left').innerHTML=stay?stays(days[i],days):i<0?overview(days,W):dayView(days[i],W[i],days);if(innerWidth<=900)$('#mslot')?.append(mb);drawMap(days,W);paint()}
  else{document.body.classList.remove('sheet');$('#left').innerHTML='';$('#wide').innerHTML={car,prep,info}[UI.view]();
    $$('#wide .stack').forEach(t=>{const h=$$('th',t).map(x=>x.textContent);$$('tbody tr',t).forEach(r=>$$('td',r).forEach((c,i)=>c.dataset.l=h[i]))})}
}
function go(day,to='#feb-'){const h=day?to+(+day.slice(3)):'#trip';if((location.hash||'#trip')!==h)location.hash=h;else{route0(1);scrollTo(0,rest())}}
/* The top never moves: a new page starts right under it, and going back to one returns to where it was read to. */
const rest=()=>Math.min(scrollY,$('.top').offsetHeight);
/* #feb-9 is a day, #feb-9-3 a stop on it, #stay-9 that night's stays, so any of them can be shared and Back works. */
function route0(full){UI.alt=null;const h=location.hash.slice(1),m=h.match(/^(feb|stay)-(\d+)(?:-(\d+))?$/);UI.sel=m?.[1]==='feb'&&m[3]!=null?+m[3]:null;
  if(m){UI.view=m[1]==='feb'?'trip':'stays';UI.day='02-'+m[2].padStart(2,'0')}else if(['stays','car','prep','info'].includes(h))UI.view=h;else{UI.view='trip';UI.day=null}
  if(full!==1&&UI.day&&shown===UI.view+UI.day)paint();else draw()}
addEventListener('hashchange',()=>{const was=shown,day=UI.day,y=rest();seenAt[was]=scrollY;route0();if(shown===was)return;
  scrollTo(0,$('#pin').offsetHeight?Math.max(y,day===UI.day&&seenAt[shown]||0):0)});
const unpick=()=>{const i=UI.sel;if(i==null)return;drop();paint();$(`.ttl[data-pick="${i}"]`)?.focus({preventScroll:true})};
let tt;const toast=t=>{$('#toast').textContent=t;$('#toast').classList.add('on');clearTimeout(tt);tt=setTimeout(()=>$('#toast').classList.remove('on'),2200)};
const curDay=()=>planDays(UI.plan).find(d=>d.date===UI.day);
document.addEventListener('click',e=>{
  const t=e.target.closest('button,a');if(!t){const r=e.target.closest('.it[data-n]');if(r&&!String(getSelection()))pick(+r.dataset.n);return}const s=t.dataset;
  if(s.pick)+s.pick===UI.sel?unpick():pick(+s.pick);
  else if('unpick' in s)unpick();
  else if(s.fit){UI.near=!!+s.fit;focus(1)}
  else if('full' in s){UI.full=!UI.full;more();focus(1);under()}
  else if(s.see){UI.alt=s.see;const y=$('.mapbox').scrollTop;paint();$('.mapbox').scrollTop=y;$(`[data-see="${s.see}"]`)?.focus({preventScroll:true})}
  else if(s.eat){const now=curDay().items[UI.sel],o=now.was||now,k=UI.day+'~'+o.p,y=scrollY;mark();S.food??={};if(s.eat===o.p)delete S.food[k];else S.food[k]=s.eat;UI.alt=null;touch();draw();scrollTo(0,y);$(`[data-see="${s.eat}"]`)?.focus({preventScroll:true});toast('Changed to '+place(s.eat).name.split(',')[0])}
  else if('all' in s){e.preventDefault();go(null)}
  else if('cmp' in s){e.preventDefault();if(UI.view!=='trip'||UI.day)go(null);setTimeout(()=>$('#cmp')?.scrollIntoView({behavior:'smooth'}),60)}
  else if(s.plan){UI.plan=s.plan;keepUI();drop();draw()}
  else if(s.day)go(s.day);
  else if(s.opt){const[st,o]=s.opt.split('~');drop();mark();choose(UI.plan,st,o);touch();const y=scrollY;draw();scrollTo(0,y);toast('Switched to '+D.options[o].label)}
  else if(s.zoom){const p=credit(s.zoom);$('#zoom').innerHTML=`${img(s.zoom,p.title,'full')}<p><span>${esc(p.title)} <span class="mute">${esc([p.by,p.lic].filter(Boolean).join(', '))}</span></span><button class="link" onclick="this.closest('dialog').close()">Close</button></p>`;$('#zoom').showModal()}
  else if('copy' in s){const d=curDay(),w=walkDay(d);let x=`${nice(d.date)}: ${d.title}\n`;w.rows.forEach(r=>{if(r.leg)x+=`   ${r.leg.mode||(r.leg.walk?'walk':'drive')} ${dur(r.leg.min)}\n`;x+=`${hm(r.start)} ${titleOf(r.it,d)}${r.it.p==='@base'||titleOf(r.it,d)===place(r.id).name?'':', '+place(r.id).name}\n`});if(d.base)x+=`${hm(w.end.t)} Sleep: ${hotelPick(d.base)?.name||D.bases[d.base].name}`;navigator.clipboard.writeText(x).then(()=>toast('Copied'),()=>toast('Copy was blocked by the browser'))}
});
$('#zoom').onclick=e=>{if(e.target===e.currentTarget)e.currentTarget.close()};
document.addEventListener('change',e=>{const t=e.target,s=t.dataset;
  if(s.h){const days=planDays(UI.plan);mark();S.hotels[curDay().base]=s.h;touch();$$('.hrow').forEach(r=>r.classList.toggle('on',$('input',r)===t));pinned(days,days.map(walkDay));paint()}
  else if(s.booked){mark();S.booked[UI.plan+'~'+s.booked]=t.checked;touch();const days=planDays(UI.plan);$$('.bk input').forEach(x=>x.checked=t.checked);pinned(days,days.map(walkDay))}
  else if(s.ck){mark();S.checks[s.ck]=t.checked;touch();draw();$('#c-'+s.ck)?.focus()}
});
/* Opening a drive shows its traffic on the map: green, amber or red. */
document.addEventListener('toggle',e=>{const k=e.target.dataset?.legs;if(k)k.split(' ').forEach(x=>{const[p,c]=roads[x]||[];p?.getElement()?.classList.toggle(c,e.target.open)})},true);
const hot=(e,on)=>{const r=e.target.closest?.('.it[data-n]');if(r)pins[r.dataset.n]?.getElement()?.classList.toggle('hot',on)};
document.addEventListener('mouseover',e=>hot(e,true));document.addEventListener('mouseout',e=>hot(e,false));
addEventListener('keydown',e=>{if(e.key==='Escape'&&UI.sel!=null&&!$('#zoom').open)return unpick();if(e.target.closest?.('input,select,.gal,.leaflet-container')||!UI.day||!$('#pin').offsetHeight||$('#zoom').open)return;const k={ArrowRight:1,ArrowLeft:-1}[e.key];if(!k)return;
  if(UI.sel!=null){const d=curDay(),j=UI.sel+k;if(d&&j>=0&&j<d.items.length+!!d.base)pick(j);return} // with a stop open the arrows step along the day
  const L=planDays(UI.plan),i=L.findIndex(d=>d.date===UI.day);let j=i+k;if(UI.view==='stays')while(L[j]?.base===L[i].base)j+=k;if(L[j]&&(UI.view==='trip'||L[j].base))go(L[j].date,UI.view==='stays'?'#stay-':'#feb-')});
addEventListener('claude:export',()=>{});
window.claude?.hot?.snapshot?.(()=>({plan:UI.plan,y:scrollY}));
new ResizeObserver(()=>document.documentElement.style.setProperty('--pin',$('#pin').offsetHeight+'px')).observe($('#pin'));
const cut=()=>document.documentElement.style.setProperty('--cut',Math.max(0,$('.top').offsetHeight-scrollY)+'px');addEventListener('scroll',cut,{passive:true});addEventListener('resize',cut);cut();
matchMedia('(max-width:900px)').addEventListener('change',()=>draw());document.fonts?.ready.then(()=>{if(map)drawPins()});
const boot=h=>{if(h?.plan)UI.plan=h.plan;initMap();route0();if(h?.y)scrollTo(0,h.y)};
window.claude?.hot?.ready?window.claude.hot.ready(boot):boot(window.claude?.hot?.data);
}
