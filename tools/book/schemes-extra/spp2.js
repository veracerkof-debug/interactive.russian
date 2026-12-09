'use strict';
const U = require('./_lib-g6/util');
// «СПП с несколькими придаточными»: smparent (родитель придаточной)
module.exports = h => ({
  drills: {
    smparent: C => { const P = C.SPM_PAR; if (!P) return null;
      const items = P.map(([s, cl, parent, why], k) => {
        const i = s.indexOf(cl); if (i < 0) return null;
        const w = s.slice(0, i) + '*' + cl + '*' + s.slice(i + cl.length), whole = 'вся главная часть';
        const outside = (s.slice(0, i) + ' ' + s.slice(i + cl.length)).split(' ').filter(Boolean);
        const a = parent === '' ? whole : parent;
        let ds = U.pickIdx(outside, new Set(), 3, 4, [a]).map(j => U.bare(outside[j])).filter(x => x.toLowerCase() !== a.toLowerCase());
        if (parent === '' && /^Мы вернулись домой/.test(s)) ds = ['домой', 'раньше', 'Мы']; // «вернулись» убрано: сказуемое тоже можно принять за слово, от которого задан вопрос
        return { w, why, steps: [{ q: 'От какого слова задан вопрос к выделенной придаточной?', o: U.place(a, parent === '' ? ds : [whole, ...ds.slice(0, 2)], k), a }] };
      }).filter(Boolean);
      return { t: 'Родитель придаточной', items };
    }
  },
  tables: {}
});
