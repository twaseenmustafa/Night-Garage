// Night Garage v5: order state, menu, media, and one rAF loop for every scroll scene. Lenis for smooth wheel scroll (optional).
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement, rm = root.classList.contains('rm');
  const COLORS = { blue: ['Blue', '#3fb8ff', 0], red: ['Red', '#ff2a3c', 150], green: ['Green', '#22e07a', -60], yellow: ['Yellow', '#ffc21a', -165], multi: ['Multi', '#3fb8ff', 0] };
  const CYCLE = ['red', 'yellow', 'green', 'blue'];

  // ---- split text for motion (screen readers get the plain heading via aria-label)
  const split = (el, cls, unit) => {
    const t = el.textContent; el.setAttribute('aria-label', t);
    const parts = unit === 'w' ? t.split(' ') : [...t];
    el.innerHTML = parts.map((p, i) => p === ' ' ? ' ' : `<span class="${cls}" aria-hidden="true" style="--i:${i}">${p}</span>`).join(unit === 'w' ? ' ' : '');
  };
  $$('[data-bw]').forEach(h => split(h, 'bw', 'w'));
  $$('[data-ch]').forEach(h => split(h, 'ch', 'c'));

  // ---- order state: the colour mix (pairs per colour, as at checkout step 1) and the colour on show. Carried to checkout as
  // m=blue1.red2 (colour counts only, never personal data) with utm/fbclid kept. Older ?c=&p= links still work.
  const q = new URLSearchParams(location.search), legacy = COLORS[q.get('c')] && { [q.get('c')]: Math.min(3, Math.max(1, +q.get('p') || 1)) };
  const S = { q: NG.dec(q.get('m')) };
  if (!Object.keys(S.q).length) S.q = NG.clean(legacy || { blue: 1 });
  S.c = Object.keys(S.q)[0];
  let multiT, mi = 0, shown = 'blue', fx = 3;
  const fig = $('#colFig');
  // 02 the turntable: 24 rendered angles per colour in one sheet (6 x 4), lit and unlit. True to the motion switch:
  // it comes into view standing still and unlit, starts to turn, and lights up as it gets going. Drag to turn it yourself.
  const spin = (() => {
    const el = $('#spin'); if (!el) return () => {};
    const [a, b, off] = $$('i', el), url = k => `media/spin/${k}.webp`;
    let f = 0, v = 0, cur = 'blue', front = a, vis = false, seen = false, drag = null, idle = 0, T = 0, lt = 0;
    const pos = () => { const i = ((Math.round(f) % 24) + 24) % 24, bp = `${(i % 6) * 20}% ${Math.floor(i / 6) * 100 / 3}%`; front.style.backgroundPosition = off.style.backgroundPosition = bp; };
    const load = k => { const im = new Image(); im.onload = () => { if (k !== cur) return; const back = front === a ? b : a;
        back.style.backgroundImage = `url(${im.src})`; front = back; pos(); a.classList.toggle('on', front === a); b.classList.toggle('on', front === b); };
      im.src = url(k); off.style.backgroundImage = `url(${url(k + '_off')})`; };
    const set = k => { if (k === cur && front.style.backgroundImage || !COLORS[k]) return; cur = k; if (seen) load(k); };
    const lit = on => el.classList.toggle('lit', on);
    const loop = t => {
      if (!vis) return T = 0;
      const dt = Math.min(.05, (t - (lt || t)) / 1000); lt = t;
      if (!drag && t > idle) { v = Math.min(5.4, v + dt * 3.6); f += v * dt; pos(); }   // spins up to ~1 turn per 4.4 s
      if (v > 2.6 || drag) lit(true);
      T = requestAnimationFrame(loop);
    };
    new IntersectionObserver(es => {
      vis = es[0].isIntersecting;
      if (vis && !seen) { seen = true; load(cur); ['blue', 'red', 'green', 'yellow'].forEach(k => k !== cur && (new Image().src = url(k))); }
      if (vis) { if (rm) lit(true); else if (!T) { lt = 0; idle = performance.now() + 700; T = requestAnimationFrame(loop); } }
      else if (!rm) { v = 0; lit(false); }   // next time it comes into view it switches on again
    }, { rootMargin: '0px 0px -15% 0px' }).observe(el);
    el.addEventListener('pointerdown', e => { drag = { x: e.clientX, f }; el.setPointerCapture(e.pointerId); });
    el.addEventListener('pointermove', e => { if (!drag) return; f = drag.f - (e.clientX - drag.x) / (el.clientWidth / 24) * .8; pos(); el.classList.add('used'); lit(true); });
    const up = () => { drag = null; v = 5.4; idle = performance.now() + 1800; };
    el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
    return set;
  })();
  const show = key => {          // colour wipe on the big render + LED accent everywhere
    root.style.setProperty('--led', COLORS[key][1]); root.style.setProperty('--hue', COLORS[key][2] + 'deg');
    spin(key);
    if (key === shown) return;
    $$('img', fig).forEach(im => im.classList.toggle('was', false)); fig.dataset.fx = fx = (fx + 1) % 4; fig.offsetWidth;   // flush so the new shape starts from its own "closed" state
    $$('img', fig).forEach(im => { im.classList.toggle('was', im.dataset.k === shown); im.classList.toggle('on', im.dataset.k === key); });
    shown = key;
  };
  const qrows = $('#qrows'); qrows.innerHTML = NG.rowsHTML();
  function sync() {
    const t = NG.totals(S.q), ks = Object.keys(t.items), u = new URL(location);
    ['c', 'p'].forEach(k => u.searchParams.delete(k)); u.searchParams.set('m', NG.enc(t.items)); u.hash = '';
    const href = 'checkout.html' + u.search, price = NG.money(t.sub);
    $$('[data-order]').forEach(a => a.href = href);
    $$('[data-cta]').forEach(e => e.textContent = `Order now · ${price}`);
    $('#obTxt').textContent = `${ks.length > 1 ? ks.length + ' colours' : COLORS[ks[0]][0]} · ${NG.pairs(t.n)} · ${price}`;
    $('#obSw').className = 'sw' + (ks.length === 1 && ks[0] === 'multi' ? ' multi' : '');
    $('#colCap').textContent = COLORS[S.c][0] + ' · shown lit';
    $$('.cols button').forEach(b => b.setAttribute('aria-pressed', b.dataset.c === S.c));
    $$('.qrow', qrows).forEach(r => { const n = t.items[r.dataset.k] || 0; r.classList.toggle('on', n > 0); $('output', r).textContent = n;
      $('[data-d="-1"]', r).disabled = !n || t.n === 1; $('[data-d="1"]', r).disabled = n >= NG.MAX; });   // never below one pair, so every button has a price
    $('#tN').textContent = `${NG.pairs(t.n)} · ${t.n * 2} lights`; $('#tSub').textContent = price;
    $('#tSave').textContent = t.save ? 'You save ' + NG.money(t.save) : 'Add a second pair, save ৳49';
    $('#tSave').classList.toggle('hint', !t.save);
    $$('.ladder button').forEach(l => l.setAttribute('aria-pressed', +l.dataset.n === t.n));
    clearInterval(multiT);
    if (S.c === 'multi') { show(CYCLE[mi]); if (!rm) multiT = setInterval(() => show(CYCLE[mi = (mi + 1) % 4]), 1400); }
    else show(S.c);
    history.replaceState(null, '', u.pathname + u.search + location.hash);
  }
  // the colour chips move a one-colour order to the tapped colour; a mixed order is kept and the chip only shows that colour
  $$('.cols button').forEach(b => b.addEventListener('click', () => { const ks = Object.keys(S.q); S.c = b.dataset.c;
    if (ks.length === 1) S.q = { [S.c]: S.q[ks[0]] }; sync(); }));
  qrows.addEventListener('click', e => {
    const b = e.target.closest('button[data-d]'); if (!b || b.disabled) return;
    const k = b.closest('.qrow').dataset.k, d = +b.dataset.d;
    S.q = NG.clean({ ...S.q, [k]: (S.q[k] || 0) + d });
    if (d > 0) S.c = k; else if (!S.q[S.c]) S.c = Object.keys(S.q)[0];   // the accent follows the colour you last added
    sync();
  });
  // the price ladder sets the total: pairs are added to (or taken from) the colour on show first
  $$('.ladder button').forEach(l => l.addEventListener('click', () => {
    let d = +l.dataset.n - NG.totals(S.q).n; const q2 = { ...S.q };
    for (const k of [S.c, ...NG.KEYS]) { if (!d) break; const v = q2[k] || 0, c = d > 0 ? d : -Math.min(v, -d); q2[k] = v + c; d -= c; }
    S.q = NG.clean(q2); if (!S.q[S.c]) S.c = Object.keys(S.q)[0]; sync();
  }));
  sync();

  // ---- questions. Desktop: a chat; the tapped question goes out as a bubble (and leaves the list), the answer pops in after a short
  // "typing", and the thread scrolls inside itself so the page never grows. Phones: the same buttons as one list; the tapped one shrinks
  // to its words and its answer opens right under it, one at a time (each answer is copied under its button once, here).
  const thread = $('#thread'), ans = $('#ans').content.children, qs = $('#qs'), qb = $$('button', qs);
  console.assert(qb.length === ans.length && qb.every(b => ans[b.dataset.a]), 'every question needs an answer');
  qb.forEach((b, i) => { const a = document.createElement('div'); a.className = 'qa-a'; a.id = 'qa' + i;
    a.innerHTML = `<div><div class="msg in">${ans[b.dataset.a].outerHTML}</div></div>`; b.after(a); b.setAttribute('aria-controls', a.id); });
  const qaMode = () => qb.forEach(b => ph.matches ? b.setAttribute('aria-expanded', b.classList.contains('open')) : b.removeAttribute('aria-expanded'));
  let typing = false;
  const toEnd = () => thread.scrollTo({ top: thread.scrollHeight, behavior: rm ? 'auto' : 'smooth' });
  qs.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (ph.matches) {
      const open = qb.find(x => x.classList.contains('open')), y = b.getBoundingClientRect().top;
      if (open && open !== b && open.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING) open.nextElementSibling.classList.add('snap');   // an answer above shuts at once...
      qb.forEach(x => x.classList.toggle('open', x === b && x !== open)); qaMode();
      by(b.getBoundingClientRect().top - y);                                       // ...and the page makes up for it, so the question stays under your finger
      requestAnimationFrame(() => $$('.qa-a.snap', qs).forEach(a => a.classList.remove('snap')));
      if (b.classList.contains('open')) setTimeout(() => {                         // keep the opened answer clear of the order bar
        const r = b.nextElementSibling.getBoundingClientRect(), over = r.bottom - (innerHeight - (obOn && !obar.classList.contains('hide') ? 96 : 16));
        if (over > 0) by(Math.min(over, b.getBoundingClientRect().top - 90), true);
      }, rm ? 0 : 460);
      return;
    }
    if (typing) return;
    const add = (cls, html) => { const m = document.createElement('div'); m.className = 'msg ' + cls; m.innerHTML = html; thread.append(m); toEnd(); return m; };
    add('out', `<p>${b.textContent}</p>`);
    b.classList.add('asked');
    const left = qb.filter(x => !x.classList.contains('asked'));
    (left.find(x => b.compareDocumentPosition(x) & Node.DOCUMENT_POSITION_FOLLOWING) || left[0])?.focus({ preventScroll: true });
    qs.classList.toggle('done', !left.length);
    const reply = () => { add('in', ans[b.dataset.a].outerHTML); typing = false; };
    if (rm) return reply();
    typing = true; const t = add('in typing', '<i></i><i></i><i></i>'); t.setAttribute('aria-label', 'Typing');
    setTimeout(() => { t.remove(); reply(); }, 650);
  });

  // ---- smooth scroll (desktop wheel); native on touch
  let lenis = null;
  if (!rm && window.Lenis) { lenis = new Lenis({ lerp: .075, wheelMultiplier: .9 });   /* softer glide */ const raf = t => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf); }
  const go = sel => { const el = $(sel === '#hero' ? '#duo' : sel);   // the hero sits inside the sticky stage, whose own top is the page top
  if (!el) return; lenis ? lenis.scrollTo(el, { offset: 0, duration: 1.4 }) : el.scrollIntoView({ behavior: rm ? 'auto' : 'smooth' }); };

  const by = (dy, smooth) => lenis ? lenis.scrollTo(scrollY + dy, { immediate: !smooth, duration: .6 }) : scrollBy({ top: dy, behavior: smooth && !rm ? 'smooth' : 'auto' });

  // ---- menu
  const mb = $('.menu-btn'), menu = $('#menu');
  const setMenu = open => {
    root.classList.toggle('menu-open', open); mb.setAttribute('aria-expanded', open);
    $('.sr', mb).textContent = open ? 'Close menu' : 'Open menu';
    open ? lenis?.stop() : lenis?.start();
    ['main', 'footer', '#obar'].forEach(sel => $(sel).inert = open);   // keep Tab inside the open menu
    if (open) $('a', menu).focus();
  };
  mb.addEventListener('click', () => setMenu(!root.classList.contains('menu-open')));
  addEventListener('keydown', e => { if (e.key === 'Escape' && root.classList.contains('menu-open')) { setMenu(false); mb.focus(); } });
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); setMenu(false); go(a.getAttribute('href')); }));

  // ---- sticky order bar: shows once section 2 has opened over the hero (its button fades out with the hero copy); set in frame()
  const obar = $('#obar'); let obOn = null;
  const setObar = on => { if (on === obOn) return; obOn = on; obar.classList.toggle('show', on); obar.setAttribute('aria-hidden', !on); $('a', obar).tabIndex = on ? 0 : -1; };
  // hide it while a big order button is already on screen (packs, end card)
  const seen = new Set();
  const bio = new IntersectionObserver(es => { es.forEach(e => e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)); obar.classList.toggle('hide', seen.size > 0); });
  $$('#colour .cols, #colour .btn-lg, #faq .qs, #buy, #end .e-scene').forEach(b => bio.observe(b));   // colour has its own chips + button, the questions list is tapped all over (round 10), the footer scene keeps the bar away as soon as it enters

  // ---- hero film: posters only on Save-Data / slow networks / reduced motion
  const cn = navigator.connection, lite = cn && (cn.saveData || /2g|3g/.test(cn.effectiveType || ''));
  const hv = $('#heroVid'), poster = $('.hero .poster'), mob = matchMedia('(max-width:899px)').matches;
  if (mob) poster.src = hv.dataset.pm;
  if (!lite && !rm) {
    hv.src = mob ? hv.dataset.m : hv.dataset.d; hv.preload = 'auto';
    hv.addEventListener('playing', () => { poster.style.transition = 'opacity .6s'; poster.style.opacity = 0; }, { once: true });
    hv.play().catch(() => {});
    new IntersectionObserver(([e]) => e.isIntersecting ? hv.play().catch(() => {}) : hv.pause()).observe(hv);
  }

  // ---- reveal on scroll
  const rio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); rio.unobserve(e.target); } }), { threshold: .15 });
  $$('[data-rv]').forEach(el => rio.observe(el));

  // ---- before/after: range drives --x; one gentle sweep the first time it is seen
  const cmp = $('#cmp');
  if (cmp) {
    const rg = $('input', cmp), set = v => cmp.style.setProperty('--x', Math.min(92, Math.max(8, v)) + '%');   // knob never half off the edge; the range keeps 0-100 so the line stays under the finger
    rg.addEventListener('input', () => { cmp.dataset.touched = 1; set(rg.value); });
    if (!rm) new IntersectionObserver(([e], o) => {
      if (!e.isIntersecting) return; o.disconnect();
      const t0 = performance.now(), go = t => { if (cmp.dataset.touched) return; const k = Math.min(1, (t - t0) / 1600), v = 50 + 30 * Math.sin(k * Math.PI * 2) * (1 - k); set(v); rg.value = v; if (k < 1) requestAnimationFrame(go); };
      requestAnimationFrame(go);
    }, { threshold: .5 }).observe(cmp);
  }

  // ---- chapters (reference): the card sticks while the text scrolls past. Each item, as it rises, opens its image from the middle of
  // the card and crossfades the blurred background (--r, scrubbed so it runs backwards too); its title lights up once it has arrived.
  const chap = $('#fits'), imgs = $$('.card > img', chap), items = $$('.item', chap), bgs = $$('.bg', chap), ph = matchMedia('(max-width:899px)');
  qaMode(); ph.addEventListener('change', qaMode);
  const clamp = v => Math.min(1, Math.max(0, v));
  const scrubChap = () => {
    const V = innerHeight;
    items.forEach((it, k) => {
      const top = it.getBoundingClientRect().top;
      it.classList.toggle('on', top < V * (ph.matches ? .76 : .62));
      if (!k) return;
      const r = rm ? +(top < V * .7) : (ph.matches ? clamp((V * .82 - top) / (V * .28)) : clamp((V * .8 - top) / (V * .45)));
      imgs[k - 1].style.setProperty('--r', r); imgs[k - 1].style.visibility = r > 0 ? '' : 'hidden'; bgs[k].style.setProperty('--r', r);
    });
  };

  // ---- one loop for every scene
  const hero = $('#hero'), duo = $('#duo'), meet = $('#meet'), rise = $('#rise'), end = $('#end'), endSc = $('#end .e-scene'), prog = $('.prog');
  const pin = el => { const r = el.getBoundingClientRect(), d = r.height - innerHeight; return d > 0 ? Math.min(1, Math.max(0, -r.top / d)) : 0; };
  const ease = t => t * t * (3 - 2 * t);
  let ticking = false;
  function frame() {
    ticking = false;
    const max = root.scrollHeight - innerHeight;
    prog.style.setProperty('--p', max > 0 ? scrollY / max : 0);
    $('#top').classList.toggle('solid', scrollY > innerHeight * .7);
    const dp = pin(duo);
    // phones: as soon as the hero button fades; desktop: section 2 has its own button bottom right, so wait until it scrolls on
    setObar(ph.matches ? dp > .3 : duo.getBoundingClientRect().bottom < innerHeight * .6);
    scrubChap();
    if (rm) return;
    { const q = meet.getBoundingClientRect().top / innerHeight;   // 1 = section 2's top at the bottom of the screen, 0 = it covers the hero
      if (q > -1.2) {
        const p = ease(clamp(1 - q));
        hero.style.setProperty('--p', p.toFixed(4)); hero.style.setProperty('--pc', clamp((1 - q) / .45).toFixed(4));
        meet.style.setProperty('--q', Math.max(-.8, Math.min(1, q)).toFixed(4));
        if (hv.src) q <= 0 ? hv.pause() : hv.paused && hv.play().catch(() => {});   // section 2 covers the film
      } }
    rise.style.setProperty('--p', pin(rise));
    { const t = endSc.getBoundingClientRect().top; if (t < innerHeight * 1.1) end.style.setProperty('--e', ease(clamp(t / innerHeight)).toFixed(4)); }   // camera sinks to the floor
  }
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);
  frame();
})();
