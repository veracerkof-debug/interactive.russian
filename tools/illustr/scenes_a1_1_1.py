"""Урок A1-1.1: «Это… Кто это? Что это?». На картинках нет надписей."""
from kit import *
import props as P
from people import person, qmark
from scenes_a1_0_1 import room


def curt(x, y, w, h):
    return ln(f'M{x},{y} h{w} q{w*.25},{h/2} {-w*.15},{h} h{-w}z', 'orange') + line(f'M{x+w*.4},{y+6} q{w*.15},{h/2} {-w*.1},{h-12}', 'ink', .5, .4)


def klass():
    o = room('wall', 'floor', 350)
    o += P.put(P.window, 30, 40, 170)
    o += curt(22, 44, 34, 170) + curt(176, 44, 34, 170)
    o += rect(240, 40, 330, 190, 'boardfr', 8) + rect(252, 52, 306, 166, 'board', 4) + rect(270, 224, 270, 7, 'paper2', 2, .8)
    o += line('M280,90 q18,-14 36,0 t36,0 t36,0 M280,130 h140 M280,162 q18,-14 36,0 t36,0', 'chalk', .8, .7)
    o += P.put(P.door, 590, 108, 220)
    # парта, стул, предметы
    o += rect(230, 380, 340, 26, 'tan', 7) + rect(250, 406, 300, 14, 'brown2', 3) + rect(250, 420, 14, 84, 'brown', 3) + rect(536, 420, 14, 84, 'brown', 3)
    o += shadow(400, 506, 190, 10)
    o += P.put(P.notebook, 250, 318, 120) + P.put(P.book, 392, 318, 100) + P.put(P.pen, 484, 330, 76)
    o += P.put(P.chair, 60, 360, 140)
    o += P.put(P.bag, 590, 400, 120)
    return o


def semya():
    o = room('wall3', 'floor', 395)
    o += P.put(P.frame, 60, 40, 130) + P.put(P.window, 300, 30, 150) + P.put(P.plant, 640, 70, 120) + P.put(P.clock, 520, 50, 80)
    bab = person(70, 505, 275, age='elder', skin=2, hair='h_gray', style='bun', glasses=True, outfit='dress', top='purple', arms=('down', 'hold'), expr='smile')
    ded = person(190, 505, 295, age='elder', skin=3, hair='h_white', style='bald', beard='h_white', hat='doppi', outfit='chapan', arms=('down', 'down'), expr='smile')
    mam = person(325, 505, 300, skin=2, hair='h_chest', style='long', outfit='atlas', arms=('down', 'down'), expr='smile')
    pap = person(455, 505, 330, skin=3, hair='h_black', style='short', mustache=True, top='blue', bottom='navy', arms=('down', 'down'), expr='smile')
    sis = person(580, 505, 205, age='child', skin=2, hair='h_blond', style='pony', top='pink', outfit='dress', arms=('wave', 'down'), expr='open')
    bro = person(700, 505, 250, age='teen', skin=3, hair='h_brown', style='short', top='green', bottom='navy', arms=('down', 'down'), expr='smile')
    return o + bab + ded + mam + pap + sis + bro


def dom():
    o = room('wall2', 'floor', 400)
    o += P.put(P.window, 40, 30, 190) + curt(30, 34, 40, 190) + curt(200, 34, 40, 190)
    o += P.put(P.frame, 330, 40, 130) + P.put(P.shelf, 640, 20, 150)
    o += P.put(P.rug, 250, 400, 420)
    # диван: спинка → человек → сиденье
    o += rect(250, 250, 380, 150, 'purple', 26) + rect(236, 300, 46, 120, 'purple', 18) + rect(598, 300, 46, 120, 'purple', 18)
    o += hl('M262,262 h340 v18 h-340z', .2)
    o += person(440, 455, 300, age='teen', skin=3, hair='h_black', style='long', top='orange', bottom='navy', pose='sit', arms=('hold', 'hold'), expr='smile',
                holdL='', holdR='')
    o += rect(282, 400, 316, 62, 'purple', 18) + line('M440,404 V458', 'ink', .7, .6) + hl('M290,406 h296 v8 h-296z', .2)
    o += rect(240, 436, 12, 22, 'brown2', 3) + rect(630, 436, 12, 22, 'brown2', 3)
    o += P.put(P.lamp, 668, 200, 110)
    o += P.put(P.table_round, 60, 360, 140) + P.put(P.lamp_table, 100, 296, 64)
    o += shadow(440, 468, 190, 8, .14)
    return o


