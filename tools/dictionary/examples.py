#!/usr/bin/env python3
"""Примеры из классики для слов словаря: python3 tools/dictionary/examples.py words.txt → .cache/dict/examples.json
{лемма: [{a: автор, w: произведение, s: предложение}, …до 4, разные авторы}. Предложения 40–150 знаков, без цифр и латиницы."""
import json, re, sys, collections
import pymorphy3
m = pymorphy3.MorphAnalyzer()
words = [w.strip() for w in open(sys.argv[1], encoding='utf-8') if w.strip()]
W = set(words)
tok = re.compile(r"[А-Яа-яЁё]+(?:-[А-Яа-яЁё]+)*")
cache = {}
def lem(w):
    r = cache.get(w)
    if r is None:
        r = cache[w] = {p.normal_form for p in m.parse(w)[:2]}
    return r
cand = collections.defaultdict(list)
for ln in open('.cache/lit/sent.jsonl', encoding='utf-8'):
    d = json.loads(ln); s = d['s']
    if not (40 <= len(s) <= 150) or re.search(r'[0-9A-Za-z\[\]]', s) or s.count('—') > 2: continue
    if not re.match(r'^[А-ЯЁ«—]', s) or not re.search(r'[.!?…»]$', s): continue
    hit = set()
    for t in tok.findall(s):
        for l in lem(t.lower()):
            if l in W: hit.add(l)
    for l in hit:
        c = cand[l]
        if len(c) < 40: c.append({'a': d['a'], 'w': d['w'], 's': s})
out = {}
for l, c in cand.items():
    seen = set(); pick = []
    for x in sorted(c, key=lambda z: abs(len(z['s']) - 85)):
        if x['a'] in seen: continue
        seen.add(x['a']); pick.append(x)
        if len(pick) == 4: break
    out[l] = pick
json.dump(out, open('.cache/dict/examples.json', 'w', encoding='utf-8'), ensure_ascii=False)
print(len(words), 'слов;', len(out), 'с примерами')
