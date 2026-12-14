import { GoPocketLogo, ZapIcons } from './Icons.js';
import { feed, SYMBOLS } from '../feed/DataFeed.js';

const priceFmt = new Intl.NumberFormat('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

const MARKET_CARDS = [
  { sym: 'NIFTY', name: 'NIFTY 50', exchange: 'NSE', vol: '28.4Cr' },
  { sym: 'SENSEX', name: 'SENSEX', exchange: 'BSE', vol: '19.1Cr' },
  { sym: 'BANKNIFTY', name: 'BANKNIFTY', exchange: 'NSE', vol: '14.6Cr' },
  { sym: 'SBIN', name: 'SBIN-EQ', exchange: 'NSE', vol: '1.42Cr' },
];

export function renderCandlesSvg(candles) {
  if (!candles || !candles.length) return '';
  const width = 620;
  const height = 220;
  const chartBottom = 178;

  let minP = Infinity;
  let maxP = -Infinity;
  candles.forEach((c) => {
    if (c.low < minP) minP = c.low;
    if (c.high > maxP) maxP = c.high;
  });
  const pad = Math.max(0.5, (maxP - minP) * 0.12);
  minP -= pad;
  maxP += pad;

  const yFor = (p) => chartBottom - ((p - minP) / (maxP - minP)) * (chartBottom - 16);
  const step = width / candles.length;

  let bars = '';

  candles.forEach((c, idx) => {
    const x = idx * step + step * 0.5;
    const isUp = c.close >= c.open;
    const color = isUp ? '#22c55e' : '#ef4444';
    const yHigh = yFor(c.high);
    const yLow = yFor(c.low);
    const yOpen = yFor(c.open);
    const yClose = yFor(c.close);
    const bodyTop = Math.min(yOpen, yClose);
    const bodyH = Math.max(2, Math.abs(yClose - yOpen));
    const bw = Math.max(3, step * 0.52);

    const volH = Math.min(28, Math.max(4, ((c.volume || 50) % 100) * 0.28));
    const volY = height - volH;

    bars += `
      <line x1="${x.toFixed(1)}" y1="${yHigh.toFixed(1)}" x2="${x.toFixed(1)}" y2="${yLow.toFixed(1)}" stroke="${color}" stroke-width="1.1" opacity="0.9"/>
      <rect x="${(x - bw / 2).toFixed(1)}" y="${bodyTop.toFixed(1)}" width="${bw.toFixed(1)}" height="${bodyH.toFixed(1)}" fill="${color}" rx="0.8"/>
      <rect x="${(x - bw / 2).toFixed(1)}" y="${volY.toFixed(1)}" width="${bw.toFixed(1)}" height="${volH.toFixed(1)}" fill="rgba(255,255,255,0.14)" rx="0.5"/>
    `;
  });

  const last = candles[candles.length - 1];
  const lastY = yFor(last.close);

  return `
    <svg class="td-chart-svg" viewBox="0 0 ${width} ${height}" preserveAspectRatio="none" aria-hidden="true">
      <g stroke="rgba(255,255,255,0.045)" stroke-width="1">
        <line x1="0" y1="36" x2="${width}" y2="36"/>
        <line x1="0" y1="76" x2="${width}" y2="76"/>
        <line x1="0" y1="116" x2="${width}" y2="116"/>
        <line x1="0" y1="156" x2="${width}" y2="156"/>
        <line x1="90" y1="0" x2="90" y2="${chartBottom}"/>
        <line x1="180" y1="0" x2="180" y2="${chartBottom}"/>
        <line x1="270" y1="0" x2="270" y2="${chartBottom}"/>
        <line x1="360" y1="0" x2="360" y2="${chartBottom}"/>
        <line x1="450" y1="0" x2="450" y2="${chartBottom}"/>
        <line x1="540" y1="0" x2="540" y2="${chartBottom}"/>
      </g>
      <line x1="0" y1="${lastY.toFixed(1)}" x2="${width}" y2="${lastY.toFixed(1)}" stroke="rgba(107,26,255,0.55)" stroke-width="1" stroke-dasharray="3 3"/>
      ${bars}
    </svg>
  `;
}

export function TerminalDashboard({ id = 'usecase-terminal', showAssetHistory = true }) {
  return `
    <div class="td-shell" id="${id}" data-terminal-dashboard>
      <!-- Top Bar -->
      <div class="td-topbar">
        <div class="td-topbar__left">
          <div class="td-brand">
            ${GoPocketLogo({ height: 17, showZap: true })}
          </div>
          <div class="td-tabs" role="tablist" aria-label="Use case terminal tabs">
            <button type="button" class="td-tab is-active" data-td-tab="Watchlist">Watchlist</button>
            <button type="button" class="td-tab" data-td-tab="Option Chain">Option Chain</button>
            <button type="button" class="td-tab" data-td-tab="Positions">Positions</button>
            <button type="button" class="td-tab" data-td-tab="Funds">Funds</button>
          </div>
        </div>
        <div class="td-topbar__right">
          <span class="td-pill-select mono">NSE · BSE · MCX</span>
          <span class="td-pill-select mono">Demo ₹4,85,200</span>
          <span class="td-user">
            <span class="td-avatar" aria-hidden="true">GP</span>
            <span>Demo Terminal</span>
          </span>
        </div>
      </div>

      <!-- Market Cards Row -->
      <div class="td-indices">
        ${MARKET_CARDS.map((card, i) => {
          const meta = SYMBOLS[card.sym] || { base: 1000, prevClose: 1000 };
          const chg = meta.base - meta.prevClose;
          const pct = meta.prevClose ? (chg / meta.prevClose) * 100 : 0;
          const up = chg >= 0;
          return `
            <button type="button" class="td-index-card ${i === 3 ? 'is-selected' : ''}" data-td-card="${card.sym}" style="text-align:left;cursor:pointer;">
              <div class="td-index-card__mid">
                <div>
                  <div class="td-index-name">${card.name} <span class="td-exch mono">${card.exchange}</span></div>
                  <div class="td-index-price mono" data-td-price="${card.sym}">${priceFmt.format(meta.base)}</div>
                </div>
                <div class="td-index-right">
                  <div class="td-index-pct mono ${up ? 'is-up' : 'is-down'}" data-td-chg="${card.sym}">${up ? '+' : ''}${priceFmt.format(chg)} (${up ? '+' : ''}${pct.toFixed(2)}%)</div>
                  <div class="td-index-sub mono">Vol ${card.vol}</div>
                </div>
              </div>
            </button>
          `;
        }).join('')}
      </div>

      <!-- Market Statistics Strip -->
      <div class="td-stats-strip">
        <div class="td-stat"><span class="td-stat__label">Stock Code</span><span class="td-stat__val mono" id="td-stat-sym">SBIN</span></div>
        <div class="td-stat"><span class="td-stat__label">Previous Close</span><span class="td-stat__val mono" id="td-stat-prev">—</span></div>
        <div class="td-stat"><span class="td-stat__label">Open</span><span class="td-stat__val mono" id="td-stat-open">—</span></div>
        <div class="td-stat"><span class="td-stat__label">High</span><span class="td-stat__val mono is-up" id="td-stat-high">—</span></div>
        <div class="td-stat"><span class="td-stat__label">Low</span><span class="td-stat__val mono is-down" id="td-stat-low">—</span></div>
        <div class="td-stat"><span class="td-stat__label">Change %</span><span class="td-stat__val mono is-up" id="td-stat-pct">—</span></div>
        <div class="td-stat"><span class="td-stat__label">Market Price</span><span class="td-stat__val mono is-brand" id="td-stat-ltp">—</span></div>
        <div class="td-stat"><span class="td-stat__label">Feed</span><span class="td-stat__val mono is-brand">LIVE DEMO</span></div>
      </div>

      <!-- Main Workspace: Chart + Trading Setup -->
      <div class="td-workspace">
        <div class="td-chart-pane">
          <div class="td-chart-header">
            <div class="td-chart-title">
              <span class="td-pair mono" id="td-chart-pair">SBIN · NSE</span>
              <span class="td-indicators mono">
                <span>CANDLES</span>
                <span>LIVE</span>
              </span>
            </div>
            <div class="td-chart-controls">
              <div class="td-timeframes mono" id="td-timeframes">
                <button type="button" data-td-range="1D">1D</button>
                <button type="button" data-td-range="5D">5D</button>
                <button type="button" data-td-range="1M" class="is-active">1M</button>
                <button type="button" data-td-range="6M">6M</button>
                <button type="button" data-td-range="1Y">1Y</button>
                <button type="button" data-td-range="ALL">ALL</button>
              </div>
            </div>
          </div>

          <div class="td-chart-body">
            <div class="td-drawbar" aria-hidden="true">
              <span class="td-draw-icon" title="Replay">${ZapIcons.replay}</span>
              <span class="td-draw-icon" title="Trend line">${ZapIcons.line}</span>
              <span class="td-draw-icon" title="Layout">${ZapIcons.layoutGrid}</span>
              <span class="td-draw-icon" title="Edit / Drawing">${ZapIcons.edit}</span>
              <span class="td-draw-icon" title="Text / T">${ZapIcons.text}</span>
              <span class="td-draw-icon" title="Measure">${ZapIcons.measure}</span>
              <span class="td-draw-icon" title="Search">${ZapIcons.search}</span>
              <span class="td-draw-icon" title="Magnet / Snap">${ZapIcons.magnet}</span>
            </div>
            <div class="td-chart-canvas-wrap">
              <div class="td-chart-svg-host" id="td-chart-svg-host"></div>
              <div class="td-chart-yaxis mono" id="td-chart-yaxis">
                <span>—</span><span>—</span><span class="td-price-pill">—</span><span>—</span><span>—</span>
              </div>
            </div>
          </div>
        </div>

        <div class="td-setup-pane">
          <div class="td-setup-title">TRADING SETUP</div>
          <div class="td-field">
            <label class="td-field__label">Stock Code</label>
            <div class="td-input mono" id="td-setup-sym">SBIN</div>
          </div>
          <div class="td-order-tabs">
            <button type="button" class="td-order-tab is-active" data-td-mode="Regular">Regular Order</button>
            <button type="button" class="td-order-tab" data-td-mode="Conditional">Conditional Order</button>
          </div>
          <div class="td-field">
            <label class="td-field__label">Order Type</label>
            <div class="td-order-types mono">
              <button type="button" class="is-active" data-td-otype="Market">Market</button>
              <button type="button" data-td-otype="Limit">Limit</button>
            </div>
          </div>
          <div class="td-setup-row">
            <div class="td-field">
              <label class="td-field__label">Set Price</label>
              <div class="td-input mono" id="td-setup-price">—</div>
            </div>
            <div class="td-field">
              <label class="td-field__label">Quantity</label>
              <div class="td-stepper mono">
                <button type="button" id="td-qty-minus" aria-label="Decrease quantity">−</button>
                <span id="td-qty-val">1</span>
                <button type="button" id="td-qty-plus" aria-label="Increase quantity">+</button>
              </div>
            </div>
          </div>
          <div class="td-action-row">
            <button type="button" class="td-buy-btn" data-td-place="BUY">Buy</button>
            <button type="button" class="td-sell-btn" data-td-place="SELL">Sell</button>
          </div>
          <div class="td-order-feedback mono" id="td-order-feedback" style="font-size:9px;color:#b892ff;min-height:13px;"></div>

          ${
            showAssetHistory
              ? `
            <div class="td-history-mini">
              <div class="td-history-mini__title" id="td-mini-title">DAY P&amp;L SUMMARY</div>
              <div class="td-history-mini__row">
                <span id="td-mini-label">Unrealized P&amp;L</span>
                <span class="mono is-up" id="td-mini-val">+₹18,450.00</span>
              </div>
            </div>
          `
              : ''
          }
        </div>
      </div>
    </div>
  `;
}

let ucCleanup = null;

export function initTerminalLiveCharts() {
  ucCleanup?.();
  const root = document.getElementById('usecase-terminal');
  if (!root) return;

  let activeSym = 'SBIN';
  let activeRange = '1M';
  let bars = [];
  let chartSub = null;
  const cardSubs = [];

  const svgHost = root.querySelector('#td-chart-svg-host');
  const yAxis = root.querySelector('#td-chart-yaxis');

  function updateStatsAndAxis(bar) {
    if (!bar) return;
    const meta = SYMBOLS[activeSym] || { prevClose: bar.open, exchange: 'NSE' };
    const chg = bar.close - meta.prevClose;
    const pct = meta.prevClose ? (chg / meta.prevClose) * 100 : 0;
    const set = (id, v) => { const el = root.querySelector(id); if (el) el.textContent = v; };
    set('#td-stat-sym', activeSym);
    set('#td-stat-prev', `₹${priceFmt.format(meta.prevClose)}`);
    set('#td-stat-open', `₹${priceFmt.format(bar.open)}`);
    set('#td-stat-high', `₹${priceFmt.format(bar.high)}`);
    set('#td-stat-low', `₹${priceFmt.format(bar.low)}`);
    set('#td-stat-ltp', `₹${priceFmt.format(bar.close)}`);
    set('#td-setup-sym', activeSym);
    set('#td-setup-price', `₹${priceFmt.format(bar.close)}`);
    set('#td-chart-pair', `${activeSym} · ${meta.exchange}`);

    const pctEl = root.querySelector('#td-stat-pct');
    if (pctEl) {
      pctEl.textContent = `${chg >= 0 ? '+' : ''}${pct.toFixed(2)}%`;
      pctEl.classList.toggle('is-up', chg >= 0);
      pctEl.classList.toggle('is-down', chg < 0);
    }

    if (yAxis && bars.length) {
      let minP = Infinity;
      let maxP = -Infinity;
      bars.forEach((b) => { if (b.low < minP) minP = b.low; if (b.high > maxP) maxP = b.high; });
      const mid = (maxP + minP) / 2;
      yAxis.innerHTML = `
        <span>${priceFmt.format(maxP)}</span>
        <span>${priceFmt.format((maxP + mid) / 2)}</span>
        <span class="td-price-pill">${priceFmt.format(bar.close)}</span>
        <span>${priceFmt.format((minP + mid) / 2)}</span>
        <span>${priceFmt.format(minP)}</span>
      `;
    }
  }

  function loadUseCaseChart(sym, range) {
    activeSym = sym;
    activeRange = range;
    chartSub?.unsubscribe?.();

    const raw = feed.getHistory(sym, '5m', range);
    bars = raw.slice(-54);
    if (svgHost) svgHost.innerHTML = renderCandlesSvg(bars);
    updateStatsAndAxis(bars[bars.length - 1]);

    chartSub = feed.subscribe(sym, '5m', (tick) => {
      if (!bars.length) return;
      const last = bars[bars.length - 1];
      if (tick.timestamp === last.timestamp) {
        bars[bars.length - 1] = tick;
      } else {
        bars.push(tick);
        if (bars.length > 54) bars.shift();
      }
      if (svgHost) svgHost.innerHTML = renderCandlesSvg(bars);
      updateStatsAndAxis(tick);
    });
  }

  loadUseCaseChart(activeSym, activeRange);

  // Live ticks for the 4 top market cards
  MARKET_CARDS.forEach((c) => {
    const sub = feed.subscribe(c.sym, '5m', (tick) => {
      const meta = SYMBOLS[c.sym] || { prevClose: tick.open };
      const chg = tick.close - meta.prevClose;
      const pct = meta.prevClose ? (chg / meta.prevClose) * 100 : 0;
      const up = chg >= 0;
      const pEl = root.querySelector(`[data-td-price="${c.sym}"]`);
      const cEl = root.querySelector(`[data-td-chg="${c.sym}"]`);
      if (pEl) pEl.textContent = priceFmt.format(tick.close);
      if (cEl) {
        cEl.textContent = `${up ? '+' : ''}${priceFmt.format(chg)} (${up ? '+' : ''}${pct.toFixed(2)}%)`;
        cEl.classList.toggle('is-up', up);
        cEl.classList.toggle('is-down', !up);
      }
    });
    cardSubs.push(sub);
  });

  // Interactive card click
  root.querySelectorAll('[data-td-card]').forEach((btn) => {
    btn.addEventListener('click', () => {
      root.querySelectorAll('[data-td-card]').forEach((b) => b.classList.remove('is-selected'));
      btn.classList.add('is-selected');
      loadUseCaseChart(btn.getAttribute('data-td-card'), activeRange);
    });
  });

  // Interactive timeframe click
  root.querySelectorAll('[data-td-range]').forEach((btn) => {
    btn.addEventListener('click', () => {
      root.querySelectorAll('[data-td-range]').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      loadUseCaseChart(activeSym, btn.getAttribute('data-td-range'));
    });
  });

  // Interactive top tabs
  const TAB_INFO = {
    Watchlist: ['DAY P&L SUMMARY', 'Unrealized P&L', '+₹18,450.00'],
    'Option Chain': ['NIFTY 25900 CE', 'Open Interest', '31.2L · IV 13.4%'],
    Positions: ['OPEN POSITIONS', 'Net Qty', '50 · +₹4,120.00'],
    Funds: ['AVAILABLE MARGIN', 'Free Cash', '₹4,85,200.00'],
  };
  root.querySelectorAll('[data-td-tab]').forEach((tab) => {
    tab.addEventListener('click', () => {
      root.querySelectorAll('[data-td-tab]').forEach((t) => t.classList.remove('is-active'));
      tab.classList.add('is-active');
      const info = TAB_INFO[tab.getAttribute('data-td-tab')];
      if (info) {
        const tEl = root.querySelector('#td-mini-title');
        const lEl = root.querySelector('#td-mini-label');
        const vEl = root.querySelector('#td-mini-val');
        if (tEl) tEl.textContent = info[0];
        if (lEl) lEl.textContent = info[1];
        if (vEl) vEl.textContent = info[2];
      }
    });
  });

  // Trading Setup controls
  root.querySelectorAll('[data-td-mode]').forEach((b) => {
    b.addEventListener('click', () => {
      root.querySelectorAll('[data-td-mode]').forEach((x) => x.classList.remove('is-active'));
      b.classList.add('is-active');
    });
  });
  root.querySelectorAll('[data-td-otype]').forEach((b) => {
    b.addEventListener('click', () => {
      root.querySelectorAll('[data-td-otype]').forEach((x) => x.classList.remove('is-active'));
      b.classList.add('is-active');
    });
  });

  const qtyEl = root.querySelector('#td-qty-val');
  root.querySelector('#td-qty-minus')?.addEventListener('click', () => {
    const q = Math.max(1, parseInt(qtyEl?.textContent || '1', 10) - 1);
    if (qtyEl) qtyEl.textContent = String(q);
  });
  root.querySelector('#td-qty-plus')?.addEventListener('click', () => {
    const q = parseInt(qtyEl?.textContent || '1', 10) + 1;
    if (qtyEl) qtyEl.textContent = String(q);
  });

  const fbEl = root.querySelector('#td-order-feedback');
  root.querySelectorAll('[data-td-place]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const side = btn.getAttribute('data-td-place');
      const q = qtyEl?.textContent || '1';
      if (fbEl) fbEl.textContent = `Demo ${side} ${q} × ${activeSym} queued`;
    });
  });

  // Listen for UseCases left-panel selection
  const onUcRange = (e) => {
    if (e.detail?.timeframe) {
      root.querySelectorAll('[data-td-range]').forEach((b) => {
        b.classList.toggle('is-active', b.getAttribute('data-td-range') === e.detail.timeframe);
      });
      loadUseCaseChart(activeSym, e.detail.timeframe);
    }
  };
  document.addEventListener('gp:uc-timeframe', onUcRange);

  ucCleanup = () => {
    chartSub?.unsubscribe?.();
    cardSubs.forEach((s) => s?.unsubscribe?.());
    document.removeEventListener('gp:uc-timeframe', onUcRange);
  };
}
