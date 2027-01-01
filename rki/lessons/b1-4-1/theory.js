/* Теория урока B1-4.1 «Система: ход-/езд-/лет-/плыв-/нос-/вод-/вез-» (модуль B1-4 «Приставочные глаголы движения»): функция (E) => HTML; вызывается при каждой отрисовке вкладки «Теория». Ступень Л2: теория — на родном языке (uz / en) с русскими примерами. */
LESSON.theory=function(E){
const {S,L,esc,fmt,nat,tl,trF,pl,WORDS,ALL,TESTN,tabN}=E;
const DLG=L.dlg,SIT=L.sit,TEXT=L.text,DLGT=L.dlgT,SITT=L.sitT,MODELS=L.models;
const ru=S.lang==="ru";
const NT=(a,b,c)=>ru?fmt(a):fmt(nat(b,c));   // длинный текст — только родной язык (русская строка — лишь в заголовках и командах)
const P=(a,b,c)=>`<p>${NT(a,b,c)}</p>`;
const BT=(a,b,c)=>NT(a,b,c),MT=NT;
const HD=(tag,cls,a,b,c)=>`<${tag}${cls?` class="${cls}"`:""}>${NT(a,b,c)}</${tag}>`;
// таблица: head — [ru,uz,en] столбцов; rows — [ячейка, …], ячейка — строка (русский материал), [uz,en] (метаязык) или [ru,uz,en]
const cell=(c,st)=>typeof c==="string"?`<td class="ru"${st}>${fmt(c)}</td>`:c.length===3?`<td${st}>${ru?fmt(c[0]):fmt(nat(c[1],c[2],""))}</td>`:`<td${st}>${ru?"":fmt(nat(c[0],c[1],""))}</td>`;
const TBL=(head,rows,compact=1)=>{const st=compact?' style="padding:5px 2px"':"";return `<div class="card tw"${compact?' style="padding:4px 4px"':""}><table${compact?` style="font-size:${compact===2?12:12.5}px"`:""}>${head?`<tr>${head.map(h=>`<th${st}>${BT(h[0],h[1],h[2])}</th>`).join("")}</tr>`:""}${rows.map(r=>`<tr>${r.map(c=>cell(c,st)).join("")}</tr>`).join("")}</table></div>`};
const NOTE=(title,body)=>`<div class="note"><b>${/[?!]$/.test(title)?title:title+"."}</b> ${body}</div>`;
const nW=WORDS.length;
const nR=ALL.filter(e=>e.req).length,mR=ALL.filter(e=>e.req).reduce((a,e)=>a+(e.min||0),0);
const reqNums=ALL.filter(e=>e.req).map(e=>e.n).join(", ");
// слова «повторите» остаются во вкладке «Словарь» (теория короче)
const grid=`<div class="wg">${WORDS.filter(w=>w[4]===0).map(w=>`<div><b>${fmt(w[0])}</b>${ru?"":`<i>${esc(tl(w).replace(/\s*\(.*\)\s*$/,""))}</i>`}</div>`).join("")}</div>`;
const dlg=DLG.map((d,i)=>`<h3>${fmt(nat(DLGT[i][0],DLGT[i][1],d.t))}</h3><div class="card dlg">${d.l.map(r=>`<p><span class="who">${r[0]}</span><span><span class="ru">${fmt(r[1])}</span>${trF(r[2],r[3])}</span></p>`).join("")}</div>`).join("");
const textB=`<div class="card"><h3 style="margin-top:0">${fmt(nat(L.textT[0],L.textT[1],TEXT.t))}</h3>${TEXT.s.map((s,i)=>`<p><span class="ru">${fmt(s)}</span>${trF(TEXT.u[i],TEXT.e[i])}</p>`).join("")}</div>`;
const goalRu=`Понимать систему глаголов движения: восемь пар «однонаправленный — многократный». Выбирать по смыслу: «сейчас, в одну сторону» — идёт; «всегда, туда и обратно» — ходит. Знать, что несёт, везёт и ведёт.`;
const goalUz=`Harakat feʼllari tizimini tushunish: sakkiz juft «bir tomonga — takroriy». Maʼnoga qarab tanlash: «hozir, bir tomonga» — идёт; «doim, borib-kelish» — ходит. Nima несёт (qoʻlda), везёт (transportda), ведёт (yetaklab) ekanini bilish.`;
const goalEn=`To understand the system of motion verbs: eight pairs «one direction — repeated». To choose by meaning: «now, one direction» — идёт; «always, there and back» — ходит. To know what несёт (carries), везёт (takes by vehicle) and ведёт (leads).`;
const compUz=[`Oʻzbek tilida bu farq asosan tuslanish bilan beriladi: «Men hozir ishga boryapman» va «Men har kuni ishga boraman» — bitta feʼl (bormoq). Rus tilida ikkita feʼl bor: иду́ (hozir, bir tomonga) — хожу́ (har kuni, borib-kelish). Shakl ikkala tilda ham signalga bogʻliq: «hozir» — иду́, «har kuni» — хожу́.`,`Ruscha «нести / везти / вести» oʻzbekchada «olib bormoq» soʻzi bilan beriladi. Rus tilida esa uchta feʼl bor: qoʻlda — несёт, transportda — везёт, yetaklab — ведёт.`];
const compEn=[`English «go» and «take» cover many verbs at once. Russian asks two questions: «how?» (on foot — идти, by vehicle — ехать, by air — лететь) and «now or always?» (идти / ходить, ехать / ездить). Look at the signal, not at the English verb.`,`English «take» is three verbs in Russian: in the hands — несёт, by vehicle — везёт, leading a person — ведёт.`];
const compare=ru?"":NOTE(BT("Если сравнить с вашим языком","Ona tilingiz bilan solishtirsak","Compared with your language"),`<ul style="margin:6px 0 0 18px;padding:0">${(S.lang==="uz"?compUz:compEn).map(t=>`<li>${fmt(t)}</li>`).join("")}</ul>`);
const FORMULA_RU="Приста́вка меня́ет путь: прихо́дишь — ухо́дишь, вхо́дишь — выхо́дишь. Пришёл, ушёл, вошёл, вы́шел.";
const FORMULA_TR_UZ="Приста́вка меня́ет путь = old qoʻshimcha yoʻnalishni oʻzgartiradi: прихо́дишь — ухо́дишь = kelasan — ketasan, вхо́дишь — выхо́дишь = kirasan — chiqasan. Пришёл, ушёл, вошёл, вы́шел = keldi, ketdi, kirdi, chiqdi.";
const FORMULA_TR_EN="Приста́вка меня́ет путь = a prefix changes the path: прихо́дишь — ухо́дишь = you come — you leave, вхо́дишь — выхо́дишь = you enter — you exit. Пришёл, ушёл, вошёл, вы́шел = came, left, went in, went out.";
const H8=[["Пара","Juft","Pair"],["Сейчас, в одну сторону","Hozir, bir tomonga","Now, one direction"],["Всегда, туда и обратно","Doim, borib-kelish","Always, there and back"]];
const P8=[
 [["идти — ходить (пешком)","идти — ходить (piyoda)","идти — ходить (on foot)"],"идёт","ходит"],
 [["ехать — ездить (на транспорте)","ехать — ездить (transportda)","ехать — ездить (by vehicle)"],"едет","ездит"],
 [["лететь — летать","лететь — летать (uchmoq)","лететь — летать (to fly)"],"летит","летает"],
 [["плыть — плавать","плыть — плавать (suzmoq)","плыть — плавать (to swim, to sail)"],"плывёт","плавает"],
 [["бежать — бегать","бежать — бегать (yugurmoq)","бежать — бегать (to run)"],"бежит","бегает"],
 [["нести — носить (в руках)","нести — носить (qoʻlda)","нести — носить (in the hands)"],"несёт","носит"],
 [["везти — возить (на транспорте)","везти — возить (transportda)","везти — возить (by vehicle)"],"везёт","возит"],
 [["вести — водить (человека)","вести — водить (yetaklab)","вести — водить (leading)"],"ведёт","водит"]
];
const HS=[["Значение","Maʼno","Meaning"],["Сигналы","Signallar","Signals"],["Пример","Misol","Example"]];
const RS=[
 [["Сейчас, в одну сторону","Hozir, bir tomonga","Now, one direction"],"сейчас, смотри, вот","Сейчас Реза идёт на вокзал."],
 [["Всегда, часто","Doim, tez-tez","Always, often"],"каждый день, всегда, часто, обычно","Реза каждый день ходит на вокзал."],
 [["В это время (прошлое)","Shu payt (oʻtgan zamon)","At that time (past)"],"вчера в это время, когда","Вчера в это время Реза шёл на вокзал."],
 [["Раньше (прошлое)","Ilgari (oʻtgan zamon)","Before (past)"],"раньше, часто, каждый день","Раньше Реза часто ходил на вокзал."]
];
const HC=[["Как?","Qanday?","How?"],["Сейчас — всегда","Hozir — doim","Now — always"],["Пример","Misol","Example"]];
const RC=[
 [["В руках, на спине","Qoʻlda, orqada","In the hands, on the back"],"несёт — носит","Кейт несёт рюкзак на спине."],
 [["На транспорте","Transportda","By vehicle"],"везёт — возит","Водитель везёт продукты."],
 [["Человека, за руку","Odamni, qoʻlidan ushlab","A person, by the hand"],"ведёт — водит","Лариса ведёт Данила за руку."]
];
const HF=[["Глагол","Feʼl","Verb"],["я, ты, он, мы, вы, они","я, ты, он, мы, вы, они","я, ты, он, мы, вы, они"]];
const RF=[
 ["ходить","хожу́, хо́дишь, хо́дит, хо́дим, хо́дите, хо́дят"],
 ["ездить","е́зжу, е́здишь, е́здит, е́здим, е́здите, е́здят"],
 ["летать","лета́ю, лета́ешь, лета́ет, лета́ем, лета́ете, лета́ют"],
 ["плавать","пла́ваю, пла́ваешь, пла́вает, пла́ваем, пла́ваете, пла́вают"],
 ["бегать","бе́гаю, бе́гаешь, бе́гает, бе́гаем, бе́гаете, бе́гают"],
 ["носить","ношу́, но́сишь, но́сит, но́сим, но́сите, но́сят"],
 ["возить","вожу́, во́зишь, во́зит, во́зим, во́зите, во́зят"],
 ["водить","вожу́, во́дишь, во́дит, во́дим, во́дите, во́дят"]
];
const HP=[["Пара","Juft","Pair"],["Одн.: он, она, они","Bir tomonga: он, она, они","One direction: он, она, они"],["Многокр.: он, она, они","Takroriy: он, она, они","Repeated: он, она, они"]];
const RP=[
 ["идти — ходить","шёл, шла, шли","ходил, ходила, ходили"],
 ["ехать — ездить","ехал, ехала, ехали","ездил, ездила, ездили"],
 ["лететь — летать","летел, летела, летели","летал, летала, летали"],
 ["плыть — плавать","плыл, плыла, плыли","плавал, плавала, плавали"],
 ["бежать — бегать","бежал, бежала, бежали","бегал, бегала, бегали"],
 ["нести — носить","нёс, несла, несли","носил, носила, носили"],
 ["везти — возить","вёз, везла, везли","возил, возила, возили"],
 ["вести — водить","вёл, вела, вели","водил, водила, водили"]
];
return `<h1>${esc(nat(L.title.uz,L.title.en,L.title.ru))}</h1>
<div class="goal"><b>${BT("Цель урока","Darsning maqsadi","Aim of the lesson")}.</b> ${NT(goalRu,goalUz,goalEn)} ${NT(`Слова урока: вкладка «${tabN("voc")}».`,`Dars soʻzlari: «${tabN("voc")}» boʻlimi.`,`The words of the lesson: the «${tabN("voc")}» tab.`)}</div>
${HD("h2","part","Часть 1. Читаем","1-qism. Oʻqiymiz","Part 1. Reading")}${HD("h3","","Диалоги","Dialoglar","Dialogues")}${dlg}
${HD("h3","","Слова урока","Dars soʻzlari","Words of the lesson")}
${grid}
${HD("h3","","Текст","Matn","Text")}${textB}
${HD("h2","part","Часть 2. Правила","2-qism. Qoidalar","Part 2. The rules")}
${HD("h3","","1. Формула модуля","1. Modul formulasi","1. The formula of the module")}
<div class="note"><b>${BT("Правило","Qoida","The rule")}.</b> ${fmt(FORMULA_RU)}${ru?"":trF(FORMULA_TR_UZ,FORMULA_TR_EN)}</div>
${HD("h3","","2. Восемь пар","2. Sakkiz juft","2. Eight pairs")}
${P("Каждый способ движения — два глагола. Однонаправленный (идти, ехать) — сейчас, в одну сторону. Многократный (ходить, ездить) — всегда, часто, туда и обратно. Корни: ход- (пешком), езд- (на транспорте), лет-, плыв-, бег-, нос- (в руках), вез- (на транспорте), вод- (человека).","Har bir harakat usulida ikkita feʼl bor. Bir tomonga ketuvchi (идти, ехать) — hozir, bir tomonga. Takroriy (ходить, ездить) — doim, tez-tez, borib-kelish. Ildizlar: ход- (piyoda), езд- (transportda), лет-, плыв-, бег-, нос- (qoʻlda), вез- (transportda), вод- (odamni).","Each way of moving has two verbs. One-direction (идти, ехать) — now, one way. Repeated (ходить, ездить) — always, often, there and back. Roots: ход- (on foot), езд- (by vehicle), лет-, плыв-, бег-, нос- (in the hands), вез- (by vehicle), вод- (a person).")}
${TBL(H8,P8)}
${HD("h3","","3. Сейчас или всегда?","3. Hozirmi yoki doim?","3. Now or always?")}
${TBL(HS,RS)}
${NOTE(BT("Туда и обратно","Borib-kelish","There and back"),NT("«Вчера Реза ходил на вокзал» — он был там и вернулся. «Вчера Реза шёл на вокзал» — он был в пути.","«Вчера Реза ходил на вокзал» — u oʻsha yerda boʻldi va qaytdi. «Вчера Реза шёл на вокзал» — u yoʻlda edi.","«Вчера Реза ходил на вокзал» — he was there and came back. «Вчера Реза шёл на вокзал» — he was on the way."))}
${HD("h3","","4. Что несёт, везёт, ведёт?","4. Nima koʻtariladi, tashiladi, yetaklanadi?","4. What is carried, taken, led?")}
${TBL(HC,RC)}
${HD("h3","","5. Формы: ты, вы, они","5. Shakllar: ты, вы, они","5. Forms: ты, вы, они")}
${P("Многократные: ты — -ешь / -ишь, вы — -ете / -ите, они — -ют / -ят. Хожу, вожу — с «ж».","Takroriy feʼllar: ты — -ешь / -ишь, вы — -ете / -ите, они — -ют / -ят. Хожу, вожу — «ж» bilan.","Repeated verbs: ты — -ешь / -ишь, вы — -ете / -ите, они — -ют / -ят. Хожу, вожу — with «ж».")}
${TBL(HF,RF,2)}
${HD("h3","","6. Прошедшее время","6. Oʻtgan zamon","6. The past tense")}
${TBL(HP,RP,2)}
${P("Род и число — как всегда: он — «-л», она — «-ла», они — «-ли». Ударение: несла́, везла́, вела́, плыла́ — на окончании.","Jins va son — odatdagidek: он — «-л», она — «-ла», они — «-ли». Urgʻu: несла́, везла́, вела́, плыла́ — qoʻshimchada.","Gender and number — as always: он — «-л», она — «-ла», они — «-ли». Stress: несла́, везла́, вела́, плыла́ — on the ending.")}
${compare}
${HD("h3","","7. Ошибки, которых надо избегать","7. Qochish kerak boʻlgan xatolar","7. Mistakes to avoid")}
${P("✗ «Каждый день я иду в университет» (нужно: хожу); ✗ «Сейчас я хожу на вокзал» (нужно: иду); ✗ «Водитель несёт пассажиров на автобусе» (нужно: везёт); ✗ «Я иду в Ташкент на поезде» (нужно: еду).","✗ «Каждый день я иду в университет» (kerak: хожу); ✗ «Сейчас я хожу на вокзал» (kerak: иду); ✗ «Водитель несёт пассажиров на автобусе» (kerak: везёт); ✗ «Я иду в Ташкент на поезде» (kerak: еду).","✗ «Каждый день я иду в университет» (you need: хожу); ✗ «Сейчас я хожу на вокзал» (you need: иду); ✗ «Водитель несёт пассажиров на автобусе» (you need: везёт); ✗ «Я иду в Ташкент на поезде» (you need: еду).")}
${HD("h2","part","Часть 3. Образцы","3-qism. Namunalar","Part 3. Models")}
${MODELS.map(m=>`<div class="card"><p class="ru">${fmt(m.ru)}</p>${trF(m.uz,m.en)}</div>`).join("")}
${HD("h2","part","Часть 4. Проверьте себя","4-qism. Oʻzingizni tekshiring","Part 4. Check yourself")}
<ul>
<li>${NT("Я знаю восемь пар: идти — ходить, ехать — ездить, лететь — летать, плыть — плавать, бежать — бегать, нести — носить, везти — возить, вести — водить.","Men sakkiz juftni bilaman: идти — ходить, ехать — ездить, лететь — летать, плыть — плавать, бежать — бегать, нести — носить, везти — возить, вести — водить.","I know the eight pairs: идти — ходить, ехать — ездить, лететь — летать, плыть — плавать, бежать — бегать, нести — носить, везти — возить, вести — водить.")}</li>
<li>${NT("Я смотрю на сигнал: сейчас, вот — идёт; каждый день, всегда, часто — ходит.","Men signalga qarayman: сейчас, вот — идёт; каждый день, всегда, часто — ходит.","I look at the signal: сейчас, вот — идёт; каждый день, всегда, часто — ходит.")}</li>
<li>${NT("Я знаю: в руках — несёт, на транспорте — везёт, за руку — ведёт.","Men bilaman: в руках — несёт, на транспорте — везёт, за руку — ведёт.","I know: в руках — несёт, на транспорте — везёт, за руку — ведёт.")}</li>
</ul>
${HD("h3","","Что делать дальше","Keyin nima qilish kerak","What to do next")}
<ol>
<li>${NT("«Тренажёр» → «Микс»: 20 заданий; потом режимы по темам.","«Trenajyor» → «Aralash»: 20 ta topshiriq; keyin mavzu rejimlari.","«Trainer» → «Mix»: 20 tasks; then the modes by topic.")}</li>
<li>${NT(`«Упражнения»: обязательные — ${nR} (около ${mR} минут): ${reqNums}. Ключи — под каждым.`,`«Mashqlar»: majburiy — ${nR} ta (≈ ${mR} daqiqa): ${reqNums}. Kalitlar — har birining ostida.`,`«Exercises»: required — ${nR} (about ${mR} minutes): ${reqNums}. The keys are under each one.`)}</li>
<li>${NT("«Тест»: тест урока и «Формат ТРКИ».","«Test»: dars testi va «TRKI formati».","«Test»: the lesson test and the «TRKI format».")}</li></ol>
<div class="note"><b>${BT("Русская клавиатура","Rus klaviaturasi","Russian keyboard")}.</b> ${NT("В тренажёре и тесте нужные буквы есть на экране. Хотите печатать? Добавьте русскую клавиатуру в настройках телефона.","Trenajyor va testda kerakli harflar ekranda bor. Yozmoqchimisiz? Telefon sozlamalarida rus klaviaturasini qoʻshing.","In the trainer and the test the needed letters are on the screen. Want to type? Add the Russian keyboard in your phone settings.")}</div>
<p><button class="btn" data-go="voc">${BT("К словарю","Lugʻatga","To the words")}</button></p>`;
};
