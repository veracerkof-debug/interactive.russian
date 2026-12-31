// Данные урока A2-12.3 «Безличные: мне нужно, у меня болит, идёт дождь» (итог модуля A2-12 «Кто'-то и никто»): диалоги, ситуации, текст «Данил дома», образцы. Упражнения — ex-a.js, ex-b.js, ex-c.js.
// Русский текст — без знаков ударения (кроме подписей реплик): знак подставляется при показе (LESSON.stress в meta-l0.js). Узбекский — латиница 1995 (ʻ как в oʻ, gʻ); -mi слитно.
// Граница знаний: слова A1-0 … A2-11.6 и слова этого урока; «кто'-то», «что'-нибудь», «никто не», «ничего не» даны только готовыми моделями («из модуля»). Единая формула модуля (дословно в теории): «Кто́-то — не зна́ю кто. Никто́ не зна́ет — нет никого́. Мне на́до, мне хо́лодно.»
// Герои (канон docs/rki-geroi): Алишер 12 и Нодира 21 (Самарканд; брат и сестра; Нодира — студентка), Ахмад 22 (Самарканд, студент, друг Нодиры), Кейт 24 (Ташкент, учительница английского), Данил 6 (Ташкент; живёт с мамой Ларисой и бабушкой; рисует машины), Лариса Пак 38 (врач-педиатр, мама Данила). Безымянный: врач.
{const AL=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.dlg=[
 {
  "t": "Диалог 1. Дома",
  "l": [
   ["Алише'р: ","Нодира, мне плохо. У меня болит горло.","Nodira, holim yomon. Tomogʻim ogʻriyapti.","Nodira, I feel bad. My throat hurts."],
   ["Ноди'ра: ","Тебе холодно?","Sovuq qotyapsanmi?","Are you cold?"],
   ["Алише'р: ","Нет, мне жарко. И мне трудно говорить.","Yoʻq, menga issiq. Gapirish ham menga qiyin.","No, I am hot. And it is hard for me to talk."],
   ["Ноди'ра: ","Тебе нужно отдохнуть. Тебе нельзя гулять.","Senga dam olish kerak. Sayr qilish mumkin emas.","You need to rest. You must not go out."],
   ["Алише'р: ","Но мне скучно!","Lekin men zerikyapman!","But I am bored!"],
   ["Ноди'ра: ","Мне надо идти в университет. Вечером придёт Ахмад, и тебе будет весело.","Menga universitetga borish kerak. Kechqurun Ahmad keladi va sen xursand boʻlasan.","I have to go to the university. In the evening Ahmad will come, and you will have fun."]
  ]
 },
 {
  "t": "Диалог 2. У врача",
  "l": [
   ["Врач: ","Здравствуйте. Что у вас болит?","Assalomu alaykum. Sizda nima ogʻriyapti?","Hello. What hurts?"],
   ["Кейт: ","Здравствуйте. У меня болит горло, и мне трудно говорить.","Assalomu alaykum. Tomogʻim ogʻriyapti va gapirish menga qiyin.","Hello. My throat hurts, and it is hard for me to talk."],
   ["Врач: ","Голова болит?","Boshingiz ogʻriyaptimi?","Does your head hurt?"],
   ["Кейт: ","Нет, голова не болит. Но мне холодно.","Yoʻq, boshim ogʻrimayapti. Lekin menga sovuq.","No, my head does not hurt. But I am cold."],
   ["Врач: ","Вам нужно лекарство. Вам нужно отдохнуть. Вам нельзя говорить много.","Sizga dori kerak. Sizga dam olish kerak. Koʻp gapirish sizga mumkin emas.","You need medicine. You need to rest. You must not talk much."],
   ["Кейт: ","Спасибо.","Rahmat.","Thank you."]
  ]
 },
 {
  "t": "Диалог 3. Погода",
  "l": [
   ["Ахма'д: ","Нодира, привет! Какая погода?","Nodira, salom! Ob-havo qanday?","Hi, Nodira! What is the weather like?"],
   ["Ноди'ра: ","Сегодня холодно, идёт дождь. Дома тепло.","Bugun sovuq, yomgʻir yogʻyapti. Uyda iliq.","Today it is cold, it is raining. At home it is warm."],
   ["Ахма'д: ","Вчера было жарко. А завтра будет тепло?","Kecha issiq edi. Ertaga iliq boʻladimi?","Yesterday it was hot. And will it be warm tomorrow?"],
   ["Ноди'ра: ","Не знаю. Мне надо читать. Мне трудно, но интересно.","Bilmayman. Menga oʻqish kerak. Menga qiyin, lekin qiziq.","I do not know. I have to read. It is hard for me, but interesting."],
   ["Ахма'д: ","В комнате светло и тихо?","Xonada yorugʻ va tinchmi?","Is it light and quiet in the room?"],
   ["Ноди'ра: ","Да. Нам будет легко читать вместе.","Ha. Birga oʻqisak bizga oson boʻladi.","Yes. It will be easy for us to read together."]
  ]
 }
];
LESSON.dlg.forEach(d=>d.l.forEach(r=>{r[0]=AL(r[0])}));
}
LESSON.sit=[
 {
  "t": "Мне надо… Ему нельзя…",
  "l": [
   ["Алишер болеет. Ему нельзя гулять. Ему нужно отдохнуть.","Alisher kasal. Unga sayr qilish mumkin emas. Unga dam olish kerak.","Alisher is ill. He must not go out. He needs to rest."],
   ["Нодире надо идти в университет. Ей нужно читать.","Nodiraga universitetga borish kerak. Unga oʻqish kerak.","Nodira has to go to the university. She needs to read."]
  ]
 },
 {
  "t": "Мне холодно… Ей весело…",
  "l": [
   ["На улице идёт снег. Данилу холодно. Дома ему тепло.","Koʻchada qor yogʻyapti. Danilga sovuq. Uyda unga iliq.","It is snowing outside. Danil is cold. At home he is warm."],
   ["Данил рисует машины. Ему интересно. Вечером бабушка читает ему книгу, и ему весело.","Danil mashinalar chizadi. Unga qiziq. Kechqurun buvisi unga kitob oʻqib beradi va u xursand.","Danil draws cars. He finds it interesting. In the evening his grandmother reads him a book, and he has fun."]
  ]
 },
 {
  "t": "У меня болит… Идёт дождь…",
  "l": [
   ["У Кейт болит горло. Ей трудно говорить. Голова у неё не болит.","Keytning tomogʻi ogʻriyapti. Unga gapirish qiyin. Boshi ogʻrimayapti.","Kate has a sore throat. It is hard for her to talk. Her head does not hurt."],
   ["Сегодня идёт дождь. Вчера было холодно. Завтра будет тепло.","Bugun yomgʻir yogʻyapti. Kecha sovuq edi. Ertaga iliq boʻladi.","It is raining today. Yesterday it was cold. Tomorrow it will be warm."]
  ]
 }
];
LESSON.text={
 "t": "Читаем: «Данил дома»",
 "s": [
  "Данил — мальчик.",
  "Ему шесть лет.",
  "Он живёт в Ташкенте с мамой Ларисой и бабушкой.",
  "Сегодня на улице холодно, идёт снег.",
  "Данил хочет гулять, но ему нельзя.",
  "У него болит горло.",
  "Мама Лариса — врач.",
  "Ей надо идти на работу.",
  "Она говорит: «Тебе нужно отдохнуть».",
  "Данилу скучно.",
  "Он рисует машины.",
  "Вечером бабушка читает ему книгу.",
  "Ему весело.",
  "Завтра будет тепло."
 ],
 "u": [
  "Danil — bola.",
  "Uning yoshi oltida.",
  "U Toshkentda onasi Larisa va buvisi bilan yashaydi.",
  "Bugun koʻchada sovuq, qor yogʻyapti.",
  "Danil sayr qilmoqchi, lekin unga mumkin emas.",
  "Uning tomogʻi ogʻriyapti.",
  "Onasi Larisa — shifokor.",
  "Unga ishga borish kerak.",
  "U aytadi: «Senga dam olish kerak».",
  "Danil zerikyapti.",
  "U mashinalar chizadi.",
  "Kechqurun buvisi unga kitob oʻqib beradi.",
  "U xursand.",
  "Ertaga iliq boʻladi."
 ],
 "e": [
  "Danil is a little boy.",
  "He is six years old.",
  "He lives in Tashkent with his mother Larisa and his grandmother.",
  "Today it is cold outside, it is snowing.",
  "Danil wants to go out, but he must not.",
  "He has a sore throat.",
  "His mother Larisa is a doctor.",
  "She has to go to work.",
  "She says: «You need to rest».",
  "Danil is bored.",
  "He draws cars.",
  "In the evening his grandmother reads him a book.",
  "He is having fun.",
  "Tomorrow it will be warm."
 ]
};
LESSON.models=[
 {
  "ru": "Мне надо идти. Тебе нужно отдохнуть. Ему нельзя гулять. Нам можно.",
  "uz": "Menga ketish kerak. Senga dam olish kerak. Unga sayr qilish mumkin emas. Bizga mumkin.",
  "en": "I have to go. You need to rest. He must not go out. We may."
 },
 {
  "ru": "Мне холодно. Ей жарко. Нам весело. Им скучно. Мне трудно говорить. Мне легко читать.",
  "uz": "Menga sovuq. Unga issiq. Biz xursandmiz. Ular zerikyapti. Gapirish menga qiyin. Oʻqish menga oson.",
  "en": "I am cold. She is hot. We are having fun. They are bored. It is hard for me to talk. It is easy for me to read."
 },
 {
  "ru": "У меня болит голова. У него болят зубы. Идёт дождь. Идёт снег. Здесь темно. Вчера было холодно. Завтра будет жарко.",
  "uz": "Boshim ogʻriyapti. Uning tishlari ogʻriyapti. Yomgʻir yogʻyapti. Qor yogʻyapti. Bu yerda qorongʻi. Kecha sovuq edi. Ertaga issiq boʻladi.",
  "en": "My head hurts. His teeth hurt. It is raining. It is snowing. It is dark here. Yesterday it was cold. Tomorrow it will be hot."
 }
];
