// Данные урока A2-9.7 «Мой маршрут» (итог модуля A2-9 «Идти и ехать»): диалоги, ситуации, текст «Мой маршрут», образцы. Упражнения — ex-a.js, ex-b.js, ex-c.js.
// Русский текст — без знаков ударения (кроме подписей реплик): знак подставляется при показе (LESSON.stress в meta-l0.js). Узбекский — латиница 1995 (ʻ как в oʻ, gʻ); -mi слитно.
// Граница знаний: слова A1-0 … A2-8.4 и слова этого урока; формы глаголов 9.1–9.6 даны готовыми моделями («из модуля»). Единая формула модуля (дословно в теории): «Иду́, е́ду — сейчас, в одну сторону. Хожу́, е́зжу — всегда, туда́ и обра́тно. Пошёл, пое́хал — отпра́вился.»
// Здесь итог модуля: маршрут из Самарканда в Ташкент и обратно — куда, откуда, на чём, что несёт, пришёл — ушёл.
// Герои (канон docs/rki-geroi): Нодира 21 (Самарканд, студентка-филолог), Алишер 12 (её брат, школьник; зовёт сестру «opa»), Анна 15 (Ташкент, школьница; подруга Нодиры по переписке), Реза 34 (Тегеран → Ташкент, переводчик; фотографирует мосты). Колорит: Самарканд — Ташкент поездом (docs/rki-geroi/uzbekistan-obshchee.md), обращение opa (narody/uzbek.md, ДА 2), хобби Резы — мосты (geroi.md); деталей вне базы нет.
{const AL=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.dlg=[
 {
  "t": "Диалог 1. На вокзале",
  "l": [
   ["Алише'р: ","Нодира, куда ты идёшь?","Opa, qayerga ketyapsan?","Sister, where are you going?"],
   ["Ноди'ра: ","Я иду на вокзал. Я еду в Ташкент, к Анне.","Men vokzalga ketyapman. Toshkentga, Annaning oldiga ketyapman.","I am going to the station. I am going to Tashkent, to Anna."],
   ["Алише'р: ","На чём ты едешь?","Nimada ketyapsan?","How are you travelling?"],
   ["Ноди'ра: ","На поезде. Сначала я иду пешком на вокзал, а потом еду.","Poyezdda. Avval vokzalga piyoda ketyapman, keyin esa poyezdda boraman.","By train. First I walk to the station, and then I go by train."],
   ["Алише'р: ","Ты несёшь сумку? Я иду с тобой на вокзал!","Sumka koʻtarib ketyapsanmi? Men ham sen bilan vokzalgacha boraman!","Are you carrying a bag? I am going with you to the station!"],
   ["Ноди'ра: ","Хорошо, пойдём!","Yaxshi, ketdik!","Good, let's go!"]
  ]
 },
 {
  "t": "Диалог 2. В поезде",
  "l": [
   ["Ре'за: ","Извините, вы едете в Ташкент?","Kechirasiz, Toshkentga ketyapsizmi?","Excuse me, are you going to Tashkent?"],
   ["Ноди'ра: ","Да, я еду из Самарканда в Ташкент. А вы?","Ha, men Samarqanddan Toshkentga ketyapman. Siz-chi?","Yes, I am going from Samarkand to Tashkent. And you?"],
   ["Ре'за: ","Я тоже еду в Ташкент, домой. Я часто езжу в Самарканд. Я фотографирую мосты.","Men ham Toshkentga, uyga ketyapman. Men Samarqandga tez-tez boraman. Men koʻpriklarni suratga olaman.","I am going to Tashkent too, home. I often go to Samarkand. I photograph bridges."],
   ["Ре'за: ","В Самарканде я остановился в гостинице.","Samarqandda men mehmonxonada qoʻnib qoldim.","In Samarkand I stayed at a hotel."],
   ["Ноди'ра: ","Интересно! А я еду к подруге. На следующий день я поеду домой.","Qiziq! Men esa doʻstimnikiga ketyapman. Keyingi kuni uyga qaytaman.","Interesting! And I am going to a friend. The next day I will go home."],
   ["Ре'за: ","Хорошо! Через неделю я снова поеду в Самарканд.","Yaxshi! Bir haftadan keyin men yana Samarqandga boraman.","Good! In a week I will go to Samarkand again."]
  ]
 },
 {
  "t": "Диалог 3. В Ташкенте",
  "l": [
   ["А'нна: ","Привет, Нодира! Ты уже приехала?","Salom, Nodira! Yetib keldingmi?","Hi, Nodira! Have you arrived already?"],
   ["Ноди'ра: ","Да! Я вышла из поезда. Сейчас я еду к тебе на метро.","Ha! Poyezddan tushdim. Hozir senga metroda ketyapman.","Yes! I got off the train. Now I am going to you by metro."],
   ["А'нна: ","Хорошо! Я жду тебя дома. Потом пойдём в парк.","Yaxshi! Seni uyda kutaman. Keyin parkka boramiz.","Good! I am waiting for you at home. Then we will go to the park."],
   ["Ноди'ра: ","Пойдём! Я несу тебе подарок.","Boramiz! Senga sovgʻa olib ketyapman.","Let's go! I am bringing you a present."],
   ["А'нна: ","Спасибо! Расскажи мне о путешествии!","Rahmat! Menga sayohat haqida gapirib ber!","Thank you! Tell me about the journey!"],
   ["Ноди'ра: ","Хорошо! Это был длинный маршрут: из Самарканда в Ташкент.","Yaxshi! Bu uzoq marshrut edi: Samarqanddan Toshkentgacha.","Good! It was a long route: from Samarkand to Tashkent."]
  ]
 }
];
LESSON.dlg.forEach(d=>d.l.forEach(r=>{r[0]=AL(r[0])}));
}
LESSON.sit=[
 {
  "t": "Куда? Откуда? Где?",
  "l": [
   ["Нодира идёт из дома на вокзал. Анна идёт из школы домой. Алишер идёт в школу.","Nodira uydan vokzalga ketyapti. Anna maktabdan uyga ketyapti. Alisher maktabga ketyapti.","Nodira is walking from home to the station. Anna is walking home from school. Alisher is walking to school."],
   ["Кейт работает в школе. Она идёт с работы домой. Реза живёт в Ташкенте.","Keyt maktabda ishlaydi. U ishdan uyga ketyapti. Reza Toshkentda yashaydi.","Kate works at a school. She is walking home from work. Reza lives in Tashkent."]
  ]
 },
 {
  "t": "На чём? Что несёт?",
  "l": [
   ["Нодира едет на поезде. Алишер идёт пешком. Кейт едет на метро.","Nodira poyezdda ketyapti. Alisher piyoda ketyapti. Keyt metroda ketyapti.","Nodira is going by train. Alisher is walking. Kate is going by metro."],
   ["Нодира несёт сумку. Анна ведёт Сашу за руку. Автобус везёт детей в школу.","Nodira sumka koʻtarib ketyapti. Anna Sashani qoʻlidan yetaklab ketyapti. Avtobus bolalarni maktabga olib ketyapti.","Nodira is carrying a bag. Anna is leading Sasha by the hand. The bus is taking the children to school."]
  ]
 },
 {
  "t": "Пришёл — ушёл",
  "l": [
   ["Нодира пришла на вокзал. Она вошла в поезд. Поезд уехал.","Nodira vokzalga keldi. U poyezdga kirdi. Poyezd ketdi.","Nodira came to the station. She got into the train. The train left."],
   ["В Ташкенте она вышла из поезда. Анна ждёт её дома.","Toshkentda u poyezddan tushdi. Anna uni uyda kutyapti.","In Tashkent she got off the train. Anna is waiting for her at home."]
  ]
 }
];
LESSON.text={
 "t": "Читаем: «Мой маршрут»",
 "s": [
  "Привет, Анна!",
  "В субботу я ездила к тебе в Ташкент.",
  "Утром я собрала вещи.",
  "Сначала я шла пешком из дома на вокзал и несла сумку.",
  "На вокзале я вошла в поезд.",
  "Поезд ехал долго, и я смотрела в окно.",
  "В Ташкенте я вышла из поезда. Затем я поехала на метро.",
  "Ты ждала меня дома. Мы пошли в парк.",
  "На следующий день я уехала домой. Обратно я ехала на поезде.",
  "Вот мой маршрут: из Самарканда в Ташкент и обратно.",
  "Нодира"
 ],
 "u": [
  "Salom, Anna!",
  "Shanba kuni Toshkentga, sening yoningga borib keldim.",
  "Ertalab buyumlarimni joyladim.",
  "Avval uydan vokzalga piyoda bordim va sumkani koʻtarib bordim.",
  "Vokzalda poyezdga kirdim.",
  "Poyezd uzoq yurdi, men esa derazadan qarab oʻtirdim.",
  "Toshkentda poyezddan tushdim. Keyin metroda ketdim.",
  "Sen meni uyda kutding. Biz parkka bordik.",
  "Keyingi kuni uyga qaytdim. Qaytishda ham poyezdda keldim.",
  "Mana mening marshrutim: Samarqanddan Toshkentga va orqaga.",
  "Nodira"
 ],
 "e": [
  "Hi, Anna!",
  "On Saturday I went to see you in Tashkent and came back.",
  "In the morning I packed my things.",
  "First I walked from home to the station, carrying a bag.",
  "At the station I got into the train.",
  "The train went on for a long time, and I looked out of the window.",
  "In Tashkent I got off the train. Then I went by metro.",
  "You waited for me at home. We went to the park.",
  "The next day I left for home. I came back by train.",
  "Here is my route: from Samarkand to Tashkent and back.",
  "Nodira"
 ]
};
LESSON.models=[
 {
  "ru": "Куда? Откуда? Где? — в школу — из школы — в школе. На работу — с работы — на работе. К врачу — от врача — у врача.",
  "uz": "Qayerga? Qayerdan? Qayerda? — в школу — из школы — в школе. На работу — с работы — на работе. К врачу — от врача — у врача.",
  "en": "Where to? Where from? Where? — в школу — из школы — в школе. На работу — с работы — на работе. К врачу — от врача — у врача."
 },
 {
  "ru": "Сейчас: Нодира идёт на вокзал, потом едет на поезде. Всегда: Реза часто ездит в Самарканд. Завтра: Анна пойдёт в парк. Отправился: Алишер пошёл в школу.",
  "uz": "Hozir: Nodira vokzalga ketyapti, keyin poyezdda boradi. Doim: Reza Samarqandga tez-tez boradi. Ertaga: Anna parkka boradi. Yoʻlga chiqdi: Alisher maktabga ketdi.",
  "en": "Now: Nodira is walking to the station, then going by train. Always: Reza often goes to Samarkand. Tomorrow: Anna will go to the park. Set off: Alisher went to school."
 },
 {
  "ru": "Что делает? Нодира несёт сумку. Автобус везёт детей. Анна ведёт Сашу за руку. Пришёл — ушёл: Нодира пришла на вокзал. Поезд уехал. Она вошла в поезд и вышла в Ташкенте.",
  "uz": "Nima qiladi? Nodira sumka koʻtarib ketyapti. Avtobus bolalarni olib ketyapti. Anna Sashani yetaklab ketyapti. Keldi — ketdi: Nodira vokzalga keldi. Poyezd ketdi. U poyezdga kirdi va Toshkentda tushdi.",
  "en": "What is happening? Nodira is carrying a bag. The bus is taking the children. Anna is leading Sasha by the hand. Came — left: Nodira came to the station. The train left. She got into the train and got off in Tashkent."
 }
];
