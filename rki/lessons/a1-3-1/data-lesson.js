// Данные урока A1-3.1: диалоги, ситуации, текст, таблица существительных (единственное → множественное число), правила. Упражнения — ex-a.js, ex-b.js, ex-c.js.
// Правила: ' после гласной — знак ударения (показывается через ac() или подставляется движком). Узбекский — латиница 1995 (ʻ как в oʻ, gʻ); -mi слитно, -chi через дефис.
// Граница знаний: слова A1-0, A1-1.1–1.5, A1-2.1–2.5 и слова этого урока. Только именительный падеж; падежей, предлогов места и числительных перед существительным здесь нет.
// Таблица существительных: [ед. число, мн. число, uz ед., uz мн., en ед., en мн., 1 = живое (Кто?) / 0 = неживое (Что?) / 2 = не брать в вопрос «Кто/Что»]
LESSON.nouns=[
 ["стол","столы'","stol","stollar","table","tables",0],
 ["шкаф","шкафы'","shkaf","shkaflar","wardrobe","wardrobes",0],
 ["альбо'м","альбо'мы","albom","albomlar","album","albums",0],
 ["студе'нт","студе'нты","talaba (yigit)","talabalar","student (male)","students",1],
 ["телефо'н","телефо'ны","telefon","telefonlar","phone","phones",0],
 ["дива'н","дива'ны","divan","divanlar","sofa","sofas",0],
 ["журна'л","журна'лы","jurnal","jurnallar","magazine","magazines",0],
 ["биле'т","биле'ты","chipta","chiptalar","ticket","tickets",0],
 ["магази'н","магази'ны","doʻkon","doʻkonlar","shop","shops",0],
 ["авто'бус","авто'бусы","avtobus","avtobuslar","bus","buses",0],
 ["рестора'н","рестора'ны","restoran","restoranlar","restaurant","restaurants",0],
 ["фильм","фи'льмы","film","filmlar","film","films",0],
 ["парк","па'рки","park","parklar","park","parks",0],
 ["банк","ба'нки","bank","banklar","bank","banks",0],
 ["уро'к","уро'ки","dars","darslar","lesson","lessons",0],
 ["ма'льчик","ма'льчики","oʻgʻil bola","oʻgʻil bolalar","boy","boys",1],
 ["двор","дворы'","hovli","hovlilar","yard","yards",0],
 ["сад","сады'","bogʻ","bogʻlar","garden","gardens",0],
 ["каранда'ш","карандаши'","qalam","qalamlar","pencil","pencils",0],
 ["врач","врачи'","shifokor","shifokorlar","doctor","doctors",1],
 ["нож","ножи'","pichoq","pichoqlar","knife","knives",0],
 ["ключ","ключи'","kalit","kalitlar","key","keys",0],
 ["инжене'р","инжене'ры","muhandis","muhandislar","engineer","engineers",1],
 ["слова'рь","словари'","lugʻat","lugʻatlar","dictionary","dictionaries",0],
 ["гость","го'сти","mehmon","mehmonlar","guest","guests",1],
 ["води'тель","води'тели","haydovchi","haydovchilar","driver","drivers",1],
 ["музе'й","музе'и","muzey","muzeylar","museum","museums",0],
 ["трамва'й","трамва'и","tramvay","tramvaylar","tram","trams",0],
 ["кни'га","кни'ги","kitob","kitoblar","book","books",0],
 ["ру'чка","ру'чки","ruchka","ruchkalar","pen","pens",0],
 ["су'мка","су'мки","sumka","sumkalar","bag","bags",0],
 ["маши'на","маши'ны","mashina","mashinalar","car","cars",0],
 ["ко'мната","ко'мнаты","xona","xonalar","room","rooms",0],
 ["шко'ла","шко'лы","maktab","maktablar","school","schools",0],
 ["ко'шка","ко'шки","mushuk","mushuklar","cat","cats",1],
 ["соба'ка","соба'ки","it","itlar","dog","dogs",1],
 ["ла'мпа","ла'мпы","chiroq","chiroqlar","lamp","lamps",0],
 ["карти'на","карти'ны","kartina","kartinalar","picture, painting","pictures, paintings",0],
 ["газе'та","газе'ты","gazeta","gazetalar","newspaper","newspapers",0],
 ["игру'шка","игру'шки","oʻyinchoq","oʻyinchoqlar","toy","toys",0],
 ["скаме'йка","скаме'йки","skameyka","skameykalar","bench","benches",0],
 ["де'вочка","де'вочки","qiz bola","qiz bolalar","girl","girls",1],
 ["подру'га","подру'ги","dugona","dugonalar","friend (female)","friends (female)",1],
 ["студе'нтка","студе'нтки","talaba (qiz)","talabalar (qizlar)","student (female)","students (female)",1],
 ["ба'бушка","ба'бушки","buvi","buvilar","grandmother","grandmothers",1],
 ["де'душка","де'душки","bobo","bobolar","grandfather","grandfathers",1],
 ["ша'пка","ша'пки","qalpoq","qalpoqlar","hat","hats",0],
 ["ча'шка","ча'шки","piyola","piyolalar","cup","cups",0],
 ["ло'жка","ло'жки","qoshiq","qoshiqlar","spoon","spoons",0],
 ["тетра'дь","тетра'ди","daftar","daftarlar","notebook","notebooks",0],
 ["дверь","две'ри","eshik","eshiklar","door","doors",0],
 ["крова'ть","крова'ти","karavot","karavotlar","bed","beds",0],
 ["мышь","мы'ши","sichqon","sichqonlar","mouse","mice",1],
 ["тётя","тёти","xola, amma","xolalar, ammalar","aunt","aunts",1],
 ["дя'дя","дя'ди","togʻa, amaki","togʻalar, amakilar","uncle","uncles",1],
 ["семья'","се'мьи","oila","oilalar","family","families",2],
 ["фотогра'фия","фотогра'фии","fotosurat","fotosuratlar","photo","photos",0],
 ["пра'здник","пра'здники","bayram","bayramlar","holiday","holidays",0]
];
LESSON.dlg=[
 {t:"Диалог 1. Что это?",l:[
  ["— ","Что это?","Bu nima?","What is this?"],
  ["— ","Это книги.","Bu — kitoblar.","These are books."],
  ["— ","А это?","Bu-chi?","And this?"],
  ["— ","Это тетради и ручки.","Bu — daftarlar va ruchkalar.","These are notebooks and pens."],
  ["— ","А там?","U yerda-chi?","And there?"],
  ["— ","Там шкафы.","U yerda — shkaflar.","There are wardrobes."]]},
 {t:"Диалог 2. Кто это?",l:[
  ["— ","Анна, кто это?","Anna, bu kim?","Anna, who is this?"],
  ["— ","Это тётя и дядя.","Bu — xola va amaki.","This is my aunt and my uncle."],
  ["— ","А кто это?","Bu kim?","And who is this?"],
  ["— ","Это девочки и мальчики.","Bu — qiz bolalar va oʻgʻil bolalar.","These are girls and boys."],
  ["— ","А это?","Bu-chi?","And this?"],
  ["— ","Это гости!","Bu — mehmonlar!","These are guests!"]]},
 {t:"Диалог 3. Что там?",l:[
  ["— ","Данил, что здесь?","Danil, bu yerda nima bor?","Danil, what is here?"],
  ["— ","Здесь скамейки.","Bu yerda — skameykalar.","Here are benches."],
  ["— ","А там?","U yerda-chi?","And there?"],
  ["— ","Там игрушки. А там мальчики и девочки.","U yerda — oʻyinchoqlar. Anavi yerda — oʻgʻil bolalar va qiz bolalar.","There are toys. And there are boys and girls."]]}
];
LESSON.sit=[
 {t:"Комната",l:[["— Что здесь? — Здесь стол, диван и шкаф.","— Bu yerda nima bor? — Bu yerda stol, divan va shkaf.","— What is here? — Here are a table, a sofa and a wardrobe."],["— А там? — Там картины и газеты.","— U yerda-chi? — U yerda kartinalar va gazetalar.","— And there? — There are pictures and newspapers."]]},
 {t:"Класс",l:[["— Что это? — Это ручки и карандаши.","— Bu nima? — Bu — ruchkalar va qalamlar.","— What is this? — These are pens and pencils."],["— А это? — Это тетради и книги.","— Bu-chi? — Bu — daftarlar va kitoblar.","— And this? — These are notebooks and books."]]},
 {t:"Двор",l:[["— Что там? — Там скамейки.","— U yerda nima bor? — U yerda — skameykalar.","— What is there? — There are benches."],["— Кто там? — Там мальчики и девочки.","— U yerda kim bor? — U yerda — oʻgʻil bolalar va qiz bolalar.","— Who is there? — There are boys and girls."]]},
 {t:"Фотографии",l:[["— Кто это? — Это тётя и дядя.","— Bu kim? — Bu — xola va amaki.","— Who is this? — This is my aunt and my uncle."],["— А это? — Это бабушка и дедушка.","— Bu-chi? — Bu — buvi va bobo.","— And this? — This is my grandmother and my grandfather."]]},
 {t:"Праздник",l:[["— Кто там? — Там гости!","— U yerda kim bor? — U yerda — mehmonlar!","— Who is there? — There are guests!"],["— Вот альбом. Здесь фотографии.","— Mana albom. Bu yerda — fotosuratlar.","— Here is an album. Here are photographs."]]}
];
LESSON.text={t:"Читаем: «Нодира, Данил и Анна»",
 s:["Меня зовут Нодира. Это моя комната. Здесь стол, диван и шкаф. Вот книги, тетради и ручки. Там картины.","Меня зовут Данил. Это мой двор. Здесь скамейки. Там мальчики и девочки. Вот игрушки.","Меня зовут Анна. Это мой альбом. Здесь фотографии. Это тётя и дядя. Это мама и папа."],
 u:["Mening ismim Nodira. Bu mening xonam. Bu yerda stol, divan va shkaf. Mana kitoblar, daftarlar va ruchkalar. U yerda kartinalar.","Mening ismim Danil. Bu mening hovlim. Bu yerda skameykalar. U yerda oʻgʻil bolalar va qiz bolalar. Mana oʻyinchoqlar.","Mening ismim Anna. Bu mening albomim. Bu yerda fotosuratlar. Bu — xola va amaki. Bu — ona va ota."],
 e:["My name is Nodira. This is my room. Here are a table, a sofa and a wardrobe. Here are books, notebooks and pens. There are pictures.","My name is Danil. This is my yard. Here are benches. There are boys and girls. Here are toys.","My name is Anna. This is my album. Here are photographs. This is my aunt and my uncle. This is my mum and my dad."]};
