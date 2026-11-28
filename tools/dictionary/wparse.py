#!/usr/bin/env python3
"""Разбор русского раздела статьи Викисловаря (викитекст) → компактная запись.
Поля: s (ударение), pos, g (грамматика), m (значения: [{p: пометы, d: текст}]), syn, ant, hyper, rel (родственные), mo (морфемы из {{морфо-ru}}), phr."""
import re, json, sys
POS = {'сущ': 'существительное', 'adj': 'прилагательное', 'прил': 'прилагательное', 'гл': 'глагол', 'нареч': 'наречие',
       'прич': 'причастие', 'дееприч': 'деепричастие', 'мест': 'местоимение', 'числ': 'числительное', 'предл': 'предлог',
       'союз': 'союз', 'част': 'частица', 'межд': 'междометие', 'predic': 'предикатив', 'вводн': 'вводное слово'}
PKEY = {'истор': 'истор.', 'устар': 'устар.', 'разг': 'разг.', 'книжн': 'книжн.', 'прост': 'прост.', 'диал': 'диал.', 'поэт': 'поэт.',
        'перен': 'перен.', 'неол': 'неол.', 'жарг': 'жарг.', 'офиц': 'офиц.', 'церк': 'церк.', 'проф': 'проф.', 'шутл': 'шутл.',
        'презр': 'презр.', 'ирон': 'ирон.', 'грубо': 'груб.', 'эвф': 'эвф.', 'уменьш': 'уменьш.', 'ласк': 'ласк.', 'религ': 'религ.',
        'фольк': 'фольк.', 'нар-поэт': 'нар.-поэт.', 'арх': 'арх.', 'ритор': 'ритор.', 'неодобр': 'неодобр.', 'уст': 'устар.'}
def strip(t):
    t = re.sub(r'<!--.*?-->', '', t, flags=re.S)
    t = re.sub(r'<ref[^>]*>.*?</ref>', '', t, flags=re.S)
    t = re.sub(r'<[^>]+>', '', t)
    for _ in range(6):
        t2 = re.sub(r'\{\{[^{}]*\}\}', lambda m: tpl(m.group(0)), t)
        if t2 == t: break
        t = t2
    t = re.sub(r'\[\[(?:[^\]|]*\|)?([^\]]*)\]\]', r'\1', t)
    t = re.sub(r"'''?", '', t)
    t = re.sub(r'\s+', ' ', t).strip(' ;,')
    return t.strip()
def tpl(s):
    body = s[2:-2]; parts = body.split('|'); name = parts[0].strip().lower()
    base = name.split('.')[0]
    if name.startswith(('пример', 'илл', 'комментарий', 'wikipedia', 'нет значения', 'морфо', 'transcr', 'тут', 'improve', 'длина', 'категория', 'cat')): return ''
    if name in ('выдел', 'выд', 'w', 'ссылка', 'l', 'обычная'): return parts[1] if len(parts) > 1 else ''
    if base in PKEY or name in PKEY or name.rstrip('.') in PKEY: return '{' + PKEY.get(base, PKEY.get(name.rstrip('.'), name)) + '}'
    if name.startswith('помета') or name.startswith('помета.'): return '{' + (parts[1].strip() if len(parts) > 1 else '') + '}'
    if name in ('-', 'nb'): return ''
    return ''
def section(txt, names):
    for n in names:
        m = re.search(r'^={3,5} *' + n + r' *={3,5}\s*$', txt, re.M)
        if m:
            rest = txt[m.end():]; m2 = re.search(r'^={2,5} *[^=\n]+={2,5}\s*$', rest, re.M)
            return rest[:m2.start()] if m2 else rest
    return ''
def lst(sec):
    out = []
    for ln in sec.splitlines():
        ln = ln.strip()
        if ln.startswith('#'):
            v = strip(ln.lstrip('#').strip())
            for x in re.split(r'\s*[,;]\s*', v):
                x = x.strip(' —.')
                if x and x != '—' and len(x) < 40: out.append(x)
    return out
def parse(t, x):
    r = {'w': t}
    m = re.search(r'\{\{transcriptions-ru\|([^|}]+)', x)
    if m: r['s'] = m.group(1).strip()
    m = re.search(r'^\s*\{\{(сущ|прил|гл|нареч|прич|дееприч|мест|числ|предл|союз|част|межд|predic|вводн)[ -]', x, re.M)
    mm = re.search(r'\{\{(сущ|прил|гл|нареч|прич|дееприч|мест|числ|предл|союз|част|межд|predic|вводн|adv|noun)\b[^|}]*', x)
    if mm:
        k = mm.group(1); r['pos'] = POS.get(k, k); r['g'] = mm.group(0)[2:].strip()
    else:
        mm = re.search(r'\{\{(существительное|прилагательное|глагол|наречие|причастие|деепричастие|местоимение|числительное|предлог|союз|частица|междометие)', x)
        if mm: r['pos'] = mm.group(1)
    sec = section(x, ['Значение'])
    ms = []
    for ln in sec.splitlines():
        ln = ln.strip()
        if ln.startswith('#') and not ln.startswith(('##', '#*', '#:')):
            raw = ln.lstrip('#').strip()
            pm = re.findall(r'\{\{([^{}|]+)', raw)
            pk = []
            for p in pm:
                p = p.strip().lower().rstrip('.')
                if p in PKEY and PKEY[p] not in pk: pk.append(PKEY[p])
            d = strip(raw)
            d = re.sub(r'\{[^}]*\}\s*', '', d).strip()
            if d and not d.startswith('—') and 'нет значения' not in d.lower(): ms.append({'p': pk, 'd': d})
    r['m'] = ms
    r['syn'] = lst(section(x, ['Синонимы'])); r['ant'] = lst(section(x, ['Антонимы'])); r['hyper'] = lst(section(x, ['Гиперонимы']))
    rel = section(x, ['Родственные слова'])
    rel = re.sub(r'\{\{родств-блок|\}\}', '', rel)
    words = []
    for ln in rel.splitlines():
        if '=' in ln:
            k, v = ln.strip(' |').split('=', 1)
            if k.strip() in ('имена-собственные',): continue
            words += [w.strip() for w in v.split(',') if w.strip() and len(w) < 30]
    r['rel'] = words
    mo = re.search(r'\{\{морфо-ru\|([^}]*)\}\}', x)
    if mo: r['mo'] = mo.group(1)
    return r
if __name__ == '__main__':
    for ln in open('.cache/dict/wikt_ru.jsonl', encoding='utf-8'):
        d = json.loads(ln)
        if d['t'] in sys.argv[1:]:
            print(json.dumps(parse(d['t'], d['x']), ensure_ascii=False, indent=1))
