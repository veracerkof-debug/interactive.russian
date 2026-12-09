// Адаптеры схем главы «Знаки препинания: сводка» (znakisvod): zsmap, zsput1–4.
'use strict';
module.exports = h => {
  const SGN = { ',': 'запятая', '0': 'ничего', ':': 'двоеточие', ';': 'точка с запятой', '—': 'тире', '.': 'точка', '?': 'вопросительный знак', '!': 'восклицательный знак', '…': 'многоточие', '»': 'закрывающая кавычка' };
  const nm = v => SGN[v] || v;
  function putItem(C, [src, why]) {
    const segs = C.zsParse(src);
    let k = 0, txt = '';
    const steps = [];
    for (const g of segs) {
      if (g.t != null) { txt += g.t; continue; }
      if (k < 5) { k++; txt += '\u0002' + k + '\u0003'; steps.push({ q: 'Что на месте (' + k + ')?', o: g.o.map(nm), a: nm(g.a) }); }
      else txt += g.a === '0' ? '' : g.a;
    }
    txt = txt.replace(/ {2,}/g, ' ').replace(/ ([.,:;!?…»)])/g, '$1').replace(/\u0002(\d)\u0003/g, '($1)');
    txt = txt.replace('На стол накрыли всё', 'На стол подали всё'); // «накрыли на стол»: фраза без «на» неидиоматична
    return { w: txt, why, steps };
  }
  const put = id => C => ({ t: 'Расставить знаки', items: C.ZS_PUT[id].map(x => putItem(C, x)) });
  return {
    drills: {
      zsput1: put('zsput1'), zsput2: put('zsput2'), zsput3: put('zsput3'), zsput4: put('zsput4'),
      // карта знаков: пример -> конструкция, затем её знаки
      zsmap: C => {
        const M = C.ZS_MAP.filter(m => m[0] !== 'end' || true);
        return { t: 'Карта знаков', items: M.map((m, i) => {
          const others = [3, 5, 7].map(d => M[(i + d) % M.length]);
          const sign = m[2];
          // «Мама, подожди!» — ещё и пример на конец предложения: вариант «Конец предложения» стал бы вторым верным
          return { w: m[4].replace(' Мама, подожди!', ''), why: m[3],
            steps: [{ q: 'К какой конструкции относится пример?', o: [m[1], ...others.map(x => x[1])], a: m[1] }] };
        }) };
      }
    }
  };
};
