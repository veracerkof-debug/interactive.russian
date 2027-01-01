// Данные урока B1-4.4 «Приставки пере-, про-, об-, с-» (модуль B1-4 «Приставочные глаголы движения»): диалоги, ситуации, текст «Дорога Кейт», образцы. Упражнения — ex-a.js, ex-b.js, ex-c.js.
// Русский текст — без знаков ударения (кроме подписей реплик): знак подставляется при показе (LESSON.stress в meta-l0.js). Узбекский — латиница 1995 (ʻ как в oʻ, gʻ; тутук ʼ); -mi слитно.
// Граница знаний: слова A1-0 … B1-3.6 и слова этого урока; пары НСВ — СВ только готовые (переходить — перейти, проходить — пройти, обходить — обойти, сходить — сойти, переезжать — переехать, проезжать — проехать, объезжать — объехать; сходить и съездить — только СВ «туда и обратно»). Правила образования пар не объясняются.
// Предлоги: пере- — через + В.п.; про- — мимо + Р.п., по + Д.п.; об- — вокруг + Р.п.; с- — с + Р.п. (сойти с автобуса); сходить / съездить — в, на + В.п.
// Единая формула модуля (дословно в теории): «Приста́вка меня́ет путь: прихо́дишь — ухо́дишь, вхо́дишь — выхо́дишь. Пришёл, ушёл, вошёл, вы́шел.»
// Герои (канон docs/rki-geroi): Нодира 21 и Ахмад 22 (Самарканд; студенты — друзья; учатся в разных вузах), Алишер 12 (Самарканд; школьник, брат Нодиры), Кейт 24 (Ташкент, учительница английского), Реза 34 (Тегеран → Ташкент, переводчик). Безымянный: прохожий (на «вы»).
{const AL=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.dlg=[
 {
  "t": "Диалог 1. По телефону",
  "l": [
   ["Ахма'д: ","Привет, Нодира! Где ты сейчас?","Salom, Nodira! Hozir qayerdasan?","Hi, Nodira! Where are you now?"],
   ["Ноди'ра: ","Привет! Я иду домой. Сейчас я перехожу через мост. А ты?","Salom! Uyga ketyapman. Hozir koʻprikdan oʻtyapman. Sen-chi?","Hi! I am going home. Now I am crossing the bridge. And you?"],
   ["Ахма'д: ","Я ехал на автобусе и сошёл с автобуса у парка. Теперь я иду пешком.","Men avtobusda ketdim va park yonida avtobusdan tushdim. Endi piyoda ketyapman.","I was on the bus and got off the bus by the park. Now I am walking."],
   ["Ноди'ра: ","Ты идёшь по улице?","Koʻcha boʻylab ketyapsanmi?","Are you walking along the street?"],
   ["Ахма'д: ","Нет, по парку. Я уже прошёл мимо школы. Сейчас я обхожу вокруг озера.","Yoʻq, park boʻylab. Maktabning yonidan oʻtib boʻldim. Hozir koʻlni aylanib oʻtyapman.","No, through the park. I have already walked past the school. Now I am walking around the lake."],
   ["Ноди'ра: ","Хорошо! Завтра я схожу в магазин, а в субботу съезжу в Бухару. Поедешь со мной?","Yaxshi! Ertaga doʻkonga borib kelaman, shanba kuni esa Buxoroga borib kelaman. Men bilan boramisan?","Good! Tomorrow I will go to the shop and back, and on Saturday I will go to Bukhara and back. Will you come with me?"],
   ["Ахма'д: ","Да, поеду!","Ha, boraman!","Yes, I will come!"]
  ]
 },
 {
  "t": "Диалог 2. На улице",
  "l": [
   ["Кейт: ","Извините, пожалуйста, как пройти к площади?","Kechirasiz, iltimos, maydonga qanday borsam boʻladi?","Excuse me, please, how do I get to the square?"],
   ["Прохо'жий: ","Сначала вам нужно перейти через дорогу. Там есть светофор и переход.","Avval sizga yoʻldan oʻtish kerak. U yerda svetofor va oʻtish joyi bor.","First you need to cross the road. There are traffic lights and a crossing there."],
   ["Кейт: ","Спасибо. А потом?","Rahmat. Keyin-chi?","Thank you. And then?"],
   ["Прохо'жий: ","Потом нужно пройти мимо аптеки и обойти вокруг озера. Площадь — направо.","Keyin dorixonaning yonidan oʻtib, koʻlni aylanib oʻtish kerak. Maydon — oʻng tomonda.","Then you need to walk past the pharmacy and around the lake. The square is on the right."],
   ["Кейт: ","Это далеко?","Bu uzoqmi?","Is it far?"],
   ["Прохо'жий: ","Нет, пешком десять минут.","Yoʻq, piyoda oʻn daqiqa.","No, it is ten minutes on foot."],
   ["Кейт: ","Большое спасибо!","Katta rahmat!","Thank you very much!"],
   ["Прохо'жий: ","Пожалуйста.","Arzimaydi.","You are welcome."]
  ]
 },
 {
  "t": "Диалог 3. Дома",
  "l": [
   ["Ноди'ра: ","Алишер, где ты был?","Alisher, qayerda eding?","Alisher, where were you?"],
   ["Алише'р: ","Я сходил в магазин. Я уже дома.","Doʻkonga borib keldim. Men allaqachon uydaman.","I went to the shop and back. I am already home."],
   ["Ноди'ра: ","Ты один перешёл через дорогу?","Yoʻldan yolgʻiz oʻtdingmi?","Did you cross the road alone?"],
   ["Алише'р: ","Да. Там светофор и переход. Я всегда перехожу там.","Ha. U yerda svetofor va oʻtish joyi bor. Men doim u yerdan oʻtaman.","Yes. There are traffic lights and a crossing there. I always cross there."],
   ["Ноди'ра: ","Молодец! Что ты купил?","Barakalla! Nima sotib olding?","Well done! What did you buy?"],
   ["Алише'р: ","Хлеб и воду. Я шёл по тротуару и прошёл мимо школы.","Non va suv. Trotuar boʻylab ketdim va maktabning yonidan oʻtdim.","Bread and water. I walked along the pavement and went past the school."]
  ]
 }
];
LESSON.dlg.forEach(d=>d.l.forEach(r=>{r[0]=AL(r[0])}));
}
LESSON.sit=[
 {
  "t": "Пере-: через дорогу, через мост",
  "l": [
   ["Нодира перешла через дорогу. Ахмад перешёл через мост.","Nodira yoʻldan oʻtdi. Ahmad koʻprikdan oʻtdi.","Nodira crossed the road. Ahmad crossed the bridge."],
   ["Кейт перешла через дорогу у светофора. Автобус переехал через мост.","Keyt svetofor yonida yoʻldan oʻtdi. Avtobus koʻprikdan oʻtdi.","Kate crossed the road by the traffic lights. The bus crossed the bridge."]
  ]
 },
 {
  "t": "Про-: мимо школы, по парку",
  "l": [
   ["Нодира прошла мимо школы. Ахмад прошёл по парку.","Nodira maktabning yonidan oʻtdi. Ahmad park boʻylab oʻtdi.","Nodira walked past the school. Ahmad walked through the park."],
   ["Автобус проехал мимо вокзала. Реза проехал мимо остановки.","Avtobus vokzalning yonidan oʻtib ketdi. Reza bekatning yonidan oʻtib ketdi.","The bus drove past the station. Reza rode past his stop."]
  ]
 },
 {
  "t": "Об- и с-: вокруг озера, с автобуса; сходить, съездить",
  "l": [
   ["Друзья обошли вокруг озера. Водитель объехал вокруг площади.","Doʻstlar koʻlni aylanib oʻtdi. Haydovchi maydonni aylanib oʻtdi.","The friends walked around the lake. The driver drove around the square."],
   ["Реза сошёл с автобуса. Алишер сходил в магазин. Нодира съездила в Бухару.","Reza avtobusdan tushdi. Alisher doʻkonga borib keldi. Nodira Buxoroga borib keldi.","Reza got off the bus. Alisher went to the shop and back. Nodira went to Bukhara and back."]
  ]
 }
];
LESSON.text={
 "t": "Читаем: «Дорога Кейт»",
 "s": [
  "Кейт — учительница. Она работает в Ташкенте.",
  "Каждый день она ходит на работу пешком.",
  "Сначала она переходит через дорогу: там есть светофор.",
  "Потом она проходит мимо аптеки и идёт по парку.",
  "В парке есть озеро и фонтан.",
  "Кейт обходит вокруг озера.",
  "Потом она переходит через мост и приходит в школу.",
  "Вчера после работы она поехала домой на автобусе.",
  "Она сошла с автобуса около парка.",
  "Потом она сходила в магазин и купила воду.",
  "Дома она сказала: «Какой хороший день!»"
 ],
 "u": [
  "Keyt — oʻqituvchi. U Toshkentda ishlaydi.",
  "Har kuni u ishga piyoda qatnaydi.",
  "Avval u yoʻldan oʻtadi: u yerda svetofor bor.",
  "Keyin u dorixonaning yonidan oʻtadi va park boʻylab ketadi.",
  "Parkda koʻl va favvora bor.",
  "Keyt koʻlni aylanib oʻtadi.",
  "Keyin u koʻprikdan oʻtadi va maktabga keladi.",
  "Kecha ishdan keyin u uyiga avtobusda ketdi.",
  "U park yonida avtobusdan tushdi.",
  "Keyin u doʻkonga borib keldi va suv sotib oldi.",
  "Uyda u dedi: «Qanday yaxshi kun!»"
 ],
 "e": [
  "Kate is a teacher. She works in Tashkent.",
  "Every day she walks to work (on foot, regularly).",
  "First she crosses the road: there are traffic lights there.",
  "Then she walks past the pharmacy and goes through the park.",
  "There is a lake and a fountain in the park.",
  "Kate walks around the lake.",
  "Then she crosses the bridge and comes to the school.",
  "Yesterday after work she went home by bus.",
  "She got off the bus near the park.",
  "Then she went to the shop and back and bought water.",
  "At home she said: «What a good day!»"
 ]
};
LESSON.models=[
 {
  "ru": "Нодира перешла через дорогу. Нодира прошла мимо школы. Нодира обошла вокруг озера. Нодира сошла с автобуса.",
  "uz": "Nodira yoʻldan oʻtdi. Nodira maktabning yonidan oʻtdi. Nodira koʻlni aylanib oʻtdi. Nodira avtobusdan tushdi.",
  "en": "Nodira crossed the road. Nodira walked past the school. Nodira walked around the lake. Nodira got off the bus."
 },
 {
  "ru": "— Где ты был? — Я сходил в магазин. — А где вы были? — Мы съездили в Бухару.",
  "uz": "— Qayerda eding? — Doʻkonga borib keldim. — Sizlar qayerda edingizlar? — Biz Buxoroga borib keldik.",
  "en": "— Where were you? — I went to the shop and back. — And where were you? — We went to Bukhara and back."
 }
];
