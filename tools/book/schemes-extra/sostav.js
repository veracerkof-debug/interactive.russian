// Адаптеры схем главы «Морфемика» (labs.js) -> drill. Данные — константы SC_* и разбор слов (scTok, scWord, scNote) из labs.js.
module.exports = h => {
  const uniq = a => [...new Set(a)];
  const group = (rows, key) => { const m = new Map(); for (const r of rows) { const k = key(r); if (!m.has(k)) m.set(k, []); m.get(k).push(r); } return [...m.values()]; };
  const ALL5 = ['приставка', 'корень', 'суффикс', 'окончание'];
  const show = x => x.k === 'п' ? x.t + '-' : x.k === 'с' ? '-' + x.t + '-' : x.k === 'ф' ? '-' + x.t + '-' : x.k === 'о' ? (x.t === 'ø' ? 'нулевое окончание' : '-' + x.t) : x.k === 'х' ? '+' + x.t : x.k === 'г' ? '-' + x.t + '-' : x.t;
  const NAME = { п: 'приставка', к: 'корень', с: 'суффикс', о: 'окончание', г: 'соединительная гласная' };
  return {
    drills: {
      scparts: C => ({ t: 'Какая это часть слова?', items: group(C.SC_PARTS, r => r[0]).map(rs => {
        const T = C.scTok(rs[0][0]), word = C.scWord(T);
        return { w: word, why: rs.map(r => r[2]).join(' '), steps: rs.slice(0, 5).map(([, idx]) => {
          const x = T[idx], k = x.k;
          const o = ALL5.concat(k === 'г' ? ['соединительная гласная'] : []);
          return { q: 'Что такое «' + (x.t === 'ø' ? 'нулевая часть на конце' : show(x)) + '» в слове «' + word + '»?', o, a: NAME[k] };
        }) };
      }) }),
      scpair: C => ({ t: 'Форма слова или другое слово?', items: group(C.SC_PAIR, r => r[0]).map(rs => ({
        w: rs[0][0], why: rs.map(r => r[3]).join(' ').replace('Суффикс -ник: тот, кто работает в саду.', 'Суффиксы -ов-, -ник-: тот, кто работает в саду.'),
        steps: rs.map(([a, b, ans]) => ({ q: 'Слова «' + a + '» и «' + b + '»: что это?', o: ['форма того же слова', 'другое слово'], a: ans === 'форма' ? 'форма того же слова' : 'другое слово' })) })) }),
      scend: C => ({ t: 'Найти окончание', items: C.SC_END.map(([w, forms, opts, , why]) => ({ w, why,
        steps: [{ q: 'Слово изменяется?', o: ['да', 'нет'], a: forms ? 'да' : 'нет' },
          { q: forms ? 'Формы: ' + forms.slice(1).join(', ') + '. Что меняется — какое окончание?' : 'Какое окончание у слова?', o: opts, a: opts[0] }] })) }),
      sckor: C => ({ t: 'Найти однокоренные слова', items: C.SC_KOR.map(([w, cands, good, root, why]) => {
        const bad = cands.map((_, j) => j).filter(j => !good.includes(j)), gd = good.slice();
        const pick = bad.slice(0, 3); for (const j of gd) if (pick.length < 5) pick.push(j);
        pick.sort((a, b) => a - b);
        return { w, why: why.replace('добавить (добавить)', 'добавить (добавка)'), steps: pick.map(j => ({ q: 'Слово «' + cands[j] + '» — с тем же корнем, что «' + w + '»?', o: ['да', 'нет'], a: good.includes(j) ? 'да' : 'нет' })) };
      }) }),
      scalt: C => ({ t: 'Корень меняется — что произошло?', items: C.SC_ALT.map(([a, b, ans, why], i) => {
        const o = [ans]; for (const x of C.SC_ALTS) { if (o.length >= 4) break; if (x !== ans && (x.charCodeAt(0) + i) % 2 === 0) o.push(x); }
        for (const x of C.SC_ALTS) { if (o.length >= 4) break; if (!o.includes(x)) o.push(x); }
        return { w: a + ' — ' + b, why, steps: [{ q: 'Что произошло с корнем?', o: o.sort((x, y) => x.localeCompare(y)), a: ans }] };
      }) }),
      scbuild: C => ({ t: 'Собрать слово из частей', items: C.SC_BUILD.map(([m, w, pcs]) => {
        const T = C.scTok(w), word = C.scWord(T), root = T.find(x => x.k === 'к').t;
        const rev = pcs.slice().reverse().join(''), as = pcs.join(''), drop = pcs.slice(0, -1).join(''), swap = pcs.slice(1).concat(pcs[0]).join('');
        const note = C.scNote(T).replace(/-([^\s-]+)\*/g, '-$1- (формообразующий)');
        const o = uniq([word, rev, as, drop, swap]).filter((x, i) => i === 0 || x !== word).slice(0, 4);
        if (o.length < 2) return null;
        return { w: word === 'перебежал' ? 'Бегом пересёк улицу (о нём, в прошедшем времени)' : word === 'бабушка' ? 'Ласково о маме мамы' : m, why: 'Слово «' + word + '». Разбор: ' + note, steps: [
          { q: 'Какое слово получится из частей: ' + pcs.join(', ') + '?', o, a: word },
          { q: 'Какая из частей — корень?', o: uniq(pcs.filter(p => p !== 'ø')), a: root }] };
      }).filter(Boolean) }),
      scsoed: C => ({ t: 'О или е между корнями?', items: C.SC_SOED.map(([a, b, ans, why]) => ({ w: a + '_' + b, why, steps: [{ q: 'Какая соединительная гласная?', o: ['о', 'е'], a: ans }] })) }),
      scslozh: C => ({ t: 'Сколько корней в слове?', items: C.SC_SLOZH.map(([w, n]) => {
        const T = C.scTok(w);
        return { w: C.scWord(T), why: (n === 1 ? 'Простое слово. ' : 'Сложное слово. ') + 'Разбор: ' + C.scNote(T), steps: [{ q: 'Сколько корней в слове?', o: ['один корень', 'два корня'], a: n === 1 ? 'один корень' : 'два корня' }] };
      }) }),
      scalg: C => { const T = C.SC_TREE, S1 = ['слово не изменяется', 'окончание видно', 'окончание нулевое', 'на конце -ть, -ти, -л'], S2 = ['снимается начало', 'снимается конец', 'снимаются обе стороны', 'частей нет'];
        const it = (w, a1, a2, r) => ({ w, why: T[r].t, steps: [{ q: 'Что стоит в конце слова? Изменить слово.', o: S1, a: S1[a1] }, { q: 'Можно ли «снять» часть и получить слово?', o: S2, a: S2[a2] }] });
        return { t: 'Как разобрать слово по составу', items: [
          it('вчера', 0, 3, 'r_root'), it('лесной', 1, 1, 'r_suf'), it('стол', 2, 3, 'r_root'), it('выбегать', 3, 0, 'r_pref'), it('пригородный', 1, 2, 'r_both')
        ] }; }
    }
  };
};
