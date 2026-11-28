#!/usr/bin/env python3
"""Упаковка статей большого словаря: tools/dictionary/big/b*.json → src/data/dictionary/big.js (const BIG=[…]).
Компактные ключи: w слово, s ударение, o часть речи, d значения, p пометы, e пример [текст, автор, произведение], y синонимы, n заметка.
Слова с skip и неуверенным ударением ('?') пропускаются или идут без ударения; слова из «умного словаря» (entries-*.js) не дублируются."""
import json, glob, re
have = set()
for fn in ('src/data/dictionary/entries-1.js', 'src/data/dictionary/entries-2.js'):
    have |= set(re.findall(r'"w": "([^"]+)"', open(fn, encoding='utf-8').read()))
out = []; skip = 0
for f in sorted(glob.glob('tools/dictionary/big/b*.json')):
    for e in json.load(open(f, encoding='utf-8')):
        if e.get('skip') or e['w'] in have: skip += 1; continue
        s = e.get('s', ''); s = '' if s == '?' else s
        s = re.sub('([ёьъ])\u0301', r'\1', s)   # знак ударения над ё/ь/ъ — ошибка черновика
        r = {'w': e['w'], 'o': e['pos'], 'd': e['d']}
        if s: r['s'] = s
        if e.get('p'): r['p'] = e['p']
        ex = e.get('ex')
        if ex: r['e'] = [re.sub(r'\s*(--|—|–)\s*', ' — ', ex['s']).strip(), ex['a'], ex['w']]
        sy = [x for x in (e.get('syn') or []) if re.fullmatch(r'[а-яё]+(?:[ -][а-яё]+)*', x) and x != e['w']][:3]   # отсекаем мусор разбора («0», «-», «1»)
        if sy: r['y'] = sy
        if e.get('note'): r['n'] = e['note']
        out.append(r)
out.sort(key=lambda r: r['w'])
open('src/data/dictionary/big.js', 'w', encoding='utf-8').write('const BIG=' + json.dumps(out, ensure_ascii=False, separators=(',', ':')) + ';\n')
print(len(out), 'статей;', skip, 'пропущено')
