'use strict';
const U = require('./_lib-g6/util');
// «СПП»: sppgran (с какого слова начинается придаточная), sppplace (место придаточной и схема)
const POS = { after: 'после главной', before: 'перед главной', inside: 'внутри главной' };
module.exports = h => ({
  drills: {
    sppgran: C => { const G = C.SPP_GRAN; if (!G) return null;
      const items = G.map(([s, idx, why], k) => {
        const ws = s.split(' '), q = 'С какого слова начинается придаточная часть?', simple = 'простое предложение';
        let a, ds;
        if (idx < 0) { a = simple; ds = U.pickIdx(ws, new Set([ws.length - 1]), 3, 4, []).map(i => U.bare(ws[i])); }
        else { a = U.bare(ws[idx]); ds = [simple, ...U.pickIdx(ws, new Set([idx, ws.length - 1]), 2, 4, [a]).map(i => U.bare(ws[i]))]; }
        return { w: s, why, steps: [{ q, o: U.place(a, ds, k), a }] };
      });
      return { t: 'Границы частей', items };
    },
    sppplace: C => { const P = C.SPP_PLACE; if (!P) return null;
      const items = [];
      P.forEach((x, i) => ['after', 'before', 'inside'].forEach((pos, j) => {
        const v = x.v[pos]; if (!v) return;
        const sents = v[0].replace(/<c>,<\/c>/g, ',');
        const schemes = ['after', 'before', 'inside'].map(p => x.v[p] && x.v[p][1]).filter(Boolean);
        items.push({ w: sents, why: 'Придаточная с «' + x.k + '» стоит ' + POS[pos] + '; схема ' + v[1] + ' Запятые отделяют придаточную от главной.',
          steps: [{ q: 'Где стоит придаточная часть?', o: ['после главной', 'перед главной', 'внутри главной'], a: POS[pos] }, { q: 'Какая схема у предложения?', o: schemes, a: v[1] }] });
      }));
      return { t: 'Место придаточной', items };
    }
  },
  tables: {}
});
