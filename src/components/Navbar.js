import { GoPocketLogo } from './Icons.js';

export function Navbar() {
  return `
    <header class="navbar-wrap" id="top-nav">
      <div class="navbar-pill">
        <a href="/" class="navbar__logo" aria-label="GoPocket Terminal Zap Home">
          ${GoPocketLogo({ height: 20, showZap: true })}
        </a>

        <nav class="navbar__links" aria-label="Primary Navigation">
          <a href="#features" class="navbar__link">Features</a>
          <a href="#why-zap" class="navbar__link">Why Zap</a>
          <a href="#use-cases" class="navbar__link">Use Cases</a>
          <a href="#compare" class="navbar__link">Compare</a>
        </nav>

        <div class="navbar__actions">
          <a href="https://zap.gopocket.in/login" class="navbar__cta">Launch Terminal</a>
          <button
            type="button"
            class="navbar__toggle"
            aria-label="Toggle navigation menu"
            aria-expanded="false"
            aria-controls="mobile-menu"
            id="nav-toggle-btn"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
              <line x1="4" y1="7" x2="20" y2="7"></line>
              <line x1="4" y1="12" x2="20" y2="12"></line>
              <line x1="4" y1="17" x2="20" y2="17"></line>
            </svg>
          </button>
        </div>
      </div>

      <div class="navbar__mobile" id="mobile-menu" hidden>
        <a href="#features" class="navbar__mobile-link">Features</a>
        <a href="#why-zap" class="navbar__mobile-link">Why Zap</a>
        <a href="#use-cases" class="navbar__mobile-link">Use Cases</a>
        <a href="#compare" class="navbar__mobile-link">Compare</a>
        <a href="https://zap.gopocket.in/login" class="navbar__cta navbar__mobile-cta">Launch Terminal</a>
      </div>
    </header>
  `;
}

export function initNavbar() {
  const toggleBtn = document.getElementById('nav-toggle-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  if (!toggleBtn || !mobileMenu) return;

  toggleBtn.addEventListener('click', () => {
    const isExpanded = toggleBtn.getAttribute('aria-expanded') === 'true';
    toggleBtn.setAttribute('aria-expanded', String(!isExpanded));
    mobileMenu.hidden = isExpanded;
  });

  mobileMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      toggleBtn.setAttribute('aria-expanded', 'false');
      mobileMenu.hidden = true;
    });
  });
}
