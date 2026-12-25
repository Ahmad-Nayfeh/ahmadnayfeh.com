// The app's own file did not arrive (a weak network, or the minutes around an update): say so and offer another try, instead of an empty page.
// Small and apart from the app, because it is what runs when the app cannot.
addEventListener('error', function (e) {
  var s = e.target;
  if (!s || s.tagName !== 'SCRIPT' || s.src.indexOf('/assets/') < 0) return;
  var l = null;
  try { l = localStorage.getItem('munazara.lang'); } catch (x) { /* storage unavailable */ }
  var root = document.documentElement, main = document.createElement('main'), box = document.createElement('div'), b = document.createElement('button');
  if (l === 'en') { root.lang = 'en'; root.dir = 'ltr'; }
  main.className = 'content'; box.className = 'empty'; box.setAttribute('role', 'alert'); b.type = 'button'; b.className = 'btn primary';
  // before a language is chosen: both
  if (l !== 'en') say('ar', 'rtl', 'لم يكتمل تحميل التطبيق. قد يكون الاتصال ضعيفًا.');
  if (l !== 'ar') say('en', 'ltr', 'The app did not finish loading. The connection may be weak.');
  b.textContent = l === 'en' ? 'Try again' : l === 'ar' ? 'إعادة المحاولة' : 'إعادة المحاولة · Try again';
  function say(lang, dir, text) { var p = document.createElement('p'); p.lang = lang; p.dir = dir; p.textContent = text; box.append(p); }
  var again = function () { location.reload(); };
  b.onclick = again; addEventListener('online', again);
  box.append(b); main.append(box); document.getElementById('app').replaceChildren(main);
}, true);
