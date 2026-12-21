// Fetches the drives to and from every other place to eat (food.js), whatever is picked for the stops around it. Run after routes.mjs.
import fs from 'node:fs';import {load,lib,combos,ROOT} from './lib.mjs';
const w=load(),D=w.TRIP,T=lib(w),R=w.ROUTES,P=id=>D.places[id]||D.bases[id],co=id=>`${P(id).lng},${P(id).lat}`;
const file=`${ROOT}/data/foodroutes.js`,old=w.FOODROUTES||{pair:{},geo:{},sig:{}},want=new Set();
for(const[p,f]of combos(D))for(const d of T.planDays(p,f)){let from=[d.from];const add=to=>{for(const a of from)for(const b of to)if(a!==b&&!(R.mat.ids.includes(a)&&R.mat.ids.includes(b))){const l=T.route(a,b,d.date);if(l&&!l.walk&&!l.mode)want.add(a+'|'+b)}};
  for(const i of d.items){const id=i.p==='@base'?d.base:i.p;if(id==='rest')continue;const to=[id,...T.others(d,i.p)];add(to);from=to}
  add([d.base||'sg'])}
const zz=ms=>new Promise(r=>setTimeout(r,ms)),get=async u=>{for(let k=0;k<5;k++){try{const r=await fetch(u);if(r.ok)return await r.json()}catch{}await zz(1500*(k+1))}throw Error(u)};
function dp(p,e){if(p.length<3)return p;const keep=new Set([0,p.length-1]),st=[[0,p.length-1]];while(st.length){const[a,b]=st.pop();let m=0,mi;const[ax,ay]=p[a],dx=p[b][0]-ax,dy=p[b][1]-ay,L=dx*dx+dy*dy;for(let i=a+1;i<b;i++){const t=L?Math.max(0,Math.min(1,((p[i][0]-ax)*dx+(p[i][1]-ay)*dy)/L)):0,d=Math.hypot(p[i][0]-ax-t*dx,p[i][1]-ay-t*dy);if(d>m){m=d;mi=i}}if(m>e){keep.add(mi);st.push([a,mi],[mi,b])}}return[...keep].sort((x,y)=>x-y).map(i=>p[i])}
const pair={},geo={},sig={};let n=0;
const save=()=>{fs.writeFileSync(file,`window.FOODROUTES=${JSON.stringify({pair,geo,sig})};\nif(window.ROUTES){window.ROUTES.pair=window.FOODROUTES.pair;Object.assign(window.ROUTES.geo,window.FOODROUTES.geo)}\n`)};
for(const k of want){const[a,b]=k.split('|'),s=co(a)+';'+co(b);sig[k]=s;if(old.sig[k]===s){pair[k]=old.pair[k];geo[k]=old.geo[k];continue}
  const j=(await get(`https://router.project-osrm.org/route/v1/driving/${s}?overview=full&geometries=geojson`)).routes[0],km=j.distance/1000;
  pair[k]=[Math.round(j.duration/60),Math.round(km)];geo[k]=dp(j.geometry.coordinates,km>60?.004:km>15?.0015:.0004).map(([x,y])=>[+y.toFixed(4),+x.toFixed(4)]);n++;await zz(150)}
save();console.log('drives',want.size,'fetched',n,'KB',Math.round(fs.statSync(file).size/1024));
