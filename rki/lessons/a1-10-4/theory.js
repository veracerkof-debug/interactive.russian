/* Теория урока A1-10.4 (итог модуля A1-10 «Мне и с кем»): функция (E) => HTML; вызывается при каждой отрисовке вкладки «Теория». Ступень Л2: теория — на родном языке (uz / en) с русскими примерами; русские инструкции — со словарём-переводом. */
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
const nR=ALL.filter(e=>e.req).length,mR=ALL.filter(e=>e.req).reduce((a,e)=>a+(e.min||0),0);
const reqNums=ALL.filter(e=>e.req).map(e=>e.n).join(", ");
const grid=`<div class="wg">${WORDS.map(w=>`<div><b>${fmt(w[0])}</b>${ru?"":`<i>${esc(tl(w))}</i>`}</div>`).join("")}</div>`;
const dlg=DLG.map((d,i)=>`<h3>${fmt(nat(DLGT[i][0],DLGT[i][1],d.t))}</h3><div class="card dlg">${d.l.map(r=>`<p><span class="who">${fmt(r[0])}</span><span><span class="ru">${fmt(r[1])}</span>${trF(r[2],r[3])}</span></p>`).join("")}</div>`).join("");
const textB=`<div class="card"><h3 style="margin-top:0">${fmt(nat(L.textT[0],L.textT[1],TEXT.t))}</h3>${TEXT.s.map((s,i)=>`<p><span class="ru">${fmt(s)}</span>${trF(TEXT.u[i],TEXT.e[i])}</p>`).join("")}</div>`;

