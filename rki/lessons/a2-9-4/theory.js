/* Теория урока A2-9.4 «Нести, везти, вести» (модуль A2-9 «Идти и ехать»): функция (E) => HTML; вызывается при каждой отрисовке вкладки «Теория». Ступень Л2: теория — на родном языке (uz / en) с русскими примерами. */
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
const goalRu=`Сказать, что вы несёте, кого и что вы везёте и кого ведёте: «Я несу сумку», «Водитель везёт детей в школу», «Мама ведёт сына за руку». Знать формы несу, везу, веду и нёс, вёз, вёл. Выбирать нужный глагол: в руках — нести, на транспорте — везти, за руку и пешком — вести.`;
const goalUz=`Nima koʻtarib ketayotganingizni, kimni yoki nimani olib ketayotganingizni va kimni yetaklab ketayotganingizni aytish: «Я несу сумку», «Водитель везёт детей в школу», «Мама ведёт сына за руку». несу, везу, веду va нёс, вёз, вёл shakllarini bilish. Kerakli feʼlni tanlash: qoʻlda — нести, transportda — везти, qoʻlidan ushlab va piyoda — вести.`;
const goalEn=`To say what you are carrying, whom or what you are taking by transport, and whom you are leading: «Я несу сумку», «Водитель везёт детей в школу», «Мама ведёт сына за руку». To know the forms несу, везу, веду and нёс, вёз, вёл. To choose the right verb: in the hands — нести, by transport — везти, by the hand and on foot — вести.`;
const compUz=[`Oʻzbek tilida koʻpincha bitta «olib bormoq» ishlatiladi: sumkani ham, bolani ham, yukni ham. Rus tilida uchta feʼl bor: qoʻlda — нести, transportda — везти, yetaklab yoki piyoda boshlab — вести.`,`Oʻzbekcha «yetaklamoq» — ruscha вести: «Мама ведёт сына за руку» = «Ona oʻgʻlini qoʻlidan yetaklab boryapti».`,`Oʻzbekcha -ni (sumkani, oʻgʻlini) — ruscha «что? кого?» shakli: сумку, сына. Feʼldan keyin soʻz oxiri oʻzgaradi: несу сумку, веду сына.`];
const compEn=[`English often says «take» for all three: «I take my son to school» — on foot, by car, by the hand. Russian chooses: нести — carry, везти — take by transport, вести — lead, take on foot.`,`English «carry» is нести; «lead» is вести; «drive» or «take by car, bus, taxi» is везти.`,`After these verbs the Russian word changes: несу сумку, веду сына (the form of «что? кого?»).`];
const compare=ru?"":NOTE(BT("Если сравнить с вашим языком","Ona tilingiz bilan solishtirsak","Compared with your language"),`<ul style="margin:6px 0 0 18px;padding:0">${(S.lang==="uz"?compUz:compEn).map(t=>`<li>${fmt(t)}</li>`).join("")}</ul>`);
const FORMULA_RU="Иду́, е́ду — сейчас, в одну сторону. Хожу́, е́зжу — всегда, туда́ и обра́тно. Пошёл, пое́хал — отпра́вился.";
const FORMULA_TR_UZ="Иду́, е́ду = hozir, bir tomonga. Хожу́, е́зжу = doim, borib-kelaman. Пошёл, пое́хал = yoʻlga chiqdi.";
const FORMULA_TR_EN="Иду́, е́ду = now, one direction. Хожу́, е́зжу = regularly, there and back. Пошёл, пое́хал = set off.";
return `<h1>${esc(nat(L.title.uz,L.title.en,L.title.ru))}</h1>
<div class="goal"><b>${BT("Цель урока","Darsning maqsadi","Aim of the lesson")}.</b> ${NT(goalRu,goalUz,goalEn)} ${NT(`Слова урока: вкладка «${tabN("voc")}».`,`Dars soʻzlari: «${tabN("voc")}» boʻlimi.`,`The words of the lesson: the «${tabN("voc")}» tab.`)}</div>
${HD("h2","part","Часть 1. Читаем","1-qism. Oʻqiymiz","Part 1. Reading")}${HD("h3","","Диалоги","Dialoglar","Dialogues")}${dlg}
${HD("h3","","Слова урока","Dars soʻzlari","Words of the lesson")}
${grid}
${HD("h3","","Как читать","Qanday oʻqiladi","How to read")}
<ul>
<li>${NT("Ударение: несу́, везу́, веду́, несу́т, везу́т, веду́т. Буква «ё» всегда под ударением: несёт, везёт, ведёт, нёс, вёз, вёл. В женском роде и во множественном числе — на окончании: несла́, везла́, вела́, несли́, везли́, вели́.","Urgʻu: несу́, везу́, веду́, несу́т, везу́т, веду́т. «ё» harfi doim urgʻuli: несёт, везёт, ведёт, нёс, вёз, вёл. Ayol jinsida va koʻplikda urgʻu oxirida: несла́, везла́, вела́, несли́, везли́, вели́.","Stress: несу́, везу́, веду́, несу́т, везу́т, веду́т. The letter «ё» is always stressed: несёт, везёт, ведёт, нёс, вёз, вёл. In the feminine and in the plural the stress is on the ending: несла́, везла́, вела́, несли́, везли́, вели́.")}</li>
<li>${NT("«В руках» читается вместе: в рука́х. «За руку» — за ру́ку.","«В руках» birga oʻqiladi: в рука́х. «За руку» — за ру́ку.","«В руках» is read together: в рука́х. «За руку» — за ру́ку.")}</li>
</ul>
${HD("h3","","Текст","Matn","Text")}${textB}
${HD("h2","part","Часть 2. Правила","2-qism. Qoidalar","Part 2. The rules")}
${HD("h3","","1. Три глагола: нести, везти, вести","1. Uchta feʼl: нести, везти, вести","1. Three verbs: нести, везти, вести")}
<div class="note"><b>${BT("Правило","Qoida","The rule")}.</b> ${fmt(FORMULA_RU)}${ru?"":trF(FORMULA_TR_UZ,FORMULA_TR_EN)}</div>
${P("«Иду» и «еду» — вы сами идёте или едете. Если вы идёте и держите вещь в руках, вы её несёте. Если вы едете на транспорте и берёте с собой вещь или человека, вы их везёте. Если вы идёте пешком с человеком и ведёте его за руку или показываете дорогу, вы его ведёте. Три глагола — тоже «сейчас, в одну сторону», как «иду» и «еду».","«Иду» va «еду» — oʻzingiz piyoda yoki transportda ketyapsiz. Piyoda ketayotib narsani qoʻlingizda tutsangiz — siz uni несёте (koʻtarib borasiz). Transportda ketayotib narsa yoki odamni oʻzingiz bilan olib borsangiz — siz ularni везёте. Piyoda odam bilan ketayotib uni qoʻlidan yetaklasangiz yoki yoʻl koʻrsatsangiz — siz uni ведёте. Uchala feʼl ham «hozir, bir tomonga», «иду» va «еду» kabi.","«Иду» and «еду» mean that you yourself walk or ride. If you walk and hold a thing in your hands, you несёте it (carry it). If you ride by transport and take a thing or a person with you, you везёте them. If you walk with a person and lead him by the hand or show the way, you ведёте him. The three verbs also mean «now, in one direction», like «иду» and «еду».")}
${TBL([["Глагол","Feʼl","Verb"],["Как?","Qanday?","How?"],["Пример","Misol","Example"]],[["нести",["в руках","qoʻlda","in the hands"],"Я несу сумку."],["везти",["на транспорте","transportda","by transport"],"Водитель везёт детей."],["вести",["за руку, пешком","qoʻlidan ushlab, piyoda","by the hand, on foot"],"Мама ведёт сына."]])}
${NOTE(BT("Почему так","Nima uchun shunday","Why"),NT("Слова рядом с глаголом подсказывают, какой он нужен: «в руках» — нести; «на такси», «на автобусе» или автобус, поезд, водитель — везти; «за руку», «пешком» — вести.","Feʼl yonidagi soʻzlar qaysi feʼl kerakligini koʻrsatadi: «в руках» — нести; «на такси», «на автобусе» yoki автобус, поезд, водитель — везти; «за руку», «пешком» — вести.","The words near the verb show which one you need: «в руках» — нести; «на такси», «на автобусе» or автобус, поезд, водитель — везти; «за руку», «пешком» — вести."))}
${HD("h3","","2. Формы: я несу, ты несёшь","2. Shakllar: я несу, ты несёшь","2. Forms: я несу, ты несёшь")}
${P("Окончания такие же, как у «идти»: иду, идёшь, идёт, идём, идёте, идут. Основа: нес-, вез-, вед-. Выучите таблицу готовой.","Oxirlar «идти» dagidek: иду, идёшь, идёт, идём, идёте, идут. Asos: нес-, вез-, вед-. Jadvalni tayyor holda yodlang.","The endings are the same as in «идти»: иду, идёшь, идёт, идём, идёте, идут. The stems: нес-, вез-, вед-. Learn the table as it is.")}
${TBL([["Кто?","Kim?","Who?"],["нести","нести","нести"],["везти","везти","везти"],["вести","вести","вести"]],[["я","несу","везу","веду"],["ты","несёшь","везёшь","ведёшь"],["он, она","несёт","везёт","ведёт"],["мы","несём","везём","ведём"],["вы","несёте","везёте","ведёте"],["они","несут","везут","ведут"]])}
${HD("h3","","3. Вчера: нёс, несла, несли","3. Kecha: нёс, несла, несли","3. Yesterday: нёс, несла, несли")}
${P("В прошедшем времени у «он» нет «-л» в словах нёс и вёз (но вёл — с «-л»). Запомните по три формы: он — она — они.","Oʻtgan zamonda «он» shaklida нёс va вёз soʻzlarida «-л» yoʻq (lekin вёл — «-л» bilan). Uchtadan shaklni yodlang: он — она — они.","In the past tense the form «он» has no «-л» in нёс and вёз (but вёл has «-л»). Remember three forms of each verb: он — она — они.")}
${TBL([["Кто?","Kim?","Who?"],["нести","нести","нести"],["везти","везти","везти"],["вести","вести","вести"]],[["он","нёс","вёз","вёл"],["она","несла","везла","вела"],["они","несли","везли","вели"]])}
${P("«Он» — мужчина, мальчик, водитель, автобус. «Она» — женщина, девочка. «Они» — несколько человек; так же говорят «мы» и «вы»: мы несли, вы вели.","«Он» — erkak, oʻgʻil bola, haydovchi, avtobus. «Она» — ayol, qiz bola. «Они» — bir necha kishi; «мы» va «вы» ham shunday: мы несли, вы вели.","«Он» — a man, a boy, a driver, a bus. «Она» — a woman, a girl. «Они» — several people; «мы» and «вы» go the same way: мы несли, вы вели.")}
${HD("h3","","4. Что? Кого? Куда?","4. Что? Кого? Куда?","4. Что? Кого? Куда?")}
${P("После этих глаголов стоит то, что несут, везут или ведут. Форма знакомая — «что? кого?»: сумка → сумку (-а → -у). Вещи мужского рода и мн. ч. не меняются: чемодан, цветы. У людей: сын → сына, дети → детей.","Bu feʼllardan keyin nima yoki kim olib ketilayotgani keladi. Shakl tanish — «что? кого?»: сумка → сумку (-а → -у). Erkak jinsidagi narsalar va koʻplik oʻzgarmaydi: чемодан, цветы. Odamlarda: сын → сына, дети → детей.","After these verbs comes what or whom you carry, take or lead. The form is familiar — «что? кого?»: сумка → сумку (-а → -у). Masculine things and plurals do not change: чемодан, цветы. People: сын → сына, дети → детей.")}
${TBL([["Слово → форма","Soʻz → shakl","Word → form"],["Пример","Misol","Example"]],[["сумка → сумку","Я несу сумку."],["чемодан → чемодан","Ахмад несёт чемодан."],["цветы → цветы","Нодира несёт цветы."],["сын → сына","Мама ведёт сына."],["дети → детей","Водитель везёт детей."],["туристы → туристов","Гид ведёт туристов."],["Саша → Сашу","Анна ведёт Сашу."]])}
${P("«Куда?» — в или на + знакомая форма: в школу, в парк, в музей, в аэропорт, на вокзал; «домой» — без предлога.","«Куда?» — в yoki на + tanish shakl: в школу, в парк, в музей, в аэропорт, на вокзал; «домой» — predlogsiz.","«Куда?» — в or на + the familiar form: в школу, в парк, в музей, в аэропорт, на вокзал; «домой» has no preposition.")}
${HD("h3","","5. Идти, ехать — нести, везти, вести","5. Идти, ехать — нести, везти, вести","5. Идти, ехать — нести, везти, вести")}
${TBL([["Как?","Qanday?","How?"],["Сам","Oʻzi","Alone"],["С вещью","Narsa bilan","With a thing"],["С человеком","Odam bilan","With a person"]],[[["пешком","piyoda","on foot"],"Я иду.","Я несу сумку.","Я веду брата."],[["на транспорте","transportda","by transport"],"Я еду.","Я везу сумку.","Я везу брата."]])}
${P("Одного человека можно «вести» или «везти»: «Я веду брата в школу» — пешком, за руку; «Я везу брата в школу» — на автобусе или на машине.","Bir odamni «вести» yoki «везти» mumkin: «Я веду брата в школу» — piyoda, qoʻlidan ushlab; «Я везу брата в школу» — avtobusda yoki mashinada.","One person can be «вести» or «везти»: «Я веду брата в школу» — on foot, by the hand; «Я везу брата в школу» — by bus or by car.")}
${compare}
${HD("h3","","Пишем правильно","Toʻgʻri yozamiz","Writing correctly")}
<ul>
<li>${NT("Пишем «ё»: несёт, везёт, ведёт, нёс, вёз, вёл. В книгах иногда печатают «е», но читают «ё».","«ё» yozamiz: несёт, везёт, ведёт, нёс, вёз, вёл. Kitoblarda baʼzan «е» bosiladi, lekin «ё» deb oʻqiladi.","We write «ё»: несёт, везёт, ведёт, нёс, вёз, вёл. In books «е» is sometimes printed, but it is read «ё».")}</li>
<li>${NT("Не путайте: он несёт — они несут; он везёт — они везут; он ведёт — они ведут.","Adashtirmang: он несёт — они несут; он везёт — они везут; он ведёт — они ведут.","Do not mix them up: он несёт — они несут; он везёт — они везут; он ведёт — они ведут.")}</li>
</ul>
${HD("h2","part","Часть 3. Образцы","3-qism. Namunalar","Part 3. Models")}
${MODELS.map(m=>`<div class="card"><p class="ru">${fmt(m.ru)}</p>${trF(m.uz,m.en)}</div>`).join("")}
${HD("h2","part","Часть 4. Проверьте себя","4-qism. Oʻzingizni tekshiring","Part 4. Check yourself")}
<ul>
<li>${NT("Я говорю: «Я несу сумку», «Водитель везёт детей», «Мама ведёт сына за руку».","Men aytaman: «Я несу сумку», «Водитель везёт детей», «Мама ведёт сына за руку».","I say: «Я несу сумку», «Водитель везёт детей», «Мама ведёт сына за руку».")}</li>
<li>${NT("Я знаю таблицу: несу, несёшь, несёт, несём, несёте, несут — и так же везу…, веду….","Men jadvalni bilaman: несу, несёшь, несёт, несём, несёте, несут — va xuddi shunday везу…, веду….","I know the table: несу, несёшь, несёт, несём, несёте, несут — and the same for везу…, веду….")}</li>
<li>${NT("Я знаю прошедшее: нёс, несла, несли; вёз, везла, везли; вёл, вела, вели.","Men oʻtgan zamonni bilaman: нёс, несла, несли; вёз, везла, везли; вёл, вела, вели.","I know the past: нёс, несла, несли; вёз, везла, везли; вёл, вела, вели.")}</li>
<li>${NT("Я выбираю глагол по подсказке: в руках — нести, на такси — везти, за руку — вести.","Men feʼlni signal boʻyicha tanlayman: в руках — нести, на такси — везти, за руку — вести.","I choose the verb by the signal: в руках — нести, на такси — везти, за руку — вести.")}</li>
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
