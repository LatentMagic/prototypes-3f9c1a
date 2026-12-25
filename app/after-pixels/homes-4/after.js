// Prototype only: a line under each concept's footer, so a reader on a phone can get back to the six.
(() => {
  const n = +(location.pathname.match(/homes-4\/([1-6])\//) || location.pathname.match(/\/([1-6])\/(?:say\/)?[^/]*$/) || [])[1];
  if (!n) return;
  const up = document.currentScript.src.replace(/after\.js.*$/, '');
  const names = ['The board', 'The shop', 'Every game is a front door', 'Things you could say', 'One play, followed', 'Yesterday, today, next'];
  const p = document.createElement('p');
  p.style.cssText = 'margin:0;padding:16px 16px 96px;border-top:1px solid #37332e;color:#aba79e;font:15px/1.6 system-ui,sans-serif;text-align:center';
  const next = n % 6 + 1;
  const a = (href, text) => { const l = document.createElement('a'); l.href = up + href; l.textContent = text; l.style.cssText = 'color:#f0eee8;display:inline-block;padding:10px 8px'; return l; };
  p.append(`Prototype. ${n}. ${names[n - 1]} `, a('index.html', 'All six'), a(`${next}/index.html`, `Next: ${next}. ${names[next - 1]}`));
  document.body.append(p);
})();
