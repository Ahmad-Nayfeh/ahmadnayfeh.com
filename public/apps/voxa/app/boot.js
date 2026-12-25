// Applies the saved language and theme before first paint (kept in a file so the page needs no inline script).
(function () {
  try {
    var l = localStorage.getItem('voxa.lang') || 'ar';
    var t = localStorage.getItem('voxa.theme') || 'system';
    document.documentElement.lang = l;
    document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr';
    var dark = t === 'dark' || (t === 'system' && matchMedia('(prefers-color-scheme: dark)').matches);
    document.documentElement.classList.add(dark ? 'dark' : 'light');
  } catch (e) {}
})();

// Just after a release the new page can arrive before its files, and the "not found" of a file is then
// remembered for ten minutes by the servers in between: an empty page. Asked for under another spelling of
// the same folder (%61 is "a") it is a new question to them; what the file itself loads follows the spelling.
addEventListener(
  'error',
  function (e) {
    var el = e.target;
    var at = el && (el.src || el.href);
    if (!at || !(el.tagName === 'SCRIPT' || el.rel === 'stylesheet')) return;
    if (at.indexOf('/%61ssets/') > 0 && el.tagName === 'SCRIPT') return sorry(at);
    if (at.indexOf('/assets/') < 0) return;
    var again = document.createElement(el.tagName);
    var where = at.replace('/assets/', '/%61ssets/');
    if (el.tagName === 'SCRIPT') {
      again.type = 'module';
      again.src = where;
    } else {
      again.rel = 'stylesheet';
      again.href = where;
    }
    el.after(again);
  },
  true,
);

// The second try failed too: a sentence and a button instead of an empty page.
function sorry(at) {
  var ar = document.documentElement.lang === 'ar';
  var text = document.createElement('p');
  text.textContent = ar ? 'تعذّر فتح التطبيق. قد يكون الاتصال ضعيفًا، أو أن تحديثًا يُنشر الآن.' : 'The app could not open. The connection may be weak, or an update is being published.';
  var again = document.createElement('button');
  again.textContent = ar ? 'إعادة المحاولة' : 'Try again';
  again.onclick = function () {
    // Safari's engine remembers the failure: only a new request replaces it
    var anew = function () {
      location.reload();
    };
    setTimeout(anew, 4000);
    Promise.all(
      [at, at.replace('/%61ssets/', '/assets/')].map(function (u) {
        return fetch(u, { cache: 'reload' });
      }),
    ).then(anew, anew);
  };
  document.getElementById('root').replaceChildren(text, again);
}
