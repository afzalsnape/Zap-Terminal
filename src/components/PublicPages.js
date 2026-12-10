import { GoPocketLogo } from './Icons.js';

const PAGE_DATA = {
  '/about': {
    title: 'A clearer way to navigate the markets',
    eyebrow: 'About GoPocket',
    description: 'GoPocket brings market information, analysis tools and order workflows together so traders can focus on their decisions.',
    cards: [
      ['Built around traders', 'A practical workspace for investors who want useful market context without unnecessary clutter.'],
      ['One connected view', 'Keep watchlists, charts and order preparation close together as you follow the market.'],
      ['Made for Indian markets', 'Explore equities, derivatives and commodities across supported Indian exchanges.'],
    ],
    sectionTitle: 'Technology in service of better decisions',
    sectionText: 'Our goal is to make the trading workflow easier to understand and use. GoPocket Terminal Zap is designed to help you review information and prepare orders; investment decisions remain yours.',
  },
  '/features': {
    title: 'Tools for your trading workflow',
    eyebrow: 'Platform features',
    description: 'Move from market watch to chart analysis and order preparation in a focused workspace.',
    cards: [
      ['Live market view', 'Keep selected market indices and watchlist instruments visible together.'],
      ['Interactive charts', 'Review price movement with chart timeframes and drawing tools.'],
      ['Options workflow', 'Explore option-chain information and prepare multi-leg strategies.'],
      ['Order preparation', 'Review instrument, order type, quantity and price before proceeding.'],
      ['Market statistics', 'See key session details alongside your selected instruments.'],
      ['Account overview', 'Find account and funds information from one familiar terminal interface.'],
    ],
    sectionTitle: 'Designed to keep context close',
    sectionText: 'The terminal brings related information into one workspace. Data availability and order execution depend on your account, selected exchange and connectivity.',
  },
  '/pricing': {
    title: 'Straightforward access to your trading tools',
    eyebrow: 'Pricing & charges',
    description: 'Review the platform and understand the charges that apply to your account before you trade.',
    cards: [
      ['Explore', 'Review market information and discover the GoPocket trading workflow.', '/features'],
      ['Trade', 'Use supported market tools and order workflows with your GoPocket account.', '/signup'],
      ['Get support', 'Talk to our team about account access, products and applicable charges.', '/contact'],
    ],
    sectionTitle: 'Check the applicable tariff',
    sectionText: 'Brokerage, statutory charges, taxes and other fees depend on the product and applicable tariff. Please review the official GoPocket charges and account documents before placing an order.',
    cta: 'Review charges',
  },
  '/blog': {
    title: 'Market notes for thoughtful traders',
    eyebrow: 'GoPocket Journal',
    description: 'Practical ideas for building a more deliberate market research and trading routine.',
    cards: [
      ['A pre-market checklist for a calmer start', 'A simple routine for checking context, watchlists and risk before the session.', '/blog/pre-market-checklist'],
      ['Build a watchlist that earns its place', 'Keep your market list focused, useful and easy to review.', '/blog/build-a-watchlist'],
      ['Plan risk before placing an order', 'A reminder of the questions to consider before entering a trade.', '/blog/plan-risk'],
    ],
  },
  '/career': {
    title: 'Build tools that make markets easier to navigate',
    eyebrow: 'Careers',
    description: 'We value thoughtful product work, reliable engineering and clear communication.',
    cards: [
      ['Engineering', 'Help build dependable web experiences and the systems behind them.'],
      ['Product & design', 'Turn complex workflows into clear, approachable tools.'],
      ['Operations & support', 'Help customers get useful, timely assistance.'],
    ],
    sectionTitle: 'Interested in working with us?',
    sectionText: 'Tell us about your experience and the kind of work you would like to do. Our team can share current opportunities when available.',
    cta: 'Email careers',
    ctaHref: 'mailto:careers@gopocket.in',
  },
  '/integration': {
    title: 'Your trading workflow, connected',
    eyebrow: 'Integrations',
    description: 'Explore how market data, account context and your trading tools can work together.',
    cards: [
      ['Market data', 'Review supported exchange information inside your GoPocket workspace.'],
      ['Account access', 'Use your GoPocket account context to access supported terminal features.'],
      ['Trading tools', 'Keep charts, watchlists and order preparation together as you work.'],
    ],
    sectionTitle: 'Integration availability',
    sectionText: 'Available features depend on your account, market session and supported services. Contact GoPocket for current integration details.',
    cta: 'Ask about integrations',
  },
  '/integration/logsync': {
    title: 'Bring market context into your workflow',
    eyebrow: 'Integration details',
    description: 'Learn how supported data connections can help keep your trading workspace organised.',
    cards: [
      ['Review availability', 'Confirm which data services are currently supported for your account.'],
      ['Protect your access', 'Use only approved connections and never share account credentials with untrusted services.'],
      ['Get setup help', 'Contact GoPocket to discuss availability and setup requirements.'],
    ],
    sectionTitle: 'Availability depends on your account',
    sectionText: 'Integration capabilities can change and may require specific account permissions. Contact GoPocket for current details before connecting an external service.',
    cta: 'Ask about integrations',
  },
  '/faq': {
    title: 'Frequently asked questions',
    eyebrow: 'Help centre',
    description: 'Quick answers about Terminal Zap and getting started with GoPocket.',
    cards: [
      ['Who can use Terminal Zap?', 'GoPocket customers can access features available for their account and supported products.'],
      ['Does the terminal guarantee execution speed or returns?', 'No. Market conditions, connectivity, exchange systems and other factors affect orders. Trading involves risk and returns are not guaranteed.'],
      ['Where can I find applicable charges?', 'Please review the official GoPocket tariff and account documents, or contact support for help.'],
      ['How do I get account support?', 'Email hello@gopocket.in with your question. Do not send passwords, PINs or one-time codes.'],
    ],
  },
};

