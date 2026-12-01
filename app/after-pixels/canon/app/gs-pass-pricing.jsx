// After Pixels — Plans (route `pass`, named Plans in the nav). Re-publishes GsPass, replacing app/gs-billing.jsx's: canon's page with the pay line
// in small type under the price and Choose a plan. The plan picker (`subscribe`) stays canon.
// the pay line is right-aligned while the button sits beside the price and left-aligned once the button is full width (640px, as .gs-pass-foot).
import React from 'react';
import { useGs, DS, GS } from './gs-data.jsx';
import { GsCompare } from './gs-parts.jsx';
import { gsPlans } from './gs-billing.jsx';

// The line under "You have the Pass": the same for every holder, wherever they came from and whatever they play in.
// `?ready=1|2|3` swaps the wording for comparison; 1 is the default.
const GS_READY_LINES = {
  1: 'You’re ready to play. Just ask for a game.',
  2: 'Your games are ready. Ask for one wherever you play.',
  3: 'Your Pass is live. Ask your AI for any game.',
};
const gsReadyLine = () => GS_READY_LINES[new URLSearchParams(window.location.search).get('ready')] || GS_READY_LINES[1];

export const GsPass = () => {
  const gs = useGs(); const plans = gsPlans(gs.review.cur); const holds = gs.view === 'pass';
  return (
    <main className="gs-wrap gs-main">
      <div className="gs-pass-page">
        <div className="gs-pass-head">
          <h1 className="gs-h1">After Pixels Pass</h1>
          {holds && <div className="gs-pass-have"><span className="gs-marker"><DS.Icon name="check" />You have the Pass</span><DS.TextLink onClick={() => gs.go('account')}>Manage in account</DS.TextLink></div>}
          {holds && <p className="gs-pass-next">{gsReadyLine()}</p>}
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
