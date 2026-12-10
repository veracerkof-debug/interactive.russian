#!/usr/bin/env python3
"""Проверки иллюстраций: python3 tools/illustr/check.py [--shots]
 1) A1-0.1: в <text> только А Е К М О Т; кириллицы вне <text> нет; A1-1.1: надписей нет;
 2) вес каждого SVG ≤ 60 КБ; 3) контраст надписей ≥ 4,5 в обеих темах; контраст линии/поверхности;
 4) index.json согласован с файлами; 5) --shots: скриншоты 360 px (светлая/тёмная) в /tmp/illustr-shots."""
import sys, os, re, json, subprocess
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import build, kit
from kit import PAL, contrast
ROOT = os.path.abspath(os.path.join(HERE, '..', '..')); OUT = os.path.join(ROOT, 'rki', 'img')
bad = 0
ACC = ['АЕКМОТ', 'ВНРСУХ', 'БГДЛПИ', 'ЖЗФЦЧШЩ', 'ЭЮЯЙЁ', '', 'Ь']
ACC = [''.join(ACC[:i+1]) for i in range(len(ACC))]
ACC = [ACC[0]] + ACC  # индекс n = номер урока 0.n
def fail(m):
    global bad; bad += 1; print('ОШИБКА:', m)

idx = build.build()
for e in idx:
    path = os.path.join(ROOT, 'rki', e['file']); s = open(path, encoding='utf-8').read()
    texts = re.findall(r'<text[^>]*>(.*?)</text>', s)
    rest = re.sub(r'<text[^>]*>.*?</text>', '', s)
    if re.search('[А-Яа-яЁё]', rest): fail(f"{e['id']}: кириллица вне <text>")
    if e['id'].startswith('a1-0-'):
        n = int(e['id'].split('-')[2])
        allowed = set(ACC[n]) 
        for t in texts:
            tt = t.replace(' ', '')
            if set(tt.upper()) - allowed: fail(f"{e['id']}: лишние буквы в «{t}»: {sorted(set(tt.upper()) - allowed)}")
    elif texts: fail(f"{e['id']}: надписи в картинке A1-1.1 не нужны")
    if e['bytes'] > 60*1024: fail(f"{e['id']}: {e['bytes']} байт > 60 КБ")
    for (t, fg, bg) in e['_contrast']:
        if not bg: print('  нет фона у надписи', t); continue
        for k, th in (('светлая', 0), ('тёмная', 1)):
            c = contrast(PAL[fg][th], PAL[bg][th])
            if c < 4.5: fail(f"{e['id']}: контраст «{t}» {fg}/{bg} {k} = {c:.1f}")
    print(f"{e['id']:22} {e['bytes']/1024:5.1f} КБ  надписи: {sorted(set(texts))}")
# линия на основных поверхностях
for n in ('wall', 'wall2', 'wall3', 'floor', 'paper', 'sky', 'pave', 'skin1', 'skin2', 'skin3', 'cream'):
    print(f"  контур/{n}: светлая {contrast(PAL['ink'][0], PAL[n][0]):.1f}, тёмная (inkbg, осветлён) {contrast(PAL['inkbg'][1], PAL[n][1]):.1f}")
    if contrast(PAL['inkbg'][1], PAL[n][1]) < 3 and n in ('wall','wall2','wall3','floor','sky','pave'): fail('контур на тёмном фоне < 3: ' + n)
m = json.load(open(os.path.join(OUT, 'index.json'), encoding='utf-8'))
for im in m['images']:
    if not os.path.exists(os.path.join(ROOT, 'rki', im['file'])): fail('нет файла ' + im['file'])
    for l in ('uz', 'en', 'ru'):
        if not im['alt'].get(l): fail(f"{im['id']}: нет alt {l}")
if '--shots' in sys.argv:
    files = [os.path.join(ROOT, 'rki', e['file']) for e in idx]
    subprocess.run(['node', os.path.join(HERE, 'shot.js'), '/tmp/illustr-shots', '360'] + files, check=True)
print('ИТОГ:', 'ошибок нет' if not bad else f'{bad} ошибок'); sys.exit(1 if bad else 0)
