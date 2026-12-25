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
    if (!at || at.indexOf('/assets/') < 0 || !(el.tagName === 'SCRIPT' || el.rel === 'stylesheet')) return;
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
