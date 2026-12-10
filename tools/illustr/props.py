"""Предметы. Каждый — функция, рисующая в боксе 100x100 (низ предмета ≈ y=96).
Ставятся через kit.put(fn, x, y, ширина)."""
import math
from kit import *

# ------------------------------------------------------------ класс и дом
def board():       # доска с рамой, 100 x ~60 (рисуется в верхней части бокса)
    return (rect(2, 6, 96, 62, 'boardfr', 4) + rect(7, 11, 86, 52, 'board', 2) + rect(14, 66, 72, 5, 'paper2', 2, .8)
            + hl('M10,14 L40,14 L30,60 L10,60z', .06))

def desk():        # парта/стол спереди
    return (rect(4, 34, 92, 10, 'tan', 3) + rect(10, 44, 7, 50, 'brown', 2) + rect(83, 44, 7, 50, 'brown', 2)
            + rect(17, 50, 66, 8, 'brown2', 2, .8) + shade('M4,44 H96 v4 H4z', .12))

def chair():       # стул спереди
    return (rect(24, 10, 52, 34, 'orange', 6) + rect(20, 46, 60, 10, 'tan', 4) + rect(26, 56, 6, 38, 'brown', 2)
            + rect(68, 56, 6, 38, 'brown', 2) + hl('M30,14 h14 v28 h-14z', .25))

def chair_side():
    return (rect(14, 8, 8, 44, 'orange', 3) + rect(14, 46, 56, 9, 'tan', 3) + rect(16, 55, 6, 40, 'brown', 2) + rect(60, 55, 6, 40, 'brown', 2))

def notebook():    # тетрадь, открытая, в линейку
    d = ln('M6,26 L50,34 L50,84 L6,76z', 'paper') + ln('M94,26 L50,34 L50,84 L94,76z', 'paper')
    for i in range(5):
        d += line(f'M{12},{36+i*8} L{44},{42+i*8} M{88},{36+i*8} L{56},{42+i*8}', 'grey', .5)
    return d + line('M50,34 V84', 'ink', .8) + circ(0, 0, 0, 'none', 0)

def notebook_closed():
    return ln('M14,18 L74,10 L84,78 L24,88z', 'blue') + rect(32, 30, 34, 16, 'paper', 2, .8) + line('M20,20 L28,88', 'ink', .7)

def book():        # закрытая книга с корешком
    return (ln('M10,16 L72,10 L80,84 L18,90z', 'red') + ln('M72,10 L84,12 L90,80 L80,84z', 'paper') + ln('M18,90 L80,84 L90,80 L88,84 L20,95z', 'paper2')
            + rect(26, 28, 36, 20, 'gold', 3, .8) + line('M20,18 L28,92', 'ink', .6, .5))

def pen():         # ручка (по диагонали, крупно)
    return (ln('M12,84 L22,70 L80,14 Q88,8 92,14 Q96,20 88,28 L32,82 L16,90z', 'blue') + ln('M12,84 L22,70 L32,82z', 'paper2')
            + ln('M12,84 L8,94 L16,90z', 'ink') + line('M30,66 L80,18', 'hl', .5, .6) + ln('M80,14 Q88,8 92,14 L88,18z', 'grey2', .7))

def bag():         # сумка/рюкзак
    return (ln('M34,22 Q34,6 50,6 Q66,6 66,22', 'none', 1.4) + rect(16, 20, 68, 70, 'teal', 16) + rect(24, 52, 52, 28, 'green2', 8)
            + line('M24,52 H76', 'ink', .7, .5) + circ(50, 66, 4.5, 'gold', .8) + rect(30, 28, 40, 8, 'teal', 3, .5) + hl('M22,30 q-2,24 0,46 h8 q-3,-22 0,-46z', .3))

