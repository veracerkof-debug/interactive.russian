'use strict';
// «Шипящие и ц»: sh2map (карта правил: место → ударение → правило)
const COND = [['ё или о — по проверке', 'е; в заимств. — о'], ['о', 'е'], ['ё', 'е'], ['о', 'е'], ['и в корне; ы в оконч.', 'то же: ударение не важно']];
module.exports = h => ({
  drills: {},
  tables: {
    sh2map: C => { const R = C.SH2_MAP_R, K = C.SH2_MAP_C, M = C.SH2_MAP; if (!R || !K || !M) return null;
      const f = s => h.fm(s, { gap: false });
      const fitc = s => { const p = s.split(/,\s*/); let out = ''; for (let x of p) { if (h.vis(f(x)) > 24) x = x.replace(/\s*\(.*$/, ''); const t = out ? out + ', ' + x : x; if (h.vis(f(t)) <= 24) out = t; else break; } return out || p[0]; };
      const variants = [];
      M.forEach((row, i) => row.forEach((c, j) => {
        const ex = c.ex.split(/;\s*/), rows = [['Пишется', h.esc(COND[i][j])]];
        ex.slice(0, 2).forEach(x => rows.push(['Примеры', f(fitc(x))]));
        if (c.exc && c.exc !== 'нет') rows.push(['Запомнить', f(fitc(c.exc))]);
        variants.push({ id: 'r' + (i + 1) + (j ? 'b' : 'a'), label: R[i] + ' — ' + K[j], d: c.r.replace(/\*/g, ''), head: ['Что', 'Слова'], rows });
      }));
      return { title: 'Карта правил: шипящие и ц', reveal: 'rows', variants, layers: [{ id: 'letter', label: 'Выбор буквы', kind: 'highlight', level: 1, default: false }],
        note: 'Сначала — где стоит буква, потом — ударение, затем правило.' };
    }
  }
});
