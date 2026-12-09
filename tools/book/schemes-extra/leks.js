// Схемы главы «Лексика» -> drill (labs.js: lkmnog, lkstat).
module.exports = h => {
  const AC = '́';
  return { drills: {
    // LK_MNOG: слово, значения, примеры [предложение, номер значения]; по 2–3 примера на слово с разными значениями
    lkmnog: C => {
      const per = [3, 3, 2, 2, 2], items = [];
      C.LK_MNOG.forEach((W, wi) => {
        const seen = new Set();
        for (const [s, mi] of W.ex) {
          if (seen.has(mi) || seen.size >= (per[wi] || 2)) continue; seen.add(mi);
          items.push({ w: s, why: 'Здесь значение ' + (mi + 1) + ': ' + W.m[mi] + '. Все значения выросли из основного — «' + W.m[0] + '».',
            steps: [{ q: 'Какое значение у слова «' + W.w + '» в этом предложении?', o: W.m, a: W.m[mi] }] });
        }
      });
      return { t: 'Одно слово — несколько значений', items: items.slice(0, 12) };
    },

    // LK_ENTRY: части словарной статьи; для каждой выбранной части — вопрос «что это?»
    lkstat: C => {
      const E = t => C.LK_ENTRY.find(e => e.t === t), name = C.LK_PART, kinds = Object.keys(name);
      const pick = [['золотой', 0], ['золотой', 1], ['золотой', 2], ['золотой', 4], ['золотой', 5], ['золотой', 12], ['идти', 3], ['идти', 6], ['чело', 1], ['бурак', 2], ['электричка', 0], ['воззрение', 2]];
      return { t: 'Словарная статья', items: pick.map(([t, i], n) => {
        const [k, text] = E(t).p[i], ki = kinds.indexOf(k), opts = [k];
        // «грамматические пометы» и «помета» легко спутать: вместе в одном вопросе не встречаются
        const twin = { gram: 'mark', mark: 'gram' }[k];
        for (let j = 1; opts.length < 4; j++) { const c = kinds[(ki + j * (2 + n % 2)) % kinds.length]; if (!opts.includes(c) && c !== twin) opts.push(c); }
        opts.sort((a, b) => kinds.indexOf(a) - kinds.indexOf(b));
        return { w: (/^[,\-]/.test(text) ? '…' : '') + text + '  (статья «' + t + '»)', why: C.LK_PART_D[k], steps: [{ q: 'Что это в словарной статье?', o: opts.map(x => name[x]), a: name[k] }] };
      }) };
    }
  } };
};
