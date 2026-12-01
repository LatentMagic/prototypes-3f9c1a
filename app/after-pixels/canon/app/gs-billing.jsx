// ============================================================================
// After Pixels — the Pass: dates and prices, the Pass card in every state, Switch and
// Cancel sheets, the buying block, checkout, and the update-card page. Prices are
// £3 a month and £30 a year by default, with the dollar prices behind Config → Pricing and ?cur= (see GS_CUR).
// GsPass (the Pass page) is in gs-pass-pricing.jsx.
// ============================================================================
import React from 'react';
import { useGs, DS, GS, gsEndedOn } from './gs-data.jsx';
import { useGsBusy, gsAnnounce, GsGlyph } from './gs-site.jsx';
import { GsXLine } from './gs-auth.jsx';

const GS_NB = '\u00A0';
const GS_MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
export const GS_DAY0 = new Date(2026, 9, 6); // the demo's today, matching GS.today
export const gsAddDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
export const gsAddMonths = (d, n) => { const x = new Date(d); x.setMonth(x.getMonth() + n); return x; };
const gsLong = (d) => [d.getDate(), GS_MONTHS[d.getMonth()], d.getFullYear()].join(GS_NB);
const gsShort = (d) => d.getDate() + GS_NB + GS_MONTHS[d.getMonth()].slice(0, 3);
const gsNb = (s) => s.replace(/ /g, GS_NB);
// Pricing: GBP (default, canon, UK) | USD (US visitor, "$") | USD-INTL (dollar visitor outside the US, "US$") swaps the prices only. Config → Pricing sets `cur` in the review state; ?cur= seeds it at load as a deep link, Reset returns to that seed, and the URL is not rewritten. The yearly per-month figure is the yearly price over 12, to the cent.
// label sets "US" lighter before the "$" for a dollar visitor outside the US; it stays text so a copy or a screen reader still reads "US$40".
export const GS_CUR = {
  GBP: { name: '£ UK', sym: '£', month: '3', year: '30', yearMonth: '2.50' },
  USD: { name: '$ US', sym: '$', month: '4', year: '40', yearMonth: '3.33' },
  'USD-INTL': { name: 'US$ elsewhere', sym: '$', label: 'US', month: '4', year: '40', yearMonth: '3.33' },
};
// The currency a prototype load starts with; the live one is `cur` in the review state (GS_REVIEW_DEFAULT seeds it from here).
const gsCurFromUrl = (new URLSearchParams(window.location.search).get('cur') || 'GBP').toUpperCase();
export const GS_CUR_SEED = GS_CUR[gsCurFromUrl] ? gsCurFromUrl : 'GBP';
// Every price string goes through this: the amount with its currency mark, then the tail (" a month"), spaces kept unbreakable.
const gsMoney = (cur, amount, tail = '') => {
  const c = GS_CUR[cur];
  return <>{c.label && <span className="gs-cur-label">{c.label}</span>}{c.sym + amount + gsNb(tail)}</>;
};
// The two plans in a currency; a screen passes gs.review.cur.
const gsPlan = (cur, name, field, months, tail) => ({
  name, months,
  price: gsMoney(cur, GS_CUR[cur][field], ' a ' + tail),
  per: gsMoney(cur, GS_CUR[cur][field], ' / ' + tail),
  due: gsMoney(cur, GS_CUR[cur][field] + '.00'),
});
export const gsPlans = (cur) => ({ monthly: gsPlan(cur, 'Monthly', 'month', 1, 'month'), yearly: gsPlan(cur, 'Yearly', 'year', 12, 'year') });
const gsYearMonth = (cur) => gsMoney(cur, GS_CUR[cur].yearMonth, ' a month'); // the yearly plan, per month
const gsOther = (plan) => (plan === 'yearly' ? 'monthly' : 'yearly');
// The date that matters for a subscription: next renewal or end.
const gsSubDate = (sub) => {
  if (sub.renew) return new Date(sub.renew);
  return sub.plan === 'yearly' ? new Date(2027, 8, 18) : new Date(2026, 9, 18);
};
const GS_LAPSED_ON = new Date(2026, 8, 18);
export const GS_SUB_HOLDS = ['active', 'failed', 'ending'];

