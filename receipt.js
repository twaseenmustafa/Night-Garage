/* Night Garage: shared cart maths + receipt printer (checkout step 7 and order.html).
   Printer mechanics after dqnamo's receipt-printer study (stage attribute, stepped feed, zigzag paper), rebuilt in plain JS/CSS. */
(() => {
const COLORS = { blue: ['Blue', '#3fb8ff'], red: ['Red', '#ff2a3c'], green: ['Green', '#22e07a'], yellow: ['Yellow', '#ffc21a'], multi: ['Multi', '#3fb8ff'] };
const KEYS = Object.keys(COLORS), MAX = 10;   // MAX pairs per colour
// mixed colours are priced on the total number of pairs, 3s first: 4 → 799+299, 5 → 799+549
const price = n => Math.floor(n / 3) * 799 + [0, 299, 549][n % 3];
console.assert(price(1) === 299 && price(2) === 549 && price(3) === 799 && price(4) === 1098 && price(5) === 1348 && price(6) === 1598 && price(0) === 0, 'price rule');
const money = n => '৳' + n.toLocaleString('en-IN');
const pairs = n => n + (n === 1 ? ' pair' : ' pairs');
const AREA = { 70: 'Inside Chattogram city', 130: 'Outside Chattogram' };

function clean(items) { const o = {}; for (const k of KEYS) { const v = Math.min(MAX, Math.max(0, Math.floor(+(items || {})[k] || 0))); if (v) o[k] = v; } return o; }
function totals(items, del) {
  const it = clean(items), n = Object.values(it).reduce((a, b) => a + b, 0), sub = price(n), d = +del || 0;
  return { items: it, n, sub, save: n * 299 - sub, del: d, total: sub + d };
}
// the colour mix travels from the landing page to checkout as one short code, colour counts only: m=blue1.red2
const enc = items => Object.entries(clean(items)).map(([k, n]) => k + n).join('.');
const dec = code => clean(Object.fromEntries(String(code || '').split('.').map(x => /^([a-z]+)(\d+)$/.exec(x)).filter(Boolean).map(m => [m[1], +m[2]])));
console.assert(enc(dec('blue1.red2')) === 'blue1.red2' && enc({ red: 2, blue: 1 }) === 'blue1.red2' && enc(dec('x9.<b>.green99')) === 'green10', 'mix code');
// one stepper row per colour (checkout step 1 and the landing page's "How many pairs?")
const rowsHTML = () => KEYS.map(k => `<div class="qrow" data-k="${k}" role="group" aria-label="${COLORS[k][0]}">
  ${k === 'multi' ? '<i class="mx" aria-hidden="true"></i>' : `<img src="assets/p_${k}.webp" alt="" width="58" height="58" loading="lazy">`}
  <div class="nm"><b>${COLORS[k][0]}</b>${k === 'multi' ? '<small>Changes colour, one at a time</small>' : ''}</div>
  <div class="stp"><button type="button" data-d="-1" aria-label="One less ${COLORS[k][0]} pair">−</button><output aria-label="${COLORS[k][0]} pairs">0</output><button type="button" data-d="1" aria-label="One more ${COLORS[k][0]} pair">+</button></div></div>`).join('');
const when = t => new Date(t).toLocaleString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });

// one list of lines feeds both the HTML slip and the PNG download.
// Prices: each colour at the 1-pair price, then the bundle saving, so the column adds up to the total.
function lines(o) {
  const t = totals(o.items, o.del), L = [], w = o.who, ed = w ? 1 : 0;
  L.push({ t: 'logo' }, { t: 'txt', v: 'LED valve lights · Chattogram', c: 1, cls: 'r-tag' }, { t: 'rule' });
  if (o.code) L.push({ t: 'meta', k: 'Order', v: o.code });
  L.push({ t: 'meta', k: 'Date', v: when(o.at || Date.now()) }, { t: 'meta', k: 'Payment', v: 'Cash on delivery' }, { t: 'rule' });
  L.push({ t: 'cols', go: ed });
  Object.entries(t.items).forEach(([k, q]) => L.push({ t: 'it', q: String(q), k: COLORS[k][0] + ' light pair', v: money(q * 299) }));
  L.push({ t: 'rule' }, { t: 'kv', k: 'Subtotal · ' + pairs(t.n), v: money(t.n * 299) });
  if (t.save > 0) L.push({ t: 'kv', k: 'Bundle saving', v: '−' + money(t.save) });
  if (t.del) L.push({ t: 'kv', k: 'Delivery', sub: AREA[t.del] || '', v: money(t.del), go: ed && 4 });
  L.push({ t: 'total', k: 'Total', v: money(t.total) }, { t: 'txt', v: 'Pay in cash when it arrives', c: 1, cls: 'r-pay' });
  if (w) L.push({ t: 'rule' }, { t: 'h', v: 'Deliver to', dl: 1 },
    { t: 'grid', cells: [{ k: 'Name', v: w.name, go: 2 }, { k: 'Phone', v: w.phone, go: 3 }] },
    { t: 'blk', k: 'Address', v: w.addr, go: 5 }, { t: 'kv', k: 'Note · ' + (w.note || 'none'), v: '', go: 6 });
  L.push({ t: 'bars' }, { t: 'thx', v: 'Thank you. Ride safe.' }, { t: 'txt', v: '7-day replacement', c: 1, sm: 1, cls: 'r-end' });
  return L;
}

