// Fuel service worker: keeps the whole app on the phone for offline use,
// always tries to load the newest app first, and caches map tiles you've viewed.
const V='fuel-v43';
const PRE=['./','./exanim.js','./ckanim.js','./tq.js','./fonts/dm-sans-latin-400-normal.woff2','./fonts/dm-sans-latin-500-normal.woff2','./fonts/dm-sans-latin-700-normal.woff2','./fonts/dm-sans-latin-ext-400-normal.woff2','./fonts/dm-sans-latin-ext-500-normal.woff2','./fonts/dm-sans-latin-ext-700-normal.woff2','./fonts/fraunces-latin-600-normal.woff2','./fonts/fraunces-latin-700-normal.woff2','./fonts/fraunces-latin-ext-600-normal.woff2','./fonts/fraunces-latin-ext-700-normal.woff2','./fonts/ibm-plex-mono-latin-400-normal.woff2','./fonts/ibm-plex-mono-latin-500-normal.woff2','./fonts/ibm-plex-mono-latin-700-normal.woff2','./fonts/ibm-plex-mono-latin-ext-400-normal.woff2','./fonts/ibm-plex-mono-latin-ext-500-normal.woff2','./fonts/ibm-plex-mono-latin-ext-700-normal.woff2','./fonts/quicksand-latin-500-normal.woff2','./fonts/quicksand-latin-700-normal.woff2','./fonts/quicksand-latin-ext-500-normal.woff2','./fonts/quicksand-latin-ext-700-normal.woff2','./fonts/sora-latin-600-normal.woff2','./fonts/sora-latin-700-normal.woff2','./fonts/sora-latin-ext-600-normal.woff2','./fonts/sora-latin-ext-700-normal.woff2','./fonts/space-grotesk-latin-400-normal.woff2','./fonts/space-grotesk-latin-500-normal.woff2','./fonts/space-grotesk-latin-700-normal.woff2','./fonts/space-grotesk-latin-ext-400-normal.woff2','./fonts/space-grotesk-latin-ext-500-normal.woff2','./fonts/space-grotesk-latin-ext-700-normal.woff2','./icons/badge.png','./icons/icon-192.png','./icons/icon-512-maskable.png','./icons/icon-512.png','./icons/sc-food.png','./icons/sc-meds.png','./icons/sc-run.png','./icons/sc-water.png','./index.html','./lib/foods.json','./lib/leaflet/images/layers-2x.png','./lib/leaflet/images/layers.png','./lib/leaflet/images/marker-icon-2x.png','./lib/leaflet/images/marker-icon.png','./lib/leaflet/images/marker-shadow.png','./lib/leaflet/leaflet.css','./lib/leaflet/leaflet.js','./lib/micros.json','./lib/body.json','./lib/recipes.json','./lib/sakura/arch.svg','./lib/sakura/bottom.svg','./lib/sakura/left.svg','./lib/sakura/over.svg','./lib/sakura/side.svg','./lib/sakura/side2.svg','./lib/sakura/top.svg','./lib/tesseract/core/tesseract-core-lstm.wasm.js','./lib/tesseract/core/tesseract-core-relaxedsimd-lstm.wasm.js','./lib/tesseract/core/tesseract-core-simd-lstm.wasm.js','./lib/tesseract/lang/eng.traineddata.gz','./lib/tesseract/lang/lit.traineddata.gz','./lib/tesseract/tesseract.min.js','./lib/tesseract/worker.min.js','./lib/zxing/zxing.min.js','./manifest.webmanifest','./remind.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(PRE.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V&&k!=='fuel-tiles').map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('message',e=>{if(e.data==='version')e.source&&e.source.postMessage({version:V})});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET')return;
  if(u.hostname==='tile.openstreetmap.org'){e.respondWith(tile(e.request));return}
  if(u.origin!==location.origin)return;
  const isPage=e.request.mode==='navigate'||/\/(index\.html)?$/.test(u.pathname)||/\/sw\.js$/.test(u.pathname)||/manifest\.webmanifest$/.test(u.pathname);
  if(isPage){e.respondWith(fresh(e.request));return}
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)));
});
// Newest page from the network when online (gives up after 4 s), cached copy otherwise.
async function fresh(req){
  const c=await caches.open(V),key=req.mode==='navigate'?'./index.html':req.url;
  try{
    const r=await Promise.race([fetch(req,{cache:'no-store'}),new Promise((_,rej)=>setTimeout(()=>rej(new Error('slow')),4000))]);
    if(r&&r.ok){c.put(key,r.clone());return r}
    throw new Error('bad');
  }catch(err){return (await c.match(key,{ignoreSearch:true}))||(await caches.match(req,{ignoreSearch:true}))||Response.error()}
}
const MAX_TILES=5000;let trimming=false;
async function tile(req){
  const c=await caches.open('fuel-tiles');
  const hit=await c.match(req.url);if(hit)return hit;
  try{
    const r=await fetch(req.url,{mode:'cors',credentials:'omit'});
    if(r.ok){await c.put(req.url,r.clone());trim(c)}
    return r;
  }catch(err){return new Response('',{status:504})}
}
async function trim(c){
  if(trimming)return;trimming=true;
  try{const ks=await c.keys();if(ks.length>MAX_TILES)for(const k of ks.slice(0,ks.length-MAX_TILES))await c.delete(k)}finally{trimming=false}
}

