"""Урок A1-0.5: + Э Ю Я Й Ё (накопительно 30 букв)."""
from scenes_common import *

LET = 'ЭЮЯЙЁ'


def cover_():
    return cover(LET, 100, 24)


def klass():
    o = room('wall3', 'floor', 400)
    o += blackboard(170, 14, 460, 220, ['ЭХО', 'ПОЭТ', 'ЮМОР'], 36)
    o += P.put(P.clock, 660, 30, 70)
    o += teacher_f(55, 510, 330, arms=('down', 'down'), expr='smile')
    kids = [('ЮРА', dict(skin=3, hair='h_black', style='short', top='blue', bottom='navy'), 'child'),
            ('ЯНА', dict(skin=1, hair='h_blond', style='pony', top='pink', bottom='navy'), 'teen'),
            ('ЭММА', dict(skin=2, hair='h_chest', style='bob', top='purple', bottom='navy', outfit='dress'), 'child'),
            ('ЭДИК', dict(skin=4, hair='h_black', style='short', top='green', bottom='navy'), 'teen')]
    for i, (nm, kw, age) in enumerate(kids):
        h = 255 if age == 'child' else 290
        o += person(195 + i * 125, 510, h, age=age, arms=('down', 'wave') if i == 1 else ('down', 'down'), expr='smile', deco=badge(nm, age=age), **kw)
    o += person(738, 510, 335, skin=3, hair='h_black', style='short', top='orange', bottom='navy', arms=('wave', 'down'), expr='smile')
    return o


def ulica():
    o = street_bg()
    o += P.put(Q.museum, 10, 100, 250) + rect(34, 70, 202, 46, 'paper', 12) + tx('МУЗЕЙ', 135, 106, 38, 'ink', 'paper', spacing=2)
    # афиша «ПОЛЁТ»
    o += rect(290, 130, 120, 170, 'wall2', 4) + rect(300, 140, 100, 150, 'paper', 3) + P.put(Q.rocket, 310, 150, 80) + tx('ПОЛЁТ', 350, 278, 24, 'ink', 'paper', spacing=1)
    # ёлка с табличкой
    o += P.put(P.fir, 420, 250, 100) + tag('ЁЛКА', 470, 348, 100, 22)
    # остановка и трамвай
    o += rect(536, 262, 10, 118, 'grey2', 2) + rect(510, 216, 100, 46, 'paper', 8) + tx('ТРАМВАЙ', 560, 248, 19, 'ink', 'paper', spacing=0)
    o += P.put(Q.tram, 580, 250, 220)
    o += person(330, 505, 200, skin=3, hair='h_black', style='bun', top='teal', bottom='navy', outfit='dress', arms=('down', 'hold'), expr='smile')
    o += person(392, 505, 120, age='child', skin=3, hair='h_black', style='short', top='yellow', bottom='navy', arms=('hold', 'point'), expr='open')
    return o


def kafe():
    o = room('wall2', 'floor2', 390)
    o += menu_board([('ЧАЙ', P.cup_tea), ('МЯСО', Q.meat), ('ЯБЛОКО', P.apple)], 190, 20, 420, 300, 46, head='МЕНЮ')
    o += teacher_m(110, 470, 330, top='red', bottom='navy', arms=('down', 'hold'), expr='smile', skin=2, hair='h_chest')
    o += counter(0, 250, 372) + P.put(P.cup_tea, 150, 300, 80)
    o += person(690, 510, 335, skin=4, hair='h_black', style='long', top='teal', bottom='navy', arms=('out', 'down'), expr='smile')
    return o


SCENES = [
    S('a1-0-5-cover', cover_, 'Lesson cover: letters E YU YA Y YO', 'A teacher and a new student wave next to five letter tiles.',
      'обложка урока', ['преподаватель', 'ученик-новичок'], ['плитки Э Ю Я Й Ё'], 'приветливо',
      "Dars muqovasi: oʻqituvchi va yangi oʻquvchi Э, Ю, Я, Й, Ё harflari yonida qoʻl silkitadi.",
      "Lesson cover: a teacher and a new student wave beside the letters Э, Ю, Я, Й, Ё.",
      "Обложка урока: преподаватель и новичок машут рядом с плитками Э Ю Я Й Ё."),
    S('a1-0-5-klass', klass, 'Class: board ECHO, POET, YUMOR; badges', 'A teacher and a new student with four children wearing badges YURA, YANA, EMMA, EDIK. The board shows three words.',
      'класс', ['учитель', 'новичок', 'четверо детей'], ['доска ЭХО ПОЭТ ЮМОР', 'бейджи ЮРА ЯНА ЭММА ЭДИК'], 'спокойно, дружелюбно',
      "Sinf: doskada ЭХО, ПОЭТ, ЮМОР; toʻrt bolaning nishonlarida ЮРА, ЯНА, ЭММА, ЭДИК; oʻqituvchi va yangi oʻquvchi.",
      "A classroom: the board shows ЭХО, ПОЭТ, ЮМОР; four children wear badges ЮРА, ЯНА, ЭММА, ЭДИК; a teacher and a new student.",
      "Класс: на доске ЭХО, ПОЭТ, ЮМОР; четверо детей с бейджами ЮРА, ЯНА, ЭММА, ЭДИК; учитель и новичок."),
    S('a1-0-5-ulica', ulica, 'Street: MUZEJ, TRAMVAJ, ELKA, POLYOT', 'A street with a museum, a tram stop, a fir tree and a poster with a rocket. A woman walks with a child.',
      'городская улица, остановка', ['женщина', 'ребёнок'], ['МУЗЕЙ', 'ТРАМВАЙ', 'ЁЛКА', 'афиша ПОЛЁТ'], 'тепло, неторопливо',
      "Koʻcha: muzey (МУЗЕЙ), tramvay bekati (ТРАМВАЙ), archa (ЁЛКА), raketali afisha (ПОЛЁТ). Ayol bola bilan ketmoqda.",
      "A street: a museum (МУЗЕЙ), a tram stop (ТРАМВАЙ), a fir tree (ЁЛКА), a poster with a rocket (ПОЛЁТ). A woman walks with a child.",
      "Улица: МУЗЕЙ, остановка ТРАМВАЙ, ЁЛКА, афиша ПОЛЁТ с ракетой; женщина идёт с ребёнком."),
    S('a1-0-5-kafe', kafe, 'Cafe menu: MENYU, CHAJ, MYASO, YABLOKO', 'A cafe menu board with tea, meat and an apple; a waiter at the counter, a customer.',
      'кафе', ['официант', 'посетительница'], ['меню МЕНЮ ЧАЙ МЯСО ЯБЛОКО', 'чашка чая'], 'уютно, приветливо',
      "Kafe menyusi: МЕНЮ — ЧАЙ, МЯСО, ЯБЛОКО. Ofitsiant peshtaxta yonida, mijoz ayol.",
      "A cafe: the board МЕНЮ lists ЧАЙ (tea), МЯСО (meat), ЯБЛОКО (apple). A waiter at the counter and a woman customer.",
      "Кафе: в МЕНЮ ЧАЙ, МЯСО, ЯБЛОКО. Официант у стойки, посетительница."),
]
