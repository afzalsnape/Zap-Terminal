import { Navbar, initNavbar } from './components/Navbar.js';
import { HeroBackground } from './components/HeroBackground.js';
import { HeroHeader } from './components/HeroHeader.js';
import { DashboardPerspective } from './components/DashboardPerspective.js';
import { DashboardNavigation } from './components/DashboardNavigation.js';
import { MarketIndexCards } from './components/MarketIndexCards.js';
import { MarketStatistics } from './components/MarketStatistics.js';
import { TradingChart, initTradingChart } from './components/TradingChart.js';
import { TradingSetup, initTradingSetup } from './components/TradingSetup.js';
import { LogoStrip } from './components/LogoStrip.js';
import { LoginPage, initLoginPage } from './components/LoginPage.js';
import { KeyFeatures } from './components/KeyFeatures.js';
import { WhyChooseUs } from './components/WhyChooseUs.js';
import { UseCases, initUseCases } from './components/UseCases.js';
import { SeamlessTrading, initSeamlessTrading } from './components/SeamlessTrading.js';
import { Compare } from './components/Compare.js';
import { FinalCta } from './components/FinalCta.js';

function renderFrontPage() {
  const dashboardHtml = `
    ${DashboardNavigation()}
    ${MarketIndexCards()}
    ${MarketStatistics()}
    <div class="terminal-workspace">
      ${TradingChart()}
      ${TradingSetup()}
    </div>
  `;

  return `
    ${Navbar()}
    <main class="home-page">
      <section class="frontpage-hero">
        ${HeroBackground()}
        ${HeroHeader()}
        ${DashboardPerspective(dashboardHtml)}
        ${LogoStrip()}
      </section>
      ${KeyFeatures()}
      ${WhyChooseUs()}
      ${UseCases()}
      ${SeamlessTrading()}
      ${Compare()}
      ${FinalCta()}
    </main>
  `;
}

function renderApp() {
  const root = document.getElementById('app');
  if (!root) return;

  const path = window.location.pathname;

  if (path === '/login') {
    document.title = 'Sign In — GoPocket Terminal Zap';
    root.innerHTML = LoginPage();
    initLoginPage();
    return;
  }

  document.title = 'GoPocket Terminal Zap';
  root.innerHTML = renderFrontPage();
  initNavbar();
  initTradingChart();
  initTradingSetup();
  initUseCases();
  initSeamlessTrading();
}

renderApp();
