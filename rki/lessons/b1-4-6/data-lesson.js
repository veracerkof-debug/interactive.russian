// Данные урока B1-4.6 «Нести, везти, вести с приставками» (модуль B1-4 «Приставочные глаголы движения»): диалоги, ситуации, текст «Праздник у бабушки», образцы. Упражнения — ex-a.js, ex-b.js, ex-c.js.
// Русский текст — со знаками ударения (апостроф после гласной; показывается через ac()). Узбекский — латиница 1995 (ʻ как в oʻ, gʻ; тутук ʼ); -mi слитно.
// Граница знаний: слова A1-0 … B1-3.6 и слова этого урока; пары НСВ — СВ даны готовыми (приносить — принести …), правила образования не объясняются.
// Опоры выбора: корень — способ и объект (в руках — нёс; на машине, на такси — вёз; за руку, пешком (человек) — вёл); приставка — направление (при- — к нам, ко мне, сюда; от- — от нас, в место; у- — прочь, насовсем: только в теории, таблице и текстах, в выбор не берётся; за- — по дороге, в этом уроке только нести). «С собой» — не сигнал приставки.
// Единая формула модуля (дословно в теории): «Приста́вка ме́няет путь: прихо́дишь — ухо́дишь, вхо́дишь — выхо́дишь. Пришёл, ушёл, вошёл, вы́шел.»
// Герои (канон docs/rki-geroi): Нодира 21 и Ахмад 22 (Самарканд; студенты — друзья; учатся в разных вузах), Алишер 12 (школьник, брат Нодиры), Рустам 48 (отец, учитель математики), Кейт 24 (Ташкент, учительница английского), Реза 34 (Ташкент, переводчик), Мария 23 и Арам 47 (Ташкент), Сергей 46 и Саша 5, Лариса 38 и Данил 6 (Ташкент). Безымянные: курьер, гид, сосед, водитель.
{const AL=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.dlg=[
 {
  "t": "Диало'г 1. Пра'здник у ба'бушки",
  "l": [
   [
    "Мари'я: ",
    "Приве'т, Кейт! За'втра у ба'бушки пра'здник. Ты бу'дешь?",
    "Salom, Keyt! Ertaga buvimnikida bayram. Sen boʻlasanmi?",
    "Hi, Kate! Tomorrow there is a party at Grandma's. Will you be there?"
   ],
   [
    "Кейт: ",
    "Приве'т! Да, я бу'ду. Что мне принести'?",
    "Salom! Ha, boʻlaman. Nima olib kelay?",
    "Hi! Yes, I will. What should I bring?"
   ],
   [
    "Мари'я: ",
    "Принеси' цветы'. А я принесу' пиро'г. И приведи' подру'гу!",
    "Gul olib kel. Men esa pirog olib kelaman. Doʻstingni ham boshlab kel!",
    "Bring flowers. And I will bring a pie. And bring a friend along!"
   ],
   [
    "Кейт: ",
    "Хорошо'! Я принесу' цветы' и приведу' подру'гу.",
    "Xoʻp! Men gul olib kelaman va doʻstimni boshlab kelaman.",
    "OK! I will bring the flowers and bring my friend along."
   ],
   [
    "Мари'я: ",
    "Спаси'бо! Вече'ром я отведу' ба'бушку домо'й. До за'втра!",
    "Rahmat! Kechqurun buvimni uyga boshlab boraman. Ertagacha!",
    "Thanks! In the evening I will take Grandma home. See you tomorrow!"
   ]
  ]
 },
 {
  "t": "Диало'г 2. Зака'з",
  "l": [
   [
    "Курье'р: ",
    "До'брый день! Вы Мари'я? Я курье'р. Я привёз ваш зака'з.",
    "Xayrli kun! Siz Mariyamisiz? Men kuryerman. Buyurtmangizni olib keldim.",
    "Good afternoon! Are you Maria? I am the courier. I have brought your order."
   ],
   [
    "Мари'я: ",
    "До'брый день! Да, э'то я. Спаси'бо!",
    "Xayrli kun! Ha, bu men. Rahmat!",
    "Good afternoon! Yes, that is me. Thank you!"
   ],
   [
    "Курье'р: ",
    "Куда' принести' паке'ты — на ку'хню и'ли в ко'мнату?",
    "Paketlarni qayerga olib kiray — oshxonagami yoki xonagami?",
    "Where should I take the bags — to the kitchen or to the room?"
   ],
   [
    "Мари'я: ",
    "На ку'хню, пожа'луйста. А су'мку я отнесу' в ко'мнату сама'.",
    "Oshxonaga, marhamat. Sumkani esa xonaga oʻzim olib boraman.",
    "To the kitchen, please. And I will take the handbag to the room myself."
   ],
   [
    "Курье'р: ",
    "Хорошо'. Вот ваш зака'з. До свида'ния!",
    "Xoʻp. Mana buyurtmangiz. Xayr!",
    "All right. Here is your order. Goodbye!"
   ],
   [
    "Мари'я: ",
    "Спаси'бо! Вы привезли' зака'з о'чень бы'стро.",
    "Rahmat! Buyurtmani juda tez olib keldingiz.",
    "Thank you! You brought the order very quickly."
   ]
  ]
 },
 {
  "t": "Диало'г 3. Ве'чером до'ма",
  "l": [
   [
    "Ноди'ра: ",
    "Алише'р, где ты был? Я ждала' тебя' весь день.",
    "Alisher, qayerda eding? Seni kun boʻyi kutdim.",
    "Alisher, where were you? I waited for you all day."
   ],
   [
    "Алише'р: ",
    "Я был у де'душки. Па'па отвёз меня' к нему' на маши'не.",
    "Bobomnikida edim. Dadam meni mashinada uning oldiga olib bordi.",
    "I was at Grandpa's. Dad drove me to him in the car."
   ],
   [
    "Ноди'ра: ",
    "А что ты ему' отнёс?",
    "Unga nima olib bording?",
    "And what did you take him?"
   ],
   [
    "Алише'р: ",
    "Я отнёс ему' лека'рство.",
    "Unga dori olib bordim.",
    "I took him his medicine."
   ],
   [
    "Ноди'ра: ",
    "Молоде'ц! А домо'й тебя' кто привёз?",
    "Barakalla! Uyga seni kim olib keldi?",
    "Well done! And who brought you home?"
   ],
   [
    "Алише'р: ",
    "Па'па привёз меня' на маши'не. Я о'чень хочу' пить!",
    "Dadam meni mashinada olib keldi. Juda chanqadim!",
    "Dad brought me in the car. I am very thirsty!"
   ]
  ]
 }
];
LESSON.dlg.forEach(d=>d.l.forEach(r=>{r[0]=AL(r[0])}));
}
LESSON.sit=[
 {
  "t": "Принести', отнести', унести': в рука'х",
  "l": [
   [
    "Ахма'д принёс цветы'. Кейт принесла' нам кни'ги.",
    "Ahmad gul olib keldi. Keyt bizga kitob olib keldi.",
    "Ahmad brought flowers. Kate brought us books."
   ],
   [
    "Алише'р отнёс письмо' на по'чту. Кейт унесла' чемода'н из ко'мнаты.",
    "Alisher xatni pochtaga olib bordi. Keyt chamadonni xonadan olib chiqib ketdi.",
    "Alisher took the letter to the post office. Kate took the suitcase out of the room."
   ]
  ]
 },
 {
  "t": "Привезти', отвезти', увезти': на маши'не",
  "l": [
   [
    "Курье'р привёз нам зака'з. Руста'м отвёз Алише'ра в шко'лу на маши'не.",
    "Kuryer bizga buyurtma olib keldi. Rustam Alisherni maktabga mashinada olib bordi.",
    "The courier brought us an order. Rustam drove Alisher to school in the car."
   ],
   [
    "Ре'за отвёз госте'й на вокза'л на такси'. Ахма'д увёз бага'ж со двора' на такси'.",
    "Reza mehmonlarni vokzalga taksida olib bordi. Ahmad yukni hovlidan taksida olib ketdi.",
    "Reza took the guests to the station by taxi. Ahmad took the luggage away from the yard by taxi."
   ]
  ]
 },
 {
  "t": "Привести', отвести', увести': за ру'ку, пешко'м",
  "l": [
   [
    "Ноди'ра привела' Алише'ра к ба'бушке. Серге'й отвёл Са'шу к врачу' за ру'ку.",
    "Nodira Alisherni buvisinikiga boshlab keldi. Sergey Sashani shifokorga qoʻlidan ushlab olib bordi.",
    "Nodira brought Alisher to Grandma. Sergei led Sasha to the doctor by the hand."
   ],
   [
    "Лари'са отвела' Дани'ла домо'й. Гид отвёл тури'стов в музе'й.",
    "Larisa Danilni uyga yetaklab bordi. Gid turistlarni muzeyga boshlab bordi.",
    "Larisa took Danil home by the hand. The guide took the tourists to the museum."
   ]
  ]
 }
];
LESSON.text={
 "t": "Чита'ем: «Пра'здник у ба'бушки»",
 "s": [
  "В суббо'ту у ба'бушки был пра'здник.",
  "У'тром Ноди'ра отвела' Алише'ра к ба'бушке.",
  "Ахма'д принёс краси'вые цветы' и привёл дру'га.",
  "Друг принёс торт.",
  "Курье'р привёз зака'з — я'блоки и хлеб.",
  "Ноди'ра отнесла' паке'ты на ку'хню.",
  "Сосе'д занёс ба'бушке письмо' по доро'ге.",
  "Все бы'ли ра'ды.",
  "Ве'чером Ахма'д увёз дру'га на такси'.",
  "Ноди'ра отвела' Алише'ра домо'й.",
  "Ба'бушка сказа'ла: «Спаси'бо! Приходи'те ещё!»"
 ],
 "u": [
  "Shanba kuni buvimnikida bayram boʻldi.",
  "Ertalab Nodira Alisherni buvisinikiga boshlab bordi.",
  "Ahmad chiroyli gullar olib keldi va doʻstini boshlab keldi.",
  "Doʻsti tort olib keldi.",
  "Kuryer buyurtma — olma va non olib keldi.",
  "Nodira paketlarni oshxonaga olib bordi.",
  "Qoʻshni yoʻlida buvisiga xat olib kirdi.",
  "Hamma xursand edi.",
  "Kechqurun Ahmad doʻstini taksida olib ketdi.",
  "Nodira Alisherni uyga boshlab bordi.",
  "Buvi dedi: «Rahmat! Yana keling!»"
 ],
 "e": [
  "On Saturday there was a party at Grandma's.",
  "In the morning Nodira took Alisher to Grandma's.",
  "Ahmad brought beautiful flowers and brought his friend along.",
  "The friend brought a cake.",
  "The courier brought an order: apples and bread.",
  "Nodira took the bags to the kitchen.",
  "A neighbour dropped a letter off at Grandma's on his way.",
  "Everyone was glad.",
  "In the evening Ahmad took his friend away by taxi.",
  "Nodira took Alisher home.",
  "Grandma said: «Thank you! Come again!»"
 ]
};
LESSON.models=[
 {
  "ru": "Ахма'д принёс цветы'. Курье'р привёз зака'з на маши'не. Ноди'ра привела' Алише'ра к ба'бушке.",
  "uz": "Ahmad gul olib keldi. Kuryer buyurtmani mashinada olib keldi. Nodira Alisherni buvisinikiga boshlab keldi.",
  "en": "Ahmad brought flowers. The courier brought the order in a car. Nodira brought Alisher to Grandma."
 },
 {
  "ru": "— Куда' вы отвезли' госте'й? — На вокза'л. — Отку'да вы привезли' зака'з? — Из магази'на. — Кого' ты привёл? — Дру'га.",
  "uz": "— Mehmonlarni qayerga olib bordingiz? — Vokzalga. — Buyurtmani qayerdan olib keldingiz? — Doʻkondan. — Kimni boshlab kelding? — Doʻstimni.",
  "en": "— Where did you take the guests? — To the station. — Where did you bring the order from? — From the shop. — Whom did you bring along? — A friend."
 }
];