const ARTICLES = {
  '/blog/design-clarity-starts-with-empathy': {
    title: 'Designing clearer tools starts with listening',
    eyebrow: 'Product design',
    description: 'Good financial tools make important information easier to find and understand.',
    sectionTitle: 'Clarity is a product decision',
    sectionText: 'Start by understanding the decisions people need to make, then present the relevant context without distracting from it. Plain language, consistent patterns and careful attention to accessibility can make complex workflows easier to navigate.',
  },
  '/blog/pre-market-checklist': {
    title: 'A pre-market checklist for a calmer start',
    eyebrow: 'Trading routine',
    description: 'A short process can help you review context before the market opens.',
    sectionTitle: 'A few useful checks',
    sectionText: 'Review the instruments on your watchlist, identify the levels or events you are monitoring, and decide in advance what would invalidate an idea. Check your available funds and order details before submitting anything. A checklist cannot remove market risk, but it can help you act more deliberately.',
  },
  '/blog/build-a-watchlist': {
    title: 'Build a watchlist that earns its place',
    eyebrow: 'Market research',
    description: 'A focused watchlist is easier to review and maintain.',
    sectionTitle: 'Keep it intentional',
    sectionText: 'Group instruments by the reason you follow them, remove names that no longer fit your plan, and review the list on a regular schedule. A watchlist is a research aid, not a recommendation to buy or sell.',
  },
  '/blog/plan-risk': {
    title: 'Plan risk before placing an order',
    eyebrow: 'Risk awareness',
    description: 'Consider the downside and your order details before acting.',
    sectionTitle: 'Pause before submission',
    sectionText: 'Check the instrument, quantity, order type and price. Consider whether the potential loss fits your financial situation and trading plan. Securities and derivatives trading carry risk; no tool can guarantee a profitable outcome.',
  },
};

