// After Pixels — Plans (route `pass`, named Plans in the nav). Re-publishes GsPass, replacing app/gs-billing.jsx's: canon's page with the pay line
// in small type under the price and Choose a plan. The plan picker (`subscribe`) stays canon.
// the pay line is right-aligned while the button sits beside the price and left-aligned once the button is full width (640px, as .gs-pass-foot).
import React from 'react';
import { useGs, DS, GS } from './gs-data.jsx';
import { GsCompare } from './gs-parts.jsx';
import { gsPlans } from './gs-billing.jsx';

export const GsPass = () => {
  const gs = useGs(); const plans = gsPlans(gs.review.cur); const holds = gs.view === 'pass';
  // The visit checkout returns to says how to play; any later visit offers Manage in account.
  const { route } = gs; const justPaid = holds && !!route.justPaid;
  // Leaving clears it, so Back never shows it again.
  React.useEffect(() => () => { route.justPaid = false; }, [route]);
  return (
    <main className="gs-wrap gs-main">
      <div className="gs-pass-page">
        <div className="gs-pass-head">
          <h1 className="gs-h1">After Pixels Pass</h1>
          {holds && <div className="gs-pass-have"><span className="gs-marker"><DS.Icon name="check" /><span style={{ textWrap: 'balance' }}>You have the Pass{justPaid && '. Ask your AI for any game.'}</span></span>{!justPaid && <DS.TextLink onClick={() => gs.go('account')}>Manage in account</DS.TextLink>}</div>}
        </div>
        <GsCompare foot={!holds && (
          <div className="gs-stack-sm">
            <div className="gs-pass-foot">
              <span className="gs-pass-price gs-num-text">{plans.yearly.price}<span className="gs-muted"> or {plans.monthly.price}</span></span>
              <DS.Button onClick={() => gs.go('subscribe')}>Choose a plan</DS.Button>
            </div>
            <p className="gs-small gs-pu-wrap gs-pu-payline">{GS.tax}. {GS.purchase}</p>
          </div>
        )} />
      </div>
    </main>
  );
};
