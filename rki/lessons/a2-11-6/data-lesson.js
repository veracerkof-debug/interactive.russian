// Данные урока A2-11.6 «Хотел бы, если бы» (итог модуля A2-11 «Потому что, чтобы, если»): диалоги, ситуации, текст «Мечты и планы», образцы. Упражнения — ex-a.js, ex-b.js, ex-c.js.
// Русский текст — без знаков ударения (кроме подписей реплик): знак подставляется при показе (LESSON.stress в meta-l0.js). Узбекский — латиница 1995 (ʻ как в oʻ, gʻ); -mi слитно.
// Граница знаний: слова A1-0 … A2-10.4 и слова этого урока; «потому что», «чтобы», «если», «когда», «что… ли», «который» даны только готовыми моделями («из модуля»). Единая формула модуля (дословно в теории): «Почему́? — потому́ что. Заче́м? — что́бы. Когда́? Е́сли? — когда́, е́сли.»
// Герои (канон docs/rki-geroi): Реза 34 (Ташкент, переводчик; вежливый, любит чай), Кейт 24 (Ташкент, учительница английского; любит путешествовать), Алишер 12 и Нодира 21 (Самарканд; Нодира — студентка, спокойная; брат и сестра), Ахмад 22 (Самарканд, студент, друг Нодиры; любит путешествовать). Безымянный: официант.
{const AL=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.dlg=[
 {
  "t": "Диалог 1. В кафе",
  "l": [
   ["Официа'нт: ","Здравствуйте! Что вы хотите заказать?","Assalomu alaykum! Nima buyurtma qilmoqchisiz?","Hello! What would you like to order?"],
   ["Ре'за: ","Здравствуйте! Я хотел бы заказать чай. А Кейт хотела бы кофе.","Assalomu alaykum! Men choy buyurtma qilmoqchi edim. Keyt esa qahva ichmoqchi edi.","Hello! I would like to order tea. And Kate would like coffee."],
   ["Официа'нт: ","Пожалуйста. Вот меню.","Marhamat. Mana menyu.","Here you are. Here is the menu."],
   ["Ре'за: ","Не могли бы вы принести ещё воды?","Yana suv olib kelolmaysizmi?","Could you bring some more water?"],
   ["Официа'нт: ","Конечно.","Albatta.","Of course."],
   ["Ре'за: ","И счёт, пожалуйста. Спасибо!","Va hisobni ham, marhamat. Rahmat!","And the bill, please. Thank you!"]
  ]
 },
 {
  "t": "Диалог 2. Дома",
  "l": [
   ["Алише'р: ","Нодира, я хотел бы пойти в парк.","Nodira, men bogʻga borgim keldi.","Nodira, I would like to go to the park."],
   ["Ноди'ра: ","Ты должен делать уроки.","Sen dars qilishing kerak.","You must do your homework."],
   ["Алише'р: ","Если бы я мог, я бы пошёл сейчас!","Agar imkonim boʻlsa, hozir borardim!","If I could, I would go now!"],
   ["Ноди'ра: ","Если бы у меня было время, я бы пошла с тобой.","Agar vaqtim boʻlsa, men ham senga qoʻshilib borardim.","If I had time, I would go with you."],
   ["Алише'р: ","А завтра?","Ertaga-chi?","And tomorrow?"],
   ["Ноди'ра: ","Завтра — да. Завтра мы пойдём в парк.","Ertaga — ha. Ertaga bogʻga boramiz.","Tomorrow — yes. Tomorrow we will go to the park."]
  ]
 },
 {
  "t": "Диалог 3. Мечта",
  "l": [
   ["Ахма'д: ","Нодира, ты хотела бы поехать в горы?","Nodira, sen togʻga borishni xohlarmiding?","Nodira, would you like to go to the mountains?"],
   ["Ноди'ра: ","Да, очень! Но у меня нет времени. Если бы у меня были каникулы, я бы поехала.","Ha, juda! Lekin vaqtim yoʻq. Agar mening taʼtilim boʻlsa, borardim.","Yes, very much! But I have no time. If I had holidays, I would go."],
   ["Ахма'д: ","Я тоже мечтаю поехать в горы. Если бы у меня были деньги, мы бы поехали вместе.","Men ham togʻga borishni orzu qilaman. Agar pulim boʻlsa, birga borardik.","I also dream of going to the mountains. If I had money, we would go together."],
   ["Ноди'ра: ","Мы хотели бы поехать летом.","Biz yozda borishni xohlardik.","We would like to go in the summer."],
   ["Ахма'д: ","Хорошо! Летом у нас будет время.","Yaxshi! Yozda vaqtimiz boʻladi.","Good! In the summer we will have time."]
  ]
 }
];
LESSON.dlg.forEach(d=>d.l.forEach(r=>{r[0]=AL(r[0])}));
}
LESSON.sit=[
 {
  "t": "Я хотел бы…",
  "l": [
   ["Реза хотел бы заказать чай. Кейт хотела бы заказать кофе. Они хотели бы ещё воды.","Reza choy buyurtma qilmoqchi edi. Keyt qahva buyurtma qilmoqchi edi. Ular yana suv xohlashardi.","Reza would like to order tea. Kate would like to order coffee. They would like some more water."],
   ["Алишер хотел бы пойти в парк. Нодира хотела бы пойти с ним.","Alisher bogʻga bormoqchi edi. Nodira u bilan borishni xohlardi.","Alisher would like to go to the park. Nodira would like to go with him."]
  ]
 },
 {
  "t": "Если бы…",
  "l": [
   ["Если бы Алишер мог, он бы пошёл в парк. Если бы у Нодиры было время, она бы пошла с ним.","Agar Alisherning imkoni boʻlsa, u bogʻga borardi. Agar Nodiraning vaqti boʻlsa, u bilan borardi.","If Alisher could, he would go to the park. If Nodira had time, she would go with him."],
   ["Если бы у Ахмада были каникулы, он бы поехал в горы. Если бы у них были деньги, они бы поехали вместе.","Agar Ahmadning taʼtili boʻlsa, u togʻga borardi. Agar ularning puli boʻlsa, birga borardilar.","If Ahmad had holidays, he would go to the mountains. If they had money, they would go together."]
  ]
 },
 {
  "t": "Просьба и мечта",
  "l": [
   ["В кафе Реза говорит: «Не могли бы вы принести воды?» Это вежливая просьба.","Kafeda Reza: «Не могли бы вы принести воды?» deydi. Bu muloyim iltimos.","In the cafe Reza says: «Не могли бы вы принести воды?» This is a polite request."],
   ["Ахмад мечтает поехать в горы. Это его мечта.","Ahmad togʻga borishni orzu qiladi. Bu uning orzusi.","Ahmad dreams of going to the mountains. This is his dream."]
  ]
 }
];
LESSON.text={
 "t": "Читаем: «Мечта и планы»",
 "s": [
  "Ахмад — студент.",
  "Он живёт в Самарканде.",
  "Он любит путешествовать.",
  "Ахмад мечтает поехать в горы.",
  "Если бы у него были каникулы, он бы поехал в горы.",
  "Но сейчас у него нет времени.",
  "Нодира тоже хотела бы поехать.",
  "Она хотела бы купить билеты.",
  "Если бы у неё были деньги, она бы купила билеты.",
  "Они хотели бы поехать летом.",
  "Летом у них будет время."
 ],
 "u": [
  "Ahmad — talaba.",
  "U Samarqandda yashaydi.",
  "U sayohat qilishni yaxshi koʻradi.",
  "Ahmad togʻga borishni orzu qiladi.",
  "Agar uning taʼtili boʻlsa, u togʻga borardi.",
  "Lekin hozir uning vaqti yoʻq.",
  "Nodira ham borishni xohlardi.",
  "U chiptalar sotib olmoqchi edi.",
  "Agar uning puli boʻlsa, u chiptalar sotib olardi.",
  "Ular yozda borishni xohlardilar.",
  "Yozda ularning vaqti boʻladi."
 ],
 "e": [
  "Ahmad is a student.",
  "He lives in Samarkand.",
  "He likes to travel.",
  "Ahmad dreams of going to the mountains.",
  "If he had holidays, he would go to the mountains.",
  "But now he has no time.",
  "Nodira would like to go too.",
  "She would like to buy tickets.",
  "If she had money, she would buy the tickets.",
  "They would like to go in the summer.",
  "In the summer they will have time."
 ]
};
LESSON.models=[
 {
  "ru": "Я хотел бы заказать кофе. Я хотела бы заказать кофе. Мы хотели бы пойти в театр. Не могли бы вы принести воды?",
  "uz": "Men qahva buyurtma qilmoqchi edim (erkak). Men qahva buyurtma qilmoqchi edim (ayol). Biz teatrga bormoqchi edik. Suv olib kelolmaysizmi?",
  "en": "I would like to order coffee (a man). I would like to order coffee (a woman). We would like to go to the theatre. Could you bring some water?"
 },
 {
  "ru": "Если бы я мог, я бы пошёл. Если бы я могла, я бы пошла. Если бы у меня было время… Если бы у меня были деньги…",
  "uz": "Agar imkonim boʻlsa, borardim (erkak). Agar imkonim boʻlsa, borardim (ayol). Agar vaqtim boʻlsa… Agar pulim boʻlsa…",
  "en": "If I could, I would go (a man). If I could, I would go (a woman). If I had time… If I had money…"
 },
 {
  "ru": "Итог модуля: потому что, поэтому. Чтобы + глагол. Если, когда. Я знаю, что… Я не знаю, дома ли он. Который, которая.",
  "uz": "Modul yakuni: chunki, shuning uchun. Чтобы + feʼl. Agar, qachon. Bilaman, ki… Uyda yoki yoʻqligini bilmayman. Qaysi, qanday.",
  "en": "Module review: because, so. Чтобы + a verb. If, when. I know that… I do not know whether he is at home. Who, which."
 }
];
