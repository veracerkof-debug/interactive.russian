/* Теория урока A1-8.1 «Был, была, было, были»: функция (E) => HTML; вызывается при каждой отрисовке вкладки «Теория». Ступень Л2: теория на родном языке (uz/en) с русскими примерами; русская инструкция — в заданиях. */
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
const _sit=SIT.map((x,i)=>`<div class="card"><h3 style="margin-top:0">${fmt(nat(SITT[i][0],SITT[i][1],x.t))}</h3>${x.l.map(r=>`<p><span class="ru">${fmt(r[0])}</span>${trF(r[1],r[2])}</p>`).join("")}</div>`).join("");
const textB=`<div class="card"><h3 style="margin-top:0">${fmt(nat(L.textT[0],L.textT[1],TEXT.t))}</h3>${TEXT.s.map((s,i)=>`<p><span class="ru">${fmt(s)}</span>${trF(TEXT.u[i],TEXT.e[i])}</p>`).join("")}</div>`;

const goalRu=`Сказать, где вы были («Я был в парке», «Я была дома»), и спросить: «Где ты был вчера?». Говорить о прошлом: вчера, позавчера, раньше. Сказать, как было: «Было жарко», «Было интересно».`;
const goalUz=`Qayerda boʻlganingizni aytish («Я был в парке», «Я была дома») va soʻrash: «Где ты был вчера?». Oʻtgan zamon haqida gapirish: вчера, позавчера, раньше. Qanday boʻlganini aytish: «Было жарко», «Было интересно».`;
const goalEn=`To say where you were («Я был в парке», «Я была дома») and to ask: «Где ты был вчера?». To talk about the past: вчера, позавчера, раньше. To say how it was: «Было жарко», «Было интересно».`;
const compUz=[`Oʻzbek tilida «edi» hamma uchun bir xil: «Men uyda edim», «U uyda edi». Ruschada shakl jinsga qarab oʻzgaradi: «Я был дома» (erkak), «Я была дома» (ayol), «Окно было новое» (oʻrta jins).`,`Ruschada shaxsga (я, ты, он) emas, jinsga va songa qaraymiz: «Я был», «Ты был», «Он был» — hammasi «был». Koʻplikda doim «были»: «мы были», «вы были», «они были».`,`Xato: «Нодира был дома» (ayol — была). Xato: «Мы был в парке» (koʻplik — были). Xato: «Вчера было дождь» (дождь — «он»: был).`];
const compEn=[`In English «was / were» depends on the person: «I was», «you were», «he was». In Russian it depends on gender and number, not on the person: «Я был» (a man), «Я была» (a woman), «Окно было новое» (a thing: «оно»), «Мы были» (several).`,`In English «you were» is always «were». In Russian «ты был / ты была» depends on who you talk to; «вы» is always «были» (even politely to one person).`,`A common mistake: «Нодира был дома» (a woman — была). Another: «Мы был в парке» (plural — были). Another: «Вчера было дождь» (дождь is «он»: был).`];
const compare=ru?"":NOTE(BT("Если сравнить с вашим языком","Ona tilingiz bilan solishtirsak","Compared with your language"),`<ul style="margin:6px 0 0 18px;padding:0">${(S.lang==="uz"?compUz:compEn).map(t=>`<li>${fmt(t)}</li>`).join("")}</ul>`);
return `<h1>${esc(nat(L.title.uz,L.title.en,L.title.ru))}</h1>
<div class="goal"><b>${BT("Цель урока","Darsning maqsadi","Aim of the lesson")}.</b> ${NT(goalRu,goalUz,goalEn)} ${NT(`Новых слов — ${nW} (вкладка «${tabN("voc")}»). Другие глаголы в прошедшем времени — в следующих уроках.`,`Yangi soʻzlar — ${nW} ta («${tabN("voc")}» boʻlimi). Boshqa fe'llarning oʻtgan zamoni — keyingi darslarda.`,`New words — ${nW} (the «${tabN("voc")}» tab). Other verbs in the past tense come in the next lessons.`)}</div>
${HD("h2","part","Часть 1. Читаем","1-qism. Oʻqiymiz","Part 1. Reading")}${HD("h3","","Диалоги","Dialoglar","Dialogues")}${dlg}
${NOTE(BT("Герои и гости","Qahramonlar va mehmonlar","The heroes and the guests")+"?",MT("В Узбекистане гостю обычно дают чай и хлеб: поэтому в диалоге 2 «там были чай и хлеб».","Oʻzbekistonda mehmonga odatda choy va non beriladi: shuning uchun 2-dialogda «там были чай и хлеб».","In Uzbekistan a guest is usually given tea and bread: that is why in dialogue 2 «там были чай и хлеб»."))}
${HD("h3","","Слова урока","Dars soʻzlari","Words of the lesson")}
${grid}
${HD("h3","","Ситуации","Vaziyatlar","Situations")}${_sit}
${HD("h2","part","Часть 2. Правила","2-qism. Qoidalar","Part 2. Rules")}
${HD("h3","","Был, была, было, были","Был, была, было, были","Был, была, было, были")}
${P("Раньше мы говорили: «Я дома». Теперь о прошлом: «Я был дома». Слово «был» меняется: мужчина — был, женщина — была, вещь «оно» — было, много людей — были.","Oldin «Я дома» deymiz. Endi oʻtgan zamon: «Я был дома». «Был» soʻzi oʻzgaradi: erkak — был, ayol — была, «оно» narsa — было, bir necha kishi — были.","Before we said: «Я дома». Now about the past: «Я был дома». The word «был» changes: a man — был, a woman — была, a thing «оно» — было, many people — были.")}
${TBL([["Кто или что?","Kim yoki nima?","Who or what?"],["Форма","Shakl","Form"],["Пример","Misol","Example"]],[
[["он · я, ты (мужчина) · Ахмад, брат · дождь, парк","u · men, sen (erkak) · Ahmad, aka · yomgʻir, park","he · I, you (a man) · Ahmad, brother · rain, park"],"был","Ахмад был в парке. Вчера был дождь."],
[["она · я, ты (женщина) · Нодира, школа · жара","u · men, sen (ayol) · Nodira, maktab · issiq","she · I, you (a woman) · Nodira, school · heat"],"была","Нодира была дома. Вчера была жара."],
[["оно · кафе, окно, воскресенье · с «жарко», «весело»","oʻrta jins · kafe, deraza, yakshanba · «жарко», «весело» bilan","it · кафе, окно, воскресенье · with «жарко», «весело»"],"было","Кафе было новое. Вчера было жарко."],
[["мы, вы, они · Ахмад и Нодира · друзья","biz, siz, ular · Ahmad va Nodira · doʻstlar","we, you, they · Ахмад и Нодира · friends"],"были","Мы были дома. Они были в парке."]])}
${NOTE(BT("Почему так","Nima uchun shunday","Why")+"?",MT("Русский глагол в прошедшем времени не знает «я, ты, он». Он знает род (он, она, оно) и число (один или много). Поэтому «Я был» — говорит мужчина, «Я была» — говорит женщина. Для слова «вы» всегда «были»: «Вы были дома?» — даже если вы говорите с одним человеком вежливо. Это не ошибка, так говорят.","Rus fe'li oʻtgan zamonda «я, ты, он» ni bilmaydi. U jinsni (он, она, оно) va sonni (bitta yoki koʻp) biladi. Shuning uchun «Я был» — erkak aytadi, «Я была» — ayol aytadi. «Вы» uchun doim «были»: «Вы были дома?» — hurmat bilan bir kishiga aytsangiz ham. Bu xato emas, shunday deyiladi.","In the past tense a Russian verb does not know «I, you, he». It knows gender (он, она, оно) and number (one or many). So «Я был» is said by a man, «Я была» by a woman. For «вы» it is always «были»: «Вы были дома?» — even if you politely speak to one person. This is not a mistake, it is how it is said."))}
${compare}
${HD("h3","","Где ты был? В парке, на стадионе","Qayerda eding? В парке, на стадионе","Where were you? В парке, на стадионе")}
${P("После «был, была, были» говорим, где человек был: «в» или «на» + слово с -е. Это те же формы, что в «Я живу в Самарканде».","«Был, была, были» dan keyin odam qayerda boʻlganini aytamiz: «в» yoki «на» + -е bilan tugagan soʻz. Bular «Я живу в Самарканде» dagi shakllar bilan bir xil.","After «был, была, были» we say where the person was: «в» or «на» + a word with -е. These are the same forms as in «Я живу в Самарканде».")}
${TBL([["Где?","Qayerda?","Where?"],["Пример","Misol","Example"]],[
["в парке, в школе, в библиотеке, в кафе, в гостях, в поездке","— Где ты был вчера? — Я был в парке. Я была в библиотеке."],
["на стадионе, на работе, на матче, на прогулке, на рынке, на репетиции","— Где вы были? — Мы были на стадионе. Мы были на прогулке."],
["дома — одно слово, без «в»","Вчера я был дома. Вчера я была дома."]])}
${NOTE(BT("Не «куда»","«Qayerga» emas","Not «where to»")+"?",MT("Форма «в парк», «в школу» отвечает на вопрос «Куда?» — с глаголами «иду», «еду». С «был» мы не идём: человек уже там. Поэтому «Я был в парке», а не «Я был в парк». Слово «репетиция» — как «лекция»: «на лекции», «на репетиции».","«В парк», «в школу» shakli «Qayerga?» savoliga javob beradi — «иду», «еду» bilan. «Был» bilan biz bormaymiz: odam allaqachon oʻsha yerda. Shuning uchun «Я был в парке», «Я был в парк» emas. «Репетиция» soʻzi «лекция» kabi: «на лекции», «на репетиции».","The form «в парк», «в школу» answers «Where to?» — with «иду», «еду». With «был» we are not going: the person is already there. So «Я был в парке», not «Я был в парк». The word «репетиция» is like «лекция»: «на лекции», «на репетиции»."))}
${HD("h3","","Не был, не была, не были","Не был, не была, не были","Не был, не была, не были")}
${TBL([["Кто?","Kim?","Who?"],["Форма","Shakl","Form"],["Пример","Misol","Example"]],[
[["он, Ахмад, я (мужчина)","u, Ahmad, men (erkak)","he, Ахмад, I (a man)"],"не был","Вчера Ахмад не был в университете."],
[["она, Нодира, я (женщина)","u, Nodira, men (ayol)","she, Нодира, I (a woman)"],"не была","Вчера Нодира не была дома."],
[["мы, вы, они","biz, siz, ular","we, you, they"],"не были","Мы не были в парке."]])}
${P("«Не» — отдельное слово, оно стоит перед «был»: «не был». В узбекском «emas» стоит после слова: «uyda emas edim». Учите «не был, не была, не были» как готовую модель.","«Не» — alohida soʻz, u «был» dan oldin turadi: «не был». Oʻzbek tilida «emas» soʻzdan keyin turadi: «uyda emas edim». «Не был, не была, не были» ni tayyor model sifatida yodlang.","«Не» is a separate word before «был»: «не был». In Uzbek «emas» comes after the word: «uyda emas edim». Learn «не был, не была, не были» as a ready model.")}
${HD("h3","","Когда? Вчера, позавчера, раньше","Qachon? Вчера, позавчера, раньше","When? Вчера, позавчера, раньше")}
${TBL([["Слово","Soʻz","Word"],["Значит","Maʼnosi","Meaning"],["Пример","Misol","Example"]],[
["вчера",["kecha","yesterday"],"Вчера я был дома. Вчера утром я был в парке."],
["позавчера",["ikki kun oldin","the day before yesterday"],"Позавчера я была на работе."],
["раньше",["ilgari","earlier, before"],"Раньше здесь был парк. Сейчас здесь школа."],
["в субботу, в воскресенье, в выходные",["shanba kuni, yakshanba kuni, dam olish kunlari","on Saturday, on Sunday, at the weekend"],"В субботу я был на матче. В выходные я была в гостях."]])}
${HD("h3","","Было: жарко, холодно, интересно, весело","Было: жарко, холодно, интересно, весело","Было: жарко, холодно, интересно, весело")}
${P("Когда мы говорим «как было?», слово «было» не меняется: «Вчера было жарко», «Там было интересно». С именем меняется по роду: «Вчера был дождь», «Вчера была жара», «Вчера было воскресенье».","«Qanday boʻldi?» deganda «было» oʻzgarmaydi: «Вчера было жарко», «Там было интересно». Ot bilan jinsga qarab oʻzgaradi: «Вчера был дождь», «Вчера была жара», «Вчера было воскресенье».","When we say «how was it?», «было» does not change: «Вчера было жарко», «Там было интересно». With a noun it changes by gender: «Вчера был дождь», «Вчера была жара», «Вчера было воскресенье».")}
${HD("h2","part","Часть 3. Текст и образцы","3-qism. Matn va namunalar","Part 3. Text and models")}
${textB}
${HD("h3","","Образцы","Namunalar","Models")}
${MODELS.map(m=>`<div class="card"><p class="ru">${fmt(m.ru)}</p>${trF(m.uz,m.en)}</div>`).join("")}
${HD("h2","part","Часть 4. Проверьте себя","4-qism. Oʻzingizni tekshiring","Part 4. Check yourself")}
<ul>
<li>${NT("Я говорю: «Я был дома» (мужчина) или «Я была дома» (женщина).","Men aytaman: «Я был дома» (erkak) yoki «Я была дома» (ayol).","I say: «Я был дома» (a man) or «Я была дома» (a woman).")}</li>
<li>${NT("Я знаю: «Мы были, вы были, они были», «Кафе было новое».","Men bilaman: «Мы были, вы были, они были», «Кафе было новое».","I know: «Мы были, вы были, они были», «Кафе было новое».")}</li>
<li>${NT("Я спрашиваю: «Где ты был вчера?» и «Где ты была вчера?» — и отвечаю: «Я был в парке».","Men soʻrayman: «Где ты был вчера?» va «Где ты была вчера?» — va javob beraman: «Я был в парке».","I ask: «Где ты был вчера?» and «Где ты была вчера?» — and answer: «Я был в парке».")}</li>
<li>${NT("Я говорю «не был, не была, не были» и «вчера, позавчера, раньше».","Men «не был, не была, не были» va «вчера, позавчера, раньше» deyman.","I say «не был, не была, не были» and «вчера, позавчера, раньше».")}</li>
<li>${NT("Я говорю, как было: «Было жарко», «Было интересно», «Было весело».","Men qanday boʻlganini aytaman: «Было жарко», «Было интересно», «Было весело».","I say how it was: «Было жарко», «Было интересно», «Было весело».")}</li>
</ul>
${HD("h3","","Что делать дальше","Keyin nima qilish kerak","What to do next")}
<ol>
<li>${NT(`Повторите слова: «${tabN("voc")}» → «Учить» (10 минут в день).`,`Soʻzlarni takrorlang: «${tabN("voc")}» → «Oʻrganish» (kuniga 10 daqiqa).`,`Review the words: «${tabN("voc")}» → «Learn» (10 minutes a day).`)}</li>
<li>${NT("«Тренажёр» → «Микс»: 20 заданий; потом режимы по темам.","«Trenajyor» → «Aralash»: 20 ta topshiriq; keyin mavzu rejimlari.","«Trainer» → «Mix»: 20 tasks; then the modes by topic.")}</li>
<li>${NT(`«Упражнения»: обязательные — ${nR} (около ${mR} минут): ${reqNums}. Ключи — под каждым.`,`«Mashqlar»: majburiy — ${nR} ta (≈ ${mR} daqiqa): ${reqNums}. Kalitlar — har birining ostida.`,`«Exercises»: required — ${nR} (about ${mR} minutes): ${reqNums}. The keys are under each one.`)}</li>
<li>${NT("«Тест»: тест урока и «Формат ТРКИ» — без подсказок.","«Test»: dars testi va «TRKI formati» — maslahatsiz.","«Test»: the lesson test and the «TRKI format», without hints.")}</li>
</ol>
<div class="note"><b>${BT("Русская клавиатура","Rus klaviaturasi","Russian keyboard")}.</b> ${NT("В тренажёре и тесте нужные буквы есть на экране. Для упражнений в тетрадь клавиатура не нужна. Если хотите печатать, добавьте русскую клавиатуру: Настройки → Язык и ввод → Добавить клавиатуру → «Русский». Можно отвечать и устно.","Trenajyor va testda kerakli harflar ekranda bor. Daftarga mashqlar uchun klaviatura kerak emas. Yozmoqchi boʻlsangiz, rus klaviaturasini qoʻshing: Sozlamalar → Til va kiritish → Klaviatura qoʻshish → «Русский». Ogʻzaki ham javob berishingiz mumkin.","In the trainer and the test the letters you need are on the screen. For the notebook exercises you do not need a keyboard. If you want to type, add the Russian keyboard: Settings → Language and input → Add keyboard → «Русский». You can also answer aloud.")}</div>
<p>${NT(`Сейчас в уроке: ${pl(nW,"слово","слова","слов")}, ${pl(ALL.length,"упражнение","упражнения","упражнений")} (обязательных — ${nR}), ${pl(TESTN,"вопрос","вопроса","вопросов")} в тесте.`,`Darsda: ${nW} ta soʻz, ${ALL.length} ta mashq (majburiy — ${nR}), testda ${TESTN} ta savol.`,`In the lesson: ${nW} words, ${ALL.length} exercises (required — ${nR}), ${TESTN} questions in the test.`)}</p>
<p><button class="btn" data-go="voc">${BT("К словарю","Lugʻatga","To the words")}</button></p>`;
};
