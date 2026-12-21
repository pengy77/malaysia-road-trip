// Walks every plan and every mix of alternatives, and reports anything that would not work on the day.
import fs from 'node:fs';import {load,lib,combos,hm,ROOT} from './lib.mjs';
const w=load(),D=w.TRIP,T=lib(w);const show=process.argv[2];
const bad=new Map(),B=(k,f)=>{bad.set(k,(bad.get(k)||0)+1)};
const P=id=>D.places[id]||D.bases[id];
for(const[o,x]of Object.entries(D.options))for(const[dt,d]of Object.entries(x.days)){
  for(const i of d.items){if(i.p!=='@base'&&!D.places[i.p])B(`${o} ${dt}: unknown place ${i.p}`);if(i.img&&!D.photos[i.img])B(`photo missing: ${i.img}`)}
  if(!D.photos[d.img])B(`photo missing: ${d.img}`);if(!D.photos[x.img])B(`photo missing: ${x.img}`);if(d.base&&!(D.hotels[d.base]?.length>=5))B(`fewer than 5 stays: ${d.base}`)}
for(const[p,f]of combos(D)){const days=T.planDays(p,{...f,raw:1});
  days.forEach((d,i)=>{const W=T.walkDay(d),tag=`${d.oid} ${d.date}`;
    W.rows.forEach(r=>{if(r.late)B(`LATE ${tag} from ${d.from}: ${r.id} at ${hm(r.start)}, needed by ${r.it.by}`);if(r.leg&&r.leg.est)B(`no road time: ${r.leg.a}|${r.leg.b}`);
      if(r.it.at&&!r.it.opt){const[h,m]=r.it.at.split(':');if(r.start>h*60+ +m+9)B(`MISSES SLOT ${tag} from ${d.from}: ${r.id} at ${hm(r.start)}, slot ${r.it.at}`)}
      if(r.leg&&r.leg.min>170)B(`NO STOP FOR ${hm(r.leg.min)} ${tag} from ${d.from}: before ${r.id}`);
      if(r.gap>75&&!r.it.opt)B(`gap ${r.gap} min before ${r.id} (${tag} from ${d.from})`)});
    const meal=(a,b)=>W.rows.some(r=>(P(r.id).kind==='eat'||/lunch|dinner|brunch/i.test((r.it.name||'')+(r.it.note||''))||(r.it.p==='@base'&&r.it.m>=60))&&r.start<b&&r.start+r.it.m>a);
    if(d.date!=='02-04'&&!meal(670,890))B(`NO LUNCH ${tag} from ${d.from}`);if(!['02-04','02-14'].includes(d.date)&&!meal(1040,1240))B(`NO DINNER ${tag} from ${d.from}`);
    const lastBig=W.legs.filter(l=>!l.walk&&!l.mode&&l.km>60).at(-1);if(lastBig){const row=W.rows.find(r=>r.leg===lastBig);const at=row?row.arr:W.end.t;if(at>19*60+30)B(`DARK ${tag} from ${d.from}: long drive ends ${hm(at)}`)}
    if(W.drive>390)B(`LONG ${tag} from ${d.from}: ${hm(W.drive)} driving`);
    if(d.date!=='02-14'&&W.end.t>25*60)B(`VERY LATE ${tag}: ${hm(W.end.t)}`)})}
console.log('combinations',combos(D).length);for(const[k,n]of[...bad].sort())console.log(`${String(n).padStart(3)}x ${k}`);
if(show){const[p,...o]=show.split(',');const f={};o.forEach(x=>{const[a,b]=x.split('=');f[a]=b});for(const d of T.planDays(p,{...f,raw:1})){const W=T.walkDay(d);console.log(`\n${d.date} ${d.title} [${d.oid}] drive ${hm(W.drive)} ${W.km}km`);for(const r of W.rows){if(r.leg)console.log(`      ${r.leg.mode||(r.leg.walk?'walk':'drive')} ${r.leg.min}m (${r.leg.n}+${r.leg.x}) ${r.leg.km}km r${r.leg.r}`);if(r.gap>14)console.log(`      free ${r.gap}`);console.log(`${hm(r.start)}-${hm(r.start+r.it.m)} ${r.it.name||(r.it.p==='@base'?'Rest at base':P(r.id).name)}${r.it.opt?' (opt)':''}`)}if(W.end.leg)console.log(`      back ${W.end.leg.min}m`);console.log(`${hm(W.end.t)} ${d.base||'home'}`)}}
