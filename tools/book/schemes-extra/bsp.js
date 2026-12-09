'use strict';
const U = require('./_lib-g6/util');
// «БСП»: bpparts (границы частей), bpsvod (значение, союз-проверка, знак)
module.exports = h => ({
  drills: {
    bpparts: C => { const P = C.BP_PARTS; if (!P) return null; return { t: 'Границы частей', items: U.partsItems(P.map(([s, cuts, , why]) => ({ s, cuts, why }))) }; },
    bpsvod: C => { const S = C.BP_SVOD; if (!S) return null;
      const signs = ['запятая', 'двоеточие', 'тире'], sg = x => x.split(' ')[0];
      return { t: 'Значение и знак в БСП', items: S.map(([val, test, sign, ex, how], k) => {
        const others = S.map(x => x[0]).filter(x => x !== val), tests = S.map(x => x[1]).filter(x => x !== test);
        return { w: ex, why: 'Союз-проверка «' + test + '»; ' + how + '.', steps: [
          { q: 'Какое значение между частями?', o: U.place(val, [others[k % others.length], others[(k + 3) % others.length], others[(k + 6) % others.length]], k), a: val },
          { q: 'Какой союз можно вставить для проверки?', o: U.place(test, [tests[(k + 1) % tests.length], tests[(k + 4) % tests.length]], k + 1), a: test },
          { q: 'Какой знак между частями?', o: signs, a: sg(sign) }] };
      }) };
    }
  },
  tables: {}
});
