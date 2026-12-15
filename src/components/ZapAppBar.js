import { GoPocketLogo } from './Icons.js';
import { activateWorkspaceTab } from './ZapWorkspaceViews.js';
import { loadPrefs, savePrefs } from '../feed/prefs.js';

const WORKSPACE_TABS = [
  'Options desk',
  'Scalper',
  'Watchlist driven',
  'Four charts',
  'Strategy builder',
  'Heatmap',
];

const GEAR_ICON = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>';
const BELL_ICON = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>';
const BOLT_ICON = '<svg class="zap-qt-bolt" width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13 2 4.5 13.5H11L9.5 22 19 10h-6.5L13 2z"/></svg>';

export function ZapAppBar() {
  return `
    <div class="zap-appbar" role="banner">
      <a href="/login" class="zap-appbar__brand" aria-label="GoPocket Terminal Zap home">
        ${GoPocketLogo({ height: 17, showZap: false })}
      </a>

      <div class="zap-appbar__tabs" role="tablist" aria-label="Workspace tabs" id="zap-tabs">
        <button type="button" role="tab" class="zap-appbar__tab is-active" data-workspace-tab="NSE" aria-selected="true">
          <span>NSE</span>
          <span class="zap-appbar__tab-x" aria-hidden="true">×</span>
        </button>
        ${WORKSPACE_TABS.map(
          (t) => `<button type="button" role="tab" class="zap-appbar__tab" data-workspace-tab="${t}" aria-selected="false">${t}</button>`
        ).join('')}
        <button type="button" class="zap-appbar__tab-add" data-locked-feature="New tab" aria-label="Add workspace tab">+</button>
      </div>

      <div class="zap-appbar__right">
        <span class="zap-feed-badge is-demo" id="zap-feed-badge">
          <span class="zap-feed-badge__dot" aria-hidden="true"></span>
          <span id="zap-feed-badge-text">Demo Feed</span>
        </span>

        <div class="zap-qt-orders" id="zap-qt-orders" hidden>
          <button type="button" class="zap-qt-order-btn zap-qt-order-btn--buy" data-qt-order="BUY">BUY</button>
          <button type="button" class="zap-qt-order-btn zap-qt-order-btn--sell" data-qt-order="SELL">SELL</button>
        </div>

        <button type="button" class="zap-qt-switch" id="zap-qt-switch" role="switch" aria-checked="false" aria-label="Quick trade" data-tip="Quick trade">
          ${BOLT_ICON}<span>Quick trade</span>
        </button>

        <button type="button" class="zap-appbar__icon-btn" data-locked-feature="Settings" aria-label="Settings">${GEAR_ICON}</button>
        <button type="button" class="zap-appbar__icon-btn" data-locked-feature="Notifications" aria-label="Notifications">${BELL_ICON}</button>

        <a href="/login" class="zap-appbar__login-btn">Login</a>
      </div>

      <!-- Shared Locked Popover -->
      <div class="zap-locked-popover" id="zap-locked-popover" role="dialog" aria-label="Feature locked" hidden>
        <div class="zap-locked-popover__title">Available in Zap terminal</div>
        <a href="/login" class="zap-locked-popover__btn">Open Zap terminal</a>
      </div>

      <!-- Quick Trade Toast -->
      <div class="zap-toast" id="zap-toast" role="status" aria-live="polite" hidden>
        <span>Login to place orders</span>
        <a href="/login" class="zap-toast__btn">Login</a>
      </div>
    </div>
  `;
}

