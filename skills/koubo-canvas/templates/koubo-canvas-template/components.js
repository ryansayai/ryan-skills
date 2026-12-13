// ===== world components (positions are world px; the talk card is 0..1920 x 0..1080) =====
// each returns {e, upd(t)} and registers itself in UPDS
const UPDS = [];
function reg(o) { UPDS.push(o.upd); return o; }
// generic appear / dim / leave for any world block
function block(e, tin, tout = 1e9, tdim = 1e9, rise = 30, tilt = 0) {
  const dim = el('div', 'dim', e);
  const disp = getComputedStyle(e).display === 'none' ? 'block' : getComputedStyle(e).display;   // keep flex/inline-flex layouts
  if (getComputedStyle(e).position === 'static') e.style.position = 'relative';                 // so the dim overlay covers it
  return reg({
    e, upd(t) {
      const o = fade(t, tin, tout, .45, .3); e.style.display = o > 0 ? disp : 'none'; if (!o) return;
      e.style.opacity = o;
      const u = eo(P(t, tin, .5));
      e.style.transform = `perspective(2200px) rotateY(${tilt}deg) translateY(${lerp(rise, 0, u)}px) scale(${lerp(.96, 1, u)})`;
      dim.style.opacity = .85 * eo(P(t, tdim, .35));
    }
  });
}
function appLabel(x, y, name, badges, color, letter, tin, tout, tdim) {
  const e = el('div', 'wc applabel', world, `<div class="ic" style="background:${color}">${letter}</div><b>${name}</b>` + badges.map(b => `<span class="badge">${b}</span>`).join(''), { left: x + 'px', top: y + 'px' });
  return block(e, tin, tout, tdim, 16);
}
// screenshot card: src = image path, or null -> placeholder slot (素材位)
function shot(x, y, w, h, src, slotText, tin, tout, tdim, tilt = 0) {
  const e = el('div', 'wc shot', world, src ? `<img src="${src}">` : `<div class="slot" style="height:${h - 44}px">${slotText}<small>SCREENSHOT SLOT</small></div>`, { left: x + 'px', top: y + 'px', width: w + 'px' });
  return block(e, tin, tout, tdim, 30, tilt);
}
function mac(x, y, w, h, title, right, tin, tout, tdim) {
  const e = el('div', 'wc mac', world, `<div class="bar"><u style="background:#ff5f57"></u><u style="background:#febc2e"></u><u style="background:#28c840"></u><b>${title}</b><i>${right || ''}</i></div><div class="body"></div>`, { left: x + 'px', top: y + 'px', width: w + 'px', height: h + 'px' });
  const o = block(e, tin, tout, tdim); o.body = e.querySelector('.body'); return o;
}
// big number that rolls from 0 to target
function stat(x, y, target, fmt, unit, cn, en, tin, tout, tdim, roll = .9, yl = false) {
  const e = el('div', 'wc stat', world, `<div class="num${yl ? ' yl' : ''}"><span></span><small>${unit}</small></div><div class="cn">${cn}</div><div class="en">${en}</div>`, { left: x + 'px', top: y + 'px' });
  const s = e.querySelector('span'); const o = block(e, tin, tout, tdim, 20); const u0 = o.upd;
  o.upd = t => { u0(t); s.textContent = fmt(target * eo5(P(t, tin + .1, roll))); }; UPDS[UPDS.length - 1] = o.upd; return o;
}
// yellow corner brackets closing in on a rect
function brackets(x, y, w, h, tin, tout, parent = world) {
  const g = el('div', 'wc', parent, null, { left: 0, top: 0 }); const L = 34, T = 5;
  const cs = [[0, 0, 'Top', 'Left'], [1, 0, 'Top', 'Right'], [0, 1, 'Bottom', 'Left'], [1, 1, 'Bottom', 'Right']].map(([ax, ay, b1, b2]) => {
    const c = el('div', 'brk', g, null, { width: L + 'px', height: L + 'px' }); c.style['border' + b1 + 'Width'] = T + 'px'; c.style['border' + b2 + 'Width'] = T + 'px'; return { c, ax, ay };
  });
  return reg({
    e: g, upd(t) {
      const o = fade(t, tin, tout, .25, .2); g.style.display = o ? 'block' : 'none'; if (!o) return; g.style.opacity = o;
      const k = lerp(26, 0, eo5(P(t, tin, .35)));
      cs.forEach(({ c, ax, ay }) => { c.style.left = (x + ax * (w - L) + (ax ? k : -k)) + 'px'; c.style.top = (y + ay * (h - L) + (ay ? k : -k)) + 'px'; });
    }
  });
}
function hlBox(x, y, w, h, tin, tout, parent = world) {
  const e = el('div', 'hl', parent, null, { left: x + 'px', top: y + 'px', width: w + 'px', height: h + 'px' });
  return reg({ e, upd(t) { const o = fade(t, tin, tout, .2, .2); e.style.display = o ? 'block' : 'none'; e.style.opacity = o; e.style.transform = `scale(${lerp(1.08, 1, eo5(P(t, tin, .3)))})`; } });
}
// cursor: keys = [[t,x,y]], clicks = [t]
function cursor(keys, clicks, tin, tout, parent = world) {
  const e = el('div', 'cursor', parent, `<svg viewBox="0 0 24 24" width="44" height="44"><path d="M4 2 L4 20 L9 15.5 L12.5 22 L15.3 20.7 L11.9 14.3 L18.5 14 Z" fill="#111" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>`);
  const rp = el('div', 'ripple', parent);
  return reg({
    e, upd(t) {
      const o = fade(t, tin, tout, .2, .2); e.style.display = o ? 'block' : 'none'; e.style.opacity = o;
      let p = keys[0]; for (let i = 1; i < keys.length; i++) { const a = keys[i - 1], b = keys[i]; if (t >= a[0] && t < b[0]) { const u = eio(P(t, a[0], b[0] - a[0])); p = [0, lerp(a[1], b[1], u), lerp(a[2], b[2], u)]; } else if (t >= b[0]) p = b; }
      let press = 0, rip = -1; for (const c of clicks) { if (t >= c && t < c + .5) { rip = P(t, c, .5); press = 1 - P(t, c, .15) } }
      e.style.left = (p[1] - 6) + 'px'; e.style.top = (p[2] - 4) + 'px'; e.style.transform = `scale(${1 - .15 * Math.max(0, press)})`;
      if (rip >= 0) { const r = lerp(10, 46, eo(rip)); Object.assign(rp.style, { display: 'block', left: (p[1] - r) + 'px', top: (p[2] - r) + 'px', width: 2 * r + 'px', height: 2 * r + 'px', opacity: 1 - rip }); } else rp.style.display = 'none';
    }
  });
}
// grid quota: fills = [[t, count]] cells lit
function grid(x, y, cols, rows, cell, gap, fills, tin, tout) {
  const g = el('div', 'wc', world, null, { left: x + 'px', top: y + 'px', width: (cols * (cell + gap)) + 'px', height: (rows * (cell + gap)) + 'px' });
  const cells = []; for (let r = rows - 1; r >= 0; r--) for (let c = 0; c < cols; c++) cells.push(el('div', 'cell', g, null, { left: c * (cell + gap) + 'px', top: r * (cell + gap) + 'px', width: cell + 'px', height: cell + 'px' }));
  return reg({
    e: g, upd(t) {
      const o = fade(t, tin, tout, .4, .3); g.style.display = o ? 'block' : 'none'; g.style.opacity = o; if (!o) return;
      let n = 0, prev = 0, t0 = 0; for (const f of fills) if (t >= f[0]) { prev = n; n = f[1]; t0 = f[0]; }
      const shown = Math.round(lerp(prev, n, eo(P(t, t0, .6))));
      cells.forEach((c, k) => c.className = 'cell' + (k < shown ? ' on' : ''));
    }
  });
}
// dashed flowing link from (x1,y1) to (x2,y2), drawn in at tin
function link(x1, y1, x2, y2, tin, tout, color = '#5BC8F5') {
  const minx = Math.min(x1, x2) - 10, miny = Math.min(y1, y2) - 10, w = Math.abs(x2 - x1) + 20, h = Math.abs(y2 - y1) + 20;
  const sv = el('div', 'wc', world, `<svg width="${w}" height="${h}"><path d="M${x1 - minx},${y1 - miny} C${(x1 + x2) / 2 - minx},${y1 - miny} ${(x1 + x2) / 2 - minx},${y2 - miny} ${x2 - minx},${y2 - miny}" fill="none" stroke="${color}" stroke-width="3" stroke-dasharray="10 9" stroke-linecap="round"/></svg>`, { left: minx + 'px', top: miny + 'px' });
  const p = sv.querySelector('path');
  return reg({ e: sv, upd(t) { const o = fade(t, tin, tout, .2, .25); sv.style.display = o ? 'block' : 'none'; sv.style.opacity = o; const u = eo(P(t, tin, .55)); sv.style.clipPath = x2 > x1 ? `inset(0 ${(1 - u) * 100}% 0 0)` : `inset(0 0 0 ${(1 - u) * 100}%)`; p.style.strokeDashoffset = -(t * 40) % 19; } });
}
// simple world text/pill block
function pill(x, y, cn, en, tin, tout, tdim) { const e = el('div', 'wc pill', world, `<b>${cn}</b><i>${en}</i>`, { left: x + 'px', top: y + 'px' }); return block(e, tin, tout, tdim, 14); }
// typed text inside an element
function typer(e, text, tin, cps = 16) { return reg({ e, upd(t) { const n = Math.floor(cl((t - tin) * cps, 0, text.length)); e.textContent = text.slice(0, n) + (t >= tin && n < text.length ? '▍' : ''); } }); }
// chapter step bar (screen space, top centre)
function stepBar(names, keys) { // keys=[[t0,t1,curIndex]]
  const b = el('div', 'steps', hud, names.map((n, i) => `${i ? '<em></em>' : ''}<span><u></u>${n}</span>`).join(''));
  const sp = [...b.querySelectorAll('span')];
  return reg({ e: b, upd(t) { let k = null; for (const q of keys) if (t >= q[0] && t < q[1]) k = q; b.style.display = k ? 'flex' : 'none'; if (!k) return; b.style.opacity = fade(t, k[0], k[1], .3, .25); sp.forEach((s, i) => s.className = i < k[2] ? 'done' : i === k[2] ? 'cur' : ''); } });
}

