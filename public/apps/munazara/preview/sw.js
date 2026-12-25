// Service worker generated at build time (vite.config.ts injects the asset list).
const VERSION = 'my2faecs';
const ASSETS = ["./","./assets/index-BBVFPbEA.js","./assets/Account-C-sb0t8A.js","./assets/Admin-BtMAb488.js","./assets/Pages-CUO4tzs1.js","./assets/Replay-DyF0_uXT.js","./assets/Report-BFC5Tjf6.js","./assets/Settings-DR7S-NeK.js","./assets/Spot-9Sj41cdf.js","./assets/en-DMyUsxz4.js","./assets/parts-CWz-BKz6.js","./assets/resultCard-BqeFCZrY.js","./assets/index-cE1bhL3b.css","./licences.txt","./index.html","./manifest.webmanifest","./icon.svg","./icon-192.png","./icon-512.png","./frame-guard.js","./theme-init.js","./fonts/fustat-200-800-arabic.woff2","./fonts/fustat-200-800-latin.woff2","./fonts/ibm-plex-sans-arabic-400-arabic.woff2","./fonts/ibm-plex-sans-arabic-400-latin.woff2","./fonts/ibm-plex-sans-arabic-600-arabic.woff2","./fonts/ibm-plex-sans-arabic-600-latin.woff2"];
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
    // (or when the network takes too long, or the server fails)
    e.respondWith(new Promise((done) => {
      const kept = () => caches.match('./index.html');
      const late = setTimeout(() => kept().then((r) => { if (r) done(r); }), 4000);
      fetch(req).then(async (r) => done(r.status >= 500 ? (await kept()) || r : r), async () => done((await kept()) || Response.error())).finally(() => clearTimeout(late));
    }));
    return;
  }
  // ignoreVary: every file is one fixed version, and some hosts send `Vary: Origin`, which would miss the stored copy
  e.respondWith(caches.match(req, { ignoreSearch: true, ignoreVary: true }).then((hit) => hit || fetch(req)));
});
// Web Push: show the server's message; a tap opens (or focuses) the debate.
self.addEventListener('push', (e) => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch { d = { body: e.data ? e.data.text() : '' }; }
  const h = new Date().getHours(); // at night (this phone's own clock) the message arrives without a sound
  e.waitUntil(self.registration.showNotification(d.title || 'مناظرة', {
    body: d.body || '', tag: d.tag, renotify: !!d.tag, dir: d.lang === 'en' ? 'ltr' : 'rtl', lang: d.lang || 'ar', silent: h >= 22 || h < 7,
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