def window(w=100):  # окно, 100x100: рама, 4 стекла, небо и облако
    return (rect(8, 6, 84, 88, 'paper', 4) + rect(14, 12, 33, 38, 'glass', 2, .9) + rect(53, 12, 33, 38, 'glass', 2, .9)
            + rect(14, 56, 33, 32, 'glass', 2, .9) + rect(53, 56, 33, 32, 'glass', 2, .9) + hl('M18,16 L32,16 L18,34z M57,16 L71,16 L57,34z', .5) + rect(2, 92, 96, 6, 'paper2', 2))

def door():
    return (rect(14, 4, 72, 92, 'tan', 5) + rect(24, 14, 22, 32, 'brown', 3, .8) + rect(54, 14, 22, 32, 'brown', 3, .8)
            + rect(24, 54, 22, 34, 'brown', 3, .8) + rect(54, 54, 22, 34, 'brown', 3, .8) + circ(76, 52, 4.5, 'gold', .8))

def clock():
    d = circ(50, 50, 40, 'paper')
    for i in range(12):
        a = i*math.pi/6
        d += line(f'M{50+33*math.sin(a):.1f},{50-33*math.cos(a):.1f} L{50+37*math.sin(a):.1f},{50-37*math.cos(a):.1f}', 'ink', .6)
    return d + line('M50,50 V24 M50,50 L68,58', 'ink', 1.3)

def lamp():        # торшер
    return (shadow(50, 94, 20, 4) + rect(46, 40, 8, 52, 'grey2', 2) + ell(50, 92, 18, 5, 'grey2', .8) + ln('M24,40 L36,8 L64,8 L76,40z', 'yellow')
            + hl('M30,38 L40,12 L46,12 L36,38z', .45))

def lamp_table():
    return (ell(50, 90, 20, 5, 'brown', .9) + rect(44, 52, 12, 38, 'brown', 3) + ln('M26,54 L36,18 L64,18 L74,54z', 'yellow') + hl('M30,52 L40,22 L45,22 L36,52z', .45))

def sofa():        # диван спереди
    return (rect(6, 30, 88, 38, 'purple', 14) + rect(2, 46, 18, 42, 'purple', 9) + rect(80, 46, 18, 42, 'purple', 9)
            + rect(16, 52, 68, 28, 'purple', 8) + line('M50,54 V78', 'ink', .7, .6) + rect(8, 88, 8, 8, 'brown2', 2) + rect(84, 88, 8, 8, 'brown2', 2)
            + hl('M12,36 h50 v8 h-50z', .22) + rect(22, 40, 20, 18, 'pink', 6) + shade('M80,46 h18 v42 h-18z', .1))

def rug(w=100):
    return ell(50, 60, 48, 20, 'red', 1) + ell(50, 60, 36, 13, 'cream', .7) + ell(50, 60, 22, 7, 'red', .6)

def shelf():       # книжный шкаф
    d = rect(8, 4, 84, 92, 'brown', 3)
    cols = ['red', 'blue', 'green', 'yellow', 'teal', 'orange', 'purple']
    for r, y in enumerate((10, 40, 70)):
        d += rect(13, y, 74, 22, 'brown2', 1, .6)
        x = 15
        for i in range(7):
            wd = 7 + (i*3 + r) % 4
            if x + wd > 85: break
            d += rect(x, y+2+((i+r) % 3)*2, wd, 20-((i+r) % 3)*2, cols[(i+r*2) % 7], 1, .7); x += wd+1
    return d

def frame():       # картина
    return rect(6, 8, 88, 82, 'gold', 3) + rect(14, 16, 72, 66, 'sky', 1) + ln('M14,82 L38,50 L56,70 L68,56 L86,82z', 'green') + circ(70, 32, 8, 'yellow', .7)

def plant():
    return (ln('M26,60 L74,60 L68,94 L32,94z', 'brick') + ln('M50,60 Q20,50 24,22 Q44,28 50,60z', 'green') + ln('M50,60 Q80,48 76,18 Q56,26 50,60z', 'green2')
            + ln('M50,60 Q46,30 52,8 Q62,30 50,60z', 'green'))

