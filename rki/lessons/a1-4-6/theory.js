/* Теория урока A1-4.6: функция (E) => HTML; вызывается при каждой отрисовке вкладки «Теория». Ступень Л1: родной язык + русские команды. */
LESSON.theory=function(E){
const {S,L,esc,fmt,nat,tl,trF,pl,WORDS,isCore,ALL,TESTN,tabN}=E;
const DLG=L.dlg,SIT=L.sit,TEXT=L.text,DLGT=L.dlgT,SITT=L.sitT,MODELS=L.models;
const ru=S.lang==="ru";
const NT=(a,b,c)=>ru?fmt(a):fmt(nat(b,c));   // длинный текст — только родной язык (русская строка — лишь в заголовках и командах)
const P=(a,b,c)=>`<p>${NT(a,b,c)}</p>`;
// заголовки и подписи: в режиме «Русский» — русские, иначе — только родной язык (на Л1 русский метаязык не показываем; русские команды — отдельно)
const BT=(a,b,c)=>NT(a,b,c),MT=NT;
const HD=(tag,cls,a,b,c)=>`<${tag}${cls?` class="${cls}"`:""}>${NT(a,b,c)}</${tag}>`;
// таблица: head — [ru,uz,en] столбцов; rows — [ячейка, …], ячейка — строка (русский материал), [uz,en] (метаязык) или [ru,uz,en]
const cell=c=>typeof c==="string"?`<td class="ru">${fmt(c)}</td>`:c.length===3?`<td>${ru?fmt(c[0]):esc(nat(c[1],c[2],""))}</td>`:`<td>${ru?"":esc(nat(c[0],c[1],""))}</td>`;
const TBL=(head,rows)=>`<div class="card tw"><table>${head?`<tr>${head.map(h=>`<th>${BT(h[0],h[1],h[2])}</th>`).join("")}</tr>`:""}${rows.map(r=>`<tr>${r.map(cell).join("")}</tr>`).join("")}</table></div>`;
const NOTE=(title,body)=>`<div class="note"><b>${/[?!]$/.test(title)?title:title+"."}</b> ${body}</div>`;
const nW=WORDS.length,nC=WORDS.filter(isCore).length;
const nR=ALL.filter(e=>e.req).length,mR=ALL.filter(e=>e.req).reduce((a,e)=>a+(e.min||0),0);
const reqNums=ALL.filter(e=>e.req).map(e=>e.n).join(", ");
const grid=`<div class="wg">${WORDS.filter(isCore).map(w=>`<div><b>${fmt(w[0])}</b>${ru?"":`<i>${esc(tl(w))}</i>`}</div>`).join("")}</div>`;
const gridX=`<div class="wg">${WORDS.filter(w=>!isCore(w)).map(w=>`<div><b>${fmt(w[0])}</b>${ru?"":`<i>${esc(tl(w))}</i>`}</div>`).join("")}</div>`;
const dlg=DLG.map((d,i)=>`<h3>${fmt(nat(DLGT[i][0],DLGT[i][1],d.t))}</h3><div class="card dlg">${d.l.map(r=>`<p><span class="who">${r[0]}</span><span><span class="ru">${fmt(r[1])}</span>${trF(r[2],r[3])}</span></p>`).join("")}</div>`).join("");
const sit=SIT.map((x,i)=>`<div class="card"><h3 style="margin-top:0">${fmt(nat(SITT[i][0],SITT[i][1],x.t))}</h3>${x.l.map(r=>`<p><span class="ru">${fmt(r[0])}</span>${trF(r[1],r[2])}</p>`).join("")}</div>`).join("");
const textB=`<div class="card"><h3 style="margin-top:0">${fmt(nat(L.textT[0],L.textT[1],TEXT.t))}</h3>${TEXT.s.map((s,i)=>`<p><span class="ru">${fmt(s)}</span>${trF(TEXT.u[i],TEXT.e[i])}</p>`).join("")}</div>`;
const H3=[["Кто? Что?","Kim? Nima?","Who? What?"],["О ком? О чём?","О ком? О чём?","О ком? О чём?"],["Перевод","Tarjima","Translation"]];
const rowsOf=a=>a.map(r=>[r[0],r[1],[r[2],r[3]]]);
const goalRu=`Сказать, о ком и о чём вы говорите, думаете, мечтаете: о маме, об Италии, обо мне, о тебе. Выбрать «о» или «об». Запомнить: после «о» всегда -е (о лесе), а не -у. Повторить итог модуля «Где?».`;
const goalUz=`Kim va nima haqida gapirishingiz, oʻylashingiz, orzu qilishingizni aytish: о маме, об Италии, обо мне, о тебе. «о» yoki «об» ni tanlash. Esda tuting: «о» dan keyin doim -е (о лесе), -у emas. «Где?» moduli yakunini takrorlash.`;
const goalEn=`To say who and what you talk, think and dream about: о маме, об Италии, обо мне, о тебе. To choose «о» or «об». To remember: after «о» it is always -е (о лесе), never -у. To review the module «Где?».`;
const compUz=[`Oʻzbek tilida «haqida» soʻzdan keyin keladi: «Moskva haqida». Ruscha «о» soʻzdan oldin turadi: «о Москве». Soʻzning oxiri ham oʻzgaradi: Москва → о Москве.`,`Olmosh ham oʻzgaradi: men haqimda — обо мне, sen haqingda — о тебе. «u haqida» ruschada ikkita: о нём (erkak), о ней (ayol).`,`«об» oʻzbek tilida yoʻq. Unli bilan boshlanadigan soʻz oldidan «об» deymiz: об Анне, об Италии. Bu gapirishni yengillashtiradi.`,`Ruschada «Где?» va «о чём?» da soʻzning oxiri har xil boʻlishi mumkin: в лесу — о лесе.`];
const compEn=[`In English «about» stands before the word: «about Moscow». Russian «о» also stands before the word, but the word changes its ending too: Москва → о Москве.`,`In English «him» and «her» are different words, and so are «о нём» and «о ней» in Russian. But Russian changes all the pronouns after «о»: обо мне, о тебе, о нас, о вас, о них.`,`English has no «об»: in Russian, before а, и, у, э, о we say «об»: об Анне, об Италии. It is easier to say.`,`In Russian the ending for «Где?» and for «о чём?» can be different: в лесу — о лесе.`];
const compare=ru?"":NOTE(BT("Если сравнить с вашим языком","Ona tilingiz bilan solishtirsak","Compared with your language"),`<ul style="margin:6px 0 0 18px;padding:0">${(S.lang==="uz"?compUz:compEn).map(t=>`<li>${fmt(t)}</li>`).join("")}</ul>`);
const cmds=`<div class="card tw"><table>${[["Повторите","Takrorlang","Repeat"]].map(c=>`<tr><td class="ru"><b>${fmt(c[0])}</b></td><td>${ru?"":esc(nat(c[1],c[2]))}</td></tr>`).join("")}</table></div>`;
const cmdsOld=`<div class="card tw"><table>${[["Читайте","Oʻqing","Read"],["Ответьте","Javob bering","Answer"],["Соедините","Bogʻlang","Match, connect"],["Выберите","Tanlang","Choose"],["Вставьте","Qoʻying, yozing","Insert, fill in"],["Напишите","Yozing","Write"],["Скажите","Ayting","Say"]].map(c=>`<tr><td class="ru">${fmt(c[0])}</td><td>${ru?"":esc(nat(c[1],c[2]))}</td></tr>`).join("")}</table></div>`;
const proEx=["Мама думает обо мне.","Я часто думаю о тебе.","Мы говорим о нём.","Папа говорит о ней.","Они думают о нас.","Анна рассказывает о вас.","Мы много говорим о них."];
const proRows=L.proList.map((r,i)=>[r[0],r[1],proEx[i],[r[2],r[3]]]);
const persons=["я","ты","он, она","мы","вы","они"];
const vTbl=(names)=>`<div class="card tw"><table><tr><th></th>${names.map(n=>`<th class="ru">${fmt(n)}</th>`).join("")}</tr>${persons.map((p,i)=>`<tr><td class="ru">${fmt(p)}</td>${names.map(n=>`<td class="ru">${fmt(L.verbs.find(v=>v[0].replace(/'/g,"")===n)[1][i])}</td>`).join("")}</tr>`).join("")}</table></div>`;
const recap=[
 ["A1-4.1",["в / на + -е","в / на + -е: «Где?» ning asosiy shakli","в / на + -е: the basic «Где?» form"],"в школе · на почте"],
 ["A1-4.2",["-у после в / на; города; кафе без изменений","в / на dan keyin -у; shaharlar; кафе oʻzgarmaydi","-у after в / на; cities; кафе does not change"],"в лесу · на мосту · в Москве · в кафе"],
 ["A1-4.3",["-ия → -ии; в или на: 20 мест","-ия → -ии; в yoki на: 20 ta joy","-ия → -ии; в or на: 20 places"],"в России · на станции · на лекции"],
 ["A1-4.4",["Прилагательные: какой?","Sifatlar: «какой?»","Adjectives: «какой?»"],"новый стол · новая лампа · новое окно · новые стулья"],
 ["A1-4.5",["Прилагательные в форме «Где?»","Sifatlar «Где?» shaklida","Adjectives in the «Где?» form"],"в новом доме · в новой квартире"],
 ["A1-4.6",["о ком? о чём? обо мне, о тебе","о ком? о чём? обо мне, о тебе","о ком? о чём? обо мне, о тебе"],"об Анне · о Москве · обо мне"]
];
return `<h1>${esc(nat(L.title.uz,L.title.en,L.title.ru))}</h1>
<div class="goal"><b>${BT("Цель урока","Darsning maqsadi","Aim of the lesson")}.</b> ${NT(goalRu,goalUz,goalEn)} ${NT(`Сначала выучите ${nC} основных слов, потом остальные (вкладка «${tabN("voc")}»).`,`Avval ${nC} ta asosiy soʻzni, keyin qolganlarini oʻrganing («${tabN("voc")}» boʻlimi).`,`First learn the ${nC} core words, then the rest (the «${tabN("voc")}» tab).`)}</div>
${HD("h2","part","Часть 1. Читаем","1-qism. Oʻqiymiz","Part 1. Reading")}${HD("h3","","Диалоги","Dialoglar","Dialogues")}${dlg}
${HD("h3","","Слова урока","Dars soʻzlari","Words of the lesson")}
${P("Это формы местоимений после «о», несколько слов для рассказа и два глагола. Все они нужны, чтобы сказать: «о ком?» и «о чём?». Сначала учите основные слова.","Bu olmoshlarning «о» dan keyingi shakllari, hikoya uchun bir necha soʻz va ikkita feʼl. Hammasi «о ком?» va «о чём?» deyish uchun kerak. Avval asosiy soʻzlarni oʻrganing.","These are the forms of the pronouns after «о», a few words for a story and two verbs. You need them all to say «о ком?» and «о чём?». Learn the core words first.")}
${P("Основные слова:","Asosiy soʻzlar:","Core words:")}${grid}
${P("Остальные слова — читаем и понимаем:","Qolgan soʻzlar — oʻqiymiz va tushunamiz:","The other words — we read and understand:")}${gridX}
${HD("h3","","Как читать","Qanday oʻqiladi","How to read")}
<ul>
<li>${NT("«о» и «об» читаем вместе со следующим словом, как одно слово: «о ма́ме», «об А́нне».","«о» va «об» ni keyingi soʻz bilan birga, bitta soʻz kabi oʻqiymiz: «о ма́ме», «об А́нне».","We read «о» and «об» together with the next word, like one word: «о ма́ме», «об А́нне».")}</li>
<li>${NT("«обо мне» — три буквы «обо». Не говорите «о мне».","«обо мне» — uchta harf «обо». «о мне» demang.","«обо мне» has three letters «обо». Do not say «о мне».")}</li>
<li>${NT("Ударение (знак ́) не двигается: шко́ла → о шко́ле, Москва́ → о Москве́. В слове «тебе́» ударение на последнем слоге.","Urgʻu (belgi ́) koʻchmaydi: шко́ла → о шко́ле, Москва́ → о Москве́. «тебе́» soʻzida urgʻu oxirgi boʻgʻinda.","The stress (the mark ́) does not move: шко́ла → о шко́ле, Москва́ → о Москве́. In «тебе́» the stress is on the last syllable.")}</li>
</ul>
${HD("h3","","Команды урока","Dars buyruqlari","Commands of the lesson")}
${P("В заданиях рядом с вашим языком стоит короткая русская команда. Сегодня — одна новая команда:","Topshiriqlarda ona tilingiz yonida qisqa ruscha buyruq turadi. Bugun — bitta yangi buyruq:","In the tasks, a short Russian command stands next to your language. Today there is one new command:")}${cmds}
${P("Эти команды вы уже знаете:","Bu buyruqlarni siz allaqachon bilasiz:","You already know these commands:")}${cmdsOld}
${HD("h3","","Текст","Matn","Text")}${textB}
${HD("h2","part","Часть 2. Запоминаем","2-qism. Yodlaymiz","Part 2. Remembering")}
${HD("h3","","О ком? О чём?","О ком? О чём?","О ком? О чём?")}
${P("К человеку вопрос — «О ком?». К вещи, месту, городу — «О чём?». Ответ — «о» + слово на -е: мама → о маме.","Odamga savol — «О ком?». Narsa, joy, shaharga — «О чём?». Javob — «о» + -е bilan tugagan soʻz: мама → о маме.","For a person the question is «О ком?». For a thing, a place or a city — «О чём?». The answer is «о» + a word ending in -е: мама → о маме.")}
${TBL([["Кто? Что?","Kim? Nima?","Who? What?"],["Вопрос","Savol","Question"],["Ответ","Javob","Answer"]],[["мама","О ком?","о маме"],["школа","О чём?","о школе"],["Анна","О ком?","об Анне"],["Москва","О чём?","о Москве"]])}
${HD("h3","","Слова с «о»","«о» bilan soʻzlar","Words with «о»")}
${TBL(H3,rowsOf(L.oList))}
${HD("h3","","Слова с «об»","«об» bilan soʻzlar","Words with «об»")}
${P("Если слово начинается на а, и, у, э, о, перед ним ставим «об»:","Soʻz а, и, у, э, о bilan boshlansa, uning oldiga «об» qoʻyamiz:","If the word starts with а, и, у, э, о, we put «об» before it:")}
${TBL(H3,rowsOf(L.obList))}
${NOTE(BT("Почему так","Nima uchun shunday","Why")+"?",MT("Два гласных звука рядом говорить трудно: «о Анне» → «об Анне». Перед согласной, а также перед я, е, ё, ю — «о»: о маме. Слова на -ия кончаются на -ии: Россия → о России, Италия → об Италии.","Ikkita unli yonma-yon aytish qiyin: «о Анне» → «об Анне». Undoshdan, shuningdek я, е, ё, ю dan oldin — «о»: о маме. -ия bilan tugaydigan soʻzlar -ии bilan tugaydi: Россия → о России, Италия → об Италии.","Two vowel sounds in a row are hard to say: «о Анне» → «об Анне». Before a consonant, and also before я, е, ё, ю — «о»: о маме. Words ending in -ия end in -ии: Россия → о России, Италия → об Италии."))}
${HD("h3","","Не -у: в лесу — о лесе","-у emas: в лесу — о лесе","Not -у: в лесу — о лесе")}
${P("Вы уже знаете -у: «в лесу», «на берегу», «на мосту». Но после «о» такого -у нет. После «о» всегда -е:","Siz -у ni bilasiz: «в лесу», «на берегу», «на мосту». Lekin «о» dan keyin bunday -у yoʻq. «о» dan keyin doim -е:","You already know -у: «в лесу», «на берегу», «на мосту». But after «о» there is no such -у. After «о» it is always -е:")}
${TBL([["Кто? Что?","Kim? Nima?","Who? What?"],["Где?","Qayerda?","Where?"],["О чём?","Nima haqida?","About what?"],["Перевод","Tarjima","Translation"]],L.lwList.map(r=>[r[0],r[1],r[2],[r[3],r[4]]]))}
${NOTE(BT("Почему так","Nima uchun shunday","Why")+"?",MT("-у — особая форма только для «Где?» у нескольких слов. Для «о чём?» особой формы нет: обычное -е. Не говорите «о лесу» — это ошибка.","-у — faqat «Где?» uchun bir necha soʻzdagi alohida shakl. «о чём?» uchun alohida shakl yoʻq: oddiy -е. «о лесу» demang: bu xato.","-у is a special form only for «Где?» in a few words. For «о чём?» there is no special form: the usual -е. Do not say «о лесу»: it is a mistake."))}
${HD("h2","part","Часть 3. Обо мне, о тебе","3-qism. Обо мне, о тебе","Part 3. Обо мне, о тебе")}
${HD("h3","","Местоимения после «о»","«о» dan keyin olmoshlar","Pronouns after «о»")}
${P("После «о» местоимения меняются. Вот все семь форм — выучите их как готовые модели:","«о» dan keyin olmoshlar oʻzgaradi. Mana barcha yetti shakl — ularni tayyor modellar sifatida yodlang:","After «о» the pronouns change. Here are all seven forms — learn them as ready models:")}
${TBL([["Кто?","Kim?","Who?"],["О ком?","О ком?","О ком?"],["Пример","Misol","Example"],["Перевод","Tarjima","Translation"]],proRows)}
${NOTE(BT("Почему так","Nima uchun shunday","Why")+"?",MT("В «нём, ней, них» после «о» появляется н-. Не «о его», не «о её», не «о их»: его, её, их — это «его книга», «их дом». А «обо мне» — с «обо», а не с «о». Слова «мне» и «тебе» вы уже знаете (мне 21 год).","«нём, ней, них» da «о» dan keyin н- paydo boʻladi. «о его», «о её», «о их» demang: его, её, их — «его книга», «их дом» uchun. «обо мне» — «о» emas, «обо» bilan. «мне» va «тебе» soʻzlarini siz allaqachon bilasiz (мне 21 год).","In «нём, ней, них» an н- appears after «о». Not «о его», not «о её», not «о их»: его, её, их are for «его книга», «их дом». And «обо мне» is with «обо», not with «о». You already know the words «мне» and «тебе» (мне 21 год)."))}
${HD("h3","","Глаголы: о ком? о чём?","Feʼllar: о ком? о чём?","Verbs: о ком? о чём?")}
${P("Два новых глагола. Они ставятся рядом с «о»: «Я мечтаю об Италии», «Анна рассказывает о маме».","Ikkita yangi feʼl. Ular «о» bilan keladi: «Я мечтаю об Италии», «Анна рассказывает о маме».","Two new verbs. They go with «о»: «Я мечтаю об Италии», «Анна рассказывает о маме».")}
${vTbl(["рассказывать","мечтать"])}
${P("С «о» вы уже знаете эти глаголы:","«о» bilan keladigan bu feʼllarni siz allaqachon bilasiz:","You already know these verbs with «о»:")}
${vTbl(["думать","говорить","читать"])}
${compare}
${HD("h3","","Пишем правильно","Toʻgʻri yozamiz","Writing correctly")}
<ul>
<li>${NT("«о» и «об» пишем отдельно от следующего слова: «о маме», «об Анне».","«о» va «об» ni keyingi soʻzdan alohida yozamiz: «о маме», «об Анне».","We write «о» and «об» separately from the next word: «о маме», «об Анне».")}</li>
<li>${NT("«обо мне» — два слова, пишем отдельно.","«обо мне» — ikkita soʻz, alohida yoziladi.","«обо мне» — two words, written separately.")}</li>
<li>${NT("В слове «нём» пишем ё: «о нём».","«нём» soʻzida ё yoziladi: «о нём».","In the word «нём» we write ё: «о нём».")}</li>
<li>${NT("Имена — с заглавной буквы: «об Анне», «о Нодире».","Ismlar bosh harf bilan yoziladi: «об Анне», «о Нодире».","Names have a capital letter: «об Анне», «о Нодире».")}</li>
</ul>
${HD("h3","","Ситуации","Vaziyatlar","Situations")}${sit}
${HD("h2","part","Часть 4. Итог модуля «Где?»","4-qism. «Где?» moduli yakuni","Part 4. Review of the module «Где?»")}
${HD("h3","","Где? и о чём?","Где? va о чём?","Где? and о чём?")}
${P("Одно слово — две формы. «Где?» — в / на + -е (-у, -ии). «О чём?» — о / об + -е (-ии).","Bitta soʻz — ikkita shakl. «Где?» — в / на + -е (-у, -ии). «О чём?» — о / об + -е (-ии).","One word — two forms. «Где?» — в / на + -е (-у, -ии). «О чём?» — о / об + -е (-ии).")}
${TBL([["Кто? Что?","Kim? Nima?","Who? What?"],["Где?","Qayerda?","Where?"],["О чём?","Nima haqida?","About what?"]],L.sumList)}
${P("Если у слова есть прилагательное, оно тоже меняется (4.4–4.5): мужской и средний род — -ом, женский род — -ой.","Soʻzda sifat boʻlsa, u ham oʻzgaradi (4.4–4.5): erkak va oʻrta jins — -ом, ayol jinsi — -ой.","If the word has an adjective, it changes too (4.4–4.5): masculine and neuter — -ом, feminine — -ой.")}
${TBL([["Кто? Что?","Kim? Nima?","Who? What?"],["Где?","Qayerda?","Where?"]],[["новый парк","в новом парке"],["большая школа","в большой школе"],["красивая станция","на красивой станции"],["маленькое кафе","в маленьком кафе"]])}
${HD("h3","","Что вы умеете: шесть уроков","Nimani bilasiz: oltita dars","What you can do: six lessons")}
${TBL([["Урок","Dars","Lesson"],["Тема","Mavzu","Topic"],["Пример","Misol","Example"]],recap.map(r=>[r[0],r[1],r[2]]))}
${HD("h2","part","Часть 5. Расскажи о себе","5-qism. Oʻzingiz haqingizda gapiring","Part 5. Tell about yourself")}
${HD("h3","","Образцы","Namunalar","Models")}
${MODELS.map(m=>`<div class="card"><p class="ru">${fmt(m.ru)}</p>${trF(m.uz,m.en)}</div>`).join("")}
${HD("h3","","Как готовиться","Qanday tayyorlanish kerak","How to prepare")}
<ol>
<li>${NT("Скажите, где вы сейчас: «Сейчас я в … / на …».","Hozir qayerdaligingizni ayting: «Сейчас я в … / на …».","Say where you are now: «Сейчас я в … / на …».")}</li>
<li>${NT("Скажите, о ком вы часто думаете: «Я часто думаю о … / об …».","Kim haqida tez-tez oʻylashingizni ayting: «Я часто думаю о … / об …».","Say who you often think about: «Я часто думаю о … / об …».")}</li>
<li>${NT("Скажите, о чём вы мечтаете: «Я мечтаю о … / об …».","Nima haqida orzu qilishingizni ayting: «Я мечтаю о … / об …».","Say what you dream about: «Я мечтаю о … / об …».")}</li>
<li>${NT("Скажите, кто думает о вас: «Мама думает обо мне».","Kim siz haqingizda oʻylashini ayting: «Мама думает обо мне».","Say who thinks about you: «Мама думает обо мне».")}</li>
</ol>
${HD("h2","part","Часть 6. Проверьте себя","6-qism. Oʻzingizni tekshiring","Part 6. Check yourself")}
<ul>
<li>${NT("Я говорю «о маме», «о школе», «о Москве» (-е) и «о России», «об Италии» (-ии).","Men «о маме», «о школе», «о Москве» (-е) va «о России», «об Италии» (-ии) deyman.","I say «о маме», «о школе», «о Москве» (-е) and «о России», «об Италии» (-ии).")}</li>
<li>${NT("Перед а, и, у, э, о я говорю «об»: «об Анне», «об уроке».","а, и, у, э, о dan oldin men «об» deyman: «об Анне», «об уроке».","Before а, и, у, э, о I say «об»: «об Анне», «об уроке».")}</li>
<li>${NT("Я не говорю «о лесу»: после «о» всегда -е: «о лесе», «о береге».","Men «о лесу» demayman: «о» dan keyin doim -е: «о лесе», «о береге».","I do not say «о лесу»: after «о» it is always -е: «о лесе», «о береге».")}</li>
<li>${NT("Я знаю семь форм: обо мне, о тебе, о нём, о ней, о нас, о вас, о них.","Men yetti shaklni bilaman: обо мне, о тебе, о нём, о ней, о нас, о вас, о них.","I know the seven forms: обо мне, о тебе, о нём, о ней, о нас, о вас, о них.")}</li>
<li>${NT("Я различаю «Где?» и «о чём?»: «в лесу» — «о лесе», «на мосту» — «о мосте».","Men «Где?» va «о чём?» ni farqlayman: «в лесу» — «о лесе», «на мосту» — «о мосте».","I tell «Где?» from «о чём?»: «в лесу» — «о лесе», «на мосту» — «о мосте».")}</li></ul>
${HD("h3","","Что делать дальше","Keyin nima qilish kerak","What to do next")}
<ol>
<li>${NT(`Выучите слова: «${tabN("voc")}» → «Учить» (10 минут в день). Сначала ${nC} основных.`,`Soʻzlarni oʻrganing: «${tabN("voc")}» → «Oʻrganish» (kuniga 10 daqiqa). Avval ${nC} ta asosiy soʻz.`,`Learn the words: «${tabN("voc")}» → «Learn» (10 minutes a day). First the ${nC} core words.`)}</li>
<li>${NT("«Тренажёр» → «Микс»: 20 заданий; потом режимы по темам.","«Trenajyor» → «Aralash»: 20 ta topshiriq; keyin mavzu rejimlari.","«Trainer» → «Mix»: 20 tasks; then the modes by topic.")}</li>
<li>${NT(`«Упражнения»: обязательные — ${nR} (около ${mR} минут): ${reqNums}. Ключи — под каждым.`,`«Mashqlar»: majburiy — ${nR} ta (≈ ${mR} daqiqa): ${reqNums}. Kalitlar — har birining ostida.`,`«Exercises»: required — ${nR} (≈ ${mR} minutes): ${reqNums}. The key is under each one.`)}</li>
<li>${NT("«Тест»: тест урока и «Формат ТРКИ» — без подсказок.","«Test»: dars testi va «TRKI formati» — maslahatsiz.","«Test»: the lesson test and the «TRKI format», without hints.")}</li>
<li>${NT("Модуль «Где?» закончен. Следующий модуль — «Что? Кого?».","«Где?» moduli tugadi. Keyingi modul — «Что? Кого?».","The module «Где?» is finished. The next module is «Что? Кого?».")}</li></ol>
<div class="note"><b>${BT("Русская клавиатура","Rus klaviaturasi","Russian keyboard")}.</b> ${NT("В тренажёре и тесте нужные буквы есть на экране. Для упражнений в тетрадь клавиатура не нужна. Если хотите печатать, добавьте русскую клавиатуру: Настройки → Язык и ввод → Добавить клавиатуру → «Русский». Можно отвечать и устно.","Trenajyor va testda kerakli harflar ekranda bor. Daftarga mashqlar uchun klaviatura kerak emas. Yozmoqchi boʻlsangiz, rus klaviaturasini qoʻshing: Sozlamalar → Til va kiritish → Klaviatura qoʻshish → «Русский». Ogʻzaki ham javob berishingiz mumkin.","In the trainer and the test the letters you need are on the screen. For the notebook exercises you do not need a keyboard. If you want to type, add the Russian keyboard: Settings → Language and input → Add keyboard → «Русский». You can also answer aloud.")}</div>
<p>${NT(`Сейчас в уроке: ${pl(nW,"слово","слова","слов")} (основных — ${nC}), ${pl(ALL.length,"упражнение","упражнения","упражнений")} (обязательных — ${nR}), ${pl(TESTN,"вопрос","вопроса","вопросов")} в тесте.`,`Darsda: ${nW} ta soʻz (asosiy — ${nC}), ${ALL.length} ta mashq (majburiy — ${nR}), testda ${TESTN} ta savol.`,`In the lesson: ${nW} words (core — ${nC}), ${ALL.length} exercises (required — ${nR}), ${TESTN} questions in the test.`)}</p>
<p><button class="btn" data-go="voc">${BT("К словарю","Lugʻatga","To the words")}</button></p>`;
};
