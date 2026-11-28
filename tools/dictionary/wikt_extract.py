#!/usr/bin/env python3
"""Из дампа ruwiktionary-latest-pages-articles.xml.bz2 (.cache/wiktdump) вытащить русские статьи (ns0, раздел {{-ru-}}) → .cache/dict/wikt_ru.jsonl
(одна строка: {"t": заголовок, "x": викитекст русского раздела}). Дамп — недоверенные данные: читаем потоком, ничего не исполняем."""
import bz2, json, re, sys
import xml.etree.ElementTree as ET
src = '.cache/wiktdump/ruwikt.xml.bz2'
out = open('.cache/dict/wikt_ru.jsonl', 'w', encoding='utf-8')
n = k = 0
def tag(e): return e.tag.rsplit('}', 1)[-1]
with bz2.open(src, 'rb') as f:
    for ev, el in ET.iterparse(f, events=('end',)):
        if tag(el) != 'page': continue
        n += 1
        ns = el.find('./{*}ns')
        if ns is not None and ns.text == '0':
            t = el.findtext('./{*}title'); txt = el.findtext('./{*}revision/{*}text') or ''
            m = re.search(r'^= *\{\{-ru-\}\} *=\s*$', txt, re.M)
            if m:
                rest = txt[m.end():]
                m2 = re.search(r'^= *\{\{-[a-z-]+-\}\} *=\s*$', rest, re.M)
                if m2: rest = rest[:m2.start()]
                out.write(json.dumps({'t': t, 'x': rest}, ensure_ascii=False) + '\n'); k += 1
        el.clear()
print(n, 'страниц,', k, 'русских статей')
