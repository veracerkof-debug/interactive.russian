"""Люди: позы, лица, одежда, возраст. Фигура рисуется в локальных координатах:
ноги стоят на y=0, рост ≈ 200 единиц; `person(x, y, h, ...)` ставит её в сцену."""
from kit import *

AGES = {  # hr — радиус головы, hy — центр головы, sh — плечи, hip — таз, hw — полуширина торса, L — длина руки
    'adult': dict(hr=26, hy=-172, sh=-142, hip=-76, hw=27, L=1.0),
    'teen':  dict(hr=27, hy=-168, sh=-139, hip=-74, hw=24, L=.95),
    'child': dict(hr=34, hy=-156, sh=-118, hip=-64, hw=25, L=.72),
    'elder': dict(hr=26, hy=-168, sh=-139, hip=-76, hw=27, L=.95),
}


def _hand(side, preset, A):
    """Точка кисти для руки (side=-1 слева на экране, +1 справа)."""
    sh, hw, L = A['sh'], A['hw'], A['L']
    x0 = side * (hw - 3)
    y0 = sh + 14
    P = {
        'down': (side * (hw + 9), sh + 66 * L, 6),
        'wave': (side * (hw + 34), sh - 38 * L, 10),
        'point': (side * (hw + 70 * L), sh + 16 * L, 0),
        'pointup': (side * (hw + 50 * L), sh - 40 * L, 0),
        'hold': (side * 16, sh + 54 * L, 4),
        'table': (side * 34, sh + 62 * L, 6),
        'up': (side * (hw + 14), sh - 66 * L, 8),
        'hip': (side * (hw - 6), A['hip'] + 4, 22),
        'chest': (side * 8, sh + 24 * L, 8),
        'out': (side * (hw + 40 * L), sh + 40 * L, 4),
        'lap': (side * 16, A['hip'] - 4, 8),
    }
    hx, hy, bend = P[preset]
    cx = (x0 + hx) / 2 + side * bend
    cy = (y0 + hy) / 2 + 8
    return x0, y0, cx, cy, hx, hy


def face(expr, hy, f, hair_c):
    """Лицо: глаза, брови, рот."""
    o = ''
    ex = 9.5 * f; ey = hy + 3 * f
    if expr == 'surprise':
        for s in (-1, 1):
            o += circ(s*ex, ey, 5.2*f, 'eyew', .55) + circ(s*ex, ey, 2.4*f, 'ink', 0)
        o += line_(f'M{-ex-5*f},{ey-11*f} q{5*f},{-5*f} {10*f},0 M{ex-5*f},{ey-11*f} q{5*f},{-5*f} {10*f},0')
        o += ell(0, hy+15*f, 4.2*f, 5.5*f, 'mouth', .6)
    elif expr == 'question':
        for s in (-1, 1):
            o += circ(s*ex, ey, 3.1*f, 'ink', 0)
        o += line_(f'M{-ex-5*f},{ey-8*f} l{10*f},{-1*f} M{ex-5*f},{ey-8*f} q{5*f},{-7*f} {10*f},{-1*f}')
        o += line_(f'M{-5*f},{hy+15*f} q{3*f},{-3*f} {5*f},0 t{5*f},0')
    elif expr == 'sad':
        for s in (-1, 1):
            o += circ(s*ex, ey+1, 3*f, 'ink', 0)
        o += line_(f'M{-ex-5*f},{ey-5*f} l{10*f},{-5*f} M{ex-5*f},{ey-10*f} l{10*f},{5*f}')
        o += line_(f'M{-7*f},{hy+17*f} Q0,{hy+10*f} {7*f},{hy+17*f}', sw=.8)
        o += ell(-ex-2, ey+10*f, 1.6, 2.6, 'water', 0)
    elif expr == 'open':
        for s in (-1, 1):
            o += circ(s*ex, ey, 3.1*f, 'ink', 0)
        o += line_(f'M{-ex-4*f},{ey-8*f} q{4*f},{-3*f} {8*f},0 M{ex-4*f},{ey-8*f} q{4*f},{-3*f} {8*f},0')
        o += ln(f'M{-8*f},{hy+11*f} Q0,{hy+26*f} {8*f},{hy+11*f}z', 'mouth', .6)
    else:  # neutral / smile
        for s in (-1, 1):
            o += circ(s*ex, ey, 3.1*f, 'ink', 0)
        o += line_(f'M{-ex-4*f},{ey-8*f} q{4*f},{-3*f} {8*f},0 M{ex-4*f},{ey-8*f} q{4*f},{-3*f} {8*f},0')
        if expr == 'smile':
            o += line_(f'M{-8*f},{hy+11*f} Q0,{hy+20*f} {8*f},{hy+11*f}', sw=.85)
        else:
            o += line_(f'M{-6*f},{hy+14*f} h{12*f}', sw=.85)
    if expr in ('smile', 'open', 'neutral'):
        o += ell(-15*f, hy+11*f, 4.5*f, 3.2*f, 'blush', 0, .45) + ell(15*f, hy+11*f, 4.5*f, 3.2*f, 'blush', 0, .45)
    o += line_(f'M0,{hy+4*f} q{2*f},{5*f} 0,{7*f}', sw=.5)  # нос
    return o