// ---- Shared bits ------------------------------------------------------------------
const GsRows = ({ rows }) => (
  <dl className="gs-rows-dl">
    {rows.map(([k, v], i) => <div key={i} className="gs-row-kv"><dt className="gs-muted">{k}</dt><dd className="gs-num-text">{v}</dd></div>)}
  </dl>
);
// two actions stack with the primary first on a phone, and sit in one row (secondary left) when wider.
export const GsActs = ({ children }) => <div className="gs-acts">{children}</div>;
// A plain heading for a pop-up (the system's title renders as h3).
export const GsPopTitle = ({ children }) => <h2 className="mcp-t-card">{children}</h2>;

// ---- The Pass card: the same card on the Account page and the Pass page ----------
// What a player keeps and what freezes when a Pass ends (cancel flow, ending and lapsed cards, Pass page).
// One sentence at every place it appears: earned achievements never freeze.
const GsKeepLock = ({ lead }) => (
  <div className="gs-stack-sm">
    <p>{lead}</p>
    <p><b>You keep</b> your results, your history and the achievements you earned.</p>
    <p><b>What freezes:</b> your streaks, and progress toward achievements you haven’t earned yet.</p>
  </div>
);
// A change to the Pass that did not go through (Config "Pass changes: Fail"). The card stays as it was.
const gsPassFails = (gs) => !!(gs.review && gs.review.passFail);
export const GsPassCard = () => {
  const gs = useGs();
  const plans = gsPlans(gs.review.cur);
  const { sub } = gs;
  const [sheet, setSheet] = React.useState(gs.route.sheet || null); // 'switch' | 'cancel'
  const [busy, run] = useGsBusy();
  const [failed, setFailed] = React.useState(null); // 'resume' | 'keep'
  // After a change, focus moves to the control that undoes it (never the page root), and the change is announced.
  const want = React.useRef(null);
  React.useEffect(() => {
    const k = want.current; if (!k) return;
    want.current = null;
    const el = document.querySelector('[data-gs-focus="' + k + '"]');
    if (el) el.focus({ preventScroll: true });
  });
  const done = (k, msg) => { want.current = k; gsAnnounce(msg); };
  const date = gsLong(gsSubDate(sub));
  const plan = plans[sub.plan];
  const other = gsOther(sub.plan);
  const card = { gap: 16, justifyItems: 'stretch', alignContent: 'start' };
  const update = <DS.Button variant="secondary" onClick={() => gs.go('update-card')}><GsGlyph name="card" />Update payment card</DS.Button>;
  if (!GS_SUB_HOLDS.includes(sub.status)) return (
    <DS.Card style={card}>
      <h2 className="mcp-t-card">Pass</h2>
      {sub.hadPass
        ? <GsKeepLock lead={<>Your Pass ended on {gsLong(gsEndedOn(gs))}.</>} />
        : <p>You have a free account. Free play needs no card, and your results and history are kept. Everything else comes with the Pass.</p>}
      <div className="gs-card-acts"><DS.Button data-gs-focus="getpass" variant="secondary" onClick={() => gs.go('pass')}>{sub.hadPass ? 'Get the Pass again' : 'Get the Pass'}</DS.Button></div>
    </DS.Card>
  );
  const marker = sub.status === 'failed' ? <span className="gs-marker is-bad">Payment failed</span>
    : sub.status === 'ending' ? <span className="gs-marker">Ending</span>
    : <span className="gs-marker"><DS.Icon name="check" />Active</span>;
  let rows = [['Plan', <>{plan.name} · {plan.price}</>]];
  let body = null;
  if (sub.status === 'active') {
    rows.push(['Next renewal', date]);
    if (sub.pending) rows.push(['From ' + date, <>{plans[sub.pending].name} · {plans[sub.pending].price}</>]);
    body = (
      <div className="gs-stack-sm">
        <div className="gs-pair-even">
          {update}
          {sub.pending
            ? <DS.Button data-gs-focus="keep" variant="secondary" loading={busy} onClick={() => { setFailed(null); run(() => { if (gsPassFails(gs)) { setFailed('keep'); return; } done('switch', 'Your switch is undone. You stay on ' + plan.name.toLowerCase() + '.'); gs.setSub({ pending: null }); }); }}>Keep {plan.name.toLowerCase()}</DS.Button>
            : <DS.Button data-gs-focus="switch" variant="secondary" onClick={() => setSheet('switch')}>Switch to {other}</DS.Button>}
        </div>
        {failed === 'keep' && sub.pending && <GsXLine>Your switch to {sub.pending} is still set. Try again.</GsXLine>}
      </div>
    );
  } else if (sub.status === 'failed') {
    // A pending switch stays on the card with its date; there is no switch or keep control while the payment has failed (MCPG-015 AF-07).
    if (sub.pending) rows.push(['From ' + date, <>{plans[sub.pending].name} · {plans[sub.pending].price}</>]);
    body = <div className="gs-line-act"><p>Update the card within 30 days to keep your Pass.</p>{update}</div>;
  } else {
    rows.push(['Ends on', date]);
    body = (
      <div className="gs-stack-md">
        <GsKeepLock lead={<>Your Pass ends on that date. You can resume any time before then.</>} />
        <div className="gs-pair-even">
          {update}
          <DS.Button data-gs-focus="resume" variant="secondary" loading={busy} onClick={() => { setFailed(null); run(() => { if (gsPassFails(gs)) { setFailed('resume'); return; } done('cancel', 'Your subscription is resumed.'); gs.setSub({ status: 'active' }); }); }}>Resume subscription</DS.Button>
        </div>
        {failed === 'resume' && <GsXLine>Your subscription wasn’t resumed. Try again.</GsXLine>}
      </div>
    );
  }
  return (
    <DS.Card style={card}>
      <div className="gs-title-row"><h2 className="mcp-t-card">Pass</h2>{marker}</div>
      <GsRows rows={rows} />
      {body}
      <div className="gs-card-foot gs-small"><span>Billed to {gs.user.email}</span><span>Card ending 4242</span></div>
      {sub.status !== 'ending' && <>
        <div className="gs-rule" />
        <div><DS.TextLink data-gs-focus="cancel" danger onClick={() => setSheet('cancel')}>Cancel subscription</DS.TextLink></div>
      </>}
      <GsSwitchSheet open={sheet === 'switch'} onClose={() => setSheet(null)} onDone={done} />
      <GsCancelSheet open={sheet === 'cancel'} onClose={() => setSheet(null)} onDone={done} />
    </DS.Card>
  );
};

