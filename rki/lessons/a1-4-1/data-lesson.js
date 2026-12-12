// Данные урока A1-4.1: диалоги, ситуации, текст, таблицы правил, образцы. Упражнения — ex-a.js, ex-b.js, ex-c.js.
// Правила: русский текст — без знаков ударения (знак ставится при показе по словарю урока, LESSON.stress.extra). Узбекский — латиница 1995 (ʻ как в oʻ, gʻ; ʼ как в feʼl); -mi слитно, -chi через дефис.
// Граница знаний: слова A1-0, A1-1.1–1.5, A1-2.1–2.8, A1-3.1–3.6 и 13 слов этого урока (почта … кабинет). Падеж не объясняется: слово «где?» + «в / на» + слово с -е — готовая модель по группам слов.
// Герои (по базе docs/rki-geroi): Анна (15, Ташкент), Ахмад, Нодира, Алишер, Мария, Кейт, Лариса (врач), Саша (брат Анны, 5). Возраст не называется.
LESSON.dlg=[
 {t:"Диалог 1. Где ты?",l:[
  ["— ","Привет, Ахмад! Где ты?","Salom, Ahmad! Sen qayerdasan?","Hi, Ahmad! Where are you?"],
  ["— ","Привет, Нодира! Я на вокзале. А ты?","Salom, Nodira! Men vokzaldaman. Sen-chi?","Hi, Nodira! I am at the station. And you?"],
  ["— ","Я в аптеке. А где Анна?","Men dorixonadaman. Anna qayerda?","I am at the pharmacy. And where is Anna?"],
  ["— ","Анна в библиотеке. А Кейт?","Anna kutubxonada. Keyt-chi?","Anna is in the library. And Kate?"],
  ["— ","Кейт на уроке.","Keyt darsda.","Kate is at a lesson."]]},
 {t:"Диалог 2. Где ты работаешь?",l:[
  ["— ","Лариса, где ты работаешь?","Larisa, sen qayerda ishlaysan?","Larisa, where do you work?"],
  ["— ","Я работаю в больнице. А ты?","Men kasalxonada ishlayman. Sen-chi?","I work in a hospital. And you?"],
  ["— ","Я работаю на почте. А где работает твоя мама?","Men pochtada ishlayman. Sening onang qayerda ishlaydi?","I work at the post office. And where does your mum work?"],
  ["— ","Она работает в аптеке.","U dorixonada ishlaydi.","She works at a pharmacy."]]},
 {t:"Диалог 3. Где мой телефон?",l:[
  ["— ","Анна, где мой телефон?","Anna, mening telefonim qayerda?","Anna, where is my phone?"],
  ["— ","Твой телефон на столе. А твоя тетрадь в сумке.","Sening telefoning stol ustida. Daftaring esa sumkada.","Your phone is on the table. And your notebook is in the bag."],
  ["— ","Хорошо. А где мама?","Yaxshi. Onam qayerda?","Good. And where is mum?"],
  ["— ","Мама на кухне. Папа на балконе.","Onamiz oshxonada. Dadamiz balkonda.","Mum is in the kitchen. Dad is on the balcony."]]}
];
LESSON.sit=[
 {t:"В городе",l:[["Нодира в аптеке. Ахмад на вокзале.","Nodira dorixonada. Ahmad vokzalda.","Nodira is at the pharmacy. Ahmad is at the station."],["Лариса в больнице. Она не на почте.","Larisa kasalxonada. U pochtada emas.","Larisa is in the hospital. She is not at the post office."]]},
 {t:"Дома",l:[["Мама на кухне. Папа на балконе.","Onam oshxonada. Dadam balkonda.","Mum is in the kitchen. Dad is on the balcony."],["Брат в спальне. Он читает книгу.","Ukam yotoq xonada. U kitob oʻqiyapti.","My brother is in the bedroom. He is reading a book."]]},
 {t:"В школе",l:[["Кейт в классе. Она на уроке.","Keyt sinfda. U darsda.","Kate is in the classroom. She is at the lesson."],["Тетрадь в сумке. Ручка на столе.","Daftar sumkada. Ruchka stol ustida.","The notebook is in the bag. The pen is on the table."]]},
 {t:"Где кошка и чай?",l:[["Картина на стене. Кошка на диване.","Rasm devorda. Mushuk divanda.","The picture is on the wall. The cat is on the sofa."],["Молоко в холодильнике. Чай на столе.","Sut muzlatkichda. Choy stol ustida.","The milk is in the fridge. The tea is on the table."]]}
];
LESSON.text={t:"Читаем: «Наша квартира»",
 s:["Меня зовут Анна. Это наша квартира. Это кухня. Мама на кухне. Она дома.","Это балкон. Папа на балконе. Он отдыхает.","Это спальня. Брат Саша в спальне. Он играет.","Это коридор. В коридоре стена. На стене картина.","А я в школе. Я на уроке."],
 u:["Mening ismim Anna. Bu bizning kvartiramiz. Bu oshxona. Onam oshxonada. U uyda.","Bu balkon. Dadam balkonda. U dam olyapti.","Bu yotoq xona. Ukam Sasha yotoq xonada. U oʻynayapti.","Bu koridor. Koridorda devor bor. Devorda rasm.","Men esa maktabdaman. Men darsdaman."],
 e:["My name is Anna. This is our flat. This is the kitchen. Mum is in the kitchen. She is at home.","This is the balcony. Dad is on the balcony. He is resting.","This is the bedroom. My brother Sasha is in the bedroom. He is playing.","This is the corridor. In the corridor there is a wall. On the wall there is a picture.","And I am at school. I am at a lesson."]};
