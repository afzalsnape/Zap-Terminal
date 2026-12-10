import { GoPocketLogo } from './Icons.js';

const MARKET_CARDS = [
  { name: 'NIFTY 50', exchange: 'NSE', price: '24,618.45', change: '+142.30 (+0.58%)', positive: true, vol: '28.4Cr' },
  { name: 'SENSEX', exchange: 'BSE', price: '81,526.14', change: '+468.85 (+0.58%)', positive: true, vol: '19.1Cr' },
  { name: 'BANKNIFTY', exchange: 'NSE', price: '52,840.20', change: '-118.40 (-0.22%)', positive: false, vol: '14.6Cr' },
  { name: 'FINNIFTY', exchange: 'NSE', price: '24,105.75', change: '+88.15 (+0.37%)', positive: true, vol: '6.8Cr' },
];

const STATS_STRIP = [
  { label: 'Stock Code', value: 'SBIN-EQ', cls: '' },
  { label: 'Previous Close', value: '₹1,012.15', cls: '' },
  { label: 'Open', value: '₹1,014.00', cls: '' },
  { label: 'High', value: '₹1,028.40', cls: 'is-up' },
  { label: 'Low', value: '₹1,009.60', cls: 'is-down' },
  { label: 'Volume', value: '1,42,89,410', cls: '' },
  { label: 'Change %', value: '+1.15%', cls: 'is-up' },
  { label: 'Market Status', value: 'OPEN · NSE', cls: 'is-brand' },
];

function generateInitialCandles(count = 54, seedOffset = 0) {
  const candles = [];
  let price = 1012 + seedOffset * 1.4;
  for (let i = 0; i < count; i++) {
    const wave = Math.sin((i + seedOffset) * 0.28) * 3.4 + Math.cos((i + seedOffset) * 0.14) * 2.1;
    const drift = (((i * 37 + seedOffset * 13) % 11) - 5) * 0.42;
    const open = price;
    const close = Math.max(1004, Math.min(1030, open + wave * 0.35 + drift));
    const high = Math.max(open, close) + 0.8 + ((i * 19) % 14) * 0.15;
    const low = Math.min(open, close) - 0.8 - ((i * 23) % 14) * 0.15;
    const vol = 22 + ((i * 31 + seedOffset * 7) % 72);
    candles.push({ open, close, high, low, vol });
    price = close;
  }
  return candles;
}