def line_(d, sw=1):
    return ln(d, 'none', sw)


def person(x, y, h=200, *, age='adult', skin=2, hair='h_black', style='short', beard=None, mustache=False,
           glasses=False, top='blue', bottom='navy', outfit=None, hat=None, hatc='red', pose='stand',
           arms=('down', 'down'), expr='smile', flip=False, holdL='', holdR='', deco='', shadow_on=True,
           shirt2=None, shoes='black'):
    """outfit: None | 'dress' | 'atlas' (атласное платье) | 'chapan' (халат с поясом).
    hat: None | 'doppi' | 'scarf' | 'cap'. style: short long bob bun pony bald gray curly.
    pose: stand | walk | sit."""
    A = AGES[age]
    s = h / 200.0
    old = K.lw; K.lw = 3.0 / s
    hr, hy0, sh, hip, hw, L = A['hr'], A['hy'], A['sh'], A['hip'], A['hw'], A['L']
    f = hr / 26.0
    sk = f'skin{skin}'
    dy = 24 if pose == 'sit' else 0       # опускаем верх при сидении
    hy = hy0 + dy
    o = ''
    if shadow_on:
        o += shadow(0, 2, 44 if pose != 'sit' else 52, 8)
    long_ = outfit in ('dress', 'atlas')
    # ---- ноги
    legw = 17 if age != 'child' else 14
    if pose == 'sit':
        legcol = 'skin%d' % skin if long_ else bottom
        for sx in (-1, 1):
            o += _limb(f'M{sx*9},{hip+dy} L{sx*13},{hip+dy+14}', legw + 4, legcol)
            o += _limb(f'M{sx*13},{hip+dy+14} L{sx*13},-8', legw, 'skin%d' % skin if long_ else bottom)
            o += ell(sx*13 + sx*4, -2, 15, 6.5, shoes, 1)
    else:
        a, b = ((-22, -4), (22, -4)) if pose == 'walk' else ((-12, -4), (12, -4))
        for (px, py), sx in ((a, -1), (b, 1)):
            o += _limb(f'M{sx*9},{hip} L{px},{py-4}', legw, 'skin%d' % skin if long_ else bottom)
            o += ell(px + sx*3, py+3, 15, 6.5, shoes, 1)
    # ---- задние волосы
    hairc = hair
    back = ''
    if style in ('long', 'bob', 'pony'):
        drop = {'long': 54, 'bob': 22, 'pony': 8}[style] * (f if style != 'pony' else 1)
        back += ln(f'M{-hr-3},{hy} Q{-hr-4},{hy-hr-12} 0,{hy-hr-12} Q{hr+4},{hy-hr-12} {hr+3},{hy} L{hr+4},{hy+drop} Q0,{hy+drop+8} {-hr-4},{hy+drop}z', hairc)
    if style == 'pony':
        back += ln(f'M{hr-2},{hy-8} Q{hr+22},{hy-4} {hr+14},{hy+34} Q{hr+6},{hy+10} {hr-4},{hy+4}z', hairc)
    if style == 'bun':
        back += circ(0, hy-hr-9, 12*f, hairc)
    if hat == 'scarf':
        back += ln(f'M{-hr-5},{hy+2} Q{-hr-8},{hy-hr-12} 0,{hy-hr-12} Q{hr+8},{hy-hr-12} {hr+5},{hy+2} L{hr+10},{hy+hr+14} L{-hr-10},{hy+hr+14}z', hatc)
    o += back
    # ---- руки сзади туловища не рисуем отдельно: сначала туловище
    # ---- туловище
    ty = sh; tb = hip + dy + 6
    tw = hw
    if outfit == 'chapan':
        o += ln(f'M{-tw-2},{ty+dy} Q0,{ty-8+dy} {tw+2},{ty+dy} L{tw+10},{-26} L{-tw-10},{-26}z', 'url(#chapan)')
        o += rect(-tw-4, hip+dy-14, 2*tw+8, 12, 'red', 4)
        o += ln(f'M0,{ty+4+dy} L0,{-26}', 'none', .7)
        o += ln(f'M-12,{ty+dy} L0,{ty+22+dy} L12,{ty+dy}', top, .8)
    elif outfit == 'dress':
        o += ln(f'M{-tw+2},{ty+dy} Q0,{ty-8+dy} {tw-2},{ty+dy} L{tw+14},{-36} Q0,{-26} {-tw-14},{-36}z', top)
        o += shade(f'M0,{ty+dy} L{tw+14},{-36} Q8,{-30} 0,{-30}z')
    elif outfit == 'atlas':
        o += ln(f'M{-tw+2},{ty+dy} Q0,{ty-8+dy} {tw-2},{ty+dy} L{tw+16},{-30} Q0,{-18} {-tw-16},{-30}z', 'url(#atlas)')
        o += ln(f'M{-10},{ty+dy} Q0,{ty+12+dy} {10},{ty+dy}', 'none', .8)
    else:
        o += rect(-tw, ty+dy, 2*tw, tb-ty, top, 16 if age != 'child' else 12)
        if shirt2:
            o += rect(-tw, ty+dy+(tb-ty)*.5, 2*tw, (tb-ty)*.5, shirt2, 8, 0, .0)
        o += shade(f'M{tw-14},{ty+dy+4} L{tw},{ty+dy+14} L{tw},{tb-10+dy*0} Q{tw},{tb} {tw-12},{tb}z', .1)
        if age != 'child' and outfit is None and hat != 'scarf':
            pass
    # ---- руки
    for side, pre in ((-1, arms[0]), (1, arms[1])):
        x0, y0, cx, cy, hx, hy2 = _hand(side, pre, A)
        y0 += dy; cy += dy; hy2 += dy
        d = f'M{x0},{y0} Q{cx},{cy} {hx},{hy2}'
        sleeve = 'chapan' if outfit == 'chapan' else top
        o += _limb(d, 17 if age != 'child' else 14, sleeve if outfit != 'chapan' else 'blue2')
        o += circ(hx, hy2, 8.5 if age != 'child' else 7.5, sk)
        if pre in ('chest',):
            o += circ(hx, hy2, 8.5, sk)
        item = holdR if side == 1 else holdL
        if item:
            o += f'<g transform="translate({hx},{hy2})">{item}</g>'
    # ---- шея, голова
    o += rect(-8, hy+hr-10, 16, 18, sk, 3, 0)
    o += ln(f'M-8,{hy+hr+4} Q0,{hy+hr+12} 8,{hy+hr+4}', 'none', .6)
    for sx in (-1, 1):
        o += circ(sx*(hr-1), hy+4, 5.2*f, sk)
    o += ell(0, hy, hr, hr*1.04, sk)
    # ---- причёска спереди
    if style in ('short', 'gray', 'curly', 'pony', 'bob', 'long', 'bun') and hat != 'scarf':
        if style == 'curly':
            for ox in (-hr+6, -8, 8, hr-6):
                o += circ(ox, hy-hr+6, 10*f, hairc)
            o += ln(f'M{-hr},{hy-6} Q0,{hy-hr-4} {hr},{hy-6} Q{hr-6},{hy-hr+6} 0,{hy-hr+8} Q{-hr+6},{hy-hr+6} {-hr},{hy-6}z', hairc, 0)
        elif style in ('short', 'gray'):
            o += ln(f'M{-hr-1},{hy-2} Q{-hr-2},{hy-hr-9} 0,{hy-hr-8} Q{hr+2},{hy-hr-9} {hr+1},{hy-2} Q{hr-4},{hy-hr+10} 2,{hy-hr+9} Q{-hr+8},{hy-hr+12} {-hr-1},{hy-2}z', hairc)
        else:
            o += ln(f'M{-hr-1},{hy+4} Q{-hr-2},{hy-hr-9} 0,{hy-hr-8} Q{hr+2},{hy-hr-9} {hr+1},{hy+4} Q{hr-3},{hy-hr+12} 0,{hy-hr+10} Q{-hr+3},{hy-hr+12} {-hr-1},{hy+4}z', hairc)
    elif style == 'bald' and age == 'elder':
        for sx in (-1, 1):
            o += ln(f'M{sx*(hr-1)},{hy-4} q{sx*3},{-10} {-sx*4},{-16}', 'none', .8, stroke=None)
    if hat == 'scarf':
        o += ln(f'M{-hr-2},{hy-2} Q{-hr-2},{hy-hr-10} 0,{hy-hr-10} Q{hr+2},{hy-hr-10} {hr+2},{hy-2} Q{hr-4},{hy-hr+8} 0,{hy-hr+6} Q{-hr+4},{hy-hr+8} {-hr-2},{hy-2}z', hatc)
    if hat == 'doppi':
        o += ln(f'M{-hr-1},{hy-6} L{-hr+5},{hy-hr-8} Q0,{hy-hr-12} {hr-5},{hy-hr-8} L{hr+1},{hy-6} Q0,{hy-12} {-hr-1},{hy-6}z', 'doppi')
        for ox in (-10, 0, 10):
            o += ln(f'M{ox},{hy-hr+2} q4,5 0,10 q-4,-5 0,-10z', 'paper', .3)
    if hat == 'cap':
        o += ln(f'M{-hr},{hy-4} Q{-hr},{hy-hr-12} 0,{hy-hr-10} Q{hr},{hy-hr-12} {hr},{hy-4}z', hatc)
        o += rect(-hr, hy-8, 2*hr+16, 8, hatc, 3)
    # ---- лицо
    o += face(expr, hy, f, hairc)
    if mustache:
        o += ln(f'M{-9*f},{hy+9*f} Q{-4*f},{hy+5*f} 0,{hy+8*f} Q{4*f},{hy+5*f} {9*f},{hy+9*f} Q{4*f},{hy+11*f} 0,{hy+9*f} Q{-4*f},{hy+11*f} {-9*f},{hy+9*f}z', hairc, .6)
    if beard:
        o += ln(f'M{-hr+2},{hy+6} Q{-hr},{hy+hr+14} 0,{hy+hr+16} Q{hr},{hy+hr+14} {hr-2},{hy+6} Q{hr-8},{hy+12} {6},{hy+10} Q0,{hy+14} {-6},{hy+10} Q{-hr+8},{hy+12} {-hr+2},{hy+6}z', beard, .7)
        o += line_(f'M-5,{hy+14} Q0,{hy+17} 5,{hy+14}', .7) if expr in ('smile', 'neutral') else ''
    if glasses:
        o += circ(-9.5*f, hy+3*f, 9*f, 'none', .7) + circ(9.5*f, hy+3*f, 9*f, 'none', .7) + line_(f'M-0.5,{hy+3*f} h1', .7)
    if age == 'elder':
        o += line_(f'M{-hr+6},{hy+12} q4,3 8,0 M{hr-14},{hy+12} q4,3 8,0', .35)
    o += deco
    K.lw = old
    g = f'<g transform="translate({x},{y}) scale({-s if flip else s},{s})">{o}</g>'
    return g


