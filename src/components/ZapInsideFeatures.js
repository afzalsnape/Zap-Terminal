import { SectionBadge } from './Icons.js';

const ZAP_FEATURES = [
  {
    title: 'Bar Replay',
    desc: 'Rewind and replay price action bar-by-bar to study setups and refine entries.',
  },
  {
    title: 'Smart Exit',
    desc: 'Automated exit signals with trailing stops and profit targets to protect gains.',
  },
  {
    title: 'Chart Analysis',
    desc: 'In-depth technical chart patterns, trend lines, and key level annotations.',
  },
  {
    title: 'Technical Indicators',
    desc: 'EMA, RSI, MACD, Bollinger Bands and more built into every chart view.',
    highlight: true,
  },
  {
    title: 'Market Trend Analysis',
    desc: 'Real-time trend detection across NSE, BSE and MCX with strength scoring.',
  },
  {
    title: 'Strategy Tester',
    desc: 'Backtest trading strategies against historical data with performance metrics.',
  },
  {
    title: 'Pine Script',
    desc: 'Custom strategy scripts and indicators powered by Pine Script compatibility.',
  },
  {
    title: 'Portfolio Simulation',
    desc: 'Paper-trade and simulate portfolio performance before deploying real capital.',
  },
  {
    title: 'Historical Analysis',
    desc: 'Deep-dive into past market data with advanced charting and study tools.',
  },
  {
    title: 'Multi Chart Layout',
    desc: 'Arrange multiple instrument charts side-by-side in custom grid layouts.',
  },
  {
    title: 'Multiple Timeframes',
    desc: 'Switch seamlessly between 1m, 5m, 15m, 1H, 1D and beyond on any symbol.',
    highlight: true,
  },
];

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

        <div class="zif-grid">
          ${ZAP_FEATURES.map(
            (f) => `
            <article class="zif-card${f.highlight ? ' zif-card--highlight' : ''}">
              <div class="zif-card__text">
                <h3 class="zif-card__title">${f.title}</h3>
                <p class="zif-card__desc">${f.desc}</p>
              </div>
            </article>
          `
          ).join('')}
        </div>
      </div>
    </section>
  `;
}