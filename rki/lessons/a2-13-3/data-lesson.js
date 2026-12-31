// Данные урока A2-13.3 «Письмо и открытка; итоговый тест A2» (итог модуля A2-13 «Всё вместе»): диалоги, ситуации, текст «Письмо от Кейт», образцы. Упражнения — ex-a.js, ex-b.js, ex-c.js.
// Русский текст — без знаков ударения (кроме подписей реплик): знак подставляется при показе (LESSON.stress в meta-l0.js). Узбекский — латиница 1995 (ʻ как в oʻ, gʻ); -mi слитно.
// Граница знаний: слова A1-0 … A2-12.3 и слова этого урока. Единая формула модуля (дословно в теории): «Кто́? Кого́? Кому́? Кем? О ком? — все падежи́ вме́сте. Одна́ кни́га, две кни́ги, пять книг.»
// Герои (канон docs/rki-geroi): Нодира 21 и Алишер 12 (Самарканд; сестра и брат), Ахмад 22 (Самарканд, студент, друг Нодиры; в письме из Бухары), Кейт 24 (Ташкент, учительница английского), Реза 34 и Мария 23 (Ташкент; на «вы»).
{const AL=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.dlg=[
 {
  "t": "Диалог 1. Открытка",
  "l": [
   [
    "Алише'р: ",
    "Нодира, смотри! Открытка от Ахмада.",
    "Nodira, qara! Ahmaddan otkrytka.",
    "Nodira, look! A postcard from Ahmad."
   ],
   [
    "Ноди'ра: ",
    "Из Бухары? Что он пишет?",
    "Buxorodanmi? U nima yozibdi?",
    "From Bukhara? What does he write?"
   ],
   [
    "Алише'р: ",
    "«Дорогие Нодира и Алишер! Здесь тепло. Гостиница чистая, завтрак вкусный. Скоро буду дома. До встречи! Ахмад».",
    "«Aziz Nodira va Alisher! Bu yerda iliq. Mehmonxona toza, nonushta mazali. Tez orada uyda boʻlaman. Koʻrishguncha! Ahmad».",
    "«Dear Nodira and Alisher! It is warm here. The hotel is clean, the breakfast is tasty. I will be home soon. See you! Ahmad»."
   ],
   [
    "Ноди'ра: ",
    "Давай напишем ответ.",
    "Keling, javob yozaylik.",
    "Let us write a reply."
   ],
   [
    "Алише'р: ",
    "«Дорогой Ахмад! Спасибо за открытку. Мы ждём тебя. Обнимаю!»",
    "«Aziz Ahmad! Otkrytka uchun rahmat. Seni kutyapmiz. Quchoqlayman!»",
    "«Dear Ahmad! Thank you for the postcard. We are waiting for you. Hugs!»"
   ],
   [
    "Ноди'ра: ",
    "Хорошо. В конце: Нодира и Алишер.",
    "Yaxshi. Oxirida: Nodira va Alisher.",
    "Good. At the end: Nodira and Alisher."
   ]
  ]
 },
 {
  "t": "Диалог 2. Приглашение",
  "l": [
   [
    "Ноди'ра: ",
    "Кейт, привет! Я звоню тебе. Приглашаю тебя в Самарканд!",
    "Keyt, salom! Senga qoʻngʻiroq qilyapman. Seni Samarqandga taklif qilaman!",
    "Kate, hi! I am calling you. I invite you to Samarkand!"
   ],
   [
    "Кейт: ",
    "Спасибо за приглашение! А когда?",
    "Taklif uchun rahmat! Qachon?",
    "Thank you for the invitation! And when?"
   ],
   [
    "Ноди'ра: ",
    "В воскресенье. У нас дома будет праздник.",
    "Yakshanba kuni. Bizning uyda bayram boʻladi.",
    "On Sunday. We will have a party at home."
   ],
   [
    "Кейт: ",
    "Я очень рада! Что мне купить?",
    "Juda xursandman! Men nima olay?",
    "I am very glad! What should I buy?"
   ],
   [
    "Ноди'ра: ",
    "Ничего не надо. Просто приезжай!",
    "Hech narsa kerak emas. Shunchaki kel!",
    "Nothing is needed. Just come!"
   ],
   [
    "Кейт: ",
    "Хорошо. Я напишу тебе ответ.",
    "Yaxshi. Senga javob yozaman.",
    "Good. I will write you a reply."
   ]
  ]
 },
 {
  "t": "Диалог 3. Отзыв",
  "l": [
   [
    "Мари'я: ",
    "Реза, вы были в гостинице в Бухаре?",
    "Reza, siz Buxorodagi mehmonxonada boʻldingizmi?",
    "Reza, were you at the hotel in Bukhara?"
   ],
   [
    "Ре'за: ",
    "Да. Я пишу отзыв.",
    "Ha. Men fikr yozyapman.",
    "Yes. I am writing a review."
   ],
   [
    "Мари'я: ",
    "Что вы пишете?",
    "Nima yozyapsiz?",
    "What are you writing?"
   ],
   [
    "Ре'за: ",
    "«Номер чистый, завтрак вкусный. Мне понравилось».",
    "«Xona toza, nonushta mazali. Menga yoqdi».",
    "«The room is clean, the breakfast is tasty. I liked it»."
   ],
   [
    "Мари'я: ",
    "А что вам не понравилось?",
    "Sizga nima yoqmadi?",
    "And what did you not like?"
   ],
   [
    "Ре'за: ",
    "Ночью было шумно, поэтому я плохо отдыхал.",
    "Kechasi shovqinli edi, shuning uchun yaxshi dam olmadim.",
    "It was noisy at night, so I rested badly."
   ],
   [
    "Мари'я: ",
    "Благодарю вас. Теперь я знаю, что написать.",
    "Rahmat sizga. Endi nima yozishni bilaman.",
    "Thank you. Now I know what to write."
   ]
  ]
 }
];
LESSON.dlg.forEach(d=>d.l.forEach(r=>{r[0]=AL(r[0])}));
}
LESSON.sit=[
 {
  "t": "Приглашение",
  "l": [
   [
    "Нодира пишет письмо. Она приглашает Кейт в Самарканд. Праздник будет в воскресенье.",
    "Nodira xat yozyapti. U Keytni Samarqandga taklif qilyapti. Bayram yakshanba kuni boʻladi.",
    "Nodira is writing a letter. She invites Kate to Samarkand. The party will be on Sunday."
   ],
   [
    "Кейт отвечает: «Спасибо за приглашение! Я приеду в воскресенье утром. Жду встречи!»",
    "Keyt javob beradi: «Taklif uchun rahmat! Yakshanba kuni ertalab kelaman. Uchrashuvni kutaman!»",
    "Kate answers: «Thank you for the invitation! I will come on Sunday morning. I look forward to the meeting!»"
   ]
  ]
 },
 {
  "t": "Спасибо и пожелание",
  "l": [
   [
    "Реза пишет коллегам: «Уважаемые коллеги! Благодарю вас за помощь. Желаю вам здоровья и успехов. С уважением, Реза».",
    "Reza hamkasblarga yozadi: «Hurmatli hamkasblar! Yordam uchun rahmat. Sizga sogʻliq va muvaffaqiyat tilayman. Hurmat bilan, Reza».",
    "Reza writes to his colleagues: «Dear colleagues! Thank you for your help. I wish you health and success. Respectfully, Reza»."
   ],
   [
    "Алишер пишет другу: «Спасибо за подарок! Мне очень понравилось. Обнимаю!»",
    "Alisher doʻstiga yozadi: «Sovgʻa uchun rahmat! Menga juda yoqdi. Quchoqlayman!»",
    "Alisher writes to a friend: «Thank you for the present! I liked it very much. Hugs!»"
   ]
  ]
 },
 {
  "t": "Отзыв",
  "l": [
   [
    "Ахмад пишет отзыв о гостинице: «Номер чистый, завтрак вкусный. Мне понравилось. Я приеду ещё!»",
    "Ahmad mehmonxona haqida fikr yozadi: «Xona toza, nonushta mazali. Menga yoqdi. Yana kelaman!»",
    "Ahmad writes a review of the hotel: «The room is clean, the breakfast is tasty. I liked it. I will come again!»"
   ],
   [
    "Мария пишет: «Номер был светлый, но ночью было шумно, поэтому мне не понравилось».",
    "Mariya yozadi: «Xona yorugʻ edi, lekin kechasi shovqinli edi, shuning uchun menga yoqmadi».",
    "Maria writes: «The room was light, but it was noisy at night, so I did not like it»."
   ]
  ]
 }
];
LESSON.text={
 "t": "Читаем: «Письмо от Кейт»",
 "s": [
  "Дорогая Нодира!",
  "Спасибо за письмо и за приглашение.",
  "Я очень рада!",
  "Я живу в Ташкенте и работаю в школе.",
  "В субботу у меня уроки, поэтому я приеду в воскресенье.",
  "Я приеду утром на поезде.",
  "Я хочу посмотреть город, который ты любишь.",
  "Что мне купить? Напиши, пожалуйста.",
  "Я никогда не была в Самарканде, и мне очень интересно.",
  "Желаю тебе здоровья и успехов.",
  "Скучаю!",
  "Обнимаю.",
  "До встречи!",
  "Твоя Кейт"
 ],
 "u": [
  "Aziz Nodira!",
  "Xat va taklif uchun rahmat.",
  "Juda xursandman!",
  "Men Toshkentda yashayman va maktabda ishlayman.",
  "Shanba kuni darslarim bor, shuning uchun yakshanba kuni kelaman.",
  "Ertalab poyezdda kelaman.",
  "Sen yaxshi koʻradigan shaharni koʻrmoqchiman.",
  "Men nima olay? Iltimos, yoz.",
  "Men hech qachon Samarqandda boʻlmaganman, menga juda qiziq.",
  "Senga sogʻliq va muvaffaqiyat tilayman.",
  "Sogʻinaman!",
  "Quchoqlayman.",
  "Koʻrishguncha!",
  "Sening Keyting"
 ],
 "e": [
  "Dear Nodira!",
  "Thank you for the letter and for the invitation.",
  "I am very glad!",
  "I live in Tashkent and work at a school.",
  "On Saturday I have lessons, so I will come on Sunday.",
  "I will come in the morning by train.",
  "I want to see the city that you love.",
  "What should I buy? Please write.",
  "I have never been to Samarkand, and I find it very interesting.",
  "I wish you health and success.",
  "I miss you!",
  "Hugs.",
  "See you soon!",
  "Your Kate"
 ]
};
LESSON.models=[
 {
  "ru": "Ташкент, 21 марта. Дорогая Нодира! Приглашаю тебя на праздник. Он будет в воскресенье, в шесть часов. Приезжай! Жду тебя. До встречи! Кейт",
  "uz": "Toshkent, 21-mart. Aziz Nodira! Seni bayramga taklif qilaman. U yakshanba kuni, soat oltida boʻladi. Kel! Seni kutaman. Koʻrishguncha! Keyt",
  "en": "Tashkent, March 21. Dear Nodira! I invite you to the party. It will be on Sunday, at six o'clock. Come! I am waiting for you. See you! Kate"
 },
 {
  "ru": "Уважаемые коллеги! Благодарю вас за помощь. Желаю вам здоровья и успехов. С уважением, Реза",
  "uz": "Hurmatli hamkasblar! Yordam uchun rahmat. Sizga sogʻliq va muvaffaqiyat tilayman. Hurmat bilan, Reza",
  "en": "Dear colleagues! Thank you for your help. I wish you health and success. Respectfully, Reza"
 },
 {
  "ru": "Привет из Бухары! Здесь тепло. Гостиница чистая, завтрак вкусный. Мне понравилось. Скучаю. Обнимаю! Ахмад",
  "uz": "Buxorodan salom! Bu yerda iliq. Mehmonxona toza, nonushta mazali. Menga yoqdi. Sogʻinaman. Quchoqlayman! Ahmad",
  "en": "Greetings from Bukhara! It is warm here. The hotel is clean, the breakfast is tasty. I liked it. I miss you. Hugs! Ahmad"
 }
];
