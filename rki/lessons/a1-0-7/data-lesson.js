// Данные теории урока A1-0.7. Все тексты — {ru,uz,en}. ' после гласной — знак ударения.
// Русские слова-примеры — только из букв уроков 0.1–0.5 и Ь (остальное — метаязык, он переведён; список — TH.gloss).
// Знак мягкости в записи звука и чтения — ′ (не апостроф, чтобы не путать со знаком ударения).
// Узбекский — латиница 1995 (ʻ как в oʻ, gʻ); -mi слитно.
const T3=(ru,uz,en)=>({ru,uz,en});
LESSON.th={
 titles:{
  goal:T3("Цель урока","Darsning maqsadi","Aim of the lesson"),
  hs:T3("Твёрдые и мягкие согласные","Qattiq va yumshoq undoshlar","Hard and soft consonants"),
  vow:T3("Как гласная буква показывает мягкость","Unli harf yumshoqlikni qanday koʻrsatadi","How a vowel letter shows softness"),
  always:T3("Всегда твёрдые и всегда мягкие","Doim qattiq va doim yumshoq","Always hard and always soft"),
  soft:T3("Мягкий знак Ь","Yumshoq belgi Ь","The soft sign Ь"),
  pairs:T3("Мягкость меняет слово","Yumshoqlik soʻzni oʻzgartiradi","Softness changes the word"),
  how:T3("Как читать слово","Soʻzni qanday oʻqish kerak","How to read a word"),
  write:T3("Как писать Ь","Ь ni qanday yozish kerak","How to write Ь"),
  syl:T3("Ь и слоги","Ь va boʻgʻinlar","Ь and syllables"),
  words:T3("Слова урока","Dars soʻzlari","Words of the lesson"),
  sit:T3("Три ситуации: класс, улица, кафе","Uch vaziyat: sinf, koʻcha, kafe","Three situations: class, street, café"),
  phr:T3("Читаем маленькие фразы","Kichik gaplarni oʻqiymiz","Reading small phrases"),
  gloss:T3("Слова из заданий","Topshiriqlardagi soʻzlar","Words from the tasks"),
  mother:T3("Если сравнить с вашим языком","Ona tilingiz bilan solishtirsak","Compared with your language"),
  chk:T3("Проверьте себя","Oʻzingizni tekshiring","Check yourself"),
  next:T3("Что делать дальше","Keyin nima qilish kerak","What to do next"),
  kbd:T3("Как вводить буквы","Harflarni qanday kiritish kerak","How to type the letters"),
  nokb:T3("Что делать, если нет русской клавиатуры","Rus klaviaturasi boʻlmasa nima qilish kerak","What to do if you have no Russian keyboard")
 },
 hs:[
  T3("В русском языке большинство согласных бывают твёрдыми и мягкими. Это два разных звука, поэтому «та» и «тя» — разные слоги. Чтобы сказать мягкую согласную, поднимите середину языка к нёбу, как для «й» (как в начале слова «yes»), и сразу скажите гласную: тя, ня, ля, дя, ря. Это один слог, а не «т + й + а». Знак ′ после буквы в квадратных скобках значит «мягкая»: [т′].",
     "Rus tilida koʻpchilik undoshlar qattiq va yumshoq boʻladi. Bu ikki xil tovush, shuning uchun «та» va «тя» — turli boʻgʻinlar. Yumshoq undoshni aytish uchun tilning oʻrtasini tanglayga koʻtaring, «й» dagidek, va darrov unlini ayting: тя, ня, ля, дя, ря. Bu bitta boʻgʻin, «т + й + а» emas. Kvadrat qavs ichida harfdan keyingi ′ belgisi «yumshoq» degani: [т′].",
     "Most Russian consonants come in two kinds: hard and soft. They are two different sounds, so «та» and «тя» are different syllables. To say a soft consonant, lift the middle of your tongue towards the palate, as for «й» (the «y» in «yes»), and say the vowel at once: тя, ня, ля, дя, ря. It is one syllable, not «т + й + а». The mark ′ after a letter in square brackets means «soft»: [т′]."),
  T3("Почему так? Русскому письму не нужны две разные буквы для [т] и [т′]. Мягкость «записана» в следующей букве: смотрите вправо.",
     "Nega bunday? Rus yozuvida [т] va [т′] uchun ikki xil harf kerak emas. Yumshoqlik keyingi harfda «yozilgan»: oʻngga qarang.",
     "Why is it so? Russian writing does not need two different letters for [т] and [т′]. The softness is «written» in the next letter: look to the right.")
 ],
 // пары: [буква, твёрдый слог, мягкий слог]
 pairs5:[["т","та","тя"],["н","на","ня"],["л","ла","ля"],["д","да","дя"],["р","ра","ря"]],
 // гласные: [твёрдый слог, мягкий слог]
 vows:[["та","тя"],["то","тё"],["ту","тю"],["тэ","те"],["","ти"]],
 vow:[
  T3("Согласная пишется одной буквой, а её мягкость показывает следующая гласная буква. После твёрдой согласной пишут А, О, У, Э. После мягкой — Я, Ё, Ю, Е, И. Это пары: А — Я, О — Ё, У — Ю, Э — Е.",
     "Undosh bir harf bilan yoziladi, uning yumshoqligini keyingi unli harf koʻrsatadi. Qattiq undoshdan keyin А, О, У, Э yoziladi. Yumshoq undoshdan keyin — Я, Ё, Ю, Е, И. Bular juftliklar: А — Я, О — Ё, У — Ю, Э — Е.",
     "A consonant is written with one letter, and the next vowel letter shows its softness. After a hard consonant we write А, О, У, Э. After a soft one — Я, Ё, Ю, Е, И. These are the pairs: А — Я, О — Ё, У — Ю, Э — Е."),
  T3("Буква И тоже показывает мягкость: ти, ни, ли, ди, ри. Её твёрдая пара будет в уроке A1-0.8.",
     "И harfi ham yumshoqlikni koʻrsatadi: ти, ни, ли, ди, ри. Uning qattiq jufti A1-0.8 darsida boʻladi.",
     "The letter И also shows softness: ти, ни, ли, ди, ри. Its hard pair comes in lesson A1-0.8.")
 ],
 always:[
  T3("Три согласные всегда твёрдые: Ж, Ш, Ц. Три всегда мягкие: Ч, Щ, Й. Пар у них нет, и гласная после них мягкость не меняет (вы уже видели их в уроках A1-0.4 и A1-0.5; про «жи, ши» — урок A1-0.8).",
     "Uchta undosh doim qattiq: Ж, Ш, Ц. Uchtasi doim yumshoq: Ч, Щ, Й. Ularning juftlari yoʻq, va ulardan keyingi unli yumshoqlikni oʻzgartirmaydi (ularni A1-0.4 va A1-0.5 darslarida koʻrgansiz; «жи, ши» haqida — A1-0.8 darsi).",
     "Three consonants are always hard: Ж, Ш, Ц. Three are always soft: Ч, Щ, Й. They have no pairs, and the vowel after them does not change their softness (you saw them in lessons A1-0.4 and A1-0.5; about «жи, ши» — lesson A1-0.8).")
 ],
 soft:[
  T3("Мягкий знак Ь — буква, но у неё нет звука. Она показывает: согласная перед ней мягкая. В слове «день» 4 буквы, но 3 звука: [д′эн′].",
     "Yumshoq belgi Ь — harf, lekin uning tovushi yoʻq. U oʻzidan oldingi undosh yumshoq ekanini koʻrsatadi. «День» soʻzida 4 ta harf, lekin 3 ta tovush: [д′эн′].",
     "The soft sign Ь is a letter, but it has no sound. It shows that the consonant before it is soft. The word «день» has 4 letters but 3 sounds: [д′эн′]."),
  T3("Ь стоит после согласной: в конце слова (день, мать, соль, пять, семь) и в середине перед другой согласной (письмо, мальчик). Слово никогда не начинается с Ь, и после гласной Ь не бывает.",
     "Ь undoshdan keyin turadi: soʻz oxirida (день, мать, соль, пять, семь) va oʻrtasida boshqa undoshdan oldin (письмо, мальчик). Soʻz hech qachon Ь bilan boshlanmaydi, unlidan keyin ham Ь boʻlmaydi.",
     "Ь stands after a consonant: at the end of a word (день, мать, соль, пять, семь) and in the middle before another consonant (письмо, мальчик). A word never starts with Ь, and Ь never follows a vowel."),
  T3("В слове «дочь» Ч и так всегда мягкая, поэтому Ь здесь звук не меняет. Просто запомните: «дочь» пишется с Ь.",
     "«Дочь» soʻzida Ч baribir doim yumshoq, shuning uchun bu yerda Ь tovushni oʻzgartirmaydi. Shunchaki eslab qoling: «дочь» Ь bilan yoziladi.",
     "In the word «дочь» Ч is always soft anyway, so Ь does not change the sound here. Just remember: «дочь» is written with Ь."),
  T3("Нет Ь — согласная в конце слова твёрдая: угол, лук, брат.",
     "Ь yoʻq — soʻz oxiridagi undosh qattiq: угол, лук, брат.",
     "No Ь — the consonant at the end of a word is hard: угол, лук, брат.")
 ],
 // слова для таблицы «буквы — звуки»: [слово, число звуков]
 snd:[["день",3],["мать",3],["соль",3],["пять",3],["письмо",5],["мальчик",6],["учитель",6],["словарь",6]],
 pairsT:[
  T3("Мягкость меняет слово. Читайте внимательно: угол (burchak) — уголь (koʻmir); лук (piyoz) — люк (lyuk); вес (ogʻirlik) — весь (butun).",
     "Yumshoqlik soʻzni oʻzgartiradi. Diqqat bilan oʻqing: угол (burchak) — уголь (koʻmir); лук (piyoz) — люк (lyuk); вес (ogʻirlik) — весь (butun).",
     "Softness changes the word. Read carefully: угол (corner) — уголь (coal); лук (onion) — люк (hatch); вес (weight) — весь (all, whole).")
 ],
 how:[
  T3("1. Найдите согласную. 2. Посмотрите на букву справа: Ь, Я, Ё, Ю, Е или И — согласная мягкая; А, О, У, Э, конец слова или другая согласная без Ь (в словах этого урока) — согласная твёрдая (Ж, Ш, Ц всегда твёрдые, Ч, Щ всегда мягкие). 3. Читайте согласную и гласную как один слог. 4. Ь не читайте: звука нет.",
     "1. Undoshni toping. 2. Oʻng tomondagi harfga qarang: Ь, Я, Ё, Ю, Е yoki И — undosh yumshoq; А, О, У, Э, soʻz oxiri yoki Ь siz boshqa undosh (shu dars soʻzlarida) — undosh qattiq (Ж, Ш, Ц doim qattiq, Ч, Щ doim yumshoq). 3. Undosh va unlini bir boʻgʻin qilib oʻqing. 4. Ь ni oʻqimang: tovushi yoʻq.",
     "1. Find the consonant. 2. Look at the letter on the right: Ь, Я, Ё, Ю, Е or И — the consonant is soft; А, О, У, Э, the end of the word or another consonant without Ь (in the words of this lesson) — the consonant is hard (Ж, Ш, Ц are always hard, Ч, Щ always soft). 3. Read the consonant and the vowel as one syllable. 4. Do not read Ь: it has no sound.")
 ],
 write:[
  T3("Ь похожа на латинскую b, но левая палочка короткая — как у маленькой «а». Заглавная Ь выглядит так же, только выше. Слов на Ь нет, поэтому заглавную Ь видно только на вывесках: ДЕНЬ, СОЛЬ. В прописях: короткая палочка вниз, потом, не отрывая руки, внизу справа небольшая дуга обратно к палочке (один штрих).",
     "Ь lotincha b ga oʻxshaydi, lekin chap tayoqcha qisqa — kichik «а» kabi. Bosh Ь ham xuddi shunday, faqat balandroq. Ь bilan boshlanadigan soʻz yoʻq, shuning uchun bosh Ь faqat peshlavhalarda koʻrinadi: ДЕНЬ, СОЛЬ. Propisda: pastga qisqa tayoqcha, soʻng qalamni uzmasdan, pastda oʻng tomonda tayoqchaga qaytuvchi kichik yoy (bir chiziq).",
     "Ь looks like the Latin b, but the left stem is short — like that of a small «а». The capital Ь looks the same, only taller. No word starts with Ь, so you see the capital Ь only on signs: ДЕНЬ, СОЛЬ. In a copybook: a short stem down, then, without lifting the pen, a small bow at the bottom right back to the stem (one stroke).")
 ],
 syl:[
  T3("Слогов столько, сколько гласных букв. Ь — не гласная, поэтому слога не образует. Ь остаётся в слоге с согласной перед ней и никогда не начинает слог: пись-мо, маль-чик, у-чи-тель, сло-варь.",
     "Boʻgʻinlar unli harflar qancha boʻlsa, shuncha. Ь unli emas, shuning uchun boʻgʻin hosil qilmaydi. Ь oʻzidan oldingi undosh bilan bir boʻgʻinda qoladi va hech qachon boʻgʻinni boshlamaydi: пись-мо, маль-чик, у-чи-тель, сло-варь.",
     "A word has as many syllables as it has vowel letters. Ь is not a vowel, so it does not make a syllable. Ь stays in the syllable with the consonant before it and never starts a syllable: пись-мо, маль-чик, у-чи-тель, сло-варь."),
  T3("Между двумя гласными одна согласная идёт ко второму слогу: у-голь, во-семь. Две согласные подряд делятся между слогами: пись-мо, маль-чик. Так слоги написаны в таблице слов.",
     "Ikki unli orasidagi bitta undosh ikkinchi boʻgʻinga oʻtadi: у-голь, во-семь. Ketma-ket ikkita undosh boʻgʻinlar orasida boʻlinadi: пись-мо, маль-чик. Soʻzlar jadvalida boʻgʻinlar shunday yozilgan.",
     "One consonant between two vowels goes to the second syllable: у-голь, во-семь. Two consonants in a row are split between the syllables: пись-мо, маль-чик. The syllables in the word table are written this way.")
 ],
 gloss:[
  ["согласная","undosh","consonant"],["гласная","unli","vowel"],["твёрдая","qattiq","hard"],["мягкая","yumshoq","soft"],
  ["мягкий знак","yumshoq belgi","soft sign"],["пара","juftlik","pair"],["слог","boʻgʻin","syllable"],["слово","soʻz","word"],
  ["буква","harf","letter"],["звук","tovush","sound"],["предложение","gap","sentence"],["вывеска","peshlavha (vyveska)","sign (over a shop)"],
  ["меню","menyu","menu"],["реплика","replika (dialogdagi gap)","line (of a dialogue)"],["ключ","kalit (javoblar)","key (answers)"],
  ["образец","namuna","model"],["ударение","urgʻu","stress"],["выберите","tanlang","choose"],["вставьте","qoʻying","put in"],
  ["напишите / выпишите","yozing / koʻchirib yozing","write / copy out"],["прочитайте","oʻqing","read"],["найдите","toping","find"],
  ["верно / неверно","toʻgʻri / notoʻgʻri","right / wrong"],["конь","ot","horse"],["вес","ogʻirlik","weight"],["весь","butun, hamma","all, whole"],["люк","lyuk (qopqoq)","hatch (a cover in the floor or the road)"]
 ],
 mother:{
  uz:["Oʻzbek tilida undoshlar «qattiq — yumshoq» juft boʻlmaydi. Rus tilida esa bu farq soʻzni oʻzgartiradi: лук (piyoz) — люк (lyuk), угол (burchak) — уголь (koʻmir).",
      "«Ь» tovush emas. «Мать» soʻzini «mati», «mayt» yoki «mat-ya» deb oʻqimang: «mat′» — «т» yumshoq, uning keyin hech qanday unli yoʻq. Til tanglayga koʻtarilib turadi, xolos.",
      "«Тя» ni ikki boʻlakka («т», keyin «я») ajratmang: til tanglayga koʻtariladi va shu zahoti «я» keladi — hammasi bir zumda, bitta boʻgʻin.",
      "«Ч», «Щ», «Й» — doim yumshoq; «Ж», «Ш», «Ц» — doim qattiq. Bu harflar uchun «yumshoq belgi» yoki «yumshatuvchi unli» kerak emas."],
  en:["English has no pairs of hard and soft consonants. In Russian the difference changes the word: лук (onion) — люк (hatch), угол (corner) — уголь (coal). The nearest English sounds: «ny» in «canyon» is close to «нь», and «new» (British) is close to «ню».",
      "Ь is not a sound. Do not read «мать» as «matty», «mate» or «mat-ya»: it is «mat′» — the T is soft and nothing follows it. The tongue just stays lifted towards the palate.",
      "Do not split «тя» into two parts («т», then «я»): the tongue rises to the palate and the «я» comes at once — all in one moment, one syllable.",
      "Ч, Щ, Й are always soft; Ж, Ш, Ц are always hard. For these letters you need no soft sign and no softening vowel."]
 },
 chk:[
  T3("Я знаю: согласные бывают твёрдые и мягкие, пары: т—т′, н—н′, л—л′, д—д′, р—р′.","Men bilaman: undoshlar qattiq va yumshoq boʻladi, juftliklar: т—т′, н—н′, л—л′, д—д′, р—р′.","I know: consonants are hard or soft; the pairs are т—т′, н—н′, л—л′, д—д′, р—р′."),
  T3("Я знаю гласные пары: А—Я, О—Ё, У—Ю, Э—Е. Я читаю слоги: та — тя, ну — ню, ла — ля.","Men unli juftliklarni bilaman: А—Я, О—Ё, У—Ю, Э—Е. Men boʻgʻinlarni oʻqiyman: та — тя, ну — ню, ла — ля.","I know the vowel pairs: А—Я, О—Ё, У—Ю, Э—Е. I read the syllables: та — тя, ну — ню, ла — ля."),
  T3("Я знаю: Ж, Ш, Ц — всегда твёрдые; Ч, Щ, Й — всегда мягкие.","Men bilaman: Ж, Ш, Ц — doim qattiq; Ч, Щ, Й — doim yumshoq.","I know: Ж, Ш, Ц are always hard; Ч, Щ, Й are always soft."),
  T3("Я знаю: Ь — не звук, он показывает мягкость согласной перед ним. Я читаю день, мать, соль, письмо, мальчик.","Men bilaman: Ь tovush emas, u oldingi undoshning yumshoqligini koʻrsatadi. Men день, мать, соль, письмо, мальчик soʻzlarini oʻqiyman.","I know: Ь is not a sound; it shows that the consonant before it is soft. I read день, мать, соль, письмо, мальчик."),
  T3("Я пишу Ь после согласной, но не в начале слова.","Men Ь ni undoshdan keyin yozaman, lekin soʻz boshida emas.","I write Ь after a consonant, but never at the start of a word.")
 ],
 next:[
  T3("Выучите основные слова: вкладка «Словарь» → «Учить» (10 минут в день).","Asosiy soʻzlarni oʻrganing: «Lugʻat» boʻlimi → «Oʻrganish» (kuniga 10 daqiqa).","Learn the core words: the «Words» tab → «Learn» (10 minutes a day)."),
  T3("Сделайте «Тренажёр» («Микс — 20 заданий»), потом обязательные упражнения в тетрадь и тест. Упражнения с пометкой «по желанию» — если есть время.","«Trenajyor» ni bajaring («Aralash — 20 ta topshiriq»), soʻng daftarga majburiy mashqlarni va testni. «Ixtiyoriy» belgili mashqlar — vaqt boʻlsa.","Do the «Trainer» («Mix — 20 tasks»), then the required exercises for your notebook and the test. Exercises marked «optional» are for when you have time."),
  T3("Следующий урок (A1-0.8): ещё одна пара гласных и правила «жи, ши, ци».","Keyingi dars (A1-0.8): yana bir unli juftligi va «жи, ши, ци» qoidalari.","Next lesson (A1-0.8): one more pair of vowels and the rules «жи, ши, ци».")
 ],
 kbd:T3("В тренажёре и тесте буквы нажимайте на экране («экранная клавиатура» — буквы урока, среди них Ь) или печатайте на клавиатуре компьютера. Для упражнений в тетрадь клавиатура не нужна.",
  "Trenajyor va testda harflarni ekranda bosing («ekran klaviaturasi» — dars harflari, ular orasida Ь) yoki kompyuter klaviaturasida yozing. Daftarga mashqlar uchun klaviatura kerak emas.",
  "In the trainer and the test, tap the letters on the screen (an «on-screen keyboard» with the letters of the lesson, Ь among them) or type on a computer keyboard. The notebook exercises need no keyboard."),
 nokb:[
  T3("Мини-клавиатура на экране работает всегда: русская раскладка для этого урока не нужна. Позже, когда вы будете печатать по-русски, добавьте русскую раскладку.",
     "Ekrandagi mini-klaviatura doim ishlaydi: bu dars uchun rus klaviaturasi shart emas. Keyinroq ruscha yozishda rus klaviaturasini qoʻshing.",
     "The on-screen mini keyboard always works: this lesson does not need a Russian layout. Later, when you type in Russian, add the Russian layout."),
  T3("Android: Настройки → Язык и ввод → Экранная клавиатура → Добавить клавиатуру → Русский. iPhone: Настройки → Основные → Клавиатура → Клавиатуры → Новые клавиатуры → Русская. Windows: Win + Пробел. Mac: Системные настройки → Клавиатура → Источники ввода → «+» → Русская.",
     "Android: Sozlamalar → Til va kiritish → Ekran klaviaturasi → Klaviatura qoʻshish → «Русский». iPhone: Sozlamalar → Asosiy → Klaviatura → Klaviaturalar → Yangi klaviatura → «Русская». Windows: Win + Probel. Mac: Tizim sozlamalari → Klaviatura → Kiritish manbalari → «+» → «Русская».",
     "Android: Settings → Language and input → On-screen keyboard → Add keyboard → «Русский». iPhone: Settings → General → Keyboard → Keyboards → Add New Keyboard → Russian. Windows: Win + Space. Mac: System Settings → Keyboard → Input Sources → «+» → Russian.")
 ],
 stressnote:T3("Знак ´ показывает ударную гласную. Нет знака — в слове один слог. Знак ′ — мягкость (в записи звука и чтения).","Belgi ´ urgʻuli unlini koʻrsatadi. Belgi yoʻq — soʻzda bitta boʻgʻin bor. Belgi ′ — yumshoqlik (tovush va oʻqilish yozuvida).","The mark ´ shows the stressed vowel. No mark — the word has one syllable. The mark ′ means softness (in the notation of sounds and readings).")
};
// «вывески» и «меню»: [текст на вывеске / в меню]
LESSON.signs=[["СЛОВАРЬ"],["УГОЛЬ"],["УГОЛ"]];
LESSON.menu=[["СОЛЬ"],["ЛУК"]];
// маленькие фразы: [ru, uz, en]
LESSON.ph=[
 ["Там мальчик.","U yerda oʻgʻil bola.","A boy is there."],
 ["Там учитель.","U yerda oʻqituvchi.","The teacher is there."],
 ["Там мать.","Ona u yerda.","Mother is there."],
 ["Там дочь.","Qiz u yerda.","The daughter is there."],
 ["Кто там?","Kim u yerda?","Who is there?"],
 ["Там словарь.","U yerda lugʻat.","A dictionary is there."],
 ["Там письмо.","U yerda xat.","A letter is there."],
 ["Там соль.","U yerda tuz.","Salt is there."]
];
LESSON.text={t:"Читаем: «Там…»",s:["— Кто там?","— Там мать.","— Там дочь?","— Да. Там дочь. Там мальчик."],
 u:["— Kim u yerda?","— U yerda ona.","— Qiz u yerdami?","— Ha. U yerda qiz. U yerda oʻgʻil bola."],
 e:["— Who is there?","— Mother is there.","— Is the daughter there?","— Yes. The daughter is there. A boy is there."]};
