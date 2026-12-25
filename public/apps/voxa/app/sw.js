// Lets the website open and work on saved recordings without a connection (scripts/offline.ts fills
// in the lists). The Android app does not use it: its files are already on the phone.
//
// One release is one cache, filled completely or not at all, so files of two releases never mix.
// With a connection the page always comes from the network, so an update shows at the next opening.
const FILES = ["assets/Admin-DHayxCnA.js","assets/Ask-FSYBtB-3.js","assets/CopyShare-CwdCWliR.js","assets/Item-DF3OmLQ7.js","assets/Library-BxVdNTxD.js","assets/LinkPhone-S18FK4yQ.js","assets/LoadText-CoSd4OqU.js","assets/Page-B4Zfrl1g.js","assets/Page-BVw3zGu5.js","assets/Page-CsLmLAZ-.js","assets/Page-D-ImjACk.js","assets/Page-DxZvAqDD.js","assets/Page-KrgwptK7.js","assets/Page-rOsStvEd.js","assets/RichText-BOKzrM2h.js","assets/Select-BnYOQ9m7.js","assets/Settings-CMRTOfyi.js","assets/ToolHeader-BpFc_BB1.js","assets/admin-E7YQkJh8.js","assets/ask-key-CnQidLPR.js","assets/browser-ClnbUhiD.js","assets/clipboard-paste-DEylpKhq.js","assets/diag-Cd91mb7h.js","assets/dist-BXwiUBrk.js","assets/dist-VY7vAVwC.js","assets/docx-CXKvXNQh.js","assets/edit-C4qaisEC.js","assets/engine-yHvYteDx.js","assets/esm-BnTsjp0n.js","assets/esm-WTEn_VDm.js","assets/esm-Yh8-SiyC.js","assets/esm-gMpW37-m.js","assets/esm-m4rHqi7j.js","assets/ffmpeg-Csh-xnYh.js","assets/file-text-BkrGICcs.js","assets/folder-open-DMVvzuAa.js","assets/fustat-200-800-arabic-CPSd1NLI.woff2","assets/fustat-200-800-latin-DHTMLXcy.woff2","assets/gemini-5BxRyGOw.js","assets/google-Dz8Tb2Q9.js","assets/html2canvas-Bw0OShmD.js","assets/ibm-plex-sans-arabic-400-arabic-CyU-ddYS.woff2","assets/ibm-plex-sans-arabic-400-latin-Bo5KPYvw.woff2","assets/ibm-plex-sans-arabic-500-arabic-C4MQITzh.woff2","assets/ibm-plex-sans-arabic-500-latin-Cd6jVIg7.woff2","assets/ibm-plex-sans-arabic-600-arabic-0pRdybE_.woff2","assets/ibm-plex-sans-arabic-600-latin-KrqB56Mw.woff2","assets/index-B1Q20zuq.css","assets/index-lzYl25_5.js","assets/index.es-DaH8A6y0.js","assets/index.esm-BMnDyw2Z.js","assets/index.esm-CkzsajQC.js","assets/index.esm-CoOIk9yx.js","assets/index.esm-D_pJi8p8.js","assets/jspdf.es.min-C6Nm8tA1.js","assets/kit-C68ye68s.js","assets/messages-square-Da2OPERS.js","assets/noto-naskh-arabic-400-700-arabic-DIN-4rtF.woff2","assets/offer-DaiQdIIU.js","assets/own-file-DVXjC8Qc.js","assets/pause-Chd1ePvs.js","assets/pdf-Bb6ZSVfb.js","assets/preload-helper-DclECHGd.js","assets/purify.es-CXGj_5Mw.js","assets/rolldown-runtime-XKyaHtl9.js","assets/rows-pCN7bRMO.js","assets/save-BQg4R13W.js","assets/search--HBsOXX-.js","assets/search-2dUVYNg_.js","assets/send-BtS8vpUK.js","assets/settings-CyxfJF9o.js","assets/square-BXPx0Zf7.js","assets/stitch-BfUvfum0.js","assets/store-CjiYzoov.js","assets/tags-BZea3iuv.js","assets/textfile-DJJ5bjdE.js","assets/time-CFi-rAWN.js","assets/web-C-j7m2dt.js","assets/web-C6Pvu80N.js","assets/web-Dz5j_bbZ.js","assets/web-PykOWvrZ.js","assets/worker-BzJKLsK6.js","assets/ytnative-CK5dilgk.js","boot.js","fonts/plex-arabic.ttf","icon.svg","icons/180.png","icons/192.png","icons/512.png","index.html","licences.txt","manifest.webmanifest"];
const NAME = 'voxa-app-19204bba5cc2';
const ENTRY = 'assets/index-lzYl25_5.js';
// big files that rarely change are kept the first time they are used: the audio converter, the Quran text
const LATER = 'voxa-later-0.12.10';
// what another app shared to the installed website, until the page takes it (src/lib/webshare.ts)
const SHARED = 'voxa-shared';
const root = new URL('./', self.location.href);
const at = (path) => new URL(path, root).href;

