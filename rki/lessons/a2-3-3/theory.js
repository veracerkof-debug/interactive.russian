/* Теория урока A2-3.3 (итог модуля A2-3 «Кого? Что?»): функция (E) => HTML; вызывается при каждой отрисовке вкладки «Теория». Ступень Л2: теория — на родном языке (uz / en) с русскими примерами; русские инструкции — со словарём-переводом. */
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
// в сетке слов перевод показан только у новых слов (остальные — повторение)
const NEWK=["на неде'лю","че'рез неде'лю","неде'лю наза'д","на ско'лько?","весь день","неде'ля ·","библиоте'карь"];
const isNew=w=>NEWK.some(k=>w[0].indexOf(k)===0);
const grid=`<div class="wg">${WORDS.map(w=>`<div><b>${fmt(w[0])}</b>${ru||!isNew(w)?"":`<i>${esc(tl(w))}</i>`}</div>`).join("")}</div>`;
const dlg=DLG.map((d,i)=>`<h3>${fmt(nat(DLGT[i][0],DLGT[i][1],d.t))}</h3><div class="card dlg">${d.l.map(r=>`<p><span class="who">${fmt(r[0])}</span><span><span class="ru">${fmt(r[1])}</span>${trF(r[2],r[3])}</span></p>`).join("")}</div>`).join("");
const textB=`<div class="card"><h3 style="margin-top:0">${fmt(nat(L.textT[0],L.textT[1],TEXT.t))}</h3>${TEXT.s.map((s,i)=>`<p><span class="ru">${fmt(s)}</span>${trF(TEXT.u[i],TEXT.e[i])}</p>`).join("")}</div>`;

