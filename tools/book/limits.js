/*
 * Мерки слайда для выгрузки книги (docs/book/TZ-EXPORT.md п. 2–3, 7):
 *   normalize(blocks)  — делит длинные абзацы, списки, врезки, шаги, чтобы цели ТЗ выполнялись (разметка {ex|…} {m|…} {term|…} не рвётся);
 *   addBreaks(blocks)  — ставит `break` на границах мысли (слайд теории 400–800 знаков, предел 900);
 *   slidesOf(blocks, aspect) — оценка числа слайдов (≈ 780 знаков на слайд 16:9, ≈ 375 на 9:16);
 *   violations(book)   — нарушения мягких мерок (для отчёта REPORT.md).
 */
'use strict';

const LIM = { para: 450, paraGoal: 400, list: 10, examples: 12, cell: 60, callout: 500, steps: 8, slide: 900, slideMin: 400 };

// ——— текст без разметки (для подсчёта знаков) ———
function plain(s) {
  return String(s || '')
    .replace(/\{(?:term|go)\|[^|}]*\|/g, '').replace(/\{(?:ex|m\d?)\|/g, '').replace(/\}/g, '')
    .replace(/\*\*|\/\/|__|\^\^/g, '').replace(/\\(.)/g, '$1');
}
const cellText = c => (typeof c === 'string' ? c : (c && c.text) || '');

