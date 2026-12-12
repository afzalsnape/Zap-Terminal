/* ============================================================================
 * GoPocket market-feed endpoint config — THE single place to map endpoints.
 *
 * The backend team maps these same-origin paths to the real GoPocket
 * market service (REST history + WebSocket stream). The backend proxy
 * holds ALL secrets: never put API keys, tokens or broker credentials in
 * this file, in client code, or in VITE_ / NEXT_PUBLIC_ env vars.
 *
 * Expected shapes:
 *   GET {history}?symbol=NIFTY&timeframe=15m&range=1D
 *     -> { mode: 'realtime' | 'delayed', candles: KLineData[] }
 *     (a bare KLineData[] array is also accepted; mode then defaults
 *      to 'delayed' for logged-out visitors)
 *   WS  {stream}?symbol=NIFTY&timeframe=15m
 *     -> tick frames: { symbol, timeframe, timestamp, open, high, low,
 *        close, volume, turnover, isNewCandle }
 *        (or wrapped as { data: { ...tick } })
 *
 * When the API is unreachable the app falls back to DemoFeed and shows
 * the "Demo Feed" badge.
 * ========================================================================== */

export const FEED_ENDPOINTS = {
  /** Same-origin API base. '' = same origin as the page. */
  apiBase: '',
  /** REST history endpoint (GET). */
  history: '/api/market/history',
  /** WebSocket tick stream endpoint. */
  stream: '/api/market/stream',
};

export const FEED_BEHAVIOUR = {
  /** Abort a history request after this long and treat the API as down. */
  requestTimeoutMs: 2500,
  /** Polling interval for the last bar when WebSocket is unavailable. */
  pollIntervalMs: 2000,
  /** WebSocket reconnect backoff: initialMs * factor^n, capped. */
  reconnectInitialMs: 1000,
  reconnectMaxMs: 30000,
  reconnectFactor: 2,
  /** Consecutive failed socket attempts before switching to polling. */
  maxSocketAttemptsBeforePoll: 3,
  /** Symbol/timeframe/range used to probe API reachability at boot. */
  probe: { symbol: 'NIFTY', timeframe: '15m', range: '1D' },
};
