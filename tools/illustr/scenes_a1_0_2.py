"""Урок A1-0.2: буквы А Е К М О Т + В Н Р С У Х."""
from scenes_common import *

LET = 'ВНРСУХ'


def cover_():
    return cover(LET)


def bejdzhi2():
    o = room('wall3', 'floor', 400)
    o += P.put(P.window, 560, 24, 150) + P.put(P.clock, 60, 36, 80)
    o += teacher_f(70, 510, 320, arms=('down', 'point'), expr='smile')
    kids = [('ВОВА', dict(skin=2, hair='h_brown', style='short', top='blue', bottom='navy'), 'child'),
            ('РОМА', dict(skin=3, hair='h_black', style='short', top='green', bottom='navy'), 'teen'),
            ('МАКС', dict(skin=1, hair='h_blond', style='short', top='red', bottom='navy'), 'child'),
            ('ВЕРА', dict(skin=1, hair='h_chest', style='pony', top='pink', bottom='navy'), 'teen'),
            ('НАТА', dict(skin=4, hair='h_black', style='bob', top='purple', bottom='navy', outfit='dress'), 'child')]
    for i, (nm, kw, age) in enumerate(kids):
        h = 250 if age == 'child' else 285
        o += person(190 + i * 100, 510, h, age=age, arms=('down', 'wave') if i == 2 else ('down', 'down'), expr='smile', deco=badge(nm, age=age), **kw)
    o += person(715, 510, 330, skin=3, hair='h_black', style='short', mustache=True, top='orange', bottom='navy', arms=('down', 'down'), expr='question', deco=badge(''))
    return o


def ulica():
    o = street_bg()
    o += shop(14, 'МЕТРО', None, 'wall2') + shop(280, 'РЕСТОРАН', P.plate_fork, 'wall3') + shop(546, 'КАТОК', P.skates, 'brick')
    o = o.replace('', '')
    # знак метро в окне первого магазина
    o += circ(84, 300, 40, 'yellow') + tx('М', 84, 318, 52, 'ink', 'yellow')
    o += person(468, 505, 250, skin=3, hair='h_black', style='bun', top='teal', bottom='navy', outfit='dress', arms=('down', 'hold'), expr='smile')
    o += person(548, 505, 150, age='child', skin=3, hair='h_black', style='short', top='yellow', bottom='navy', arms=('hold', 'point'), expr='open')
    return o


def kafe2():
    o = room('wall2', 'floor2', 390)
    o += menu_board([('СОК', P.juice), ('КАКАО', P.cocoa), ('КЕТА', P.salmon)], 190, 24, 420, 280, 46)
    o += teacher_m(120, 470, 330, top='red', bottom='navy', arms=('down', 'hold'), expr='smile', skin=2, hair='h_chest')
    o += counter(10, 270, 372) + P.put(P.juice, 200, 304, 70)
    o += person(690, 510, 335, skin=1, hair='h_chest', style='bun', top='teal', bottom='navy', arms=('out', 'down'), expr='smile')
    return o


SCENES = [
    S('a1-0-2-cover', cover_, 'Module cover: letters V N R S U H', 'A teacher and a new student wave next to six colourful letter tiles.',
      'обложка урока', ['преподаватель', 'ученик-новичок'], ['плитки В Н Р С У Х'], 'приветливо',
      "Dars muqovasi: oʻqituvchi va yangi oʻquvchi В, Н, Р, С, У, Х harflari yonida qoʻl silkitadi.",
      "Lesson cover: a teacher and a new student wave beside the letters В, Н, Р, С, У, Х.",
      "Обложка урока: преподаватель и новичок машут рядом с плитками В Н Р С У Х."),
    S('a1-0-2-bejdzhi2', bejdzhi2, 'Class: name badges VOVA, ROMA, MAKS, VERA, NATA', 'A teacher, five children with name badges and a new student with an empty badge.',
      'класс, утро', ['учитель', 'новый ученик', 'пятеро детей'], ['бейджи ВОВА РОМА МАКС ВЕРА НАТА', 'пустой бейдж'], 'знакомство, тепло',
      "Sinf: oʻqituvchi, koʻkragida ismlari yozilgan besh bola (ВОВА, РОМА, МАКС, ВЕРА, НАТА) va nishoni boʻsh yangi oʻquvchi.",
      "A class: a teacher, five children with badges (ВОВА, РОМА, МАКС, ВЕРА, НАТА) and a new student whose badge is still empty.",
      "Класс: учитель, пятеро детей с бейджами (ВОВА, РОМА, МАКС, ВЕРА, НАТА) и новичок с пустым бейджем."),
    S('a1-0-2-ulica', ulica, 'Street signs: METRO, RESTORAN, KATOK', 'A city street with three signs: metro, restaurant, skating rink. A mother and a boy walk past.',
      'городская улица', ['мама', 'мальчик'], ['вывеска МЕТРО', 'вывеска РЕСТОРАН', 'вывеска КАТОК'], 'любопытство, движение',
      "Shahar koʻchasi: uchta peshlavha — МЕТРО, РЕСТОРАН, КАТОК. Ona va oʻgʻil bola oʻtib ketmoqda.",
      "A city street with three signs: МЕТРО (metro), РЕСТОРАН (restaurant), КАТОК (skating rink). A mother and a boy walk past.",
      "Городская улица с вывесками МЕТРО, РЕСТОРАН, КАТОК; мимо идут мама и мальчик."),
    S('a1-0-2-kafe2', kafe2, 'Cafe menu: SOK, KAKAO, KETA', 'A cafe menu with juice, cocoa and fish. A waiter at the counter and a woman customer.',
      'кафе', ['официант', 'посетительница'], ['меню СОК КАКАО КЕТА', 'стойка', 'стакан сока'], 'спокойно, вежливо',
      "Kafe: menyuda СОК (sharbat), КАКАО va КЕТА (baliq). Ofitsiant peshtaxta yonida, mijoz ayol.",
      "A cafe: the menu shows СОК (juice), КАКАО (cocoa) and КЕТА (a fish). A waiter stands at the counter, a woman is the customer.",
      "Кафе: в меню СОК, КАКАО, КЕТА. Официант у стойки, посетительница."),
]
