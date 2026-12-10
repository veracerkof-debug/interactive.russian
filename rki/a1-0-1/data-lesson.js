// Данные теории урока A1-0.1. Все тексты — {ru,uz,en}. ' после гласной в русском тексте — знак ударения.
// Русские слова-примеры — только из букв А Е К М О Т (остальное — метаязык, он переведён).
// Узбекский — латиница 1995 (ʻ как в oʻ, gʻ); в англ. строках апострофов нет.
const T3=(ru,uz,en)=>({ru,uz,en});
const TH={
 titles:{
  goal:T3("Цель урока","Darsning maqsadi","Aim of the lesson"),
  why:T3("Почему русские буквы похожи на латинские","Nega rus harflari lotin harflariga oʻxshaydi","Why Russian letters look like Latin ones"),
  letters:T3("Шесть знакомых букв","Oltita tanish harf","Six familiar letters"),
  syl:T3("Слог: согласная + гласная","Boʻgʻin: undosh + unli","The syllable: consonant + vowel"),
  words:T3("Слова урока","Dars soʻzlari","Words of the lesson"),
  read:T3("Как читать слово","Soʻzni qanday oʻqish kerak","How to read a word"),
  sit:T3("Три ситуации: класс, улица, кафе","Uch vaziyat: sinf, koʻcha, kafe","Three situations: class, street, café"),
  phr:T3("Читаем маленькие фразы","Kichik gaplarni oʻqiymiz","Reading small phrases"),
  stress:T3("Ударение","Urgʻu","Stress"),
  o:T3("Буква О без ударения","Urgʻusiz O harfi","The letter O without stress"),
  e:T3("Буква Е","E harfi","The letter E"),
  kt:T3("К и Т: без «выдоха»","K va T: «nafas»siz","К and Т: no puff of air"),
  case:T3("Прописные и строчные буквы","Bosh va kichik harflar","Capital and small letters"),
  hand:T3("Печатные и письменные буквы","Bosma va yozma harflar","Printed and handwritten letters"),
  punct:T3("Пишем правильно","Toʻgʻri yozamiz","Writing correctly"),
  mother:T3("Если сравнить с вашим языком","Ona tilingiz bilan solishtirsak","Compared with your language"),
  chk:T3("Проверьте себя","Oʻzingizni tekshiring","Check yourself"),
  next:T3("Что делать дальше","Keyin nima qilish kerak","What to do next"),
  kbd:T3("Как вводить буквы","Harflarni qanday kiritish kerak","How to type the letters")
 },
 why:[
  T3("Русский алфавит называется кириллицей. Кириллица и латиница (английский и узбекский языки) родом от греческого алфавита, поэтому часть букв выглядит одинаково.",
     "Rus alifbosi kirill alifbosi deyiladi. Kirill va lotin alifbosi (ingliz va oʻzbek tillari) yunon alifbosidan kelib chiqqan, shuning uchun baʼzi harflar bir xil koʻrinadi.",
     "The Russian alphabet is called Cyrillic. Cyrillic and the Latin alphabet (English and Uzbek) both come from the Greek alphabet, so some letters look the same."),
  T3("В этом уроке — шесть таких букв: А, Е, К, М, О, Т. Но одинаковый вид не значит одинаковый звук: сравнивайте звуки по таблице.",
     "Bu darsda shunday oltita harf bor: А, Е, К, М, О, Т. Lekin koʻrinishi bir xil boʻlishi tovushi ham bir xil degani emas: tovushlarni jadval boʻyicha solishtiring.",
     "This lesson has six such letters: А, Е, К, М, О, Т. But the same look does not mean the same sound: compare the sounds in the table.")
 ],
 // строки таблицы букв: [uz-подсказка, en-подсказка]
 letHint:[
  ["«a»: ota, ona","«a» in «father»"],
  ["«ye»: yetti; «e»: elak","«ye» in «yes»; «e» in «bed»"],
  ["«k»: kitob (без сильного выдоха)","«k» in «sky» (no puff of air)"],
  ["«m»: maktab","«m» in «mother»"],
  ["«oʻ»: oʻqituvchi (приблизительно)","«o» in «more» (short; approximately)"],
  ["«t»: tosh (язык у зубов)","«t» in «stop» (tongue at the teeth)"]
 ],
 syl:[
  T3("Слог — часть слова. В русском слове столько слогов, сколько в нём гласных букв. А, Е, О — гласные: их можно тянуть. К, М, Т — согласные: их тянуть нельзя.",
     "Boʻgʻin — soʻzning bir qismi. Rus soʻzida unli harf nechta boʻlsa, boʻgʻin ham shuncha. А, Е, О — unlilar: ularni choʻzib aytish mumkin. К, М, Т — undoshlar: ularni choʻzib boʻlmaydi.",
     "A syllable is a part of a word. A Russian word has as many syllables as it has vowel letters. А, Е, О are vowels: you can sing them. К, М, Т are consonants: you cannot sing them."),
  T3("Согласная + гласная = слог: к + а = ка. Читайте слог без паузы.",
     "Undosh + unli = boʻgʻin: к + а = ка. Boʻgʻinni pauzasiz oʻqing.",
     "Consonant + vowel = syllable: к + а = ка. Read a syllable without a pause.")
 ],
 read:[
  T3("1. Читайте по слогам: ко-ме-та. 2. Потом соедините слоги: комета. 3. Прочитайте слово ещё раз целиком и громко.",
     "1. Boʻgʻinlab oʻqing: ко-ме-та. 2. Soʻng boʻgʻinlarni qoʻshing: комета. 3. Soʻzni yana bir bor butunlay va ovoz chiqarib oʻqing.",
     "1. Read by syllables: ко-ме-та. 2. Then join the syllables: комета. 3. Read the whole word once more, aloud."),
  T3("В таблице слов слог с ударением отмечен знаком ´: ко-ме´-та. Нет знака — в слове один слог (кот).",
     "Soʻzlar jadvalida urgʻuli boʻgʻin ´ belgisi bilan koʻrsatilgan: ко-ме´-та. Belgi yoʻq — soʻzda bitta boʻgʻin bor (кот).",
     "In the word table the stressed syllable has the mark ´: ко-ме´-та. No mark — the word has one syllable (кот).")
 ],
 stress:[
  T3("Ударный слог читается громче и дольше: ма´-ма, ко-ме´-та. Ударение в русском слове может стоять на любом слоге, поэтому запоминайте его вместе со словом.",
     "Urgʻuli boʻgʻin kuchliroq va uzunroq oʻqiladi: ма´-ма, ко-ме´-та. Rus soʻzida urgʻu istalgan boʻgʻinda boʻlishi mumkin, shuning uchun uni soʻz bilan birga yodlang.",
     "The stressed syllable is read louder and longer: ма´-ма, ко-ме´-та. In a Russian word the stress can be on any syllable, so learn it together with the word.")
 ],
 o:[
  T3("Без ударения «о» в живой речи звучит почти как «а»: коме´та звучит как «камета». Подробно — в уроке 4. Сейчас читайте «о» как «о».",
     "Urgʻusiz «о» jonli nutqda deyarli «а» kabi eshitiladi: коме´та «камета» kabi eshitiladi. Batafsil — 4-darsda. Hozircha «о» ni «о» deb oʻqing.",
     "Without stress «о» sounds almost like «а» in live speech: коме´та sounds like «камета». More in lesson 4. For now read «о» as «о».")
 ],
 e:[
  T3("После согласной «е» читается как «е» (te, me, ke) и делает согласную мягкой. Мягкость подробно — в уроке 5. Без ударения «е» звучит почти как «и»: кета´ звучит как «кита».",
     "Undoshdan keyin «е» «е» deb oʻqiladi (te, me, ke) va undoshni yumshatadi. Yumshoqlik haqida batafsil — 5-darsda. Urgʻusiz «е» deyarli «и» kabi eshitiladi: кета´ «кита» kabi eshitiladi.",
     "After a consonant «е» is read as «е» (te, me, ke) and makes the consonant soft. Softness is explained in lesson 5. Without stress «е» sounds almost like «и»: кета´ sounds like «кита»."),
  T3("В начале слова и после гласной «е» читается как [ye]. В словах этого урока такого нет.",
     "Soʻz boshida va unlidan keyin «е» [ye] deb oʻqiladi. Bu darsning soʻzlarida bunday holat yoʻq.",
     "At the start of a word and after a vowel «е» is read [ye]. There is no such case in the words of this lesson.")
 ],
 kt:[
  T3("К и Т в русском — без сильного выдоха: как «k» в английском sky и «t» в stop, а не как в key и top. Т произносите кончиком языка у зубов.",
     "Rus tilida К va Т kuchli nafassiz aytiladi: inglizcha sky dagi «k» va stop dagi «t» kabi, key va top dagi kabi emas. Т ni til uchi bilan tishlarga tekkizib ayting.",
     "Russian К and Т have no strong puff of air: like «k» in sky and «t» in stop, not like in key and top. Say Т with the tip of the tongue at the teeth.")
 ],
 caseTxt:[
  T3("У каждой буквы две формы: прописная (большая) и строчная (маленькая): А а, Е е, К к, М м, О о, Т т.",
     "Har bir harfning ikki shakli bor: bosh (katta) va kichik: А а, Е е, К к, М м, О о, Т т.",
     "Every letter has two forms: capital (big) and small: А а, Е е, К к, М м, О о, Т т."),
  T3("Прописная буква нужна в начале предложения и в именах: Там кот. Том. Тома.",
     "Bosh harf gapning boshida va ismlarda kerak: Там кот. Том. Тома.",
     "A capital letter is needed at the start of a sentence and in names: Там кот. Том. Тома.")
 ],
 // как выглядят письменные буквы (описание словами; картинок нет)
 hand:[
  T3("Картинок в курсе пока нет, поэтому письменные буквы описаны словами. Образцы смотрите в прописях или в тетради.",
     "Kursda hozircha rasmlar yoʻq, shuning uchun yozma harflar soʻz bilan tasvirlangan. Namunalarni yozuv daftarida (propis) yoki oʻz daftaringizda koʻring.",
     "The course has no pictures yet, so handwritten letters are described in words. Look at the models in a copybook or in your notebook."),
  T3("А а, Е е, К к, М м, О о — прописные и строчные похожи на латинские A a, E e, K k, M m, O o. Строчная «о» — круг; строчная «а» — круг с чёрточкой справа.",
     "А а, Е е, К к, М м, О о — bosh va kichik shakllari lotincha A a, E e, K k, M m, O o ga oʻxshaydi. Kichik «о» — aylana; kichik «а» — oʻng tomonida chiziqchasi bor aylana.",
     "А а, Е е, К к, М м, О о — the capital and small forms look like Latin A a, E e, K k, M m, O o. Small «о» is a circle; small «а» is a circle with a short line on the right."),
  T3("Т — прописная, как латинская T. В рукописи строчная «т» похожа на маленькую латинскую «m». Не путайте: «т» — это звук [t].",
     "Т — bosh harf, lotincha T kabi. Qoʻlda yozilganda kichik «т» kichik lotincha «m» ga oʻxshaydi. Adashtirmang: «т» — [t] tovushi.",
     "Т is the capital, like Latin T. In handwriting small «т» looks like a small Latin «m». Do not mix them up: «т» is the sound [t].")
 ],
 punct:[
  T3("Предложение начинается с заглавной буквы: Там кот. Имя тоже: Том, Тома.",
     "Gap bosh harf bilan boshlanadi: Там кот. Ism ham: Том, Тома.",
     "A sentence starts with a capital letter: Там кот. A name does too: Том, Тома."),
  T3("В конце — точка или вопросительный знак «?»: Там мама. Кто там?",
     "Oxirida — nuqta yoki soʻroq belgisi «?»: Там мама. Кто там?",
     "At the end — a full stop or a question mark «?»: Там мама. Кто там?"),
  T3("В диалоге перед репликой ставят тире: — Кто там? — Мама.",
     "Dialogda gapdan oldin tire qoʻyiladi: — Кто там? — Мама.",
     "In a dialogue a dash stands before each line: — Кто там? — Мама."),
  T3("Том (имя) и том (часть книги) читаются одинаково. Имя пишем с заглавной буквы: Том.",
     "Том (ism) va том (kitobning jildi) bir xil oʻqiladi. Ismni bosh harf bilan yozamiz: Том.",
     "Том (a name) and том (a volume of a book) are read the same. A name is written with a capital letter: Том.")
 ],
 mother:{
  uz:["Rus tilida harflar deyarli har doim bir xil oʻqiladi: ma-ma, ka-tok. Lekin urgʻu istalgan boʻgʻinda boʻlishi mumkin (oʻzbek tilida koʻpincha oxirgi boʻgʻinda).",
      "Oʻzbekcha «k» va «q» ni aralashtirmang: rus «к» faqat [k] deb oʻqiladi, «q» tovushi rus tilida yoʻq.",
      "Rus unlilari qisqa va aniq: «о» ni «oʻ» yoki «ou» kabi choʻzmang."],
  en:["Russian letters are read almost the same way every time: unlike English «a» in cat, cake and car. But the stress can be on any syllable, so learn it with each word.",
      "Russian vowels are short and clear: do not turn «о» into «ou» as in «go», and do not turn «е» into «ey» as in «they».",
      "К, Т have no strong puff of air (see the block above)."]
 },
 chk:[
  T3("Я знаю шесть букв: А, Е, К, М, О, Т — и прописные, и строчные.","Men oltita harfni bilaman: А, Е, К, М, О, Т — bosh va kichik shakllarini.","I know six letters: А, Е, К, М, О, Т — capital and small."),
  T3("Я читаю слоги: ка, ко, ке, ма, мо, ме, та, то, те и ак, ок, ек, ам, ом, ем, ат, от, ет.","Men boʻgʻinlarni oʻqiyman: ка, ко, ке, ма, мо, ме, та, то, те va ак, ок, ек, ам, ом, ем, ат, от, ет.","I read the syllables: ка, ко, ке, ма, мо, ме, та, то, те and ак, ок, ек, ам, ом, ем, ат, от, ет."),
  T3("Я читаю слова урока по слогам и целиком.","Men dars soʻzlarini boʻgʻinlab va butunlay oʻqiyman.","I read the words of the lesson by syllables and as a whole."),
  T3("Я знаю: ударный слог читается громче и дольше.","Men bilaman: urgʻuli boʻgʻin kuchliroq va uzunroq oʻqiladi.","I know: the stressed syllable is read louder and longer."),
  T3("Я пишу имя с заглавной буквы и ставлю точку в конце предложения.","Men ismni bosh harf bilan yozaman va gap oxiriga nuqta qoʻyaman.","I write a name with a capital letter and put a full stop at the end of a sentence.")
 ],
 next:[
  T3("Выучите слова: вкладка «Словарь» → «Учить» (10 минут в день).","Soʻzlarni oʻrganing: «Словарь» boʻlimi → «Учить» (kuniga 10 daqiqa).","Learn the words: the «Словарь» tab → «Учить» (10 minutes a day)."),
  T3("Сделайте «Тренажёр» («Микс — 20 заданий»), потом упражнения в тетрадь и тест.","«Тренажёр» ni bajaring («Микс — 20 заданий»), soʻng daftarga mashqlar va testni.","Do the «Тренажёр» («Микс — 20 заданий»), then the exercises for your notebook and the test."),
  T3("Следующий урок (A1-0.2): буквы, которые выглядят как латинские, но читаются иначе: В, Н, Р, С, У, Х.","Keyingi dars (A1-0.2): lotincha harflarga oʻxshaydi, lekin boshqacha oʻqiladigan harflar: В, Н, Р, С, У, Х.","Next lesson (A1-0.2): letters that look like Latin ones but are read differently: В, Н, Р, С, У, Х.")
 ],
 kbd:T3("В тренажёре и тесте буквы нажимайте на экране («экранная клавиатура» — шесть букв урока). Для упражнений в тетрадь клавиатура не нужна. Позже, когда вы будете печатать по-русски, добавьте русскую раскладку: Настройки → Язык и ввод → Добавить клавиатуру → Русский.",
  "Trenajyor va testda harflarni ekranda bosing («ekran klaviaturasi» — dars harflaridan iborat oltita tugma). Daftarga mashqlar uchun klaviatura kerak emas. Keyinroq ruscha yozishda rus klaviaturasini qoʻshing: Sozlamalar → Til va kiritish → Klaviatura qoʻshish → Русский.",
  "In the trainer and the test, tap the letters on the screen (an «on-screen keyboard» with the six letters of the lesson). The notebook exercises need no keyboard. Later, when you type in Russian, add the Russian layout: Settings → Language and input → Add keyboard → Русский."),
 stressnote:T3("Знак ´ показывает ударную гласную. Нет знака — в слове один слог.","Belgi ´ urgʻuli unlini koʻrsatadi. Belgi yoʻq — soʻzda bitta boʻgʻin bor.","The mark ´ shows the stressed vowel. No mark — the word has one syllable.")
};
// таблицы слогов
const SYL1=[["ка","ко","ке"],["ма","мо","ме"],["та","то","те"]];     // согласная + гласная
const SYL2=[["ак","ок","ек"],["ам","ом","ем"],["ат","от","ет"]];     // гласная + согласная
// «вывески» и «меню»: [текст на вывеске, слово урока без ударения, ситуация]
const SIGNS=[["КАТОК"],["КОМЕТА"],["АТОМ"]];
const MENU=[["КАКАО"],["КЕТА"],["МАК"]];
// маленькие фразы: [ru, uz, en]
const PH=[
 ["Там кот.","U yerda mushuk.","There is a cat there."],
 ["Там мама.","Ona u yerda.","Mum is there."],
 ["Там Том.","Tom u yerda.","Tom is there."],
 ["Кто там?","Kim u yerda?","Who is there?"],
 ["Как? Так.","Qanday? Shunday.","How? Like this."],
 ["Там каток.","U yerda konki maydoni bor.","There is a skating rink there."],
 ["Там Тома.","Toma u yerda.","Toma is there."]
];
const TEXT={t:"Читаем: «Там…»",s:["— Кто там? — Мама.","— Там кот. Там Том.","— Как? — Так."],
 u:["— Kim u yerda? — Ona.","— U yerda mushuk. U yerda Tom.","— Qanday? — Shunday."],
 e:["— Who is there? — Mum.","— There is a cat there. Tom is there.","— How? — Like this."]};