def curtain(side=1):
    return ln(f'M0,0 H34 Q40,40 30,96 H0z', 'orange') + line('M12,4 q4,40 0,88 M24,4 q4,40 -2,88', 'ink', .5, .5)

def table_round():
    return ell(50, 40, 46, 14, 'tan', 1.1) + rect(44, 52, 12, 40, 'brown', 2) + ell(50, 94, 24, 5, 'brown2', .9)

def cabinet_tv():
    return rect(6, 14, 88, 56, 'grey2', 4) + rect(12, 20, 76, 44, 'sky', 2) + rect(36, 70, 28, 6, 'grey2', 2) + rect(26, 76, 48, 6, 'grey2', 2)

# ------------------------------------------------------------ город
def building_shop():
    return (rect(4, 24, 92, 72, 'brick', 4) + ln('M0,26 L100,26 L96,6 L4,6z', 'red') + ''.join(rect(4+i*23, 6, 23, 20, 'white' if i % 2 == 0 else 'red', 1) for i in range(4))
            + rect(12, 44, 50, 36, 'glass', 3) + rect(70, 44, 18, 52, 'tan', 3) + circ(84, 70, 2.2, 'gold', .6)
            + circ(24, 62, 7, 'red', .7) + circ(40, 66, 7, 'orange', .7) + circ(52, 60, 6, 'green', .7))

def building():
    d = rect(8, 6, 84, 90, 'wall2', 3)
    for r in range(3):
        for c in range(3):
            d += rect(16+c*26, 14+r*24, 16, 16, 'glass', 2, .9)
    return d + rect(40, 80, 20, 16, 'tan', 2)

def tree(): return rect(44, 54, 12, 42, 'brown', 2) + circ(50, 34, 30, 'green') + circ(32, 48, 18, 'green2') + circ(68, 48, 18, 'green2') + hl('M30,22 q10,-10 22,-8 q-14,2 -22,8z', .3)
def fir(): return rect(46, 74, 8, 22, 'brown', 2) + ln('M50,6 L74,40 L62,40 L82,70 L18,70 L38,40 L26,40z', 'green2')
def bench(): return rect(6, 40, 88, 12, 'tan', 3) + rect(6, 20, 88, 12, 'tan', 3) + rect(12, 52, 8, 40, 'brown2', 2) + rect(80, 52, 8, 40, 'brown2', 2)
def streetlamp(): return rect(46, 18, 8, 76, 'grey2', 2) + ln('M30,18 Q50,-2 70,18z', 'grey2') + circ(50, 22, 8, 'yellow', .8) + ell(50, 94, 14, 4, 'grey2', .8)

def bus():         # автобус сбоку
    d = rect(2, 18, 96, 56, 'orange', 12)
    for i in range(4):
        d += rect(8+i*21, 26, 17, 20, 'glass', 3, .9)
    d += rect(74, 26, 18, 38, 'glass', 3, .9) + line('M74,26 V64', 'ink', .6)
    d += rect(2, 56, 96, 6, 'white', 2, .8) + circ(26, 76, 11, 'black') + circ(26, 76, 4.5, 'grey') + circ(72, 76, 11, 'black') + circ(72, 76, 4.5, 'grey')
    return d + circ(94, 50, 3, 'yellow', .6)

def car():         # легковая сбоку
    return (ln('M4,60 Q4,48 14,46 L30,44 L42,26 Q46,22 52,22 L72,22 Q78,22 82,28 L90,44 Q98,46 98,58 L98,66 H4z', 'blue') + ln('M44,28 L52,26 H70 L78,32 L82,44 H36z', 'glass', .9)
            + line('M60,26 V44', 'ink', .6) + circ(26, 68, 12, 'black') + circ(26, 68, 5, 'grey') + circ(76, 68, 12, 'black') + circ(76, 68, 5, 'grey')
            + circ(92, 54, 3.5, 'yellow', .6))

