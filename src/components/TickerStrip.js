import { SYMBOLS, TICKER_SYMBOLS } from '../feed/DataFeed.js';

const priceFmt = new Intl.NumberFormat('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

function tickerItem(sym, duplicate) {
  const meta = SYMBOLS[sym];
  const chg = meta.base - meta.prevClose;
  const pct = (chg / meta.prevClose) * 100;
  const up = chg >= 0;
  return `
    <span class="ticker-item ${up ? 'is-up' : 'is-down'}" ${duplicate ? 'aria-hidden="true"' : ''}>
      <span class="ticker-item__icon" style="background:${up ? 'rgba(34,197,94,0.14)' : 'rgba(239,68,68,0.14)'};color:${up ? '#22c55e' : '#ef4444'};" aria-hidden="true">
        <svg width="9" height="9" viewBox="0 0 12 12" fill="currentColor"><path d="M2 9.5 5 5l2 2 3-4.5" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </span>
      <span class="ticker-item__name">${sym}</span>
      <span class="ticker-item__price mono" data-tick-price="${sym}">${priceFmt.format(meta.base)}</span>
      <span class="ticker-item__arrow" data-tick-arrow="${sym}" aria-hidden="true">${up ? '▲' : '▼'}</span>
      <span class="ticker-item__chg mono ${up ? 'is-up' : 'is-down'}" data-tick-chg="${sym}">${up ? '+' : ''}${priceFmt.format(chg)} (${up ? '+' : ''}${pct.toFixed(2)}%)</span>
    </span>
  `;
}

export function TickerStrip() {
  const row = (dup) => TICKER_SYMBOLS.map((s) => tickerItem(s, dup)).join('');
  return `
    <div class="ticker-strip" id="ticker-strip" data-speed="1">
      <div class="ticker-viewport">
        <div class="ticker-track" id="ticker-track">
          <div class="ticker-group">${row(false)}</div>
          <div class="ticker-group" aria-hidden="true">${row(true)}</div>
        </div>
      </div>
      <div class="ticker-controls">
        <button type="button" class="ticker-ctrl-btn" id="ticker-pause-btn" aria-label="Pause ticker scroll" aria-pressed="false" data-tip="Pause">
          <svg class="ticker-icon-pause" width="10" height="10" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true"><rect x="2.5" y="1.5" width="2.6" height="9" rx="0.8"/><rect x="6.9" y="1.5" width="2.6" height="9" rx="0.8"/></svg>
          <svg class="ticker-icon-play" width="10" height="10" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true"><path d="M3 1.8v8.4c0 .8.9 1.3 1.6.9l6-4.2c.6-.4.6-1.4 0-1.8l-6-4.2c-.7-.4-1.6.1-1.6.9z"/></svg>
        </button>
        <div class="ticker-settings-wrap">
          <button type="button" class="ticker-ctrl-btn" id="ticker-settings-btn" aria-label="Ticker settings" aria-haspopup="menu" aria-expanded="false" data-tip="Ticker speed">
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
          </button>
          <div class="ticker-speed-menu" id="ticker-speed-menu" role="menu" hidden>
            ${[['0.5', 'Slow'], ['1', 'Normal'], ['2', 'Fast']].map(([v, label]) => `<button type="button" role="menuitem" data-ticker-speed="${v}" class="${v === '1' ? 'is-active' : ''}">${label} (${v}×)</button>`).join('')}
          </div>
        </div>
        <button type="button" class="ticker-ctrl-btn" id="ticker-close-btn" aria-label="Close ticker strip" data-tip="Close">
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>
        </button>
      </div>
    </div>
  `;
}

let tickerDispose = null;

export function initTickerStrip() {
  tickerDispose?.();
  const strip = document.getElementById('ticker-strip');
  if (!strip) return () => {};
  const cleanups = [];
  const on = (target, ev, fn, opts) => {
    if (!target) return;
    target.addEventListener(ev, fn, opts);
    cleanups.push(() => target.removeEventListener(ev, fn, opts));
  };

  const pauseBtn = strip.querySelector('#ticker-pause-btn');
  on(pauseBtn, 'click', () => {
    const paused = strip.classList.toggle('is-paused');
    pauseBtn.setAttribute('aria-pressed', String(paused));
    pauseBtn.setAttribute('aria-label', paused ? 'Play ticker scroll' : 'Pause ticker scroll');
  });

  const speedBtn = strip.querySelector('#ticker-settings-btn');
  const speedMenu = strip.querySelector('#ticker-speed-menu');
  on(speedBtn, 'click', (e) => {
    e.stopPropagation();
    const open = speedMenu.hidden;
    speedMenu.hidden = !open;
    speedBtn.setAttribute('aria-expanded', String(open));
  });
  on(speedMenu, 'click', (e) => {
    const btn = e.target.closest('[data-ticker-speed]');
    if (!btn) return;
    strip.dataset.speed = btn.getAttribute('data-ticker-speed');
    speedMenu.querySelectorAll('[data-ticker-speed]').forEach((b) => b.classList.toggle('is-active', b === btn));
    speedMenu.hidden = true;
    speedBtn.setAttribute('aria-expanded', 'false');
  });
  on(document, 'pointerdown', (e) => {
    if (speedMenu && !speedMenu.hidden && !e.target.closest('.ticker-settings-wrap')) {
      speedMenu.hidden = true;
      speedBtn.setAttribute('aria-expanded', 'false');
    }
  });
  on(strip.querySelector('#ticker-close-btn'), 'click', () => {
    strip.hidden = true;
  });

  return import('../feed/DataFeed.js').then(({ feed }) => {
    const subs = [];
    const onTick = (tick) => {
      const meta = SYMBOLS[tick.symbol];
      if (!meta) return;
      const chg = tick.close - meta.prevClose;
      const pct = (chg / meta.prevClose) * 100;
      const up = chg >= 0;
      document.querySelectorAll(`[data-tick-price="${tick.symbol}"]`).forEach((el) => { el.textContent = priceFmt.format(tick.close); });
      document.querySelectorAll(`[data-tick-arrow="${tick.symbol}"]`).forEach((el) => { el.textContent = up ? '▲' : '▼'; });
      document.querySelectorAll(`[data-tick-chg="${tick.symbol}"]`).forEach((el) => {
        el.textContent = `${up ? '+' : ''}${priceFmt.format(chg)} (${up ? '+' : ''}${pct.toFixed(2)}%)`;
        el.classList.toggle('is-up', up);
        el.classList.toggle('is-down', !up);
      });
    };
    TICKER_SYMBOLS.forEach((sym) => subs.push(feed.subscribe(sym, '5m', onTick)));
    tickerDispose = () => {
      subs.forEach((s) => s?.unsubscribe?.());
      cleanups.forEach((fn) => fn());
      tickerDispose = null;
    };
    return tickerDispose;
  }).catch(() => () => cleanups.forEach((fn) => fn()));
}

export function disposeTickerStrip() {
  tickerDispose?.();
}
