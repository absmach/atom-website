// Set the palette before loading styles to avoid a dark flash on light pages.
(() => {
  let choice = new URLSearchParams(location.search).get('theme');
  if (choice !== 'light' && choice !== 'dark') {
    try {
      choice = localStorage.getItem('atom-theme');
    } catch {
      /* Local files may have no storage. */
    }
  }
  document.documentElement.dataset.theme = choice === 'light' ? 'light' : 'dark';
})();
