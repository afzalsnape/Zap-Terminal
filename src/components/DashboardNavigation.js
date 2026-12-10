import { GoPocketLogo } from './Icons.js';

const NAV_ITEMS = [
  'Watchlist',
  'Option Chain',
  'Positions',
  'Funds',
  'Money Statement',
  'List of Assets',
  'Account Information',
];

export function DashboardNavigation() {
  return `
    <div class="dnav">
      <div class="dnav__left">
        <a href="https://zap.gopocket.in/" class="dnav__brand" aria-label="GoPocket Terminal Zap">
          ${GoPocketLogo({ height: 18, showZap: false })}
          <span class="dnav__divider" aria-hidden="true"></span>
          <span class="dnav__product">Terminal Zap</span>
        </a>

        <nav class="dnav__items" aria-label="Terminal Sections">
          ${NAV_ITEMS.map(
            (item, i) =>
              `<button type="button" class="dnav__item ${i === 0 ? 'is-active' : ''}">${item}</button>`
          ).join('')}
        </nav>
      </div>

      <div class="dnav__right">
        <button type="button" class="dnav__select">
          <span>NSE · BSE</span>
          <span aria-hidden="true">▾</span>
        </button>
        <button type="button" class="dnav__select mono">
          <span>GP90221 · GoPocket</span>
          <span aria-hidden="true">▾</span>
        </button>
        <button type="button" class="dnav__icon-btn" aria-label="Notifications">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
        </button>
        <button type="button" class="dnav__icon-btn" aria-label="Terminal Settings">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
        </button>
        <a href="https://zap.gopocket.in/" class="dnav__profile" aria-label="Account Profile">
          <span class="dnav__avatar" aria-hidden="true">GP</span>
          <span class="dnav__username">Aarav M.</span>
          <span aria-hidden="true">▾</span>
        </a>
      </div>
    </div>
  `;
}
