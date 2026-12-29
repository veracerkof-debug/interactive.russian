/* Теория урока A1-9.2 «У меня нет»: функция (E) => HTML; вызывается при каждой отрисовке вкладки «Теория». Ступень Л2: теория — на родном языке (uz / en) с русскими примерами; русские инструкции — со словарём-переводом. */
LESSON.theory=function(E){
const {S,L,esc,fmt,nat,tl,trF,pl,WORDS,ALL,TESTN,tabN}=E;
const DLG=L.dlg,SIT=L.sit,DLGT=L.dlgT,SITT=L.sitT,MODELS=L.models;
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

const goalRu=`Сказать, чего у вас нет («У меня нет книги»), и ответить на вопрос «У тебя есть …?» («Нет, у меня нет …»). Узнать, как меняется слово после «нет»: стол → стола, книга → книги, окно → окна.`;
const goalUz=`Sizda nima yoʻqligini aytish («У меня нет книги») va «У тебя есть …?» savoliga javob berish («Нет, у меня нет …»). «нет» dan keyin soʻz qanday oʻzgarishini bilish: стол → стола, книга → книги, окно → окна.`;
const goalEn=`To say what you do not have («У меня нет книги») and to answer the question «У тебя есть …?» («Нет, у меня нет …»). To learn how the word changes after «нет»: стол → стола, книга → книги, окно → окна.`;
const compUz=[`Oʻzbek tilida «yoʻq» soʻzdan keyin turadi va soʻz oʻzgarmaydi: «Menda kitob yoʻq». Ruscha esa «нет» oldin turadi va soʻz oʻzgaradi: «нет книги».`,`«У меня» — «menda»; «есть» — «bor»; «нет» — «yoʻq»: «У меня есть книга» — «Menda kitob bor».`,`Ruscha soʻzning jinsi bor (стол — он, книга — она, окно — оно), shuning uchun oxiri har xil: стола, книги, окна. Oʻzbek tilida jins yoʻq.`];
const compEn=[`In English «I have no book» — the word «book» does not change. In Russian it changes after «нет»: «нет книги». The word «нет» stands before the word.`,`Russian says «У меня есть» (literally: «at me there is») instead of «I have»: «У меня есть книга» = «I have a book». «У меня нет книги» = «I have no book».`,`Russian words have gender (стол — he, книга — she, окно — it), so the endings are different: стола, книги, окна.`];
const compare=ru?"":NOTE(BT("Если сравнить с вашим языком","Ona tilingiz bilan solishtirsak","Compared with your language"),`<ul style="margin:6px 0 0 18px;padding:0">${(S.lang==="uz"?compUz:compEn).map(t=>`<li>${fmt(t)}</li>`).join("")}</ul>`);
// русские слова инструкций с переводом: [ru, uz, en]
const CMD=[["Читайте","Oʻqing","Read"],["Выберите","Tanlang","Choose"],["Вставьте","Qoʻying, yozing","Insert, write"],["Напишите","Yozing","Write"],["Соедините","Bogʻlang","Match"],["Найдите","Toping","Find"],["Составьте","Tuzing","Make (a sentence)"],["Закончите","Tugating","Finish"],["Ответьте","Javob bering","Answer"],["Спросите","Soʻrang","Ask"],["Сравните","Solishtiring","Compare"],["Скажите","Ayting","Say"],["Повторите вслух","Ovoz chiqarib takrorlang","Repeat aloud"],["Поменяйтесь ролями","Rollarni almashtiring","Swap roles"],["правильный","toʻgʻri","correct"],["в нужной форме","kerakli shaklda","in the right form"],["окончание","oxiri (qoʻshimcha)","ending"],["ошибка","xato","a mistake"],["предложение","gap","a sentence"],["в паре","juftlikda","in pairs"],["устно","ogʻzaki","aloud (spoken)"],["карточка","kartochka","a card"],["образец","namuna","a model"]];
const cmdT=`<div class="wg">${CMD.map(c=>`<div><b>${fmt(c[0])}</b>${ru?"":`<i>${esc(nat(c[1],c[2],""))}</i>`}</div>`).join("")}</div>`;
const FORMULA=NT(`После «нет», «много», «мало», «сколько» и предлогов — родительный падеж: -а/-я (стол → стола, брат → брата) · -ы/-и (книга → книги, неделя → недели) · -а/-я (окно → окна)`,`«нет», «много», «мало», «сколько» va predloglardan keyin — родительный падеж: -а/-я (стол → стола, брат → брата) · -ы/-и (книга → книги, неделя → недели) · -а/-я (окно → окна)`,`After «нет», «много», «мало», «сколько» and prepositions — the genitive case (родительный падеж): -а/-я (стол → стола, брат → брата) · -ы/-и (книга → книги, неделя → недели) · -а/-я (окно → окна)`);
return `<h1>${esc(nat(L.title.uz,L.title.en,L.title.ru))}</h1>
<div class="goal"><b>${BT("Цель урока","Darsning maqsadi","Aim of the lesson")}.</b> ${NT(goalRu,goalUz,goalEn)} ${NT(`Новые слова — во вкладке «${tabN("voc")}».`,`Yangi soʻzlar — «${tabN("voc")}» boʻlimida.`,`The new words are in the «${tabN("voc")}» tab.`)}</div>
${HD("h2","part","Часть 1. Читаем","1-qism. Oʻqiymiz","Part 1. Reading")}${HD("h3","","Диалоги","Dialoglar","Dialogues")}${dlg}
${HD("h3","","Слова урока","Dars soʻzlari","Words of the lesson")}
${P("Здесь слова урока и их формы после «нет». Читайте слова и формы вместе: стол — стола.","Bu yerda dars soʻzlari va ularning «нет» dan keyingi shakllari. Soʻz va shaklni birga oʻqing: стол — стола.","Here are the words of the lesson and their forms after «нет». Read the word and the form together: стол — стола.")}
${grid}
${HD("h3","","Как читать","Qanday oʻqiladi","How to read")}
<ul>
<li>${NT("«У меня» читаем вместе, как одно слово: у меня́, у тебя́, у него́, у неё — ударение на втором слове. «У нас», «у вас», «у них» — тоже вместе.","«У меня» ni bitta soʻzdek birga oʻqiymiz: у меня́, у тебя́, у него́, у неё — urgʻu ikkinchi soʻzda. «У нас», «у вас», «у них» ham birga.","We read «У меня» together, like one word: у меня́, у тебя́, у него́, у неё — the stress is on the second word. «У нас», «у вас», «у них» also together.")}</li>
<li>${NT("Ударение в новых формах: стол — стола́, окно́ — окна́, вода́ — воды́, сестра́ — сестры́ (на конце), но брат — бра́та, кни́га — кни́ги, ру́чка — ру́чки (там же, где в первой форме).","Yangi shakllarda urgʻu: стол — стола́, окно́ — окна́, вода́ — воды́, сестра́ — сестры́ (oxirida), lekin брат — бра́та, кни́га — кни́ги, ру́чка — ру́чки (birinchi shakldagi joyida).","The stress in the new forms: стол — стола́, окно́ — окна́, вода́ — воды́, сестра́ — сестры́ (at the end), but брат — бра́та, кни́га — кни́ги, ру́чка — ру́чки (in the same place as in the first form).")}</li>
</ul>
${HD("h3","","Команды по-русски","Ruscha buyruqlar","Commands in Russian")}
${P("В заданиях русская инструкция стоит первой, а перевод — ниже. Вот слова из инструкций этого урока.","Topshiriqlarda ruscha koʻrsatma birinchi, tarjimasi esa pastda turadi. Mana shu darsdagi koʻrsatmalarning soʻzlari.","In the tasks the Russian instruction comes first and the translation is below it. Here are the words of this lesson's instructions.")}
${cmdT}
${HD("h2","part","Часть 2. Правила","2-qism. Qoidalar","Part 2. The rules")}
${HD("h3","","1. У меня есть — у меня нет","1. У меня есть — у меня нет","1. У меня есть — у меня нет")}
${P("«У меня есть книга» — книга у меня. «У меня нет книги» — книги у меня нет. «У меня» значит «у меня, при мне»; «есть» — «имеется»; «нет» — «не имеется».","«У меня есть книга» — menda kitob bor. «У меня нет книги» — menda kitob yoʻq. «У меня» — «menda»; «есть» — «bor»; «нет» — «yoʻq».","«У меня есть книга» — I have a book. «У меня нет книги» — I have no book. «У меня» is «at me»; «есть» is «there is»; «нет» is «there is no».")}
${NOTE(BT("Внимание","Eʼtibor bering","Attention"),NT("«Есть» здесь — другое слово, не «есть» (кушать): пишется так же, значит «имеется». Слово после «есть» не меняется: «есть книга», «есть чай».","«Есть» bu yerda boshqa soʻz: «есть» (yemoq) emas, yozilishi bir xil, lekin maʼnosi «bor». «есть» dan keyin soʻz oʻzgarmaydi: «есть книга», «есть чай».","«Есть» here is a different word, not «есть» (to eat): it is written the same, but it means «there is». The word after «есть» does not change: «есть книга», «есть чай»."))}
${HD("h3","","2. После «нет» слово меняется","2. «нет» dan keyin soʻz oʻzgaradi","2. After «нет» the word changes")}
<div class="note"><b>${BT("Правило","Qoida","The rule")}.</b> ${FORMULA}</div>
${TBL([["Кто?","Kim?","Who?"],["Первая форма","Birinchi shakl","First form"],["После «нет»","«нет» dan keyin","After «нет»"]],[[["он","u (erkak)","he"],"стол, брат, словарь, чай","стола, брата, словаря, чая"],[["она","u (ayol)","she"],"книга, сестра, ручка, неделя","книги, сестры, ручки, недели"],[["оно","u (narsa)","it"],"окно, молоко","окна, молока"]])}
<ul>
<li>${NT("После г, к, х пишем «и», не «ы»: книга → книги, ручка → ручки, сумка → сумки.","г, к, х dan keyin «и» yoziladi, «ы» emas: книга → книги, ручка → ручки, сумка → сумки.","After г, к, х we write «и», not «ы»: книга → книги, ручка → ручки, сумка → сумки.")}</li>
<li>${NT("Два слова — готовые формы: время → времени, деньги → денег. Так говорят: «У меня нет времени», «У меня нет денег». Запомните их как есть.","Ikki soʻz — tayyor shakl: время → времени, деньги → денег. Shunday deyiladi: «У меня нет времени», «У меня нет денег». Ularni shunday eslab qoling.","Two words are ready forms: время → времени, деньги → денег. People say: «У меня нет времени», «У меня нет денег». Learn them as they are.")}</li>
</ul>
${NOTE(BT("Почему так","Nima uchun shunday","Why")+"?",NT("Слово после «нет» отвечает на вопрос «чего нет?» — и меняет конец. В русском такое изменение называется падеж. Сегодня — только одно изменение: после «нет». Не говорите «нет книга» и «нет книгу»: нужно «нет книги».","«нет» dan keyingi soʻz «nima yoʻq?» savoliga javob beradi — va oxirini oʻzgartiradi. Rus tilida bunday oʻzgarish падеж deyiladi. Bugun — faqat bitta oʻzgarish: «нет» dan keyin. «нет книга» va «нет книгу» demang: «нет книги» kerak.","The word after «нет» answers «what is missing?» — and changes its end. In Russian such a change is called a case (падеж). Today there is only one change: after «нет». Do not say «нет книга» or «нет книгу»: say «нет книги»."))}
${HD("h3","","3. У меня, у тебя, у него…","3. У меня, у тебя, у него…","3. У меня, у тебя, у него…")}
${P("После «у» местоимения стоят в готовых формах. Выучите их как есть.","«у» dan keyin olmoshlar tayyor shaklda turadi. Ularni shunday yodlang.","After «у» the pronouns stand in ready forms. Learn them as they are.")}
${TBL([["Кто?","Kim?","Who?"],["У кого?","Kimda?","Who has it?"],["Пример","Misol","Example"]],[["я","у меня","У меня нет ручки."],["ты","у тебя","У тебя нет ручки."],["он","у него","У него нет ручки."],["она","у неё","У неё нет ручки."],["мы","у нас","У нас нет чая."],["вы","у вас","У вас нет чая."],["они","у них","У них нет чая."]])}
${P("С именем слово меняется так же, как после «нет»: Нодира → у Нодиры, Ахмад → у Ахмада, мама → у мамы. «У мамы нет времени».","Ism ham «нет» dan keyingidek oʻzgaradi: Нодира → у Нодиры, Ахмад → у Ахмада, мама → у мамы. «У мамы нет времени».","A name changes in the same way as after «нет»: Нодира → у Нодиры, Ахмад → у Ахмада, мама → у мамы. «У мамы нет времени».")}
${NOTE(BT("Запомните","Eslab qoling","Remember"),NT("«у него», «у неё», «у них» — с «н»: не «у его». «Нет» — не «не»: «не» стоит перед глаголом («Я не читаю»), а «нет» — слово «чего нет».","«у него», «у неё», «у них» — «н» bilan: «у его» emas. «Нет» — «не» emas: «не» feʼldan oldin turadi («Я не читаю»), «нет» esa «nima yoʻq» deganda ishlatiladi.","«у него», «у неё», «у них» have an «н»: never «у его». «Нет» is not «не»: «не» stands before a verb («Я не читаю»), and «нет» says what is missing."))}
${HD("h3","","4. Вопрос и ответ","4. Savol va javob","4. Question and answer")}
${TBL([["Вопрос","Savol","Question"],["Ответ «Да»","Javob «Да»","Answer «Да»"],["Ответ «Нет»","Javob «Нет»","Answer «Нет»"]],[["У тебя есть ручка?","Да, есть. Да, у меня есть ручка.","Нет, у меня нет ручки."],["У вас есть чай?","Да, есть. Вот чай.","Извините, у нас нет чая."],["У неё есть словарь?","Да, у неё есть словарь.","Нет, у неё нет словаря."]])}
${P("Вопрос «У тебя есть …?» — слово не меняется. В ответе «Нет» слово меняется. В вопросе «у тебя», в ответе «у меня»; в вопросе «у вас», в ответе «у нас».","«У тебя есть …?» savolida soʻz oʻzgarmaydi. «Нет» javobida soʻz oʻzgaradi. Savolda «у тебя», javobda «у меня»; savolda «у вас», javobda «у нас».","In the question «У тебя есть …?» the word does not change. In the answer «Нет» the word changes. The question has «у тебя», the answer has «у меня»; the question has «у вас», the answer has «у нас».")}
${compare}
${HD("h3","","Пишем правильно","Toʻgʻri yozamiz","Writing correctly")}
<ul>
<li>${NT("Предложение начинается с большой буквы и заканчивается точкой: «У меня нет ручки.» Вопрос заканчивается знаком «?».","Gap bosh harf bilan boshlanadi va nuqta bilan tugaydi: «У меня нет ручки.» Savol «?» belgisi bilan tugaydi.","A sentence starts with a capital letter and ends with a full stop: «У меня нет ручки.» A question ends with «?».")}</li>
<li>${NT("Имя — с большой буквы: Нодира, Ахмад, Кейт. В ответе «Нет, у меня нет …» после «Нет» стоит запятая.","Ism bosh harf bilan: Нодира, Ахмад, Кейт. «Нет, у меня нет …» javobida «Нет» dan keyin vergul qoʻyiladi.","A name has a capital letter: Нодира, Ахмад, Кейт. In the answer «Нет, у меня нет …» there is a comma after «Нет».")}</li>
</ul>
${HD("h2","part","Часть 3. Говорим о своих вещах","3-qism. Oʻz narsalarimiz haqida gapiramiz","Part 3. We talk about our things")}
${HD("h3","","Образцы","Namunalar","Models")}
${MODELS.map(m=>`<div class="card"><p class="ru">${fmt(m.ru)}</p>${trF(m.uz,m.en)}</div>`).join("")}
${HD("h2","part","Часть 4. Проверьте себя","4-qism. Oʻzingizni tekshiring","Part 4. Check yourself")}
<ul>
<li>${NT("Я говорю: «У меня есть книга» и «У меня нет книги».","Men «У меня есть книга» va «У меня нет книги» deyman.","I say: «У меня есть книга» and «У меня нет книги».")}</li>
<li>${NT("Я знаю: после «нет» слово меняется — стола, книги, окна; и две готовые формы: времени, денег.","Bilaman: «нет» dan keyin soʻz oʻzgaradi — стола, книги, окна; va ikkita tayyor shakl: времени, денег.","I know: after «нет» the word changes — стола, книги, окна; and two ready forms: времени, денег.")}</li>
<li>${NT("Я отвечаю: «Нет, у меня нет ручки», «Извините, у нас нет чая».","Men javob beraman: «Нет, у меня нет ручки», «Извините, у нас нет чая».","I answer: «Нет, у меня нет ручки», «Извините, у нас нет чая».")}</li>
</ul>
${HD("h3","","Что делать дальше","Keyin nima qilish kerak","What to do next")}
<ol>
<li>${NT(`Повторите слова: «${tabN("voc")}» → «Учить» (10 минут в день).`,`Soʻzlarni takrorlang: «${tabN("voc")}» → «Oʻrganish» (kuniga 10 daqiqa).`,`Review the words: «${tabN("voc")}» → «Learn» (10 minutes a day).`)}</li>
<li>${NT("«Тренажёр» → «Микс»: 20 заданий; потом режимы по темам.","«Trenajyor» → «Aralash»: 20 ta topshiriq; keyin mavzu rejimlari.","«Trainer» → «Mix»: 20 tasks; then the modes by topic.")}</li>
<li>${NT(`«Упражнения»: обязательные — ${nR} (около ${mR} минут): ${reqNums}. Ключи — под каждым.`,`«Mashqlar»: majburiy — ${nR} ta (≈ ${mR} daqiqa): ${reqNums}. Kalitlar — har birining ostida.`,`«Exercises»: required — ${nR} (about ${mR} minutes): ${reqNums}. The keys are under each one.`)}</li>
<li>${NT("«Тест»: тест урока и «Формат ТРКИ» — без подсказок.","«Test»: dars testi va «TRKI formati» — maslahatsiz.","«Test»: the lesson test and the «TRKI format», without hints.")}</li></ol>
<div class="note"><b>${BT("Русская клавиатура","Rus klaviaturasi","Russian keyboard")}.</b> ${NT("В тренажёре и тесте нужные буквы есть на экране. Для упражнений в тетрадь клавиатура не нужна. Если хотите печатать, добавьте русскую клавиатуру: Настройки → Язык и ввод → Добавить клавиатуру → «Русский».","Trenajyor va testda kerakli harflar ekranda bor. Daftarga mashqlar uchun klaviatura kerak emas. Yozmoqchi boʻlsangiz, rus klaviaturasini qoʻshing: Sozlamalar → Til va kiritish → Klaviatura qoʻshish → «Русский».","In the trainer and the test the letters you need are on the screen. For the notebook exercises you do not need a keyboard. If you want to type, add the Russian keyboard: Settings → Language and input → Add keyboard → «Русский».")}</div>
<p><button class="btn" data-go="voc">${BT("К словарю","Lugʻatga","To the words")}</button></p>`;
};
