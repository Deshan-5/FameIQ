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
    // Force light mode
    setTheme('light');
    
    // Clear any saved dark theme preference
    localStorage.removeItem('theme');
  }