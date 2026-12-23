// Walks every plan and every mix of alternatives, and reports anything that would not work on the day.
import fs from 'node:fs';import {load,lib,combos,hm,ROOT} from './lib.mjs';
const w=load(),D=w.TRIP,T=lib(w);const show=process.argv[2];
const bad=new Map(),B=(k,f)=>{bad.set(k,(bad.get(k)||0)+1)};
const DOW=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
const P=id=>D.places[id]||D.bases[id],says=(it,d)=>`${T.titleOf(it,d)} ${T.aboutOf(it)} ${it.note||''}`,shots=id=>(P(id).photos||[P(id).photo||id]).filter(k=>D.photos[k]);
for(const[o,x]of Object.entries(D.options))for(const[dt,d]of Object.entries(x.days)){
  for(const i of d.items){const p=D.places[i.p];if(i.p!=='@base'&&!p)B(`${o} ${dt}: unknown place ${i.p}`);
    if(p){if(!i.name&&!p.do)B(`no title: ${i.p}`);if(!T.aboutOf(i))B(`no description: ${i.p}`);if(!(i.cost??p.cost))B(`no cost: ${i.p}`);if(!p.cid&&!p.find)B(`no Google listing: ${i.p}`);if(!i.img&&!D.gpics[i.p]&&!shots(i.p).length)B(`no photo: ${i.p}`);if(p.cid&&p.kind!=='go'&&!(i.p in D.gpics))B(`no Google photo: ${i.p}`)}
    if(i.img&&!D.photos[i.img])B(`photo missing: ${i.img}`)}
  if(!D.photos[d.img])B(`photo missing: ${d.img}`);if(!D.photos[x.img])B(`photo missing: ${x.img}`);if(d.base&&!(D.hotels[d.base]?.length>=(D.bases[d.base].thin?1:5)))B(`fewer than 5 stays: ${d.base}`)}
for(const[o,x]of Object.entries(D.options))for(const[dt,l]of Object.entries(x.patch||{}))for(const q of[].concat(l))for(const i of q.add||[]){const p=D.places[i.p];if(i.p!=='@base'&&!p)B(`${o} patch ${dt}: unknown place ${i.p}`);else if(p&&(!T.aboutOf(i)||!(i.cost??p.cost)||!shots(i.p).length||!p.cid&&!p.find&&!p.hotel))B(`incomplete: ${i.p}`)}
for(const[p,f]of combos(D)){const days=T.planDays(p,f);
  days.forEach((d,i)=>{const W=T.walkDay(d),tag=`${d.oid} ${d.date}`;
    W.rows.forEach(r=>{if(r.late)B(`LATE ${tag} from ${d.from}: ${r.id} at ${hm(r.start)}, needed by ${r.it.by}`);if(r.leg&&r.leg.est)B(`no road time: ${r.leg.a}|${r.leg.b}`);
      if(r.it.at&&!r.it.opt){const[h,m]=r.it.at.split(':');if(r.start>h*60+ +m+9)B(`MISSES SLOT ${tag} from ${d.from}: ${r.id} at ${hm(r.start)}, slot ${r.it.at}`)}
      if(r.leg&&r.leg.min>170)B(`NO STOP FOR ${hm(r.leg.min)} ${tag} from ${d.from}: before ${r.id}`);
      if(r.gap>45)B(`IDLE gap ${r.gap} min before ${r.id} (${tag} from ${d.from})`);
      if(r.it.p==='@base'&&r.it.m>60&&!/lunch|dinner/i.test(says(r.it,d)))B(`IDLE hotel ${r.it.m} min at ${hm(r.start)} (${tag} from ${d.from})`);
      const pl=P(r.id),wd=DOW[new Date(2027,1,+d.date.slice(3)).getDay()];
      if(pl.shut?.split(' ').includes(wd))B(`CLOSED ${wd}: ${r.id} (${tag})`);
      if(pl.hrs){const[a,z]=pl.hrs.split('-').map(x=>x.split(':')).map(([h,m])=>h*60+ +m);if(r.start<a||r.start+r.it.m>z)B(`OUTSIDE HOURS ${r.id} ${hm(r.start)}-${hm(r.start+r.it.m)}, open ${pl.hrs} (${tag} from ${d.from})`)}});
    const meal=(a,b)=>W.rows.some(r=>(P(r.id).kind==='eat'||/lunch|dinner|brunch/i.test(says(r.it,d))||(r.it.p==='@base'&&r.it.m>=60))&&r.start<b&&r.start+r.it.m>a);
    if(!meal(670,890))B(`NO LUNCH ${tag} from ${d.from}`);if(d.date!==D.home&&!meal(1040,1240))B(`NO DINNER ${tag} from ${d.from}`);
    const lastBig=W.legs.filter(l=>!l.walk&&!l.mode&&l.km>60).at(-1);if(lastBig){const row=W.rows.find(r=>r.leg===lastBig);const at=row?row.arr:W.end.t;if(at>19*60+30)B(`DARK ${tag} from ${d.from}: long drive ends ${hm(at)}`)}
    if(W.drive>390)B(`LONG ${tag} from ${d.from}: ${hm(W.drive)} driving`);
    if(d.date!==D.home&&W.end.t>25*60)B(`VERY LATE ${tag}: ${hm(W.end.t)}`)})}
