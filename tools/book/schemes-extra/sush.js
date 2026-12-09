// Адаптер схемы supick (labs.js) -> drill: «найти все существительные» превращается в вопросы «слово — существительное?» по 5 словам предложения.
module.exports = h => ({ drills: { supick: C => pick(C.SU_PICK, 'Найти существительные', 'существительное') } });
function pick(rows, t, kind) {
  const IS = /^\*.*\*[.,!?:;—]*$/, bare = s => s.replace(/[*.,!?:;—]/g, '');
  return { t, items: rows.map(([sent, why]) => {
    const toks = sent.split(' ').map((x, j) => ({ j, w: bare(x), yes: IS.test(x) }));
    const pos = toks.filter(x => x.yes).slice(0, 3), neg = toks.filter(x => !x.yes && x.w.length >= 4).slice(0, 5 - pos.length > 2 ? 2 : 5 - pos.length);
    const ch = pos.concat(neg).sort((a, b) => a.j - b.j);
    return { w: sent.replace(/\*/g, ''), why, steps: ch.map(x => ({ q: 'Слово «' + x.w + '» — ' + kind + '?', o: ['да', 'нет'], a: x.yes ? 'да' : 'нет' })) };
  }) };
}
