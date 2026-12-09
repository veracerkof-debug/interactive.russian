// Схемы главы «Слог и перенос» -> drill (labs.js: slcount, slgo, slcut, slopen, slper, slper2, slvs).
// Правила переноса (slWhy) скопированы из labs.js: функции в константы главы не попадают.
module.exports = h => {
  const V = 'аеёиоуыэюя', isV = c => V.includes(c), isC = c => /[бвгджзйклмнпрстфхцчшщ]/.test(c);
  function why(w, k) {
    w = w.toLowerCase(); const L = w.slice(0, k), R = w.slice(k), a = w[k - 1], b = w[k];
    if (L.length < 2 || R.length < 2) return false;
    if (![...L].some(isV) || ![...R].some(isV)) return false;
    if (b === 'ь' || b === 'ъ') return false;
    if (b === 'й' && isV(a)) return false;
    if (isC(a) && a !== 'й' && isV(b)) return false;
    if (isC(a) && a === b) return true;
    if (k >= 2 && w[k - 2] === a && isC(a)) return false;
    if (k + 1 < w.length && w[k + 1] === b && isC(b)) return false;
    if (a === 'й') return true;
    if (!isV(b)) {
      let i = k - 1; while (i >= 0 && !isV(w[i])) i--;
      let j = k; while (j < w.length && !isV(w[j])) j++;
      const run = w.slice(i + 1, j), m = run.search(/[ьъ](?=[^ьъ])/);
      if (m >= 0) { const at = i + 1 + m + 1; if (k !== at) return false; }
    }
    return true;
  }
  const per = w => { const o = []; for (let k = 1; k < w.length; k++) if (why(w, k)) o.push(k); return o; };
  const nV = w => [...w].filter(isV).length;
  const sh = x => x.split(':')[0].trim();
  const spread = (a, n) => a.length <= n ? a : Array.from({ length: n }, (_, i) => a[Math.floor(i * a.length / n)]);
  const rot = (arr, i) => { const r = arr.slice(1); r.splice(i % (r.length + 1), 0, arr[0]); return r; };   // верный (arr[0]) на месте i

  return { drills: {
    slcount: C => ({ t: 'Сколько слогов?', items: C.SL_CNT.map(([w, c]) => ({ w, why: c.replace('Ъ и й не считаются', 'Ъ слога не образует'), steps: [{ q: 'Сколько слогов в слове?', o: ['1', '2', '3', '4', '5'], a: String(nV(w)) }] })) }),

    slgo: C => ({ t: 'Куда уходит согласный', items: C.SL_GOW.map(([w, path]) => {
      let cur = 'start'; const steps = [];
      for (const j of path) { const n = C.SL_GO[cur]; steps.push({ q: n.q, o: n.o.map(x => sh(x[0])), a: sh(n.o[j][0]) }); cur = n.o[j][1]; }
      const why = cur === 'r_disp' ? 'Спорный случай: учёные делят такие слова на слоги по-разному (' + w.slice(0, 2) + '-' + w.slice(2) + ' или ' + w.slice(0, 3) + '-' + w.slice(3) + '). В заданиях на слоги таких слов нет.'
        : (w === 'маяк' ? 'Буква я после гласной даёт два звука, [й\'а]: [ма-й\'ак]. ' : '') + C.SL_GO[cur].t;
      return { w, why, steps };
    }) }),

    slcut: C => ({ t: 'Режем слово на слоги', items: C.SL_CUT.map((d, i) => {
      const parts = d.split('-'), w = parts.join(''); const bs = []; let p = 0; parts.slice(0, -1).forEach(s => { p += s.length; bs.push(p); });
      const bi = Math.floor(bs.length / 2), b = bs[bi], mk = set => { let s = '', last = 0; [...set].sort((x, y) => x - y).forEach(k => { s += w.slice(last, k) + '-'; last = k; }); return s + w.slice(last); };
      const bad = [];
      for (const nb of [b - 1, b + 1]) if (nb >= 1 && nb < w.length && !bs.includes(nb)) { const set = bs.slice(); set[bi] = nb; bad.push(mk(set)); }
      const sylls = parts.map(s => { const x = s.replace(/[ьъ]$/, ''); return s + ' — ' + (isV(x[x.length - 1]) ? 'открытый' : 'закрытый'); }).join('; ');
      return { w, why: sylls, steps: [{ q: 'Как слово делится на слоги?', o: rot([d, ...bad], i), a: d }] };
    }) }),

    slopen: C => ({ t: 'Открытый или закрытый слог?', items: spread(C.SL_OPW, 12).map(d => {
      const sy = d.split('-');
      return { w: sy.join(' — '), why: 'Открытый слог кончается гласным звуком, закрытый — согласным. Буква ь звука не даёт: «конь» кончается звуком [н\'].',
        steps: sy.slice(0, 5).map(s => { const x = s.replace(/[ьъ]$/, ''); return { q: 'Слог «' + s + '» — какой?', o: ['открытый', 'закрытый'], a: isV(x[x.length - 1]) ? 'открытый' : 'закрытый' }; }) };
    }) }),

    slper: C => perDrill(C.SL_PW.slper),
    slper2: C => perDrill(C.SL_PW.slper2),

    slvs: C => ({ t: 'Слоги и перенос', items: C.SL_VS.map(([w, s, n, c]) => {
      const k = per(w.toLowerCase()).length;
      return { w, why: c, steps: [
        { q: 'Сколько слогов в слове?', o: ['1', '2', '3', '4'], a: String(n) },
        { q: 'Сколько способов переноса у слова?', o: ['не переносится', '1', '2', '3'], a: k === 0 ? 'не переносится' : String(k) }] };
    }) }),
  } };

  function perDrill(words) {
    return { t: 'Где можно перенести', items: spread(words, 12).map(w => {
      const lw = w.toLowerCase(), ok = per(lw), all = []; for (let k = 1; k < w.length; k++) all.push(k);
      const bad = spread(all.filter(k => !ok.includes(k)), 3), fmt = k => w.slice(0, k) + '-' + w.slice(k);
      let opts, a;
      if (ok.length) { const g = ok[Math.floor((ok.length - 1) / 2)]; a = fmt(g); opts = [g, ...bad].sort((x, y) => x - y).map(fmt); }
      else { a = 'не переносится'; opts = [...bad.map(fmt), a]; }
      const why = ok.length ? 'Допустимые переносы: ' + ok.map(fmt).join(', ') + '.' : 'Слово не переносится: каждое место нарушает какое-то правило.';
      return { w, why, steps: [{ q: 'Какой перенос допустим?', o: opts, a }] };
    }) };
  }
};
