// ===== 画布风 engine (landscape 1920x1080). Every frame is a pure function of t. =====
const W = 1920, H = 1080, FPS = 30;
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), P = (t, s, d) => cl((t - s) / d), lerp = (a, b, k) => a + (b - a) * k;
const eo = x => 1 - Math.pow(1 - x, 3), eo5 = x => 1 - Math.pow(1 - x, 5);
const eio = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
const back = x => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2) };
const EASE = { eo, eo5, eio, lin: x => x, back };
const fade = (t, a, b, din = .35, dout = .3) => (t < a || t >= b) ? 0 : eo(P(t, a, din)) * (1 - eo(P(t, b - dout, dout)));
const pad5 = i => String(i).padStart(5, '0');
const $ = id => document.getElementById(id);
function el(tag, cls, parent, html, style) {
  const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html;
  if (style) Object.assign(e.style, style); (parent || document.body).appendChild(e); return e;
}
// ---------- config provided by scenes.js ----------
// CFG = {face:[x,y] in footage px, frames:N, cutFrom:[[t0,t1],...] ranges with cutout pngs, subs:'none'|'canvas'|'all'}
// CAM = [[t, x, y, s, ease, cut?], ...]   world camera keyframes (talk card occupies world 0..1920 x 0..1080)
// TZ  = [[t, scale], ...]  talk framing steps (1 = wide, 1.12 = medium); held until next
// PIP = [[t0, t1, 'circle'|'key', corner]]
// CHIPG = [{t0, t1, items:[[t, cn, en]]}] ; BIG = [{t0,t1,text,color,x,y,size,behind}] ; LOWER=[{t0,t1,cn,en,big}]
// CUES = [[t0,t1,cn,en]] ; FOOT=[[t0,t1,txt]] ; UPDS = [fn(t)] world element updaters
const imgs = [];
function needImg(img, src) { if (img.getAttribute('src') !== src) { img.setAttribute('src', src); imgs.push(img); } }

// ---------- camera ----------
function camAt(t) {
  let k = CAM;
  if (t <= k[0][0]) return { x: k[0][1], y: k[0][2], s: k[0][3] };
  for (let i = 1; i < k.length; i++) {
    const a = k[i - 1], b = k[i];
    if (t < b[0]) {
      if (b[5]) return { x: a[1], y: a[2], s: a[3] };           // hard cut at b[0]
      const u = EASE[b[4] || 'eio'](P(t, a[0], b[0] - a[0]));
      return { x: lerp(a[1], b[1], u), y: lerp(a[2], b[2], u), s: Math.exp(lerp(Math.log(a[3]), Math.log(b[3]), u)) };
    }
  }
  const z = k[k.length - 1]; return { x: z[1], y: z[2], s: z[3] };
}
const isTalk = c => Math.abs(c.s - 1) < .004 && Math.abs(c.x - 960) < 2 && Math.abs(c.y - 540) < 2;

