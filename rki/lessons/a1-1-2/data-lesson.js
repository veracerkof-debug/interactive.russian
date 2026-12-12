// Данные урока A1-1.2 «Он, она, оно. Род существительных»: диалоги, ситуации, текст, теория (LESSON.th), слова из заданий.
// ' после гласной — знак ударения (показывается через ac()). Узбекский — латиница 1995; -mi, -chi слитно/через дефис по правилам.
// Русские слова — только из словарей уроков A1-0 и A1-1.1 (кроме «курс», «кафе» — они введены здесь) плюс «он, она, оно».
const T3=(ru,uz,en)=>({ru,uz,en});
// диалоги: [кто, ru, uz, en]
LESSON.dlg=[
 {t:T3("Диалог 1. Где…? Вот он, вот она, вот оно","1-dialog. Qayerda…? Mana u","Dialogue 1. Where…? Here it is"),l:[
  ["— ","Где кни'га?","Kitob qayerda?","Where is the book?"],
  ["— ","Вот она'.","Mana u.","Here it is."],
  ["— ","А где слова'рь?","Lugʻat qayerda-chi?","And where is the dictionary?"],
  ["— ","Вот он.","Mana u.","Here it is."],
  ["— ","А где окно'?","Deraza qayerda-chi?","And where is the window?"],
  ["— ","Вот оно'.","Mana u.","Here it is."]]},
 {t:T3("Диалог 2. Кто это? Он и она","2-dialog. Bu kim? Он va она","Dialogue 2. Who is this? He and she"),l:[
  ["— ","Кто это?","Bu kim?","Who is this?"],
  ["— ","Это Нодира'. Она' студе'нтка.","Bu Nodira. U qiz talaba.","This is Nodira. She is a student."],
  ["— ","А это кто?","Bu esa kim?","And who is this?"],
  ["— ","Это Ахма'д. Он студе'нт.","Bu Ahmad. U yigit talaba.","This is Ahmad. He is a student."]]},
 {t:T3("Диалог 3. Это курс? Это кафе?","3-dialog. Bu kursmi? Bu kafemi?","Dialogue 3. Is this a course? Is this a café?"),l:[
  ["— ","Это курс?","Bu kursmi?","Is this a course?"],
  ["— ","Да, это курс. Он здесь.","Ha, bu kurs. U boʻsha yerda.","Yes, this is a course. It is here."],
  ["— ","А это класс?","Bu esa sinfmi?","And is this a classroom?"],
  ["— ","Да, это класс. Он там.","Ha, bu sinf. U oʻsha yerda.","Yes, this is a classroom. It is there."],
  ["— ","А кафе'?","Kafe-chi?","And the café?"],
  ["— ","Вот оно'.","Mana u.","Here it is."]]}
];
// ситуации: три места урока
LESSON.sit=[
 {t:T3("На курсе","Kursda","On the course"),l:[
  ["— Это Нодира'. Она' здесь. — А Ахма'д? Он там.","— Bu Nodira. U boʻsha yerda. — Ahmad-chi? U oʻsha yerda.","— This is Nodira. She is here. — And Ahmad? He is there."],
  ["— Это курс. Он здесь.","— Bu kurs. U boʻsha yerda.","— This is the course. It is here."]]},
 {t:T3("В классе","Sinfda","In the classroom"),l:[
  ["— Где стол? — Вот он. — Где тетра'дь? — Вот она'.","— Stol qayerda? — Mana u. — Daftar qayerda? — Mana u.","— Where is the table? — Here it is. — Where is the notebook? — Here it is."],
  ["— Где сло'во? — Вот оно'. — Где дверь? — Вот она'.","— Soʻz qayerda? — Mana u. — Eshik qayerda? — Mana u.","— Where is the word? — Here it is. — Where is the door? — Here it is."]]},
 {t:T3("В кафе","Kafeda","In the café"),l:[
  ["— Где кафе'? — Оно' здесь. — Где молоко'? — Вот оно'.","— Kafe qayerda? — U boʻsha yerda. — Sut qayerda? — Mana u.","— Where is the café? — It is here. — Where is the milk? — Here it is."],
  ["— Это па'па. Он там. — А это ма'ма. Она' здесь.","— Bu ota. U oʻsha yerda. — Bu esa ona. U boʻsha yerda.","— This is dad. He is there. — And this is mum. She is here."]]}
];
LESSON.text={t:T3("Читаем: «Класс и кафе»","Oʻqiymiz: «Sinf va kafe»","We read: «Класс и кафе»"),
 s:["Это класс. Он здесь. Это окно' и дверь. Оно' здесь, а она' там.","Это Нодира'. Она' студе'нтка. Это Ахма'д. Он студе'нт.","Это ма'ма и па'па. Она' здесь, а он там. Это кафе'. Оно' там."],
 u:["Bu sinf. U boʻsha yerda. Bu deraza va eshik. Deraza boʻsha yerda, eshik esa oʻsha yerda.","Bu Nodira. U qiz talaba. Bu Ahmad. U yigit talaba.","Bu ona va ota. Ona boʻsha yerda, ota esa oʻsha yerda. Bu kafe. U oʻsha yerda."],
 e:["This is a classroom. It is here. This is a window and a door. It (the window) is here, and it (the door) is there.","This is Nodira. She is a student. This is Ahmad. He is a student.","This is mum and dad. She is here, and he is there. This is a café. It is there."]};
