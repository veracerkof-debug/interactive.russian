LESSON.vocab=LESSON.vocab||{};
// Словарь урока A1-1.2 «Он, она, оно. Род существительных».
// Поля: [русское слово (' — ударение), uz (латиница 1995), en, род: 0 — «он», 1 — «она», 2 — «оно», ситуация (индекс в sits)]
// Слова уже известны из A1-0 и A1-1.1 (кроме «курс» и «кафе»); здесь они собраны по роду.
LESSON.vocab.sits=["На курсе","В классе","В кафе и дома"];
LESSON.vocab.words=[
 // 0 На курсе
 ["курс","kurs","course (a series of lessons)",0,0],["класс","sinf","classroom",0,0],["студе'нт","yigit talaba","student (male)",0,0],["студе'нтка","qiz talaba","student (female)",1,0],["сло'во","soʻz","word",2,0],
 // 1 В классе
 ["стол","stol","table",0,1],["слова'рь","lugʻat","dictionary",0,1],["кни'га","kitob","book",1,1],["тетра'дь","daftar","notebook",1,1],["дверь","eshik","door",1,1],["окно'","deraza","window",2,1],
 // 2 В кафе и дома
 ["кафе'","kafe","café",2,2],["молоко'","sut","milk",2,2],["па'па","ota","dad",0,2],["ма'ма","ona","mum",1,2]
];
// 9 основных слов: «он» — курс, стол, словарь, папа; «она» — книга, тетрадь, дверь; «оно» — окно, кафе. Остальные — дополнительные.
LESSON.vocab.core=["курс","стол","словарь","папа","книга","тетрадь","дверь","окно","кафе"];
LESSON.vocab.sitN=[["Kursda","Sinfda","Kafeda va uyda"],["On the course","In the classroom","In the café and at home"]];
LESSON.vocab.sitOf=w=>w[4];
LESSON.vocab.coreFirst=true;
LESSON.vocab.newPer=8;
const PRON=["Он","Она","Оно"];
LESSON.vocab.tags=(w,E)=>`<span class="tag">${PRON[w[3]]}</span>`;
LESSON.vocab.example=(w,E)=>E.fmt(`Это ${E.P(w)}. ${PRON[w[3]]} здесь.`);
LESSON.vocab.card=(w,E)=>`<p class="tag-line"><span class="tag">${PRON[w[3]]}</span> <span class="tag">${E.esc(E.sitN(w[4]))}</span></p><p class="ru">${LESSON.vocab.example(w,E)}</p>`;