def sign_post():
    return rect(46, 20, 8, 76, 'grey2', 2) + ln('M30,6 H70 L78,20 L70,34 H30z', 'blue')

# ------------------------------------------------------------ животные
def cat():         # кошка, сидит, анфас/3/4: полосатая рыжая, усы
    return (ln('M66,90 Q92,94 92,68 Q92,56 82,50 L78,58 Q84,64 82,76 Q80,84 66,82z', 'orange')
            + ell(50, 70, 28, 26, 'orange') + ell(36, 92, 10, 5, 'orange', 1) + ell(64, 92, 10, 5, 'orange', 1)
            + ln('M22,32 L20,8 L38,22z M62,32 L66,8 L50,22z', 'orange') + ln('M24,26 L24,14 L32,22z M60,26 L62,14 L54,22z', 'pink', .6)
            + circ(42, 36, 24, 'orange') + line('M38,16 v6 M46,14 v7 M54,16 v6', 'brown2', .8)
            + ell(34, 36, 3.5, 4.5, 'ink', 0) + ell(50, 36, 3.5, 4.5, 'ink', 0) + ln('M38,44 L42,48 L46,44z', 'pink', .6)
            + line('M42,48 q-3,5 -8,3 M42,48 q3,5 8,3', 'ink', .7)
            + line('M16,42 l-14,-3 M16,47 l-14,3 M70,42 l14,-3 M70,47 l14,3', 'ink', .5) + line('M38,62 q4,10 0,20 M54,62 q4,10 0,20', 'brown2', .8))

def dog():         # собака сбоку: висячие уши, длинная морда, хвост вверх
    return (ln('M82,58 Q98,52 92,32 Q88,44 78,50z', 'tan')
            + ell(52, 60, 32, 20, 'tan') + rect(24, 70, 12, 24, 'tan', 5) + rect(66, 70, 12, 24, 'tan', 5)
            + rect(40, 74, 11, 20, 'tan', 5) + rect(54, 74, 11, 20, 'tan', 5)
            + ell(30, 60, 14, 14, 'tan', 1) + ell(24, 50, 15, 15, 'tan') + ln('M8,56 Q-2,60 6,68 L22,66 L22,56z', 'tan')
            + ln('M24,38 Q34,30 40,50 Q40,70 30,66 Q22,62 24,38z', 'brown', 1) + circ(18, 44, 3.2, 'ink', 0) + circ(2, 58, 4, 'ink', 0)
            + line('M8,66 q7,4 14,0', 'ink', .7) + ell(70, 54, 10, 6, 'cream', 0, .0))

def bird():        # птица на ветке, сбоку
    return (rect(2, 80, 96, 6, 'brown', 3) + ln('M18,60 L4,70 L24,66z', 'blue2') + ell(46, 54, 28, 22, 'blue') + ln('M30,52 Q48,36 66,52 Q52,68 30,52z', 'blue2', .8)
            + circ(70, 38, 15, 'blue') + ln('M84,36 L98,42 L84,46z', 'orange', .9) + circ(74, 35, 3, 'ink', 0) + ell(52, 60, 14, 12, 'cream', 0, .9)
            + line('M44,76 v6 M56,76 v6', 'orange', 1.2))

def fish():        # рыба
    return (ln('M70,50 Q88,30 96,34 Q90,50 96,66 Q88,70 70,50z', 'orange') + ell(42, 50, 36, 24, 'orange') + ln('M36,28 Q44,14 56,26z', 'orange', .9)
            + ln('M30,36 Q38,50 30,64', 'none', .7) + circ(20, 44, 4, 'eyew', .7) + circ(19.5, 44, 1.8, 'ink', 0) + line('M8,52 q4,3 8,0', 'ink', .7)
            + ln('M46,34 q6,16 0,32 M56,36 q5,14 0,28', 'none', .5) + ell(38, 62, 9, 4, 'orange', .7))

