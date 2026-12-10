// Данные теории урока A1-0.1. Все тексты — {ru,uz,en}. ' после гласной в русском тексте — знак ударения.
// Русские слова-примеры — только из букв А Е К М О Т (остальное — метаязык, он переведён; список — TH.gloss).
// Узбекский — латиница 1995 (ʻ как в oʻ, gʻ); в англ. строках апострофов нет.
const T3=(ru,uz,en)=>({ru,uz,en});
LESSON.th={
 titles:{
  goal:T3("Цель урока","Darsning maqsadi","Aim of the lesson"),
  why:T3("Почему русские буквы похожи на латинские","Nega rus harflari lotin harflariga oʻxshaydi","Why Russian letters look like Latin ones"),
  letters:T3("Шесть знакомых букв","Oltita tanish harf","Six familiar letters"),
  syl:T3("Слог: согласная + гласная","Boʻgʻin: undosh + unli","The syllable: consonant + vowel"),
  closed:T3("Закрытый слог: согласная + гласная + согласная","Yopiq boʻgʻin: undosh + unli + undosh","The closed syllable: consonant + vowel + consonant"),
  words:T3("Слова урока","Dars soʻzlari","Words of the lesson"),
  read:T3("Как читать слово","Soʻzni qanday oʻqish kerak","How to read a word"),
  sit:T3("Три ситуации: класс, улица, кафе","Uch vaziyat: sinf, koʻcha, kafe","Three situations: class, street, café"),
  phr:T3("Читаем маленькие фразы","Kichik gaplarni oʻqiymiz","Reading small phrases"),
  stress:T3("Ударение","Urgʻu","Stress"),
  oe:T3("Безударные О и Е. Буква Е","Urgʻusiz О va Е. Е harfi","Unstressed О and Е. The letter Е"),
  e:T3("Буква Е","Е harfi","The letter Е"),
  kt:T3("К и Т: без «выдоха»","К va Т: «nafas»siz","К and Т: no puff of air"),
  case:T3("Прописные, строчные и письменные буквы","Bosh, kichik va yozma harflar","Capital, small and handwritten letters"),
  hand:T3("Печатные и письменные буквы","Bosma va yozma harflar","Printed and handwritten letters"),
  punct:T3("Пишем правильно","Toʻgʻri yozamiz","Writing correctly"),
  into:T3("Интонация вопроса","Savol ohangi","The melody of a question"),
  gloss:T3("Слова из заданий","Topshiriqlardagi soʻzlar","Words from the tasks"),
  mother:T3("Если сравнить с вашим языком","Ona tilingiz bilan solishtirsak","Compared with your language"),
  chk:T3("Проверьте себя","Oʻzingizni tekshiring","Check yourself"),
  next:T3("Что делать дальше","Keyin nima qilish kerak","What to do next"),
  kbd:T3("Как вводить буквы","Harflarni qanday kiritish kerak","How to type the letters"),
  nokb:T3("Что делать, если нет русской клавиатуры","Rus klaviaturasi boʻlmasa nima qilish kerak","What to do if you have no Russian keyboard")
 },
 why:[
  T3("Русский алфавит называется кириллицей. Кириллица и латиница (английский и узбекский языки) родом от греческого алфавита, поэтому часть букв выглядит одинаково.",
     "Rus alifbosi kirill alifbosi deyiladi. Kirill va lotin alifbosi (ingliz va oʻzbek tillari) yunon alifbosidan kelib chiqqan, shuning uchun baʼzi harflar bir xil koʻrinadi.",
     "The Russian alphabet is called Cyrillic. Cyrillic and the Latin alphabet (English and Uzbek) both come from the Greek alphabet, so some letters look the same."),
  T3("В этом уроке — шесть таких букв: А, Е, К, М, О, Т. Для них звуки близки к знакомым, но не одинаковы: смотрите таблицу и блок «К и Т». Позже будут буквы, которые выглядят знакомо, а читаются по-другому (В, Н, Р, С, У, Х).",
     "Bu darsda shunday oltita harf bor: А, Е, К, М, О, Т. Ularning tovushlari tanish tovushlarga yaqin, lekin bir xil emas: jadvalga va «К va Т» blokiga qarang. Keyin koʻrinishi tanish, lekin boshqacha oʻqiladigan harflar boʻladi (В, Н, Р, С, У, Х).",
     "This lesson has six such letters: А, Е, К, М, О, Т. Their sounds are close to the familiar ones, but not the same: look at the table and at the block «К and Т». Later there will be letters that look familiar but are read differently (В, Н, Р, С, У, Х).")
 ],
 // строки таблицы букв: [uz-подсказка, en-подсказка]
 letHint:[
  ["«a»: anor, bahor (ogʻizni keng oching)","«a» in «father»"],
  ["«ye»: yetti. Undoshdan keyin undosh yumshoq: tye, mye, kye","«ye» in «yes». After a consonant it makes the consonant soft: tye, mye, kye"],
  ["«k»: nafassiz (qogʻoz sinovi — pastda)","«k» without a puff of air (paper test — below)"],
  ["«m»: maktab","«m» in «mother»"],
  ["«oʻ»: oʻqituvchi, lekin choʻzmang","«o» in «more», but short"],
  ["«t»: tosh (til uchi tishlarda, nafassiz); nomi — qattiq «te»","«t»: tongue at the teeth, no puff of air; the name is a hard «te»"]
 ],
 syl:[
  T3("Слог — часть слова. В русском слове столько слогов, сколько в нём гласных букв. А, Е, О — гласные: слог строится вокруг гласной, её можно тянуть (а-а-а). К, М, Т — согласные: сами по себе слога не образуют; К и Т тянуть нельзя.",
     "Boʻgʻin — soʻzning bir qismi. Rus soʻzida unli harf nechta boʻlsa, boʻgʻin ham shuncha. А, Е, О — unlilar: boʻgʻin unli atrofida quriladi, uni choʻzib aytish mumkin (а-а-а). К, М, Т — undoshlar: ular yolgʻiz boʻgʻin hosil qilmaydi; К va Т ni choʻzib boʻlmaydi.",
     "A syllable is a part of a word. A Russian word has as many syllables as it has vowel letters. А, Е, О are vowels: a syllable is built around a vowel, and you can hold it (а-а-а). К, М, Т are consonants: on their own they do not make a syllable; К and Т cannot be held."),
  T3("Согласная + гласная = слог: к + а = ка. Читайте слог без паузы.",
     "Undosh + unli = boʻgʻin: к + а = ка. Boʻgʻinni pauzasiz oʻqing.",
     "Consonant + vowel = syllable: к + а = ка. Read a syllable without a pause.")
 ],
 closed:[
  T3("Слог может быть из трёх букв: согласная + гласная + согласная. ма + к = мак; ко + т = кот; та + м = там. Читайте без паузы. В слове «кто» две согласные подряд: произносите «кто», не «кито».",
     "Boʻgʻin uch harfdan ham iborat boʻlishi mumkin: undosh + unli + undosh. ма + к = мак; ко + т = кот; та + м = там. Pauzasiz oʻqing. «Кто» soʻzida ikki undosh ketma-ket: «кто» deb ayting, «кито» demang.",
     "A syllable can also have three letters: consonant + vowel + consonant. ма + к = мак; ко + т = кот; та + м = там. Read without a pause. In «кто» there are two consonants in a row: say «kto», not «kito».")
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
 oe:[
  T3("Читайте слова так, как они написаны. В живой речи безударные «о» и «е» меняются: ударное «о» читается [о], безударное — почти как [а]; безударное «е» — почти как [и]. Подробно — в уроках 4 и 5.",
     "Soʻzlarni yozilganidek oʻqing. Jonli nutqda urgʻusiz «о» va «е» oʻzgaradi: urgʻuli «о» [о] deb oʻqiladi, urgʻusiz «о» — deyarli [а]; urgʻusiz «е» — deyarli [и]. Batafsil — 4- va 5-darslarda.",
     "Read the words as they are written. In live speech unstressed «о» and «е» change: stressed «о» is read [о], unstressed «о» is almost [а]; unstressed «е» is almost [и]. More in lessons 4 and 5.")
 ],
 e:[
  T3("Буква «е» после согласной показывает, что согласная мягкая: «те» ≈ «tye», «ме» ≈ «mye», «ке» ≈ «kye» (язык приподнят, как для «й»). Подробно — в уроке 5. В начале слова «е» читается [ye]; в словах этого урока такого нет.",
     "«е» harfi undoshdan keyin undoshning yumshoqligini bildiradi: «те» ≈ «tye», «ме» ≈ «mye», «ке» ≈ «kye» (til «й» dagidek koʻtariladi). Batafsil — 5-darsda. Soʻz boshida «е» [ye] deb oʻqiladi; bu darsning soʻzlarida bunday holat yoʻq.",
     "The letter «е» after a consonant shows that the consonant is soft: «те» ≈ «tye», «ме» ≈ «mye», «ке» ≈ «kye» (the tongue is raised, as for «й»). More in lesson 5. At the start of a word «е» is read [ye]; there is no such case in the words of this lesson.")
 ],
 kt:[
  T3("К и Т в русском — без выдоха (без «порыва воздуха»). Проверка: поднесите к губам узкий листок бумаги; при «ка», «та» он не должен двигаться. Т произносите кончиком языка у зубов. К и Т тянуть нельзя.",
     "Rus tilida К va Т nafassiz (havo «pufagi»siz) aytiladi. Tekshirish: lablaringiz oldiga tor qogʻoz parchasini tuting; «ка», «та» deganda u qimirlamasligi kerak. Т ni til uchi bilan tishlarga tekkizib ayting. К va Т ni choʻzib boʻlmaydi.",
     "Russian К and Т have no puff of air. Test: hold a narrow strip of paper in front of your lips; on «ка», «та» it must not move. Say Т with the tip of the tongue at the teeth. К and Т cannot be held.")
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
  T3("Печатные прописные А, Е, К, М, О, Т похожи на латинские A, E, K, M, O, T. Строчные «а», «е», «о», «к» похожи на латинские a, e, o, k; строчная «м» — как маленькая M, строчная «т» — как маленькая T. В тетради строчная «о» — овал (один штрих), строчная «а» — овал и короткая линия справа (два штриха).",
     "Bosma bosh А, Е, К, М, О, Т harflari lotincha A, E, K, M, O, T ga oʻxshaydi. Kichik «а», «е», «о», «к» lotincha a, e, o, k ga oʻxshaydi; kichik «м» — kichik M kabi, kichik «т» — kichik T kabi. Daftarda kichik «о» — oval (bir chiziq), kichik «а» — oval va oʻng tomonda qisqa chiziq (ikki chiziq).",
     "The printed capitals А, Е, К, М, О, Т look like the Latin A, E, K, M, O, T. The small «а», «е», «о», «к» look like Latin a, e, o, k; small «м» is like a small M, small «т» is like a small T. In a notebook small «о» is an oval (one stroke), small «а» is an oval and a short line on the right (two strokes)."),
  T3("В рукописи строчная «т» чаще похожа на маленькую латинскую «m» (три «горки»). Не путайте с печатной «т».",
     "Qoʻlda yozilganda kichik «т» koʻpincha kichik lotincha «m» ga oʻxshaydi (uchta «tepalik»). Bosma «т» bilan adashtirmang.",
     "In handwriting small «т» often looks like a small Latin «m» (three «humps»). Do not confuse it with the printed «т».")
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
 into:[
  T3("В вопросе со словом «кто» голос идёт вниз: Кто там? Голос падает после «кто». В вопросе без такого слова голос идёт вверх: Там кот?",
     "«Кто» soʻzli savolda ovoz pastga tushadi: Кто там? Ovoz «кто» dan keyin pasayadi. Bunday soʻzsiz savolda ovoz koʻtariladi: Там кот?",
     "In a question with the word «кто» the voice goes down: Кто там? The voice falls after «кто». In a question without such a word the voice goes up: Там кот?")
 ],
 // мини-глоссарий: слова, которые встречаются в заданиях (русский метаязык)
 gloss:[
  ["буква","harf","letter"],["слог","boʻgʻin","syllable"],["слово","soʻz","word"],["предложение","gap","sentence"],
  ["имя","ism","name"],["мальчик / девочка","oʻgʻil bola / qiz bola","boy / girl"],["вывеска","peshtaxta (vyveska)","sign (over a shop)"],["меню","menyu","menu"],
  ["ряд","qator","row"],["реплика","replika (dialogdagi gap)","line (of a dialogue)"],["рамка","ramka","frame"],["ключ","kalit (javoblar)","key (answers)"],
  ["образец","namuna","model"],["прописная буква","bosh (katta) harf","capital letter"],["строчная буква","kichik harf","small letter"],["ударение","urgʻu","stress"],
  ["выберите","tanlang","choose"],["вставьте","qoʻying","put in"],["составьте","tuzing","make"],["найдите","toping","find"],
  ["прочитайте","oʻqing","read"],["напишите / выпишите","yozing / koʻchirib yozing","write / copy out"],["верно / неверно","toʻgʻri / notoʻgʻri","right / wrong"]
 ],
 mother:{
  uz:["Oʻzbek lotin yozuvida harf odatda bir xil tovushni bildiradi. Rus tilida esa unlining oʻqilishi urgʻuga bogʻliq: urgʻuli «о» — [о], urgʻusiz «о» — [а] ga yaqin, urgʻusiz «е» — [и] ga yaqin. Bu darsda hali shunday oʻqimang: yozilganidek oʻqing (batafsil 4–5-darslarda).",
      "Urgʻu istalgan boʻgʻinda boʻlishi mumkin (oʻzbek tilida koʻpincha oxirgi boʻgʻinda): «МА´ма», «ТЕ´ма» — «мамА», «темА» emas.",
      "Oʻzbekcha «k» va «q» ni aralashtirmang: rus «к» faqat [k] deb oʻqiladi. «Кот» — «kot», «qot» emas. «К» va «Т» ni nafassiz ayting.",
      "Soʻz boshidagi ikki undosh orasiga unli qoʻshmang: «кто» — «kto», «kito» emas.",
      "«е» undoshdan keyin undoshni yumshatadi: «те» ≈ «tye», «ме» ≈ «mye», «ке» ≈ «kye». «Т» harfining nomi esa qattiq: «te»."],
  en:["In Latin spelling a letter usually gives one sound. In Russian the reading of a vowel depends on stress: stressed «о» is [о], unstressed «о» is close to [а], unstressed «е» is close to [и]. Do not read this way yet: in this lesson read as written (more in lessons 4–5).",
      "The stress can be on any syllable: «МА´ма», «ТЕ´ма» — not «мамА», «темА».",
      "К and Т have no strong puff of air (see the block above).",
      "Do not add a vowel into «кто»: it is «kto», not «kito».",
      "«е» after a consonant makes it soft: «те» ≈ «tye», «ме» ≈ «mye», «ке» ≈ «kye». The name of the letter Т is hard: «te»."]
 },
 chk:[
  T3("Я знаю шесть букв: А, Е, К, М, О, Т — и прописные, и строчные.","Men oltita harfni bilaman: А, Е, К, М, О, Т — bosh va kichik shakllarini.","I know six letters: А, Е, К, М, О, Т — capital and small."),
  T3("Я читаю слоги: ка, ко, ке, ма, мо, ме, та, то, те; ак, ок, ам, ом, ат, от; мак, кот, там.","Men boʻgʻinlarni oʻqiyman: ка, ко, ке, ма, мо, ме, та, то, те; ак, ок, ам, ом, ат, от; мак, кот, там.","I read the syllables: ка, ко, ке, ма, мо, ме, та, то, те; ак, ок, ам, ом, ат, от; мак, кот, там."),
  T3("Я читаю слова урока по слогам и целиком.","Men dars soʻzlarini boʻgʻinlab va butunlay oʻqiyman.","I read the words of the lesson by syllables and as a whole."),
  T3("Я знаю: ударный слог читается громче и дольше.","Men bilaman: urgʻuli boʻgʻin kuchliroq va uzunroq oʻqiladi.","I know: the stressed syllable is read louder and longer."),
  T3("Я пишу имя с заглавной буквы и ставлю точку в конце предложения.","Men ismni bosh harf bilan yozaman va gap oxiriga nuqta qoʻyaman.","I write a name with a capital letter and put a full stop at the end of a sentence.")
 ],
 next:[
  T3("Выучите основные слова: вкладка «Словарь» → «Учить» (10 минут в день).","Asosiy soʻzlarni oʻrganing: «Lugʻat» boʻlimi → «Oʻrganish» (kuniga 10 daqiqa).","Learn the core words: the «Words» tab → «Learn» (10 minutes a day)."),
  T3("Сделайте «Тренажёр» («Микс — 20 заданий»), потом обязательные упражнения в тетрадь и тест. Упражнения с пометкой «по желанию» — если есть время.","«Trenajyor» ni bajaring («Aralash — 20 ta topshiriq»), soʻng daftarga majburiy mashqlarni va testni. «Ixtiyoriy» belgili mashqlar — vaqt boʻlsa.","Do the «Trainer» («Mix — 20 tasks»), then the required exercises for your notebook and the test. Exercises marked «optional» are for when you have time."),
  T3("Следующий урок (A1-0.2): буквы, которые выглядят как латинские, но читаются иначе: В, Н, Р, С, У, Х.","Keyingi dars (A1-0.2): lotincha harflarga oʻxshaydi, lekin boshqacha oʻqiladigan harflar: В, Н, Р, С, У, Х.","Next lesson (A1-0.2): letters that look like Latin ones but are read differently: В, Н, Р, С, У, Х.")
 ],
 kbd:T3("В тренажёре и тесте буквы нажимайте на экране («экранная клавиатура» — шесть букв урока) или печатайте на клавиатуре компьютера. Для упражнений в тетрадь клавиатура не нужна.",
  "Trenajyor va testda harflarni ekranda bosing («ekran klaviaturasi» — dars harflaridan iborat oltita tugma) yoki kompyuter klaviaturasida yozing. Daftarga mashqlar uchun klaviatura kerak emas.",
  "In the trainer and the test, tap the letters on the screen (an «on-screen keyboard» with the six letters of the lesson) or type on a computer keyboard. The notebook exercises need no keyboard."),
 nokb:[
  T3("Мини-клавиатура на экране работает всегда: русская раскладка для этого урока не нужна. Позже, когда вы будете печатать по-русски, добавьте русскую раскладку.",
     "Ekrandagi mini-klaviatura doim ishlaydi: bu dars uchun rus klaviaturasi shart emas. Keyinroq ruscha yozishda rus klaviaturasini qoʻshing.",
     "The on-screen mini keyboard always works: this lesson does not need a Russian layout. Later, when you type in Russian, add the Russian layout."),
  T3("Android: Настройки → Язык и ввод → Экранная клавиатура → Добавить клавиатуру → Русский. iPhone: Настройки → Основные → Клавиатура → Клавиатуры → Новые клавиатуры → Русская. Windows: Win + Пробел. Mac: Системные настройки → Клавиатура → Источники ввода → «+» → Русская.",
     "Android: Sozlamalar → Til va kiritish → Ekran klaviaturasi → Klaviatura qoʻshish → «Русский». iPhone: Sozlamalar → Asosiy → Klaviatura → Klaviaturalar → Yangi klaviatura → «Русская». Windows: Win + Probel. Mac: Tizim sozlamalari → Klaviatura → Kiritish manbalari → «+» → «Русская».",
     "Android: Settings → Language and input → On-screen keyboard → Add keyboard → «Русский». iPhone: Settings → General → Keyboard → Keyboards → Add New Keyboard → Russian. Windows: Win + Space. Mac: System Settings → Keyboard → Input Sources → «+» → Russian.")
 ],
 stressnote:T3("Знак ´ показывает ударную гласную. Нет знака — в слове один слог.","Belgi ´ urgʻuli unlini koʻrsatadi. Belgi yoʻq — soʻzda bitta boʻgʻin bor.","The mark ´ shows the stressed vowel. No mark — the word has one syllable.")
};
// таблицы слогов
LESSON.syl1=[["ка","ко","ке"],["ма","мо","ме"],["та","то","те"]];     // согласная + гласная
LESSON.syl2=[["ак","ок"],["ам","ом"],["ат","от"]];                    // гласная + согласная
LESSON.syl3=[["мак","кот","ток"],["том","там","так"],["как","кто"]];  // закрытые слоги и стечение
// «вывески» и «меню»: [текст на вывеске / в меню]
LESSON.signs=[["КАТОК"],["КОМЕТА"],["АТОМ"]];
LESSON.menu=[["КАКАО"],["КЕТА"]];
// маленькие фразы: [ru, uz, en]
LESSON.ph=[
 ["Там кот.","U yerda mushuk.","There is a cat there."],
 ["Там мама.","Ona u yerda.","Mum is there."],
 ["Там Том.","Tom u yerda.","Tom is there."],
 ["Кто там?","Kim u yerda?","Who is there?"],
 ["— Как? — Мама!","— Nima? — Ona!","— Pardon? — Mum!"],
 ["Там каток.","U yerda konkida uchish maydoni bor.","There is a rink there."],
 ["Там Тома.","Toma u yerda.","Toma is there."]
];
LESSON.text={t:"Читаем: «Там…»",s:["— Кто там?","— Там мама.","— Там Том?","— Там Том. Там кот."],
 u:["— Kim u yerda?","— U yerda ona.","— Tom u yerdami?","— Tom u yerda. U yerda mushuk."],
 e:["— Who is there?","— Mum is there.","— Is Tom there?","— Tom is there. A cat is there."]};
