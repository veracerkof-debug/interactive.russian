/* Теория урока A1-9.5 (итог модуля A1-9 «Есть и нет»): функция (E) => HTML; вызывается при каждой отрисовке вкладки «Теория». Ступень Л2: теория — на родном языке (uz / en) с русскими примерами; русские инструкции — со словарём-переводом. */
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
const textB=`<div class="card"><h3 style="margin-top:0">${fmt(nat(L.textT[0],L.textT[1],TEXT.t))}</h3>${TEXT.s.map((s,i)=>`<p><span class="ru">${fmt(s)}</span>${trF(TEXT.u[i],TEXT.e[i])}</p>`).join("")}</div>`;


const FRM_RU=`По́сле «нет», «мно́го», «ма́ло», «ско́лько» и предло́гов — роди́тельный паде́ж: -а/-я (стол → стола́, брат → бра́та) · -ы/-и (кни́га → кни́ги, неде́ля → неде́ли) · -а/-я (окно́ → окна́)`;
const FRM_UZ=`«нет», «мно́го», «ма́ло», «ско́лько» va predloglardan keyin — qaratqich kelishigi (роди́тельный паде́ж): -а/-я (стол → стола́, брат → бра́та) · -ы/-и (кни́га → кни́ги, неде́ля → неде́ли) · -а/-я (окно́ → окна́)`;
const FRM_EN=`After «нет», «мно́го», «ма́ло», «ско́лько» and prepositions — the genitive case (роди́тельный паде́ж): -а/-я (стол → стола́, брат → бра́та) · -ы/-и (кни́га → кни́ги, неде́ля → неде́ли) · -а/-я (окно́ → окна́)`;
const CMD=[["Читайте","Oʻqing","Read"],["Выберите","Tanlang","Choose"],["Вставьте","Qoʻying","Insert"],["Напишите","Yozing","Write"],["Соедините","Bogʻlang","Match"],["Найдите","Toping","Find"],["Исправьте","Tuzating","Correct"],["Закончите","Tugating","Finish"],["Составьте","Tuzing","Make (a sentence)"],["Сравните","Solishtiring","Compare"],["Ответьте","Javob bering","Answer"],["Спросите","Soʻrang","Ask"],["Расскажите","Gapirib bering","Tell"],["Скажите","Ayting","Say"],["Повторите вслух","Ovoz chiqarib takrorlang","Repeat aloud"],["Поменяйтесь ролями","Rollarni almashtiring","Swap roles"],["правильный","toʻgʻri","correct"],["ошибка","xato","mistake"],["предложение","gap","sentence"],["в скобках","qavs ichida","in brackets"],["в паре","juftlikda","in pairs"],["устно","ogʻzaki","aloud"],["каждое слово — один раз","har bir soʻz — bir marta","each word — once"],["знак","belgi","sign"],["форма","shakl","form"],["карточка","kartochka","card"],["вопрос","savol","question"],["ответ","javob","answer"]];
const cmdT=`<div class="wg">${CMD.map(c=>`<div><b>${fmt(c[0])}</b>${ru?"":`<i>${esc(nat(c[1],c[2],""))}</i>`}</div>`).join("")}</div>`;
const goalRu="Сказать, что у вас есть и чего нет («У меня есть стол. У меня нет телевизора»), много или мало чего-то («много друзей, мало времени»), и использовать предлоги из, без, для, около, после. Рассказать о своём доме и вещах.";
const goalUz="Sizda nima bor va nima yoʻqligini aytish («У меня есть стол. У меня нет телевизора»), biror narsa koʻp yoki kamligini aytish («много друзей, мало времени») va из, без, для, около, после predloglarini ishlatish. Uyingiz va narsalaringiz haqida gapirib berish.";
const goalEn="To say what you have and what you do not have («У меня есть стол. У меня нет телевизора»), whether there is much or little of something («много друзей, мало времени»), and to use the prepositions из, без, для, около, после. To tell about your home and your things.";
const compUz=["Oʻzbek tilida «menda kitob bor» deymiz, ruscha — «у меня есть книга». Oʻzbekcha «menda kitob yoʻq», ruscha — «у меня нет книги»: «нет» dan keyin soʻz oʻzgaradi (книга → книги), oʻzbek tilida esa kelishik qoʻshimchasi qoʻshilmaydi.","«Koʻp suv» — «много воды», «kam vaqt» — «мало времени»: ruscha soʻz oʻzgaradi, oʻzbekcha esa kelishik qoʻshimchasi qoʻshilmaydi.","Oʻzbek tilida qoʻshimcha yoki soʻz keyin keladi (Samarqanddan, shakarsiz, doʻst uchun), ruscha predlog soʻzdan oldin turadi: из Самарканда, без сахара, для друга; soʻz esa oʻzgaradi."];
const compEn=["In English you say «I have a book»; in Russian — «у меня есть книга» (literally «by me there is a book»). «У меня нет книги» — after «нет» the word changes (книга → книги); in English it does not change.","«Much water» — «много воды», «little time» — «мало времени»: the Russian word changes after много, мало, сколько.","English puts the preposition before the word, and so does Russian: из Самарканда, без сахара, для друга, около школы, после урока — but the word after it changes."];
const compare=ru?"":NOTE(BT("Если сравнить с вашим языком","Ona tilingiz bilan solishtirsak","Compared with your language"),`<ul style="margin:6px 0 0 18px;padding:0">${(S.lang==="uz"?compUz:compEn).map(t=>`<li>${fmt(t)}</li>`).join("")}</ul>`);
const genNote=`<div class="note"><b>${BT("Пра́вило","Qoida","The rule")}.</b> ${NT(FRM_RU,FRM_UZ,FRM_EN)}</div>`;
return `<h1>${esc(nat(L.title.uz,L.title.en,L.title.ru))}</h1>
<div class="goal"><b>${BT("Цель урока","Darsning maqsadi","Aim of the lesson")}.</b> ${NT(goalRu,goalUz,goalEn)} ${NT(`Это итог модуля «Есть и нет». Все нужные формы даны здесь готовыми моделями (вкладка «${tabN("voc")}»).`,`Bu «Есть и нет» modulining yakuni. Kerakli shakllar bu yerda tayyor modellar bilan berilgan («${tabN("voc")}» boʻlimi).`,`This is the review of the module «Есть и нет». All the forms you need are given here as ready models (the «${tabN("voc")}» tab).`)}</div>
${HD("h2","part","Часть 1. Читаем","1-qism. Oʻqiymiz","Part 1. Reading")}${HD("h3","","Диалоги","Dialoglar","Dialogues")}${dlg}
${HD("h3","","Слова урока","Dars soʻzlari","Words of the lesson")}
${grid}
${HD("h3","","Как читать","Qanday oʻqiladi","How to read")}
<ul>
<li>${NT("Ударение: ма́ло, мно́го, ско́лько, о́коло, по́сле — запомните готовые слова. «До́ма» («Я до́ма», «о́коло до́ма») — одно слово, ударение везде на первом слоге.","Urgʻu: ма́ло, мно́го, ско́лько, о́коло, по́сле — tayyor soʻzlarni eslab qoling. «До́ма» («Я до́ма», «о́коло до́ма») bir xil yoziladi va aytiladi: urgʻu birinchi boʻgʻinda.","Stress: ма́ло, мно́го, ско́лько, о́коло, по́сле — remember the ready words. «До́ма» (Я до́ма) and «до́ма» (о́коло до́ма) are written and said the same way: stress on the first syllable.")}</li>
<li>${NT("«Есть» в «У меня есть …» — не «есть» (еда): я ем, он ест.","«Есть» — «у меня есть» da «bor» degani (yemoq emas).","«Есть» in «у меня есть» does not mean «to eat»: «есть» = «there is».")}</li>
</ul>
${HD("h3","","Команды по-русски","Ruscha buyruqlar","Commands in Russian")}
${P("В заданиях русская инструкция стоит первой, а перевод — ниже. Вот слова из инструкций этого урока.","Topshiriqlarda ruscha koʻrsatma birinchi, tarjimasi esa pastda turadi. Mana shu darsdagi koʻrsatmalarning soʻzlari.","In the tasks the Russian instruction comes first and the translation is below it. Here are the words of this lesson's instructions.")}
${cmdT}
${HD("h3","","Текст","Matn","Text")}${textB}
${HD("h2","part","Часть 2. Правила","2-qism. Qoidalar","Part 2. The rules")}
${HD("h3","","1. У меня есть … · у тебя есть …","1. У меня есть … · у тебя есть …","1. У меня есть … · у тебя есть …")}
${P("«У + кто» + есть + что: так говорят, когда у кого-то что-то есть. Слово после «есть» не меняется.","«У + kim» + есть + nima: «bor» degani. «Есть» dan keyingi soʻz oʻzgarmaydi.","«У + who» + есть + what: it means «there is» / «I have». The word after «есть» does not change.")}
${TBL([["Кто?","Kim?","Who?"],["Модель","Model","Model"]],[[["я · ты","men · sen","I · you"],"У меня есть ручка. У тебя есть ручка?"],[["он · она","u (erkak) · u (ayol)","he · she"],"У него есть телефон. У неё есть лампа."],[["мы · вы · они","biz · siz · ular","we · you · they"],"У нас есть чай. У вас есть чай? У них есть квартира."],[["имя","ism","a name"],"У Нодиры есть книга. У Алишера есть сумка."]])}
${NOTE(BT("Имена","Ismlar","Names"),MT("Имя после «у» тоже меняется: Нодира → у Нодиры, Алишер → у Алишера, Ахмад → у Ахмада, Анна → у Анны, Мария → у Марии. Так говорят — запомните как готовые модели. «Кейт» не меняется.","Ism ham «у» dan keyin oʻzgaradi: Нодира → у Нодиры, Алишер → у Алишера, Ахмад → у Ахмада, Анна → у Анны, Мария → у Марии. Tayyor model sifatida eslab qoling. «Кейт» oʻzgarmaydi.","A name also changes after «у»: Нодира → у Нодиры, Алишер → у Алишера, Ахмад → у Ахмада, Анна → у Анны, Мария → у Марии. Remember them as ready models. «Кейт» does not change."))}
${HD("h3","","2. У меня нет … · нет + форма","2. У меня нет … · нет + shakl","2. У меня нет … · нет + the form")}
${P("«Нет» — когда чего-то нет. После «нет» слово меняется.","«Нет» — «yoʻq». «Нет» dan keyin soʻz oʻzgaradi.","«Нет» means «there is not». After «нет» the word changes.")}
${genNote}
${TBL([["Начальная форма","Bosh shakl","First form"],["Нет + форма","Нет + shakl","Нет + the form"]],[["стол","нет стола"],["брат","нет брата"],["книга","нет книги"],["окно","нет окна"],["молоко","нет молока"]])}
${NOTE(BT("Пишем правильно","Toʻgʻri yozamiz","Writing correctly"),MT("После к, г, х пишем -и: книга → книги, ручка → ручки.","к, г, х dan keyin -и yoziladi: книга → книги, ручка → ручки.","After к, г, х we write -и: книга → книги, ручка → ручки."))}
${HD("h3","","3. Много, мало, сколько","3. Много, мало, сколько","3. Много, мало, сколько")}
${P("«Много» — большое количество, «мало» — небольшое, «сколько» — вопрос о количестве. После них — тот же падеж (родительный).","«Много» — koʻp, «мало» — kam, «сколько» — qancha. Ulardan keyin ham xuddi shu shakl.","«Много» — much, «мало» — little, «сколько» — how much. After them — the same case (the genitive).")}
${P("В заданиях: ● или ●● — мало, ●●●●●●●● и больше — много.","Topshiriqlarda: ● yoki ●● — kam, ●●●●●●●● va undan koʻp — koʻp.","In the tasks: ● or ●● — little, ●●●●●●●● and more — much.")}
${TBL([["Модель","Model","Model"]],[["У меня много друзей. У меня мало времени."],["Сколько воды? Много воды."],["У нас много чая и мало сахара. В комнате мало места."]])}
${NOTE(BT("Готовые слова","Tayyor soʻzlar","Ready words"),MT("Эти формы запомните целиком: воды, времени, денег, хлеба, чая, молока, сахара, друзей. Окончания множественного числа сейчас не учим.","Bu shakllarni butunlay eslab qoling: воды, времени, денег, хлеба, чая, молока, сахара, друзей. Koʻplik qoʻshimchalarini hozir oʻrganmaymiz.","Remember these forms whole: воды, времени, денег, хлеба, чая, молока, сахара, друзей. We do not study plural endings now."))}
${HD("h3","","4. Из, без, для, около, после","4. Из, без, для, около, после","4. Из, без, для, около, после")}
${P("Пять предлогов. После каждого — тот же родительный падеж.","Beshta predlog. Har birdan keyin xuddi shu shakl.","Five prepositions. After each — the same genitive case.")}
${TBL([["Предлог","Predlog","Preposition"],["Модель","Model","Model"]],[[["из","из = -dan","из = from"],"Ахмад из Самарканда. Кейт из Лондона."],[["без","без = -siz","без = without"],"Чай без сахара."],[["для","для = uchun","для = for"],"Чай для гостя. Подарок для друга."],[["около","около = yaqinida","около = near"],"Магазин около аптеки. Квартира около университета."],[["после","после = keyin","после = after"],"После урока я иду домой."]])}
${compare}
${HD("h2","part","Часть 3. Итог модуля","3-qism. Modul yakuni","Part 3. Module review")}
${P("Это весь модуль «Есть и нет» на одной странице. Формула — в части 2, правило 2.","Bu butun «Есть и нет» moduli bir sahifada. Formula — 2-qismda, 2-qoida.","This is the whole module «Есть и нет» on one page. The formula is in part 2, rule 2.")}
${TBL([["Тема","Mavzu","Topic"],["Модель","Model","Model"]],[[["есть","есть (bor)","есть (there is)"],"У меня есть стол."],[["нет + форма","нет + shakl","нет + the form"],"У меня нет стола."],[["много / мало / сколько","много / мало / сколько","много / мало / сколько"],"много воды · мало времени · сколько денег?"],[["из, без, для, около, после","из, без, для, около, после","из, без, для, около, после"],"из Самарканда · без сахара · для друга · около школы · после урока"]])}
${HD("h2","part","Часть 4. Расскажите о своей комнате","4-qism. Xonangiz haqida gapirib bering","Part 4. Tell about your room")}
${HD("h3","","Образцы","Namunalar","Models")}
${MODELS.map(m=>`<div class="card"><p class="ru">${fmt(m.ru)}</p>${trF(m.uz,m.en)}</div>`).join("")}
${HD("h2","part","Часть 5. Проверьте себя","5-qism. Oʻzingizni tekshiring","Part 5. Check yourself")}
<ul>
<li>${NT("Я могу сказать: «У меня есть …» и «У меня нет …».","Men «У меня есть …» va «У меня нет …» deya olaman.","I can say «У меня есть …» and «У меня нет …».")}</li>
<li>${NT("Я меняю слово после «нет», «много», «мало», «сколько» и предлогов.","Men «нет», «много», «мало», «сколько» va predloglardan keyin soʻzni oʻzgartiraman.","I change the word after «нет», «много», «мало», «сколько» and prepositions.")}</li>
<li>${NT("Я могу рассказать о своей комнате и своих вещах.","Men xonam va narsalarim haqida gapirib bera olaman.","I can tell about my room and my things.")}</li>
</ul>
${HD("h3","","Что делать дальше","Keyin nima qilish kerak","What to do next")}
<ol>
<li>${NT(`Повторите слова: «${tabN("voc")}» → «Учить» (10 минут в день).`,`Soʻzlarni takrorlang: «${tabN("voc")}» → «Oʻrganish» (kuniga 10 daqiqa).`,`Review the words: «${tabN("voc")}» → «Learn» (10 minutes a day).`)}</li>
<li>${NT("«Тренажёр» → «Микс»: 20 заданий; потом режимы по темам.","«Trenajyor» → «Aralash»: 20 ta topshiriq; keyin mavzu rejimlari.","«Trainer» → «Mix»: 20 tasks; then the modes by topic.")}</li>
<li>${NT(`«Упражнения»: обязательные — ${nR} (около ${mR} минут): ${reqNums}. Ключи — под каждым.`,`«Mashqlar»: majburiy — ${nR} ta (≈ ${mR} daqiqa): ${reqNums}. Kalitlar — har birining ostida.`,`«Exercises»: required — ${nR} (about ${mR} minutes): ${reqNums}. The keys are under each one.`)}</li>
<li>${NT("«Тест»: тест урока и «Формат ТРКИ» — без подсказок.","«Test»: dars testi va «TRKI formati» — maslahatsiz.","«Test»: the lesson test and the «TRKI format», without hints.")}</li></ol>
<p class="tr" style="display:block">${NT("Экранная клавиатура в заданиях на ввод — только нужные буквы.","Kiritish topshiriqlarida ekran klaviaturasida faqat kerakli harflar bor.","The on-screen keyboard in typing tasks has only the letters you need.")}</p>`;
};
