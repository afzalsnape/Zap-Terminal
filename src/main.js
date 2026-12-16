import { Navbar, initNavbar } from './components/Navbar.js';
import { HeroBackground } from './components/HeroBackground.js';
import { HeroHeader } from './components/HeroHeader.js';
import { DashboardPerspective, initDashboardTilt, disposeDashboardTilt } from './components/DashboardPerspective.js';
import { ZapAppBar, initZapAppBar } from './components/ZapAppBar.js';
import { disposeWorkspaceViews } from './components/ZapWorkspaceViews.js';
import { TickerStrip, initTickerStrip, disposeTickerStrip } from './components/TickerStrip.js';
import { ZapSidePanel, initZapSidePanel, disposeZapSidePanel } from './components/ZapSidePanel.js';
import { TradingChart, initTradingChart, disposeTradingChart } from './components/TradingChart.js';
import { initMarketFeed } from './feed/DataFeed.js';
import { LogoStrip } from './components/LogoStrip.js';
import { KeyFeatures } from './components/KeyFeatures.js';
import { ZapInsideFeatures, initZapInsideFeatures } from './components/ZapInsideFeatures.js';
import { WhyChooseUs } from './components/WhyChooseUs.js';
import { UseCases, initUseCases } from './components/UseCases.js';
import { initTerminalLiveCharts } from './components/TerminalDashboard.js';
import { SeamlessTrading, initSeamlessTrading } from './components/SeamlessTrading.js';
import { Compare } from './components/Compare.js';
import { FinalCta } from './components/FinalCta.js';
import { FAQ, initFAQ } from './components/FAQ.js';
import { Footer } from './components/Footer.js';
import { YouTubePopup, initYouTubePopup } from './components/YouTubePopup.js';
import { CommandPalette, initCommandPalette } from './components/CommandPalette.js';
import { initIntroLoader } from './components/IntroLoader.js';

function renderFrontPage() {
  const dashboardHtml = `
    <div class="zap-dash">
      ${ZapAppBar()}
      ${TickerStrip()}
      <div class="zap-main">
        ${ZapSidePanel()}
        <div class="zap-chartcol">
          ${TradingChart()}
        </div>
        <div class="zwv-full-overlay" id="zap-workspace-overlay" hidden></div>
      </div>
    </div>
  `;

  return `
    ${Navbar()}
    <main class="home-page">
      <section class="frontpage-hero">
        ${HeroBackground()}
        <div class="hero-sticky">
          <div class="hero-intro">
            ${HeroHeader()}
          </div>
          ${DashboardPerspective(dashboardHtml)}
        </div>
      </section>
      ${LogoStrip()}
      ${KeyFeatures()}
      ${ZapInsideFeatures()}
      ${WhyChooseUs()}
      ${UseCases()}
      ${SeamlessTrading()}
      ${Compare()}
      ${FinalCta()}
      ${FAQ()}
    </main>
    ${Footer()}
    ${YouTubePopup()}
    ${CommandPalette()}
  `;
}

function renderApp() {
  const root = document.getElementById('app');
  if (!root) return;

  const path = window.location.pathname;

  if (path === '/login') {
    window.location.replace('https://zap.gopocket.in/');
    return;
  }

  // Tear down the previous render's chart/feed subscriptions before replacing DOM.
  disposeDashboardTilt();
  disposeTradingChart();
  disposeTickerStrip();
  disposeZapSidePanel();
  disposeWorkspaceViews();
  cleanupAppBar?.();

  document.title = 'GoPocket Terminal Zap';
  root.innerHTML = renderFrontPage();
  initNavbar();
  cleanupAppBar = initZapAppBar();
  initTickerStrip();
  initZapSidePanel();
  initDashboardTilt();
  // Defer heavy chart init until the browser is idle (better LCP/Core Web Vitals)
  const startChart = () => { initTradingChart().catch(() => {}); };
  if (window.requestIdleCallback) window.requestIdleCallback(startChart, { timeout: 1500 });
  else setTimeout(startChart, 300);
  // Probe the same-origin GoPocket API in the background; the feed
  // singleton stays on DemoFeed until (unless) the probe succeeds.
  initMarketFeed().catch(() => {});
  initUseCases();
  initTerminalLiveCharts();
  initSeamlessTrading();
  initFAQ();
  initYouTubePopup();
  initZapInsideFeatures();
  initCommandPalette();
}

let cleanupAppBar = null;

initIntroLoader({ onComplete: renderApp });
