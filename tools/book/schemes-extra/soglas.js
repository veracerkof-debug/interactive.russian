/* Схемы главы «Согласные в корне» (soglas) -> drill/scheme. Данные — константы src/chapters/soglas/labs.js (C). */
'use strict';
module.exports = h => {
  const { esc, fm } = h;
  const drills = {}, tables = {};

  // «Найди проверочное слово»: слово-проверка (одно верное, одно неверное), потом буква
  drills.sgcheck = C => {
    const D = C.SG_CHECK; if (!D) return null;
    return { t: 'Найди проверочное слово', items: D.map(([w, opts, ans, cands]) => {
      const good = cands.find(c => c[1]), bad = cands.find(c => !c[1]); if (!good || !bad) return null;
      return { w, why: 'Проверка: ' + good[0] + '. ' + good[2],
        steps: [{ q: 'Какое слово проверяет согласный?', o: [good[0], bad[0]], a: good[0] }, { q: 'Какую букву писать?', o: opts, a: ans }] };
    }).filter(Boolean) };
  };

  // «Где нужно думать?»: есть ли слабая позиция, и какой согласный проверять
  drills.sgweak = C => {
    const D = C.SG_WEAK, CONS = C.SG_CONS; if (!D || !CONS) return null;
    return { t: 'Где нужно думать?', items: D.map(([w, ok, why]) => {
      const idx = [...w].map((c, j) => CONS.includes(c) ? j : -1).filter(j => j >= 0);
      const steps = [{ q: 'Есть ли согласный, который надо проверять?', o: ['Да, слабая позиция', 'Нет, все согласные ясные'], a: ok.length ? 'Да, слабая позиция' : 'Нет, все согласные ясные' }];
      if (ok.length) {
        const lab = j => w[j] + ' — ' + (j + 1) + '-я буква';
        const others = idx.filter(j => j !== ok[0]).slice(0, 3);
        const opts = idx.filter(j => j === ok[0] || others.includes(j)).map(lab);
        steps.push({ q: 'Какой согласный проверять?', o: opts, a: lab(ok[0]) });
      }
      return { w, why, steps };
    }) };
  };

  // «Ж или ш?»
  drills.sgalt = C => {
    const D = C.SG_ALT; if (!D) return null;
    return { t: 'Ж или ш?', items: D.map(([w, ans, rel, rl, chk]) => ({ w, why: 'Родственное слово: ' + rel + '; проверка: ' + chk + '. ' + (rl === ans ? 'Звук не меняется.' : rl + ' чередуется с ' + ans + '.'),
      steps: [{ q: 'Какую букву писать?', o: ['ж', 'ш'], a: ans }] })) };
  };

  // «Проверишь или запомнишь?»
  drills.sgdict = C => {
    const D = C.SG_DICT; if (!D) return null;
    const PAIR = { к: 'г', г: 'к', т: 'д', д: 'т', б: 'п', п: 'б' };
    return { t: 'Проверишь или запомнишь?', items: D.map(([w, ans, chk, why]) => ({ w, why,
      steps: [{ q: 'Есть проверочное слово?', o: ['Есть проверочное слово', 'Нет, словарное слово'], a: chk ? 'Есть проверочное слово' : 'Нет, словарное слово' },
        ...(PAIR[ans] ? [{ q: 'Какую букву писать?', o: [ans, PAIR[ans]], a: ans }] : [])] })) };
  };

  // «Есть ли непроизносимый?»
  drills.sgnep = C => {
    const D = C.SG_NEP; if (!D) return null;
    return { t: 'Есть ли непроизносимый?', items: D.map(([w, ok, bad, chk, why]) => ({ w, why: (chk && chk !== '—' ? 'Проверка: ' + chk + '. ' : '') + why,
      steps: [{ q: 'Как пишется слово?', o: [ok, bad], a: ok }] })) };
  };

  // «Одна или две?»
  drills.sgdbl = C => {
    const D = C.SG_DBL; if (!D) return null;
    return { t: 'Одна или две?', items: D.map(([w, one, two, ans, fam]) => ({ w, why: fam + '.', steps: [{ q: 'Одна буква или две?', o: [one, two], a: ans }] })) };
  };

  // «Звучат одинаково»: слово по смыслу
  drills.sgpair = C => {
    const D = C.SG_PAIR; if (!D) return null;
    return { t: 'Звучат одинаково', items: D.map(([s, o, ans, why]) => ({ w: s.replace('…', '_'), why, steps: [{ q: 'Какое слово подходит по смыслу?', o, a: ans }] })) };
  };

  // Сочетания с непроизносимыми — таблица
  tables.sgclust = C => {
    const D = C.SG_CLUST; if (!D) return null;
    const rows = D.map(([k, l, ex]) => k === 'исключения'
      ? [esc('исключения'), esc('по словарю'), esc('лестница; блеснуть')]
      : [esc(k), '{m|' + esc(l) + '}', esc(ex.split(/[;,]/)[0].trim().replace('безмолвствовать — безмолвие', 'безмолвие'))]);
    return { title: 'Сочетания с непроизносимыми', reveal: 'rows', layers: [{ id: 'let', label: 'Непроизносимая буква', kind: 'highlight', level: 1, default: false }],
      variants: [{ id: 'v1', label: 'Сочетания', head: ['Сочетание', 'Не слышно', 'Проверка'], rows, d: '' }],
      note: 'Проверка — родственное слово, где согласный слышен. Исключения запоминают.' };
  };

  // Алгоритм «согласный в корне»: пути по дереву SG_TREE
  const SHORT = { start: ['В корне', 'В приставке'], k1: ['Парный согласный', 'Непроизносимый', 'Одна или две буквы'], p1: ['Да, есть такое слово', 'Нет, проверить нечем'],
    p2: ['Да, тот же звук', 'Нет, звук другой'], n1: ['Да, из списка', 'Нет'], n2: ['Да, согласный слышен', 'Нет, его там нет'], d1: ['Русское слово', 'Заимствованное'],
    d2: ['Да, есть', 'Нет'], d3: ['Нет, не исключение', 'Да, исключение'] };
  const PATHS = [
    ['ду_', [0, 0, 0, 0]], ['во_зал', [0, 0, 1]], ['пиро_ки', [0, 0, 0, 1]], ['чес_ный', [0, 1, 1, 0]], ['опас_ный', [0, 1, 1, 1]], ['лес_ница', [0, 1, 0]],
    ['по_ход', [1]], ['с_ора', [0, 2, 0]], ['кла_ный', [0, 2, 1, 0, 0]], ['криста_ьный', [0, 2, 1, 0, 1]], ['га_ерея', [0, 2, 1, 1]]];
  drills.sgalg = C => {
    const T = C.SG_TREE; if (!T) return null;
    return { t: 'Схема: согласный в корне', items: PATHS.map(([w, path]) => {
      let id = 'start'; const steps = [];
      for (const c of path) { const n = T[id]; const o = SHORT[id]; if (!n || !n.o || !o || o.length !== n.o.length) return null; steps.push({ q: n.q, o, a: o[c] }); id = n.o[c][1]; }
      const r = T[id]; if (!r || !r.r) return null;
      return { w, why: r.r[0].toUpperCase() + r.r.slice(1) + ': ' + r.t, steps };
    }).filter(Boolean) };
  };

  return { drills, tables };
};
