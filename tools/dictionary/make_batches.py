#!/usr/bin/env python3
"""Итоговый список слов и партии-черновики: python3 tools/dictionary/make_batches.py TARGET [размер_партии=60]
Источники: tools/dictionary/supp/*.txt (списки по темам) + .cache/dict/cands.json (корпус) + словарик правописания.
Порядок при отборе до TARGET слов: слова из тематических списков и словарика (все, что есть в Викисловаре и не формы) →
корпусные слова с пометами истор./устар./… по убыванию частоты → остальные корпусные по убыванию частоты.
Результат: .cache/dict/final_words.txt, .cache/dict/batches/bNNN.json (черновики: данные Викисловаря + 4 примера из классики)."""
import json, re, sys, glob, os
sys.path.insert(0, 'tools/dictionary')
import wparse
TARGET = int(sys.argv[1]); SIZE = int(sys.argv[2]) if len(sys.argv) > 2 else 60
cands = json.load(open('.cache/dict/cands.json', encoding='utf-8'))
supp = []
for f in sorted(glob.glob('tools/dictionary/supp/*.txt')):
    supp += [w.strip().lower() for w in open(f, encoding='utf-8') if w.strip() and ' ' not in w.strip()]
sp = open('src/data/spelling-words.js', encoding='utf-8').read()
supp += [w.lower() for w in re.findall(r"'([а-яё\-]{3,})'", sp)]
have = set()
for fn in ('src/data/dictionary/entries-1.js', 'src/data/dictionary/entries-2.js'):
    have |= set(re.findall(r'"w": "([^"]+)"', open(fn, encoding='utf-8').read()))
supp = [w for w in dict.fromkeys(supp) if w not in have]
core = {c['l']: c for c in cands}
need = {w for w in supp if w not in core}
FORM = re.compile(r'^(форма|[а-яё\-]+ (форма|падеж)|множественное число|деепричастие|страдательное причастие|действительное причастие|превосходная|сравнительная|прошедшее время|уменьшительн|разговорная форма|то же, что|устаревшая форма|устар\. форма|[а-яё\s,]*от\s)', re.I)
extra = {}
for ln in open('.cache/dict/wikt_ru.jsonl', encoding='utf-8'):
    i = ln.find('"t": "'); t = ln[i + 6: ln.find('"', i + 6)]
    if t not in need: continue
    d = json.loads(ln); r = wparse.parse(d['t'], d['x'])
    ms = [m for m in r['m'] if not FORM.match(m['d'])]
    if ms: r['m'] = ms; extra[t] = r
order = []
for w in supp:
    if w in core: order.append(core[w])
    elif w in extra: r = extra[w]; order.append({'l': w, 'n': 0, 'hard': False, **{k: r[k] for k in ('s', 'pos', 'g', 'm', 'syn', 'ant', 'hyper', 'rel', 'mo') if k in r}})
used = {x['l'] for x in order}
rest = [c for c in cands if c['l'] not in used]
hard = sorted([c for c in rest if c['hard']], key=lambda c: -c['n']); easy = sorted([c for c in rest if not c['hard']], key=lambda c: -c['n'])
order = hard + order + easy   # корпусные слова с пометами (реально в книгах) — первыми; затем тематические списки; затем остальные корпусные
order = order[:TARGET]
words = [c['l'] for c in order]
open('.cache/dict/final_words.txt', 'w', encoding='utf-8').write('\n'.join(words) + '\n')
print(len(supp), 'из тематических списков и словарика;', len(extra), 'добавлено из Викисловаря вне корпуса;', len(words), 'в итоге')
os.system('python3 tools/dictionary/examples.py .cache/dict/final_words.txt')
ex = json.load(open('.cache/dict/examples.json', encoding='utf-8'))
os.makedirs('.cache/dict/batches', exist_ok=True)
for f in glob.glob('.cache/dict/batches/*.json'): os.remove(f)
rows = []
for c in order:
    rows.append({'w': c['l'], 'pos': c.get('pos'), 's': c.get('s'), 'm': [{'p': m['p'], 'd': m['d'][:260]} for m in c['m'][:4]], 'syn': c.get('syn', [])[:5], 'hyper': c.get('hyper', [])[:3], 'ex': ex.get(c['l'], [])})
ordered = sorted(rows, key=lambda r: r['w'])
for i in range(0, len(ordered), SIZE):
    json.dump(ordered[i:i + SIZE], open(f'.cache/dict/batches/b{i // SIZE + 1:03d}.json', 'w', encoding='utf-8'), ensure_ascii=False)
print((len(ordered) + SIZE - 1) // SIZE, 'партий; без примеров:', sum(1 for r in rows if not r['ex']))
