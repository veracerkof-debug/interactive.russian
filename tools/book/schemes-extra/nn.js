// Схемы главы «Н и НН» -> drill / scheme (labs.js: morph, tree, chain, short, adv, nouns).
module.exports = h => {
  const spread = (a, n) => a.length <= n ? a : Array.from({ length: n }, (_, i) => a[Math.floor(i * a.length / n)]);
  // короткие подписи вариантов: длинные («Действие (кем? чем?), состояние или есть дополнение», «Нет (в кованый, жёваный…») при выгрузке обрезались бы посреди мысли
  const SHORT = { 'Действие (кем? чем?), состояние или есть дополнение': 'Действие или состояние', 'Нет (в кованый, жёваный -ов-, -ев- — часть корня)': 'Нет' };
  const sh = x => SHORT[x.split(':')[0].trim()] || x.split(':')[0].trim();
  // последний «н/нн» слова заменяется пропуском
  const gap = w => { const m = [...w.matchAll(/н+/g)].pop(); return w.slice(0, m.index) + '_' + w.slice(m.index + m[0].length); };
  const hiN = w => { const m = w.match(/^(\S*?)(нн|н)(ый|ая|ое|ые|ой)(?=\s|$)/); return m ? h.esc(m[1]) + '{m|' + m[2] + '}' + h.esc(m[3] + w.slice(m[0].length)) : h.esc(w); };

  return {
    drills: {
      tree: C => {
        const items = [];
        for (const [word, path, wgap] of C.TWORDS) {
          if (path.length > 5) continue;
          let cur = 'start'; const steps = [];
          for (const j of path) { const n = C.TREE[cur]; steps.push({ q: n.q, o: n.o.map(x => sh(x[0])), a: sh(n.o[j][0]) }); cur = n.o[j][1]; }
          const r = C.TREE[cur];
          items.push({ w: wgap, why: (r.r === 'н' ? 'Одна н. ' : r.r === 'нн' ? 'Две н. ' : '') + r.t, steps });
        }
        return { t: 'Схема: н или нн', items };
      },

      nouns: C => ({ t: 'Одна н или две?', items: spread(C.NOUNS, 12).map(([w, a, why]) => ({
        w: gap(w), why: w + ' — ' + (a === 'н' ? 'одна н' : 'две н') + ' (' + why + ').', steps: [{ q: 'Одна н или две?', o: ['н', 'нн'], a }] })) }),

      short: C => ({ t: 'Действие, состояние или качество?', items: C.NSHORT.map(([s, a, kind, why]) => {
        const cat = /качество|существительного/.test(kind) ? 'качество' : /состояние/.test(kind) ? 'состояние' : 'действие';
        return { w: s, why, steps: [
          { q: 'Что называет слово с пропуском?', o: ['действие или состояние', 'постоянное качество'], a: cat === 'качество' ? 'постоянное качество' : 'действие или состояние' },
          { q: 'Сколько н пишется?', o: ['н', 'нн'], a }] };
      }) }),

      adv: C => {
        const items = [];
        for (const [word, p, n] of C.NADV) for (const [y, a, kind] of [[p, 'н', 'краткое причастие'], [n, 'нн', 'наречие']])
          items.push({ w: y[0], why: word + ': ' + y[1] + '.', steps: [
            { q: 'Что это за слово?', o: ['краткое причастие', 'наречие'], a: kind },
            { q: 'Сколько н пишется?', o: ['н', 'нн'], a }] });
        return { t: 'Наречие или краткое причастие?', items };
      }
    },
    tables: {
      morph: C => ({ title: 'Из чего сделано слово', reveal: 'rows',
        layers: [{ id: 'suf', label: 'Суффикс', kind: 'highlight', level: 1, default: false }, { id: 'res', label: 'Итог: н или нн', kind: 'highlight', level: 2, default: false }],
        variants: C.MORPH.slice(0, 12).map(([w, base, suf, end, a, why], i) => ({ id: 'v' + (i + 1), label: w, d: why,
          head: ['Часть слова', 'Что это'],
          rows: [['Слово', h.esc(base + suf + end)], ['Основа', h.esc(base)], ['Суффикс', '{m|' + h.esc('-' + suf + '-') + '}'], ['Окончание', h.esc('-' + end)], ['Пишется', '{m2|' + a + '}']] })),
        note: 'Одна н — суффикс -ан-, -ян-, -ин-; две н — основа на н плюс -н-, суффиксы -онн-, -енн-.' }),

      chain: C => ({ title: 'Одно слово — пять форм', reveal: 'rows',
        layers: [{ id: 'n', label: 'Буква н / нн', kind: 'highlight', level: 1, default: false }],
        variants: Object.entries(C.CHAIN).map(([v, f], i) => ({ id: 'v' + (i + 1), label: v, head: ['Форма', 'Слово', 'Пишется'],
          rows: ['Прилагательное', 'С приставкой не-', 'Сложное слово', 'С зависимым словом', 'С приставкой'].map((r, k) => [r, hiN(f[k]), k < 3 ? 'н' : 'нн']) })),
        note: 'Первые три строки — прилагательные: одна н. С зависимым словом — причастие; с приставкой — причастие или прилагательное, но две н.' })
    }
  };
};
