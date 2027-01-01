// Данные урока B1-3.1 «Вид в прошедшем: процесс, результат, повторяемость» (модуль B1-3 «Вид глагола в контексте»): диалоги, ситуации, текст «Неделя Резы», образцы. Упражнения — ex-a.js, ex-b.js, ex-c.js.
// Русский текст — без знаков ударения (кроме подписей реплик): знак подставляется при показе (LESSON.stress в meta-l0.js). Узбекский — латиница 1995 (ʻ как в oʻ, gʻ; тутук ʼ); -mi слитно.
// Граница знаний: слова A1-0 … B1-2.5 и слова этого урока; виды — только готовые пары (читал — прочитал, писал — написал, делал — сделал, смотрел — посмотрел, готовил — приготовил, решал — решил и др.). Правила образования пар не объясняются.
// Сигналы: процесс — весь вечер, целый день, долго, два часа; повторение — каждый день, часто, редко, всегда, обычно; результат — за час, за два дня, наконец. «Уже», «ещё не», «сначала … потом» как сигналы не берутся (двойные ответы).
// Единая формула модуля (дословно в теории): «Что́ де́лал? — чита́л (проце́сс, повто́р). Что́ сде́лал? — прочита́л (результа́т). Бу́ду чита́ть — проце́сс, прочита́ю — результа́т.»
// Герои (канон docs/rki-geroi): Нодира 21 и Ахмад 22 (Самарканд; студенты — друзья; учатся в разных вузах), Кейт 24 (Ташкент, учительница английского), Реза 34 (Тегеран → Ташкент, переводчик), Алишер 12 (школьник), Мария 23 (Ташкент, студентка). Безымянный: начальник Резы.
{const AL=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.dlg=[
 {
  "t": "Диалог 1. В офисе",
  "l": [
   ["Нача'льник: ","Добрый день, Реза! Вы перевели статью?","Xayrli kun, Reza! Maqolani tarjima qildingizmi?","Good afternoon, Reza! Have you translated the article?"],
   ["Ре'за: ","Добрый день! Да, я перевёл её за три дня.","Xayrli kun! Ha, men uni uch kunda tarjima qilib boʻldim.","Good afternoon! Yes, I translated it in three days."],
   ["Нача'льник: ","А что вы делали вчера вечером?","Kecha kechqurun nima qildingiz?","And what were you doing yesterday evening?"],
   ["Ре'за: ","Я долго проверял перевод и исправил текст за час.","Men tarjimani uzoq tekshirdim va matnni bir soatda tuzatdim.","I was checking the translation for a long time and corrected the text in an hour."],
   ["Нача'льник: ","Спасибо, Реза! Вы хорошо работали. Я посмотрю перевод сегодня.","Rahmat, Reza! Yaxshi ishladingiz. Tarjimani bugun koʻrib chiqaman.","Thank you, Reza! You worked well. I will look at the translation today."]
  ]
 },
 {
  "t": "Диалог 2. Дома",
  "l": [
   ["Ноди'ра: ","Алишер, привет! Что ты делал сегодня?","Alisher, salom! Bugun nima qilding?","Hi, Alisher! What did you do today?"],
   ["Алише'р: ","Привет! Утром я целый час делал уроки, а днём играл в футбол. А ты?","Salom! Ertalab butun bir soat uy vazifasini qildim, kunduzi esa futbol oʻynadim. Sen-chi?","Hi! In the morning I was doing my homework for a whole hour, and in the afternoon I played football. And you?"],
   ["Ноди'ра: ","А я вчера весь вечер читала статью. Наконец я прочитала её!","Men esa kecha butun kechqurun maqola oʻqidim. Nihoyat, uni oʻqib chiqdim!","And yesterday I was reading an article all evening. At last I read it through!"],
   ["Алише'р: ","Как интересно! А ты часто читаешь статьи?","Qiziq ekan! Sen maqolalarni tez-tez oʻqiysanmi?","How interesting! Do you often read articles?"],
   ["Ноди'ра: ","Да. Раньше я читала редко, а теперь читаю каждый вечер.","Ha. Ilgari kamdan-kam oʻqirdim, hozir esa har kuni kechqurun oʻqiyman.","Yes. Before, I rarely read, and now I read every evening."]
  ]
 },
 {
  "t": "Диалог 3. По телефону",
  "l": [
   ["Ахма'д: ","Привет, Нодира! Что ты делала вчера?","Salom, Nodira! Kecha nima qilding?","Hi, Nodira! What were you doing yesterday?"],
   ["Ноди'ра: ","Привет! Вчера я целый день убирала комнату. Я убрала её и постирала вещи.","Salom! Kecha kun boʻyi xonani yigʻishtirdim. Uni yigʻishtirib boʻldim va kiyimlarni yuvib boʻldim.","Hi! Yesterday I was cleaning my room all day. I cleaned it up and washed the clothes."],
   ["Ахма'д: ","А я два часа фотографировал в парке. За два часа я сфотографировал весь парк!","Men esa parkda ikki soat suratga oldim. Ikki soatda butun parkni suratga olib boʻldim!","And I was taking photos in the park for two hours. In two hours I photographed the whole park!"],
   ["Ноди'ра: ","Как хорошо! Ты часто фотографируешь?","Juda yaxshi! Tez-tez suratga olasanmi?","How nice! Do you often take photos?"],
   ["Ахма'д: ","Раньше я фотографировал редко, а теперь — каждый день.","Ilgari kamdan-kam suratga olardim, hozir esa har kuni.","Before, I rarely took photos, and now I do it every day."]
  ]
 }
];
LESSON.dlg.forEach(d=>d.l.forEach(r=>{r[0]=AL(r[0])}));
}
LESSON.sit=[
 {
  "t": "Процесс: что делал? Весь вечер, целый день, долго",
  "l": [
   ["Кейт весь вечер читала статью. Реза целый день переводил текст.","Keyt butun kechqurun maqola oʻqidi. Reza kun boʻyi matn tarjima qildi.","Kate was reading an article all evening. Reza was translating a text all day."],
   ["Мария долго готовила ужин. Алишер два часа делал уроки.","Mariya uzoq ovqat tayyorladi. Alisher ikki soat uy vazifasini qildi.","Maria was cooking dinner for a long time. Alisher was doing his homework for two hours."]
  ]
 },
 {
  "t": "Результат: что сделал? За час, наконец",
  "l": [
   ["Кейт прочитала статью за час. Реза перевёл текст за два дня.","Keyt maqolani bir soatda oʻqib chiqdi. Reza matnni ikki kunda tarjima qilib boʻldi.","Kate read the article through in an hour. Reza translated the text in two days."],
   ["Мария приготовила ужин за полчаса. Алишер наконец решил задачу.","Mariya kechki ovqatni yarim soatda tayyorladi. Alisher nihoyat masalani yechdi.","Maria cooked dinner in half an hour. Alisher finally solved the problem."]
  ]
 },
 {
  "t": "Повторение: каждый день, часто, редко",
  "l": [
   ["Нодира каждый день читала книгу. Ахмад часто фотографировал в парке.","Nodira har kuni kitob oʻqirdi. Ahmad parkda tez-tez suratga olardi.","Nodira read a book every day. Ahmad often took photos in the park."],
   ["Алишер редко мыл посуду. Кейт каждый вечер проверяла тетради.","Alisher kamdan-kam idish yuvardi. Keyt har kuni kechqurun daftarlarni tekshirardi.","Alisher rarely washed the dishes. Kate checked the notebooks every evening."]
  ]
 }
];
LESSON.text={
 "t": "Читаем: «Неделя Резы»",
 "s": [
  "Реза — переводчик. Он работает в Ташкенте.",
  "В понедельник начальник дал ему статью.",
  "Реза переводил её три дня.",
  "Каждый день он работал в офисе до шести часов и часто пил чай.",
  "В среду Реза наконец перевёл статью.",
  "Вечером он долго проверял перевод.",
  "Он исправил текст за час.",
  "В четверг Реза показал перевод начальнику.",
  "Начальник сказал: «Спасибо, Реза! Вы хорошо работали».",
  "В пятницу вечером Реза играл в шахматы с другом.",
  "Он играл два часа и был очень рад."
 ],
 "u": [
  "Reza — tarjimon. U Toshkentda ishlaydi.",
  "Dushanba kuni boshligʻi unga maqola berdi.",
  "Reza uni uch kun tarjima qildi.",
  "U har kuni ofisda soat oltigacha ishlardi va tez-tez choy ichardi.",
  "Chorshanba kuni Reza nihoyat maqolani tarjima qilib boʻldi.",
  "Kechqurun u tarjimani uzoq tekshirdi.",
  "U matnni bir soatda tuzatdi.",
  "Payshanba kuni Reza tarjimani boshligʻiga koʻrsatdi.",
  "Boshligʻi dedi: «Rahmat, Reza! Yaxshi ishladingiz».",
  "Juma kuni kechqurun Reza doʻsti bilan shaxmat oʻynadi.",
  "U ikki soat oʻynadi va juda xursand boʻldi."
 ],
 "e": [
  "Reza is a translator. He works in Tashkent.",
  "On Monday his boss gave him an article.",
  "Reza was translating it for three days.",
  "Every day he worked in the office until six and often drank tea.",
  "On Wednesday Reza finally finished translating the article.",
  "In the evening he was checking the translation for a long time.",
  "He corrected the text in an hour.",
  "On Thursday Reza showed the translation to his boss.",
  "The boss said: «Thank you, Reza! You worked well».",
  "On Friday evening Reza played chess with a friend.",
  "He played for two hours and was very glad."
 ]
};
LESSON.models=[
 {
  "ru": "Нодира читала статью весь вечер. Нодира прочитала статью за час. Нодира каждый день читала статьи.",
  "uz": "Nodira butun kechqurun maqola oʻqidi. Nodira maqolani bir soatda oʻqib chiqdi. Nodira har kuni maqolalar oʻqirdi.",
  "en": "Nodira was reading an article all evening. Nodira read the article through in an hour. Nodira read articles every day."
 },
 {
  "ru": "— Что ты делал целый день? — Я убирал и стирал. — Что ты сделал? — Я убрал комнату и постирал вещи.",
  "uz": "— Kun boʻyi nima qilding? — Yigʻishtirdim va kir yuvdim. — Nimani bajarding? — Xonani yigʻishtirib boʻldim va kiyimlarni yuvdim.",
  "en": "— What were you doing all day? — I was cleaning and washing. — What did you get done? — I cleaned the room and washed the clothes."
 }
];
