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
