/* UTEXA dashboard service worker — network first so new deploys always win, cache only as offline fallback */
const C='utexa-dash-v1';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET'||new URL(r.url).origin!==self.location.origin)return;
  e.respondWith(fetch(r,{cache:'no-store'}).then(res=>{const c=res.clone();caches.open(C).then(x=>x.put(r,c)).catch(()=>{});return res})
    .catch(()=>caches.match(r).then(m=>m||caches.match('./')||caches.match('./index.html'))));
});
