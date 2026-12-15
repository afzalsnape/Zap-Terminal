import { SYMBOLS, CHART_SYMBOLS, INDEX_SYMBOLS } from '../feed/DataFeed.js';

const fmt = new Intl.NumberFormat('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const fmtVol = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 });

const ico = (inner) => `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;

const RAIL = [
  { key: 'watchlist', label: 'Watchlist', icon: ico('<path d="M4 6h16M4 12h16M4 18h10"/><circle cx="19" cy="18" r="1.4" fill="currentColor"/>') },
  { key: 'orders', label: 'Orders', icon: ico('<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4a3 3 0 0 1 6 0M9 11h6M9 15h4"/>') },
  { key: 'orderbook', label: 'Order book', icon: ico('<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V4H6.5A2.5 2.5 0 0 0 4 6.5v13z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>') },
  { key: 'positions', label: 'Positions', icon: ico('<path d="m12 3 9 5-9 5-9-5 9-5z"/><path d="m3 13 9 5 9-5"/>') },
  { key: 'holdings', label: 'Holdings', icon: ico('<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a3 3 0 0 1 6 0v2M3 13h18"/>') },
  { key: 'baskets', label: 'Baskets', icon: ico('<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>') },
  { key: 'optionchain', label: 'Option chain', icon: ico('<path d="M4 5h16M4 12h16M4 19h16"/><path d="M8 5v14M16 5v14"/>') },
  { key: 'analytics', label: 'Analytics', icon: ico('<path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/>') },
  { key: 'depth', label: 'Depth', icon: ico('<path d="M4 6h13M4 12h8M4 18h15"/><path d="m18 15 3 3-3 3" transform="translate(-1 -3)"/>') },
  { key: 'funds', label: 'Funds', icon: ico('<path d="M3 7a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v1H6a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h13a1 1 0 0 0 1-1V9"/><circle cx="16.5" cy="14.5" r="1.3" fill="currentColor"/>') },
];

const FUNDS = [
  { sym: 'LIQUIDBEES', name: 'Nippon Liquid BeES', last: 100.42, chgPct: 0.02 },
  { sym: 'GOLDBEES', name: 'Nippon Gold BeES', last: 68.15, chgPct: 0.84 },
  { sym: 'NIFTYBEES', name: 'Nippon Nifty BeES', last: 246.3, chgPct: 0.57 },
  { sym: 'MID150BEES', name: 'Nippon Midcap 150', last: 112.88, chgPct: -0.31 },
];

const DEMO_PANELS = {
  orders: { title: 'Orders', heads: ['Time', 'Symbol', 'Side', 'Qty', 'Price', 'Status'], rows: [['10:24:11', 'NIFTY', 'BUY', '50', '25,690.00', 'Complete'], ['10:26:03', 'RELIANCE', 'SELL', '10', '1,279.45', 'Complete']] },
  orderbook: { title: 'Order book', heads: ['Bid Qty', 'Bid', 'Ask', 'Ask Qty'], rows: [['120', '25,681.10', '25,684.20', '95'], ['340', '25,680.00', '25,685.00', '210'], ['80', '25,679.50', '25,686.10', '64']] },
  positions: { title: 'Positions', heads: ['Symbol', 'Qty', 'Avg', 'LTP', 'P&L'], rows: [['—', '0', '—', '—', '₹ 0.00']] },
  holdings: { title: 'Holdings', heads: ['Symbol', 'Qty', 'Avg', 'LTP', 'P&L'], rows: [['HDFCBANK', '25', '831.20', '854.10', '+₹ 572.50'], ['RELIANCE', '10', '1,240.00', '1,280.30', '+₹ 403.00']] },
  baskets: { title: 'Baskets', heads: ['Basket', 'Instruments', 'Value'], rows: [['Morning Momentum', '6', '₹ 84,210'], ['Index Hedge', '3', '₹ 42,500']] },
  optionchain: { title: 'Option chain · NIFTY', heads: ['Strike', 'CE OI', 'Spot', 'PE OI'], rows: [['25,600', '18.4L', '25,683', '22.1L'], ['25,700', '31.2L', '25,683', '28.9L'], ['25,800', '12.7L', '25,683', '16.3L']] },
  analytics: { title: 'Analytics', heads: ['Metric', 'Value'], rows: [['Day P&L', '+₹ 1,240.60'], ['Turnover', '₹ 4,82,310'], ['Brokerage (demo)', '₹ 120.00']] },
  depth: { title: 'Market depth · NIFTY', heads: ['Bid Qty', 'Price', 'Ask Qty'], rows: [['1,240', '25,682.00', '980'], ['2,105', '25,681.50', '1,430'], ['760', '25,681.00', '2,260']] },
  funds: { title: 'Funds', heads: ['Component', 'Amount'], rows: [['Available balance', '₹ 1,00,000'], ['Used margin', '₹ 12,480'], ['Realised P&L today', '+₹ 1,240.60']] },
};

function quoteDetailsHtml(sym) {
  const meta = SYMBOLS[sym];
  if (!meta) return '';
  const cell = (label, id) => `<div class="wl-quote__cell"><span>${label}</span><strong class="mono" ${id ? `id="${id}"` : ''}>—</strong></div>`;
  return [
    cell('Open', 'wl-q-open'),
    cell('High', 'wl-q-high'),
    cell('Low', 'wl-q-low'),
    cell('Prev Close', 'wl-q-prev'),
    cell('Volume', 'wl-q-vol'),
    cell('52W Range', 'wl-q-range'),
  ].join('');
}

export function ZapSidePanel() {
  return `
    <div class="zap-side">
      <nav class="zap-rail" aria-label="Terminal panels" id="zap-rail">
        ${RAIL.map(
          (r, i) => `
          <button type="button" class="zap-rail__btn ${i === 0 ? 'is-active' : ''}" ${i === 0 || r.key === 'depth' ? `data-panel="${r.key}"` : `data-locked-feature="${r.label}"`} aria-label="${r.label}" data-tip="${r.label}" aria-pressed="${i === 0}">${r.icon}</button>`
        ).join('')}
      </nav>

      <section class="zap-panel" id="zap-panel" aria-label="Watchlist panel">
        <div class="wl" id="wl-panel">
          <div class="wl__tabs" role="tablist" aria-label="Watchlist tabs">
            <button type="button" role="tab" class="wl__tab is-active" data-wl-tab="watchlist" aria-selected="true">Watchlist</button>
            <button type="button" role="tab" class="wl__tab" data-wl-tab="stocks" aria-selected="false">Stocks</button>
            <button type="button" role="tab" class="wl__tab" data-wl-tab="funds" aria-selected="false">Funds</button>
            <button type="button" class="wl__tab wl__tab--add" id="wl-tab-add" aria-label="Add symbol" data-tip="Add symbol">+</button>
          </div>

          <div class="wl__subrow">
            <span class="wl__count mono" id="wl-count">5/30 symbols</span>
            <span class="wl__subrow-actions">
              <button type="button" class="wl__icon-btn" id="wl-view-btn" aria-label="Toggle list or grid view" aria-pressed="false" data-tip="List / grid">
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M8 6h13M8 12h13M8 18h13"/><circle cx="4" cy="6" r="1" fill="currentColor"/><circle cx="4" cy="12" r="1" fill="currentColor"/><circle cx="4" cy="18" r="1" fill="currentColor"/></svg>
              </button>
              <span class="wl__menu-wrap">
                <button type="button" class="wl__icon-btn" id="wl-add-btn" aria-label="Add symbol" aria-haspopup="menu" aria-expanded="false" data-tip="Add symbol">
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>
                </button>
                <span class="wl__menu" id="wl-add-menu" role="menu" hidden></span>
              </span>
              <span class="wl__menu-wrap">
                <button type="button" class="wl__icon-btn" id="wl-more-btn" aria-label="Watchlist options" aria-haspopup="menu" aria-expanded="false" data-tip="More options">
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="12" cy="5" r="1.7"/><circle cx="12" cy="12" r="1.7"/><circle cx="12" cy="19" r="1.7"/></svg>
                </button>
                <span class="wl__menu" id="wl-more-menu" role="menu" hidden>
                  <button type="button" role="menuitem" data-wl-action="sort-az">Sort by symbol</button>
                  <button type="button" role="menuitem" data-wl-action="sort-chg">Sort by Chg%</button>
                  <button type="button" role="menuitem" data-wl-action="reset">Reset watchlist</button>
                </span>
              </span>
            </span>
          </div>

          <div class="wl__head mono" aria-hidden="true">
            <span>Symbol</span><span>Last</span><span>Chg</span><span>Chg%</span>
          </div>
          <div class="wl__list" id="wl-list" role="listbox" aria-label="Watchlist symbols"></div>
          <div class="wl__footer mono" id="wl-footer">
            <span class="is-up" id="wl-up-count">▲ 0</span>
            <span class="is-down" id="wl-down-count">▼ 0</span>
            <span class="wl__footer-note">Demo feed</span>
          </div>

          <div class="wl-quote" id="wl-quote">
            <button type="button" class="wl-quote__bar" id="wl-quote-bar" aria-expanded="false" aria-label="Toggle market quote details">
              <span class="wl-quote__sym" id="wl-q-sym">NIFTY</span>
              <span class="wl-quote__price mono" id="wl-q-price">—</span>
              <span class="wl-quote__chip mono is-up" id="wl-q-chip">—</span>
              <span class="wl-quote__chev" id="wl-q-chev" aria-hidden="true">›</span>
            </button>
            <div class="wl-quote__details" id="wl-q-details" hidden>${quoteDetailsHtml('NIFTY')}</div>
          </div>
        </div>
        <div class="zap-panel__demo" id="zap-panel-demo" hidden></div>
      </section>
      <div class="zwv-side-overlay" id="zap-side-overlay" hidden></div>
    </div>
  `;
}

const LS_KEY = 'gp-tz-watchlist-v1';

function loadWatchlist() {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length && parsed.every((s) => SYMBOLS[s])) return parsed;
    }
  } catch { /* ignore */ }
  return [...INDEX_SYMBOLS];
}

function saveWatchlist(list) {
  try { localStorage.setItem(LS_KEY, JSON.stringify(list)); } catch { /* ignore */ }
}

let sideDispose = null;

export function initZapSidePanel() {
  sideDispose?.();
  const side = document.querySelector('.zap-side');
  if (!side) return () => {};
  const cleanups = [];
  const on = (target, ev, fn, opts) => {
    if (!target) return;
    target.addEventListener(ev, fn, opts);
    cleanups.push(() => target.removeEventListener(ev, fn, opts));
  };
  const panelEl = side.querySelector('#zap-panel');
  const wlPanel = side.querySelector('#wl-panel');
  const demoPanel = side.querySelector('#zap-panel-demo');
  const listEl = side.querySelector('#wl-list');

  /* ---------- Rail switching ---------- */
  const renderDepthPanel = () => {
    const sym = state.activeSymbol;
    const meta = SYMBOLS[sym];
    if (!meta) return;
    const ltp = state.lasts.get(sym) ?? meta.base;
    const tick = ltp >= meta.prevClose ? 0.05 : 0.05;
    const levels = [];
    for (let i = 0; i < 5; i++) {
      levels.push({
        bid: ltp - tick * (i + 1),
        bidQty: Math.round(400 + Math.random() * 2400),
        ask: ltp + tick * (i + 1),
        askQty: Math.round(400 + Math.random() * 2400),
      });
    }
    const maxQty = Math.max(...levels.flatMap((l) => [l.bidQty, l.askQty]), 1);
    demoPanel.innerHTML = `
      <div class="zap-panel__demo-title">Market depth · ${sym}</div>
      <div class="md-ltp mono">${fmt.format(ltp)} <span class="${ltp >= meta.prevClose ? 'is-up' : 'is-down'}">${ltp >= meta.prevClose ? '+' : ''}${fmt.format(ltp - meta.prevClose)}</span></div>
      <table class="zap-panel__table mono md-table">
        <thead><tr><th>Bid Qty</th><th>Bid</th><th>Ask</th><th>Ask Qty</th></tr></thead>
        <tbody>
          ${levels.map((l) => `
            <tr>
              <td class="md-cell"><span class="md-bar md-bar--bid" style="width:${(l.bidQty / maxQty) * 100}%"></span>${fmtVol.format(l.bidQty)}</td>
              <td class="is-up">${fmt.format(l.bid)}</td>
              <td class="is-down">${fmt.format(l.ask)}</td>
              <td class="md-cell"><span class="md-bar md-bar--ask" style="width:${(l.askQty / maxQty) * 100}%"></span>${fmtVol.format(l.askQty)}</td>
            </tr>`).join('')}
        </tbody>
      </table>
      <div class="md-spread mono">Spread ${fmt.format(levels[0].ask - levels[0].bid)}</div>
      <p class="zap-panel__demo-note">Five-level demo depth — quantities are illustrative.</p>
    `;
  };

  const renderDemoPanel = (key) => {
    if (key === 'depth') { renderDepthPanel(); return; }
    const demo = DEMO_PANELS[key];
    if (!demo) return;
    demoPanel.innerHTML = `
      <div class="zap-panel__demo-title">${demo.title}</div>
      <table class="zap-panel__table mono">
        <thead><tr>${demo.heads.map((h) => `<th>${h}</th>`).join('')}</tr></thead>
        <tbody>${demo.rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody>
      </table>
      <p class="zap-panel__demo-note">Light demo panel — figures are illustrative, not live account data.</p>
    `;
  };
  on(side.querySelector('#zap-rail'), 'click', (e) => {
    const btn = e.target.closest('[data-panel]');
    if (!btn) return;
    const key = btn.getAttribute('data-panel');
    side.querySelectorAll('[data-panel]').forEach((b) => {
      const active = b === btn;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-pressed', String(active));
    });
    if (key === 'watchlist') {
      wlPanel.hidden = false;
      demoPanel.hidden = true;
      panelEl.setAttribute('aria-label', 'Watchlist panel');
    } else {
      wlPanel.hidden = true;
      demoPanel.hidden = false;
      renderDemoPanel(key);
      panelEl.setAttribute('aria-label', `${DEMO_PANELS[key]?.title || key} panel`);
    }
  });

  /* ---------- Watchlist data ---------- */
  const state = {
    tab: 'watchlist',
    lists: {
      watchlist: loadWatchlist(),
      stocks: ['RELIANCE', 'HDFCBANK'],
      funds: [],
    },
    lasts: new Map(),
    flashTimers: new Map(),
    activeSymbol: 'NIFTY',
    subs: new Map(),
    quoteSub: null,
    feed: null,
  };

  const closeMenus = () => {
    side.querySelectorAll('.wl__menu').forEach((m) => { m.hidden = true; });
    side.querySelectorAll('#wl-add-btn, #wl-more-btn').forEach((b) => b.setAttribute('aria-expanded', 'false'));
  };

  const rowHtml = (sym) => {
    const meta = SYMBOLS[sym];
    const last = state.lasts.get(sym) ?? meta.base;
    const chg = last - meta.prevClose;
    const pct = (chg / meta.prevClose) * 100;
    const up = chg >= 0;
    return `
      <div class="wl-row ${sym === state.activeSymbol ? 'is-active' : ''}" data-wl-row="${sym}" role="option" tabindex="0" aria-selected="${sym === state.activeSymbol}" aria-label="${sym} ${fmt.format(last)}">
        <span class="wl-row__sym">${sym}<button type="button" class="wl-row__remove" data-wl-remove="${sym}" aria-label="Remove ${sym} from watchlist">×</button></span>
        <span class="wl-row__last mono" data-wl-last="${sym}">${fmt.format(last)}</span>
        <span class="wl-row__chg mono ${up ? 'is-up' : 'is-down'}" data-wl-chg="${sym}">${up ? '+' : ''}${fmt.format(chg)}</span>
        <span class="wl-row__pct mono ${up ? 'is-up' : 'is-down'}" data-wl-pct="${sym}">${up ? '+' : ''}${pct.toFixed(2)}%</span>
      </div>`;
  };

  const fundRowHtml = (f) => `
    <div class="wl-row wl-row--fund" aria-label="${f.sym} ${fmt.format(f.last)}">
      <span class="wl-row__sym">${f.sym}</span>
      <span class="wl-row__last mono">${fmt.format(f.last)}</span>
      <span class="wl-row__chg mono ${f.chgPct >= 0 ? 'is-up' : 'is-down'}">${f.chgPct >= 0 ? '+' : ''}${fmt.format((f.last * f.chgPct) / 100)}</span>
      <span class="wl-row__pct mono ${f.chgPct >= 0 ? 'is-up' : 'is-down'}">${f.chgPct >= 0 ? '+' : ''}${f.chgPct.toFixed(2)}%</span>
    </div>`;

  const updateFooter = () => {
    const syms = state.lists[state.tab] || [];
    let up = 0, down = 0;
    syms.forEach((sym) => {
      const meta = SYMBOLS[sym];
      const last = state.lasts.get(sym);
      if (!meta || last === undefined) return;
      if (last >= meta.prevClose) up += 1; else down += 1;
    });
    const upEl = side.querySelector('#wl-up-count');
    const downEl = side.querySelector('#wl-down-count');
    if (upEl) upEl.textContent = `▲ ${up}`;
    if (downEl) downEl.textContent = `▼ ${down}`;
  };

  const updateCounter = () => {
    const syms = state.lists[state.tab] || [];
    const countEl = side.querySelector('#wl-count');
    if (countEl) countEl.textContent = `${syms.length}/30 symbols`;
  };

  const renderList = () => {
    if (!listEl) return;
    if (state.tab === 'funds') {
      listEl.innerHTML = FUNDS.map(fundRowHtml).join('');
    } else {
      listEl.innerHTML = (state.lists[state.tab] || []).map(rowHtml).join('');
    }
    updateCounter();
    updateFooter();
  };

  const ensureSub = (sym) => {
    if (!state.feed || state.subs.has(sym) || !SYMBOLS[sym]) return;
    const sub = state.feed.subscribe(sym, '5m', onTick);
    state.subs.set(sym, sub);
  };

  const updateQuote = (tick) => {
    if (tick.symbol !== state.activeSymbol) return;
    const meta = SYMBOLS[tick.symbol];
    const priceEl = side.querySelector('#wl-q-price');
    const chipEl = side.querySelector('#wl-q-chip');
    const prevEl = side.querySelector('#wl-q-prev');
    const chg = tick.close - meta.prevClose;
    const pct = (chg / meta.prevClose) * 100;
    const up = chg >= 0;
    if (priceEl) priceEl.textContent = fmt.format(tick.close);
    if (chipEl) {
      chipEl.textContent = `${up ? '+' : ''}${fmt.format(chg)} (${up ? '+' : ''}${pct.toFixed(2)}%)`;
      chipEl.classList.toggle('is-up', up);
      chipEl.classList.toggle('is-down', !up);
    }
    const set = (id, v) => { const el = side.querySelector(id); if (el) el.textContent = v; };
    set('#wl-q-open', fmt.format(tick.open));
    set('#wl-q-high', fmt.format(tick.high));
    set('#wl-q-low', fmt.format(tick.low));
    set('#wl-q-prev', fmt.format(meta.prevClose));
    set('#wl-q-vol', fmtVol.format(tick.volume));
    set('#wl-q-range', `${fmt.format(meta.base * 0.82)} – ${fmt.format(meta.base * 1.18)}`);
    if (prevEl) prevEl.textContent = fmt.format(meta.prevClose);
  };

  const setActiveSymbol = (sym, announce) => {
    if (!SYMBOLS[sym]) return;
    state.activeSymbol = sym;
    const symEl = side.querySelector('#wl-q-sym');
    if (symEl) symEl.textContent = sym;
    side.querySelectorAll('[data-wl-row]').forEach((row) => {
      const active = row.getAttribute('data-wl-row') === sym;
      row.classList.toggle('is-active', active);
      row.setAttribute('aria-selected', String(active));
    });
    ensureQuoteSub(sym);
    if (announce) document.dispatchEvent(new CustomEvent('gp:switch-symbol', { detail: { symbol: sym } }));
  };

  const ensureQuoteSub = (sym) => {
    if (!state.feed || state.quoteSubSymbol === sym) return;
    if (state.quoteSub) state.quoteSub.unsubscribe?.();
    state.quoteSubSymbol = sym;
    state.quoteSub = state.feed.subscribe(sym, '5m', onTick);
  };

  function onTick(tick) {
    const meta = SYMBOLS[tick.symbol];
    if (!meta) return;
    const prev = state.lasts.get(tick.symbol);
    state.lasts.set(tick.symbol, tick.close);
    const chg = tick.close - meta.prevClose;
    const pct = (chg / meta.prevClose) * 100;
    const up = chg >= 0;
    document.querySelectorAll(`[data-wl-last="${tick.symbol}"]`).forEach((el) => {
      el.textContent = fmt.format(tick.close);
      const row = el.closest('.wl-row');
      if (row && prev !== undefined && tick.close !== prev) {
        const dirUp = tick.close > prev;
        row.classList.toggle('is-flash-up', dirUp);
        row.classList.toggle('is-flash-down', !dirUp);
        let timer = state.flashTimers.get(tick.symbol);
        if (timer) clearTimeout(timer);
        timer = setTimeout(() => row.classList.remove('is-flash-up', 'is-flash-down'), 650);
        state.flashTimers.set(tick.symbol, timer);
      }
    });
    document.querySelectorAll(`[data-wl-chg="${tick.symbol}"]`).forEach((el) => {
      el.textContent = `${up ? '+' : ''}${fmt.format(chg)}`;
      el.classList.toggle('is-up', up);
      el.classList.toggle('is-down', !up);
    });
    document.querySelectorAll(`[data-wl-pct="${tick.symbol}"]`).forEach((el) => {
      el.textContent = `${up ? '+' : ''}${pct.toFixed(2)}%`;
      el.classList.toggle('is-up', up);
      el.classList.toggle('is-down', !up);
    });
    updateFooter();
    updateQuote(tick);
    if (!demoPanel.hidden && demoPanel.querySelector('.md-table')) renderDepthPanel();
  }

  /* ---------- Watchlist UI events ---------- */
  on(side.querySelector('#wl-panel'), 'click', (e) => {
    const removeBtn = e.target.closest('[data-wl-remove]');
    if (removeBtn) {
      e.stopPropagation();
      const sym = removeBtn.getAttribute('data-wl-remove');
      const list = state.lists[state.tab];
      const idx = list.indexOf(sym);
      if (idx > -1) list.splice(idx, 1);
      if (state.tab === 'watchlist') saveWatchlist(list);
      const sub = state.subs.get(sym);
      if (sub && sym !== state.activeSymbol) { sub.unsubscribe?.(); state.subs.delete(sym); }
      if (state.activeSymbol === sym && list.length) setActiveSymbol(list[0], true);
      renderList();
      return;
    }
    const row = e.target.closest('[data-wl-row]');
    if (row) {
      setActiveSymbol(row.getAttribute('data-wl-row'), true);
      return;
    }
    const tab = e.target.closest('[data-wl-tab]');
    if (tab) {
      state.tab = tab.getAttribute('data-wl-tab');
      side.querySelectorAll('[data-wl-tab]').forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      (state.lists[state.tab] || []).forEach(ensureSub);
      renderList();
      closeMenus();
    }
  });

  // Keyboard navigation for watchlist sub-tabs
  on(side.querySelector('.wl__tabs'), 'keydown', (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft' && e.key !== 'Home' && e.key !== 'End') return;
    const tabs = [...side.querySelectorAll('[data-wl-tab]')];
    const idx = tabs.indexOf(document.activeElement);
    if (idx === -1) return;
    e.preventDefault();
    let next = null;
    if (e.key === 'ArrowRight') next = tabs[(idx + 1) % tabs.length];
    else if (e.key === 'ArrowLeft') next = tabs[(idx - 1 + tabs.length) % tabs.length];
    else if (e.key === 'Home') next = tabs[0];
    else if (e.key === 'End') next = tabs[tabs.length - 1];
    if (next) { next.focus(); next.click(); }
  });

  on(listEl, 'keydown', (e) => {
    const rows = [...(listEl.querySelectorAll('[data-wl-row]'))];
    const cur = e.target.closest('[data-wl-row]');
    if (cur) {
      const idx = rows.indexOf(cur);
      let target = null;
      if (e.key === 'ArrowDown') target = rows[Math.min(rows.length - 1, idx + 1)];
      else if (e.key === 'ArrowUp') target = rows[Math.max(0, idx - 1)];
      else if (e.key === 'Home') target = rows[0];
      else if (e.key === 'End') target = rows[rows.length - 1];
      if (target) {
        e.preventDefault();
        target.focus();
        setActiveSymbol(target.getAttribute('data-wl-row'), true);
        return;
      }
    }
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const row = e.target.closest('[data-wl-row]');
    if (!row) return;
    e.preventDefault();
    setActiveSymbol(row.getAttribute('data-wl-row'), true);
  });

  const addMenu = side.querySelector('#wl-add-menu');
  const renderAddMenu = () => {
    if (!addMenu) return;
    const current = new Set(state.lists[state.tab] || []);
    const available = CHART_SYMBOLS.filter((s) => !current.has(s) && s !== 'GOLD' && s !== 'CRUDEOIL');
    addMenu.innerHTML = available.length
      ? available.map((s) => `<button type="button" role="menuitem" data-wl-add="${s}">${s}<small>${SYMBOLS[s].title}</small></button>`).join('')
      : '<span class="wl__menu-empty">All demo symbols added</span>';
  };
  const toggleMenu = (menuBtn, menu) => {
    const willOpen = menu.hidden;
    closeMenus();
    if (willOpen) {
      if (menu === addMenu) renderAddMenu();
      menu.hidden = false;
      menuBtn.setAttribute('aria-expanded', 'true');
    }
  };
  on(side.querySelector('#wl-add-btn'), 'click', (e) => { e.stopPropagation(); toggleMenu(e.currentTarget, addMenu); });
  on(side.querySelector('#wl-tab-add'), 'click', (e) => { e.stopPropagation(); state.tab = 'watchlist'; renderList(); const btn = side.querySelector('#wl-add-btn'); if (btn && addMenu) toggleMenu(btn, addMenu); });
  on(side.querySelector('#wl-more-btn'), 'click', (e) => { e.stopPropagation(); toggleMenu(e.currentTarget, side.querySelector('#wl-more-menu')); });

  on(addMenu, 'click', (e) => {
    const btn = e.target.closest('[data-wl-add]');
    if (!btn) return;
    const sym = btn.getAttribute('data-wl-add');
    state.lists[state.tab].push(sym);
    if (state.tab === 'watchlist') saveWatchlist(state.lists.watchlist);
    ensureSub(sym);
    renderList();
    closeMenus();
  });

  on(side.querySelector('#wl-more-menu'), 'click', (e) => {
    const btn = e.target.closest('[data-wl-action]');
    if (!btn) return;
    const action = btn.getAttribute('data-wl-action');
    const list = state.lists[state.tab];
    if (action === 'reset' && state.tab === 'watchlist') {
      state.lists.watchlist = [...INDEX_SYMBOLS];
      saveWatchlist(state.lists.watchlist);
      state.lists.watchlist.forEach(ensureSub);
    } else if (action === 'sort-az') {
      list.sort((a, b) => a.localeCompare(b));
    } else if (action === 'sort-chg') {
      list.sort((a, b) => {
        const pa = ((state.lasts.get(a) ?? SYMBOLS[a].base) - SYMBOLS[a].prevClose) / SYMBOLS[a].prevClose;
        const pb = ((state.lasts.get(b) ?? SYMBOLS[b].base) - SYMBOLS[b].prevClose) / SYMBOLS[b].prevClose;
        return pb - pa;
      });
    }
    renderList();
    closeMenus();
  });

  on(document, 'pointerdown', (e) => {
    if (!e.target.closest('.wl__menu-wrap')) closeMenus();
  });

  on(side.querySelector('#wl-view-btn'), 'click', (e) => {
    const grid = listEl.classList.toggle('is-grid');
    e.currentTarget.setAttribute('aria-pressed', String(grid));
    side.querySelector('.wl__head')?.classList.toggle('is-hidden', grid);
  });

  const quoteBar = side.querySelector('#wl-quote-bar');
  const quoteDetails = side.querySelector('#wl-q-details');
  on(quoteBar, 'click', () => {
    const open = quoteDetails.hidden;
    quoteDetails.hidden = !open;
    quoteBar.setAttribute('aria-expanded', String(open));
    quoteBar.classList.toggle('is-open', open);
  });

  on(document, 'gp:symbol-changed', (e) => {
    const sym = e.detail?.symbol;
    if (sym && sym !== state.activeSymbol) setActiveSymbol(sym, false);
  });

  renderList();
  setActiveSymbol(state.activeSymbol, false);

  const ready = import('../feed/DataFeed.js').then(({ feed }) => {
    state.feed = feed;
    [...state.lists.watchlist, ...state.lists.stocks].forEach(ensureSub);
    ensureQuoteSub(state.activeSymbol);
    state.subs.forEach((sub, sym) => {
      // Seed last prices from a 1D history snapshot so rows are correct pre-tick.
      try {
        const hist = feed.getHistory ? feed.getHistory(sym, '5m', '1D') : null;
        if (Array.isArray(hist) && hist.length) {
          state.lasts.set(sym, hist[hist.length - 1].close);
        }
      } catch { /* stale quote is fine */ }
    });
    renderList();
  }).catch(() => {});

  sideDispose = () => {
    ready.finally(() => {
      state.subs.forEach((sub) => sub?.unsubscribe?.());
      state.quoteSub?.unsubscribe?.();
      state.subs.clear();
      state.flashTimers.forEach((t) => clearTimeout(t));
      cleanups.forEach((fn) => fn());
      sideDispose = null;
    });
  };
  return sideDispose;
}

export function disposeZapSidePanel() {
  sideDispose?.();
}
