// Lets the website open and work on saved recordings without a connection (scripts/offline.ts fills
// in the lists). The Android app does not use it: its files are already on the phone.
//
// One release is one cache, filled completely or not at all, so files of two releases never mix.
// With a connection the page always comes from the network, so an update shows at the next opening.
const FILES = ["assets/Admin-CTLWUfoJ.js","assets/Ask-DXEqg3Tk.js","assets/Item-BZbJIqvY.js","assets/Library-UEVF4HRo.js","assets/LinkPhone-CJWwzEmD.js","assets/Page-BAcMmzNx.js","assets/Page-BJbNhL91.js","assets/Page-C6LYgVkE.js","assets/Page-Cj-DG4TM.js","assets/Page-DJk4IF9D.js","assets/Page-DZyQSeWH.js","assets/Page-d7naFrFV.js","assets/RichText-D5bvva2D.js","assets/Select-i19sgazu.js","assets/Settings-BMhLMLl5.js","assets/ToolHeader-sNPhh5Ve.js","assets/admin-B02e70qe.js","assets/browser-FybZsgSO.js","assets/circle-check-CHS9MQi8.js","assets/copy-B3PPFr_5.js","assets/db-CEgOlxLm.js","assets/diag-BhpFFArx.js","assets/dist-BXwiUBrk.js","assets/dist-Cn8J8bcp.js","assets/docx-DybXeI7u.js","assets/ellipsis-vertical-lYg6lnsE.js","assets/engine-CCU3j-bG.js","assets/esm-BGaXKA71.js","assets/esm-BKQaOeKW.js","assets/esm-C-NANfvo.js","assets/esm-DQp638Tx.js","assets/esm-gMpW37-m.js","assets/ffmpeg-DqaCuSW5.js","assets/file-text-D-k0oacu.js","assets/fustat-200-800-arabic-CPSd1NLI.woff2","assets/fustat-200-800-latin-DHTMLXcy.woff2","assets/gemini-DJfxhbdh.js","assets/google-Bxt2Gh11.js","assets/hard-drive-C3mZjPB4.js","assets/html2canvas-Bw0OShmD.js","assets/ibm-plex-sans-arabic-400-arabic-CyU-ddYS.woff2","assets/ibm-plex-sans-arabic-400-latin-Bo5KPYvw.woff2","assets/ibm-plex-sans-arabic-500-arabic-C4MQITzh.woff2","assets/ibm-plex-sans-arabic-500-latin-Cd6jVIg7.woff2","assets/ibm-plex-sans-arabic-600-arabic-0pRdybE_.woff2","assets/ibm-plex-sans-arabic-600-latin-KrqB56Mw.woff2","assets/index-vXlEn1FI.css","assets/index-y9TnFoJf.js","assets/index.es-DBqr0UxH.js","assets/index.esm-BMnDyw2Z.js","assets/index.esm-CkzsajQC.js","assets/index.esm-CoOIk9yx.js","assets/index.esm-D_pJi8p8.js","assets/jspdf.es.min-CdglVYeD.js","assets/kit-B8RRxLWA.js","assets/messages-square-EbeUZInX.js","assets/noto-naskh-arabic-400-700-arabic-DIN-4rtF.woff2","assets/pause-DrjgFDyF.js","assets/pdf-5TUts9IH.js","assets/platform-gBgGn29j.js","assets/preload-helper-DclECHGd.js","assets/purify.es-CXGj_5Mw.js","assets/rolldown-runtime-XKyaHtl9.js","assets/save-BHZvMbxU.js","assets/send-wqzu5G03.js","assets/settings-ByElx7qQ.js","assets/sliders-horizontal-BnPk3otX.js","assets/square-DxdCmk9q.js","assets/stitch-jKrjb1wq.js","assets/store-M_IZbCNQ.js","assets/tags-BencYchK.js","assets/text-la-0TqD3.js","assets/time-C0-wq9hz.js","assets/trash-DbQ1QxkV.js","assets/user-round-opZmlwkE.js","assets/web-BDnHsAWV.js","assets/web-C1ekKivG.js","assets/web-ChQO9NKJ.js","assets/web-DXOugCiW.js","assets/worker-BzJKLsK6.js","assets/ytnative-XQINKFmc.js","boot.js","fonts/plex-arabic.ttf","icon.svg","icons/180.png","icons/192.png","icons/512.png","index.html","licences.txt","manifest.webmanifest"];
const NAME = 'voxa-app-913c3a2f61d6';
const ENTRY = 'assets/index-y9TnFoJf.js';
// big files that rarely change are kept the first time they are used: the audio converter, the Quran text
const LATER = 'voxa-later-0.12.10';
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
  e.waitUntil(caches.keys().then((names) => Promise.all(names.filter((n) => n.startsWith('voxa-') && n !== NAME && n !== LATER).map((n) => caches.delete(n)))));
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

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== root.origin || !url.pathname.startsWith(root.pathname)) return;
  const path = url.pathname.slice(root.pathname.length);
  if (e.request.mode === 'navigate' && (path === '' || path === 'index.html')) return e.respondWith(page(e.request));
  if (/^(ffmpeg|quran)\//.test(path)) return e.respondWith(later(at(path)));
  if (FILES.includes(path)) e.respondWith(kept(NAME, at(path)).then((r) => r ?? fetch(e.request)));
});
