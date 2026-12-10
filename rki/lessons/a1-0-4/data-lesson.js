// Данные теории урока A1-0.4. Все тексты — {ru,uz,en}. ' после гласной в русском тексте — знак ударения.
// Русские слова-примеры — только из 25 изученных букв (А Е К М О Т · В Н Р С У Х · Б Г Д Л П И · Ж З Ф Ц Ч Ш Щ); остальное — метаязык, он переведён.
// Узбекский — латиница 1995 (ʻ как в oʻ, gʻ); в англ. строках апострофов нет.
const T3=(ru,uz,en)=>({ru,uz,en});
LESSON.prevLetters=["А","Е","К","М","О","Т","В","Н","Р","С","У","Х","Б","Г","Д","Л","П","И"];   // буквы уроков 0.1–0.3 (числа в тексте считаются отсюда)
LESSON.th={
 titles:{
  goal:T3("Цель урока","Darsning maqsadi","Aim of the lesson"),
  why:T3("Семь новых букв","Yetti yangi harf","Seven new letters"),
  letters:T3("Буквы Ж З Ф Ц Ч Ш Щ","Ж З Ф Ц Ч Ш Щ harflari","The letters Ж З Ф Ц Ч Ш Щ"),
  hs:T3("Твёрдые и мягкие: Ж Ш Ц и Ч Щ","Qattiq va yumshoq: Ж Ш Ц va Ч Щ","Hard and soft: Ж Ш Ц and Ч Щ"),
  syl:T3("Слог: новая согласная + гласная","Boʻgʻin: yangi undosh + unli","The syllable: a new consonant + a vowel"),
  closed:T3("Слово из одного слога","Bir boʻgʻinli soʻz","A word of one syllable"),
  clus:T3("Две-три согласные рядом","Ikki-uch undosh ketma-ket","Two or three consonants together"),
  words:T3("Слова урока","Dars soʻzlari","Words of the lesson"),
  read:T3("Как читать слово","Soʻzni qanday oʻqish kerak","How to read a word"),
  sit:T3("Три ситуации: класс, улица, кафе","Uch vaziyat: sinf, koʻcha, kafe","Three situations: class, street, café"),
  phr:T3("Читаем маленькие фразы","Kichik gaplarni oʻqiymiz","Reading small phrases"),
  stress:T3("Ударение и «читаем как написано»","Urgʻu va «yozilganidek oʻqiymiz»","Stress and «read as written»"),
  case:T3("Прописные и строчные буквы","Bosh va kichik harflar","Capital and small letters"),
  hand:T3("Печатные и письменные буквы","Bosma va yozma harflar","Printed and handwritten letters"),
  punct:T3("Пишем правильно","Toʻgʻri yozamiz","Writing correctly"),
  mother:T3("Если сравнить с вашим языком","Ona tilingiz bilan solishtirsak","Compared with your language"),
  chk:T3("Проверьте себя","Oʻzingizni tekshiring","Check yourself"),
  next:T3("Что делать дальше","Keyin nima qilish kerak","What to do next"),
  kbd:T3("Как вводить буквы","Harflarni qanday kiritish kerak","How to type the letters"),
  nokb:T3("Что делать, если нет русской клавиатуры","Rus klaviaturasi boʻlmasa nima qilish kerak","What to do if you have no Russian keyboard")
 },
 // [uz-подсказка, en-подсказка] для каждой из семи букв (порядок = LESSON.letters)
 letHint:[
  ["«zh»: oʻzbekcha j emas (j = d + zh): bu yerda «d» yoʻq. Har doim qattiq","«s» in «measure», not «j» in «jam» (no «d» at the start). Always hard"],
  ["«z»: zamin","«z» in «zoo»"],
  ["«f»: fotosurat. Pastki lab yuqori tishlarga tegadi, «p» emas","«f» in «fun». The lower lip touches the upper teeth"],
  ["«t» + «s» bir tovush: «ts» (tez, ajratmang). Har doim qattiq","«ts» in «cats»: one quick sound. Always hard"],
  ["«ch»: chiroq, lekin yumshoqroq (til yassi). Har doim yumshoq","«ch» in «cheese», but softer (flat tongue). Always soft"],
  ["«sh»: shahar; til biroz orqada. Har doim qattiq","«sh» in «shop»; the tongue a little farther back. Always hard"],
  ["uzun yumshoq «sh» («shch»), ikki tovush emas. Har doim yumshoq","a long soft «sh» («shch»), not two sounds. Always soft"]
 ],
 why:[
  T3("К этому уроку вы знаете {N} букв. Теперь — ещё семь: Ж, З, Ф, Ц, Ч, Ш, Щ. С этими буквами пишутся слова «школа», «жара», «борщ», «фрукт».",
     "Bu darsgacha siz {N} ta harfni bilasiz. Endi yana yettitasi: Ж, З, Ф, Ц, Ч, Ш, Щ. Bu harflar bilan «школа», «жара», «борщ», «фрукт» soʻzlari yoziladi.",
     "By this lesson you know {N} letters. Now seven more: Ж, З, Ф, Ц, Ч, Ш, Щ. Words such as «школа», «жара», «борщ», «фрукт» are written with them."),
  T3("З, Ф, Ш и Ч знакомы по звуку: есть похожие звуки в узбекском и английском. Ж, Ц и Щ — самые необычные: смотрите таблицу и блок «Если сравнить с вашим языком».",
     "З, Ф, Ш va Ч tovushlari tanish: oʻzbek va ingliz tillarida oʻxshash tovushlar bor. Ж, Ц va Щ — eng gʻalati harflar: jadvalga va «Ona tilingiz bilan solishtirsak» blokiga qarang.",
     "The sounds of З, Ф, Ш and Ч are familiar: Uzbek and English have similar sounds. Ж, Ц and Щ are the unusual ones: see the table and the block «Compared with your language».")
 ],
 hs:[
  T3("Ж, Ш и Ц — всегда твёрдые. Ч и Щ — всегда мягкие. Это свойство самих букв: оно не зависит от слова, учить его по каждому слову не нужно. Подробно — в уроках A1-0.7 и A1-0.8.",
     "Ж, Ш va Ц — har doim qattiq. Ч va Щ — har doim yumshoq. Bu harflarning oʻz xususiyati: u soʻzga bogʻliq emas, har bir soʻz uchun alohida yodlash shart emas. Batafsil — A1-0.7 va A1-0.8 darslarida.",
     "Ж, Ш and Ц are always hard. Ч and Щ are always soft. This belongs to the letters themselves: it does not depend on the word, so you do not need to learn it word by word. More in lessons A1-0.7 and A1-0.8."),
  T3("Мягкий звук: язык приподнят к нёбу, как для «и». Твёрдый: язык ниже и дальше назад. Скажите «ш», потом «щ»: второй звук мягче и дольше.",
     "Yumshoq tovush: til tanglayga koʻtariladi, «и» dagidek. Qattiq tovush: til pastroqda va orqaroqda. «ш» ni ayting, keyin «щ» ni: ikkinchisi yumshoqroq va uzunroq.",
     "A soft sound: the tongue is raised towards the palate, as for «и». A hard sound: the tongue is lower and farther back. Say «ш», then «щ»: the second sound is softer and longer."),
  T3("З и Ф бывают и твёрдыми, и мягкими (зо — зи, фо — фи). Об этом — в уроке A1-0.7.",
     "З va Ф ham qattiq, ham yumshoq boʻladi (зо — зи, фо — фи). Bu haqda — A1-0.7 darsida.",
     "З and Ф can be both hard and soft (зо — зи, фо — фи). More in lesson A1-0.7.")
 ],
 syl:[
  T3("Новая согласная + гласная = слог: жа, ша, ча. Читайте слог без паузы. Под слогом — как он читается латиницей (приблизительно).",
     "Yangi undosh + unli = boʻgʻin: жа, ша, ча. Boʻgʻinni pauzasiz oʻqing. Boʻgʻin ostida — uning lotincha oʻqilishi (taxminan).",
     "A new consonant + a vowel = a syllable: жа, ша, ча. Read a syllable without a pause. Under each syllable — how it is read in Latin script (approximately).")
 ],
 closed:[
  T3("В слове бывает один слог. Тогда слово читается как один слог, ударного знака нет: час, жук, плащ, борщ, фрукт.",
     "Soʻzda bitta boʻgʻin boʻlishi mumkin. Unda soʻz bir boʻgʻin kabi oʻqiladi, urgʻu belgisi yoʻq: час, жук, плащ, борщ, фрукт.",
     "A word can have one syllable. Then it is read as one syllable, with no stress mark: час, жук, плащ, борщ, фрукт.")
 ],
 clus:[
  T3("В русском слове согласные часто стоят рядом: шк, чк, фр, кт, рщ. Читайте их слитно, не добавляйте гласную: шко-ла (не «ишкола»), фрукт (не «фирукт»), ру-чка.",
     "Rus soʻzida undoshlar koʻpincha ketma-ket keladi: шк, чк, фр, кт, рщ. Ularni birga oʻqing, unli qoʻshmang: шко-ла («ishkola» emas), фрукт («firukt» emas), ру-чка.",
     "In a Russian word consonants often stand together: шк, чк, фр, кт, рщ. Read them together, do not add a vowel: шко-ла (not «ishkola»), фрукт (not «firukt»), ру-чка.")
 ],
 read:[
  T3("1. Читайте по слогам: ча-шка. 2. Потом соедините слоги: чашка. 3. Прочитайте слово ещё раз целиком и громко.",
     "1. Boʻgʻinlab oʻqing: ча-шка. 2. Soʻng boʻgʻinlarni qoʻshing: чашка. 3. Soʻzni yana bir bor butunlay va ovoz chiqarib oʻqing.",
     "1. Read by syllables: ча-шка. 2. Then join the syllables: чашка. 3. Read the whole word once more, aloud."),
  T3("В таблице слов слог с ударением отмечен знаком ´: шко´-ла. Нет знака — в слове один слог (час).",
     "Soʻzlar jadvalida urgʻuli boʻgʻin ´ belgisi bilan koʻrsatilgan: шко´-ла. Belgi yoʻq — soʻzda bitta boʻgʻin bor (час).",
     "In the word table the stressed syllable has the mark ´: шко´-ла. No mark — the word has one syllable (час).")
 ],
 stress:[
  T3("Ударный слог читается громче и дольше: шко´-ла, жа-ра´. Ударение может стоять на любом слоге: запоминайте его вместе со словом.",
     "Urgʻuli boʻgʻin kuchliroq va uzunroq oʻqiladi: шко´-ла, жа-ра´. Urgʻu istalgan boʻgʻinda boʻlishi mumkin: uni soʻz bilan birga yodlang.",
     "The stressed syllable is read louder and longer: шко´-ла, жа-ра´. The stress can be on any syllable: learn it together with the word."),
  T3("Латиница под словом — чтение по буквам: читайте слова так, как они написаны. О безударных «о» и «е» — в уроке A1-0.6.",
     "Soʻz ostidagi lotincha yozuv — harflar boʻyicha oʻqilishi: soʻzlarni yozilganidek oʻqing. Urgʻusiz «о» va «е» haqida — A1-0.6 darsida.",
     "The Latin under a word is a letter-by-letter reading: read words as they are written. About unstressed «о» and «е» — in lesson A1-0.6.")
 ],
 caseTxt:[
  T3("У каждой буквы две формы: прописная (большая) и строчная (маленькая): Ж ж, З з, Ф ф, Ц ц, Ч ч, Ш ш, Щ щ.",
     "Har bir harfning ikki shakli bor: bosh (katta) va kichik: Ж ж, З з, Ф ф, Ц ц, Ч ч, Ш ш, Щ щ.",
     "Every letter has two forms: capital (big) and small: Ж ж, З з, Ф ф, Ц ц, Ч ч, Ш ш, Щ щ."),
  T3("Прописная буква нужна в начале предложения и в именах: Там школа. Зина. Фома. Жанна.",
     "Bosh harf gapning boshida va ismlarda kerak: Там школа. Зина. Фома. Жанна.",
     "A capital letter is needed at the start of a sentence and in names: Там школа. Зина. Фома. Жанна.")
 ],
 // как выглядят письменные буквы (описание словами; картинок нет)
 hand:[
  T3("Картинок в курсе пока нет, поэтому письменные буквы описаны словами. Образцы смотрите в прописях или в тетради.",
     "Kursda hozircha rasmlar yoʻq, shuning uchun yozma harflar soʻz bilan tasvirlangan. Namunalarni yozuv daftarida (propis) yoki oʻz daftaringizda koʻring.",
     "The course has no pictures yet, so handwritten letters are described in words. Look at the models in a copybook or in your notebook."),
  T3("Ж — вертикальная линия и по две косые линии по бокам: как «звезда» (три штриха). З — как цифра 3 (один штрих). Ф — овал и вертикальная линия через него; строчная «ф» высокая: она выше и ниже строки.",
     "Ж — tik chiziq va yon tomonlarda ikkitadan qiyshiq chiziq: «yulduz» kabi (uch chiziq). З — 3 raqami kabi (bir chiziq). Ф — oval va uni kesib oʻtuvchi tik chiziq; kichik «ф» baland: qatordan yuqoriga ham, pastga ham chiqadi.",
     "Ж — a vertical line and two slanted lines on each side: like a «star» (three strokes). З — like the digit 3 (one stroke). Ф — an oval and a vertical line through it; the small «ф» is tall: it goes above and below the line."),
  T3("Ш — три вертикальных штриха, соединённых внизу. Щ — то же, но с маленьким хвостиком внизу справа. Ц — две вертикальные линии, соединённые внизу, и хвостик справа внизу (как Ш без средней линии). Ч — похожа на цифру 4: короткая линия слева и длинная вертикальная справа. Строчные ц и щ с хвостиком уходят ниже строки.",
     "Ш — pastida bogʻlangan uchta tik chiziq. Щ — xuddi shunday, lekin pastki oʻng tomonda kichik dumcha bilan. Ц — pastida bogʻlangan ikkita tik chiziq va pastki oʻngda dumcha (oʻrtadagi chizigʻi yoʻq Ш kabi). Ч — 4 raqamiga oʻxshaydi: chapda qisqa chiziq va oʻngda uzun tik chiziq. Kichik ц va щ dumchasi bilan qatordan pastga tushadi.",
     "Ш — three vertical strokes joined at the bottom. Щ — the same, with a small tail at the bottom right. Ц — two vertical strokes joined at the bottom and a small tail at the bottom right (like Ш without the middle stroke). Ч — like the digit 4: a short line on the left and a long vertical line on the right. The small ц and щ go below the line with their tail."),
  T3("Не путайте: З похожа на цифру 3, а Ч — на цифру 4, но это буквы. Ш — не латинская W.",
     "Adashtirmang: З 3 raqamiga, Ч esa 4 raqamiga oʻxshaydi, lekin bular harflar. Ш — lotincha W emas.",
     "Do not mix them up: З looks like the digit 3 and Ч like the digit 4, but they are letters. Ш is not the Latin W.")
 ],
 punct:[
  T3("Предложение начинается с заглавной буквы: Там школа. Имя тоже: Зина, Фома, Жанна.",
     "Gap bosh harf bilan boshlanadi: Там школа. Ism ham: Зина, Фома, Жанна.",
     "A sentence starts with a capital letter: Там школа. A name does too: Зина, Фома, Жанна."),
  T3("В конце — точка или вопросительный знак «?»: Там зоопарк. Как там?",
     "Oxirida — nuqta yoki soʻroq belgisi «?»: Там зоопарк. Как там?",
     "At the end — a full stop or a question mark «?»: Там зоопарк. Как там?"),
  T3("В диалоге перед репликой ставят тире: — Как там? — Там жара.",
     "Dialogda gapdan oldin tire qoʻyiladi: — Как там? — Там жара.",
     "In a dialogue a dash stands before each line: — Как там? — Там жара."),
  T3("В вопросе со словом «как» (или «кто») голос идёт вниз: Как там? В вопросе без такого слова голос идёт вверх: Там зоопарк?",
     "«Как» (yoki «кто») soʻzli savolda ovoz pastga tushadi: Как там? Bunday soʻzsiz savolda ovoz koʻtariladi: Там зоопарк?",
     "In a question with the word «как» (or «кто») the voice goes down: Как там? In a question without such a word the voice goes up: Там зоопарк?")
 ],
 mother:{
  uz:["Ж: oʻzbek tilidagi «j» — [dj] kabi («jon»: d + zh). Rus «ж» — faqat «zh». «Dj» demang: «жара» — «zhara», «jara» emas.",
      "Ц: «t» va «s» ni ajratmasdan, bir tovush qilib ayting: «огурец» — «o-gu-ryets» (oxirida «ts»). Oʻzbek tilida bu tovush uchun alohida harf yoʻq; chet soʻzlarda u koʻpincha «s» bilan yoziladi (sirk, sement).",
      "Ш — oʻzbekcha «sh» ga yaqin. Ч — oʻzbekcha «ch» ga yaqin, lekin ruscha «ч» yumshoqroq: til yassiroq. Щ — uzun va yumshoq «sh»: «sh» + «ch» deb ikki tovush aytmang.",
      "Ф — pastki lab yuqori tishlarga tegadi: «p» va «h» emas («фото» — «foto»). З — «z», «с» emas.",
      "Ж, Ш, Ц — har doim qattiq; Ч, Щ — har doim yumshoq. Oʻzbek tilida bunday qoida yoʻq: shuning uchun tilni toʻgʻri qoʻyishga eʼtibor bering.",
      "Ikki-uch undosh ketma-ket: «школа» — «shkola», «ishkola» emas; «фрукт» — «frukt», «firukt» emas."],
  en:["Ж is like the «s» in «measure», not like the «j» in «jam»: there is no «d» at the start. «Жара» is «zhara», not «jara».",
      "Ц is «t» and «s» said as one quick sound: «огурец» is «o-gu-ryets» (it ends in «ts»). Do not split it into two sounds.",
      "Ш is like English «sh». Ч is like «ch» in «cheese», but softer: the tongue is flatter. Щ is a long soft «sh»: do not say «sh» + «ch» as two sounds.",
      "Ф is «f»: the lower lip touches the upper teeth («фото» is «foto»). З is «z», it is not «с».",
      "Ж, Ш and Ц are always hard; Ч and Щ are always soft. English has no such rule: pay attention to the position of the tongue.",
      "Two or three consonants together: «школа» is «shkola», not «ishkola»; «фрукт» is «frukt», not «firukt»."]
 },
 chk:[
  T3("Я знаю семь новых букв: Ж, З, Ф, Ц, Ч, Ш, Щ — и прописные, и строчные.","Men yettita yangi harfni bilaman: Ж, З, Ф, Ц, Ч, Ш, Щ — bosh va kichik shakllarini.","I know seven new letters: Ж, З, Ф, Ц, Ч, Ш, Щ — capital and small."),
  T3("Я знаю: Ж, Ш, Ц — всегда твёрдые; Ч, Щ — всегда мягкие.","Men bilaman: Ж, Ш, Ц — har doim qattiq; Ч, Щ — har doim yumshoq.","I know: Ж, Ш, Ц are always hard; Ч, Щ are always soft."),
  T3("Я читаю слоги: жа, жу, за, зо, фа, фо, ца, цу, ча, чу, ша, шу, ща, щу.","Men boʻgʻinlarni oʻqiyman: жа, жу, за, зо, фа, фо, ца, цу, ча, чу, ша, шу, ща, щу.","I read the syllables: жа, жу, за, зо, фа, фо, ца, цу, ча, чу, ша, шу, ща, щу."),
  T3("Я читаю слова урока по слогам и целиком: школа, чашка, борщ, фрукт.","Men dars soʻzlarini boʻgʻinlab va butunlay oʻqiyman: школа, чашка, борщ, фрукт.","I read the words of the lesson by syllables and as a whole: школа, чашка, борщ, фрукт."),
  T3("Я пишу имя с заглавной буквы и ставлю точку в конце предложения.","Men ismni bosh harf bilan yozaman va gap oxiriga nuqta qoʻyaman.","I write a name with a capital letter and put a full stop at the end of a sentence.")
 ],
 next:[
  T3("Выучите основные слова: вкладка «Словарь» → «Учить» (10 минут в день).","Asosiy soʻzlarni oʻrganing: «Lugʻat» boʻlimi → «Oʻrganish» (kuniga 10 daqiqa).","Learn the core words: the «Words» tab → «Learn» (10 minutes a day)."),
  T3("Сделайте «Тренажёр» («Микс — 20 заданий»), потом обязательные упражнения в тетрадь и тест. Упражнения с пометкой «по желанию» — если есть время.","«Trenajyor» ni bajaring («Aralash — 20 ta topshiriq»), soʻng daftarga majburiy mashqlarni va testni. «Ixtiyoriy» belgili mashqlar — vaqt boʻlsa.","Do the «Trainer» («Mix — 20 tasks»), then the required exercises for your notebook and the test. Exercises marked «optional» are for when you have time."),
  T3("Следующий урок (A1-0.5): буквы Э, Ю, Я, Й и Ё.","Keyingi dars (A1-0.5): Э, Ю, Я, Й va Ё harflari.","Next lesson (A1-0.5): the letters Э, Ю, Я, Й and Ё.")
 ],
 kbd:T3("В тренажёре и тесте буквы нажимайте на экране («экранная клавиатура» — все изученные буквы) или печатайте на клавиатуре компьютера. Для упражнений в тетрадь клавиатура не нужна.",
  "Trenajyor va testda harflarni ekranda bosing («ekran klaviaturasi» — hamma oʻrganilgan harflar) yoki kompyuter klaviaturasida yozing. Daftarga mashqlar uchun klaviatura kerak emas.",
  "In the trainer and the test, tap the letters on the screen (an «on-screen keyboard» with all the letters learned) or type on a computer keyboard. The notebook exercises need no keyboard."),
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
// таблицы слогов (по алфавиту букв: Ж З Ф Ц Ч Ш Щ)
LESSON.syl1=[["жа","жу"],["за","зо","зу","зи"],["фа","фо","фу","фи"],["ца","цу"],["ча","чу"],["ша","шо","шу"],["ща","щу"]];
LESSON.syl3=[["час","жук","плащ"],["борщ","фрукт"]];                    // слова из одного слога
LESSON.clusL=[["шк","школа, чашка, шапка"],["чк","ручка"],["фр, кт","фрукт"],["рщ","борщ"]];
// «вывески», «меню», «бейджи»: [текст]
LESSON.signs=[["ШКОЛА"],["ЗООПАРК"],["ФОТО"]];
LESSON.menu=[["БОРЩ"],["ОГУРЕЦ"],["ФРУКТ"]];
LESSON.badges=["ЗИНА","ФОМА","ЖАННА"];
// маленькие фразы: [ru, uz, en]
LESSON.ph=[
 ["Там школа.","U yerda maktab.","There is a school there."],
 ["Там зоопарк.","U yerda hayvonot bogʻi.","There is a zoo there."],
 ["Там зима.","U yerda qish.","It is winter there."],
 ["Там жара.","U yerda jazirama issiq.","It is hot there."],
 ["Там Зина.","Zina u yerda.","Zina is there."],
 ["Там Фома.","Foma u yerda.","Foma is there."],
 ["Как там?","U yerda qanday?","How is it there?"],
 ["Кто там?","Kim u yerda?","Who is there?"],
 ["Там плащ.","U yerda plash bor.","There is a raincoat there."],
 ["Там фото.","U yerda fotosurat bor.","There is a photo there."]
];
LESSON.text={t:"Читаем: «Как там?»",s:["— Как там?","— Там жара.","— Там зоопарк?","— Там зоопарк. Там Зина."],
 u:["— U yerda qanday?","— U yerda jazirama issiq.","— U yerda hayvonot bogʻi bormi?","— U yerda hayvonot bogʻi bor. Zina u yerda."],
 e:["— How is it there?","— It is hot there.","— Is there a zoo there?","— There is a zoo there. Zina is there."]};
