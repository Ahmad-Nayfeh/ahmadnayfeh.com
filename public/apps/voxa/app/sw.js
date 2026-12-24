// Lets the website open and work on saved recordings without a connection (scripts/offline.ts fills
// in the lists). The Android app does not use it: its files are already on the phone.
//
// One release is one cache, filled completely or not at all, so files of two releases never mix.
// With a connection the page always comes from the network, so an update shows at the next opening.
const FILES = ["assets/Admin-BM3zfPLl.js","assets/Ask-D6hm-wRQ.js","assets/Item-B-7ehQtj.js","assets/Library-DRjDaiUX.js","assets/LinkPhone-B1ggM6LA.js","assets/Page-B4-r9fdT.js","assets/Page-BK1pDMsl.js","assets/Page-CC5BvqGj.js","assets/Page-CMd_X7pJ.js","assets/Page-CgKYwmfp.js","assets/Page-DNT1rdLw.js","assets/Page-DoVrPMmW.js","assets/RichText-Cdd4XFl8.js","assets/Select-BCEChCOS.js","assets/Settings-CP3fVOSb.js","assets/ToolHeader-DKNOmH9m.js","assets/admin-DUxEYlgI.js","assets/browser-ClnbUhiD.js","assets/circle-check-DitLSdR-.js","assets/copy-Bu-rQCz9.js","assets/db-CEgOlxLm.js","assets/diag-CkwdaPv8.js","assets/dist-BXwiUBrk.js","assets/dist-VY7vAVwC.js","assets/docx-rzrXwins.js","assets/ellipsis-vertical-B7Jm4YrW.js","assets/engine-DLv-NJpU.js","assets/esm-BnTsjp0n.js","assets/esm-WTEn_VDm.js","assets/esm-Yh8-SiyC.js","assets/esm-gMpW37-m.js","assets/esm-m4rHqi7j.js","assets/ffmpeg-DqaCuSW5.js","assets/file-text-DKlWtLTv.js","assets/folder-open-CVZeMmYg.js","assets/fustat-200-800-arabic-CPSd1NLI.woff2","assets/fustat-200-800-latin-DHTMLXcy.woff2","assets/gemini-DJfxhbdh.js","assets/google-BZknXJoL.js","assets/hard-drive-3oBa0dxx.js","assets/html2canvas-Bw0OShmD.js","assets/ibm-plex-sans-arabic-400-arabic-CyU-ddYS.woff2","assets/ibm-plex-sans-arabic-400-latin-Bo5KPYvw.woff2","assets/ibm-plex-sans-arabic-500-arabic-C4MQITzh.woff2","assets/ibm-plex-sans-arabic-500-latin-Cd6jVIg7.woff2","assets/ibm-plex-sans-arabic-600-arabic-0pRdybE_.woff2","assets/ibm-plex-sans-arabic-600-latin-KrqB56Mw.woff2","assets/index-BMu5oY-3.js","assets/index-CDn8x_dI.css","assets/index.es-DaH8A6y0.js","assets/index.esm-BMnDyw2Z.js","assets/index.esm-CkzsajQC.js","assets/index.esm-CoOIk9yx.js","assets/index.esm-D_pJi8p8.js","assets/jspdf.es.min-C6Nm8tA1.js","assets/kit-CBdvTqnz.js","assets/messages-square-DH_fG2AB.js","assets/noto-naskh-arabic-400-700-arabic-DIN-4rtF.woff2","assets/pause-CwQ2vGSm.js","assets/pdf-BTkW0H0K.js","assets/platform-Cox-Qwuo.js","assets/preload-helper-DclECHGd.js","assets/purify.es-CXGj_5Mw.js","assets/rolldown-runtime-XKyaHtl9.js","assets/save-Dhjll5wt.js","assets/send-R3fLPhh2.js","assets/settings-B1H-Abwk.js","assets/sliders-horizontal-BaqPK-nb.js","assets/square-CP0VnDIZ.js","assets/stitch-BHbtuTJK.js","assets/store-CKMynMv6.js","assets/tags-DaCfQj8B.js","assets/text-C9Ri-xkB.js","assets/time-CQaEhq-v.js","assets/trash-CAZN0F3e.js","assets/user-round-Be0RvVCe.js","assets/web-C-j7m2dt.js","assets/web-C6Pvu80N.js","assets/web-Dz5j_bbZ.js","assets/web-PykOWvrZ.js","assets/worker-BzJKLsK6.js","assets/ytnative-B2qTouUh.js","boot.js","fonts/plex-arabic.ttf","icon.svg","icons/180.png","icons/192.png","icons/512.png","index.html","licences.txt","manifest.webmanifest"];
const NAME = 'voxa-app-0a0c1fb15304';
const ENTRY = 'assets/index-BMu5oY-3.js';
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
