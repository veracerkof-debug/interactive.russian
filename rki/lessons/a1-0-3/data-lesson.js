// Данные теории урока A1-0.3. Все тексты — {ru,uz,en}. ' после гласной в русском тексте — знак ударения.
// Русские слова-примеры — только из 18 изученных букв (А Е К М О Т В Н Р С У Х Б Г Д Л П И); остальное — метаязык (uz/en).
// Узбекский — латиница 1995 (ʻ как в oʻ, gʻ); в англ. строках апострофов нет.
const T3=(ru,uz,en)=>({ru,uz,en});
LESSON.th={
 titles:{
  goal:T3("Цель урока","Darsning maqsadi","Aim of the lesson"),
  review:T3("Вы уже знаете 12 букв","Siz 12 ta harfni bilasiz","You already know 12 letters"),
  letters:T3("Шесть новых букв","Oltita yangi harf","Six new letters"),
  pairs:T3("Пары: Б–П, Д–Т, Г–К","Juftliklar: Б–П, Д–Т, Г–К","Pairs: Б–П, Д–Т, Г–К"),
  syl:T3("Слог: согласная + гласная","Boʻgʻin: undosh + unli","The syllable: consonant + vowel"),
  closed:T3("Закрытый слог: согласная + гласная + согласная","Yopiq boʻgʻin: undosh + unli + undosh","The closed syllable: consonant + vowel + consonant"),
  words:T3("Слова урока","Dars soʻzlari","Words of the lesson"),
  read:T3("Как читать слово","Soʻzni qanday oʻqish kerak","How to read a word"),
  sit:T3("Три ситуации: класс, улица, кафе","Uch vaziyat: sinf, koʻcha, kafe","Three situations: class, street, café"),
  phr:T3("Читаем маленькие фразы","Kichik gaplarni oʻqiymiz","Reading small phrases"),
  stress:T3("Ударение","Urgʻu","Stress"),
  fin:T3("Конец слова: друг, плов, город","Soʻz oxiri: друг, плов, город","The end of a word: друг, плов, город"),
  hand:T3("Как писать новые буквы","Yangi harflarni qanday yozish kerak","How to write the new letters"),
  case:T3("Заглавная и строчная: имена","Bosh va kichik harf: ismlar","Capital and small letters: names"),
  punct:T3("Вопрос и ответ","Savol va javob","Question and answer"),
  mother:T3("Если сравнить с вашим языком","Ona tilingiz bilan solishtirsak","Compared with your language"),
  chk:T3("Проверьте себя","Oʻzingizni tekshiring","Check yourself"),
  next:T3("Что делать дальше","Keyin nima qilish kerak","What to do next"),
  kbd:T3("Как вводить буквы","Harflarni qanday kiritish kerak","How to type the letters"),
  nokb:T3("Что делать, если нет русской клавиатуры","Rus klaviaturasi boʻlmasa nima qilish kerak","What to do if you have no Russian keyboard")
 },
 review:[
  T3("А Е К М О Т — урок A1-0.1. В Н Р С У Х — урок A1-0.2. Сегодня — ещё шесть букв: Б Г Д Л П И. Всего вы будете знать 18 букв, и с ними уже можно читать много слов.",
     "А Е К М О Т — A1-0.1 darsi. В Н Р С У Х — A1-0.2 darsi. Bugun yana oltita harf: Б Г Д Л П И. Jami 18 ta harfni bilasiz va ular bilan koʻp soʻzlarni oʻqish mumkin.",
     "А Е К М О Т is lesson A1-0.1. В Н Р С У Х is lesson A1-0.2. Today there are six more letters: Б Г Д Л П И. You will know 18 letters, and with them you can already read many words."),
  T3("Не путайте: русская В — это [v], Н — [n], Р — [r], С — [s]. Они выглядят как латинские B, H, P, C, но читаются по-другому.",
     "Adashtirmang: rus В — [v], Н — [n], Р — [r], С — [s]. Ular lotincha B, H, P, C ga oʻxshaydi, lekin boshqacha oʻqiladi.",
     "Do not mix them up: Russian В is [v], Н is [n], Р is [r], С is [s]. They look like Latin B, H, P, C but are read differently.")
 ],
 // строки таблицы букв: [uz-подсказка, en-подсказка, uz-образ, en-образ]
 letHint:[
  ["«b»: bola","«b» in «book»","6 raqamiga oʻxshaydi, lekin [b] oʻqiladi","looks like the digit 6, but it is read [b]"],
  ["«g»: gul (oʻzbekcha g, «gʻ» emas)","«g» in «go» (never «j» and never silent)","L harfi tepasi pastga qilib agʻdarilgan","an L flipped top to bottom"],
  ["«d»: daryo (til uchi tishlarda)","«d» in «door» (the tongue at the teeth)","uycha: tepada tom, pastda ikkita oyoqcha","a little house: a roof on top, two small feet below"],
  ["«l»: lola (til uchi yuqori tishlarda)","«l» in «leaf» (the tongue at the upper teeth)","tom (chodir) shakli","a roof or a tent"],
  ["«p»: paxta, lekin nafassiz","«p», but with no puff of air","darvoza","a gate"],
  ["«i»: ip, lekin til oldinga, tarang: aniq, toza «i»","«i» as in «machine», clear and tense","teskari N: N ning koʻzgudagi aksi. Haqiqiy Н — [n]!","a reversed N, like N in a mirror. The real Н is [n]!"]
 ],
 pairs:[
  T3("Эти буквы — пары: звук [б] и [п], [д] и [т], [г] и [к] похожи, но не одинаковы. Слушайте преподавателя или партнёра и повторяйте: ба — па, да — та, га — ка. Почему так — в уроке A1-0.9; сейчас только слушайте и повторяйте. Если вы занимаетесь один — повторите пары вслух медленно, чувствуя разницу губ и горла.",
     "Bu harflar juftlik: [б] va [п], [д] va [т], [г] va [к] tovushlari oʻxshash, lekin bir xil emas. Oʻqituvchi yoki sherigingizni tinglang va takrorlang: ба — па, да — та, га — ка. Nega bunday — A1-0.9 darsida; hozir faqat tinglang va takrorlang. Yolgʻiz shugʻullansangiz — juftliklarni sekin, ovoz chiqarib takrorlang, lab va tomoq farqini his qiling.",
     "These letters make pairs: the sounds [б] and [п], [д] and [т], [г] and [к] are similar but not the same. Listen to the teacher or a partner and repeat: ба — па, да — та, га — ка. Why — in lesson A1-0.9; for now just listen and repeat. If you study alone, repeat the pairs aloud slowly and feel the difference of lips and throat.")
 ],
 syl:[
  T3("Слог — часть слова: в русском слове столько слогов, сколько гласных. Согласная + гласная = слог: б + а = ба. После согласной «е» и «и» делают её мягкой («бе» ≈ «bye»); подробно — в уроках A1-0.5 и A1-0.7.",
     "Boʻgʻin — soʻzning bir qismi: rus soʻzida unli nechta boʻlsa, boʻgʻin ham shuncha. Undosh + unli = boʻgʻin: б + а = ба. Undoshdan keyin «е» va «и» uni yumshatadi («бе» ≈ «bye»); batafsil — A1-0.5 va A1-0.7 darslarida.",
     "A syllable is a part of a word: a Russian word has as many syllables as vowels. Consonant + vowel = syllable: б + а = ба. After a consonant «е» and «и» make it soft («бе» ≈ «bye»); more in lessons A1-0.5 and A1-0.7.")
 ],
 closed:[
  T3("Слог может быть из трёх букв: согласная + гласная + согласная. до + м = дом; не + т = нет. В начале слова бывают две согласные подряд: брат, друг, плов. Читайте без паузы и без лишней гласной: «брат», не «барат».",
     "Boʻgʻin uch harfdan ham iborat boʻlishi mumkin: undosh + unli + undosh. до + м = дом; не + т = нет. Soʻz boshida ikki undosh ketma-ket kelishi mumkin: брат, друг, плов. Pauzasiz va ortiqcha unlisiz oʻqing: «брат», «барат» emas.",
     "A syllable can have three letters: consonant + vowel + consonant. до + м = дом; не + т = нет. A word can start with two consonants in a row: брат, друг, плов. Read without a pause and without an extra vowel: «брат», not «барат».")
 ],
 read:[
  T3("1. Читайте по слогам: би-лет. 2. Потом соедините слоги: билет. 3. Прочитайте слово ещё раз целиком и громко.",
     "1. Boʻgʻinlab oʻqing: би-лет. 2. Soʻng boʻgʻinlarni qoʻshing: билет. 3. Soʻzni yana bir bor butunlay va ovoz chiqarib oʻqing.",
     "1. Read by syllables: би-лет. 2. Then join the syllables: билет. 3. Read the whole word once more, aloud."),
  T3("В таблице слов слог с ударением отмечен знаком ´: би-ле´т. Нет знака — в слове один слог (дом).",
     "Soʻzlar jadvalida urgʻuli boʻgʻin ´ belgisi bilan koʻrsatilgan: би-ле´т. Belgi yoʻq — soʻzda bitta boʻgʻin bor (дом).",
     "In the word table the stressed syllable has the mark ´: би-ле´т. No mark — the word has one syllable (дом).")
 ],
 stress:[
  T3("Ударный слог читается громче и дольше: па´-па, го´-род, мо-ло-ко´. Запоминайте ударение вместе со словом. Латиница под словом — чтение по буквам: читайте слова так, как они написаны. О безударных «о» и «е» — в уроке A1-0.6.",
     "Urgʻuli boʻgʻin kuchliroq va uzunroq oʻqiladi: па´-па, го´-род, мо-ло-ко´. Urgʻuni soʻz bilan birga yodlang. Soʻz ostidagi lotincha yozuv — harflar boʻyicha oʻqilishi: soʻzlarni yozilganidek oʻqing. Urgʻusiz «о» va «е» haqida — A1-0.6 darsida.",
     "The stressed syllable is read louder and longer: па´-па, го´-род, мо-ло-ко´. Learn the stress together with the word. The Latin under a word is a letter-by-letter reading: read words as they are written. About unstressed «о» and «е» — in lesson A1-0.6.")
 ],
 fin:[
  T3("В конце слова Г, В, Д читаются как [k], [f], [t]: друг — «druk», плов — «plof», город — «go-rot». Пишутся они всё равно с Г, В, Д. Пока просто запомните эти три слова (упражнение 17 проверяет именно их); объяснение — в уроке A1-0.9.",
     "Soʻz oxirida Г, В, Д harflari [k], [f], [t] deb oʻqiladi: друг — «druk», плов — «plof», город — «go-rot». Lekin ular baribir Г, В, Д bilan yoziladi. Hozircha shu uch soʻzni yodlab oling (17-mashq aynan shularni tekshiradi); izohi — A1-0.9 darsida.",
     "At the end of a word Г, В, Д are read as [k], [f], [t]: друг — «druk», плов — «plof», город — «go-rot». They are still written with Г, В, Д. For now just remember these three words (exercise 17 checks exactly these); the explanation is in lesson A1-0.9.")
 ],
 hand:[
  T3("Картинок в курсе пока нет, поэтому письменные буквы описаны словами. Образцы смотрите в прописях.",
     "Kursda hozircha rasmlar yoʻq, shuning uchun yozma harflar soʻz bilan tasvirlangan. Namunalarni yozuv daftarida (propis) koʻring.",
     "The course has no pictures yet, so handwritten letters are described in words. Look at the models in a copybook."),
  T3("Прописные: Б — вертикальная линия, сверху короткая линия вправо, внизу «животик» (как у В). Г — вертикальная линия и линия вправо сверху. Д — «домик»: сверху крыша, внизу две ножки. Л — две линии, сходящиеся наверху, как крыша. П — две вертикальные линии и линия сверху. И — две вертикальные линии и диагональ из верхнего правого угла в нижний левый.",
     "Bosh harflar: Б — tik chiziq, tepada oʻngga qisqa chiziq, pastda «qorincha» (В dagidek). Г — tik chiziq va tepada oʻngga chiziq. Д — «uycha»: tepada tom, pastda ikkita oyoqcha. Л — tepada tutashadigan ikki chiziq, tom kabi. П — ikkita tik chiziq va tepada chiziq. И — ikkita tik chiziq va yuqori oʻng burchakdan pastki chap burchakka diagonal.",
     "Capitals: Б is a vertical line, a short line to the right at the top and a «belly» at the bottom (like В). Г is a vertical line and a line to the right at the top. Д is a «little house»: a roof on top, two small feet below. Л is two lines that meet at the top, like a roof. П is two vertical lines and a line on top. И is two vertical lines and a diagonal from the upper right corner to the lower left."),
  T3("Не путайте похожие буквы: Б ≠ В, Н ≠ И, Г ≠ Т.",
     "Oʻxshash harflarni adashtirmang: Б ≠ В, Н ≠ И, Г ≠ Т.",
     "Do not mix up similar letters: Б ≠ В, Н ≠ И, Г ≠ Т.")
 ],
 caseTxt:[
  T3("У каждой буквы две формы: прописная (большая) и строчная (маленькая): Б б, Г г, Д д, Л л, П п, И и.",
     "Har bir harfning ikki shakli bor: bosh (katta) va kichik: Б б, Г г, Д д, Л л, П п, И и.",
     "Every letter has two forms: capital (big) and small: Б б, Г г, Д д, Л л, П п, И и."),
  T3("Имена людей пишут с прописной буквы: Дима, Лида, Тимур, Дилдора. На бейджах и вывесках пишут все буквы прописными: ЛИДА, БАНК.",
     "Odamlarning ismlari bosh harf bilan yoziladi: Дима, Лида, Тимур, Дилдора. Nishonlarda va peshlavhalarda hamma harflar bosh harf bilan yoziladi: ЛИДА, БАНК.",
     "Names of people are written with a capital letter: Дима, Лида, Тимур, Дилдора. On badges and signs all the letters are capitals: ЛИДА, БАНК.")
 ],
 punct:[
  T3("Предложение начинается с заглавной буквы и заканчивается точкой или знаком «?»: Там дом. Там папа? В диалоге перед репликой ставят тире.",
     "Gap bosh harf bilan boshlanadi va nuqta yoki «?» bilan tugaydi: Там дом. Там папа? Dialogda gapdan oldin tire qoʻyiladi.",
     "A sentence starts with a capital letter and ends with a full stop or «?»: Там дом. Там папа? In a dialogue a dash stands before each line."),
  T3("Голос в вопросе со словом «кто» идёт вниз: Кто он? В вопросе без такого слова голос идёт вверх: Там папа? Ответ — «Да.» или «Нет.»",
     "«Кто» soʻzli savolda ovoz pastga tushadi: Кто он? Bunday soʻzsiz savolda ovoz koʻtariladi: Там папа? Javob — «Да.» yoki «Нет.»",
     "In a question with «кто» the voice goes down: Кто он? In a question without such a word the voice goes up: Там папа? The answer is «Да.» or «Нет.»")
 ],
 mother:{
  uz:["Rus «Г» faqat [g] (oʻzbekcha «gʻ» emas): «друг», «город». «И» oʻzbekcha i ga oʻxshash, lekin til oldinga, tarang; «ы» alohida harf (A1-0.8 darsida).",
      "«П», «Т», «К» nafassiz aytiladi: «па» deganda qogʻoz parchasi qimirlamasin (A1-0.1 darsidagi sinov).",
      "«В» lotincha B ga oʻxshaydi, lekin [v]; «Б» esa 6 raqamiga oʻxshaydi va [b] oʻqiladi. «Н» — [n], «И» — [i].",
      "Soʻz boshida ikki undosh orasiga unli qoʻshmang: «брат» — «brat», «барат» emas."],
  en:["Russian «Г» is only [g] — never «j» and never silent: «друг», «город». «И» is a clear, tense «ee»; «ы» is a different letter (lesson A1-0.8).",
      "«П», «Т», «К» have no puff of air: the strip of paper must not move on «па» (the test from lesson A1-0.1).",
      "«В» looks like Latin B but is [v]; «Б» looks like the digit 6 and is read [b]. «Н» is [n], «И» is [i].",
      "Do not put a vowel between two consonants at the start of a word: «брат» is «brat», not «barat»."]
 },
 chk:[
  T3("Я знаю 18 букв: А Е К М О Т В Н Р С У Х Б Г Д Л П И — и прописные, и строчные.","Men 18 ta harfni bilaman: А Е К М О Т В Н Р С У Х Б Г Д Л П И — bosh va kichik shakllarini.","I know 18 letters: А Е К М О Т В Н Р С У Х Б Г Д Л П И — capital and small."),
  T3("Я читаю слоги: ба, го, ду, ли, пе, дом; брат, друг, плов.","Men boʻgʻinlarni oʻqiyman: ба, го, ду, ли, пе, дом; брат, друг, плов.","I read the syllables: ба, го, ду, ли, пе, дом; брат, друг, плов."),
  T3("Я читаю слова урока по слогам и целиком и знаю, где ударение.","Men dars soʻzlarini boʻgʻinlab va butunlay oʻqiyman va urgʻu qayerdaligini bilaman.","I read the words of the lesson by syllables and as a whole and I know where the stress is."),
  T3("Я могу спросить «Кто он?», «Кто она?» и ответить: «Он Тимур. Она Лида.»","Men «Кто он?», «Кто она?» deb soʻray olaman va javob bera olaman: «Он Тимур. Она Лида.»","I can ask «Кто он?», «Кто она?» and answer: «Он Тимур. Она Лида.»"),
  T3("Я пишу имя с заглавной буквы и ставлю точку в конце предложения.","Men ismni bosh harf bilan yozaman va gap oxiriga nuqta qoʻyaman.","I write a name with a capital letter and put a full stop at the end of a sentence.")
 ],
 next:[
  T3("Выучите основные слова: вкладка «Словарь» → «Учить» (10 минут в день).","Asosiy soʻzlarni oʻrganing: «Lugʻat» boʻlimi → «Oʻrganish» (kuniga 10 daqiqa).","Learn the core words: the «Words» tab → «Learn» (10 minutes a day)."),
  T3("Сделайте «Тренажёр» («Микс — 20 заданий»), потом обязательные упражнения в тетрадь и тест. Упражнения с пометкой «по желанию» — если есть время.","«Trenajyor» ni bajaring («Aralash — 20 ta topshiriq»), soʻng daftarga majburiy mashqlarni va testni. «Ixtiyoriy» belgili mashqlar — vaqt boʻlsa.","Do the «Trainer» («Mix — 20 tasks»), then the required exercises for your notebook and the test. Exercises marked «optional» are for when you have time."),
  T3("Следующий урок (A1-0.4): ещё семь букв Ж З Ф Ц Ч Ш Щ.","Keyingi dars (A1-0.4): yana yettita harf Ж З Ф Ц Ч Ш Щ.","Next lesson (A1-0.4): seven more letters Ж З Ф Ц Ч Ш Щ.")
 ],
 kbd:T3("В тренажёре и тесте буквы нажимайте на экране («экранная клавиатура» — 18 изученных букв) или печатайте на клавиатуре компьютера. Для упражнений в тетрадь клавиатура не нужна.",
  "Trenajyor va testda harflarni ekranda bosing («ekran klaviaturasi» — 18 ta oʻrganilgan harf) yoki kompyuter klaviaturasida yozing. Daftarga mashqlar uchun klaviatura kerak emas.",
  "In the trainer and the test, tap the letters on the screen (an «on-screen keyboard» with the 18 letters you have learned) or type on a computer keyboard. The notebook exercises need no keyboard."),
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
// таблица слогов: согласные (строки) × гласные (столбцы)
LESSON.sylCons=["б","г","д","л","п"];
LESSON.sylVows=["а","о","у","и","е"];
// закрытые слоги и стечения: показываем как слова
LESSON.syl3=[["дом","нет","там"],["брат","друг","плов"],["банк","кот","нос"]];
// «вывески», «меню», «бейджи»
LESSON.signs=[["БАНК"],["БИЛЕТ"],["ГОРОД"]];
LESSON.menu=[["ПЛОВ"],["МОЛОКО"]];
LESSON.badges=["ДИМА","ЛИДА","ТИМУР","ДИЛДОРА"];
// маленькие фразы: [ru, uz, en]
LESSON.ph=[
 ["Он там.","U oʻsha yerda (erkak).","He is there."],
 ["Она там.","U oʻsha yerda (ayol).","She is there."],
 ["Они там.","Ular u yerda.","They are there."],
 ["Папа и друг.","Dada va doʻst.","Dad and a friend."],
 ["— Там папа? — Да.","— Dada u yerdami? — Ha.","— Is dad there? — Yes."],
 ["— Там брат? — Нет.","— Aka (yoki uka) u yerdami? — Yoʻq.","— Is the brother there? — No."],
 ["Там папа.","Dada u yerda.","Dad is there."],
 ["Там брат.","Aka (yoki uka) u yerda.","The brother is there."],
 ["Там друг.","Doʻst u yerda.","A friend is there."],
 ["Там город.","U yerda shahar bor.","There is a city there."],
 ["Там дом.","U yerda uy bor.","There is a house there."],
 ["Там билет.","U yerda bilet bor.","There is a ticket there."],
 ["Там банк.","U yerda bank bor.","There is a bank there."],
 ["Там плов.","U yerda palov bor.","There is plov there."],
 ["Там молоко.","U yerda sut bor.","There is milk there."],
 ["Кто он? — Он Тимур.","Kim u? — U Timur.","Who is he? — He is Timur."],
 ["Кто она? — Она Лида.","Kim u? — U Lida.","Who is she? — She is Lida."]
];
// диалоги: [роль-индекс, ru, uz, en]; роли — LESSON.roles
LESSON.roles={cls:[["Преподаватель","Oʻqituvchi","Teacher"],["Ученик","Oʻquvchi","Student"]],caf:[["Он","U","He"],["Она","U","She"]]};
LESSON.dlgClass=[[0,"— Кто он?","— Kim u?","— Who is he?"],[1,"— Он Тимур.","— U Timur.","— He is Timur."],[0,"— Кто она?","— Kim u?","— Who is she?"],[1,"— Она Лида.","— U Lida.","— She is Lida."],[0,"— Они там?","— Ular u yerdami?","— Are they there?"],[1,"— Да.","— Ha.","— Yes."]];
LESSON.dlgCafe=[["— Там плов?","— U yerda palov bormi?","— Is there plov there?"],["— Да!","— Ha!","— Yes!"],["— Там молоко?","— U yerda sut bormi?","— Is there milk there?"],["— Нет.","— Yoʻq.","— No."]];
LESSON.text={t:"Читаем: «Там…»",s:["— Там дом?","— Да. Там дом и банк.","— Там папа?","— Нет. Там друг.","— Кто он?","— Он Тимур."],
 u:["— U yerda uy bormi?","— Ha. U yerda uy va bank bor.","— Dada u yerdami?","— Yoʻq. U yerda doʻst.","— Kim u?","— U Timur."],
 e:["— Is there a house there?","— Yes. There is a house and a bank there.","— Is dad there?","— No. A friend is there.","— Who is he?","— He is Timur."]};
