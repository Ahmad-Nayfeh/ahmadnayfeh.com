// Lets the website open and work on saved recordings without a connection (scripts/offline.ts fills
// in the lists). The Android app does not use it: its files are already on the phone.
//
// One release is one cache, filled completely or not at all, so files of two releases never mix.
// With a connection the page always comes from the network, so an update shows at the next opening.
const FILES = ["assets/Admin-91VT1Kkx.js","assets/Ask-BioPiENP.js","assets/Item-CTBjGqbX.js","assets/Library-DOAfqnNc.js","assets/LinkPhone-ClCyZTHW.js","assets/Page-57DPUmL0.js","assets/Page-B1mlJmSX.js","assets/Page-BQxgrMV2.js","assets/Page-Bg0sAr8J.js","assets/Page-BlIFONXE.js","assets/Page-DdAbd6PZ.js","assets/Page-DkPPEIwi.js","assets/RichText-CgylJTVd.js","assets/Select-ChhiV1wv.js","assets/Settings-Yh1fdRdV.js","assets/ToolHeader-R985cfiS.js","assets/admin-BXzHGPGp.js","assets/browser-ClnbUhiD.js","assets/circle-check-gdndt9rJ.js","assets/copy-BhTPOWRk.js","assets/db-CEgOlxLm.js","assets/diag-BdGxqfgT.js","assets/dist-BXwiUBrk.js","assets/dist-VY7vAVwC.js","assets/docx-BA8-qy7R.js","assets/ellipsis-vertical-BUxMvEB2.js","assets/engine-CI7ympff.js","assets/esm-BnTsjp0n.js","assets/esm-WTEn_VDm.js","assets/esm-Yh8-SiyC.js","assets/esm-gMpW37-m.js","assets/esm-m4rHqi7j.js","assets/ffmpeg-DqaCuSW5.js","assets/file-text-ODrNrn11.js","assets/fustat-200-800-arabic-CPSd1NLI.woff2","assets/fustat-200-800-latin-DHTMLXcy.woff2","assets/gemini-DJfxhbdh.js","assets/google-Bs4IDfaL.js","assets/hard-drive-DzlSAP_u.js","assets/html2canvas-Bw0OShmD.js","assets/ibm-plex-sans-arabic-400-arabic-CyU-ddYS.woff2","assets/ibm-plex-sans-arabic-400-latin-Bo5KPYvw.woff2","assets/ibm-plex-sans-arabic-500-arabic-C4MQITzh.woff2","assets/ibm-plex-sans-arabic-500-latin-Cd6jVIg7.woff2","assets/ibm-plex-sans-arabic-600-arabic-0pRdybE_.woff2","assets/ibm-plex-sans-arabic-600-latin-KrqB56Mw.woff2","assets/index-BnQLtbID.js","assets/index-BxA4OExd.css","assets/index.es-DaH8A6y0.js","assets/index.esm-BMnDyw2Z.js","assets/index.esm-CkzsajQC.js","assets/index.esm-CoOIk9yx.js","assets/index.esm-D_pJi8p8.js","assets/jspdf.es.min-C6Nm8tA1.js","assets/kit-DBBnFPWo.js","assets/messages-square-DM4CdHKW.js","assets/noto-naskh-arabic-400-700-arabic-DIN-4rtF.woff2","assets/pause-DNGRZAB8.js","assets/pdf-BdX_yjQa.js","assets/platform-CBV-pyqk.js","assets/preload-helper-DclECHGd.js","assets/purify.es-CXGj_5Mw.js","assets/rolldown-runtime-XKyaHtl9.js","assets/save-8_vVZzcS.js","assets/send-BB9p507J.js","assets/settings-B1H-Abwk.js","assets/sliders-horizontal-CJYUyhNV.js","assets/square-Cd1128af.js","assets/stitch-VcRmxGus.js","assets/store-BKHvpBLu.js","assets/tags-CvI1u1D-.js","assets/text-DiNQQdlo.js","assets/time-D1e9vph2.js","assets/trash-CjNVzoss.js","assets/user-round-CAXqqBdZ.js","assets/web-C-j7m2dt.js","assets/web-C6Pvu80N.js","assets/web-Dz5j_bbZ.js","assets/web-PykOWvrZ.js","assets/worker-BzJKLsK6.js","assets/ytnative-BO5AbQfO.js","boot.js","fonts/plex-arabic.ttf","icon.svg","icons/180.png","icons/192.png","icons/512.png","index.html","licences.txt","manifest.webmanifest"];
const NAME = 'voxa-app-9bfe9e71a922';
const ENTRY = 'assets/index-BnQLtbID.js';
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
