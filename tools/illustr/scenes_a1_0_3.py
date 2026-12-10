"""Урок A1-0.3: + Б Г Д Л П И (накопительно 18 букв)."""
from scenes_common import *

LET = 'БГДЛПИ'


def cover_():
    o = rect(0, 0, 800, 520, 'wall3', 0, 0) + rect(0, 400, 800, 120, 'floor', 0, 0) + line('M0,400 H800', 'inkbg', .9, .5)
    o += blackboard(110, 20, 580, 200, None)
    for i, ch in enumerate(LET):
        o += tx(ch, 110 + 12 + 556 / 12 * (2 * i + 1), 150, 80, 'chalk', 'board')
    o += teacher_f(240, 505, 320, arms=('down', 'point'), expr='smile')
    o += person(560, 505, 310, skin=3, hair='h_black', style='short', top='orange', bottom='navy', arms=('wave', 'down'), expr='smile')
    return o


def klass():
    o = room('wall', 'floor', 350)
    o += P.put(P.window, 30, 30, 140)
    o += blackboard(200, 26, 330, 170, None) + tx('Б б  Г г  Д д', 365, 128, 40, 'chalk', 'board', spacing=2)
    o += P.put(P.clock, 570, 30, 70)
    o += teacher_m(70, 505, 340, arms=('down', 'point'), expr='smile')
    # две парты с табличками-бейджами
    for x0, names in ((250, ('ДИМА', 'ЛИДА')), (520, ('ТИМУР', 'ДИЛДОРА'))):
        o += rect(x0, 395, 250, 22, 'tan', 7) + rect(x0 + 10, 417, 230, 12, 'brown2', 3) + rect(x0 + 10, 429, 12, 80, 'brown', 3) + rect(x0 + 228, 429, 12, 80, 'brown', 3)
        for k, nm in enumerate(names):
            cx = x0 + 62 + k * 126
            o += rect(cx - 52, 356, 104, 38, 'paper', 5) + tx(nm, cx, 383, fit(nm, 96, 26), 'ink', 'paper', spacing=1)
    return o


def bejdzhi():
    o = room('wall3', 'floor', 400)
    names = [('ДИМА', dict(skin=1, hair='h_blond', style='short', top='blue', bottom='navy')),
             ('ЛИДА', dict(skin=1, hair='h_chest', style='bun', top='pink', bottom='navy', outfit='dress')),
             ('ТИМУР', dict(skin=3, hair='h_black', style='short', top='green', bottom='navy', mustache=True)),
             ('ДИЛДОРА', dict(skin=3, hair='h_black', style='long', top='orange', bottom='navy', outfit='atlas'))]
    for i, (nm, kw) in enumerate(names):
        o += person(100 + i * 200, 515, 330, arms=('down', 'wave') if i % 2 == 0 else ('wave', 'down'), expr='smile', deco=badge(nm, 84 if len(nm) > 5 else None), **kw)
    return o


def vyveski():
    o = street_bg()
    # дом на заднем плане
    o += rect(300, 70, 200, 120, 'wall2', 6)
    for r in range(2):
        for c in range(4):
            o += rect(314 + c * 46, 84 + r * 50, 32, 34, 'glass', 3, .9)
    o += shop(14, 'БАНК', Q.coin, 'wall2') + shop(280, 'БИЛЕТ', Q.ticket, 'brick') + shop(546, 'ГОРОД', P.sign_post, 'wall3')
    o += person(470, 505, 240, skin=3, hair='h_black', style='short', top='orange', bottom='navy', arms=('down', 'pointup'), expr='surprise')
    return o


def kafe():
    o = room('wall2', 'floor2', 390)
    o += menu_board([('ПЛОВ', Q.plov), ('МОЛОКО', P.milk)], 190, 24, 420, 250, 52)
    o += teacher_m(110, 470, 330, top='red', bottom='navy', arms=('down', 'hold'), expr='smile', skin=2, hair='h_chest')
    o += counter(0, 250, 372) + P.put(Q.plov, 120, 296, 90)
    o += rect(560, 430, 200, 18, 'tan', 6) + rect(572, 448, 14, 72, 'brown', 3) + rect(734, 448, 14, 72, 'brown', 3)
    o += P.put(P.milk, 650, 368, 70) + P.put(Q.plov, 560, 366, 84)
    o += person(680, 510, 335, skin=4, hair='h_black', style='short', top='teal', bottom='navy', arms=('point', 'down'), expr='smile')
    return o


