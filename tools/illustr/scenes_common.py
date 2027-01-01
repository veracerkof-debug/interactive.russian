"""Общие строители сцен для A1-0.2…A1-0.7: комната, плитки-буквы, бейджи, вывески, меню."""
from kit import *
import props as P
import props2 as Q
from people import person, teacher_f, teacher_m


def fit(word, wmax, size=46):
    """Размер шрифта, чтобы заглавное слово влезло в wmax."""
    s = (wmax / max(1, len(word)) - 3) / .78
    return int(max(14, min(size, s)))


def room(wall='wall', floor='floor', fy=380):
    o = rect(0, 0, 800, 520, wall, 0, 0) + rect(0, fy, 800, 520 - fy, floor, 0, 0)
    o += line(f'M0,{fy} H800', 'inkbg', .9, .5)
    for i in range(1, 7):
        o += line(f'M{i*140-40},{fy} L{i*170-80},520', 'inkbg', .4, .12)
    return o + rect(0, fy - 10, 800, 10, 'wall2', 0, 0)


def tag(word, x, y, w=None, size=None, fill='paper'):
    """Бумажная табличка со словом, центр по x, верх y."""
    size = size or 24
    w = w or int(len(word) * size * .78 + 26)
    return rect(x - w / 2, y, w, size + 18, fill, 8) + tx(word, x, y + size + 3, size, 'ink', fill, spacing=1)


def tiles(letters, y=40, size=96, gap=22, cols=None, x0=None):
    cols = cols or ['t_yellow', 't_orange', 't_pink', 't_water', 't_green', 't_lilac', 't_cream']
    n = len(letters)
    total = n * size + (n - 1) * gap
    x0 = (800 - total) / 2 if x0 is None else x0
    o = ''
    for i, ch in enumerate(letters):
        x = x0 + i * (size + gap); yy = y + abs((n - 1) / 2 - i) * -8 + 12
        c = cols[i % len(cols)]
        o += f'<g transform="rotate({(i-(n-1)/2)*4} {x+size/2} {yy+size/2})">' + rect(x, yy, size, size, c, 16) + tx(ch, x + size / 2, yy + size * .7, int(size * .68), 'ink', c) + '</g>'
    return o


def cover(letters, size=96, gap=22, kid=dict(skin=3, hair='h_black', style='short', top='orange', bottom='navy')):
    o = rect(0, 0, 800, 520, 'wall3', 0, 0) + rect(0, 400, 800, 120, 'floor', 0, 0) + line('M0,400 H800', 'inkbg', .9, .5)
    o += tiles(letters, 36, size, gap)
    o += teacher_f(240, 500, 320, arms=('down', 'wave'), expr='smile')
    o += person(560, 500, 310, arms=('wave', 'down'), expr='smile', **kid)
    return o


# положение шнурка и бейджа по возрасту (единицы «человека» h=200): (верх шнурка — под подбородком, верх бейджа)
# у ребёнка голова крупнее и ниже (подбородок ≈ −122), поэтому шнурок начинается под подбородком, а не на лице
_BADGE_Y = {'adult': (-146, -118), 'elder': (-146, -118), 'teen': (-143, -116), 'child': (-122, -104)}


def badge(word, w=None, age='adult'):
    w = w or max(54, int(len(word) * 11 + 14))
    size = fit(word, w - 8, 15)
    ny, by = _BADGE_Y[age]
    return (line(f'M-10,{ny} L-4,{by} M10,{ny} L4,{by}', 'inkbg', 1)
            + rect(-w / 2, by, w, 28, 'paper', 5, .8) + (tx(word, 0, by + 21, size, 'ink', 'paper', spacing=1) if word else ''))


def blackboard(x, y, w, h, lines=None, size=44, spacing=3):
    o = rect(x, y, w, h, 'boardfr', 8) + rect(x + 12, y + 12, w - 24, h - 24, 'board', 4) + rect(x + 26, y + h - 6, w - 52, 7, 'paper2', 2, .8)
    if lines:
        n = len(lines); ih = (h - 24) / n
        for i, wd in enumerate(lines):
            o += tx(wd, x + w / 2, y + 12 + ih * i + ih * .5 + size * .17, fit(wd, w - 60, size), 'chalk', 'board', spacing=spacing)
    return o


def shop(x, word, icon, col='brick', w=240, icon_w=100):
    o = rect(x, 150, w, 232, col, 6)
    o += ln(f'M{x-6},230 L{x+w+6},230 L{x+w-6},196 L{x+6},196z', 'red') + ''.join(
        ln(f'M{x+6+i*58},196 L{x+6+(i+1)*58},196 L{x+6+(i+1)*58-3},230 L{x+6+i*58-3},230z', 'white' if i % 2 == 0 else 'red', 1) for i in range(4))
    o += rect(x + 14, 100, w - 28, 76, 'paper', 14) + tx(word, x + w / 2, 100 + 38 + fit(word, w - 56) * .35, fit(word, w - 56), 'ink', 'paper', spacing=2)
    o += rect(x + 24, 250, 120, 100, 'glass', 6) + (P.put(icon, x + 34, 255, icon_w) if icon else '')
    o += rect(x + 164, 246, 56, 136, 'tan', 5) + circ(x + 210, 318, 4, 'gold', .8)
    return o


def street_bg(ground=380):
    o = rect(0, 0, 800, 520, 'sky', 0, 0)
    o += ell(130, 70, 70, 24, 'cloud', 0, .9) + ell(640, 56, 90, 28, 'cloud', 0, .9)
    o += rect(0, ground, 800, 140, 'pave', 0, 0) + rect(0, 470, 800, 50, 'road', 0, 0) + line(f'M0,{ground} H800', 'inkbg', .9, .5)
    return o


def menu_board(rows, x=200, y=28, w=400, h=250, size=50, head=None):
    """rows: [(слово, предмет-функция)]; head — заголовок («МЕНЮ»)."""
    o = rect(x, y, w, h, 'boardfr', 10) + rect(x + 14, y + 14, w - 28, h - 28, 'board', 5)
    top = y + 14
    if head:
        o += tx(head, x + w / 2, top + 40, 36, 'chalk', 'board', spacing=4) + line(f'M{x+40},{top+54} H{x+w-40}', 'chalk', .5, .5)
        top += 58
    n = len(rows); ih = (y + h - 14 - top) / n
    for i, (wd, ic) in enumerate(rows):
        cy = top + ih * i
        o += P.put(ic, x + 30, cy + 2, min(ih - 4, 84)) if ic else ''
        o += tx(wd, x + w / 2 + 40, cy + ih * .5 + fit(wd, w - 160, size) * .17, fit(wd, w - 160, size, ), 'chalk', 'board', spacing=2)
    return o


def counter(x=10, w=270, y=372):
    return rect(x, y, w, 20, 'tan', 6) + rect(x + 8, y + 20, w - 16, 130, 'brown', 6) + shade(f'M{x+8},{y+20} H{x+w-8} v16 H{x+8}z', .15)


def S(id, fn, title, desc, place, roles, props, mood, uz, en, ru):
    return dict(id=id, fn=fn, title=title, desc=desc, scene=dict(place=place, roles=roles, props=props, mood=mood), alt=dict(uz=uz, en=en, ru=ru))
