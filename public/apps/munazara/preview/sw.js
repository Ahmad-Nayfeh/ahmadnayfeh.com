// Service worker generated at build time (vite.config.ts injects the asset list).
const VERSION = 'my0keg62';
const ASSETS = ["./","./assets/index-D3by37uT.js","./assets/index-K72nyitG.css","./index.html","./manifest.webmanifest","./icon.svg","./icon-192.png","./icon-512.png","./frame-guard.js","./theme-init.js","./fonts/fustat-200-800-arabic.woff2","./fonts/fustat-200-800-latin.woff2","./fonts/ibm-plex-sans-arabic-400-arabic.woff2","./fonts/ibm-plex-sans-arabic-400-latin.woff2","./fonts/ibm-plex-sans-arabic-600-arabic.woff2","./fonts/ibm-plex-sans-arabic-600-latin.woff2"];
const CACHE = `munazara-${VERSION}`;
// 'reload' skips the browser's own cache: an old page stored next to new files would not open offline
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS.map((a) => new Request(a, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('munazara-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  const isPage = req.mode === 'navigate';
  if (isPage) {
    // pages: network first (updates show at once), cached copy when offline
    e.respondWith(fetch(req).catch(() => caches.match('./index.html')));
    return;
  }
  // ignoreVary: every file is one fixed version, and some hosts send `Vary: Origin`, which would miss the stored copy
  e.respondWith(caches.match(req, { ignoreSearch: true, ignoreVary: true }).then((hit) => hit || fetch(req)));
});
// Web Push: show the server's message; a tap opens (or focuses) the debate.
self.addEventListener('push', (e) => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch { d = { body: e.data ? e.data.text() : '' }; }
  e.waitUntil(self.registration.showNotification(d.title || 'مناظرة', {
    body: d.body || '', tag: d.tag, renotify: !!d.tag, dir: 'rtl', lang: 'ar',
    icon: './icon-192.png', badge: './icon-192.png', data: { url: d.url || '#/' },
  }));
});
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const target = new URL('./' + (e.notification.data?.url || '#/'), self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((ws) => {
    const w = ws.find((c) => c.url.startsWith(self.registration.scope));
    if (w && w.navigate) return w.focus().then(() => w.navigate(target)).catch(() => self.clients.openWindow(target));
    return self.clients.openWindow(target);
  }));
});