SCENES = [
    S('a1-0-3-cover', cover_, 'Lesson cover: letters B G D L P I', 'A teacher points at a board with six big letters; a new student waves.',
      'класс', ['преподаватель', 'ученик-новичок'], ['доска с буквами Б Г Д Л П И'], 'спокойно, любопытно',
      "Dars muqovasi: oʻqituvchi doskadagi Б, Г, Д, Л, П, И harflarini koʻrsatadi, yangi oʻquvchi qoʻl silkitadi.",
      "Lesson cover: a teacher points at the letters Б, Г, Д, Л, П, И on the board; a new student waves.",
      "Обложка урока: преподаватель показывает на доске буквы Б Г Д Л П И, новичок машет."),
    S('a1-0-3-klass', klass, 'Lesson at the board with name cards', 'A teacher stands by a board with handwritten letters; four name cards on two desks.',
      'класс', ['преподаватель'], ['доска «Б б Г г Д д»', 'бейджи ДИМА ЛИДА ТИМУР ДИЛДОРА на партах', 'тетрадь'], 'спокойно',
      "Sinf: oʻqituvchi doska yonida, ikki partada ДИМА, ЛИДА, ТИМУР, ДИЛДОРА nishonlari turibdi.",
      "A classroom: the teacher by the board; four name cards ДИМА, ЛИДА, ТИМУР, ДИЛДОРА on two desks.",
      "Класс: преподаватель у доски, на двух партах бейджи ДИМА, ЛИДА, ТИМУР, ДИЛДОРА."),
    S('a1-0-3-bejdzhi', bejdzhi, 'Name badges DIMA, LIDA, TIMUR, DILDORA', 'Four smiling students wear name badges.',
      'класс (знакомство)', ['четверо учеников'], ['бейджи ДИМА ЛИДА ТИМУР ДИЛДОРА'], 'тепло, знакомство',
      "Koʻkraklarida ismlari yozilgan toʻrt tabassumli oʻquvchi: ДИМА, ЛИДА, ТИМУР, ДИЛДОРА.",
      "Four smiling students with name badges: ДИМА, ЛИДА, ТИМУР, ДИЛДОРА.",
      "Четверо улыбающихся учеников с бейджами ДИМА, ЛИДА, ТИМУР, ДИЛДОРА."),
    S('a1-0-3-vyveski', vyveski, 'Street signs: BANK, BILET, GOROD', 'A street with a bank, a ticket office and a road sign; a man looks up and points.',
      'улица', ['мужчина'], ['вывеска БАНК', 'вывеска БИЛЕТ', 'указатель ГОРОД'], 'удивление',
      "Koʻcha: peshlavhalar — БАНК, БИЛЕТ, ГОРОД. Yigit tepaga qarab koʻrsatmoqda.",
      "A street with signs БАНК (bank), БИЛЕТ (ticket office), ГОРОД (city). A man looks up and points.",
      "Улица: вывески БАНК, БИЛЕТ, ГОРОД. Мужчина смотрит вверх и показывает."),
    S('a1-0-3-kafe', kafe, 'Cafe menu: PLOV and MOLOKO', 'A cafe menu with a plate of plov and a bottle of milk; a seller smiles, a customer points at the menu.',
      'кафе', ['продавец', 'посетитель'], ['меню ПЛОВ МОЛОКО', 'тарелка плова', 'молоко'], 'тепло',
      "Kafe: menyuda ПЛОВ va МОЛОКО. Sotuvchi tabassum qiladi, mijoz menyuni koʻrsatadi.",
      "A cafe: the menu shows ПЛОВ (plov) and МОЛОКО (milk). The seller smiles, the customer points at the menu.",
      "Кафе: в меню ПЛОВ и МОЛОКО. Продавец улыбается, посетитель показывает на меню."),
]
