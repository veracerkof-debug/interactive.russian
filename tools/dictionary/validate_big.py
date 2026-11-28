#!/usr/bin/env python3
"""Проверка партии статей большого словаря: python3 tools/dictionary/validate_big.py <имя партии>"""
import json, sys, re
n = sys.argv[1]
draft = {d['w']: d for d in json.load(open(f'.cache/dict/batches/{n}.json', encoding='utf-8'))}
res = json.load(open(f'tools/dictionary/big/{n}.json', encoding='utf-8'))
err = []; warn = []; seen = set(); vowels = 'аеёиоуыэюя'
for e in res:
    w = e.get('w')
    if w not in draft: err.append(f'{w}: нет в черновике'); continue
    if w in seen: err.append(f'{w}: дубль')
    seen.add(w)
    if e.get('skip'): continue
    for k in ('s', 'pos', 'd', 'p', 'syn'):
        if k not in e: err.append(f'{w}: нет поля {k}')
    s = e.get('s', '')
    if s != '?':
        if s.replace('́', '') != w: err.append(f'{w}: s не совпадает со словом ({s})')
        if s == w and sum(1 for c in w if c in vowels) > 1: warn.append(f'{w}: ударение не поставлено (оставлено намеренно)'); s = ''
        for pt in (s.split('-') if '-' in w else [s]) if s else []:   # в словах через дефис знак — в каждой части
            nv = sum(1 for c in pt if c in vowels)
            if pt.count('́') > 1 or (nv > 1 and 'ё' not in pt and pt.count('́') != 1): err.append(f'{w}: ударение ({s})')
    d = e.get('d') or []
    if not (1 <= len(d) <= 3): err.append(f'{w}: значений {len(d)}')
    for x in d:
        if len(x) > 140: err.append(f'{w}: длинное значение ({len(x)})')
        if not x[:1].isupper() or not re.search(r'[.!?…]$', x): err.append(f'{w}: значение без заглавной/точки: {x[:40]}')
        if re.search(r'\b' + re.escape(w[:max(4, len(w) - 3)]), x.lower()) and len(w) > 4: warn.append(f'{w}: однокоренное в значении (проверить): {x[:60]}')
    ex = e.get('ex')
    if ex:
        ok = any(ex.get('s') == c['s'] and ex.get('a') == c['a'] for c in draft[w].get('ex', []))
        if not ok: err.append(f'{w}: пример не из кандидатов')
missing = set(draft) - seen
if missing: err.append(f'нет статей: {sorted(missing)[:10]}… ({len(missing)})')
print(len(res), 'записей;', sum(1 for e in res if e.get('skip')), 'skip;', len(err), 'замечаний')
for x in err[:60]: print(' ', x)
for x in warn[:30]: print('  ?', x)
sys.exit(1 if err else 0)
