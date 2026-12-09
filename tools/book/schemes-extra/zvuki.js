/* Схемы главы «Звуки и буквы» (zvuki) -> drill/scheme. Данные — константы src/chapters/zvuki/labs.js (C). */
'use strict';
module.exports = h => {
  const { esc } = h;
  const drills = {}, tables = {};
  const ACC = '́';
  const sw = n => n === 1 ? 'слог' : n < 5 ? 'слога' : 'слогов';
  const uniq = a => [...new Set(a)];
  const cap = s => s[0].toUpperCase() + s.slice(1);
  const pl = (n, a, b, c) => n % 10 === 1 && n % 100 !== 11 ? a : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20) ? b : c;
  const BZ = (nb, ns) => nb + ' ' + pl(nb, 'буква', 'буквы', 'букв') + ', ' + ns + ' ' + pl(ns, 'звук', 'звука', 'звуков');

  // Алфавит: гласные и согласные таблицами
  tables.zvalpha = C => {
    const A = C.ZV_ABC; if (!A) return null;
    const SND = { а: '[а]', е: "[э], [й'э]", ё: "[о], [й'о]", и: "[и], [ы], [й'и]", о: '[о], [а]', у: '[у]', ы: '[ы]', э: '[э]', ю: "[у], [й'у]", я: "[а], [й'а]" };
    const HARD = 'жцш', SOFT = 'йчщ';
    const snd = x => x[2] === 'v' ? SND[x[0]] : x[2] === 'z' ? 'звука нет'
      : HARD.includes(x[0]) ? `[${x[0]}] — твёрдый` : SOFT.includes(x[0]) ? `[${x[0]}'] — мягкий` : `[${x[0]}], [${x[0]}']`;
    const kind = { v: 'гласная', c: 'согласная', z: 'без звука' };
    const row = x => [esc(cap(x[0]) + ' ' + x[0]), esc(x[1]), esc(kind[x[2]]), '{m|' + esc(snd(x)) + '}'];
    const vow = A.filter(x => x[2] === 'v'), rest = A.filter(x => x[2] !== 'v');
    const chunks = [vow]; const n = Math.ceil(rest.length / 8); const sz = Math.ceil(rest.length / n);
    for (let i = 0; i < rest.length; i += sz) chunks.push(rest.slice(i, i + sz));
    const variants = chunks.map((c, i) => ({ id: 'v' + (i + 1), label: i === 0 ? 'Гласные' : (cap(c[0][0]) + '–' + cap(c[c.length - 1][0])), head: ['Буква', 'Название', 'Какая', 'Звуки'], rows: c.map(row), d: '' }));
    return { title: 'Алфавит', reveal: 'rows', layers: [{ id: 'snd', label: 'Звуки', kind: 'highlight', level: 1, default: false }], variants,
      note: '10 гласных, 21 согласная; ъ и ь звуков не обозначают.' };
  };

  // Ударный и безударные
  drills.zvudar = C => {
    const W = C.ZV_UD, P = C.zvP, TR = C.zvTr; if (!W || !P || !TR) return null;
    const VL = 'аоуыэияёюе';
    return { t: 'Ударный и безударные', items: W.map(w => {
      const p = P(w), vs = p.filter(c => VL.includes(c.l)), st = vs.findIndex(c => c.s.join('').includes(ACC));
      if (st < 0 || vs.length < 2) return null;
      const lab = (c, i) => (i + 1) + '-й слог (' + c.l + ')';
      return { w, why: 'Произносится ' + TR(w) + '; ударный гласный — ' + vs[st].l + '.', steps: [{ q: 'Какой гласный под ударением?', o: vs.map(lab), a: lab(vs[st], st) }] };
    }).filter(Boolean) };
  };

  // Гласные буквы парами
  tables.zvvow = C => {
    const V = C.ZV_VOWL; if (!V) return null;
    const S = { а: '[а]', я: '[а] + мягкость', о: '[о]', ё: '[о] + мягкость', у: '[у]', ю: '[у] + мягкость', э: '[э]', е: '[э] + мягкость', ы: '[ы]', и: '[и] + мягкость' };
    const U = { а: '[а]; после ч, щ — [и]', я: 'после мягкого — [и]', о: '[а]', ё: 'почти всегда ударная', у: '[у]', ю: '[у]', э: '—', е: 'после мягкого — [и]', ы: '[ы]', и: '[и]' };
    const mk = (id, label, list) => ({ id, label, head: ['Буква', 'Звук', 'Пример', 'Без ударения'],
      rows: list.map(l => [esc(l), '{m|' + esc(S[l]) + '}', esc(V[l][1].split(';')[0]), esc(U[l])]), d: '' });
    return { title: 'Гласные буквы парами', reveal: 'rows', layers: [{ id: 'snd', label: 'Звук', kind: 'highlight', level: 1, default: false }],
      variants: [mk('v1', 'После твёрдого', ['а', 'о', 'у', 'э', 'ы']), mk('v2', 'После мягкого', ['я', 'ё', 'ю', 'е', 'и'])],
      note: 'После ж, ш, ц буква и читается [ы]. В начале слова и после гласных е, ё, ю, я дают два звука.' };
  };

  // Пары согласных
  tables.zvpairs = C => {
    const G = C.ZV_ZG, N = C.ZV_ZN, M = C.ZV_TM; if (!G || !N || !M) return null;
    const tm = Object.keys(M), half = Math.ceil(tm.length / 2);
    const tmRows = ks => ks.map(l => [esc('[' + l + ']'), esc("[" + l + "']"), esc(M[l])]);
    const ALW = { ж: 'жир, рожь', ш: 'шило, шёл', ц: 'цирк, цифра', ч: 'час, чудо', щ: 'щука, роща', й: 'йод, край' };
    return { title: 'Пары согласных', reveal: 'rows',
      variants: [
        { id: 'v1', label: 'Звонкие — глухие', head: ['Звонкий', 'Глухой', 'Различают слова'], rows: G.map(x => [esc('[' + x[0] + ']'), esc('[' + x[1] + ']'), esc(x[2])]), d: '' },
        { id: 'v2', label: 'Без пары', head: ['Звук', 'Группа', 'Пример'], rows: Object.keys(N).map(l => [esc('[' + l + ('йчщ'.includes(l) ? "'" : '') + ']'), esc(/^(глух)/.test(N[l]) ? 'глухой непарный' : 'звонкий (сонорный)'), esc(N[l].includes(' — ') ? N[l].split(' — ').pop() : N[l].split(': ').pop())]), d: '' },
        { id: 'v3', label: 'Твёрдые — мягкие 1', head: ['Твёрдый', 'Мягкий', 'Слова'], rows: tmRows(tm.slice(0, half)), d: '' },
        { id: 'v4', label: 'Твёрдые — мягкие 2', head: ['Твёрдый', 'Мягкий', 'Слова'], rows: tmRows(tm.slice(half)), d: '' },
        { id: 'v5', label: 'Без пары по мягкости', head: ['Звук', 'Всегда', 'Слова'], rows: Object.keys(ALW).map(l => [esc('[' + l + ('йчщ'.includes(l) ? "'" : '') + ']'), esc('жшц'.includes(l) ? 'твёрдый' : 'мягкий'), esc(ALW[l])]), d: '' }],
      note: 'На конце слова и перед глухим звонкий парный звучит как глухой.' };
  };

  // Сколько букв и звуков
  drills.zvcount = C => {
    const P = C.zvP, CNT = C.zvCnt, TR = C.zvTr; if (!P || !CNT || !TR) return null;
    const W = ['ёж', 'ёлка', 'юла', 'яма', 'день', 'пальто', 'мышь', 'щука', 'вьюга', 'объём', 'семья', 'честный'];
    return { t: 'Сколько букв и звуков', items: W.map(w => {
      const [nb, ns] = CNT(w), p = P(w);
      const notes = p.map(c => c.s.length === 2 ? c.l + ' — два звука' : !c.s.length ? c.l + ' — без звука' : '').filter(Boolean);
      const o = uniq([ns - 1, ns, ns + 1].filter(x => x >= 1).map(String));
      return { w, why: TR(w) + ': ' + BZ(nb, ns) + (notes.length ? '; ' + notes.join('; ') : '') + '.',
        steps: [{ q: 'Букв: ' + nb + '. Сколько звуков?', o, a: String(ns) },
          { q: 'Чего больше?', o: ['Букв больше', 'Звуков больше', 'Поровну'], a: nb > ns ? 'Букв больше' : ns > nb ? 'Звуков больше' : 'Поровну' }] };
    }) };
  };

  // Пояснение к «сбор»: общий текст данных неясен («часть, которая пишется одинаково»)
  const fixNote = t => t.startsWith('Буква с здесь') ? 'Буква с здесь — приставка с-: она пишется одинаково, хотя произносится [з] (сбор, сбить, сделать; глава «Приставки»).' : t;
  // Сильная и слабая позиция
  drills.zvpos = C => {
    const D = C.ZV_POS; if (!D) return null;
    const WHERE = ['на конце слова', 'перед глухим согласным', 'перед звонким согласным', 'перед л, м, н, р, в, й'];
    return { t: 'Сильная и слабая позиция', items: D.map(x => {
      const [w, rel, , rtr, l, snd, reason, note] = x, weak = l !== snd.replace("'", '');
      const wi = reason.startsWith('на конце') ? 0 : reason.startsWith('перед глухим') ? 1 : reason.startsWith('перед звонким') ? 2 : 3;
      const steps = [{ q: 'Где стоит согласный «' + l + '»?', o: WHERE, a: WHERE[wi] }, { q: 'Какая это позиция?', o: ['Сильная', 'Слабая'], a: weak ? 'Слабая' : 'Сильная' }];
      if (weak) steps.push({ q: 'Какой звук слышится на месте «' + l + '»?', o: ['[' + snd + ']', '[' + l + ']'], a: '[' + snd + ']' });
      return { w: w.replace(l, '*' + l + '*'), why: weak ? (rel !== '—' ? 'Проверка: ' + rel + ' ' + rtr + '.' : fixNote(note || reason)) : fixNote(note || reason), steps };
    }) };
  };

  // Разбор по шагам: транскрипция, слоги, число букв и звуков, характеристика звука
  drills.zvrazbor = C => {
    const R = C.ZV_RZ, P = C.zvP, CNT = C.zvCnt, TR = C.zvTr, KIND = C.zvKind, CH = C.zvChar; if (!R || !P || !CNT || !TR || !KIND || !CH) return null;
    return { t: 'Фонетический разбор по шагам', items: R.map(([w]) => {
      const p = P(w), [nb, ns] = CNT(w), all = p.flatMap(c => c.s), vs = all.filter(s => KIND(s) === 'v'), ui = vs.findIndex(s => s.includes(ACC)) + 1;
      const tr = TR(w), bad1 = '[' + w.replace(/[ьъ]/g, '') + ']', bad2 = tr.replace(/'/g, '');
      const ans1 = vs.length + ' ' + sw(vs.length) + (vs.length > 1 ? ', ударный ' + ui + '-й' : ', ударный');
      const o1 = uniq([ans1, vs.length + ' ' + sw(vs.length) + (vs.length > 1 ? ', ударный ' + (ui === 1 ? 2 : 1) + '-й' : ', безударный'), (vs.length + 1) + ' ' + sw(vs.length + 1) + ', ударный ' + ui + '-й']);
      const cnt = (b, s) => 'букв ' + b + ', звуков ' + s;
      const ans3 = cnt(nb, ns), o3 = uniq([ans3, cnt(nb, ns + 1), cnt(nb, Math.max(1, ns - 1)), cnt(nb + 1, ns)]);
      const cs = all.find(s => KIND(s) !== 'v' && s !== "й'") || all.find(s => KIND(s) !== 'v'), steps = [{ q: 'Как записать транскрипцию?', o: uniq([tr, bad1, bad2]), a: tr }, { q: 'Сколько слогов, какой ударный?', o: o1, a: ans1 }, { q: 'Сколько букв и звуков?', o: o3, a: ans3 }];
      if (cs) {
        const good = CH(cs).replace(/^согл\., /, '');
        const flip = (g, A, B) => g.split(', ').map(t => t.startsWith(A + ' ') ? B + t.slice(A.length) : t.startsWith(B + ' ') ? A + t.slice(B.length) : t).join(', ');
        const flipV = flip(good, 'зв.', 'глух.'), flipT = flip(good, 'тв.', 'мягк.');
        steps.push({ q: 'Какой это звук: [' + cs + ']?', o: uniq([good, flipV, flipT]), a: good });
      }
      return { w, why: tr + ': ' + BZ(nb, ns) + '.', steps };
    }) };
  };

  return { drills, tables };
};