def gorod():
    o = rect(0, 0, 800, 520, 'sky', 0, 0) + ell(160, 70, 80, 24, 'cloud', 0, .9) + ell(560, 50, 100, 26, 'cloud', 0, .9)
    o += rect(0, 350, 800, 36, 'pave', 0, 0) + rect(0, 386, 800, 134, 'road', 0, 0) + line('M0,350 H800', 'ink', .9, .4)
    o += ''.join(rect(20+i*120, 450, 70, 8, 'paper2', 3, 0, .8) for i in range(7))
    o += P.put(P.building, 6, 150, 190)
    o += P.put(P.tree, 210, 150, 150) + P.put(P.fir, 340, 170, 110) + P.put(P.bench, 240, 250, 110) + P.put(P.streetlamp, 400, 160, 80)
    o += P.put(P.building_shop, 556, 150, 240)
    o += P.put(P.bus, 16, 280, 250)
    o += P.put(P.car, 300, 350, 180)
    o += person(520, 392, 200, skin=3, hair='h_brown', style='short', top='teal', bottom='navy', pose='walk', arms=('down', 'down'), expr='smile')
    return o


def _panel(x, y, w, h, bg, inner):
    return rect(x, y, w, h, bg, 22) + inner


def zhivotnye():
    o = rect(0, 0, 800, 520, 'wall', 0, 0)
    W, H = 240, 226
    # кошка на подушке
    o += rect(14, 14, W, H, 'wall2', 22) + ell(14+W/2, 14+H-26, 82, 22, 'pink', 1) + P.put(P.cat, 14+W/2-92, 22, 184)
    # собака на траве
    x = 280
    o += rect(x, 14, W, H, 'sky2', 22) + rect(x, 14+H-58, W, 58, 'grass', 22) + rect(x, 14+H-72, W, 30, 'grass', 0, 0) + P.put(P.dog, x+14, 44, 210)
    # птица на ветке
    x = 546
    o += rect(546, 14, W, H, 'sky', 22) + ell(606, 54, 40, 14, 'cloud', 0, .9) + P.put(P.bird, 554, 44, 220)
    # рыба в аквариуме
    x = 140
    o += rect(x, 258, 250, 248, 'sky2', 22)
    o += rect(x+24, 290, 202, 180, 'water', 12) + rect(x+24, 440, 202, 30, 'tan', 12) + P.put(P.fish, x+56, 330, 140)
    o += ''.join(circ(x+50+i*30, 316+(i % 2)*26, 6, 'hl', .6, .5) for i in range(5)) + rect(x+16, 280, 218, 12, 'grey2', 6)
    o += ln(f'M{x+54},470 q-8,-34 4,-52 q10,24 8,52z', 'green', .8) + ln(f'M{x+196},470 q8,-40 -2,-56 q-12,26 -6,56z', 'green2', .8)
    # мышь у норки
    x = 420
    o += rect(x, 258, 240, 248, 'wall2', 22) + rect(x, 440, 240, 66, 'floor', 22) + rect(x, 440, 240, 30, 'floor', 0, 0)
    o += ln(f'M{x+20},462 V430 a34,34 0 0 1 68,0 V462z', 'black') + P.put(P.mouse, x+66, 344, 170) + P.put(P.cheese, x+158, 412, 62)
    return o


def eda():
    o = room('wall', 'floor', 260)
    o += P.put(P.window, 40, 24, 150) + curt(30, 28, 28, 150) + curt(160, 28, 28, 150) + P.put(P.frame, 590, 30, 120)
    # стол со скатертью
    o += ln('M0,262 H800 V520 H0z', 'cream')
    for i in range(0, 800, 80):
        o += rect(i, 262, 40, 258, 'red', 0, 0, .18)
    for j in range(0, 260, 52):
        o += rect(0, 262+j, 800, 26, 'red', 0, 0, .18)
    o += line('M0,262 H800', 'ink', 1)
    back = [(P.cup_tea, 80, 150), (P.juice, 290, 146), (P.bread, 500, 160)]
    front = [(P.milk, 100, 318), (P.water, 320, 318), (P.apple, 540, 330)]
    for fn, x, y in back:
        o += shadow(x+75, y+142, 62, 10) + P.put(fn, x, y, 150)
    for fn, x, y in front:
        o += shadow(x+90, y+176, 74, 12) + P.put(fn, x, y, 170 if fn is not P.apple else 150) if fn is not P.apple else shadow(x+75, y+142, 62, 10) + P.put(fn, x, y+34, 150)
    return o


