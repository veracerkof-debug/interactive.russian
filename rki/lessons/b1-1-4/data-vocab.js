// Словарь урока B1-1.4 «Числительные в падежах» (модуль B1-1 «Падежи: система», ступень Л2): [русское слово (знак ударения — апостроф после гласной), uz (латиница 1995), en, 0, ситуация]
// Ситуации: 0 — «Слова урока: числа в падежах» (новые), 1 — «Повторите» (слова A1–A2-13.3).
// Новые (11): формы числительных (двух/трёх/четырёх; двум/трём/четырём; двумя/тремя/четырьмя; пяти…десяти; пятью/десятью; двадцати/тридцати/пятидесяти; ста/двухсот/пятисот), зал, участник, страница, стоимость. «Клиент» — известное слово (A1-5-3): «повторите».
// Вложенных скобок нет (движок обрезает перевод по первой «)»). Знак ударения в русских примерах — апостроф после гласной, при показе — U+0301.
LESSON.vocab=LESSON.vocab||{};
const AV=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.vocab.sits=["Слова' уро'ка: чи'сла в падежа'х","Повтори'те"].map(AV);
LESSON.vocab.words=[
 ["двух, трёх, четырёх","ikki, uch, toʻrt, qaratqich kelishigi (о'коло двух часо'в — taxminan ikki soat)","two, three, four, genitive (о'коло двух часо'в — about two hours)",0,0],
 ["двум, трём, четырём","ikki, uch, toʻrt, joʻnalish kelishigi (к двум часа'м — soat ikkiga)","two, three, four, dative (к двум часа'м — by two o'clock)",0,0],
 ["двумя', тремя', четырьмя'","ikki, uch, toʻrt, vosita kelishigi (с двумя' друзья'ми — ikki doʻst bilan)","two, three, four, instrumental (с двумя' друзья'ми — with two friends)",0,0],
 ["пяти', шести', семи', восьми', девяти', десяти'","besh, olti, yetti, sakkiz, toʻqqiz, oʻn (с девяти' до пяти' — soat toʻqqizdan beshgacha)","five, six, seven, eight, nine, ten (с девяти' до пяти' — from nine to five)",0,0],
 ["пятью', десятью'","besh, oʻn, vosita kelishigi (с пятью' друзья'ми — besh doʻst bilan)","five, ten, instrumental (с пятью' друзья'ми — with five friends)",0,0],
 ["двадцати', тридцати', пятидесяти'","yigirma, oʻttiz, ellik (о'коло двадцати' челове'к — taxminan yigirma kishi)","twenty, thirty, fifty (о'коло двадцати' челове'к — about twenty people)",0,0],
 ["ста, двухсо'т, пятисо'т","yuz, ikki yuz, besh yuz (до ста рубле'й — yuz rublgacha)","a hundred, two hundred, five hundred (до ста рубле'й — up to a hundred roubles)",0,0],
 ["зал","zal (В за'ле три'дцать мест. — Zalda oʻttizta oʻrin bor)","hall (В за'ле три'дцать мест. — The hall has thirty seats)",0,0],
 ["уча'стник","ishtirokchi (1 уча'стник, 2 уча'стника, 5 уча'стников)","participant (1 уча'стник, 2 уча'стника, 5 уча'стников)",0,0],
 ["страни'ца","sahifa (1 страни'ца, 2 страни'цы, 5 страни'ц)","page (1 страни'ца, 2 страни'цы, 5 страни'ц)",0,0],
 ["сто'имость","narx, qiymat (Сто'имость перево'да — пять ты'сяч рубле'й. — Tarjima narxi — besh ming rubl)","cost (Сто'имость перево'да — пять ты'сяч рубле'й. — The cost of the translation is five thousand roubles)",0,0],
 ["клие'нт","mijoz (клие'нты, клие'нтам, с клие'нтами, о клие'нтах)","client (клие'нты, клие'нтам, с клие'нтами, о клие'нтах)",0,1],
 ["склоня'ться / склоня'ется, склоня'ются","kelishiklar boʻyicha oʻzgarmoq (Сло'во склоня'ется. — Soʻz kelishiklar boʻyicha oʻzgaradi)","to be declined, to change by case (Сло'во склоня'ется. — The word is declined)",0,1],
 ["два, две; три, четы'ре; пять, де'сять","ikki; uch; toʻrt; besh; oʻn (Два дня, пять дней. — Ikki kun, besh kun)","two; three; four; five; ten (Два дня, пять дней. — Two days, five days)",0,1],
 ["два'дцать, три'дцать, пятьдеся'т, сто","yigirma, oʻttiz, ellik, yuz (Сто рубле'й. — Yuz rubl)","twenty, thirty, fifty, a hundred (Сто рубле'й. — A hundred roubles)",0,1],
 ["две'сти, пятьсо'т, ты'сяча","ikki yuz, besh yuz, ming (Две ты'сячи рубле'й. — Ikki ming rubl)","two hundred, five hundred, a thousand (Две ты'сячи рубле'й. — Two thousand roubles)",0,1],
 ["о'коло, до, из, для, к, с, о","taxminan, gacha, dan, uchun, ga, bilan, haqida (о'коло ста рубле'й — taxminan yuz rubl)","about, up to, from, for, to, with, about (о'коло ста рубле'й — about a hundred roubles)",0,1],
 ["студе'нт, друг, подру'га, колле'га","talaba, doʻst, doʻst qiz, hamkasb (с тремя' друзья'ми — uch doʻst bilan)","student, friend, friend, colleague (с тремя' друзья'ми — with three friends)",0,1],
 ["час, биле'т, рубль, ме'сто, челове'к","soat, bilet, rubl, oʻrin, kishi (о'коло ста челове'к — taxminan yuz kishi)","hour, ticket, rouble, seat, person (о'коло ста челове'к — about a hundred people)",0,1],
 ["ле'кция, перево'д, гру'ппа, ко'мната","maʼruza, tarjima, guruh, xona (В гру'ппе три'дцать челове'к. — Guruhda oʻttiz kishi bor)","lecture, translation, group, room (В гру'ппе три'дцать челове'к. — There are thirty people in the group)",0,1]
].map(w=>[w[0],AV(w[1]),AV(w[2]),w[3],w[4]]);
// основные слова (показываются первыми)
LESSON.vocab.core=["зал","уча'стник","страни'ца","сто'имость","двадцати', тридцати', пятидесяти'"];
