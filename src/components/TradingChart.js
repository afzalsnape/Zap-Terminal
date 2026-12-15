/* ============================================================================
 * GoPocket Terminal Zap — Simple Hero Chart (TradingView Lightweight Charts)
 * Uses TradingView Lightweight Charts (Apache-2.0, see src/vendor/lightweight-charts.LICENSE)
 * Hero mode: live candles + live market data only (no indicators, drawings, replay, backtest).
 * ========================================================================== */

import {
  feed,
  SYMBOLS,
  CHART_SYMBOLS,
  TIMEFRAMES,
  TIMEFRAME_MINUTES,
  RANGES,
  RANGE_VISIBLE,
} from '../feed/DataFeed.js';
import { loadPrefs, savePrefs } from '../feed/prefs.js';

const priceFmt = new Intl.NumberFormat('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const fmt = (v) => (Number.isFinite(v) ? priceFmt.format(v) : '—');
const IST_OFFSET_SEC = 5 * 3600 + 30 * 60;

const CHART_TYPES = [
  { value: 'candles', label: 'Candles' },
  { value: 'hollow', label: 'Hollow' },
  { value: 'bars', label: 'Bars' },
  { value: 'line', label: 'Line' },
  { value: 'area', label: 'Area' },
  { value: 'heikin', label: 'Heikin Ashi' },
];

const EXCHANGES = ['ALL', 'NSE', 'BSE', 'MCX'];

function formatIstCrosshair(timeSec) {
  const d = new Date((timeSec + IST_OFFSET_SEC) * 1000);
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const day = days[d.getUTCDay()];
  const date = String(d.getUTCDate()).padStart(2, '0');
  const mon = months[d.getUTCMonth()];
  const yr = String(d.getUTCFullYear()).slice(-2);
  const hh = String(d.getUTCHours()).padStart(2, '0');
  const mm = String(d.getUTCMinutes()).padStart(2, '0');
  return `${day} ${date} ${mon} '${yr} ${hh}:${mm}`;
}

function formatIstAxis(timeSec) {
  const d = new Date((timeSec + IST_OFFSET_SEC) * 1000);
  const hh = d.getUTCHours();
  const mm = d.getUTCMinutes();
  if (hh === 9 && mm <= 20) {
    return String(d.getUTCDate());
  }
  return `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
}

function toHeikinAshi(bars) {
  const out = [];
  let prevOpen = bars[0]?.open ?? 0;
  let prevClose = bars[0]?.close ?? 0;
  for (let i = 0; i < bars.length; i++) {
    const b = bars[i];
    const haClose = (b.open + b.high + b.low + b.close) / 4;
    const haOpen = i === 0 ? (b.open + b.close) / 2 : (prevOpen + prevClose) / 2;
    const haHigh = Math.max(b.high, haOpen, haClose);
    const haLow = Math.min(b.low, haOpen, haClose);
    out.push({ time: b.time, open: haOpen, high: haHigh, low: haLow, close: haClose });
    prevOpen = haOpen;
    prevClose = haClose;
  }
  return out;
}

export function TradingChart() {
  return `
    <div class="lwc-wrap" id="lwc-root">
      <!-- Chart Toolbar -->
      <div class="lwc-toolbar" role="toolbar" aria-label="Chart toolbar">
        <div class="lwc-toolbar__left">
          <div class="lwc-dd-wrap">
            <button type="button" class="lwc-sym-btn" id="lwc-sym-btn" aria-haspopup="listbox" aria-expanded="false" aria-label="Select symbol">
              <span class="lwc-sym-badge" id="lwc-sym-badge">N</span>
              <span id="lwc-sym-label">NIFTY</span>
              <span aria-hidden="true">▾</span>
            </button>
            <div class="lwc-popover" id="lwc-sym-menu" hidden>
              <input type="search" class="lwc-search" id="lwc-sym-search" placeholder="Search symbol..." aria-label="Search symbols" />
              <div class="lwc-sym-list" id="lwc-sym-list" role="listbox"></div>
            </div>
          </div>

          <button type="button" class="lwc-icon-btn" id="lwc-compare-btn" title="Compare with BANKNIFTY (%)" aria-label="Compare with BANKNIFTY" aria-pressed="false">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/></svg>
          </button>

          <select class="lwc-select mono" id="lwc-tf-select" aria-label="Timeframe">
            ${TIMEFRAMES.map((tf) => `<option value="${tf}" ${tf === '5m' ? 'selected' : ''}>${tf}</option>`).join('')}
          </select>

          <select class="lwc-select" id="lwc-type-select" aria-label="Chart type">
            ${CHART_TYPES.map((t) => `<option value="${t.value}">${t.label}</option>`).join('')}
          </select>

          <button type="button" class="lwc-tool-btn" data-locked-feature="Indicators" aria-label="Indicators">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 17l6-6 4 4 8-8"/></svg>
            <span>Indicators</span>
          </button>

          <div class="lwc-dd-wrap">
            <button type="button" class="lwc-tool-btn" id="lwc-tools-btn" aria-haspopup="menu" aria-expanded="false" aria-label="Drawing tools">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>
              <span>Tools</span>
            </button>
            <div class="lwc-popover" id="lwc-tools-menu" hidden role="menu" aria-label="Drawing tools">
              <button type="button" role="menuitem" data-draw-tool="hline">Horizontal Line</button>
              <button type="button" role="menuitem" data-draw-tool="trend">Trend Line</button>
              <button type="button" role="menuitem" data-draw-tool="ruler">Ruler (measure)</button>
              <button type="button" role="menuitem" data-draw-tool="clear">Clear Drawings</button>
            </div>
          </div>
        </div>

        <div class="lwc-toolbar__right">
          <button type="button" class="lwc-icon-btn" aria-label="Chart layout" title="Layout">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="2"/></svg>
          </button>
          <select class="lwc-select" id="lwc-exch-select" aria-label="Filter by exchange">
            ${EXCHANGES.map((ex) => `<option value="${ex}" ${ex === 'NSE' ? 'selected' : ''}>${ex === 'ALL' ? 'All Exch' : ex}</option>`).join('')}
          </select>
        </div>
      </div>

      <!-- Chart Canvas Container -->
      <div class="lwc-stage" id="lwc-stage">
        <!-- Header OHLC strip inside chart -->
        <div class="lwc-ohlc-bar">
          <span class="lwc-ohlc-title" id="lwc-ohlc-title">Nifty 50 Index · 5m · NSE</span>
          <span class="lwc-ohlc-vals mono" id="lwc-ohlc-vals">O — H — L — C —</span>
        </div>

        <!-- Top-right "point" chip -->
        <span class="lwc-point-chip mono" aria-hidden="true">point</span>

        <!-- Bottom-left GoPocket "go" logo mark -->
        <span class="lwc-go-bubble" aria-hidden="true">
          <svg viewBox="0 0 124 91" width="30" height="22" fill="none">
            <path fill="#753ed7" d="M49.64,25.39c.98-.5,1.8-.79,2.17-1.11,2.23-1.9.46-6.53-1.75-7.75-.65-.36-2.72-.97-3.5-1.07-9.98-1.27-28.53-.7-36.69,5.47-19.33,14.61-8.19,43.91,15.32,44.03,17.57.09,29.12-15.75,24.59-32.16-.8-2.91-5.45-4.73-.15-7.42ZM25.53,55.49c-8.49,0-15.37-6.74-15.37-15.06s6.88-15.06,15.37-15.06,15.37,6.74,15.37,15.06-6.88,15.06-15.37,15.06Z"/>
            <path fill="#753ed7" d="M9.39,66.68c1.76,2.77,2.71,4.78,3.97,6.85,4.4,7.27,14.53,8.31,21.5,3.42,1.28-.9,3.01-3.28,3.33-3.85,1.61-2.9,1.25-6.59,5.51-7.52,2.2-.48,6.29.67,6.72,3.15,1.18,6.95-6.67,16.01-12.44,19.27-13.74,7.76-31.84.82-36.77-14.05-1.54-4.66-2.23-8.46,4.13-8.46,2.24,0,3.03-.44,4.07,1.19Z"/>
            <path fill="#753ed7" fill-rule="evenodd" d="M77.1,15c-12.57,1.55-22.01,12.27-22.01,24.92s9.44,23.37,22.01,24.92c1.03.13,2.07.19,3.11.19s2.08-.06,3.11-.19c12.57-1.55,22-12.27,22-24.92s-9.44-23.37-22-24.92c-1.03-.13-2.07-.19-3.11-.19s-2.08.06-3.11.19h0ZM82.9,25.01c7.21,1.29,12.45,7.6,12.45,14.91s-5.35,13.73-12.65,14.94c-.83.14-1.66.21-2.5.21s-1.67-.07-2.5-.21l-.21-.03c-7.2-1.29-12.44-7.6-12.44-14.91s5.35-13.73,12.65-14.94c.83-.14,1.66-.21,2.5-.21s1.67.07,2.5.21l.2.03h0Z"/>
            <path fill="#ec9c39" d="M119.25,9.28l-10.61,30.76c1.56-12.09-6.29-24.31-18.73-27.69-1.35-.37-2.68-.63-3.98-.79,11.98-2.64,26.85-5.93,29.92-6.68,5.31-1.29,3.4,4.4,3.4,4.4Z"/>
          </svg>
        </span>

        <!-- Go-to-latest arrow (shown when panned away) -->
        <button type="button" class="lwc-latest-btn" id="lwc-latest-btn" hidden aria-label="Scroll to latest candle" title="Go to latest">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h12M13 6l6 6-6 6"/><path d="M20 5v14"/></svg>
        </button>

        <!-- Countdown tag beneath last price -->
        <div class="lwc-countdown mono" id="lwc-countdown">00:00</div>

        <!-- Axis corner settings gear -->
        <button type="button" class="lwc-axis-gear" id="lwc-axis-gear" aria-label="Reset price scale" title="Reset scale">
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
        </button>

        <div class="lwc-canvas-host" id="lwc-canvas-host"></div>
        <svg class="lwc-draw-svg" id="lwc-draw-svg" aria-hidden="true"></svg>
        <div class="lwc-draw-hint mono" id="lwc-draw-hint" hidden></div>
      </div>

      <!-- Positions Bar (zeros with tooltip) -->
      <div class="zap-positions mono" title="Login to see your positions" aria-label="Positions summary">
        <div class="zap-positions__cell"><span>BUY QTY</span><strong>0</strong></div>
        <div class="zap-positions__cell"><span>BUY VAL</span><strong>0.00</strong></div>
        <div class="zap-positions__cell"><span>SELL VAL</span><strong class="is-down">0.00</strong></div>
        <div class="zap-positions__cell"><span>SELL QTY</span><strong class="is-down">0</strong></div>
        <div class="zap-positions__cell"><span>NET VAL</span><strong>0.00</strong></div>
        <div class="zap-positions__cell"><span>MTM</span><strong>0.00</strong></div>
        <div class="zap-positions__cell"><span>P&amp;L</span><strong>0.00</strong></div>
        <div class="zap-positions__cell"><span>NET QTY</span><strong>0</strong></div>
      </div>

      <!-- Bottom Bar -->
      <div class="lwc-bottom">
        <div class="lwc-ranges" role="group" aria-label="Date range">
          ${RANGES.map(
            (r) => `<button type="button" class="lwc-range-btn ${r === '1D' ? 'is-active' : ''}" data-range="${r}">${r}</button>`
          ).join('')}
          <label class="lwc-cal-btn" title="Go to date" aria-label="Go to date">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>
            <input type="date" id="lwc-date-input" class="lwc-date-hidden" aria-label="Jump to date" />
          </label>
        </div>

        <div class="lwc-bottom-mid">
          <button type="button" class="lwc-tool-btn" id="lwc-replay-btn">Replay</button>
          <span class="lwc-replay-controls" id="lwc-replay-controls" hidden>
            <button type="button" class="lwc-icon-btn" id="lwc-replay-play" aria-label="Play/Pause replay">▶</button>
            <select class="lwc-select" id="lwc-replay-speed" aria-label="Replay speed">
              <option value="0.5">0.5×</option>
              <option value="1" selected>1×</option>
              <option value="2">2×</option>
              <option value="5">5×</option>
            </select>
            <span class="lwc-replay-progress mono" id="lwc-replay-progress">0/0</span>
            <button type="button" class="lwc-icon-btn" id="lwc-replay-exit" aria-label="Exit replay">×</button>
          </span>
          <button type="button" class="lwc-icon-btn" data-locked-feature="Undo" aria-label="Undo">↶</button>
          <button type="button" class="lwc-icon-btn" data-locked-feature="Redo" aria-label="Redo">↷</button>
        </div>

        <div class="lwc-bottom-right mono">
          <button type="button" class="lwc-tool-btn" data-locked-feature="Backtest">Backtest</button>
          <span class="lwc-clock" id="lwc-ist-clock">--:--:-- UTC+5:30</span>
          <button type="button" class="lwc-scale-btn" id="lwc-pct-btn" aria-pressed="false">%</button>
          <button type="button" class="lwc-scale-btn" id="lwc-log-btn" aria-pressed="false">log</button>
          <button type="button" class="lwc-scale-btn is-active" id="lwc-auto-btn" aria-pressed="true">auto</button>
        </div>
      </div>
    </div>
  `;
}

let activeDispose = null;

export function disposeTradingChart() {
  activeDispose?.();
  activeDispose = null;
}

export async function initTradingChart() {
  disposeTradingChart();

  const host = document.getElementById('lwc-canvas-host');
  const stage = document.getElementById('lwc-stage');
  if (!host || !stage) return;

  // Lazy-load the heavy chart library only when the chart initializes
  const { createChart, CrosshairMode, PriceScaleMode } = await import('lightweight-charts');
  if (!document.getElementById('lwc-canvas-host')) return;

  const cleanups = [];
  const on = (el, ev, fn, opts) => {
    if (!el) return;
    el.addEventListener(ev, fn, opts);
    cleanups.push(() => el.removeEventListener(ev, fn, opts));
  };

  const prefs = loadPrefs({ symbol: 'NIFTY', timeframe: '5m', range: '1D' });
  let symbol = prefs.symbol || 'NIFTY';
  let timeframe = prefs.timeframe || '5m';
  let range = prefs.range || '1D';
  let chartType = 'candles';
  let exchangeFilter = 'NSE';
  let autoFollow = true;
  let bars = [];
  let sub = null;
  let chart = null;
  let series = null;
  // Replay state
  let replayActive = false;
  let replayPlaying = false;
  let replayIndex = 0;
  let replayTimer = null;
  let replaySpeed = 1;
  let allBars = [];
  // Compare state
  let compareActive = false;
  let compareSeries = null;
  let compareBars = [];
  // Drawing state
  let drawTool = null;
  let drawPoints = [];
  let drawings = [];

  chart = createChart(host, {
    width: host.clientWidth || 720,
    height: host.clientHeight || 340,
    layout: {
      background: { color: '#ffffff' },
      textColor: '#334155',
      fontFamily: "'JetBrains Mono', 'Inter', sans-serif",
      fontSize: 10.5,
      attributionLogo: false,
    },
    grid: {
      vertLines: { color: '#f1f5f9' },
      horzLines: { color: '#f1f5f9' },
    },
    crosshair: {
      mode: CrosshairMode.Normal,
      vertLine: { color: '#64748b', width: 1, style: 2, labelBackgroundColor: '#131722' },
      horzLine: { color: '#64748b', width: 1, style: 2, labelBackgroundColor: '#131722' },
    },
    rightPriceScale: {
      borderColor: '#e2e8f0',
      autoScale: true,
    },
    timeScale: {
      borderColor: '#e2e8f0',
      timeVisible: true,
      secondsVisible: false,
      rightOffset: 4,
      tickMarkFormatter: (time) => formatIstAxis(time),
    },
    localization: {
      timeFormatter: (time) => formatIstCrosshair(time),
    },
    handleScroll: {
      mouseWheel: false,
      pressedMouseMove: true,
      horzTouchDrag: true,
      vertTouchDrag: false,
    },
    handleScale: {
      mouseWheel: false,
      pinch: true,
      axisPressedMouseMove: true,
      axisDoubleClickReset: true,
    },
  });

  function createActiveSeries() {
    if (series) {
      chart.removeSeries(series);
      series = null;
    }

    const commonOpts = {
      priceLineVisible: true,
      priceLineColor: '#131722',
      priceLineWidth: 1,
      priceLineStyle: 2,
      lastValueVisible: true,
    };

    if (chartType === 'line') {
      series = chart.addLineSeries({ ...commonOpts, color: '#089981', lineWidth: 2 });
    } else if (chartType === 'area') {
      series = chart.addAreaSeries({
        ...commonOpts,
        lineColor: '#6b1aff',
        topColor: 'rgba(107, 26, 255, 0.22)',
        bottomColor: 'rgba(107, 26, 255, 0.0)',
        lineWidth: 2,
      });
    } else if (chartType === 'bars') {
      series = chart.addBarSeries({
        ...commonOpts,
        upColor: '#089981',
        downColor: '#131722',
      });
    } else if (chartType === 'hollow') {
      series = chart.addCandlestickSeries({
        ...commonOpts,
        upColor: '#ffffff',
        downColor: '#131722',
        borderUpColor: '#089981',
        borderDownColor: '#131722',
        wickUpColor: '#089981',
        wickDownColor: '#131722',
      });
    } else {
      series = chart.addCandlestickSeries({
        ...commonOpts,
        upColor: '#089981',
        downColor: '#131722',
        borderUpColor: '#089981',
        borderDownColor: '#131722',
        wickUpColor: '#089981',
        wickDownColor: '#131722',
      });
    }

    series.applyOptions({ priceFormat: { type: 'price', precision: 2, minMove: 0.05 } });
  }

  function updateOhlcHeader(bar) {
    const titleEl = document.getElementById('lwc-ohlc-title');
    const valsEl = document.getElementById('lwc-ohlc-vals');
    const meta = SYMBOLS[symbol] || { title: symbol, exchange: 'NSE' };
    if (titleEl) titleEl.textContent = `${meta.title} · ${timeframe} · ${meta.exchange}`;
    if (!valsEl || !bar) return;
    const prev = bars[bars.length - 2]?.close ?? bar.open;
    const chg = bar.close - prev;
    const pct = prev ? (chg / prev) * 100 : 0;
    const sign = chg >= 0 ? '+' : '';
    valsEl.innerHTML = `O<span>${fmt(bar.open)}</span> H<span>${fmt(bar.high)}</span> L<span>${fmt(bar.low)}</span> C<span>${fmt(bar.close)}</span> <span class="${chg >= 0 ? 'is-up' : 'is-down'}">${sign}${fmt(chg)} (${sign}${pct.toFixed(2)}%)</span>`;
  }

  function applySeriesData() {
    if (!series || !bars.length) return;
    if (chartType === 'line' || chartType === 'area') {
      series.setData(bars.map((b) => ({ time: b.time, value: b.close })));
    } else if (chartType === 'heikin') {
      series.setData(toHeikinAshi(bars));
    } else {
      series.setData(bars);
    }

    const visibleCount = RANGE_VISIBLE[range] || 0;
    if (visibleCount > 0 && bars.length > visibleCount) {
      chart.timeScale().setVisibleLogicalRange({
        from: bars.length - visibleCount,
        to: bars.length + 3,
      });
    } else {
      chart.timeScale().fitContent();
    }
    updateOhlcHeader(bars[bars.length - 1]);
  }

  function loadSymbol(nextSym, nextTf = timeframe, nextRange = range) {
    symbol = nextSym;
    timeframe = nextTf;
    range = nextRange;
    savePrefs({ symbol, timeframe, range });

    const symLabel = document.getElementById('lwc-sym-label');
    const symBadge = document.getElementById('lwc-sym-badge');
    if (symLabel) symLabel.textContent = symbol;
    if (symBadge) symBadge.textContent = symbol[0];

    sub?.unsubscribe?.();
    if (replayActive) exitReplay();
    if (compareActive) toggleCompare();
    const raw = feed.getHistory(symbol, timeframe, range);
    bars = raw.map((b) => ({
      time: Math.floor(b.timestamp / 1000),
      open: b.open,
      high: b.high,
      low: b.low,
      close: b.close,
    }));

    // Deduplicate ascending timestamps
    const seen = new Set();
    bars = bars.filter((b) => {
      if (seen.has(b.time)) return false;
      seen.add(b.time);
      return true;
    });
    allBars = [...bars];

    applySeriesData();

    sub = feed.subscribe(symbol, timeframe, (tick) => {
      if (!series || !bars.length || replayActive) return;
      const t = Math.floor(tick.timestamp / 1000);
      const nextBar = { time: t, open: tick.open, high: tick.high, low: tick.low, close: tick.close };
      const last = bars[bars.length - 1];
      if (t === last.time) {
        bars[bars.length - 1] = nextBar;
      } else if (t > last.time) {
        bars.push(nextBar);
      }

      if (chartType === 'line' || chartType === 'area') {
        series.update({ time: nextBar.time, value: nextBar.close });
      } else if (chartType === 'heikin') {
        const ha = toHeikinAshi(bars.slice(-2));
        series.update(ha[ha.length - 1]);
      } else {
        series.update(nextBar);
      }

      if (autoFollow) {
        chart.timeScale().scrollToRealTime();
      }
      updateOhlcHeader(nextBar);
    });
  }

  // Bar Replay
  function startReplay() {
    if (!allBars.length) return;
    replayActive = true;
    replayIndex = Math.min(50, allBars.length - 1);
    replayPlaying = false;
    const controls = document.getElementById('lwc-replay-controls');
    const replayBtn = document.getElementById('lwc-replay-btn');
    if (controls) controls.hidden = false;
    if (replayBtn) replayBtn.classList.add('is-active');
    updateReplayDisplay();
    updateReplayProgress();
  }

  function exitReplay() {
    replayActive = false;
    replayPlaying = false;
    if (replayTimer) { clearInterval(replayTimer); replayTimer = null; }
    const controls = document.getElementById('lwc-replay-controls');
    const replayBtn = document.getElementById('lwc-replay-btn');
    const playBtn = document.getElementById('lwc-replay-play');
    if (controls) controls.hidden = true;
    if (replayBtn) replayBtn.classList.remove('is-active');
    if (playBtn) playBtn.textContent = '▶';
    bars = [...allBars];
    applySeriesData();
    // Resubscribe to live feed
    sub?.unsubscribe?.();
    sub = feed.subscribe(symbol, timeframe, (tick) => {
      if (!series || !bars.length || replayActive) return;
      const t = Math.floor(tick.timestamp / 1000);
      const nextBar = { time: t, open: tick.open, high: tick.high, low: tick.low, close: tick.close };
      const last = bars[bars.length - 1];
      if (t === last.time) bars[bars.length - 1] = nextBar;
      else if (t > last.time) bars.push(nextBar);
      if (chartType === 'line' || chartType === 'area') series.update({ time: nextBar.time, value: nextBar.close });
      else if (chartType === 'heikin') { const ha = toHeikinAshi(bars.slice(-2)); series.update(ha[ha.length - 1]); }
      else series.update(nextBar);
      if (autoFollow) chart.timeScale().scrollToRealTime();
      updateOhlcHeader(nextBar);
    });
  }

  function updateReplayDisplay() {
    bars = allBars.slice(0, replayIndex + 1);
    applySeriesData();
  }

  function updateReplayProgress() {
    const el = document.getElementById('lwc-replay-progress');
    if (el) el.textContent = `${replayIndex + 1}/${allBars.length}`;
  }

  function advanceReplay() {
    if (replayIndex >= allBars.length - 1) {
      replayPlaying = false;
      const playBtn = document.getElementById('lwc-replay-play');
      if (playBtn) playBtn.textContent = '▶';
      if (replayTimer) { clearInterval(replayTimer); replayTimer = null; }
      return;
    }
    replayIndex++;
    updateReplayDisplay();
    updateReplayProgress();
  }

  function toggleReplayPlay() {
    replayPlaying = !replayPlaying;
    const playBtn = document.getElementById('lwc-replay-play');
    if (playBtn) playBtn.textContent = replayPlaying ? '⏸' : '▶';
    if (replayTimer) { clearInterval(replayTimer); replayTimer = null; }
    if (replayPlaying) {
      const interval = 800 / replaySpeed;
      replayTimer = setInterval(advanceReplay, interval);
    }
  }

  // Compare (BANKNIFTY overlay in % mode)
  function toPctSeries(barsArr) {
    if (!barsArr.length) return [];
    const base = barsArr[0].close;
    return barsArr.map((b) => ({ time: b.time, value: ((b.close - base) / base) * 100 }));
  }

  function toggleCompare() {
    const btn = document.getElementById('lwc-compare-btn');
    compareActive = !compareActive;
    if (btn) btn.setAttribute('aria-pressed', String(compareActive));
    if (compareActive) {
      // Load BANKNIFTY data and create overlay series
      const raw = feed.getHistory('BANKNIFTY', timeframe, range);
      compareBars = raw.map((b) => ({ time: Math.floor(b.timestamp / 1000), close: b.close }));
      const seen = new Set();
      compareBars = compareBars.filter((b) => { if (seen.has(b.time)) return false; seen.add(b.time); return true; });
      if (compareSeries) { chart.removeSeries(compareSeries); compareSeries = null; }
      compareSeries = chart.addLineSeries({
        color: '#6b1aff',
        lineWidth: 2,
        priceScaleId: 'compare',
        priceLineVisible: false,
        lastValueVisible: true,
        crosshairMarkerVisible: true,
      });
      chart.priceScale('compare').applyOptions({ visible: true, scaleMargins: { top: 0.75, bottom: 0.05 } });
      compareSeries.setData(toPctSeries(compareBars));
      chart.priceScale('right').applyOptions({ scaleMargins: { top: 0.05, bottom: 0.25 } });
    } else {
      if (compareSeries) { chart.removeSeries(compareSeries); compareSeries = null; }
      chart.priceScale('right').applyOptions({ scaleMargins: { top: 0.05, bottom: 0.05 } });
      try { chart.removePriceScale('compare'); } catch { /* ignore */ }
    }
  }

  // Drawing tools (SVG overlay)
  const drawSvg = document.getElementById('lwc-draw-svg');
  const drawHint = document.getElementById('lwc-draw-hint');

  function setDrawTool(tool) {
    drawTool = tool;
    drawPoints = [];
    if (drawHint) {
      if (!tool) { drawHint.hidden = true; }
      else {
        drawHint.hidden = false;
        drawHint.textContent = tool === 'hline' ? 'Click chart to place horizontal line · Esc to cancel' : 'Click two points · Esc to cancel';
      }
    }
    if (drawSvg) drawSvg.style.pointerEvents = tool ? 'none' : 'none';
    host.style.cursor = tool ? 'crosshair' : '';
  }

  function renderDrawings() {
    if (!drawSvg || !series) return;
    const w = host.clientWidth;
    const h = host.clientHeight;
    drawSvg.setAttribute('viewBox', `0 0 ${w} ${h}`);
    drawSvg.style.width = `${w}px`;
    drawSvg.style.height = `${h}px`;
    let html = '';
    drawings.forEach((d) => {
      if (d.type === 'hline') {
        const y = series.priceToCoordinate(d.price);
        if (y === null || y === undefined) return;
        html += `<line x1="0" y1="${y}" x2="${w}" y2="${y}" stroke="#6b1aff" stroke-width="1.5" stroke-dasharray="6,4"/><text x="${w - 8}" y="${y - 6}" text-anchor="end" fill="#6b1aff" font-size="10" font-family="JetBrains Mono">${fmt(d.price)}</text>`;
      } else if (d.type === 'trend' || d.type === 'ruler') {
        const x1 = chart.timeScale().timeToCoordinate(d.p1.time);
        const y1 = series.priceToCoordinate(d.p1.price);
        const x2 = chart.timeScale().timeToCoordinate(d.p2.time);
        const y2 = series.priceToCoordinate(d.p2.price);
        if ([x1, y1, x2, y2].some((v) => v === null || v === undefined)) return;
        const color = d.type === 'ruler' ? '#089981' : '#6b1aff';
        html += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="1.5"/><circle cx="${x1}" cy="${y1}" r="3.5" fill="${color}"/><circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`;
        if (d.type === 'ruler') {
          const diff = d.p2.price - d.p1.price;
          const pct = d.p1.price ? (diff / d.p1.price) * 100 : 0;
          const mx = (x1 + x2) / 2;
          const my = Math.min(y1, y2) - 10;
          html += `<rect x="${mx - 52}" y="${my - 14}" width="104" height="16" rx="3" fill="#131722"/><text x="${mx}" y="${my - 2}" text-anchor="middle" fill="#ffffff" font-size="9.5" font-family="JetBrains Mono">${diff >= 0 ? '+' : ''}${fmt(diff)} (${pct >= 0 ? '+' : ''}${pct.toFixed(2)}%)</text>`;
        }
      }
    });
    // Preview point
    if (drawPoints.length === 1 && drawTool && drawTool !== 'hline') {
      const x = chart.timeScale().timeToCoordinate(drawPoints[0].time);
      const y = series.priceToCoordinate(drawPoints[0].price);
      if (x !== null && y !== null) html += `<circle cx="${x}" cy="${y}" r="4" fill="none" stroke="#6b1aff" stroke-width="1.5"/>`;
    }
    drawSvg.innerHTML = html;
  }

  function clearDrawings() {
    drawings = [];
    drawPoints = [];
    renderDrawings();
  }

  function onChartClick(param) {
    if (!drawTool || !param || !param.time || !series) return;
    const price = series.coordinateToPrice(param.point.y);
    if (price === null || price === undefined) return;
    const time = param.time;
    if (drawTool === 'hline') {
      drawings.push({ type: 'hline', price });
      renderDrawings();
      setDrawTool(null);
    } else {
      drawPoints.push({ time, price });
      if (drawPoints.length === 2) {
        drawings.push({ type: drawTool, p1: drawPoints[0], p2: drawPoints[1] });
        drawPoints = [];
        renderDrawings();
        setDrawTool(null);
      } else {
        renderDrawings();
      }
    }
  }

  createActiveSeries();
  loadSymbol(symbol, timeframe, range);
  // Sync UI to saved prefs
  const tfSel = document.getElementById('lwc-tf-select');
  if (tfSel) tfSel.value = timeframe;
  document.querySelectorAll('[data-range]').forEach((btn) => {
    btn.classList.toggle('is-active', btn.getAttribute('data-range') === range);
  });

  // ResizeObserver (render at container's real size, no transform: scale)
  const ro = new ResizeObserver(() => {
    if (!chart) return;
    chart.applyOptions({ width: host.clientWidth, height: host.clientHeight });
  });
  ro.observe(host);

  // Ctrl/Cmd + wheel zoom only (plain wheel scrolls page)
  on(
    host,
    'wheel',
    (e) => {
      if (!(e.ctrlKey || e.metaKey)) return;
      e.preventDefault();
      const ts = chart.timeScale();
      const lr = ts.getVisibleLogicalRange();
      if (!lr) return;
      const span = lr.to - lr.from;
      const factor = e.deltaY > 0 ? 1.12 : 0.89;
      const nextSpan = Math.max(10, Math.min(bars.length + 20, span * factor));
      ts.setVisibleLogicalRange({ from: lr.to - nextSpan, to: lr.to });
    },
    { passive: false }
  );

  // Crosshair OHLC tracking
  chart.subscribeCrosshairMove((param) => {
    if (!param || !param.time || !bars.length) {
      updateOhlcHeader(bars[bars.length - 1]);
      return;
    }
    const found = bars.find((b) => b.time === param.time);
    if (found) updateOhlcHeader(found);
  });

  // Drawing clicks
  chart.subscribeClick((param) => onChartClick(param));

  // Auto-follow detection + "Go to latest" button
  const latestBtn = document.getElementById('lwc-latest-btn');
  chart.timeScale().subscribeVisibleLogicalRangeChange((lr) => {
    if (!lr || !bars.length) return;
    const distFromEnd = bars.length - lr.to;
    autoFollow = distFromEnd <= 2;
    if (latestBtn) latestBtn.hidden = autoFollow;
    if (drawings.length || drawPoints.length) renderDrawings();
  });

  on(latestBtn, 'click', () => {
    autoFollow = true;
    chart.timeScale().scrollToRealTime();
    if (latestBtn) latestBtn.hidden = true;
  });

  // Symbol dropdown + search
  const symBtn = document.getElementById('lwc-sym-btn');
  const symMenu = document.getElementById('lwc-sym-menu');
  const symSearch = document.getElementById('lwc-sym-search');
  const symList = document.getElementById('lwc-sym-list');

  function renderSymbolList(q = '') {
    if (!symList) return;
    const query = q.trim().toLowerCase();
    const list = CHART_SYMBOLS.filter((s) => {
      const m = SYMBOLS[s];
      if (exchangeFilter !== 'ALL' && m.exchange !== exchangeFilter) return false;
      return !query || s.toLowerCase().includes(query) || m.title.toLowerCase().includes(query);
    });
    symList.innerHTML = list
      .map(
        (s) =>
          `<button type="button" class="lwc-sym-opt ${s === symbol ? 'is-active' : ''}" data-pick-sym="${s}"><span>${s}</span><small>${SYMBOLS[s].exchange}</small></button>`
      )
      .join('');
  }

  on(symBtn, 'click', (e) => {
    e.stopPropagation();
    const open = symMenu.hidden;
    symMenu.hidden = !open;
    symBtn.setAttribute('aria-expanded', String(open));
    if (open) {
      renderSymbolList('');
      symSearch?.focus();
    }
  });

  on(symSearch, 'input', () => renderSymbolList(symSearch.value));
  on(symList, 'click', (e) => {
    const btn = e.target.closest('[data-pick-sym]');
    if (!btn) return;
    symMenu.hidden = true;
    symBtn.setAttribute('aria-expanded', 'false');
    loadSymbol(btn.getAttribute('data-pick-sym'), timeframe, range);
  });

  on(document, 'pointerdown', (e) => {
    if (symMenu && !symMenu.hidden && !e.target.closest('.lwc-dd-wrap')) {
      symMenu.hidden = true;
      symBtn.setAttribute('aria-expanded', 'false');
    }
  });

  // Timeframe, chart type, exchange
  on(document.getElementById('lwc-tf-select'), 'change', (e) => loadSymbol(symbol, e.target.value, range));
  // Bar Replay controls
  on(document.getElementById('lwc-replay-btn'), 'click', () => {
    if (replayActive) exitReplay();
    else startReplay();
  });
  on(document.getElementById('lwc-replay-play'), 'click', toggleReplayPlay);
  on(document.getElementById('lwc-replay-exit'), 'click', exitReplay);
  on(document.getElementById('lwc-replay-speed'), 'change', (e) => {
    replaySpeed = parseFloat(e.target.value) || 1;
    if (replayPlaying) {
      if (replayTimer) clearInterval(replayTimer);
      replayTimer = setInterval(advanceReplay, 800 / replaySpeed);
    }
  });
  on(document.getElementById('lwc-compare-btn'), 'click', toggleCompare);
  // Drawing tools menu
  const toolsBtn = document.getElementById('lwc-tools-btn');
  const toolsMenu = document.getElementById('lwc-tools-menu');
  on(toolsBtn, 'click', (e) => {
    e.stopPropagation();
    const open = toolsMenu.hidden;
    toolsMenu.hidden = !open;
    toolsBtn.setAttribute('aria-expanded', String(open));
  });
  on(toolsMenu, 'click', (e) => {
    const btn = e.target.closest('[data-draw-tool]');
    if (!btn) return;
    const tool = btn.getAttribute('data-draw-tool');
    toolsMenu.hidden = true;
    toolsBtn.setAttribute('aria-expanded', 'false');
    if (tool === 'clear') clearDrawings();
    else setDrawTool(tool);
  });
  on(document, 'keydown', (e) => {
    if (e.key === 'Escape' && drawTool) setDrawTool(null);
    if (toolsMenu && !toolsMenu.hidden && !e.target.closest('.lwc-dd-wrap')) {
      toolsMenu.hidden = true;
      toolsBtn?.setAttribute('aria-expanded', 'false');
    }
  });
  on(document.getElementById('lwc-type-select'), 'change', (e) => {
    chartType = e.target.value;
    createActiveSeries();
    applySeriesData();
  });
  on(document.getElementById('lwc-exch-select'), 'change', (e) => {
    exchangeFilter = e.target.value;
    const first = CHART_SYMBOLS.find((s) => exchangeFilter === 'ALL' || SYMBOLS[s].exchange === exchangeFilter);
    if (first && SYMBOLS[symbol].exchange !== exchangeFilter && exchangeFilter !== 'ALL') {
      loadSymbol(first, timeframe, range);
    }
  });

  // Range pills
  document.querySelectorAll('[data-range]').forEach((btn) => {
    on(btn, 'click', () => {
      document.querySelectorAll('[data-range]').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      loadSymbol(symbol, timeframe, btn.getAttribute('data-range'));
    });
  });

  // Date picker jump
  on(document.getElementById('lwc-date-input'), 'change', (e) => {
    if (!e.target.value || !bars.length) return;
    const targetSec = Math.floor(new Date(e.target.value + 'T09:15:00+05:30').getTime() / 1000);
    const idx = bars.findIndex((b) => b.time >= targetSec);
    if (idx >= 0) {
      chart.timeScale().setVisibleLogicalRange({ from: Math.max(0, idx - 10), to: idx + 55 });
    }
  });

  // Price scale mode toggles (%, log, auto) + axis gear reset
  const pctBtn = document.getElementById('lwc-pct-btn');
  const logBtn = document.getElementById('lwc-log-btn');
  const autoBtn = document.getElementById('lwc-auto-btn');

  function setScaleMode(mode) {
    chart.priceScale('right').applyOptions({ mode });
    pctBtn?.classList.toggle('is-active', mode === PriceScaleMode.Percentage);
    logBtn?.classList.toggle('is-active', mode === PriceScaleMode.Logarithmic);
  }

  on(pctBtn, 'click', () => {
    const isPct = pctBtn.classList.contains('is-active');
    setScaleMode(isPct ? PriceScaleMode.Normal : PriceScaleMode.Percentage);
  });
  on(logBtn, 'click', () => {
    const isLog = logBtn.classList.contains('is-active');
    setScaleMode(isLog ? PriceScaleMode.Normal : PriceScaleMode.Logarithmic);
  });
  on(autoBtn, 'click', () => {
    const next = !autoBtn.classList.contains('is-active');
    autoBtn.classList.toggle('is-active', next);
    chart.priceScale('right').applyOptions({ autoScale: next });
  });
  on(document.getElementById('lwc-axis-gear'), 'click', () => {
    chart.priceScale('right').applyOptions({ autoScale: true, mode: PriceScaleMode.Normal });
    setScaleMode(PriceScaleMode.Normal);
    autoBtn?.classList.add('is-active');
  });

  // External symbol selection from Watchlist / Ticker
  const onSelectSym = (e) => {
    if (e.detail?.symbol && SYMBOLS[e.detail.symbol]) {
      loadSymbol(e.detail.symbol, timeframe, range);
    }
  };
  document.addEventListener('gp:switch-symbol', onSelectSym);
  document.addEventListener('gp:select-symbol', onSelectSym);
  cleanups.push(() => {
    document.removeEventListener('gp:switch-symbol', onSelectSym);
    document.removeEventListener('gp:select-symbol', onSelectSym);
  });

  // Live IST clock + candle countdown (mm:ss)
  const clockEl = document.getElementById('lwc-ist-clock');
  const countdownEl = document.getElementById('lwc-countdown');

  function updateClockAndCountdown() {
    const nowMs = Date.now();
    const ist = new Date(nowMs + IST_OFFSET_SEC * 1000);
    if (clockEl) {
      const hh = String(ist.getUTCHours()).padStart(2, '0');
      const mm = String(ist.getUTCMinutes()).padStart(2, '0');
      const ss = String(ist.getUTCSeconds()).padStart(2, '0');
      clockEl.textContent = `${hh}:${mm}:${ss} UTC+5:30`;
    }
    if (countdownEl) {
      const dur = (TIMEFRAME_MINUTES[timeframe] || 5) * 60000;
      const remSec = Math.max(0, Math.floor((dur - (nowMs % dur)) / 1000));
      const m = String(Math.floor(remSec / 60)).padStart(2, '0');
      const s = String(remSec % 60).padStart(2, '0');
      countdownEl.textContent = `${m}:${s}`;
      const lastClose = bars[bars.length - 1]?.close;
      if (series && Number.isFinite(lastClose)) {
        const y = series.priceToCoordinate(lastClose);
        if (Number.isFinite(y)) {
          countdownEl.style.top = `${Math.max(10, Math.min(host.clientHeight - 38, Math.round(y) + 10))}px`;
        }
      }
    }
  }
  updateClockAndCountdown();
  const clockTimer = window.setInterval(updateClockAndCountdown, 1000);
  cleanups.push(() => window.clearInterval(clockTimer));

  activeDispose = () => {
    sub?.unsubscribe?.();
    if (replayTimer) clearInterval(replayTimer);
    if (compareSeries) { try { chart.removeSeries(compareSeries); } catch { /* ignore */ } compareSeries = null; }
    ro.disconnect();
    cleanups.forEach((fn) => fn());
    chart?.remove();
    chart = null;
    series = null;
  };
}
