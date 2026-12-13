const systemTheme = matchMedia('(prefers-color-scheme: dark)');
let chosenTheme = null;

function syncTheme() {
  const dark = chosenTheme ? chosenTheme === 'dark' : systemTheme.matches;
  document.documentElement.classList.toggle('dark', dark);
  document.querySelector('#theme')?.setAttribute('aria-pressed', String(dark));
}

function readTheme() {
  try {
    chosenTheme = sessionStorage.getItem('portfolio-theme');
  } catch {}
  syncTheme();
}

readTheme();
systemTheme.addEventListener('change', syncTheme);
window.addEventListener('pageshow', readTheme);
document.addEventListener('DOMContentLoaded', () => {
  syncTheme();
  document.querySelector('#theme').addEventListener('click', () => {
    const dark = !document.documentElement.classList.contains('dark');
    chosenTheme = dark === systemTheme.matches ? null : dark ? 'dark' : 'light';
    try {
      if (chosenTheme) sessionStorage.setItem('portfolio-theme', chosenTheme);
      else sessionStorage.removeItem('portfolio-theme');
    } catch {}
    syncTheme();
  });
});
