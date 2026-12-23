// Applies the theme chosen in Settings before the first paint, so a dark choice never flashes white. Same rule as applyTheme in src/ui/Account.tsx.
try {
  var th = localStorage.getItem('munazara.theme');
  if (th === 'light' || th === 'dark') {
    document.documentElement.setAttribute('data-theme', th);
    document.querySelectorAll('meta[name="theme-color"]').forEach(function (m) { m.content = th === 'dark' ? '#0f0e0c' : '#f0efeb'; });
  }
} catch (e) { /* storage unavailable: follow the device */ }