// ---------- reminders (water and medication) ----------
importScripts('./remind.js');
const dbOpen=()=>new Promise((res,rej)=>{const r=indexedDB.open('fuel',1);r.onupgradeneeded=()=>r.result.createObjectStore('docs');r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)});
async function dbAll(db){return new Promise((res,rej)=>{const out=new Map(),c=db.transaction('docs').objectStore('docs').openCursor();c.onsuccess=()=>{const x=c.result;if(x){out.set(x.key,x.value);x.continue()}else res(out)};c.onerror=()=>rej(c.error)})}
const dbGet=(db,k)=>new Promise((res,rej)=>{const r=db.transaction('docs').objectStore('docs').get(k);r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)});
const dbPut=(db,k,v)=>new Promise((res,rej)=>{const t=db.transaction('docs','readwrite');t.objectStore('docs').put(v,k);t.oncomplete=res;t.onerror=()=>rej(t.error)});
let checking=null;
async function checkReminders(){
  if(checking)return checking;
  checking=(async()=>{
    if(self.Notification&&Notification.permission!=='granted')return 0;
    const db=await dbOpen();
    try{
      const docs=await dbAll(db),fired=Object.assign({},(docs.get('_fired')||{}).k);
      const list=FuelRemind.due(docs,Date.now(),fired);
      for(const n of list)await self.registration.showNotification(n.title,{body:n.body,tag:n.tag,renotify:true,icon:'icons/icon-192.png',badge:'icons/badge.png',data:n.data,actions:n.actions||[],requireInteraction:!!n.requireInteraction,vibrate:[120,60,120]});
      await dbPut(db,'_fired',{type:'_fired',k:fired});
      return list.length;
    }finally{db.close()}
  })().finally(()=>{checking=null});
  return checking;
}
async function tellPages(msg){(await self.clients.matchAll({type:'window',includeUncontrolled:true})).forEach(c=>c.postMessage(msg))}
self.addEventListener('message',e=>{
  const m=e.data||{};
  if(m.type==='check')e.waitUntil(checkReminders().then(()=>showSummaryIfStale()));
  if(m.type==='test')e.waitUntil(self.registration.showNotification('Fuel reminders are on',{body:'This is what a water reminder will look like.',tag:'test',icon:'icons/icon-192.png',badge:'icons/badge.png',data:{kind:'water'},actions:[{action:'water',title:'+1 glass'}]}));
});
self.addEventListener('periodicsync',e=>{if(e.tag==='fuel-remind')e.waitUntil(checkReminders())});
self.addEventListener('notificationclick',e=>{
  const n=e.notification,d=n.data||{};n.close();
  e.waitUntil((async()=>{
    if(e.action==='water'||e.action==='taken'){
      const db=await dbOpen();
      try{
        const now=Date.now(),day=FuelRemind.ymd(new Date(now));
        if(e.action==='water'){const h=(await dbGet(db,'h_'+day))||{type:'water',date:day,n:0};await dbPut(db,'h_'+day,{...h,type:'water',date:day,n:(h.n||0)+1,last:now})}
        else await dbPut(db,'dose_'+now.toString(36)+Math.random().toString(36).slice(2,6),{type:'dose',med:d.id,at:now,date:day});
      }finally{db.close()}
      await tellPages({type:'reload'});await showSummary();return;
    }
    if(e.action==='food'){const cs=await self.clients.matchAll({type:'window',includeUncontrolled:true});for(const c of cs){if('focus'in c){c.postMessage({type:'goto',kind:'food'});return c.focus()}}return self.clients.openWindow('./index.html?do=food#today')}
    if(d.kind==='summary'){await showSummary()}
    const url=d.kind==='log'?'./index.html?do=food#today':d.kind==='backup'?'./index.html?do=backup#goals':d.kind==='water'||d.kind==='summary'?'./#today':'./#goals/meds';
    const cs=await self.clients.matchAll({type:'window',includeUncontrolled:true});
    for(const c of cs){if('focus'in c){c.postMessage({type:'goto',kind:d.kind});return c.focus()}}
    return self.clients.openWindow(url);
  })());
});

