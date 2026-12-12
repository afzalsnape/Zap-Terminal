/* ============================================================================
 * GoPocket Terminal Zap — market DataFeed
 *
 * One interface, two implementations:
 *
 *   interface DataFeed {
 *     getHistory(symbol, timeframe, range): KLineData[]   // {timestamp, open, high, low, close, volume, turnover}
 *     subscribe(symbol, timeframe, onTick): Subscription  // onTick(tick) — see Tick below
 *     unsubscribe(subscription): void
 *   }
 *
 *   Tick = { symbol, timeframe, timestamp, open, high, low, close, volume,
 *            turnover, isNewCandle }
 *
 * Implementations
 * ---------------
 * DemoFeed (default): deterministic seeded generation. History covers NSE
 * hours 09:15–15:30 IST, skips weekends, uses a random walk with realistic
 * volatility and U-shaped intraday volume. Live ticks arrive every
 * 400–900 ms, moving only the last candle until the timeframe boundary
 * passes, then a new candle opens. Ticking pauses while the tab is hidden.
 *
 * GoPocketFeed (default target): same-origin REST history + WebSocket
 * stream from the backend proxy (paths in ./feedConfig.js — the single
 * config file). The server returns a mode flag ("realtime" | "delayed");
 * logged-out visitors default to "delayed". The feed singleton starts on
 * DemoFeed and swaps to GoPocketFeed when the API probe succeeds; when
 * the API is unreachable it stays on DemoFeed ("Demo Feed" badge).
 * No API keys/tokens ever live in client code — the backend holds them.
 *
 * LiveFeed (legacy stub): older direct-WebSocket variant, kept exported
 * for compatibility; the app no longer activates it by default.
 * ========================================================================== */

import { FEED_ENDPOINTS, FEED_BEHAVIOUR } from './feedConfig.js';

export const TIMEFRAME_MINUTES = {
  '1m': 1,
  '3m': 3,
  '5m': 5,
  '15m': 15,
  '30m': 30,
  '1h': 60,
  '1D': 1440,
  '1W': 10080,
};

export const TIMEFRAMES = Object.keys(TIMEFRAME_MINUTES);
export const RANGES = ['1D', '5D', '1M', '3M', '6M', 'YTD', '1Y', '5Y', 'ALL'];

// Candles generated per range (capped per timeframe below).
export const RANGE_COUNTS = { '1D': 380, '5D': 420, '1M': 700, '3M': 1200, '6M': 1200, YTD: 1500, '1Y': 1400, '5Y': 2000, ALL: 2000 };
const MAX_PER_TF = { '1m': 2000, '3m': 2000, '5m': 2000, '15m': 2000, '30m': 1600, '1h': 1600, '1D': 1500, '1W': 800 };

// Bars aimed at on screen for each range (framing/zoom applied by the chart layer).
export const RANGE_VISIBLE = { '1D': 75, '5D': 130, '1M': 260, '3M': 400, '6M': 520, YTD: 600, '1Y': 900, '5Y': 1200, ALL: 0 };

