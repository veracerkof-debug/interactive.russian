#!/usr/bin/env python3
"""Частотный список лемм по корпусу русской классики (.cache/lit/sent.jsonl) → .cache/dict/lemmas.json.
Для каждой леммы: n — число употреблений, au — число авторов, pos, cap — доля написаний с заглавной (имена),
f — самая частая форма. Имена, фамилии, топонимы, аббревиатуры отсекаются по тегам pymorphy3 и доле заглавных."""
import json, re, collections, sys
import pymorphy3
m = pymorphy3.MorphAnalyzer()
tok = re.compile(r"[А-Яа-яЁё]+(?:-[А-Яа-яЁё]+)*")
cnt = collections.Counter(); cap = collections.Counter(); first = collections.Counter()
auth = collections.defaultdict(set)
for line in open('.cache/lit/sent.jsonl', encoding='utf-8'):
    d = json.loads(line); s = d['s']; a = d['a']
    for mt in tok.finditer(s):
        w = mt.group(0)
        if len(w) < 3: continue
        start = mt.start() == 0 or s[mt.start()-1] in '«"—-–([ ' and re.search(r'[.!?…»"]\s*$', s[:mt.start()]) is not None
        key = w.lower()
        cnt[key] += 1; auth[key].add(a)
        if w[0].isupper() and not start: cap[key] += 1
cache = {}
lem = {}
for w, n in cnt.items():
    p = m.parse(w)[0]
    tags = p.tag
    if any(t in tags for t in ('Name', 'Surn', 'Patr', 'Geox', 'Orgn', 'Abbr', 'Init', 'UNKN', 'NUMB', 'PNCT')) and 'UNKN' not in tags:
        continue
    if 'UNKN' in tags: continue
    l = p.normal_form
    e = lem.setdefault(l, {'n': 0, 'au': set(), 'pos': str(tags.POS), 'cap': 0, 'f': w, 'fn': 0})
    e['n'] += n; e['au'] |= auth[w]; e['cap'] += cap[w]
    if n > e['fn']: e['f'] = w; e['fn'] = n
out = []
for l, e in lem.items():
    out.append({'l': l, 'n': e['n'], 'au': len(e['au']), 'pos': e['pos'], 'cap': round(e['cap'] / e['n'], 2), 'f': e['f']})
out.sort(key=lambda x: -x['n'])
json.dump(out, open('.cache/dict/lemmas.json', 'w', encoding='utf-8'), ensure_ascii=False)
print(len(out), 'лемм; всего словоупотреблений', sum(x['n'] for x in out))
