// Схемы главы «Произношение» -> drill (labs.js: pzvow, pzsil).
module.exports = h => {
  const AC = '́', ORD = n => n + '-я';
  const spread = (a, n) => a.length <= n ? a : Array.from({ length: n }, (_, i) => a[Math.floor(i * a.length / n)]);
  return { drills: {
    // PZ_VOW: [слово, индекс ударной буквы, [[индекс, звук, почему]…], транскрипция]
    pzvow: C => ({ t: 'Гласные без ударения', items: C.PZ_VOW.map(([w, st, vs, tr]) => {
      const shown = [...w].map((c, j) => j === st && c !== 'ё' ? c + AC : c).join('');
      const base = ['[а]', '[и]', '[ы]', '[о]'];
      return { w: shown, why: tr + ' — ' + [...new Set(vs.map(v => v[2]))].join('; ') + '.',
        steps: vs.map(([j, r]) => ({ q: 'Какой звук на месте буквы «' + w[j] + '» (' + ORD(j + 1) + ' буква, без ударения)?', o: base.includes(r) ? base : base.slice(0, 3).concat([r]), a: r })) };
    }) }),

    // PZ_SIL: [слово, индекс непроизносимой буквы, правило]
    pzsil: C => ({ t: 'Какая буква молчит?', items: spread(C.PZ_SIL, 12).map(([w, k, why]) => {
      const idx = [k - 1, k, k + 1, k + 2].filter(j => j >= 0 && j < w.length);
      const lab = j => w[j] + ' — ' + (j + 1) + '-я буква';
      return { w, why, steps: [{ q: 'Какая буква пишется, но не произносится?', o: idx.map(lab), a: lab(k) }] };
    }) }),
  } };
};
