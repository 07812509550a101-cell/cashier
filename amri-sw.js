// كاشير العامري — يخلي التطبيق يفتح بدون انترنت، ويجيب آخر نسخة لما يكون اكو نت
const CACHE='amri-v3';
const FILES=['amri.html','amri-manifest.json','amri-192.png','amri-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>Promise.all(FILES.map(f=>fetch(f,{cache:'reload'}).then(r=>r.ok&&c.put(f,r)).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const req=e.request;if(req.method!=='GET')return;const url=new URL(req.url);if(url.origin!==location.origin)return;
  const isPage=req.mode==='navigate'||url.pathname.endsWith('.html');
  if(isPage){ // النت أولاً: أي تحديث يطلع فوراً، وبدون نت يفتح النسخة المحفوظة
    e.respondWith(fetch(req,{cache:'no-cache'}).then(r=>{if(r.ok&&url.pathname.endsWith('/amri.html')){const cp=r.clone();caches.open(CACHE).then(c=>c.put('amri.html',cp))}return r}).catch(()=>caches.match(req,{ignoreSearch:true}).then(h=>h||caches.match('amri.html'))));return}
  e.respondWith(caches.match(req,{ignoreSearch:true}).then(hit=>hit||fetch(req).then(r=>{if(r.ok){const cp=r.clone();caches.open(CACHE).then(c=>c.put(req,cp))}return r})));});
