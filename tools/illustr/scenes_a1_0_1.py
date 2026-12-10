"""Урок A1-0.1: буквы А Е К М О Т. На картинках кириллица — только эти шесть букв."""
from kit import *
import props as P
from people import person, teacher_f, teacher_m

LET = 'АЕКМОТ'


def room(wall='wall', floor='floor', fy=380):
    o = rect(0, 0, 800, 520, wall, 0, 0) + rect(0, fy, 800, 520-fy, floor, 0, 0)
    o += line(f'M0,{fy} H800', 'ink', .9, .5)
    for i in range(1, 7):
        o += line(f'M{i*140-40},{fy} L{i*170-80},520', 'ink', .4, .12)
    return o + rect(0, fy-10, 800, 10, 'wall2', 0, 0)


def cover():
    o = rect(0, 0, 800, 520, 'wall3', 0, 0) + rect(0, 400, 800, 120, 'floor', 0, 0) + line('M0,400 H800', 'ink', .9, .5)
    cols = ['t_yellow', 't_orange', 't_pink', 't_water', 't_green', 't_lilac']
    for i, ch in enumerate(LET):
        x = 70 + i*118; y = 54 + abs(2.5-i)*-9 + 22
        o += f'<g transform="rotate({(i-2.5)*4} {x+48} {y+48})">' + rect(x, y, 96, 96, cols[i], 16) + tx(ch, x+48, y+68, 64, 'ink', cols[i]) + '</g>'
    o += teacher_f(240, 500, 320, arms=('down', 'wave'), expr='smile')
    o += person(560, 500, 310, skin=3, hair='h_black', style='short', top='orange', bottom='navy', arms=('wave', 'down'), expr='smile')
    return o


def klass():
    o = room()
    o += rect(150, 24, 440, 180, 'boardfr', 8) + rect(164, 38, 412, 152, 'board', 4) + rect(190, 198, 360, 7, 'paper2', 2, .8)
    for i, ch in enumerate(LET):
        o += tx(ch, 164 + 412/12*(2*i+1), 140, 60, 'chalk', 'board')
    o += hl('M168,42 L230,42 L190,186 L168,186z', .05)
    o += P.put(P.clock, 620, 40, 80)
    o += teacher_m(80, 505, 345, arms=('down', 'point'), expr='smile')
    # парта с двумя учениками
    o += P.put(P.chair, 520, 300, 120) + P.put(P.chair, 650, 300, 120)
    o += person(585, 500, 310, skin=3, hair='h_black', style='short', top='orange', bottom='navy', pose='sit', arms=('table', 'table'), expr='smile')
    o += person(715, 500, 290, age='teen', skin=2, hair='h_chest', style='pony', top='pink', bottom='navy', pose='sit', arms=('table', 'table'), expr='open')
    o += rect(480, 420, 310, 24, 'tan', 7) + rect(492, 444, 286, 76, 'brown', 6) + shade('M492,444 H778 v14 H492z', .15)
    o += P.put(P.notebook, 515, 366, 90) + P.put(P.pen, 700, 376, 52) + P.put(P.notebook, 635, 372, 66)
    return o


def badges():
    o = room('wall3', 'floor', 400)
    # крупные карточки сверху
    for x, w, word in ((60, 280, 'ТОМ'), (460, 280, 'ТОМА')):
        o += rect(x, 28, w, 92, 'paper', 18) + rect(x+w/2-26, 16, 52, 18, 'grey2', 6) + tx(word, x+w/2, 96, 62, 'ink', 'paper', spacing=4)
    def badge(word):
        return (line('M-12,-146 L-4,-118 M12,-146 L4,-118', 'ink', 1)
                + rect(-27, -118, 54, 28, 'paper', 5, .8) + tx(word, 0, -97, 15, 'ink', 'paper', spacing=1))
    # Том
    o += person(200, 510, 335, skin=3, hair='h_brown', style='short', mustache=True, top='blue', bottom='navy', arms=('down', 'wave'), expr='smile', deco=badge('ТОМ'))
    o += person(600, 510, 325, skin=2, hair='h_chest', style='bob', top='green', bottom='navy', outfit='dress', arms=('wave', 'down'), expr='smile', deco=badge('ТОМА'))
    return o


def vyveski():
    o = rect(0, 0, 800, 520, 'sky', 0, 0)
    o += ell(130, 70, 70, 24, 'cloud', 0, .9) + ell(640, 56, 90, 28, 'cloud', 0, .9)
    o += rect(0, 380, 800, 140, 'pave', 0, 0) + rect(0, 470, 800, 50, 'road', 0, 0) + line('M0,380 H800', 'ink', .9, .5)
    shops = [(14, 'КАТОК', 'brick', P.skates), (280, 'КОМЕТА', 'wall2', P.comet), (546, 'АТОМ', 'wall3', P.atom)]
    for x, word, col, icon in shops:
        w = 240
        o += rect(x, 150, w, 232, col, 6)
        o += ln(f'M{x-6},230 L{x+w+6},230 L{x+w-6},196 L{x+6},196z', 'red') + ''.join(ln(f'M{x+6+i*58},196 L{x+6+(i+1)*58},196 L{x+6+(i+1)*58-3},230 L{x+6+i*58-3},230z', 'white' if i % 2 == 0 else 'red', 1) for i in range(4))
        o += rect(x+14, 100, w-28, 76, 'paper', 14) + tx(word, x+w/2, 152, 46 if len(word) < 6 else 42, 'ink', 'paper', spacing=2)
        o += rect(x+24, 250, 120, 100, 'glass', 6) + P.put(icon, x+34, 255, 100)
        o += rect(x+164, 246, 56, 136, 'tan', 5) + circ(x+210, 318, 4, 'gold', .8)
    o += person(470, 505, 240, skin=3, hair='h_black', style='short', top='orange', bottom='navy', arms=('down', 'pointup'), expr='surprise')
    return o


