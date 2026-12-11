/* Service worker SIRSA: cache cangkang aplikasi, selalu coba jaringan dulu agar pembaruan langsung terbaca.
   Panggilan API (lintas-origin, POST) tidak pernah di-cache. Naikkan VERSI bila ingin memaksa bersihkan cache. */
const VERSI = "sirsa-v5";
const SHELL = ["./", "./index.html", "./manifest.webmanifest", "./config.js", "./api-shim.js",
  "./icons/icon-192.png", "./icons/icon-512.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSI).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k !== VERSI).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== "GET" || u.origin !== self.location.origin) return;
  e.respondWith(
    fetch(r).then(res => {
      if (res && res.ok) { const cp = res.clone(); caches.open(VERSI).then(c => c.put(r, cp)); }
      return res;
    }).catch(() => caches.match(r).then(h => h || (r.mode === "navigate" ? caches.match("./index.html") : undefined)))
  );
});
