/* Теория урока A2-3.1 «Вижу книги, вижу друзей» (модуль A2-3 «Кого? Что?»): функция (E) => HTML; вызывается при каждой отрисовке вкладки «Теория». Ступень Л2: теория — на родном языке (uz / en) с русскими примерами. */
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
const goalRu=`Сказать «Я вижу книги», «Я вижу друзей», «Я знаю студентов». Выбрать форму после глаголов видеть, знать, любить, покупать, ждать, приглашать, читать, искать: неодушевлённое — как в именительном (книги), одушевлённое — как в родительном (друзей). Спросить: «Кого ты видишь?», «Что ты читаешь?»`;
const goalUz=`«Я вижу книги», «Я вижу друзей», «Я знаю студентов» deyish. Видеть, знать, любить, покупать, ждать, приглашать, читать, искать fellaridan keyin shaklni tanlash: jonsiz soʻz — именительный (книги) kabi, jonli soʻz — родительный (друзей) kabi. Soʻrash: «Кого ты видишь?», «Что ты читаешь?»`;
const goalEn=`To say «Я вижу книги», «Я вижу друзей», «Я знаю студентов». To choose the form after the verbs видеть, знать, любить, покупать, ждать, приглашать, читать, искать: inanimate — like the nominative (книги), animate — like the genitive (друзей). To ask: «Кого ты видишь?», «Что ты читаешь?»`;
const compUz=[`Oʻzbek tilida «-ni» qoʻshimchasi jonli va jonsiz soʻzlarga bir xil qoʻshiladi: «kitoblarni koʻraman», «doʻstlarni koʻraman». Ruscha — boshqacha: «книги» (jonsiz), lekin «друзей» (jonli).`,`Savol ham boshqacha: jonli — «кого?» (kimni?), jonsiz — «что?» (nimani?).`];
const compEn=[`English uses one form for both: «I see books», «I see friends». In Russian the forms differ: «Я вижу книги», but «Я вижу друзей» (not «друзья»).`,`The question word differs too: for people — «кого?» (whom?), for things — «что?» (what?).`];
const compare=ru?"":NOTE(BT("Если сравнить с вашим языком","Ona tilingiz bilan solishtirsak","Compared with your language"),`<ul style="margin:6px 0 0 18px;padding:0">${(S.lang==="uz"?compUz:compEn).map(t=>`<li>${fmt(t)}</li>`).join("")}</ul>`);
const CMD=[["Читайте","Oʻqing","Read"],["Закончите","Tugating","Finish"],["Скажите","Ayting","Say"],["Задайте вопрос","Savol bering","Ask a question"],["Выберите","Tanlang","Choose"],["Вставьте","Qoʻying","Insert"],["Напишите","Yozing","Write"],["Соедините","Bogʻlang","Match"],["Найдите","Toping","Find"],["Составьте","Tuzing","Make (a sentence)"],["Расставьте","Joylashtiring","Put in order"],["Ответьте","Javob bering","Answer"],["Повторите вслух","Ovoz chiqarib takrorlang","Repeat aloud"],["Поменяйтесь ролями","Rollarni almashtiring","Swap roles"],["Расскажите","Gapirib bering","Tell"],["по образцу","namuna boʻyicha","by the model"],["формы готовы","shakllar tayyor","the forms are ready"],["каждое слово — один раз","har bir soʻz — bir marta","each word once"],["Да, так / Нет, не так","Ha, shunday / Yoʻq, unday emas","Yes, that is right / No, that is not right"]];
const cmdT=`<div class="wg">${CMD.map(c=>`<div><b>${fmt(c[0])}</b>${ru?"":`<i>${esc(nat(c[1],c[2],""))}</i>`}</div>`).join("")}</div>`;
const FORMULA_RU="Вижу: неодушевлённое — как в именительном (книги, столы); одушевлённое — как в родительном (друзей, студентов).";
const FORMULA_UZ="Koʻraman: jonsiz narsa — именительный kabi (книги, столы); jonli — родительный kabi (друзей, студентов).";
const FORMULA_EN="I see: a thing — like the nominative (книги, столы); a person — like the genitive (друзей, студентов).";
return `<h1>${esc(nat(L.title.uz,L.title.en,L.title.ru))}</h1>
<div class="goal"><b>${BT("Цель урока","Darsning maqsadi","Aim of the lesson")}.</b> ${NT(goalRu,goalUz,goalEn)} ${NT(`Слова урока: вкладка «${tabN("voc")}».`,`Dars soʻzlari: «${tabN("voc")}» boʻlimi.`,`The words of the lesson: the «${tabN("voc")}» tab.`)}</div>
${HD("h2","part","Часть 1. Читаем","1-qism. Oʻqiymiz","Part 1. Reading")}${HD("h3","","Диалоги","Dialoglar","Dialogues")}${dlg}
${NOTE(BT("Нон и чой","Non va choy","Non and choy"),NT("В Самарканде гостю обычно подают чай и хлеб: по-узбекски «choy» и «non». Поэтому Ахмад покупает хлеб и чай и приглашает друзей.","Samarqandda mehmonga odatda choy va non qoʻyiladi. Shuning uchun Ahmad non va choy sotib oladi va doʻstlarini taklif qiladi.","In Samarkand a guest is usually offered tea and bread: «choy» and «non» in Uzbek. That is why Ahmad buys bread and tea and invites his friends."))}
${HD("h3","","Слова урока","Dars soʻzlari","Words of the lesson")}
${grid}
${HD("h3","","Как читать","Qanday oʻqiladi","How to read")}
<ul>
<li>${NT("Ударение: ви́жу, кни́ги, пи́сьма, друзе́й, студе́нтов, дете́й, люде́й, учителе́й, де́вушек, ученико́в, иска́ть, ищу́, и́щет. Слова с одним слогом знака не имеют: жду, чай.","Urgʻu: ви́жу, кни́ги, пи́сьма, друзе́й, студе́нтов, дете́й, люде́й, учителе́й, де́вушек, ученико́в, иска́ть, ищу́, и́щет. Bir boʻgʻinli soʻzlarda belgi yoʻq: жду, чай.","The stress: ви́жу, кни́ги, пи́сьма, друзе́й, студе́нтов, дете́й, люде́й, учителе́й, де́вушек, ученико́в, иска́ть, ищу́, и́щет. One-syllable words have no mark: жду, чай.")}</li>
</ul>
${HD("h3","","Команды по-русски","Ruscha buyruqlar","Commands in Russian")}
${cmdT}
${HD("h3","","Текст","Matn","Text")}${textB}
${HD("h2","part","Часть 2. Правила","2-qism. Qoidalar","Part 2. The rules")}
${HD("h3","","1. Кто? Что?","1. Kim? Nima?","1. Who? What?")}
${P("Одушевлённое — это люди и животные (кто?): друг, студент, девушка, ребёнок, учитель, кошка. Неодушевлённое — это вещи (что?): книга, стол, окно, письмо, платье.","Jonli (одушевлённое) — odamlar va hayvonlar (kim?): друг, студент, девушка, ребёнок, учитель, кошка. Jonsiz (неодушевлённое) — narsalar (nima?): книга, стол, окно, письмо, платье.","Animate (одушевлённое) means people and animals (who?): друг, студент, девушка, ребёнок, учитель, кошка. Inanimate (неодушевлённое) means things (what?): книга, стол, окно, письмо, платье.")}
${HD("h3","","2. Вижу книги, вижу друзей","2. Вижу книги, вижу друзей","2. Вижу книги, вижу друзей")}
<div class="note"><b>${BT("Пра́вило","Qoida","The rule")}.</b> ${fmt(FORMULA_RU)}${ru?"":`<br>${fmt(S.lang==="uz"?FORMULA_UZ:FORMULA_EN)}`}</div>
${ru?"":P("","Jonsiz: «Я вижу книги» (koʻplik, именительный shaklida). Jonli: «Я вижу друзей» (родительный shaklida; «друзья» emas). Родительный koʻplikni siz bilasiz: столов, друзей, людей.","Inanimate: «Я вижу книги» (the plural nominative form). Animate: «Я вижу друзей» (the genitive plural form; not «друзья»). You know the genitive plural already: столов, друзей, людей.")}
${TBL([["Ед. ч.","Birlik","Singular"],["Мн. ч.","Koʻplik","Plural"],["Вижу …","Koʻraman …","I see …"]],[["книга","книги","вижу книги"],["стол","столы","вижу столы"],["окно","окна","вижу окна"],["письмо","письма","вижу письма"],["друг","друзья","вижу друзей"],["студент","студенты","вижу студентов"],["девушка","девушки","вижу девушек"],["ребёнок","дети","вижу детей"],["человек","люди","вижу людей"]])}
${P("Не так: «Я вижу друзья», «Я читаю книг». Так: «Я вижу друзей», «Я читаю книги». Если слово новое, спросите себя: это кто или что? Кто (люди) — форма на «друзей, студентов, девушек». Что (вещи) — форма на «книги, столы, окна».","Notoʻgʻri: «Я вижу друзья», «Я читаю книг». Toʻgʻri: «Я вижу друзей», «Я читаю книги». Yangi soʻz boʻlsa, oʻzingizdan soʻrang: bu kim yoki nima? Kim (odamlar) — «друзей, студентов, девушек» kabi shakl. Nima (narsalar) — «книги, столы, окна» kabi shakl.","Not so: «Я вижу друзья», «Я читаю книг». So: «Я вижу друзей», «Я читаю книги». For a new word ask yourself: is it who or what? Who (people) — a form like «друзей, студентов, девушек». What (things) — a form like «книги, столы, окна».")}
${P("С числами 5 и больше — как в модуле A2-2: «пять книг», «пять друзей». Здесь — без чисел: «вижу книги», «вижу друзей».","5 va undan koʻp sonlar bilan — A2-2 modulidagidek: «пять книг», «пять друзей». Bu yerda sonlarsiz: «вижу книги», «вижу друзей».","With the numbers 5 and more it is as in module A2-2: «пять книг», «пять друзей». Here there are no numbers: «вижу книги», «вижу друзей».")}
${HD("h3","","3. Глаголы: кого? что?","3. Fellar: kimni? nimani?","3. Verbs: whom? what?")}
${P("Эти глаголы просят «кого?» или «что?». Вы знаете их формы; новый глагол — «искать»: ищу, ищешь, ищет, ищем, ищете, ищут.","Bu fellar «кого?» yoki «что?» soʻraydi. Siz ularning shakllarini bilasiz; yangi fel — «искать»: ищу, ищешь, ищет, ищем, ищете, ищут.","These verbs ask «кого?» or «что?». You know their forms; the new verb is «искать»: ищу, ищешь, ищет, ищем, ищете, ищут.")}
${TBL([["Глагол → я","Fel → men","Verb → I"],["Пример","Misol","Example"]],[["видеть → вижу","Я вижу книги. Я вижу друзей."],["знать → знаю","Я знаю слова. Я знаю студентов."],["любить → люблю","Я люблю книги. Я люблю детей."],["покупать → покупаю","Я покупаю билеты."],["ждать → жду","Я жду друзей."],["приглашать → приглашаю","Я приглашаю друзей."],["читать → читаю","Я читаю письма."],["искать → ищу","Я ищу словари. Я ищу учеников."]])}
${P("Вопросы: «Что ты читаешь? — Я читаю книги.» «Кого ты ждёшь? — Я жду друзей.» «Ждать» в этом уроке — только про людей: «жду друзей».","Savollar: «Что ты читаешь? — Я читаю книги.» «Кого ты ждёшь? — Я жду друзей.» Bu darsda «ждать» faqat odamlar bilan: «жду друзей».","Questions: «Что ты читаешь? — Я читаю книги.» «Кого ты ждёшь? — Я жду друзей.» In this lesson «ждать» goes only with people: «жду друзей».")}
${compare}
${HD("h3","","Пишем правильно","Toʻgʻri yozamiz","Writing correctly")}
<ul>
<li>${NT("Окончания родительного вы знаете: -ов (студентов), -ей (друзей, учителей), без окончания (девушек, книг). Для одушевлённых после «вижу, знаю, люблю» пишите именно их.","Родительный qoʻshimchalarini bilasiz: -ов (студентов), -ей (друзей, учителей), qoʻshimchasiz (девушек, книг). Jonlilar uchun «вижу, знаю, люблю» dan keyin aynan shularni yozing.","You know the genitive endings: -ов (студентов), -ей (друзей, учителей), no ending (девушек, книг). For animate nouns after «вижу, знаю, люблю» write exactly these.")}</li>
<li>${NT("Беглая гласная — как в A2-2: девушка → девушек, ребёнок → детей. «Мои друзья → моих друзей» — позже.","Qochuvchi unli — A2-2 dagidek: девушка → девушек, ребёнок → детей. «Мои друзья → моих друзей» — keyinroq.","The fleeting vowel is as in A2-2: девушка → девушек, ребёнок → детей. «Мои друзья → моих друзей» comes later.")}</li>
</ul>
${HD("h2","part","Часть 3. Образцы","3-qism. Namunalar","Part 3. Models")}
${MODELS.map(m=>`<div class="card"><p class="ru">${fmt(m.ru)}</p>${trF(m.uz,m.en)}</div>`).join("")}
${HD("h2","part","Часть 4. Проверьте себя","4-qism. Oʻzingizni tekshiring","Part 4. Check yourself")}
<ul>
<li>${NT("Я различаю: кто? (друг, студент) и что? (книга, окно).","Men farqlayman: kim? (друг, студент) va nima? (книга, окно).","I can tell who? (друг, студент) from what? (книга, окно).")}</li>
<li>${NT("Я говорю: «Я читаю книги», «Я вижу друзей», «Я знаю студентов».","Men aytaman: «Я читаю книги», «Я вижу друзей», «Я знаю студентов».","I say: «Я читаю книги», «Я вижу друзей», «Я знаю студентов».")}</li>
<li>${NT("Я спрашиваю: «Что ты читаешь?», «Кого ты ждёшь?»","Men soʻrayman: «Что ты читаешь?», «Кого ты ждёшь?»","I ask: «Что ты читаешь?», «Кого ты ждёшь?»")}</li>
</ul>
${HD("h3","","Что делать дальше","Keyin nima qilish kerak","What to do next")}
<ol>
<li>${NT(`Повторите слова: «${tabN("voc")}» → «Учить» (10 минут в день).`,`Soʻzlarni takrorlang: «${tabN("voc")}» → «Oʻrganish» (kuniga 10 daqiqa).`,`Review the words: «${tabN("voc")}» → «Learn» (10 minutes a day).`)}</li>
<li>${NT("«Тренажёр» → «Микс»: 20 заданий; потом режимы по темам.","«Trenajyor» → «Aralash»: 20 ta topshiriq; keyin mavzu rejimlari.","«Trainer» → «Mix»: 20 tasks; then the modes by topic.")}</li>
<li>${NT(`«Упражнения»: обязательные — ${nR} (около ${mR} минут): ${reqNums}. Ключи — под каждым.`,`«Mashqlar»: majburiy — ${nR} ta (≈ ${mR} daqiqa): ${reqNums}. Kalitlar — har birining ostida.`,`«Exercises»: required — ${nR} (about ${mR} minutes): ${reqNums}. The keys are under each one.`)}</li>
<li>${NT("«Тест»: тест урока и «Формат ТРКИ» — без подсказок.","«Test»: dars testi va «TRKI formati» — maslahatsiz.","«Test»: the lesson test and the «TRKI format», without hints.")}</li></ol>
<div class="note"><b>${BT("Русская клавиатура","Rus klaviaturasi","Russian keyboard")}.</b> ${NT("В тренажёре и тесте нужные буквы есть на экране. Для упражнений в тетрадь клавиатура не нужна. Если хотите печатать, добавьте русскую клавиатуру: Настройки → Язык и ввод → Добавить клавиатуру → «Русский».","Trenajyor va testda kerakli harflar ekranda bor. Daftardagi mashqlar uchun klaviatura kerak emas. Yozmoqchi boʻlsangiz, rus klaviaturasini qoʻshing: Sozlamalar → Til va kiritish → Klaviatura qoʻshish → «Русский».","In the trainer and the test the needed letters are on the screen. For the notebook exercises you do not need a keyboard. If you want to type, add the Russian keyboard: Settings → Language & input → Add keyboard → «Русский».")}</div>
<p><button class="btn" data-go="voc">${BT("К словарю","Lugʻatga","To the words")}</button></p>`;
};
