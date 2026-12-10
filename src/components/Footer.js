import { GoPocketLogo } from './Icons.js';

export function Footer() {
  return `
    <footer class="footer">
      <div class="container">
        <div class="footer__grid">
          <!-- Column 1: Brand -->
          <div class="footer__brand-col">
            <a href="https://www.gopocket.in/" target="_blank" rel="noopener noreferrer" aria-label="GoPocket Official Website">
              ${GoPocketLogo({ height: 26, showZap: false })}
            </a>
            <p class="footer__tagline">
              Fast, transparent, and technology-first investing across NSE, BSE, and MCX with GoPocket Invest Tech Private Limited.
            </p>
            <div class="footer__socials" aria-label="GoPocket Social Links">
              <a href="https://www.instagram.com/gopocket.in/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" class="footer__social-link">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1"/></svg>
              </a>
              <a href="https://x.com/gopocket_in" target="_blank" rel="noopener noreferrer" aria-label="X" class="footer__social-link">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </a>
              <a href="https://www.youtube.com/@gopocket" target="_blank" rel="noopener noreferrer" aria-label="YouTube" class="footer__social-link">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/></svg>
              </a>
              <a href="https://www.facebook.com/gopocket.in/" target="_blank" rel="noopener noreferrer" aria-label="Facebook" class="footer__social-link">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
            </div>
          </div>

          <!-- Column 2: Company -->
          <div class="footer__col">
            <h3 class="footer__col-title">Company</h3>
            <ul class="footer__links">
              <li><a href="https://www.gopocket.in/about-us" target="_blank" rel="noopener noreferrer">About Us</a></li>
              <li><a href="https://www.gopocket.in/products" target="_blank" rel="noopener noreferrer">Products</a></li>
              <li><a href="https://www.gopocket.in/blog" target="_blank" rel="noopener noreferrer">Blog</a></li>
              <li><a href="https://www.gopocket.in/contact-us" target="_blank" rel="noopener noreferrer">Contact Us</a></li>
            </ul>
          </div>

          <!-- Column 3: Support -->
          <div class="footer__col">
            <h3 class="footer__col-title">Support</h3>
            <ul class="footer__links">
              <li><a href="https://www.gopocket.in/downloads" target="_blank" rel="noopener noreferrer">Downloads</a></li>
              <li><a href="https://www.gopocket.in/refer-and-earn" target="_blank" rel="noopener noreferrer">Refer &amp; Earn</a></li>
              <li><a href="https://www.gopocket.in/partner-with-us" target="_blank" rel="noopener noreferrer">Partner with Us</a></li>
              <li><a href="https://www.gopocket.in/open-account" target="_blank" rel="noopener noreferrer">Open Account</a></li>
            </ul>
          </div>

          <!-- Column 4: Policy -->
          <div class="footer__col">
            <h3 class="footer__col-title">Policy</h3>
            <ul class="footer__links">
              <li><a href="https://www.gopocket.in/privacy-policy" target="_blank" rel="noopener noreferrer">Privacy Policy</a></li>
              <li><a href="https://www.gopocket.in/funds-policy" target="_blank" rel="noopener noreferrer">Funds Policy</a></li>
              <li><a href="https://www.gopocket.in/risk-disclosure" target="_blank" rel="noopener noreferrer">Risk Disclosure</a></li>
              <li><a href="https://www.gopocket.in/terms-and-conditions" target="_blank" rel="noopener noreferrer">Terms &amp; Conditions</a></li>
            </ul>
          </div>
        </div>

        <div class="footer__legal">
          <p>
            GoPocket Invest Tech Private Limited (formerly SKY Commodities India Private Limited) is a member of NSE, BSE and MCX - SEBI Registration No. INZ000049235, NSE Member Code 90221, BSE Clearing Code 6745 | ARN: 136818, MCX Membership No. 46365, CDSL Depository service via GoPocket Invest Tech Private Limited under SEBI having Registration No. INDP5882021. Registered Office: 40-49, IG Towers, Devangapet 3rd Street, Flower Market, Coimbatore – 641 001, Tamil Nadu, India. Complaints about securities broking: <a href="mailto:compliance@gopocket.in">compliance@gopocket.in</a>. Account opening queries: <a href="mailto:hello@gopocket.in">hello@gopocket.in</a>. DP queries: <a href="mailto:dp@gopocket.in">dp@gopocket.in</a>.
          </p>
          <p class="footer__risk">
            <strong>Risk Disclosure:</strong> Investments in securities market are subject to market risks; read all the related documents carefully before investing. 9 out of 10 individual traders in equity Futures and Options segment incurred net losses (SEBI study dated January 25, 2023).
          </p>
        </div>

        <div class="footer__bottom">
          <p>© Made with ❤️ in Coimbatore, India | Copyright © 2023 onwards, GoPocket. The brand name GoPocket and logo are the registered copyrights of GoPocket Invest Tech Private Limited.</p>
        </div>
      </div>
    </footer>
  `;
}
