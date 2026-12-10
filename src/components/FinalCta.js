import { GoPocketLogo } from './Icons.js';

export function FinalCta() {
  return `
    <section class="cta-section" aria-labelledby="cta-title">
      <div class="container">
        <div class="cta-card dot-grid">
          <div class="cta-arc" aria-hidden="true"></div>
          <div class="cta-bottom-glow" aria-hidden="true"></div>

          <svg class="cta-circuit cta-circuit--left" viewBox="0 0 220 120" fill="none" aria-hidden="true">
            <path d="M0 40H48L72 64H120" stroke="rgba(184,146,255,0.28)" stroke-width="1"/>
            <circle cx="124" cy="64" r="3" fill="#6b1aff"/>
            <path d="M20 98H68" stroke="rgba(184,146,255,0.35)" stroke-width="1"/>
          </svg>
          <svg class="cta-circuit cta-circuit--right" viewBox="0 0 220 120" fill="none" aria-hidden="true">
            <path d="M220 40H172L148 64H100" stroke="rgba(184,146,255,0.28)" stroke-width="1"/>
            <circle cx="96" cy="64" r="3" fill="#6b1aff"/>
            <path d="M200 98H152" stroke="rgba(184,146,255,0.35)" stroke-width="1"/>
          </svg>

          <div class="cta-content">
            <div class="cta-logo">
              ${GoPocketLogo({ height: 24, showZap: true })}
            </div>
            <h2 id="cta-title" class="heading-h2 cta-title">Trade Smarter, Grow Faster</h2>
            <p class="section-sub cta-sub">
              Explore market information, charts and order workflows in one focused workspace.
            </p>
            <a href="https://zap.gopocket.in/" class="cta-btn">Explore Terminal Zap</a>
          </div>
        </div>
      </div>
    </section>
  `;
}
