// Service worker minimal: cukup agar Android/Chrome menawarkan "Instal aplikasi".
// Semua data tetap diambil langsung dari Google Apps Script (tidak di-cache).
// Naikkan nomor versi CACHE setiap kali ikon/cangkang diganti agar cache lama terhapus.
const CACHE = "bass-shell-v2";
const SHELL = [
  "./",
  "./index.html",
  "./manifest.webmanifest?v=2",
  "./favicon.ico?v=2",
  "./favicon-64.png?v=2",
  "./icon-192.png?v=2",
  "./icon-512.png?v=2",
  "./icon-maskable-512.png?v=2",
  "./apple-touch-icon.png?v=2"
];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).catch(() => {})); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return;   // hanya cangkang aplikasi
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));       // online dulu, cadangan dari cache
});