// typed text in segments, aligned to speech: segs=[[t, text, cps]]; marks=[[t, 'phrase']] turns the phrase yellow once typed
function typeSegs(e, segs, marks = []) {
  const full = segs.map(s => s[1]).join('');
  const markAt = []; marks.forEach(([t, ph]) => { const k = full.indexOf(ph); if (k >= 0) markAt.push([k, k + ph.length, t]); });
  const spans = [...full].map((ch, k) => { const m = markAt.find(z => k >= z[0] && k < z[1]); return { ch, m }; });
  let html = '', open = null; spans.forEach((s, k) => {
    if (s.m !== open) { if (open) html += '</mark>'; if (s.m) html += `<mark data-k="${markAt.indexOf(s.m)}">`; open = s.m; }
    html += `<span>${s.ch}</span>`; }); if (open) html += '</mark>';
  e.innerHTML = html + '<span class="cur"></span>';
  const chars = [...e.querySelectorAll('span:not(.cur)')], cur = e.querySelector('.cur'), mk = [...e.querySelectorAll('mark')];
  const starts = []; let acc = 0; segs.forEach(s => { starts.push(acc); acc += [...s[1]].length; });
  return reg({ e, upd(t) {
    let n = 0; segs.forEach((s, i) => { if (t >= s[0]) n = starts[i] + Math.min([...s[1]].length, Math.floor((t - s[0]) * (s[2] || 12))); });
    chars.forEach((c, k) => c.style.display = k < n ? 'inline' : 'none');
    cur.style.display = (n < chars.length && Math.floor(t * 2.5) % 2 === 0) || (n > 0 && n < chars.length) ? 'inline-block' : 'none';
    if (n >= chars.length) cur.style.display = 'none';
    mk.forEach(m => { const z = markAt[+m.dataset.k]; m.className = t >= z[2] && n >= z[1] ? 'on' : ''; });
  } });
}
function dots(parent, tin, tout) { const e = el('div', 'dots', parent, '<u></u><u></u><u></u>'); const us = [...e.querySelectorAll('u')];
  return reg({ e, upd(t) { const on = t >= tin && t < tout; e.style.display = on ? 'flex' : 'none'; us.forEach((u, k) => u.style.transform = `translateY(${-6 * Math.max(0, Math.sin((t * 6) - k * .9))}px)`); } }); }