const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const btn = (go, what) => go ? `<button type="button" class="chg" data-go="${go}">Change<span class="sr"> ${esc(what)}</span></button>` : '';
const cell = c => `<div><p class="r-h"><span>${esc(c.k)}</span>${btn(c.go, c.k)}</p><p class="r-v">${esc(c.v)}</p></div>`;
function slipHTML(o) {
  return lines(o).map(l => ({
    logo: () => `<img class="r-logo" src="assets/ng-lockup.png" alt="Night Garage" width="1015" height="129">`,
    txt: () => `<p class="r-txt${l.c ? ' c' : ''}${l.sm ? ' r-sm' : ''}${l.cls ? ' ' + l.cls : ''}">${esc(l.v)}</p>`,
    meta: () => `<p class="r-meta"><span>${esc(l.k)}</span><b>${esc(l.v)}</b></p>`,
    cols: () => `<p class="r-cols"><span>Qty</span><span>Item${btn(l.go, 'your lights')}</span><span>Amount</span></p>`,
    thx: () => `<p class="r-thx">${esc(l.v)}</p>`,
    rule: () => `<hr>`,
    h: () => `<p class="r-h${l.dl ? ' r-dl' : ''}"><span>${esc(l.v)}</span>${btn(l.go, l.v)}</p>`,
    it: () => `<p class="r-it"><span>${esc(l.q)}</span><span>${esc(l.k)}</span><b>${esc(l.v)}</b></p>`,
    kv: () => `<p class="r-kv${l.dim ? ' dim' : ''}"><span>${esc(l.k)}${btn(l.go, l.k)}</span><b>${esc(l.v)}</b></p>` + (l.sub ? `<p class="r-sub">${esc(l.sub)}</p>` : ''),
    grid: () => `<div class="r-grid">${l.cells.map(cell).join('')}</div>`,
    blk: () => `<div class="r-blk">${cell(l)}</div>`,
    total: () => `<p class="r-tot"><span>${esc(l.k)}</span><b>${esc(l.v)}</b></p>`,
    bars: () => `<p class="r-bars" aria-hidden="true"></p>`
  })[l.t]()).join('');
}

const zig = (() => { const n = 40, d = 4, p = ['0 0', '100% 0', `100% calc(100% - ${d}px)`];
  for (let i = n; i >= 0; i--) p.push(`${(i / n * 100).toFixed(3)}% ${i % 2 ? '100%' : `calc(100% - ${d}px)`}`);
  return `polygon(${p.join(',')})`; })();
const ICON = { spin: '<i class="ic spin" aria-hidden="true"></i>', ok: '<i class="ic ok" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M3.5 8.5l3 3 6-7"/></svg></i>' };

// stages: [[status text, ms], …]; the last stage is "complete". instant skips the feed (reduced motion, reload).
function printer(el, o, { stages, instant } = {}) {
  stages = stages || [['Processing your order', 650], ['Printing your receipt', 1750], ['Order complete']];
  el.innerHTML = `<div class="prn" data-stage="processing"><div class="prn-body"><p class="prn-screen" role="status" aria-live="polite"></p><span class="prn-slot"></span></div>
    <div class="prn-out"><div class="paper">${slipHTML(o)}</div></div></div>`;
  const prn = el.firstChild, scr = prn.querySelector('.prn-screen'), paper = prn.querySelector('.paper');
  paper.style.clipPath = zig;
  const set = (st, txt, ic) => { prn.dataset.stage = st; scr.innerHTML = ICON[ic] + `<span>${esc(txt)}</span>`; };
  const done = () => set('complete', stages[stages.length - 1][0], 'ok');
  if (instant || matchMedia('(prefers-reduced-motion: reduce)').matches) { done(); return Promise.resolve(prn); }
  return new Promise(res => {
    set('processing', stages[0][0], 'spin');
    setTimeout(() => { set('printing', stages[1][0], 'spin'); setTimeout(() => { done(); res(prn); }, stages[1][1]); }, stages[0][1]);
  });
}

