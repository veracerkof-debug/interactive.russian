/* Теория урока A1-8.2 «Прошедшее время глаголов (-л)»: функция (E) => HTML; вызывается при каждой отрисовке вкладки «Теория».
   Ступень Л2: инструкции к заданиям — по-русски, перевод ниже; объяснения (теория) — на родном языке (uz/en), русские примеры. */
LESSON.theory=function(E){
const {S,L,esc,fmt,nat,tl,trF,pl,WORDS,ALL,TESTN,tabN}=E;
const DLG=L.dlg,TEXT=L.text,DLGT=L.dlgT,MODELS=L.models;
const ru=S.lang==="ru";
const NT=(a,b,c)=>ru?fmt(a):fmt(nat(b,c));   // длинный текст — только родной язык (русская строка — лишь в заголовках)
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

const goalRu=`Сказать, что человек делал вчера или в субботу: «Ахмад читал», «Нодира читала», «Они читали». Знать, как из инфинитива (читать) сделать прошедшее время (читал, читала, читали). Спросить: «Что ты делал вчера?»`;
const goalUz=`Kecha yoki shanba kuni kim nima qilganini aytish: «Ахмад читал», «Нодира читала», «Они читали». Infinitivdan (читать) oʻtgan zamon shaklini yasashni bilish (читал, читала, читали). Soʻrash: «Что ты делал вчера?»`;
const goalEn=`To say what a person did yesterday or on Saturday: «Ахмад читал», «Нодира читала», «Они читали». To make the past tense from the infinitive (читать → читал, читала, читали). To ask: «Что ты делал вчера?»`;
const compUz=[`Oʻzbek tilida oʻtgan zamon shaxs bilan oʻzgaradi: oʻqidim, oʻqiding, oʻqidi. Jins yoʻq: erkak ham, ayol ham «oʻqidim» deydi.`,`Ruschada teskari: shaxs oʻzgarmaydi — я читал, ты читал, он читал. Oʻzgaradigan narsa — jins va son: erkak — читал, ayol — читала, koʻplik — читали.`,`Rus tilida inkor «не» feʼlning oldida turadi: не читал. Oʻzbek tilida inkor feʼlning ichida: oʻqimadi. Xato: «Я читал не» — toʻgʻrisi «Я не читал».`];
const compEn=[`English past tense does not change: «I read», «she read», «they read». Russian past tense changes.`,`Russian does not show the person (я читал, ты читал, он читал), it shows the gender and the number: a man — читал, a woman — читала, many people — читали.`,`The Russian «не» stands before the verb: не читал. Common mistake: «Я читал не» — correct: «Я не читал».`];
const compare=ru?"":NOTE(BT("Если сравнить с вашим языком","Ona tilingiz bilan solishtirsak","Compared with your language"),`<ul style="margin:6px 0 0 18px;padding:0">${(S.lang==="uz"?compUz:compEn).map(t=>`<li>${fmt(t)}</li>`).join("")}</ul>`);
return `<h1>${esc(nat(L.title.uz,L.title.en,L.title.ru))}</h1>
<div class="goal"><b>${BT("Цель урока","Darsning maqsadi","Aim of the lesson")}.</b> ${NT(goalRu,goalUz,goalEn)} ${NT(`Слова урока — формы прошедшего времени знакомых глаголов (вкладка «${tabN("voc")}»).`,`Dars soʻzlari — tanish feʼllarning oʻtgan zamon shakllari («${tabN("voc")}» boʻlimi).`,`The words of the lesson are the past forms of verbs you know (the «${tabN("voc")}» tab).`)}</div>
${HD("h2","part","Часть 1. Читаем","1-qism. Oʻqiymiz","Part 1. Reading")}${HD("h3","","Диалоги","Dialoglar","Dialogues")}${dlg}
${NOTE(BT("Кто где живёт","Kim qayerda yashaydi","Who lives where")+"?",MT("Нодира, Алишер и Ахмад живут в Самарканде. Кейт и Мария живут в Ташкенте. Ахмад и Ержан — друзья. Ержан живёт в Ташкенте.","Nodira, Alisher va Ahmad Samarqandda yashaydi. Keyt va Mariya Toshkentda yashaydi. Ahmad va Yerjan — doʻstlar. Yerjan Toshkentda yashaydi.","Nodira, Alisher and Ahmad live in Samarkand. Kate and Maria live in Tashkent. Ahmad and Yerzhan are friends. Yerzhan lives in Tashkent."))}
${HD("h3","","Слова урока","Dars soʻzlari","Words of the lesson")}
${P("Это формы прошедшего времени: сначала мужской род (он), потом женский (она). Читайте пары вслух.","Bu oʻtgan zamon shakllari: avval erkak (он), keyin ayol (она). Juftliklarni ovoz chiqarib oʻqing.","These are the past-tense forms: first the masculine (он), then the feminine (она). Read the pairs aloud.")}
${grid}
${HD("h3","","Текст","Matn","Text")}${textB}
${HD("h2","part","Часть 2. Как сказать","2-qism. Qanday aytiladi","Part 2. How to say it")}
${HD("h3","","Инструкции к заданиям — по-русски","Topshiriq koʻrsatmalari — ruscha","Instructions to the tasks are in Russian")}
${P("С этого урока инструкция к заданию написана по-русски, а перевод стоит под ней. Команды вы знаете: Читайте, Выберите, Вставьте, Напишите, Соедините, Найдите, Составьте, Закончите, Исправьте, Спросите, Расскажите, Сравните. Новые слова в инструкциях — в таблице.","Shu darsdan boshlab topshiriq koʻrsatmasi ruscha yoziladi, tarjimasi uning ostida turadi. Buyruqlarni bilasiz: Читайте, Выберите, Вставьте, Напишите, Соедините, Найдите, Составьте, Закончите, Исправьте, Спросите, Расскажите, Сравните. Koʻrsatmalardagi yangi soʻzlar — jadvalda.","From this lesson the instruction to a task is written in Russian, and the translation stands under it. You know the commands: Читайте, Выберите, Вставьте, Напишите, Соедините, Найдите, Составьте, Закончите, Исправьте, Спросите, Расскажите, Сравните. The new words of the instructions are in the table.")}
${TBL([["Слово","Soʻz","Word"],["Перевод","Tarjima","Translation"]],[["правильный, правильно",["toʻgʻri","correct, correctly"]],["форма",["shakl","form"]],["глагол",["feʼl","verb"]],["ошибка",["xato","mistake"]],["предложение",["gap","sentence"]],["в скобках",["qavs ichida","in brackets"]],["прошедшее время",["oʻtgan zamon","the past tense"]],["инфинитив",["infinitiv (читать)","the infinitive (читать)"]],["список",["roʻyxat","list"]],["по порядку",["tartib bilan","in order"]]])}
${HD("h3","","Как образовать прошедшее время","Oʻtgan zamon qanday yasaladi","How to make the past tense")}
${P("Правило. Оно одно для всех глаголов урока.","Qoida. U darsdagi barcha feʼllar uchun bitta.","The rule. It is the same for all the verbs of the lesson.")}
<div class="card"><p class="ru">${fmt("быть: был (он) · была (она) · было (оно) · были (мы, вы, они, все); у глагола на -ть: -ть → -л (он) · -ла (она) · -ло (оно) · -ли (мы, вы, они)")}</p></div>
${P("Уберите -ть и добавьте -л, -ла, -ло или -ли. Примеры — в таблице.","Infinitivdan -ть ni olib tashlang va oxiriga -л, -ла, -ло yoki -ли qoʻshing. Pastdagi jadvalda — misollar.","Remove -ть from the infinitive and add -л, -ла, -ло or -ли at the end. The table below has examples.")}
${TBL([["Инфинитив","Infinitiv","Infinitive"],["Без -ть","-ть siz","Without -ть"],["+ -л","+ -л","+ -л"]],[["читать","чита-","читал"],["писать","писа-","писал"],["смотреть","смотре-","смотрел"],["говорить","говори-","говорил"],["ходить","ходи-","ходил"],["ездить","езди-","ездил"]])}
${P("У этих глаголов ударение остаётся там же, где в инфинитиве: читать — читал, ездить — ездил. Но не у всех слов: был — была — было — были.","Bu feʼllarda urgʻu infinitivdagi joyida qoladi: читать — читал, ездить — ездил. Lekin hamma soʻzda emas: был — была — было — были.","In these verbs the stress stays where it is in the infinitive: читать — читал, ездить — ездил. But not in every word: был — была — было — были.")}
${HD("h3","","Кто делал? -л, -ла, -ло, -ли","Kim qildi? -л, -ла, -ло, -ли","Who did it? -л, -ла, -ло, -ли")}
${TBL([["Кто?","Kim?","Who?"],["Окончание","Qoʻshimcha","Ending"],["Пример","Misol","Example"]],[["я, ты, он · Ахмад, Алишер","-л","Ахмад читал. Я читал."],["я, ты, она · Нодира, Кейт","-ла","Нодира читала. Я читала."],["оно · метро","-ло","Метро работало."],["мы, вы, они · Кейт и Мария","-ли","Они читали. Мы читали."]])}
${NOTE(BT("Почему так","Nima uchun shunday","Why")+"?",MT("Прошедшее время не показывает «я, ты, он», а показывает, кто делал: мужчина (-л), женщина (-ла) или несколько людей (-ли). Это как у слов «новый — новая — новое — новые». Если вы мужчина, говорите «я читал»; если женщина — «я читала». «Вы» (вежливо) — тоже -ли: «Вы читали?»","Oʻtgan zamon «я, ты, он» ni koʻrsatmaydi, balki kim qilganini koʻrsatadi: erkak (-л), ayol (-ла) yoki bir necha kishi (-ли). Bu «новый — новая — новое — новые» soʻzlariga oʻxshaydi. Siz erkak boʻlsangiz, «я читал» deng; ayol boʻlsangiz — «я читала». «Вы» (hurmat bilan) ham -ли: «Вы читали?»","The past tense does not show «я, ты, он»; it shows who did it: a man (-л), a woman (-ла) or several people (-ли). It is like «новый — новая — новое — новые». If you are a man, say «я читал»; if you are a woman — «я читала». The polite «вы» is also -ли: «Вы читали?»"))}
${compare}
${HD("h3","","Ходил и ездил","Ходил va ездил","Ходил and ездил")}
${TBL([["Глагол","Feʼl","Verb"],["Как?","Qanday?","How?"],["Пример","Misol","Example"]],[["ходил, ходила, ходили",["piyoda","on foot"],"Ахмад ходил в университет."],["ездил, ездила, ездили",["transportda","by transport"],"Кейт ездила на метро."]])}
${P("Оба глагола значат «был там и вернулся»: ходил в парк — и потом снова дома.","Ikkala feʼl ham «oʻsha yerda boʻldi va qaytib keldi» degani: ходил в парк — и потом снова дома.","Both verbs mean «went there and came back»: ходил в парк — и потом снова дома.")}
${HD("h3","","Когда? Что делал(а)?","Qachon? Nima qildi?","When? What did he/she do?")}
${TBL([["Вопрос","Savol","Question"],["Ответ","Javob","Answer"]],[["Что ты делал вчера?","Вчера я читал."],["Что делала Нодира в субботу?","В субботу она рисовала."],["Куда ты ходил?","Я ходил в парк."],["Куда ты ездила?","Я ездила на метро."]])}
${P("Слова времени вы знаете: вчера, утром, днём, вечером, в субботу, в воскресенье.","Vaqt soʻzlarini bilasiz: вчера, утром, днём, вечером, в субботу, в воскресенье.","You know the time words: вчера, утром, днём, вечером, в субботу, в воскресенье.")}
${HD("h3","","Не + глагол","Не + feʼl","Не + verb")}
${P("«Не» стоит перед глаголом: «Я не читал. Нодира не рисовала. Мы не работали».","«Не» feʼldan oldin turadi: «Я не читал. Нодира не рисовала. Мы не работали».","«Не» stands before the verb: «Я не читал. Нодира не рисовала. Мы не работали».")}
${HD("h3","","Пишем правильно","Toʻgʻri yozamiz","Writing correctly")}
<ul>
<li>${NT("Имена пишем с большой буквы: Ахмад, Нодира. Глагол — с маленькой: «Нодира читала».","Ismlar bosh harf bilan yoziladi: Ахмад, Нодира. Feʼl — kichik harf bilan: «Нодира читала».","Names have a capital letter: Ахмад, Нодира. The verb has a small letter: «Нодира читала».")}</li>
<li>${NT("Вместо -ть пишем -л, -ла, -ли: читал, читала, читали (не «читатьл»).","-ть oʻrniga -л, -ла, -ли yozamiz: читал, читала, читали («читатьл» emas).","Instead of -ть we write -л, -ла, -ли: читал, читала, читали (not «читатьл»).")}</li>
<li>${NT("После вопроса — знак «?»: «Что ты делал вчера?»","Savoldan keyin «?» belgisi turadi: «Что ты делал вчера?»","After a question we put «?»: «Что ты делал вчера?»")}</li>
</ul>
${HD("h2","part","Часть 3. Расскажи о вчера","3-qism. Kecha haqida gapiring","Part 3. Tell about yesterday")}
${HD("h3","","Образцы","Namunalar","Models")}
${MODELS.map(m=>`<div class="card"><p class="ru">${fmt(m.ru)}</p>${trF(m.uz,m.en)}</div>`).join("")}
${HD("h3","","Как готовиться","Qanday tayyorlanish kerak","How to prepare")}
<ol>
<li>${NT("Скажите, что вы делали утром, днём и вечером: «Утром я читал(а)».","Ertalab, kunduzi va kechqurun nima qilganingizni ayting: «Утром я читал(а)».","Say what you did in the morning, in the daytime and in the evening: «Утром я читал(а)».")}</li>
<li>${NT("Скажите, куда вы ходили или ездили: «Я ходил(а) в магазин», «Я ездил(а) на метро».","Qayerga borganingizni ayting: «Я ходил(а) в магазин», «Я ездил(а) на метро».","Say where you went: «Я ходил(а) в магазин», «Я ездил(а) на метро».")}</li>
<li>${NT("Скажите, что вы не делали: «Я не смотрел(а) фильм».","Nima qilmaganingizni ayting: «Я не смотрел(а) фильм».","Say what you did not do: «Я не смотрел(а) фильм».")}</li>
</ol>
${HD("h2","part","Часть 4. Проверьте себя","4-qism. Oʻzingizni tekshiring","Part 4. Check yourself")}
<ul>
<li>${NT("Я делаю прошедшее время: читать — читал, читала, читали.","Men oʻtgan zamonni yasayman: читать — читал, читала, читали.","I make the past tense: читать — читал, читала, читали.")}</li>
<li>${NT("Я знаю: мужчина — читал, женщина — читала, они — читали.","Bilaman: erkak — читал, ayol — читала, ular — читали.","I know: a man — читал, a woman — читала, they — читали.")}</li>
<li>${NT("Я говорю: ходил (пешком), ездил (на транспорте).","Aytaman: ходил (piyoda), ездил (transportda).","I say: ходил (on foot), ездил (by transport).")}</li>
<li>${NT("Я спрашиваю «Что ты делал вчера?» и отвечаю: «Вчера я читал(а)».","Men «Что ты делал вчера?» deb soʻrayman va javob beraman: «Вчера я читал(а)».","I ask «Что ты делал вчера?» and answer: «Вчера я читал(а)».")}</li>
<li>${NT("Я говорю «не читал(а)»: «не» перед глаголом.","Men «не читал(а)» deyman: «не» feʼldan oldin.","I say «не читал(а)»: «не» before the verb.")}</li>
</ul>
${HD("h3","","Что делать дальше","Keyin nima qilish kerak","What to do next")}
<ol>
<li>${NT(`Повторите слова: «${tabN("voc")}» → «Учить» (10 минут в день).`,`Soʻzlarni takrorlang: «${tabN("voc")}» → «Oʻrganish» (kuniga 10 daqiqa).`,`Review the words: «${tabN("voc")}» → «Learn» (10 minutes a day).`)}</li>
<li>${NT("«Тренажёр» → «Микс»: 20 заданий; потом режимы по темам.","«Trenajyor» → «Aralash»: 20 ta topshiriq; keyin mavzu rejimlari.","«Trainer» → «Mix»: 20 tasks; then the modes by topic.")}</li>
<li>${NT(`«Упражнения»: обязательные — ${nR} (около ${mR} минут): ${reqNums}. Ключи — под каждым.`,`«Mashqlar»: majburiy — ${nR} ta (≈ ${mR} daqiqa): ${reqNums}. Kalitlar — har birining ostida.`,`«Exercises»: required — ${nR} (about ${mR} minutes): ${reqNums}. The keys are under each one.`)}</li>
<li>${NT("«Тест»: тест урока и «Формат ТРКИ» — без подсказок.","«Test»: dars testi va «TRKI formati» — maslahatsiz.","«Test»: the lesson test and the «TRKI format», without hints.")}</li></ol>
<div class="note"><b>${BT("Русская клавиатура","Rus klaviaturasi","Russian keyboard")}.</b> ${NT("В тренажёре и тесте нужные буквы есть на экране. Для упражнений в тетрадь клавиатура не нужна. Если хотите печатать, добавьте русскую клавиатуру: Настройки → Язык и ввод → Добавить клавиатуру → «Русский». Можно отвечать и устно.","Trenajyor va testda kerakli harflar ekranda bor. Daftarga mashqlar uchun klaviatura kerak emas. Yozmoqchi boʻlsangiz, rus klaviaturasini qoʻshing: Sozlamalar → Til va kiritish → Klaviatura qoʻshish → «Русский». Ogʻzaki ham javob berishingiz mumkin.","In the trainer and the test the letters you need are on the screen. For the notebook exercises you do not need a keyboard. If you want to type, add the Russian keyboard: Settings → Language and input → Add keyboard → «Русский». You can also answer aloud.")}</div>
<p>${NT(`Сейчас в уроке: ${pl(nW,"слово","слова","слов")}, ${pl(ALL.length,"упражнение","упражнения","упражнений")} (обязательных — ${nR}), ${pl(TESTN,"вопрос","вопроса","вопросов")} в тесте.`,`Darsda: ${nW} ta soʻz, ${ALL.length} ta mashq (majburiy — ${nR}), testda ${TESTN} ta savol.`,`In the lesson: ${nW} words, ${ALL.length} exercises (required — ${nR}), ${TESTN} questions in the test.`)}</p>
<p><button class="btn" data-go="voc">${BT("К словарю","Lugʻatga","To the words")}</button></p>`;
};