// единая формула творительного (для всех уроков модуля A1-10)
const FRM_RU=`После «с» (вместе) — творительный падеж: -ом/-ем (друг → с другом, молоко → с молоком) · -ой/-ей (мама → с мамой, Нодира → с Нодирой)`;
const FRM_UZ=`Qoida. «с» (birga) dan keyin — творительный падеж: -ом/-ем (друг → с другом, молоко → с молоком) · -ой/-ей (мама → с мамой, Нодира → с Нодирой)`;
const FRM_EN=`The rule. After «с» (together) — the instrumental case (творительный падеж): -ом/-ем (друг → с другом, молоко → с молоком) · -ой/-ей (мама → с мамой, Нодира → с Нодирой)`;
// единая формула дательных форм местоимений (для всех уроков модуля A1-10)
const DAT_RU=`я → мне · ты → тебе · он → ему · она → ей · мы → нам · вы → вам · они → им`;
const CMD=[["Читайте","Oʻqing","Read"],["Выберите","Tanlang","Choose"],["Вставьте","Qoʻying","Insert"],["Напишите","Yozing","Write"],["Соедините","Bogʻlang","Match"],["Найдите","Toping","Find"],["Исправьте","Tuzating","Correct"],["Закончите","Tugating","Finish"],["Составьте","Tuzing","Make (a sentence)"],["Сравните","Solishtiring","Compare"],["Замените","Almashtiring","Replace"],["Ответьте","Javob bering","Answer"],["Спросите","Soʻrang","Ask"],["Расскажите","Gapirib bering","Tell"],["Смотрите","Qarang","Look"],["Повторите вслух","Ovoz chiqarib takrorlang","Repeat aloud"],["Поменяйтесь ролями","Rollarni almashtiring","Swap roles"],["в паре","juftlikda","in pairs"],["устно","ogʻzaki","aloud"],["ошибка","xato","mistake"],["форма","shakl","form"],["карточка","kartochka","card"],["вопрос","savol","question"],["ответ","javob","answer"]];
const cmdT=`<div class="wg">${CMD.map(c=>`<div><b>${fmt(c[0])}</b>${ru?"":`<i>${esc(nat(c[1],c[2],""))}</i>`}</div>`).join("")}</div>`;
const goalRu="Сказать, с кем вы гуляете, встречаетесь, разговариваете («Я гуляю с другом»), и о чём вы говорите («Мы говорим о музыке»). Повторить весь модуль: «мне нравится», «мне 12 лет», «я работаю учителем».";
const goalUz="Kim bilan sayr qilishingiz, uchrashishingiz, gaplashishingizni aytish («Я гуляю с другом») va nima haqida gaplashishingizni aytish («Мы говорим о музыке»). Butun modulni takrorlash: «мне нравится», «мне 12 лет», «я работаю учителем».";
const goalEn="To say with whom you walk, meet and talk («Я гуляю с другом») and what you talk about («Мы говорим о музыке»). To review the whole module: «мне нравится», «мне 12 лет», «я работаю учителем».";
const compUz=["«Bilan» va «haqida» soʻzdan keyin turadi: «doʻst bilan», «musiqa haqida». Ruscha «с», «о» oldin turadi, soʻz esa oʻzgaradi: «с другом», «о музыке».","«Menga choy yoqadi» va «Мне нравится чай» — tuzilishi bir xil: «menga» = «мне». Inglizchada «I like tea» boshqacha."];
const compEn=["In Uzbek «bilan» and «haqida» come after the word: «doʻst bilan», «musiqa haqida». Russian «с», «о» come before it, and the word changes: «с другом», «о музыке».","In English «I like tea» has no «to me» form; Russian says «Мне нравится чай» (literally: «to me it is pleasing»), like Uzbek «Menga choy yoqadi»."];
const compare=ru?"":NOTE(BT("Если сравнить с вашим языком","Ona tilingiz bilan solishtirsak","Compared with your language"),`<ul style="margin:6px 0 0 18px;padding:0">${(S.lang==="uz"?compUz:compEn).map(t=>`<li>${fmt(t)}</li>`).join("")}</ul>`);
const datNote=`<div class="note"><b>${BT("Пра́вило","Qoida","The rule")}.</b> ${NT(DAT_RU,"«кому?» (kimga?): "+DAT_RU,"«кому?» (to whom?): "+DAT_RU)}</div>`;
return `<h1>${esc(nat(L.title.uz,L.title.en,L.title.ru))}</h1>
<div class="goal"><b>${BT("Цель урока","Darsning maqsadi","Aim of the lesson")}.</b> ${NT(goalRu,goalUz,goalEn)}</div>
${HD("h2","part","Часть 1. Читаем","1-qism. Oʻqiymiz","Part 1. Reading")}${HD("h3","","Диалоги","Dialoglar","Dialogues")}${dlg}
${HD("h3","","Слова урока","Dars soʻzlari","Words of the lesson")}
${P("Новые слова — только разговаривать, встречаться, об, именинник, торт. У остальных пометка «повторите»: вы уже знаете их.","Yangi soʻzlar — faqat разговаривать, встречаться, об, именинник, торт. Qolganlarida «takrorlash» belgisi bor: ularni siz bilasiz.","New words — only разговаривать, встречаться, об, именинник, торт. The others are marked «review»: you already know them.")}
${grid}
${HD("h3","","Как читать","Qanday oʻqiladi","How to read")}
<ul>
<li>${NT("Ударение на окончании: с сестрой, с молоком. В остальных словах — как в слове без «с»: с другом, с мамой, с Нодирой, о музыке.","Urgʻu oxirida: с сестрой, с молоком. Boshqa soʻzlarda — «с»siz soʻzdagidek: с другом, с мамой, с Нодирой, о музыке.","Stress on the ending: с сестрой, с молоком. In other words — as in the word without «с»: с другом, с мамой, с Нодирой, о музыке.")}</li>
<li>${NT("«С днём рождения!» — готовая фраза: так говорят, когда у человека день рождения.","«С днём рождения!» — tayyor ibora: tugʻilgan kun egasiga shunday deyiladi.","«С днём рождения!» is a ready phrase: it is what you say to someone on their birthday.")}</li>
</ul>
${HD("h3","","Команды по-русски","Ruscha buyruqlar","Commands in Russian")}
${P("В заданиях русская инструкция стоит первой, а перевод — ниже. Вот слова из инструкций этого урока.","Topshiriqlarda ruscha koʻrsatma birinchi, tarjimasi esa pastda turadi. Mana shu darsdagi koʻrsatmalarning soʻzlari.","In the tasks the Russian instruction comes first and the translation is below it. Here are the words of this lesson's instructions.")}
${cmdT}
${HD("h3","","Текст","Matn","Text")}${textB}
${HD("h2","part","Часть 2. Правила","2-qism. Qoidalar","Part 2. The rules")}
${HD("h3","","1. С кем? Гулять, говорить, встречаться с …","1. С кем? Гулять, говорить, встречаться с …","1. С кем? Гулять, говорить, встречаться с …")}
${P("«С кем?» — с человеком вместе. «С чем?» — с вещью вместе (кофе с молоком). Слово после «с» меняется.","«С кем?» — kim bilan birga. «С чем?» — nima bilan (кофе с молоком). «С» dan keyin soʻz oʻzgaradi.","«С кем?» — together with a person. «С чем?» — together with a thing (кофе с молоком). The word after «с» changes.")}
<div class="note"><b>${BT("Пра́вило","Qoida","The rule")}.</b> ${NT(FRM_RU,FRM_UZ.replace(/^Qoida\. /,""),FRM_EN.replace(/^The rule\. /,""))}</div>
${TBL([["Слово","Soʻz","Word"],["С кем? С чем?","С кем? С чем?","С кем? С чем?"]],[["друг · брат · учитель","с другом · с братом · с учителем"],["мама · сестра · подруга · папа","с мамой · с сестрой · с подругой · с папой"],["Нодира · Мария · Алишер · Ахмад · Анна","с Нодирой · с Марией · с Алишером · с Ахмадом · с Анной"],["молоко","чай с молоком"]])}
${NOTE(BT("Имена","Ismlar","Names"),MT("«Кейт» не меняется: с Кейт. Множественное число и «со мной», «с тобой» мы сейчас не учим.","«Кейт» oʻzgarmaydi: с Кейт. Koʻplik va «со мной», «с тобой» ni hozir oʻrganmaymiz.","«Кейт» does not change: с Кейт. We do not study the plural or «со мной», «с тобой» now."))}
${NOTE(BT("Какое окончание","Qaysi qoʻshimcha","Which ending")+"?",MT("Смотрим на последнюю букву слова. Слово на ж, ч, ш, щ, ц, й, ь, я — окончание -ем/-ей: учитель → с учителем, Мария → с Марией. Слово на другую букву — окончание -ом/-ой: друг → с другом, молоко → с молоком, мама → с мамой. Если ударение на окончании, то -ом/-ой: врач → врачо'м, сестра → сестро'й.","Soʻzning oxirgi harfiga qaraymiz. Soʻz ж, ч, ш, щ, ц, й, ь, я bilan tugasa — -ем/-ей: учитель → с учителем, Мария → с Марией. Boshqa harf bilan tugasa — -ом/-ой: друг → с другом, молоко → с молоком, мама → с мамой. Urgʻu oxirida boʻlsa — -ом/-ой: врач → врачо'м, сестра → сестро'й.","Look at the last letter of the word. If it is ж, ч, ш, щ, ц, й, ь or я — the ending is -ем/-ей: учитель → с учителем, Мария → с Марией. If it is another letter — the ending is -ом/-ой: друг → с другом, молоко → с молоком, мама → с мамой. If the stress is on the ending — -ом/-ой: врач → врачо'м, сестра → сестро'й."))}
${NOTE(BT("Важно","Muhim","Important"),MT("Русское «с» значит только «вместе» (с другом, чай с молоком). Узбекское «bilan» шире: «qalam bilan» — по-русски «ручкой», без «с».","«Bilan» koʻp maʼnoli: «doʻst bilan» (birga) va «qalam bilan» (vosita). Ruscha «с» — faqat «birga»: «Я пишу ручкой» — «с ручкой» emas.","Uzbek «bilan» has several meanings: «doʻst bilan» (together) and «qalam bilan» (using). Russian «с» is only «together with»: «Я пишу ручкой», not «с ручкой»."))}
${NOTE(BT("Сравните: с и без","Solishtiring: с va без","Compare: с and без"),MT("«С» — творительный: с сахаром. «Без» — родительный, как после «нет»: без сахара.","«С» — творительный: с сахаром. «Без» — родительный, «нет» dan keyingidek: без сахара.","«С» goes with the instrumental: с сахаром. «Без» goes with the genitive, as after «нет»: без сахара."))}
${HD("h3","","2. О чём? О ком? Говорить о …","2. О чём? О ком? Говорить о …","2. О чём? О ком? Говорить о …")}
${P("«О чём?» — о вещи, «о ком?» — о человеке. После «о» — та же форма, что после «в» и «на» (-е). Перед гласной — «об».","«О чём?» — narsa haqida, «о ком?» — odam haqida. «О» dan keyin — «в», «на» dan keyingi shakl (-е). Unli harfdan oldin — «об».","«О чём?» — about a thing, «о ком?» — about a person. After «о» — the same form as after «в» and «на» (-е). Before a vowel — «об».")}
${TBL([["Слово","Soʻz","Word"],["О чём? О ком?","О чём? О ком?","О чём? О ком?"]],[["музыка · футбол · работа · школа","о музыке · о футболе · о работе · о школе"],["дом · торт · праздник · семья","о доме · о торте · о празднике · о семье"],["университет · Алишер · Нодира","об университете · об Алишере · о Нодире"]])}
${HD("h3","","3. Мне, тебе, ему, ей … (повторение)","3. Мне, тебе, ему, ей … (takrorlash)","3. Мне, тебе, ему, ей … (review)")}
${P("«Мне нравится чай» — кому? мне. Эти формы нужно выучить как готовые.","«Мне нравится чай» — kimga? menga. Bu shakllarni tayyor holda yodlang.","«Мне нравится чай» — to whom? to me. Learn these forms as ready ones.")}
${datNote}
${TBL([["Модель","Model","Model"]],[["Мне нравится чай. Тебе нравится читать? Нам нравится кафе."],["Тебе нужно идти. Мне надо идти."],["Здесь можно фотографировать. Здесь нельзя спать."],["Мне 12 лет. Нодире 21 год. Ахмаду 22 года."],["Мне интересно. Мне хорошо. Мне холодно. Как тебе кафе?"]])}
${NOTE(BT("Готовые формы","Tayyor shakllar","Ready forms"),MT("Имена: Нодире, Алишеру, Анне, Ахмаду, Марии, маме, папе, другу — так говорят.","Ismlar: Нодире, Алишеру, Анне, Ахмаду, Марии, маме, папе, другу — shunday deyiladi.","Names: Нодире, Алишеру, Анне, Ахмаду, Марии, маме, папе, другу — that is how they are said."))}
${HD("h3","","4. Кем работает? (повторение)","4. Кем работает? (takrorlash)","4. Кем работает? (review)")}
${P("«Кем?» — работать кем. Нужны только четыре слова: учитель → учителем, врач → врачом, продавец → продавцом, официант → официантом. Я работаю учителем. Мама Анны работает врачом.","«Кем?» — kim boʻlib ishlamoq. Faqat toʻrtta soʻz kerak: учитель → учителем, врач → врачом, продавец → продавцом, официант → официантом. Я работаю учителем. Мама Анны работает врачом.","«Кем?» — to work as. You need only four words: учитель → учителем, врач → врачом, продавец → продавцом, официант → официантом. Я работаю учителем. Мама Анны работает врачом.")}
${compare}
${HD("h2","part","Часть 3. Итог модуля","3-qism. Modul yakuni","Part 3. Module review")}
${TBL([["Тема","Mavzu","Topic"],["Модель","Model","Model"]],[[["мне, тебе, ему …","мне, тебе, ему …","мне, тебе, ему …"],"Мне нравится чай. Здесь можно фотографировать. Тебе нужно идти."],[["мне 12 лет, мне холодно","мне 12 лет, мне холодно","мне 12 лет, мне холодно"],"Алишеру 12 лет. Мне интересно. Нам хорошо."],[["с кем? кем?","с кем? кем?","с кем? кем?"],"Я гуляю с другом. Кофе с молоком. Я работаю учителем."],[["о чём? о ком?","о чём? о ком?","о чём? о ком?"],"Мы говорим о музыке и о Нодире. Ахмад говорит об университете."]])}
${HD("h2","part","Часть 4. Расскажите","4-qism. Gapirib bering","Part 4. Tell")}
${HD("h3","","Образцы","Namunalar","Models")}
${MODELS.map(m=>`<div class="card"><p class="ru">${fmt(m.ru)}</p>${trF(m.uz,m.en)}</div>`).join("")}
${HD("h2","part","Часть 5. Проверьте себя","5-qism. Oʻzingizni tekshiring","Part 5. Check yourself")}
<ul>
<li>${NT("Я могу сказать: «Я гуляю с другом», «Мы говорим о музыке».","Men «Я гуляю с другом», «Мы говорим о музыке» deya olaman.","I can say «Я гуляю с другом», «Мы говорим о музыке».")}</li>
<li>${NT("Я знаю: мне, тебе, ему, ей, нам, вам, им.","Men bilaman: мне, тебе, ему, ей, нам, вам, им.","I know: мне, тебе, ему, ей, нам, вам, им.")}</li>
<li>${NT("Я могу сказать, кем я работаю, и рассказать о дне рождения.","Men kim boʻlib ishlayotganimni ayta olaman va tugʻilgan kun haqida gapirib bera olaman.","I can say what I do for a living and tell about a birthday.")}</li>
</ul>
${HD("h3","","Что делать дальше","Keyin nima qilish kerak","What to do next")}
<ol>
<li>${NT(`Слова: «${tabN("voc")}» → «Учить». «Тренажёр» → «Микс»: 20 заданий.`,`Soʻzlar: «${tabN("voc")}» → «Oʻrganish». «Trenajyor» → «Aralash»: 20 ta topshiriq.`,`Words: «${tabN("voc")}» → «Learn». «Trainer» → «Mix»: 20 tasks.`)}</li>
<li>${NT(`«Упражнения»: обязательные — ${nR} (около ${mR} минут): ${reqNums}. Ключи — под каждым. «Тест»: тест урока и «Формат ТРКИ» — без подсказок.`,`«Mashqlar»: majburiy — ${nR} ta (≈ ${mR} daqiqa): ${reqNums}. Kalitlar — har birining ostida. «Test»: dars testi va «TRKI formati» — maslahatsiz.`,`«Exercises»: required — ${nR} (about ${mR} minutes): ${reqNums}. The keys are under each one. «Test»: the lesson test and the «TRKI format», without hints.`)}</li></ol>
`;
};