// PNG: draw the same lines on a canvas (Bangla falls back to Noto Sans Bengali glyph by glyph)
async function png(o, file) {
  await document.fonts.ready;
  const S = 2, W = 420, P = 30, F = '"Geist Mono","Noto Sans Bengali",monospace', INK = '#16171a', DIM = '#6a6a66', cv = document.createElement('canvas'), g = cv.getContext('2d');
  const font = (px, w) => g.font = `${w || 400} ${px}px ${F}`;
  const wrap = (s, max) => { const out = []; let cur = ''; for (const w of String(s).split(/\s+/)) { const t = cur ? cur + ' ' + w : w; if (g.measureText(t).width > max && cur) { out.push(cur); cur = w; } else cur = t; } out.push(cur); return out; };
  const logo = await new Promise(r => { const im = new Image(); im.onload = () => r(im); im.onerror = () => r(null); im.src = 'assets/ng-lockup.png'; });
  const L = lines(o), ops = []; let y = P;
  const txt = (s, x, yy, al, col) => { g.textAlign = al || 'left'; g.fillStyle = col || INK; g.fillText(s, x, yy); g.textAlign = 'left'; g.fillStyle = INK; };
  const lab = (k, x, yy, al) => { font(10, 500); txt(k.toUpperCase(), x, yy, al, DIM); };
  for (const l of L) {
    const yy = y;
    if (l.t === 'logo') { if (logo) ops.push(() => {   // the lockup is light-on-dark: draw it as a dark silhouette for paper
      const h = 26, w = logo.width * h / logo.height, t = document.createElement('canvas'); t.width = w * S; t.height = h * S;
      const tg = t.getContext('2d'); tg.drawImage(logo, 0, 0, t.width, t.height); tg.globalCompositeOperation = 'source-in'; tg.fillStyle = INK; tg.fillRect(0, 0, t.width, t.height);
      g.drawImage(t, (W - w) / 2, yy + 2, w, h); }); y += 36; }
    else if (l.t === 'txt') { ops.push(() => { font(l.sm ? 10.5 : 11.5); txt(l.v, W / 2, yy + 14, 'center', DIM); }); y += 20; }
    else if (l.t === 'rule') { ops.push(() => { g.setLineDash([3, 3]); g.strokeStyle = '#9b9a95'; g.beginPath(); g.moveTo(P, yy + 9); g.lineTo(W - P, yy + 9); g.stroke(); g.setLineDash([]); }); y += 18; }
    else if (l.t === 'h') { ops.push(() => lab(l.v, P, yy + 14)); y += 22; }
    else if (l.t === 'meta') { ops.push(() => { lab(l.k, P, yy + 14); font(12.5); txt(l.v, W - P, yy + 14, 'right'); }); y += 21; }
    else if (l.t === 'cols') { ops.push(() => { lab('Qty', P, yy + 14); lab('Item', P + 44, yy + 14); lab('Amount', W - P, yy + 14, 'right'); }); y += 24; }
    else if (l.t === 'it') { ops.push(() => { font(13); txt(l.q, P, yy + 15); txt(l.k, P + 44, yy + 15); txt(l.v, W - P, yy + 15, 'right'); }); y += 22; }
    else if (l.t === 'kv') { ops.push(() => { font(12.5); txt(l.k, P, yy + 15); txt(l.v, W - P, yy + 15, 'right'); if (l.sub) { font(11); txt(l.sub, P, yy + 31, 'left', DIM); } }); y += l.sub ? 37 : 21; }
    else if (l.t === 'total') { ops.push(() => { g.fillRect(P, yy + 6, W - 2 * P, 2); font(16, 500); txt('TOTAL', P, yy + 38); font(26, 500); txt(l.v, W - P, yy + 40, 'right'); }); y += 52; }
    else if (l.t === 'grid' || l.t === 'blk') { font(12.5); const cs = l.cells || [l], cw = (W - 2 * P) / cs.length, ws = cs.map(c => wrap(c.v, cw - 8)), n = Math.max(...ws.map(x => x.length));
      ops.push(() => cs.forEach((c, i) => { lab(c.k, P + i * cw, yy + 14); font(12.5); ws[i].forEach((w, j) => txt(w, P + i * cw, yy + 31 + j * 17)); })); y += 22 + n * 17 + 4; }
    else if (l.t === 'bars') { ops.push(() => { let x = W / 2 - 100; for (let i = 0; x < W / 2 + 100; i++) { const w = [1, 2, 1, 3, 1, 1, 2][i % 7]; if (i % 2 === 0) g.fillRect(x, yy + 12, w, 34); x += w + 1.5; } }); y += 54; }
    else if (l.t === 'thx') { ops.push(() => { font(15, 500); txt(l.v, W / 2, yy + 16, 'center'); }); y += 24; }
  }
  const H = y + P;
  cv.width = W * S; cv.height = H * S; g.scale(S, S);
  g.fillStyle = '#0b0b0c'; g.fillRect(0, 0, W, H);
  g.beginPath(); g.moveTo(0, 0); g.lineTo(W, 0); g.lineTo(W, H - 5);           // zigzag bottom edge like the slip
  for (let i = 40; i >= 0; i--) g.lineTo(i / 40 * W, i % 2 ? H : H - 5);
  g.closePath(); g.fillStyle = '#f2f0e9'; g.fill(); g.fillStyle = INK;
  ops.forEach(f => f());
  const blob = await new Promise(r => cv.toBlob(r, 'image/png'));
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = file || 'night-garage-receipt.png';
  document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}

window.NG = { COLORS, KEYS, MAX, price, money, pairs, AREA, clean, totals, enc, dec, rowsHTML, slipHTML, printer, png };
})();
