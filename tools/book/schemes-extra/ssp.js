'use strict';
const U = require('./_lib-g6/util');
// «ССП»: ssparts (границы частей), sssvod (союзы: группа и знак)
const PICK = [0, 2, 3, 4, 5, 8, 9, 11, 14, 16, 17, 18];
module.exports = h => ({
  drills: {
    ssparts: C => { const P = C.SS_PARTS; if (!P) return null; return { t: 'Границы частей', items: U.partsItems(P.map(([s, cuts, , why]) => ({ s, cuts, why }))) }; },
    sssvod: C => { const S = C.SS_SVOD; if (!S) return null;
      const groups = [...new Set(S.map(x => x[1]))], signs = [...new Set(S.map(x => x[4]).filter(x => x.length <= 38))];
      const items = PICK.map((i, k) => S[i]).filter(Boolean).map((x, k) => {
        const [u, g, rel, ex, sign] = x;
        const steps = [{ q: 'К какой группе относится союз «' + u + '»?', o: U.place(g, groups.filter(y => y !== g).slice((k * 2) % 3, (k * 2) % 3 + 3), k), a: g }];
        if (sign.length <= 38) steps.push({ q: 'Какой знак ставится?', o: U.place(sign, signs.filter(y => y !== sign).slice(k % 3, k % 3 + 2), k + 1), a: sign });
        return { w: ex, why: 'Союз «' + u + '»: ' + g + '; отношения — ' + rel + '.', steps };
      });
      return { t: 'Союзы в ССП', items };
    }
  },
  tables: {}
});
