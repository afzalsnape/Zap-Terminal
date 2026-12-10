const STATS = [
  { label: 'Stock Code', value: 'SBIN-EQ', cls: '' },
  { label: 'Previous Close', value: '1,012.15', cls: '' },
  { label: 'Open', value: '1,014.00', cls: '' },
  { label: 'High', value: '1,028.40', cls: 'is-up' },
  { label: 'Low', value: '1,009.60', cls: 'is-down' },
  { label: 'Price Matches', value: '1,023.80', cls: '' },
  { label: 'Total Volume', value: '1,42,89,410', cls: '' },
  { label: 'High', value: '1,028.40', cls: '' },
  { label: 'Short', value: '1,009.60', cls: '' },
  { label: 'Market Price', value: '1,023.80', cls: 'is-brand' },
];

export function MarketStatistics() {
  return `
    <div class="mstat-strip">
      ${STATS.map(
        (s) => `
        <div class="mstat-cell">
          <span class="mstat-cell__label">${s.label}</span>
          <span class="mstat-cell__val mono ${s.cls}">${s.value}</span>
        </div>
      `
      ).join('')}
    </div>
  `;
}