// единая формула модуля A2-3 («вижу книги, вижу друзей»), дословно
const FRM=`Вижу: неодушевлённое — как в именительном (книги, столы); одушевлённое — как в родительном (друзей, студентов).`;
const FRM_UZ=`Koʻraman: jonsiz narsa — именительный kabi (книги, столы); jonli — родительный kabi (друзей, студентов).`;
const FRM_EN=`I see: a thing — like the nominative (книги, столы); a person — like the genitive (друзей, студентов).`;
const CMD=[["Читайте","Oʻqing","Read"],["Выберите","Tanlang","Choose"],["Напишите","Yozing","Write"],["Соедините","Bogʻlang","Match"],["Найдите","Toping","Find"],["Исправьте","Tuzating","Correct"],["Закончите","Tugating","Finish"],["Составьте","Tuzing","Make (a sentence)"],["Ответьте","Javob bering","Answer"],["Спросите","Soʻrang","Ask"],["Расскажите","Gapirib bering","Tell"],["Поменяйтесь ролями","Rollarni almashtiring","Swap roles"],["Замените","Almashtiring","Replace"],["Смотрите","Qarang","Look at"],["Устно","Ogʻzaki","Orally"]];
const cmdT=`<div class="wg">${CMD.map(c=>`<div><b>${fmt(c[0])}</b>${ru?"":`<i>${esc(nat(c[1],c[2],""))}</i>`}</div>`).join("")}</div>`;
const goalRu="Сказать, когда: «в понедельник», «в 9 часов», «на неделю», «через 2 дня», «5 лет назад», «всю ночь». Повторить модуль «Кого? Что?»: «вижу книги, вижу друзей», «новые книги, новых друзей». Написать итоговый тест и «Формат ТРКИ».";
const goalUz="Vaqtni aytish (qachon?): «в понедельник», «в 9 часов», «на неделю», «через 2 дня», «5 лет назад», «всю ночь». «Кого? Что?» modulini takrorlash: «вижу книги, вижу друзей», «новые книги, новых друзей». Yakuniy test va «TRKI formati»ni topshirish.";
const goalEn="To say when: «в понедельник», «в 9 часов», «на неделю», «через 2 дня», «5 лет назад», «всю ночь». To review the module «Кого? Что?»: «вижу книги, вижу друзей», «новые книги, новых друзей». To take the final test and the «TRKI format».";
const compUz=["Oʻzbek tilida «kitoblarni» ham, «doʻstlarni» ham -ni bilan aytiladi. Rus tilida jonsiz va jonli ot boshqacha: «вижу книги», lekin «вижу друзей».","Oʻzbekcha «bir haftaga», «bir haftadan keyin», «bir hafta oldin» — qoʻshimcha bilan. Ruscha: «на неделю», «через неделю», «неделю назад» — predlog yoki «назад» bilan, soʻz oʻzgaradi."];
const compEn=["In English «books» and «friends» are the same: «I see books», «I see friends». In Russian a thing and a person are different: «вижу книги», but «вижу друзей».","English says «for a week», «in a week», «a week ago» — the noun does not change. In Russian the word changes: «на неделю», «через неделю», «неделю назад»; with a number — by the formula 1 · 2–4 · 5+."];
const compare=ru?"":NOTE(BT("Если сравнить с вашим языком","Ona tilingiz bilan solishtirsak","Compared with your language"),`<ul style="margin:6px 0 0 18px;padding:0">${(S.lang==="uz"?compUz:compEn).map(t=>`<li>${fmt(t)}</li>`).join("")}</ul>`);
return `<h1>${esc(nat(L.title.uz,L.title.en,L.title.ru))}</h1>
<div class="goal"><b>${BT("Цель урока","Darsning maqsadi","Aim of the lesson")}.</b> ${NT(goalRu,goalUz,goalEn)} ${NT(`Это итог модуля «Кого? Что?».`,`Bu «Кого? Что?» moduli yakuni.`,`This is the review of the module «Кого? Что?».`)}</div>
${HD("h2","part","Часть 1. Читаем","1-qism. Oʻqiymiz","Part 1. Reading")}${HD("h3","","Диалоги","Dialoglar","Dialogues")}${dlg}
${HD("h3","","Слова урока","Dars soʻzlari","Words of the lesson")}
${P("Новое: «на неделю», «через 2 дня», «неделю назад», «весь день, всю ночь», вопросы «на сколько?», «через сколько?», «как давно?», «как долго?». Остальное вы уже знаете (перевод — во вкладке «Слова»).","Yangi: «на неделю», «через 2 дня», «неделю назад», «весь день, всю ночь», «на сколько?», «через сколько?», «как давно?», «как долго?» savollari. Qolganini siz bilasiz (tarjimasi — «Lugʻat» boʻlimida).","New: «на неделю», «через 2 дня», «неделю назад», «весь день, всю ночь», the questions «на сколько?», «через сколько?», «как давно?», «как долго?». You already know the rest (the translations are in the «Words» tab).")}
${grid}
${HD("h3","","Команды по-русски","Ruscha buyruqlar","Commands in Russian")}
${cmdT}
${HD("h3","","Текст","Matn","Text")}${textB}
${HD("h2","part","Часть 2. Правила","2-qism. Qoidalar","Part 2. The rules")}
${HD("h3","","1. Когда? В понедельник, в 9 часов","1. Qachon? В понедельник, в 9 часов","1. When? В понедельник, в 9 часов")}
${P("Вопросы «Когда?» и «Во сколько?» — «в» и винительный падеж. Женский род: -а → -у, как в «вижу книгу»: в среду, в пятницу, в субботу. Другие дни не меняются. «Вторник» — «во вторник» (готовая форма).","«Когда?» va «Во сколько?» savollariga — «в» va tushum kelishigi (винительный). Ayol jinsi: -а → -у, «вижу книгу» kabi: в среду, в пятницу, в субботу. Boshqa kunlar oʻzgarmaydi. «Вторник» — «во вторник» (tayyor shakl).","To «Когда?» and «Во сколько?» we say «в» and the accusative. Feminine: -а → -у, as in «вижу книгу»: в среду, в пятницу, в субботу. The other days do not change. «Вторник» — «во вторник» (a ready form).")}
${TBL([["Вопрос","Savol","Question"],["Модель","Model","Model"],["Пример","Misol","Example"]],[["Когда?",["в + kun","в + the day"],"в понедельник · во вторник · в среду · в четверг · в пятницу · в субботу · в воскресенье"],["Во сколько?",["в + son + soat","в + number + hour"],"в час · в 2 часа · в 5 часов · в 12 часов"]])}
${HD("h3","","2. На сколько? Через сколько? Назад","2. На сколько? Через сколько? Назад","2. На сколько? Через сколько? Назад")}
${P("«На», «через» и «назад» — тоже винительный падеж. С числом слово меняется по формуле модуля «Сколько?»: 1 → стол; 2, 3, 4 → стола; 5 и больше → столов. Без числа: «неделю», «месяц», «год», «час», «минуту». Женский род: -а → -у, -я → -ю (минута → минуту, неделя → неделю).","«На», «через» va «назад» ham — tushum kelishigi. Son bilan soʻz «Сколько?» moduli formulasi boʻyicha oʻzgaradi: 1 → стол; 2, 3, 4 → стола; 5 va koʻp → столов. Sonsiz: «неделю», «месяц», «год», «час», «минуту». Ayol jinsi: -а → -у, -я → -ю (минута → минуту, неделя → неделю).","«На», «через» and «назад» also take the accusative. With a number the word changes by the formula of the module «Сколько?»: 1 → стол; 2, 3, 4 → стола; 5 and more → столов. Without a number: «неделю», «месяц», «год», «час», «минуту». Feminine: -а → -у, -я → -ю (минута → минуту, неделя → неделю).")}
${TBL([["Вопрос","Savol","Question"],["Модель","Model","Model"],["Пример","Misol","Example"]],[["На сколько?",["на + vaqt","на + time"],"на неделю · на месяц · на 2 дня · на 5 дней"],["Через сколько?",["через + vaqt","через + time"],"через час · через неделю · через 2 дня · через 5 дней"],["Как давно?",["vaqt + назад","time + назад"],"неделю назад · месяц назад · 2 года назад · 5 лет назад"]])}
${TBL([["Слово","Soʻz","Word"],["1 (вин.)","1 (tush.)","1 (acc.)"],["2, 3, 4","2, 3, 4","2, 3, 4"],["5+","5+","5+"]],[["день","день","дня","дней"],["неделя","неделю","недели","недель"],["месяц","месяц","месяца","месяцев"],["год","год","года","лет"],["час","час","часа","часов"],["минута","минуту","минуты","минут"]])}
${P("«Через» — о том, что будет: «через неделю я буду дома». «Назад» — о том, что было: «неделю назад я был дома». 11–14 — как 5+: «через 12 дней».","«Через» — kelasi zamon: «через неделю я буду дома». «Назад» — oʻtgan zamon: «неделю назад я был дома». 11–14 — 5+ kabi: «через 12 дней».","«Через» is the future: «через неделю я буду дома». «Назад» is the past: «неделю назад я был дома». 11–14 are like 5+: «через 12 дней».")}
${HD("h3","","3. Весь день, всю ночь","3. Весь день, всю ночь","3. Весь день, всю ночь")}
${P("«Как долго?» — без предлога: «весь день», «весь год», «всю ночь», «всю неделю», «всё утро». Это готовые формы: учим как слова.","«Как долго?» — predlogsiz: «весь день», «весь год», «всю ночь», «всю неделю», «всё утро». Bular tayyor shakllar: soʻz sifatida yodlaymiz.","«Как долго?» — with no preposition: «весь день», «весь год», «всю ночь», «всю неделю», «всё утро». These are ready forms: we learn them as words.")}
${HD("h3","","4. Итог модуля: вижу книги, вижу друзей","4. Modul yakuni: вижу книги, вижу друзей","4. Review of the module: вижу книги, вижу друзей")}
<div class="note"><b>${BT("Пра́вило","Qoida","The rule")}.</b> ${fmt(FRM)}${ru?"":`<br>${fmt(S.lang==="uz"?FRM_UZ:FRM_EN)}`}</div>
${TBL([["Неодушевлённое","Jonsiz","Things"],["Одушевлённое","Jonli","People"]],[["вижу книги · столы · окна · билеты","вижу друзей · студентов · людей · детей"],["новые книги · красивые платья","новых друзей · хороших студентов"]])}
${P("Прилагательные: неодушевлённое — «новые», «хорошие» (-ые, -ие); одушевлённое — «новых», «хороших» (-ых, -их).","Sifatlar: jonsiz — «новые», «хорошие» (-ые, -ие); jonli — «новых», «хороших» (-ых, -их).","Adjectives: a thing — «новые», «хорошие» (-ые, -ие); a person — «новых», «хороших» (-ых, -их).")}
${compare}
${HD("h2","part","Часть 3. Итог модуля «Кого? Что?»","3-qism. «Кого? Что?» moduli yakuni","Part 3. Review of the module «Кого? Что?»")}
${TBL([["Урок","Dars","Lesson"],["Тема","Mavzu","Topic"],["Модель","Model","Model"]],[["3.1",["Koʻraman: kitoblarni, doʻstlarni","I see: books, friends"],"Я вижу книги. Я жду друзей."],["3.2",["Qanday? Yangi kitoblar, yangi doʻstlar","Which? New books, new friends"],"новые книги · новых друзей"],["3.3",["Qachon? Vaqt — tushum kelishigida","When? Time in the accusative"],"в субботу · на неделю · через 2 дня · 5 лет назад"]])}
${HD("h2","part","Часть 4. Расскажите","4-qism. Gapirib bering","Part 4. Tell")}
${MODELS.map(m=>`<div class="card"><p class="ru">${fmt(m.ru)}</p>${trF(m.uz,m.en)}</div>`).join("")}
${HD("h2","part","Часть 5. Проверьте себя","5-qism. Oʻzingizni tekshiring","Part 5. Check yourself")}
<ul>
<li>${NT("Я могу сказать: «в понедельник», «в субботу», «в 9 часов», «во вторник».","Men ayta olaman: «в понедельник», «в субботу», «в 9 часов», «во вторник».","I can say: «в понедельник», «в субботу», «в 9 часов», «во вторник».")}</li>
<li>${NT("Я могу сказать: «на неделю», «через 2 дня», «5 лет назад», «всю ночь».","Men ayta olaman: «на неделю», «через 2 дня», «5 лет назад», «всю ночь».","I can say: «на неделю», «через 2 дня», «5 лет назад», «всю ночь».")}</li>
<li>${NT("Я знаю: «вижу книги», «вижу друзей», «новые книги», «новых друзей».","Men bilaman: «вижу книги», «вижу друзей», «новые книги», «новых друзей».","I know: «вижу книги», «вижу друзей», «новые книги», «новых друзей».")}</li>
</ul>
${HD("h3","","Что делать дальше","Keyin nima qilish kerak","What to do next")}
<ol>
<li>${NT(`Слова: «${tabN("voc")}» → «Учить». «Тренажёр» → «Микс»: 20 заданий.`,`Soʻzlar: «${tabN("voc")}» → «Oʻrganish». «Trenajyor» → «Aralash»: 20 ta topshiriq.`,`Words: «${tabN("voc")}» → «Learn». «Trainer» → «Mix»: 20 tasks.`)}</li>
<li>${NT(`«Упражнения»: обязательные — ${nR} (около ${mR} минут): ${reqNums}. Ключи — под каждым.`,`«Mashqlar»: majburiy — ${nR} ta (≈ ${mR} daqiqa): ${reqNums}. Kalitlar — har birining ostida.`,`«Exercises»: required — ${nR} (about ${mR} minutes): ${reqNums}. The keys are under each one.`)}</li>
<li>${NT(`«Тест»: тест урока (весь модуль) и «Формат ТРКИ» — сначала читайте текст, потом отвечайте, без подсказок.`,`«Test»: dars testi (butun modul boʻyicha) va «TRKI formati» — avval matnni oʻqing, keyin javob bering, maslahatsiz.`,`«Test»: the lesson test (on the whole module) and the «TRKI format» — read the text first, then answer, without hints.`)}</li></ol>
`;
};