// Before and after, on a sunken surface with an arrow between.
const GsBeforeAfter = ({ now, then }) => (
  <div className="gs-ba">
    <div className="gs-ba-side">{now.map((l, i) => <span key={i} className={i === 0 ? 'gs-small' : i === 1 ? 'gs-strong' : 'gs-num-text'}>{l}</span>)}</div>
    <GsGlyph name="arrow" />
    <div className="gs-ba-side is-hi">{then.map((l, i) => <span key={i} className={i === 0 ? 'gs-small' : i === 1 ? 'gs-strong' : 'gs-num-text'}>{l}</span>)}</div>
  </div>
);
const GsSwitchSheet = ({ open, onClose, onDone }) => {
  const gs = useGs();
  const plans = gsPlans(gs.review.cur);
  const { sub } = gs;
  const to = gsOther(sub.plan);
  const last = React.useRef(null);
  if (open) last.current = { from: sub.plan, to, date: gsShort(gsSubDate(sub)), long: gsLong(gsSubDate(sub)) };
  const p = last.current || { from: sub.plan, to, date: '', long: '' };
  const [busy, run, cancel] = useGsBusy();
  const [failed, setFailed] = React.useState(false);
  React.useEffect(() => { if (open) setFailed(false); }, [open]);
  const close = () => { cancel(); onClose(); };
  const go = () => { setFailed(false); run(() => {
    if (gsPassFails(gs)) { setFailed(true); return; }
    onDone && onDone('keep', 'You switch to ' + p.to + ' from ' + p.long + '.'); gs.setSub({ pending: p.to });
    onClose();
  }); };
  return (
    <DS.Popup open={open} onClose={close} posture="window" label={'Switch to ' + p.to + '?'}>
      <GsPopTitle>Switch to {p.to}?</GsPopTitle>
      <GsBeforeAfter now={['Now', plans[p.from].name, plans[p.from].price]} then={['From ' + p.date, plans[p.to].name, plans[p.to].price]} />
      <p>Nothing is paid now.</p>
      {failed && <GsXLine>Your plan wasn’t switched. Try again.</GsXLine>}
      <GsActs>
        <DS.Button variant="secondary" onClick={close}>Cancel</DS.Button>
        <DS.Button onClick={go} loading={busy}>Switch to {p.to}</DS.Button>
      </GsActs>
    </DS.Popup>
  );
};
const GsCancelSheet = ({ open, onClose, onDone }) => {
  const gs = useGs();
  const plans = gsPlans(gs.review.cur);
  const { sub } = gs;
  const last = React.useRef(null);
  if (open) last.current = { failed: sub.status === 'failed', plan: sub.plan, date: gsShort(gsSubDate(sub)), long: gsLong(gsSubDate(sub)) };
  const p = last.current || { failed: false, plan: sub.plan, date: '' };
  const now = ['Now', plans[p.plan].name, plans[p.plan].price];
  const [busy, run, cancel] = useGsBusy();
  const [failed, setFailed] = React.useState(false);
  React.useEffect(() => { if (open) setFailed(false); }, [open]);
  const close = () => { cancel(); onClose(); };
  // While the payment has failed there is nothing left to run out: the Pass ends today, and the card is the ended one.
  const go = () => { setFailed(false); run(() => {
    if (gsPassFails(gs)) { setFailed(true); return; }
    if (p.failed) { onDone && onDone('getpass', 'Your subscription is cancelled. Your Pass has ended.'); gs.setSub({ status: 'none', pending: null, hadPass: true, endedOn: GS_DAY0.getTime() }); }
    else { onDone && onDone('resume', 'Your subscription is cancelled. Your Pass ends on ' + p.long + '.'); gs.setSub({ status: 'ending', pending: null }); }
    onClose();
  }); };
  return (
    <DS.Popup open={open} onClose={close} posture="window" label="Cancel your subscription?">
      <GsPopTitle>Cancel your subscription?</GsPopTitle>
      <GsBeforeAfter now={now} then={[p.failed ? 'Today' : 'From ' + p.date, 'Ends', 'Nothing charged']} />
      <GsKeepLock lead={p.failed ? 'Your Pass ends today.' : 'You keep the Pass until it ends.'} />
      {failed && <GsXLine>Your subscription wasn’t cancelled. Try again.</GsXLine>}
      <GsActs>
        <DS.Button variant="secondary" onClick={close}>Keep subscription</DS.Button>
        <DS.Button variant="danger" onClick={go} loading={busy}>Cancel subscription</DS.Button>
      </GsActs>
    </DS.Popup>
  );
};