// ===== slot card (learned from the FredTalk reference): ghost slot first, light up when spoken, dim border after =====
// o = {num, title, en, color:'blue'|'gold', inner (html; children with data-t build in at that second), tGhost, tFill, tPast, tout}
function slotCard(x, y, w, h, o) {
  const e = el('div', 'wc sc ' + (o.color || 'blue'), world, `
    <div class="gnum">${o.num ?? ''}</div><div class="q">?</div>
    <div class="ct"><h3 class="bi" data-t="0">${o.title}</h3><div class="sen bi" data-t=".12">${o.en || ''}</div><div class="inner">${o.inner || ''}</div></div>
    <u class="tk l"></u><u class="tk r"></u>`, { left: x + 'px', top: y + 'px', width: w + 'px', height: h + 'px' });
  const q = e.querySelector('.q'), ct = e.querySelector('.ct'), bis = [...e.querySelectorAll('.bi,[data-t]')];
  const tPast = o.tPast ?? 1e9, tout = o.tout ?? 1e9;
  return reg({ e, upd(t) {
    const vis = fade(t, o.tGhost, tout, .35, .3); e.style.display = vis > 0 ? 'block' : 'none'; if (!vis) return;
    const filled = t >= o.tFill, act = filled && t < tPast;
    const ka = act ? eo(P(t, o.tFill, .3)) : 0, kp = t >= tPast ? 1 - eo(P(t, tPast, .3)) : 0;   // active glow in / out
    e.style.opacity = vis;
    e.className = 'wc sc ' + (o.color || 'blue') + (filled ? ' filled' : '') + (act ? ' active' : '') + (t >= tPast ? ' past' : '');
    e.style.setProperty('--glow', Math.max(ka, kp).toFixed(3));
    e.style.transform = `translateY(${lerp(18, 0, eo(P(t, o.tGhost, .4)))}px) scale(${1 + .025 * Math.max(ka, kp)})`;
    q.style.opacity = filled ? 1 - eo(P(t, o.tFill, .2)) : 1;
    ct.style.display = filled ? 'block' : 'none';
    bis.forEach(b => { const t0 = o.tFill + parseFloat(b.dataset.t || 0); const u = eo(P(t, t0, .3)); b.style.opacity = u; b.style.translate = `0 ${lerp(10, 0, u)}px`; });
  } });
}

