/* Теория урока A2-11.4 «Что и ли: Он сказал, что…» (модуль A2-11 «Потому что, чтобы, если»): функция (E) => HTML; вызывается при каждой отрисовке вкладки «Теория». Ступень Л2: теория — на родном языке (uz / en) с русскими примерами. */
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
// слова «повторите» остаются во вкладке «Словарь» (теория короче)
const grid=`<div class="wg">${WORDS.filter(w=>w[4]===0).map(w=>`<div><b>${fmt(w[0])}</b>${ru?"":`<i>${esc(tl(w))}</i>`}</div>`).join("")}</div>`;
const dlg=DLG.map((d,i)=>`<h3>${fmt(nat(DLGT[i][0],DLGT[i][1],d.t))}</h3><div class="card dlg">${d.l.map(r=>`<p><span class="who">${r[0]}</span><span><span class="ru">${fmt(r[1])}</span>${trF(r[2],r[3])}</span></p>`).join("")}</div>`).join("");
const textB=`<div class="card"><h3 style="margin-top:0">${fmt(nat(L.textT[0],L.textT[1],TEXT.t))}</h3>${TEXT.s.map((s,i)=>`<p><span class="ru">${fmt(s)}</span>${trF(TEXT.u[i],TEXT.e[i])}</p>`).join("")}</div>`;
const goalRu=`Повторить слова человека: «Он сказал, что будет дома». Сказать, что вы знаете, думаете, слышали: «Я знаю, что он дома». Задать вопрос не прямо: «Я не знаю, дома ли он». Выбрать «что» или «ли» по месту в предложении.`;
const goalUz=`Birovning gapini yetkazish: «Он сказал, что будет дома». Bilishingiz, oʻylashingiz, eshitganingizni aytish: «Я знаю, что он дома». Savolni bilvosita berish: «Я не знаю, дома ли он». «Что» yoki «ли» ni gapdagi oʻrniga qarab tanlash.`;
const goalEn=`To pass on someone's words: «Он сказал, что будет дома». To say what you know, think, heard: «Я знаю, что он дома». To ask a question indirectly: «Я не знаю, дома ли он». To choose «что» or «ли» by its place in the sentence.`;
const compUz=[`Oʻzbek tilida «-mi» soʻzning oxiriga qoʻshiladi: «uydami». Rus tilida «ли» alohida soʻz va soʻroq soʻzdan keyin turadi: «дома ли». «-mi» ni «ли» deb oʻqing, lekin ularni oʻrni boʻyicha almashtiring: «uydami» = «дома ли».`,`Oʻzbek tilida koʻpincha «deb» ishlatiladi: «u uyda boʻlaman, dedi». Rus tilida «что» kerak: «Он сказал, что будет дома». «Что» ni tushirib boʻlmaydi: oldidan vergul qoʻyiladi.`,`Zamon oʻzgarmaydi: «u uyda boʻladi, dedi» → «Он сказал, что будет дома» (kelasi zamon boʻlsa, kelasi zamon qoladi). Oʻtgan zamonda ham shunday: «Он сказал, что был дома».`];
const compEn=[`In English «whether» opens the clause: «I do not know whether he is at home». In Russian «ли» stands after the word you ask about: «дома ли он».`,`In English you can leave out «that»: «He said he is at home». In Russian you cannot leave out «что»: «Он сказал, что он дома». There is always a comma before «что».`,`In English the tense moves back: «He said he would be at home». In Russian the tense stays as in the direct speech: «Он сказал: «Я буду дома»» → «Он сказал, что будет дома». Do not change the tense.`];
const compare=ru?"":NOTE(BT("Если сравнить с вашим языком","Ona tilingiz bilan solishtirsak","Compared with your language"),`<ul style="margin:6px 0 0 18px;padding:0">${(S.lang==="uz"?compUz:compEn).map(t=>`<li>${fmt(t)}</li>`).join("")}</ul>`);
const FORMULA_RU="Почему́? — потому́ что. Заче́м? — что́бы. Когда́? Е́сли? — когда́, е́сли.";
const FORMULA_TR_UZ="Почему́? = nega? — потому́ что = chunki. Заче́м? = nima uchun? — что́бы = ... uchun. Когда́? Е́сли? = qachon? agar? — когда́, е́сли = qachon, agar.";
const FORMULA_TR_EN="Почему́? = why? — потому́ что = because. Заче́м? = what for? — что́бы = in order to. Когда́? Е́сли? = when? if? — когда́, е́сли = when, if.";

