// Адаптер схемы sdfix (labs.js) -> drill: «найти слово с ошибкой» (нажать слово) превращается в два шага: какое слово/группа записаны неверно и как правильно.
module.exports = h => {
  const strip = s => s.replace(/[.,!?:;—]+$/, '');
  return { drills: { sdfix: C => ({ t: 'Найти ошибку: слитно, дефис, раздельно', items: C.SD_FIX.map(([sent, [a, b], right, why], i) => {
    const ws = sent.split(' ').map(strip), bad = ws.slice(a, b + 1).join(' ');
    const others = []; ws.forEach((w, j) => { if ((j < a || j > b) && w.length > 3 && !others.includes(w)) others.push(w); });
    const o = [bad, ...others.slice(0, 3)]; if (i % 2) o.reverse();
    const wrong = bad, ans2 = strip(right);
    const o2 = i % 2 ? [wrong, ans2] : [ans2, wrong];
    return { w: sent, why, steps: [
      { q: 'В каком слове (словах) написание неверно?', o, a: bad },
      { q: 'Как написать правильно?', o: o2, a: ans2 }] };
  }) }) } };
};
