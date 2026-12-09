'use strict';
const U = require('./_lib-g6/util');
// «Знаки»: zn2snd (слово без знака и со знаком — звучание), zn2map (где какой знак)
module.exports = h => ({
  drills: {},
  tables: {
    zn2snd: C => { const D = C.ZN2_SND; if (!D) return null;
      const snd = t => (t.match(/[а-яё](?!')|[а-яё]'/g) || []).length;
      return { title: 'Слышно или нет?', reveal: 'rows',
        variants: D.map(([a, ta, b, tb, why], i) => ({ id: 'v' + (i + 1), label: a + ' — ' + b, d: why, head: ['Слово', 'Звучание', 'Букв', 'Звуков'],
          rows: [[h.esc(a), h.esc(ta), String(a.length), String(snd(ta))], [h.esc(b), h.esc(tb), String(b.length), String(snd(tb))]] })),
        note: 'Ъ и ь разделительные дают звук [й\'], ь мягкости делает согласный мягким; после шипящих ь звучание не меняет.' };
    },
    zn2map: C => { const M = C.ZN2_MAP; if (!M) return null;
      const sh = x => h.vis(h.esc(x)) <= 24 ? x : x.replace(/\s*\(.*$/, '');
      const SHORT = { 'ъ': 'перед е, ё, ю, я', 'ьр': 'перед е, ё, ю, я, и', 'ьм': 'конец слова, перед твёрдым' };
      const variants = M.map((x, i) => {
        const yes = x[3].split(/[,;]\s*/), no = x[4].replace('много туч, задач', 'много туч, много задач').split(/[,;]\s*/), n = Math.min(Math.max(yes.length, no.length), 6), rows = [];
        for (let r = 0; r < n; r++) rows.push([h.esc(sh(yes[r] || '—')), h.esc(sh(no[r] || '—'))]);
        return { id: 'v' + (i + 1), label: x[1], d: x[2], head: ['Пишется', 'Не пишется'], rows };
      });
      return { title: 'Где какой знак', reveal: 'rows', variants, note: 'Правило каждого случая — в уроках главы: ъ — урок 1, ь разделительный — 2, ь мягкости — 3, ь после шипящих — 4–5.' };
    }
  }
});
