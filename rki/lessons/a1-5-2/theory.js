/* Теория урока A1-5.2: функция (E) => HTML; вызывается при каждой отрисовке вкладки «Теория». Ступень Л1: родной язык + русские команды. */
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
const H3=[["Это …","Bu …","This is …"],["Я вижу …","Men koʻryapman …","I see …"],["Перевод","Tarjima","Translation"]];
const rowsOf=a=>a.map(r=>[r[0],r[1],[r[2],r[3]]]);
const goalRu=`Сказать, что вы видите, читаете, любите, хотите, и кого вы видите: машину, книгу, пиццу, маму. Запомнить: -а → -у, -я → -ю. Знать, какие слова не меняются: тетрадь, стол, чай.`;
const goalUz=`Nimani koʻrayotganingizni, oʻqiyotganingizni, yaxshi koʻrishingizni, xohlashingizni va kimni koʻrayotganingizni aytish: машину, книгу, пиццу, маму. Esda tuting: -а → -у, -я → -ю. Qaysi soʻzlar oʻzgarmasligini bilish: тетрадь, стол, чай.`;
const goalEn=`To say what you see, read, love and want, and whom you see: машину, книгу, пиццу, маму. To remember: -а → -у, -я → -ю. To know which words do not change: тетрадь, стол, чай.`;
const compUz=[`Oʻzbek tilida tushum kelishigi -ni: kitobni, pitsani. Ruschada ham soʻzning oxiri oʻzgaradi, lekin faqat -а yoki -я bilan tugaydigan soʻzlarda: книга → книгу, дыня → дыню.`,`Oʻzbek tilida feʼl gap oxirida turadi: «Men kitobni oʻqiyman». Ruschada feʼl oʻrtada: «Я читаю книгу» — kim, nima qiladi, nimani.`,`Oʻzbek tilida koʻp soʻzga -ni qoʻshiladi, ruschada esa стол, чай, тетрадь oʻzgarmaydi: «Я пью чай» — «-ni» ga oʻxshash qoʻshimcha yoʻq.`];
const compEn=[`In English «a car» does not change: «I see a car». In Russian the word changes its ending: машина → машину. But only words in -а or -я change.`,`English has «a» and «the»; Russian has no such words: «Я вижу машину» can mean «I see a car» or «I see the car».`,`Words like стол, чай, тетрадь stay the same: «Я пью чай». The ending changes only in -а / -я words.`];
const compare=ru?"":NOTE(BT("Если сравнить с вашим языком","Ona tilingiz bilan solishtirsak","Compared with your language"),`<ul style="margin:6px 0 0 18px;padding:0">${(S.lang==="uz"?compUz:compEn).map(t=>`<li>${fmt(t)}</li>`).join("")}</ul>`);
const cmds=`<div class="card tw"><table>${[["Посмотрите","Qarang","Look at"],["Найдите","Toping","Find"],["Составьте","Tuzing","Make, compose"]].map(c=>`<tr><td class="ru"><b>${fmt(c[0])}</b></td><td>${ru?"":esc(nat(c[1],c[2]))}</td></tr>`).join("")}</table></div>`;
const cmdsOld=`<div class="card tw"><table>${[["Читайте","Oʻqing","Read"],["Ответьте","Javob bering","Answer"],["Соедините","Bogʻlang","Match, connect"],["Выберите","Tanlang","Choose"],["Вставьте","Qoʻying, yozing","Insert, fill in"],["Напишите","Yozing","Write"],["Скажите","Ayting","Say"],["Повторите","Takrorlang","Repeat"]].map(c=>`<tr><td class="ru">${fmt(c[0])}</td><td>${ru?"":esc(nat(c[1],c[2]))}</td></tr>`).join("")}</table></div>`;
const persons=["я","ты","он, она","мы","вы","они"];
const vTbl=(names)=>`<div class="card tw"><table><tr><th></th>${names.map(n=>`<th class="ru">${fmt(n)}</th>`).join("")}</tr>${persons.map((p,i)=>`<tr><td class="ru">${fmt(p)}</td>${names.map(n=>`<td class="ru">${fmt(L.verbs.find(v=>v[0].replace(/'/g,"")===n)[1][i])}</td>`).join("")}</tr>`).join("")}</table></div>`;
return `<h1>${esc(nat(L.title.uz,L.title.en,L.title.ru))}</h1>
<div class="goal"><b>${BT("Цель урока","Darsning maqsadi","Aim of the lesson")}.</b> ${NT(goalRu,goalUz,goalEn)} ${NT(`Сначала выучите ${nC} основных слов, потом остальные (вкладка «${tabN("voc")}»).`,`Avval ${nC} ta asosiy soʻzni, keyin qolganlarini oʻrganing («${tabN("voc")}» boʻlimi).`,`First learn the ${nC} core words, then the rest (the «${tabN("voc")}» tab).`)}</div>
${HD("h2","part","Часть 1. Читаем","1-qism. Oʻqiymiz","Part 1. Reading")}${HD("h3","","Диалоги","Dialoglar","Dialogues")}${dlg}
${HD("h3","","Слова урока","Dars soʻzlari","Words of the lesson")}
${P("Это названия еды и вещей в кафе и на базаре, два слова для разговора и три глагола. Сначала учите основные слова.","Bu kafe va bozordagi ovqat va narsalarning nomlari, suhbat uchun ikkita soʻz va uchta feʼl. Avval asosiy soʻzlarni oʻrganing.","These are the names of food and things in a café and at the market, two words for conversation and three verbs. Learn the core words first.")}
${P("Основные слова:","Asosiy soʻzlar:","Core words:")}${grid}
${P("Остальные слова — читаем и понимаем:","Qolgan soʻzlar — oʻqiymiz va tushunamiz:","The other words — we read and understand:")}${gridX}
${HD("h3","","Глаголы","Feʼllar","Verbs")}
${P("Три новых глагола. Учите их как готовые модели:","Uchta yangi feʼl. Ularni tayyor modellar sifatida yodlang:","Three new verbs. Learn them as ready models:")}
${vTbl(["видеть","покупать","заказывать"])}
${P("Эти глаголы вы уже знаете (формы — тоже как готовые модели):","Bu feʼllarni siz allaqachon bilasiz (shakllari ham tayyor modellar):","You already know these verbs (the forms are ready models too):")}
${vTbl(["читать","слушать","любить","хотеть"])}
${vTbl(["знать","смотреть","пить","есть"])}
${HD("h3","","Как читать","Qanday oʻqiladi","How to read")}
<ul>
<li>${NT("«-у» читаем [у], «-ю» читаем [ю]: «маши́ну», «ды́ню». Окончание — всегда последнее.","«-у» ni [у], «-ю» ni [ю] deb oʻqiymiz: «маши́ну», «ды́ню». Qoʻshimcha doim oxirgi boʻladi.","We read «-у» as [у] and «-ю» as [ю]: «маши́ну», «ды́ню». The ending is always the last one.")}</li>
<li>${NT("В слове «пицца» две буквы «ц»: читаем одну долгую [ц]: «пи́цца» — «пи́ццу».","«пицца» soʻzida ikkita «ц» harfi bor: bitta choʻziq [ц] deb oʻqiymiz: «пи́цца» — «пи́ццу».","The word «пицца» has two letters «ц»: we read one long [ц]: «пи́цца» — «пи́ццу».")}</li>
<li>${NT("Ударение (знак ́) обычно остаётся на том же слоге: колбаса́ → колбасу́, маши́на → маши́ну. Но в слове «вода́» оно уходит: «во́ду».","Urgʻu (belgi ́) odatda oʻsha boʻgʻinda qoladi: колбаса́ → колбасу́, маши́на → маши́ну. Lekin «вода́» soʻzida urgʻu koʻchadi: «во́ду».","The stress (the mark ́) usually stays on the same syllable: колбаса́ → колбасу́, маши́на → маши́ну. But in «вода́» it moves: «во́ду».")}</li>
</ul>
${HD("h3","","Команды урока","Dars buyruqlari","Commands of the lesson")}
${P("В заданиях рядом с вашим языком стоит короткая русская команда. Сегодня — три новые команды:","Topshiriqlarda ona tilingiz yonida qisqa ruscha buyruq turadi. Bugun — uchta yangi buyruq:","In the tasks, a short Russian command stands next to your language. Today there are three new commands:")}${cmds}
${P("Эти команды вы уже знаете:","Bu buyruqlarni siz allaqachon bilasiz:","You already know these commands:")}${cmdsOld}
${HD("h3","","Текст","Matn","Text")}${textB}
${HD("h2","part","Часть 2. Запоминаем","2-qism. Yodlaymiz","Part 2. Remembering")}
${HD("h3","","Это … — Я вижу …","Это … — Я вижу …","Это … — Я вижу …")}
${P("В словаре слово стоит в форме «Это …»: машина, книга, пицца. После глагола («вижу», «читаю», «хочу», «люблю») слово на -а меняется: -а → -у.","Lugʻatda soʻz «Это …» shaklida turadi: машина, книга, пицца. Feʼldan keyin («вижу», «читаю», «хочу», «люблю») -а bilan tugaydigan soʻz oʻzgaradi: -а → -у.","In a dictionary the word has the form «Это …»: машина, книга, пицца. After a verb («вижу», «читаю», «хочу», «люблю») a word in -а changes: -а → -у.")}
${P("Посмотрите на таблицу:","Jadvalga qarang:","Look at the table:")}
${TBL(H3,rowsOf(L.aList))}
${HD("h3","","Слова на -я: -ю","-я bilan tugaydigan soʻzlar: -ю","Words in -я: -ю")}
${P("Слова на -я меняются так: -я → -ю. Слова на -ия — так же: -ия → -ию.","-я bilan tugaydigan soʻzlar shunday oʻzgaradi: -я → -ю. -ия bilan tugaydigan soʻzlar ham shunday: -ия → -ию.","Words in -я change like this: -я → -ю. Words in -ия do the same: -ия → -ию.")}
${TBL(H3,rowsOf(L.yaList))}
${HD("h3","","Люди тоже: маму, сестру, Анну","Odamlar ham: маму, сестру, Анну","People too: маму, сестру, Анну")}
${P("Слова для людей на -а и -я меняются так же. Вопрос к людям — «Кого?», к вещам, еде и местам — «Что?»:","-а va -я bilan tugaydigan odam soʻzlari ham xuddi shunday oʻzgaradi. Odamlarga savol — «Кого?», narsa, ovqat va joylarga — «Что?»:","Words for people in -а and -я change in the same way. The question for people is «Кого?», for things, food and places — «Что?»:")}
${TBL(H3,rowsOf(L.peList))}
${P("— Кого вы видите? — Я вижу маму. — Что вы видите? — Я вижу машину.","— Кого вы видите? — Я вижу маму. — Что вы видите? — Я вижу машину.","— Кого вы видите? — Я вижу маму. — Что вы видите? — Я вижу машину.")}
${NOTE(BT("Почему так","Nima uchun shunday","Why")+"?",MT("Русское слово показывает своё место в предложении окончанием. «Машина» — название. «Машину» — то, что вы видите, читаете, хотите: оно стоит после глагола, и окончание -у (-ю) говорит об этом. Для слов на -а и -я неважно, вещь это или человек: машину, маму.","Rus tilida soʻz gapdagi oʻrnini oxiri bilan koʻrsatadi. «Машина» — nom. «Машину» — siz koʻrayotgan, oʻqiyotgan, xohlayotgan narsa: u feʼldan keyin turadi va -у (-ю) qoʻshimchasi shuni bildiradi. -а va -я bilan tugaydigan soʻzlarda narsa yoki odam ekani muhim emas: машину, маму.","In Russian a word shows its place in the sentence by its ending. «Машина» is the name. «Машину» is what you see, read or want: it stands after the verb, and the ending -у (-ю) shows it. For words in -а and -я it does not matter whether it is a thing or a person: машину, маму."))}
${HD("h3","","Что не меняется","Nima oʻzgarmaydi","What does not change")}
${P("Вещи, еда и места без -а и -я после глагола не меняются: стол, журнал, чай, окно, кофе. Слова на -ь тоже не меняются: тетрадь, дверь, кровать. (О словах для мужчин — брат, друг — вы узнаете позже.)","-а va -я siz narsa, ovqat va joylar feʼldan keyin oʻzgarmaydi: стол, журнал, чай, окно, кофе. -ь bilan tugaydigan soʻzlar ham oʻzgarmaydi: тетрадь, дверь, кровать. (Erkaklar uchun soʻzlar — брат, друг — haqida keyinroq bilib olasiz.)","Things, food and places without -а and -я do not change after a verb: стол, журнал, чай, окно, кофе. Words in -ь do not change either: тетрадь, дверь, кровать. (You will learn about words for men — брат, друг — later.)")}
${TBL([["Это …","Bu …","This is …"],["Я вижу / хочу …","Men koʻryapman / xohlayman …","I see / want …"],["Перевод","Tarjima","Translation"]],[["тетрадь","Я вижу тетрадь.",["daftar","a notebook"]],["дверь","Я вижу дверь.",["eshik","a door"]],["кровать","Я хочу кровать.",["karavot","a bed"]],["стол","Я вижу стол.",["stol","a table"]],["журнал","Я читаю журнал.",["jurnal","a magazine"]],["чай","Я хочу чай.",["choy","tea"]],["кофе","Я люблю кофе.",["qahva","coffee"]],["окно","Я вижу окно.",["oyna","a window"]]])}
${HD("h3","","Ударение: воду, руку, голову","Urgʻu: воду, руку, голову","Stress: воду, руку, голову")}
${P("Обычно ударение не двигается. Но в нескольких словах оно уходит на первый слог. Запомните эти слова:","Odatda urgʻu koʻchmaydi. Lekin bir necha soʻzda u birinchi boʻgʻinga oʻtadi. Bu soʻzlarni yodlang:","Usually the stress does not move. But in a few words it moves to the first syllable. Remember these words:")}
${TBL([["Это …","Bu …","This is …"],["Я вижу …","Men koʻryapman …","I see …"],["Перевод","Tarjima","Translation"]],rowsOf(L.shiftList))}
${HD("h3","","Два слова подряд","Ketma-ket ikkita soʻz","Two words in a row")}
${P("Если после глагола два слова, меняются оба: «Я хочу пиццу и воду». После «Вот» слово не меняется: «Вот пицца, вот вода.»","Feʼldan keyin ikkita soʻz kelsa, ikkalasi ham oʻzgaradi: «Я хочу пиццу и воду». «Вот» dan keyin soʻz oʻzgarmaydi: «Вот пицца, вот вода.»","If two words come after the verb, both change: «Я хочу пиццу и воду». After «Вот» the word does not change: «Вот пицца, вот вода.»")}
${P("В кафе и на базаре можно сказать коротко: «Дыню, пожалуйста!» или «Грушу, пожалуйста!»","Kafe va bozorda qisqa aytish mumkin: «Дыню, пожалуйста!» yoki «Грушу, пожалуйста!»","In a café and at the market you can say it short: «Дыню, пожалуйста!» or «Грушу, пожалуйста!»")}
${compare}
${HD("h2","part","Часть 3. Пишем и говорим","3-qism. Yozamiz va gapiramiz","Part 3. Writing and speaking")}
${HD("h3","","Пишем правильно","Toʻgʻri yozamiz","Writing correctly")}
<ul>
<li>${NT("После глагола пишем -у или -ю: «машину», «дыню». Не пишем «машиню» и «дыну».","Feʼldan keyin -у yoki -ю yozamiz: «машину», «дыню». «машиню» va «дыну» deb yozmaymiz.","After the verb we write -у or -ю: «машину», «дыню». We do not write «машиню» or «дыну».")}</li>
<li>${NT("Слова на -ия кончаются на -ию: «Россию», «Марию». Букву «и» не теряем.","-ия bilan tugaydigan soʻzlar -ию bilan tugaydi: «Россию», «Марию». «и» harfini tushirmaymiz.","Words in -ия end in -ию: «Россию», «Марию». We do not lose the letter «и».")}</li>
<li>${NT("Имена пишем с большой буквы: «Анну», «Нодиру».","Ismlar bosh harf bilan yoziladi: «Анну», «Нодиру».","Names have a capital letter: «Анну», «Нодиру».")}</li>
<li>${NT("Слова «базаре» и «кафе» после «на» и «в» вы уже знаете: «на базаре», «в кафе».","«на» va «в» dan keyin «базаре» va «кафе» soʻzlarini siz allaqachon bilasiz: «на базаре», «в кафе».","You already know «базаре» and «кафе» after «на» and «в»: «на базаре», «в кафе».")}</li>
</ul>
${HD("h3","","Ситуации","Vaziyatlar","Situations")}${sit}
${HD("h3","","Образцы","Namunalar","Models")}
${MODELS.map(m=>`<div class="card"><p class="ru">${fmt(m.ru)}</p>${trF(m.uz,m.en)}</div>`).join("")}
${HD("h3","","Как готовиться","Qanday tayyorlanish kerak","How to prepare")}
<ol>
<li>${NT("Скажите, что вы видите вокруг: «Я вижу … ».","Atrofda nimani koʻrayotganingizni ayting: «Я вижу … ».","Say what you see around you: «Я вижу … ».")}</li>
<li>${NT("Скажите, что вы заказываете в кафе: «Я заказываю … ».","Kafeda nimani buyurtma berishingizni ayting: «Я заказываю … ».","Say what you order in a café: «Я заказываю … ».")}</li>
<li>${NT("Скажите, что вы покупаете на базаре: «Я покупаю … ».","Bozorda nimani sotib olishingizni ayting: «Я покупаю … ».","Say what you buy at the market: «Я покупаю … ».")}</li>
<li>${NT("Скажите, что вы любите: «Я люблю … ».","Nimani yaxshi koʻrishingizni ayting: «Я люблю … ».","Say what you love: «Я люблю … ».")}</li></ol>
${HD("h2","part","Часть 4. Проверьте себя","4-qism. Oʻzingizni tekshiring","Part 4. Check yourself")}
<ul>
<li>${NT("Я говорю «Я вижу машину», «Я читаю книгу», «Я хочу пиццу» (-а → -у).","Men «Я вижу машину», «Я читаю книгу», «Я хочу пиццу» (-а → -у) deyman.","I say «Я вижу машину», «Я читаю книгу», «Я хочу пиццу» (-а → -у).")}</li>
<li>${NT("Я говорю «Я вижу дыню», «Я знаю Россию», «Я люблю Марию» (-я → -ю, -ия → -ию).","Men «Я вижу дыню», «Я знаю Россию», «Я люблю Марию» (-я → -ю, -ия → -ию) deyman.","I say «Я вижу дыню», «Я знаю Россию», «Я люблю Марию» (-я → -ю, -ия → -ию).")}</li>
<li>${NT("Я говорю «Я вижу маму», «Я вижу Анну»: людей тоже.","Men «Я вижу маму», «Я вижу Анну» deyman: odamlar ham.","I say «Я вижу маму», «Я вижу Анну»: people too.")}</li>
<li>${NT("Я не меняю тетрадь, дверь, стол, чай, кофе, окно.","Men тетрадь, дверь, стол, чай, кофе, окно soʻzlarini oʻzgartirmayman.","I do not change тетрадь, дверь, стол, чай, кофе, окно.")}</li>
<li>${NT("Я знаю ударение: колбасу́, маши́ну, но во́ду, ру́ку, го́лову.","Men urgʻuni bilaman: колбасу́, маши́ну, lekin во́ду, ру́ку, го́лову.","I know the stress: колбасу́, маши́ну, but во́ду, ру́ку, го́лову.")}</li></ul>
${HD("h3","","Что делать дальше","Keyin nima qilish kerak","What to do next")}
<ol>
<li>${NT(`Выучите слова: «${tabN("voc")}» → «Учить» (10 минут в день). Сначала ${nC} основных.`,`Soʻzlarni oʻrganing: «${tabN("voc")}» → «Oʻrganish» (kuniga 10 daqiqa). Avval ${nC} ta asosiy soʻz.`,`Learn the words: «${tabN("voc")}» → «Learn» (10 minutes a day). First the ${nC} core words.`)}</li>
<li>${NT("«Тренажёр» → «Микс»: 20 заданий; потом режимы по темам.","«Trenajyor» → «Aralash»: 20 ta topshiriq; keyin mavzu rejimlari.","«Trainer» → «Mix»: 20 tasks; then the modes by topic.")}</li>
<li>${NT(`«Упражнения»: обязательные — ${nR} (около ${mR} минут): ${reqNums}. Ключи — под каждым.`,`«Mashqlar»: majburiy — ${nR} ta (≈ ${mR} daqiqa): ${reqNums}. Kalitlar — har birining ostida.`,`«Exercises»: required — ${nR} (≈ ${mR} minutes): ${reqNums}. The key is under each one.`)}</li>
<li>${NT("«Тест»: тест урока и «Формат ТРКИ» — без подсказок.","«Test»: dars testi va «TRKI formati» — maslahatsiz.","«Test»: the lesson test and the «TRKI format», without hints.")}</li>
<li>${NT("Потом читайте и говорите вслух: «Я вижу …», «Я хочу …», «Я заказываю …».","Keyin ovoz chiqarib oʻqing va gapiring: «Я вижу …», «Я хочу …», «Я заказываю …».","Then read and speak aloud: «Я вижу …», «Я хочу …», «Я заказываю …».")}</li></ol>
<div class="note"><b>${BT("Русская клавиатура","Rus klaviaturasi","Russian keyboard")}.</b> ${NT("В тренажёре и тесте нужные буквы есть на экране. Для упражнений в тетрадь клавиатура не нужна. Если хотите печатать, добавьте русскую клавиатуру: Настройки → Язык и ввод → Добавить клавиатуру → «Русский». Можно отвечать и устно.","Trenajyor va testda kerakli harflar ekranda bor. Daftarga mashqlar uchun klaviatura kerak emas. Yozmoqchi boʻlsangiz, rus klaviaturasini qoʻshing: Sozlamalar → Til va kiritish → Klaviatura qoʻshish → «Русский». Ogʻzaki ham javob berishingiz mumkin.","In the trainer and the test the letters you need are on the screen. For the notebook exercises you do not need a keyboard. If you want to type, add a Russian keyboard: Settings → Language and input → Add keyboard → «Русский». You can also answer aloud.")}</div>
<p>${NT(`Сейчас в уроке: ${pl(nW,"слово","слова","слов")} (основных — ${nC}), ${pl(ALL.length,"упражнение","упражнения","упражнений")} (обязательных — ${nR}), ${pl(TESTN,"вопрос","вопроса","вопросов")} в тесте.`,`Darsda: ${nW} ta soʻz (asosiy — ${nC}), ${ALL.length} ta mashq (majburiy — ${nR}), testda ${TESTN} ta savol.`,`In the lesson: ${nW} words (core — ${nC}), ${ALL.length} exercises (required — ${nR}), ${TESTN} questions in the test.`)}</p>
<p><button class="btn" data-go="voc">${BT("К словарю","Lugʻatga","To the words")}</button></p>`;
};
