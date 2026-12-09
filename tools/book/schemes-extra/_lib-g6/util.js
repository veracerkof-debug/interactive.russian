'use strict';
// Общие помощники для адаптеров схем (drill/scheme) глав: слова предложения, расстановка вариантов, порядок, границы частей.
const bare = w => String(w).replace(/[.,;:!?«»"()…]+/g, '').replace(/^[—–-]$/, '').trim();
const plain = s => String(s).replace(/\*/g, '');
// ответ ставится на позицию k % (n+1) среди отвлекающих (без повторов, регистр не различается)
function place(a, ds, k) {
  const seen = new Set([a.toLowerCase()]), o = [];
  for (const d of ds) { const key = d.toLowerCase(); if (!d || seen.has(key)) continue; seen.add(key); o.push(d); }
  o.splice(k % (o.length + 1), 0, a); return o;
}
// n индексов слов, равномерно, из допустимых (не из avoid), слова не короче minLen; без повторов по тексту
function pickIdx(ws, avoid, n, minLen, taken) {
  const seen = new Set((taken || []).map(x => x.toLowerCase()));
  for (const ml of [minLen, 2, 1]) {
    const c = []; ws.forEach((w, i) => { const b = bare(w); if (!avoid.has(i) && b.length >= ml && !seen.has(b.toLowerCase())) { seen.add(b.toLowerCase()); c.push(i); } });
    if (c.length >= Math.min(n, 2) || ml === 1) { if (c.length <= n) return c; const out = []; for (let i = 0; i < n; i++) out.push(c[Math.floor(i * c.length / n)]); return out; }
    for (const i of c) seen.delete(bare(ws[i]).toLowerCase());
  }
  return [];
}
// «нажми слово» -> drill: items [{s, idx (номер слова с нуля), why}] -> шаг «какое слово …?»
function wordStep(items, q, k0) {
  return items.map((it, k) => {
    const ws = it.s.split(' '), a = bare(ws[it.idx]), ds = pickIdx(ws, new Set([it.idx, ...(it.skip || [])]), 3, 4, [a]).map(i => bare(ws[i]));
    return { w: it.s, why: it.why, steps: [{ q, o: place(a, ds, k + (k0 || 0)), a }] };
  });
}
// порядок: items [{w, parts, why}] -> drill (части показаны вперемешку, вопросы — какой номер у первой/второй/последней)
function perm(n, k) {
  if (n === 2) return k % 2 ? [0, 1] : [1, 0]; // pos[j] — место части j
  let m = [2, 3, 4, 5].find(x => x % n !== 1 && gcd(x, n) === 1) || 2, off = k % n, p = [];
  for (let j = 0; j < n; j++) p.push((j * m + off) % n);
  if (p.every((v, j) => v === j)) p = p.map(v => (v + 1) % n);
  return p;
}
const gcd = (a, b) => b ? gcd(b, a % b) : a;
function orderItems(items, unit, maxW) {
  const out = [];
  items.forEach((it, k) => {
    const n = it.parts.length, p = perm(n, k), shown = []; // shown[место] = часть
    p.forEach((pos, j) => shown[pos] = it.parts[j]);
    const w = (it.w ? it.w + ': ' : '') + shown.map((t, i) => (i + 1) + ') ' + t).join(' / ');
    if (w.length > (maxW || 420)) return;
    const nums = Array.from({ length: n }, (_, i) => String(i + 1)), no = j => String(p[j] + 1);
    const steps = [{ q: 'Какой номер у ' + unit + ', которое идёт первым?', o: nums, a: no(0) }];
    if (n >= 4) steps.push({ q: 'Какой номер у ' + unit + ', которое идёт вторым?', o: nums, a: no(1) });
    steps.push({ q: 'Какой номер у ' + unit + ', которое идёт последним?', o: nums, a: no(n - 1) });
    out.push({ w, why: it.why, steps });
  });
  return out;
}
// границы частей: items [{s, cuts, why}] (cuts — номера слов, после которых граница)
const NUMW = ['нет, предложение простое', 'одна', 'две', 'три', 'четыре'];
function partsItems(items) {
  return items.map((it, k) => {
    const ws = it.s.split(' '), c = it.cuts, steps = [{ q: 'Сколько границ между частями?', o: NUMW.slice(0, Math.max(3, c.length + 2)), a: NUMW[c.length] }];
    if (c.length) {
      const a = 'после «' + bare(ws[c[0]]) + '»', avoid = new Set([...c, ws.length - 1]);
      const ds = pickIdx(ws, avoid, 3, 3, [bare(ws[c[0]])]).map(i => 'после «' + bare(ws[i]) + '»');
      steps.push({ q: c.length > 1 ? 'После какого слова проходит первая граница?' : 'После какого слова проходит граница?', o: place(a, ds, k), a });
    }
    return { w: it.s, why: it.why, steps };
  });
}
// ячейки таблицы: взять сначала из списка через запятую столько слов, сколько влезает в max знаков
function fit(s, max, vis, fm) {
  const parts = String(s).split(/,\s*/); let out = '';
  for (const p of parts) { const t = out ? out + ', ' + p : p; if (vis(fm(t, { gap: false })) <= max) out = t; else break; }
  return out || parts[0];
}
module.exports = { bare, plain, place, pickIdx, wordStep, orderItems, partsItems, fit, NUMW };