// ===== top-left key words: a few summarising words (never the subtitle line), typed in, large =====
// keys = [{t0, t1, cn, en, blue}]  — shown only in talk mode, hidden on chapter pages
function keyTags(keys) {
  const box = el('div', 'keytag', hud, '<div class="kc"></div><div class="ke"></div>');
  const kc = box.querySelector('.kc'), ke = box.querySelector('.ke');
  let cur = null;
  return reg({ e: box, upd(t, c) {
    let k = null; for (const q of keys) if (t >= q.t0 && t < q.t1) k = q;
    const vis = k && isTalk(c) && !window.CH;
    box.style.display = vis ? 'flex' : 'none'; if (!vis) return;
    if (cur !== k) {   // rebuild spans for this key
      const s = [...k.cn], b0 = k.blue ? k.cn.indexOf(k.blue) : -1, bl = k.blue ? [...k.blue].length : 0;
      kc.innerHTML = s.map((ch, i) => `<span class="${b0 >= 0 && i >= b0 && i < b0 + bl ? 'bl' : ''}">${ch}</span>`).join('') + '<i class="cur"></i>';
      ke.textContent = k.en || ''; cur = k;
    }
    const spans = [...kc.querySelectorAll('span')], n = Math.min(spans.length, Math.floor((t - k.t0) * 14) + 1);
    spans.forEach((sp, i) => sp.style.display = i < n ? 'inline' : 'none');   /* display, so the cursor sits right after the typed text */
    kc.querySelector('.cur').style.display = n < spans.length ? 'inline-block' : 'none';
    const out = 1 - eo(P(t, k.t1 - .22, .22));
    ke.style.opacity = eo(P(t, k.t0 + spans.length / 14, .35)) * out;
    box.style.opacity = out; box.style.filter = `blur(${(1 - out) * 6}px)`;
    window.TLB = Math.max(window.TLB || 0, eo(P(t, k.t0, .25)) * out);
  } });
}

