// Адаптер схемы glpick (labs.js) -> drill: «найти все существительные» превращается в вопросы «слово — глагол?» по 5 словам предложения.
module.exports = h => ({ drills: { glpick: C => pick(C.GL_PICK, "Найти глаголы", "глагол") } });
function pick(rows, t, kind) {
  const IS = /^\*.*\*[.,!?:;—]*$/, bare = s => s.replace(/[*.,!?:;—]/g, '');
  return { t, items: rows.map(([sent, why]) => {
    const toks = sent.split(' ').map((x, j) => ({ j, w: bare(x), yes: IS.test(x) }));
    const pos = toks.filter(x => x.yes).slice(0, 3), neg = toks.filter(x => !x.yes && x.w.length >= 4).slice(0, 5 - pos.length > 2 ? 2 : 5 - pos.length);
    const ch = pos.concat(neg).sort((a, b) => a.j - b.j);
    return { w: sent.replace(/\*/g, ''), why, steps: ch.map(x => ({ q: 'Слово «' + x.w + '» — ' + kind + '?', o: ['да', 'нет'], a: x.yes ? 'да' : 'нет' })) };
  }) };
}
