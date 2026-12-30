// Giữ trang trong máy để mở được khi không có mạng. Chỉ lưu các file của trang, không đụng tới số liệu.
const KHO = 'loi-nhuan-fcc2a2cbc7';
const FILE = ['./', './manifest.webmanifest', './icon-180.png', './icon-192.png', './icon-512.png'];
self.addEventListener('install', (e) => e.waitUntil(caches.open(KHO).then((c) => c.addAll(FILE.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x.startsWith('loi-nhuan-') && x !== KHO).map((x) => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  if (e.request.mode === 'navigate') return e.respondWith(caches.match('./', { cacheName: KHO }).then((r) => r || fetch(e.request)));
  e.respondWith(caches.match(e.request, { cacheName: KHO, ignoreSearch: true }).then((r) => r || fetch(e.request)));
});