// ---------- pinned "Today" summary notification ----------
const pad2=n=>String(n).padStart(2,'0');
async function buildSummary(db){
  const docs=await dbAll(db),R=FuelRemind.settings(docs);if(!R.sum)return null;
  const now=Date.now(),day=FuelRemind.ymd(new Date(now)),st=docs.get('settings')||{},prev=docs.get('_sum')||{};
  let kcal=0,prot=0;for(const[,d]of docs)if(d&&d.type==='food'&&d.date===day){kcal+=+d.kcal||0;prot+=+d.protein||0}
  const budget=prev.date===day&&prev.budget?prev.budget:(+st.goal||2000),left=Math.round(budget-kcal);
  const n=(docs.get('h_'+day)||{}).n||0,wg=+st.water||8,pg=+st.protein||0;
  let med=null;const end=new Date(now);end.setHours(23,59,59,999);
  for(const[id,m]of docs){if(!m||m.type!=='med'||m.kind==='appt'||m.kind==='blood')continue;const t=FuelRemind.nextDue(id,m,docs,now);if(t!=null&&t<=end.getTime()&&(!med||t<med.at))med={id,name:m.name,at:t}}
  const title=`${Math.abs(left).toLocaleString('en')} kcal ${left<0?'over':'left'} · 💧 ${n}/${wg}`;
  const lines=[`Eaten ${Math.round(kcal).toLocaleString('en')} of ${Math.round(budget).toLocaleString('en')} kcal`+(pg?` · protein ${Math.round(prot)}/${pg} g`:'')];
  if(med){const d=new Date(med.at);lines.push(med.at<=now?`💊 ${med.name}: due now`:`💊 Next: ${med.name} at ${pad2(d.getHours())}:${pad2(d.getMinutes())}`)}else lines.push('💊 No more medication today');
  const actions=[{action:'water',title:'+1 glass'}];
  if(med&&med.at<=now+30*6e4)actions.push({action:'taken',title:'Taken: '+med.name.slice(0,18)});else actions.push({action:'food',title:'Log food'});
  return{title,body:lines.join('\n'),actions,med,day,budget};
}
async function showSummary(){
  const db=await dbOpen();
  try{
    const s=await buildSummary(db);
    if(!s){(await self.registration.getNotifications({tag:'summary'})).forEach(n=>n.close());return}
    await self.registration.showNotification(s.title,{body:s.body,tag:'summary',silent:true,renotify:false,requireInteraction:true,icon:'icons/icon-192.png',badge:'icons/badge.png',actions:s.actions,data:{kind:'summary',id:s.med&&s.med.id}});
    const prev=(await dbGet(db,'_sum'))||{};await dbPut(db,'_sum',{...prev,type:'_sum',date:s.day,budget:s.budget});
  }finally{db.close()}
}
self.addEventListener('message',e=>{const m=e.data||{};
  if(m.type==='summary')e.waitUntil((async()=>{if(m.budget){const db=await dbOpen();try{await dbPut(db,'_sum',{type:'_sum',date:FuelRemind.ymd(new Date()),budget:m.budget})}finally{db.close()}}await showSummary()})());
});
self.addEventListener('periodicsync',e=>{if(e.tag==='fuel-remind')e.waitUntil(showSummary())});

// Refresh the pinned summary when the day changes or a medication becomes due.
async function showSummaryIfStale(){const db=await dbOpen();let need=false;try{const docs=await dbAll(db),R=FuelRemind.settings(docs);if(!R.sum)return;const p=docs.get('_sum')||{},day=FuelRemind.ymd(new Date());const k=day+'|'+Math.floor(Date.now()/(15*6e4));need=p.k!==k;if(need)await dbPut(db,'_sum',{...p,type:'_sum',k})}finally{db.close()}if(need)await showSummary()}
