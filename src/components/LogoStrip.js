const PARTNERS = [
  {
    name: 'NSE',
    svg: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2L3 7v10l9 5 9-5V7l-9-5zm0 3.2L17.5 8 12 10.8 6.5 8 12 5.2z"/></svg>',
  },
  {
    name: 'BSE',
    svg: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="2.2"/><circle cx="12" cy="12" r="3"/></svg>',
  },
  {
    name: 'MCX',
    svg: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2L2 12l10 10 10-10L12 2zm0 4.5L17.5 12 12 17.5 6.5 12 12 6.5z"/></svg>',
  },
  {
    name: 'CDSL',
    svg: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="4" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M9 12h6"/></svg>',
  },
  {
    name: 'NSDL',
    svg: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4 17L10 7l4 6 6-8v12H4z"/></svg>',
  },
  {
    name: 'SEBI',
    svg: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l7 4v6c0 4.8-3 8.8-7 10-4-1.2-7-5.2-7-10V6l7-4z"/></svg>',
  },
];

export function LogoStrip() {
  const items = PARTNERS.map(
    (p) => `
      <div class="logo-strip__item">
        ${p.svg}
        <span class="logo-strip__label">${p.name}</span>
      </div>
    `
  ).join('');

  return `
    <section class="logo-strip" aria-label="Exchanges and Depositories">
      <div class="logo-strip__track">
        <div class="logo-strip__row">${items}</div>
        <div class="logo-strip__row" aria-hidden="true">${items}</div>
      </div>
    </section>
  `;
}
