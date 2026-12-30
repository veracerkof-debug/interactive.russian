LESSON.vocab=LESSON.vocab||{};
// Словарь урока A2-7.2 «Чем? Ручкой, ножом» (модуль A2-7 «С кем? Чем?», ступень Л2): [русское слово (' — ударение), uz (латиница 1995), en, 0, ситуация]
// Ситуации: 0 — «Слова урока: чем?» (новые), 1 — «Повторите» (слова из прежних уроков).
// Новые (12): чем?, ручка (ручкой), карандаш (карандашом), ложка (ложкой), вилка (вилкой), нож (ножом), ключ (ключом), телефон (телефоном), автобус (автобусом), поезд (поездом), самолёт (самолётом), резать (режу, режет). Это формы «чем?» известных слов (ручка, нож, ложка, карандаш, ключ, телефон, автобус, поезд, самолёт — A1) и один новый глагол «резать».
// Повторите (8): писать, есть, рисовать, фотографировать, ехать, лететь, открывать, с чем? (чай с сахаром, кофе с молоком — A1-10).
// Граница знаний: слова A1-0 … A2-6.5 и слова этого урока. Единая формула модуля (дословно в теории): «С кем? Чем? — с подругой, с братом, ручкой, с друзьями: -ой / -ом / -ем / -ами / -ями.»
// Здесь только творительный падеж ед. ч. НЕПОДУШЕВЛЁННЫХ слов (инструмент, средство) без предлога. Хлеб ножом не режем (в узбекской семье хлеб ломают руками) — в заданиях торт, сыр, мясо, яблоко.
// Вложенных скобок нет (движок обрезает перевод по первой «)»). Знак ударения в русских примерах — апостроф после гласной (ST ставит его по словарю), при показе — U+0301.
const AV=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
const ST=LESSON._ST;
LESSON.vocab.sits=["Слова' уро'ка: чем?","Повтори'те"].map(AV);
LESSON.vocab.words=[
 ["чем?","nima bilan? (Чем ты пишешь? — Nima bilan yozasan?)","with what? (Чем ты пишешь? — What do you write with?)",0,0],
 ["ру'чка / ру'чкой","ruchka / ruchka bilan (Я пишу ручкой. — Men ruchka bilan yozaman.)","a pen / with a pen (Я пишу ручкой. — I write with a pen.)",0,0],
 ["карандаш / карандашо'м","qalam / qalam bilan (Алишер рисует карандашом. — Alisher qalam bilan rasm chizadi.)","a pencil / with a pencil (Алишер рисует карандашом. — Alisher draws with a pencil.)",0,0],
 ["ло'жка / ло'жкой","qoshiq / qoshiq bilan (Мы едим суп ложкой. — Biz shoʻrvani qoshiq bilan yeymiz.)","a spoon / with a spoon (Мы едим суп ложкой. — We eat soup with a spoon.)",0,0],
 ["ви'лка / ви'лкой","vilka / vilka bilan (Кейт ест салат вилкой. — Keyt salatni vilka bilan yeydi.)","a fork / with a fork (Кейт ест салат вилкой. — Kate eats salad with a fork.)",0,0],
 ["нож / ножо'м","pichoq / pichoq bilan (Нодира режет торт ножом. — Nodira tortni pichoq bilan kesadi.)","a knife / with a knife (Нодира режет торт ножом. — Nodira cuts the cake with a knife.)",0,0],
 ["ключ / ключо'м","kalit / kalit bilan (Я открываю дверь ключом. — Men eshikni kalit bilan ochaman.)","a key / with a key (Я открываю дверь ключом. — I open the door with a key.)",0,0],
 ["телефо'н / телефо'ном","telefon / telefon bilan (Алишер фотографирует телефоном. — Alisher telefon bilan suratga oladi.)","a phone / with a phone (Алишер фотографирует телефоном. — Alisher takes photos with his phone.)",0,0],
 ["авто'бус / авто'бусом","avtobus / avtobus bilan (Мы едем автобусом. — Biz avtobus bilan ketyapmiz.)","a bus / by bus (Мы едем автобусом. — We go by bus.)",0,0],
 ["по'езд / по'ездом","poyezd / poyezd bilan (Ахмад едет в Самарканд поездом. — Ahmad poyezd bilan Samarqandga ketyapti.)","a train / by train (Ахмад едет в Самарканд поездом. — Ahmad goes to Samarkand by train.)",0,0],
 ["самолёт / самолётом","samolyot / samolyot bilan (Кейт хочет лететь в Лондон самолётом. — Keyt Londonga samolyot bilan uchmoqchi.)","a plane / by plane (Кейт хочет лететь в Лондон самолётом. — Kate wants to fly to London by plane.)",0,0],
 ["ре'зать: ре'жу, ре'жет","kesmoq: kesaman, kesadi (Мама режет сыр ножом. — Onam pishloqni pichoq bilan kesadi.)","to cut: I cut, she cuts (Мама режет сыр ножом. — Mother cuts cheese with a knife.)",0,0],
 ["писа'ть: пишу', пи'шет","yozmoq: yozaman, yozadi (Я пишу ручкой. — Men ruchka bilan yozaman.)","to write: I write, he writes (Я пишу ручкой. — I write with a pen.)",0,1],
 ["есть: ем, ест","yemoq: yeyman, yeydi (Кейт ест салат вилкой. — Keyt salatni vilka bilan yeydi.)","to eat: I eat, she eats (Кейт ест салат вилкой. — Kate eats salad with a fork.)",0,1],
 ["рисова'ть: рису'ю, рису'ет","rasm chizmoq: chizaman, chizadi (Анна рисует карандашом. — Anna qalam bilan rasm chizadi.)","to draw: I draw, she draws (Анна рисует карандашом. — Anna draws with a pencil.)",0,1],
 ["фотографи'ровать: фотографи'рую, фотографи'рует","suratga olmoq: suratga olaman, oladi (Ахмад фотографирует город телефоном. — Ahmad shaharni telefon bilan suratga oladi.)","to take photos: I take, he takes (Ахмад фотографирует город телефоном. — Ahmad photographs the city with his phone.)",0,1],
 ["е'хать: е'ду, е'дем, е'дет","bormoq (transportda): ketaman, ketamiz, ketadi (Мы едем в город автобусом. — Biz avtobus bilan shaharga ketyapmiz.)","to go by vehicle: I go, we go, he goes (Мы едем в город автобусом. — We go to the city by bus.)",0,1],
 ["лете'ть","uchmoq (Я хочу лететь самолётом. — Men samolyot bilan uchmoqchiman.)","to fly (Я хочу лететь самолётом. — I want to fly by plane.)",0,1],
 ["открыва'ть: открыва'ю, открыва'ет","ochmoq: ochaman, ochadi (Я открываю дверь ключом. — Men eshikni kalit bilan ochaman.)","to open: I open, she opens (Я открываю дверь ключом. — I open the door with a key.)",0,1],
 ["с чем?","nima bilan (birga)? (Чай с сахаром. — Shakarli choy.)","together with what? (Чай с сахаром. — Tea with sugar.)",0,1]
].map(w=>[w[0],AV(ST(w[1])),AV(ST(w[2])),w[3],w[4]]);
// основные слова (показываются первыми)
LESSON.vocab.core=["чем?","ру'чка / ру'чкой","карандаш / карандашо'м","ло'жка / ло'жкой","ви'лка / ви'лкой","нож / ножо'м","ре'зать: ре'жу, ре'жет"];
