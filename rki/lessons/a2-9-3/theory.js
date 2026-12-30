/* Теория урока A2-9.3 «Лететь, плыть, бежать» (модуль A2-9 «Идти и ехать»): функция (E) => HTML; вызывается при каждой отрисовке вкладки «Теория». Ступень Л2: теория — на родном языке (uz / en) с русскими примерами. */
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
const goalRu=`Сказать, как вы или другие летят, плывут или бегут: «Я лечу в Москву», «Лодка плывёт на берег», «Алишер бежит на стадион». Знать три глагола: лететь, плыть, бежать — «сейчас, в одну сторону» и «вчера» (летел, плыл, бежал). Спросить и ответить: «Куда?», «На чём?».`;
const goalUz=`Oʻzingiz yoki boshqalar qanday uchayotgani, suzayotgani yoki yugurayotganini aytish: «Я лечу в Москву», «Лодка плывёт на берег», «Алишер бежит на стадион». Uch feʼlni bilish: лететь, плыть, бежать — «hozir, bir tomonga» va «kecha» (летел, плыл, бежал). «Куда?» va «На чём?» ga soʻrash va javob berish.`;
const goalEn=`To say how you or others fly, sail or run: «Я лечу в Москву», «Лодка плывёт на берег», «Алишер бежит на стадион». To know three verbs: лететь, плыть, бежать — «now, one direction» and «yesterday» (летел, плыл, бежал). To ask and answer «Куда?» and «На чём?».`;
const compUz=[`Oʻzbek tilida ham «samolyotda bordim», ham «kemada bordim» deyiladi: ketish — bitta feʼl. Rus tilida transport turi feʼlni oʻzgartiradi: samolyotda — лететь (Я лечу самолётом), kemada — плыть (Я плыву на пароходе), yer ustida yugurib — бежать.`,`Oʻzbekcha «suzmoq» ruscha «плыть»: baliq, qayiq va odam — hammasi плыть. «Yugurmoq» — бежать; «uchmoq» — лететь.`,`Oʻzbek tilida «qayerga?» -ga/-ka/-qa (Moskvaga, stadionga). Rus tilida «в» yoki «на» soʻzdan oldin turadi; «Москва» oxiri -у ga oʻzgaradi: в Москву. Boshqa soʻzlar oʻzgarmaydi: в Лондон, на стадион.`];
const compEn=[`English says «go by plane», «go by boat»: one verb «go». Russian chooses the verb by the vehicle: a plane — лететь (Я лечу самолётом), a ship — плыть (Я плыву на пароходе), on foot and fast — бежать.`,`English «swim» and «sail» are both плыть: a fish, a boat and a person all плывут. «Run» — бежать; «fly» — лететь.`,`English says «to Moscow», «to the stadium» with «to». Russian uses «в» or «на» before the word; «Москва» changes to «Москву»: в Москву. The other words do not change: в Лондон, на стадион.`];
const compare=ru?"":NOTE(BT("Если сравнить с вашим языком","Ona tilingiz bilan solishtirsak","Compared with your language"),`<ul style="margin:6px 0 0 18px;padding:0">${(S.lang==="uz"?compUz:compEn).map(t=>`<li>${fmt(t)}</li>`).join("")}</ul>`);
const FORMULA_RU="Иду́, е́ду — сейчас, в одну сторону. Хожу́, е́зжу — всегда, туда́ и обра́тно. Пошёл, пое́хал — отпра́вился.";
const FORMULA_TR_UZ="Иду́, е́ду = hozir, bir tomonga. Хожу́, е́зжу = doim, borib-kelaman. Пошёл, пое́хал = yoʻlga chiqdi.";
const FORMULA_TR_EN="Иду́, е́ду = now, one direction. Хожу́, е́зжу = regularly, there and back. Пошёл, пое́хал = set off.";
return `<h1>${esc(nat(L.title.uz,L.title.en,L.title.ru))}</h1>
<div class="goal"><b>${BT("Цель урока","Darsning maqsadi","Aim of the lesson")}.</b> ${NT(goalRu,goalUz,goalEn)} ${NT(`Слова урока: вкладка «${tabN("voc")}».`,`Dars soʻzlari: «${tabN("voc")}» boʻlimi.`,`The words of the lesson: the «${tabN("voc")}» tab.`)}</div>
${HD("h2","part","Часть 1. Читаем","1-qism. Oʻqiymiz","Part 1. Reading")}${HD("h3","","Диалоги","Dialoglar","Dialogues")}${dlg}
${NOTE(BT("Культура и путешествия","Madaniyat va sayohat","Travel and culture"),NT("Ахмад любит путешествовать: самолёт, пароход, новый город. В Самарканде есть аэропорт; в Ташкенте — большой аэропорт и метро.","Ahmad sayohat qilishni yaxshi koʻradi: samolyot, kema, yangi shahar. Samarqandda aeroport bor; Toshkentda — katta aeroport va metro.","Ahmad loves to travel: a plane, a ship, a new city. Samarkand has an airport; Tashkent has a big airport and a metro."))}
${HD("h3","","Слова урока","Dars soʻzlari","Words of the lesson")}
${grid}
${HD("h3","","Как читать","Qanday oʻqiladi","How to read")}
<ul>
<li>${NT("В настоящем времени ударение всегда на окончании: лечу́, лети́шь, лети́т, лети́м, лети́те, летя́т; плыву́, плывёшь, плывёт, плывём, плывёте, плыву́т; бегу́, бежи́шь, бежи́т, бежи́м, бежи́те, бегу́т.","Hozirgi zamonda urgʻu — doim oxirgi boʻgʻinda. Shakllar: лечу́, лети́шь, лети́т, лети́м, лети́те, летя́т; плыву́, плывёшь, плывёт, плывём, плывёте, плыву́т; бегу́, бежи́шь, бежи́т, бежи́м, бежи́те, бегу́т.","In the present tense the stress is always on the ending. The forms: лечу́, лети́шь, лети́т, лети́м, лети́те, летя́т; плыву́, плывёшь, плывёт, плывём, плывёте, плыву́т; бегу́, бежи́шь, бежи́т, бежи́м, бежи́те, бегу́т.")}</li>
<li>${NT("Прошедшее время: лете́л, лете́ла, лете́ли; плыл, плыла́, плы́ли; бежа́л, бежа́ла, бежа́ли.","Oʻtgan zamon: лете́л, лете́ла, лете́ли; плыл, плыла́, плы́ли; бежа́л, бежа́ла, бежа́ли.","The past: лете́л, лете́ла, лете́ли; плыл, плыла́, плы́ли; бежа́л, бежа́ла, бежа́ли.")}</li>
</ul>
${HD("h3","","Текст","Matn","Text")}${textB}
${HD("h2","part","Часть 2. Правила","2-qism. Qoidalar","Part 2. The rules")}
${HD("h3","","1. Сейчас, в одну сторону","1. Hozir, bir tomonga","1. Now, one direction")}
<div class="note"><b>${BT("Правило","Qoida","The rule")}.</b> ${fmt(FORMULA_RU)}${ru?"":trF(FORMULA_TR_UZ,FORMULA_TR_EN)}</div>
${P("В этом уроке — три глагола первой части формулы: лететь, плыть, бежать. Они значат «сейчас, в одну сторону»: Ахмад в аэропорту и летит в Москву.","Bu darsda — formulaning birinchi qismidagi uch feʼl: лететь, плыть, бежать. Ular «hozir, bir tomonga» harakatni bildiradi: Ahmad aeroportda va Moskvaga uchyapti.","In this lesson there are three verbs of the first part of the formula: лететь, плыть, бежать. They speak about movement «now, in one direction»: Ahmad is at the airport and is flying to Moscow.")}
${HD("h3","","2. Три глагола: формы «сейчас»","2. Uch feʼl: «hozir» shakllari","2. Three verbs: forms «now»")}
${TBL([["Кто?","Kim?","Who?"],["лететь","лететь","лететь"],["плыть","плыть","плыть"],["бежать","бежать","бежать"]],[["я","лечу","плыву","бегу"],["ты","летишь","плывёшь","бежишь"],["он, она","летит","плывёт","бежит"],["мы","летим","плывём","бежим"],["вы","летите","плывёте","бежите"],["они","летят","плывут","бегут"]])}
${P("У «я» окончание -у (-ю): лечу, плыву, бегу. У «они» — -ут/-ют или -ят: летят, плывут, бегут. Остальное — -шь, -т, -м, -те: у лететь и бежать пишется -и-: летишь, бежишь, летит, бежит.","«Я» da oxiri -у: лечу, плыву, бегу. «Они» da — -ут yoki -ят: летят, плывут, бегут. Qolganlari — -шь, -т, -м, -те: лететь va бежать da -и- yoziladi: летишь, бежишь, летит, бежит.","With «я» the ending is -у: лечу, плыву, бегу. With «они» — -ут or -ят: летят, плывут, бегут. The others are -шь, -т, -м, -те: лететь and бежать have -и-: летишь, бежишь, летит, бежит.")}
${NOTE(BT("Буква меняется","Harf oʻzgaradi","A letter changes"),NT("лететь — т → ч у «я» (лечу, но летишь); бежать — ж → г у «я» и «они» (бегу, бегут, но бежишь, бежим). Выучите формы готовыми.","лететь — «я» da т → ч (лечу, lekin летишь); бежать — «я» va «они» da ж → г (бегу, бегут, lekin бежишь, бежим). Shakllarni tayyor holda yodlang.","лететь — т → ч with «я» (лечу, but летишь); бежать — ж → г with «я» and «они» (бегу, бегут, but бежишь, бежим). Learn the forms as they are."))}
${NOTE(BT("Слово «лечу»","«Лечу» soʻzi","The word «лечу»"),NT("«Лечу» — это «я лечу в Москву» (лететь). Врач лечит детей — это другой глагол (лечить): не путайте.","«Лечу» — bu «я лечу в Москву» (лететь). Врач лечит детей — bu boshqa feʼl (лечить): adashtirmang.","«Лечу» is «я лечу в Москву» (лететь). «Врач лечит детей» is another verb (лечить): do not mix them up."))}
${HD("h3","","3. Какой глагол?","3. Qaysi feʼl?","3. Which verb?")}
${P("Глагол выбираем по смыслу: кто это делает?","Feʼlni maʼnoga qarab tanlaymiz: buni kim qiladi?","We choose the verb by meaning: who does it?")}
${TBL([["Кто или что?","Kim yoki nima?","Who or what?"],["Какой глагол?","Qaysi feʼl?","Which verb?"]],[["самолёт, птица","лететь: летит, летят"],["пароход, лодка, рыба","плыть: плывёт, плывут"],["Алишер, дети","бежать: бежит, бегут"]])}
${P("Человек тоже летит самолётом или плывёт на пароходе: «Кейт летит в Лондон самолётом», «Мы плывём на пароходе».","Odam ham samolyotda uchadi yoki kemada suzadi: «Кейт летит в Лондон самолётом», «Мы плывём на пароходе».","A person also flies by plane or sails on a ship: «Кейт летит в Лондон самолётом», «Мы плывём на пароходе».")}
${HD("h3","","4. Куда? На чём?","4. Qayerga? Nimada?","4. Where to? By what?")}
${TBL([["Что?","Nima?","What?"],["Куда?","Qayerga?","Where to?"]],[["Лондон","в Лондон"],["Москва","в Москву"],["порт","в порт"],["парк","в парк"],["стадион","на стадион"],["берег","на берег"],["остановка","на остановку"],["двор","во двор"]])}
${P("«Куда?» — «в» или «на» + слово. Слово с -а: -а → -у (Москва → в Москву, остановка → на остановку). Остальные слова не меняются: в Лондон, на стадион, на берег.","«Куда?» — «в» yoki «на» + soʻz. -а bilan tugagan soʻz: -а → -у (Москва → в Москву, остановка → на остановку). Qolgan soʻzlar oʻzgarmaydi: в Лондон, на стадион, на берег.","«Куда?» is «в» or «на» + the word. A word in -а: -а → -у (Москва → в Москву, остановка → на остановку). The other words do not change: в Лондон, на стадион, на берег.")}
${P("«На чём?»: самолётом (без предлога), на пароходе, на лодке.","«Nimada?»: самолётом (predlogsiz), на пароходе, на лодке.","«На чём?»: самолётом (no preposition), на пароходе, на лодке.")}
${TBL([["Глагол","Feʼl","Verb"],["На чём?","Nimada?","By what?"]],[["летит","самолётом"],["плывёт","на пароходе, на лодке"]])}
${HD("h3","","5. Вчера","5. Kecha","5. Yesterday")}
${TBL([["Кто?","Kim?","Who?"],["лететь","лететь","лететь"],["плыть","плыть","плыть"],["бежать","бежать","бежать"]],[["он","летел","плыл","бежал"],["она","летела","плыла","бежала"],["они, мы","летели","плыли","бежали"]])}
${P("Прошедшее время: он — летел, она — летела, они — летели. «Вчера Ахмад летел в Москву», «Вчера Кейт летела в Лондон». Глагол меняется по роду и числу.","Oʻtgan zamon: он — летел, она — летела, они — летели. «Вчера Ахмад летел в Москву», «Вчера Кейт летела в Лондон». Feʼl jins va songa qarab oʻzgaradi.","The past: он — летел, она — летела, они — летели. «Вчера Ахмад летел в Москву», «Вчера Кейт летела в Лондон». The verb changes by gender and number.")}
${compare}
${HD("h3","","Пишем правильно","Toʻgʻri yozamiz","Writing correctly")}
<ul>
<li>${NT("«В» и «на» пишутся отдельно: «в Москву», «на стадион». «Во двор» — с «во».","«В» va «на» alohida yoziladi: «в Москву», «на стадион». «Во двор» — «во» bilan.","«В» and «на» are written separately: «в Москву», «на стадион». «Во двор» is with «во».")}</li>
<li>${NT("После «летит», «плывёт», «бежит» нет мягкого знака: -ит, -ёт. В «летишь», «бежишь», «плывёшь» после ш пишется мягкий знак: -шь.","«летит», «плывёт», «бежит» da yumshoq belgi yoʻq: -ит, -ёт. «летишь», «бежишь», «плывёшь» da ш dan keyin yumshoq belgi yoziladi: -шь.","There is no soft sign in «летит», «плывёт», «бежит»: -ит, -ёт. In «летишь», «бежишь», «плывёшь» a soft sign is written after ш: -шь.")}</li>
</ul>
${HD("h2","part","Часть 3. Образцы","3-qism. Namunalar","Part 3. Models")}
${MODELS.map(m=>`<div class="card"><p class="ru">${fmt(m.ru)}</p>${trF(m.uz,m.en)}</div>`).join("")}
${HD("h2","part","Часть 4. Проверьте себя","4-qism. Oʻzingizni tekshiring","Part 4. Check yourself")}
<ul>
<li>${NT("Я говорю: «Я лечу в Москву», «Лодка плывёт на берег», «Алишер бежит на стадион».","Men aytaman: «Я лечу в Москву», «Лодка плывёт на берег», «Алишер бежит на стадион».","I say: «Я лечу в Москву», «Лодка плывёт на берег», «Алишер бежит на стадион».")}</li>
<li>${NT("Я знаю формы: лечу, летишь, летит, летим, летите, летят; плыву, плывёшь, плывёт, плывём, плывёте, плывут; бегу, бежишь, бежит, бежим, бежите, бегут.","Men shakllarni bilaman: лечу, летишь, летит, летим, летите, летят; плыву, плывёшь, плывёт, плывём, плывёте, плывут; бегу, бежишь, бежит, бежим, бежите, бегут.","I know the forms: лечу, летишь, летит, летим, летите, летят; плыву, плывёшь, плывёт, плывём, плывёте, плывут; бегу, бежишь, бежит, бежим, бежите, бегут.")}</li>
<li>${NT("Я выбираю глагол по тому, кто это делает: самолёт и птица — летит; пароход, лодка, рыба — плывёт; Алишер и дети — бежит.","Men feʼlni buni kim qilishiga qarab tanlayman: samolyot va qush — летит; kema, qayiq, baliq — плывёт; Alisher va bolalar — бежит.","I choose the verb by who does it: a plane and a bird — летит; a ship, a boat, a fish — плывёт; Alisher and the children — бежит.")}</li>
<li>${NT("Я говорю «Куда?» и «На чём?»: в Москву, на стадион; самолётом, на пароходе.","Men «Куда?» va «На чём?» ni ayta olaman: в Москву, на стадион; самолётом, на пароходе.","I can say «Куда?» and «На чём?»: в Москву, на стадион; самолётом, на пароходе.")}</li>
<li>${NT("Я знаю «вчера»: летел, летела, летели; плыл, плыла, плыли; бежал, бежала, бежали.","Men «kecha» ni bilaman: летел, летела, летели; плыл, плыла, плыли; бежал, бежала, бежали.","I know «yesterday»: летел, летела, летели; плыл, плыла, плыли; бежал, бежала, бежали.")}</li>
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
