import { SectionBadge } from './Icons.js';

const CARDS = [
  {
    title: 'One Connected Workspace',
    desc: 'Keep market overview, charts and order details close together.',
    illustration: `
      <svg class="wcu-bg-svg" viewBox="0 0 220 140" fill="none" aria-hidden="true">
        <path d="M110 20V50M110 90V120M40 70H85M135 70H180M60 36L88 56M160 36L132 56M60 104L88 84M160 104L132 84" stroke="rgba(107,26,255,0.34)" stroke-width="1"/>
        <circle cx="60" cy="36" r="2.2" fill="#6b1aff"/>
        <circle cx="160" cy="36" r="2.2" fill="#6b1aff"/>
        <circle cx="40" cy="70" r="2.2" fill="#b892ff"/>
        <circle cx="180" cy="70" r="2.2" fill="#b892ff"/>
        <circle cx="60" cy="104" r="2.2" fill="#6b1aff"/>
        <circle cx="160" cy="104" r="2.2" fill="#6b1aff"/>
      </svg>
      <div class="wcu-chip">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4"/>
          <path d="M14 13.12c0 2.38 0 6.38-1 8.88"/>
          <path d="M17.29 21.02c.12-.6.43-2.3.5-3.02"/>
          <path d="M2 12a10 10 0 0 1 18-6"/>
          <path d="M2 16h.01"/>
          <path d="M21.8 16c.2-2 .131-5.354 0-6"/>
          <path d="M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2"/>
          <path d="M8.65 22c.21-.66.45-1.32.57-2"/>
          <path d="M9 6.8a6 6 0 0 1 9 5.2v2"/>
        </svg>
      </div>
    `,
  },
  {
    title: 'Order Preparation',
    desc: 'Review instrument, order type, quantity and price before proceeding.',
    illustration: `
      <svg class="wcu-bg-svg" viewBox="0 0 220 140" fill="none" aria-hidden="true">
        <path d="M20 125C68 100 84 62 88 12" stroke="rgba(107,26,255,0.34)" stroke-width="1"/>
        <path d="M200 125C152 100 136 62 132 12" stroke="rgba(107,26,255,0.34)" stroke-width="1"/>
        <path d="M40 135C82 114 96 74 100 20" stroke="rgba(184,146,255,0.16)" stroke-width="1"/>
        <path d="M180 135C138 114 124 74 120 20" stroke="rgba(184,146,255,0.16)" stroke-width="1"/>
      </svg>
      <div class="wcu-chip">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M12 20V10"/><path d="M18 20V4"/><path d="M6 20v-4"/>
        </svg>
      </div>
    `,
  },
  {
    title: 'Chart Context',
    desc: 'Keep price movement and market information in view as you plan.',
    illustration: `
      <svg class="wcu-bg-svg" viewBox="0 0 220 140" fill="none" aria-hidden="true">
        <path d="M10 42H90L110 22M130 22L150 42H210M10 98H90L110 118M130 118L150 98H210" stroke="rgba(107,26,255,0.34)" stroke-width="1"/>
      </svg>
      <div class="wcu-chip">
        <svg width="19" height="19" viewBox="0 0 24 24" fill="#ffffff" aria-hidden="true">
          <path d="M13 2L4 14h7l-1 8 10-12h-7l0-8z"/>
        </svg>
      </div>
    `,
  },
  {
    title: 'Options Overview',
    desc: 'Explore available contract information and expiry details.',
    illustration: `
      <svg class="wcu-bg-svg" viewBox="0 0 220 140" fill="none" aria-hidden="true">
        <path d="M46 70H174" stroke="rgba(107,26,255,0.38)" stroke-width="1.2"/>
      </svg>
      <div class="wcu-chips-row">
        <div class="wcu-chip wcu-chip--side mono">CE</div>
        <div class="wcu-chip wcu-chip--center mono">OI</div>
        <div class="wcu-chip wcu-chip--side mono">PE</div>
      </div>
    `,
  },
];

export function WhyChooseUs() {
  return `
    <section class="wcu-section" id="why-zap" aria-labelledby="wcu-title">
      <div class="wcu-glow" aria-hidden="true"></div>
      <div class="container">
        <div class="wcu-header">
          <div class="wcu-header__left">
            ${SectionBadge('Why Choose Us')}
            <h2 id="wcu-title" class="heading-h2 wcu-title">A Clearer View of<br />Your Trading Workflow</h2>
          </div>
          <p class="section-sub wcu-header__right">
            Review market context, charts and order details in a focused workspace built for deliberate decisions.
          </p>
        </div>

        <div class="wcu-grid">
          ${CARDS.map(
            (card) => `
            <article class="zap-card wcu-card">
              <div class="wcu-tile dot-grid">
                ${card.illustration}
              </div>
              <div class="wcu-card__body">
                <h3 class="wcu-card__title">${card.title}</h3>
                <p class="wcu-card__desc">${card.desc}</p>
              </div>
            </article>
          `
          ).join('')}
        </div>
      </div>
    </section>
  `;
}
