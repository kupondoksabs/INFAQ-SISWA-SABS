const C='sabs-infaq-v1';
const F=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-180.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('sabs-infaq-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim()));});
// Jaringan dulu, cache hanya cadangan. Permintaan ke Google tidak disentuh.
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  e.respondWith(fetch(r).then(s=>{if(s.ok){const k=s.clone();caches.open(C).then(c=>c.put(r,k));}return s;}).catch(()=>caches.match(r)));
});