def mouse():       # мышь
    return (ln('M72,78 Q98,80 94,58 Q92,50 98,44', 'none', 1.4)
            + ell(46, 68, 28, 20, 'grey') + circ(26, 52, 5, 'pink', 0) + circ(36, 44, 12, 'grey') + circ(34, 36, 10, 'grey') + circ(34, 36, 6.5, 'pink', .6)
            + ln('M14,62 Q2,66 10,72 L26,68z', 'grey') + circ(9, 66, 3.5, 'pink', .7) + circ(24, 56, 2.8, 'ink', 0)
            + line('M10,66 l-8,-4 M10,69 l-8,3', 'ink', .5) + ell(34, 88, 8, 4, 'pink', .8) + ell(58, 88, 8, 4, 'pink', .8))

# ------------------------------------------------------------ еда и напитки
def cup_tea():     # чашка чая на блюдце, пар, ломтик лимона
    return (line('M38,22 q-6,-8 0,-14 M52,22 q-6,-8 0,-14 M64,22 q-6,-8 0,-14', 'grey', .8, .8) + ell(50, 86, 42, 9, 'paper')
            + ln('M18,36 H82 Q82,80 50,82 Q18,80 18,36z', 'paper') + ell(50, 36, 32, 7, 'tea', .9) + ln('M80,44 q18,0 14,18 q-2,8 -14,6', 'none', 1.4)
            + ell(50, 36, 12, 4, 'cream', 0, .5) + circ(30, 38, 7, 'yellow', .6) + hl('M22,44 q2,22 14,32 q-10,-8 -14,-32z', .5))

def juice():       # стакан сока с трубочкой и апельсином
    return (ln('M30,28 H70 L64,92 H36z', 'glass', 1) + ln('M32,40 H68 L63,92 H37z', 'juice', 0) + ln('M30,28 H70 L64,92 H36z', 'none', 1)
            + ln('M54,36 L66,6 H80', 'none', 1.2) + ln('M54,36 L66,6', 'red', 0) + circ(72, 30, 13, 'orange', .9) + line('M72,30 L72,17 M72,30 L83,26 M72,30 L83,36 M72,30 L72,43 M72,30 L61,36 M72,30 L61,26', 'cream', .4)
            + hl('M36,34 L40,88 L45,88 L41,34z', .35))

def bread():
    return (ln('M10,56 Q8,30 50,28 Q92,30 90,56 L88,84 Q88,92 80,92 H20 Q12,92 12,84z', 'tan') + line('M28,38 L38,60 M50,34 L60,58 M70,38 L78,60', 'brown2', 1.1)
            + hl('M18,48 q10,-14 30,-14 q-20,4 -26,18z', .35))

def milk():        # бутылка молока
    return (ln('M36,38 L36,18 H64 V38 Q74,46 74,58 V90 Q74,96 68,96 H32 Q26,96 26,90 V58 Q26,46 36,38z', 'milk') + rect(34, 8, 32, 12, 'blue', 3)
            + rect(30, 56, 40, 26, 'blue', 4, .9) + circ(44, 69, 5, 'white', .6) + circ(58, 72, 4, 'white', .6) + hl('M30,52 v36 h5 v-36z', .5))

def water():       # бутылка воды
    return (ln('M42,28 L42,16 H58 V28 Q72,36 72,52 V90 Q72,96 66,96 H34 Q28,96 28,90 V52 Q28,36 42,28z', 'glass') + ln('M30,56 H70 V90 Q70,94 66,94 H34 Q30,94 30,90z', 'water', 0)
            + rect(40, 6, 20, 12, 'blue2', 3) + line('M30,56 q10,-4 20,0 t20,0', 'blue', .8) + circ(44, 76, 3, 'white', .6) + circ(56, 68, 2.4, 'white', .6)
            + hl('M33,44 v44 h5 v-44z', .5))

