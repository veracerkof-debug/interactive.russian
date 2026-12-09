// Адаптеры схем главы «Предложения с разными видами связи» (raznye): rzkomb, rzput2–5, rzview.
'use strict';
module.exports = h => {
  const SGN = { ',': 'запятая', '0': 'ничего', ':': 'двоеточие', ';': 'точка с запятой', '—': 'тире', '.': 'точка' };
  const short = x => x.replace(/\([^)]*…\)/g, '(…)'); // вариант не длиннее 40 знаков: иначе он обрезается на запятой
  const nm = v => SGN[v] || v;
  // «Расставить знаки»: [*верный|вариант] — пропуск. Первые 5 пропусков — вопросы, остальные подставлены верно.
  function putItem(C, [src, why]) {
    const segs = C.rzParse(src), n = segs.filter(g => g.t == null).length;
    let k = 0, txt = '';
    const steps = [];
    for (const g of segs) {
      if (g.t != null) { txt += g.t; continue; }
      // точка с запятой между распространёнными частями — выбор автора: запятую из вариантов убираем (второго верного нет);
      // «Начало смеркаться; …» — допустимо и двоеточие, «…траву — хлынул ливень» — и запятая при перечислении
      if (k < 5) { k++; txt += '\u0002' + k + '\u0003'; const o = g.o.filter(x => !(g.a === ';' && (x === ',' || (x === ':' && /^Начало смеркаться/.test(src)))) && !(g.a === '—' && x === ',' && /хлынул ливень/.test(src)) && !(g.a === ':' && x === '—' && /^Мы вышли на берег/.test(src))); steps.push({ q: 'Что на месте (' + k + ')?', o: o.map(nm), a: nm(g.a) }); }
      else txt += g.a === '0' ? '' : g.a === '—' ? ' —' : g.a;
    }
    txt = txt.replace(/ {2,}/g, ' ').replace(/ ([.,:;!?])/g, '$1').replace(/\u0002(\d)\u0003/g, '($1)');
    return { w: txt, why, steps };
  }
  const put = id => C => ({ t: 'Расставить знаки', items: C.RZ_PUT[id].map(x => putItem(C, x)) });
  return {
    drills: {
      rzput2: put('rzput2'), rzput3: put('rzput3'), rzput4: put('rzput4'), rzput5: put('rzput5'),
      rzkomb: C => {
        const K = C.RZ_KOMB, names = Object.values(K).map(v => v.n), items = [];
        for (const v of Object.values(K)) for (const e of v.ex) items.push({ w: e[0], why: v.why, steps: [{ q: 'Какое сочетание связей в предложении?', o: names, a: v.n }, { q: 'Какая схема?', o: [e[1], ...Object.values(K).filter(x => x !== v).map(x => x.ex[0][1])], a: e[1] }] });
        return { t: 'Сочетания связей', items };
      },
      rzview: C => ({ t: 'Смысловые части', items: C.RZ_VIEW.map(d => ({
        w: d.s, why: 'Знаки между смысловыми частями: ; и :. Внутри частей — запятые, союзы, придаточные.',
        steps: [
          { q: 'Сколько в предложении смысловых частей?', o: ['две', 'три', 'четыре'], a: ['', '', 'две', 'три', 'четыре'][d.p.length] },
          { q: 'Какая схема всего предложения?', o: C.RZ_VIEW.map(x => short(x.sch)), a: short(d.sch) }
        ] })) })
    }
  };
};