/* Other places to eat (food.js): two or more for each meal, described, open when we get there, and no new trouble later that day. */
const tried=new Set(),within=(hrs,a,z)=>hrs.split(',').some(w=>{const[o,c]=w.split('-').map(x=>x.split(':')).map(([h,m])=>h*60+ +m);return a>=o&&z<=c});
for(const[p,f]of combos(D))for(const d of T.planDays(p,f)){const A=T.walkDay(d);d.items.forEach((o,i)=>{const tag=`${d.oid} ${d.date} from ${d.from}: ${o.p}`;if(tried.has(tag))return;tried.add(tag);
  const L=T.others(d,o.p);if(L.length<2){if(L.length||P(o.p)?.kind==='eat'&&/lunch|dinner|breakfast|brunch/i.test(T.titleOf(o,d)))B(`${L.length} other places to eat, ${tag}`);return}
  if(L.some(id=>P(id).dish)&&P(o.p).veg==null)B(`no vegetarian mark: ${o.p}`);
  for(const id of L){const x=P(id),e=`${tag} -> ${id}`,W=T.walkDay({...d,items:d.items.map((y,j)=>j===i?T.swap(o,id):y)}),r=W.rows[i],late=(R,j)=>R[j].late||(R[j].it.at&&!R[j].it.opt&&R[j].start>+R[j].it.at.split(':')[0]*60+ +R[j].it.at.split(":")[1]+20);
    if(!(x.dish||x.do)||!x.what||!x.cost||!x.open||(x.dish&&x.veg==null)||(!x.cid&&!x.find))B(`incomplete: ${id}`);if(!D.gpics[id]&&!shots(id).length)B(`no photo: ${id}`);
    if(W.legs.some(l=>l.est))B(`no road time, run food-routes.mjs: ${e}`);if(x.hrs&&!within(x.hrs,r.start,r.start+r.it.m))B(`OUTSIDE HOURS ${hm(r.start)}-${hm(r.start+r.it.m)}, open ${x.hrs}: ${e}`);
    W.rows.forEach((q,j)=>{if(j!==i&&late(W.rows,j)&&!late(A.rows,j))B(`LATE for ${q.id} at ${hm(q.start)}: ${e}`)});
    if(r.gap>45&&r.gap>A.rows[i].gap+15)B(`IDLE ${r.gap} min: ${e}`);if(W.drive>A.drive+45)B(`${hm(W.drive-A.drive)} MORE DRIVING: ${e}`)}})}
console.log('combinations',combos(D).length);for(const[k,n]of[...bad].sort())console.log(`${String(n).padStart(3)}x ${k}`);
if(show){const[p,...o]=show.split(',');const f={};o.forEach(x=>{const[a,b]=x.split('=');f[a]=b});for(const d of T.planDays(p,f)){const W=T.walkDay(d);console.log(`\n${d.date} ${d.title} [${d.oid}] drive ${hm(W.drive)} ${W.km}km`);for(const r of W.rows){if(r.leg)console.log(`      ${r.leg.mode||(r.leg.walk?'walk':'drive')} ${r.leg.min}m (${r.leg.n}+${r.leg.x}) ${r.leg.km}km r${r.leg.r}`);if(r.gap>14)console.log(`      free ${r.gap}`);console.log(`${hm(r.start)}-${hm(r.start+r.it.m)} ${T.titleOf(r.it,d)}${r.it.opt?' (opt)':''}`)}if(W.end.leg)console.log(`      back ${W.end.leg.min}m`);console.log(`${hm(W.end.t)} ${d.base||'home'}`)}}
