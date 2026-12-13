// 画布风小样 · Ryan「让你的 AI 从小学水平秒变教授级别」0:00–0:53.75
const CFG = { face: [840, 560], frames: 1613, subs: 'canvas', pipScale: .3, keyScale: .6, keyFaceX: 1560, cutBottom: 925,
  cutFrom: [[2.8, 5.1], [26.9, 29.5], [34.1, 36.1], [38.8, 47.3], [51.5, 53.75]] };
document.querySelector('.subs').classList.add('stroke');
document.body.dataset.kc = 'A';   /* key card: smoked title card */
document.body.dataset.kt = 'G';   /* key card title font: Glow Sans SC */
document.body.dataset.bub = 'C';  /* chat bubbles: light grey, dark text */
const S1 = [3300, 560], S2 = [-1400, 560];
const s1 = (x, y) => [x + S1[0] - 960, y + S1[1] - 540];      // station 1: screen coords -> world
const s2 = (x, y) => [x + S2[0] - 960, y + S2[1] - 540];
const CAM = [
  [0, 960, 540, 1],
  [9.3, 960, 540, 1, 'lin'],
  [9.3, S1[0], S1[1], 1, 'eio', 1],       // chapter card 01 -> hard cut into station 1
  [23.2, S1[0], S1[1], 1.025, 'lin'],
  [23.2, 960, 540, 1, 'eio', 1],          // hard cut back to face
  [38.5, 960, 540, 1, 'lin'],
  [38.5, S2[0], S2[1], 1, 'eio', 1],      // chapter card 02 -> hard cut into station 2
  [47.2, S2[0], S2[1], 1.025, 'lin'],
  [47.2, 960, 540, 1, 'eio', 1],          // hard cut back to face
  [53.75, 960, 540, 1],
];
// full-page chapter titles between the big sections
const CHAPS = [
  { t0: 7.3, t1: 9.3, l1: '第一个方法', l2: '凝练你的风格文件', en: 'Method 01 · Your style file' },
  { t0: 35.75, t1: 38.5, l1: '第二个方法', l2: '先质疑问题本身', en: 'Method 02 · Question the question' },
];
const TZ = [[0, 1], [23.2, 1.06], [29.0, 1], [34.2, 1.07], [36.0, 1], [47.2, 1], [51.6, 1.07]];
const PIP = [[9.35, 23.5, 'circle', 'tr'], [38.9, 47.5, 'key', 'br']];   // ends past the hard cut: no fade before a hard cut
const CHIPG = [];   /* replaced by KEYS: summarising words, not the subtitle line */
const BIG = [
  { t0: 2.9, t1: 5.1, text: '教授级', color: 'white', x: 610, y: 40, size: 320, behind: true },
  { t0: 27.0, t1: 29.4, text: '痛点', color: 'white', x: 600, y: 36, size: 360, behind: true },
  { t0: 34.2, t1: 36.0, text: '一针见血', blue: '见血', color: 'white', x: 600, y: 44, size: 290, behind: true, stagger: .12 },
  { t0: 51.6, t1: 53.75, text: '问错了', blue: '错了', color: 'white', x: 610, y: 40, size: 320, behind: true },
];
const LOWER = [];
const FOOT = [[9.3, 23.1, 'ILLUSTRATION · 示意界面 · 提示词原文见评论区']];
const CUES = [
  [7.3, 7.8, '第一个', 'The first one.'],
  [35.75, 37.8, '第二个核心就一句话', 'The second one is just one sentence:'],
  [7.8, 11.2, '现在就去问你平常用的最多那个AI', 'Now go ask the AI you use the most.'],
  [11.2, 13.8, '你就说根据我们讨论的所有问题', 'Say: based on everything we discussed,'],
  [13.8, 16.0, '帮我凝练出一份我的风格文件', 'help me condense a style file of mine.'],
  [16.2, 17.8, '再从第一性原理出发', 'Then, starting from first principles,'],
  [17.8, 19.2, '找出一个我一直没提出来', "find a problem I've never raised"],
  [19.2, 20.4, '或者是不敢说', "or didn't dare to say,"],
  [20.4, 23.2, '但真正能解决问题的深层次问题', 'but the deep one that truly matters.'],
  [37.8, 39.6, '告诉他不要默认我提', "Tell it not to assume that"],
  [39.6, 41.6, '出来问题的定义是对的', 'how I defined the problem is right.'],
  [41.6, 44.0, '你先分析我真正想解决的底层需求', 'First analyse the real need underneath,'],
  [44.0, 46.0, '判断我有没有把症状当成原因', 'judge whether I mistake symptoms for causes'],
  [46.0, 47.2, '手段当成目标', 'and means for goals.'],
];
let STEP;
function BUILD() {
  keyCards([
    { t0: .25, t1: 4.0, lab: '开场', cn: 'AI 段位升级', blue: '升级', en: 'Level up your AI' },
    { t0: 4.0, t1: 7.3, lab: '开场', cn: '省一年弯路', blue: '一年', en: 'Save a year' },
    { t0: 23.25, t1: 24.6, lab: '方法 01', cn: '看似简单', blue: '简单', en: 'Looks simple' },
    { t0: 24.6, t1: 29.0, lab: '方法 01', cn: '直击盲区', blue: '盲区', en: 'Hits your blind spot' },
    { t0: 29.05, t1: 32.0, lab: '方法 01', cn: '评论区自取', blue: '评论区', en: 'Copy from the comments' },
    { t0: 32.0, t1: 35.75, lab: '方法 01', cn: '亲测有效', blue: '亲测', en: 'Tested by Ryan' },
    { t0: 47.25, t1: 53.75, lab: '结尾', cn: '别怪 AI', blue: 'AI', en: "Don't blame the AI" },
  ]);
  // ---------- station 1 : 方法 01 风格文件 ----------
  let p = s1(120, 64);
  const t1 = el('div', 'wc applabel', world, `<div class="numtag">01</div><b>凝练你的风格文件</b><span class="badge">PROMPT</span>`, { left: p[0] + 'px', top: p[1] + 'px' });
  block(t1, 9.35, 23.5, 1e9, 16);
  // AI picker row (7.8 → "你平常用的最多那个AI")
  p = s1(120, 170);
  const row = el('div', 'wc', world, null, { left: p[0] + 'px', top: p[1] + 'px', display: 'flex', gap: '16px' });
  [['C', 'ChatGPT', '#3a3a44'], ['C', 'Claude', '#3a3a44'], ['G', 'Gemini', '#3a3a44'], ['豆', '豆包', '#3a3a44'], ['D', 'DeepSeek', '#3a3a44'], ['K', 'Kimi', '#3a3a44']]
    .forEach(([l, n], k) => { const a = el('div', 'aipill', row, `<i>${l}</i>${n}`); block(a, 9.5 + k * .08, 23.5, 11.2, 14); });
  row.style.display = 'flex';
  reg({ e: row, upd(t) { row.style.display = t >= 9.45 && t < 23.5 ? 'flex' : 'none'; } });
  brackets(...s1(104, 156), 1160, 92, 10.3, 11.2);
  // chat window
  p = s1(120, 262);
  const m = mac(p[0], p[1], 1060, 380, '和你最常用的 AI 对话', 'ILLUSTRATION', 11.0, 23.5);
  const chat = el('div', 'chat', m.body);
  const b1 = el('div', 'ubub blue', chat); block(b1, 11.15, 23.5, 1e9, 10);
  typeSegs(b1, [[11.25, '根据我们讨论的所有问题，', 9], [13.8, '帮我凝练出一份我的风格文件。', 9]], [[14.9, '风格文件']]);
  const b2 = el('div', 'ubub blue', chat); block(b2, 16.15, 23.5, 1e9, 10);
  typeSegs(b2, [[16.25, '再从第一性原理出发，', 9], [17.8, '找出一个我一直没提出来、', 10], [19.2, '或者是不敢说，', 9], [20.4, '但真正能解决问题的深层次问题。', 10]],
    [[17.2, '第一性原理'], [22.2, '深层次问题']]);
  dots(chat, 22.4, 23.5);
  // right column: the style file appears + the "root problem" card
  p = s1(1260, 262);
  const doc = el('div', 'wc doc', world, `<h4>📄 我的风格文件 <small>STYLE.md</small></h4><div class="ln" style="width:92%"></div><div class="ln" style="width:78%"></div><div class="ln" style="width:85%"></div><div class="ln" style="width:60%"></div><div class="tags"><span>语气</span><span>结构</span><span>口头禅</span><span>禁用词</span></div>`, { left: p[0] + 'px', top: p[1] + 'px', width: '540px' });
  block(doc, 14.6, 23.5, 16.2, 30, -4);
  link(...s1(1180, 380), ...s1(1260, 370), 14.3, 16.2);
  p = s1(1260, 586);
  const fp = el('div', 'wc stag', world, '第一性原理', { left: p[0] + 'px', top: p[1] + 'px' });
  block(fp, 16.4, 23.5, 20.4, 14);
  slotCard(...s1(1260, 672), 540, 190, { title: '没说出口的问题', en: 'The one you avoid · root problem', color: 'blue', tGhost: 16.5, tFill: 20.4, tout: 23.5 });
  // ---------- station 2 : 方法 02 先质疑问题本身 ----------
  p = s2(120, 64);
  const t2 = el('div', 'wc applabel', world, `<div class="numtag">02</div><b>先质疑问题本身</b><span class="badge">PROMPT</span>`, { left: p[0] + 'px', top: p[1] + 'px' });
  block(t2, 38.55, 47.5, 1e9, 16);
  p = s2(120, 170);
  const m2 = mac(p[0], p[1], 1040, 330, '一句话提示词', 'ILLUSTRATION', 38.6, 47.5);
  const chat2 = el('div', 'chat', m2.body);
  const b3 = el('div', 'ubub lg blue', chat2); block(b3, 38.75, 47.5, 1e9, 10);
  typeSegs(b3, [[39.15, '不要默认我提出来问题的定义是对的。', 9], [41.6, '你先分析我真正想解决的底层需求，', 10], [44.0, '判断我有没有把症状当成原因、', 10], [46.0, '手段当成目标。', 9]],
    [[40.6, '不要默认'], [43.0, '底层需求']]);
  // problem breakdown — slot cards: all four slots appear as ghosts, each lights up when spoken, then dims
  slotCard(...s2(120, 530), 500, 330, { num: 1, title: '你提的问题', en: 'What you asked', color: 'blue', tGhost: 38.9, tFill: 39.6, tPast: 41.6, tout: 47.5,
    inner: `<div class="squote" data-t=".25">“我的问题是……”</div><div class="tags" style="margin-top:18px"><span class="stag grey" data-t="1.0">定义未必对</span></div>` });
  slotCard(...s2(660, 530), 500, 330, { num: 2, title: '真正想解决的', en: 'The real need', color: 'blue', tGhost: 38.98, tFill: 41.6, tPast: 44.0, tout: 47.5,
    inner: `<div class="tags"><span class="stag" data-t=".9">底层需求</span></div><div class="sbadge" data-t="1.6">先分析它</div>` });
  const ar = el('div', 'wc sarrow', world, '→', { left: s2(618, 673)[0] + 'px', top: s2(618, 673)[1] + 'px' });
  block(ar, 41.75, 47.5, 1e9, 0);
  slotCard(...s2(1220, 170), 580, 180, { title: '症状 <em>≠</em> 原因', en: 'Symptom ≠ cause', color: 'blue', tGhost: 39.06, tFill: 44.0, tPast: 46.0, tout: 47.5 });
  slotCard(...s2(1220, 370), 580, 180, { title: '手段 <em>≠</em> 目标', en: 'Means ≠ goal', color: 'blue', tGhost: 39.14, tFill: 46.0, tout: 47.5 });
}
