import { SectionBadge } from './Icons.js';
import { TerminalDashboard } from './TerminalDashboard.js';

const PARTICLES = [
  { x: '16%', y: '14%', s: 2, d: '0s' },
  { x: '25%', y: '22%', s: 3, d: '0.6s' },
  { x: '35%', y: '10%', s: 2, d: '1.2s' },
  { x: '46%', y: '18%', s: 2.5, d: '0.3s' },
  { x: '57%', y: '11%', s: 3, d: '0.9s' },
  { x: '66%', y: '20%', s: 2, d: '1.5s' },
  { x: '75%', y: '12%', s: 2.5, d: '0.4s' },
  { x: '84%', y: '17%', s: 2, d: '1.1s' },
];

export function Hero() {
  return `
    <section class="hero" aria-labelledby="hero-title">
      <div class="hero__atmosphere" aria-hidden="true">
        <div class="hero__glow"></div>
        <div class="hero__beam"></div>
        <div class="hero__particles">
          ${PARTICLES.map(
            (p) => `<span class="hero__particle" style="left:${p.x};top:${p.y};width:${p.s}px;height:${p.s}px;animation-delay:${p.d};"></span>`
          ).join('')}
        </div>
      </div>

      <div class="container hero__content">
        <div class="hero__header">
          ${SectionBadge('Terminal Zap by GoPocket')}
          <h1 id="hero-title" class="heading-h1 hero__title">
            Charts, orders and insights in one fast terminal
          </h1>
          <p class="section-sub hero__sub">
            Trade NSE, BSE and MCX from a single fast terminal, with charts, live depth and orders on one screen.
          </p>
          <div class="hero__cta-row">
            <a href="https://zap.gopocket.in/login" class="btn-primary">Start Trading Now</a>
            <a href="#features" class="btn-outline">Explore Features</a>
          </div>
        </div>

        <div class="hero__stage">
          <!-- Layered ghost panels behind main dashboard -->
          <div class="hero__ghost hero__ghost--back" aria-hidden="true"></div>
          <div class="hero__ghost hero__ghost--mid" aria-hidden="true"></div>

          <div class="hero__tilt-wrap">
            ${TerminalDashboard({ id: 'hero-terminal' })}
          </div>
          <div class="hero__fade-mask" aria-hidden="true"></div>
        </div>

        <div class="hero__trust mono" aria-label="Regulatory and Exchange Memberships">
          <span>NSE</span>
          <span class="hero__trust-sep" aria-hidden="true">|</span>
          <span>BSE</span>
          <span class="hero__trust-sep" aria-hidden="true">|</span>
          <span>MCX</span>
          <span class="hero__trust-sep" aria-hidden="true">|</span>
          <span>CDSL</span>
          <span class="hero__trust-sep" aria-hidden="true">|</span>
          <span>SEBI Registered</span>
        </div>
      </div>
    </section>
  `;
}
