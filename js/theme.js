/* Dark / light mode toggle */

(function () {
  const STORAGE_KEY = 'ep-theme';

  function applyTheme(dark) {
    if (dark) {
      document.body.classList.add('dark-mode');
      localStorage.setItem(STORAGE_KEY, 'dark');
    } else {
      document.body.classList.remove('dark-mode');
      localStorage.setItem(STORAGE_KEY, 'light');
    }
    document.querySelectorAll('.theme-toggle').forEach(function (btn) {
      btn.classList.toggle('active', dark);
      btn.setAttribute('aria-pressed', String(dark));
    });
  }

  function isDark() {
    return document.body.classList.contains('dark-mode');
  }

  /* Restore preference before paint */
  var stored = localStorage.getItem(STORAGE_KEY);
  if (stored === 'dark') {
    document.body.classList.add('dark-mode');
  }

  document.addEventListener('DOMContentLoaded', function () {
    /* Sync toggle state */
    var dark = isDark();
    document.querySelectorAll('.theme-toggle').forEach(function (btn) {
      btn.classList.toggle('active', dark);
      btn.setAttribute('aria-pressed', String(dark));
      btn.addEventListener('click', function () {
        applyTheme(!isDark());
      });
    });
  });
})();
