/* Теория урока A2-1.1 «Не было, не будет» (модуль A2-1 «Нет, не было, чей?»): функция (E) => HTML; вызывается при каждой отрисовке вкладки «Теория». Ступень Л2: теория — на родном языке (uz / en) с русскими примерами. */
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
const goalRu=`Сказать «Сейчас нет хлеба», «Вчера не было хлеба», «Завтра не будет хлеба». Сказать: «У меня нет времени», «У Нодиры не было урока». После «нет, не было, не будет» поставить слово в родительном падеже (одна книга, один урок). Спросить: «Чего нет?», «Кого не было?»`;
const goalUz=`«Сейчас нет хлеба», «Вчера не было хлеба», «Завтра не будет хлеба» deyish. «У меня нет времени», «У Нодиры не было урока» deyish. «Нет, не было, не будет» dan keyin soʻzni родительный shaklida qoʻyish (bitta kitob, bitta dars). Soʻrash: «Чего нет?», «Кого не было?»`;
const goalEn=`To say «Сейчас нет хлеба», «Вчера не было хлеба», «Завтра не будет хлеба». To say «У меня нет времени», «У Нодиры не было урока». After «нет, не было, не будет» to put the word in the genitive (one book, one lesson). To ask: «Чего нет?», «Кого не было?»`;
const compUz=[`Oʻzbek tilida soʻz oʻzgarmaydi: «kitob yoʻq», «kitob yoʻq edi», «kitob boʻlmaydi». Ruscha — boshqacha: «нет книги», «не было книги», «не будет книги» — soʻzning oxiri oʻzgaradi (книга → книги).`,`Ruscha «не было» faqat bitta shaklda: «не было» — jinsga va sonlarga qarab oʻzgarmaydi.`];
const compEn=[`English also keeps the noun: «no book», «there was no book», «there will be no book». In Russian the ending changes: книга → книги.`,`The Russian «не было» is one form: it does not change for gender or number.`];
const compare=ru?"":NOTE(BT("Если сравнить с вашим языком","Ona tilingiz bilan solishtirsak","Compared with your language"),`<ul style="margin:6px 0 0 18px;padding:0">${(S.lang==="uz"?compUz:compEn).map(t=>`<li>${fmt(t)}</li>`).join("")}</ul>`);
const CMD=[["Читайте","Oʻqing","Read"],["Смотрите","Qarang","Look"],["Закончите","Tugating","Finish"],["Скажите","Ayting","Say"],["Задайте вопрос","Savol bering","Ask a question"],["Выберите","Tanlang","Choose"],["Вставьте","Qoʻying","Insert"],["Напишите","Yozing","Write"],["Соедините","Bogʻlang","Match"],["Найдите","Toping","Find"],["Составьте","Tuzing","Make (a sentence)"],["Расставьте","Joylashtiring","Put in order"],["Ответьте","Javob bering","Answer"],["Повторите вслух","Ovoz chiqarib takrorlang","Repeat aloud"],["Поменяйтесь ролями","Rollarni almashtiring","Swap roles"],["Расскажите","Gapirib bering","Tell"],["по образцу","namuna boʻyicha","by the model"],["формы готовы","shakllar tayyor","the forms are ready"],["каждое слово — один раз","har bir soʻz — bir marta","each word once"],["Да, так / Нет, не так","Ha, shunday / Yoʻq, unday emas","Yes, that is right / No, that is not right"]];
const cmdT=`<div class="wg">${CMD.map(c=>`<div><b>${fmt(c[0])}</b>${ru?"":`<i>${esc(nat(c[1],c[2],""))}</i>`}</div>`).join("")}</div>`;
const FORMULA_RU="Нет, не было, не будет → родительный: нет книги, не было книги, не будет книги.";
const FORMULA_UZ="«Нет, не было, не будет» (yoʻq, yoʻq edi, boʻlmaydi) → родительный: нет книги, не было книги, не будет книги.";
const FORMULA_EN="«Нет, не было, не будет» (there is no, there was no, there will be no) → родительный: нет книги, не было книги, не будет книги.";
return `<h1>${esc(nat(L.title.uz,L.title.en,L.title.ru))}</h1>
<div class="goal"><b>${BT("Цель урока","Darsning maqsadi","Aim of the lesson")}.</b> ${NT(goalRu,goalUz,goalEn)} ${NT(`Слова' урока: вкладка «${tabN("voc")}».`,`Dars soʻzlari: «${tabN("voc")}» boʻlimi.`,`The words of the lesson: the «${tabN("voc")}» tab.`)}</div>
${HD("h2","part","Часть 1. Читаем","1-qism. Oʻqiymiz","Part 1. Reading")}${HD("h3","","Диалоги","Dialoglar","Dialogues")}${dlg}
${NOTE(BT("Нон и чой","Non va choy","Non and choy"),NT("В Узбекистане хлеб («non») уважают: его не бросают. Гостю обычно подают чай («choy») и хлеб. Поэтому «Хлеба нет» — важная новость, а Ахмад идёт в магазин за хлебом и чаем.","Oʻzbekistonda nonni hurmat qilinadi: uni tashlamaydilar. Mehmonga odatda choy va non qoʻyiladi. Shuning uchun «Хлеба нет» — muhim yangilik, Ahmad esa non va choy uchun doʻkonga boradi.","In Uzbekistan bread («non») is treated with respect: it is not thrown away. A guest is usually offered tea («choy») and bread. So «Хлеба нет» is serious news, and Ahmad goes to the shop for bread and tea."))}
${HD("h3","","Слова' урока","Dars soʻzlari","Words of the lesson")}
${grid}
${HD("h3","","Как читать","Qanday oʻqiladi","How to read")}
<ul>
<li>${NT("Ударение: бы́ло, бу́дет, вре́мя — вре́мени, де́ньги — де́нег, кни́га — кни́ги, уро́к — уро́ка, неде́ля — неде́ли, ма́тери, о́фис — о́фиса, секрета́рь — секретаря́, колле́га — колле́ги, ко́фе. Слова' с одним слогом знака не имеют: нет, брат, чай.","Urgʻu: бы́ло, бу́дет, вре́мя — вре́мени, де́ньги — де́нег, кни́га — кни́ги, уро́к — уро́ка, неде́ля — неде́ли, ма́тери, о́фис — о́фиса, секрета́рь — секретаря́, колле́га — колле́ги, ко́фе. Bir boʻgʻinli soʻzlarda belgi yoʻq: нет, брат, чай.","The stress: бы́ло, бу́дет, вре́мя — вре́мени, де́ньги — де́нег, кни́га — кни́ги, уро́к — уро́ка, неде́ля — неде́ли, ма́тери, о́фис — о́фиса, секрета́рь — секретаря́, колле́га — колле́ги, ко́фе. One-syllable words have no mark: нет, брат, чай.")}</li>
</ul>
${HD("h3","","Команды по-русски","Ruscha buyruqlar","Commands in Russian")}
${cmdT}
${HD("h3","","Текст","Matn","Text")}${textB}
${HD("h2","part","Часть 2. Правила","2-qism. Qoidalar","Part 2. The rules")}
${HD("h3","","1. Нет, не было, не будет","1. Нет, не было, не будет","1. Нет, не было, не будет")}
<div class="note"><b>${BT("Пра́вило","Qoida","The rule")}.</b> ${ru?fmt(FORMULA_RU):fmt(S.lang==="uz"?FORMULA_UZ:FORMULA_EN)}</div>
${P("Время показывает слово: сейчас — «нет», вчера — «не было», завтра — «не будет». После этих слов предмет или человек — в родительном падеже.","Vaqtni soʻz koʻrsatadi: hozir — «нет», kecha — «не было», ertaga — «не будет». Bu soʻzlardan keyin narsa yoki odam — родительный shaklida.","The time word shows which one to use: now — «нет», yesterday — «не было», tomorrow — «не будет». After these words the thing or the person is in the genitive.")}
${TBL([["Время","Vaqt","Time"],["Есть, был, будет","Bor, bor edi, boʻladi","There is, was, will be"],["Нет, не было, не будет","Yoʻq, yoʻq edi, boʻlmaydi","There is no, there was no, there will be no"]],[[["Сейчас","Hozir","Now"],"Сейчас есть хлеб.","Сейчас нет хлеба."],[["Вчера","Kecha","Yesterday"],"Вчера был урок.","Вчера не было урока."],[["Завтра","Ertaga","Tomorrow"],"Завтра будет урок.","Завтра не будет урока."]])}
${P("«Есть, был, будет» — слово не меняется: «есть хлеб», «был урок», «будет урок». «Нет, не было, не будет» — слово меняется: «нет хлеба», «не было урока», «не будет урока».","«Есть, был, будет» dan keyin soʻz oʻzgarmaydi: «есть хлеб», «был урок», «будет урок». «Нет, не было, не будет» dan keyin soʻz oʻzgaradi: «нет хлеба», «не было урока», «не будет урока».","After «есть, был, будет» the word does not change: «есть хлеб», «был урок», «будет урок». After «нет, не было, не будет» the word changes: «нет хлеба», «не было урока», «не будет урока».")}
${HD("h3","","2. Не было — одна форма","2. Не было — bitta shakl","2. Не было — one form")}
${P("«Не было» не меняется: «У Ахмада не было времени», «У Нодиры не было урока», «Вчера не было денег». Когда чего-то нет, «не был» и «не была» не говорят: «не было» — одно для всех. «Он не был дома» — другая конструкция (человека не было дома).","«Не было» oʻzgarmaydi: «У Ахмада не было времени», «У Нодиры не было урока», «Вчера не было денег». Biror narsa yoʻq boʻlsa, «не был» va «не была» deyilmaydi: «не было» — hamma uchun bitta. «Он не был дома» — boshqa qurilma (odam uyda boʻlmagan).","«Не было» never changes: «У Ахмада не было времени», «У Нодиры не было урока», «Вчера не было денег». When something is absent, «не был» and «не была» are not used: «не было» is one word for everything. «Он не был дома» is another construction (the person was not at home).")}
${HD("h3","","3. Родительный: окончания","3. Родительный: qoʻshimchalar","3. The genitive: endings")}
${P("Форму родительного (один предмет) выбирайте по окончанию слова. Берите готовые слова' из списков; общее правило пока не нужно.","Родительный (qaratqich kelishigi) shaklini (bitta narsa) soʻzning oxiriga qarab tanlang. Roʻyxatdagi tayyor soʻzlarni oling; umumiy qoida hozircha kerak emas.","Choose the genitive form (one thing) by the ending of the word. Take the ready words from the lists; you do not need a general rule yet.")}
${TBL([["Слово","Soʻz","Word"],["Окончание","Oxiri","Ending"],["Нет …","Нет …","Нет …"]],[["стол, брат, урок, офис",["-а","-а","-а"],"нет стола, брата, урока, офиса"],["учитель, секретарь, чай",["-ь, -й → -я","-ь, -й → -я","-ь, -й → -я"],"нет учителя, секретаря, чая"],["книга, мама, сестра",["-а → -ы","-а → -ы","-а → -ы"],"нет книги, мамы, сестры"],["неделя, коллега",["-я → -и; -а → -и","-я → -и; -а → -и","-я → -и; -а → -и"],"нет недели, коллеги"],["окно, письмо, слово",["-о → -а","-о → -а","-о → -а"],"нет окна, письма, слова"]])}
${P("После «г, к» (книга, ручка) пишется «и»: книги, ручки.","«Г, к» dan (книга, ручка) keyin «и» yoziladi: книги, ручки.","After «г, к» (книга, ручка) the ending is written with «и»: книги, ручки.")}
${HD("h3","","4. Исключения","4. Istisnolar","4. Exceptions")}
${TBL([["Слово","Soʻz","Word"],["Нет …","Нет …","Нет …"]],[["время","нет времени"],["мать","нет матери"],["тетрадь","нет тетради"],["деньги","нет денег"],["кофе, метро, такси","нет кофе, нет метро, нет такси"]])}
${P("«Кофе, метро, такси» не меняются. «Деньги» — только во множественном числе: «нет денег».","«Кофе, метро, такси» oʻzgarmaydi. «Деньги» — faqat koʻplikda: «нет денег».","«Кофе, метро, такси» do not change. «Деньги» exists only in the plural: «нет денег».")}
${HD("h3","","5. У меня нет, у него не было","5. У меня нет, у него не было","5. У меня нет, у него не было")}
${P("«У кого нет?» — после «у» тоже родительный: у меня, у тебя, у него, у неё, у нас, у вас, у них. Имена: Ахмад → у Ахмада, Нодира → у Нодиры, Алишер → у Алишера.","«У кого нет?» — «у» dan keyin ham родительный: у меня, у тебя, у него, у неё, у нас, у вас, у них. Ismlar: Ахмад → у Ахмада, Нодира → у Нодиры, Алишер → у Алишера.","«У кого нет?» — after «у» the genitive too: у меня, у тебя, у него, у неё, у нас, у вас, у них. Names: Ахмад → у Ахмада, Нодира → у Нодиры, Алишер → у Алишера.")}
${TBL([["Кто","Kim","Who"],["Пример","Misol","Example"]],[["я","У меня нет времени. У меня не было урока."],["ты","У тебя нет денег. У тебя не было времени."],["он, она","У него нет книги. У неё не было урока."],["мы, вы, они","У нас не будет кофе. У вас нет времени."],["Ахмад, Нодира","У Ахмада не было денег. У Нодиры нет урока."]])}
${HD("h3","","6. Вопросы: чего? кого?","6. Savollar: чего? кого?","6. Questions: чего? кого?")}
${P("Вещь — «чего?»: «Чего нет в магазине? — Хлеба.» Человек — «кого?»: «Кого нет на уроке? — Алишера.»","Narsa — «чего?»: «Чего нет в магазине? — Хлеба.» Odam — «кого?»: «Кого нет на уроке? — Алишера.»","A thing — «чего?»: «Чего нет в магазине? — Хлеба.» A person — «кого?»: «Кого нет на уроке? — Алишера.»")}
${compare}
${HD("h3","","Пишем правильно","Toʻgʻri yozamiz","Writing correctly")}
<ul>
<li>${NT("«Не было» и «не будет» — два слова: «не было времени», «не будет урока».","«Не было» va «не будет» — ikki soʻz: «не было времени», «не будет урока».","«Не было» and «не будет» are two words: «не было времени», «не будет урока».")}</li>
<li>${NT("После «нет, не было, не будет» — родительный. Не пишите «нет книга», «не было урок».","«Нет, не было, не будет» dan keyin — родительный. «Нет книга», «не было урок» deb yozmang.","After «нет, не было, не будет» — the genitive. Do not write «нет книга», «не было урок».")}</li>
</ul>
${HD("h2","part","Часть 3. Образцы","3-qism. Namunalar","Part 3. Models")}
${MODELS.map(m=>`<div class="card"><p class="ru">${fmt(m.ru)}</p>${trF(m.uz,m.en)}</div>`).join("")}
${HD("h2","part","Часть 4. Проверьте себя","4-qism. Oʻzingizni tekshiring","Part 4. Check yourself")}
<ul>
<li>${NT("Я говорю: «Сейчас нет хлеба», «Вчера не было хлеба», «Завтра не будет хлеба».","Men aytaman: «Сейчас нет хлеба», «Вчера не было хлеба», «Завтра не будет хлеба».","I say: «Сейчас нет хлеба», «Вчера не было хлеба», «Завтра не будет хлеба».")}</li>
<li>${NT("Я говорю: «У меня нет времени», «У Нодиры не было урока».","Men aytaman: «У меня нет времени», «У Нодиры не было урока».","I say: «У меня нет времени», «У Нодиры не было урока».")}</li>
<li>${NT("Я знаю: «не было» — всегда одна форма.","Men bilaman: «не было» — hamma vaqt bitta shakl.","I know: «не было» is always one form.")}</li>
<li>${NT("Я спрашиваю: «Чего нет?», «Кого не было?»","Men soʻrayman: «Чего нет?», «Кого не было?»","I ask: «Чего нет?», «Кого не было?»")}</li>
</ul>
${HD("h3","","Что делать дальше","Keyin nima qilish kerak","What to do next")}
<ol>
<li>${NT(`Повторите слова': «${tabN("voc")}» → «Учить» (10 минут в день).`,`Soʻzlarni takrorlang: «${tabN("voc")}» → «Oʻrganish» (kuniga 10 daqiqa).`,`Review the words: «${tabN("voc")}» → «Learn» (10 minutes a day).`)}</li>
<li>${NT("«Тренажёр» → «Микс»: 20 заданий; потом режимы по темам.","«Trenajyor» → «Aralash»: 20 ta topshiriq; keyin mavzu rejimlari.","«Trainer» → «Mix»: 20 tasks; then the modes by topic.")}</li>
<li>${NT(`«Упражнения»: обязательные — ${nR} (около ${mR} минут): ${reqNums}. Ключи — под каждым.`,`«Mashqlar»: majburiy — ${nR} ta (≈ ${mR} daqiqa): ${reqNums}. Kalitlar — har birining ostida.`,`«Exercises»: required — ${nR} (about ${mR} minutes): ${reqNums}. The keys are under each one.`)}</li>
<li>${NT("«Тест»: тест урока и «Формат ТРКИ» — без подсказок.","«Test»: dars testi va «TRKI formati» — maslahatsiz.","«Test»: the lesson test and the «TRKI format», without hints.")}</li></ol>
<div class="note"><b>${BT("Русская клавиатура","Rus klaviaturasi","Russian keyboard")}.</b> ${NT("В тренажёре и тесте нужные буквы есть на экране. Для упражнений в тетрадь клавиатура не нужна. Если хотите печатать, добавьте русскую клавиатуру: Настройки → Язык и ввод → Добавить клавиатуру → «Русский».","Trenajyor va testda kerakli harflar ekranda bor. Daftardagi mashqlar uchun klaviatura kerak emas. Yozmoqchi boʻlsangiz, rus klaviaturasini qoʻshing: Sozlamalar → Til va kiritish → Klaviatura qoʻshish → «Русский».","In the trainer and the test the needed letters are on the screen. For the notebook exercises you do not need a keyboard. If you want to type, add the Russian keyboard: Settings → Language & input → Add keyboard → «Русский».")}</div>
<p><button class="btn" data-go="voc">${BT("К словарю","Lugʻatga","To the words")}</button></p>`;
};