// вопрос — ответ: [вопрос, ответ, uz, en]
LESSON.askRows=[
 ["Где Анна?","Анна в школе.","Anna qayerda? — Anna maktabda.","Where is Anna? — Anna is at school."],
 ["Где мама?","Мама на кухне.","Onam qayerda? — Onam oshxonada.","Where is mum? — Mum is in the kitchen."],
 ["Где телефон?","Телефон на столе.","Telefon qayerda? — Telefon stol ustida.","Where is the phone? — The phone is on the table."]
];
// правило «слово → где?»: [род, слово, «где?», uz, en]
LESSON.ruleRows=[
 ["он (согласная)","парк","в парке","park → parkda","park → in the park"],
 ["он (согласная)","вокзал","на вокзале","vokzal → vokzalda","railway station → at the station"],
 ["она (-а)","школа","в школе","maktab → maktabda","school → at school"],
 ["она (-а)","почта","на почте","pochta → pochtada","post office → at the post office"],
 ["она (-я)","кухня","на кухне","oshxona → oshxonada","kitchen → in the kitchen"],
 ["оно (-о)","кресло","на кресле","kreslo → kresloda","armchair → on the armchair"]
];
// слова, которые не меняются: [слово, где?, uz, en]
LESSON.fixed=[
 ["кафе","в кафе","kafe → kafeda","café → in the café"],
 ["метро","в метро","metro → metroda","metro → on the metro"],
 ["кино","в кино","kino → kinoda","cinema → at the cinema"]
];
// «в» и «на»: готовые сочетания по группам
LESSON.vList=["в школе","в классе","в аптеке","в библиотеке","в больнице","в театре","в магазине","в банке","в парке","в городе","в комнате","в спальне","в кабинете","в университете","в сумке","в холодильнике"];
LESSON.naList=["на столе","на стуле","на диване","на полке","на стене","на кресле","на балконе","на кухне","на почте","на вокзале","на остановке","на улице","на уроке","на работе","на стадионе"];
// пары, которые нужно запомнить: [слово, где?]
LESSON.pairs=[["почта","на почте"],["вокзал","на вокзале"],["кухня","на кухне"],["улица","на улице"],["урок","на уроке"],["работа","на работе"],["остановка","на остановке"],["стадион","на стадионе"]];
// ошибки: [неверно, верно]
LESSON.errRows=[
 ["в школа","в школе"],
 ["на кухня","на кухне"],
 ["в вокзале","на вокзале"],
 ["на аптеке","в аптеке"],
 ["школе в","в школе"]
];
// итоговое задание: образцы рассказа «Где мы?»
LESSON.models=[
 {ru:"Меня зовут Анна. Я в школе. Я не на кухне, а в классе. Мама работает в больнице. Папа на работе.",uz:"Mening ismim Anna. Men maktabdaman. Men oshxonada emas, sinfdaman. Onam kasalxonada ishlaydi. Dadam ishda.",en:"My name is Anna. I am at school. I am not in the kitchen, I am in the classroom. Mum works in a hospital. Dad is at work."},
 {ru:"Это моя квартира. Это кухня. Мама на кухне. Это балкон. Папа на балконе. Это спальня. Брат в спальне.",uz:"Bu mening kvartiram. Bu oshxona. Onam oshxonada. Bu balkon. Dadam balkonda. Bu yotoq xona. Akam yotoq xonada.",en:"This is my flat. This is the kitchen. Mum is in the kitchen. This is the balcony. Dad is on the balcony. This is the bedroom. My brother is in the bedroom."}
];
