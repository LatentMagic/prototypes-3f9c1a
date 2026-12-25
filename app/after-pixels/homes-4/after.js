// Prototype only. In the review page's frame it loads the marking tool; on its own it adds a line under each
// concept's footer, so a reader on a phone can get back to the list.
(() => {
  const here = document.currentScript.src, up = here.replace(/after\.js.*$/, '');
  if (parent !== window) { const s = document.createElement('script'); s.src = up + '../homes-review/agent.js'; document.head.append(s); return; }
  const a = (href, text) => { const l = document.createElement('a'); l.href = up + href; l.textContent = text; l.style.cssText = 'color:#f0eee8;display:inline-block;padding:10px 8px'; return l; };
  const p = document.createElement('p');
  p.style.cssText = 'margin:0;padding:16px 16px 96px;border-top:1px solid #37332e;color:#aba79e;font:15px/1.6 system-ui,sans-serif;text-align:center';
  if (/\/homes-5\//.test(location.pathname)) { p.append('Prototype. ', a('../homes.html', 'All concepts')); document.body.append(p); return; }
  const m = location.pathname.match(/\/([1-6])(?:-(alt|magic-[123]))?\/(?:say\/)?[^/]*$/);
  if (!m) return;
  const names = ['The board', 'The shop', 'Every game is a front door', 'Things you could say', 'One play, followed', 'Yesterday, today, next'];
  const n = +m[1], kind = m[2];
  if (kind) p.append(`Prototype. ${names[n - 1]}, ${kind === 'alt' ? 'alternate' : 'magic ' + kind.slice(-1)} `, a('alternates.html', 'All alternates'));
  else { const next = n % 6 + 1; p.append(`Prototype. ${n}. ${names[n - 1]} `, a('index.html', 'All six'), a(`${next}/index.html`, `Next: ${next}. ${names[next - 1]}`)); }
  document.body.append(p);
})();
