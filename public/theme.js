(() => {
  const root = document.documentElement;
  const button = document.querySelector('.essay-theme-toggle');
  let dark = false;
  try { dark = localStorage.getItem('pijush-theme') === 'dark'; } catch {}
  const apply = () => {
    root.dataset.theme = dark ? 'dark' : 'light';
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = dark ? '#101B2B' : '#ffffff';
    if (button) {
      button.textContent = dark ? '☼' : '◐';
      button.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
      button.setAttribute('aria-pressed', String(dark));
    }
  };
  apply();
  if (button) button.addEventListener('click', () => {
    dark = !dark;
    try { localStorage.setItem('pijush-theme', dark ? 'dark' : 'light'); } catch {}
    apply();
  });
})();