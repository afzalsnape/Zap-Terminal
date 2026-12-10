import { SectionBadge } from './Icons.js';
import { TerminalDashboard } from './TerminalDashboard.js';

const USE_CASES = [
  {
    num: '01',
    title: 'Swing Trading',
    desc: 'Leverage in-depth technical analysis and market trends to maximize gains over a span of days to weeks.',
    timeframe: '1M',
  },
  {
    num: '02',
    title: 'Day Trading',
    desc: 'Execute rapid trades with real-time data to capitalize on intraday price fluctuations.',
    timeframe: '1D',
  },
  {
    num: '03',
    title: 'Long-Term Investment',
    desc: 'Build and manage a sustainable portfolio with comprehensive fundamental analysis for long-term growth.',
    timeframe: '1Y',
  },
];

export function UseCases() {
  return `
    <section class="uc-section" id="use-cases" aria-labelledby="uc-title">
      <div class="container uc-grid">
        <div class="uc-left">
          <div class="uc-header">
            ${SectionBadge('Use Cases')}
            <h2 id="uc-title" class="heading-h2 uc-title">Real-World Use Cases</h2>
          </div>

          <div class="uc-list" role="tablist" aria-label="Trading Use Cases">
            ${USE_CASES.map(
              (item, index) => `
              <button
                type="button"
                role="tab"
                aria-selected="${index === 0 ? 'true' : 'false'}"
                class="uc-item ${index === 0 ? 'is-active dot-grid-brand' : ''}"
                data-uc-index="${index}"
                data-uc-timeframe="${item.timeframe}"
              >
                <span class="uc-item__num mono">${item.num}</span>
                <span class="uc-item__content">
                  <span class="uc-item__title">${item.title}</span>
                  <span class="uc-item__desc">${item.desc}</span>
                </span>
              </button>
            `
            ).join('')}
          </div>
        </div>

        <div class="uc-right">
          <div class="uc-dashboard-frame" id="uc-dashboard-frame">
            ${TerminalDashboard({ id: 'usecase-terminal', showAssetHistory: true })}
          </div>
        </div>
      </div>
    </section>
  `;
}

export function initUseCases() {
  const buttons = Array.from(document.querySelectorAll('[data-uc-index]'));
  const frame = document.getElementById('uc-dashboard-frame');
  if (!buttons.length || !frame) return;

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      buttons.forEach((b) => {
        b.classList.remove('is-active', 'dot-grid-brand');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('is-active', 'dot-grid-brand');
      btn.setAttribute('aria-selected', 'true');

      const tf = btn.getAttribute('data-uc-timeframe');
      const tfSpans = frame.querySelectorAll('.td-timeframes span');
      tfSpans.forEach((s) => {
        s.classList.toggle('is-active', s.textContent.trim() === tf);
      });

      frame.classList.remove('is-switching');
      void frame.offsetWidth;
      frame.classList.add('is-switching');
    });
  });
}
