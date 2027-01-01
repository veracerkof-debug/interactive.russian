// Данные урока B1-2.1 «Где? Куда? Откуда?» (модуль B1-2 «Предлоги и значения падежей»): диалоги, ситуации, текст «Нодира едет в Бухару», образцы. Упражнения — ex-a.js, ex-b.js, ex-c.js.
// Русский текст — без знаков ударения (кроме подписей реплик): знак подставляется при показе (LESSON.stress в meta-l0.js). Узбекский — латиница 1995 (ʻ как в oʻ, gʻ); -mi слитно.
// Граница знаний: слова A1-0 … B1-1.5 и слова этого урока; формы слов-мест — только формы таблиц урока (где? куда? откуда?: школа, работа, врач, Ташкент, дом и др.). Спорное не вводится: «на Украине», «в аэропорту», «в саду», «со станции».
// Единая формула модуля (дословно в теории): «Где́? Куда́? Отку́да? — в, на, из, с, у, к, от. Когда́? — че́рез, за, до, по́сле. Почему́? — из-за́, благодаря́, для.»
// Герои (канон docs/rki-geroi): Нодира 21 и Ахмад 22 (Самарканд; студенты — друзья; учатся в разных вузах), Кейт 24 (Ташкент, учительница английского), Реза 34 (Тегеран → Ташкент, переводчик), Алишер 12 (школьник). Безымянный: сотрудник поликлиники.
{const AL=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.dlg=[
 {
  "t": "Диалог 1. На вокзале",
  "l": [
   ["Ахма'д: ","Нодира, привет! Ты где?","Nodira, salom! Sen qayerdasan?","Hi, Nodira! Where are you?"],
   ["Ноди'ра: ","Привет! Я на вокзале. Я еду в Бухару на конференцию.","Salom! Men vokzaldaman. Men Buxoroga konferensiyaga ketyapman.","Hi! I am at the station. I am going to Bukhara for a conference."],
   ["Ахма'д: ","А я ещё на факультете. Потом я иду на почту, а потом на вокзал. Я тоже еду в Бухару!","Men esa hali fakultetdaman. Keyin pochtaga, keyin vokzalga boraman. Men ham Buxoroga ketyapman!","And I am still at the faculty. Then I go to the post office, and then to the station. I am going to Bukhara too!"],
   ["Ноди'ра: ","Хорошо. Я жду тебя на вокзале. Позвони мне вечером из гостиницы. Пока!","Yaxshi. Men seni vokzalda kutaman. Kechqurun mehmonxonadan menga qoʻngʻiroq qil. Hozircha!","OK. I am waiting for you at the station. Call me in the evening from the hotel. Bye!"]
  ]
 },
 {
  "t": "Диалог 2. В поликлинике",
  "l": [
   ["Кейт: ","Здравствуйте! Я пришла к врачу на приём.","Assalomu alaykum! Men shifokor qabuliga keldim.","Hello! I have come to the doctor for an appointment."],
   ["Сотру'дник: ","Здравствуйте! Сейчас врач в лаборатории. Через десять минут он придёт из лаборатории. Можно ждать в коридоре.","Assalomu alaykum! Hozir shifokor laboratoriyada. Oʻn daqiqadan keyin u laboratoriyadan keladi. Koridorda kutish mumkin.","Hello! The doctor is in the laboratory now. In ten minutes he will come from the laboratory. You can wait in the corridor."],
   ["Кейт: ","Спасибо! Я подожду. После приёма я иду с Нодирой на рынок.","Rahmat! Men kutaman. Qabuldan keyin Nodira bilan bozorga boraman.","Thank you! I will wait. After the appointment I am going to the market with Nodira."]
  ]
 },
 {
  "t": "Диалог 3. Где? Куда? Откуда?",
  "l": [
   ["Кейт: ","Ахмад, ты можешь мне помочь? Как правильно: «в работе» или «на работе»?","Ahmad, menga yordam bera olasanmi? Qaysi biri toʻgʻri: «в работе» yoki «на работе»?","Ahmad, can you help me? Which is right: «в работе» or «на работе»?"],
   ["Ахма'д: ","«На работе». Я на работе, иду на работу, иду с работы. А школа: я в школе, иду в школу, иду из школы.","«На работе». Men ishdaman, ishga ketyapman, ishdan kelyapman. Maktab esa: men maktabdaman, maktabga ketyapman, maktabdan kelyapman.","«На работе». I am at work, I go to work, I come from work. And school: I am at school, I go to school, I come from school."],
   ["Кейт: ","Значит, «в» — «из», а «на» — «с»?","Demak, «в» — «из», «на» esa — «с»?","So «в» goes with «из», and «на» goes with «с»?"],
   ["Ахма'д: ","Да! И ещё люди: я у врача, иду к врачу, иду от врача.","Ha! Yana odamlar: men shifokorning oldidaman, shifokorning oldiga ketyapman, shifokorning oldidan kelyapman.","Yes! And people too: I am at the doctor's, I go to the doctor, I come from the doctor."],
   ["Кейт: ","Теперь понятно! Я смотрю на вопрос: где? куда? откуда?","Endi tushunarli! Men savolga qarayman: qayerda? qayerga? qayerdan?","Now it is clear! I look at the question: where? where to? where from?"]
  ]
 }
];
LESSON.dlg.forEach(d=>d.l.forEach(r=>{r[0]=AL(r[0])}));
}
LESSON.sit=[
 {
  "t": "Где? В школе, на работе, у врача",
  "l": [
   ["Алишер в школе. Он идёт из школы домой. Его мама на работе. Она идёт с работы домой.","Alisher maktabda. U maktabdan uyga ketyapti. Uning onasi ishda. U ishdan uyga ketyapti.","Alisher is at school. He goes home from school. His mother is at work. She goes home from work."],
   ["Кейт у врача. Потом она идёт от врача на рынок.","Keyt shifokorning oldida. Keyin u shifokorning oldidan bozorga ketadi.","Kate is at the doctor's. Then she goes from the doctor to the market."]
  ]
 },
 {
  "t": "Куда? В город, на вокзал, к другу",
  "l": [
   ["Реза едет из Ташкента в Бухару. Он идёт из офиса на вокзал.","Reza Toshkentdan Buxoroga ketyapti. U ofisdan vokzalga boradi.","Reza is going from Tashkent to Bukhara. He goes from the office to the station."],
   ["Ахмад идёт к другу. Друг живёт в центре го'рода.","Ahmad doʻstinikiga ketyapti. Doʻsti shahar markazida yashaydi.","Ahmad is going to a friend. The friend lives in the city centre."]
  ]
 },
 {
  "t": "Откуда? Из дома, с факультета, от подруги",
  "l": [
   ["Нодира идёт с факультета. Она возвращается из университета домой. Вечером она идёт от подруги.","Nodira fakultetdan ketyapti. U universitetdan uyga qaytyapti. Kechqurun u dugonasinikidan ketadi.","Nodira is leaving the faculty. She is coming back home from the university. In the evening she leaves a friend's place."],
   ["Кейт из Лондона, а сейчас она в Ташкенте. Реза из Тегерана, а сейчас он тоже в Ташкенте.","Keyt Londondan, hozir esa Toshkentda. Reza Tehrondan, hozir u ham Toshkentda.","Kate is from London, and now she is in Tashkent. Reza is from Tehran, and now he is in Tashkent too."]
  ]
 }
];
LESSON.text={
 "t": "Читаем: «Нодира едет в Бухару»",
 "s": [
  "Нодира — студентка. Она живёт в Самарканде.",
  "В пятницу она едет в Бухару на конференцию.",
  "Утром Нодира идёт из дома на факультет, а с факультета — на почту.",
  "С почты она идёт на рынок и в магазин.",
  "Потом она идёт на вокзал.",
  "На вокзале она ждёт Ахмада: Ахмад тоже едет в Бухару.",
  "Ахмад идёт с факультета на вокзал пешком.",
  "Поезд идёт из Самарканда в Бухару.",
  "В Бухаре студенты идут в гостиницу, а потом на конференцию.",
  "Вечером они идут с конференции в кафе.",
  "Из Бухары они возвращаются домой в воскресенье.",
  "С вокзала Нодира идёт домой."
 ],
 "u": [
  "Nodira — talaba. U Samarqandda yashaydi.",
  "Juma kuni u konferensiyaga Buxoroga ketadi.",
  "Ertalab Nodira uydan fakultetga boradi, fakultetdan esa pochtaga.",
  "Pochtadan u bozorga va doʻkonga boradi.",
  "Keyin u vokzalga boradi.",
  "Vokzalda u Ahmadni kutadi: Ahmad ham Buxoroga ketadi.",
  "Ahmad fakultetdan vokzalga piyoda boradi.",
  "Poyezd Samarqanddan Buxoroga ketadi.",
  "Buxoroda talabalar mehmonxonaga, keyin konferensiyaga boradi.",
  "Kechqurun ular konferensiyadan kafega boradi.",
  "Buxorodan ular yakshanba kuni uyga qaytadi.",
  "Vokzaldan Nodira uyga boradi."
 ],
 "e": [
  "Nodira is a student. She lives in Samarkand.",
  "On Friday she goes to Bukhara for a conference.",
  "In the morning Nodira goes from home to the faculty, and from the faculty to the post office.",
  "From the post office she goes to the market and to a shop.",
  "Then she goes to the station.",
  "At the station she waits for Ahmad: Ahmad is also going to Bukhara.",
  "Ahmad walks from the faculty to the station.",
  "The train goes from Samarkand to Bukhara.",
  "In Bukhara the students go to a hotel, and then to the conference.",
  "In the evening they go from the conference to a cafe.",
  "On Sunday they come back home from Bukhara.",
  "From the station Nodira goes home."
 ]
};
LESSON.models=[
 {
  "ru": "Я в школе. Я иду в школу. Я иду из школы. Я на работе. Я иду на работу. Я иду с работы. Я у врача. Я иду к врачу. Я иду от врача.",
  "uz": "Men maktabdaman. Men maktabga ketyapman. Men maktabdan kelyapman. Men ishdaman. Men ishga ketyapman. Men ishdan kelyapman. Men shifokorning oldidaman. Men shifokorning oldiga ketyapman. Men shifokorning oldidan kelyapman.",
  "en": "I am at school. I am going to school. I am coming from school. I am at work. I am going to work. I am coming from work. I am at the doctor's. I am going to the doctor. I am coming from the doctor."
 },
 {
  "ru": "Я в Ташкенте. Я еду в Ташкент. Я еду из Ташкента. Я в России. Я еду в Россию. Я еду из России. Я дома. Я иду домой. Я иду из дома.",
  "uz": "Men Toshkentdaman. Men Toshkentga ketyapman. Men Toshkentdan kelyapman. Men Rossiyadaman. Men Rossiyaga ketyapman. Men Rossiyadan kelyapman. Men uydaman. Men uyga ketyapman. Men uydan ketyapman.",
  "en": "I am in Tashkent. I am going to Tashkent. I am coming from Tashkent. I am in Russia. I am going to Russia. I am coming from Russia. I am at home. I am going home. I am leaving home."
 }
];
