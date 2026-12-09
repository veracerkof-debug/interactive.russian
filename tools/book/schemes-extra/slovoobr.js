/* Адаптеры схем главы «Словообразование» (slovoobr): drill по данным SW_* из labs.js. */
'use strict';
module.exports = h => {
  const rot = (a, k) => { k = ((k % a.length) + a.length) % a.length; return a.slice(k).concat(a.slice(0, k)); };
  // не больше пяти вариантов: верный и первые четыре других (порядок сохраняется)
  const pick5 = (o, a) => { if (o.length <= 5) return o; const rest = o.filter(x => x !== a).slice(0, 4); return o.filter(x => x === a || rest.includes(x)); };
  // короткие подписи вариантов дерева «как образовано слово» (узел -> варианты по порядку)
  const SHORT = {
    start: ['Одно слово', 'Два слова и больше'],
    q1: ['Слово изменилось', 'То же слово, другая часть речи', 'Многозначное слово распалось'],
    q2: ['Только приставка', 'Только суффикс', 'Приставка и суффикс сразу', 'Только постфикс -ся', 'Приставка и постфикс -ся', 'Слово короче: суффикс отброшен'],
    q5: ['Основы с гласной или дефисом', 'Сочетание слилось в слово', 'Взяты начальные части слов']
  };
  return { drills: {
    swpair: C => ({ t: 'Какое слово производящее?', items: C.SW_PAIR.filter((_, i) => ![7, 13, 14].includes(i)).map(([x, y, r, why]) => ({ w: x + ' — ' + y, why,
      steps: [{ q: 'Какое слово производящее?', o: [x + ' — производящее', y + ' — производящее', 'ни одно не образовано от другого'], a: r === 'a' ? x + ' — производящее' : r === 'b' ? y + ' — производящее' : 'ни одно не образовано от другого' }] })) }),
    // цепочка: сначала непроизводное слово, затем каждое следующее
    swchain: C => ({ t: 'Цепочка образования слов', items: C.SW_CHAIN.map((ch, i) => ({ ch, i })).filter(z => z.ch[0] !== 'порт').map(({ ch, i }) => { const mix = C.SW_CHAIN_MIX[i].map(k => ch[k]);
      const steps = [{ q: 'Какое слово непроизводное — начало цепочки?', o: mix, a: ch[0] }];
      for (let k = 1; k < ch.length - 1; k++) steps.push({ q: 'Какое слово образовано от «' + ch[k - 1] + '»?', o: mix.filter(x => ch.indexOf(x) >= k), a: ch[k] });
      return { w: mix.join(' · '), why: 'Цепочка: ' + ch.join(' → ') + '.', steps }; }) }),
    // алгоритм: каждый лист дерева — пример с путём из вопросов
    swalg: C => {
      const T = C.SW_TREE, items = [];
      const walk = (key, path) => T[key].o.forEach(([txt, nx], j) => {
        const st = { q: T[key].q, o: SHORT[key], a: SHORT[key][j] }, np = path.concat([st]);
        if (nx.startsWith('r:')) { const [t, ex] = nx.slice(2).split('|'); items.push({ w: ex.replace('долг — долг', 'лук — лук'), why: 'Способ: ' + t.toLowerCase() + '.', steps: np.map(s => ({ ...s, o: pick5(s.o, s.a) })) }); }
        else walk(nx, np);
      });
      walk('start', []);
      return { t: 'Как образовано слово: алгоритм', items };
    },
    swsp: C => ({ t: 'Способ словообразования', items: C.SW_SP.filter((_, i) => ![5, 13].includes(i)).map(([w, r, why]) => ({ w, why, steps: [{ q: 'Каким способом образовано слово?', o: C.SW_SPOSOB, a: r }] })) }),
    swsp2: C => {
      const NEW = ['сложение', 'аббревиация', 'сращение', 'переход в другую часть речи'];
      return { t: 'Способ словообразования (все способы)', items: C.SW_SP2.filter((_, i) => ![12, 13, 14, 15].includes(i)).map(([w, r, why]) => ({ w, why,
        steps: [{ q: 'Каким способом образовано слово?', o: rot(NEW.filter(x => x !== r).concat(['суффиксальный']), 0).concat([r]).sort((a, b) => C.SW_SPOSOB2.indexOf(a) - C.SW_SPOSOB2.indexOf(b)), a: r }] })) };
    },
    swbuild: C => ({ t: 'Конструктор: слово из слова', items: C.SW_BUILD.map(([p, val, opts0, ok, res, sp, why]) => { const opts = opts0.map(o => (res === 'тракторист' && o === '-щик') ? '-ёр' : o); return ({ w: p + ' + ? → «' + val + '»', why: why + ' Получается: ' + res + '.',
      steps: [{ q: 'Какое средство словообразования нужно?', o: opts, a: opts[ok] }, { q: 'Каким способом образовано «' + res + '»?', o: C.SW_SPOSOB.slice(0, 3), a: sp }] }); }) }),
    swabbr: C => ({ t: 'Какая это аббревиатура?', items: C.SW_ABBR.map(([w, full, r]) => ({ w, why: full + ': ' + r + ' аббревиатура — ' + C.SW_ABBR_READ[r] + '.',
      steps: [{ q: 'Какая это аббревиатура?', o: C.SW_ABBR_OPT, a: r }] })) }),
    swtrans: C => ({ t: 'Переход в другую часть речи', items: C.SW_TRANS.map(([w, s1, s2, tgt], i) => { const S = [s1, s2], ord = C.SW_TRANS_ORD[i], L = ['А', 'Б'];
      return { w: ord.map((k, j) => L[j] + ') ' + S[k]).join(' '), why: 'Слово «' + w + '» в предложении «' + s2 + '» — ' + tgt + ': другое значение и другой вопрос.',
        steps: [{ q: 'В каком предложении «' + w + '» перешло в другую часть речи?', o: L, a: L[ord.indexOf(1)] },
          { q: 'Какой частью речи стало слово?', o: ['существительное', 'прилагательное', 'наречие'], a: tgt }] }; }) }),
    // разбор по шагам: пять шагов плана
    swrazbor: C => ({ t: 'Словообразовательный разбор по шагам', items: C.SW_RAZ.map(([w, S], i) => ({ w, why: 'Разбор: ' + S.map(s => s[1][s[2]]).join('; ') + '.',
      steps: S.map(([q, o, ok], k) => ({ q: q + '?', o: rot(o, i + k), a: o[ok] })) })) }),
    // гнездо: найти лишнее слово (два вопроса на гнездо)
    swnest: C => ({ t: 'Гнёзда слов: найти лишнее', items: C.SW_NEST.map(([v, M, D], i) => ({ w: 'гнездо слова «' + v + '»',
      why: 'В гнезде: ' + M.join(', ') + '. Другого корня или без смысловой связи: ' + D.join(', ') + '.',
      steps: [0, 1].map(k => { const mem = rot(M, k).slice(0, 3), o = mem.slice(); o.splice((i + k) % 4, 0, D[k]); return { q: 'Какое слово не из гнезда слова «' + v + '»?', o, a: D[k] }; }) })) }),
    // процессы при словообразовании: один выбор из пяти
    swproc: C => {
      const O = ['ничего особого', 'чередование', 'усечение', 'соединительная гласная', 'гласная и усечение'];
      const nm = R => !R.length ? O[0] : R.length === 2 ? O[4] : { чер: O[1], усеч: O[2], соед: O[3] }[R[0]];
      return { t: 'Что произошло с основой?', items: C.SW_PROC.map(([pair, R, why]) => ({ w: pair, why, steps: [{ q: 'Что произошло с основой при образовании слова?', o: O, a: nm(R) }] })) };
    }
  }, tables: {} };
};
