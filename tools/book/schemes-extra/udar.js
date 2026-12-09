// Схемы главы «Ударение» -> drill / scheme (labs.js: udpick, udpickh, udmove, udomo, udfam, udforms).
module.exports = h => {
  const AC = '́', VOW = 'аеёиоуыэюяАЕЁИОУЫЭЮЯ';
  const parse = w => { const k = w.indexOf(AC), p = w.split(AC).join(''); let i = k > 0 ? k - 1 : p.indexOf('ё'); if (i < 0) i = [...p].findIndex(c => VOW.includes(c)); return { p, i }; };
  const stressAt = (p, j) => p.slice(0, j + 1) + AC + p.slice(j + 1);
  const spread = (a, n) => a.length <= n ? a : Array.from({ length: n }, (_, i) => a[Math.floor(i * a.length / n)]);
  const rot = (arr, i) => { const r = arr.slice(1); r.splice(i % (r.length + 1), 0, arr[0]); return r; };   // верный (arr[0]) — на месте i
  const nVow = p => [...p].filter(c => VOW.includes(c)).length;
  const syl = w => { const { p, i } = parse(w); let n = 0; for (let j = 0; j <= i; j++) if (VOW.includes(p[j])) n++; return n; };
  // слово -> {w: без знака, o: все варианты (ударение на каждой гласной), a: верный}; null, если есть ё (ударение очевидно) или слог один
  function pickItem(word, i, why) {
    const { p, i: si } = parse(word);
    if (p.includes('ё') || nVow(p) < 2 || nVow(p) > 5) return null;
    const vs = [...p].map((c, j) => VOW.includes(c) ? j : -1).filter(j => j >= 0);
    const o = vs.map(j => stressAt(p, j)), a = stressAt(p, si);
    return { w: p, why, steps: [{ q: 'Где ставится ударение?', o, a }] };
  }
  const hl = w => { const { p, i } = parse(w); return i < 0 ? h.esc(p) : h.esc(p.slice(0, i)) + '{m|' + h.esc(p[i]) + '}' + h.esc(p.slice(i + 1)); };
  const STR = { id: 'stress', label: 'Ударение', kind: 'highlight', level: 1, default: false };
  function udWrong(w, toFirst) { const { p, i } = parse(w); const vs = [...p].map((c, j) => VOW.includes(c) ? j : -1).filter(j => j >= 0 && j !== i); const k = toFirst ? vs[0] : vs[vs.length - 1]; return p.slice(0, k + 1) + AC + p.slice(k + 1); }

  const pick = list => C => ({ items: spread(list(C).map(w => pickItem(w, 0, 'Ударный слог — ' + syl(w) + '-й.')).filter(Boolean), 12) });

  return {
    drills: {
      udpick: C => { const it = C.UD_PICK.udpick.map(w => pickItem(w, 0, 'Ударный слог — ' + syl(w) + '-й.')).filter(Boolean); return { t: 'Поставь ударение', items: spread(it, 12) }; },
      udpickh: C => { const it = C.UD_PICK.udpickh.map(w => pickItem(w, 0, 'Ударный слог — ' + syl(w) + '-й.')).filter(Boolean); return { t: 'Поставь ударение: трудные слова', items: spread(it, 12) }; },

      udomo: C => {
        const all = [];
        for (const [word, ...sides] of C.UD_OMO) for (const [st, sent, mean] of sides)
          all.push({ w: sent.split(AC).join(''), why: 'Здесь «' + st + '» — ' + mean + '.', steps: [{ q: 'Как читается слово «' + word + '» в этом предложении?', o: sides.map(s => s[0]), a: st }] });
        return { t: 'Смысл меняется', items: spread(all, 12) };
      },

      udforms: C => ({ t: 'Он — она — они', items: spread(C.UD_FORMS, 12).map(([inf, f, t]) => {
        const right = f[1], wrong = t === 0 || t === 3 ? udWrong(right, false) : udWrong(right, true), i = inf.length;
        const steps = [{ q: 'Вчера она (' + inf + ') — как сказать?', o: rot([right, wrong], i), a: right }];
        if (t === 2) steps.push({ q: 'А он (' + inf + ') — как сказать?', o: rot([f[0], udWrong(f[0], false)], i + 1), a: f[0] });
        return { w: inf, why: C.UD_FNOTE[t] + ' Формы: ' + f.join(', ') + '.', steps };
      }) })
    },
    tables: {
      udmove: C => ({ title: 'Бегает ли ударение?', reveal: 'rows', layers: [STR],
        variants: C.UD_MOVE.map(([k, mv, f], i) => ({ id: 'v' + (i + 1), label: k, d: mv ? 'ударение подвижное' : 'ударение неподвижное',
          head: ['Слово рядом', 'Форма'], rows: f.map(([c, w]) => [h.esc(c), hl(w)]) })),
        note: 'Подвижное ударение переходит с одного слога на другой, неподвижное стоит на одном слоге во всех формах.' }),

      udfam: C => ({ title: 'Семьи трудных слов', reveal: 'rows', layers: [STR],
        variants: C.UD_FAM.map((x, i) => { const rows = []; for (let j = 0; j < x.w.length; j += 2) rows.push([hl(x.w[j]), x.w[j + 1] ? hl(x.w[j + 1]) : '']); return { id: 'v' + (i + 1), label: x.t, d: x.r, head: ['Слово', 'Слово'], rows }; }),
        note: 'Сначала сказать слово вслух, потом включить слой «Ударение».' })
    }
  };
};
