/* Theme toggle (dark / light) */
(function () {
  const TOGGLE_SELECTOR = '.theme-toggle';
  const STORAGE_KEY = 'siteTheme';
  const toggle = document.querySelector(TOGGLE_SELECTOR);
  const body = document.body;

  function setTheme(theme) {
    if (theme === 'dark') {
      body.classList.add('dark-mode');
      if (toggle) toggle.setAttribute('aria-pressed', 'true');
    } else {
      body.classList.remove('dark-mode');
      if (toggle) toggle.setAttribute('aria-pressed', 'false');
    }
    updateToggleIcon();
    try { localStorage.setItem(STORAGE_KEY, theme); } catch (e) {  }
  }

  function updateToggleIcon() {
    if (!toggle) return;
    const isDark = body.classList.contains('dark-mode');
    toggle.textContent = isDark ? '☀️' : '🌙';
    toggle.title = isDark ? 'Switch to light mode' : 'Switch to dark mode';
  }

  function init() {
    let saved;
    try { saved = localStorage.getItem(STORAGE_KEY); } catch (e) { saved = null; }

    if (saved === 'dark' || saved === 'light') {
      setTheme(saved);
    } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setTheme('dark');
    } else {
      setTheme('light');
    }

    if (!toggle) return;

    toggle.addEventListener('click', () => {
      const isDark = body.classList.contains('dark-mode');
      setTheme(isDark ? 'light' : 'dark');
    });
    toggle.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggle.click();
      }
    });

    window.setSiteTheme = setTheme;
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
