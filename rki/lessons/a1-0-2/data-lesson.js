// Данные теории урока A1-0.2. Все тексты — {ru,uz,en}. ' после гласной в русском тексте — знак ударения.
// Русские слова-примеры — только из букв А Е К М О Т В Н Р С У Х (остальное — метаязык, он переведён).
// Узбекский — латиница 1995 (ʻ как в oʻ, gʻ); в англ. строках апострофов нет.
const T3=(ru,uz,en)=>({ru,uz,en});
LESSON.th={
 titles:{
  goal:T3("Цель урока","Darsning maqsadi","Aim of the lesson"),
  rev:T3("Повторение: шесть букв урока A1-0.1","Takrorlash: A1-0.1 darsining oltita harfi","Review: the six letters of lesson A1-0.1"),
  why:T3("Одинаковая форма, разный звук","Shakl bir xil, tovush boshqa","The same shape, a different sound"),
  letters:T3("Шесть букв-обманщиков","Oltita aldamchi harf","Six tricky letters"),
  snd:T3("Как произносить В, Р, Х, У","В, Р, Х, У ni qanday aytish kerak","How to say В, Р, Х, У"),
  syl:T3("Слог: согласная + гласная","Boʻgʻin: undosh + unli","The syllable: consonant + vowel"),
  closed:T3("Закрытый слог и стечение согласных","Yopiq boʻgʻin va undoshlar yonma-yonligi","The closed syllable and two consonants in a row"),
  words:T3("Слова урока","Dars soʻzlari","Words of the lesson"),
  read:T3("Как читать слово","Soʻzni qanday oʻqish kerak","How to read a word"),
  sit:T3("Три ситуации: класс, улица, кафе","Uch vaziyat: sinf, koʻcha, kafe","Three situations: class, street, café"),
  phr:T3("Читаем маленькие фразы","Kichik gaplarni oʻqiymiz","Reading small phrases"),
  stress:T3("Ударение","Urgʻu","Stress"),
  unstr:T3("Ударение и безударные «о», «е»","Urgʻu va urgʻusiz «о», «е»","Stress and unstressed «о», «е»"),
  hand:T3("Как писать новые буквы","Yangi harflarni qanday yozish kerak","How to write the new letters"),
  case:T3("Прописные, строчные, имена","Bosh va kichik harflar, ismlar","Capital and small letters, names"),
  punct:T3("Пишем правильно","Toʻgʻri yozamiz","Writing correctly"),
  mother:T3("Если сравнить с вашим языком","Ona tilingiz bilan solishtirsak","Compared with your language"),
  chk:T3("Проверьте себя","Oʻzingizni tekshiring","Check yourself"),
  next:T3("Что делать дальше","Keyin nima qilish kerak","What to do next"),
  kbd:T3("Как вводить буквы","Harflarni qanday kiritish kerak","How to type the letters"),
  nokb:T3("Что делать, если нет русской клавиатуры","Rus klaviaturasi boʻlmasa nima qilish kerak","What to do if you have no Russian keyboard")
 },
 rev:[
  T3("Эти шесть букв вы знаете: А, Е, К, М, О, Т. Прочитайте слова урока A1-0.1 слитно и громко:","Bu oltita harfni bilasiz: А, Е, К, М, О, Т. A1-0.1 dars soʻzlarini birga va ovoz chiqarib oʻqing:","You know these six letters: А, Е, К, М, О, Т. Read the words of lesson A1-0.1 as one piece and aloud:")
 ],
 revWords:["мама","кот","кто","как","так","там","тема","комета","какао","каток"],
 why:[
  T3("Кириллица и латиница — «родственники»: у них общие предки (греческий алфавит), поэтому часть букв выглядит одинаково. Но звуки в каждом языке свои. Форма буквы — это только форма.",
     "Kirill va lotin alifbolari «qarindosh»: ularning umumiy ajdodi bor (yunon alifbosi), shuning uchun baʼzi harflar bir xil koʻrinadi. Lekin har bir tilning tovushlari oʻziniki. Harfning shakli — faqat shakl.",
     "Cyrillic and Latin are «relatives»: they have common ancestors (the Greek alphabet), so some letters look the same. But each language has its own sounds. The shape of a letter is only a shape."),
  T3("В этом уроке — шесть русских букв, которые выглядят как латинские, но читаются иначе: В, Н, Р, С, У, Х. Это «ложные друзья». Правило простое: видите русское слово — читайте русскими звуками, а не латинскими.",
     "Bu darsda lotin harflariga oʻxshaydigan, lekin boshqacha oʻqiladigan oltita rus harfi bor: В, Н, Р, С, У, Х. Bu «aldamchi doʻstlar». Qoida oddiy: rus soʻzini koʻrsangiz, uni rus tovushlari bilan oʻqing, lotin tovushlari bilan emas.",
     "This lesson has six Russian letters that look like Latin ones but are read differently: В, Н, Р, С, У, Х. They are «false friends». The rule is simple: if you see a Russian word, read it with Russian sounds, not with Latin ones.")
 ],
 // подсказки к строкам таблицы шести букв: [uz, en]
 letHint:[
  ["Pastki lab yuqori tishlarga tegadi: «вот» — «vot». Lotincha B ga oʻxshaydi, lekin «b» emas.","The lower lip touches the upper teeth: «вот» is «vot». It looks like Latin B, but it is not «b»."],
  ["Til uchi tishlarda: «нос» — «nos». Lotincha H ga oʻxshaydi, lekin «h» emas.","The tip of the tongue touches the teeth: «нос» is «nos». It looks like Latin H, but it is not «h»."],
  ["Til uchi titraydi: «рука» — «ruka». Lotincha P ga oʻxshaydi, lekin «p» emas.","The tip of the tongue vibrates (a rolled «r»): «рука» is «rooka». It looks like Latin P, but it is not «p»."],
  ["Doim «s»: «сок» — «sok». Lotincha C ga oʻxshaydi, lekin «ts» emas.","Always «s»: «сок» is «sok». It looks like Latin C, but it is not «k» as in «cat»."],
  ["Lablar yumaloq, tovush qisqa: «урок» — «urok». Lotincha Y ga oʻxshaydi, lekin «y» emas.","The lips are round, the sound is short: «урок» is «oorok». It looks like Latin Y, but it is not «y»."],
  ["Havo ogʻizning orqa qismida ishqalanadi: «хор» — «xor». Lotincha X ga oʻxshaydi; oʻzbekcha x ga yaqin, h ga emas.","The air rubs at the back of the mouth, like the end of «loch»: «хор» is «khor». It looks like Latin X, but it is not «ks» and not «h»."]
 ],
 snd:[
  T3("В: нижняя губа касается верхних зубов, как в «v». Не двумя губами.",
     "В: pastki lab yuqori tishlarga tegadi, «v» dagidek. Ikkala lab bilan emas.",
     "В: the lower lip touches the upper teeth, as for «v». Not with two lips."),
  T3("Р: кончик языка вибрирует. Тренируйтесь: ра-ра-ра, ро-ро-ро. Звук можно тянуть.",
     "Р: til uchi titraydi. Mashq qiling: ра-ра-ра, ро-ро-ро. Tovushni choʻzish mumkin.",
     "Р: the tip of the tongue vibrates. Practise: ра-ра-ра, ро-ро-ро. The sound can be held."),
  T3("Х: язык приподнят сзади, воздух трётся. Не «кс» и не мягкое «h». Звук можно тянуть.",
     "Х: tilning orqa qismi koʻtariladi, havo ishqalanadi. «ks» ham, yumshoq «h» ham emas. Tovushni choʻzish mumkin.",
     "Х: the back of the tongue is raised, the air rubs. Not «ks» and not a soft «h». The sound can be held."),
  T3("У: губы круглые, звук короткий. Не «й» и не долгий «у-у-у».",
     "У: lablar yumaloq, tovush qisqa. «y» emas va choʻziq «у-у-у» ham emas.",
     "У: the lips are round, the sound is short. Not «y» and not a long «oo-oo-oo»."),
  T3("Н, С, В, Х, Р можно тянуть (н-н-н, с-с-с). К и Т тянуть нельзя.",
     "Н, С, В, Х, Р ni choʻzish mumkin (н-н-н, с-с-с). К va Т ni choʻzib boʻlmaydi.",
     "Н, С, В, Х, Р can be held (н-н-н, с-с-с). К and Т cannot be held.")
 ],
 syl:[
  T3("Согласная + гласная = слог, как в уроке A1-0.1: н + о = но. Читайте слог без паузы. У — тоже гласная: ру, су, ху. После согласной «е» делает её мягкой: не ≈ nye, ре ≈ rye.",
     "Undosh + unli = boʻgʻin, A1-0.1 darsidagidek: н + о = но. Boʻgʻinni pauzasiz oʻqing. У ham unli: ру, су, ху. Undoshdan keyin «е» uni yumshatadi: не ≈ nye, ре ≈ rye.",
     "Consonant + vowel = syllable, as in lesson A1-0.1: н + о = но. Read a syllable without a pause. У is a vowel too: ру, су, ху. After a consonant «е» makes it soft: не ≈ nye, ре ≈ rye.")
 ],
 closed:[
  T3("Слог из трёх букв: согласная + гласная + согласная. но + с = нос; со + к = сок; хо + р = хор; во + т = вот; не + т = нет. В слове «он» — гласная + согласная.",
     "Uch harfli boʻgʻin: undosh + unli + undosh. но + с = нос; со + к = сок; хо + р = хор; во + т = вот; не + т = нет. «Он» soʻzida — unli + undosh.",
     "A syllable of three letters: consonant + vowel + consonant. но + с = нос; со + к = сок; хо + р = хор; во + т = вот; не + т = нет. In the word «он» it is vowel + consonant."),
  T3("Иногда две согласные идут подряд: тр, ст, кт. Читайте их вместе, гласную между ними не вставляйте: у-тро (не «oo-ti-ro»), ре-сто-ран, кто (не «kito»).",
     "Baʼzan ikki undosh ketma-ket keladi: тр, ст, кт. Ularni birga oʻqing, orasiga unli qoʻshmang: у-тро («u-ti-ro» emas), ре-сто-ран, кто («kito» emas).",
     "Sometimes two consonants come in a row: тр, ст, кт. Read them together and do not put a vowel between them: у-тро (not «oo-ti-ro»), ре-сто-ран, кто (not «kito»).")
 ],
 read:[
  T3("1. Читайте по слогам: ре-сто-ран. 2. Соедините слоги: ресторан. 3. Прочитайте слово ещё раз целиком и громко. Знак ´ показывает ударный слог; нет знака — в слове один слог.",
     "1. Boʻgʻinlab oʻqing: ре-сто-ран. 2. Boʻgʻinlarni qoʻshing: ресторан. 3. Soʻzni yana bir bor butunlay va ovoz chiqarib oʻqing. ´ belgisi urgʻuli boʻgʻinni koʻrsatadi; belgi yoʻq — soʻzda bitta boʻgʻin bor.",
     "1. Read by syllables: ре-сто-ран. 2. Join the syllables: ресторан. 3. Read the whole word once more, aloud. The mark ´ shows the stressed syllable; no mark — the word has one syllable.")
 ],
 stress:[
  T3("Ударный слог читается громче и дольше: у´-тро, ме-тро´, ре-сто-ра´н. Ударение может стоять на любом слоге: запоминайте его вместе со словом.",
     "Urgʻuli boʻgʻin kuchliroq va uzunroq oʻqiladi: у´-тро, ме-тро´, ре-сто-ра´н. Urgʻu istalgan boʻgʻinda boʻlishi mumkin: uni soʻz bilan birga yodlang.",
     "The stressed syllable is read louder and longer: у´-тро, ме-тро´, ре-сто-ра´н. The stress can be on any syllable: learn it together with the word.")
 ],
 unstr:[
  T3("Читайте слова так, как они написаны. О том, как «о» и «е» звучат без ударения, — в уроке A1-0.6.",
     "Soʻzlarni yozilganidek oʻqing. Urgʻusiz «о» va «е» qanday eshitilishi — A1-0.6 darsida.",
     "For now read the words as they are written. How unstressed «о» and «е» sound — in lesson A1-0.6.")
 ],
 hand:[
  T3("Картинок в курсе пока нет, поэтому буквы описаны словами. Образцы смотрите в прописях или в тетради.",
     "Kursda hozircha rasmlar yoʻq, shuning uchun harflar soʻz bilan tasvirlangan. Namunalarni yozuv daftarida (propis) yoki oʻz daftaringizda koʻring.",
     "The course has no pictures yet, so the letters are described in words. Look at the models in a copybook or in your notebook.")
 ],
 // как писать: [буква, uz, en]
 handRows:[
  ["В в","Bosh: tik chiziq tepadan pastga, undan oʻngda ikki yoy (yuqori yoy kichikroq). Kichik «в» — shuning oʻzi, faqat kichik va qator ustida.","Capital: a straight line from top to bottom, then two arcs on the right (the upper one is smaller). Small «в» is the same, only small and on the line."],
  ["Н н","Bosh: ikkita tik chiziq va oʻrtada koʻndalang chiziq. Kichik «н» — kichraytirilgan bosh «Н», lotincha «n» ga oʻxshamaydi.","Capital: two vertical lines and a bar between them. Small «н» is a small capital «Н»; it does not look like the Latin «n»."],
  ["Р р","Bosh: tik chiziq va tepada oʻngga yoy. Kichik «р» — tik chiziq qator ostiga tushadi, yoy tepada (lotincha «p» kabi).","Capital: a vertical line and an arc at the top right. Small «р»: the vertical line goes below the line, the arc is at the top (like the Latin «p»)."],
  ["С с","Bosh: ochiq yoy, oʻng tomonga ochiq. Kichik «с» — kichik yoy, qator ustida (lotincha «c» kabi).","Capital: an open arc, open to the right. Small «с» is a small arc on the line (like the Latin «c»)."],
  ["У у","Bosh: ikki chiziq, lotincha Y kabi. Kichik «у»: chiziq qator ostiga tushadi (lotincha «y» kabi).","Capital: two lines, like Latin Y. Small «у»: a line goes below the line (like the Latin «y»)."],
  ["Х х","Bosh: ikki kesishuvchi chiziq. Kichik «х» — kichik xoch (lotincha «x» kabi).","Capital: two crossing lines. Small «х» is a small cross (like the Latin «x»).",]
 ],
 handNote:[
  T3("Из двенадцати букв двух уроков только «р» и «у» уходят вниз под строку. Остальные строчные стоят на строке.",
     "Ikki darsning oʻn ikki harfidan faqat «р» va «у» qator ostiga tushadi. Qolgan kichik harflar qator ustida turadi.",
     "Of the twelve letters of the two lessons only «р» and «у» go down below the line. The other small letters stand on the line.")
 ],
 caseTxt:[
  T3("Имена пишут с заглавной буквы: Вова, Рома, Макс, Вера, Ната. На бейджах и вывесках слова часто пишут заглавными: ВОВА, МЕТРО, РЕСТОРАН.",
     "Ismlar bosh harf bilan yoziladi: Вова, Рома, Макс, Вера, Ната. Nishonlarda va peshlavhalarda soʻzlar koʻpincha bosh harflar bilan yoziladi: ВОВА, МЕТРО, РЕСТОРАН.",
     "Names are written with a capital letter: Вова, Рома, Макс, Вера, Ната. On badges and signs words are often written in capitals: ВОВА, МЕТРО, РЕСТОРАН.")
 ],
 punct:[
  T3("Предложение начинается с заглавной буквы, в конце — точка или «?»: Вот он. Там Вера?",
     "Gap bosh harf bilan boshlanadi, oxirida — nuqta yoki «?»: Вот он. Там Вера?",
     "A sentence starts with a capital letter; at the end — a full stop or «?»: Вот он. Там Вера?"),
  T3("В диалоге перед репликой ставят тире: — Там Рома? — Нет.",
     "Dialogda replikadan oldin tire qoʻyiladi: — Там Рома? — Нет.",
     "In a dialogue a dash stands before each line: — Там Рома? — Нет."),
  T3("Голос идёт вверх в вопросе без вопросительного слова: Там Вера? Голос идёт вниз после «кто»: Кто там?",
     "Soʻroq soʻzsiz savolda ovoz koʻtariladi: Там Вера? «Кто» dan keyin ovoz pasayadi: Кто там?",
     "In a question without a question word the voice goes up: Там Вера? After «кто» the voice goes down: Кто там?"),
  T3("Слово «он» — про мальчика, мужчину; «она» — про девочку, женщину. В узбекском языке «u» — для обоих, а в русском нужно выбрать: Вот он (Вова). Вот она (Вера).",
     "«Он» — oʻgʻil bola, erkak haqida; «она» — qiz bola, ayol haqida. Oʻzbek tilida «u» ikkalasi uchun ham ishlatiladi, rus tilida esa tanlash kerak: Вот он (Вова). Вот она (Вера).",
     "«Он» is about a boy or a man; «она» is about a girl or a woman. In Uzbek «u» is for both, in Russian you must choose: Вот он (Вова). Вот она (Вера).")
 ],
 mother:{
  uz:["Rus В — «v», lotincha B ga oʻxshaydi, lekin «b» emas: «вот» — «vot», «bot» emas. Oʻzbekcha v koʻpincha ikki lab bilan aytiladi, rus «в» da esa pastki lab yuqori tishlarga tegadi.",
      "Rus Н — «n», H ga oʻxshaydi: «нос» — «nos», «hos» emas. Rus С — doim «s»: C ga oʻxshaydi, lekin «k» ham, «ts» ham emas. Rus У — [u]: Y ga oʻxshaydi, lekin «y» emas.",
      "Rus Р — til uchi titraydi, oʻzbekcha «r» ga yaqin; lotincha P ga oʻxshaydi, lekin «p» emas.",
      "Rus Х — oʻzbekcha «x» ga yaqin: «хор» — «xor». Oʻzbekcha «h» boshqa tovush: Х ni «h» deb oʻqimang.",
      "Oʻzbek tilida soʻz boshida ikki undosh kam uchraydi, shuning uchun «ст», «тр» ni birga ayting: «утро» — «u-tro», «ресторан» — «re-sto-ran»; «u-ti-ro», «re-si-to-ran» emas.",
      "Oʻzbek tilida jins yoʻq: «u» — ikkala jins uchun. Ruscha «он» (erkak) va «она» (ayol) ni farqlang."],
  en:["Russian В is «v»: it looks like Latin B, but it is not «b». «вот» is «vot», not «bot». The lower lip touches the upper teeth.",
      "Russian Н is «n»: it looks like H, but it is not «h». «нос» is «nos», not «hos». Russian С is always «s»: it looks like C, but it is never «k» as in «cat». Russian У is «oo»: it looks like Y, but it is not «y».",
      "Russian Р is a rolled «r»: it looks like P, but it is not «p». Think of the Spanish or Italian «r».",
      "Russian Х is «kh», as at the end of «loch» or «Bach». It looks like X, but it is not «ks». It is not the soft English «h» of «hat».",
      "Two consonants in a row are normal in Russian: «ст», «тр». Say them together: «у-тро» is «oo-tro», not «oo-ti-ro»; «ресторан» is «rye-sto-ran».",
      "In Russian the stress matters: learn each word with its spelling and its stress mark. How unstressed «о» and «е» sound — in lesson A1-0.6."]
 },
 chk:[
  T3("Я знаю шесть новых букв: В, Н, Р, С, У, Х — прописные и строчные.","Men oltita yangi harfni bilaman: В, Н, Р, С, У, Х — bosh va kichik shakllarini.","I know the six new letters: В, Н, Р, С, У, Х — capital and small."),
  T3("Я читаю В как [в], Н как [н], Р как [р], С как [с], У как [у], Х как [х]. Я не читаю их как латинские.","Men В ni [v], Н ni [n], Р ni [r], С ni [s], У ni [u], Х ni [x] deb oʻqiyman. Ularni lotincha oʻqimayman.","I read В as [v], Н as [n], Р as [r], С as [s], У as [oo], Х as [kh]. I do not read them as Latin letters."),
  T3("Я читаю слоги и слова: ву, на, ро, су, хо; нос, сок, хор, вот, нет, он.","Men boʻgʻin va soʻzlarni oʻqiyman: ву, на, ро, су, хо; нос, сок, хор, вот, нет, он.","I read syllables and words: ву, на, ро, су, хо; нос, сок, хор, вот, нет, он."),
  T3("Я читаю «утро», «метро», «ресторан»: две согласные подряд — без лишней гласной.","Men «утро», «метро», «ресторан» ni oʻqiyman: ikki undosh ketma-ket — ortiqcha unlisiz.","I read «утро», «метро», «ресторан»: two consonants in a row — with no extra vowel."),
  T3("Я знаю: слово читаю так, как оно написано; о безударных «о» и «е» — урок A1-0.6.","Men bilaman: soʻzni yozilganidek oʻqiyman; urgʻusiz «о» va «е» haqida — A1-0.6 darsi.","I know: I read a word as it is written; about unstressed «о» and «е» — lesson A1-0.6."),
  T3("Я пишу имена с заглавной буквы и различаю «он» и «она».","Men ismlarni bosh harf bilan yozaman va «он» bilan «она» ni farqlayman.","I write names with a capital letter and I tell «он» and «она» apart.")
 ],
 next:[
  T3("Выучите основные слова: вкладка «Словарь» → «Учить» (10 минут в день).","Asosiy soʻzlarni oʻrganing: «Lugʻat» boʻlimi → «Oʻrganish» (kuniga 10 daqiqa).","Learn the core words: the «Words» tab → «Learn» (10 minutes a day)."),
  T3("Сделайте «Тренажёр» («Микс — 20 заданий»), потом обязательные упражнения в тетрадь и тест. Упражнения «по желанию» — если есть время.","«Trenajyor» ni bajaring («Aralash — 20 ta topshiriq»), soʻng daftarga majburiy mashqlarni va testni. «Ixtiyoriy» mashqlar — vaqt boʻlsa.","Do the «Trainer» («Mix — 20 tasks»), then the required exercises for your notebook and the test. Exercises marked «optional» are for when you have time."),
  T3("Следующий урок (A1-0.3): новые буквы Б, Г, Д, Л, П, И.","Keyingi dars (A1-0.3): yangi harflar Б, Г, Д, Л, П, И.","Next lesson (A1-0.3): new letters Б, Г, Д, Л, П, И.")
 ],
 kbd:T3("В тренажёре и тесте буквы нажимайте на экране («экранная клавиатура» — двенадцать букв двух уроков) или печатайте на клавиатуре компьютера. Для упражнений в тетрадь клавиатура не нужна.",
  "Trenajyor va testda harflarni ekranda bosing («ekran klaviaturasi» — ikki darsning oʻn ikkita harfi) yoki kompyuter klaviaturasida yozing. Daftarga mashqlar uchun klaviatura kerak emas.",
  "In the trainer and the test, tap the letters on the screen (an «on-screen keyboard» with the twelve letters of the two lessons) or type on a computer keyboard. The notebook exercises need no keyboard."),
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
LESSON.syl1=[["ва","во","ву","ве"],["на","но","ну","не"],["ра","ро","ру","ре"],["са","со","су","се"],["ха","хо","ху","хе"]];   // согласная + гласная
LESSON.syl2=[["ан","он","ун"],["ар","ор","ур"],["ас","ос","ус"],["ах","ох","ух"]];                                           // гласная + согласная
LESSON.syl3=[["нос","сок","хор"],["вот","нет","он"]];                                                                          // закрытые слоги и слова
LESSON.syl4=[["сто","тро","тру"],["стра","стро","кто"]];                                                                       // стечения согласных
// бейджи, вывески и меню
LESSON.badges=["ВОВА","РОМА","МАКС","ВЕРА","НАТА"];
LESSON.signs=[["МЕТРО"],["РЕСТОРАН"],["КАТОК"]];
LESSON.menu=[["СОК"],["КАКАО"],["КЕТА"]];
// маленькие фразы: [ru, uz, en]
LESSON.ph=[
 ["Он там.","U oʻsha yerda (erkak).","He is there."],
 ["Она там.","U oʻsha yerda (ayol).","She is there."],
 ["Вот он.","Mana u (erkak).","Here he is."],
 ["Вот она.","Mana u (ayol).","Here she is."],
 ["Там Рома.","Roma u yerda.","Roma is there."],
 ["Там Вера?","Vera u yerdami?","Is Vera there?"],
 ["Нет.","Yoʻq.","No."],
 ["Вот урок.","Mana dars.","Here is the lesson."],
 ["Там метро.","U yerda metro.","The metro is over there."],
 ["Там ресторан.","U yerda restoran.","The restaurant is over there."],
 ["Там сок.","U yerda sharbat.","There is juice over there."],
 ["Кто там?","Kim u yerda?","Who is there?"]
];
// диалоги: t — заголовок {ru,uz,en}; s — русские реплики; u, e — переводы
LESSON.dlg=[
 {t:{ru:"В классе",uz:"Sinfda",en:"In the class"},
  s:["— Там Рома?","— Нет.","— Кто там?","— Там Вова. Вот он."],
  u:["— Roma u yerdami?","— Yoʻq.","— Kim u yerda?","— Vova u yerda. Mana u."],
  e:["— Is Roma there?","— No.","— Who is there?","— Vova is there. Here he is."]},
 {t:{ru:"В кафе",uz:"Kafeda",en:"In the café"},
  s:["— Там сок?","— Нет.","— Там какао?","— Вот какао."],
  u:["— U yerda sharbat bormi?","— Yoʻq.","— U yerda kakao bormi?","— Mana kakao."],
  e:["— Is there juice there?","— No.","— Is there cocoa there?","— Here is the cocoa."]}
];
