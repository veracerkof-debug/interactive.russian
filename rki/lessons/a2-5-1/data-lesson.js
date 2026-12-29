// Данные урока A2-5.1 «Читай! Читайте!» (модуль A2-5 «Просьбы и советы»): диалоги, ситуации, текст «Урок русского языка», образцы. Упражнения — ex-a.js, ex-b.js, ex-c.js.
// Русский текст — без знаков ударения (кроме омографов): знак подставляется при показе (LESSON.stress в meta-l0.js). Узбекский — латиница 1995 (ʻ как в oʻ, gʻ); -mi слитно.
// Граница знаний: слова A1-0 … A2-4.6 и слова этого урока. Единая формула модуля (дословно в теории): «Читай! (ты) — Читайте! (вы). Не читай! Не открывай! — не + что делать? (процесс).»
// Падежи существительных (дательный) не вводятся: кто говорит и с кем — стрелкой «Нодира → Алишер», а не падежом. Из дательного — только «мне», «брату», «другу» (A1-10). Запрет и вид (открой — открывай) — не здесь: в тексте только формула.
// Герои (канон docs/rki-geroi): Нодира 21 (Самарканд, студентка-филолог), Алишер 12 (её брат, школьник, 6 класс), Ахмад 22 (Самарканд, друг Нодиры), Ержан 30 (Ташкент, программист), Кейт 24 (Ташкент, учительница английского). Безымянные: учитель, кассир, начальник, продавец.
// Колорит: чай гостю и слово «Marhamat!» [А, narody/uzbek.md, раздел 12, пункт 1]; русский на уроке в школе [uzbekistan-obshchee.md]; вокзал — касса и платформа.
LESSON.dlg=[
 {
  "t": "Диалог 1. В школе",
  "l": [
   ["Учи́тель: ","Здравствуйте! Откройте тетрадь, пожалуйста.","Assalomu alaykum! Daftarni oching, iltimos.","Hello! Open your notebook, please."],
   ["Учи́тель: ","Алишер, читай текст.","Alisher, matnni oʻqi.","Alisher, read the text."],
   ["Алише́р: ","Хорошо. Скажите, пожалуйста, ещё раз.","Xoʻp boʻladi. Iltimos, yana bir marta ayting.","All right. Please say it once more."],
   ["Учи́тель: ","Слушайте. Повторяйте: «тетрадь».","Tinglang. Takrorlang: «тетрадь».","Listen. Repeat: «тетрадь»."],
   ["Алише́р: ","Тетрадь. Спасибо!","Тетрадь. Rahmat!","Тетрадь. Thank you!"]
  ]
 },
 {
  "t": "Диалог 2. Дома",
  "l": [
   ["Ноди́ра: ","Ахмад, привет! Садись, пожалуйста.","Ahmad, salom! Oʻtir, iltimos.","Ahmad, hi! Sit down, please."],
   ["Ахма́д: ","Привет, Нодира! Спасибо.","Salom, Nodira! Rahmat.","Hi, Nodira! Thank you."],
   ["Ноди́ра: ","Возьми чай. Marhamat!","Choyni ol. Marhamat!","Take the tea. Marhamat! (Please, help yourself!)"],
   ["Ноди́ра: ","Алишер, открой окно, пожалуйста.","Alisher, oynani och, iltimos.","Alisher, open the window, please."],
   ["Алише́р: ","Хорошо. Сейчас.","Xoʻp boʻladi. Hozir.","All right. Now."]
  ]
 },
 {
  "t": "Диалог 3. На вокзале",
  "l": [
   ["Касси́р: ","Здравствуйте! Подождите минуту, пожалуйста.","Assalomu alaykum! Bir daqiqa kuting, iltimos.","Hello! Please wait a minute."],
   ["Кейт: ","Хорошо. Спасибо.","Xoʻp boʻladi. Rahmat.","All right. Thank you."],
   ["Касси́р: ","Возьмите билет, пожалуйста.","Chiptani oling, iltimos.","Take the ticket, please."],
   ["Кейт: ","Спасибо! Скажите, пожалуйста, где платформа?","Rahmat! Iltimos, perron qayerda?","Thank you! Please tell me, where is the platform?"],
   ["Касси́р: ","Идите прямо, пожалуйста. Платформа там.","Toʻgʻri boring, iltimos. Perron u yerda.","Go straight, please. The platform is there."]
  ]
 }
];
LESSON.sit=[
 {
  "t": "Ты: друг, брат, сестра",
  "l": [
   ["Нодира → Алишер: «Алишер, открой окно, пожалуйста.» Алишер → Нодира: «Нодира, иди сюда!»","Nodira → Alisher: «Alisher, oynani och, iltimos.» Alisher → Nodira: «Nodira opa, bu yerga keling!»","Nodira → Alisher: «Alisher, open the window, please.» Alisher → Nodira: «Nodira, come here!»"],
   ["Ахмад → Ержан: «Ержан, смотри фотографии!» Ержан → Ахмад: «Ахмад, возьми билет.»","Ahmad → Yerjan: «Yerjan, fotosuratlarga qara!» Yerjan → Ahmad: «Ahmad, chiptani ol.»","Ahmad → Yerzhan: «Yerzhan, look at the photos!» Yerzhan → Ahmad: «Ahmad, take the ticket.»"]
  ]
 },
 {
  "t": "Вы: учитель, кассир, начальник",
  "l": [
   ["Учитель → класс: «Читайте текст. Пишите упражнение.» Алишер → учитель: «Закройте дверь, пожалуйста.»","Oʻqituvchi → sinf: «Matnni oʻqing. Mashqni yozing.» Alisher → oʻqituvchi: «Eshikni yoping, iltimos.»","Teacher → class: «Read the text. Write the exercise.» Alisher → teacher: «Close the door, please.»"],
   ["Начальник → Ержан: «Ержан, звоните мне каждый день.» Кассир → Кейт: «Ждите здесь, пожалуйста.»","Boshliq → Yerjan: «Yerjan, har kuni menga qoʻngʻiroq qiling.» Kassir → Keyt: «Shu yerda kuting, iltimos.»","Boss → Yerzhan: «Yerzhan, call me every day.» Cashier → Kate: «Wait here, please.»"]
  ]
 },
 {
  "t": "Читай — читайте, открой — откройте",
  "l": [
   ["Алишер, читай текст! Читайте текст, пожалуйста! Нодира, открой окно! Откройте окно, пожалуйста!","Alisher, matnni oʻqi! Matnni oʻqing, iltimos! Nodira, oynani och! Oynani oching, iltimos!","Alisher, read the text! Please read the text! Nodira, open the window! Please open the window!"],
   ["Садись, Ахмад! Садитесь, пожалуйста! Возьми чай! Возьмите билет!","Oʻtir, Ahmad! Oʻtiring, iltimos! Choyni ol! Chiptani oling!","Sit down, Ahmad! Please sit down! Take the tea! Take the ticket!"]
  ]
 }
];
LESSON.text={
 "t": "Читаем: «Урок русского языка»",
 "s": [
  "Меня зовут Алишер. Я школьник.",
  "Сейчас урок русского языка.",
  "Учитель говорит: «Здравствуйте! Откройте тетрадь! Слушайте текст!»",
  "Потом учитель говорит мне: «Алишер, читай текст.»",
  "Я читаю. Учитель говорит: «Хорошо! Теперь повторяйте слова!»",
  "Дома Нодира говорит: «Алишер, закрой дверь, пожалуйста.»"
 ],
 "u": [
  "Mening ismim Alisher. Men maktab oʻquvchisiman.",
  "Hozir rus tili darsi.",
  "Oʻqituvchi aytadi: «Assalomu alaykum! Daftarni oching! Matnni tinglang!»",
  "Keyin oʻqituvchi menga aytadi: «Alisher, matnni oʻqi.»",
  "Men oʻqiyman. Oʻqituvchi aytadi: «Yaxshi! Endi soʻzlarni takrorlang!»",
  "Uyda Nodira aytadi: «Alisher, eshikni yop, iltimos.»"
 ],
 "e": [
  "My name is Alisher. I am a schoolboy.",
  "Now it is a Russian lesson.",
  "The teacher says: «Hello! Open your notebook! Listen to the text!»",
  "Then the teacher says to me: «Alisher, read the text.»",
  "I read. The teacher says: «Good! Now repeat the words!»",
  "At home Nodira says: «Alisher, close the door, please.»"
 ]
};
LESSON.models=[
 {
  "ru": "Друг (ты): Открой окно, пожалуйста. Учитель (вы): Откройте окно, пожалуйста.",
  "uz": "Doʻst (ты): oynani och, iltimos. Oʻqituvchi (вы): oynani oching, iltimos.",
  "en": "A friend (ты): Open the window, please. A teacher (вы): Please open the window."
 },
 {
  "ru": "Брат (ты): Алишер, читай текст. Класс (вы): Читайте текст.",
  "uz": "Aka yoki uka (ты): Alisher, matnni oʻqi. Sinf (вы): matnni oʻqing.",
  "en": "A brother (ты): Alisher, read the text. A class (вы): Read the text."
 },
 {
  "ru": "Друг (ты): Возьми чай, пожалуйста. Кассир (вы): Возьмите билет, пожалуйста.",
  "uz": "Doʻst (ты): choyni ol, iltimos. Kassir (вы): chiptani oling, iltimos.",
  "en": "A friend (ты): Take the tea, please. A cashier (вы): Please take the ticket."
 }
];
