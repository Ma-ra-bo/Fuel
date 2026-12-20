// Fuel service worker: keeps the whole app on the phone for offline use,
// always tries to load the newest app first, and caches map tiles you've viewed.
const V='fuel-v19';
const PRE=[
"./",
"./fonts/dm-sans-latin-400-normal.woff2",
"./fonts/dm-sans-latin-500-normal.woff2",
"./fonts/dm-sans-latin-700-normal.woff2",
"./fonts/dm-sans-latin-ext-400-normal.woff2",
"./fonts/dm-sans-latin-ext-500-normal.woff2",
"./fonts/dm-sans-latin-ext-700-normal.woff2",
"./fonts/fraunces-latin-600-normal.woff2",
"./fonts/fraunces-latin-700-normal.woff2",
"./fonts/fraunces-latin-ext-600-normal.woff2",
"./fonts/fraunces-latin-ext-700-normal.woff2",
"./fonts/ibm-plex-mono-latin-400-normal.woff2",
"./fonts/ibm-plex-mono-latin-500-normal.woff2",
"./fonts/ibm-plex-mono-latin-700-normal.woff2",
"./fonts/ibm-plex-mono-latin-ext-400-normal.woff2",
"./fonts/ibm-plex-mono-latin-ext-500-normal.woff2",
"./fonts/ibm-plex-mono-latin-ext-700-normal.woff2",
"./fonts/quicksand-latin-500-normal.woff2",
"./fonts/quicksand-latin-700-normal.woff2",
"./fonts/quicksand-latin-ext-500-normal.woff2",
"./fonts/quicksand-latin-ext-700-normal.woff2",
"./fonts/sora-latin-600-normal.woff2",
"./fonts/sora-latin-700-normal.woff2",
"./fonts/sora-latin-ext-600-normal.woff2",
"./fonts/sora-latin-ext-700-normal.woff2",
"./fonts/space-grotesk-latin-400-normal.woff2",
"./fonts/space-grotesk-latin-500-normal.woff2",
"./fonts/space-grotesk-latin-700-normal.woff2",
"./fonts/space-grotesk-latin-ext-400-normal.woff2",
"./fonts/space-grotesk-latin-ext-500-normal.woff2",
"./fonts/space-grotesk-latin-ext-700-normal.woff2",
"./icons/icon-192.png",
"./icons/icon-512-maskable.png",
"./icons/icon-512.png",
"./index.html",
"./lib/foods.json",
"./lib/leaflet/images/layers-2x.png",
"./lib/leaflet/images/layers.png",
"./lib/leaflet/images/marker-icon-2x.png",
"./lib/leaflet/images/marker-icon.png",
"./lib/leaflet/images/marker-shadow.png",
"./lib/leaflet/leaflet.css",
"./lib/leaflet/leaflet.js",
"./lib/sakura/arch.svg",
"./lib/sakura/bottom.svg",
"./lib/sakura/left.svg",
"./lib/sakura/over.svg",
"./lib/sakura/side.svg",
"./lib/sakura/side2.svg",
"./lib/sakura/top.svg",
"./lib/tesseract/core/tesseract-core-lstm.wasm.js",
"./lib/tesseract/core/tesseract-core-relaxedsimd-lstm.wasm.js",
"./lib/tesseract/core/tesseract-core-simd-lstm.wasm.js",
"./lib/tesseract/lang/eng.traineddata.gz",
"./lib/tesseract/lang/lit.traineddata.gz",
"./lib/tesseract/tesseract.min.js",
"./lib/tesseract/worker.min.js",
"./lib/zxing/zxing.min.js",
"./manifest.webmanifest"
];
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
