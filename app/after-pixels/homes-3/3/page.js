/* The words become the picture. Scrolling turns each word into one piece of the
   cover, and the pieces close into it. */
(() => {
  const still = matchMedia('(prefers-reduced-motion: reduce), (forced-colors: active)');
  const root = document.documentElement;
  const scroll = document.querySelector('.scroll'), pin = document.querySelector('.pin');
  const play = document.querySelector('.play'), stage = document.querySelector('.stage');
  const words = document.querySelector('.words'), caption = document.querySelector('.caption');
  const canvas = stage.querySelector('canvas'), ctx = canvas.getContext('2d');
  const plain = () => root.classList.remove('soon');
  if (still.matches || !ctx) return plain();

  const GAP = 4;
  const clamp = v => v < 0 ? 0 : v > 1 ? 1 : v;
  const ramp = (a, b, v) => { v = clamp((v - a) / (b - a)); return v * v * (3 - 2 * v); };
  const mix = (a, b, v) => a + (b - a) * v;
  let pieces = [], pic, S, textH, font, p = 0, raf = 0, travel = 1, stick = 0;

  const art = new Image();
  art.src = 'roost.svg';
  Promise.all([art.decode(), document.fonts.ready]).then(start, plain);

  function start() {
    root.classList.add('live');
    build();
    addEventListener('scroll', wake, { passive: true });
    let width = innerWidth, height = innerHeight;
    // a phone's toolbar sliding away changes the height a little: that must not redraw the page
    addEventListener('resize', () => {
      if (innerWidth === width && Math.abs(innerHeight - height) < 120) return;
      width = innerWidth; height = innerHeight; build();
    });
    document.fonts.addEventListener('loadingdone', build);
    still.addEventListener('change', () => location.reload());
  }

  /* the cover is as big as the column, or as the screen has room for */
  function fit() {
    const wide = matchMedia('(min-width:900px), (min-width:640px) and (max-height:520px)').matches;
    play.style.removeProperty('--cover');
    stage.style.height = '0px';
    pin.style.minHeight = '0px';
    const first = pin.querySelector('.first');
    first.style.flex = 'none';
    // beside the headline only the play column has to fit under the bar
    const rest = wide
      ? pin.querySelector('.bar').offsetHeight + play.offsetHeight + (innerHeight > 520 ? 64 : 24)
      : pin.offsetHeight;
    pin.style.minHeight = first.style.flex = '';
    const column = wide ? Math.min(520, innerWidth * .42) : play.clientWidth;
    S = Math.round(Math.max(200, Math.min(column, innerHeight - rest)));
    if (wide) {
      play.style.setProperty('--cover', Math.max(S, 300) + 'px');
      // the longer caption and words may have wrapped again
      S = Math.min(S, play.clientWidth);
    }
  }

  function build() {
    fit();
    textH = words.offsetHeight;
    const W = stage.clientWidth, H = Math.max(S, textH), left = Math.round((W - S) / 2);
    stage.style.height = H + 'px';
    const dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = W * dpr; canvas.height = H * dpr;
    canvas.style.width = W + 'px'; canvas.style.height = H + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    pic = document.createElement('canvas');
    pic.width = pic.height = Math.round(S * dpr);
    pic.getContext('2d').drawImage(art, 0, 0, pic.width, pic.height);

    const cs = getComputedStyle(words);
    font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
    const box = stage.getBoundingClientRect(), node = words.firstChild, range = document.createRange();
    const found = [...node.data.matchAll(/\S+/g)].map(m => {
      range.setStart(node, m.index); range.setEnd(node, m.index + m[0].length);
      const r = range.getBoundingClientRect();
      return { c: m[0], x: r.left - box.left, y: r.top - box.top, w: r.width, h: r.height };
    });

    // one word, one piece, and one line of the words to one row of the cover: nothing has to cross
    const lines = [];
    found.forEach(f => {
      const line = lines[lines.length - 1];
      if (line && Math.abs(line[0].y - f.y) < f.h / 2) line.push(f);
      else lines.push([f]);
    });
    const h = S / lines.length;
    pieces = lines.flatMap((line, row) => {
      const w = S / line.length;
      return line.map((from, col) => ({
        from, x: left + col * w, y: row * h, w, h,
        sx: col * w / S * pic.width, sy: row * h / S * pic.height, sw: w / S * pic.width, sh: h / S * pic.height,
        delay: row / lines.length * .16
      }));
    });
    pieces.left = left; pieces.W = W; pieces.H = H;

    stick = Math.min(0, innerHeight - pin.offsetHeight);
    pin.style.top = stick + 'px';
    travel = Math.round(innerHeight * .4);
    scroll.style.height = Math.max(pin.offsetHeight, innerHeight) + travel + 'px';
    draw();
  }

  function wake() { if (!raf) raf = requestAnimationFrame(draw); }

  function draw() {
    raf = 0;
    p = clamp((scrollY + stick) / travel);
    stage.classList.toggle('moving', p > 0);
    // the line under the story rides down as the story opens into the cover
    caption.style.transform = `translateY(${(mix(textH, S, ramp(.14, .9, p)) - pieces.H).toFixed(1)}px)`;
    ctx.clearRect(0, 0, pieces.W, pieces.H);
    if (p === 0) return;
    if (p === 1) return void ctx.drawImage(pic, pieces.left, 0, S, S);

    ctx.font = font;
    // the baseline the page itself uses, so the drawn words land exactly on the real ones
    const ascent = ctx.measureText('A').fontBoundingBoxAscent;
    const shut = ramp(.86, 1, p);
    for (const t of pieces) {
      const e = clamp((p - t.delay) / .72), f = t.from;
      // a word is a word, then it is a piece: no half state to read through
      if (e < .07) {
        ctx.fillStyle = '#CFCBC2';
        ctx.fillText(f.c, f.x, f.y + ascent);
      } else {
        const m = ramp(.14, 1, e), gap = GAP * (1 - shut);
        const x = mix(f.x, t.x + gap / 2, m), y = mix(f.y + f.h * .2, t.y + gap / 2, m);
        const w = mix(f.w, t.w - gap + shut * .6, m), h = mix(f.h * .6, t.h - gap + shut * .6, m);
        // the piece stays solid while the picture comes up in it
        ctx.fillStyle = '#5C564F';
        ctx.fillRect(x, y, w, h);
        ctx.globalAlpha = ramp(.3, .7, e);
        ctx.drawImage(pic, t.sx, t.sy, t.sw, t.sh, x, y, w, h);
      }
      ctx.globalAlpha = 1;
    }
  }
})();