// ——— деление текста по предложениям без разрыва разметки ———
// Точка деления допустима, когда: глубина {…} = 0 и нет открытых ** // __ ^^. Внутри обёртки {ex|…} на весь абзац
// делим «изнутри» и оборачиваем куски заново.
function splitPoints(s, seps) {
  const pts = []; let depth = 0, par = 0; const open = new Set();
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (c === '\\') { i++; continue; }
    if (c === '{') { depth++; continue; }
    if (c === '}') { depth--; continue; }
    if (c === '(') par++; else if (c === ')') par = Math.max(0, par - 1);
    const two = s.slice(i, i + 2);
    if (two === '**' || two === '//' || two === '__' || two === '^^') { if (open.has(two)) open.delete(two); else open.add(two); i++; continue; }
    if (depth === 0 && open.size === 0) {
      if (c === '\n' && seps.nl) pts.push(i + 1);
      else if (c === ' ' && i > 0 && seps.re.test(s[i - 1]) && (seps.paren ? par === 0 : !/[а-яёa-z]/.test(s[i + 1] || ''))) pts.push(i + 1);
    }
  }
  return pts;
}
// Режем только по границе предложения (следующий знак — не строчная буква: «т. е.», «»» посреди фразы не режутся); внутри длинного предложения —
// сначала по «;» и «:», затем по «,» и «—» (вне скобок), иначе предложение оказалось бы разорванным посреди мысли.
const SENT = { re: /[.!?…»"]/, nl: true }, SOFT1 = { re: /[;:]/, nl: false, paren: true }, SOFT2 = { re: /[,;:—–]/, nl: false, paren: true };
function chunksBy(s, seps, goal) {
  const pts = splitPoints(s, seps); if (!pts.length) return [s];
  const pieces = []; let last = 0;
  for (const p of pts.concat([s.length])) { if (p > last) { pieces.push(s.slice(last, p)); last = p; } }
  const out = []; let cur = '';
  for (const p of pieces) {
    if (cur && plain(cur + p).trim().length > goal) { out.push(cur); cur = p; } else cur += p;
  }
  if (cur) out.push(cur);
  return out.map(x => x.replace(/^\s+|\s+$/g, '')).filter(Boolean);
}
function splitText(text, goal = LIM.paraGoal, force = false) {
  if (!force && plain(text).length <= LIM.para) return [text];
  // обёртка на весь текст: {ex|…}
  const m = text.match(/^\{ex\|([\s\S]*)\}$/);
  if (m && wholeWrap(text)) return splitText(m[1], goal, force).map(x => '{ex|' + x + '}');
  // хвост-обёртка после короткого начала: «**Образец.** {ex|…}» — делим внутренность обёртки, начало остаётся при первом куске
  const k = text.indexOf('{ex|');
  if (k > 0 && k < 160 && text.endsWith('}') && wholeWrap(text.slice(k)) && !/[{}]/.test(text.slice(0, k).replace(/\\./g, ''))) {
    const inner = text.slice(k + 4, -1), head = text.slice(0, k);
    return splitText(inner, Math.min(goal, Math.ceil(plain(text).length / 2) + 20), true).map((x, i) => (i === 0 ? head : '') + '{ex|' + x + '}');
  }
  let parts = chunksBy(text, SENT, goal);
  parts = parts.flatMap(p => plain(p).length > LIM.para ? chunksBy(p, SOFT1, goal) : [p]);
  parts = parts.flatMap(p => plain(p).length > LIM.para ? chunksBy(p, SOFT2, goal) : [p]);
  // слишком короткий хвост приклеиваем к предыдущему, если влезает
  for (let i = parts.length - 1; i > 0; i--) if (plain(parts[i]).length < 80 && plain(parts[i - 1] + ' ' + parts[i]).length <= LIM.para) { parts[i - 1] += ' ' + parts[i]; parts.splice(i, 1); }
  return parts;
}
// {ex|…} в начале закрывается именно последней скобкой
function wholeWrap(t) { let d = 0; for (let i = 0; i < t.length; i++) { if (t[i] === '\\') { i++; continue; } if (t[i] === '{') d++; else if (t[i] === '}') { d--; if (d === 0 && i < t.length - 1) return false; } } return d === 0; }

function chunkN(items, max) { const k = Math.ceil(items.length / max), size = Math.ceil(items.length / k), out = []; for (let i = 0; i < items.length; i += size) out.push(items.slice(i, i + size)); return out; }

// ——— вес блока в «знаках» ———
function weight(b) {
  if (!b) return 0;
  switch (b.type) {
    case 'paragraph': case 'heading': return plain(b.text).length;
    case 'list': case 'examples': return (b.items || []).reduce((s, x) => s + plain(typeof x === 'string' ? x : x.text).length + 20, 0);
    case 'table': return (b.rows || []).reduce((s, r) => s + r.reduce((q, c) => q + plain(cellText(c)).length + 8, 0), 0) + 120;
    case 'callout': return (b.blocks || []).reduce((s, x) => s + weight(x), 0) + 60;
    case 'steps': return (b.items || []).reduce((s, x) => s + plain(x.text).length + 30, 0);
    case 'columns': return (b.cols || []).reduce((s, c) => s + (c.blocks || []).reduce((q, x) => q + weight(x), 0), 0);
    case 'scheme': case 'drill': return 700;
    case 'interactive': return 200;
    default: return 100;
  }
}

// ——— деление блоков по меркам ———
function normBlock(b) {
  switch (b.type) {
    case 'paragraph': return splitText(b.text).map(t => ({ type: 'paragraph', text: t }));
    case 'list': case 'examples': {
      const max = b.type === 'list' ? LIM.list : LIM.examples;
      const items = (b.items || []).flatMap(it => typeof it === 'string' && plain(it).length > 3000 ? splitText(it) : [it]);
      if (items.length <= max) return [{ ...b, items }];
      return chunkN(items, max).map(g => ({ ...b, items: g }));
    }
    case 'steps': {
      if ((b.items || []).length <= LIM.steps) return [b];
      return chunkN(b.items, LIM.steps).map(g => ({ ...b, items: g }));
    }
    case 'callout': {
      const inner = (b.blocks || []).flatMap(x => x.type === 'callout' ? [x] : normBlock(x));
      const total = inner.reduce((s, x) => s + weight(x), 0);
      if (total + 60 <= LIM.callout) return [{ ...b, blocks: inner }];
      const groups = []; let cur = [], w = 60;
      for (const x of inner) { const wx = weight(x); if (cur.length && w + wx > LIM.callout) { groups.push(cur); cur = []; w = 60; } cur.push(x); w += wx; }
      if (cur.length) groups.push(cur);
      // «хвост» из одного короткого блока приклеиваем обратно, если враз не превысит предел заметно
      return groups.map((g, i) => {
        const o = { type: 'callout', kind: b.kind, blocks: g };
        if (b.title) o.title = b.title;
        return o;
      });
    }
    default: return [b];
  }
}
function normalize(list) { return list.flatMap(normBlock); }

// ——— разрывы слайдов ———
// Мерка — строки слайда 16:9 (BL ≈ 900 знаков, предел ТЗ). `break` ставится там, где новая мысль всё равно не влезла бы на этот слайд
// (бесплатно), либо перед подзаголовком/шагами/схемой, когда слайд уже заполнен больше чем наполовину (ТЗ п. 3: перед h2 и steps).
const BL = 18, HALF_H = 0.75;
// «Висящая» вводная строка: абзац на «:» или только жирная строка-подзаголовок. После неё `break` ставить нельзя — он переносится перед ней.
const isHang = b => b && b.type === 'paragraph' && (/:\s*$/.test(b.text) || /^\*\*[^*]+\*\*$/.test(b.text.trim()));
function addBreaks(list) {
  const out = []; let used = 0, chars = 0;
  const brk = () => {
    let k = out.length; while (k > 0 && isHang(out[k - 1])) k--;
    if (k < out.length) {   // вводная строка(и) на конце: break — перед ними (если они и так в начале слайда, break не ставим)
      if (k > 0 && out[k - 1].type !== 'break') out.splice(k, 0, { type: 'break' });
      used = out.slice(k).reduce((q, x) => q + linesOf(x, 56), 0); chars = out.slice(k).reduce((q, x) => q + tchars(x), 0); return;
    }
    if (out.length && out[out.length - 1].type !== 'break') out.push({ type: 'break' }); used = 0; chars = 0;
  };
  for (let i = 0; i < list.length; i++) {
    const b = list[i], h = linesOf(b, 56), prev = out[out.length - 1];
    if (b.type === 'break') { brk(); continue; }
    const afterHeading = prev && prev.type === 'heading';
    const own = b.type === 'scheme' || b.type === 'drill';
    if (used > 0 && !afterHeading) {
      const need = b.type === 'heading' && list[i + 1] ? h + Math.min(linesOf(list[i + 1], 56), 6) : h;
      if (own || b.type === 'steps') brk();
      else if (b.type === 'heading' && (used >= BL * HALF_H || used + need > BL || b.level === 1 || chars >= 500)) brk();
      else if (b.type !== 'paragraph' && h <= BL && used + h > BL) brk();
      else if (chars > 0 && chars + tchars(b) > LIM.slide) brk();   // слайд теории между break — не больше 900 знаков
    }
    out.push(b); used += h; chars += tchars(b);
    if (own) brk(); else if (used > BL) used = used % BL;
  }
  while (out.length && out[out.length - 1].type === 'break') out.pop();
  return out;
}

// ——— оценка числа слайдов ———
// калибровка: настоящий BookPaginator на выгрузке 5.12 дал медиану 10 и максимум 20 слайдов 16:9; эта оценка при 14 строках давала 13 и 25, отсюда 18
const ASPECT = { '16:9': { lines: 18, cpl: 56 }, '9:16': { lines: 19, cpl: 25 } };
function linesOf(b, cpl) {
  const ln = (s, w) => plain(s).split('\n').reduce((q, t) => q + Math.max(1, Math.ceil(t.length / w)), 0);
  switch (b.type) {
    case 'heading': return ln(b.text, cpl * (b.level === 1 ? 0.7 : 0.8)) + 1;
    case 'paragraph': return ln(b.text, cpl) + 0.4;
    case 'list': case 'examples': return (b.items || []).reduce((s, x) => s + ln(typeof x === 'string' ? x : x.text, cpl - 3), 0) + 0.4;
    case 'table': { const n = Math.max(1, (b.head || (b.rows[0] || [])).length); const w = Math.max(8, cpl / n);
      return ((b.head && b.head.length ? 1 : 0) + (b.rows || []).reduce((s, r) => s + Math.max(...r.map(c => ln(cellText(c), w))), 0)) * 0.9 + 0.5; }
    case 'callout': return (b.blocks || []).reduce((s, x) => s + linesOf(x, cpl - 4), 0) + 2;
    case 'steps': return (b.items || []).reduce((s, x) => s + ln(x.text, cpl - 4), 0) + 0.3 * (b.items || []).length;
    case 'columns': return Math.max(1, ...(b.cols || []).map(c => (c.blocks || []).reduce((s, x) => s + linesOf(x, cpl / (b.cols.length || 1)), 0)));
    case 'scheme': case 'drill': return 12;
    case 'image': return 9;
    case 'interactive': return 6;
    default: return 2;
  }
}
// greedy-раскладка: break — новый слайд; абзац и список делятся по строкам; остальные блоки целиком, пока помещаются
function slidesOf(blocks, aspect = '16:9') {
  const { lines: L, cpl } = ASPECT[aspect]; let slides = 0, used = 0, open = false;
  for (const b of blocks) {
    if (b.type === 'break') { open = false; used = 0; continue; }
    const h = linesOf(b, cpl);
    if (!open) { slides++; open = true; used = 0; }
    if (used + h <= L) { used += h; continue; }
    if (h <= L && b.type !== 'paragraph') { slides++; used = h; continue; }      // целый блок — на следующий слайд
    // делится по строкам
    let rest = h - (L - used); slides++;
    while (rest > L) { slides++; rest -= L; }
    used = rest;
    if (b.type === 'scheme' || b.type === 'drill') used = L;
  }
  return slides;
}
// знаки текста блока без служебной добавки (для проверки «слайд ≤ 900 знаков»)
function tchars(b) {
  switch (b.type) {
    case 'paragraph': case 'heading': return plain(b.text).length;
    case 'list': case 'examples': return (b.items || []).reduce((s, x) => s + plain(typeof x === 'string' ? x : x.text).length, 0);
    case 'table': return (b.rows || []).reduce((s, r) => s + r.reduce((q, c) => q + plain(cellText(c)).length, 0), 0);
    case 'callout': return (b.blocks || []).reduce((s, x) => s + tchars(x), 0) + plain(b.title).length;
    case 'steps': return (b.items || []).reduce((s, x) => s + plain(x.text).length, 0);
    default: return 0;
  }
}

// ——— Итоговая раскладка по слайдам (после вставки упражнений и тестов) ———
// Слайд — одна мысль ≈ 600 знаков (потолок ≈ 800). Берём «ленту» блоков между блоками-одиночками и делим динамическим программированием:
// у каждой группы цена = постоянная (лишний слайд — дорого) + отклонение от 600 знаков + штраф за перебор; перед h1/h2 разрез выгоден;
// после заголовка или вводной строки на «:» разрезать нельзя. Упражнение и тесты — на своём слайде; схема/тренажёр — со своей вводной строкой.
const SOLO = new Set(['scheme', 'drill', 'interactive']), PRACT = new Set(['exercise', 'quiz']);
const SL = { ideal: 560, soft: 760, fixed: 75000 };
function splitBig(b, max) {
  // ровное деление: сначала число частей, затем равный вес — без «хвоста» из одной строки
  const cut = (arr, wt, maxN = 1e9) => {
    const ws = arr.map(wt), tot = ws.reduce((a, b) => a + b, 0), k = Math.max(Math.ceil(tot / max), Math.ceil(arr.length / maxN), 1), tgt = tot / k;
    const out = []; let cur = [], w = 0;
    arr.forEach((x, i) => { const left = arr.length - i; if (cur.length && out.length < k - 1 && (w + ws[i] / 2 > tgt || left <= k - out.length - 1)) { out.push(cur); cur = []; w = 0; } cur.push(x); w += ws[i]; });
    if (cur.length) out.push(cur); return out;
  };
  if (weight(b) <= max && !(b.type === 'table' && (b.rows || []).length > 8)) return [b];
  if (b.type === 'list' || b.type === 'examples' || b.type === 'steps') {
    const groups = cut(b.items || [], x => plain(typeof x === 'string' ? x : x.text).length + 20);
    return groups.length > 1 ? groups.map(g => ({ ...b, items: g })) : [b];
  }
  if (b.type === 'table') {
    const groups = cut(b.rows || [], r => r.reduce((q, c) => q + plain(cellText(c)).length + 8, 0), 8);
    return groups.length > 1 ? groups.map(g => ({ ...b, rows: g })) : [b];
  }
  return [b];
}
function layout(list) {
  const flat = list.filter(b => b.type !== 'break');
  const slides = [];
  let run = [], pend = [];
  const hangTail = arr => { let k = arr.length; while (k > 0 && (arr[k - 1].type === 'heading' || isHang(arr[k - 1]))) k--; return k; };
  const flushRun = () => {
    if (!run.length) return;
    const blocks = run.flatMap(b => splitBig(b, SL.soft - 100));
    const n = blocks.length, w = blocks.map(weight), pre = [0]; w.forEach((x, i) => pre.push(pre[i] + x));
    const lead = j => { const a = blocks[j - 1], nx = blocks[j]; return a && nx && a.type === 'paragraph' && plain(a.text).length <= 260 && ['table', 'list', 'examples', 'steps'].includes(nx.type); };
    const forbid = j => j > 0 && (blocks[j - 1].type === 'heading' || isHang(blocks[j - 1]) || lead(j));
    const dp = Array(n + 1).fill(Infinity), from = Array(n + 1).fill(0); dp[0] = 0;
    for (let i = 1; i <= n; i++) for (let j = i - 1; j >= 0; j--) {
      const sz = pre[i] - pre[j]; if (sz > SL.soft * 1.6 && j < i - 1) break;
      if (forbid(j) || (i < n && forbid(i))) continue;
      const first = blocks[j];
      const bonus = first.type === 'heading' ? (first.level === 1 ? 70000 : 40000) : 0;
      const cost = SL.fixed + (SL.ideal - sz) ** 2 + (sz > SL.soft ? (sz - SL.soft) ** 2 * 20 : 0) - bonus;
      if (dp[j] + cost < dp[i]) { dp[i] = dp[j] + cost; from[i] = j; }
    }
    if (!isFinite(dp[n])) { slides.push(blocks); run = []; return; }
    const cuts = []; for (let i = n; i > 0; i = from[i]) cuts.push([from[i], i]);
    cuts.reverse().forEach(([a, b]) => slides.push(blocks.slice(a, b))); run = [];
  };
  let practRun = null;
  for (const b of flat) {
    if (PRACT.has(b.type)) {
      const k = hangTail(run); pend = run.splice(k); flushRun();
      if (practRun) practRun.push(b); else { practRun = [...pend, b]; pend = []; slides.push(practRun); }
      continue;
    }
    practRun = null;
    if (SOLO.has(b.type)) { const k = hangTail(run); pend = run.splice(k); flushRun(); slides.push([...pend, b]); pend = []; continue; }
    if (pend.length) { run.unshift(...pend); pend = []; }
    run.push(b);
  }
  flushRun();
  const out = []; slides.forEach((sl, i) => { if (i) out.push({ type: 'break' }); out.push(...sl); });
  return out;
}

const fullSection = l => (l.sections || []).find(s => s.kind === 'full');

// ——— нарушения мягких мерок ———
function violations(book) {
  const v = { para: [], list: [], examples: [], cell: [], callout: [], steps: [], slide: [], slidesWide: [], slidesTall: [] };
  const per = [];
  for (const c of book.chapters || []) for (const l of c.lessons || []) {
    for (const s of l.sections || []) {
      const walk = (bl, p) => bl.forEach((b, i) => {
        const at = `${l.id} [${s.kind}] #${i}${p}`;
        if (b.type === 'paragraph' && plain(b.text).length > LIM.para) v.para.push(at + ' ' + plain(b.text).length);
        else if (b.type === 'list' && b.items.length > LIM.list) v.list.push(at + ' ' + b.items.length);
        else if (b.type === 'examples' && b.items.length > LIM.examples) v.examples.push(at + ' ' + b.items.length);
        else if (b.type === 'table') { const m = Math.max(0, ...b.rows.flat().map(x => plain(cellText(x)).length)); if (m > LIM.cell) v.cell.push(at + ' ' + m); }
        else if (b.type === 'callout') { const w = b.blocks.reduce((q, x) => q + (['paragraph'].includes(x.type) ? plain(x.text).length : weight(x)), 0) + (b.title ? plain(b.title).length : 0); if (w > LIM.callout) v.callout.push(at + ' ' + w); }
        else if (b.type === 'steps' && b.items.length > LIM.steps) v.steps.push(at + ' ' + b.items.length);
      });
      walk(s.blocks, '');
      // слайды теории между break
      let acc = 0, start = 0;
      s.blocks.forEach((b, i) => { if (b.type === 'break') { acc = 0; start = i + 1; } else { acc += tchars(b); if (acc > LIM.slide && b.type !== 'scheme' && b.type !== 'drill' && i > start) { v.slide.push(`${l.id} [${s.kind}] #${start}–${i} ${acc}`); acc = -1e9; } } });
    }
    const f = fullSection(l);
    const w = f ? slidesOf(f.blocks, '16:9') : 0, t = f ? slidesOf(f.blocks, '9:16') : 0;
    per.push({ id: l.id, ch: c.id, wide: w, tall: t });
    if (w > 20) v.slidesWide.push(`${l.id} ${w}`);
    if (t > 36) v.slidesTall.push(`${l.id} ${t}`);
  }
  const med = a => { const s = a.slice().sort((x, y) => x - y); return s.length ? s[Math.floor(s.length / 2)] : 0; };
  const wide = per.map(p => p.wide), tall = per.map(p => p.tall);
  return { v, per, slides: { wideMedian: med(wide), wideMax: Math.max(0, ...wide), tallMedian: med(tall), tallMax: Math.max(0, ...tall), wideOver20: wide.filter(x => x > 20).length, tallOver36: tall.filter(x => x > 36).length } };
}
module.exports = { layout, isHang, LIM, plain, weight, normalize, addBreaks, slidesOf, violations, splitText };

if (require.main === module) {
  const b = JSON.parse(require('fs').readFileSync(process.argv[2], 'utf8')), r = violations(b);
  console.log(JSON.stringify({ slides: r.slides, counts: Object.fromEntries(Object.entries(r.v).map(([k, a]) => [k, a.length])) }));
}
