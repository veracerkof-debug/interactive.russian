/* Схемы главы «Прямая речь и цитаты» (rech) -> drill. Данные — константы src/chapters/rech/labs.js (C). */
'use strict';
module.exports = h => {
  const drills = {};
  const MAXSLOT = 5;

  // «Расставить знаки»: пропуск-кнопка -> шаг; пропуски сверх пяти показываются уже заполненными
  function putDrill(id, title, what) {
    return C => {
      const D = C.RC_PUT && C.RC_PUT[id], parse = C.rcParse; if (!D || !parse) return null;
      const show = v => v === '0' ? 'ничего' : v;
      const items = D.map(([src, why]) => {
        const segs = parse(src), slots = segs.map((g, i) => g.t == null ? i : -1).filter(i => i >= 0);
        const multi = slots.length > 1; let k = 0;
        const w = segs.map(g => { if (g.t != null) return g.t; k++; return k <= MAXSLOT ? '_' + (multi ? '(' + k + ')' : '') : (g.a === '0' ? '' : g.a); }).join('').replace(/ {2,}/g, ' ');
        const steps = slots.slice(0, MAXSLOT).map((i, n) => ({ q: (multi ? 'Пропуск ' + (n + 1) + ': ' : '') + what, o: segs[i].o.map(show), a: show(segs[i].a) }));
        return { w, why, steps };
      });
      return { t: title, items };
    };
  }
  drills.rcput1 = putDrill('rcput1', 'Расставить знаки: слова автора перед речью', 'Что поставить?');
  drills.rcput2 = putDrill('rcput2', 'Расставить знаки: слова автора после речи', 'Что поставить?');
  drills.rccase = putDrill('rccase', 'Где прописная, где строчная', 'Какая буква?');
  drills.rcput3 = putDrill('rcput3', 'Расставить знаки: разрыв прямой речи', 'Что поставить?');
  drills.rcput4 = putDrill('rcput4', 'Расставить знаки: диалог в строку', 'Что поставить?');
  const put6 = putDrill('rcput6', 'Расставить знаки: цитаты и кавычки', 'Что поставить?');
  // Пример про «красные» и «белые» убран (названия команд-цветов не однозначны: кавычки не обязательны); вместо него — названия клубов
  drills.rcput6 = C => {
    const d = put6(C); if (!d) return null;
    d.items = d.items.filter(it => !it.w.includes('красные'));
    d.items.push({ w: 'В финале встретились две команды_(1) _(2)Динамо_(3) и _(4)Спартак_(5).', why: 'Названия спортивных клубов — в кавычках; после обобщающих слов «две команды» перед однородными членами — двоеточие.',
      steps: [{ q: 'Пропуск 1: Что поставить?', o: [':', ',', 'ничего'], a: ':' }, { q: 'Пропуск 2: Что поставить?', o: ['«', 'ничего'], a: '«' }, { q: 'Пропуск 3: Что поставить?', o: ['»', 'ничего'], a: '»' },
        { q: 'Пропуск 4: Что поставить?', o: ['«', 'ничего'], a: '«' }, { q: 'Пропуск 5: Что поставить?', o: ['»', 'ничего'], a: '»' }] });
    return d;
  };

  // Конструктор схем: по примеру определить место слов автора и конец прямой речи (или то, что было на месте разрыва)
  drills.rcbuild = C => {
    const SCH = C.RC_SCH, POS = C.RC_POS, END = C.RC_END, BRK = C.RC_BRK; if (!SCH || !POS || !END || !BRK) return null;
    const KEYS = ['A.', 'A?', 'P.', 'P?', 'P!', 'W?', 'In', 'Id', 'Iq', 'Ic', 'Is', 'It'];
    const nm = (L, c) => (L.find(x => x[0] === c) || [])[1];
    return { t: 'Конструктор схем прямой речи', items: KEYS.map(k => {
      const [sch, ex, why] = SCH[k], p = k[0], c = k[1];
      const steps = [{ q: 'Где стоят слова автора?', o: POS.map(x => x[1]), a: nm(POS, p) },
        p === 'I' ? { q: c === 't' ? 'Как оформлен разрыв?' : 'Что было на месте разрыва?', o: BRK.map(x => x[1]), a: nm(BRK, c === 'n' ? 'n' : c) }
          : { q: 'Чем кончается прямая речь?', o: END.map(x => x[1]), a: nm(END, c) }];
      return { w: ex, why: 'Схема: ' + sch + ' ' + why, steps };
    }) };
  };

  // «Один диалог — два способа»: как оформлен диалог
  drills.rcform = C => {
    const F = C.RC_FORM, N = C.RC_FN, H = C.RC_FH; if (!F || !N || !H) return null;
    const items = [];
    F.forEach(d => ['a', 's', 'w'].forEach(m => items.push({ w: m === 'a' ? d.a.join(' / ') : d[m], why: H[m],
      steps: [{ q: 'Как оформлен диалог?', o: N.map(x => x[1]), a: N.find(x => x[0] === m)[1] }] })));
    return { t: 'Один диалог — три оформления', items };
  };

  return { drills, tables: {} };
};
