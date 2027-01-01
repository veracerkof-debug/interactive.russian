"""Урок A1-0.6: все 30 букв; ударение и редукция гласных."""
from scenes_common import *


def kafe():
    o = room('wall2', 'floor2', 390)
    o += counter(120, 560, 372)
    items = [('МОЛОКО', P.milk), ('ВОДА', P.water), ('КАКАО', P.cocoa), ('ЯЙЦО', Q.egg)]
    for i, (wd, ic) in enumerate(items):
        cx = 205 + i * 130
        o += P.put(ic, cx - 40, 280, 80) + tag(wd, cx, 410, 120, 20)
    o += teacher_f(60, 520, 330, arms=('down', 'down'), expr='smile')
    o += person(740, 520, 330, skin=3, hair='h_black', style='short', top='orange', bottom='navy', arms=('down', 'down'), expr='question')
    return o


def ulica():
    o = rect(0, 0, 800, 520, 'sky', 0, 0) + ell(150, 70, 70, 24, 'cloud', 0, .9) + ell(600, 56, 90, 28, 'cloud', 0, .9)
    o += rect(0, 200, 800, 320, 'grass', 0, 0) + line('M0,200 H800', 'inkbg', .9, .5)
    o += ln('M0,196 Q200,170 400,196 T800,196 V230 Q600,250 400,230 T0,230z', 'water')
    o += ln('M270,300 H530 L760,520 H40z', 'pave') + line('M400,310 L400,350 M400,380 L400,430 M400,470 L400,520', 'white', 1.6, .8)
    o += P.put(P.tree, 40, 210, 120) + P.put(P.tree, 650, 200, 130)
    o += rect(560, 330, 12, 90, 'grey2', 2) + rect(520, 290, 92, 46, 'paper', 8) + tx('УЛИЦА', 566, 322, 20, 'ink', 'paper', spacing=0)
    o += P.put(P.dog, 560, 410, 110)
    o += tag('ТРАВА', 100, 330, 110, 20) + tag('РЕКА', 400, 238, 100, 20) + tag('ДОРОГА', 400, 440, 130, 20) + tag('ВЕСНА', 700, 150, 110, 20)
    o += teacher_m(270, 510, 250, arms=('down', 'point'), expr='smile')
    o += person(370, 510, 230, skin=3, hair='h_black', style='short', top='orange', bottom='navy', arms=('wave', 'down'), expr='smile')
    return o


def klass():
    o = room('wall', 'floor', 360)
    o += P.put(P.window, 30, 26, 190) + tag('ОКНО', 125, 210, 100, 20)
    o += blackboard(280, 24, 300, 160, ['ШКОЛА'], 56)
    o += teacher_m(650, 510, 335, arms=('point', 'down'), expr='smile')
    o += rect(270, 420, 250, 22, 'tan', 7) + rect(280, 442, 230, 12, 'brown2', 3) + rect(280, 454, 12, 66, 'brown', 3) + rect(498, 454, 12, 66, 'brown', 3)
    o += person(395, 515, 300, skin=2, hair='h_black', style='short', top='orange', bottom='navy', pose='stand', arms=('up', 'down'), expr='open')
    o += tag('ГОЛОВА', 510, 225, 130, 20)
    o += P.put(P.notebook, 400, 360, 70)
    return o


def semya():
    o = room('wall3', 'floor', 395)
    o += P.put(P.frame, 340, 40, 120) + P.put(P.window, 560, 30, 150)
    o += P.put(P.chair, 40, 340, 140) + P.put(P.chair, 640, 340, 140)
    o += person(240, 510, 330, skin=2, hair='h_brown', style='bun', top='pink', bottom='navy', outfit='dress', arms=('down', 'hold'), expr='smile', deco=badge('МАМА'))
    o += person(400, 510, 290, age='teen', skin=2, hair='h_chest', style='pony', top='teal', bottom='navy', arms=('down', 'wave'), expr='smile', deco=badge('СЕСТРА', 80, age='teen'))
    o += person(560, 510, 300, skin=3, hair='h_black', style='short', top='orange', bottom='navy', arms=('wave', 'down'), expr='smile')
    return o


SCENES = [
    S('a1-0-6-kafe', kafe, 'Cafe counter: MOLOKO, VODA, KAKAO, YAJCO', 'A counter with milk, water, cocoa and an egg, each with a word tag. A teacher and a student.',
      'кафе у школы', ['преподаватель', 'ученик-новичок'], ['молоко', 'вода', 'какао', 'яйцо'], 'спокойно, любопытно',
      "Kafe peshtaxtasi: sut (МОЛОКО), suv (ВОДА), kakao (КАКАО), tuxum (ЯЙЦО). Oʻqituvchi va yangi oʻquvchi.",
      "A cafe counter: МОЛОКО (milk), ВОДА (water), КАКАО (cocoa), ЯЙЦО (egg). A teacher and a new student.",
      "Стойка кафе: МОЛОКО, ВОДА, КАКАО, ЯЙЦО. Преподаватель и новичок."),
    S('a1-0-6-ulica', ulica, 'Spring street: ULICA, DOROGA, SOBAKA, TRAVA, REKA, VESNA', 'A spring street with a road, a river, grass, a dog and a street sign. A teacher walks with a student.',
      'улица города весной', ['преподаватель', 'ученик'], ['дорога', 'река', 'трава', 'собака', 'табличка УЛИЦА'], 'светло',
      "Bahor koʻchasi: yoʻl (ДОРОГА), daryo (РЕКА), oʻt (ТРАВА), it, tabliqa УЛИЦА. Oʻqituvchi oʻquvchi bilan ketmoqda.",
      "A spring street: a road (ДОРОГА), a river (РЕКА), grass (ТРАВА), a dog, the sign УЛИЦА. A teacher walks with a student.",
      "Весенняя улица: ДОРОГА, РЕКА, ТРАВА, собака, табличка УЛИЦА. Преподаватель идёт с учеником."),
    S('a1-0-6-klass', klass, 'Class: OKNO, SHKOLA, GOLOVA', 'A classroom with a window, a board with the word SHKOLA and a student who touches his head.',
      'класс', ['преподаватель', 'ученик'], ['окно', 'доска ШКОЛА', 'парта'], 'сосредоточенно',
      "Sinf: deraza (ОКНО), doskada ШКОЛА, oʻquvchi boshini (ГОЛОВА) ushlaydi.",
      "A classroom: a window (ОКНО), the board with ШКОЛА, a student touches his head (ГОЛОВА).",
      "Класс: окно (ОКНО), доска со словом ШКОЛА, ученик касается головы (ГОЛОВА)."),
    S('a1-0-6-semya', semya, 'Family: MAMA and SESTRA', 'A room with two chairs and a photo. A mother with a badge MAMA, a sister with a badge SESTRA and a student.',
      'дом, комната', ['мама', 'сестра', 'ученик'], ['бейдж МАМА', 'бейдж СЕСТРА', 'два стула', 'фото'], 'тепло',
      "Uy: ona (МАМА), opa-singil (СЕСТРА) va oʻquvchi. Ikki stul va surat.",
      "A home: a mother (МАМА), a sister (СЕСТРА) and a student; two chairs and a photo on the wall.",
      "Дом: мама (МАМА), сестра (СЕСТРА) и ученик; два стула и фото."),
]
