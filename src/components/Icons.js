export function GoPocketLogo({ height = 24, showZap = false }) {
  return `
    <span class="gp-brand" style="display:inline-flex;align-items:center;gap:10px;">
      <img
        src="/public/gopocket-logo.svg"
        alt="GoPocket"
        style="height:${height}px;width:auto;display:block;filter:brightness(1.18) drop-shadow(0 0 12px rgba(107,26,255,0.32));"
      />
      ${
        showZap
          ? `<span class="gp-brand__divider" aria-hidden="true" style="width:1px;height:${Math.round(height * 0.72)}px;background:rgba(255,255,255,0.16);"></span>
             <span class="gp-brand__zap" style="font-size:${Math.round(height * 0.6)}px;font-weight:500;letter-spacing:-0.02em;color:#ffffff;">Zap</span>`
          : ''
      }
    </span>
  `;
}

export function SectionBadge(label) {
  return `
    <span class="section-badge">
      <span class="section-badge__dot" aria-hidden="true"></span>
      <span>${label}</span>
    </span>
  `;
}

export const ZapIcons = {
  replay: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 4v16M23 4v-4M23 4l-6-6M23 4l6 6"/></svg>`,
  line: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 5l14 14"/></svg>`,
  layoutGrid: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>`,
  edit: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>`,
  text: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3z"/></svg>`,
  measure: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>`,
  search: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`,
  magnet: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h6v16H4z"/><path d="M14 4h6v16h-6z"/></svg>`,
};