/* ---------- теория: блоки на трёх языках ---------- */
LESSON.th={
 titles:{
  goal:T3("Цель урока","Darsning maqsadi","Aim of the lesson"),
  words:T3("Слова урока","Dars soʻzlari","Words of the lesson"),
  why:T3("Почему стол — «он», а книга — «она»?","Nega стол — «он», книга esa — «она»?","Why is стол «он» and книга «она»?"),
  three:T3("Он, она, оно","Он, она, оно","Он, она, оно"),
  end:T3("Как узнать: по последней букве","Qanday bilish mumkin: oxirgi harf boʻyicha","How to tell: by the last letter"),
  soft:T3("Слова на -ь","-ь bilan tugaydigan soʻzlar","Words ending in -ь"),
  people:T3("Люди: по смыслу","Odamlar: maʼnoga koʻra","People: by meaning"),
  cafe:T3("Кафе, метро: слова на -е и -о","Кафе, метро: -е va -о bilan tugaydigan soʻzlar","Кафе, метро: words in -е and -о"),
  where:T3("Где? — Вот он, вот она, вот оно","Qayerda? — Mana u","Where? — Here it is"),
  read:T3("Как читать","Qanday oʻqiladi","How to read"),
  write:T3("Пишем правильно","Toʻgʻri yozamiz","Writing correctly"),
  mother:T3("Если сравнить с вашим языком","Ona tilingiz bilan solishtirsak","Compared with your language"),
  gloss:T3("Слова из заданий","Topshiriqlardagi soʻzlar","Words from the tasks"),
  chk:T3("Проверьте себя","Oʻzingizni tekshiring","Check yourself"),
  next:T3("Что делать дальше","Keyin nima qilish kerak","What to do next"),
  kbd:T3("Как вводить буквы","Harflarni qanday kiritish kerak","How to type the letters")
 },
 goal:T3("Понять, что у каждого русского слова есть род: он, она или оно. Говорить «Это стол. Он здесь.», «Где книга? — Вот она.», «Это кафе. Оно здесь.» Назвать человека: «Он студент. Она студентка.»",
  "Har bir rus soʻzining oʻz jinsi borligini tushunish: он, она yoki оно. Shunday gapirish: «Это стол. Он здесь.», «Где книга? — Вот она.», «Это кафе. Оно здесь.» Odamni aytish: «Он студент. Она студентка.»",
  "To understand that every Russian word has a gender: он, она or оно. To say «Это стол. Он здесь.», «Где книга? — Вот она.», «Это кафе. Оно здесь.» To speak about a person: «Он студент. Она студентка.»"),
 why:[
  T3("Не по смыслу: стол — не мужчина, книга — не женщина. Так сложилось в языке, как ударение или написание: у каждого русского слова есть свой род (он, она или оно). Поэтому слово учат вместе с местоимением: стол — он, книга — она, окно — оно.",
     "Maʼnosiga koʻra emas: stol — erkak emas, kitob — ayol emas. Bu tilda tarixan shunday shakllangan, xuddi urgʻu yoki imlo kabi: har bir rus soʻzining oʻz jinsi (rod) bor — он, она yoki оно. Shuning uchun soʻzni olmosh bilan birga yodlaydilar: стол — он, книга — она, окно — оно.",
     "Not by meaning: a table is not a man, a book is not a woman. It happened in the language, like stress or spelling: every Russian word has its own gender (он, она or оно). So we learn a word together with its pronoun: стол — он, книга — она, окно — оно."),
  T3("Смотрите, как непредсказуемо: окно и дверь стоят рядом, но «оно» и «она». Папа и мама оба заканчиваются на -а, но «он» и «она». Есть помощь: по последней букве слова род часто можно узнать (см. ниже).",
     "Koʻrib turibsiz, jins har doim ham harfga qarab aniqlanmaydi: deraza va eshik yonma-yon, lekin «оно» va «она». Ota va ona ikkalasi ham -а bilan tugaydi, lekin «он» va «она». Yordam bor: oxirgi harf boʻyicha jinsni koʻpincha bilish mumkin (pastga qarang).",
     "See how unpredictable it is: окно and дверь stand side by side, but they are «оно» and «она». папа and мама both end in -а, but they are «он» and «она». There is help: the last letter of a word often shows the gender (see below).")
 ],
 // таблица «он, она, оно»: [местоимение, слова, ответ]
 three:[["Он","стол, курс, класс, словарь","Вот он."],["Она","книга, тетрадь, дверь, мама","Вот она."],["Оно","окно, слово, кафе, молоко","Вот оно."]],
 threeT:[
  T3("Слово «он» заменяет слова вроде «стол», «курс», «класс»; «она» — слова вроде «книга», «тетрадь», «мама»; «оно» — слова вроде «окно», «слово», «кафе». Спросили «Где стол?» — отвечаем «Вот он», а не «Вот стол».",
     "«он» soʻzi «стол», «курс», «класс» kabi soʻzlar oʻrniga qoʻyiladi; «она» — «книга», «тетрадь», «мама» kabi soʻzlar oʻrniga; «оно» — «окно», «слово», «кафе» kabi soʻzlar oʻrniga. «Где стол?» deb soʻrashsa — «Вот он» deb javob beramiz, «Вот стол» emas.",
     "«Он» replaces words like «стол», «курс», «класс»; «она» replaces words like «книга», «тетрадь», «мама»; «оно» replaces words like «окно», «слово», «кафе». Asked «Где стол?», we answer «Вот он», not «Вот стол».")
 ],
 // по последней букве: [буква, местоимение, примеры]
 endT:[
  T3("Смотрите на последнюю букву слова. Это работает почти всегда.","Soʻzning oxirgi harfiga qarang. Bu deyarli doim ishlaydi.","Look at the last letter of the word. It works almost always.")
 ],
 end:[
  [T3("согласная (л, с, т, р…)","undosh (л, с, т, р…)","a consonant (л, с, т, р…)"),"Он","стол, курс, класс, студент"],
  [T3("а, я","а, я","а, я"),"Она","книга, мама, студентка, семья"],
  [T3("о, е","о, е","о, е"),"Оно","окно, слово, молоко, кафе"],
  [T3("ь","ь","ь"),"Он или Она","словарь — Он; тетрадь, дверь — Она"]
 ],
 soft:[
  T3("Слова на -ь: по букве род не узнать. Мягкий знак — не гласная и не показывает род. Учите такое слово сразу с местоимением: словарь — он; тетрадь — она; дверь — она. Это слова с «Ь» (урок A1-0.7): день — он, мать — она, дочь — она, соль — она.",
     "-ь bilan tugaydigan soʻzlarda jinsni harfdan bilib boʻlmaydi. Yumshoq belgi — unli emas va jinsni koʻrsatmaydi. Bunday soʻzni darhol olmosh bilan yodlang: словарь — он; тетрадь — она; дверь — она. Bular «Ь» li soʻzlar (A1-0.7 darsi): день — он, мать — она, дочь — она, соль — она.",
     "With words ending in -ь you cannot tell the gender from the letter. The soft sign is not a vowel and does not show gender. Learn such a word at once with its pronoun: словарь — он; тетрадь — она; дверь — она. These are words with «Ь» (lesson A1-0.7): день — он, мать — она, дочь — она, соль — она.")
 ],
 people:[
  T3("У людей род — по смыслу. «Папа» и «дедушка» — мужчины, поэтому «он» (хотя слово заканчивается на -а). «Мама» и «бабушка» — «она». Есть пары: студент — студентка, друг — подруга, брат — сестра. Имена: Ахмад — он, Нодира — она.",
     "Odamlar uchun jins maʼnoga qarab belgilanadi. «Папа» va «дедушка» — erkaklar, shuning uchun «он» (soʻz -а bilan tugasa ham). «Мама» va «бабушка» — «она». Juftliklar bor: студент — студентка, друг — подруга, брат — сестра. Ismlar: Ахмад — он, Нодира — она.",
     "For people the gender follows the meaning. «Папа» and «дедушка» are men, so they are «он» (even though the word ends in -а). «Мама» and «бабушка» are «она». There are pairs: студент — студентка, друг — подруга, брат — сестра. Names: Ахмад — он, Нодира — она."),
  T3("Говорим о человеке: «Он студент. Она студентка.» Слова «есть» нет (как в уроке A1-1.1): не «Он есть студент».",
     "Odam haqida gapiramiz: «Он студент. Она студентка.» «есть» soʻzi yoʻq (A1-1.1 darsidagidek): «Он есть студент» emas.",
     "We speak about a person: «Он студент. Она студентка.» There is no word «есть» (as in lesson A1-1.1): not «Он есть студент».")
 ],
 cafe:[
  T3("Слова «кафе» и «метро» заканчиваются на -е и -о: это «оно». Они не изменяются. «Это кафе. Оно там.» «Это метро. Оно здесь.»",
     "«кафе» va «метро» soʻzlari -е va -о bilan tugaydi: bular «оно». Ular oʻzgarmaydi. «Это кафе. Оно там.» «Это метро. Оно здесь.»",
     "The words «кафе» and «метро» end in -е and -о: they are «оно». They do not change. «Это кафе. Оно там.» «Это метро. Оно здесь.»")
 ],
 where:[
  T3("Сначала спрашиваем «Где …?», потом отвечаем «Вот он», «Вот она» или «Вот оно». Местоимение выбираем по слову, о котором спросили: Где стол? — Вот он. Где книга? — Вот она. Где окно? — Вот оно.",
     "Avval «Где …?» deb soʻraymiz, soʻng «Вот он», «Вот она» yoki «Вот оно» deb javob beramiz. Olmoshni soʻralgan soʻzga qarab tanlaymiz: Где стол? — Вот он. Где книга? — Вот она. Где окно? — Вот оно.",
     "First we ask «Где …?», then we answer «Вот он», «Вот она» or «Вот оно». We choose the pronoun by the word asked about: Где стол? — Вот он. Где книга? — Вот она. Где окно? — Вот оно."),
  T3("Можно и так: «Это стол. Он здесь.» «Это книга. Она здесь.» «Это окно. Оно здесь.» После «не»: «Это не стол. Это окно. Оно здесь.» — «оно» говорит об окне, не о столе.",
     "Boshqacha ham mumkin: «Это стол. Он здесь.» «Это книга. Она здесь.» «Это окно. Оно здесь.» «не» dan keyin: «Это не стол. Это окно. Оно здесь.» — «оно» deraza haqida, stol haqida emas.",
     "You can also say: «Это стол. Он здесь.» «Это книга. Она здесь.» «Это окно. Оно здесь.» After «не»: «Это не стол. Это окно. Оно здесь.» — «оно» is about the window, not about the table.")
 ],
 read:[
  T3("«Он» читается [он]. «Она» читается [ана'], «оно» — [ано']: ударение на последнем слоге, а безударное «о» читается [а] (урок A1-0.6).",
     "«Он» [он] deb oʻqiladi. «Она» [ана'], «оно» [ано'] deb oʻqiladi: urgʻu oxirgi boʻgʻinda, urgʻusiz «о» esa [а] deb oʻqiladi (A1-0.6 darsi).",
     "«Он» is read [он]. «Она» is read [ана'], «оно» is read [ано']: the stress is on the last syllable, and an unstressed «о» is read [а] (lesson A1-0.6)."),
  T3("«Кафе» читается [кафэ']: буква «е» после «ф» читается [э]. В этом слове согласная перед «е» твёрдая.",
     "«Кафе» [кафэ'] deb oʻqiladi: «ф» dan keyingi «е» harfi [э] deb oʻqiladi. Bu soʻzda «е» dan oldingi undosh qattiq.",
     "«Кафе» is read [кафэ']: the letter «е» after «ф» is read [э]. In this word the consonant before «е» is hard.")
 ],
 write:[
  T3("В начале предложения — заглавная буква: Он здесь. Она там. Оно здесь. Внутри предложения — строчная: Вот он. Вот она. Вот оно.",
     "Gap boshida — bosh harf: Он здесь. Она там. Оно здесь. Gap ichida — kichik harf: Вот он. Вот она. Вот оно.",
     "At the start of a sentence — a capital letter: Он здесь. Она там. Оно здесь. Inside a sentence — a small letter: Вот он. Вот она. Вот оно."),
  T3("Имена — с заглавной буквы: Нодира, Ахмад. Слово «а» ставится после запятой: «Оно здесь, а она там.» (так в тексте; в заданиях запятые не проверяются).",
     "Ismlar — bosh harf bilan: Нодира, Ахмад. «а» soʻzi verguldan keyin turadi: «Оно здесь, а она там.» (matnda shunday; mashqlarda vergul tekshirilmaydi).",
     "Names start with a capital: Нодира, Ахмад. The word «а» comes after a comma: «Оно здесь, а она там.» (so in the text; commas are not checked in the exercises).")
 ],
 mother:{
  uz:["Oʻzbek tilida grammatik jins yoʻq: «u» — erkak, ayol va narsa uchun bir xil (u kitob, u stol, u deraza, u ona). Rus tilida esa har bir ot oʻz jinsiga ega, shuning uchun «u» ning uchta tarjimasi bor: «он», «она», «оно».",
      "Narsalar uchun ham «он», «она», «оно» deyiladi: «Где стол? — Вот он.» («Stol qayerda? — Mana u.») «Где книга? — Вот она.» («Kitob qayerda? — Mana u.») Oʻzbekchada ikkalasida ham «u». Toʻgʻri olmoshni soʻzga qarab tanlang.",
      "«Оно» — har qanday narsa uchun emas: faqat -о, -е bilan tugaydigan soʻzlar uchun (окно, слово, кафе, молоко). «Стол» — «оно» emas, «он».",
      "Odamlar uchun oʻzbekchada «yigit talaba» va «qiz talaba» deyiladi. Ruscha esa olmosh jinsni koʻrsatadi: «Он студент.», «Она студентка.»"],
  en:["In English only people get «he» and «she», and things are «it». Russian has three: он, она, оно — for people and for things. A table is «он», a book is «она», a window is «оно».",
      "«Where is the table? — Here it is.» is «Где стол? — Вот он.» But «Where is the book? — Here it is.» is «Где книга? — Вот она.» English says «it» both times; Russian chooses by the word.",
      "Do not use «оно» for every thing. «Оно» is only for words ending in -о, -е: окно, слово, кафе, молоко. «Стол» is «он», not «оно».",
      "A person is «он» or «она» by meaning: «Он студент.», «Она студентка.» Never «оно» for a person (here)."]
 },
 // слова из заданий: [ru (' — ударение), uz, en] — слова из уроков A1-0 и A1-1.1, нужные в упражнениях
 gloss:[
  ["брат","aka / uka","brother"],["сестра'","opa / singil","sister"],["друг","doʻst (yigit)","friend (male)"],["подру'га","dugona","friend (female)"],
  ["де'душка","bobo","grandfather"],["ба'бушка","buvi","grandmother"],["день","kun","day"],["мать","ona","mother"],["дочь","qiz (farzand)","daughter"],["соль","tuz","salt"],
  ["учи'тель","oʻqituvchi","teacher"],["метро'","metro","metro"],["семья'","oila","family"],["где","qayerda","where"],["вот","mana","here is"],["здесь","boʻsha yerda","here"],["там","oʻsha yerda","there"],
  ["Нодира', Ахма'д, Мари'я, Али'шер","ismlar","names"]
 ],
 chk:[
  T3("Я знаю: у каждого русского слова есть он, она или оно. Я учу слово вместе с местоимением.","Men bilaman: har bir rus soʻzida он, она yoki оно bor. Men soʻzni olmosh bilan birga oʻrganaman.","I know: every Russian word is он, она or оно. I learn a word together with its pronoun."),
  T3("Я могу сказать: «Это стол. Он здесь.», «Это книга. Она здесь.», «Это окно. Оно здесь.»","Men ayta olaman: «Это стол. Он здесь.», «Это книга. Она здесь.», «Это окно. Оно здесь.»","I can say: «Это стол. Он здесь.», «Это книга. Она здесь.», «Это окно. Оно здесь.»"),
  T3("Я знаю, как узнать род по последней букве, и помню слова на -ь, слово «папа» и слово «кафе».","Men jinsni oxirgi harf boʻyicha bilishni bilaman, -ь li soʻzlarni, «папа» va «кафе» soʻzlarini eslayman.","I know how to tell the gender by the last letter, and I remember the words in -ь, the word «папа» and the word «кафе»."),
  T3("Я могу ответить на вопрос «Где …?»: Вот он. Вот она. Вот оно.","Men «Где …?» savoliga javob bera olaman: Вот он. Вот она. Вот оно.","I can answer the question «Где …?»: Вот он. Вот она. Вот оно."),
  T3("Я знаю: стол — это «он», а не «оно». «Оно» — только слова на -о и -е.","Men bilaman: стол — «он», «оно» emas. «Оно» — faqat -о va -е li soʻzlar.","I know: стол is «он», not «оно». «Оно» is only for words in -о and -е.")
 ],
 next:[
  T3("Выучите основные слова: вкладка «Словарь» → «Учить» (10 минут в день).","Asosiy soʻzlarni oʻrganing: «Lugʻat» boʻlimi → «Oʻrganish» (kuniga 10 daqiqa).","Learn the core words: the «Words» tab → «Learn» (10 minutes a day)."),
  T3("Сделайте «Тренажёр» («Микс — 20 заданий»), потом обязательные упражнения в тетрадь и тест. Упражнения с пометкой «по желанию» — если есть время.","«Trenajyor» ni bajaring («Aralash — 20 ta topshiriq»), soʻng daftarga majburiy mashqlarni va testni. «Ixtiyoriy» belgili mashqlar — vaqt boʻlsa.","Do the «Trainer» («Mix — 20 tasks»), then the required exercises for your notebook and the test. Exercises marked «optional» are for when you have time."),
  T3("Следующий урок (A1-1.3): я, ты, вы и приветствие. Там «он», «она» и «они» встретятся с «я», «ты», «мы», «вы».","Keyingi dars (A1-1.3): я, ты, вы va salomlashish. U yerda «он», «она», «они» — «я», «ты», «мы», «вы» bilan uchrashadi.","Next lesson (A1-1.3): я, ты, вы and greetings. There «он», «она» and «они» meet «я», «ты», «мы», «вы».")
 ],
 kbd:T3("В тренажёре и тесте буквы нажимайте на экране («экранная клавиатура»: о, н, а) или печатайте на клавиатуре компьютера. Для упражнений в тетрадь клавиатура не нужна.",
  "Trenajyor va testda harflarni ekranda bosing («ekran klaviaturasi»: о, н, а) yoki kompyuter klaviaturasida yozing. Daftarga mashqlar uchun klaviatura kerak emas.",
  "In the trainer and the test, tap the letters on the screen (an «on-screen keyboard»: о, н, а) or type on a computer keyboard. The notebook exercises need no keyboard.")
};
