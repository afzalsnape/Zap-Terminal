import { feed, SYMBOLS } from '../feed/DataFeed.js';

const priceFmt = new Intl.NumberFormat('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

function miniCandleSvg(bars) {
  if (!bars || !bars.length) return '';
  const w = 300;
  const h = 110;
  let minP = Infinity;
  let maxP = -Infinity;
  bars.forEach((b) => { if (b.low < minP) minP = b.low; if (b.high > maxP) maxP = b.high; });
  const pad = Math.max(0.5, (maxP - minP) * 0.12);
  minP -= pad;
  maxP += pad;
  const yFor = (p) => h - 10 - ((p - minP) / (maxP - minP)) * (h - 20);
  const step = w / bars.length;

  return `<svg viewBox="0 0 ${w} ${h}" class="zwv-mini-svg" preserveAspectRatio="none" aria-hidden="true">
    ${bars
      .map((b, i) => {
        const x = i * step + step * 0.5;
        const up = b.close >= b.open;
        const color = up ? '#089981' : '#131722';
        const top = Math.min(yFor(b.open), yFor(b.close));
        const bh = Math.max(2, Math.abs(yFor(b.close) - yFor(b.open)));
        const bw = Math.max(2, step * 0.55);
        return `<line x1="${x.toFixed(1)}" y1="${yFor(b.high).toFixed(1)}" x2="${x.toFixed(1)}" y2="${yFor(b.low).toFixed(1)}" stroke="${color}" stroke-width="1"/><rect x="${(x - bw / 2).toFixed(1)}" y="${top.toFixed(1)}" width="${bw.toFixed(1)}" height="${bh.toFixed(1)}" fill="${color}"/>`;
      })
      .join('')}
  </svg>`;
}

const STRIKES = [25700, 25750, 25800, 25850, 25900, 25950, 26000, 26050, 26100];

function renderOptionsDesk() {
  const spot = SYMBOLS.NIFTY.base;
  return `
    <div class="zwv-pane">
      <div class="zwv-head">
        <div><strong>Option Chain · NIFTY</strong> <span class="zwv-sub mono">Expiry 15 Dec · Spot ${priceFmt.format(spot)}</span></div>
        <span class="zwv-badge mono">PCR 1.20 · Lot 65</span>
      </div>
      <div class="zwv-table-wrap">
        <table class="zwv-table mono">
          <thead>
            <tr><th>Call OI</th><th>Call LTP</th><th>Strike</th><th>Put LTP</th><th>Put OI</th></tr>
          </thead>
          <tbody>
            ${STRIKES.map((k, idx) => {
              const dist = k - spot;
              const callLtp = Math.max(12.5, (spot - k) + 145 - idx * 8).toFixed(2);
              const putLtp = Math.max(14.2, (k - spot) + 140 - (8 - idx) * 7).toFixed(2);
              const atm = Math.abs(dist) < 35;
              return `<tr class="${atm ? 'is-atm' : ''}">
                <td class="is-up">${(18.4 + idx * 4.2).toFixed(1)}L</td>
                <td><strong>₹${callLtp}</strong></td>
                <td class="zwv-strike">${k}</td>
                <td><strong>₹${putLtp}</strong></td>
                <td class="is-down">${(22.1 + (8 - idx) * 3.8).toFixed(1)}L</td>
              </tr>`;
            }).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function renderScalper() {
  const ltp = SYMBOLS.NIFTY.base;
  return `
    <div class="zwv-pane">
      <div class="zwv-head">
        <div><strong>Scalper · One-Tap Execution</strong></div>
        <span class="zwv-badge mono">0.2ms Demo</span>
      </div>
      <div class="zwv-scalp-box">
        <div class="zwv-scalp-row">
          <span>NIFTY 25900 CE</span>
          <strong class="mono is-up">₹183.50</strong>
        </div>
        <div class="zwv-scalp-row">
          <span>NIFTY 25900 PE</span>
          <strong class="mono is-down">₹113.90</strong>
        </div>
        <div class="zwv-scalp-lots mono">
          <span>Lots:</span>
          <button type="button" class="zwv-lot-btn is-active" data-zwv-lot="1">1</button>
          <button type="button" class="zwv-lot-btn" data-zwv-lot="2">2</button>
          <button type="button" class="zwv-lot-btn" data-zwv-lot="5">5</button>
          <button type="button" class="zwv-lot-btn" data-zwv-lot="10">10</button>
        </div>
        <div class="zwv-scalp-btns">
          <button type="button" class="zwv-btn zwv-btn--buy" data-zwv-scalp="Buy CE">Buy CE</button>
          <button type="button" class="zwv-btn zwv-btn--sell" data-zwv-scalp="Buy PE">Buy PE</button>
        </div>
        <button type="button" class="zwv-btn zwv-btn--exit" data-zwv-scalp="Exit All">Exit All ⚡</button>
        <div class="zwv-feedback mono" id="zwv-scalp-fb">Spot: ${priceFmt.format(ltp)} · Ready</div>
      </div>
    </div>
  `;
}

const STRAT_PRESETS = {
  'Bull Call Spread': {
    legs: [['B', '25,900 CE', '₹183.50'], ['S', '26,100 CE', '₹72.20']],
    badge: '2 Legs',
    path: 'M16 86 L95 86 L165 24 L244 24',
    fill: 'M16 86 L95 86 L165 24 L244 24 L244 62 L16 62 Z',
    fillColor: 'rgba(8,153,129,0.14)',
    stroke: '#089981',
    stats: [['Max Profit', '+₹7,066', 'is-up'], ['Max Loss', '-₹5,934', 'is-down'], ['Breakeven', '25,991', ''], ['Margin', '₹44,418', '']],
  },
  'Bear Put Spread': {
    legs: [['B', '25,700 PE', '₹168.40'], ['S', '25,500 PE', '₹78.30']],
    badge: '2 Legs',
    path: 'M16 24 L95 24 L165 86 L244 86',
    fill: 'M16 24 L95 24 L165 86 L244 86 L244 62 L16 62 Z',
    fillColor: 'rgba(8,153,129,0.14)',
    stroke: '#089981',
    stats: [['Max Profit', '+₹6,220', 'is-up'], ['Max Loss', '-₹5,880', 'is-down'], ['Breakeven', '25,609', ''], ['Margin', '₹65,000', '']],
  },
  'Straddle': {
    legs: [['B', '25,900 CE', '₹183.50'], ['B', '25,900 PE', '₹172.10']],
    badge: '2 Legs',
    path: 'M16 24 L122 86 L244 24',
    fill: 'M16 24 L122 86 L244 24 L244 62 L16 62 Z',
    fillColor: 'rgba(239,68,68,0.10)',
    stroke: '#ef4444',
    stats: [['Max Profit', 'Unlimited', 'is-up'], ['Max Loss', '-₹23,100', 'is-down'], ['Breakeven', '25,544 / 26,256', ''], ['Margin', '₹1,16,000', '']],
  },
  'Iron Condor': {
    legs: [['S', '25,600 PE', '₹98.20'], ['B', '25,500 PE', '₹64.10'], ['B', '26,200 CE', '₹71.40'], ['S', '26,300 CE', '₹48.60']],
    badge: '4 Legs',
    path: 'M16 62 L70 30 L122 30 L175 62 L205 30 L244 30 L244 62 L16 62 Z',
    fill: 'M16 62 L70 30 L122 30 L175 62 L205 30 L244 30 L244 62 L16 62 Z',
    fillColor: 'rgba(139,92,246,0.14)',
    stroke: '#6b1aff',
    stats: [['Max Profit', '+₹3,640', 'is-up'], ['Max Loss', '-₹4,360', 'is-down'], ['Breakeven', '25,614 / 26,186', ''], ['Margin', '₹52,000', '']],
  },
};

function renderStrategyBuilder() {
  return `
    <div class="zwv-pane" id="zwv-strat-pane">
      <div class="zwv-head">
        <div><strong id="zwv-strat-title">Strategy Builder · Bull Call Spread</strong></div>
        <span class="zwv-badge mono" id="zwv-strat-badge">2 Legs</span>
      </div>
      <div class="zwv-strat-presets" role="group" aria-label="Strategy presets">
        ${Object.keys(STRAT_PRESETS).map((name, i) => `<button type="button" class="zwv-preset-btn ${i === 0 ? 'is-active' : ''}" data-strat-preset="${name}">${name}</button>`).join('')}
      </div>
      <div class="zwv-strat-legs mono" id="zwv-strat-legs"></div>
      <svg viewBox="0 0 260 110" class="zwv-payoff-svg" aria-hidden="true">
        <line x1="10" y1="62" x2="250" y2="62" stroke="#cbd5e1" stroke-dasharray="3 3"/>
        <path id="zwv-payoff-fill" fill="rgba(8,153,129,0.14)"/>
        <path id="zwv-payoff-line" fill="none" stroke="#089981" stroke-width="2.2"/>
        <circle id="zwv-payoff-dot" cx="122" cy="62" r="3.5" fill="#6b1aff"/>
      </svg>
      <div class="zwv-strat-stats mono" id="zwv-strat-stats"></div>
      <button type="button" class="zwv-btn zwv-btn--brand" data-zwv-scalp="Strategy Basket">Trade All (Demo)</button>
      <div class="zwv-feedback mono" id="zwv-scalp-fb"></div>
    </div>
  `;
}

function applyStratPreset(name) {
  const p = STRAT_PRESETS[name];
  if (!p) return;
  const title = document.getElementById('zwv-strat-title');
  const badge = document.getElementById('zwv-strat-badge');
  const legs = document.getElementById('zwv-strat-legs');
  const stats = document.getElementById('zwv-strat-stats');
  const line = document.getElementById('zwv-payoff-line');
  const fill = document.getElementById('zwv-payoff-fill');
  if (title) title.textContent = `Strategy Builder · ${name}`;
  if (badge) badge.textContent = p.badge;
  if (legs) legs.innerHTML = p.legs.map(([side, s, price]) => `<div class="zwv-leg"><span class="zwv-tag ${side === 'B' ? 'zwv-tag--buy' : 'zwv-tag--sell'}">${side}</span> ${s} · ${price}</div>`).join('');
  if (stats) stats.innerHTML = p.stats.map(([label, val, cls]) => `<div><span>${label}</span><strong class="${cls}">${val}</strong></div>`).join('');
  if (line) { line.setAttribute('d', p.path); line.setAttribute('stroke', p.stroke); }
  if (fill) { fill.setAttribute('d', p.fill); fill.setAttribute('fill', p.fillColor); }
  document.querySelectorAll('[data-strat-preset]').forEach((b) => b.classList.toggle('is-active', b.getAttribute('data-strat-preset') === name));
}

function renderFourCharts() {
  const syms = ['NIFTY', 'BANKNIFTY', 'SENSEX', 'RELIANCE'];
  return `
    <div class="zwv-four-grid" id="zwv-four-grid">
      ${syms
        .map((sym) => {
          const meta = SYMBOLS[sym];
          const bars = feed.getHistory(sym, '5m', '1D').slice(-36);
          const last = bars[bars.length - 1]?.close ?? meta.base;
          const chg = last - meta.prevClose;
          const pct = (chg / meta.prevClose) * 100;
          const up = chg >= 0;
          return `
            <div class="zwv-four-card" data-four-sym="${sym}">
              <div class="zwv-four-head mono">
                <span><strong>${sym}</strong> · ${meta.exchange}</span>
                <span class="${up ? 'is-up' : 'is-down'}">${priceFmt.format(last)} (${up ? '+' : ''}${pct.toFixed(2)}%)</span>
              </div>
              <div class="zwv-four-chart" data-four-host="${sym}">${miniCandleSvg(bars)}</div>
            </div>
          `;
        })
        .join('')}
    </div>
  `;
}

function renderHeatmap() {
  const syms = ['NIFTY', 'BANKNIFTY', 'SENSEX', 'RELIANCE', 'HDFCBANK', 'ICICIBANK', 'AXISBANK', 'BAJFINANCE', 'TCS', 'INFY', 'SBIN', 'LT'];
  return `
    <div class="zwv-heatmap-wrap">
      <div class="zwv-head">
        <div><strong>NSE / BSE Market Heatmap</strong> <span class="zwv-sub">Click any tile to load chart</span></div>
        <span class="zwv-badge mono">Live Demo</span>
      </div>
      <div class="zwv-heatmap-grid">
        ${syms
          .map((sym) => {
            const m = SYMBOLS[sym];
            const chg = m.base - m.prevClose;
            const pct = (chg / m.prevClose) * 100;
            const up = chg >= 0;
            return `
              <button type="button" class="zwv-heat-tile ${up ? 'is-up' : 'is-down'}" data-heat-sym="${sym}">
                <span class="zwv-heat-sym">${sym}</span>
                <span class="zwv-heat-price mono">${priceFmt.format(m.base)}</span>
                <span class="zwv-heat-pct mono">${up ? '+' : ''}${pct.toFixed(2)}%</span>
              </button>
            `;
          })
          .join('')}
      </div>
    </div>
  `;
}

let fourSubs = [];

export function activateWorkspaceTab(tabName) {
  const overlay = document.getElementById('zap-workspace-overlay');
  const sideOverlay = document.getElementById('zap-side-overlay');
  const chartCol = document.querySelector('.zap-chartcol');
  const sidePanel = document.querySelector('.zap-side');
  if (!overlay || !sideOverlay || !chartCol || !sidePanel) return;

  fourSubs.forEach((s) => s?.unsubscribe?.());
  fourSubs = [];

  if (tabName === 'NSE' || tabName === 'Watchlist driven') {
    overlay.hidden = true;
    overlay.innerHTML = '';
    sideOverlay.hidden = true;
    sideOverlay.innerHTML = '';
    chartCol.hidden = false;
    sidePanel.hidden = false;
    return;
  }

  if (tabName === 'Four charts') {
    sidePanel.hidden = true;
    chartCol.hidden = true;
    sideOverlay.hidden = true;
    overlay.hidden = false;
    overlay.innerHTML = renderFourCharts();
    ['NIFTY', 'BANKNIFTY', 'SENSEX', 'RELIANCE'].forEach((sym) => {
      const bars = feed.getHistory(sym, '5m', '1D').slice(-36);
      const sub = feed.subscribe(sym, '5m', (tick) => {
        const last = bars[bars.length - 1];
        if (last && tick.timestamp === last.timestamp) bars[bars.length - 1] = tick;
        else { bars.push(tick); if (bars.length > 36) bars.shift(); }
        const host = overlay.querySelector(`[data-four-host="${sym}"]`);
        if (host) host.innerHTML = miniCandleSvg(bars);
      });
      fourSubs.push(sub);
    });
    return;
  }

  if (tabName === 'Heatmap') {
    sidePanel.hidden = true;
    chartCol.hidden = true;
    sideOverlay.hidden = true;
    overlay.hidden = false;
    overlay.innerHTML = renderHeatmap();
    overlay.querySelectorAll('[data-heat-sym]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const sym = btn.getAttribute('data-heat-sym');
        document.dispatchEvent(new CustomEvent('gp:switch-symbol', { detail: { symbol: sym } }));
        document.querySelector('[data-workspace-tab="NSE"]')?.click();
      });
    });
    return;
  }

  // Left-panel modes paired with the live TradingChart on the right!
  overlay.hidden = true;
  overlay.innerHTML = '';
  chartCol.hidden = false;
  sidePanel.hidden = false;
  sideOverlay.hidden = false;

  if (tabName === 'Options desk') {
    sideOverlay.innerHTML = renderOptionsDesk();
  } else if (tabName === 'Scalper') {
    sideOverlay.innerHTML = renderScalper();
  } else if (tabName === 'Strategy builder') {
    sideOverlay.innerHTML = renderStrategyBuilder();
    applyStratPreset('Bull Call Spread');
    sideOverlay.querySelectorAll('[data-strat-preset]').forEach((b) => {
      b.addEventListener('click', () => applyStratPreset(b.getAttribute('data-strat-preset')));
    });
  }

  sideOverlay.querySelectorAll('[data-zwv-lot]').forEach((b) => {
    b.addEventListener('click', () => {
      sideOverlay.querySelectorAll('[data-zwv-lot]').forEach((x) => x.classList.remove('is-active'));
      b.classList.add('is-active');
    });
  });

  sideOverlay.querySelectorAll('[data-zwv-scalp]').forEach((b) => {
    b.addEventListener('click', () => {
      const fb = sideOverlay.querySelector('#zwv-scalp-fb');
      if (fb) fb.textContent = `Demo ${b.getAttribute('data-zwv-scalp')} executed`;
    });
  });
}

export function disposeWorkspaceViews() {
  fourSubs.forEach((s) => s?.unsubscribe?.());
  fourSubs = [];
}
