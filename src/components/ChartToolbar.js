const TOOLS = [
  { label: 'Crosshair', icon: '<circle cx="12" cy="12" r="7"/><line x1="12" y1="2" x2="12" y2="22"/><line x1="2" y1="12" x2="22" y2="12"/>' },
  { label: 'Trend Line', icon: '<line x1="4" y1="20" x2="20" y2="4"/><circle cx="4" cy="20" r="1.5"/><circle cx="20" cy="4" r="1.5"/>' },
  { label: 'Fib Retracement', icon: '<line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>' },
  { label: 'Brush', icon: '<path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/>' },
  { label: 'Text', icon: '<polyline points="4 7 4 4 20 4 20 7"/><line x1="9" y1="20" x2="15" y2="20"/><line x1="12" y1="4" x2="12" y2="20"/>' },
  { label: 'Measure', icon: '<path d="M21 6H3v12h18V6z"/><path d="M7 6v4M11 6v3M15 6v4"/>' },
  { label: 'Zoom', icon: '<circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>' },
  { label: 'Magnet', icon: '<path d="M6 15v-5a6 6 0 1 1 12 0v5"/><path d="M6 15h3v4H6z"/><path d="M15 15h3v4h-3z"/>' },
];

export function ChartToolbar() {
  return `
    <div class="ctb-bar" role="toolbar" aria-label="Chart Drawing Tools">
      ${TOOLS.map(
        (t, i) => `
        <button type="button" class="ctb-btn ${i === 0 ? 'is-active' : ''}" title="${t.label}" aria-label="${t.label}">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            ${t.icon}
          </svg>
        </button>
      `
      ).join('')}
    </div>
  `;
}