// Guest/Demo universe for the Zap terminal hero replica.
export const SYMBOLS = {
  NIFTY: { base: 25921.8, prevClose: 25921.8, volPerMin: 900000, exchange: 'NSE', title: 'Nifty 50 Index' },
  BANKNIFTY: { base: 64552.9, prevClose: 64552.9, volPerMin: 420000, exchange: 'NSE', title: 'Nifty Bank Index' },
  SENSEX: { base: 84605.19, prevClose: 83839.77, volPerMin: 600000, exchange: 'BSE', title: 'S&P BSE Sensex' },
  NIFTYIT: { base: 34191.65, prevClose: 34191.6, volPerMin: 180000, exchange: 'NSE', title: 'Nifty IT Index' },
  INDIAVIX: { base: 14.85, prevClose: 14.85, volPerMin: 500000, exchange: 'NSE', title: 'India VIX' },
  RELIANCE: { base: 1284.7, prevClose: 1278.8, volPerMin: 14000, exchange: 'NSE', title: 'Reliance Industries' },
  HDFCBANK: { base: 867.65, prevClose: 854.0, volPerMin: 15000, exchange: 'NSE', title: 'HDFC Bank' },
  ICICIBANK: { base: 1674.0, prevClose: 1660.0, volPerMin: 12000, exchange: 'NSE', title: 'ICICI Bank' },
  AXISBANK: { base: 1467.5, prevClose: 1424.0, volPerMin: 10000, exchange: 'NSE', title: 'Axis Bank' },
  BAJFINANCE: { base: 1096.0, prevClose: 1073.4, volPerMin: 9000, exchange: 'NSE', title: 'Bajaj Finance' },
  TCS: { base: 3942.5, prevClose: 3910.2, volPerMin: 8000, exchange: 'NSE', title: 'Tata Consultancy Services' },
  INFY: { base: 1812.4, prevClose: 1798.0, volPerMin: 11000, exchange: 'NSE', title: 'Infosys' },
  SBIN: { base: 1023.8, prevClose: 1012.15, volPerMin: 16000, exchange: 'NSE', title: 'State Bank of India' },
  LT: { base: 3580.0, prevClose: 3552.0, volPerMin: 6500, exchange: 'NSE', title: 'Larsen & Toubro' },
  ITC: { base: 468.25, prevClose: 465.1, volPerMin: 19000, exchange: 'NSE', title: 'ITC Limited' },
  GOLD: { base: 132450.0, prevClose: 131980.0, volPerMin: 2600, exchange: 'MCX', title: 'Gold (MCX)' },
  CRUDEOIL: { base: 5840.5, prevClose: 5795.25, volPerMin: 18000, exchange: 'MCX', title: 'Crude Oil (MCX)' },
};

export const CHART_SYMBOLS = Object.keys(SYMBOLS);
export const INDEX_SYMBOLS = ['NIFTY', 'BANKNIFTY', 'SENSEX', 'NIFTYIT', 'INDIAVIX'];
export const TICKER_SYMBOLS = ['NIFTY', 'SENSEX', 'NIFTYIT', 'INDIAVIX', 'RELIANCE', 'HDFCBANK', 'ICICIBANK', 'AXISBANK', 'BAJFINANCE'];

export const FEED_CONFIG = {
  mode:
    typeof window !== 'undefined' && (window.GP_FEED_LIVE === true || window.GP_FEED_MODE === 'live')
      ? 'live'
      : 'demo',
  url: typeof window !== 'undefined' ? window.GP_FEED_URL || '' : '',
  token: typeof window !== 'undefined' ? window.GP_FEED_TOKEN || '' : '',
};

/* ------------------------------------------------------------------ *
 * Seeded RNG + IST trading-calendar helpers
 * ------------------------------------------------------------------ */

