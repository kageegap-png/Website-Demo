/* Theme bootstrap: runs in <head> to avoid a flash of the wrong theme. Local only. */
(function () {
  try {
    var saved = localStorage.getItem('van-trip-theme');
    if (saved === 'dark' || saved === 'light') document.documentElement.setAttribute('data-theme', saved);
  } catch (e) {}
  document.documentElement.classList.add('js');
})();