self.addEventListener('install', (e) => {
  e.waitUntil(
    (async () => {
      const cache = await caches.open(NAME);
      try {
        await Promise.all(
          FILES.map(async (path) => {
            // a file with a fingerprint in its name is the same in every release: no second download
            const old = path.startsWith('assets/') ? await caches.match(at(path)) : undefined;
            const res = old ?? (await fetch(at(path), { cache: path.startsWith('assets/') ? 'default' : 'no-cache' }));
            if (!res.ok) throw new Error(`${path}: ${res.status}`);
            // while a release is spreading, the page can still be the one before
            if (path === 'index.html' && !(await res.clone().text()).includes(ENTRY)) throw new Error('page of another release');
            await cache.put(at(path), res);
          }),
        );
      } catch (err) {
        await caches.delete(NAME);
        throw err; // the browser tries again later; the release before stays in use
      }
    })(),
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((names) => Promise.all(names.filter((n) => n.startsWith('voxa-') && n !== NAME && n !== LATER && n !== SHARED).map((n) => caches.delete(n)))));
});

const kept = async (name, url) => (await caches.open(name)).match(url);

async function page(request) {
  const network = fetch(request);
  network.catch(() => undefined);
  try {
    // a connection that is there but answers nothing must not leave an empty screen
    const res = await Promise.race([network, new Promise((_, no) => setTimeout(() => no(new Error('slow')), 4000))]);
    if (res.ok || res.type === 'opaqueredirect') return res;
  } catch {
    /* below */
  }
  return (await kept(NAME, at('index.html'))) ?? network;
}

async function later(url) {
  const cache = await caches.open(LATER);
  const have = await cache.match(url);
  if (have) return have;
  const res = await fetch(url);
  if (res.ok) await cache.put(url, res.clone()).catch(() => undefined); // no room: use it all the same
  return res;
}

async function receive(request) {
  try {
    const form = await request.formData();
    const cache = await caches.open(SHARED);
    const id = Date.now();
    const files = form.getAll('files').filter((f) => typeof f !== 'string' && f.size);
    for (const [n, f] of files.entries()) {
      await cache.put(at(`shared/${id}-${n}`), new Response(f, { headers: { 'content-type': f.type || 'application/octet-stream', 'x-name': encodeURIComponent(f.name) } }));
    }
    const text = ['url', 'text', 'title'].map((k) => form.get(k)).filter((v) => typeof v === 'string' && v).join('\n');
    if (text) await cache.put(at(`shared/${id}-text`), new Response(text, { headers: { 'x-text': '1' } }));
  } catch {
    // no room, or nothing readable: the app opens all the same, and says so
    return Response.redirect(at('#/?share=failed'), 303);
  }
  return Response.redirect(at('#/'), 303);
}

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method === 'POST' && url.href === at('share')) return e.respondWith(receive(e.request));
  if (e.request.method !== 'GET' || url.origin !== root.origin || !url.pathname.startsWith(root.pathname)) return;
  const path = url.pathname.slice(root.pathname.length);
  if (e.request.mode === 'navigate' && (path === '' || path === 'index.html')) return e.respondWith(page(e.request));
  if (/^(ffmpeg|quran)\//.test(path)) return e.respondWith(later(at(path)));
  if (FILES.includes(path)) e.respondWith(kept(NAME, at(path)).then((r) => r ?? fetch(e.request)));
});
