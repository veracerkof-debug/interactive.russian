/* Теория урока A2-11.3 «Если, когда» (модуль A2-11 «Потому что, чтобы, если»): функция (E) => HTML; вызывается при каждой отрисовке вкладки «Теория». Ступень Л2: теория — на родном языке (uz / en) с русскими примерами. */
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
const goalRu=`Говорить так: «Если будет дождь, я буду дома», «Если ты хочешь, приходи», «Когда я приду, я позвоню», «Когда Нодира пришла, Алишер спал». Выбрать слово: «если» — может быть, «когда» — точно. Ставить запятую между двумя предложениями. Спросить: «Когда ты придёшь?», «А если будет дождь?».`;
const goalUz=`Shart va vaqt haqida gapirish: «Если будет дождь, я буду дома», «Если ты хочешь, приходи», «Когда я приду, я позвоню», «Когда Нодира пришла, Алишер спал». Soʻzni tanlash: «если» — «ehtimol», «когда» — «aniq». Qismlar orasiga vergul qoʻyish. Soʻrash: «Когда ты придёшь?», «А если будет дождь?».`;
const goalEn=`To speak about a condition and about time: «Если будет дождь, я буду дома», «Если ты хочешь, приходи», «Когда я приду, я позвоню», «Когда Нодира пришла, Алишер спал». To choose the word: «если» means maybe, «когда» means for sure. To put a comma between the parts. To ask: «Когда ты придёшь?», «А если будет дождь?».`;
const compUz=[`Oʻzbek tilida shart koʻpincha feʼl oxiri bilan beriladi: «yomgʻir yogʻsa», «kelganimda». Rus tilida shart va vaqt alohida soʻz bilan aytiladi: «если» (agar), «когда» (qachon) — ularni tushirib boʻlmaydi.`,`Oʻzbek tilida «yomgʻir yogʻsa» da zamon shakli yoʻq. Rus tilida ertangi kun haqida feʼl kelasi zamonda boʻladi: «Если будет дождь», «Когда я приду».`,`Diqqat: «kelganimda», «uyda boʻlganimda» oʻtgan zamon shakliga oʻxshaydi (-gan), lekin ertangi kun haqida ruscha «когда»dan keyin kelasi zamon turadi: ✗ «Когда я пришёл, я позвоню» — ✓ «Когда я приду, я позвоню».`];
const compEn=[`In English the condition and the time are also separate words: «if», «when». The difference is the tense: English says «If it rains» (the present), Russian says «Если будет дождь» (the future).`,`In English «when» can also be a question, as in Russian: «Когда ты придёшь?» (When will you come?). Here «когда» joins two parts of a sentence: «Когда я приду, я позвоню».`,`Look out: in English «when I come» looks like the present. About tomorrow Russian needs the future after «когда»: ✗ «Когда я прихожу, я позвоню» — ✓ «Когда я приду, я позвоню».`];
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
<li>${NT("Ударение: если, когда, приду, придёшь, останусь, свободен, солнечно. Запятая — это пауза: «Если будет дождь, | я буду дома».","Urgʻu: если, когда, приду, придёшь, останусь, свободен, солнечно. «Придёшь» da «ё» doim urgʻuli. Vergul — pauza: «Если будет дождь, | я буду дома».","The stress: если, когда, приду, придёшь, останусь, свободен, солнечно. In «придёшь» the «ё» is always stressed. A comma is a pause: «Если будет дождь, | я буду дома».")}</li>
</ul>
${HD("h3","","Текст","Matn","Text")}${textB}
${HD("h2","part","Часть 2. Правила","2-qism. Qoidalar","Part 2. The rules")}
${HD("h3","","1. Если — условие","1. Если — shart","1. Если — a condition")}
<div class="note"><b>${BT("Правило","Qoida","The rule")}.</b> ${fmt(FORMULA_RU)}${ru?"":trF(FORMULA_TR_UZ,FORMULA_TR_EN)}</div>
${P("«Если» — это условие: так может быть, а может не быть. «Если будет дождь, я буду дома.» Мы не знаем, будет дождь или нет. Сигналы: «может быть», «не знаю». В первой части — «если», во второй — что будет тогда.","«Если» — shart: shunday boʻlishi ham, boʻlmasligi ham mumkin. «Если будет дождь, я буду дома» — yomgʻir yogʻadimi, yoʻqmi, bilmaymiz. Signallar: «может быть» (ehtimol), «не знаю» (bilmayman). Birinchi qismda — «если», ikkinchisida — shunda nima boʻlishi.","«Если» is a condition: it may be so, or it may not. «Если будет дождь, я буду дома.» We do not know if it will rain. Signals: «может быть» (maybe), «не знаю» (I do not know). The first part has «если», the second says what will be then.")}
<div class="card"><p class="ru">${fmt("Если будет дождь, мы будем дома. Если ты свободен, приходи. Если у меня будет время, я позвоню. Если ты хочешь, я помогу.")}</p></div>
${HD("h3","","2. Когда — время","2. Когда — vaqt","2. Когда — time")}
${P("«Когда» — это время: так точно было или точно будет. «Когда я приду, я позвоню.» Я знаю: я приду. «Когда Нодира пришла, Алишер спал.» Это было вчера. Сигналы: «вчера», «в шесть часов», «я знаю».","«Когда» — vaqt: bu aniq boʻlgan yoki aniq boʻladi. «Когда я приду, я позвоню» — kelishimni bilaman. «Когда Нодира пришла, Алишер спал» — bu kecha boʻlgan. Signallar: «вчера» (kecha), «в шесть часов» (soat oltida), «я знаю» (bilaman).","«Когда» is time: it was for sure, or it will be for sure. «Когда я приду, я позвоню.» I know that I will come. «Когда Нодира пришла, Алишер спал.» It was yesterday. Signals: «вчера» (yesterday), «в шесть часов» (at six o'clock), «я знаю» (I know).")}
<div class="card"><p class="ru">${fmt("Когда я приду, мы будем ужинать. Когда Ахмад придёт, мы будем пить чай. Когда Алишер пришёл, мама спала. Когда я буду дома, я позвоню.")}</p></div>
${HD("h3","","3. Если или когда?","3. Если yoki когда?","3. Если or когда?")}
${P("Спросите себя: это может быть или не быть — «если». Это точно: время, вчера, «я знаю» — «когда». Пока после «вчера» всегда «когда».","Oʻzingizdan soʻrang: bu boʻlishi yoki boʻlmasligi mumkin — «если». Bu aniq: vaqt, kecha, «я знаю» — «когда». Hozircha «вчера»dan keyin har doim «когда».","Ask yourself: it may be or may not be — «если». It is for sure: a time, yesterday, «я знаю» — «когда». For now, after «вчера» it is always «когда».")}
${TBL([["Если","Если","Если"],["Когда","Когда","Когда"]],[
[["ehtimol, aniq emas","maybe, not sure"],["aniq: vaqt yoki voqea","sure: a time or an event"]],
["Может быть, будет дождь.","Я знаю: в шесть часов я приду."],
["Если будет дождь, я буду дома.","Когда я приду, я позвоню."],
["Может быть, Ахмад придёт. Если Ахмад придёт, мы будем пить чай.","Вчера Нодира пришла. Когда Нодира пришла, Алишер спал."]])}
${HD("h3","","4. Какое время?","4. Qaysi zamon?","4. Which tense?")}
${P("Про завтра оба глагола стоят в будущем времени: «Если будет дождь, я буду дома. Когда я приду, я позвоню.» Про вчера оба глагола стоят в прошедшем времени: «Когда Нодира пришла, Алишер спал.» После «если» есть и настоящее время: «Если ты хочешь, приходи. Если ты свободен, приходи.»","Ertangi kun haqida — ikkala qismda kelasi zamon: «Если будет дождь, я буду дома. Когда я приду, я позвоню». Kecha haqida — ikkala qismda oʻtgan zamon: «Когда Нодира пришла, Алишер спал». «Если»da hozirgi zamon ham boʻladi: «Если ты хочешь, приходи. Если ты свободен, приходи».","About tomorrow — the future in both parts: «Если будет дождь, я буду дома. Когда я приду, я позвоню.» About yesterday — the past in both parts: «Когда Нодира пришла, Алишер спал.» With «если» there is also the present: «Если ты хочешь, приходи. Если ты свободен, приходи.»")}
${TBLC([["Кто?","Kim?","Who?"],["я","я","я"],["ты","ты","ты"],["он, она","он, она","он, она"]],[
["быть","буду","будешь","будет"],
["прийти","приду","придёшь","придёт"],
["пойти","пойду","пойдёшь","пойдёт"],
["позвонить","позвоню","позвонишь","позвонит"]])}
${P("Слова для завтра: «останусь, вернусь, приеду, помогу, встретимся». В «если» и «когда» не говорите «идёт»: «Если завтра будет дождь», а не «Если завтра идёт дождь».","Ertaga uchun soʻzlar: «останусь, вернусь, приеду, помогу, встретимся». «Если» va «когда»da «идёт» demang: «Если завтра будет дождь», «Если завтра идёт дождь» emas.","Words for tomorrow: «останусь, вернусь, приеду, помогу, встретимся». With «если» and «когда» do not say «идёт»: «Если завтра будет дождь», not «Если завтра идёт дождь».")}
${HD("h3","","5. Запятая и порядок частей","5. Vergul va qismlar tartibi","5. The comma and the order of the parts")}
${P("Между двумя предложениями всегда стоит запятая. Предложение с «если» или «когда» может стоять первым или вторым.","Ikki qism orasida har doim vergul turadi. «Если» yoki «когда» li qism birinchi yoki ikkinchi boʻlishi mumkin.","There is always a comma between the two parts. The part with «если» or «когда» can be first or second.")}
<div class="card"><p class="ru">${fmt("Если будет дождь, я буду дома. Я буду дома, если будет дождь. Когда я приду, я позвоню. Я позвоню, когда приду.")}</p></div>
${compare}
${HD("h2","part","Часть 3. Образцы","3-qism. Namunalar","Part 3. Models")}
${MODELS.map(m=>`<div class="card"><p class="ru">${fmt(m.ru)}</p>${trF(m.uz,m.en)}</div>`).join("")}
${HD("h2","part","Часть 4. Проверьте себя","4-qism. Oʻzingizni tekshiring","Part 4. Check yourself")}
<ul>
<li>${NT("Я говорю «если», когда не знаю: «Если будет дождь, я буду дома».","Men bilmasam, «если» deyman: «Если будет дождь, я буду дома».","I say «если» when I do not know: «Если будет дождь, я буду дома».")}</li>
<li>${NT("Я говорю «когда», когда знаю время: «Когда я приду, я позвоню». После «вчера» — «когда».","Vaqtni bilsam, «когда» deyman: «Когда я приду, я позвоню». «Вчера»dan keyin — «когда».","I say «когда» when I know the time: «Когда я приду, я позвоню». After «вчера» — «когда».")}</li>
<li>${NT("Я говорю про завтра в будущем времени: «будет», «приду», «пойду», «позвоню».","Ertaga haqida kelasi zamonda aytaman: «будет», «приду», «пойду», «позвоню».","I speak about tomorrow in the future: «будет», «приду», «пойду», «позвоню».")}</li>
<li>${NT("Между двумя частями я ставлю запятую.","Ikki qism orasiga vergul qoʻyaman.","I put a comma between the two parts.")}</li>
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
