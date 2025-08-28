function setupThemeToggle() {
  const btn = document.getElementById('themeToggle');
  const root = document.documentElement;
  const KEY = 'theme';

  const getStored = () => {
    try { return localStorage.getItem(KEY); } catch { return null; }
  };
  const setStored = (v) => {
    try { localStorage.setItem(KEY, v); } catch {}
  };

  // tema inicial: localStorage -> atributo já aplicado -> padrão 'dark'
  const initial =
    getStored() ||
    root.getAttribute('data-theme') ||
    (root.classList.contains('theme-dark') ? 'dark' : 'dark');

  applyTheme(initial);

  function applyTheme(theme) {
    const isDark = theme === 'dark';
    root.setAttribute('data-theme', theme);
    root.classList.toggle('theme-dark', isDark);
    setStored(theme);

    if (btn) {
      btn.setAttribute('aria-pressed', String(isDark));
      btn.innerHTML = isDark
        ? '<i class="bi bi-moon-stars"></i><span class="d-none d-lg-inline">Oscuro</span>'
        : '<i class="bi bi-sun"></i><span class="d-none d-lg-inline">Claro</span>';

      // opcional: contraste do botão
      btn.classList.toggle('btn-outline-light', isDark);
      btn.classList.toggle('btn-outline-dark', !isDark);
      btn.setAttribute('title', isDark ? 'Cambiar a claro' : 'Cambiar a oscuro');
    }
  }

  if (btn) {
    btn.addEventListener('click', () => {
      const current = root.getAttribute('data-theme') || 'dark';
      const next = current === 'dark' ? 'light' : 'dark';
      applyTheme(next);
    });
  }

  // sincroniza com o que o script do <head> tiver posto
  requestAnimationFrame(() => {
    const headTheme =
      root.getAttribute('data-theme') ||
      (root.classList.contains('theme-dark') ? 'dark' : 'light');
    const current = root.getAttribute('data-theme');
    if (headTheme && headTheme !== current) applyTheme(headTheme);
  });
}
