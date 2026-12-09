'use strict';
const U = require('./_lib-g6/util');
// «Лексические нормы»: lxlish (лишнее слово)
module.exports = h => ({
  drills: {
    lxlish: C => { const D = C.LX_TAP && C.LX_TAP.lxlish; if (!D) return null;
      // «старый ветеран» убран: ветеран не обязательно старый (молодой ветеран), ответ не однозначен
      const items = D.items.filter(([s]) => !/старый ветеран/.test(s)).map(([s, why], k) => {
        const ws = s.split(' '), j = ws.findIndex(w => /\*/.test(w)), clean = ws.map(U.plain), a = U.bare(clean[j]);
        const ds = U.pickIdx(clean, new Set([j, clean.length - 1]), 3, 4, [a]).map(i => U.bare(clean[i]));
        return { w: clean.join(' '), why, steps: [{ q: 'Какое слово лишнее (его смысл уже есть в соседнем)?', o: U.place(a, ds, k), a }] };
      });
      return { t: D.t, items };
    }
  },
  tables: {}
});
