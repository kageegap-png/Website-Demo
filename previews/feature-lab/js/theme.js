/* Feature Lab – theme bootstrap (runs in <head> to avoid a flash of the wrong theme) */
(function () {
  try {
    var saved = localStorage.getItem('featurelab-theme');
    if (saved === 'dark' || saved === 'light') document.documentElement.setAttribute('data-theme', saved);
  } catch (e) { /* storage blocked: fall back to prefers-color-scheme via CSS */ }
  document.documentElement.classList.add('js');
})();
