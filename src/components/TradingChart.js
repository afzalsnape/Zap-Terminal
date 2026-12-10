import { ChartToolbar } from './ChartToolbar.js';

const TIMEFRAMES = ['1D', '5D', '1M', '6M', '1Y', 'ALL'];

// Realistic SBIN-EQ OHLC sample/demonstration series:
// early downward movement followed by recovery and fluctuating consolidation toward the right
function buildRealisticCandles(count = 72) {
  const candles = [];
  let price = 1024.5;

  for (let i = 0; i < count; i++) {
    let bias = 0;
    if (i < 22) {
      // Early downward movement
      bias = -0.68;
    } else if (i < 42) {
      // Bottoming & recovery
      bias = 0.52;
    } else {
      // Fluctuating movement toward the right
      bias = Math.sin(i * 0.45) * 0.65;
    }

    const noise = Math.sin(i * 1.9) * 1.15 + Math.cos(i * 3.1) * 0.85;
    const open = price;
    const close = Math.max(1002.5, Math.min(1029.5, open + bias + noise));
    const spread = Math.abs(close - open);
    const wickUp = 0.4 + ((i * 17) % 10) * 0.22 + spread * 0.25;
    const wickDown = 0.4 + ((i * 23) % 10) * 0.22 + spread * 0.25;
    const high = Math.max(open, close) + wickUp;
    const low = Math.min(open, close) - wickDown;
    const vol = 18 + ((i * 29) % 76);

    candles.push({ open, close, high, low, vol });
    price = close;
  }
  return candles;
}

export function TradingChart() {
  return `
    <div class="tchart">
      <div class="tchart__header">
        <div class="tchart__title-group">
          <span class="tchart__icon" aria-hidden="true">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 5-6"/></svg>
          </span>
          <span class="tchart__symbol mono">SBIN-EQ</span>
          <span class="tchart__exch mono">NSE</span>
          <span class="tchart__sample mono">Demo Feed</span>
        </div>

        <div class="tchart__controls">
          <div class="tchart__timeframes mono" role="group" aria-label="Chart Timeframe">
            ${TIMEFRAMES.map(
              (tf) =>
                `<button type="button" class="tchart__tf ${tf === 'ALL' ? 'is-active' : ''}" data-tf="${tf}">${tf}</button>`
            ).join('')}
          </div>
          <div class="tchart__actions" aria-hidden="true">
            <span>⌖</span>
            <span>◫</span>
            <span>⛶</span>
            <span>⚙</span>
          </div>
        </div>
      </div>

      <div class="tchart__body">
        ${ChartToolbar()}
        <div class="tchart__canvas-area" id="tchart-canvas-area">
          <canvas id="sbin-candlestick-canvas" class="tchart__canvas"></canvas>
        </div>
      </div>
    </div>
  `;
}

