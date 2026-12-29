// Данные урока A1-11.3 «Скажите, давайте» (модуль A1-11 «Планы»): диалоги, ситуации, текст «Кейт на вокзале», образцы. Упражнения — ex-a.js, ex-b.js, ex-c.js.
// Русский текст — без знаков ударения: знак подставляется при показе (LESSON.stress в meta-l0.js). Узбекский — латиница 1995 (ʻ как в oʻ, gʻ); -mi слитно.
// Граница знаний: слова A1-0 … A1-10.4 и слова этого урока; повелительное — только готовыми формулами «Скажите, …», «Дайте, …», «Давайте + инфинитив» (и парой для «ты»: скажи, дай, давай); «Можно + инфинитив?»; будущее время, вид, дательный падеж существительных не используются; цен и расписаний нет.
// Герои (канон docs/rki-geroi): Кейт 24 (Ташкент, учительница английского; любит путешествия и фотографию), Мария 23 (Ташкент, студентка-экономист), Нодира 21 (Самарканд, студентка; рисует, читает), Алишер 12 (Самарканд, школьник; футбол, фотографирует телефоном), Ахмад 22 (Самарканд, студент; путешествия, фотография); Пассажир и Кассир без имени.
// Колорит: двуязычие — русский на вокзале и в магазине (docs/rki-geroi/uzbekistan-obshchee.md, «ДА» 7 в narody/uzbek.md); вежливое обращение к старшим — aka, opa (narody/uzbek.md, [Б]); «Marhamat!» и чай с хлебом гостю (narody/uzbek.md, «ДА» 1). Названий вокзалов, поездов и улиц нет.
LESSON.dlg=[
 {
  "t": "Диалог 1. На вокзале",
  "l": [
   ["Кейт: ","Извините, скажите, пожалуйста, где касса?","Kechirasiz, iltimos, ayting, kassa qayerda?","Excuse me, please tell me, where is the ticket office?"],
   ["Пассажир: ","Касса там, налево.","Kassa u yerda, chap tomonda.","The ticket office is over there, on the left."],
   ["Кейт: ","Спасибо! И скажите, пожалуйста, где платформа?","Rahmat! Yana ayting, iltimos, platforma qayerda?","Thank you! And please tell me, where is the platform?"],
   ["Пассажир: ","Платформа там: прямо, потом направо.","Platforma u yerda: toʻgʻri, keyin oʻngga.","The platform is over there: straight on, then to the right."],
   ["Кейт: ","Повторите, пожалуйста, ещё раз.","Iltimos, yana bir marta takrorlang.","Please repeat it once more."],
   ["Пассажир: ","Прямо, потом направо. Платформа рядом.","Toʻgʻri, keyin oʻngga. Platforma yaqin.","Straight on, then to the right. The platform is near."]
  ]
 },
 {
  "t": "Диалог 2. У кассы",
  "l": [
   ["Кейт: ","Здравствуйте! Дайте, пожалуйста, билет в Самарканд.","Assalomu alaykum! Iltimos, menga Samarqandga bilet bering.","Hello! Please give me a ticket to Samarkand."],
   ["Кассир: ","Подождите, пожалуйста. Одну минуту.","Iltimos, kuting. Bir daqiqa.","Please wait. Just a moment."],
   ["Кейт: ","Хорошо. Можно ждать здесь?","Yaxshi. Bu yerda kutsam boʻladimi?","Fine. May I wait here?"],
   ["Кассир: ","Да, можно. Вот билет. Вагон 5, место 10.","Ha, boʻladi. Mana bilet. 5-vagon, 10-oʻrin.","Yes, you may. Here is the ticket. Carriage 5, seat 10."],
   ["Кейт: ","Спасибо! Скажите, пожалуйста, где вагон 5?","Rahmat! Ayting, iltimos, 5-vagon qayerda?","Thank you! Please tell me, where is carriage 5?"],
   ["Кассир: ","Вагон 5 на платформе.","5-vagon platformada.","Carriage 5 is on the platform."]
  ]
 },
 {
  "t": "Диалог 3. Нодира, Ахмад и Алишер дома",
  "l": [
   ["Алишер: ","Ахмад, давайте фотографировать!","Ahmad aka, keling, suratga olamiz!","Ahmad, let's take photos!"],
   ["Ахмад: ","Давай! Нодира, давай фотографировать!","Mayli! Nodira, qani, suratga olamiz!","Come on! Nodira, let's take photos!"],
   ["Нодира: ","Нет, давайте рисовать! Алишер, дай, пожалуйста, альбом.","Yoʻq, keling, rasm chizamiz! Alisher, iltimos, albomni ber.","No, let's draw! Alisher, please give me the album."],
   ["Алишер: ","Вот альбом, Нодира.","Mana albom, Nodira.","Here is the album, Nodira."],
   ["Ахмад: ","Нодира, дай, пожалуйста, чай.","Nodira, iltimos, choy ber.","Nodira, please give me some tea."],
   ["Нодира: ","Вот чай и хлеб. Пожалуйста!","Mana choy va non. Marhamat!","Here are tea and bread. Please!"],
   ["Ахмад: ","Спасибо!","Rahmat!","Thank you!"]
  ]
 }
];
LESSON.sit=[
 {
  "t": "Скажите, пожалуйста, …?",
  "l": [
   ["Скажите, пожалуйста, где касса? Скажите, пожалуйста, где платформа? Скажите, пожалуйста, сколько стоит билет? Скажите, пожалуйста, который час?","Ayting, iltimos, kassa qayerda? Ayting, iltimos, platforma qayerda? Ayting, iltimos, bilet qancha turadi? Ayting, iltimos, soat necha?","Please tell me, where is the ticket office? Please tell me, where is the platform? Please tell me, how much is a ticket? Please tell me, what time is it?"],
   ["Извините, скажите, пожалуйста, как пройти на вокзал? Повторите, пожалуйста, ещё раз.","Kechirasiz, ayting, iltimos, vokzalga qanday borsam boʻladi? Iltimos, yana bir marta takrorlang.","Excuse me, please tell me how to get to the station. Please repeat it once more."],
   ["Скажи, пожалуйста, где парк. Скажи, пожалуйста, который час. (другу)","Ayt, iltimos, bogʻ qayerda. Ayt, iltimos, soat necha. (doʻstga)","Tell me, please, where the park is. Tell me, please, what time it is. (to a friend)"]
  ]
 },
 {
  "t": "Дайте, пожалуйста, …",
  "l": [
   ["Дайте, пожалуйста, билет. Дайте, пожалуйста, воду. Дайте, пожалуйста, газету. Дайте, пожалуйста, карту.","Iltimos, bilet bering. Iltimos, suv bering. Iltimos, gazeta bering. Iltimos, xarita bering.","Please give me a ticket. Please give me water. Please give me a newspaper. Please give me a map."],
   ["Дай, пожалуйста, чай. Дай, пожалуйста, альбом. Дай, пожалуйста, книгу. (другу)","Iltimos, choy ber. Iltimos, albomni ber. Iltimos, kitobni ber. (doʻstga)","Give me tea, please. Give me the album, please. Give me the book, please. (to a friend)"],
   ["Подождите, пожалуйста. Одну минуту. Помогите, пожалуйста!","Iltimos, kuting. Bir daqiqa. Iltimos, yordam bering!","Please wait. Just a moment. Please help!"]
  ]
 },
 {
  "t": "Давайте … Можно …?",
  "l": [
   ["Давай читать! Давай гулять! Давайте пить чай! Давайте сидеть здесь!","Qani, oʻqiymiz! Qani, sayr qilamiz! Keling, choy ichamiz! Keling, bu yerda oʻtiramiz!","Let's read! Let's walk! Let's drink tea! Let's sit here!"],
   ["— Можно сидеть здесь? — Да, можно. — Можно фотографировать? — Нет, нельзя.","— Bu yerda oʻtirsam boʻladimi? — Ha, boʻladi. — Suratga olsam boʻladimi? — Yoʻq, mumkin emas.","— May I sit here? — Yes, you may. — May I take photos? — No, you must not."]
  ]
 }
];
LESSON.text={
 "t": "Читаем: «Кейт на вокзале»",
 "s": [
  "Меня зовут Кейт. Сегодня я на вокзале. Мне нужно ехать в Самарканд.",
  "Я говорю: «Извините, скажите, пожалуйста, где касса?» Пассажир говорит: «Касса там».",
  "У кассы я говорю: «Дайте, пожалуйста, билет в Самарканд». Кассир говорит: «Подождите, пожалуйста. Одну минуту».",
  "Потом кассир говорит: «Вот билет. Вагон 5, место 10». Я говорю: «Спасибо!»",
  "Мне нравится вокзал. Здесь можно ждать и читать."
 ],
 "u": [
  "Mening ismim Keyt. Bugun men vokzaldaman. Menga Samarqandga borish kerak.",
  "Men aytaman: «Kechirasiz, iltimos, ayting, kassa qayerda?» Yoʻlovchi aytadi: «Kassa u yerda».",
  "Kassada men aytaman: «Iltimos, Samarqandga bilet bering». Kassir aytadi: «Iltimos, kuting. Bir daqiqa».",
  "Keyin kassir aytadi: «Mana bilet. 5-vagon, 10-oʻrin». Men aytaman: «Rahmat!»",
  "Menga vokzal yoqadi. Bu yerda kutish va oʻqish mumkin."
 ],
 "e": [
  "My name is Kate. Today I am at the station. I need to go to Samarkand.",
  "I say: «Excuse me, please tell me, where is the ticket office?» A passenger says: «The ticket office is over there».",
  "At the ticket office I say: «Please give me a ticket to Samarkand». The cashier says: «Please wait. Just a moment».",
  "Then the cashier says: «Here is the ticket. Carriage 5, seat 10». I say: «Thank you!»",
  "I like the station. Here you can wait and read."
 ]
};
LESSON.models=[
 {
  "ru": "— Здравствуйте! Дайте, пожалуйста, билет в Ташкент. — Подождите, пожалуйста. Одну минуту. — Хорошо. Спасибо!",
  "uz": "— Assalomu alaykum! Iltimos, Toshkentga bilet bering. — Iltimos, kuting. Bir daqiqa. — Yaxshi. Rahmat!",
  "en": "— Hello! Please give me a ticket to Tashkent. — Please wait. Just a moment. — Fine. Thank you!"
 },
 {
  "ru": "— Извините, скажите, пожалуйста, где вокзал? — Вокзал там, прямо. — Повторите, пожалуйста, ещё раз. — Прямо. — Спасибо!",
  "uz": "— Kechirasiz, ayting, iltimos, vokzal qayerda? — Vokzal u yerda, toʻgʻri. — Iltimos, yana bir marta takrorlang. — Toʻgʻri. — Rahmat!",
  "en": "— Excuse me, please tell me, where is the station? — The station is over there, straight on. — Please repeat it once more. — Straight on. — Thank you!"
 },
 {
  "ru": "Алишер, давай читать! Давай гулять в парке! Нодира, дай, пожалуйста, книгу. Давайте пить чай!",
  "uz": "Alisher, qani, oʻqiymiz! Qani, parkda sayr qilamiz! Nodira, iltimos, kitobni ber. Keling, choy ichamiz!",
  "en": "Alisher, let's read! Let's walk in the park! Nodira, give me the book, please. Let's drink tea!"
 }
];
