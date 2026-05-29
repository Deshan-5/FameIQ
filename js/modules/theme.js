export let currentTheme = 'light';
export let updateParticlesTheme = null;

export function setTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('theme', theme);
  currentTheme = theme;
  
  if (typeof updateParticlesTheme === 'function') {
    updateParticlesTheme(theme);
  }
}

export function setUpdateParticlesTheme(fn) {
  updateParticlesTheme = fn;
}

export function initTheme() {
    const toggleBtn = document.getElementById('theme-toggle');
    
    // Determine initial theme
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initialTheme = savedTheme || (systemPrefersDark ? 'dark' : 'light');
    
    // Apply theme
    setTheme(initialTheme);

    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
        setTheme(nextTheme);
      });
    }
  }