// Адаптеры схем главы «Стили речи» (stili): svrazg, svkanc, svdoc.
'use strict';
module.exports = h => {
  const bare = w => w.replace(/\*/g, '').replace(/^[—–\-«»"(]+|[.,!?;:…»"”)]+$/g, '');
  // «нажать слова» -> «выбрать слово»: искомое слово среди обычных слов того же предложения
  function groups(ws) { const g = []; let cur = null; ws.forEach((w, j) => { if (/\*/.test(w)) { if (cur && cur.e === j - 1 && !/[,.!?;:…]\*?$/.test(ws[j - 1])) { cur.e = j; cur.w.push(bare(w)); } else { cur = { s: j, e: j, w: [bare(w)] }; g.push(cur); } } }); return g; }
  function neutral(ws) { return ws.filter(w => !/\*/.test(w)).map(bare).filter(w => w.length >= 5 && !/[—\-]/.test(w)); }
  function pickN(arr, n) { const seen = new Set(), u = arr.filter(x => !seen.has(x.toLowerCase()) && seen.add(x.toLowerCase())); if (u.length <= n) return u; return Array.from({ length: n }, (_, i) => u[Math.floor(i * u.length / n)]); }
  const flat = s => s.replace(/\*/g, '');
  return {
    drills: {
      svrazg: C => ({ t: 'Найти приметы разговорной речи', items: C.SV_TAP.svrazg.items.map(it => {
        const ws = it[0].split(' '), gs = groups(ws), neu = neutral(ws);
        const use = gs.length > 1 ? [gs[0], gs[gs.length - 1]] : gs;
        const steps = use.map(g => ({ q: 'Какое слово — примета разговорной речи?', o: [g.w.join(' '), ...pickN(neu, 3)], a: g.w.join(' ') }));
        return { w: flat(it[0]), why: it[1], steps };
      }).filter(x => x.steps.every(s => s.o.length >= 3)) }),
      svkanc: C => {
        const items = C.SV_TAP.svkanc.items, reps = items.map(i => i[1]);
        return { t: 'Найти канцеляризм', items: items.map((it, k) => {
          const ws = it[0].split(' '), g = groups(ws)[0], neu = neutral(ws);
          const alt = pickN(reps.filter((r, i) => i !== k && r !== 'сейчас' && !r.startsWith(it[1]) && !it[1].startsWith(r)), 3);
          // «сейчас» — верная замена только для «в данный момент»; к «на сегодняшний день» оно тоже подходит, поэтому неверным не предлагается
          return { w: flat(it[0]), why: it[2].replace('Мы отдыхали вечером у реки.', 'Мы вечером отдыхали у костра.').replace('в лесу появились первые подснежники', 'в лесу появились подснежники'), steps: [
            { q: 'Какое слово или оборот — канцеляризм?', o: [g.w.join(' '), ...pickN(neu, 3)], a: g.w.join(' ') },
            { q: 'Как проще и естественнее сказать то же самое?', o: [it[1], ...alt.slice(0, 3)], a: it[1] }] };
        }) };
      },
      // части документа по порядку: на каждом месте — роль части (роль — по пояснению why в данных)
      svdoc: C => {
        const R = {
          'Заявление': ['кому (адресат)', 'от кого', 'название', 'текст просьбы', 'подпись и дата'],
          'Расписка': ['название', 'кто получил', 'от кого получил', 'что получено', 'зачем и на какой срок', 'подпись и дата'],
          'Доверенность': ['название', 'кто доверяет', 'кому доверяет', 'что доверяет', 'подпись и дата'],
          'Объявление': ['призыв к вниманию', 'когда и где', 'что состоится', 'кто приглашается'],
          'Объяснительная записка': ['кому (адресат)', 'от кого', 'название', 'что произошло и почему', 'подпись и дата']
        };
        return { t: 'Собрать документ', items: C.SV_ORD.svdoc.items.filter(it => R[it.w] && R[it.w].length >= 3).map(it => {
          const roles = R[it.w];
          const steps = [];
          if (it.w === 'Объявление') {
            // «когда и где» и «что состоится» можно поставить в любом порядке — спрашиваем только о крайних местах
            steps.push({ q: 'Что стоит на 1-м месте?', o: [roles[1], roles[0], roles[3], roles[2]], a: roles[0] }, { q: 'Что стоит на последнем месте?', o: [roles[0], roles[3], roles[2], roles[1]], a: roles[3] });
            return { w: 'Документ: объявление', why: 'Призыв к вниманию стоит первым, приглашение — последним; «когда и где» и «что состоится» следуют между ними.', steps };
          }
          for (let k = 0; k < roles.length - 1 && steps.length < 5; k++) {
            const rem = roles.slice(k); let o = rem.slice(0, 5); o = o.map((_, i) => o[(i + k + 1) % o.length]);
            steps.push({ q: 'Что стоит на ' + (k + 1) + '-м месте?', o, a: roles[k] });
          }
          return { w: 'Документ: ' + it.w.toLowerCase(), why: it.why, steps };
        }) };
      }
    }
  };
};
