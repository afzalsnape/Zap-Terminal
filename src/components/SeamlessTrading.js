import { SectionBadge } from './Icons.js';

const LEFT_ROWS = [
  { symbol: 'RELIANCE', pct: 'Watch', glyph: 'R' },
  { symbol: 'HDFCBANK', pct: 'Watch', glyph: 'H' },
  { symbol: 'TCS', pct: 'Watch', glyph: 'T' },
];

const RIGHT_ROWS = [
  { symbol: 'NIFTY 50', tag: 'NFO', glyph: 'N' },
  { symbol: 'SBIN', tag: 'NSE', glyph: 'S' },
  { symbol: 'CRUDEOIL', tag: 'MCX', glyph: 'C' },
];

export function SeamlessTrading() {
  return `
    <section class="st-section" id="seamless-trading" aria-labelledby="st-title">
      <div class="st-top-beacon" aria-hidden="true">
        <div class="st-beacon-circle">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
            <path d="M15 4V2M15 16v-2M8 9h2M20 9h2M17.8 11.8L19 13M17.8 6.2L19 5M3 21l9-9M12.2 6.2L11 5"/>
          </svg>
        </div>
        <div class="st-beacon-beam"></div>
      </div>

      <div class="container">
        <div class="st-header">
          ${SectionBadge('Seamless Trading')}
          <h2 id="st-title" class="heading-h2 st-title">Smarter Trading, Simplified</h2>
          <p class="section-sub st-sub">
            Place orders with ease, monitor charts, and track performance, all in one seamless view.
          </p>
        </div>

        <div class="st-grid">
          <!-- Left Card -->
          <article class="zap-card st-card st-card--left">
            <div class="st-card__head">
              <h3 class="st-card__title">Trade Efficiently</h3>
              <p class="st-card__sub">Review order details before proceeding.</p>
            </div>
            <ul class="st-rows">
              ${LEFT_ROWS.map(
                (r) => `
                <li class="st-row">
                  <div class="st-coin">
                    <span class="st-coin__icon mono" aria-hidden="true">${r.glyph}</span>
                    <span class="st-coin__name">${r.symbol}</span>
                  </div>
                  <div class="st-pct mono">
                    <span class="st-watch-dot" aria-hidden="true"></span>
                    <span>${r.pct}</span>
                  </div>
                </li>
              `
              ).join('')}
            </ul>
            <div class="st-circuit-node st-circuit-node--bl" aria-hidden="true">
              <span class="st-node-dot"></span>
              <span class="st-node-line"></span>
            </div>
          </article>

          <!-- Middle Floating Widget -->
          <div class="st-widget-col">
            <div class="st-trade-widget" id="st-trade-widget">
              <div class="st-trade-widget__head">
                <span class="st-trade-widget__title mono">Trade · SBIN-EQ</span>
                <span class="st-trade-widget__sub mono">NSE</span>
              </div>

              <div class="st-trade-box">
                <div class="st-trade-box__top">
                  <span class="st-trade-label">Quantity</span>
                  <span class="st-trade-token mono">Market · CNC</span>
                </div>
                <div class="st-trade-val mono">1 Qty</div>
              </div>

              <div class="st-swap-divider" aria-hidden="true">
                <span class="st-swap-circle">⇅</span>
              </div>

              <div class="st-trade-box">
                <div class="st-trade-box__top">
                  <span class="st-trade-label">Estimated Price</span>
                  <span class="st-trade-token mono">LTP</span>
                </div>
                <div class="st-trade-val mono">₹1,023.80</div>
              </div>

              <a href="https://zap.gopocket.in/" class="st-widget-btn">Review Order Setup</a>
            </div>
          </div>

          <!-- Right Card -->
          <article class="zap-card st-card st-card--right">
            <div class="st-circuit-node st-circuit-node--tr" aria-hidden="true">
              <span class="st-node-line"></span>
              <span class="st-node-dot"></span>
            </div>
            <div class="st-card__head">
              <h3 class="st-card__title">Markets &amp; Contracts</h3>
              <p class="st-card__sub">Explore supported instruments.</p>
            </div>
            <ul class="st-rows">
              ${RIGHT_ROWS.map(
                (r) => `
                <li class="st-row">
                  <div class="st-coin">
                    <span class="st-coin__icon mono" aria-hidden="true">${r.glyph}</span>
                    <span class="st-coin__name">${r.symbol}</span>
                  </div>
                  <span class="st-boost-chip mono">${r.tag}</span>
                </li>
              `
              ).join('')}
            </ul>
          </article>
        </div>
      </div>
    </section>
  `;
}

export function initSeamlessTrading() {
  const widget = document.getElementById('st-trade-widget');
  const section = document.getElementById('seamless-trading');
  if (!widget || !section) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) {
    widget.classList.add('is-visible');
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          widget.classList.add('is-visible');
        }
      });
    },
    { threshold: 0.25 }
  );

  observer.observe(section);
}
