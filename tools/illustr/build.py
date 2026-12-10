#!/usr/bin/env python3
"""Сборка иллюстраций: python3 tools/illustr/build.py [a1-0-1 | a1-1-1 ...]
Пишет rki/img/<урок>/*.svg и rki/img/index.json."""
import sys, os, json, importlib, re
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import kit
from kit import K, svg_file
ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
OUT = os.path.join(ROOT, 'rki', 'img')
LESSONS = {'a1-0-1': 'scenes_a1_0_1', 'a1-0-2': 'scenes_a1_0_2', 'a1-0-3': 'scenes_a1_0_3', 'a1-0-4': 'scenes_a1_0_4', 'a1-0-5': 'scenes_a1_0_5', 'a1-0-6': 'scenes_a1_0_6', 'a1-0-7': 'scenes_a1_0_7', 'a1-1-1': 'scenes_a1_1_1'}
LESSON_NAME = {'a1-0-1': 'A1-0.1', 'a1-0-2': 'A1-0.2', 'a1-0-3': 'A1-0.3', 'a1-0-4': 'A1-0.4', 'a1-0-5': 'A1-0.5', 'a1-0-6': 'A1-0.6', 'a1-0-7': 'A1-0.7', 'a1-1-1': 'A1-1.1'}


def build(which=None):
    index = []
    for lid, modname in LESSONS.items():
        if which and lid not in which:
            continue
        try:
            mod = importlib.import_module(modname)
        except ModuleNotFoundError:
            continue
        os.makedirs(os.path.join(OUT, lid), exist_ok=True)
        for sc in mod.SCENES:
            K.used = set(); K.texts = []; K.lw = 3.0
            inner = sc['fn']()
            data = svg_file(inner, sc['title'], sc['desc'])
            rel = f"{lid}/{sc['id'][len(lid)+1:]}.svg"
            with open(os.path.join(OUT, rel), 'w', encoding='utf-8') as f:
                f.write(data)
            index.append(dict(id=sc['id'], file='img/' + rel, lesson=LESSON_NAME[lid], scene=sc['scene'], alt=sc['alt'],
                              bytes=len(data.encode('utf-8')),
                              texts=sorted({t[0] for t in K.texts}), _contrast=K.texts[:]))
    return index


if __name__ == '__main__':
    idx = build(sys.argv[1:] or None)
    p = os.path.join(OUT, 'index.json')
    old = []
    if os.path.exists(p) and sys.argv[1:]:
        old = [e for e in json.load(open(p, encoding='utf-8'))['images'] if e['lesson'] not in {LESSON_NAME[a] for a in sys.argv[1:]}]
    for e in idx: e.pop('_contrast')
    allimgs = old + idx
    allimgs.sort(key=lambda e: e['id'])
    json.dump({'version': 1, 'viewBox': '0 0 800 520', 'images': allimgs}, open(p, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    for e in idx: print(e['file'], e['bytes'])