// ---- The Pass page and the subscribe page ----------
// The subscribe page: the plan choice (yearly first), what is due, and the one control (MCPG-012 BF-01, AF-02).
export const GsSubscribe = () => {
  const gs = useGs();
  const plans = gsPlans(gs.review.cur);
  const plan = plans[gs.choice];
  return (
    <main className="gs-wrap gs-main">
      <section className="gs-buy-block" aria-labelledby="gs-buy-h">
        <h1 id="gs-buy-h" className="mcp-t-sec gs-buy-head">Start your Pass</h1>
        <fieldset className="gs-plans">
          <legend className="gs-vh">Plan</legend>
          {['yearly', 'monthly'].map((k) => (
            <label key={k} className={'gs-plan' + (gs.choice === k ? ' is-on' : '')}>
              <input type="radio" name="gs-plan" value={k} checked={gs.choice === k} onChange={() => gs.setChoice(k)} />
              <span className="gs-plan-dot" aria-hidden="true" />
              <span className="gs-plan-name">{plans[k].name}</span>
              {k === 'yearly' && <DS.Tag kind="success">{gsYearMonth(gs.review.cur)}</DS.Tag>}
              <span className="gs-plan-price gs-num-text">{plans[k].per}</span>
            </label>
          ))}
        </fieldset>
        {/* the tax note shares the Due today row so the summary keeps its rhythm, and fits on one line down to 280 (the user, 2026-11-18). */}
        <GsRows rows={[[<>Due today <span className="gs-row-note">· {GS.taxShort}</span></>, plan.due], ['Renews', gsLong(gsAddMonths(GS_DAY0, plan.months))]]} />
        <DS.Button block onClick={gs.getPass}>Get the Pass</DS.Button>
        {/* Signed out, sign-in returns here with the plan kept (choice lives above the route); signed in, the account the Pass goes on. */}
        {gs.view === 'out'
          ? <p className="gs-small gs-buy-note">Already have an account? <button type="button" className="gs-inlink" onClick={() => gs.go('signin', { next: 'subscribe' })}>Sign in</button></p>
          : <p className="gs-small gs-muted gs-buy-note">The Pass goes on {gs.user.email}.</p>}
      </section>
    </main>
  );
};

