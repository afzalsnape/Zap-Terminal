import { SectionBadge } from './Icons.js';

const G = '#22c55e', R = '#ef4444', P = '#a855f7';
// [title, description, colour, icon paths on a 24px grid, separated by |]
const FEATURES = [
  ['Bar Replay', 'Rewind and replay price action bar by bar.', G, 'M7 5v14l9-7z|M19 5v14'],
  ['Smart Exit', 'Exit signals with trailing stops.', R, 'M8 5l4 5 4-5|M12 10v9'],
  ['Chart Analysis', 'In-depth technical chart patterns.', G, 'M4 17l5-5 4 3 7-8|M4 20h16'],
  ['Technical Indicators', 'EMA, RSI, MACD and Bollinger Bands.', P, 'M4 16l4-6 4 5 4-9 4 6'],
  ['Market Trend Analysis', 'Trend detection across NSE, BSE and MCX.', R, 'M4 8l5 5 4-3 7 7|M20 12v5h-5'],
  ['Strategy Tester', 'Backtest trading strategies on history.', G, 'M7 4h10v16H7z|M10 10l2 2 3-3'],
  ['Pine Script', 'Custom strategy scripts and indicators.', P, 'M9 7l-5 5 5 5|M15 7l5 5-5 5'],
  ['Portfolio Simulation', 'Paper-trade and simulate portfolio performance.', G, 'M5 19v-7|M11 19V6|M17 19v-9|M3 19h18'],
  ['Historical Analysis', 'Deep-dive into past market data.', R, 'M4 12a8 8 0 1 0 3-6.3|M4 4v4h4|M12 8v4l3 2'],
  ['Multi Chart Layout', 'Arrange multiple charts side by side.', G, 'M4 4h7v7H4z|M13 4h7v7h-7z|M4 13h7v7H4z|M13 13h7v7h-7z'],
  ['Multiple Timeframes', '1m, 5m, 15m, 1H, 1D and beyond.', P, 'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16z|M12 8v4l3 2'],
  ['Options Desk', 'Options workspace with strikes at a glance.', G, 'M4 5h16v14H4z|M4 10h16|M12 5v14'],
  ['Scalper', 'Fast one-screen view for quick trades.', R, 'M3 12h4l2-6 4 12 2-6h6'],
  ['Watchlist', 'Track your symbols with live-style quotes.', G, 'M5 6h14|M5 12h14|M5 18h9'],
  ['Strategy Builder', 'Plan a strategy and view its payoff.', P, 'M3 16h8l4-8h6'],
  ['Heatmap', 'See market strength by colour.', R, 'M4 4h8v8H4z|M14 4h4v4h-4z|M14 10h4v8h-4z|M4 14h8v6H4z'],
  ['Option Chain', 'Calls and puts side by side.', G, 'M4 6h7|M4 12h7|M4 18h7|M13 6h7|M13 12h7|M13 18h7'],
  ['Order Ticket', 'Set up an order with key details.', R, 'M6 3h12v18l-3-2-3 2-3-2-3 2z|M9 8h6|M9 12h6'],
  ['FII / DII', 'Institutional flow data in the side panel.', P, 'M7 5v14|M17 5v14|M4 9h6|M14 14h6'],
  ['Smart Money', 'Track institutional flow and whale activity.', G, 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z|M8 12l4 4 6-6'],
  ['Quick Trade', 'One-switch order buttons on the chart.', G, 'M13 2L4.5 13.5H11L9.5 22 19 10h-6.5z'],
];

function rng(seed) {
  let s = seed >>> 0;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}

function sparkPoints(seed) {
  const r = rng(seed * 7919 + 13);
  let v = 0;
  const a = [];
  for (let i = 0; i < 30; i++) { v += r() - 0.46; a.push(v); }
  const lo = Math.min(...a), span = (Math.max(...a) - lo) || 1;
  return a.map((y, i) => `${((i / 29) * 200).toFixed(1)},${(52 - ((y - lo) / span) * 44).toFixed(1)}`).join(' ');
}

const icon = (c, paths) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths.split('|').map((d) => `<path d="${d}"/>`).join('')}</svg>`;

export function ZapInsideFeatures() {
  return `
    <section class="zif-section" id="zap-inside-features" aria-labelledby="zif-title">
      <div class="container">
        <div class="zif-header">
          ${SectionBadge('Zap Inside Features')}
          <h2 id="zif-title" class="heading-h2 zif-title">Powerful Tools Inside Zap Terminal</h2>
          <p class="section-sub zif-sub">
            Everything you need to analyse, plan, and execute trades — all inside one terminal.
          </p>
        </div>
        <div class="zif-field" id="zif-field">
          ${FEATURES.map(([t, d, c, p], i) => `
            <article class="zif-b" tabindex="0" aria-label="${t}: ${d}" style="--i:${i};--c:${c}">
              <span class="zif-b__icon">${icon(c, p)}</span>
              <span class="zif-b__info">
                <span class="zif-b__title">${t}</span>
                <svg class="zif-b__spark" viewBox="0 0 200 60" preserveAspectRatio="none" aria-hidden="true"><polyline pathLength="1" points="${sparkPoints(i + 1)}" fill="none" stroke="${c}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/></svg>
                <span class="zif-b__desc">${d}</span>
              </span>
            </article>`).join('')}
        </div>
        <p class="zif-hint">Hover or tap a bubble to explore each tool</p>
      </div>
    </section>
  `;
}

let zifCleanup = null;

export function disposeZapInsideFeatures() {
  if (zifCleanup) zifCleanup();
  zifCleanup = null;
}

export function initZapInsideFeatures() {
  disposeZapInsideFeatures();
  const field = document.getElementById('zif-field');
  if (!field) return;
  const els = [...field.querySelectorAll('.zif-b')];
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const rand = rng(42);
  const radii = els.map(() => 44 + rand() * 24);
  const cleanups = [];
  const on = (t, ev, fn) => { t.addEventListener(ev, fn); cleanups.push(() => t.removeEventListener(ev, fn)); };
  let W = 0, H = 0, aR = 0, act = null, raf = 0, budget = 0, bs = [];

  function step(k) {
    let m = 0;
    for (const b of bs) {
      b.px = b.x; b.py = b.y;
      const t = b === act ? aR : b.r0;
      b.r = Math.abs(t - b.r) > 0.2 ? b.r + (t - b.r) * k : t;
      b.x += (W / 2 - b.x) * 0.004;
      b.y += (H / 2 - b.y) * 0.007;
    }
    for (let it = 0; it < 4; it++) {
      for (let i = 0; i < bs.length; i++) {
        for (let j = i + 1; j < bs.length; j++) {
          const a = bs[i], c = bs[j];
          const dx = c.x - a.x, dy = c.y - a.y, d = Math.hypot(dx, dy) || 0.01, min = a.r + c.r + 6;
          if (d < min) {
            const p = (min - d) / d, wa = (c.r * c.r) / (a.r * a.r + c.r * c.r);
            a.x -= dx * p * wa; a.y -= dy * p * wa;
            c.x += dx * p * (1 - wa); c.y += dy * p * (1 - wa);
          }
        }
      }
    }
    for (const b of bs) {
      b.x = Math.max(b.r, Math.min(W - b.r, b.x));
      b.y = Math.max(b.r, Math.min(H - b.r, b.y));
      m += Math.abs(b.x - b.px) + Math.abs(b.y - b.py) + Math.abs((b === act ? aR : b.r0) - b.r);
    }
    return m;
  }

  function draw() {
    for (const b of bs) {
      const s = b.el.style;
      s.width = s.height = `${b.r * 2}px`;
      s.transform = `translate(${b.x - b.r}px,${b.y - b.r}px)`;
      s.setProperty('--r', `${b.r}px`);
    }
  }

  function tick() {
    raf = 0;
    const m = step(reduce ? 1 : 0.16);
    draw();
    if (m > 0.06 && --budget > 0) raf = requestAnimationFrame(tick);
  }

  function kick() { budget = 260; if (!raf) raf = requestAnimationFrame(tick); }

  function layout() {
    const rc = field.getBoundingClientRect();
    W = rc.width; H = rc.height;
    const s = Math.max(0.55, Math.min(1, W / 1100));
    aR = Math.min(150 * Math.max(s, 0.7), W * 0.38, H * 0.4);
    field.style.setProperty('--aw', `${Math.round(aR * 1.5)}px`);
    bs = els.map((el, i) => {
      const r0 = radii[i] * s, a = i * 2.39996, d = Math.sqrt(i + 0.5) * 38 * s;
      return { el, r0, r: r0, x: W / 2 + Math.cos(a) * d * 1.7, y: H / 2 + Math.sin(a) * d };
    });
    for (let n = 0; n < 260; n++) step(1);
    draw();
  }

  function setAct(b) {
    if (act === b) return;
    act = b;
    bs.forEach((x) => x.el.classList.toggle('is-active', x === b));
    kick();
  }
  const byEl = (el) => bs.find((b) => b.el === el);

  els.forEach((el) => {
    on(el, 'pointerenter', (e) => { if (e.pointerType === 'mouse') setAct(byEl(el)); });
    on(el, 'pointerleave', (e) => { if (e.pointerType === 'mouse') setAct(null); });
    on(el, 'pointerdown', (e) => { if (e.pointerType !== 'mouse') setAct(byEl(el)); });
    on(el, 'focus', () => setAct(byEl(el)));
    on(el, 'blur', () => { if (act === byEl(el)) setAct(null); });
  });
  on(document, 'pointerdown', (e) => { if (!field.contains(e.target)) setAct(null); });

  layout();

  let t = 0;
  const ro = new ResizeObserver(() => {
    clearTimeout(t);
    t = setTimeout(() => { if (Math.abs(field.clientWidth - W) > 1) { act = null; layout(); } }, 80);
  });
  ro.observe(field);
  const io = new IntersectionObserver((en) => {
    if (en.some((x) => x.isIntersecting)) { field.classList.add('is-in'); io.disconnect(); }
  }, { threshold: 0.15 });
  io.observe(field);

  zifCleanup = () => {
    cancelAnimationFrame(raf); clearTimeout(t); ro.disconnect(); io.disconnect();
    cleanups.forEach((fn) => fn());
  };
}