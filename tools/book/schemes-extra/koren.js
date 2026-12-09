'use strict';
const U = require('./_lib-g6/util');
// «Корень»: krroot (однокоренные слова), krmap (карта чередующихся корней)
const COND = { 'гар — гор': 'без ударения — о', 'зар — зор': 'без ударения — а', 'клан — клон': 'без ударения — о', 'твар — твор': 'без ударения — о',
  'мак — мок': 'по значению слова', 'равн — ровн': 'по значению слова', 'лаг — лож': 'г — а; ж — о', 'раст (ращ) — рос': 'ст, щ — а; иначе о',
  'скак — скоч': 'к — а; ч — о', 'кас — кос': 'есть -а- — а; нет — о', 'бер — бир, мер — мир, тер — тир…': 'есть -а- — и; нет — е', 'а (я) — им, ин': 'есть -а- — им, ин', 'плав — плов — плыв': 'без ударения — а' };
const ROOTN = { 'бер — бир, мер — мир, тер — тир…': 'бер — бир, мер — мир' };
module.exports = h => ({
  drills: {
    krroot: C => { const R = C.KR_ROOT; if (!R) return null;
      return { t: 'Родственные слова', items: R.map(([base, mean, ws], k) => {
        const yes = ws.filter(x => x[1]).map(x => x[0]), no = ws.filter(x => !x[1]).map(x => x[0]);
        return { w: base, why: 'Однокоренные: ' + yes.join(', ') + ' — всё ' + mean + '. Остальные только похожи по звучанию.', steps: [
          { q: 'Какое слово однокоренное?', o: U.place(yes[0], no.slice(0, 3), k), a: yes[0] },
          { q: 'Какое слово НЕ однокоренное, хоть и похоже?', o: U.place(no[0], yes.slice(1, 3), k + 1), a: no[0] }] };
      }) };
    }
  },
  tables: {
    krmap: C => { const M = C.KR_MAP, G = C.KR_MAP_G; if (!M || !G) return null;
      const f = s => h.fm(s, { gap: false });
      const variants = G.map(([g, name]) => ({ id: g, label: name, head: ['Корень', 'Примеры', 'Правило'],
        rows: M.filter(x => x.g === g).map(x => { const ex = x.ex.split(/;\s*/).map(p => p.split(/,\s*/)[0]).join(', ');
          return [h.esc(ROOTN[x.r] || x.r), h.vis(f(ex)) <= 24 ? f(ex) : f(x.ex.split(/,\s*/)[0]), h.esc(COND[x.r] || '')]; }) }));
      return { title: 'Чередующиеся корни', reveal: 'rows', variants, layers: [{ id: 'letter', label: 'Выбор буквы', kind: 'highlight', level: 1, default: false }],
        note: 'Что решает выбор буквы: ударение, значение, согласная после корня или суффикс -а-.' };
    }
  }
});