// ===== top-left key card (learned from the FredTalk title cards). variant via <body data-kc="A|B|C"> =====
// keys = [{t0, t1, lab, cn, blue, en}]
function keyCards(keys) {
  const box = el('div', 'kcard', hud, '<u class="t tl"></u><u class="t tr"></u><u class="t bl"></u><u class="t br"></u><div class="lab"></div><div class="ttlw"><div class="ttl"></div></div><div class="ken"></div>');
  const lab = box.querySelector('.lab'), ttl = box.querySelector('.ttl'), ken = box.querySelector('.ken'), ticks = [...box.querySelectorAll('.t')];
  let cur = null;
  return reg({ e: box, upd(t, c) {
    let k = null; for (const q of keys) if (t >= q.t0 && t < q.t1) k = q;
    const vis = k && isTalk(c) && !window.CH;
    box.style.display = vis ? 'block' : 'none'; if (!vis) return;
    if (cur !== k) {
      const s = [...k.cn], b0 = k.blue ? k.cn.indexOf(k.blue) : -1, bl = k.blue ? [...k.blue].length : 0;
      ttl.innerHTML = s.map((ch, i) => `<span class="${b0 >= 0 && i >= b0 && i < b0 + bl ? 'bl' : ''}">${ch === ' ' ? '&nbsp;' : ch}</span>`).join('');
      lab.innerHTML = k.lab || ''; ken.textContent = k.en || ''; cur = k;
    }
    const v = document.body.dataset.kc || 'A';
    const u = eo(P(t, k.t0, .28)), out = 1 - eo(P(t, k.t1 - .2, .2));
    // card: fast blur-in like the reference (blur 10 -> 0, scale 1.04 -> 1)
    box.style.opacity = u * out; box.style.filter = `blur(${(1 - u) * 10 + (1 - out) * 8}px)`;
    box.style.transform = v === 'B' ? 'none' : `scale(${lerp(1.04, 1, u)})`;
    box.style.setProperty('--bar', v === 'B' ? eo(P(t, k.t0, .32)) : 1);           // B: bar wipes in from the left
    // title characters: quick staggered blur-in (reads as typing, but softer)
    const sp = [...ttl.querySelectorAll('span')];
    sp.forEach((e, i) => { const w = eo(P(t, k.t0 + .12 + i * .055, .22)); e.style.opacity = w; e.style.filter = `blur(${(1 - w) * 8}px)`; });
    const tEnd = k.t0 + .12 + sp.length * .055 + .2;
    lab.style.opacity = eo(P(t, k.t0 + .05, .25)); ken.style.opacity = eo(P(t, tEnd, .3));
    /* one light sweep across the whole title: each glyph carries the gradient, offset by its own x so the band is continuous */
    const tw = ttl.offsetWidth || 1, sx = lerp(-0.35, 1.35, eio(P(t, tEnd, .75))) * tw;
    sp.forEach(e => { const x = e.offsetLeft; e.style.backgroundSize = `${tw * 0.5}px 100%, 100% 100%`; e.style.backgroundPosition = `${sx - x - tw * .25}px 0, 0 0`; });
    const g = lerp(26, 0, eo5(P(t, k.t0, .35)));                                              // C: corner ticks close in
    ticks.forEach(e => e.style.setProperty('--g', g + 'px'));
    if (v === 'C') window.TLB = Math.max(window.TLB || 0, u * out);
  } });
}
