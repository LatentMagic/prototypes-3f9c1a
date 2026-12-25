// ============================================================================
// After Pixels — Sign up and sign in. Structure, steps and labels follow Circlists;
// the look is the store's.
//   step 1  Google, black Apple, email (no panel, no divider, none primary)
//   step 2  the email form; adds a browser-history entry so Back = the arrow
//   sign up (first name, last name, email, username, password) -> verify your email -> connect your AI
//   sign up (Google / Apple) -> your username -> connect your AI (no code: the account is new)
//   (from Get the Pass, checkout takes the place of connect: the username always comes first)
//   sign in (email, Google or Apple) -> verify this device on a new device only -> games
//   Forgot password -> email, sent, code, new password -> games
// ============================================================================
import React from 'react';
import { DS, useGs } from './gs-data.jsx';
import { GsMark, GsGlyph, useGsBusy, GsInkSpin, GsFullLoader } from './gs-site.jsx';
import { gsUsernameRules, GsUsernameField, GS_USERNAME_HINT } from './gs-username.jsx';

export const GS_EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const GsAuthFrame = ({ title, subtitle, onBack, children, foot }) => (
  <div className="gs-auth">
    <div className="gs-auth-bar">
      {onBack
        ? <button type="button" className="gs-iconbtn" aria-label="Back" onClick={onBack}><DS.Icon name="back" /></button>
        : <span className="gs-iconbtn-space" />}
      <span className="gs-iconbtn-space" />
    </div>
    <main className="gs-auth-col">
      <div className="gs-auth-head">
        <h1 className="gs-auth-h1"><GsMark size={28} /><span>{title}</span></h1>
        {subtitle && <p className="gs-muted">{subtitle}</p>}
      </div>
      {children}
      {/* Every auth screen carries Terms, Privacy and Refunds (MCPG-PRIV-004); sign-up and sign-in pass their own line. */}
      <div className="gs-auth-foot">{foot || <GsConsent lead="Your use of After Pixels is covered by our" />}</div>
    </main>
  </div>
);

const GsConsent = ({ lead }) => {
  const gs = useGs();
  const l = (doc, t) => <a href="#" onClick={(e) => { e.preventDefault(); gs.go('legal', { doc }); }}>{t}</a>;
  return <p className="gs-small">{lead} {l('terms', 'Terms')}, {l('privacy', 'Privacy')} and {l('refunds', 'Refund Policy')}.</p>;
};

// A line with a red x and ink text: provider failure, expired code.
export const GsXLine = ({ children, center }) => (
  <p className={'gs-xline' + (center ? ' is-center' : '')} role="alert"><GsGlyph name="x" size={18} style={{ color: 'var(--error)' }} /><span>{children}</span></p>
);

const GsProviders = ({ onProvider, onEmail, failed }) => (
  <div className="gs-stack-sm">
    <DS.Button variant="secondary" block onClick={() => onProvider('Google')}><GsGlyph name="google" />Continue with Google</DS.Button>
    <DS.Button id="gs-apple-btn" variant="secondary" block className="gs-btn-apple" onClick={() => onProvider('Apple')}><GsGlyph name="apple" />Continue with Apple</DS.Button>
    <DS.Button variant="secondary" block className="gs-btn-email" onClick={onEmail}><GsGlyph name="mail" />Continue with email</DS.Button>
    {failed && <GsXLine center>Couldn’t continue with {failed}. Try again.</GsXLine>}
  </div>
);

