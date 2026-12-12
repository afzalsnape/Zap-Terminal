import { FloatingParticles } from './FloatingParticles.js';

export function DashboardPerspective(innerHtml) {
  return `
    <div class="dp-stage">
      ${FloatingParticles()}
      <div class="dp-perspective-root">
        <div class="dp-layer dp-layer--back" aria-hidden="true"></div>
        <div class="dp-layer dp-layer--back dp-layer--back-right" aria-hidden="true"></div>
        <div class="dp-layer dp-layer--mid" aria-hidden="true"></div>
        <div class="dp-layer dp-layer--mid dp-layer--mid-right" aria-hidden="true"></div>
        <div class="dp-layer dp-layer--front">
          ${innerHtml}
        </div>
      </div>
      <div class="dp-bottom-mask" aria-hidden="true"></div>
      <div class="dp-scroll-hint" aria-hidden="true">
        <span class="dp-scroll-hint__mouse"><span class="dp-scroll-hint__wheel"></span></span>
        <span>Scroll to open the terminal</span>
      </div>
    </div>
  `;
}

let tiltCleanup = null;

const clamp01 = (v) => Math.min(1, Math.max(0, v));

/* Scroll-driven tilt-to-flat controller.
   --p (0 = tilted, 1 = flat) is written on .frontpage-hero so the hero
   intro, bottom mask, glow and sweep all follow one value. Hovering the
   stage eases hoverProgress to 1; effective p = max(scrollP, hoverP), so
   leaving only re-tilts when the page itself is not scrolled open.
   The chart underneath always renders at flat size: only transform /
   opacity / mask are animated, never width/height, so there is no
   chart resize or relayout during the scroll. */
export function initDashboardTilt() {
  disposeDashboardTilt();

  const hero = document.querySelector('.frontpage-hero');
  const stage = document.querySelector('.dp-stage');
  if (!hero || !stage) return;

  const intro = hero.querySelector('.hero-intro');
  const finePointer =
    window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)').matches;

  if (reducedMotion) {
    hero.style.setProperty('--p', '1');
    hero.classList.add('is-open');
    intro?.classList.add('is-dimmed');
    return;
  }

  let rafId = 0;
  let lastT = performance.now();
  let hoverTarget = 0;
  let hoverProgress = 0;
  let lastP = -1;
  let open = false;
  let dimmed = false;

  function frame(now) {
    const dt = Math.min(100, now - lastT);
    lastT = now;

    const rect = hero.getBoundingClientRect();
    const scrollable = hero.offsetHeight - window.innerHeight;
    // Reach p = 1 at 55% of hero scroll so the remaining 45% is a flat, interactive dwell zone
    const scrollP = scrollable > 0 ? clamp01((-rect.top / scrollable) / 0.55) : 0;

    hoverProgress += (hoverTarget - hoverProgress) * (1 - Math.exp(-dt / 130));
    if (Math.abs(hoverTarget - hoverProgress) < 0.001) hoverProgress = hoverTarget;

    const p = Math.max(scrollP, hoverProgress);

    hero.style.setProperty('--p', p.toFixed(3));
    /* Gentle 9s drift while tilted, amplitude scaled away as p → 1 */
    const drift = Math.sin((now / 9000) * Math.PI * 2) * 6 * (1 - p);
    stage.style.setProperty('--drift', drift.toFixed(2) + 'px');

    const isOpen = p >= 0.98;
    if (isOpen !== open) {
      open = isOpen;
      hero.classList.toggle('is-open', open);
    }
    const isAnimating = p > 0.001 && p < 0.999;
    hero.classList.toggle('is-animating', isAnimating);

    const shouldDim = p > 0.04;
    if (shouldDim !== dimmed) {
      dimmed = shouldDim;
      intro?.classList.toggle('is-dimmed', dimmed);
    }

    lastP = p;
    rafId = requestAnimationFrame(frame);
  }

  function onEnter() { hoverTarget = 1; }
  function onLeave() { hoverTarget = 0; }
  function onClickStage() {
    if (open) return;
    const scrollable = hero.offsetHeight - window.innerHeight;
    if (scrollable > 0) {
      window.scrollTo({ top: hero.offsetTop + scrollable * 0.6, behavior: 'smooth' });
    }
  }

  stage.addEventListener('click', onClickStage);
  if (finePointer) {
    stage.addEventListener('mouseenter', onEnter, { passive: true });
    stage.addEventListener('mouseleave', onLeave, { passive: true });
  }
  rafId = requestAnimationFrame(frame);

  tiltCleanup = () => {
    cancelAnimationFrame(rafId);
    stage.removeEventListener('click', onClickStage);
    if (finePointer) {
      stage.removeEventListener('mouseenter', onEnter);
      stage.removeEventListener('mouseleave', onLeave);
    }
    hero.style.removeProperty('--p');
    hero.classList.remove('is-open', 'is-animating');
    stage.style.removeProperty('--drift');
    intro?.classList.remove('is-dimmed');
    tiltCleanup = null;
  };
}

export function disposeDashboardTilt() {
  tiltCleanup?.();
}
