/* sw.js — aset aplikasi disimpan di HP supaya terbuka instan. Data dari server TIDAK PERNAH disimpan di sini.
   Naikkan VERSI (sama dengan ?v= di index.html) setiap kali frontend diperbarui. */
const VERSI = '1.0.0', NAMA = 'gugus073-' + VERSI, q = '?v=' + VERSI;
const INTI = ['./', 'index.html', 'manifest.json', 'css/app.css' + q, 'aset/jakarta.woff2', 'aset/masuk.webp', 'aset/ikon-192.png'].concat(
  ['config', 'ikon', 'inti', 'ui', 'hal/ringkasan', 'hal/kegiatan', 'hal/administrasi', 'hal/konten', 'hal/data', 'hal/tambahan', 'hal/studio', 'app'].map((n) => 'js/' + n + '.js' + q));
self.addEventListener('install', (e) => e.waitUntil(caches.open(NAMA).then((c) => c.addAll(INTI.map((u) => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((n) => n.startsWith('gugus073-') && n !== NAMA).map((n) => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;               // API Google tidak disentuh
  if (e.request.mode === 'navigate') { e.respondWith(fetch(e.request).then((r) => { if (r.ok) { const s = r.clone(); caches.open(NAMA).then((c) => c.put('index.html', s)); } return r; }).catch(() => caches.match('index.html'))); return; }
  if (/js\/config\.js/.test(u.pathname)) { e.respondWith(fetch(e.request).then((r) => { const s = r.clone(); caches.open(NAMA).then((c) => c.put(e.request, s)); return r; }).catch(() => caches.match(e.request))); return; }
  e.respondWith(caches.match(e.request).then((a) => a || fetch(e.request).then((r) => { if (r.ok) { const s = r.clone(); caches.open(NAMA).then((c) => c.put(e.request, s)); } return r; })));
});
