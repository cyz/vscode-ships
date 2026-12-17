(() => {
  const storageKey = 'vscode-ships-theme';
  const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
  const param = new URLSearchParams(window.location.search).get('clawpilotTheme');
  const validTheme = value => value === 'dark' || value === 'light';
  let savedTheme;
  try {
    savedTheme = localStorage.getItem(storageKey);
  } catch (error) {
    console.warn('Unable to read the saved theme preference.', error);
  }
  let preference = validTheme(param) ? param : validTheme(savedTheme) ? savedTheme : null;

  function applyTheme() {
    const theme = preference || (systemTheme.matches ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', theme);
    const button = document.querySelector('.theme-toggle');
    if (button) {
      button.setAttribute('aria-pressed', String(theme === 'dark'));
      button.title = `Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`;
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.content = getComputedStyle(document.documentElement).getPropertyValue('--cp-bg').trim();
    }
  }

  applyTheme();
  systemTheme.addEventListener('change', () => {
    if (preference === null) applyTheme();
  });
  document.addEventListener('DOMContentLoaded', () => {
    document.querySelector('.view-controls').hidden = false;
    applyTheme();
    document.querySelector('.theme-toggle').addEventListener('click', () => {
      preference = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme();
      try {
        localStorage.setItem(storageKey, preference);
      } catch (error) {
        console.warn('Unable to save the theme preference.', error);
      }
    });
  });
})();