const PLANS = {
  '/product/starter': {
    title: 'A focused start',
    eyebrow: 'GoPocket account',
    description: 'Get familiar with market information and the essential parts of a trading workflow.',
    cards: [['Market view', 'Follow supported instruments and indices.'], ['Chart workspace', 'Review price history and market context.'], ['Account support', 'Get help with access and account questions.']],
    sectionTitle: 'Before you get started',
    sectionText: 'Products, charges and access depend on account eligibility and applicable GoPocket terms. Review the official tariff and risk disclosures.',
  },
  '/product/basic': {
    title: 'A connected trading workspace',
    eyebrow: 'GoPocket account',
    description: 'Bring market context and order preparation together in one place.',
    cards: [['Watchlists', 'Keep instruments you follow close at hand.'], ['Charts', 'Explore supported chart timeframes and tools.'], ['Order setup', 'Review details before proceeding with an order.']],
    sectionTitle: 'Account-specific availability',
    sectionText: 'Feature access and applicable charges vary by account and product. Contact GoPocket for current account details.',
  },
  '/product/pro': {
    title: 'More context for an active routine',
    eyebrow: 'GoPocket account',
    description: 'Explore advanced market workflows available to eligible GoPocket customers.',
    cards: [['Market monitoring', 'Review selected instruments and session information.'], ['Options workflow', 'Explore supported derivatives information.'], ['Trading tools', 'Prepare orders with the details visible in your workspace.']],
    sectionTitle: 'Learn what is available',
    sectionText: 'Features and charges are subject to account eligibility and applicable terms. Please review official documentation before trading.',
  },
};

const UTILITY_PAGES = {
  '/utility-pages/license': {
    title: 'Licenses and acknowledgements',
    eyebrow: 'Utility page',
    description: 'Information about third-party software and assets used in this website.',
    sectionTitle: 'Third-party components',
    sectionText: 'This website may use open-source software and third-party services. Their respective owners retain all rights to their names and materials. Refer to the applicable project license notices for details.',
  },
  '/utility-pages/changelog': {
    title: 'Product updates',
    eyebrow: 'Changelog',
    description: 'A record of notable improvements to the GoPocket Terminal Zap experience.',
    cards: [
      ['Terminal workspace', 'Added a unified market overview, chart workspace and order setup panel.'],
      ['Navigation', 'Added dedicated pages for platform information, features and help.'],
      ['Responsive layout', 'Improved page layouts for smaller screens.'],
    ],
  },
  '/utility-pages/style-guide': {
    title: 'Design system',
    eyebrow: 'Utility page',
    description: 'A compact overview of the visual elements used across GoPocket Terminal Zap.',
    cards: [
      ['Typography', 'Clear hierarchy with readable sans-serif and monospaced market values.'],
      ['Color', 'Dark surfaces, high-contrast text and brand violet accents.'],
      ['Components', 'Reusable cards, buttons, forms and responsive navigation.'],
    ],
  },
};

const ALL_PAGE_LINKS = [
  ['/blog', 'Blog'],
  ['/career', 'Careers'],
  ['/integration', 'Integrations'],
  ['/faq', 'FAQ'],
  ['/contact', 'Contact'],
  ['/utility-pages/changelog', 'Changelog'],
  ['/utility-pages/style-guide', 'Design system'],
];

export function PublicSiteHeader(activePath = '/') {
  return `
    <header class="reference-nav public-nav" aria-label="Primary Navigation">
      <a href="/" class="reference-nav__brand" aria-label="GoPocket Terminal Zap">
        ${GoPocketLogo({ height: 24, showZap: true })}
      </a>
      <nav class="reference-nav__links" aria-label="Main pages">
        <a href="/" class="${activePath === '/' ? 'is-active' : ''}">Home</a>
        <a href="/about" class="${activePath === '/about' ? 'is-active' : ''}">About</a>
        <a href="/features" class="${activePath === '/features' ? 'is-active' : ''}">Features</a>
        <a href="/pricing" class="${activePath === '/pricing' ? 'is-active' : ''}">Pricing</a>
        <details class="public-nav__menu">
          <summary>Pages <span aria-hidden="true">⌄</span></summary>
          <div class="public-nav__dropdown">
            ${ALL_PAGE_LINKS.map(([href, label]) => `<a href="${href}">${label}</a>`).join('')}
          </div>
        </details>
      </nav>
      <div class="reference-nav__actions">
        <a href="/login" class="reference-nav__cart">Sign in</a>
        <a href="/contact" class="reference-nav__demo">Book a Demo</a>
      </div>
    </header>
  `;
}

