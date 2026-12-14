import { SectionBadge } from './Icons.js';

import { SectionBadge } from './Icons.js';

const ZAP_FEATURES = [
  // Featured large bubble
  {
    title: 'Bar Replay',
    desc: 'Rewind and replay price action bar-by-bar.',
    icon: `<path stroke="#22c55e" stroke-width="2.5" fill="none" d="M6 12L10 8L14 14L18 6"/><circle cx="14" cy="14" r="2" fill="#22c55e"/>`,
    featured: true,
  },
  // Small bubbles
  {
    title: 'Smart Exit',
    desc: 'Automated exit signals with trailing stops.',
    icon: `<path stroke="#ef4444" stroke-width="2.5" fill="none" d="M8 6L12 10L16 6M12 10L12 18"/><circle cx="12" cy="10" r="2" fill="#ef4444"/>`,
  },
  {
    title: 'Chart Analysis',
    desc: 'In-depth technical chart patterns.',
    icon: `<path stroke="#22c55e" stroke-width="2.5" fill="none" d="M6 14L10 10L14 16L18 6"/><path stroke="#22c55e" stroke-width="2" fill="none" d="M4 16H20"/>`,
  },
  {
    title: 'Technical Indicators',
    desc: 'EMA, RSI, MACD, Bollinger Bands.',
    icon: `<path stroke="#a855f7" stroke-width="2.5" fill="none" d="M6 18L10 12L14 18L18 12"/><circle cx="10" cy="12" r="1.5" fill="#a855f7"/><circle cx="14" cy="18" r="1.5" fill="#a855f7"/>`,
    highlight: true,
  },
  {
    title: 'Market Trend Analysis',
    desc: 'Real-time trend detection across NSE, BSE, MCX.',
    icon: `<path stroke="#22c55e" stroke-width="2.5" fill="none" d="M6 12L10 8L14 12L18 8"/><path stroke="#ef4444" stroke-width="2" fill="none" d="M6 8L18 8"/>`,
  },
  {
    title: 'Strategy Tester',
    desc: 'Backtest trading strategies historically.',
    icon: `<path stroke="#ef4444" stroke-width="2.5" fill="none" d="M6 6H18V18H6Z"/><path stroke="#22c55e" stroke-width="2" fill="none" d="M8 8L12 12L16 8"/>`,
  },
  {
    title: 'Pine Script',
    desc: 'Custom strategy scripts and indicators.',
    icon: `<path stroke="#22c55e" stroke-width="2.5" fill="none" d="M6 6L6 18L18 18L18 6"/><path stroke="#ef4444" stroke-width="2" fill="none" d="M10 10L14 10L14 14"/>`,
  },
  {
    title: 'Portfolio Simulation',
    desc: 'Paper-trade and simulate portfolio performance.',
    icon: `<path stroke="#a855f7" stroke-width="2.5" fill="none" d="M6 14L12 8L18 14"/><path stroke="#22c55e" stroke-width="2" fill="none" d="M6 8L18 8M6 18L18 18"/>`,
  },
  {
    title: 'Historical Analysis',
    desc: 'Deep-dive into past market data.',
    icon: `<path stroke="#ef4444" stroke-width="2.5" fill="none" d="M6 16L10 12L14 16L18 12"/><circle cx="10" cy="12" r="2" fill="#ef4444"/>`,
  },
  {
    title: 'Multi Chart Layout',
    desc: 'Arrange multiple charts side-by-side.',
    icon: `<path stroke="#22c55e" stroke-width="2.5" fill="none" d="M6 6H12V12H6ZM14 6H20V12H14ZM6 14H12V20H6ZM14 14H20V20H14Z"/>`,
  },
  {
    title: 'Multiple Timeframes',
    desc: '1m, 5m, 15m, 1H, 1D and beyond.',
    icon: `<path stroke="#a855f7" stroke-width="2.5" fill="none" d="M6 14L10 10L14 14L18 10"/><path stroke="#22c55e" stroke-width="2" fill="none" d="M6 10L18 10"/>`,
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

        <div class="zif-bubbles">
          ${ZAP_FEATURES.map(
            (f) => `
            <article class="zif-bubble${f.featured ? ' zif-bubble--featured' : ''}${f.highlight ? ' zif-bubble--highlight' : ''}" title="${f.title}">
              <div class="zif-bubble__icon">
                <svg width="28" height="28" viewBox="0 0 24 24">${f.icon}</svg>
              </div>
              <div class="zif-bubble__label">${f.title}</div>
            </article>
          `
          ).join('')}
        </div>
      </div>
    </section>
  `;
}