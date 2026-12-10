import { SectionBadge, GoPocketLogo } from './Icons.js';

const COMPARE_ROWS = [
  {
    feature: 'Market access',
    zap: 'Availability depends on account and instrument.',
    others: 'Check exchange and product availability.',
  },
  {
    feature: 'Charges',
    zap: 'Review the current GoPocket tariff.',
    others: 'Compare brokerage and applicable charges.',
  },
  {
    feature: 'Charts',
    zap: 'Explore charting tools in the terminal.',
    others: 'Check available charts and indicators.',
  },
  {
    feature: 'Order workflow',
    zap: 'Review key order details before submission.',
    others: 'Order types and controls vary by platform.',
  },
  {
    feature: 'Account access',
    zap: 'Features depend on account eligibility.',
    others: 'Review the provider account terms.',
  },
  {
    feature: 'Risk information',
    zap: 'Read applicable disclosures before trading.',
    others: 'Review the provider’s risk information.',
  },
  {
    feature: 'Support',
    zap: 'Contact GoPocket through official channels.',
    others: 'Support availability varies by provider.',
  },
];

export function Compare() {
  return `
    <section class="cmp-section" id="compare" aria-labelledby="cmp-title">
      <div class="container">
        <div class="cmp-header">
          ${SectionBadge('Compare')}
          <h2 id="cmp-title" class="heading-h2 cmp-title">Choose the Tools That Fit Your Workflow</h2>
        </div>

        <div class="cmp-table-wrap">
          <div class="cmp-top-glow" aria-hidden="true"></div>
          <table class="cmp-table">
            <thead>
              <tr>
                <th scope="col" class="cmp-th cmp-th--feature">Feature</th>
                <th scope="col" class="cmp-th cmp-th--zap">
                  <div class="cmp-brand-head">
                    ${GoPocketLogo({ height: 20, showZap: true })}
                  </div>
                </th>
                <th scope="col" class="cmp-th cmp-th--others">What to review</th>
              </tr>
            </thead>
            <tbody>
              ${COMPARE_ROWS.map(
                (row) => `
                <tr>
                  <th scope="row" class="cmp-td cmp-td--label">${row.feature}</th>
                  <td class="cmp-td cmp-td--zap">${row.zap}</td>
                  <td class="cmp-td cmp-td--others">${row.others}</td>
                </tr>
              `
              ).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  `;
}
