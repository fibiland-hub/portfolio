const CACHE='atlas-portfolio-v17';
const ROOT=new URL('./',self.location.href);
const FILES=['index.html','atlas.css','atlas.js','workspace.css','workspace.js','manifest.webmanifest','favicon.svg','icon-192.png','icon-512.png','apple-touch-icon.png'].map(x=>new URL(x,ROOT).href);
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(url=>new Request(url,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('atlas-portfolio-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==ROOT.origin||!u.pathname.startsWith(ROOT.pathname))return;
if(e.request.mode==='navigate'&&(u.pathname===ROOT.pathname||u.pathname===new URL('index.html',ROOT).pathname)){e.respondWith(fetch(e.request,{cache:'no-cache'}).then(async r=>{if(r.ok){const c=await caches.open(CACHE);await c.put(FILES[0],r.clone())}return r}).catch(()=>caches.match(FILES[0])));return}
if(FILES.includes(u.href))e.respondWith(fetch(e.request).then(async r=>{if(r.ok){const c=await caches.open(CACHE);await c.put(e.request,r.clone())}return r}).catch(()=>caches.match(e.request)))});
