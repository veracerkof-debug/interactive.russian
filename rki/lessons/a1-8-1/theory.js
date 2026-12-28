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
const dlg=DLG.map((d,i)=>`<h3>${fmt(nat(DLGT[i][0],DLGT[i][1],d.t))}</h3><div class="card dlg">${d.l.map(r=>`<p><span class="who">${fmt(r[0])}</span><span><span class="ru">${fmt(r[1])}</span>${trF(r[2],r[3])}</span></p>`).join("")}</div>`).join("");
const _sit=SIT.map((x,i)=>`<div class="card"><h3 style="margin-top:0">${fmt(nat(SITT[i][0],SITT[i][1],x.t))}</h3>${x.l.map(r=>`<p><span class="ru">${fmt(r[0])}</span>${trF(r[1],r[2])}</p>`).join("")}</div>`).join("");
const textB=`<div class="card"><h3 style="margin-top:0">${fmt(nat(L.textT[0],L.textT[1],TEXT.t))}</h3>${TEXT.s.map((s,i)=>`<p><span class="ru">${fmt(s)}</span>${trF(TEXT.u[i],TEXT.e[i])}</p>`).join("")}</div>`;

const CMD=[["Выберите","tanlang","choose"],["Вставьте","qoʻying","put in"],["Напишите","yozing","write"],["Соедините","bogʻlang","match"],["Найдите","toping","find"],["Составьте","tuzing","make (a sentence)"],["Закончите","tugating","finish"],["Читайте","oʻqing","read"],["Ответьте","javob bering","answer"],["Спросите","soʻrang","ask"],["Расскажите","aytib bering","tell"],["Повторите","takrorlang","repeat"],["Проверьте","tekshiring","check"],["Поменяйтесь","almashtiring","swap"],["вслух","ovoz chiqarib","aloud"],["ошибка","xato","mistake"],["вопрос, ответ","savol, javob","question, answer"],["в скобках","qavsda","in brackets"],["диалог, карточка","dialog, kartochka","dialogue, card"],["правильно","toʻgʻri","correctly"]];
const goalRu=`Сказать, где вы были («Я был в парке», «Я была дома»), и спросить: «Где ты был вчера?». Говорить о прошлом: вчера, позавчера, раньше. Сказать, как было: «Было жарко», «Было интересно».`;
const goalUz=`Qayerda boʻlganingizni aytish («Я был в парке», «Я была дома») va soʻrash: «Где ты был вчера?». Oʻtgan zamon haqida gapirish: вчера, позавчера, раньше. Qanday boʻlganini aytish: «Было жарко», «Было интересно».`;
const goalEn=`To say where you were («Я был в парке», «Я была дома») and to ask: «Где ты был вчера?». To talk about the past: вчера, позавчера, раньше. To say how it was: «Было жарко», «Было интересно».`;
const compUz=[`Oʻzbek tilida «edi» shaxs bilan oʻzgaradi: men uyda edim, sen uyda eding, u uyda edi. Jins yoʻq: erkak ham, ayol ham «edim» deydi. Ruschada teskari: shaxs emas, jins va son oʻzgaradi — «Я был дома» (erkak), «Я была дома» (ayol), «Окно было новое» (oʻrta jins). Shuning uchun ayol haqida «я был» deb boʻlmaydi.`];
const compEn=[`In English «was / were» depends on the person: «I was», «you were», «he was». In Russian it depends on gender and number, not on the person: «Я был» (a man), «Я была» (a woman), «Окно было новое» (a thing: «оно»), «Мы были» (several).`];
const compare=ru?"":NOTE(BT("Если сравнить с вашим языком","Ona tilingiz bilan solishtirsak","Compared with your language"),`<ul style="margin:6px 0 0 18px;padding:0">${(S.lang==="uz"?compUz:compEn).map(t=>`<li>${fmt(t)}</li>`).join("")}</ul>`);
return `<h1>${esc(nat(L.title.uz,L.title.en,L.title.ru))}</h1>
<div class="goal"><b>${BT("Цель урока","Darsning maqsadi","Aim of the lesson")}.</b> ${NT(goalRu,goalUz,goalEn)} ${NT(`Новых слов — ${nW} (вкладка «${tabN("voc")}»). Другие глаголы в прошедшем времени — в следующих уроках.`,`Yangi soʻzlar — ${nW} ta («${tabN("voc")}» boʻlimi). Boshqa fe'llarning oʻtgan zamoni — keyingi darslarda.`,`New words — ${nW} (the «${tabN("voc")}» tab). Other verbs in the past tense come in the next lessons.`)}</div>
<div class="note"><b>${BT("Задания по-русски","Topshiriqlar ruscha","Tasks in Russian")}.</b> ${NT("С этого урока задания — по-русски; под каждым — перевод. Команды, которые вы будете видеть:","Bu darsdan topshiriqlar rus tilida; har birining ostida tarjima bor. Siz koʻradigan buyruqlar:","From this lesson, the tasks are in Russian; each has a translation below. The commands you will see:")}</div>
<p class="ru">${CMD.map(c=>`<b>${fmt(c[0])}</b>${ru?"":` — <span class="tr" style="display:inline">${esc(nat(c[1],c[2],""))}</span>`}`).join(" · ")}</p>
${HD("h2","part","Часть 1. Читаем","1-qism. Oʻqiymiz","Part 1. Reading")}${HD("h3","","Диалоги","Dialoglar","Dialogues")}${dlg}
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
${NOTE(BT("Почему так","Nima uchun shunday","Why")+"?",MT("В прошедшем времени русский глагол не знает «я, ты, он». Он знает род (он, она, оно) и число (один или много): «Я был» — говорит мужчина, «Я была» — женщина. Для «вы» всегда «были», даже если вы говорите с одним человеком вежливо.","Oʻtgan zamonda rus fe'li «я, ты, он» ni bilmaydi. U jinsni (он, она, оно) va sonni (bitta yoki koʻp) biladi: «Я был» — erkak, «Я была» — ayol aytadi. «Вы» uchun doim «были», hurmat bilan bir kishiga aytsangiz ham.","In the past tense a Russian verb does not know «I, you, he». It knows gender (он, она, оно) and number (one or many): «Я был» is said by a man, «Я была» by a woman. For «вы» it is always «были», even said politely to one person."))}
<div class="card"><p class="ru">${fmt("быть: был (он) · была (она) · было (оно) · были (мы, вы, они, все);")}</p><p class="ru">${fmt("у глагола на -ть: -ть → -л (он) · -ла (она) · -ло (оно) · -ли (мы, вы, они)")}</p>${ru?"":`<p class="tr" style="display:block">${fmt(nat("быть: был (u, erkak) · была (u, ayol) · было (u, narsa) · были (biz, siz, ular, hamma); -ть bilan tugaydigan feʼl: -ть → -л (erkak) · -ла (ayol) · -ло (narsa) · -ли (biz, siz, ular). Hozircha faqat «быть»; boshqa feʼllar — keyingi darsda.","be: был (he) · была (she) · было (it) · были (we, you, they, all); a verb in -ть: -ть → -л (he) · -ла (she) · -ло (it) · -ли (we, you, they). For now only «быть»; other verbs — in the next lesson.",""))}</p>`}</div>
${compare}
${HD("h3","","Где ты был? В парке, на стадионе","Qayerda eding? В парке, на стадионе","Where were you? В парке, на стадионе")}
${P("После «был, была, были» говорим, где человек был: «в» или «на» + слово с -е. Это те же формы, что в «Я живу в Самарканде».","«Был, была, были» dan keyin odam qayerda boʻlganini aytamiz: «в» yoki «на» + -е bilan tugagan soʻz. Bular «Я живу в Самарканде» dagi shakllar bilan bir xil.","After «был, была, были» we say where the person was: «в» or «на» + a word with -е. These are the same forms as in «Я живу в Самарканде».")}
${TBL([["Где?","Qayerda?","Where?"],["Пример","Misol","Example"]],[
["в парке, в школе, в библиотеке, в театре, в кафе, в гостях, в поездке","— Где ты был вчера? — Я был в парке. Я была в библиотеке."],
["на стадионе, на работе, на матче, на прогулке, на рынке","— Где вы были? — Мы были на стадионе. Мы были на прогулке."],
["дома — одно слово, без «в»","Вчера я был дома. Вчера я была дома."]])}
${NOTE(BT("Не «куда»","«Qayerga» emas","Not «where to»")+"?",MT("«В парк», «в школу» — это «Куда?» (с «иду», «еду»). С «был» человек уже там: «Я был в парке», не «в парк».","«В парк», «в школу» — «Qayerga?» (иду, еду bilan). «Был» bilan odam allaqachon oʻsha yerda: «Я был в парке», «в парк» emas.","«В парк», «в школу» is «Where to?» (with «иду», «еду»). With «был» the person is already there: «Я был в парке», not «в парк»."))}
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
${MODELS.slice(0,2).map(m=>`<div class="card"><p class="ru">${fmt(m.ru)}</p>${trF(m.uz,m.en)}</div>`).join("")}
${HD("h2","part","Часть 4. Проверьте себя","4-qism. Oʻzingizni tekshiring","Part 4. Check yourself")}
<ul>
<li>${NT("Я говорю: «Я был дома» (мужчина), «Я была дома» (женщина), «Мы были», «Кафе было новое».","Men aytaman: «Я был дома» (erkak), «Я была дома» (ayol), «Мы были», «Кафе было новое».","I say: «Я был дома» (a man), «Я была дома» (a woman), «Мы были», «Кафе было новое».")}</li>
<li>${NT("Я спрашиваю: «Где ты был (была) вчера?» — и отвечаю: «Я был в парке».","Men soʻrayman: «Где ты был (была) вчера?» — va javob beraman: «Я был в парке».","I ask: «Где ты был (была) вчера?» — and answer: «Я был в парке».")}</li>
<li>${NT("Я говорю «не был», «вчера, позавчера, раньше» и «Было жарко».","Men «не был», «вчера, позавчера, раньше» va «Было жарко» deyman.","I say «не был», «вчера, позавчера, раньше» and «Было жарко».")}</li>
</ul>
${HD("h3","","Что делать дальше","Keyin nima qilish kerak","What to do next")}
<ol>
<li>${NT("«Тренажёр» → «Микс», потом «Тест» и «Формат ТРКИ».","«Trenajyor» → «Aralash», keyin «Test» va «TRKI formati».","«Trainer» → «Mix», then «Test» and the «TRKI format».")}</li>
<li>${NT(`«Упражнения»: обязательные — ${nR} (около ${mR} минут): ${reqNums}. Ключи — под каждым.`,`«Mashqlar»: majburiy — ${nR} ta (≈ ${mR} daqiqa): ${reqNums}. Kalitlar — har birining ostida.`,`«Exercises»: required — ${nR} (about ${mR} minutes): ${reqNums}. The keys are under each one.`)}</li>
</ol>
<div class="note"><b>${BT("Русская клавиатура","Rus klaviaturasi","Russian keyboard")}.</b> ${NT("В тренажёре и тесте нужные буквы есть на экране. Для тетради клавиатура не нужна; можно отвечать и устно.","Trenajyor va testda kerakli harflar ekranda bor. Daftar uchun klaviatura kerak emas; ogʻzaki ham javob berish mumkin.","In the trainer and the test the letters you need are on the screen. For the notebook you do not need a keyboard; you can also answer aloud.")}</div>

<p><button class="btn" data-go="voc">${BT("К словарю","Lugʻatga","To the words")}</button></p>`;
};
