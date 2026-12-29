/* Теория урока A2-2.3 «Родительный мн.: -ов, -ей, ноль» (модуль A2-2 «Сколько?»): функция (E) => HTML; вызывается при каждой отрисовке вкладки «Теория». Ступень Л2: теория — на родном языке (uz / en) с русскими примерами. */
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
const goalRu=`Сказать, сколько чего есть: «5 столов», «6 тетрадей», «30 книг». Спросить: «Сколько у тебя книг?» Выбрать форму слова после 1, 2–4 и 5 и больше. Знать три списка слов: -ов, -ей, ноль.`;
const goalUz=`Nechta narsa borligini aytish: «5 столов», «6 тетрадей», «30 книг». Soʻrash: «Сколько у тебя книг?» 1, 2–4 va 5 dan keyin soʻz shaklini tanlash. Uchta roʻyxatdagi soʻzlarni bilish: -ов, -ей, nol.`;
const goalEn=`To say how many of something there are: «5 столов», «6 тетрадей», «30 книг». To ask: «Сколько у тебя книг?» To choose the form of the word after 1, 2–4 and 5 and more. To know the words of three lists: -ов, -ей, zero.`;
const compUz=[`Oʻzbek tilida son bilan ot birlikda turadi: «5 ta stol», «30 ta kitob» — shakl oʻzgarmaydi. Ruscha — uch xil shakl: 1 стол · 3 стола · 5 столов. Shuning uchun har bir sondan keyin ot shaklini tanlash kerak.`];
const compEn=[`In English a noun is plural after every number except 1: «one table, three tables, five tables». Russian has two different forms: 3 стола and 5 столов. So after each number you choose the form.`];
const compare=ru?"":NOTE(BT("Если сравнить с вашим языком","Ona tilingiz bilan solishtirsak","Compared with your language"),`<ul style="margin:6px 0 0 18px;padding:0">${(S.lang==="uz"?compUz:compEn).map(t=>`<li>${fmt(t)}</li>`).join("")}</ul>`);
const CMD=[["Читайте","Oʻqing","Read"],["Закончите","Tugating","Finish"],["Скажите","Ayting","Say"],["Смотрите","Qarang","Look"],["Выберите","Tanlang","Choose"],["Вставьте","Qoʻying","Insert"],["Напишите","Yozing","Write"],["Соедините","Bogʻlang","Match"],["Найдите","Toping","Find"],["Составьте","Tuzing","Make (a sentence)"],["Расставьте","Joylashtiring","Put in order"],["Ответьте","Javob bering","Answer"],["Повторите вслух","Ovoz chiqarib takrorlang","Repeat aloud"],["Поменяйтесь ролями","Rollarni almashtiring","Swap roles"],["Расскажите","Gapirib bering","Tell"],["по образцу","namuna boʻyicha","by the model"],["формы готовы","shakllar tayyor","the forms are ready"],["каждое слово — один раз","har bir soʻz — bir marta","each word once"],["Да, так / Нет, не так","Ha, shunday / Yoʻq, unday emas","Yes, that is right / No, that is not right"]];
const cmdT=`<div class="wg">${CMD.map(c=>`<div><b>${fmt(c[0])}</b>${ru?"":`<i>${esc(nat(c[1],c[2],""))}</i>`}</div>`).join("")}</div>`;
const FORMULA_RU="После чисел: 1 → стол (именительный); 2, 3, 4 → стола (родительный ед.); 5 и больше → столов (родительный мн.)";
const FORMULA_UZ=FORMULA_RU;
const FORMULA_EN=FORMULA_RU;
const H3=(a,b,c)=>HD("h3","",a,b,c);
const LIST=(title,uz,en,rows)=>`${H3(title,title,title)}${P(uz[0],uz[1],uz[2])}${TBL([["1","1","1"],["2, 3, 4","2, 3, 4","2, 3, 4"],["5 …","5 …","5 …"]],rows)}`;
return `<h1>${esc(nat(L.title.uz,L.title.en,L.title.ru))}</h1>
<div class="goal"><b>${BT("Цель урока","Darsning maqsadi","Aim of the lesson")}.</b> ${NT(goalRu,goalUz,goalEn)} ${NT(`Список слов: вкладка «${tabN("voc")}».`,`Dars soʻzlari: «${tabN("voc")}» boʻlimi.`,`The words of the lesson: the «${tabN("voc")}» tab.`)}</div>
${HD("h2","part","Часть 1. Читаем","1-qism. Oʻqiymiz","Part 1. Reading")}${HD("h3","","Диалоги","Dialoglar","Dialogues")}${dlg}
${HD("h3","","Список слов","Dars soʻzlari","Words of the lesson")}
${grid}
${HD("h3","","Как читать","Qanday oʻqiladi","How to read")}
<ul>
<li>${NT("Ударение: сто́л — столо́в, уро́к — уро́ков, студе́нт — студе́нтов, магази́н — магази́нов, биле́т — биле́тов, врач — враче́й, слова́рь — словаре́й, тетра́дь — тетра́дей, ко́мната — ко́мнат, окно́ — о́кон. В словах день — дней, книга — книг, школа — школ, слово — слов, место — мест гласная одна (дней, книг, школ, слов, мест), знака ударения нет.","Urgʻu: сто́л — столо́в, уро́к — уро́ков, студе́нт — студе́нтов, магази́н — магази́нов, биле́т — биле́тов, врач — враче́й, слова́рь — словаре́й, тетра́дь — тетра́дей, ко́мната — ко́мнат, окно́ — о́кон. «дней, книг, школ, слов, мест» soʻzlarida unli bitta, urgʻu belgisi yoʻq.","The stress: сто́л — столо́в, уро́к — уро́ков, студе́нт — студе́нтов, магази́н — магази́нов, биле́т — биле́тов, врач — враче́й, слова́рь — словаре́й, тетра́дь — тетра́дей, ко́мната — ко́мнат, окно́ — о́кон. The words «дней, книг, школ, слов, мест» have one vowel, so there is no stress mark.")}</li>
</ul>
${HD("h3","","Команды по-русски","Ruscha buyruqlar","Commands in Russian")}
${cmdT}
${HD("h3","","Текст","Matn","Text")}${textB}
${HD("h2","part","Часть 2. Правила","2-qism. Qoidalar","Part 2. The rules")}
${HD("h3","","1. Считаем: 1 · 2–4 · 5+","1. Sanash: 1 · 2–4 · 5+","1. Counting: 1 · 2–4 · 5+")}
${P("После числа слово меняется: 1 стол, 3 стола, 5 столов. Новая форма — третья: «столов». Её называют родительный падеж множественного числа.","Son bilan ot uch xil shaklda boʻladi. 1 dan keyin — oddiy shakl: 1 стол. 2, 3, 4 dan keyin — birlikdagi qaratqich kelishigi: 3 стола. 5 va undan katta sondan keyin — koʻplikdagi qaratqich kelishigi: 5 столов. Shu darsda uchinchi shaklni oʻrganamiz: «столов, дней, книг».","A noun has three forms after a number. After 1 — the basic form: 1 стол. After 2, 3, 4 — the genitive singular: 3 стола. After 5 and more — the genitive plural: 5 столов. In this lesson we learn the third form: «столов, дней, книг».")}
<div class="note"><b>${BT("Правило","Qoida","The rule")}.</b> ${NT(FORMULA_RU,FORMULA_UZ,FORMULA_EN)}</div>
${ru?"":P("","Son 1 → oddiy shakl; 2, 3, 4 → birlikdagi qaratqich; 5 va undan katta → koʻplikdagi qaratqich.","Number 1 → the basic form; 2, 3, 4 → the genitive singular; 5 and more → the genitive plural.")}
${TBL([["Число","Son","Number"],["Слово","Soʻz","Word"],["Пример","Misol","Example"]],[["1","стол","1 стол"],["2, 3, 4","стола","3 стола"],["5, 6 … 20, 30","столов","5 столов"]])}
${compare}
${HD("h3","","2. Три списка слов","2. Uchta soʻzlar roʻyxati","2. Three lists of words")}
${P("Формы после 5 запоминаем списками: три списка — три окончания. В этом уроке — только слова из списков.","5 dan keyingi shakllarni roʻyxatlar boʻyicha eslab qolamiz: uchta roʻyxat — uchta qoʻshimcha: «-ов», «-ей» va «nol» (qoʻshimcha yoʻq). Bu darsda — faqat roʻyxatdagi soʻzlar.","We learn the forms after 5 as lists: three lists — three endings: «-ов», «-ей» and «zero» (no ending). In this lesson — only the words from the lists.")}
${H3("Список 1. -ов: стол — столов","1-roʻyxat. «-ов»: стол — столов","List 1. «-ов»: стол — столов")}
${TBL([["1","1","1"],["2, 3, 4","2, 3, 4","2, 3, 4"],["5 …","5 …","5 …"]],[["1 стол","3 стола","5 столов"],["1 урок","3 урока","5 уроков"],["1 студент","3 студента","5 студентов"],["1 магазин","3 магазина","5 магазинов"],["1 билет","3 билета","5 билетов"]])}
${H3("Список 2. -ей: день — дней","2-roʻyxat. «-ей»: день — дней","List 2. «-ей»: день — дней")}
${TBL([["1","1","1"],["2, 3, 4","2, 3, 4","2, 3, 4"],["5 …","5 …","5 …"]],[["1 день","3 дня","5 дней"],["1 врач","3 врача","5 врачей"],["1 словарь","3 словаря","5 словарей"],["1 тетрадь","3 тетради","5 тетрадей"],["1 рубль","3 рубля","5 рублей"]])}
${H3("Список 3. Ноль: книга — книг","3-roʻyxat. «Nol»: книга — книг","List 3. «Zero»: книга — книг")}
${TBL([["1","1","1"],["2, 3, 4","2, 3, 4","2, 3, 4"],["5 …","5 …","5 …"]],[["1 книга","3 книги","5 книг"],["1 школа","3 школы","5 школ"],["1 комната","3 комнаты","5 комнат"],["1 окно","3 окна","5 окон"],["1 слово","3 слова","5 слов"],["1 место","3 места","5 мест"]])}
${P("Ноль — значит, окончания нет: «а», «о» исчезают, остаётся основа: книга → книг. Две формы запомните: день → дней («е» исчезает), окно → окон («о» появляется).","«Nol» — qoʻshimcha yoʻq degani: «а», «о» tushib qoladi, asos qoladi: книга → книг. Ikkita shaklni yodlang: день → дней («е» tushadi), окно → окон («о» paydo boʻladi).","«Zero» means there is no ending: «а», «о» go away and the stem stays: книга → книг. Remember two forms: день → дней («е» drops out), окно → окон («о» appears).")}
${HD("h3","","3. Сколько? Много, мало, нет, несколько","3. Nechta? Много, мало, нет, несколько","3. How many? Много, мало, нет, несколько")}
${P("После слов «сколько, много, мало, нет, несколько» — та же форма, что после 5: «Сколько у тебя книг?» «У меня много книг.» «В кафе мало мест.» «У меня нет словарей.» «У Алишера несколько билетов.»","«Сколько, много, мало, нет, несколько» (несколько — bir necha) soʻzlaridan keyin ham 5 dan keyingi shakl turadi: «Сколько у тебя книг?» «У меня много книг.» «В кафе мало мест.» «У меня нет словарей.» «У Алишера несколько билетов.»","After «сколько, много, мало, нет, несколько» (несколько — several) — the same form as after 5: «Сколько у тебя книг?» «У меня много книг.» «В кафе мало мест.» «У меня нет словарей.» «У Алишера несколько билетов.»")}
${TBL([["Вопрос","Savol","Question"],["Ответ","Javob","Answer"]],[["— Сколько у тебя книг?","— У меня 30 книг."],["— Сколько в кафе столов?","— В кафе 8 столов."],["— Сколько вам нужно тетрадей?","— Мне нужно 5 тетрадей."],["— Сколько у тебя уроков завтра?","— У меня нет уроков."]])}
${HD("h3","","Пишем правильно","Toʻgʻri yozamiz","Writing correctly")}
<ul>
<li>${NT("Слово «тетрадь»: мягкий знак в конце пропадает — тетрадей. Слова «врач», «словарь»: врачей, словарей — «ей» пишется так.","«тетрадь» soʻzida oxirgi yumshoq belgi tushadi — тетрадей. «врач», «словарь» soʻzlari: врачей, словарей — «ей» shunday yoziladi.","In «тетрадь» the soft sign at the end goes away — тетрадей. The words «врач», «словарь»: врачей, словарей — «ей» is written like this.")}</li>
</ul>
${HD("h2","part","Часть 3. Образцы","3-qism. Namunalar","Part 3. Models")}
${MODELS.map(m=>`<div class="card"><p class="ru">${fmt(m.ru)}</p>${trF(m.uz,m.en)}</div>`).join("")}
${HD("h2","part","Часть 4. Проверьте себя","4-qism. Oʻzingizni tekshiring","Part 4. Check yourself")}
<ul>
<li>${NT("Я знаю три списка: -ов (столов), -ей (дней), ноль (книг).","Men uchta roʻyxatni bilaman: -ов (столов), -ей (дней), nol (книг).","I know the three lists: -ов (столов), -ей (дней), zero (книг).")}</li>
<li>${NT("Я выбираю форму: 1 стол · 3 стола · 5 столов.","Men shaklni tanlayman: 1 стол · 3 стола · 5 столов.","I choose the form: 1 стол · 3 стола · 5 столов.")}</li>
<li>${NT("Я спрашиваю: «Сколько у тебя книг?» и отвечаю: «У меня 30 книг.»","Men «Сколько у тебя книг?» deb soʻrayman va «У меня 30 книг.» deb javob beraman.","I ask «Сколько у тебя книг?» and answer «У меня 30 книг.»")}</li>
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
