import { SectionBadge } from './Icons.js';

const FAQS = [
  {
    q: 'How do I create an account?',
    a: 'Click on "Start Trading Now" or "Launch Terminal", complete your 5-minute digital KYC with PAN and Aadhaar, and start trading on GoPocket Terminal Zap.',
  },
  {
    q: 'What documents are needed for verification?',
    a: 'You only need your PAN card, Aadhaar card linked to your mobile number for e-Sign, and bank account details for instant verification.',
  },
  {
    q: 'Is there a fee for transactions?',
    a: 'Equity delivery is ₹0 brokerage, while intraday, F&O, and MCX orders are charged a flat ₹20 or 0.03% per executed order (whichever is lower).',
  },
  {
    q: 'Can I use the platform on mobile devices?',
    a: 'Yes. GoPocket Terminal Zap is responsive across desktop, tablet, and mobile browsers, and syncs seamlessly with your GoPocket account.',
  },
  {
    q: 'How can I reset my password?',
    a: 'Use the "Forgot Password / PIN" option on the GoPocket login screen or authenticate instantly using password-less biometric login.',
  },
  {
    q: 'Is customer support available?',
    a: 'Yes. Reach our support team at hello@gopocket.in for account queries, dp@gopocket.in for depository queries, or compliance@gopocket.in for broking assistance.',
  },
  {
    q: 'Are my funds safe on the platform?',
    a: 'GoPocket Invest Tech Private Limited is SEBI-registered (INZ000049235) and a member of NSE, BSE, MCX, and CDSL depository.',
  },
  {
    q: 'Can I trade multiple segments at once?',
    a: 'Yes. Trade equities, futures & options, and commodities across NSE, BSE, and MCX from a single unified Terminal Zap workspace.',
  },
];

export function FAQ() {
  return `
    <section class="faq-section" id="faq" aria-labelledby="faq-title">
      <div class="faq-glow" aria-hidden="true"></div>
      <div class="container">
        <div class="faq-header">
          ${SectionBadge('FAQ')}
          <h2 id="faq-title" class="heading-h2 faq-title">Frequently Asked Questions</h2>
          <p class="section-sub faq-sub">
            Find answers to the most common queries to help you get the most out of our platform.
          </p>
        </div>

        <div class="faq-list" id="faq-list">
          ${FAQS.map(
            (item, idx) => `
            <div class="faq-item ${idx === 0 ? 'is-open' : ''}">
              <button
                type="button"
                class="faq-trigger"
                aria-expanded="${idx === 0 ? 'true' : 'false'}"
                data-faq-btn
              >
                <span class="faq-question">${item.q}</span>
                <span class="faq-icon" aria-hidden="true">${idx === 0 ? '×' : '+'}</span>
              </button>
              <div class="faq-panel" ${idx === 0 ? '' : 'hidden'}>
                <p class="faq-answer">${item.a}</p>
              </div>
            </div>
          `
          ).join('')}
        </div>
      </div>
    </section>
  `;
}

export function initFAQ() {
  const buttons = Array.from(document.querySelectorAll('[data-faq-btn]'));
  if (!buttons.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const panel = item?.querySelector('.faq-panel');
      const icon = btn.querySelector('.faq-icon');
      if (!item || !panel || !icon) return;

      const isOpen = item.classList.contains('is-open');

      // Close all others for clean single-open accordion
      document.querySelectorAll('.faq-item').forEach((other) => {
        other.classList.remove('is-open');
        const otherBtn = other.querySelector('[data-faq-btn]');
        const otherPanel = other.querySelector('.faq-panel');
        const otherIcon = other.querySelector('.faq-icon');
        if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
        if (otherPanel) otherPanel.hidden = true;
        if (otherIcon) otherIcon.textContent = '+';
      });

      if (!isOpen) {
        item.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
        panel.hidden = false;
        icon.textContent = '×';
      }
    });
  });
}
