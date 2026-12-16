export function IntroLoader() {
  return `
    <div class="intro-loader" id="intro-loader" aria-hidden="true">
      <div class="intro-loader__backdrop"></div>
      <div class="intro-loader__horizon"></div>
      <div class="intro-loader__stage">
        <div class="intro-loader__emblem">
          <svg class="intro-loader__orbit" viewBox="0 0 140 140" fill="none" aria-hidden="true">
            <circle cx="70" cy="70" r="64" stroke="rgba(184, 146, 255, 0.14)" stroke-width="1" stroke-dasharray="2 5" />
            <circle cx="70" cy="70" r="50" stroke="rgba(184, 146, 255, 0.18)" stroke-width="1" />
            <g class="intro-loader__orbit-spin">
              <path d="M 70 14 A 56 56 0 0 1 118.5 42" stroke="url(#introOrbitGrad)" stroke-width="1.5" stroke-linecap="round" />
              <circle cx="118.5" cy="42" r="3" fill="#ffffff" filter="url(#introDotGlow)" />
            </g>
            <defs>
              <linearGradient id="introOrbitGrad" x1="70" y1="14" x2="118.5" y2="42" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="rgba(184, 146, 255, 0)" />
                <stop offset="100%" stop-color="rgba(255, 255, 255, 0.95)" />
              </linearGradient>
              <filter id="introDotGlow" x="-100%" y="-100%" width="300%" height="300%">
                <feGaussianBlur stdDeviation="2.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
          </svg>
          <div class="intro-loader__badge">
            <svg class="intro-loader__go-svg" viewBox="-4 0 128 92" xmlns="http://www.w3.org/2000/svg" aria-label="GoPocket">
              <path fill="#8b5cf6" d="M49.64,25.39c.98-.5,1.8-.79,2.17-1.11,2.23-1.9.46-6.53-1.75-7.75-.65-.36-2.72-.97-3.5-1.07-9.98-1.27-28.53-.7-36.69,5.47-19.33,14.61-8.19,43.91,15.32,44.03,17.57.09,29.12-15.75,24.59-32.16-.8-2.91-5.45-4.73-.15-7.42ZM25.53,55.49c-8.49,0-15.37-6.74-15.37-15.06s6.88-15.06,15.37-15.06,15.37,6.74,15.37,15.06-6.88,15.06-15.37,15.06Z"/>
              <path fill="#8b5cf6" d="M9.39,66.68c1.76,2.77,2.71,4.78,3.97,6.85,4.4,7.27,14.53,8.31,21.5,3.42,1.28-.9,3.01-3.28,3.33-3.85,1.61-2.9,1.25-6.59,5.51-7.52,2.2-.48,6.29.67,6.72,3.15,1.18,6.95-6.67,16.01-12.44,19.27-13.74,7.76-31.84.82-36.77-14.05-1.54-4.66-2.23-8.46,4.13-8.46,2.24,0,3.03-.44,4.07,1.19Z"/>
              <path fill="#8b5cf6" fill-rule="evenodd" d="M77.1,15c-12.57,1.55-22.01,12.27-22.01,24.92s9.44,23.37,22.01,24.92c1.03.13,2.07.19,3.11.19s2.08-.06,3.11-.19c12.57-1.55,22-12.27,22-24.92s-9.44-23.37-22-24.92c-1.03-.13-2.07-.19-3.11-.19s-2.08.06-3.11.19h0ZM82.9,25.01c7.21,1.29,12.45,7.6,12.45,14.91s-5.35,13.73-12.65,14.94c-.83.14-1.66.21-2.5.21s-1.67-.07-2.5-.21l-.21-.03c-7.2-1.29-12.44-7.6-12.44-14.91s5.35-13.73,12.65-14.94c.83-.14,1.66-.21,2.5-.21s1.67.07,2.5.21l.2.03h0Z"/>
              <path fill="#ec9c39" d="M119.25,9.28l-10.61,30.76c1.56-12.09-6.29-24.31-18.73-27.69-1.35-.37-2.68-.63-3.98-.79,11.98-2.64,26.85-5.93,29.92-6.68,5.31-1.29,3.4,4.4,3.4,4.4Z"/>
            </svg>
          </div>
        </div>

        <div class="intro-loader__title">
          <span>Gopocket</span>
          <span class="intro-loader__sep" aria-hidden="true">|</span>
          <span>Zap</span>
        </div>

        <div class="intro-loader__progress-row">
          <div class="intro-loader__progress-track">
            <div class="intro-loader__progress-bar" id="intro-loader-bar"></div>
          </div>
          <span class="intro-loader__pct mono" id="intro-loader-pct">0%</span>
        </div>
      </div>
    </div>
  `;
}

let introCleanup = null;
let introEl = null;

export function initIntroLoader({ onComplete } = {}) {
  introCleanup?.();
  const existing = document.getElementById('intro-loader');
  if (existing) existing.remove();

  const root = document.createElement('div');
  root.innerHTML = IntroLoader();
  introEl = root.firstElementChild;
  document.body.prepend(introEl);

  const bar = introEl.querySelector('#intro-loader-bar');
  const pct = introEl.querySelector('#intro-loader-pct');
  let progress = 0;
  const tick = () => {
    progress += Math.random() * 12;
    if (progress > 100) progress = 100;
    bar.style.width = `${progress}%`;
    if (pct) pct.textContent = `${Math.round(progress)}%`;
    return progress < 100;
  };

  let resolveLoaded;
  const loaded = new Promise((r) => { resolveLoaded = r; });

  const start = Date.now();
  const minDuration = 1200;

  const loop = () => {
    const keepGoing = tick();
    if (keepGoing) {
      requestAnimationFrame(loop);
    } else {
      resolveLoaded();
    }
  };
  requestAnimationFrame(loop);

  Promise.all([loaded, new Promise((r) => setTimeout(r, minDuration))]).then(() => {
    introEl.classList.add('is-frame-open');
    introEl.addEventListener('animationend', () => {
      introEl.classList.add('is-fading-out');
    }, { once: true });
    const finish = () => {
      introEl.remove();
      introEl = null;
      introCleanup = null;
      if (typeof onComplete === 'function') onComplete();
    };
    introEl.addEventListener('transitionend', finish, { once: true });
    setTimeout(finish, 450);
  });

  introCleanup = () => {
    if (introEl && introEl.isConnected) introEl.remove();
    introEl = null;
  };
}

export function disposeIntroLoader() {
  introCleanup?.();
  introCleanup = null;
  if (introEl && introEl.isConnected) introEl.remove();
  introEl = null;
}
