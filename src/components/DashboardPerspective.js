import { LightBeam } from './LightBeam.js';
import { FloatingParticles } from './FloatingParticles.js';

export function DashboardPerspective(innerHtml) {
  return `
    <div class="dp-stage">
      ${FloatingParticles()}
      ${LightBeam()}
      <div class="dp-perspective-root">
        <div class="dp-layer dp-layer--back" aria-hidden="true"></div>
        <div class="dp-layer dp-layer--mid" aria-hidden="true"></div>
        <div class="dp-layer dp-layer--front">
          ${innerHtml}
        </div>
      </div>
      <div class="dp-bottom-mask" aria-hidden="true"></div>
    </div>
  `;
}
