'use strict';

// Naikkan VERSION setiap kali daftar PRECACHE atau logika di bawah berubah.
const VERSION = 'sabs-infaq-v2';
const PREFIX = 'sabs-infaq-';
const PRECACHE = [
  './',
  'index.html',
  'manifest.webmanifest',
  'icons/icon-180.png',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon-maskable-512.png'
];
// Halaman diagnostik: selalu ambil dari jaringan agar hasilnya akurat.
const LEWATI = ['/cek.html'];

self.addEventListener('install', (e) => {
  // allSettled: satu berkas yang gagal diunduh tidak lagi menggagalkan seluruh instalasi.
  e.waitUntil(
    caches.open(VERSION).then((c) => Promise.allSettled(PRECACHE.map((u) => c.add(u))))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((k) => k.startsWith(PREFIX) && k !== VERSION).map((k) => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

// Stale-while-revalidate untuk berkas same-origin: tampil instan dari cache,
// cache diperbarui di latar belakang. Permintaan ke Google tidak disentuh.
self.addEventListener('fetch', (e) => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (u.origin !== self.location.origin) return;
  if (LEWATI.some((p) => u.pathname.endsWith(p))) return;
  e.respondWith(tangani(r, e));
});

async function tangani(r, e) {
  const cache = await caches.open(VERSION);
  const hit = await cache.match(r, { ignoreSearch: true });

  const jaringan = fetch(r)
    .then((res) => {
      // Hanya simpan respons penuh (200); 206 parsial membuat cache.put melempar error.
      if (res.status === 200 && res.type === 'basic') {
        return cache.put(r, res.clone()).catch(() => {}).then(() => res);
      }
      return res;
    })
    .catch(() => null);

  if (hit) {
    e.waitUntil(jaringan); // biarkan pembaruan cache selesai walau respons sudah dikirim
    return hit;
  }
  const res = await jaringan;
  if (res) return res;
  if (r.mode === 'navigate') {
    const shell = await cache.match('index.html');
    if (shell) return shell;
  }
  return Response.error();
}
