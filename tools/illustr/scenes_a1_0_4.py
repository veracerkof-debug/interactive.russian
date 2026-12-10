"""Урок A1-0.4: + Ж З Ф Ц Ч Ш Щ (накопительно 25 букв)."""
from scenes_common import *

LET = 'ЖЗФЦЧШЩ'


def cover_():
    return cover(LET, 84, 14)


def klass():
    o = room('wall', 'floor', 350)
    o += P.put(P.frame, 60, 40, 120) + P.put(P.window, 560, 30, 140)
    o += blackboard(210, 26, 330, 180, None) + tx('Ж ж  З з  Ф ф', 375, 130, 38, 'chalk', 'board', spacing=2)
    o += teacher_f(60, 505, 335, arms=('down', 'point'), expr='smile')
    for x0, names in ((200, ('ЗИНА', 'ФОМА')), (430, ('ЖАННА',))):
        w = 210
        o += rect(x0, 395, w, 22, 'tan', 7) + rect(x0 + 10, 417, w - 20, 12, 'brown2', 3) + rect(x0 + 10, 429, 12, 80, 'brown', 3) + rect(x0 + w - 22, 429, 12, 80, 'brown', 3)
        for k, nm in enumerate(names):
            cx = x0 + 56 + k * 104
            o += rect(cx - 50, 354, 100, 38, 'paper', 5) + tx(nm, cx, 381, fit(nm, 92, 26), 'ink', 'paper', spacing=1)
    o += P.put(P.pen, 560, 360, 60)
    o += person(730, 510, 335, skin=3, hair='h_black', style='short', top='orange', bottom='navy', arms=('wave', 'down'), expr='smile')
    return o


def ulica():
    o = street_bg()
    o += circ(720, 60, 38, 'yellow', .9) + ''.join(line(f'M{720+52*c:.0f},{60+52*s:.0f} L{720+66*c:.0f},{60+66*s:.0f}', 'gold', 1) for c, s in ((1, 0), (0, 1), (-1, 0), (.7, .7), (-.7, .7), (.7, -.7), (-.7, -.7), (0, -1)))
    o += shop(14, 'ШКОЛА', P.building, 'wall2') + shop(280, 'ЗООПАРК', P.bird, 'wall3') + shop(546, 'ФОТО', Q.camera, 'brick')
    o += P.put(Q.leaf, 34, 446, 120) + P.put(Q.beetle, 62, 420, 50)
    o += person(430, 505, 240, age='child', skin=3, hair='h_black', style='short', top='yellow', bottom='navy', arms=('down', 'point'), expr='open')
    return o


def kafe():
    o = room('wall2', 'floor2', 390)
    o += line('M675,70 v16', 'inkbg', 1) + P.put(Q.hat, 640, 80, 70)
    o += menu_board([('БОРЩ', Q.borsch), ('ОГУРЕЦ', Q.cucumber), ('ФРУКТ', Q.fruit)], 190, 24, 420, 290, 46)
    o += rect(250, 440, 220, 18, 'tan', 6) + rect(262, 458, 14, 62, 'brown', 3) + rect(444, 458, 14, 62, 'brown', 3)
    o += P.put(Q.borsch, 270, 372, 84) + P.put(P.cup_tea, 370, 378, 76)
    o += teacher_m(90, 470, 330, top='red', bottom='navy', arms=('down', 'point'), expr='smile', skin=2, hair='h_chest')
    o += person(715, 510, 335, skin=4, hair='h_black', style='long', top='teal', bottom='navy', arms=('out', 'down'), expr='smile')
    return o


SCENES = [
    S('a1-0-4-cover', cover_, 'Lesson cover: letters ZH Z F TS CH SH SHCH', 'A teacher and a new student wave next to seven letter tiles.',
      'обложка урока', ['преподаватель', 'ученик-новичок'], ['плитки Ж З Ф Ц Ч Ш Щ'], 'приветливо',
      "Dars muqovasi: oʻqituvchi va yangi oʻquvchi Ж, З, Ф, Ц, Ч, Ш, Щ harflari yonida qoʻl silkitadi.",
      "Lesson cover: a teacher and a new student wave beside the letters Ж, З, Ф, Ц, Ч, Ш, Щ.",
      "Обложка урока: преподаватель и новичок машут рядом с плитками Ж З Ф Ц Ч Ш Щ."),
    S('a1-0-4-klass', klass, 'Class: name cards ZINA, FOMA, ZHANNA', 'A teacher and a new student in a classroom; three name cards on the desks, a photo on the wall.',
      'класс', ['преподаватель', 'ученик-новичок'], ['бейджи ЗИНА ФОМА ЖАННА на партах', 'ручка', 'фото на стене'], 'спокойно, дружелюбно',
      "Sinf: oʻqituvchi va yangi oʻquvchi; partalarda ЗИНА, ФОМА, ЖАННА nishonlari, devorda surat.",
      "A classroom: a teacher and a new student; name cards ЗИНА, ФОМА, ЖАННА on the desks, a photo on the wall.",
      "Класс: преподаватель и новичок; на партах бейджи ЗИНА, ФОМА, ЖАННА, на стене фото."),
    S('a1-0-4-ulica', ulica, 'Street signs: SHKOLA, ZOOPARK, FOTO', 'A sunny street with a school, a zoo and a photo shop. A boy in a raincoat; a beetle on a leaf.',
      'улица, солнечно', ['мальчик в плаще'], ['вывеска ШКОЛА', 'вывеска ЗООПАРК', 'вывеска ФОТО', 'жук на листе'], 'весело',
      "Quyoshli koʻcha: peshlavhalar ШКОЛА, ЗООПАРК, ФОТО. Yomgʻirpoʻsh kiygan bola; bargda qoʻngʻiz.",
      "A sunny street with signs ШКОЛА (school), ЗООПАРК (zoo), ФОТО (photo shop). A boy in a raincoat; a beetle on a leaf.",
      "Солнечная улица с вывесками ШКОЛА, ЗООПАРК, ФОТО; мальчик в плаще, жук на листе."),
    S('a1-0-4-kafe', kafe, 'Cafe menu: BORSHCH, OGUREC, FRUKT', 'A cafe menu with borscht, a cucumber and fruit. A table with a plate and a cup, a hat on a hook, a waiter and a customer.',
      'кафе', ['официант', 'посетительница'], ['меню БОРЩ ОГУРЕЦ ФРУКТ', 'тарелка борща', 'чашка', 'шапка на крючке'], 'уютно',
      "Kafe: menyuda БОРЩ, ОГУРЕЦ, ФРУКТ. Stolda likopcha va piyola, ilgakda shapka; ofitsiant va mijoz.",
      "A cafe: the menu shows БОРЩ (borscht), ОГУРЕЦ (cucumber), ФРУКТ (fruit). A plate and a cup on the table, a hat on a hook, a waiter and a customer.",
      "Кафе: в меню БОРЩ, ОГУРЕЦ, ФРУКТ. На столе тарелка и чашка, на крючке шапка, официант и посетительница."),
]