function renderCards(cards) {
  return `
    <div class="public-card-grid">
      ${cards.map(([title, text, href]) => `
        <article class="public-card">
          <span class="public-card__icon" aria-hidden="true"></span>
          <h2>${href ? `<a href="${href}">${title}</a>` : title}</h2>
          <p>${text}</p>
          ${href ? `<a class="public-card__link" href="${href}">Read more <span aria-hidden="true">→</span></a>` : ''}
        </article>
      `).join('')}
    </div>
  `;
}

function renderContactPage() {
  return `
    <div class="public-contact-layout">
      <div class="public-contact-info">
        <h2>Talk to our team</h2>
        <p>For account, product or general enquiries, contact GoPocket directly.</p>
        <a href="mailto:hello@gopocket.in">hello@gopocket.in</a>
        <p class="public-contact-note">Never email your password, PIN or one-time code.</p>
      </div>
      <div class="public-card public-contact-card">
        <h2>How can we help?</h2>
        <p>Choose the team that best fits your question.</p>
        <a class="public-card__link" href="mailto:hello@gopocket.in">General enquiries <span aria-hidden="true">→</span></a>
        <a class="public-card__link" href="mailto:compliance@gopocket.in">Compliance enquiries <span aria-hidden="true">→</span></a>
        <a class="public-card__link" href="mailto:dp@gopocket.in">Depository enquiries <span aria-hidden="true">→</span></a>
      </div>
    </div>
  `;
}

function renderFooter() {
  return `
    <footer class="public-footer">
      <a href="/" class="public-footer__brand">${GoPocketLogo({ height: 23, showZap: true })}</a>
      <p>Market tools and trading workflows from GoPocket. Investments in securities markets are subject to market risks.</p>
      <nav aria-label="Footer navigation">
        <a href="/about">About</a><a href="/features">Features</a><a href="/pricing">Pricing</a>
        <a href="/blog">Blog</a><a href="/faq">FAQ</a><a href="/contact">Contact</a>
        <a href="/utility-pages/license">Licenses</a>
      </nav>
      <small>© GoPocket. Please review official account terms, charges and risk disclosures.</small>
    </footer>
  `;
}

function getPage(path) {
  if (path === '/contact') {
    return {
      eyebrow: 'Contact',
      title: 'Let’s talk about your trading workflow',
      description: 'Our team can help with questions about GoPocket, account access and Terminal Zap.',
      custom: renderContactPage(),
    };
  }
  if (path === '/blog') return PAGE_DATA[path];
  if (ARTICLES[path]) return ARTICLES[path];
  if (PLANS[path]) return PLANS[path];
  if (UTILITY_PAGES[path]) return UTILITY_PAGES[path];
  if (PAGE_DATA[path]) return PAGE_DATA[path];
  if (path === '/401') {
    return {
      eyebrow: 'Access restricted',
      title: 'This area requires account access',
      description: 'Sign in to your GoPocket account to continue.',
      cta: 'Sign in',
      ctaHref: '/login',
    };
  }
  return {
    eyebrow: 'Page not found',
    title: 'We couldn’t find that page',
    description: 'The address may have changed, or the page may no longer be available.',
    cta: 'Return home',
    ctaHref: '/',
  };
}