def kafe():
    o = room('wall2', 'floor2', 390)
    o += rect(200, 28, 400, 250, 'boardfr', 10) + rect(214, 42, 372, 222, 'board', 5)
    for y, word, icon in ((150, 'КАКАО', P.cocoa), (246, 'КЕТА', P.salmon)):
        o += P.put(icon, 238, y-86, 84) + tx(word, 450, y-10, 54, 'chalk', 'board', spacing=3)
    o += line('M240,160 H560', 'chalk', .5, .5)
    # стойка и официант
    o += teacher_m(120, 470, 330, top='red', bottom='navy', arms=('down', 'hold'), expr='smile', skin=2, hair='h_chest', glasses=False)
    o += rect(10, 372, 270, 20, 'tan', 6) + rect(18, 392, 254, 130, 'brown', 6) + shade('M18,392 H272 v16 H18z', .15)
    o += P.put(P.cocoa, 190, 296, 78)
    # посетитель
    o += person(690, 510, 335, skin=4, hair='h_black', style='long', top='teal', bottom='navy', arms=('out', 'down'), expr='smile')
    return o


SCENES = [
    dict(id='a1-0-1-cover', fn=cover, title='Module cover: letters A E K M O T',
         desc='A teacher and a new student wave next to six colourful letter tiles.',
         scene=dict(place='обложка модуля A1-0', roles=['преподаватель', 'ученик-новичок'], props=['плитки с буквами А Е К М О Т'], mood='приветливо'),
         alt=dict(uz="Alifbo moduli muqovasi: oʻqituvchi va yangi oʻquvchi A, E, K, M, O, T harflari yonida qoʻl silkitadi.",
                  en="Cover of the alphabet module: a teacher and a new student wave beside the letters A, E, K, M, O, T.",
                  ru="Обложка модуля: преподаватель и новичок машут рукой рядом с плитками с буквами А Е К М О Т.")),
    dict(id='a1-0-1-klass', fn=klass, title='Classroom with the letters A E K M O T on the board',
         desc='A teacher points at a board with six big letters. Two students sit at a desk with notebooks.',
         scene=dict(place='класс', roles=['преподаватель', 'ученик-новичок', 'сокурсник'], props=['доска', 'буквы А Е К М О Т', 'парта', 'тетради', 'часы'], mood='спокойно, учимся'),
         alt=dict(uz="Sinf: oʻqituvchi doskadagi A, E, K, M, O, T harflarini koʻrsatadi, ikki oʻquvchi daftar bilan oʻtiribdi.",
                  en="A classroom: the teacher points at the letters A, E, K, M, O, T on the board; two students sit with notebooks.",
                  ru="Класс: преподаватель показывает на доске буквы А Е К М О Т, двое учеников сидят с тетрадями.")),
    dict(id='a1-0-1-bejdzhi', fn=badges, title='Name badges TOM and TOMA',
         desc='A man and a woman wear name badges. Two big cards above them show the same names.',
         scene=dict(place='класс (знакомство)', roles=['ученик-новичок', 'сокурсница'], props=['бейдж ТОМ', 'бейдж ТОМА'], mood='знакомство'),
         alt=dict(uz="Ikki odam koʻkragida ism yozilgan nishon: TOM va TOMA.",
                  en="Two people with name badges: TOM (a man) and TOMA (a woman).",
                  ru="Двое людей с бейджами: ТОМ (мужчина) и ТОМА (женщина).")),
    dict(id='a1-0-1-vyveski', fn=vyveski, title='Street signs: KATOK, KOMETA, ATOM',
         desc='Three shops on a street. Each sign has a word and a picture: skates, a comet, an atom. A man looks up and points.',
         scene=dict(place='улица с вывесками', roles=['ученик-новичок'], props=['вывеска КАТОК (коньки)', 'вывеска КОМЕТА (комета)', 'вывеска АТОМ (атом)'], mood='удивление, находка'),
         alt=dict(uz="Koʻcha: uch doʻkon vitrinasi — KATOK (konkilar), KOMETA (kometa), ATOM (atom). Yigit tepaga qaraydi.",
                  en="A street with three signs: KATOK (skates), KOMETA (a comet), ATOM (an atom). A man looks up and points.",
                  ru="Улица с тремя вывесками: КАТОК (коньки), КОМЕТА (комета), АТОМ (атом). Мужчина смотрит вверх и показывает.")),
    dict(id='a1-0-1-kafe', fn=kafe, title='Cafe menu: KAKAO and KETA',
         desc='A cafe with a menu board: a cup of cocoa and a salmon with their words. A waiter stands at the counter, a customer points at the menu.',
         scene=dict(place='кафе', roles=['официант', 'посетитель'], props=['меню КАКАО', 'меню КЕТА', 'стойка', 'чашка какао'], mood='спокойно'),
         alt=dict(uz="Kafe: menyuda KAKAO (bir piyola kakao) va KETA (baliq). Ofitsiant peshtaxta oldida, mijoz menyuni koʻrsatadi.",
                  en="A cafe: the menu shows KAKAO (a cup of cocoa) and KETA (a fish). A waiter stands at the counter, a customer points at the menu.",
                  ru="Кафе: в меню КАКАО (чашка) и КЕТА (рыба). Официант у стойки, посетитель показывает на меню.")),
]