// ---------- static DOM ----------
const root = el('div', '', document.body, null, { position: 'absolute', left: 0, top: 0, width: W + 'px', height: H + 'px', overflow: 'hidden', background: '#18181a' });
const wall = el('img', '', root, null, { position: 'absolute', left: 0, top: 0, width: '4200px', height: '1500px' }); wall.src = 'wall.png';
const world = el('div', '', root, null, { position: 'absolute', left: 0, top: 0, width: '1px', height: '1px', transformOrigin: '0 0', willChange: 'transform' });
// talk card (lives in the world)
const talk = el('div', 'talk', world, null, { position: 'absolute', left: 0, top: 0, width: W + 'px', height: H + 'px', overflow: 'hidden', background: '#000' });
const talkIn = el('div', '', talk, null, { position: 'absolute', inset: 0, transformOrigin: '50% 40%' });
const talkImg = el('img', '', talkIn, null, { position: 'absolute', left: 0, top: 0, width: W + 'px', height: H + 'px' });
const bigLayer = el('div', '', talkIn, null, { position: 'absolute', inset: 0 });
const cutImg = el('img', '', talkIn, null, { position: 'absolute', left: 0, top: 0, width: W + 'px', height: H + 'px', display: 'none' });
const talkHud = el('div', '', talkIn, null, { position: 'absolute', inset: 0 });  // over-person items that should zoom with the footage
const talkTag = el('div', 'hosttag', world, '<b>●</b> Ryan · 口播 <i>HOST</i>', { position: 'absolute', left: '0px', top: '-62px' });
// screen-space layers
const pip = el('div', 'pip', root, null, { position: 'absolute', overflow: 'hidden', display: 'none' });
const pipImg = el('img', '', pip, null, { position: 'absolute' });
const keyImg = el('img', 'keyed', root, null, { position: 'absolute', display: 'none' });
const chap = el('div', 'chap', root, '<img class="cbg"><div class="cvig"></div><div class="cin"><div class="orn"><u></u><s></s><u></u></div><div class="l1"></div><div class="l2"></div><div class="cen"></div></div>', { display: 'none' });
const chapImg = chap.querySelector('.cbg');
const hud = el('div', '', root, null, { position: 'absolute', inset: 0 });
const tlbg = el('div', 'tlbg', hud);   // soft dark backdrop behind top-left text (no box, no border)
const chipBox = el('div', 'chips', hud);
const lowerBox = el('div', 'lower', hud);
const footBox = el('div', 'foot', hud);
const subBox = el('div', 'subs', hud, '<div class="cn"><span></span></div><div class="en"></div>');

// ---------- builders for talk overlays ----------
const chipEls = [];
function buildChips() {
  CHIPG.forEach((g, gi) => g.items.forEach((it, ii) => {
    const c = el('div', 'chip', chipBox, `<span class="ix">${String(ii + 1).padStart(2, '0')}</span><div><b>${it[1]}</b><i>${it[2]}</i></div>`);
    chipEls.push({ c, g, t: it[0] });
  }));
}
const bigEls = [];
function buildBig() {
  BIG.forEach(b => {
    const parent = b.behind ? bigLayer : talkHud, sz = b.size || 220, n = [...b.text].length;
    /* rule: a 2-character word sits to the right of the head, so the first character is only partly covered and stays readable */
    if (n === 2 && b.behind && !b.lockX) b.x = Math.max(b.x, CFG.face[0] + (CFG.twoCharDX ?? 200));
    const bg = el('div', 'bigbg', parent, null, { left: (b.x - sz * n * .45) + 'px', top: (b.y - sz * .75) + 'px', width: (sz * n * 1.9) + 'px', height: (sz * 2.6) + 'px' });
    const box = el('div', 'big ' + (b.color || 'white'), parent, null, { left: b.x + 'px', top: b.y + 'px', fontSize: sz + 'px' });
    const k0 = b.blue ? b.text.indexOf(b.blue) : -1;
    const chars = [...b.text].map((ch, k) => el('span', k0 >= 0 && k >= k0 && k < k0 + [...b.blue].length ? 'bl' : '', box, ch));
    bigEls.push({ b, box, chars, bg });
  });
}
const lowerEls = [];
function buildLower() {
  LOWER.forEach(l => lowerEls.push({ l, e: el('div', 'lt' + (l.big ? ' verdict' : ''), lowerBox, `<b>${l.cn}</b><i>${l.en}</i>`) }));
}
const footEls = [];
function buildFoot() { FOOT.forEach(f => footEls.push({ f, e: el('div', '', footBox, f[2]) })); }

// ---------- per-frame ----------
function frameOf(t) { return Math.min(CFG.frames, Math.round(t * FPS) + 1); }
function hasCut(t) { return CFG.cutFrom.some(r => t >= r[0] && t < r[1]); }
function tzAt(t) { let s = 1, st = 0; for (const z of TZ) if (t >= z[0]) { s = z[1]; st = z[0]; } return { s, st }; }

