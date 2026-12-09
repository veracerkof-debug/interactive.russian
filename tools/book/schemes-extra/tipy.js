'use strict';
const U = require('./_lib-g6/util');
// «Типы речи»: tpseq (порядок событий), tpplan (порядок работы)
module.exports = h => ({
  drills: {
    tpseq: C => { const D = C.TP_ORD && C.TP_ORD.tpseq; if (!D) return null; return { t: D.t, items: U.orderItems(D.items, 'предложения', 430) }; },
    tpplan: C => { const D = C.TP_ORD && C.TP_ORD.tpplan; if (!D) return null; return { t: D.t, items: U.orderItems(D.items, 'шага', 430).map(it => ({ ...it, steps: it.steps.map(s => ({ ...s, q: s.q.replace('шага, которое', 'шага, который') })) })) }; }
  },
  tables: {}
});