// Errors appear after the first submit, then update live. A rule is
// [field, ok(value, form), message]. Returns { field: message }.
const gsCheck = (rules, f) => {
  const out = {};
  rules.forEach(([k, ok, msg]) => { if (!out[k] && !ok(f[k] || '', f)) out[k] = msg; });
  return out;
};
export const useGsForm = (initial, rules, onValid, opts) => {
  const [f, setF] = React.useState(initial);
  const [tried, setTried] = React.useState(!!(opts && opts.tried));
  const refs = React.useRef({});
  const [busy, run] = useGsBusy();
  const errs = tried ? gsCheck(rules, f) : {};
  const bind = (k) => ({
    value: f[k], error: errs[k], inputRef: (el) => { refs.current[k] = el; },
    onChange: (e) => setF((s) => ({ ...s, [k]: e.target.value })),
  });
  const submit = (e) => {
    e && e.preventDefault();
    if (busy) return;
    setTried(true);
    const er = gsCheck(rules, f);
    const bad = rules.map((r) => r[0]).find((k) => er[k]);
    if (bad) { setTimeout(() => refs.current[bad] && refs.current[bad].focus(), 0); return; }
    // `instant`: the valid submit only opens a surface; nothing is saved yet.
    if (opts && opts.instant) onValid(f); else run(() => onValid(f));
  };
  const clear = () => { setF(initial); setTried(false); };
  const set = (k, v) => setF((s) => ({ ...s, [k]: v }));
  const focus = (k) => setTimeout(() => refs.current[k] && refs.current[k].focus(), 0);
  return { f, bind, submit, busy, reset: () => setTried(false), clear, set, focus };
};