async function renderAt(t, i) {
  imgs.length = 0;
  const fi = frameOf(t), fsrc = 'fr/' + pad5(fi) + '.jpg';
  const c = camAt(t), c2 = camAt(t + 1 / FPS);
  world.style.transform = `translate(${W / 2 - c.x * c.s}px,${H / 2 - c.y * c.s}px) scale(${c.s})`;
  const speed = Math.hypot((c2.x - c.x) * c.s, (c2.y - c.y) * c.s) + Math.abs(Math.log(c2.s / c.s)) * 900;
  world.style.filter = speed > 18 ? `blur(${Math.min(5, (speed - 18) / 14).toFixed(2)}px)` : 'none';
  // wall parallax
  wall.style.transform = `translate(${-1100 - (c.x - 960) * .22}px,${-210 - (c.y - 540) * .22}px)`;
  const talkMode = isTalk(c);
  // talk card look
  const rr = 26 * cl((1 - c.s) / .12);
  talk.style.borderRadius = rr + 'px';
  talk.style.boxShadow = c.s < .99 ? '0 40px 90px rgba(0,0,0,.6)' : 'none';
  talkTag.style.opacity = cl((.97 - c.s) / .08) * 1;
  talkTag.style.transform = `scale(${1 / Math.max(c.s, .4) * .9})`;
  const onScreenTalk = c.x - W / 2 / c.s < W && c.x + W / 2 / c.s > 0 && c.y - H / 2 / c.s < H && c.y + H / 2 / c.s > 0;
  talk.style.visibility = onScreenTalk ? 'visible' : 'hidden';
  if (onScreenTalk) {
    needImg(talkImg, fsrc);
    const z = tzAt(t), push = 1 + .025 * eio(P(t, z.st, 6));
    /* zoom anchored at the bottom edge: burned-in subtitles never get pushed out of frame */ talkIn.style.transformOrigin = `${CFG.face[0] / W * 100}% 100%`;
    talkIn.style.transform = `scale(${z.s * push})`;
    // big words
    let anyBehind = false;
    bigEls.forEach(({ b, box, chars, bg }) => {
      const on = t >= b.t0 && t < b.t1; box.style.display = on ? 'block' : 'none'; bg.style.display = on ? 'block' : 'none';
      if (!on) return; if (b.behind) anyBehind = true;
      const out = 1 - eo(P(t, b.t1 - .25, .25));
      bg.style.opacity = eo(P(t, b.t0, .3)) * out;
      /* the footage zoom (anchored at the bottom edge) lifts the word; push it down just enough that its top stays inside the frame */
      const S = z.s * push, top = H - (H - b.y) * S, dy = top < 34 ? (34 - top) / S : 0;
      box.style.top = (b.y + dy) + 'px'; bg.style.translate = `0 ${dy}px`;
      chars.forEach((s, k) => { const u = P(t, b.t0 + k * (b.stagger || .16), .28); s.style.opacity = eo(u) * out; s.style.transform = `scale(${lerp(1.35, 1, eo5(u))})`; });
    });
    const useCut = anyBehind && hasCut(t);
    cutImg.style.display = useCut ? 'block' : 'none';
    if (useCut) needImg(cutImg, 'cut/' + pad5(fi) + '.png');
  }
  // full-page chapter title (hard cut in / out), background = his own footage, blurred and darkened
  let ch = null; for (const q of (typeof CHAPS !== 'undefined' ? CHAPS : [])) if (t >= q.t0 && t < q.t1) ch = q;
  chap.style.display = ch ? 'block' : 'none';
  if (ch) {
    needImg(chapImg, fsrc);
    chapImg.style.transform = `scale(${1.2 + .05 * P(t, ch.t0, ch.t1 - ch.t0)})`;
    const L = [['.l1', ch.l1, .15], ['.l2', ch.l2, .5], ['.cen', ch.en, .9]];
    L.forEach(([s, txt, d]) => { const e = chap.querySelector(s); if (e.dataset.txt !== txt) { e.innerHTML = txt; e.dataset.txt = txt; }
      const u = eo(P(t, ch.t0 + d, .45)); e.style.opacity = u; e.style.filter = `blur(${(1 - u) * 12}px)`; e.style.translate = `0 ${(1 - u) * 14}px`; });
    chap.querySelector('.orn').style.transform = `scaleX(${eo(P(t, ch.t0 + .05, .45))})`;
  }
  // chips: only in talk mode (screen-space, but fade out when leaving talk)
  const talkVis = talkMode && !ch ? 1 : 0;
  let chipMax = 0;
  chipEls.forEach(({ c: e, g, t: t0 }) => {
    const on = t >= t0 && t < g.t1; e.style.display = on ? 'flex' : 'none'; if (!on) return;
    const u = eo(P(t, t0, .32)); e.style.opacity = u * (1 - eo(P(t, g.t1 - .22, .22))) * talkVis;
    e.style.transform = `translateX(${lerp(-16, 0, u)}px)`; e.style.filter = `blur(${(1 - u) * 6}px)`; chipMax = Math.max(chipMax, +e.style.opacity);
  });
  lowerEls.forEach(({ l, e }) => { const o = fade(t, l.t0, l.t1, .3, .25) * talkVis; e.style.display = o > 0 ? 'block' : 'none'; e.style.opacity = o; e.style.transform = `translateY(${lerp(14, 0, eo(P(t, l.t0, .35)))}px)`; });
  footEls.forEach(({ f, e }) => { const o = fade(t, f[0], f[1], .3, .2) * (onScreenTalk ? 0 : 1); e.style.display = o > 0 ? 'block' : 'none'; e.style.opacity = o; });
  // pip
  let pw = null; for (const p of PIP) if (t >= p[0] && t < p[1]) pw = p;
  pip.style.display = 'none'; keyImg.style.display = 'none';
  if (pw && !onScreenTalk) {
    const o = fade(t, pw[0], pw[1], .3, .15);
    if (pw[2] === 'circle') {
      const d = 210, pos = { tr: [W - 56 - d, 52], tl: [56, 52], bl: [56, H - 56 - d - 90], br: [W - 56 - d, H - 56 - d - 90] }[pw[3] || 'tr'];
      Object.assign(pip.style, { display: 'block', left: pos[0] + 'px', top: pos[1] + 'px', width: d + 'px', height: d + 'px', opacity: o });
      const s = CFG.pipScale || .3;
      Object.assign(pipImg.style, { width: W * s + 'px', height: H * s + 'px', left: (d / 2 - CFG.face[0] * s) + 'px', top: (d * .42 - CFG.face[1] * s) + 'px' });
      needImg(pipImg, fsrc);
    } else if (hasCut(t)) {
      // the cutout is cut flat at CFG.cutBottom (burned-subtitle line): put that line exactly on the frame bottom
      const s = CFG.keyScale || .6; const ox = (CFG.keyFaceX || 1590) - CFG.face[0] * s, oy = H - (CFG.cutBottom || H) * s;
      Object.assign(keyImg.style, { display: 'block', width: W * s + 'px', height: H * s + 'px', left: ox + 'px', top: oy + 'px', opacity: o });
      needImg(keyImg, 'cut/' + pad5(fi) + '.png');
    }
  }
  // subtitles
  const sm = CFG.subs; let cue = null;
  /* subs never show while the talk card (with its own burned subs) is on screen */ if (sm === 'all' || (sm === 'canvas' && (!onScreenTalk || ch))) for (const q of CUES) if (t >= q[0] && t < q[1]) cue = q;
  subBox.style.display = cue ? 'block' : 'none';
  if (cue) { subBox.querySelector('.cn span').textContent = cue[2]; subBox.querySelector('.en').textContent = cue[3] || ''; }
  // world element updaters
  window.TLB = 0; window.CH = ch;
  for (const f of UPDS) f(t, c);
  tlbg.style.opacity = Math.max(chipMax, window.TLB || 0);
  await Promise.all(imgs.map(im => im.decode().catch(() => { })));
}
function boot() { buildChips(); buildBig(); buildLower(); buildFoot(); if (window.BUILD) BUILD(); }