export function initZapAppBar() {
  const dash = document.querySelector('.zap-dash');
  if (!dash) return () => {};
  const cleanups = [];
  const on = (target, ev, fn, opts) => {
    if (!target) return;
    target.addEventListener(ev, fn, opts);
    cleanups.push(() => target.removeEventListener(ev, fn, opts));
  };

  // Quick trade toggle (approved 0.65s bolt boost on BOTH ON and OFF, single blue, no glow)
  const qtSwitch = dash.querySelector('#zap-qt-switch');
  const qtOrders = dash.querySelector('#zap-qt-orders');
  const toast = dash.querySelector('#zap-toast');
  let toastTimer = 0;

  on(qtSwitch, 'click', () => {
    const isOn = qtSwitch.classList.toggle('is-on');
    qtSwitch.setAttribute('aria-checked', String(isOn));
    if (qtOrders) qtOrders.hidden = !isOn;

    qtSwitch.classList.remove('zap-qt-bolt-boost');
    void qtSwitch.offsetWidth;
    qtSwitch.classList.add('zap-qt-bolt-boost');
    window.setTimeout(() => qtSwitch.classList.remove('zap-qt-bolt-boost'), 660);
  });

  dash.querySelectorAll('[data-qt-order]').forEach((btn) => {
    on(btn, 'click', () => {
      if (!toast) return;
      toast.hidden = false;
      window.clearTimeout(toastTimer);
      toastTimer = window.setTimeout(() => {
        toast.hidden = true;
      }, 3200);
    });
  });

  // Workspace tabs (NSE, Options desk, Scalper, Watchlist driven, Four charts, Strategy builder, Heatmap)
  dash.querySelectorAll('[data-workspace-tab]').forEach((tabBtn) => {
    on(tabBtn, 'click', () => {
      dash.querySelectorAll('[data-workspace-tab]').forEach((b) => {
        b.classList.remove('is-active');
        b.setAttribute('aria-selected', 'false');
        b.tabIndex = -1;
      });
      tabBtn.classList.add('is-active');
      tabBtn.setAttribute('aria-selected', 'true');
      tabBtn.tabIndex = 0;
      const tab = tabBtn.getAttribute('data-workspace-tab');
      savePrefs({ workspaceTab: tab });
      activateWorkspaceTab(tab);
    });
  });

  // Restore saved workspace tab
  const savedTab = loadPrefs({}).workspaceTab;
  if (savedTab && savedTab !== 'NSE') {
    const tabBtn = dash.querySelector(`[data-workspace-tab="${savedTab}"]`);
    if (tabBtn) tabBtn.click();
  }

  // Keyboard navigation for workspace tabs (roving tabindex pattern)
  const tabList = dash.querySelector('#zap-tabs');
  const syncTabbable = () => {
    dash.querySelectorAll('[data-workspace-tab]').forEach((b) => {
      b.tabIndex = b.classList.contains('is-active') ? 0 : -1;
    });
  };
  syncTabbable();
  on(tabList, 'keydown', (e) => {
    const tabs = [...dash.querySelectorAll('[data-workspace-tab]')];
    const idx = tabs.indexOf(document.activeElement);
    if (idx === -1) return;
    let next = null;
    if (e.key === 'ArrowRight') next = tabs[(idx + 1) % tabs.length];
    else if (e.key === 'ArrowLeft') next = tabs[(idx - 1 + tabs.length) % tabs.length];
    else if (e.key === 'Home') next = tabs[0];
    else if (e.key === 'End') next = tabs[tabs.length - 1];
    if (next) {
      e.preventDefault();
      next.focus();
      next.click();
      syncTabbable();
    }
  });
  dash.querySelectorAll('[data-workspace-tab]').forEach((b) => {
    on(b, 'focus', syncTabbable);
  });

  // Locked feature popover ("Available in Zap terminal")
  const popover = dash.querySelector('#zap-locked-popover');
  on(dash, 'click', (e) => {
    const locked = e.target.closest('[data-locked-feature]');
    if (locked && popover) {
      e.stopPropagation();
      const dashRect = dash.getBoundingClientRect();
      const btnRect = locked.getBoundingClientRect();
      const left = Math.max(8, Math.min(dashRect.width - 220, btnRect.left - dashRect.left));
      const top = Math.max(8, Math.min(dashRect.height - 90, btnRect.bottom - dashRect.top + 6));
      popover.style.left = `${left}px`;
      popover.style.top = `${top}px`;
      popover.hidden = false;
      return;
    }
    if (popover && !popover.hidden && !e.target.closest('#zap-locked-popover')) {
      popover.hidden = true;
    }
  });

  on(document, 'keydown', (e) => {
    if (e.key === 'Escape' && popover) popover.hidden = true;
  });

  // Feed mode badge listener
  const badge = dash.querySelector('#zap-feed-badge');
  const badgeText = dash.querySelector('#zap-feed-badge-text');
  const onMode = (e) => {
    const mode = e.detail?.mode || 'demo';
    if (!badge || !badgeText) return;
    badge.classList.remove('is-realtime', 'is-delayed', 'is-demo');
    if (mode === 'realtime') {
      badge.classList.add('is-realtime');
      badgeText.textContent = 'LIVE';
    } else if (mode === 'delayed') {
      badge.classList.add('is-delayed');
      badgeText.textContent = '15-min delayed';
    } else {
      badge.classList.add('is-demo');
      badgeText.textContent = 'Demo Feed';
    }
  };
  document.addEventListener('gp:feed-mode', onMode);
  cleanups.push(() => document.removeEventListener('gp:feed-mode', onMode));

  return () => {
    window.clearTimeout(toastTimer);
    cleanups.forEach((fn) => fn());
  };
}
