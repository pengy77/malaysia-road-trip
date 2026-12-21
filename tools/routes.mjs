// Fetches real driving routes (OSRM / OpenStreetMap) for every leg any combination can produce, plus a time matrix for edits.
import fs from 'node:fs';import {load,lib,combos,ROOT,BASE} from './lib.mjs';
const w=load(BASE); // other places to eat have their own file, see food-routes.mjs
const old=w.ROUTES||{geo:{},mat:{ids:[],min:[],km:[]}};w.ROUTES={geo:{},mat:{ids:[],min:[],km:[]}};
const D=w.TRIP,T=lib(w),P=id=>D.places[id]||D.bases[id];
const pairs=new Set();for(const[p,f]of combos(D))for(const d of T.planDays(p,{...f,raw:1}))for(const l of T.walkDay(d).legs)if(!l.mode&&!l.walk)pairs.add(l.a+'|'+l.b);
const H='https://router.project-osrm.org',zz=ms=>new Promise(r=>setTimeout(r,ms));
const get=async u=>{for(let k=0;k<5;k++){try{const r=await fetch(u);if(r.ok)return await r.json()}catch{}await zz(1500*(k+1))}throw Error(u)};
const co=id=>`${P(id).lng},${P(id).lat}`,geo={},sig={};
let n=0;for(const k of pairs){const[a,b]=k.split('|'),s=co(a)+';'+co(b);sig[k]=s;if(old.sig?.[k]===s&&old.geo[k]){geo[k]=old.geo[k];continue}
  const j=await get(`${H}/route/v1/driving/${s}?overview=full&geometries=geojson`);let c=j.routes[0].geometry.coordinates;const km=j.routes[0].distance/1000;
  const tol=km>60?.0012:km>15?.0005:.00015;geo[k]=dp(c,tol).map(([x,y])=>[+y.toFixed(4),+x.toFixed(4)]);n++;await zz(250)}
function dp(p,e){if(p.length<3)return p;const keep=new Set([0,p.length-1]),st=[[0,p.length-1]];while(st.length){const[a,b]=st.pop();let m=0,mi;const[ax,ay]=p[a],dx=p[b][0]-ax,dy=p[b][1]-ay,L=dx*dx+dy*dy;for(let i=a+1;i<b;i++){const t=L?Math.max(0,Math.min(1,((p[i][0]-ax)*dx+(p[i][1]-ay)*dy)/L)):0,d=Math.hypot(p[i][0]-ax-t*dx,p[i][1]-ay-t*dy);if(d>m){m=d;mi=i}}if(m>e){keep.add(mi);st.push([a,mi],[mi,b])}}return[...keep].sort((x,y)=>x-y).map(i=>p[i])}
const ids=[...Object.keys(D.places),...Object.keys(D.bases)].filter(i=>P(i).lat),N=ids.length,min=ids.map(()=>[]),km=ids.map(()=>[]),msig=ids.map(co).join(';');
if(old.msig===msig){min.splice(0,N,...old.mat.min);km.splice(0,N,...old.mat.km)}else for(let i=0;i<N;i+=45)for(let j=0;j<N;j+=45){const A=ids.slice(i,i+45),B=ids.slice(j,j+45),same=i===j,c=(same?A:[...A,...B]).map(co).join(';'),s=A.map((_,x)=>x).join(';'),d=B.map((_,x)=>same?x:x+A.length).join(';');
  if(same&&A.length<2){min[i][j]=0;km[i][j]=0;continue}
  const t=await get(`${H}/table/v1/driving/${c}?sources=${s}&destinations=${d}&annotations=duration,distance`);
  t.durations.forEach((r,x)=>r.forEach((v,y)=>{min[i+x][j+y]=v==null?null:Math.round(v/60);km[i+x][j+y]=v==null?null:Math.round(t.distances[x][y]/1000)}));await zz(400)}
fs.writeFileSync(`${ROOT}/data/routes.js`,'window.ROUTES='+JSON.stringify({geo,sig,msig,mat:{ids,min,km}})+';\n');
console.log('pairs',pairs.size,'fetched',n,'places',N,'KB',Math.round(fs.statSync(`${ROOT}/data/routes.js`).size/1024));
