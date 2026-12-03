// Keeps a copy of the page so it still opens without internet. Network first, so updates arrive when online.
const C = 'dema-stp-v2';
const FILES = ['./', 'index.html', 'style.css', 'app.js', 'help.js', 'rules.js', 'data.js', 'config.js',
  'https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js',
  'https://cdn.jsdelivr.net/npm/dejavu-fonts-ttf@2.37.3/ttf/DejaVuSans.ttf', 'https://cdn.jsdelivr.net/npm/dejavu-fonts-ttf@2.37.3/ttf/DejaVuSans-Bold.ttf'];
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => Promise.allSettled(FILES.map(f => c.add(f))))); self.skipWaiting(); });
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  const mine = u.origin === location.origin || u.href.startsWith('https://cdnjs.cloudflare.com/ajax/libs/xlsx/') || u.href.startsWith('https://cdn.jsdelivr.net/npm/dejavu-fonts-ttf@');
  if (!mine) return;   // never cache the Google Sheet answers
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const cp = r.clone(); caches.open(C).then(c => c.put(e.request, cp)); } return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true })));
});
