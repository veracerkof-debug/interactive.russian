'use strict';
const U = require('./_lib-g6/util');
// «Омонимы, синонимы, антонимы»: omladder (синонимическая лестница)
module.exports = h => ({
  drills: {
    omladder: C => { const L = C.OM_LAD; if (!L) return null;
      return { t: 'Синонимическая лестница', items: L.map((it, k) => {
        const ws = it.w, n = ws.length, sh = n === 2 ? [ws[1], ws[0]] : [ws[1 + (k % 2) * 0], ws[2], ws[0]];
        const steps = [{ q: 'Какое слово самое сильное (по признаку или действию)?', o: ws.slice().reverse(), a: ws[n - 1] }];
        if (n >= 3) steps.unshift({ q: 'Какое слово самое слабое?', o: ws.slice(), a: ws[0] });
        return { w: sh.join(' · '), why: it.why.replace('Так Адамчик выстраивает этот ряд: каждое следующее слово — сильнее.', 'Каждое следующее слово ряда выражает больше недовольства, чем предыдущее.') + ' Порядок: ' + ws.join(' → ') + '.', steps };
      }) };
    }
  },
  tables: {}
});
