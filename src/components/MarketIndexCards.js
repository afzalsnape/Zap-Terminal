const INDICES = [
  {
    name: 'NIFTY 50',
    exch: 'NSE',
    value: '24,618.45',
    change: '+0.58%',
    positive: true,
    adv: 34,
    dec: 16,
    status: 'Continuous Session',
    accent: '#6b1aff',
  },
  {
    name: 'SENSEX',
    exch: 'BSE',
    value: '81,526.14',
    change: '+0.58%',
    positive: true,
    adv: 21,
    dec: 9,
    status: 'Continuous Session',
    accent: '#753ed7',
  },
  {
    name: 'BANKNIFTY',
    exch: 'NSE',
    value: '52,840.20',
    change: '-0.22%',
    positive: false,
    adv: 5,
    dec: 7,
    status: 'Continuous Session',
    accent: '#ef4444',
  },
  {
    name: 'FINNIFTY',
    exch: 'NSE',
    value: '24,105.75',
    change: '+0.37%',
    positive: true,
    adv: 13,
    dec: 7,
    status: 'Continuous Session',
    accent: '#22c55e',
  },
];

export function MarketIndexCards() {
  return `
    <div class="mic-grid">
      ${INDICES.map(
        (idx) => `
        <div class="mic-card">
          <div class="mic-card__top">
            <span class="mic-icon" style="background:${idx.accent}22;border-color:${idx.accent}44;color:${idx.accent};" aria-hidden="true">
              <svg width="10" height="10" viewBox="0 0 12 12" fill="currentColor"><rect x="2" y="2" width="8" height="8" rx="2"/></svg>
            </span>
            <span class="mic-exch mono">${idx.exch}</span>
          </div>

          <div class="mic-card__mid">
            <div>
              <div class="mic-name">${idx.name}</div>
              <div class="mic-val mono">${idx.value}</div>
            </div>
            <div class="mic-right">
              <div class="mic-pct mono ${idx.positive ? 'is-up' : 'is-down'}">${idx.change}</div>
              <div class="mic-status">${idx.status}</div>
            </div>
          </div>

          <div class="mic-card__bot mono">
            <span><span class="is-up">↑ ${idx.adv}</span> · <span class="is-down">↓ ${idx.dec}</span></span>
            <span class="mic-breadth">Adv / Dec</span>
          </div>
        </div>
      `
      ).join('')}
    </div>
  `;
}