def _limb(d, w, col):
    """Конечность: обводка и заливка цветом из палитры."""
    K.used.add(col)
    return (f'<path d="{d}" fill="none" stroke-width="{w+K.lw*1.6:.1f}"/>'
            f'<path d="{d}" fill="none" stroke="var(--i-{col})" stroke-width="{w:.1f}"/>')


# ----- удобные пресеты людей (для сцен)
def teacher_f(x, y, h=330, **k):
    d = dict(age='adult', skin=2, hair='h_brown', style='bun', top='teal', bottom='navy', glasses=True); d.update(k)
    return person(x, y, h, **d)


def teacher_m(x, y, h=335, **k):
    d = dict(age='adult', skin=3, hair='h_black', style='short', mustache=True, top='brown', bottom='navy', glasses=True); d.update(k)
    return person(x, y, h, **d)


def qmark(x, y, s=1, col='inkbg'):
    """Знак вопроса контуром (путь, а не текст)."""
    K.used.add(col)
    return (f'<g transform="translate({x},{y}) scale({s})"><path d="M-9,-18 Q-9,-30 0,-30 Q10,-30 10,-20 Q10,-12 1,-8 Q-1,-6 -1,2" fill="none" stroke="var(--i-{col})" stroke-width="5"/>'
            f'<circle cx="-1" cy="12" r="3.2" class="f-{col}" stroke="none"/></g>')