function hashStr(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(seed) {
  let a = seed >>> 0;
  return function rng() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const IST_OFFSET = (5 * 60 + 30) * 60000;
const OPEN_MIN = 555; // 09:15 IST
const CLOSE_MIN = 930; // 15:30 IST
const r2 = (v) => Math.round(v * 100) / 100;

function istParts(ts) {
  const d = new Date(ts + IST_OFFSET);
  return {
    y: d.getUTCFullYear(),
    m: d.getUTCMonth(),
    d: d.getUTCDate(),
    dow: d.getUTCDay(), // 0 Sun … 6 Sat, in IST wall time
    mins: d.getUTCHours() * 60 + d.getUTCMinutes(),
  };
}

function istTs(y, m, d, mins) {
  return Date.UTC(y, m, d) - IST_OFFSET + mins * 60000;
}

function shiftDays(y, m, d, delta) {
  const dt = new Date(Date.UTC(y, m, d) + delta * 86400000);
  return { y: dt.getUTCFullYear(), m: dt.getUTCMonth(), d: dt.getUTCDate(), dow: dt.getUTCDay() };
}

function prevTradingDate(p) {
  let c = shiftDays(p.y, p.m, p.d, -1);
  while (c.dow === 0 || c.dow === 6) c = shiftDays(c.y, c.m, c.d, -1);
  return c;
}

function nextTradingDate(p) {
  let c = shiftDays(p.y, p.m, p.d, 1);
  while (c.dow === 0 || c.dow === 6) c = shiftDays(c.y, c.m, c.d, 1);
  return c;
}

const isWeekday = (dow) => dow >= 1 && dow <= 5;

function monthSlotTs(y, m) {
  let first = { y, m, d: 1, dow: new Date(Date.UTC(y, m, 1)).getUTCDay() };
  if (first.dow === 6) first = shiftDays(y, m, 1, 2);
  else if (first.dow === 0) first = shiftDays(y, m, 1, 1);
  return istTs(first.y, first.m, first.d, OPEN_MIN);
}

function shiftMonths(y, m, delta) {
  const d = new Date(Date.UTC(y, m + delta, 1));
  return { y: d.getUTCFullYear(), m: d.getUTCMonth() };
}

/** Timestamp of the most recent (still-forming) candle slot for a timeframe. */
function alignAnchor(tfMin, now = Date.now()) {
  const p = istParts(now);
  if (tfMin === 43200) {
    const cur = monthSlotTs(p.y, p.m);
    if (now >= cur) return cur;
    const prev = shiftMonths(p.y, p.m, -1);
    return monthSlotTs(prev.y, prev.m);
  }
  if (tfMin === 10080) {
    let monday = shiftDays(p.y, p.m, p.d, -(p.dow === 0 ? 6 : p.dow - 1));
    let ts = istTs(monday.y, monday.m, monday.d, OPEN_MIN);
    if (now < ts) {
      monday = shiftDays(monday.y, monday.m, monday.d, -7);
      ts = istTs(monday.y, monday.m, monday.d, OPEN_MIN);
    }
    return ts;
  }
  if (tfMin === 1440) {
    if (isWeekday(p.dow) && p.mins >= OPEN_MIN) return istTs(p.y, p.m, p.d, OPEN_MIN);
    const prev = prevTradingDate(p);
    return istTs(prev.y, prev.m, prev.d, OPEN_MIN);
  }
  const lastSlot = CLOSE_MIN - tfMin;
  if (isWeekday(p.dow)) {
    if (p.mins < OPEN_MIN) {
      const prev = prevTradingDate(p);
      return istTs(prev.y, prev.m, prev.d, lastSlot);
    }
    if (p.mins >= CLOSE_MIN) return istTs(p.y, p.m, p.d, lastSlot);
    return istTs(p.y, p.m, p.d, OPEN_MIN + Math.floor((p.mins - OPEN_MIN) / tfMin) * tfMin);
  }
  const prev = prevTradingDate(p);
  return istTs(prev.y, prev.m, prev.d, lastSlot);
}

function prevSlot(ts, tfMin) {
  const p0 = istParts(ts);
  if (tfMin === 43200) {
    const prev = shiftMonths(p0.y, p0.m, -1);
    return monthSlotTs(prev.y, prev.m);
  }
  if (tfMin === 1440) {
    const prev = prevTradingDate(p0);
    return istTs(prev.y, prev.m, prev.d, OPEN_MIN);
  }
  if (tfMin === 10080) {
    const prev = shiftDays(p0.y, p0.m, p0.d, -7);
    return istTs(prev.y, prev.m, prev.d, OPEN_MIN);
  }
  let cand = ts - tfMin * 60000;
  for (let n = 0; n < 16; n++) {
    const p = istParts(cand);
    if (!isWeekday(p.dow) || p.mins < OPEN_MIN) {
      const prev = prevTradingDate(p);
      cand = istTs(prev.y, prev.m, prev.d, CLOSE_MIN - tfMin);
      continue;
    }
    if (p.mins >= CLOSE_MIN) {
      cand = istTs(p.y, p.m, p.d, CLOSE_MIN - tfMin);
      continue;
    }
    break;
  }
  return cand;
}

function nextSlot(ts, tfMin) {
  const p0 = istParts(ts);
  if (tfMin === 43200) {
    const next = shiftMonths(p0.y, p0.m, 1);
    return monthSlotTs(next.y, next.m);
  }
  if (tfMin === 1440) {
    const next = nextTradingDate(p0);
    return istTs(next.y, next.m, next.d, OPEN_MIN);
  }
  if (tfMin === 10080) {
    const next = shiftDays(p0.y, p0.m, p0.d, 7);
    return istTs(next.y, next.m, next.d, OPEN_MIN);
  }
  let cand = ts + tfMin * 60000;
  for (let n = 0; n < 16; n++) {
    const p = istParts(cand);
    if (!isWeekday(p.dow) || p.mins < OPEN_MIN) {
      const next = nextTradingDate(p);
      cand = istTs(next.y, next.m, next.d, OPEN_MIN);
      continue;
    }
    if (p.mins > CLOSE_MIN - tfMin) {
      const next = nextTradingDate(p);
      cand = istTs(next.y, next.m, next.d, OPEN_MIN);
      continue;
    }
    break;
  }
  return cand;
}

function buildTimestamps(anchor, tfMin, count) {
  const out = new Array(count);
  let t = anchor;
  for (let i = count - 1; i >= 0; i--) {
    out[i] = t;
    t = prevSlot(t, tfMin);
  }
  return out;
}

function candleSigma(base, tfMin) {
  if (tfMin >= 43200) return base * 0.035;
  if (tfMin >= 10080) return base * 0.022;
  if (tfMin === 1440) return base * 0.011;
  return Math.min(base * 0.03, base * 0.00055 * Math.sqrt(tfMin) + base * 0.0006);
}

function uShapeFactor(ts, tfMin) {
  if (tfMin >= 1440) return 1;
  const mins = istParts(ts).mins;
  const frac = clamp01((mins - OPEN_MIN) / (CLOSE_MIN - OPEN_MIN));
  const dev = Math.abs(frac - 0.5) * 2;
  return 0.55 + 1.1 * dev * dev;
}

function clamp01(v) {
  return Math.max(0, Math.min(1, v));
}

/* ------------------------------------------------------------------ *
 * DemoFeed
 * ------------------------------------------------------------------ */

export class DemoFeed {
  constructor() {
    this._sessions = new Set();
    this._cache = new Map();
  }

  getHistory(symbol, timeframe, range = '1M') {
    const meta = SYMBOLS[symbol];
    const tfMin = TIMEFRAME_MINUTES[timeframe];
    if (!meta || !tfMin) return [];
    const count = Math.min(RANGE_COUNTS[range] ?? 420, MAX_PER_TF[timeframe] ?? 420);
    const anchor = alignAnchor(tfMin);
    const cacheKey = `${symbol}|${timeframe}|${count}|${anchor}`;
    const cached = this._cache.get(cacheKey);
    if (cached) return cached.map((row) => ({ ...row }));

    const timestamps = buildTimestamps(anchor, tfMin, count);
    const rng = mulberry32(hashStr(`${symbol}|${timeframe}|v1`));
    const phase = rng() * Math.PI * 2;
    const base = meta.base;
    const sigma = candleSigma(base, tfMin);

    let price = base * (0.985 + rng() * 0.03);
    const rows = timestamps.map((ts, i) => {
      const wave = Math.sin(i * 0.13 + phase) * sigma * 0.4 + Math.sin(i * 0.031 + phase * 2) * sigma * 0.5;
      const change = wave + (rng() * 2 - 1) * sigma * 0.85 + (base - price) * 0.0015;
      const open = price;
      const close = Math.max(base * 0.5, open + change);
      const high = Math.max(open, close) + (0.15 + rng() * 0.55) * sigma;
      const low = Math.min(open, close) - (0.15 + rng() * 0.55) * sigma;
      const vol =
        meta.volPerMin * tfMin * uShapeFactor(ts, tfMin) * (0.55 + rng() * 0.95);
      price = close;
      return {
        timestamp: ts,
        open: r2(open),
        high: r2(high),
        low: r2(low),
        close: r2(close),
        volume: Math.round(vol),
        turnover: Math.round(((open + high + low + close) / 4) * vol),
      };
    });

    // Land the last close exactly on the symbol's base price.
    const lastRow = rows[rows.length - 1];
    const delta = clampDelta(base - lastRow.close, base * 0.04);
    if (delta !== 0) {
      rows.forEach((row) => {
        row.open = r2(row.open + delta);
        row.high = r2(row.high + delta);
        row.low = r2(row.low + delta);
        row.close = r2(row.close + delta);
      });
    }
    const prevRow = rows[rows.length - 2];
    lastRow.open = prevRow ? prevRow.close : r2(base * 0.999);
    lastRow.close = base;
    lastRow.high = r2(Math.max(lastRow.open, lastRow.close) + sigma * 0.35);
    lastRow.low = r2(Math.min(lastRow.open, lastRow.close) - sigma * 0.35);

    this._cache.set(cacheKey, rows);
    return rows.map((row) => ({ ...row }));
  }

  subscribe(symbol, timeframe, onTick) {
    const meta = SYMBOLS[symbol];
    const tfMin = TIMEFRAME_MINUTES[timeframe] || 15;
    if (!meta) return { unsubscribe: () => {} };

    const history = this.getHistory(symbol, timeframe, '1M');
    const current = { ...history[history.length - 1] };
    const session = {
      symbol,
      timeframe,
      tfMin,
      meta,
      current,
      rng: mulberry32(hashStr(`${symbol}|${timeframe}|live|${current.timestamp}`)),
      candleStartReal: Date.now(),
      candleDurationMs: candleDuration(current.timestamp, tfMin),
      timer: null,
      active: true,
      onTick,
    };
    this._sessions.add(session);
    const schedule = () => {
      if (!session.active) return;
      session.timer = setTimeout(() => tick(session, schedule), 400 + session.rng() * 500);
    };
    session._schedule = schedule;
    schedule();
    return {
      unsubscribe: () => this.unsubscribe(session),
      session,
    };
  }

  unsubscribe(subscription) {
    const session = subscription?.session || subscription;
    if (!session || !this._sessions.has(session)) return;
    session.active = false;
    if (session.timer) clearTimeout(session.timer);
    this._sessions.delete(session);
  }

  dispose() {
    [...this._sessions].forEach((s) => this.unsubscribe(s));
    this._cache.clear();
  }
}

function clampDelta(v, max) {
  return Math.max(-max, Math.min(max, v));
}

/** Real-time ms a candle stays open (used for the candle-close countdown). */
export function candleDuration(ts, tfMin) {
  const slotMs = nextSlot(ts, tfMin) - ts;
  if (tfMin < 1440) return Math.min(slotMs, tfMin * 60000);
  return slotMs;
}
export const candleDurationMs = candleDuration;

function tick(session, schedule) {
  if (!session.active) return;
  // Pause ticking while the tab is hidden; the loop resumes on focus.
  if (typeof document !== 'undefined' && document.hidden) {
    schedule();
    return;
  }
  const { current, meta, tfMin, rng } = session;
  let isNewCandle = false;

  if (Date.now() - session.candleStartReal >= session.candleDurationMs) {
    const prev = current;
    session.current = {
      timestamp: nextSlot(prev.timestamp, tfMin),
      open: prev.close,
      high: prev.close,
      low: prev.close,
      close: prev.close,
      volume: 0,
      turnover: 0,
    };
    session.candleStartReal = Date.now();
    session.candleDurationMs = candleDuration(session.current.timestamp, tfMin);
    isNewCandle = true;
  } else {
    const base = meta.base;
    const sigma = candleSigma(base, tfMin);
    const ticksPerCandle = Math.max(24, Math.round(Math.min(session.candleDurationMs, 900000) / 650));
    const tickSigma = sigma / Math.sqrt(ticksPerCandle);
    const change =
      (rng() - 0.495) * tickSigma * 2 + (session.current.open - session.current.close) * 0.002;
    const close = Math.max(base * 0.7, Math.min(base * 1.35, session.current.close + change));
    session.current.close = r2(close);
    session.current.high = r2(Math.max(session.current.high, session.current.close));
    session.current.low = r2(Math.min(session.current.low, session.current.close));
    const volPerTick =
      (meta.volPerMin * tfMin * uShapeFactor(session.current.timestamp, tfMin)) / ticksPerCandle;
    const addedVol = Math.max(1, Math.round(volPerTick * (0.4 + rng() * 1.2)));
    session.current.volume += addedVol;
    session.current.turnover += Math.round(session.current.close * addedVol);
  }

  session.onTick({ ...session.current, symbol: session.symbol, timeframe: session.timeframe, isNewCandle });
  schedule();
}

/* ------------------------------------------------------------------ *
 * LiveFeed (stub) — real WebSocket when configured, demo fallback
 * ------------------------------------------------------------------ */

export class LiveFeed {
  constructor({ url = FEED_CONFIG.url, token = FEED_CONFIG.token } = {}) {
    this.url = url;
    this.token = token;
    this._demo = new DemoFeed();
    this._sockets = new Set();
  }

  async getHistory(symbol, timeframe, range = '1M') {
    if (this.url) {
      try {
        const base = this.url.replace(/^wss:/, 'https:').replace(/^ws:/, 'http:').replace(/\/stream$/, '');
        const res = await fetch(
          `${base}/history?symbol=${encodeURIComponent(symbol)}&timeframe=${encodeURIComponent(timeframe)}&range=${encodeURIComponent(range)}`,
          { headers: this.token ? { Authorization: `Bearer ${this.token}` } : {}, signal: AbortSignal.timeout(3000) }
        );
        if (res.ok) {
          const rows = await res.json();
          if (Array.isArray(rows) && rows.length) return rows;
        }
      } catch {
        /* fall through to demo history */
      }
    }
    return this._demo.getHistory(symbol, timeframe, range);
  }

  subscribe(symbol, timeframe, onTick) {
    if (!this.url || typeof WebSocket === 'undefined') {
      return this._demo.subscribe(symbol, timeframe, onTick);
    }
    const sep = this.url.includes('?') ? '&' : '?';
    const wsUrl = this.token ? `${this.url}${sep}token=${encodeURIComponent(this.token)}` : this.url;
    let ws;
    try {
      ws = new WebSocket(wsUrl);
    } catch {
      return this._demo.subscribe(symbol, timeframe, onTick);
    }
    this._sockets.add(ws);
    ws.addEventListener('open', () => {
      ws.send(JSON.stringify({ action: 'subscribe', symbol, timeframe }));
    });
    ws.addEventListener('message', (ev) => {
      try {
        const msg = JSON.parse(ev.data);
        const d = msg?.data || msg;
        if (!d || (d.symbol && d.symbol !== symbol)) return;
        const timestamp = d.timestamp ?? d.ts;
        if (!timestamp) return;
        onTick({
          symbol,
          timeframe,
          timestamp: Number(timestamp),
          open: Number(d.open),
          high: Number(d.high),
          low: Number(d.low),
          close: Number(d.close),
          volume: Number(d.volume || 0),
          turnover: Number(d.turnover || 0),
          isNewCandle: Boolean(d.isNewCandle),
        });
      } catch {
        /* ignore malformed frames */
      }
    });
    return {
      unsubscribe: () => {
        try {
          ws.send(JSON.stringify({ action: 'unsubscribe', symbol, timeframe }));
        } catch {
          /* socket already gone */
        }
        try {
          ws.close();
        } catch {
          /* noop */
        }
        this._sockets.delete(ws);
      },
    };
  }

  unsubscribe(subscription) {
    subscription?.unsubscribe?.();
  }

  dispose() {
    this._sockets.forEach((ws) => {
      try {
        ws.close();
      } catch {
        /* noop */
      }
    });
    this._sockets.clear();
    this._demo.dispose();
  }
}

/* ------------------------------------------------------------------ *
 * GoPocketFeed — same-origin backend proxy (REST + WebSocket).
 * Endpoints live in ./feedConfig.js. No credentials in client code:
 * calls are same-origin and unauthenticated; the proxy holds secrets.
 * ------------------------------------------------------------------ */

function normalizeBar(r) {
  if (!r) return null;
  const timestamp = Number(r.timestamp ?? r.ts ?? r.time);
  const open = Number(r.open);
  const high = Number(r.high);
  const low = Number(r.low);
  const close = Number(r.close);
  if (!Number.isFinite(timestamp) || ![open, high, low, close].every(Number.isFinite)) return null;
  return {
    timestamp,
    open,
    high,
    low,
    close,
    volume: Number(r.volume || 0),
    turnover: Number(r.turnover || 0),
  };
}

function normalizeTickMsg(msg, fallbackSymbol, fallbackTimeframe) {
  const d = msg?.data || msg;
  if (!d || typeof d !== 'object') return null;
  const bar = normalizeBar(d);
  if (!bar) return null;
  return {
    ...bar,
    symbol: d.symbol || fallbackSymbol,
    timeframe: d.timeframe || fallbackTimeframe,
    isNewCandle: Boolean(d.isNewCandle),
  };
}

export class GoPocketFeed {
  constructor() {
    /** 'delayed' (logged-out default) until the server says 'realtime'. */
    this.mode = 'delayed';
    this._sessions = new Map(); // key -> session
  }

  _key(symbol, timeframe) {
    return `${symbol}|${timeframe}`;
  }

  _historyUrl(symbol, timeframe, range) {
    const qs = new URLSearchParams({ symbol, timeframe, range });
    return `${FEED_ENDPOINTS.apiBase}${FEED_ENDPOINTS.history}?${qs}`;
  }

  _streamUrl(symbol, timeframe) {
    const qs = new URLSearchParams({ symbol, timeframe });
    const proto = typeof window !== 'undefined' && window.location.protocol === 'https:' ? 'wss:' : 'ws:';
    const host = typeof window !== 'undefined' ? window.location.host : '127.0.0.1:3000';
    return `${proto}//${host}${FEED_ENDPOINTS.apiBase}${FEED_ENDPOINTS.stream}?${qs}`;
  }

  async getHistory(symbol, timeframe, range = '1M') {
    const res = await fetch(this._historyUrl(symbol, timeframe, range), {
      headers: { Accept: 'application/json' },
      signal: AbortSignal.timeout(FEED_BEHAVIOUR.requestTimeoutMs),
    });
    if (!res.ok) throw new Error(`GoPocket history HTTP ${res.status}`);
    const json = await res.json();
    if (json && typeof json.mode === 'string') {
      this.mode = json.mode === 'realtime' ? 'realtime' : 'delayed';
    }
    const rows = Array.isArray(json) ? json : json.candles || json.data || [];
    return rows.map(normalizeBar).filter(Boolean);
  }

  /** Reachability probe used before swapping the singleton to this feed. */
  async probe() {
    const p = FEED_BEHAVIOUR.probe;
    const rows = await this.getHistory(p.symbol, p.timeframe, p.range);
    if (!rows.length) throw new Error('GoPocket history empty');
    return rows;
  }

  subscribe(symbol, timeframe, onTick) {
    const key = this._key(symbol, timeframe);
    let session = this._sessions.get(key);
    if (!session) {
      session = {
        key,
        symbol,
        timeframe,
        listeners: new Set(),
        ws: null,
        timer: null,
        pollTimer: null,
        attempts: 0,
        opened: false,
        lastTs: 0,
      };
      this._sessions.set(key, session);
      this._connect(session);
    }
    session.listeners.add(onTick);
    return { unsubscribe: () => this.unsubscribe(key, onTick) };
  }

  _emit(session, tick) {
    if (tick.timestamp < session.lastTs) return; // stale frame
    const isNewCandle = tick.timestamp > session.lastTs;
    session.lastTs = tick.timestamp;
    const out = tick.isNewCandle === undefined ? { ...tick, isNewCandle } : tick;
    session.listeners.forEach((fn) => {
      try {
        fn(out);
      } catch {
        /* listener disposed mid-tick */
      }
    });
  }

  _connect(session) {
    if (typeof WebSocket === 'undefined') {
      this._startPolling(session);
      return;
    }
    let ws;
    try {
      ws = new WebSocket(this._streamUrl(session.symbol, session.timeframe));
    } catch {
      this._scheduleReconnect(session);
      return;
    }
    session.ws = ws;
    ws.addEventListener('open', () => {
      session.opened = true;
      session.attempts = 0;
      try {
        ws.send(JSON.stringify({ action: 'subscribe', symbol: session.symbol, timeframe: session.timeframe }));
      } catch {
        /* socket closing */
      }
    });
    ws.addEventListener('message', (ev) => {
      try {
        const tick = normalizeTickMsg(JSON.parse(ev.data), session.symbol, session.timeframe);
        if (!tick || tick.symbol !== session.symbol) return;
        this._emit(session, tick);
      } catch {
        /* ignore malformed frames */
      }
    });
    const onDown = () => {
      if (session.ws === ws) session.ws = null;
      if (!this._sessions.has(session.key)) return;
      if (!session.opened && ++session.attempts >= FEED_BEHAVIOUR.maxSocketAttemptsBeforePoll) {
        this._startPolling(session);
        return;
      }
      this._scheduleReconnect(session);
    };
    ws.addEventListener('close', onDown);
    ws.addEventListener('error', onDown);
  }

  _scheduleReconnect(session) {
    if (session.timer || !this._sessions.has(session.key)) return;
    const { reconnectInitialMs, reconnectMaxMs, reconnectFactor } = FEED_BEHAVIOUR;
    const delay = Math.min(reconnectMaxMs, reconnectInitialMs * Math.pow(reconnectFactor, session.attempts));
    session.timer = setTimeout(() => {
      session.timer = null;
      if (this._sessions.has(session.key)) this._connect(session);
    }, delay);
  }

  _startPolling(session) {
    if (session.pollTimer) return;
    const poll = async () => {
      session.pollTimer = setTimeout(poll, FEED_BEHAVIOUR.pollIntervalMs);
      if (typeof document !== 'undefined' && document.hidden) return; // pause off-tab
      try {
        const rows = await this.getHistory(session.symbol, session.timeframe, FEED_BEHAVIOUR.probe.range);
        const last = rows[rows.length - 1];
        if (last && last.timestamp >= session.lastTs) {
          this._emit(session, { ...last, symbol: session.symbol, timeframe: session.timeframe });
        }
      } catch {
        /* API down — next poll retries */
      }
    };
    poll();
  }

  unsubscribe(key, onTick) {
    if (key && typeof key === 'object') {
      key.unsubscribe?.(); // subscription-object form
      return;
    }
    const session = this._sessions.get(key);
    if (!session) return;
    if (onTick) session.listeners.delete(onTick);
    if (onTick && session.listeners.size > 0) return;
    this._sessions.delete(key);
    if (session.timer) clearTimeout(session.timer);
    if (session.pollTimer) clearTimeout(session.pollTimer);
    try {
      session.ws?.close();
    } catch {
      /* already closed */
    }
    session.ws = null;
  }

  dispose() {
    [...this._sessions.keys()].forEach((k) => this.unsubscribe(k));
  }
}

/* ------------------------------------------------------------------ *
 * Feed facade — the shared singleton every widget reads from.
 * Starts on DemoFeed; initMarketFeed() probes the same-origin
 * GoPocket API and swaps the implementation (re-subscribing tracked
 * subscriptions) only when the probe succeeds. On any failure the
 * app stays on DemoFeed. `mode` is 'demo' | 'delayed' | 'realtime'.
 * ------------------------------------------------------------------ */

class FeedFacade {
  constructor() {
    this._impl = new DemoFeed();
    this.mode = 'demo';
    this._tracked = new Set();
    this._listeners = new Set();
    this._activated = false;
  }

  getHistory(symbol, timeframe, range) {
    const result = this._impl.getHistory(symbol, timeframe, range);
    if (result && typeof result.then === 'function') {
      return result.then((rows) => {
        this._syncMode();
        return rows;
      });
    }
    this._syncMode();
    return result; // DemoFeed is synchronous (side panel seeds from it)
  }

  subscribe(symbol, timeframe, onTick) {
    const rec = { symbol, timeframe, onTick, sub: null };
    rec.sub = this._impl.subscribe(symbol, timeframe, onTick);
    this._tracked.add(rec);
    const self = this;
    return {
      unsubscribe() {
        if (!self._tracked.delete(rec)) return;
        try {
          rec.sub?.unsubscribe?.();
        } catch {
          /* gone */
        }
      },
    };
  }

  unsubscribe(subscription) {
    subscription?.unsubscribe?.();
  }

  _syncMode() {
    const m = this._impl.mode;
    if (m && m !== this.mode) this._setMode(m);
  }

  _setMode(mode) {
    if (mode === this.mode) return;
    this.mode = mode;
    this._listeners.forEach((fn) => {
      try {
        fn(mode);
      } catch {
        /* listener gone */
      }
    });
  }

  onModeChange(fn) {
    this._listeners.add(fn);
    return () => this._listeners.delete(fn);
  }

  async activateGoPocket() {
    if (this._activated) return this.mode;
    this._activated = true;
    const gp = new GoPocketFeed();
    try {
      await gp.probe();
    } catch {
      return this.mode; // API unreachable — stay on DemoFeed
    }
    const old = this._impl;
    this._impl = gp;
    this._tracked.forEach((rec) => {
      try {
        rec.sub?.unsubscribe?.();
      } catch {
        /* gone */
      }
      try {
        rec.sub = gp.subscribe(rec.symbol, rec.timeframe, rec.onTick);
      } catch {
        rec.sub = null;
      }
    });
    try {
      old.dispose?.();
    } catch {
      /* noop */
    }
    this._setMode(gp.mode || 'delayed');
    return this.mode;
  }

  dispose() {
    this._tracked.clear();
    try {
      this._impl.dispose?.();
    } catch {
      /* noop */
    }
  }
}

/** Shared singleton — every dashboard widget reads from this one feed. */
export const feed = new FeedFacade();

export function createFeed() {
  return feed;
}

/** Probe the same-origin GoPocket API and swap feeds on success. */
export function initMarketFeed() {
  return feed.activateGoPocket();
}
