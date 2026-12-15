import { SYMBOLS, CHART_SYMBOLS } from '../feed/DataFeed.js';

const WORKSPACE_TABS = ['NSE', 'Options desk', 'Scalper', 'Watchlist driven', 'Four charts', 'Strategy builder', 'Heatmap'];

function buildItems() {
  const items = [];
  CHART_SYMBOLS.forEach((sym) => {
    const m = SYMBOLS[sym];
    if (!m) return;
    items.push({
      type: 'symbol',
      label: sym,
      hint: `${m.title} · ${m.exchange}`,
      keywords: `${sym.toLowerCase()} ${m.title.toLowerCase()} ${m.exchange.toLowerCase()}`,
      action: () => {
        document.dispatchEvent(new CustomEvent('gp:switch-symbol', { detail: { symbol: sym } }));
        document.querySelector('.frontpage-hero')?.scrollIntoView({ behavior: 'smooth' });
      },
    });
  });
  WORKSPACE_TABS.forEach((tab) => {
    items.push({
      type: 'tab',
      label: `Open ${tab}`,
      hint: 'Workspace tab',
      keywords: `workspace tab open ${tab.toLowerCase()}`,
      action: () => {
        document.querySelector('.frontpage-hero')?.scrollIntoView({ behavior: 'smooth' });
        setTimeout(() => document.querySelector(`[data-workspace-tab="${tab}"]`)?.click(), 450);
      },
    });
  });
  items.push(
    {
      type: 'action',
      label: 'Start Bar Replay',
      hint: 'Action',
      keywords: 'replay bar play pause',
      action: () => {
        document.querySelector('.frontpage-hero')?.scrollIntoView({ behavior: 'smooth' });
        setTimeout(() => document.getElementById('lwc-replay-btn')?.click(), 450);
      },
    },
    {
      type: 'action',
      label: 'Compare with BANKNIFTY (%)',
      hint: 'Action',
      keywords: 'compare banknifty overlay percent',
      action: () => {
        document.querySelector('.frontpage-hero')?.scrollIntoView({ behavior: 'smooth' });
        setTimeout(() => document.getElementById('lwc-compare-btn')?.click(), 450);
      },
    },
    {
      type: 'action',
      label: 'Toggle Quick Trade',
      hint: 'Action',
      keywords: 'quick trade bolt orders',
      action: () => document.getElementById('zap-qt-switch')?.click(),
    },
    {
      type: 'action',
      label: 'Open Zap Terminal',
      hint: 'External',
      keywords: 'open terminal login zap',
      action: () => { window.location.href = 'https://zap.gopocket.in/'; },
    },
  );
  return items;
}

export function CommandPalette() {
  return `
    <div class="cmdk" id="cmdk" hidden role="dialog" aria-modal="true" aria-label="Command palette">
      <div class="cmdk__backdrop" id="cmdk-backdrop"></div>
      <div class="cmdk__card">
        <div class="cmdk__head">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>
          <input type="text" id="cmdk-input" class="cmdk__input" placeholder="Jump to symbol, tab or action…" aria-label="Search commands" autocomplete="off" />
          <kbd class="cmdk__kbd">ESC</kbd>
        </div>
        <div class="cmdk__list" id="cmdk-list" role="listbox" aria-label="Results"></div>
        <div class="cmdk__foot mono">
          <span><kbd>↑↓</kbd> navigate</span>
          <span><kbd>↵</kbd> open</span>
          <span><kbd>⌘K</kbd> toggle</span>
        </div>
      </div>
    </div>
    <button type="button" class="cmdk-trigger" id="cmdk-trigger" aria-label="Open command palette (Control K)" title="Command palette (Ctrl+K)">
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>
      <span>⌘K</span>
    </button>
  `;
}

let cmdkCleanup = null;

export function initCommandPalette() {
  cmdkCleanup?.();
  const root = document.getElementById('cmdk');
  const input = document.getElementById('cmdk-input');
  const list = document.getElementById('cmdk-list');
  const trigger = document.getElementById('cmdk-trigger');
  if (!root || !input || !list) return;

  const items = buildItems();
  let filtered = items;
  let activeIdx = 0;
  const cleanups = [];
  const on = (t, ev, fn) => { t.addEventListener(ev, fn); cleanups.push(() => t.removeEventListener(ev, fn)); };

  function render() {
    list.innerHTML = filtered.length
      ? filtered.map((it, i) => `
          <button type="button" class="cmdk__item ${i === activeIdx ? 'is-active' : ''}" data-cmdk-idx="${i}" role="option" aria-selected="${i === activeIdx}">
            <span class="cmdk__item-type mono">${it.type}</span>
            <span class="cmdk__item-label">${it.label}</span>
            <span class="cmdk__item-hint">${it.hint}</span>
          </button>`).join('')
      : '<div class="cmdk__empty">No matches</div>';
  }

  function filter(q) {
    const query = q.trim().toLowerCase();
    filtered = !query ? items : items.filter((it) => it.keywords.includes(query) || it.label.toLowerCase().includes(query));
    activeIdx = 0;
    render();
    const active = list.querySelector('.is-active');
    active?.scrollIntoView({ block: 'nearest' });
  }

  function open() {
    root.hidden = false;
    input.value = '';
    filter('');
    requestAnimationFrame(() => input.focus());
  }

  function close() {
    root.hidden = true;
  }

  function runActive() {
    const it = filtered[activeIdx];
    if (!it) return;
    close();
    it.action();
  }

  on(document, 'keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (root.hidden) open(); else close();
      return;
    }
    if (root.hidden) return;
    if (e.key === 'Escape') { e.preventDefault(); close(); }
    else if (e.key === 'ArrowDown') {
      e.preventDefault();
      activeIdx = Math.min(filtered.length - 1, activeIdx + 1);
      render();
      list.querySelector('.is-active')?.scrollIntoView({ block: 'nearest' });
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      activeIdx = Math.max(0, activeIdx - 1);
      render();
      list.querySelector('.is-active')?.scrollIntoView({ block: 'nearest' });
    } else if (e.key === 'Enter') {
      e.preventDefault();
      runActive();
    }
  });

  on(input, 'input', () => filter(input.value));
  on(list, 'click', (e) => {
    const btn = e.target.closest('[data-cmdk-idx]');
    if (!btn) return;
    activeIdx = parseInt(btn.getAttribute('data-cmdk-idx'), 10);
    runActive();
  });
  on(list, 'mousemove', (e) => {
    const btn = e.target.closest('[data-cmdk-idx]');
    if (!btn) return;
    const idx = parseInt(btn.getAttribute('data-cmdk-idx'), 10);
    if (idx !== activeIdx) { activeIdx = idx; render(); }
  });
  on(document.getElementById('cmdk-backdrop'), 'click', close);
  trigger?.addEventListener('click', open);
  cleanups.push(() => trigger?.removeEventListener('click', open));

  cmdkCleanup = () => cleanups.forEach((fn) => fn());
}

export function disposeCommandPalette() {
  cmdkCleanup?.();
  cmdkCleanup = null;
}