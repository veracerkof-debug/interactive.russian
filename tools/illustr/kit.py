"""Ядро графики: палитра (светлая/тёмная тема), примитивы, сборка SVG.

Все цвета — по именам из PAL. В SVG они превращаются в классы `f-имя` (fill) и
`s-имя` (stroke), а значения — в CSS-переменные внутри самого файла
(`:root` + `@media (prefers-color-scheme: dark)`).
"""
import re

# ---------------------------------------------------------------- палитра
def _mix(h, t, k):
    h = h.lstrip('#'); t = t.lstrip('#')
    a = [int(h[i:i+2], 16) for i in (0, 2, 4)]
    b = [int(t[i:i+2], 16) for i in (0, 2, 4)]
    return '#%02x%02x%02x' % tuple(round(a[i]*(1-k)+b[i]*k) for i in range(3))

PAL = {}
def color(name, light, dark=None, dim=0.24):
    PAL[name] = (light, dark or _mix(light, '#1a1612', dim))

# бумага сайта (rki/index.html): --bg #F6F3EC, --ink #2A2622, --tint #7A5A34
INK = '#2b2622'
color('ink', INK, INK)                 # обводка: тёмная в обеих темах (лежит на заливках)
color('inkbg', '#2b2622', '#f1ebdd')   # линии и текст прямо на фоне: меняются
color('paper', '#fffdf8', '#e9e1d2')   # белая бумага, вывески
color('paper2', '#f3ead8', '#d8cdb8')
color('chalk', '#f7f4ea', '#ece7da')
color('shadow', '#2b2622', '#000000')  # используется с opacity
color('shade', '#2b2622', '#000000')
color('hl', '#ffffff', '#ffffff')
# стены, пол, небо
color('wall', '#f1e3c8', '#37302a')
color('wall2', '#e8d6b4', '#413828')
color('wall3', '#dcebe4', '#2b3a36')   # мятная стена
color('floor', '#d9bf94', '#4b3e2d')
color('floor2', '#c7aa7c', '#3f3426')
color('sky', '#cfe6ee', '#243640')
color('sky2', '#e6f1ef', '#2e434b')
color('grass', '#a9cf8a', '#34502f')
color('grass2', '#8fbd6f', '#2d4529')
color('road', '#8c8780', '#3b3935')
color('pave', '#d8d0c0', '#58524a')
color('cloud', '#ffffff', '#4a5a62')
# цвета предметов
for n, v in dict(
    red='#c8553d', red2='#a63f2c', orange='#ee9b3a', yellow='#f2c94c', cream='#f7e7bd',
    green='#6aa564', green2='#4f8a52', teal='#4f9a95', blue='#5b8fc9', blue2='#3f6fa6', navy='#34436b',
    purple='#8a6bb0', pink='#e58aa0', brown='#9b6a43', brown2='#7a5230', tan='#c79a64',
    grey='#9aa0a6', grey2='#6f757c', white='#fbf8f0', black='#3a3532',
    gold='#d4a437', water='#9ccbe4', milk='#fdfbf4', tea='#b9703a', juice='#f4a22d',
    board='#3d6b5c', boardfr='#9b6a43', glass='#cfe9f1', brick='#c9876b', roof='#b5523b',
    ).items():
    color(name := n, v)
# кожа и волосы почти не темнеют
for i, v in enumerate(['#fbd9bd', '#f2c29c', '#dca27a', '#b87a55', '#8a5638'], 1):
    color('skin%d' % i, v, _mix(v, '#1a1612', .06))
for n, v in dict(h_black='#2a211c', h_brown='#5a3a26', h_chest='#7b4b2a', h_blond='#e1b960', h_red='#b4532f',
                 h_gray='#b9b6b0', h_white='#ebe8e2').items():
    color(n, v, _mix(v, '#1a1612', .05))
color('blush', '#e57f72', '#e57f72')
color('mouth', '#8a2f2f', '#8a2f2f')
color('eyew', '#ffffff', '#ffffff')
color('doppi', '#2d2a35', '#2d2a35')
color('atlA', '#c8553d', '#a64a37')
color('atlB', '#2f6f8f', '#2a6280')
color('atlC', '#f2c94c', '#d9b43f')


