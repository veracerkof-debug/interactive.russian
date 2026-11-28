#!/usr/bin/env python3
"""Применить правки проверяющих: tools/dictionary/big/fixes/r*.json → в партии tools/dictionary/big/b*.json.
Правка: {w, f (s|pos|d|p|syn|ex|drop), v, why}. Применяются по слову; результат печатается сводкой. Журнал — tools/dictionary/big/fixes/applied.log."""
import json, glob, re, collections
fx = []
for f in sorted(glob.glob('tools/dictionary/big/fixes/r*.json')):
    try: fx += json.load(open(f, encoding='utf-8'))
    except Exception as e: print('ПРОПУЩЕН', f, e)
by = collections.defaultdict(list)
for x in fx: by[x['w']].append(x)
stat = collections.Counter(); log = []
for pf in sorted(glob.glob('tools/dictionary/big/b*.json')):
    data = json.load(open(pf, encoding='utf-8')); ch = False
    for e in data:
        for x in by.get(e['w'], []):
            f, v = x['f'], x.get('v')
            if e.get('skip') and f != 'drop': continue
            if f == 's':
                if isinstance(v, str) and v.replace('́', '') == e['w'] and v != e.get('s'): e['s'] = v
                else: continue
            elif f == 'pos':
                if isinstance(v, str) and v: e['pos'] = v
                else: continue
            elif f == 'd':
                if isinstance(v, list) and 1 <= len(v) <= 3 and all(isinstance(t, str) and t.strip() for t in v): e['d'] = v
                else: continue
            elif f == 'p':
                if isinstance(v, list): e['p'] = v
                else: continue
            elif f == 'syn':
                if isinstance(v, list): e['syn'] = v[:3]
                else: continue
            elif f == 'ex':
                if v is None: e['ex'] = None
                else: continue
            elif f == 'drop':
                e.clear(); e.update({'w': x['w'], 'skip': str(v)})
            else: continue
            stat[f] += 1; ch = True; log.append(f"{x['w']}\t{f}\t{x.get('why','')}")
    if ch: json.dump(data, open(pf, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
open('tools/dictionary/big/fixes/applied.log', 'w', encoding='utf-8').write('\n'.join(log) + '\n')
print('правок в файлах:', len(fx), '; применено:', dict(stat))
