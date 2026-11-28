#!/usr/bin/env python3
"""Отбор слов «большого школьного словаря»: корпус классики × Викисловарь → .cache/dict/cands.json.
Правила: лемма есть в Викисловаре с нормальным значением (не «форма от …»); не имя (доля заглавных < 0.3);
не служебная часть речи; частота в корпусе — не самые обиходные слова (ранг > SKIP_TOP), но достаточно частые, чтобы
школьник встретил (n >= MIN_N, авторов >= MIN_AU); слова с пометами истор./устар./диал./книжн. и т. п. берутся с меньшим порогом."""
import json, re, sys
sys.path.insert(0, 'tools/dictionary')
import wparse
SKIP_TOP = int(sys.argv[1]) if len(sys.argv) > 1 else 1200
MIN_N, MIN_AU = int(sys.argv[2]) if len(sys.argv) > 2 else 6, 2
RARE_N = 3
HARD_N = int(sys.argv[3]) if len(sys.argv) > 3 else 6
L = json.load(open('.cache/dict/lemmas.json', encoding='utf-8'))
rank = {x['l']: i for i, x in enumerate(L)}
want = {x['l'] for x in L if x['n'] >= RARE_N and x['cap'] < 0.3 and x['pos'] not in ('PREP', 'CONJ', 'PRCL', 'NPRO', 'INTJ', 'None', 'NUMR', 'PRED') and rank[x['l']] >= 0}
FORM = re.compile(r'^(форма|[а-яё\-]+ (форма|падеж)|множественное число|деепричастие|страдательное причастие|действительное причастие|превосходная|сравнительная|прошедшее время|уменьшительн|разговорная форма|то же, что|устаревшая форма|устар\. форма|[а-яё\s,]*от\s)', re.I)
out = {}
for ln in open('.cache/dict/wikt_ru.jsonl', encoding='utf-8'):
    i = ln.find('"t": "'); t = ln[i + 6: ln.find('"', i + 6)]
    if t not in want: continue
    d = json.loads(ln); r = wparse.parse(d['t'], d['x'])
    ms = [m for m in r['m'] if not FORM.match(m['d'])]
    if not ms: continue
    r['m'] = ms; out[t] = r
info = {x['l']: x for x in L}
rows = []
for t, r in out.items():
    x = info[t]; marks = {p for m in r['m'] for p in m['p']}
    hard = bool(marks & {'истор.', 'устар.', 'арх.', 'церк.', 'религ.', 'диал.'})
    soft = bool(marks & {'книжн.', 'поэт.', 'фольк.', 'нар.-поэт.', 'прост.', 'проф.'})
    ok = (x['n'] >= MIN_N and x['au'] >= MIN_AU and rank[t] >= SKIP_TOP) or (hard and x['n'] >= HARD_N and x['au'] >= 2 and rank[t] >= 600) or (soft and x['n'] >= 2 * HARD_N and x['au'] >= 3 and rank[t] >= 1500)
    if ok: rows.append({'l': t, 'n': x['n'], 'au': x['au'], 'hard': hard, 'rank': rank[t], **{k: r[k] for k in ('s', 'pos', 'g', 'm', 'syn', 'ant', 'hyper', 'rel', 'mo') if k in r}})
rows.sort(key=lambda z: -z['n'])
json.dump(rows, open('.cache/dict/cands.json', 'w', encoding='utf-8'), ensure_ascii=False)
print(len(want), 'лемм-кандидатов;', len(out), 'есть в Викисловаре;', len(rows), 'отобрано;', sum(z['hard'] for z in rows), 'с пометами')
