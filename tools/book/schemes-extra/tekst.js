'use strict';
const U = require('./_lib-g6/util');
// «Текст»: tekkl (ключевое слово), tekvid (нарушение единства времени), tekporyad (порядок предложений)
const VERBS = { // глаголы предложения для отвлекающих вариантов (tekvid): номер примера -> слова
  0: ['пошли', 'наполнили'], 1: ['открыл', 'включил'], 2: ['отплыла', 'ждали'], 3: ['вышли', 'натянули'],
  4: ['достала', 'принялись'], 5: ['проснулись', 'грелись'], 6: ['вышел', 'закрыл'], 7: ['нашла']
};
module.exports = h => ({
  drills: {
    tekkl: C => { const D = C.TEK_TAP && C.TEK_TAP.tekkl; if (!D) return null;
      const items = D.items.map(([s, why], k) => {
        const ws = s.split(' '), tg = new Set(), low = new Set();
        ws.forEach((w, j) => { if (/\*/.test(w)) { tg.add(j); low.add(U.bare(U.plain(w)).toLowerCase()); } });
        const j0 = [...tg][0], a = U.bare(U.plain(ws[j0])), clean = ws.map(U.plain);
        const ds = U.pickIdx(clean, tg, 3, 4, [...low]).map(i => U.bare(clean[i]));
        return { s: clean.join(' '), why, a, ds, k };
      }).map(x => ({ w: x.s, why: x.why, steps: [{ q: 'Какое слово — ключевое: оно несёт тему текста?', o: U.place(x.a, x.ds, x.k), a: x.a }] }));
      return { t: D.t, items };
    },
    tekvid: C => { const D = C.TEK_TAP && C.TEK_TAP.tekvid; if (!D) return null;
      return { t: D.t, items: D.items.map(([s, fix, why], k) => {
        const ws = s.split(' '), j = ws.findIndex(w => /\*/.test(w)), a = U.bare(U.plain(ws[j]));
        return { w: U.plain(s), why: why + ' Правильно: ' + fix + '.', steps: [{ q: 'Какой глагол нарушает единство времени?', o: U.place(a, VERBS[k] || [], k), a }] };
      }) };
    },
    tekporyad: C => { const D = C.TEK_ORD && C.TEK_ORD.tekporyad; if (!D) return null;
      return { t: D.t, items: U.orderItems(D.items.filter(it => !it.eq).map(it => ({ w: '', parts: it.parts, why: it.why })), 'предложения', 430) };
    }
  },
  tables: {}
});
