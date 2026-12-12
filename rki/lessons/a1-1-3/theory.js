/* Теория урока A1-1.3: функция (E) => HTML; вызывается при каждой отрисовке вкладки «Теория». Без картинок. */
LESSON.theory=function(E){
const {S,L,esc,fmt,ac,stressify,nat,tl,trF,MT,BT,HD,tabN,WORDS,CORESET,HASCORE,isCore,ALL,TESTN}=E;
const DLG=L.dlg,SIT=L.sit,TEXT=L.text,LANGTIP=L.langtip,EXT=L.extra,DLGT=L.dlgT,SITT=L.sitT,TEXTT=L.textT;
const tm=x=>x&&x.ru!=null?MT(x.ru,x.uz,x.en):"";
const item=x=>`<p>${MT(x.ru,x.uz,x.en)}</p>`;
const H3=k=>{const t=EXT.titles[k];return HD("h3","",fmt(t.ru),t.uz,t.en)};
const BTITLE=k=>{const t=EXT.titles[k];return `<b>${fmt(nat(t.uz,t.en,t.ru))}.</b> `};
const NOTE=(ru,uz,en)=>`<div class="note">${MT(ru,uz,en,h=>stressify(ac(h)))}</div>`;
const T=(a,b)=>`<td class="ru">${fmt(a)}${b?trF(b[0],b[1]):""}</td>`;
const dlg=DLG.map((d,i)=>`<h3>${fmt(nat(DLGT[i][0],DLGT[i][1],d.t))}</h3><div class="card dlg">${d.l.map(r=>`<p><span class="who">${r[0]}</span><span><span class="ru">${fmt(r[1])}</span>${trF(r[2],r[3])}</span></p>`).join("")}</div>`).join("");
const first=HASCORE?WORDS.filter(isCore):WORDS;
const grid=`<div class="wg">${first.map(w=>`<div><b>${fmt(w[0])}</b>${S.lang==="ru"?"":`<i>${esc(tl(w))}</i>`}</div>`).join("")}</div>`;
const nCore=HASCORE?CORESET.size:first.length;
const coreN=nat(`Avval ${nCore} ta asosiy soʻzni, keyin qolganlarini oʻrganing («${tabN("voc")}» boʻlimi).`,`First learn the ${nCore} core words, then the rest (the «${tabN("voc")}» tab).`,`Сначала выучите ${nCore} основных слов, потом остальные (вкладка «${tabN("voc")}»).`);
const svcRows=EXT.svc.map(r=>`<tr><td class="ru">${fmt(r[0])}</td><td>${esc(nat(r[1],r[2],r[0]))}</td></tr>`).join("");
const roles=[
 [MT("кто говорит","kim gapiryapti","who speaks"),"я","мы"],
 [MT("с кем говорят","kim bilan gaplashyapti","who is spoken to"),"ты · вы","вы"],
 [MT("о ком говорят","kim haqida gapiryapti","who is spoken about"),"он · она'","они'"]
];
const rolesT=`<div class="card tw"><table><tr><th>${BT("Роль","Rol","Role")}</th><th>${BT("Один человек","Bitta odam","One person")}</th><th>${BT("Несколько людей","Bir necha odam","Several people")}</th></tr>${roles.map(r=>`<tr><td>${r[0]}</td><td class="ru">${fmt(r[1])}</td><td class="ru">${fmt(r[2])}</td></tr>`).join("")}</table></div>`;
const tv=[
 [MT("друг, подруга, семья, ребёнок","doʻst, dugona, oila, bola","a friend, family, a child"),"ты","Приве'т!","Как тебя' зову'т?"],
 [MT("учитель, врач, незнакомый человек; несколько людей","oʻqituvchi, shifokor, notanish odam; bir necha kishi","a teacher, a doctor, a stranger; several people"),"вы","Здра'вствуйте!","Как вас зову'т?"]
];
const tvT=`<div class="card tw"><table><tr><th>${BT("Кому","Kimga","To whom")}</th><th>${BT("Слово","Soʻz","Word")}</th><th>${BT("Приветствие","Salom","Greeting")}</th><th>${BT("Вопрос об имени","Ism haqida savol","Question about the name")}</th></tr>${tv.map(r=>`<tr><td>${r[0]}</td><td class="ru"><span class="mark">${fmt(r[1])}</span></td><td class="ru">${fmt(r[2])}</td><td class="ru">${fmt(r[3])}</td></tr>`).join("")}</table></div>`;
const nm=[
 ["Как вас зову'т?","Меня' зову'т Ахма'д.","—"],
 ["Как тебя' зову'т?","Меня' зову'т Мари'я.","—"],
 ["Меня' зову'т Нодира'.","О'чень прия'тно.","О'чень прия'тно."]
];
const nmT=`<div class="card tw"><table>${nm.map(r=>`<tr><td class="ru">${fmt(r[0])}</td><td class="ru">${fmt(r[1])}</td></tr>`).join("")}</table></div>`;
const ex=[["Я студе'нт.","Men talabaman.","I am a student."],["Ты студе'нт?","Sen talabamisan?","Are you a student?"],["Он врач.","U shifokor.","He is a doctor."],["Она' студе'нтка.","U qiz talaba.","She is a student."],["Мы здесь.","Biz bu yerdamiz.","We are here."],["Они' там.","Ular oʻsha yerda.","They are there."],["Я не врач.","Men shifokor emasman.","I am not a doctor."]];
const exT=`<div class="card">${ex.map(r=>`<p><span class="ru">${fmt(r[0])}</span>${trF(r[1],r[2])}</p>`).join("")}</div>`;
return `<h1>${MT("Я, ты, вы… Здравствуйте!","Men, sen, siz… Assalomu alaykum!","I, you, he, she… Hello!")}</h1>
<div class="goal">${BTITLE("goal")}${tm(EXT.goal)} ${esc(coreN)}</div>
${HD("h2","part","Часть 1. Читаем","1-qism. Oʻqiymiz","Part 1. Reading")}${HD("h3","","Диалоги","Dialoglar","Dialogues")}${dlg}
${HD("h3","","Слова урока","Dars soʻzlari","Words of the lesson")}
<p>${MT("Основные слова урока. Остальные — во вкладке «"+tabN("voc")+"».","Dars uchun asosiy soʻzlar. Qolganlari — «"+tabN("voc")+"» boʻlimida.","Core words of the lesson. The rest are in the «"+tabN("voc")+"» tab.")}</p>
<div class="card">${grid}</div>
<p><button class="btn sec" data-go="voc">${BT("Весь словарь и карточки","Butun lugʻat va kartochkalar","Full word list and flashcards")}</button></p>
<p class="hint">${tm(EXT.stressnote)}</p>
${H3("svc")}<div class="card tw"><table class="words">${svcRows}</table></div>
${HD("h3","","Текст","Matn","Text")}
<div class="card"><h3 style="margin-top:0">${fmt(nat(TEXTT[0],TEXTT[1],TEXT.t))}</h3>${TEXT.s.map((x,i)=>`<p><span class="ru">${fmt(x)}</span>${trF(TEXT.u[i],TEXT.e[i])}</p>`).join("")}</div>
${HD("h3","","Одна тема — четыре ситуации","Bir mavzu — toʻrt vaziyat","One topic — four situations")}
<p>${MT("Сначала примеры, правило — во второй части. Люди разные, правило одно: кто говорит, с кем говорят и о ком говорят.","Avval misollar, qoida — ikkinchi qismda. Odamlar har xil, qoida bitta: kim gapiryapti, kim bilan gaplashyapti va kim haqida gapiryapti.","Examples first, the rule is in part 2. The people differ, the rule is the same: who speaks, who is spoken to and who is spoken about.")}</p>
${SIT.map((x,i)=>`<div class="card"><h3 style="margin-top:0">${fmt(nat(SITT[i][0],SITT[i][1],x.t))}</h3>${x.l.map(r=>`<p><span class="ru">${fmt(r[0])}</span>${trF(r[1],r[2])}</p>`).join("")}</div>`).join("")}
${HD("h2","part","Часть 2. Запоминаем","2-qism. Yodlaymiz","Part 2. Remembering")}
${HD("h3","","Я, ты, он, она, мы, вы, они","Men, sen, u, biz, siz, ular","I, you, he, she, we, you, they")}
${rolesT}
<div class="note">${BTITLE("note")}${tm(EXT.note)}</div>
${H3("anim")}${tvT}
<div class="note">${EXT.anim.map(item).join("")}</div>
${HD("h3","","Меня зовут … Как вас зовут?","Меня зовут … Как вас зовут?","Меня зовут … Как вас зовут?")}
${nmT}
${NOTE(`«Меня' зову'т Нодира'» — три слова целиком. Слова «меня'», «тебя'», «вас» — другие формы слов «я», «ты», «вы»: о них позже. Имя — с заглавной буквы.`,`«Меня' зову'т Нодира'» — uch soʻz butunicha. «Меня'», «тебя'», «вас» — «я», «ты», «вы» ning boshqa shakllari: ular haqida keyinroq. Ism — bosh harf bilan.`,`«Меня' зову'т Нодира'» — three words, learn them as a whole. «Меня'», «тебя'», «вас» are other forms of «я», «ты», «вы»: more about them later. A name takes a capital letter.`)}
${H3("neg")}${exT}
<div class="note">${EXT.neg.map(item).join("")}</div>
${H3("phon")}<div class="note">${EXT.phon.map(item).join("")}</div>
${H3("punct")}<div class="note">${EXT.punct.map(item).join("")}</div>
${LANGTIP[S.lang]?`<div class="note">${stressify(ac(LANGTIP[S.lang]))}</div>`:""}
${HD("h2","part","Часть 3. Проверьте себя","3-qism. Oʻzingizni tekshiring","Part 3. Check yourself")}
<ul class="check">${EXT.chk.map(r=>`<li>${MT(r[0],r[1],r[2])}</li>`).join("")}</ul>
${HD("h3","","Что делать дальше","Keyin nima qilish kerak","What to do next")}
<ol>${EXT.next.map(r=>`<li>${MT(r[0],r[1],r[2])}</li>`).join("")}</ol>
<div class="note">${BTITLE("kbd")}${tm(EXT.kbd)}</div>
<p>${MT(`Сейчас в уроке: ${WORDS.length} слов, ${ALL.length} упражнений, ${TESTN} вопросов в тесте.`,`Darsda: ${WORDS.length} ta soʻz, ${ALL.length} ta mashq, testda ${TESTN} ta savol.`,`In the lesson: ${WORDS.length} words, ${ALL.length} exercises, ${TESTN} questions in the test.`)}</p>
<p><button class="btn" data-go="voc">${BT("К словарю","Lugʻatga","To the words")}</button></p>`;
};
