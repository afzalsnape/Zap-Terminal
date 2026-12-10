const ORDER_TYPES = ['AOR', 'ATC', 'NO', 'MTL', 'NO'];

export function TradingSetup() {
  return `
    <aside class="tsetup" aria-label="Trading Setup Panel">
      <div class="tsetup__head">TRADING SETUP</div>

      <div class="tsetup__field">
        <label for="ts-stock-code" class="tsetup__label">Stock Code</label>
        <input id="ts-stock-code" type="text" class="tsetup__input mono" value="SBIN-EQ" readonly />
      </div>

      <div class="tsetup__tabs" role="tablist" aria-label="Order Mode">
        <button type="button" role="tab" aria-selected="true" class="tsetup__tab is-active" data-order-tab>Regular Order</button>
        <button type="button" role="tab" aria-selected="false" class="tsetup__tab" data-order-tab>Conditional Order</button>
      </div>

      <div class="tsetup__field">
        <span class="tsetup__label">Order Type</span>
        <div class="tsetup__types mono">
          ${ORDER_TYPES.map(
            (t, i) =>
              `<button type="button" class="tsetup__type ${i === 0 ? 'is-active' : ''}" data-order-type>${t}</button>`
          ).join('')}
        </div>
      </div>

      <div class="tsetup__row">
        <div class="tsetup__field">
          <label for="ts-price" class="tsetup__label">Set Price</label>
          <input id="ts-price" type="text" class="tsetup__input mono" value="1,023.80" />
        </div>
        <div class="tsetup__field">
          <span class="tsetup__label">Volume / Qty</span>
          <div class="tsetup__stepper mono">
            <button type="button" id="ts-qty-minus" aria-label="Decrease quantity">−</button>
            <span id="ts-qty-val">1</span>
            <button type="button" id="ts-qty-plus" aria-label="Increase quantity">+</button>
          </div>
        </div>
      </div>

      <div class="tsetup__actions">
        <a href="https://zap.gopocket.in/" class="tsetup__btn tsetup__btn--buy">Buy</a>
        <a href="https://zap.gopocket.in/" class="tsetup__btn tsetup__btn--sell">Sell</a>
      </div>
    </aside>
  `;
}

export function initTradingSetup() {
  const qtyVal = document.getElementById('ts-qty-val');
  const minus = document.getElementById('ts-qty-minus');
  const plus = document.getElementById('ts-qty-plus');

  if (qtyVal && minus && plus) {
    minus.addEventListener('click', () => {
      const current = parseInt(qtyVal.textContent || '1', 10);
      if (current > 1) qtyVal.textContent = String(current - 1);
    });
    plus.addEventListener('click', () => {
      const current = parseInt(qtyVal.textContent || '1', 10);
      qtyVal.textContent = String(current + 1);
    });
  }

  document.querySelectorAll('[data-order-tab]').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('[data-order-tab]').forEach((t) => {
        t.classList.remove('is-active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('is-active');
      tab.setAttribute('aria-selected', 'true');
    });
  });

  document.querySelectorAll('[data-order-type]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-order-type]').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
    });
  });
}