export function renderCandlesSvg(candles) {
  const width = 620;
  const height = 220;
  const chartBottom = 178;
  const minP = 1002;
  const maxP = 1032;
  const yFor = (p) => chartBottom - ((p - minP) / (maxP - minP)) * (chartBottom - 16);
  const step = width / candles.length;

  let bars = '';
  const emaPoints = [];
  let ema = candles[0].close;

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

    ema = ema * 0.85 + c.close * 0.15;
    emaPoints.push(`${x.toFixed(1)},${yFor(ema).toFixed(1)}`);

    const volH = (c.vol / 100) * 28;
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
      <polyline points="${emaPoints.join(' ')}" fill="none" stroke="rgba(184,146,255,0.75)" stroke-width="1.4"/>
      <line x1="0" y1="${lastY.toFixed(1)}" x2="${width}" y2="${lastY.toFixed(1)}" stroke="rgba(107,26,255,0.55)" stroke-width="1" stroke-dasharray="3 3"/>
      ${bars}
    </svg>
  `;
}

export function TerminalDashboard({ id = 'hero-terminal', showAssetHistory = false }) {
  const candles = generateInitialCandles(54, 0);

  return `
    <div class="td-shell" id="${id}" data-terminal-dashboard>
      <!-- Top Bar -->
      <div class="td-topbar">
        <div class="td-topbar__left">
          <div class="td-brand">
            ${GoPocketLogo({ height: 17, showZap: true })}
          </div>
          <div class="td-tabs">
            <span class="td-tab is-active">Watchlist</span>
            <span class="td-tab">Option Chain</span>
            <span class="td-tab">Positions</span>
            <span class="td-tab">Funds</span>
          </div>
        </div>
        <div class="td-topbar__right">
          <span class="td-pill-select mono">NSE · BSE · MCX</span>
          <span class="td-pill-select mono">Margin ₹4,85,200</span>
          <span class="td-user">
            <span class="td-avatar" aria-hidden="true">GP</span>
            <span>Client ID: GP90221</span>
          </span>
        </div>
      </div>

      <!-- Market Cards Row -->
      <div class="td-indices">
        ${MARKET_CARDS.map(
          (card) => `
          <div class="td-index-card">
            <div class="td-index-card__mid">
              <div>
                <div class="td-index-name">${card.name} <span class="td-exch mono">${card.exchange}</span></div>
                <div class="td-index-price mono">${card.price}</div>
              </div>
              <div class="td-index-right">
                <div class="td-index-pct mono ${card.positive ? 'is-up' : 'is-down'}">${card.change}</div>
                <div class="td-index-sub mono">Vol ${card.vol}</div>
              </div>
            </div>
          </div>
        `
        ).join('')}
      </div>

      <!-- Market Statistics Strip -->
      <div class="td-stats-strip">
        ${STATS_STRIP.map(
          (item) => `
          <div class="td-stat">
            <span class="td-stat__label">${item.label}</span>
            <span class="td-stat__val mono ${item.cls}">${item.value}</span>
          </div>
        `
        ).join('')}
      </div>

      <!-- Main Workspace: Chart + Trading Setup -->
      <div class="td-workspace">
        <div class="td-chart-pane">
          <div class="td-chart-header">
            <div class="td-chart-title">
              <span class="td-pair mono">SBIN-EQ · NSE</span>
              <span class="td-indicators mono">
                <span>EMA(20)</span>
                <span>RSI(14)</span>
                <span>VOL</span>
              </span>
            </div>
            <div class="td-chart-controls">
              <div class="td-timeframes mono">
                <span>1D</span>
                <span>5D</span>
                <span>1M</span>
                <span>6M</span>
                <span>1Y</span>
                <span class="is-active">ALL</span>
              </div>
            </div>
          </div>

          <div class="td-chart-body">
            <div class="td-drawbar" aria-hidden="true">
              <span>✛</span>
              <span>╱</span>
              <span>☰</span>
              <span>✎</span>
              <span>T</span>
              <span>📏</span>
              <span>🔍</span>
              <span>🧲</span>
            </div>
            <div class="td-chart-canvas-wrap">
              <div class="td-chart-svg-host" data-chart-host>
                ${renderCandlesSvg(candles)}
              </div>
              <div class="td-chart-yaxis mono">
                <span>1,030.00</span>
                <span>1,026.00</span>
                <span class="td-price-pill">1,023.80</span>
                <span>1,018.00</span>
                <span>1,012.00</span>
                <span>1,006.00</span>
              </div>
            </div>
          </div>
        </div>

        <div class="td-setup-pane">
          <div class="td-setup-title">TRADING SETUP</div>
          <div class="td-field">
            <label class="td-field__label">Stock Code</label>
            <div class="td-input mono">SBIN-EQ</div>
          </div>
          <div class="td-order-tabs">
            <span class="td-order-tab is-active">Regular Order</span>
            <span class="td-order-tab">Conditional Order</span>
          </div>
          <div class="td-field">
            <label class="td-field__label">Order Type</label>
            <div class="td-order-types mono">
              <span class="is-active">Market</span>
              <span>Limit</span>
            </div>
          </div>
          <div class="td-setup-row">
            <div class="td-field">
              <label class="td-field__label">Set Price</label>
              <div class="td-input mono">₹1,023.80</div>
            </div>
            <div class="td-field">
              <label class="td-field__label">Quantity</label>
              <div class="td-stepper mono">
                <span>−</span>
                <span>1</span>
                <span>+</span>
              </div>
            </div>
          </div>
          <div class="td-action-row">
            <a href="https://zap.gopocket.in/" class="td-buy-btn">Buy</a>
            <a href="https://zap.gopocket.in/" class="td-sell-btn">Sell</a>
          </div>

          ${
            showAssetHistory
              ? `
            <div class="td-history-mini">
              <div class="td-history-mini__title">DAY P&amp;L SUMMARY</div>
              <div class="td-history-mini__row">
                <span>Unrealized P&amp;L</span>
                <span class="mono is-up">+₹18,450.00</span>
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

export function initTerminalLiveCharts() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hosts = Array.from(document.querySelectorAll('[data-chart-host]'));
  if (!hosts.length || prefersReduced) return;

  const state = hosts.map((_, i) => generateInitialCandles(54, i * 2));

  window.setInterval(() => {
    hosts.forEach((host, idx) => {
      const series = state[idx];
      const prev = series[series.length - 1];
      const delta = (Math.random() - 0.48) * 3.2;
      const open = prev.close;
      const close = Math.max(1004, Math.min(1029, open + delta));
      const high = Math.max(open, close) + 0.5 + Math.random() * 1.4;
      const low = Math.min(open, close) - 0.5 - Math.random() * 1.4;
      const vol = 22 + Math.random() * 72;

      series.shift();
      series.push({ open, close, high, low, vol });
      host.innerHTML = renderCandlesSvg(series);
    });
  }, 1800);
}