// «Мой мир»: образцы итоговой задачи (что это — здесь — там — вот)
LESSON.models=[
 {ru:"Меня зовут Нодира. Это моя комната. Здесь стол, диван и шкаф. Вот книги и тетради. Там картины.",uz:"Mening ismim Nodira. Bu mening xonam. Bu yerda stol, divan va shkaf. Mana kitoblar va daftarlar. U yerda kartinalar.",en:"My name is Nodira. This is my room. Here are a table, a sofa and a wardrobe. Here are books and notebooks. There are pictures."},
 {ru:"Меня зовут Алишер. Это мой двор. Здесь скамейки. Там мальчики и девочки. Вот фотографии.",uz:"Mening ismim Alisher. Bu mening hovlim. Bu yerda skameykalar. U yerda oʻgʻil bolalar va qiz bolalar. Mana fotosuratlar.",en:"My name is Alisher. This is my yard. Here are benches. There are boys and girls. Here are photographs."},
 {ru:"Меня зовут Кейт. Это мой альбом. Здесь фотографии. Это тётя и дядя. Это бабушка и дедушка.",uz:"Mening ismim Keyt. Bu mening albomim. Bu yerda fotosuratlar. Bu — xola va amaki. Bu — buvi va bobo.",en:"My name is Kate. This is my album. Here are photographs. This is my aunt and my uncle. This is my grandmother and my grandfather."}
];
// правила: [ед. число оканчивается на …, мн. число, пример 1, пример 2, uz, en]
LESSON.rules=[
 ["согласную","-ы","стол → столы","шкаф → шкафы",["undosh bilan","a consonant"]],
 ["-а","-ы","комната → комнаты","школа → школы",["-а bilan","-а"]],
 ["-ь","-и","тетрадь → тетради","дверь → двери",["-ь bilan","-ь"]],
 ["-й","-и","музей → музеи","трамвай → трамваи",["-й bilan","-й"]],
 ["-я","-и","тётя → тёти","семья → семьи",["-я bilan","-я"]],
 ["г, к, х, ж, ш, ч, щ","-и","книга → книги","врач → врачи",["shu undoshlardan keyin — doim -и","after these consonants — always -и"]]
];
// знак ударения подставляется в русский текст при показе: все слова таблицы и служебные слова урока
LESSON.stress=LESSON.stress||{extra:[]};
(function(){
 const ex=LESSON.stress.extra;const have=new Set(ex.map(x=>x[0]));
 const add=(s)=>{const p=s.replace(/'/g,"");if(!have.has(p)&&/[аеиоуыэюя].*[аеиоуыэюя]/i.test(p)&&p.indexOf("ё")<0){have.add(p);ex.push([p,s])}};
 LESSON.nouns.forEach(n=>{add(n[0]);add(n[1])});
 ["э'то","зде'сь","они'","меня'","зову'т","моя'","мо'й","и'мя","хорошо'","говори'т","анна","ахма'д","мари'я","али'шер","ноди'ра","ке'йт","дани'л"].forEach(s=>{if(s==="анна")return;add(s)});
 [["анна","а'нна"],["ахмад","ахма'д"],["мария","мари'я"],["алишер","али'шер"],["нодира","ноди'ра"],["кейт","ке'йт"],["данил","дани'л"]].forEach(p=>{if(!have.has(p[0])){have.add(p[0]);ex.push(p)}});
})();
