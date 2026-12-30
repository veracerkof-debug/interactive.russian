/* Теория урока A2-9.2 «Пойду, поеду; пошёл, поехал» (модуль A2-9 «Идти и ехать»): функция (E) => HTML; вызывается при каждой отрисовке вкладки «Теория». Ступень Л2: теория — на родном языке (uz / en) с русскими примерами. */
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
const goalRu=`Сказать, куда вы пойдёте или поедете, и куда пошли или поехали другие: «Завтра я пойду в кино», «Мы поедем в Бухару», «Алишер пошёл в школу», «Ахмад поехал в Бухару». Знать разницу: «пошёл» (отправился, его нет дома) и «ходил» (был там, сейчас он дома). Приглашать: «Пойдём! Поедем!»`;
const goalUz=`Qayerga piyoda yoki transportda borishingizni va boshqalar qayerga ketganini aytish: «Завтра я пойду в кино», «Мы поедем в Бухару», «Алишер пошёл в школу», «Ахмад поехал в Бухару». «Пошёл» (yoʻlga chiqdi, uyda yoʻq) va «ходил» (borib keldi) farqini bilish. Taklif qilish: «Пойдём! Поедем!»`;
const goalEn=`To say where you will go on foot or by transport and where other people went: «Завтра я пойду в кино», «Мы поедем в Бухару», «Алишер пошёл в школу», «Ахмад поехал в Бухару». To know the difference: «пошёл» (set off, he is not at home) and «ходил» (went and came back). To invite: «Пойдём! Поедем!»`;
const compUz=[`Oʻzbek tilida «boraman» piyoda ham, transportda ham: «bozorga boraman», «Buxoroga boraman». Rus tilida tanlaymiz: piyoda — пойду, transportda — поеду. «Пешком» yoki «на поезде, на автобусе» soʻzlariga qarang.`,`Oʻzbekcha «ketdi» rus tilida ikki xil: «пошёл» (u yoʻlga chiqdi, hozir uyda yoʻq) va «ходил» (borib keldi, uyda). Uyda boʻlmasa — «пошёл», qaytgan boʻlsa — «ходил».`,`Oʻzbek tilida «ketdi» jinsni koʻrsatmaydi. Rus tilida oʻtgan zamonda jins bor: он пошёл, она пошла, они пошли; он поехал, она поехала, они поехали.`];
const compEn=[`English says «I will go» for everything. Russian chooses by how you go: on foot — пойду, by transport — поеду. Look for «пешком» or «на поезде, на автобусе».`,`English «he went» can mean two things. Russian separates them: «пошёл» (he set off, he is not at home) and «ходил» (he went and came back, he is at home).`,`Russian past forms show gender: он пошёл, она пошла, они пошли; он поехал, она поехала, они поехали.`];
const compare=ru?"":NOTE(BT("Если сравнить с вашим языком","Ona tilingiz bilan solishtirsak","Compared with your language"),`<ul style="margin:6px 0 0 18px;padding:0">${(S.lang==="uz"?compUz:compEn).map(t=>`<li>${fmt(t)}</li>`).join("")}</ul>`);
const FORMULA_RU="Иду́, е́ду — сейчас, в одну сторону. Хожу́, е́зжу — всегда, туда́ и обра́тно. Пошёл, пое́хал — отпра́вился.";
const FORMULA_TR_UZ="Иду́, е́ду = hozir, bir tomonga. Хожу́, е́зжу = doim, borib-kelaman. Пошёл, пое́хал = yoʻlga chiqdi.";
const FORMULA_TR_EN="Иду́, е́ду = now, one direction. Хожу́, е́зжу = regularly, there and back. Пошёл, пое́хал = set off.";
return `<h1>${esc(nat(L.title.uz,L.title.en,L.title.ru))}</h1>
<div class="goal"><b>${BT("Цель урока","Darsning maqsadi","Aim of the lesson")}.</b> ${NT(goalRu,goalUz,goalEn)} ${NT(`Слова урока: вкладка «${tabN("voc")}».`,`Dars soʻzlari: «${tabN("voc")}» boʻlimi.`,`The words of the lesson: the «${tabN("voc")}» tab.`)}</div>
${HD("h2","part","Часть 1. Читаем","1-qism. Oʻqiymiz","Part 1. Reading")}${HD("h3","","Диалоги","Dialoglar","Dialogues")}${dlg}
${NOTE(BT("В узбекской семье","Oʻzbek oilasida","In an Uzbek family"),NT("Старших в семье часто навещают: ходят «к бабушке и дедушке». Поэтому в уроке «ходила к бабушке» и «поедем к бабушке и дедушке».","Oilada kattalarni tez-tez borib koʻrishadi: «buvi va bobonikiga» borishadi. Shuning uchun darsda «ходила к бабушке» va «поедем к бабушке и дедушке» bor.","People often visit the elders of the family: they go «to grandmother and grandfather». That is why the lesson has «ходила к бабушке» and «поедем к бабушке и дедушке»."))}
${HD("h3","","Слова урока","Dars soʻzlari","Words of the lesson")}
${grid}
${HD("h3","","Как читать","Qanday oʻqiladi","How to read")}
<ul>
<li>${NT("Ударение: пойду́, пое́ду, пошла́, пошли́, пое́хал, пое́хали. Буква «ё» читается как [о] и несёт ударение: пошёл, пойдёшь, пойдёт, пойдём.","Urgʻu: пойду́, пое́ду, пошла́, пошли́, пое́хал, пое́хали. «Ё» harfi [о] deb oʻqiladi va urgʻu oladi: пошёл, пойдёшь, пойдёт, пойдём.","Stress: пойду́, пое́ду, пошла́, пошли́, пое́хал, пое́хали. The letter «ё» is read as [o] and is always stressed: пошёл, пойдёшь, пойдёт, пойдём.")}</li>
</ul>
${HD("h3","","Текст","Matn","Text")}${textB}
${HD("h2","part","Часть 2. Правила","2-qism. Qoidalar","Part 2. The rules")}
${HD("h3","","1. Завтра: пойду, поеду","1. Завтра: пойду, поеду","1. Завтра: пойду, поеду")}
<div class="note"><b>${BT("Правило","Qoida","The rule")}.</b> ${fmt(FORMULA_RU)}${ru?"":trF(FORMULA_TR_UZ,FORMULA_TR_EN)}</div>
${P("«Иду́» и «е́ду» — это «сейчас»: я иду́ в парк. Когда мы говорим о плане, о завтрашнем дне, нужны другие глаголы: пойти и поехать (они отвечают на вопрос «что сделать?», как в A2-4). Пешком — пойду́, на транспорте — пое́ду.","«Иду́» va «е́ду» — «hozir»: я иду́ в парк. Reja, ertangi kun haqida gapirganda boshqa feʼllar kerak: пойти va поехать (ular «что сделать?» savoliga javob beradi, A2-4 dagidek). Piyoda — пойду́, transportda — пое́ду.","«Иду́» and «е́ду» mean «now»: я иду́ в парк. For a plan, for tomorrow, we need other verbs: пойти and поехать (they answer «что сделать?», as in A2-4). On foot — пойду́, by transport — пое́ду.")}
${TBL([["Кто?","Kim?","Who?"],["Пойти (пешком)","Пойти (piyoda)","Пойти (on foot)"],["Поехать (на транспорте)","Поехать (transportda)","Поехать (by transport)"]],[["я","пойду","поеду"],["ты","пойдёшь","поедешь"],["он, она","пойдёт","поедет"],["мы","пойдём","поедем"],["вы","пойдёте","поедете"],["они","пойдут","поедут"]])}
${P("Завтра я пойду в кино. Завтра мы поедем в Бухару на поезде.","Завтра я пойду в кино. Завтра мы поедем в Бухару на поезде.","Завтра я пойду в кино. Завтра мы поедем в Бухару на поезде.")}
${NOTE(BT("Почему так","Nima uchun shunday","Why"),NT("«Пойду» — не просто «по- + иду». Это готовая форма: запомните её вместе со всей таблицей. Окончания — как у настоящего времени: -у, -ёшь (-ешь), -ёт (-ет), -ём (-ем), -ёте (-ете), -ут.","«Пойду» — shunchaki «по- + иду» emas. Bu tayyor shakl: uni butun jadval bilan yodlang. Qoʻshimchalar hozirgi zamondagidek: -у, -ёшь (-ешь), -ёт (-ет), -ём (-ем), -ёте (-ете), -ут.","«Пойду» is not simply «по- + иду». It is a ready form: learn it with the whole table. The endings are like those of the present tense: -у, -ёшь (-ешь), -ёт (-ет), -ём (-ем), -ёте (-ете), -ут."))}
${HD("h3","","2. Пошёл, пошла, пошли; поехал, поехала, поехали","2. Пошёл, пошла, пошли; поехал, поехала, поехали","2. Пошёл, пошла, пошли; поехал, поехала, поехали")}
${P("Прошедшее время: человек отправился. Форма — по роду и числу: он пошёл, она пошла, они пошли.","Oʻtgan zamon: odam yoʻlga chiqdi. Shakl — jins va songa qarab: он пошёл, она пошла, они пошли.","The past tense: a person has set off. The form follows gender and number: он пошёл, она пошла, они пошли.")}
${TBL([["Кто?","Kim?","Who?"],["Пойти","Пойти","Пойти"],["Поехать","Поехать","Поехать"]],[["он","пошёл","поехал"],["она","пошла","поехала"],["они","пошли","поехали"]])}
${P("Алишер пошёл в школу. Нодира пошла в магазин. Нодира и Алишер пошли на рынок. Ахмад поехал в Бухару. Кейт поехала на вокзал.","Алишер пошёл в школу. Нодира пошла в магазин. Нодира и Алишер пошли на рынок. Ахмад поехал в Бухару. Кейт поехала на вокзал.","Алишер пошёл в школу. Нодира пошла в магазин. Нодира и Алишер пошли на рынок. Ахмад поехал в Бухару. Кейт поехала на вокзал.")}
${HD("h3","","3. Пошёл или ходил?","3. Пошёл или ходил?","3. Пошёл или ходил?")}
${TBL([["","",""],["Пошёл, поехал","Пошёл, поехал","Пошёл, поехал"],["Ходил, ездил","Ходил, ездил","Ходил, ездил"]],[[["Значит","Maʼnosi","Meaning"],["отправился: сейчас в пути или уже там","yoʻlga chiqdi: hozir yoʻlda yoki oʻsha yerda","set off: on the way now or already there"],["был там, сейчас дома","borib keldi","went and came back"]],[["Где сейчас?","Hozir qayerda?","Where now?"],"не дома","дома"]])}
${TBL(null,[["Алишер пошёл в кино. Алишера нет дома."],["Вчера Алишер ходил в кино. Сейчас он дома."],["Ахмад поехал в Бухару. Сейчас он в пути."],["Вчера Ахмад ездил в Бухару. Сейчас он дома."]])}
${P("Один раз — «пойду», много раз — «буду ходить»: Завтра я пойду в школу. Каждый день я буду ходить в школу.","Bir marta — «пойду», koʻp marta — «буду ходить»: Завтра я пойду в школу. Каждый день я буду ходить в школу.","One time — «пойду», many times — «буду ходить»: Завтра я пойду в школу. Каждый день я буду ходить в школу.")}
${HD("h3","","4. Пойдём! Поедем!","4. Пойдём! Поедем!","4. Пойдём! Поедем!")}
${P("Другу, подруге, брату: «Пойдём в парк!» «Поедем в Бухару!» Вежливо, на «вы»: «Давайте пойдём в музей.»","Doʻstga, dugonaga, akaga: «Пойдём в парк!» «Поедем в Бухару!» Hurmat bilan, «вы» ga: «Давайте пойдём в музей.»","To a friend, a sister, a brother: «Пойдём в парк!» «Поедем в Бухару!» Politely, to «вы»: «Давайте пойдём в музей.»")}
${P("«Куда?» — «в» или «на»: пойду в школу, поеду в Бухару, пойду на рынок, поеду на вокзал; «к»: пойду к бабушке.","«Куда?» — «в» yoki «на»: пойду в школу, поеду в Бухару, пойду на рынок, поеду на вокзал; «к»: пойду к бабушке.","«Куда?» — «в» or «на»: пойду в школу, поеду в Бухару, пойду на рынок, поеду на вокзал; «к»: пойду к бабушке.")}
${compare}
${HD("h3","","Пишем правильно","Toʻgʻri yozamiz","Writing correctly")}
<ul>
<li>${NT("Пишите «пойдёшь», «пойдёт», «пойдём», «пошёл» с буквой «ё»; в «пойду», «поеду» буквы «ё» нет. Окончание «-ёшь, -ёт, -ём, -ёте» — у «пойти», «-ешь, -ет, -ем, -ете» — у «поехать».","«пойдёшь», «пойдёт», «пойдём», «пошёл» ni «ё» harfi bilan yozing; «пойду», «поеду» da «ё» yoʻq. «-ёшь, -ёт, -ём, -ёте» — «пойти» da, «-ешь, -ет, -ем, -ете» — «поехать» da.","Write «пойдёшь», «пойдёт», «пойдём», «пошёл» with the letter «ё»; «пойду» and «поеду» have no «ё». The endings «-ёшь, -ёт, -ём, -ёте» belong to «пойти», «-ешь, -ет, -ем, -ете» to «поехать».")}</li>
<li>${NT("Мужчина про себя: «Я пошёл», женщина: «Я пошла». «Они пошли» — для двух и больше человек.","Erkak oʻzi haqida: «Я пошёл», ayol: «Я пошла». «Они пошли» — ikki va undan koʻp kishi uchun.","A man about himself: «Я пошёл», a woman: «Я пошла». «Они пошли» is for two or more people.")}</li>
</ul>
${HD("h2","part","Часть 3. Образцы","3-qism. Namunalar","Part 3. Models")}
${MODELS.map(m=>`<div class="card"><p class="ru">${fmt(m.ru)}</p>${trF(m.uz,m.en)}</div>`).join("")}
${HD("h2","part","Часть 4. Проверьте себя","4-qism. Oʻzingizni tekshiring","Part 4. Check yourself")}
<ul>
<li>${NT("Я говорю: «Завтра я пойду в кино», «Мы поедем в Бухару», «Ты пойдёшь?», «Они поедут на поезде».","Men aytaman: «Завтра я пойду в кино», «Мы поедем в Бухару», «Ты пойдёшь?», «Они поедут на поезде».","I say: «Завтра я пойду в кино», «Мы поедем в Бухару», «Ты пойдёшь?», «Они поедут на поезде».")}</li>
<li>${NT("Я выбираю: пешком — пойду, на поезде, на автобусе — поеду.","Men tanlayman: пешком — пойду, на поезде, на автобусе — поеду.","I choose: пешком — пойду, на поезде, на автобусе — поеду.")}</li>
<li>${NT("Я говорю: «Алишер пошёл в школу», «Нодира пошла в магазин», «Ахмад поехал в Бухару».","Men aytaman: «Алишер пошёл в школу», «Нодира пошла в магазин», «Ахмад поехал в Бухару».","I say: «Алишер пошёл в школу», «Нодира пошла в магазин», «Ахмад поехал в Бухару».")}</li>
<li>${NT("Я различаю: «пошёл» (его нет дома) и «ходил» (он уже дома).","Men farqlayman: «пошёл» (uyda yoʻq) va «ходил» (qaytdi).","I tell them apart: «пошёл» (he is not at home) and «ходил» (he came back).")}</li>
<li>${NT("Я приглашаю: «Пойдём в парк!», «Поедем в Бухару!»","Men taklif qilaman: «Пойдём в парк!», «Поедем в Бухару!»","I invite: «Пойдём в парк!», «Поедем в Бухару!»")}</li>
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
