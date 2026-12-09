'use strict';
const U = require('./_lib-g6/util');
// «Грамматические нормы»: nmnum (склонение составных числительных), nmfix (слово с нарушением нормы)
module.exports = h => ({
  drills: {
    nmfix: C => { const F = C.NM_FIX; if (!F) return null;
      // «выше него» убрано: в живой литературной речи допускают оба варианта
      const items = U.wordStep(F.filter(([s]) => !/выше него/.test(s)).map(([s, idx, right, why]) => ({ s, idx, why: why + ' Правильно: ' + right + '.' })), 'В каком слове нарушена норма?');
      // «двое девочек»: после замены двое → две слово «девочек» тоже менялось бы (две девочки) — убираем его из вариантов
      items.forEach(it => { if (/было двое девочек/.test(it.w)) { it.why = 'С названиями лиц женского пола — две. Правильно: две девочки.'; it.steps[0].o = ['кружке', 'двое', 'было', 'Казани']; } });
      return { t: 'Найти слово с ошибкой', items };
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
