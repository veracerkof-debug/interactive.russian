// Адаптеры схем главы «Выразительные средства» (vyraz): vytap, vyepit, vyalgo.
'use strict';
module.exports = h => {
  const bare = w => w.replace(/\*/g, '').replace(/^[—–\-«»"(]+|[.,!?;:…»"”)]+$/g, '');
  function groups(ws) { const g = []; let cur = null; ws.forEach((w, j) => { if (/\*/.test(w)) { if (cur && cur.e === j - 1 && !/[,.!?;:…]\*?$/.test(ws[j - 1])) { cur.e = j; cur.w.push(bare(w)); } else { cur = { s: j, e: j, w: [bare(w)] }; g.push(cur); } } }); return g; }
  function neutral(ws) { return ws.filter(w => !/\*/.test(w)).map(bare).filter(w => w.length >= 5 && !/[—\-]/.test(w)); }
  function pickN(arr, n) { const seen = new Set(), u = arr.filter(x => !seen.has(x.toLowerCase()) && seen.add(x.toLowerCase())); if (u.length <= n) return u; return Array.from({ length: n }, (_, i) => u[Math.floor(i * u.length / n)]); }
  const tap = (id, title, q) => C => ({ t: title, items: C.VY_TAP[id].items.map(it => {
    const ws = it[0].split(' '), gs = groups(ws), neu = neutral(ws);
    const use = gs.length > 1 ? [gs[0], gs[gs.length - 1]] : gs;
    const why = it[1].toLowerCase(), pri = neu.filter(w => w.length > 4 && why.includes(w.toLowerCase().slice(0, -2)));
    return { w: it[0].replace(/\*/g, ''), why: it[1], steps: use.map(g => ({ q, o: [g.w.join(' '), ...pickN([...pri, ...neu], 3)], a: g.w.join(' ') })) };
  }) });
  return {
    drills: {
      vyepit: tap('vyepit', 'Найти эпитеты', 'Какое слово — эпитет (образное определение)?'),
      vytap: tap('vytap', 'Найти олицетворение', 'Какое слово делает неживое живым (олицетворение)?'),
      // «собрать алгоритм по порядку»: шаг на каждом месте (короткие названия шагов — по данным схемы)
      vyalgo: C => {
        const SH = [
          ['Прочитать вслух', 'Найти повторы звуков', 'Назвать приём', 'Понять, что звуки изображают', 'Проверить связь со смыслом'],
          ['Найти выразительное слово', 'Назвать средство', 'Заменить нейтральным и сравнить', 'Записать роль'],
          null,
          ['Найти слово в переносном значении', 'Спросить: похожи или связаны?', 'Добавить «как» или пропущенное слово', 'Назвать троп'],
          ['Посмотреть на повтор или пропуск', 'Найти место повтора', 'Назвать фигуру', 'Сказать, что она даёт тексту']];
        const rot = (a, k) => a.map((_, i) => a[(i + k + 1) % a.length]);
        return { t: 'Собрать алгоритм', items: C.VY_ORD.vyalgo.items.map((it, n) => {
          const P = SH[n] || it.parts, steps = [];
          if (P.length !== it.parts.length) return null;
          if (it.w === 'План анализа отрывка') {
            // порядок «звуки — тропы — фигуры» условный, поэтому спрашиваем только о начале, конце и шаге перед выводом
            return { w: it.w, why: 'Сначала общее (тема и настроение), затем средства — звуки, тропы, фигуры (их порядок свободен), потом роль всех средств вместе и в конце вывод об образе.',
              steps: [{ q: 'Какой шаг на 1-м месте?', o: ['Звуки', 'Вывод об образе', 'Тема и настроение отрывка', 'Роль всех средств вместе'], a: 'Тема и настроение отрывка' },
                { q: 'Какой шаг на последнем месте?', o: ['Тропы', 'Тема и настроение отрывка', 'Вывод об образе', 'Роль всех средств вместе'], a: 'Вывод об образе' },
                { q: 'Какой шаг стоит прямо перед выводом?', o: ['Роль всех средств вместе', 'Фигуры', 'Звуки', 'Тема и настроение отрывка'], a: 'Роль всех средств вместе' }] };
          }
          for (let k = 0; k < P.length - 1 && steps.length < 5; k++) steps.push({ q: 'Какой шаг на ' + (k + 1) + '-м месте?', o: rot(P.slice(k, k + 5), k), a: P[k] });
          return { w: it.w, why: it.why, steps };
        }).filter(Boolean) };
      }
    }
  };
};