// ---- Payment provider (stand-in) ---------------------------------------------------
// The third party's own page. Single-card form: the inputs only format.
const GsProviderFrame = ({ merchant, children }) => (
  <div className="gs-auth">
    <main className="gs-auth-col">
      {children}
      <p className="gs-small gs-center">This is a simulated provider boundary.</p>
    </main>
  </div>
);
const gsFmt = {
  card: (v) => v.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim(),
  exp: (v) => { const d = v.replace(/\D/g, '').slice(0, 4); return d.length > 2 ? d.slice(0, 2) + ' / ' + d.slice(2) : d; },
  cvc: (v) => v.replace(/\D/g, '').slice(0, 4),
};
const GsCardInputs = () => {
  const [f, setF] = React.useState({ card: '', exp: '', cvc: '' });
  const bind = (k) => ({ value: f[k], onChange: (e) => setF((s) => ({ ...s, [k]: gsFmt[k](e.target.value) })) });
  return (
    <div className="gs-stack-sm" role="group" aria-labelledby="gs-card-info">
      <span id="gs-card-info" className="gs-field-label">Card information</span>
      <div className="gs-cardin">
        <input className="mcp-in gs-num-text" inputMode="numeric" placeholder="1234 1234 1234 1234" autoComplete="cc-number" aria-label="Card number" {...bind('card')} />
        <div className="gs-cardin-row">
          <input className="mcp-in gs-num-text" inputMode="numeric" placeholder="MM / YY" autoComplete="cc-exp" aria-label="Expiry, MM / YY" {...bind('exp')} />
          <input className="mcp-in gs-num-text" inputMode="numeric" placeholder="CVC" autoComplete="cc-csc" aria-label="CVC" {...bind('cvc')} />
        </div>
      </div>
    </div>
  );
};
export const GsCheckout = () => {
  const gs = useGs();
  const plans = gsPlans(gs.review.cur);
  const plan = plans[gs.choice];
  const [paying, setPaying] = React.useState(false);
  const pay = (e) => { e.preventDefault(); if (paying) return; setPaying(true); setTimeout(() => gs.paid(), 1400); };
  return (
    <GsProviderFrame merchant="After Pixels">
      <DS.Card style={{ gap: 24, justifyItems: 'stretch', padding: 24 }}>
        <div className="gs-stack-xs">
          <span className="gs-small">After Pixels · {plan.name} plan</span>
          <span className="gs-ico-row"><span className="gs-figure gs-num-text">{plan.due}</span><span className="gs-muted">due today</span></span>
          <p className="gs-small">Then {plan.price} from {gsLong(gsAddMonths(GS_DAY0, plan.months))}.</p>
        </div>
        <form noValidate onSubmit={pay} className="gs-stack-md">
          <DS.TextField label="Email" value={gs.user.email} readOnly />
          <GsCardInputs />
          <DS.Button type="submit" block loading={paying} loadingLabel="Processing…">Pay and subscribe</DS.Button>
        </form>
        <div className="gs-center"><DS.TextLink onClick={gs.afterCheckout}>Cancel and return</DS.TextLink></div>
      </DS.Card>
    </GsProviderFrame>
  );
};
export const GsUpdateCard = () => {
  const gs = useGs();
  const [busy, run] = useGsBusy();
  const save = (e) => { e.preventDefault(); run(() => { if (gs.sub.status === 'failed') gs.setSub({ status: 'active' }); gs.go('account'); }); };
  return (
    <GsProviderFrame merchant="After Pixels · Billing">
      <DS.Card style={{ gap: 24, justifyItems: 'stretch', padding: 24 }}>
        <div className="gs-stack-xs"><h1 className="mcp-t-sec">Update your card</h1><p className="gs-muted">{gs.user.email}</p></div>
        <form noValidate onSubmit={save} className="gs-stack-md">
          <GsCardInputs />
          <DS.Button type="submit" block loading={busy}>Save card</DS.Button>
        </form>
        <div className="gs-center"><DS.TextLink onClick={() => gs.go('account')}>Cancel and return</DS.TextLink></div>
      </DS.Card>
    </GsProviderFrame>
  );
};