for n, v in dict(t_yellow='#f2c94c', t_orange='#f0a35a', t_pink='#f0a9b8', t_water='#9ccbe4', t_green='#a6d19a', t_cream='#f7e7bd', t_lilac='#cdb8e8').items():
    color(n, v, v)


class K:
    lw = 3.0           # текущая «толщина линии» в локальных единицах группы
    texts = []         # реестр надписей для проверок
    used = set()


def _fill(f):
    if f is None or f == 'none':
        return ' fill="none"'
    if f.startswith('url('):
        return f' fill="{f}"'
    assert f in PAL, 'нет цвета ' + f
    K.used.add(f)
    return f' class="f-{f}"'


def _sw(sw):
    return f' stroke-width="{round(K.lw*sw, 2)}"'


_AS = {}
def _auto(fill):
    """Контур на тёмной (в тёмной теме) заливке: inkbg (светлеет в тёмной теме), иначе ink. Волосы и кожа не трогаем."""
    if fill in (None, 'none') or fill.startswith('url(') or fill.startswith('h_') or fill.startswith('skin') or fill in ('eyew', 'mouth', 'blush'):
        return ''
    if fill not in _AS:
        _AS[fill] = contrast(PAL['ink'][1], PAL[fill][1]) < 3.0
    if _AS[fill]:
        K.used.add('inkbg')
        return ' stroke="var(--i-inkbg)"'
    return ''


def ln(d, fill='none', sw=1, op=None, stroke=None):
    if sw == 0:
        return f'<path d="{d}"{_fill(fill)} stroke="none"' + (f' opacity="{op}"' if op else '') + '/>'
    s = ''
    if stroke:
        K.used.add(stroke); s = f' stroke="var(--i-{stroke})"'
    else:
        s = _auto(fill)
    return f'<path d="{d}"{_fill(fill)}{_sw(sw)}{s}' + (f' opacity="{op}"' if op else '') + '/>'


def ell(cx, cy, rx, ry, fill, sw=1, op=None):
    if sw == 0:
        return f'<ellipse cx="{cx}" cy="{cy}" rx="{rx}" ry="{ry}"{_fill(fill)} stroke="none"' + (f' opacity="{op}"' if op else '') + '/>'
    return f'<ellipse cx="{cx}" cy="{cy}" rx="{rx}" ry="{ry}"{_fill(fill)}{_sw(sw)}{_auto(fill)}' + (f' opacity="{op}"' if op else '') + '/>'


def circ(cx, cy, r, fill, sw=1, op=None):
    return ell(cx, cy, r, r, fill, sw, op)


def rect(x, y, w, h, fill, r=0, sw=1, op=None):
    if sw == 0:
        return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}"{_fill(fill)} stroke="none"' + (f' opacity="{op}"' if op else '') + '/>'
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}"{_fill(fill)}{_sw(sw)}{_auto(fill)}' + (f' opacity="{op}"' if op else '') + '/>'


def shadow(cx, cy, rx, ry, op=.16):
    K.used.add('shadow')
    return f'<ellipse cx="{cx}" cy="{cy}" rx="{rx}" ry="{ry}" class="f-shadow" stroke="none" opacity="{op}"/>'


def shade(d, op=.1):
    K.used.add('shade')
    return f'<path d="{d}" class="f-shade" stroke="none" opacity="{op}"/>'


def hl(d, op=.35):
    K.used.add('hl')
    return f'<path d="{d}" class="f-hl" stroke="none" opacity="{op}"/>'


def line(d, color_='inkbg', sw=1, op=None):
    """Линия цветом из палитры (по умолчанию — меняется с темой)."""
    K.used.add(color_)
    return f'<path d="{d}" fill="none" stroke="var(--i-{color_})"{_sw(sw)} stroke-linecap="round"' + (f' opacity="{op}"' if op else '') + '/>'


FONT = "Arial,'Helvetica Neue',Helvetica,'Liberation Sans','Noto Sans',Roboto,sans-serif"


