// Адаптеры схем главы «Прописные буквы» (propisn): pbcapg, pbcapq, pbfix.
'use strict';
module.exports = h => {
  const up = (w, u) => w.replace(/[A-Za-zА-Яа-яЁё]/, c => u ? c.toUpperCase() : c.toLowerCase());
  const cap = id => C => ({ t: 'Расставить прописные', items: C.PB_CAP[id].items.map(([ctx, ws, key, why]) => {
    const K = new Set(key), fmt = f => ws.map((w, j) => up(w, f(j))).join(' ');
    const right = fmt(j => K.has(j));
    const cand = [fmt(() => false), fmt(() => true), fmt(j => j === 0), fmt(j => j === ws.length - 1), fmt(j => !K.has(j))];
    const o = [right, ...cand.filter(x => x !== right)].filter((x, i, a) => a.indexOf(x) === i).slice(0, 4);
    return { w: ws.join(' ') + ' (' + ctx + ')', why, steps: [{ q: 'Как правильно написать?', o, a: right }] };
  }) });
  const strip = s => s.replace(/[.,!?;:…]+$/g, ''), strip2 = s => s.replace(/[.,!?;:…»]+$/g, '');
  return {
    drills: {
      pbcapg: cap('pbcapg'), pbcapq: cap('pbcapq'),
      pbfix: C => ({ t: 'Найти ошибку в прописных и строчных', items: C.PB_FIX.map(it => {
        const ws = it[0].split(' '); let [a, b] = it[1];
        if (/^«/.test(it[2]) && /^«/.test(ws[a - 1] || '')) a -= 1;
        const bad = strip(ws.slice(a, b + 1).join(' ')), badShow = bad.replace(/»$/, ''), good = strip(it[2]);
        const pool = ws.map((w, j) => [j, strip2(w)]).filter(([j, w]) => (j < a || j > b) && w.length >= 3 && !/^[—–-]$/.test(w));
        const sel = pool.length <= 3 ? pool : [pool[0], pool[Math.floor(pool.length / 2)], pool[pool.length - 1]];
        const wrongWord = it[0].includes('Война И Мир') ? 'И Мир' : badShow;
        return { w: it[0], why: it[3], steps: [
          { q: 'В каком слове прописная или строчная написана неверно?', o: [wrongWord, ...sel.map(x => x[1])], a: wrongWord },
          { q: 'Как правильно?', o: [good, bad], a: good }] };
      }) })
    }
  };
};
