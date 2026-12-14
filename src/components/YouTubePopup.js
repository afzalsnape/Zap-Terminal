const YT_EMBED_URL = 'https://www.youtube.com/embed/LtQinlwoxY4?si=QNxK2AVvtHYeHMEz';
const YT_WATCH_URL = 'https://www.youtube.com/watch?v=LtQinlwoxY4';

export function YouTubePopup() {
  return `
    <button
      type="button"
      class="yt-fab"
      id="yt-fab-btn"
      aria-label="Watch GoPocket Terminal Zap video on YouTube"
      title="Watch Terminal Zap Demo"
    >
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" fill="#FF0000"/>
        <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" fill="#FFFFFF"/>
      </svg>
    </button>

    <div class="yt-modal" id="yt-modal" role="dialog" aria-modal="true" aria-labelledby="yt-modal-title" hidden>
      <div class="yt-modal__backdrop" id="yt-modal-backdrop"></div>
      <div class="yt-modal__card">
        <div class="yt-modal__head">
          <span id="yt-modal-title" class="yt-modal__title">GoPocket Terminal Zap — Demo</span>
          <div class="yt-modal__actions">
            <a href="${YT_WATCH_URL}" target="_blank" rel="noopener noreferrer" class="yt-modal__ext">Open in YouTube ↗</a>
            <button type="button" class="yt-modal__close" id="yt-modal-close" aria-label="Close video popup">×</button>
          </div>
        </div>
        <div class="yt-modal__frame-wrap">
          <iframe
            id="yt-modal-iframe"
            width="560"
            height="315"
            src=""
            data-src="${YT_EMBED_URL}"
            title="YouTube video player"
            frameborder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerpolicy="strict-origin-when-cross-origin"
            allowfullscreen
          ></iframe>
        </div>
      </div>
    </div>
  `;
}

export function initYouTubePopup() {
  const fab = document.getElementById('yt-fab-btn');
  const modal = document.getElementById('yt-modal');
  const backdrop = document.getElementById('yt-modal-backdrop');
  const closeBtn = document.getElementById('yt-modal-close');
  const iframe = document.getElementById('yt-modal-iframe');
  if (!fab || !modal || !iframe) return;

  function openModal() {
    iframe.src = iframe.getAttribute('data-src') || YT_EMBED_URL;
    modal.hidden = false;
  }

  function closeModal() {
    modal.hidden = true;
    iframe.src = '';
  }

  fab.addEventListener('click', openModal);
  backdrop?.addEventListener('click', closeModal);
  closeBtn?.addEventListener('click', closeModal);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) closeModal();
  });
}
