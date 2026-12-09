// Адаптеры схем главы «Стили речи» (stili): svrazg, svkanc, svdoc.
'use strict';
module.exports = h => {
  const bare = w => w.replace(/\*/g, '').replace(/^[—–\-«»"(]+|[.,!?;:…»"”)]+$/g, '');
  // «нажать слова» -> «выбрать слово»: искомое слово среди обычных слов того же предложения
  function groups(ws) { const g = []; let cur = null; ws.forEach((w, j) => { if (/\*/.test(w)) { if (cur && cur.e === j - 1) { cur.e = j; cur.w.push(bare(w)); } else { cur = { s: j, e: j, w: [bare(w)] }; g.push(cur); } } }); return g; }
  function neutral(ws) { return ws.filter(w => !/\*/.test(w)).map(bare).filter(w => w.length >= 4 && !/[—\-]/.test(w)); }
  function pickN(arr, n) { const u = [...new Set(arr)]; if (u.length <= n) return u; return Array.from({ length: n }, (_, i) => u[Math.floor(i * u.length / n)]); }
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
          const alt = pickN(reps.filter((_, i) => i !== k), 3);
          return { w: flat(it[0]), why: it[2], steps: [
            { q: 'Какое слово или оборот — канцеляризм?', o: [g.w.join(' '), ...pickN(neu, 3)], a: g.w.join(' ') },
            { q: 'Чем его лучше заменить?', o: [it[1], ...alt.slice(0, 3)], a: it[1] }] };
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
          const roles = R[it.w], ex = it.parts.filter((_, i) => i === 0 || (it.eq || [])[i] !== (it.eq || [])[i - 1]);
          const steps = [];
          for (let k = 0; k < roles.length - 1 && steps.length < 5; k++) {
            const rem = roles.slice(k); let o = rem.slice(0, 5); if (!o.includes(roles[k])) o = [roles[k], ...o.slice(0, 4)];
            steps.push({ q: 'Что стоит на ' + (k + 1) + '-м месте в документе «' + it.w.toLowerCase() + '»?', o, a: roles[k] });
          }
          return { w: it.w + ': ' + it.parts.slice().sort(() => 0).map(p => p).slice(0, 0).join(''), why: it.why, steps };
        }).map(x => ({ ...x, w: x.w.replace(/: $/, '') })) };
      }
    }
  };
};
