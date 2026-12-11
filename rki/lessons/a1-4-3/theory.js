/* Теория урока A1-4.3: функция (E) => HTML; вызывается при каждой отрисовке вкладки «Теория». Ступень Л1: родной язык + русские команды. */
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
const NOTE=(title,body)=>`<div class="note"><b>${title}.</b> ${body}</div>`;
const nW=WORDS.length,nC=WORDS.filter(isCore).length;
const nR=ALL.filter(e=>e.req).length,mR=ALL.filter(e=>e.req).reduce((a,e)=>a+(e.min||0),0);
const reqNums=ALL.filter(e=>e.req).map(e=>e.n).join(", ");
const grid=`<div class="wg">${WORDS.filter(isCore).map(w=>`<div><b>${fmt(w[0])}</b>${ru?"":`<i>${esc(tl(w))}</i>`}</div>`).join("")}</div>`;
const gridX=`<div class="wg">${WORDS.filter(w=>!isCore(w)).map(w=>`<div><b>${fmt(w[0])}</b>${ru?"":`<i>${esc(tl(w))}</i>`}</div>`).join("")}</div>`;
const dlg=DLG.map((d,i)=>`<h3>${fmt(nat(DLGT[i][0],DLGT[i][1],d.t))}</h3><div class="card dlg">${d.l.map(r=>`<p><span class="who">${r[0]}</span><span><span class="ru">${fmt(r[1])}</span>${trF(r[2],r[3])}</span></p>`).join("")}</div>`).join("");
const sit=SIT.map((x,i)=>`<div class="card"><h3 style="margin-top:0">${fmt(nat(SITT[i][0],SITT[i][1],x.t))}</h3>${x.l.map(r=>`<p><span class="ru">${fmt(r[0])}</span>${trF(r[1],r[2])}</p>`).join("")}</div>`).join("");
const textB=`<div class="card"><h3 style="margin-top:0">${fmt(nat(L.textT[0],L.textT[1],TEXT.t))}</h3>${TEXT.s.map((s,i)=>`<p><span class="ru">${fmt(s)}</span>${trF(TEXT.u[i],TEXT.e[i])}</p>`).join("")}</div>`;
const H3=[["Кто? Что?","Kim? Nima?","Who? What?"],["Где?","Где?","Где?"],["Перевод","Tarjima","Translation"]];
const rowsOf=a=>a.map(r=>[r[0],`${r[1]}`.replace(/^/,""),[r[2],r[3]]]);
const inRows=rowsOf(L.iiList),nIn=rowsOf(L.inList),nNa=rowsOf(L.naList);
const goalRu=`Сказать, где человек и где место: в Италии, на лекции, в поликлинике. Запомнить: слова на -ия и -ие в форме «Где?» кончаются на -ии (Россия → в России). Выбрать «в» или «на» для 20 мест.`;
const goalUz=`Odam va joy qayerdaligini aytish: в Италии, на лекции, в поликлинике. Esda tuting: -ия va -ие bilan tugaydigan soʻzlar «Где?» shaklida -ии bilan tugaydi (Россия → в России). 20 ta joy uchun «в» yoki «на» ni tanlash.`;
const goalEn=`To say where a person is and where a place is: в Италии, на лекции, в поликлинике. To remember: words ending in -ия and -ие end in -ии in the «Где?» form (Россия → в России). To choose «в» or «на» for 20 places.`;
const compUz=[`Oʻzbek tilida hamma joyga «-da» qoʻshiladi: maktabda, koʻrgazmada, Italiyada. Ruscha ikkita narsa kerak: предлог («в» yoki «на») va soʻz oxiridagi -е yoki -ии: в школе, на выставке, в Италии.`,`«в» yoki «на» ni ona tilingiz tanlamaydi, rus tili tanlaydi: «на выставке», «на занятии», lekin «в школе». Har bir juftlikni bitta soʻz kabi yodlang.`,`«-da» ning oʻzi yetmaydi: «Откуда?» (qayerdan?) uchun «из» kerak: из Англии. «в Англии» — Angliyada, «из Англии» — Angliyadan.`,`«кафе», «метро», «кино» oʻzgarmaydi: в кафе, в метро, в кино.`];
const compEn=[`In English you say «in» or «at»: in Italy, at the lecture, at the exhibition. In Russian you need two things: the word «в» or «на», and the new ending -е or -ии: в школе, на выставке, в Италии.`,`Your own language does not choose «в» or «на» for you: «на выставке» = at the exhibition, «на занятии» = at work, but «в школе» = at school. Learn each pair as one unit.`,`One more word is needed for «from where?»: «из»: из Англии. «в Англии» = in England, «из Англии» = from England.`,`«кафе», «метро», «кино» do not change: в кафе, в метро, в кино.`];
const compare=ru?"":NOTE(BT("Если сравнить с вашим языком","Ona tilingiz bilan solishtirsak","Compared with your language"),`<ul style="margin:6px 0 0 18px;padding:0">${(S.lang==="uz"?compUz:compEn).map(t=>`<li>${fmt(t)}</li>`).join("")}</ul>`);
const cmds=`<div class="card tw"><table>${[["Выберите","Tanlang","Choose"],["Вставьте","Qoʻying, yozing","Insert, fill in"],["Напишите","Yozing","Write"],["Скажите","Ayting","Say"]].map(c=>`<tr><td class="ru"><b>${fmt(c[0])}</b></td><td>${ru?"":esc(nat(c[1],c[2]))}</td></tr>`).join("")}</table></div>`;
return `<h1>${esc(nat(L.title.uz,L.title.en,L.title.ru))}</h1>
<div class="goal"><b>${BT("Цель урока","Darsning maqsadi","Aim of the lesson")}.</b> ${NT(goalRu,goalUz,goalEn)} ${NT(`Сначала выучите ${nC} основных слов, потом остальные (вкладка «${tabN("voc")}»).`,`Avval ${nC} ta asosiy soʻzni, keyin qolganlarini oʻrganing («${tabN("voc")}» boʻlimi).`,`First learn the ${nC} core words, then the rest (the «${tabN("voc")}» tab).`)}</div>
${HD("h2","part","Часть 1. Читаем","1-qism. Oʻqiymiz","Part 1. Reading")}${HD("h3","","Диалоги","Dialoglar","Dialogues")}${dlg}
${HD("h3","","Слова урока","Dars soʻzlari","Words of the lesson")}
${P("Это страны, места в городе и несколько слов о делах и доме. Все эти слова нужны в форме «Где?»: «в Италии», «на выставке». Сначала учите основные слова.","Bu mamlakatlar, shahardagi joylar va ish bilan uy haqida bir nechta soʻz. Bularning hammasi «Где?» shaklida kerak: «в Италии», «на выставке». Avval asosiy soʻzlarni oʻrganing.","These are countries, places in a city and a few words about work and home. You need all of them in the «Где?» form: «в Италии», «на выставке». Learn the core words first.")}
${P("Основные слова:","Asosiy soʻzlar:","Core words:")}${grid}
${P("Остальные слова — читаем и понимаем:","Qolgan soʻzlar — oʻqiymiz va tushunamiz:","The other words — we read and understand:")}${gridX}
${HD("h3","","Как читать","Qanday oʻqiladi","How to read")}
<ul>
<li>${NT("Ударение (знак ́) не двигается: Ита́лия → в Ита́лии, ле́кция → на ле́кции.","Urgʻu (belgi ́) koʻchmaydi: Ита́лия → в Ита́лии, ле́кция → на ле́кции.","The stress (the mark ́) does not move: Ита́лия → в Ита́лии, ле́кция → на ле́кции.")}</li>
<li>${NT("Окончание -ии — два «и» подряд. Читаем ясно, два звука: Росси-и, Ита́ли-и.","-ии oxiri — ketma-ket ikkita «и». Aniq, ikki tovush bilan oʻqiymiz: Росси-и, Ита́ли-и.","The ending -ии is two «и» in a row. Read it clearly, two sounds: Росси-и, Ита́ли-и.")}</li>
<li>${NT("«в» и «на» читаем вместе со следующим словом, как одно слово: «в Ита́лии», «на ле́кции».","«в» va «на» ni keyingi soʻz bilan birga, bitta soʻz kabi oʻqiymiz: «в Ита́лии», «на ле́кции».","We read «в» and «на» together with the next word, like one word: «в Ита́лии», «на ле́кции».")}</li>
</ul>
${HD("h3","","Команды урока","Dars buyruqlari","Commands of the lesson")}
${P("В заданиях рядом с вашим языком стоит короткая русская команда. Сегодня — четыре команды:","Topshiriqlarda ona tilingiz yonida qisqa ruscha buyruq turadi. Bugun — toʻrtta buyruq:","In the tasks, a short Russian command stands next to your language. Today there are four commands:")}${cmds}
${HD("h3","","Текст","Matn","Text")}${textB}
${HD("h2","part","Часть 2. Запоминаем","2-qism. Yodlaymiz","Part 2. Remembering")}
${HD("h3","","Повторим: «Где?» = в / на + -е","Takrorlaymiz: «Где?» = в / на + -е","Let us repeat: «Где?» = в / на + -е")}
${P("Вы уже знаете: «в школе», «в парке», «на уроке». Обычное окончание в форме «Где?» — -е.","Siz allaqachon bilasiz: «в школе», «в парке», «на уроке». «Где?» shaklida odatdagi oxiri — -е.","You already know: «в школе», «в парке», «на уроке». The usual ending of the «Где?» form is -е.")}
${TBL(H3,[["школа","в школе",["maktabda","at school"]],["магазин","в магазине",["doʻkonda","in the shop"]],["больница","в больнице",["kasalxonada","in hospital"]],["Узбекистан","в Узбекистане",["Oʻzbekistonda","in Uzbekistan"]],["кафе","в кафе",["kafeda (oʻzgarmaydi)","at the café (no change)"]]])}
${HD("h3","","Новое: -ия и -ие → -ии","Yangilik: -ия va -ие → -ии","New: -ия and -ие → -ии")}
${P("Слова на -ия (страны, станция, лекция, экскурсия) и на -ие (общежитие) в форме «Где?» кончаются на -ии, не на -е.","-ия (mamlakatlar, станция, лекция, экскурсия) va -ие (общежитие) bilan tugaydigan soʻzlar «Где?» shaklida -е bilan emas, -ии bilan tugaydi.","Words ending in -ия (countries, станция, лекция, экскурсия) and -ие (общежитие) end in -ии in the «Где?» form, not in -е.")}
${TBL(H3,inRows)}
<div class="card" style="text-align:center"><p class="ru"><span class="mark">${fmt("-ия → -ии")}</span> &nbsp; <span class="mark">${fmt("-ие → -ии")}</span></p><p class="ru">${fmt("Россия → в России")} &nbsp; ${fmt("общежитие → в общежитии")}</p></div>
${NOTE(BT("Почему так","Nima uchun shunday","Why")+"?",MT("У большинства слов окончание «Где?» — -е: школа → в школе. А у слов на -ия и -ие окончание другое: -ии. Так сложилось в русском языке. Не пишите «в Россие»: это ошибка. Два «и» подряд — это нормально.","Koʻp soʻzlarda «Где?» oxiri — -е: школа → в школе. -ия va -ие bilan tugaydigan soʻzlarda esa oxiri boshqacha: -ии. Rus tilida shunday shakllangan. «в Россие» deb yozmang: bu xato. Ketma-ket ikkita «и» — normal.","Most words have the «Где?» ending -е: школа → в школе. Words ending in -ия and -ие have a different ending: -ии. That is how Russian developed. Do not write «в Россие»: it is a mistake. Two «и» in a row is normal."))}
${HD("h3","","Откуда? и Где?","Откуда? va Где?","Откуда? and Где?")}
${P("Форма та же, но слова разные: «в» — где, «из» — откуда.","Shakl bir xil, soʻzlar boshqa: «в» — qayerda, «из» — qayerdan.","The form is the same, the little words differ: «в» — where, «из» — from where.")}
${TBL([["Откуда?","Откуда?","Откуда?"],["Где?","Где?","Где?"]],[["из Англии","в Англии"],["из России","в России"],["из Италии","в Италии"]])}
${HD("h3","","в или на: 20 мест","в yoki на: 20 ta joy","в or на: 20 places")}
${P("Какое слово ставить — «в» или «на»? Точного правила нет: учите места парами. Вот 13 мест с «в»:","«в» yoki «на» — qaysi biri kerak? Aniq qoida yoʻq: joylarni juftlab yodlang. Mana «в» bilan 13 ta joy:","Which word to use — «в» or «на»? There is no exact rule: learn the places in pairs. Here are 13 places with «в»:")}
${TBL(H3,nIn)}
${P("И 7 мест с «на»:","Va «на» bilan 7 ta joy:","And 7 places with «на»:")}
${TBL(H3,nNa)}
${P("Подсказка: «в» — внутри закрытого места или в стране; «на» — события (урок, лекция, экскурсия), открытые места и станции (улица, концерт, завод, станция), а ещё выставка и занятие.","Maslahat: «в» — yopiq joy ichida yoki mamlakatda; «на» — tadbirlar (урок, лекция, экскурсия), ochiq joylar va stansiyalar (улица, концерт, завод, станция), shuningdek выставка va занятие.","A hint: «в» — inside a closed place or in a country; «на» — events (урок, лекция, экскурсия), open places and stops (улица, концерт, завод, станция), and also выставка and занятие.")}
${TBL([["Место","Joy","Place"],["Событие","Tadbir","Event"]],[["в школе","на уроке"],["в университете","на лекции"],["в Италии","на экскурсии"]])}
${compare}
${HD("h3","","Пишем правильно","Toʻgʻri yozamiz","Writing correctly")}
<ul>
<li>${NT("«в Италии» — два слова, пишем отдельно.","«в Италии» — ikkita soʻz, alohida yoziladi.","«в Италии» — two words, written separately.")}</li>
<li>${NT("Страны пишем с заглавной буквы: Россия, Англия, Италия.","Mamlakatlar bosh harf bilan yoziladi: Россия, Англия, Италия.","Countries are written with a capital letter: Россия, Англия, Италия.")}</li>
<li>${NT("В конце слова -ии: «в России», не «в Россие» и не «в Россия».","Soʻz oxirida -ии: «в России», «в Россие» yoki «в Россия» emas.","At the end of the word -ии: «в России», not «в Россие» and not «в Россия».")}</li>
<li>${NT("Имя в начале предложения — с заглавной: «Ахмад сейчас в Италии.» В конце — точка.","Gap boshidagi ism — bosh harf bilan: «Ахмад сейчас в Италии.» Oxirida — nuqta.","A name at the start of a sentence has a capital: «Ахмад сейчас в Италии.» At the end — a full stop.")}</li>
</ul>
${HD("h3","","Ситуации","Vaziyatlar","Situations")}${sit}
${HD("h2","part","Часть 3. Расскажи о себе","3-qism. Oʻzingiz haqingizda gapiring","Part 3. Tell about yourself")}
${HD("h3","","Образцы","Namunalar","Models")}
${MODELS.map(m=>`<div class="card"><p class="ru">${fmt(m.ru)}</p>${trF(m.uz,m.en)}</div>`).join("")}
${HD("h3","","Как готовиться","Qanday tayyorlanish kerak","How to prepare")}
<ol>
<li>${NT("Скажите, как вас зовут и откуда вы: «Меня зовут … Я из …».","Ismingiz va qayerdanligingizni ayting: «Меня зовут … Я из …».","Say what your name is and where you are from: «Меня зовут … Я из …».")}</li>
<li>${NT("Скажите, где вы сейчас: «Сейчас я в … / на …».","Hozir qayerdaligingizni ayting: «Сейчас я в … / на …».","Say where you are now: «Сейчас я в … / на …».")}</li>
<li>${NT("Скажите, где вы работаете или учитесь и где вы вечером.","Qayerda ishlashingiz yoki oʻqishingiz va kechqurun qayerdaligingizni ayting.","Say where you work or study and where you are in the evening.")}</li>
</ol>
${HD("h2","part","Часть 4. Проверьте себя","4-qism. Oʻzingizni tekshiring","Part 4. Check yourself")}
<ul>
<li>${NT("Я говорю «в Италии», «в Германии», «в России», «на станции», «на лекции», «в общежитии» (-ии).","Men «в Италии», «в Германии», «в России», «на станции», «на лекции», «в общежитии» (-ии) deyman.","I say «в Италии», «в Германии», «в России», «на станции», «на лекции», «в общежитии» (-ии).")}</li>
<li>${NT("Я говорю «в школе», «в парке», «в гостинице» (-е).","Men «в школе», «в парке», «в гостинице» (-е) deyman.","I say «в школе», «в парке», «в гостинице» (-е).")}</li>
<li>${NT("Я помню места с «на»: выставка, завод, станция, концерт, занятие, лекция, экскурсия.","Men «на» bilan keladigan joylarni eslayman: выставка, завод, станция, концерт, занятие, лекция, экскурсия.","I remember the places with «на»: выставка, завод, станция, концерт, занятие, лекция, экскурсия.")}</li>
<li>${NT("Я различаю «Откуда?» — «из Англии» и «Где?» — «в Англии».","Men «Откуда?» — «из Англии» va «Где?» — «в Англии» ni farqlayman.","I tell «Откуда?» — «из Англии» from «Где?» — «в Англии».")}</li>
<li>${NT("Я не меняю «кафе»: «в кафе».","Men «кафе» ni oʻzgartirmayman: «в кафе».","I do not change «кафе»: «в кафе».")}</li></ul>
${HD("h3","","Что делать дальше","Keyin nima qilish kerak","What to do next")}
<ol>
<li>${NT(`Выучите слова: «${tabN("voc")}» → «Учить» (10 минут в день). Сначала ${nC} основных.`,`Soʻzlarni oʻrganing: «${tabN("voc")}» → «Oʻrganish» (kuniga 10 daqiqa). Avval ${nC} ta asosiy soʻz.`,`Learn the words: «${tabN("voc")}» → «Learn» (10 minutes a day). First the ${nC} core words.`)}</li>
<li>${NT("«Тренажёр» → «Микс»: 20 заданий; потом режимы по темам.","«Trenajyor» → «Aralash»: 20 ta topshiriq; keyin mavzu rejimlari.","«Trainer» → «Mix»: 20 tasks; then the modes by topic.")}</li>
<li>${NT(`«Упражнения»: обязательные — ${nR} (около ${mR} минут): ${reqNums}. Ключи — под каждым.`,`«Mashqlar»: majburiy — ${nR} ta (≈ ${mR} daqiqa): ${reqNums}. Kalitlar — har birining ostida.`,`«Exercises»: required — ${nR} (≈ ${mR} minutes): ${reqNums}. The key is under each one.`)}</li>
<li>${NT("«Тест»: тест урока и «Формат ТРКИ» — без подсказок.","«Test»: dars testi va «TRKI formati» — maslahatsiz.","«Test»: the lesson test and the «TRKI format», without hints.")}</li>
<li>${NT("Следующий урок модуля «Где?» продолжает эту тему.","«Где?» modulining keyingi darsi shu mavzuni davom ettiradi.","The next lesson of the module «Где?» continues this topic.")}</li></ol>
<div class="note"><b>${BT("Русская клавиатура","Rus klaviaturasi","Russian keyboard")}.</b> ${NT("В тренажёре и тесте нужные буквы есть на экране. Для упражнений в тетрадь клавиатура не нужна. Если хотите печатать, добавьте русскую клавиатуру: Настройки → Язык и ввод → Добавить клавиатуру → «Русский». Можно отвечать и устно.","Trenajyor va testda kerakli harflar ekranda bor. Daftarga mashqlar uchun klaviatura kerak emas. Yozmoqchi boʻlsangiz, rus klaviaturasini qoʻshing: Sozlamalar → Til va kiritish → Klaviatura qoʻshish → «Русский». Ogʻzaki ham javob berish mumkin.","In the trainer and the test the needed letters are on the screen. For notebook exercises you do not need a keyboard. If you want to type, add a Russian keyboard: Settings → Language and input → Add keyboard → «Русский». You can also answer aloud.")}</div>
<p>${NT(`Сейчас в уроке: ${pl(nW,"слово","слова","слов")} (основных — ${nC}), ${pl(ALL.length,"упражнение","упражнения","упражнений")} (обязательных — ${nR}), ${pl(TESTN,"вопрос","вопроса","вопросов")} в тесте.`,`Darsda: ${nW} ta soʻz (asosiy — ${nC}), ${ALL.length} ta mashq (majburiy — ${nR}), testda ${TESTN} ta savol.`,`In the lesson: ${nW} words (core — ${nC}), ${ALL.length} exercises (required — ${nR}), ${TESTN} questions in the test.`)}</p>
<p><button class="btn" data-go="voc">${BT("К словарю","Lugʻatga","To the words")}</button></p>`;
};
