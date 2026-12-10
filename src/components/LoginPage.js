import { GoPocketLogo, SectionBadge } from './Icons.js';

export function LoginPage() {
  return `
    <main class="login-page">
      <div class="login-glow" aria-hidden="true"></div>
      <div class="login-card dot-grid">
        <a href="/" class="login-back">← Back to Terminal Zap</a>
        <div class="login-head">
          ${GoPocketLogo({ height: 28, showZap: true })}
          ${SectionBadge('GoPocket Terminal')}
          <h1 class="heading-h2 login-title">Sign in to Zap</h1>
          <p class="section-sub login-sub">Access your GoPocket trading workspace across NSE, BSE, and MCX.</p>
        </div>

        <form class="login-form" id="zap-login-form">
          <div class="login-field">
            <label for="client-id" class="login-label">Client ID or Email</label>
            <input id="client-id" type="text" class="login-input mono" placeholder="GP90221 or trader@gopocket.in" required />
          </div>
          <div class="login-field">
            <label for="client-pass" class="login-label">Password / PIN</label>
            <input id="client-pass" type="password" class="login-input" placeholder="••••••••" required />
          </div>
          <button type="submit" class="btn-primary login-submit">Launch Terminal</button>
          <p class="login-status mono" id="login-status" aria-live="polite"></p>
        </form>
        <div class="login-links">
          <a href="/forgot-password">Forgot password?</a>
          <a href="/signup">Create an account</a>
        </div>
      </div>
    </main>
  `;
}

export function initLoginPage() {
  const form = document.getElementById('zap-login-form');
  const status = document.getElementById('login-status');
  if (!form || !status) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    status.textContent = 'Authentication is not connected in this prototype. Contact hello@gopocket.in for account support.';
  });
}