return `<h1>${esc(nat(L.title.uz,L.title.en,L.title.ru))}</h1>
<div class="goal"><b>${BT("Цель урока","Darsning maqsadi","Aim of the lesson")}.</b> ${NT(goalRu,goalUz,goalEn)} ${NT(`Слова урока: вкладка «${tabN("voc")}».`,`Dars soʻzlari: «${tabN("voc")}» boʻlimi.`,`The words of the lesson: the «${tabN("voc")}» tab.`)}</div>
${HD("h2","part","Часть 1. Читаем","1-qism. Oʻqiymiz","Part 1. Reading")}${HD("h3","","Диалоги","Dialoglar","Dialogues")}${dlg}
${NOTE(BT("На вокзале","Vokzalda","At the station"),NT("Кассира спрашивают на «вы»: «Вы знаете, когда поезд будет в Самарканде?».","Kassirdan «вы» bilan soʻraladi: «Вы знаете, когда поезд будет в Самарканде?».","You ask the cashier with «вы»: «Вы знаете, когда поезд будет в Самарканде?»."))}
${HD("h3","","Слова урока","Dars soʻzlari","Words of the lesson")}
${grid}
${HD("h3","","Как читать","Qanday oʻqiladi","How to read")}
<ul>
<li>${NT("Ударение: сказа́л, сказа́ла, сказа́ли; спроси́л, спроси́ла; отве́тил, отве́тила; узна́л, узнала́; слы́шал, слы́шала; обеща́л, обеща́ла; знал, зна́ла (зна́ла, а не знала́); наде́юсь; ка́жется; наве́рное; ра́дио.","Urgʻu: сказа́л, сказа́ла, сказа́ли; спроси́л, спроси́ла; отве́тил, отве́тила; узна́л, узнала́; слы́шал, слы́шала; обеща́л, обеща́ла; знал, зна́ла (зна́ла, знала́ emas); наде́юсь; ка́жется; наве́рное; ра́дио.","The stress: сказа́л, сказа́ла, сказа́ли; спроси́л, спроси́ла; отве́тил, отве́тила; узна́л, узнала́; слы́шал, слы́шала; обеща́л, обеща́ла; знал, зна́ла (зна́ла, not знала́); наде́юсь; ка́жется; наве́рное; ра́дио.")}</li>
</ul>
${HD("h3","","Текст","Matn","Text")}${textB}
${HD("h2","part","Часть 2. Правила","2-qism. Qoidalar","Part 2. The rules")}
${HD("h3","","1. Формула","1. Formula","1. The formula")}
<div class="note"><b>${BT("Правило","Qoida","The rule")}.</b> ${fmt(FORMULA_RU)}${ru?"":trF(FORMULA_TR_UZ,FORMULA_TR_EN)}</div>
${P("Это формула всего модуля: в предложении две части, между ними — запятая и слово. В этом уроке — ещё два слова: «что» (факт) и «ли» (вопрос). Они нужны, когда вы говорите о словах человека или спрашиваете не прямо.","Bu butun modulning formulasi: murakkab gapda ikki qism bor, ular orasida — vergul va bogʻlovchi soʻz. Bu darsda yana ikkita bogʻlovchi soʻz bor: «что» (fakt) va «ли» (savol). Ular birovning gapini yetkazganda yoki bilvosita soʻraganda kerak.","This is the formula of the whole module: a complex sentence has two parts, and between them there is a comma and a linking word. In this lesson there are two more linking words: «что» (a fact) and «ли» (a question). You need them when you pass on someone's words or ask indirectly.")}
${HD("h3","","2. «Что» — факт: Я знаю, что он дома","2. «Что» — fakt: Я знаю, что он дома","2. «Что» — a fact: Я знаю, что он дома")}
${P("Слова «что» мы знаем как вопрос: «Что это?». Здесь «что» не вопрос. Оно соединяет две части: что-то известно, сказано, слышно. Перед «что» всегда стоит запятая.","«Что» soʻzini biz savol sifatida bilamiz: «Что это?». Bu yerda «что» savol emas. U ikki qismni bogʻlaydi va «ekanini, deb» maʼnosini beradi: nimadir maʼlum, aytilgan, eshitilgan. «Что» dan oldin doim vergul qoʻyiladi.","We know «что» as a question: «Что это?». Here «что» is not a question. It joins two parts and means «that»: something is known, said, heard. There is always a comma before «что».")}
${TBL([["Глагол","Feʼl","Verb"],["Пример","Misol","Example"]],[
[["сказал, сказала","сказал, сказала","сказал, сказала"],"Алишер сказал, что он дома."],
[["знаю, знал, знала","знаю, знал, знала","знаю, знал, знала"],"Я знаю, что он дома. Я не знала, что экзамен завтра."],
[["думаю, думал, думала","думаю, думал, думала","думаю, думал, думала"],"Мама думает, что Алишер в школе."],
[["слышал, слышала","слышал, слышала","слышал, слышала"],"Ахмад слышал, что завтра будет дождь."],
[["узнал, узнала","узнал, узнала","узнал, узнала"],"Мария узнала, что завтра будет урок."],
[["обещал, обещала","обещал, обещала","обещал, обещала"],"Алишер обещал, что будет дома."],
[["я надеюсь; мне кажется","я надеюсь; мне кажется","я надеюсь; мне кажется"],"Я надеюсь, что дождя не будет. Мне кажется, что он в парке."]])}
${HD("h3","","3. Время глагола — как у человека","3. Feʼl zamoni — toʻgʻri nutqdagidek","3. The tense of the verb — as in the direct speech")}
${P("Мы повторяем слова человека: он сказал «я дома» — «что он дома»; он сказал «я буду дома» — «что будет дома»; он сказал «я был дома» — «что был дома». Время то же. Слово «я» меняется: на «он» или «она» (кто говорил).","Odam oʻzi nima degan boʻlsa, shuni yetkazamiz: «я дома» degan boʻlsa — «что он дома»; «я буду дома» degan boʻlsa — «что будет дома»; «я был дома» degan boʻlsa — «что был дома». Zamonni oʻzgartirmaymiz. «Я» soʻzi oʻzgaradi: «он» yoki «она» ga (kim gapirgan boʻlsa).","We pass on what the person said himself: if he said «I am at home» — «что он дома»; if «I will be at home» — «что будет дома»; if «I was at home» — «что был дома». We do not change the tense. The word «я» changes: to «он» or «она» (whoever spoke).")}
${TBL([["Что сказал человек","Toʻgʻri nutq","Direct speech"],["Что говорим мы","Bilvosita nutq","Indirect speech"]],[
["Нодира сказала: «Я дома».","Нодира сказала, что она дома."],
["Ахмад сказал: «Я буду в парке».","Ахмад сказал, что будет в парке."],
["Алишер сказал: «Я был в школе».","Алишер сказал, что был в школе."],
["Кейт сказала: «Я читаю книгу».","Кейт сказала, что она читает книгу."]])}
${P("Это готовые пары: берите их как образец. Время то же: «Я дома» — «что он дома»; «Я буду» — «что будет»; «Я был» — «что был».","Bular tayyor juftliklar: ularni namuna sifatida oling. Zamon oʻzgarmaydi: hozirgi zamon hozirgi zamon, kelasi zamon kelasi zamon, oʻtgan zamon oʻtgan zamon boʻlib qoladi.","These are ready pairs: take them as models. The tense does not change: present stays present, future stays future, past stays past.")}
${HD("h3","","4. «Ли» — вопрос: Я не знаю, дома ли он","4. «Ли» — savol: Я не знаю, дома ли он","4. «Ли» — a question: Я не знаю, дома ли он")}
${P("Если вопрос без слова «где, когда» («Папа дома?»), то после «спросил, не знаю, хочу узнать» стоит «ли». «Ли» стоит сразу после слова, о котором спрашивают: «дома ли», «есть ли», «будет ли», «пойдёт ли», «работает ли». Потом идут остальные слова.","«Папа дома?» kabi soʻroq soʻzsiz savol «спросил, не знаю, хочу узнать» bilan gapda «ли» orqali beriladi. «Ли» soʻralayotgan soʻzdan keyin darrov turadi: «дома ли», «есть ли», «будет ли», «пойдёт ли», «работает ли». Keyin qolgan soʻzlar keladi.","When the question has no question word («Папа дома?»), in a sentence with «спросил, не знаю, хочу узнать» you use «ли». «Ли» stands right after the word you ask about: «дома ли», «есть ли», «будет ли», «пойдёт ли», «работает ли». Then come the other words.")}
${TBL([["Что спросил человек","Toʻgʻri savol","Direct question"],["Что говорим мы","«ли» bilan","With «ли»"]],[
["Мама спросила: «Папа дома?»","Мама спросила, дома ли папа."],
["Кейт спросила: «Есть билеты?»","Кейт спросила, есть ли билеты."],
["Ахмад спросил: «Завтра будет урок?»","Ахмад спросил, будет ли завтра урок."],
["Нодира не знает: «Ахмад пойдёт в кино?»","Нодира не знает, пойдёт ли Ахмад в кино."]])}
${P("«Ли» не стоит в начале и не стоит в конце: «Я не знаю, дома ли он». Не говорят «Я не знаю, ли он дома».","«Ли» gapni boshlamaydi va oxirida ham turmaydi: «Я не знаю, дома ли он». «Я не знаю, ли он дома» deb aytilmaydi.","«Ли» does not begin the sentence and does not stand at the end: «Я не знаю, дома ли он». We do not say «Я не знаю, ли он дома».")}
${HD("h3","","5. Что или ли?","5. Что yoki ли?","5. Что or ли?")}
${P("Смотрите на место слова. После слов «сказал, знаю, слышал, думаю» идёт факт — «что». После слова, о котором спрашивают («дома, есть, будет»), идёт «ли».","Soʻzning oʻrniga qarab tanlang. Nutq, bilim, fikr feʼlidan («сказал, знаю, слышал, думаю») keyin fakt keladi — «что». Soʻralayotgan soʻzdan keyin («дома, есть, будет») «ли» keladi.","Choose by the place of the word. After a verb of speech, knowledge, thought («сказал, знаю, слышал, думаю») comes a fact — «что». After the word you ask about («дома, есть, будет») comes «ли».")}
${TBL([["Что говорят","Nima deyiladi","What you say"],["Слово","Soʻz","Word"],["Пример","Misol","Example"]],[
[["факт: сказал, знаю, слышал","fakt: сказал, знаю, слышал","fact: сказал, знаю, слышал"],"что","Я знаю, что он дома."],
[["вопрос: спросил, не знаю","savol: спросил, не знаю","question: спросил, не знаю"],"ли","Я не знаю, дома ли он."]])}
${HD("h3","","6. Где, когда, почему — без «ли»","6. Где, когда, почему — «ли» siz","6. Где, когда, почему — without «ли»")}
${P("Если в вопросе есть вопросительное слово, «ли» не нужно: «Где папа?» → «Мама спросила, где папа». «Когда будет урок?» → «Ахмад спросил, когда будет урок». «Ли» и вопросительное слово вместе не стоят.","Savolda soʻroq soʻzi boʻlsa, «ли» kerak emas: «Где папа?» → «Мама спросила, где папа». «Когда будет урок?» → «Ахмад спросил, когда будет урок». «Ли» va soʻroq soʻzi birga kelmaydi.","If the question has a question word, you do not need «ли»: «Где папа?» → «Мама спросила, где папа». «Когда будет урок?» → «Ахмад спросил, когда будет урок». «Ли» and a question word do not stand together.")}
${compare}
${HD("h3","","Пишем правильно","Toʻgʻri yozamiz","Writing correctly")}
<ul>
<li>${NT("Запятая всегда стоит перед «что» и перед словом, о котором спрашивают: «Он сказал, что дома». «Мама спросила, дома ли папа».","«Что» dan oldin va «ли» li qismdan oldin doim vergul: «Он сказал, что дома». «Мама спросила, дома ли папа».","There is always a comma before «что» and before the part with «ли»: «Он сказал, что дома». «Мама спросила, дома ли папа».")}</li>
<li>${NT("После «что» и «ли» нет « » и нет знака «?»: «Мама спросила, дома ли папа».","Bilvosita nutqda qoʻshtirnoq ham, soʻroq belgisi ham yoʻq: «Мама спросила, дома ли папа».","Indirect speech has no quotation marks and no question mark: «Мама спросила, дома ли папа».")}</li>
</ul>
${HD("h2","part","Часть 3. Образцы","3-qism. Namunalar","Part 3. Models")}
${MODELS.map(m=>`<div class="card"><p class="ru">${fmt(m.ru)}</p>${trF(m.uz,m.en)}</div>`).join("")}
${HD("h2","part","Часть 4. Проверьте себя","4-qism. Oʻzingizni tekshiring","Part 4. Check yourself")}
<ul>
<li>${NT("Я говорю: «Он сказал, что дома», «Я знаю, что завтра будет урок» — после «сказал, знаю, думаю, слышал» стоит «что».","Men aytaman: «Он сказал, что дома», «Я знаю, что завтра будет урок» — «сказал, знаю, думаю, слышал» dan keyin «что» turadi.","I say: «Он сказал, что дома», «Я знаю, что завтра будет урок» — after «сказал, знаю, думаю, слышал» comes «что».")}</li>
<li>${NT("Я не меняю время: «Он сказал: «Я буду дома» → Он сказал, что будет дома».","Zamonni oʻzgartirmayman: «Он сказал: «Я буду дома» → Он сказал, что будет дома».","I do not change the tense: «Он сказал: «Я буду дома» → Он сказал, что будет дома».")}</li>
<li>${NT("Я спрашиваю не прямо: «Мама спросила, дома ли папа», «Я не знаю, есть ли билеты» — «ли» стоит после слова, о котором спрашиваю.","Bilvosita soʻrayman: «Мама спросила, дома ли папа», «Я не знаю, есть ли билеты» — «ли» soʻralayotgan soʻzdan keyin turadi.","I ask indirectly: «Мама спросила, дома ли папа», «Я не знаю, есть ли билеты» — «ли» stands after the word I ask about.")}</li>
</ul>
${HD("h3","","Что делать дальше","Keyin nima qilish kerak","What to do next")}
<ol>
<li>${NT(`Повторите слова: «${tabN("voc")}» → «Учить» (10 минут в день).`,`Soʻzlarni takrorlang: «${tabN("voc")}» → «Oʻrganish» (kuniga 10 daqiqa).`,`Review the words: «${tabN("voc")}» → «Learn» (10 minutes a day).`)}</li>
<li>${NT("«Тренажёр» → «Микс»: 20 заданий; потом режимы по темам.","«Trenajyor» → «Aralash»: 20 ta topshiriq; keyin mavzu rejimlari.","«Trainer» → «Mix»: 20 tasks; then the modes by topic.")}</li>
<li>${NT(`«Упражнения»: обязательные — ${nR} (около ${mR} ${mR%10===1&&mR%100!==11?"минуты":"минут"}): ${reqNums}. Ключи — под каждым.`,`«Mashqlar»: majburiy — ${nR} ta (≈ ${mR} daqiqa): ${reqNums}. Kalitlar — har birining ostida.`,`«Exercises»: required — ${nR} (about ${mR} minutes): ${reqNums}. The keys are under each one.`)}</li>
<li>${NT("«Тест»: тест урока и «Формат ТРКИ» — без подсказок.","«Test»: dars testi va «TRKI formati» — maslahatsiz.","«Test»: the lesson test and the «TRKI format», without hints.")}</li></ol>
<div class="note"><b>${BT("Русская клавиатура","Rus klaviaturasi","Russian keyboard")}.</b> ${NT("В тренажёре и тесте нужные буквы есть на экране. Для упражнений в тетрадь клавиатура не нужна. Если хотите печатать, добавьте русскую клавиатуру: Настройки → Язык и ввод → Добавить клавиатуру → «Русский».","Trenajyor va testda kerakli harflar ekranda bor. Daftardagi mashqlar uchun klaviatura kerak emas. Yozmoqchi boʻlsangiz, rus klaviaturasini qoʻshing: Sozlamalar → Til va kiritish → Klaviatura qoʻshish → «Русский».","In the trainer and the test the needed letters are on the screen. For the notebook exercises you do not need a keyboard. If you want to type, add the Russian keyboard: Settings → Language & input → Add keyboard → «Русский».")}</div>
<p><button class="btn" data-go="voc">${BT("К словарю","Lugʻatga","To the words")}</button></p>`;
};
