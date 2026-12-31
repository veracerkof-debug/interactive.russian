/* Теория урока A2-11.2 «Чтобы» (модуль A2-11 «Потому что, чтобы, если»): функция (E) => HTML; вызывается при каждой отрисовке вкладки «Теория». Ступень Л2: теория — на родном языке (uz / en) с русскими примерами. */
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
// компактная таблица (пять столбцов на 390 px): меньше отступы и шрифт
const TBLC=(head,rows)=>{const st=' style="padding:7px 4px"';return `<div class="card tw" style="padding:6px 8px"><table style="font-size:14px">${head?`<tr>${head.map(h=>`<th${st}>${BT(h[0],h[1],h[2])}</th>`).join("")}</tr>`:""}${rows.map(r=>`<tr>${r.map(c=>cell(c).replace("<td",`<td${st}`)).join("")}</tr>`).join("")}</table></div>`};
const NOTE=(title,body)=>`<div class="note"><b>${/[?!]$/.test(title)?title:title+"."}</b> ${body}</div>`;
const nW=WORDS.length;
const nR=ALL.filter(e=>e.req).length,mR=ALL.filter(e=>e.req).reduce((a,e)=>a+(e.min||0),0);
const reqNums=ALL.filter(e=>e.req).map(e=>e.n).join(", ");
// слова «повторите» остаются во вкладке «Словарь» (теория короче)
const grid=`<div class="wg">${WORDS.filter(w=>w[4]===0).map(w=>`<div><b>${fmt(w[0])}</b>${ru?"":`<i>${esc(tl(w))}</i>`}</div>`).join("")}</div>`;
const dlg=DLG.map((d,i)=>`<h3>${fmt(nat(DLGT[i][0],DLGT[i][1],d.t))}</h3><div class="card dlg">${d.l.map(r=>`<p><span class="who">${r[0]}</span><span><span class="ru">${fmt(r[1])}</span>${trF(r[2],r[3])}</span></p>`).join("")}</div>`).join("");
const textB=`<div class="card"><h3 style="margin-top:0">${fmt(nat(L.textT[0],L.textT[1],TEXT.t))}</h3>${TEXT.s.map((s,i)=>`<p><span class="ru">${fmt(s)}</span>${trF(TEXT.u[i],TEXT.e[i])}</p>`).join("")}</div>`;
const goalRu=`Говорить о цели: «Зачем?» — «Чтобы…». «Я иду в аптеку, чтобы купить лекарство.» «Мы едем в Бухару, чтобы отдохнуть.» Сказать, чего один человек хочет от другого: «Я хочу, чтобы ты пришёл.» «Мама хочет, чтобы Алишер позвонил.»`;
const goalUz=`Maqsad haqida gapirish: «Зачем?» — «Чтобы…». «Я иду в аптеку, чтобы купить лекарство.» «Мы едем в Бухару, чтобы отдохнуть.» Bir kishi boshqasidan nimani xohlashini aytish: «Я хочу, чтобы ты пришёл.» «Мама хочет, чтобы Алишер позвонил.»`;
const goalEn=`To speak about a purpose: «Зачем?» — «Чтобы…». «Я иду в аптеку, чтобы купить лекарство.» «Мы едем в Бухару, чтобы отдохнуть.» To say what one person wants another person to do: «Я хочу, чтобы ты пришёл.» «Мама хочет, чтобы Алишер позвонил.»`;
const compUz=[`Oʻzbek tilida maqsad koʻpincha feʼldan oldin keladi: «dori sotib olish uchun dorixonaga boraman». Rus tilida maqsad keyin keladi: «Я иду в аптеку, чтобы купить лекарство». «Чтобы» — «uchun» ga oʻxshaydi, lekin feʼldan oldin turadi va oldida vergul boʻladi.`,`Oʻzbek tilida «sening kelishingni xohlayman» deymiz. Rus tilida bunday shakl yoʻq: «Я хочу, чтобы ты пришёл» — «чтобы» + «ты» + oʻtgan zamondagiga oʻxshash feʼl shakli. «Я хочу тебя прийти» deyish xato.`,`Oʻzbekcha «nega?» va «nima uchun?» — ikkalasi ham «почему?» yoki «зачем?» boʻla oladi. Ruscha ikkita savol bor: «почему?» — sabab (chunki), «зачем?» — maqsad (...ish uchun).`,`Rus tilida «для» + feʼl yoʻq: ✗ «Я иду в аптеку для купить» — ✓ «Я иду в аптеку, чтобы купить лекарство».`];
const compEn=[`In English the purpose comes after the main part: «I am going to the pharmacy to buy medicine». Russian does the same: «Я иду в аптеку, чтобы купить лекарство». «Чтобы» is like «in order to», and a comma stands before it.`,`In English we say «I want you to come». Russian cannot say «Я хочу тебя прийти». You need «чтобы», the second person, and a verb that looks like the past: «Я хочу, чтобы ты пришёл».`,`Uzbek «nega?» and «nima uchun?» can both mean «why?» or «what for?». Russian has two questions: «почему?» — the reason (because), «зачем?» — the purpose (in order to).`,`Do not use «для» before a verb: ✗ «Я иду в аптеку для купить» — ✓ «Я иду в аптеку, чтобы купить лекарство».`];
const compare=ru?"":NOTE(BT("Если сравнить с вашим языком","Ona tilingiz bilan solishtirsak","Compared with your language"),`<ul style="margin:6px 0 0 18px;padding:0">${(S.lang==="uz"?compUz:compEn).map(t=>`<li>${fmt(t)}</li>`).join("")}</ul>`);
const FORMULA_RU="Почему́? — потому́ что. Заче́м? — что́бы. Когда́? Е́сли? — когда́, е́сли.";
const FORMULA_TR_UZ="Почему́? = nega? — потому́ что = chunki. Заче́м? = nima uchun? — что́бы = ... uchun. Когда́? Е́сли? = qachon? agar? — когда́, е́сли = qachon, agar.";
const FORMULA_TR_EN="Почему́? = why? — потому́ что = because. Заче́м? = what for? — что́бы = in order to. Когда́? Е́сли? = when? if? — когда́, е́сли = when, if.";
return `<h1>${esc(nat(L.title.uz,L.title.en,L.title.ru))}</h1>
<div class="goal"><b>${BT("Цель урока","Darsning maqsadi","Aim of the lesson")}.</b> ${NT(goalRu,goalUz,goalEn)} ${NT(`Слова урока: вкладка «${tabN("voc")}».`,`Dars soʻzlari: «${tabN("voc")}» boʻlimi.`,`The words of the lesson: the «${tabN("voc")}» tab.`)}</div>
${HD("h2","part","Часть 1. Читаем","1-qism. Oʻqiymiz","Part 1. Reading")}${HD("h3","","Диалоги","Dialoglar","Dialogues")}${dlg}
${HD("h3","","Слова урока","Dars soʻzlari","Words of the lesson")}
${grid}
${HD("h3","","Как читать","Qanday oʻqiladi","How to read")}
<ul>
<li>${NT("«Чтобы» читается [што́бы]: «чт» — как [шт]. Ударение — на «что»: что́бы. В слове «зачем» ударение на конце: заче́м.","«Чтобы» [што́бы] deb oʻqiladi: «чт» — [шт] kabi. Urgʻu «что» da: что́бы. «Зачем» soʻzida urgʻu oxirida: заче́м.","«Чтобы» is read [што́бы]: «чт» sounds like [шт]. The stress is on «что»: что́бы. In «зачем» the stress is on the end: заче́м.")}</li>
<li>${NT("«Потому что» читается [патаму́ што]. «Что» после «потому» — тоже [што].","«Потому что» [патаму́ што] deb oʻqiladi. «Потому» dan keyingi «что» ham [што].","«Потому что» is read [патаму́ што]. The «что» after «потому» is also [што].")}</li>
</ul>
${HD("h3","","Текст","Matn","Text")}${textB}
${HD("h2","part","Часть 2. Правила","2-qism. Qoidalar","Part 2. The rules")}
${HD("h3","","1. Зачем? — чтобы","1. Зачем? — чтобы","1. Зачем? — чтобы")}
<div class="note"><b>${BT("Правило","Qoida","The rule")}.</b> ${fmt(FORMULA_RU)}${ru?"":trF(FORMULA_TR_UZ,FORMULA_TR_EN)}</div>
${P("«Зачем?» спрашивает о цели: для чего человек это делает. Отвечаем словом «чтобы» и глаголом.","«Зачем?» maqsad haqida soʻraydi: odam buni nima uchun qiladi. Javob «чтобы» soʻzi va feʼl bilan beriladi.","«Зачем?» asks about a purpose: what a person does it for. We answer with the word «чтобы» and a verb.")}
${TBL([["Вопрос","Savol","Question"],["Ответ","Javob","Answer"]],[
["Зачем ты идёшь в аптеку?","Чтобы купить лекарство."],
["Зачем ты учишь русский язык?","Чтобы работать в Ташкенте."],
["Зачем вы едете в Бухару?","Чтобы отдохнуть."],
["Зачем Нодира ходит на курсы?","Чтобы говорить свободно."]])}
${HD("h3","","2. Один человек: чтобы + глагол","2. Bitta odam: чтобы + feʼl","2. One person: чтобы + a verb")}
${P("Если делает один и тот же человек, второе слово «я», «он» не нужно. Порядок: действие, запятая, «чтобы» и глагол в начальной форме. Глагол после «чтобы» не меняется.","Agar ikkala harakatni bitta odam qilsa, ikkinchi «я», «он» soʻzi kerak emas. Tartib: harakat, vergul, «чтобы» va feʼl boshlangʻich shaklda. «Чтобы» dan keyingi feʼl oʻzgarmaydi, bosh gapdagi feʼl esa odamga qarab oʻzgaradi (я иду, Мария идёт, мы едем).","If the same person does both actions, you do not need a second «я» or «он». The order: the action, a comma, «чтобы» and the verb in the first form. The verb after «чтобы» does not change, but the verb in the main part does (я иду, Мария идёт, мы едем).")}
<div class="card"><p class="ru">${fmt("Я иду в аптеку, чтобы купить лекарство. Мария идёт в университет, чтобы сдать экзамен. Мы едем в Бухару, чтобы отдохнуть. Алишер идёт в парк, чтобы играть в футбол. Нодира покупает цветы, чтобы подарить маме.")}</p></div>
${P("Можно и так: «Чтобы купить лекарство, я иду в аптеку». Но чаще цель стоит после.","Shunday ham aytish mumkin: «Чтобы купить лекарство, я иду в аптеку». Lekin koʻpincha maqsad keyin keladi.","You can also say: «Чтобы купить лекарство, я иду в аптеку». But more often the purpose comes after.")}
${HD("h3","","3. Разные люди: я хочу, чтобы ты пришёл","3. Boshqa odam: я хочу, чтобы ты пришёл","3. Another person: я хочу, чтобы ты пришёл")}
${P("Если действие должен сделать другой человек, говорим: «хочу, чтобы» + кто + глагол в форме, как в прошедшем: пришёл, пришла, пришли. Форма зависит от того, кто делает: он — пришёл, она — пришла, вы и они — пришли.","Agar harakatni boshqa odam qilishi kerak boʻlsa: «хочу, чтобы» + kim + feʼl oʻtgan zamondagi kabi shaklda: пришёл, пришла, пришли. Shakl harakatni qiladigan odamga bogʻliq: u (erkak) — пришёл, u (ayol) — пришла, «вы» va ular — пришли. Maʼnosi esa kelajak: u keyin keladi.","If another person must do the action, say: «хочу, чтобы» + who + a verb that looks like the past: пришёл, пришла, пришли. The form depends on who does the action: he — пришёл, she — пришла, you (plural) and they — пришли. The meaning is the future: the person will come later.")}
${TBL([["Кто?","Kim?","Who?"],["Форма","Shakl","Form"],["Пример","Misol","Example"]],[
["ты (Ахмад)","пришёл","Ахмад, я хочу, чтобы ты пришёл."],
["ты (Нодира)","пришла","Нодира, я хочу, чтобы ты пришла."],
["вы","пришли","Мы хотим, чтобы вы пришли."],
["Алишер","позвонил","Мама хочет, чтобы Алишер позвонил."],
["Нодира","позвонила","Мама хочет, чтобы Нодира позвонила."]])}
${P("Сравните: «Я хочу прийти» — человек один. «Я хочу, чтобы ты пришёл» — два человека: я и ты.","Solishtiring: «Я хочу прийти» — odam bitta. «Я хочу, чтобы ты пришёл» — ikki odam: men va sen.","Compare: «Я хочу прийти» — one person. «Я хочу, чтобы ты пришёл» — two people: I and you.")}
${HD("h3","","4. «Чтобы» или «потому что»","4. «Чтобы» yoki «потому что»","4. «Чтобы» or «потому что»")}
${P("Посмотрите на вопрос. «Зачем?» — цель: «чтобы» и глагол. «Почему?» — причина: «потому что» и предложение с «я», «он», «мне».","Savolga qarang. «Зачем?» — maqsad: «чтобы» va feʼl. «Почему?» — sabab: «потому что» va gap («я», «он», «мне» bilan).","Look at the question. «Зачем?» — a purpose: «чтобы» and a verb. «Почему?» — a reason: «потому что» and a sentence with «я», «он», «мне».")}
${TBLC([["Вопрос","Savol","Question"],["Слово","Soʻz","Word"],["Пример","Misol","Example"]],[
["Зачем?","чтобы + глагол","Я иду в магазин, чтобы купить хлеб."],
["Почему?","потому что + предложение","Я иду в магазин, потому что мне нужен хлеб."]])}
${HD("h3","","5. Запятая и написание","5. Vergul va yozilishi","5. The comma and the spelling")}
${P("Перед «чтобы» ставим запятую. «Чтобы» пишем вместе, одним словом. «Что» и «чтобы» — разные слова: «Мы едем в Бухару, что отдохнуть» — ошибка.","«Чтобы» dan oldin vergul qoʻyiladi. «Чтобы» qoʻshib, bitta soʻz boʻlib yoziladi. «Что» va «чтобы» — har xil soʻzlar: «Мы едем в Бухару, что отдохнуть» — xato.","A comma stands before «чтобы». We write «чтобы» as one word. «Что» and «чтобы» are different words: «Мы едем в Бухару, что отдохнуть» is a mistake.")}
${compare}
${HD("h2","part","Часть 3. Образцы","3-qism. Namunalar","Part 3. Models")}
${MODELS.map(m=>`<div class="card"><p class="ru">${fmt(m.ru)}</p>${trF(m.uz,m.en)}</div>`).join("")}
${HD("h2","part","Часть 4. Проверьте себя","4-qism. Oʻzingizni tekshiring","Part 4. Check yourself")}
<ul>
<li>${NT("Я спрашиваю «Зачем?» и отвечаю: «Чтобы купить хлеб», «Чтобы отдохнуть».","Men «Зачем?» deb soʻrayman va javob beraman: «Чтобы купить хлеб», «Чтобы отдохнуть».","I ask «Зачем?» and answer: «Чтобы купить хлеб», «Чтобы отдохнуть».")}</li>
<li>${NT("Если человек один, после «чтобы» — начальная форма: «Я иду домой, чтобы отдохнуть».","Agar odam bitta boʻlsa, «чтобы» dan keyin — boshlangʻich shakl: «Я иду домой, чтобы отдохнуть».","If the person is the same, after «чтобы» comes the first form: «Я иду домой, чтобы отдохнуть».")}</li>
<li>${NT("Если люди разные, после «чтобы» — форма как в прошедшем: «Я хочу, чтобы ты пришёл (пришла)».","Agar odamlar har xil boʻlsa, «чтобы» dan keyin — oʻtgan zamondagi kabi shakl: «Я хочу, чтобы ты пришёл (пришла)».","If the people are different, after «чтобы» comes a form like the past: «Я хочу, чтобы ты пришёл (пришла)».")}</li>
<li>${NT("«Зачем?» — «чтобы», «Почему?» — «потому что». Перед «чтобы» ставлю запятую.","«Зачем?» — «чтобы», «Почему?» — «потому что». «Чтобы» dan oldin vergul qoʻyaman.","«Зачем?» — «чтобы», «Почему?» — «потому что». I put a comma before «чтобы».")}</li>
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