SCENES = [
    dict(id='a1-1-1-klass', fn=klass, title='Classroom objects', desc='A classroom: a board, a desk, a chair, a notebook, a book, a pen, a bag, a window and a door.',
         scene=dict(place='класс', roles=[], props=['доска', 'стол', 'стул', 'тетрадь', 'книга', 'ручка', 'сумка', 'окно', 'дверь'], mood='спокойно'),
         alt=dict(uz="Sinf: doska, stol, stul, daftar, kitob, ruchka, sumka, deraza va eshik.",
                  en="A classroom: a board, a desk, a chair, a notebook, a book, a pen, a bag, a window and a door.",
                  ru="Класс: доска, стол, стул, тетрадь, книга, ручка, сумка, окно и дверь.")),
    dict(id='a1-1-1-semya', fn=semya, title='A family of six', desc='Six family members stand in a row: grandmother, grandfather, mother, father, sister and brother.',
         scene=dict(place='дом (семья)', roles=['бабушка', 'дедушка', 'мама', 'папа', 'сестра', 'брат'], props=['картина', 'окно', 'часы', 'цветок'], mood='тепло, вместе'),
         alt=dict(uz="Oila: buvi, bobo, ona, ota, singil (opa) va aka (uka) yonma-yon turibdi.",
                  en="A family in a row: grandmother, grandfather, mother, father, sister and brother.",
                  ru="Семья в ряд: бабушка, дедушка, мама, папа, сестра и брат.")),
    dict(id='a1-1-1-dom', fn=dom, title='Living room', desc='A living room with a sofa, a lamp and a window. A girl sits on the sofa.',
         scene=dict(place='дом (комната)', roles=['девочка'], props=['диван', 'лампа', 'окно', 'стол', 'картина', 'шкаф'], mood='уютно'),
         alt=dict(uz="Xona: divan, chiroq, deraza va stol. Qiz divanda oʻtiribdi.",
                  en="A room with a sofa, a lamp, a window and a table. A girl sits on the sofa.",
                  ru="Комната: диван, лампа, окно и стол. На диване сидит девочка.")),
    dict(id='a1-1-1-gorod', fn=gorod, title='City street', desc='A street with a shop, a park with a bench, a bus, a car and a man walking.',
         scene=dict(place='город (улица)', roles=['прохожий'], props=['магазин', 'парк', 'автобус', 'машина', 'дом'], mood='день, движение'),
         alt=dict(uz="Shahar koʻchasi: doʻkon, bogʻ (park), avtobus, mashina va piyoda yurgan yigit.",
                  en="A city street: a shop, a park, a bus, a car and a man walking.",
                  ru="Городская улица: магазин, парк, автобус, машина и идущий мужчина.")),
    dict(id='a1-1-1-zhivotnye', fn=zhivotnye, title='Five animals', desc='Five animals, each in its own picture: a cat, a dog, a bird, a fish and a mouse.',
         scene=dict(place='дом и двор (животные)', roles=[], props=['кошка', 'собака', 'птица', 'рыба', 'мышь'], mood='спокойно'),
         alt=dict(uz="Beshta hayvon: mushuk, it, qush, baliq va sichqon.",
                  en="Five animals: a cat, a dog, a bird, a fish and a mouse.",
                  ru="Пять животных: кошка, собака, птица, рыба и мышь.")),
    dict(id='a1-1-1-eda', fn=eda, title='Food and drinks', desc='A table with tea, juice, bread, milk, water and an apple.',
         scene=dict(place='кухня (стол)', roles=[], props=['чай', 'сок', 'хлеб', 'молоко', 'вода', 'яблоко'], mood='вкусно'),
         alt=dict(uz="Stol ustida: choy, sharbat, non, sut, suv va olma.",
                  en="On the table: tea, juice, bread, milk, water and an apple.",
                  ru="На столе: чай, сок, хлеб, молоко, вода и яблоко.")),
]
