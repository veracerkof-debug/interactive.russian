/* Теория урока A1-10.3 «С кем? С другом, с молоком» (модуль A1-10 «Мне и с кем»): функция (E) => HTML; вызывается при каждой отрисовке вкладки «Теория». Ступень Л2: теория — на родном языке (uz / en) с русскими примерами; русские инструкции — со словарём-переводом. */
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

const goalRu=`Сказать, с кем и с чем вы что-то делаете («Я иду с другом», «Кофе с молоком»). Знать формулу творительного падежа после «с». Спросить и сказать, кем человек работает («Я работаю учителем»).`;
const goalUz=`Kim bilan va nima bilan nimadir qilishingizni aytish («Я иду с другом», «Кофе с молоком»). «с» dan keyingi shakl formulasini bilish (творительный падеж). Kim boʻlib ishlashingizni soʻrash va aytish («Я работаю учителем»).`;
const goalEn=`To say with whom and with what you do something («Я иду с другом», «Кофе с молоком»). To know the formula of the instrumental case after «с». To ask and say what someone does for a living («Я работаю учителем»).`;
const compUz=[`Oʻzbek tilida «bilan» soʻzdan keyin turadi: «doʻst bilan», «sut bilan». Ruscha «с» soʻzdan oldin turadi, soʻzning oxiri esa oʻzgaradi: «с другом», «с молоком». Faqat «с» yetmaydi: «с друг» — xato.`,`Oʻzbekcha «limonli choy», «sutli kofe» — ruscha «чай с лимоном», «кофе с молоком». Ruschada «-li» yoʻq: «с» + oxiri oʻzgargan soʻz.`,`«Men oʻqituvchi boʻlib ishlayman» — ruschada «Я работаю учителем»: «boʻlib» soʻzi yoʻq, soʻz oxiri oʻzgaradi (-ом/-ем). Xato: «Я работаю учитель».`];
const compEn=[`In English «with a friend», «with milk»: the noun stays the same. In Russian the noun changes after «с»: «с другом», «с молоком». «С» alone is not enough: «с друг» is a mistake.`,`English «I work as a teacher» is, in Russian, «Я работаю учителем»: there is no word for «as», and the noun changes (-ом/-ем). Mistakes: «Я работаю учитель», «Я работаю как учитель».`];
const compare=ru?"":NOTE(BT("Если сравнить с вашим языком","Ona tilingiz bilan solishtirsak","Compared with your language"),`<ul style="margin:6px 0 0 18px;padding:0">${(S.lang==="uz"?compUz:compEn).map(t=>`<li>${fmt(t)}</li>`).join("")}</ul>`);
// русские слова инструкций с переводом: [ru, uz, en]
const CMD=[["Читайте","Oʻqing","Read"],["Выберите","Tanlang","Choose"],["Вставьте","Qoʻying","Insert"],["Напишите","Yozing","Write"],["Соедините","Bogʻlang","Match"],["Найдите","Toping","Find"],["Закончите","Tugating","Finish"],["Исправьте","Tuzating","Correct"],["Составьте","Tuzing","Make (a sentence, a dialogue)"],["Ответьте","Javob bering","Answer"],["Расскажите","Gapirib bering","Tell"],["Повторите вслух","Ovoz chiqarib takrorlang","Repeat aloud"],["Поменяйтесь ролями","Rollarni almashtiring","Swap roles"],["правильный","toʻgʻri","correct"],["ошибка","xato","a mistake"],["окончание","oxiri, qoʻshimcha","an ending"],["форма","shakl","a form"],["предложение","gap","a sentence"],["реплика","replika","a line (of a dialogue)"],["по порядку","tartib bilan","in order"],["в паре","juftlikda","in pairs"],["устно","ogʻzaki","aloud (spoken)"],["рамка","ramka","a box (with words)"],["каждое слово — один раз","har bir soʻz — bir marta","each word once"]];
const cmdT=`<div class="wg">${CMD.map(c=>`<div><b>${fmt(c[0])}</b>${ru?"":`<i>${esc(nat(c[1],c[2],""))}</i>`}</div>`).join("")}</div>`;
const FORMULA_RU="После «с» (вместе) — творительный падеж: -ом/-ем (друг → с другом, молоко → с молоком) · -ой/-ей (мама → с мамой, Нодира → с Нодирой)";
const FORMULA_UZ="Qoida. «с» (birga) dan keyin — творительный падеж: -ом/-ем (друг → с другом, молоко → с молоком) · -ой/-ей (мама → с мамой, Нодира → с Нодирой)";
const FORMULA_EN="The rule. After «с» (together) — the instrumental case (творительный падеж): -ом/-ем (друг → с другом, молоко → с молоком) · -ой/-ей (мама → с мамой, Нодира → с Нодирой)";
return `<h1>${esc(nat(L.title.uz,L.title.en,L.title.ru))}</h1>
<div class="goal"><b>${BT("Цель урока","Darsning maqsadi","Aim of the lesson")}.</b> ${NT(goalRu,goalUz,goalEn)} ${NT(`Слова урока: вкладка «${tabN("voc")}».`,`Dars soʻzlari: «${tabN("voc")}» boʻlimi.`,`The words of the lesson: the «${tabN("voc")}» tab.`)}</div>
${HD("h2","part","Часть 1. Читаем","1-qism. Oʻqiymiz","Part 1. Reading")}${HD("h3","","Диалоги","Dialoglar","Dialogues")}${dlg}
${NOTE(BT("Чай","Choy","Tea"),NT("В Узбекистане гостю предлагают чай и наливают его понемногу, чтобы часто доливать: это знак уважения. Говорят: «Marhamat!» — «Пожалуйста!», в ответ: «Rahmat!» — «Спасибо!».","Oʻzbekistonda mehmonga choy taklif qilishadi va uni oz-ozdan quyishadi, tez-tez toʻldirib turish uchun: bu hurmat belgisi. «Marhamat!» — ruscha «Пожалуйста!», javobi: «Rahmat!» — ruscha «Спасибо!».","In Uzbekistan a guest is offered tea, and it is poured a little at a time so that it can be refilled often: it is a sign of respect. People say «Marhamat!» — «Пожалуйста!», and answer «Rahmat!» — «Спасибо!»."))}
${HD("h3","","Слова урока","Dars soʻzlari","Words of the lesson")}
${P("Здесь новых слов мало: это формы уже знакомых слов (друг → с другом). По-настоящему новые — «кем?», «лимон» и фраза «С днём рождения!».","Bu yerda yangi soʻzlar kam: bular tanish soʻzlarning shakllari (друг → с другом). Haqiqatan yangi — «кем?», «лимон» va «С днём рождения!» iborasi.","There are few new words here: these are forms of words you know (друг → с другом). Really new are «кем?», «лимон» and the phrase «С днём рождения!».")}
${grid}
${HD("h3","","Как читать","Qanday oʻqiladi","How to read")}
<ul>
<li>${NT("Ударение не меняется: друг → с дру́гом, ма́ма → с ма́мой, Ноди́ра → с Ноди́рой, са́хар → с са́харом. Но если ударение было на конце, оно остаётся на конце: молоко́ → с молоко́м, сестра́ → с сестро́й, врач → врачо́м, продаве́ц → продавцо́м.","Urgʻu oʻzgarmaydi: друг → с дру́гом, ма́ма → с ма́мой, Ноди́ра → с Ноди́рой, са́хар → с са́харом. Lekin urgʻu soʻz oxirida boʻlsa, oxirida qoladi: молоко́ → с молоко́м, сестра́ → с сестро́й, врач → врачо́м, продаве́ц → продавцо́м.","The stress does not move: друг → с дру́гом, ма́ма → с ма́мой, Ноди́ра → с Ноди́рой, са́хар → с са́харом. But if the stress was on the end, it stays on the end: молоко́ → с молоко́м, сестра́ → с сестро́й, врач → врачо́м, продаве́ц → продавцо́м.")}</li>
<li>${NT("«С» — отдельное слово, но читается вместе со следующим: «сдру́гом», «смолоко́м». «Кем» — один слог, знака ударения нет.","«С» — alohida soʻz, lekin keyingi soʻz bilan birga oʻqiladi: «сдру́гом», «смолоко́м». «Кем» — bir boʻgʻin, urgʻu belgisi yoʻq.","«С» is a separate word, but it is read together with the next one: «сдру́гом», «смолоко́м». «Кем» has one syllable, no stress mark.")}</li>
</ul>
${HD("h3","","Команды по-русски","Ruscha buyruqlar","Commands in Russian")}
${P("В заданиях русская инструкция стоит первой, а перевод — ниже. Вот слова из инструкций этого урока.","Topshiriqlarda ruscha koʻrsatma birinchi, tarjimasi esa pastda turadi. Mana shu darsdagi koʻrsatmalarning soʻzlari.","In the tasks the Russian instruction comes first and the translation is below it. Here are the words of this lesson's instructions.")}
${cmdT}
${HD("h3","","Текст","Matn","Text")}${textB}
${HD("h2","part","Часть 2. Правила","2-qism. Qoidalar","Part 2. The rules")}
${HD("h3","","1. С кем? С чем?","1. С кем? С чем?","1. С кем? С чем?")}
${P("«С» значит «вместе»: с другом, с мамой; и «с чем-то»: чай с лимоном. После «с» слово меняет конец. Вот одна формула — она нужна во всех словах.","«С» — «birga», «bilan» degani: с другом, с мамой; shuningdek «nimadir bilan»: чай с лимоном. «С» dan keyin soʻzning oxiri oʻzgaradi. Mana bitta formula — u hamma soʻzlarda kerak.","«С» means «together»: с другом, с мамой; and «with something»: чай с лимоном. After «с» the end of the word changes. Here is one formula — it works for all words.")}
<div class="note"><b>${BT("Правило","Qoida","The rule")}.</b> ${NT(FORMULA_RU,FORMULA_UZ,FORMULA_EN)}</div>
${P("Как получить форму:","Shaklni qanday hosil qilish:","How to make the form:")}
${TBL([["Слово","Soʻz","Word"],["С + слово","С + soʻz","С + word"],["Что делаем","Nima qilamiz","What we do"]],[["друг","с дру'гом",["+ ом","+ ом","+ ом"]],["Ахмад","с Ахма'дом",["+ ом","+ ом","+ ом"]],["учитель","с учи'телем",["-ь → -ем","-ь → -ем","-ь → -ем"]],["чай","с ча'ем",["-й → -ем","-й → -ем","-й → -ем"]],["молоко","с молоко'м",["-о → -ом","-о → -ом","-о → -ом"]],["мама","с ма'мой",["-а → -ой","-а → -ой","-а → -ой"]],["Нодира","с Ноди'рой",["-а → -ой","-а → -ой","-а → -ой"]],["Мария","с Мари'ей",["-я → -ей","-я → -ей","-я → -ей"]]])}
${NOTE(BT("Почему так","Nima uchun shunday","Why")+"?",MT("В русском слово показывает своё место в предложении концом. «Друг» — это он сам, «с другом» — он рядом, вместе. Нужно выучить окончание, а не слово «с». Слова на -а/-я ведут себя одинаково: мама, папа, дедушка, Нодира → -ой; Мария → -ей. Имя «Кейт» не меняется: с Кейт. Если два сло'ва — меняются оба: с братом Алишером.","Rus tilida soʻz oʻz oʻrnini oxiri bilan koʻrsatadi. «Друг» — oʻzi, «с другом» — mening yonimda. «с» ni emas, oxirini yodlash kerak. -а/-я bilan tugaydigan soʻzlar bir xil: мама, папа, дедушка, Нодира → -ой; Мария → -ей. «Кейт» ismi oʻzgarmaydi: с Кейт. Ikkita soʻz boʻlsa — ikkalasi ham oʻzgaradi: с братом Алишером.","In Russian a word shows its place in the sentence with its ending. «Друг» is the person himself, «с другом» — he is with me. You learn the ending, not the word «с». Words in -а/-я behave the same: мама, папа, дедушка, Нодира → -ой; Мария → -ей. The name «Кейт» does not change: с Кейт. If there are two words, both change: с братом Алишером."))}
${P("Слова «со мной, с тобой, с ним» — особые формы. Пока их не учим.","«Со мной, с тобой, с ним» — alohida shakllar. Hozircha ularni oʻrganmaymiz.","The words «со мной, с тобой, с ним» are special forms. We do not learn them yet.")}
${HD("h3","","2. Вопросы «С кем?» и «С чем?»","2. «С кем?» va «С чем?» savollari","2. The questions «С кем?» and «С чем?»")}
${TBL([["Вопрос","Savol","Question"],["Пример","Misol","Example"],["О ком или о чём","Kim yoki nima haqida","About whom or what"]],[["С кем?","— С кем ты идёшь? — С другом.",["человек","odam","a person"]],["С чем?","— Чай с чем? — С лимоном.",["вещь","narsa","a thing"]]])}
${P("Кофе, кино, метро не меняются: кофе с молоком. Меняется слово после «с».","«Кофе, кино, метро» oʻzgarmaydi: кофе с молоком. «с» dan keyingi soʻz oʻzgaradi.","«Кофе, кино, метро» do not change: кофе с молоком. The word after «с» changes.")}
${HD("h3","","3. Кем работает?","3. Кем работает?","3. Кем работает?")}
${P("Чтобы сказать, кто вы по работе, берём «работаю» + слово в форме «кем?». Нужны только четыре сло'ва — выучите их целиком.","Kasbingizni aytish uchun «работаю» + «кем?» shaklidagi soʻz olinadi. Faqat toʻrtta soʻz kerak — ularni butunlay yodlang.","To say what you do, use «работаю» + the word in the «кем?» form. You need only four words — learn them whole.")}
${TBL([["Кто?","Kim?","Who?"],["Работаю (-ает) кем?","Kim boʻlib ishlayman (-aydi)?","Works as what?"]],[["учитель","Я работаю учи'телем."],["врач","Он работает врачо'м."],["продавец","Она работает продавцо'м."],["официант","Он работает официа'нтом."]])}
${NOTE(BT("Важно","Muhim","Important"),MT("Слово «учитель» говорят и о женщине: Кейт работает учителем. «Продавец» → «продавцом»: е уходит, это слово надо выучить. Не говорим: «Я работаю учитель».","«Учитель» soʻzi ayol haqida ham aytiladi: Кейт работает учителем. «Продавец» → «продавцом»: е tushib qoladi, bu soʻzni yodlash kerak. «Я работаю учитель» deb aytilmaydi.","The word «учитель» is used for a woman too: Кейт работает учителем. «Продавец» → «продавцом»: the е drops out, learn this word. We do not say «Я работаю учитель»."))}
${HD("h3","","4. С и без","4. «С» va «без»","4. С and без")}
${TBL([["С (вместе)","С (birga)","С (with)"],["Без (нет)","Без (yoʻq)","Без (without)"]],[["чай с сахаром","чай без сахара"],["кофе с молоком","кофе без молока"]])}
${P("«С» — творительный: с сахаром. «Без» — родительный (как после «нет»): без сахара.","«С» — творительный: с сахаром. «Без» — родительный («нет» dan keyingidek): без сахара.","«С» goes with the instrumental: с сахаром. «Без» goes with the genitive (as after «нет»): без сахара.")}
${compare}
${HD("h3","","Пишем правильно","Toʻgʻri yozamiz","Writing correctly")}
<ul>
<li>${NT("«С» пишется отдельно: с другом, с молоком. Имена — с большой буквы: Нодира, Ахмад.","«С» alohida yoziladi: с другом, с молоком. Ismlar bosh harf bilan yoziladi: Нодира, Ахмад.","«С» is written separately: с другом, с молоком. Names have a capital letter: Нодира, Ахмад.")}</li>
<li>${NT("Поздравление: «С днём рождения!» — это готовая фраза: так говорят.","Tabrik: «С днём рождения!» — tayyor ibora: «так говорят».","A greeting: «С днём рождения!» is a ready phrase: «так говорят».")}</li>
</ul>
${HD("h2","part","Часть 3. Образцы","3-qism. Namunalar","Part 3. Models")}
${MODELS.map(m=>`<div class="card"><p class="ru">${fmt(m.ru)}</p>${trF(m.uz,m.en)}</div>`).join("")}
${HD("h2","part","Часть 4. Проверьте себя","4-qism. Oʻzingizni tekshiring","Part 4. Check yourself")}
<ul>
<li>${NT("Я знаю формулу: после «с» — -ом/-ем и -ой/-ей.","Men formulani bilaman: «с» dan keyin — -ом/-ем va -ой/-ей.","I know the formula: after «с» — -ом/-ем and -ой/-ей.")}</li>
<li>${NT("Я говорю: «Я иду с другом», «Чай с лимоном» и спрашиваю: «С кем?», «С чем?»","Men «Я иду с другом», «Чай с лимоном» deyman va «С кем?», «С чем?» deb soʻrayman.","I say «Я иду с другом», «Чай с лимоном» and ask «С кем?», «С чем?»")}</li>
<li>${NT("Я говорю: «Я работаю учителем» и спрашиваю: «Кем ты работаешь?»","Men «Я работаю учителем» deyman va «Кем ты работаешь?» deb soʻrayman.","I say «Я работаю учителем» and ask «Кем ты работаешь?»")}</li>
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