def apple():
    return (ln('M50,30 Q80,10 88,50 Q90,92 62,92 Q50,88 38,92 Q10,92 12,50 Q20,10 50,30z', 'red') + ln('M50,30 Q48,16 56,8', 'none', 1.2)
            + ln('M54,18 Q70,6 76,20 Q62,28 54,18z', 'green', .8) + hl('M22,44 q4,-16 16,-18 q-12,6 -12,24z', .45))

def plate_fork():
    return circ(50, 56, 38, 'paper') + circ(50, 56, 24, 'paper2', .7)

def cheese():
    return ln('M6,76 L94,76 L94,44 Q50,24 6,52z', 'yellow') + circ(30, 62, 5, 'gold', .7) + circ(60, 58, 7, 'gold', .7) + circ(80, 66, 4, 'gold', .7)

def tray():
    return rect(4, 70, 92, 14, 'grey', 5) + rect(10, 84, 80, 6, 'grey2', 2, .7)

# ------------------------------------------------------------ вывески и буквы (только А Е К М О Т)
def sign_board(word, w=300, h=70, fill='paper', txt='ink', size=44):
    """Прямоугольная вывеска со словом (координаты в сцене, без put)."""
    return rect(0, 0, w, h, fill, 12) + tx(word, w/2, h/2 + size*.35, size, txt, fill, spacing=3)

def skates():      # коньки
    return (ln('M20,12 H48 V50 L76,58 Q88,62 88,74 V80 H20z', 'white') + rect(16, 80, 76, 6, 'grey2', 2) + line('M14,92 H98', 'grey2', 1.4) + rect(30, 86, 4, 6, 'grey2', 1) + rect(70, 86, 4, 6, 'grey2', 1)
            + ln('M20,12 H48', 'none', 1))

def comet():
    return (ln('M10,86 Q30,70 48,60 Q60,50 70,42z', 'sky2', .8) + ln('M4,70 Q26,60 46,52z', 'sky2', .8) + circ(72, 38, 17, 'yellow') + circ(78, 32, 4, 'gold', .6) + circ(66, 44, 3, 'gold', .6)
            + ln('M20,92 Q44,78 62,56', 'none', .6))

def atom():
    d = ''
    for a in (0, 60, 120):
        d += f'<ellipse cx="50" cy="50" rx="42" ry="14" transform="rotate({a} 50 50)" fill="none" stroke-width="{K.lw}"/>'
    return d + circ(50, 50, 9, 'red') + circ(88, 50, 5, 'blue', .8) + circ(31, 83, 5, 'blue', .8) + circ(31, 17, 5, 'blue', .8)

def cocoa():       # чашка какао с пеной
    return (line('M38,24 q-6,-8 0,-14 M54,24 q-6,-8 0,-14', 'grey', .8, .8) + ell(46, 86, 36, 8, 'paper')
            + ln('M16,38 H76 Q76,82 46,84 Q16,82 16,38z', 'brown') + ell(46, 38, 30, 7, 'brown2', .9) + circ(34, 36, 6, 'cream', 0) + circ(48, 34, 5, 'cream', 0) + circ(58, 38, 5, 'cream', 0)
            + ln('M74,46 q16,0 12,16 q-2,8 -12,6', 'none', 1.4) + hl('M20,46 q2,20 12,30 q-8,-8 -12,-30z', .35))

def salmon():      # кета (рыба): серебристая, красные пятна
    return (ln('M72,50 Q88,32 96,36 Q90,50 96,64 Q88,68 72,50z', 'grey2') + ell(42, 50, 34, 20, 'grey') + ln('M28,36 Q36,24 50,32z', 'grey2', .9)
            + circ(18, 46, 3.6, 'eyew', .7) + circ(18, 46, 1.6, 'ink', 0) + line('M8,52 q4,3 8,0', 'ink', .6)
            + ''.join(circ(x, y, 2.2, 'red', 0) for x, y in ((38, 40), (48, 44), (56, 40), (44, 54), (58, 52), (66, 48)))
            + ln('M28,56 Q42,66 56,60', 'none', .5))
