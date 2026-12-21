// Loads the site's data files in Node, so the tools use exactly what the page uses.
import fs from 'node:fs';import vm from 'node:vm';import path from 'node:path';import {fileURLToPath} from 'node:url';
export const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../site');
export const BASE=['places','hotels','plan','info','photos','gphotos','routes'];
export function load(files=[...BASE,'food','foodroutes']){
  const w={};const ctx=vm.createContext({window:w,console});
  for(const f of files){const p=`${ROOT}/data/${f}.js`;if(fs.existsSync(p))vm.runInContext(fs.readFileSync(p,'utf8'),ctx)}
  return JSON.parse(JSON.stringify(w));
}
export function lib(w){ // pull the pure model out of app.js
  const src=fs.readFileSync(`${ROOT}/app.js`,'utf8');
  const a=src.indexOf('/* ---------- plan model'),b=src.indexOf('const worst=');
  const helpers=`const clone=o=>JSON.parse(JSON.stringify(o));const mins=s=>{const[a,b]=String(s||'0:0').split(':');return a*60+ +b};const S={opts:{}};const D=window.TRIP,R=window.ROUTES||{geo:{},mat:{ids:[],min:[],km:[]}};`;
  w.TRIP.photos??={};
  const ctx=vm.createContext({window:w,console});vm.runInContext(helpers+src.slice(a,b),ctx);return w.TRIPLIB;
}
export function combos(D){ // every plan x every choice of alternatives
  const out=[];for(const p of Object.keys(D.plans)){let c=[{}];for(const s of D.plans[p].stages)c=c.flatMap(x=>D.stages[s].opts.map(o=>({...x,[s]:o})));
  const ok=f=>{const g=[...new Set(Object.values(f).map(o=>D.options[o].group).filter(Boolean))];return g.length<2&&(!g.length||D.plans[p].stages.every(s=>!D.stages[s].opts.some(o=>D.options[o].group===g[0])||D.options[f[s]].group===g[0]))};
  out.push(...c.filter(ok).map(f=>[p,f]))}return out}
export const hm=m=>{m=Math.round(m/5)*5;return String(Math.floor(m/60)%24).padStart(2,'0')+':'+String(m%60).padStart(2,'0')};
