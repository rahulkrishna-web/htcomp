/**
 * HTCThemeSwitcher
 * A simple utility for toggling between Light, Dark, and System themes.
 */

class HTCThemeSwitcher {
  static init() {
    const savedTheme = localStorage.getItem('htc-theme') || 'system';
    this.applyTheme(savedTheme);

    // Initial sync of all toggle buttons in DOM
    document.addEventListener('DOMContentLoaded', () => {
      this.syncUI();
    });
    
    // Global delegation for theme toggles
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-htc-theme-set]');
      if (btn) {
        const theme = btn.getAttribute('data-htc-theme-set');
        this.setTheme(theme);
      }
    });

    // Listen for system theme changes
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
      if (localStorage.getItem('htc-theme') === 'system') {
        this.applyTheme('system');
      }
    });
  }

  static setTheme(theme) {
    localStorage.setItem('htc-theme', theme);
    this.applyTheme(theme);
    this.syncUI();
  }

  static applyTheme(theme) {
    let actualTheme = theme;
    if (theme === 'system') {
      actualTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }

    if (actualTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }

  static syncUI() {
    const currentTheme = localStorage.getItem('htc-theme') || 'system';
    document.querySelectorAll('[data-htc-theme-set]').forEach(btn => {
      const theme = btn.getAttribute('data-htc-theme-set');
      btn.classList.toggle('is-active', theme === currentTheme);
    });
  }
}

// Immediate execution to prevent FOUC (Flash of Unstyled Content)
HTCThemeSwitcher.init();

window.HTCThemeSwitcher = HTCThemeSwitcher;
