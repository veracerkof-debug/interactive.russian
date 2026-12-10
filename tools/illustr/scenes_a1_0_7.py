"""Урок A1-0.7: + Ь (мягкий знак)."""
from scenes_common import *


def klass():
    o = room('wall', 'floor', 360)
    o += blackboard(150, 14, 360, 250, ['ДЕНЬ', 'ПЯТЬ', 'СЕМЬ', 'ВОСЕМЬ'], 38)
    o += teacher_f(60, 510, 335, arms=('down', 'point'), expr='smile')
    o += rect(610, 420, 180, 22, 'tan', 7) + rect(618, 442, 164, 12, 'brown2', 3) + rect(618, 454, 12, 66, 'brown', 3) + rect(760, 454, 12, 66, 'brown', 3)
    o += P.put(Q.dictionary, 715, 350, 70) + rect(716, 378, 64, 14, 'paper', 2, .5) + tx('СЛОВАРЬ', 748, 389, 10, 'ink', 'paper', spacing=0)
    o += person(530, 515, 320, skin=3, hair='h_black', style='short', top='orange', bottom='navy', arms=('hold', 'down'), expr='open')
    o += rect(622, 372, 80, 38, 'paper', 4) + tx('ПИСЬМО', 662, 396, 15, 'ink', 'paper', spacing=0)
    return o


def ulica():
    o = street_bg()
    o += shop(14, 'УГОЛ', None, 'wall2') + shop(280, 'УГОЛЬ', None, 'brick', 240)
    o += P.put(Q.sack, 300, 262, 70) + P.put(Q.sack, 372, 270, 62) + P.put(Q.sack, 336, 296, 66)
    o += rect(546, 150, 240, 232, 'wall3', 6) + rect(560, 190, 212, 120, 'glass', 6) + rect(576, 120, 180, 50, 'paper', 10) + tx('СЛОВАРЬ', 666, 156, 28, 'ink', 'paper', spacing=1)
    o += P.put(Q.dictionary, 590, 215, 70) + P.put(P.book, 670, 222, 70)
    o += P.put(Q.manhole, 320, 482, 130)
    o += person(80, 505, 250, skin=3, hair='h_black', style='bun', top='teal', bottom='navy', outfit='dress', arms=('down', 'hold'), expr='smile')
    o += person(160, 505, 160, age='child', skin=3, hair='h_black', style='long', top='pink', bottom='navy', outfit='dress', arms=('hold', 'down'), expr='smile')
    o += person(690, 505, 230, age='teen', skin=2, hair='h_brown', style='short', top='yellow', bottom='navy', arms=('down', 'pointup'), expr='open')
    return o


def kafe():
    o = room('wall2', 'floor2', 390)
    o += menu_board([('СОЛЬ', Q.salt), ('ЛУК', Q.onion)], 190, 24, 420, 250, 52)
    o += rect(640, 40, 110, 70, 'paper', 6) + tx('ДЕНЬ', 695, 88, 26, 'ink', 'paper', spacing=1)
    o += rect(300, 430, 200, 18, 'tan', 6) + rect(312, 448, 14, 72, 'brown', 3) + rect(474, 448, 14, 72, 'brown', 3)
    o += P.put(Q.salt, 340, 372, 60) + P.put(Q.onion, 410, 378, 60)
    o += person(640, 520, 330, skin=3, hair='h_black', style='short', top='orange', bottom='navy', arms=('point', 'down'), expr='smile')
    o += teacher_m(100, 520, 330, arms=('down', 'hold'), expr='smile')
    return o


def pismo():
    o = room('wall3', 'floor', 380)
    o += P.put(P.window, 60, 30, 160) + P.put(P.shelf, 600, 30, 160) + P.put(P.lamp_table, 420, 250, 100)
    o += rect(180, 400, 450, 22, 'tan', 7) + rect(194, 422, 422, 12, 'brown2', 3) + rect(194, 434, 14, 86, 'brown', 3) + rect(594, 434, 14, 86, 'brown', 3)
    o += P.put(P.notebook, 230, 330, 150) + rect(262, 352, 90, 26, 'paper', 3, 0) + tx('ПИСЬМО', 306, 372, 18, 'ink', 'paper', spacing=0)
    o += P.put(Q.dictionary, 440, 320, 100) + rect(446, 360, 72, 16, 'paper', 2, .5) + tx('СЛОВАРЬ', 482, 372, 12, 'ink', 'paper', spacing=0) + P.put(P.pen, 560, 346, 60)
    return o


