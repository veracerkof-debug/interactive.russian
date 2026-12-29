/* Теория урока A2-1.2 «Чья? Книга брата. Свой» (модуль A2-1 «Нет, не было, чей?»): функция (E) => HTML; вызывается при каждой отрисовке вкладки «Теория». Ступень Л2: теория — на родном языке (uz / en) с русскими примерами. */
LESSON.theory=function(E){
const {S,L,esc,fmt,nat,tl,trF,pl,WORDS,ALL,TESTN,tabN}=E;
const DLG=L.dlg,SIT=L.sit,TEXT=L.text,DLGT=L.dlgT,SITT=L.sitT,MODELS=L.models;
const ru=S.lang==="ru";
const NT=(a,b,c)=>ru?fmt(a):fmt(nat(b,c));   // длинный текст — только родной язык (русская строка — лишь в заголовках и командах)
const P=(a,b,c)=>`<p>${NT(a,b,c)}</p>`;
const BT=(a,b,c)=>NT(a,b,c),MT=NT;
const HD=(tag,cls,a,b,c)=>`<${tag}${cls?` class="${cls}"`:""}>${NT(a,b,c)}</${tag}>`;
// таблица: head — [ru,uz,en] столбцов; rows — [ячейка, …], ячейка — строка (русский материал), [uz,en] (метаязык) или [ru,uz,en]
const cell=c=>typeof c==="string"?`<td class="ru">${fmt(c)}</td>`:c.length===3?`<td>${ru?fmt(c[0]):fmt(nat(c[1],c[2],""))}</td>`:`<td>${ru?"":fmt(nat(c[0],c[1],""))}</td>`;
const TBL=(head,rows)=>`<div class="card tw"><table>${head?`<tr>${head.map(h=>`<th>${BT(h[0],h[1],h[2])}</th>`).join("")}</tr>`:""}${rows.map(r=>`<tr>${r.map(cell).join("")}</tr>`).join("")}</table></div>`;
const NOTE=(title,body)=>`<div class="note"><b>${/[?!]$/.test(title)?title:title+"."}</b> ${body}</div>`;
const nW=WORDS.length;
const nR=ALL.filter(e=>e.req).length,mR=ALL.filter(e=>e.req).reduce((a,e)=>a+(e.min||0),0);
const reqNums=ALL.filter(e=>e.req).map(e=>e.n).join(", ");
const grid=`<div class="wg">${WORDS.map(w=>`<div><b>${fmt(w[0])}</b>${ru?"":`<i>${esc(tl(w))}</i>`}</div>`).join("")}</div>`;
const dlg=DLG.map((d,i)=>`<h3>${fmt(nat(DLGT[i][0],DLGT[i][1],d.t))}</h3><div class="card dlg">${d.l.map(r=>`<p><span class="who">${r[0]}</span><span><span class="ru">${fmt(r[1])}</span>${trF(r[2],r[3])}</span></p>`).join("")}</div>`).join("");
const textB=`<div class="card"><h3 style="margin-top:0">${fmt(nat(L.textT[0],L.textT[1],TEXT.t))}</h3>${TEXT.s.map((s,i)=>`<p><span class="ru">${fmt(s)}</span>${trF(TEXT.u[i],TEXT.e[i])}</p>`).join("")}</div>`;
const goalRu=`Спросить: «Чей? Чья? Чьё? Чьи?» Сказать, чьё это: «Это книга брата», «Это сумка Нодиры». Сказать «свой»: «Алишер любит свою сестру», «Ахмад ждёт своих друзей».`;
const goalUz=`Soʻrash: «Чей? Чья? Чьё? Чьи?» (kimniki?). Bu kimniki ekanini aytish: «Это книга брата», «Это сумка Нодиры». «Свой» (oʻz) soʻzini ishlatish: «Алишер любит свою сестру», «Ахмад ждёт своих друзей».`;
const goalEn=`To ask: «Чей? Чья? Чьё? Чьи?» (whose?). To say whose something is: «Это книга брата», «Это сумка Нодиры». To use «свой» (one’s own): «Алишер любит свою сестру», «Ахмад ждёт своих друзей».`;
const compUz=[`Oʻzbek tilida egasi oldin keladi va -ning bilan, narsa oxirida -i bilan: «akaning kitobi». Ruscha teskari: avval narsa (oʻzgarmaydi), keyin egasi — родительный shaklida: «книга брата», «сумка сестры». -ning ham, -i ham yoʻq.`,`Oʻzbekchadagi «oʻz» ruscha «свой»ga oʻxshaydi: «Nodira oʻz kitobini oʻqiydi» = «Нодира читает свою книгу». «Uning kitobini» esa boshqa odamning kitobi: «её книгу».`];
const compEn=[`In English the owner comes first with ’s: «my brother’s book». In Russian the thing comes first, then the owner, with no ’s: «книга брата». Only the owner changes (брата).`,`English «his own / her own» is like «свой»: «Nodira reads her own book» = «Нодира читает свою книгу». Plain «his / her» about another person is «его / её»: «Нодира читает её книгу» = the book of another woman.`];
const compare=ru?"":NOTE(BT("Если сравнить с вашим языком","Ona tilingiz bilan solishtirsak","Compared with your language"),`<ul style="margin:6px 0 0 18px;padding:0">${(S.lang==="uz"?compUz:compEn).map(t=>`<li>${fmt(t)}</li>`).join("")}</ul>`);
const CMD=[["Читайте","Oʻqing","Read"],["Выберите","Tanlang","Choose"],["Вставьте","Qoʻying","Insert"],["Напишите","Yozing","Write"],["Соедините","Bogʻlang","Match"],["Найдите","Toping","Find"],["Задайте вопрос","Savol bering","Ask a question"],["Составьте","Tuzing","Make (a sentence)"],["Расставьте","Joylashtiring","Put in order"],["Ответьте","Javob bering","Answer"],["Повторите вслух","Ovoz chiqarib takrorlang","Repeat aloud"],["Поменяйтесь ролями","Rollarni almashtiring","Swap roles"],["Расскажите","Gapirib bering","Tell"],["по образцу","namuna boʻyicha","by the model"],["формы готовы","shakllar tayyor","the forms are ready"],["каждое слово — один раз","har bir soʻz — bir marta","each word once"],["Да, так / Нет, не так","Ha, shunday / Yoʻq, unday emas","Yes, that is right / No, that is not right"]];
const cmdT=`<div class="wg">${CMD.map(c=>`<div><b>${fmt(c[0])}</b>${ru?"":`<i>${esc(nat(c[1],c[2],""))}</i>`}</div>`).join("")}</div>`;
const FORMULA_RU="Нет, не было, не будет → родительный: нет книги, не было книги, не будет книги.";
const FORMULA_UZ="«Нет, не было, не будет» (yoʻq, yoʻq edi, boʻlmaydi) → родительный: нет книги, не было книги, не будет книги.";
const FORMULA_EN="«Нет, не было, не будет» (there is no, there was no, there will be no) → родительный: нет книги, не было книги, не будет книги.";
return `<h1>${esc(nat(L.title.uz,L.title.en,L.title.ru))}</h1>
<div class="goal"><b>${BT("Цель урока","Darsning maqsadi","Aim of the lesson")}.</b> ${NT(goalRu,goalUz,goalEn)} ${NT(`Слова́ урока: вкладка «${tabN("voc")}».`,`Dars soʻzlari: «${tabN("voc")}» boʻlimi.`,`The words of the lesson: the «${tabN("voc")}» tab.`)}</div>
${HD("h2","part","Часть 1. Читаем","1-qism. Oʻqiymiz","Part 1. Reading")}${HD("h3","","Диалоги","Dialoglar","Dialogues")}${dlg}
${NOTE(BT("Нон и чой","Non va choy","Non and choy"),NT("В Самарканде гостю обычно подают чай и хлеб: по-узбекски «choy» и «non». Поэтому Ахмад покупает хлеб и чай, когда ждёт друзей.","Samarqandda mehmonga odatda choy va non qoʻyiladi. Shuning uchun Ahmad doʻstlarini kutganda non va choy sotib oladi.","In Samarkand a guest is usually offered tea and bread: «choy» and «non» in Uzbek. That is why Ahmad buys bread and tea when he waits for his friends."))}
${HD("h3","","Слова́ урока","Dars soʻzlari","Words of the lesson")}
${grid}
${HD("h3","","Как читать","Qanday oʻqiladi","How to read")}
<ul>
<li>${NT("Ударение: чья, чьё, чьи, свой — одна гласная, знака нет. Дальше: своя́, свои́, свою́, своего́, свои́х; бра́та, дру́га, сестры́, ма́мы, подру́ги, учи́теля, колле́ги, соку́рсника, секретаря́; ключи́, су́мка, телефо́н.","Urgʻu: чья, чьё, чьи, свой — bitta unli, belgi yoʻq. Keyin: своя́, свои́, свою́, своего́, свои́х; бра́та, дру́га, сестры́, ма́мы, подру́ги, учи́теля, колле́ги, соку́рсника, секретаря́; ключи́, су́мка, телефо́н.","The stress: чья, чьё, чьи, свой — one vowel, no mark. Then: своя́, свои́, свою́, своего́, свои́х; бра́та, дру́га, сестры́, ма́мы, подру́ги, учи́теля, колле́ги, соку́рсника, секретаря́; ключи́, су́мка, телефо́н.")}</li>
</ul>
${HD("h3","","Команды по-русски","Ruscha buyruqlar","Commands in Russian")}
${cmdT}
${HD("h3","","Текст","Matn","Text")}${textB}
${HD("h2","part","Часть 2. Правила","2-qism. Qoidalar","Part 2. The rules")}
${HD("h3","","1. Чей? Чья? Чьё? Чьи?","1. Kimniki? Чей? Чья? Чьё? Чьи?","1. Whose? Чей? Чья? Чьё? Чьи?")}
${P("Вопрос «Чей?» меняется по роду и числу вещи — как «мой, моя, моё, мои»: чей дом, чья сумка, чьё окно, чьи ключи. Слово зависит от вещи, не от владельца.","«Чей?» savoli narsaning jinsi va soniga qarab oʻzgaradi — «мой, моя, моё, мои» kabi: чей дом, чья сумка, чьё окно, чьи ключи. Soʻz narsaga bogʻliq, egasiga emas.","The question «Чей?» changes with the gender and number of the thing — like «мой, моя, моё, мои»: чей дом, чья сумка, чьё окно, чьи ключи. The word depends on the thing, not on the owner.")}
${TBL([["Он","Erkak","Masculine"],["Она","Ayol","Feminine"],["Оно","Oʻrta","Neuter"],["Они","Koʻplik","Plural"]],[["чей дом","чья сумка","чьё окно","чьи ключи"],["чей телефон","чья ручка","чьё письмо","чьи книги"]])}
${HD("h3","","2. Книга брата","2. Книга брата","2. Книга брата")}
<div class="note"><b>${BT("Пра́вило","Qoida","The rule")}.</b> ${fmt(FORMULA_RU)}${ru?"":`<br>${fmt(S.lang==="uz"?FORMULA_UZ:FORMULA_EN)}`}</div>
${P("Тот же родительный отвечает на «Чей?»: сначала вещь, потом владелец: «Это книга брата», «Это сумка Нодиры».","Xuddi shu родительный «Чей?» savoliga ham javob beradi: avval narsa, keyin egasi: «Это книга брата», «Это сумка Нодиры».","The same genitive answers «Чей?»: first the thing, then the owner: «Это книга брата», «Это сумка Нодиры».")}
${P("Окончания даём списками. Слово на согласный или -ь — владелец получает -а/-я:","Qoʻshimchalar roʻyxat boʻyicha. Undosh yoki -ь bilan tugasa — egasi -а/-я oladi:","The endings come in lists. A word ending in a consonant or -ь takes -а/-я:")}
${TBL([["Кто? (он)","Kim? (erkak)","Who? (he)"],["Владелец","Egasi","Owner"],["Пример","Misol","Example"]],[["брат","брата","книга брата"],["друг","друга","дом друга"],["учитель","учителя","ручка учителя"],["Алишер","Алишера","телефон Алишера"],["Ахмад","Ахмада","ключи Ахмада"],["секретарь","секретаря","письмо секретаря"],["сокурсник","сокурсника","тетрадь сокурсника"]])}
${P("Слово на -а/-я — владелец получает -ы/-и (после г, к, х пишем и):","-а/-я bilan tugasa — egasi -ы/-и oladi (г, к, х dan keyin и yoziladi):","A word ending in -а/-я takes -ы/-и (after г, к, х we write и):")}
${TBL([["Кто? (она)","Kim? (ayol)","Who? (she)"],["Владелец","Egasi","Owner"],["Пример","Misol","Example"]],[["сестра","сестры","сумка сестры"],["мама","мамы","ключи мамы"],["папа","папы","тетрадь папы"],["подруга","подруги","письмо подруги"],["Нодира","Нодиры","сумка Нодиры"],["Мария","Марии","тетрадь Марии"],["коллега","коллеги","телефон коллеги"]])}
${P("Исключение: мать → матери (письмо матери). Не меняются имя Кейт и слова́ вроде метро, кофе: «ручка Кейт».","Istisno: мать → матери (письмо матери). Keyt ismi va metro, kofe kabi soʻzlar oʻzgarmaydi: «ручка Кейт».","An exception: мать → матери (письмо матери). The name Кейт and words like метро, кофе do not change: «ручка Кейт».")}
${P("Владельцев много — родительный множественного числа, как после «нет» и «много»: книга друга, но книга друзей; сумка девушки, но сумка девушек; ключи учителя, но ключи учителей; вещи мамы, но вещи детей.","Egalari koʻp boʻlsa — koʻplikdagi родительный, «нет» va «много» dan keyingidek: книга друга, lekin книга друзей; сумка девушки, lekin сумка девушек; ключи учителя, lekin ключи учителей; вещи мамы, lekin вещи детей.","With many owners it is the genitive plural, as after «нет» and «много»: книга друга, but книга друзей; сумка девушки, but сумка девушек; ключи учителя, but ключи учителей; вещи мамы, but вещи детей.")}
${HD("h3","","3. Свой","3. Свой (oʻz)","3. Свой (one’s own)")}
${P("«Свой» — это «моё, твоё, его, её, их», когда владелец — тот, кто делает действие (подлежащее): Нодира читает свою книгу — это книга Нодиры. Если сказать «Нодира читает её книгу» — это книга другой женщины.","«Свой» — egasi gapning egasi (harakatni bajaruvchi) boʻlsa ishlatiladi: Нодира читает свою книгу — bu Nodiraning oʻz kitobi. «Нодира читает её книгу» desak — bu boshqa ayolning kitobi.","«Свой» is used when the owner is the person who does the action (the subject): Нодира читает свою книгу — it is Nodira’s own book. «Нодира читает её книгу» means the book of another woman.")}
${TBL([["Что? Кого?","Nimani? Kimni?","What? Whom?"],["Свой","Oʻz","Own"],["Пример","Misol","Example"]],[["дом (он)","свой","Алишер любит свой дом."],["книга (она)","свою","Нодира читает свою книгу."],["письмо (оно)","своё","Мария читает своё письмо."],["книги (много)","свои","Мария читает свои книги."],["брат (кто?)","своего","Нодира любит своего брата."],["сестра (кто?)","свою","Алишер любит свою сестру."],["папа (кто?)","своего","Нодира ждёт своего папу."],["друзья (кто?)","своих","Ахмад ждёт своих друзей."]])}
${P("С «я, ты, мы, вы» тоже говорят «свой»: «Я люблю свою работу», «Мы любим свой дом». Живое — как в винительном: своего брата, своих друзей; вещи — как раньше: свой дом, свои ключи. Другие формы слова «свой» — позже.","«Я, ты, мы, вы» bilan ham «свой» ishlatiladi: «Я люблю свою работу», «Мы любим свой дом». Jonli — вини́тельный kabi: своего брата, своих друзей; narsalar — avvalgidek: свой дом, свои ключи. «Свой» soʻzining boshqa shakllari — keyinroq.","With «я, ты, мы, вы» we also say «свой»: «Я люблю свою работу», «Мы любим свой дом». People are as in the accusative: своего брата, своих друзей; things as before: свой дом, свои ключи. Other forms of «свой» come later.")}
${compare}
${HD("h2","part","Часть 3. Образцы","3-qism. Namunalar","Part 3. Models")}
${MODELS.map(m=>`<div class="card"><p class="ru">${fmt(m.ru)}</p>${trF(m.uz,m.en)}</div>`).join("")}
${HD("h2","part","Часть 4. Проверьте себя","4-qism. Oʻzingizni tekshiring","Part 4. Check yourself")}
<ul>
<li>${NT("Я спрашиваю: «Чей это дом? Чья это сумка? Чьё это письмо? Чьи это ключи?»","Men soʻrayman: «Чей это дом? Чья это сумка? Чьё это письмо? Чьи это ключи?»","I ask: «Чей это дом? Чья это сумка? Чьё это письмо? Чьи это ключи?»")}</li>
<li>${NT("Я отвечаю: «Это дом брата. Это сумка Нодиры. Это ключи мамы.»","Men javob beraman: «Это дом брата. Это сумка Нодиры. Это ключи мамы.»","I answer: «Это дом брата. Это сумка Нодиры. Это ключи мамы.»")}</li>
<li>${NT("Я говорю: «Алишер любит свою сестру», «Ахмад ждёт своих друзей».","Men aytaman: «Алишер любит свою сестру», «Ахмад ждёт своих друзей».","I say: «Алишер любит свою сестру», «Ахмад ждёт своих друзей».")}</li>
</ul>
${HD("h3","","Что делать дальше","Keyin nima qilish kerak","What to do next")}
<ol>
<li>${NT(`Повторите слова́: «${tabN("voc")}» → «Учить» (10 минут в день).`,`Soʻzlarni takrorlang: «${tabN("voc")}» → «Oʻrganish» (kuniga 10 daqiqa).`,`Review the words: «${tabN("voc")}» → «Learn» (10 minutes a day).`)}</li>
<li>${NT("«Тренажёр» → «Микс»: 20 заданий; потом режимы по темам.","«Trenajyor» → «Aralash»: 20 ta topshiriq; keyin mavzu rejimlari.","«Trainer» → «Mix»: 20 tasks; then the modes by topic.")}</li>
<li>${NT(`«Упражнения»: обязательные — ${nR} (около ${mR} минут): ${reqNums}. Ключи — под каждым.`,`«Mashqlar»: majburiy — ${nR} ta (≈ ${mR} daqiqa): ${reqNums}. Kalitlar — har birining ostida.`,`«Exercises»: required — ${nR} (about ${mR} minutes): ${reqNums}. The keys are under each one.`)}</li>
<li>${NT("«Тест»: тест урока и «Формат ТРКИ» — без подсказок.","«Test»: dars testi va «TRKI formati» — maslahatsiz.","«Test»: the lesson test and the «TRKI format», without hints.")}</li></ol>
<div class="note"><b>${BT("Русская клавиатура","Rus klaviaturasi","Russian keyboard")}.</b> ${NT("В тренажёре и тесте нужные буквы есть на экране. Для упражнений в тетрадь клавиатура не нужна. Если хотите печатать, добавьте русскую клавиатуру: Настройки → Язык и ввод → Добавить клавиатуру → «Русский».","Trenajyor va testda kerakli harflar ekranda bor. Daftardagi mashqlar uchun klaviatura kerak emas. Yozmoqchi boʻlsangiz, rus klaviaturasini qoʻshing: Sozlamalar → Til va kiritish → Klaviatura qoʻshish → «Русский».","In the trainer and the test the needed letters are on the screen. For the notebook exercises you do not need a keyboard. If you want to type, add the Russian keyboard: Settings → Language & input → Add keyboard → «Русский».")}</div>
<p><button class="btn" data-go="voc">${BT("К словарю","Lugʻatga","To the words")}</button></p>`;
};
