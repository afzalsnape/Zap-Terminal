# GoPocket Terminal Zap (marketing site)

Static site (`node server.js`, serves on `127.0.0.1:3000`). The hero contains
a working replica of the Zap terminal chart screen built on KLineChart v9
(Apache-2.0, vendored at `src/vendor/klinecharts.esm.js`).

## Data feed: DemoFeed vs LiveFeed

All chart, ticker-strip, watchlist and positions data flows through one
interface (`src/feed/DataFeed.js`):

- `getHistory(symbol, timeframe, range)` -> OHLCV candles
- `subscribe(symbol, timeframe, onTick)` -> `{ unsubscribe() }`
- Tick shape: `{ symbol, timeframe, timestamp, open, high, low, close, volume, turnover, isNewCandle }`

### Default: DemoFeed

Deterministic seeded random-walk OHLCV (NSE hours 09:15-15:30 IST, weekends
skipped, U-shaped intraday volume). No network. This is what the public page
runs; all prices, balances (NSE Rs 1,00,000 / MCX Rs 50,000) and the account
code (`DEMO01`) are demo values only.

### Switching to the live WebSocket feed (stub)

`LiveFeed` in `src/feed/DataFeed.js` is a stub wired to the same tick shape.
Because this is a static build (no bundler env injection), it reads window
globals that a Vite-hosted deployment maps from env vars:

| Env var            | Window global       |
| ------------------ | ------------------- |
| `VITE_GP_FEED_URL` | `window.GP_FEED_URL` |
| `VITE_GP_FEED_TOKEN` | `window.GP_FEED_TOKEN` |

To enable it, set the globals before `src/main.js` loads, for example with an
inline script injected by your host in `index.html`:

```html
<script>
  window.GP_FEED_LIVE = true;
  window.GP_FEED_URL = 'wss://feed.gopocket.in/stream';
  window.GP_FEED_TOKEN = '<token>';
</script>
```

Then implement the socket handling in `LiveFeed` (connect, subscribe per
symbol/timeframe, map messages to the tick shape above). Leaving the globals
unset keeps the DemoFeed. See `.env.example` for a template.