def tx(s, x, y, size=24, fill='ink', bg=None, anchor='middle', weight=700, spacing=0):
    """Надпись. fill — цвет текста, bg — цвет подложки (для проверки контраста)."""
    K.texts.append((s, fill, bg))
    sp = f' letter-spacing="{spacing}"' if spacing else ''
    assert fill in PAL
    K.used.add(fill)
    return (f'<text x="{x}" y="{y}" font-size="{size}" font-weight="{weight}" text-anchor="{anchor}" '
            f'font-family="{FONT}" class="f-{fill}" stroke="none"{sp}>{s}</text>')


def put(fn, x, y, w, *a, flip=False, **k):
    """Поставить предмет, нарисованный в боксе 100x100: левый верхний угол (x,y), ширина w."""
    s = w / 100.0
    old = K.lw
    K.lw = 3.0 / s
    body = fn(*a, **k)
    K.lw = old
    if flip:
        return f'<g transform="translate({x+w},{y}) scale({-s},{s})">{body}</g>'
    return f'<g transform="translate({x},{y}) scale({s})">{body}</g>'


def grp(inner, x=0, y=0, s=1, flip=False, lw=None):
    sx = -s if flip else s
    return f'<g transform="translate({x},{y}) scale({sx},{s})">{inner}</g>'


# ---------------------------------------------------------------- сборка файла
PATTERNS = '''<defs>
<pattern id="atlas" width="22" height="22" patternUnits="userSpaceOnUse"><rect width="22" height="22" class="f-atlA" stroke="none"/><path d="M0 11 Q5.5 3 11 11 T22 11 V16 Q16.5 8 11 16 T0 16Z" class="f-atlC" stroke="none"/><path d="M0 0 Q5.5 -8 11 0 T22 0 V5 Q16.5 -3 11 5 T0 5Z" class="f-atlB" stroke="none"/><path d="M0 22 Q5.5 14 11 22 T22 22 V27 Q16.5 19 11 27 T0 27Z" class="f-atlB" stroke="none"/></pattern>
<pattern id="chapan" width="18" height="18" patternUnits="userSpaceOnUse"><rect width="18" height="18" class="f-blue2" stroke="none"/><rect x="0" width="5" height="18" class="f-green2" stroke="none"/><rect x="9" width="3" height="18" class="f-gold" stroke="none"/></pattern>
</defs>'''


def svg_file(inner, title, desc, W=800, H=520, clip=True):
    used = set(K.used)
    if 'atlas' in inner:
        used |= {'atlA', 'atlB', 'atlC'}
    if 'chapan' in inner:
        used |= {'blue2', 'green2', 'gold'}
    # CSS
    light = ''.join(f'--i-{n}:{PAL[n][0]};' for n in sorted(used))
    dark = ''.join(f'--i-{n}:{PAL[n][1]};' for n in sorted(used))
    rules = ''
    for n in sorted(used):
        rules += f'.f-{n}{{fill:var(--i-{n})}}'
    css = (f':root{{{light}}}@media (prefers-color-scheme:dark){{:root{{{dark}}}}}' + rules)
    defs = PATTERNS if ('url(#atlas)' in inner or 'url(#chapan)' in inner) else ''
    if clip:
        defs += f'<clipPath id="card"><rect width="{W}" height="{H}" rx="26"/></clipPath>'
        inner = f'<g clip-path="url(#card)">{inner}</g>'
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}" role="img" '
            f'aria-labelledby="t d" fill="none" stroke="{INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">'
            f'<title id="t">{title}</title><desc id="d">{desc}</desc><style>{css}</style>{defs}{inner}</svg>')


# ---------------------------------------------------------------- контраст
def _lum(h):
    h = h.lstrip('#')
    c = [int(h[i:i+2], 16)/255 for i in (0, 2, 4)]
    c = [x/12.92 if x <= .03928 else ((x+.055)/1.055)**2.4 for x in c]
    return .2126*c[0]+.7152*c[1]+.0722*c[2]


def contrast(a, b):
    la, lb = _lum(a), _lum(b)
    if la < lb: la, lb = lb, la
    return (la+.05)/(lb+.05)
