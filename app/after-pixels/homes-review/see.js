// Turns saved notes into pictures: the page as it looked when the note was made, with the marked part boxed.
// node homes-review/see.js <out folder> <notes file> [<snaps file> …]
// The files are the lists of `notes` and `snaps` as db_list saves them (as_file: true): one JSON object per line, with id and data.
// Without a saved copy it opens the page and waits as long as the reader had.
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path'), zlib = require('zlib');
const root = path.join(__dirname, '..'), [, , out, ...lists] = process.argv;
const [notes, copies] = [{}, {}];
for (const l of lists.flatMap((f) => fs.readFileSync(f, 'utf8').split('\n')).filter((l) => l.trim().startsWith('{'))) { const { id, data } = JSON.parse(l); if (data?.concept) notes[id] = data; else if (data?.gz || data?.raw) copies[id] = data; }
for (const id in notes) notes[id].saved = copies[id];
const TYPE = { html: 'text/html', css: 'text/css', js: 'text/javascript', jpg: 'image/jpeg', png: 'image/png', webp: 'image/webp', svg: 'image/svg+xml', mp4: 'video/mp4', woff2: 'font/woff2' };
const server = http.createServer((q, r) => {
  const file = path.join(root, decodeURIComponent(q.url.split('?')[0]));
  if (!file.startsWith(root + path.sep) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { r.writeHead(404); return r.end(); }
  // Films can only be wound to a moment if parts of the file can be asked for.
  const size = fs.statSync(file).size, part = /bytes=(\d+)-(\d*)/.exec(q.headers.range || ''), type = TYPE[file.split('.').pop()] || 'application/octet-stream';
  const from = part ? +part[1] : 0, to = part && part[2] ? Math.min(+part[2], size - 1) : size - 1;
  r.writeHead(part ? 206 : 200, { 'content-type': type, 'accept-ranges': 'bytes', 'content-length': to - from + 1, ...(part && { 'content-range': `bytes ${from}-${to}/${size}` }) });
  fs.createReadStream(file, { start: from, end: to }).pipe(r);
});
(async () => {
  fs.mkdirSync(out, { recursive: true });
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const base = `http://127.0.0.1:${server.address().port}/`, browser = await chromium.launch();
  const one = async ([id, n]) => {
    const page = await browser.newPage({ viewport: { width: n.view.w, height: n.view.h }, deviceScaleFactor: 2 }), url = base + n.page, kept = n.saved;
    const html = kept && (kept.raw || zlib.gunzipSync(Buffer.from(kept.gz, 'base64')).toString());
    if (html) await page.route((u) => u.href === new URL(url).href, (r) => r.fulfill({ contentType: 'application/xhtml+xml', body: html }));
    // Nothing in a saved copy may run or reach another site.
    await page.route((u) => !u.href.startsWith(base) && !/^(data|blob):/.test(u.protocol), (r) => r.abort());
    await page.goto(url, { waitUntil: 'load' });
    await page.evaluate(async () => {
      for (const v of document.querySelectorAll('video')) { v.removeAttribute('autoplay'); if (document.contentType !== 'text/html' && !v.dataset.reviewTime) v.load(); }
      for (const c of document.querySelectorAll('[data-review-canvas]')) { const i = new Image(); i.src = c.dataset.reviewCanvas; await i.decode().catch(() => {}); c.getContext('2d').drawImage(i, 0, 0, c.width, c.height); }
      for (const v of document.querySelectorAll('[data-review-time]')) { v.pause(); if (!v.readyState) await new Promise((r) => { v.addEventListener('loadedmetadata', r, { once: true }); v.preload = 'auto'; v.load(); setTimeout(r, 3000); }); v.currentTime = +v.dataset.reviewTime; await new Promise((r) => { v.addEventListener('seeked', r, { once: true }); setTimeout(r, 2000); }); }
      for (const d of document.querySelectorAll('[data-review-modal]')) { d.close(); d.showModal(); }
    });
    if (!html) await page.waitForTimeout(Math.min(n.after || 1500, 15000));
    await page.evaluate(({ scroll }) => {
      scrollTo({ left: scroll?.x || 0, top: scroll?.y || 0, behavior: 'instant' });
      for (const e of document.querySelectorAll('[data-review-scroll]')) { const [x, y] = e.dataset.reviewScroll.split(','); e.scrollTo({ left: +x, top: +y, behavior: 'instant' }); }
    }, n);
    await page.waitForTimeout(500);
    await page.evaluate((b) => { if (!b) return; const d = document.createElement('div'); d.style.cssText = `position:fixed;z-index:2147483647;pointer-events:none;left:${b.x - 5}px;top:${b.y - 5}px;width:${b.w + 10}px;height:${b.h + 10}px;border:3px solid #1f6bff;outline:2px solid #fff;box-sizing:border-box`; (document.querySelector('dialog:modal') || document.documentElement).append(d); }, n.box);
    const file = path.join(out, `${n.concept}-${n.kind}-${id}.png`);
    await page.screenshot({ path: file }); await page.close();
    console.log(file, '|', n.kind, '|', n.text || '(no words)', '|', n.words || '');
  };
  const list = Object.entries(notes);
  while (list.length) await Promise.all(list.splice(0, 4).map((x) => one(x).catch((e) => console.log(x[0], 'failed:', e.message))));
  await browser.close(); server.close();
})();