// Step 2 pushes a history entry; the browser's Back returns to step 1. A page returned to by Back opens on the step it was left on.
const useGsStep = () => {
  const [step, setStepState] = React.useState(() => (window.history.state && window.history.state.gsStep) || 1);
  React.useEffect(() => {
    const onPop = (e) => setStepState((e.state && e.state.gsStep) || 1);
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);
  const toEmail = () => {
    try { window.history.pushState({ ...(window.history.state || {}), gsStep: 2 }, ''); } catch (e) {}
    setStepState(2);
  };
  const back = () => {
    if (window.history.state && window.history.state.gsStep === 2) window.history.back();
    else setStepState(1);
  };
  return [step, toEmail, back];
};

// The provider sheet: fails (review), cancelled (silent), or completes.
const gsProviderTrip = (gs, provider, setFailed, onOk) => {
  setFailed(null);
  if (gs.review.providerFail) { setFailed(provider); return; }
  if (gs.review.sheet === 'cancelled') return;
  onOk();
};

// ---- Sign up ------------------------------------------------------------------
// A function: the username rules live in gs-username.jsx, which loads after this file.
const gsSignupRules = () => [
  ['first', (v) => v.trim().length > 0, 'Enter your first name.'],
  ['last', (v) => v.trim().length > 0, 'Enter your last name.'],
  ['email', (v) => GS_EMAIL_RE.test(v.trim()), 'Enter a valid email address.'],
  ...gsUsernameRules(null),
  ['pw', (v) => v.length >= 8, 'Use at least 8 characters.'],
];
export const GsSignUp = () => {
  const gs = useGs();
  const next = gs.route.next;
  const [step, toEmail, back] = useGsStep();
  const [failed, setFailed] = React.useState(null);
  // Back from "Verify your email" returns the names, email and username typed (route.draft); the password is typed again.
  const d = gs.route.draft || {};
  const form = useGsForm({ first: d.first || '', last: d.last || '', email: d.email || '', name: d.name || '', pw: '' }, gsSignupRules(), (f) => {
    gs.setUser({ email: f.email.trim() });
    gs.keep({ draft: { first: f.first.trim(), last: f.last.trim(), email: f.email.trim(), name: f.name.trim() } });
    gs.go('verify', { ctx: 'signup', email: f.email.trim(), username: f.name.trim(), first: f.first.trim(), last: f.last.trim(), next });
  });
  const foot = <>
    <GsConsent lead="By creating an account you accept our" />
    {step === 1 && <p>Already have an account? <button type="button" className="gs-inlink" onClick={() => gs.go('signin', next === 'checkout' ? { next: 'subscribe' } : next && next.name === 'join' ? { next } : undefined)}>Sign in</button> or <button type="button" className="gs-inlink" onClick={() => gs.go('home')}>learn more</button></p>}
  </>;
  if (step === 1) return (
    <GsAuthFrame title="Create your account" subtitle="One account for every game you play." foot={foot}>
      <GsProviders failed={failed}
        onProvider={(p) => gsProviderTrip(gs, p, setFailed, () => gs.go('returning', { mode: 'signup', provider: p.toLowerCase(), next }))}
        onEmail={() => { setFailed(null); toEmail(); }} />
    </GsAuthFrame>
  );
  return (
    <GsAuthFrame title="Create your account" onBack={() => { form.reset(); back(); }} foot={foot}>
      <form noValidate onSubmit={form.submit} className="gs-stack-md">
        <DS.TextField label="First name" autoComplete="given-name" autoFocus {...form.bind('first')} />
        <DS.TextField label="Last name" autoComplete="family-name" {...form.bind('last')} />
        <DS.TextField label="Email" type="email" autoComplete="email" placeholder="you@example.com" {...form.bind('email')} />
        <GsUsernameField form={form} hint={GS_USERNAME_HINT} />
        <GsLabelled label="Password" aside="At least 8 characters">
          <DS.TextField type="password" autoComplete="new-password" aria-label="Password" {...form.bind('pw')} />
        </GsLabelled>
        <DS.Button type="submit" block loading={form.busy}>Create account</DS.Button>
      </form>
    </GsAuthFrame>
  );
};
// A field label with a small muted note right-aligned beside it.
export const GsLabelled = ({ label, aside, children }) => (
  <div className="gs-stack-sm">
    <div className="gs-label-row"><span className="gs-field-label" aria-hidden="true">{label}</span><span className="gs-small">{aside}</span></div>
    {children}
  </div>
);

// ---- The one-time code: sign-up ("Verify your email") and device ("Verify this device")
// Demo: 000000 is expired; 111111 or fewer than six digits is wrong; any other six digits pass.
const GsCodeField = ({ value, onChange, error, inputRef }) => (
  <DS.TextField aria-label="6-digit code" inputMode="numeric" maxLength={6} placeholder="000000" autoComplete="one-time-code" autoFocus
    className="gs-code" value={value} error={error} inputRef={inputRef}
    onChange={(e) => onChange(e.target.value.replace(/[^0-9]/g, '').slice(0, 6))} />
);
export const GsVerify = () => {
  const gs = useGs();
  const { ctx, provider } = gs.route; // ctx: signup | device
  const device = ctx !== 'signup';
  const email = gs.route.email || gs.user.email;
  const preset = gs.route.preset; // staged: 'expired' | 'wrong'
  const [code, setCode] = React.useState(preset === 'expired' ? '000000' : preset === 'wrong' ? '111111' : '');
  const [err, setErr] = React.useState(preset || null); // null | 'wrong' | 'expired'
  const [resent, setResent] = React.useState(false);
  const ref = React.useRef(null);
  const [busy, run] = useGsBusy();
  const [sending, runSend] = useGsBusy();
  React.useEffect(() => { if (!resent) return undefined; const t = setTimeout(() => setResent(false), 2600); return () => clearTimeout(t); }, [resent]);
  const refocus = () => setTimeout(() => ref.current && ref.current.focus(), 0);
  const submit = (e) => {
    e.preventDefault();
    if (busy) return;
    if (code.length < 6) { setErr('wrong'); refocus(); return; }
    run(() => {
      if (code === '000000') setErr('expired');
      else if (code === '111111') setErr('wrong');
      else {
        setErr(null);
        if (ctx === 'device') gs.signedIn(provider || 'email', gs.route.next);
        else gs.accountMade(gs.route.username, 'email', gs.route.next, { first: gs.route.first, last: gs.route.last });
        return;
      }
      refocus();
    });
  };
  const resend = () => runSend(() => { setResent(true); setErr(null); setCode(''); refocus(); });
  return (
    <GsAuthFrame title={device ? 'Verify this device' : 'Verify your email'}
      subtitle={<>Enter the 6-digit code sent to <b>{email}</b>.</>}
      onBack={() => (ctx === 'device' ? gs.go('signin', gs.route.next ? { next: gs.route.next } : undefined)
        : gs.route.prev && gs.route.prev.name === 'signup' ? gs.back() : gs.go('signup', { next: gs.route.next }))}>
      <form noValidate onSubmit={submit} className="gs-stack-md">
        <GsCodeField value={code} error={err === 'wrong' ? 'That code’s not right. Check and re-enter.' : null}
          inputRef={(el) => { ref.current = el; }} onChange={(v) => { setCode(v); setErr(null); }} />
        {err === 'expired' && <GsXLine>That code’s expired. Request a fresh one.</GsXLine>}
        <DS.Button type="submit" block loading={busy}>Verify</DS.Button>
        <div className="gs-center gs-link-slot">
          {resent
            ? <span className="gs-ico-row" role="status"><DS.Icon name="check" />A fresh code is on its way.</span>
            : <DS.TextLink onClick={resend} aria-busy={sending || undefined}>{sending && <GsInkSpin />}Resend code</DS.TextLink>}
        </div>
      </form>
    </GsAuthFrame>
  );
};

// ---- Return from a provider: the spinner alone, "Completing sign-in" as its name.
// A new account by Google or Apple goes straight to Your username; a returning player on a new device gets Verify this device.
export const GsReturning = () => {
  const gs = useGs();
  const { mode, next, provider } = gs.route;
  return <GsFullLoader label="Completing sign-in" ms={1500}
    onDone={() => (mode === 'signup' ? gs.go('username', { next, provider })
      : gs.review.device === 'new' ? gs.go('verify', { ctx: 'device', provider, next })
      : gs.signedIn(provider, next))} />;
};

// ---- Sign in --------------------------------------------------------------------
const GS_SIGNIN_RULES = [
  ['email', (v) => GS_EMAIL_RE.test(v.trim()), 'Enter a valid email address.'],
  ['pw', (v) => v.length > 0, 'Enter your password.'],
];
export const GsSignIn = () => {
  const gs = useGs();
  const [step, toEmail, back] = useGsStep();
  const [failed, setFailed] = React.useState(null);
  const next = gs.route.next; // 'pass' when sign-in started from the Pass page's sign-up route
  const form = useGsForm({ email: '', pw: '' }, GS_SIGNIN_RULES, (f) => (gs.review.device === 'new' ? gs.go('verify', { ctx: 'device', email: f.email.trim(), next }) : gs.signedIn('email', next)));
  // Apple with no account makes one, as Google does: the sign-up route from the provider's return.
  const onProvider = (p) => gsProviderTrip(gs, p, setFailed, () => gs.go('returning', { mode: 'signin', provider: p.toLowerCase(), next }));
  const consent = <GsConsent lead="Your use of After Pixels is covered by our" />;
  const subtitle = 'Pick up where you left off.';
  if (step === 1) return (
    <GsAuthFrame title="Sign in" subtitle={subtitle} foot={<>
      {consent}
      <p>New here? <button type="button" className="gs-inlink" onClick={() => gs.go('signup', next === 'subscribe' ? { next: 'checkout' } : next && next.name === 'join' ? { next } : undefined)}>Create an account</button> or <button type="button" className="gs-inlink" onClick={() => gs.go('home')}>learn more</button></p>
    </>}>
      <GsProviders failed={failed} onProvider={onProvider} onEmail={() => { setFailed(null); toEmail(); }} />
    </GsAuthFrame>
  );
  return (
    <GsAuthFrame title="Sign in" onBack={() => { form.reset(); back(); }} foot={consent}>
      <form noValidate onSubmit={form.submit} className="gs-stack-md">
        <DS.TextField label="Email" type="email" autoComplete="email" placeholder="you@example.com" autoFocus {...form.bind('email')} />
        <div className="gs-stack-xs">
          <DS.TextField label="Password" type="password" autoComplete="current-password" placeholder="••••••••" {...form.bind('pw')} />
          <div className="gs-act gs-act-end"><DS.TextLink onClick={() => gs.go('recover')}>Forgot password?</DS.TextLink></div>
        </div>
        <DS.Button type="submit" block loading={form.busy}>Sign in</DS.Button>
      </form>
    </GsAuthFrame>
  );
};

// ---- Password recovery: email, sent, code, new password --------------------------
const GS_NEWPW_RULES = [
  ['pw', (v) => v.length >= 8, 'Use at least 8 characters.'],
  ['pw2', (v, f) => v === f.pw, 'Passwords don’t match. Re-enter to confirm.'],
];
export const GsRecover = () => {
  const gs = useGs();
  const [step, setStep] = React.useState(gs.route.step || 'email'); // route.step: staged
  const [email, setEmail] = React.useState(gs.route.email || '');
  const [code, setCode] = React.useState('');
  const [codeErr, setCodeErr] = React.useState(false);
  const codeRef = React.useRef(null);
  const [codeBusy, runCode] = useGsBusy();
  // Resend code: the control and confirmation line the other code screens use (GsVerify).
  const [resent, setResent] = React.useState(false);
  const [sending, runSend] = useGsBusy();
  React.useEffect(() => { if (!resent) return undefined; const t = setTimeout(() => setResent(false), 2600); return () => clearTimeout(t); }, [resent]);
  const resend = () => runSend(() => { setResent(true); setCodeErr(false); setCode(''); setTimeout(() => codeRef.current && codeRef.current.focus(), 0); });
  const emailForm = useGsForm({ email: '' }, [['email', (v) => GS_EMAIL_RE.test(v.trim()), 'Enter a valid email address.']], (f) => { setEmail(f.email.trim()); setStep('sent'); });
  const pwForm = useGsForm({ pw: '', pw2: '' }, GS_NEWPW_RULES, () => gs.signedIn('email'));
  if (step === 'email') return (
    <GsAuthFrame title="Reset your password" subtitle="Enter your email and we’ll send a code." onBack={() => gs.go('signin')}>
      <form noValidate className="gs-stack-md" onSubmit={emailForm.submit}>
        <DS.TextField label="Email" type="email" placeholder="you@example.com" autoFocus {...emailForm.bind('email')} />
        <DS.Button type="submit" block loading={emailForm.busy}>Send code</DS.Button>
      </form>
    </GsAuthFrame>
  );
  if (step === 'sent') return (
    <GsAuthFrame title="Check your email" subtitle="If an account exists for that email, a code is on its way." onBack={() => setStep('email')}>
      <DS.Button block onClick={() => setStep('code')}>Enter code</DS.Button>
      <div className="gs-center"><DS.TextLink onClick={() => setStep('email')}>Use a different email</DS.TextLink></div>
    </GsAuthFrame>
  );
  if (step === 'code') return (
    <GsAuthFrame title="Enter your code" subtitle={<>Enter the 6-digit code sent to <b>{email}</b>.</>} onBack={() => setStep('sent')}>
      <form noValidate className="gs-stack-md" onSubmit={(e) => {
        e.preventDefault();
        if (codeBusy) return;
        const wrong = () => { setCodeErr(true); setTimeout(() => codeRef.current && codeRef.current.focus(), 0); };
        if (code.length < 6) { wrong(); return; }
        runCode(() => (code === '111111' ? wrong() : setStep('new')));
      }}>
        <GsCodeField value={code} error={codeErr ? 'That code’s not right. Check and re-enter.' : null}
          inputRef={(el) => { codeRef.current = el; }} onChange={(v) => { setCode(v); setCodeErr(false); }} />
        <DS.Button type="submit" block loading={codeBusy}>Verify</DS.Button>
        <div className="gs-center gs-link-slot">
          {resent
            ? <span className="gs-ico-row" role="status"><DS.Icon name="check" />A fresh code is on its way.</span>
            : <DS.TextLink onClick={resend} aria-busy={sending || undefined}>{sending && <GsInkSpin />}Resend code</DS.TextLink>}
        </div>
      </form>
    </GsAuthFrame>
  );
  return (
    <GsAuthFrame title="Set a new password" subtitle="Choose a password you haven’t used here before.">
      <form noValidate className="gs-stack-md" onSubmit={pwForm.submit}>
        <DS.TextField label="New password" type="password" autoComplete="new-password" placeholder="At least 8 characters" autoFocus {...pwForm.bind('pw')} />
        <DS.TextField label="Confirm new password" type="password" autoComplete="new-password" placeholder="Re-enter password" {...pwForm.bind('pw2')} />
        <DS.Button type="submit" block loading={pwForm.busy}>Update password</DS.Button>
      </form>
    </GsAuthFrame>
  );
};