export function initTradingChart() {
  const canvas = document.getElementById('sbin-candlestick-canvas');
  const host = document.getElementById('tchart-canvas-area');
  if (!canvas || !host) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const candles = buildRealisticCandles(74);
  const timeLabels = ['09:30', '10:30', '11:30', '12:30', '13:30', '14:30', '15:15'];

  function draw() {
    const rect = host.getBoundingClientRect();
    const w = Math.max(300, Math.floor(rect.width));
    const h = Math.max(220, Math.floor(rect.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const axisRightW = 58;
    const axisBottomH = 24;
    const plotW = w - axisRightW;
    const plotH = h - axisBottomH;

    // Background
    ctx.fillStyle = '#050507';
    ctx.fillRect(0, 0, w, h);

    // Price axis background
    ctx.fillStyle = '#08070c';
    ctx.fillRect(plotW, 0, axisRightW, plotH);

    // Compute min/max
    let minP = Infinity;
    let maxP = -Infinity;
    candles.forEach((c) => {
      if (c.low < minP) minP = c.low;
      if (c.high > maxP) maxP = c.high;
    });
    const pad = (maxP - minP) * 0.14;
    minP -= pad;
    maxP += pad;

    const yFor = (p) => 12 + ((maxP - p) / (maxP - minP)) * (plotH - 46);

    // Grid lines
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.045)';
    ctx.lineWidth = 1;
    const hRows = 5;
    for (let r = 0; r <= hRows; r++) {
      const y = Math.round(12 + (r / hRows) * (plotH - 46)) + 0.5;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(plotW, y);
      ctx.stroke();

      // Price label
      const priceVal = maxP - (r / hRows) * (maxP - minP);
      ctx.fillStyle = '#7c7e8a';
      ctx.font = '10px "JetBrains Mono", monospace';
      ctx.textAlign = 'right';
      ctx.fillText(priceVal.toFixed(2), w - 6, y + 3);
    }

    const vCols = timeLabels.length;
    for (let c = 1; c < vCols; c++) {
      const x = Math.round((c / vCols) * plotW) + 0.5;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, plotH);
      ctx.stroke();
    }

    // Time labels
    ctx.fillStyle = '#7c7e8a';
    ctx.font = '10px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    timeLabels.forEach((lbl, idx) => {
      const x = ((idx + 0.5) / timeLabels.length) * plotW;
      ctx.fillText(lbl, x, h - 7);
    });

    // Candlesticks + Volume
    const step = plotW / candles.length;
    const bodyW = Math.max(2.5, Math.min(7, step * 0.56));

    candles.forEach((c, idx) => {
      const cx = idx * step + step * 0.5;
      const isUp = c.close >= c.open;
      const color = isUp ? '#22c55e' : '#ef4444';

      const yHigh = yFor(c.high);
      const yLow = yFor(c.low);
      const yOpen = yFor(c.open);
      const yClose = yFor(c.close);

      // Volume bar
      const volH = (c.vol / 100) * 26;
      ctx.fillStyle = isUp ? 'rgba(34, 197, 94, 0.16)' : 'rgba(239, 68, 68, 0.16)';
      ctx.fillRect(cx - bodyW / 2, plotH - volH, bodyW, volH);

      // Wick
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(cx, yHigh);
      ctx.lineTo(cx, yLow);
      ctx.stroke();

      // Body
      const top = Math.min(yOpen, yClose);
      const bodyH = Math.max(2, Math.abs(yClose - yOpen));
      ctx.fillStyle = color;
      ctx.fillRect(cx - bodyW / 2, top, bodyW, bodyH);
    });

    // Horizontal reference line + Current price marker
    const last = candles[candles.length - 1];
    const refY = Math.round(yFor(last.close)) + 0.5;

    ctx.save();
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = 'rgba(184, 146, 255, 0.55)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, refY);
    ctx.lineTo(plotW, refY);
    ctx.stroke();
    ctx.restore();

    // Price pill on right axis
    ctx.fillStyle = '#6b1aff';
    ctx.fillRect(plotW + 2, refY - 9, axisRightW - 4, 18);
    ctx.fillStyle = '#ffffff';
    ctx.font = '500 10px "JetBrains Mono", monospace';
    ctx.textAlign = 'right';
    ctx.fillText(last.close.toFixed(2), w - 6, refY + 3.5);

    // Axis border lines
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.beginPath();
    ctx.moveTo(plotW + 0.5, 0);
    ctx.lineTo(plotW + 0.5, plotH);
    ctx.moveTo(0, plotH + 0.5);
    ctx.lineTo(w, plotH + 0.5);
    ctx.stroke();
  }

  draw();
  const ro = new ResizeObserver(draw);
  ro.observe(host);

  // Timeframe button switching
  document.querySelectorAll('.tchart__tf').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tchart__tf').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      draw();
    });
  });

  // Subtle live tick on the last candle (respecting prefers-reduced-motion)
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!prefersReduced) {
    window.setInterval(() => {
      const last = candles[candles.length - 1];
      const delta = (Math.random() - 0.49) * 0.9;
      last.close = Math.max(1004, Math.min(1029, last.close + delta));
      last.high = Math.max(last.high, last.close);
      last.low = Math.min(last.low, last.close);
      draw();
    }, 1800);
  }
}