SCENES = [
    S('a1-0-7-klass', klass, 'Class: DEN, PYAT, SEM, VOSEM', 'A teacher writes four words on the board; a student reads with a notebook, a dictionary and the word PISMO on the desk.',
      'класс', ['преподаватель', 'ученик-новичок'], ['доска ДЕНЬ ПЯТЬ СЕМЬ ВОСЕМЬ', 'тетрадь ПИСЬМО', 'словарь'], 'тепло, спокойно',
      "Sinf: oʻqituvchi doskaga ДЕНЬ, ПЯТЬ, СЕМЬ, ВОСЕМЬ yozgan; oʻquvchi daftar bilan oʻqiydi, stolda lugʻat.",
      "A classroom: the teacher has written ДЕНЬ, ПЯТЬ, СЕМЬ, ВОСЕМЬ on the board; a student reads aloud, a notebook with ПИСЬМО and a dictionary lie on the desk.",
      "Класс: на доске ДЕНЬ, ПЯТЬ, СЕМЬ, ВОСЕМЬ; ученик читает вслух, на столе тетрадь ПИСЬМО и словарь."),
    S('a1-0-7-ulica', ulica, 'Street corner: UGOL, UGOL, SLOVAR', 'A street corner with a corner shop UGOL, a coal shop UGOL with sacks, a bookshop SLOVAR and a manhole. A mother with a daughter and a boy.',
      'угол квартала', ['мать с дочерью', 'мальчик'], ['вывеска УГОЛ', 'вывеска УГОЛЬ и мешки угля', 'витрина СЛОВАРЬ', 'люк'], 'любопытство',
      "Kvartal burchagi: doʻkon УГОЛ, koʻmir doʻkoni УГОЛЬ (qoplar), kitob doʻkoni СЛОВАРЬ, quduq qopqogʻi. Ona, qizi va oʻgʻil bola.",
      "A street corner: a small shop УГОЛ (corner), a coal shop УГОЛЬ (sacks of coal), a bookshop window СЛОВАРЬ (dictionary), a manhole. A mother with her daughter and a boy.",
      "Угол квартала: магазинчик УГОЛ, УГОЛЬ с мешками угля, витрина СЛОВАРЬ, люк. Мать с дочерью и мальчик."),
    S('a1-0-7-kafe', kafe, 'Cafe menu: SOL, LUK, DEN', 'A cafe menu with salt and an onion, a card DEN on the wall; a teacher and a student read the menu.',
      'кафе', ['преподаватель', 'ученик'], ['меню СОЛЬ ЛУК', 'карточка ДЕНЬ'], 'спокойно',
      "Kafe: menyuda СОЛЬ va ЛУК, devorda ДЕНЬ kartochkasi. Oʻqituvchi va oʻquvchi menyuni oʻqiydi.",
      "A cafe: the menu shows СОЛЬ (salt) and ЛУК (onion); a card ДЕНЬ hangs on the wall. A teacher and a student read the menu.",
      "Кафе: в меню СОЛЬ и ЛУК, на стене карточка ДЕНЬ. Преподаватель и ученик читают меню."),
    S('a1-0-7-pismo', pismo, 'Desk: PISMO and SLOVAR', 'A desk with an open notebook with the word PISMO, a dictionary SLOVAR, a pen and a lamp.',
      'стол ученика', [], ['тетрадь ПИСЬМО', 'словарь СЛОВАРЬ', 'ручка', 'лампа'], 'сосредоточенно',
      "Oʻquvchi stoli: daftarda ПИСЬМО, lugʻat СЛОВАРЬ, qalam va chiroq.",
      "A student's desk: a notebook with ПИСЬМО (a letter), a dictionary СЛОВАРЬ, a pen and a lamp.",
      "Стол ученика: тетрадь со словом ПИСЬМО, словарь СЛОВАРЬ, ручка и лампа."),
]
