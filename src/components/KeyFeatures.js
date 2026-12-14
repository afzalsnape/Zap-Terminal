import { SectionBadge } from './Icons.js';

export function KeyFeatures() {
  return `
    <section class="kf-section" id="features" aria-labelledby="kf-title">
      <svg class="kf-circuit kf-circuit--left" viewBox="0 0 260 120" fill="none" aria-hidden="true">
        <path d="M0 78H52L76 54H132L152 34" stroke="rgba(107,26,255,0.32)" stroke-width="1"/>
        <path d="M0 96H68L92 72H142" stroke="rgba(255,255,255,0.08)" stroke-width="1"/>
        <circle cx="155" cy="31" r="4" stroke="#b892ff" stroke-width="1.2" fill="#000"/>
        <circle cx="146" cy="72" r="3.5" stroke="rgba(184,146,255,0.7)" stroke-width="1.2" fill="#000"/>
        <circle cx="188" cy="14" r="3.5" stroke="rgba(255,255,255,0.4)" stroke-width="1.2" fill="#000"/>
      </svg>
      <svg class="kf-circuit kf-circuit--right" viewBox="0 0 260 120" fill="none" aria-hidden="true">
        <path d="M260 78H208L184 54H128L108 34" stroke="rgba(107,26,255,0.32)" stroke-width="1"/>
        <path d="M260 96H192L168 72H118" stroke="rgba(255,255,255,0.08)" stroke-width="1"/>
        <circle cx="105" cy="31" r="4" stroke="#b892ff" stroke-width="1.2" fill="#000"/>
        <circle cx="114" cy="72" r="3.5" stroke="rgba(184,146,255,0.7)" stroke-width="1.2" fill="#000"/>
        <circle cx="72" cy="14" r="3.5" stroke="rgba(255,255,255,0.4)" stroke-width="1.2" fill="#000"/>
      </svg>

      <div class="container">
        <div class="kf-header">
          ${SectionBadge('Key Features')}
          <h2 id="kf-title" class="heading-h2 kf-title">Complete Features for Smart Traders</h2>
          <p class="section-sub kf-sub">
            Every detail is designed to simplify your trading, from analysing a chart to placing the order.
          </p>
        </div>

        <div class="kf-bento">
          <!-- Row 1: Two Large Cards -->
          <div class="kf-row-top">
            <article class="zap-card kf-card kf-card--lg">
              <div class="kf-card__text">
                <h3 class="kf-card__title">Multi-Workspace Charts</h3>
                <p class="kf-card__desc">Keep multiple instrument charts and market views together in one workspace.</p>
              </div>
              <div class="kf-illus kf-illus--workspace dot-grid" aria-hidden="true">
                <div class="kf-workspace-ui">
                  <div class="kf-ui-toolbar">
                    <span><i class="kf-live-dot"></i> CHART WORKSPACE</span>
                    <span class="mono">2 VIEWS</span>
                  </div>
                  <div class="kf-workspace-grid">
                    <div class="kf-mini-chart kf-mini-chart--primary">
                      <div class="kf-mini-chart__head"><span>SBIN-EQ</span><span class="mono">1D</span></div>
                      <svg viewBox="0 0 300 105" fill="none">
                        <path class="kf-chart-gridline" d="M0 20H300M0 46H300M0 72H300M0 98H300M50 0V105M110 0V105M170 0V105M230 0V105"/>
                        <path class="kf-chart-fill" d="M4 81L32 71L57 76L82 48L108 57L136 36L161 51L189 28L218 42L248 20L278 27L300 10V105H4Z"/>
                        <path class="kf-chart-line" d="M4 81L32 71L57 76L82 48L108 57L136 36L161 51L189 28L218 42L248 20L278 27L300 10"/>
                        <circle cx="248" cy="20" r="3.5" class="kf-chart-point"/>
                      </svg>
                    </div>
                    <div class="kf-mini-chart kf-mini-chart--secondary">
                      <div class="kf-mini-chart__head"><span>NIFTY 50</span><span class="mono">5M</span></div>
                      <svg viewBox="0 0 160 105" fill="none">
                        <path class="kf-chart-gridline" d="M0 20H160M0 46H160M0 72H160M0 98H160M40 0V105M80 0V105M120 0V105"/>
                        <path class="kf-chart-line kf-chart-line--secondary" d="M3 73L22 62L41 69L59 44L78 51L98 32L116 39L136 21L157 27"/>
                        <path class="kf-volume-bars" d="M10 100V87M26 100V81M42 100V91M58 100V76M74 100V85M90 100V68M106 100V78M122 100V59M138 100V71M154 100V55"/>
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </article>

            <article class="zap-card kf-card kf-card--lg">
              <div class="kf-card__text">
                <h3 class="kf-card__title">Strategy &amp; Indicators</h3>
                <p class="kf-card__desc">Add strategy planning and technical indicators to your chart review.</p>
              </div>
              <div class="kf-illus kf-illus--indicators dot-grid-brand" aria-hidden="true">
                <div class="kf-indicator-ui">
                  <div class="kf-indicator-ui__head">
                    <span>SBIN-EQ <b>DEMO</b></span>
                    <span class="mono">5M <i>1D</i> 1W</span>
                  </div>
                  <svg class="kf-indicator-chart" viewBox="0 0 360 132" fill="none">
                    <path class="kf-chart-gridline" d="M0 24H360M0 52H360M0 80H360M0 108H360M60 0V132M120 0V132M180 0V132M240 0V132M300 0V132"/>
                    <path class="kf-indicator-band" d="M4 88L34 82L63 94L91 61L120 70L148 50L178 60L205 38L235 48L263 32L294 43L326 19L356 25"/>
                    <path class="kf-indicator-line" d="M4 101L34 92L63 87L91 75L120 78L148 64L178 65L205 55L235 56L263 48L294 47L326 35L356 31"/>
                    <path class="kf-indicator-signal" d="M4 116C44 110 50 119 89 105S139 111 178 98S230 106 269 91S320 99 356 82"/>
                    <circle cx="326" cy="19" r="4" class="kf-chart-point"/>
                  </svg>
                  <div class="kf-indicator-tags">
                    <span>EMA 20</span><span>RSI 14</span><span>MACD</span>
                  </div>
                </div>
              </div>
            </article>
          </div>

          <!-- Row 2: Three Cards -->
          <div class="kf-row-bot">
            <article class="zap-card kf-card kf-card--sm">
              <div class="kf-card__text">
                <h3 class="kf-card__title">Trade from Charts</h3>
                <p class="kf-card__desc">Review price movement and prepare orders from the chart workspace.</p>
              </div>
              <div class="kf-illus kf-illus--trade-chart dot-grid" aria-hidden="true">
                <div class="kf-trade-chart-ui">
                  <div class="kf-trade-chart-ui__head"><span>SBIN-EQ</span><span class="mono">ORDER READY</span></div>
                  <svg viewBox="0 0 340 145" fill="none">
                    <path class="kf-chart-gridline" d="M0 24H340M0 54H340M0 84H340M0 114H340M56 0V145M112 0V145M168 0V145M224 0V145M280 0V145"/>
                    <path class="kf-order-level" d="M0 84H340"/>
                    <path class="kf-trade-price-line" d="M4 117L29 102L52 108L75 76L98 83L122 62L145 71L169 43L192 54L216 33L239 49L263 27L286 37L310 17L336 24"/>
                    <circle cx="239" cy="49" r="5" class="kf-chart-point"/>
                  </svg>
                  <div class="kf-order-ticket">
                    <span class="mono">BUY</span>
                    <strong>SBIN-EQ</strong>
                    <i aria-hidden="true">+</i>
                  </div>
                  <div class="kf-chart-crosshair" aria-hidden="true"></div>
                </div>
              </div>
            </article>

            <article class="zap-card kf-card kf-card--sm">
              <div class="kf-card__text">
                <h3 class="kf-card__title">Market Watch &amp; Watchlist</h3>
                <p class="kf-card__desc">Track selected symbols and market context in a focused watchlist.</p>
              </div>
              <div class="kf-illus kf-illus--watchlist dot-grid" aria-hidden="true">
                <div class="kf-watchlist-ui">
                  <div class="kf-watchlist-ui__head"><span>MARKET WATCH</span><span class="mono">4 SYMBOLS</span></div>
                  ${[
                    ['NIFTY 50', 'NSE', 'M 7 20L15 14L23 17L31 8L39 11L48 4'],
                    ['SENSEX', 'BSE', 'M 7 18L15 19L23 11L31 13L39 6L48 8'],
                    ['SBIN-EQ', 'NSE', 'M 7 18L15 12L23 16L31 8L39 10L48 5'],
                    ['TCS', 'NSE', 'M 7 19L15 13L23 15L31 9L39 12L48 6'],
                  ].map(
                    ([symbol, exchange, path]) => `
                      <div class="kf-watchlist-row">
                        <span class="kf-watchlist-symbol"><i></i><b>${symbol}</b><small>${exchange}</small></span>
                        <svg viewBox="0 0 54 24" fill="none"><path d="${path}"/></svg>
                        <span class="kf-watchlist-action">+</span>
                      </div>
                    `
                  ).join('')}
                </div>
              </div>
            </article>

            <article class="kf-card kf-card--sm kf-card--highlight">
              <div class="kf-card__text kf-card__text--center">
                <span class="kf-scalper-label mono">Order workflow</span>
                <h3 class="kf-card__title">Advanced Trading Tools</h3>
              </div>
              <div class="kf-tools-visual" aria-hidden="true">
                <span class="kf-tool-orbit kf-tool-orbit--one"></span>
                <span class="kf-tool-orbit kf-tool-orbit--two"></span>
                <div class="kf-tool-chip kf-tool-chip--chart">
                  <svg viewBox="0 0 24 24" fill="none"><path d="M4 18V10M10 18V5M16 18v-6M22 18V8"/></svg>
                </div>
                <div class="kf-tool-chip kf-tool-chip--sliders">
                  <svg viewBox="0 0 24 24" fill="none"><path d="M4 7h16M4 17h16M9 4v6M15 14v6"/></svg>
                </div>
                <div class="kf-tool-chip kf-tool-chip--target">
                  <svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 1v3M23 12h-3"/></svg>
                </div>
                <div class="kf-tool-center"><span class="mono">Z</span></div>
              </div>
              <div class="kf-glance-wrap">
                <a href="https://zap.gopocket.in/" class="kf-glance-btn">
                  <span>Explore Terminal</span>
                  <span aria-hidden="true">⚡</span>
                </a>
              </div>
            </article>
          </div>

          <!-- Row 3: Zap Inside Features -->
          <div class="kf-row-extra">
            <article class="zap-card kf-card kf-card--sm">
              <div class="kf-card__text">
                <h3 class="kf-card__title">Bar Replay</h3>
                <p class="kf-card__desc">Rewind and replay price action bar-by-bar to study setups and refine entries.</p>
              </div>
            </article>
            <article class="zap-card kf-card kf-card--sm">
              <div class="kf-card__text">
                <h3 class="kf-card__title">Smart Exit</h3>
                <p class="kf-card__desc">Automated exit signals with trailing stops and profit targets to protect gains.</p>
              </div>
            </article>
            <article class="zap-card kf-card kf-card--sm">
              <div class="kf-card__text">
                <h3 class="kf-card__title">Chart Analysis</h3>
                <p class="kf-card__desc">In-depth technical chart patterns, trend lines, and key level annotations.</p>
              </div>
            </article>
          </div>

          <!-- Row 4: Zap Inside Features -->
          <div class="kf-row-extra">
            <article class="zap-card kf-card kf-card--sm">
              <div class="kf-card__text">
                <h3 class="kf-card__title">Technical Indicators</h3>
                <p class="kf-card__desc">EMA, RSI, MACD, Bollinger Bands and more built into every chart view.</p>
              </div>
            </article>
            <article class="zap-card kf-card kf-card--sm">
              <div class="kf-card__text">
                <h3 class="kf-card__title">Market Trend Analysis</h3>
                <p class="kf-card__desc">Real-time trend detection across NSE, BSE and MCX with strength scoring.</p>
              </div>
            </article>
            <article class="zap-card kf-card kf-card--sm">
              <div class="kf-card__text">
                <h3 class="kf-card__title">Strategy Tester</h3>
                <p class="kf-card__desc">Backtest trading strategies against historical data with performance metrics.</p>
              </div>
            </article>
          </div>

          <!-- Row 5: Zap Inside Features -->
          <div class="kf-row-extra">
            <article class="zap-card kf-card kf-card--sm">
              <div class="kf-card__text">
                <h3 class="kf-card__title">Pine Script</h3>
                <p class="kf-card__desc">Custom strategy scripts and indicators powered by Pine Script compatibility.</p>
              </div>
            </article>
            <article class="zap-card kf-card kf-card--sm">
              <div class="kf-card__text">
                <h3 class="kf-card__title">Portfolio Simulation</h3>
                <p class="kf-card__desc">Paper-trade and simulate portfolio performance before deploying real capital.</p>
              </div>
            </article>
            <article class="zap-card kf-card kf-card--sm">
              <div class="kf-card__text">
                <h3 class="kf-card__title">Historical Analysis</h3>
                <p class="kf-card__desc">Deep-dive into past market data with advanced charting and study tools.</p>
              </div>
            </article>
          </div>

          <!-- Row 6: Zap Inside Features -->
          <div class="kf-row-extra">
            <article class="zap-card kf-card kf-card--sm">
              <div class="kf-card__text">
                <h3 class="kf-card__title">Multi Chart Layout</h3>
                <p class="kf-card__desc">Arrange multiple instrument charts side-by-side in custom grid layouts.</p>
              </div>
            </article>
            <article class="zap-card kf-card kf-card--sm">
              <div class="kf-card__text">
                <h3 class="kf-card__title">Multiple Timeframes</h3>
                <p class="kf-card__desc">Switch seamlessly between 1m, 5m, 15m, 1H, 1D and beyond on any symbol.</p>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  `;
}
