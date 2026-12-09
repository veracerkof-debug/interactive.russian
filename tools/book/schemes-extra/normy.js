'use strict';
const U = require('./_lib-g6/util');
// «Грамматические нормы»: nmnum (склонение составных числительных), nmfix (слово с нарушением нормы)
module.exports = h => ({
  drills: {
    nmfix: C => { const F = C.NM_FIX; if (!F) return null;
      return { t: 'Найти слово с ошибкой', items: U.wordStep(F.map(([s, idx, right, why]) => ({ s, idx, why: why + ' Правильно: ' + right + '.' })), 'В каком слове нарушена норма?') };
    }
  },
  tables: {
    nmnum: C => { const cases = C.NM_CASES, form = C.nmForm, pre = C.nmPre; if (!cases || !form || !pre) return null;
      const nums = [2, 4, 40, 90, 100, 245, 378, 500, 672, 999], variants = [];
      for (const n of nums) {
        const rows = cases.map((c, i) => [h.esc(c.replace(/\s*\(.*\)/, '')), h.esc(pre(n, i) + form(n, i))]);
        if (rows.every(r => h.vis(r[1]) <= 24)) variants.push({ id: 'n' + n, label: String(n), head: ['Падеж', 'Форма'], rows });
      }
      return { title: 'Склонение числительных', reveal: 'rows', variants, note: 'В составном количественном числительном изменяется каждое слово.' };
    }
  }
});