export function PublicPage(path) {
  const page = getPage(path);
  const isArticle = Boolean(ARTICLES[path]);
  const cards = page.cards ? renderCards(page.cards) : '';
  const ctaHref = page.ctaHref || '/contact';

  return `
    <div class="public-page">
      ${PublicSiteHeader(path)}
      <main>
        <section class="public-hero">
          <div class="public-hero__glow" aria-hidden="true"></div>
          <div class="public-hero__content">
            <p class="public-eyebrow"><span></span>${page.eyebrow || 'GoPocket'}</p>
            <h1>${page.title}</h1>
            <p class="public-hero__description">${page.description}</p>
            ${page.cta ? `<a class="public-button" href="${ctaHref}">${page.cta}</a>` : ''}
          </div>
          <div class="public-hero__visual" aria-hidden="true">
            <div class="public-visual-card public-visual-card--back"></div>
            <div class="public-visual-card">
              <span class="public-visual-card__label">NIFTY 50</span>
              <strong>24,618.45</strong>
              <span class="public-visual-card__change">+0.58% <i></i></span>
              <svg viewBox="0 0 420 110" preserveAspectRatio="none">
                <path d="M0 88 C30 83 40 95 70 76 S110 67 130 74 S170 38 200 55 S245 63 270 42 S305 57 330 31 S375 39 420 8" />
                <path class="public-chart-fill" d="M0 88 C30 83 40 95 70 76 S110 67 130 74 S170 38 200 55 S245 63 270 42 S305 57 330 31 S375 39 420 8 V110 H0 Z" />
              </svg>
            </div>
          </div>
        </section>
        <section class="public-content">
          ${page.custom || ''}
          ${cards}
          ${page.sectionTitle ? `
            <article class="public-story ${isArticle ? 'public-story--article' : ''}">
              <div>
                <p class="public-eyebrow"><span></span>${isArticle ? 'A GoPocket note' : 'Built for clarity'}</p>
                <h2>${page.sectionTitle}</h2>
              </div>
              <p>${page.sectionText}</p>
            </article>
          ` : ''}
          ${page.custom || page.cta || path === '/pricing' || path === '/faq' ? '' : `
            <div class="public-bottom-cta">
              <h2>Ready to explore GoPocket?</h2>
              <a class="public-button" href="/contact">Talk to our team</a>
            </div>
          `}
          ${path === '/pricing' ? '<p class="public-disclaimer">Trading involves risk. Please read all relevant documents and consult the official GoPocket tariff before investing.</p>' : ''}
        </section>
      </main>
      ${renderFooter()}
    </div>
  `;
}

export function AccountPage(path) {
  const signup = path === '/signup';
  const reset = path === '/forgot-password';
  const title = signup ? 'Create your GoPocket account' : reset ? 'Reset your password' : 'Sign in to GoPocket';
  const description = signup
    ? 'Start with your registered mobile number or email.'
    : reset
      ? 'Enter your registered email and contact support for account recovery.'
      : 'Access your GoPocket trading workspace.';

  return `
    <main class="account-page">
      <div class="account-card">
        <a href="/" class="account-back">← Back to GoPocket</a>
        <div class="account-brand">${GoPocketLogo({ height: 27, showZap: true })}</div>
        <p class="public-eyebrow"><span></span>GoPocket Terminal</p>
        <h1>${title}</h1>
        <p class="account-description">${description}</p>
        <form class="account-form" id="account-form">
          ${!reset ? `<label>${signup ? 'Full name' : 'Client ID or email'}<input name="${signup ? 'name' : 'identity'}" type="${signup ? 'text' : 'text'}" autocomplete="${signup ? 'name' : 'username'}" required /></label>` : ''}
          ${signup || reset ? `<label>Email address<input name="email" type="email" autocomplete="email" required /></label>` : ''}
          ${!reset ? `<label>Password or PIN<input name="password" type="password" autocomplete="${signup ? 'new-password' : 'current-password'}" required /></label>` : ''}
          <button type="submit" class="public-button">${signup ? 'Continue' : reset ? 'Request help' : 'Sign in'}</button>
          <p id="account-status" class="account-status" aria-live="polite"></p>
        </form>
        <div class="account-links">
          ${!signup && !reset ? '<a href="/forgot-password">Forgot password?</a><a href="/signup">Create an account</a>' : '<a href="/login">Back to sign in</a>'}
        </div>
        <p class="account-notice">Account actions are a visual prototype and are not connected to authentication services.</p>
      </div>
    </main>
  `;
}

export function initAccountPage() {
  const form = document.getElementById('account-form');
  const status = document.getElementById('account-status');
  if (!form || !status) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    status.textContent = 'Authentication is not connected in this prototype. Contact hello@gopocket.in for account support.';
  });
}
