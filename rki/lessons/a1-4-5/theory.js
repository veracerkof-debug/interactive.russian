/* Теория урока A1-4.5: функция (E) => HTML; вызывается при каждой отрисовке вкладки «Теория». Ступень Л1: родной язык + русские команды. */
LESSON.theory=function(E){
const {S,L,esc,fmt,nat,tl,trF,pl,WORDS,isCore,ALL,TESTN,tabN}=E;
const DLG=L.dlg,SIT=L.sit,TEXT=L.text,DLGT=L.dlgT,SITT=L.sitT,MODELS=L.models;
const ru=S.lang==="ru";
const NT=(a,b,c)=>ru?fmt(a):fmt(nat(b,c));   // длинный текст — только родной язык (русская строка — лишь в заголовках и командах)
const P=(a,b,c)=>`<p>${NT(a,b,c)}</p>`;
// заголовки и подписи: в режиме «Русский» — русские, иначе — только родной язык (на Л1 русский метаязык не показываем; русские команды — отдельно)
const BT=(a,b,c)=>NT(a,b,c),MT=NT;
const HD=(tag,cls,a,b,c)=>`<${tag}${cls?` class="${cls}"`:""}>${NT(a,b,c)}</${tag}>`;
// таблица: head — [ru,uz,en] столбцов; rows — [ячейка, …], ячейка — строка (русский материал) или [uz,en] (метаязык)
const TBL=(head,rows)=>`<div class="card tw"><table>${head?`<tr>${head.map(h=>`<th>${BT(h[0],h[1],h[2])}</th>`).join("")}</tr>`:""}${rows.map(r=>`<tr>${r.map(c=>typeof c==="string"?`<td class="ru">${fmt(c)}</td>`:`<td>${ru?"":esc(nat(c[0],c[1],""))}</td>`).join("")}</tr>`).join("")}</table></div>`;
const NOTE=(title,body)=>`<div class="note"><b>${title}${/[?!.]$/.test(title)?"":"."}</b> ${body}</div>`;
const nW=WORDS.length,nC=WORDS.filter(isCore).length;
const nR=ALL.filter(e=>e.req).length,mR=ALL.filter(e=>e.req).reduce((a,e)=>a+(e.min||0),0);
const reqNums=ALL.filter(e=>e.req).map(e=>e.n).join(", ");
const grid=`<div class="wg">${WORDS.filter(isCore).map(w=>`<div><b>${fmt(w[0])}</b>${ru?"":`<i>${esc(tl(w))}</i>`}</div>`).join("")}</div>`;
const gridX=`<div class="wg">${WORDS.filter(w=>!isCore(w)).map(w=>`<div><b>${fmt(w[0])}</b>${ru?"":`<i>${esc(tl(w))}</i>`}</div>`).join("")}</div>`;
const dlg=DLG.map((d,i)=>`<h3>${fmt(nat(DLGT[i][0],DLGT[i][1],d.t))}</h3><div class="card dlg">${d.l.map(r=>`<p><span class="who">${r[0]}</span><span><span class="ru">${fmt(r[1])}</span>${trF(r[2],r[3])}</span></p>`).join("")}</div>`).join("");
const sit=SIT.map((x,i)=>`<div class="card"><h3 style="margin-top:0">${fmt(nat(SITT[i][0],SITT[i][1],x.t))}</h3>${x.l.map(r=>`<p><span class="ru">${fmt(r[0])}</span>${trF(r[1],r[2])}</p>`).join("")}</div>`).join("");
const textB=`<div class="card"><h3 style="margin-top:0">${fmt(nat(L.textT[0],L.textT[1],TEXT.t))}</h3>${TEXT.s.map((s,i)=>`<p><span class="ru">${fmt(s)}</span>${trF(TEXT.u[i],TEXT.e[i])}</p>`).join("")}</div>`;
const HK=[["Кто? Что?","Kim? Nima?","Who? What?"],["Где?","Где?","Где?"]];
const goalRu=`Сказать, в каком доме и в какой квартире человек живёт и где он: в большом доме, в новой квартире, на тихой улице. Запомнить: прилагательное в форме «Где?» зависит от рода слова: он, оно — -ом; она — -ой.`;
const goalUz=`Odam qanday uyda va qanday kvartirada yashashini, qayerdaligini aytish: в большом доме, в новой квартире, на тихой улице. Esda tuting: «Где?» shaklidagi sifat soʻzning jinsiga bogʻliq: он, оно — -ом; она — -ой.`;
const goalEn=`To say in which house and in which flat a person lives and where he is: в большом доме, в новой квартире, на тихой улице. To remember: the adjective in the «Где?» form depends on the gender of the word: он, оно — -ом; она — -ой.`;
const compUz=[`Oʻzbek tilida sifat oʻzgarmaydi: «katta uyda», «katta kvartirada», «katta kafeda». Ruscha ikkala soʻz ham oʻzgaradi: «в большом доме», «в большой квартире», «в большом кафе». Sifatning oxiri otning jinsiga bogʻliq.`,`Oʻzbek tilida jins yoʻq, shuning uchun «-ом» yoki «-ой» ni tanlash qiyin. Qoida oddiy: ot — «он» yoki «оно» boʻlsa — «-ом», «она» boʻlsa — «-ой». Ot bilan birga yodlang: «в большом доме», «в новой школе».`,`«Qanday uyda?» — «в каком доме?»; «qanday kvartirada?» — «в какой квартире?».`];
const compEn=[`In English the adjective never changes: «in a big house», «in a big flat», «in a big café». In Russian both words change: «в большом доме», «в большой квартире», «в большом кафе». The ending of the adjective depends on the gender of the noun.`,`English has no gender for things, so choosing «-ом» or «-ой» is hard. The rule is simple: if the noun is «он» or «оно» — «-ом»; if it is «она» — «-ой». Learn them with the noun: «в большом доме», «в новой школе».`,`«In which house?» — «в каком доме?»; «in which flat?» — «в какой квартире?».`];
const compare=ru?"":NOTE(BT("Если сравнить с вашим языком","Ona tilingiz bilan solishtirsak","Compared with your language"),`<ul style="margin:6px 0 0 18px;padding:0">${(S.lang==="uz"?compUz:compEn).map(t=>`<li>${fmt(t)}</li>`).join("")}</ul>`);
const cmds=`<div class="card tw"><table>${[["Выберите","Tanlang","Choose"],["Вставьте","Qoʻying, yozing","Insert, fill in"],["Напишите","Yozing","Write"],["Ответьте","Javob bering","Answer"],["Соедините","Bogʻlang","Match, connect"],["Скажите","Ayting","Say"]].map(c=>`<tr><td class="ru"><b>${fmt(c[0])}</b></td><td>${ru?"":esc(nat(c[1],c[2]))}</td></tr>`).join("")}</table></div>`;
// какой? какая? какое? — три рода
// форма «Где?»: Кто? Что? → Где?
const prepTbl=TBL([HK[0],HK[1],["род","jins","gender"]],L.prepRows);
const endCard=`<div class="card" style="text-align:center"><p class="ru"><span class="mark">${fmt("он, оно → -ом")}</span> &nbsp; <span class="mark">${fmt("она → -ой")}</span></p><p class="ru">${fmt("в большом доме")} &nbsp; ${fmt("в новом кафе")} &nbsp; ${fmt("в новой квартире")}</p></div>`;
const adjOldTbl=TBL([["Какой?","Какой?","Какой?"],["он, оно: в … -ом","он, оно: в … -ом","он, оно: в … -ом"],["она: в … -ой","она: в … -ой","она: в … -ой"]],L.adjOldRows);
const adjTbl=TBL([["Какой?","Какой?","Какой?"],["он, оно: в … -ом","он, оно: в … -ом","он, оно: в … -ом"],["она: в … -ой","она: в … -ой","она: в … -ой"]],L.adjRows);
const excTbl=TBL([["Кто? Что?","Kim? Nima?","Who? What?"],["Где?","Где?","Где?"],["",""," "]],L.excRows.map(r=>[r[0],r[1],[r[2],r[3]]]));
const iiTbl=TBL([["Кто? Что?","Kim? Nima?","Who? What?"],["Где?","Где?","Где?"],["",""," "]],L.iiRows.map(r=>[r[0],r[1],[r[2],r[3]]]));
const zhitTbl=TBL([["Кто?","Kim?","Who?"],["жить","жить","жить"],["",""," "]],L.zhit.map(r=>[r[0],r[1],[r[2],r[3]]]));
return `<h1>${esc(nat(L.title.uz,L.title.en,L.title.ru))}</h1>
<div class="goal"><b>${BT("Цель урока","Darsning maqsadi","Aim of the lesson")}.</b> ${NT(goalRu,goalUz,goalEn)} ${NT(`Сначала выучите ${nC} основных слов, потом остальные (вкладка «${tabN("voc")}»).`,`Avval ${nC} ta asosiy soʻzni, keyin qolganlarini oʻrganing («${tabN("voc")}» boʻlimi).`,`First learn the ${nC} core words, then the rest (the «${tabN("voc")}» tab).`)}</div>
${HD("h2","part","Часть 1. Читаем","1-qism. Oʻqiymiz","Part 1. Reading")}${HD("h3","","Диалоги","Dialoglar","Dialogues")}${dlg}
${HD("h3","","Слова урока","Dars soʻzlari","Words of the lesson")}
${P("Это новые слова. Прилагательные отвечают на вопрос «какой?» — какой район, какой дом. Ещё два слова: «жить» и «район». Слова «большой, маленький, новый, старый, красивый, светлый, тёмный, удобный» вы знаете из урока A1-4.4. Сначала учите основные слова.","Bu yangi soʻzlar. Sifatlar «какой?» (qanday?) savoliga javob beradi — qanday tuman, qanday uy. Yana ikkita soʻz: «жить» va «район». «большой, маленький, новый, старый, красивый, светлый, тёмный, удобный» soʻzlarini A1-4.4 darsidan bilasiz. Avval asosiy soʻzlarni oʻrganing.","These are new words. Adjectives answer the question «какой?» (what kind?) — what kind of district, what kind of house. Two more words: «жить» and «район». The words «большой, маленький, новый, старый, красивый, светлый, тёмный, удобный» you know from lesson A1-4.4. Learn the core words first.")}
${P("Основные слова:","Asosiy soʻzlar:","Core words:")}${grid}
${P("Остальные слова — читаем и понимаем:","Qolgan soʻzlar — oʻqiymiz va tushunamiz:","The other words — we read and understand:")}${gridX}
${HD("h3","","Как читать","Qanday oʻqiladi","How to read")}
<ul>
<li>${NT("Ударение не двигается: но́вый → в но́вом, в но́вой; краси́вый → в краси́вом. Только «большо́й» и «како́й» — ударение на окончании: в большо́м, в большо́й, в како́м.","Urgʻu koʻchmaydi: но́вый → в но́вом, в но́вой; краси́вый → в краси́вом. Faqat «большо́й» va «како́й» da urgʻu oxirida: в большо́м, в большо́й, в како́м.","The stress does not move: но́вый → в но́вом, в но́вой; краси́вый → в краси́вом. Only «большо́й» and «како́й» have the stress on the ending: в большо́м, в большо́й, в како́м.")}</li>
<li>${NT("Безударные «-ом» и «-ой» читаются коротко: «в но́вом до́ме» ≈ [вно́вам до́ми]. Но пишем всегда -ом, -ой.","Urgʻusiz «-ом» va «-ой» qisqa aytiladi: «в но́вом до́ме» ≈ [вно́вам до́ми]. Yozishda esa har doim -ом, -ой.","Unstressed «-ом» and «-ой» are read short: «в но́вом до́ме» ≈ [vnóvam dómi]. But we always write -ом, -ой.")}</li>
<li>${NT("«Ё» всегда под ударением: зелёный, в зелёном парке, в зелёной комнате.","«Ё» doim urgʻuli: зелёный, в зелёном парке, в зелёной комнате.","«Ё» is always stressed: зелёный, в зелёном парке, в зелёной комнате.")}</li>
</ul>
${HD("h3","","Команды урока","Dars buyruqlari","Commands of the lesson")}
${P("В заданиях рядом с вашим языком стоит короткая русская команда. Новых команд сегодня нет: вы знаете все шесть. Повторим:","Topshiriqlarda ona tilingiz yonida qisqa ruscha buyruq turadi. Bugun yangi buyruq yoʻq: oltitasining hammasini bilasiz. Takrorlaymiz:","In the tasks, a short Russian command stands next to your language. There are no new commands today: you know all six. Let us repeat:")}${cmds}
${HD("h3","","Текст","Matn","Text")}${textB}
${HD("h2","part","Часть 2. Запоминаем","2-qism. Yodlaymiz","Part 2. Remembering")}
${HD("h3","","Повторим: «Где?» = в / на + -е","Takrorlaymiz: «Где?» = в / на + -е","Let us repeat: «Где?» = в / на + -е")}
${P("Вы уже знаете: «в доме», «в школе», «на улице», «на станции», «в общежитии», «в кафе». Слово в форме «Где?» стоит после «в» или «на». Теперь перед ним ещё одно слово — «какой?».","Siz allaqachon bilasiz: «в доме», «в школе», «на улице», «на станции», «в общежитии», «в кафе». «Где?» shaklidagi soʻz «в» yoki «на» dan keyin turadi. Endi uning oldida yana bitta soʻz bor — «какой?».","You already know: «в доме», «в школе», «на улице», «на станции», «в общежитии», «в кафе». The word in the «Где?» form comes after «в» or «на». Now there is one more word before it — «какой?».")}
${HD("h3","","Повторим: какой? какая? какое?","Takrorlaymiz: какой? какая? какое?","Let us repeat: какой? какая? какое?")}
${P("Прилагательное (какой? какая? какое?) вы изучили в уроке A1-4.4: большой дом, большая комната, большое окно. Сегодня — форма «Где?».","Sifat (какой? какая? какое?) A1-4.4 darsida oʻrganilgan: большой дом, большая комната, большое окно. Bugun — «Где?» shakli.","You learned the adjective (какой? какая? какое?) in lesson A1-4.4: большой дом, большая комната, большое окно. Today — the «Где?» form.")}
<p><a href="../a1-4-4/index.html">${NT("→ Урок A1-4.4","→ A1-4.4 darsi","→ Lesson A1-4.4")}</a></p>
${HD("h3","","Новое: в каком? в какой?","Yangilik: в каком? в какой?","New: в каком? в какой?")}
${P("После «в» или «на» прилагательное тоже меняется. Конец зависит от рода слова: он и оно — -ом; она — -ой.","«В» yoki «на» dan keyin sifat ham oʻzgaradi. Oxiri soʻzning jinsiga bogʻliq: он va оно — -ом; она — -ой.","After «в» or «на» the adjective changes too. The ending depends on the gender of the word: он and оно — -ом; она — -ой.")}
${prepTbl}
${endCard}
${NOTE(BT("Почему так","Nima uchun shunday","Why")+"?",MT("В русском языке прилагательное «подстраивается» под слово, к которому оно относится: тот же род, тот же падеж (форма «Где?»). Поэтому слов с -ом и -ой много, но выбирать просто: смотрим на род (он, она, оно). «Какой» тоже меняется: в каком доме, в какой квартире. Так сложилось в русском языке.","Rus tilida sifat oʻzi taalluqli soʻzga «moslashadi»: bir xil jins, bir xil shakl («Где?»). Shuning uchun -ом va -ой koʻp, lekin tanlash oson: jinsga qaraymiz (он, она, оно). «Какой» ham oʻzgaradi: в каком доме, в какой квартире. Rus tilida shunday boʻlib qolgan.","In Russian an adjective «adjusts» to the word it belongs to: the same gender, the same form («Где?»). So there are many words with -ом and -ой, but the choice is easy: look at the gender (он, она, оно). «Какой» changes too: в каком доме, в какой квартире. That is how Russian developed."))}
${HD("h3","","Вы знаете: 8 прилагательных","Siz bilasiz: 8 ta sifat","You know: 8 adjectives")}
${P("Слева слово в форме «Кто? Что?» (он), справа — две формы «Где?».","Chapda «Кто? Что?» shaklidagi soʻz (он), oʻngda — «Где?» ning ikki shakli.","On the left the word in the «Кто? Что?» form (он), on the right the two «Где?» forms.")}
${adjOldTbl}
${HD("h3","","Новые: 7 прилагательных","Yangi: 7 ta sifat","New: 7 adjectives")}
${adjTbl}
${HD("h3","","-у: в лесу, на мосту","-у: в лесу, на мосту","-у: в лесу, на мосту")}
${P("Слово лес, мост, берег, шкаф, пол в форме «Где?» кончается на -у. Но прилагательное перед ним — по-прежнему -ом (они — он).","Лес, мост, берег, шкаф, пол «Где?» shaklida -у bilan tugaydi. Lekin ularning oldidagi sifat baribir -ом (ular — он).","The words лес, мост, берег, шкаф, пол end in -у in the «Где?» form. But the adjective before them is still -ом (they are он).")}
${excTbl}
${HD("h3","","-ии и прилагательное","-ии va sifat","-ии and an adjective")}
${P("У слов на -ия и -ие в форме «Где?» конец -ии. Прилагательное перед ними — по роду: общежитие (оно) — -ом; станция, Россия (она) — -ой.","-ия va -ие bilan tugaydigan soʻzlar «Где?» shaklida -ии bilan tugaydi. Ularning oldidagi sifat jinsga qarab: общежитие (оно) — -ом; станция, Россия (она) — -ой.","Words ending in -ия and -ие end in -ии in the «Где?» form. The adjective before them follows the gender: общежитие (оно) — -ом; станция, Россия (она) — -ой.")}
${iiTbl}
${HD("h3","","в или на — как и раньше","в yoki на — avvalgidek","в or на — as before")}
${P("«В» и «на» не меняются от прилагательного: на тихой улице, на новой станции, в тихом районе, в новой аптеке. Прилагательные не выбирают «в» или «на».","«В» va «на» sifatdan oʻzgarmaydi: на тихой улице, на новой станции, в тихом районе, в новой аптеке. Sifatlar «в» yoki «на» ni tanlamaydi.","«В» and «на» do not change because of the adjective: на тихой улице, на новой станции, в тихом районе, в новой аптеке. The adjectives do not choose «в» or «на».")}
${HD("h3","","Новое слово: жить","Yangi soʻz: жить","New word: жить")}
${P("Вопрос о доме: «Где ты живёшь? В каком доме? В какой квартире?» Слово «жить» — готовая модель: учите формы вместе.","Uy haqidagi savol: «Где ты живёшь? В каком доме? В какой квартире?» «Жить» — tayyor model: shakllarni birga yodlang.","The question about a home: «Где ты живёшь? В каком доме? В какой квартире?» The word «жить» is a ready model: learn the forms together.")}
${zhitTbl}
${compare}
${HD("h3","","Пишем правильно","Toʻgʻri yozamiz","Writing correctly")}
<ul>
<li>${NT("«в большом доме» — три слова, пишем отдельно.","«в большом доме» — uchta soʻz, alohida yoziladi.","«в большом доме» — three words, written separately.")}</li>
<li>${NT("В слове «маленький» есть ь и в форме «Где?» тоже: «в маленьком доме», «в маленькой квартире».","«Маленький» soʻzida ь bor va «Где?» shaklida ham: «в маленьком доме», «в маленькой квартире».","The word «маленький» has ь, and it stays in the «Где?» form: «в маленьком доме», «в маленькой квартире».")}</li>
<li>${NT("В словах «тёмный», «зелёный» буква ё не меняется: «в тёмном лесу», «в зелёном парке».","«Тёмный», «зелёный» soʻzlarida ё oʻzgarmaydi: «в тёмном лесу», «в зелёном парке».","In the words «тёмный», «зелёный» the letter ё does not change: «в тёмном лесу», «в зелёном парке».")}</li>
<li>${NT("В конце: «в новом доме», «в новой квартире» — не «в новый доме», не «в новая квартире».","Oxirida: «в новом доме», «в новой квартире» — «в новый доме» yoki «в новая квартире» emas.","At the end: «в новом доме», «в новой квартире» — not «в новый доме», not «в новая квартире».")}</li>
<li>${NT("Имя в начале предложения — с заглавной: «Анна живёт в новой квартире.» В конце — точка.","Gap boshidagi ism — bosh harf bilan: «Анна живёт в новой квартире.» Oxirida — nuqta.","A name at the start of a sentence has a capital: «Анна живёт в новой квартире.» At the end — a full stop.")}</li>
</ul>
${HD("h3","","Ситуации","Vaziyatlar","Situations")}${sit}
${HD("h2","part","Часть 3. Расскажи о себе","3-qism. Oʻzingiz haqingizda gapiring","Part 3. Tell about yourself")}
${HD("h3","","Образцы","Namunalar","Models")}
${MODELS.map(m=>`<div class="card"><p class="ru">${fmt(m.ru)}</p>${trF(m.uz,m.en)}</div>`).join("")}
${HD("h3","","Как готовиться","Qanday tayyorlanish kerak","How to prepare")}
<ol>
<li>${NT("Скажите, где вы живёте: «Я живу в …» (город).","Qayerda yashashingizni ayting: «Я живу в …» (shahar).","Say where you live: «Я живу в …» (city).")}</li>
<li>${NT("Скажите, в каком доме или в какой квартире: «Я живу в большом доме», «в новой квартире».","Qanday uyda yoki kvartirada ekanligingizni ayting: «Я живу в большом доме», «в новой квартире».","Say in which house or flat: «Я живу в большом доме», «в новой квартире».")}</li>
<li>${NT("Скажите, где вы утром, днём и вечером: «Утром я в большой школе. Вечером я в красивом кафе».","Ertalab, kunduzi va kechqurun qayerdaligingizni ayting: «Утром я в большой школе. Вечером я в красивом кафе».","Say where you are in the morning, in the afternoon and in the evening: «Утром я в большой школе. Вечером я в красивом кафе».")}</li>
</ol>
${HD("h2","part","Часть 4. Проверьте себя","4-qism. Oʻzingizni tekshiring","Part 4. Check yourself")}
<ul>
<li>${NT("Я говорю «в большом доме», «в новом кафе», «в старом общежитии» (он, оно — -ом).","Men «в большом доме», «в новом кафе», «в старом общежитии» deyman (он, оно — -ом).","I say «в большом доме», «в новом кафе», «в старом общежитии» (он, оно — -ом).")}</li>
<li>${NT("Я говорю «в большой квартире», «в новой школе», «на тихой улице» (она — -ой).","Men «в большой квартире», «в новой школе», «на тихой улице» deyman (она — -ой).","I say «в большой квартире», «в новой школе», «на тихой улице» (она — -ой).")}</li>
<li>${NT("Я помню: в лесу, на мосту — прилагательное всё равно -ом: «в тёмном лесу», «на старом мосту».","Men eslayman: в лесу, на мосту — sifat baribir -ом: «в тёмном лесу», «на старом мосту».","I remember: в лесу, на мосту — the adjective is still -ом: «в тёмном лесу», «на старом мосту».")}</li>
<li>${NT("Я спрашиваю: «В каком доме?» (он, оно) и «В какой квартире?» (она).","Men soʻrayman: «В каком доме?» (он, оно) va «В какой квартире?» (она).","I ask: «В каком доме?» (он, оно) and «В какой квартире?» (она).")}</li></ul>
${HD("h3","","Что делать дальше","Keyin nima qilish kerak","What to do next")}
<ol>
<li>${NT(`Выучите слова: «${tabN("voc")}» → «Учить» (10 минут в день). Сначала ${nC} основных.`,`Soʻzlarni oʻrganing: «${tabN("voc")}» → «Oʻrganish» (kuniga 10 daqiqa). Avval ${nC} ta asosiy soʻz.`,`Learn the words: «${tabN("voc")}» → «Learn» (10 minutes a day). First the ${nC} core words.`)}</li>
<li>${NT("«Тренажёр» → «Микс»: 20 заданий; потом режимы по темам.","«Trenajyor» → «Aralash»: 20 ta topshiriq; keyin mavzu rejimlari.","«Trainer» → «Mix»: 20 tasks; then the modes by topic.")}</li>
<li>${NT(`«Упражнения»: обязательные — ${nR} (около ${mR} минут): ${reqNums}. Ключи — под каждым.`,`«Mashqlar»: majburiy — ${nR} ta (≈ ${mR} daqiqa): ${reqNums}. Kalitlar — har birining ostida.`,`«Exercises»: required — ${nR} (≈ ${mR} minutes): ${reqNums}. The key is under each one.`)}</li>
<li>${NT("«Тест»: тест урока и «Формат ТРКИ» — без подсказок.","«Test»: dars testi va «TRKI formati» — maslahatsiz.","«Test»: the lesson test and the «TRKI format», without hints.")}</li>
<li>${NT("Следующий урок модуля «Где?» продолжает эту тему.","«Где?» modulining keyingi darsi shu mavzuni davom ettiradi.","The next lesson of the module «Где?» continues this topic.")}</li></ol>
<div class="note"><b>${BT("Русская клавиатура","Rus klaviaturasi","Russian keyboard")}.</b> ${NT("В тренажёре и тесте нужные буквы есть на экране. Для упражнений в тетрадь клавиатура не нужна. Если хотите печатать, добавьте русскую клавиатуру: Настройки → Язык и ввод.","Trenajyor va testda kerakli harflar ekranda bor. Daftarga mashqlar uchun klaviatura kerak emas. Yozmoqchi boʻlsangiz, rus klaviaturasini qoʻshing: Sozlamalar → Til va kiritish.","In the trainer and the test the letters you need are on the screen. For notebook exercises you do not need a keyboard. If you want to type, add the Russian keyboard: Settings → Language and input.")}</div>
<p>${NT(`Сейчас в уроке: ${pl(nW,"слово","слова","слов")} (основных — ${nC}), ${pl(ALL.length,"упражнение","упражнения","упражнений")} (обязательных — ${nR}), ${pl(TESTN,"вопрос","вопроса","вопросов")} в тесте.`,`Darsda: ${nW} ta soʻz (asosiy — ${nC}), ${ALL.length} ta mashq (majburiy — ${nR}), testda ${TESTN} ta savol.`,`In the lesson: ${nW} words (core — ${nC}), ${ALL.length} exercises (required — ${nR}), ${TESTN} questions in the test.`)}</p>
<p><button class="btn" data-go="voc">${BT("К словарю","Lugʻatga","To the words")}</button></p>`;
};
