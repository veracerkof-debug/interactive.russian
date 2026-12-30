/* Теория урока A2-9.1 «Шёл — ходил, ехал — ездил» (модуль A2-9 «Идти и ехать»): функция (E) => HTML; вызывается при каждой отрисовке вкладки «Теория». Ступень Л2: теория — на родном языке (uz / en) с русскими примерами. */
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
const goalRu=`Рассказать о прошлом: «Нодира шла в университет», «Ахмад ехал на поезде», «Ахмад ездил в Ташкент», «Мы ходили в парк». Выбрать форму по сигналу: по дороге, в это время — шёл, ехал; каждый день, несколько раз, раньше — ходил, ездил. Сказать «был = ходил, ездил».`;
const goalUz=`Oʻtgan zamon haqida gapirish: «Нодира шла в университет», «Ахмад ехал на поезде», «Ахмад ездил в Ташкент», «Мы ходили в парк». Shaklni signal boʻyicha tanlash: по дороге, в это время — шёл, ехал; каждый день, несколько раз, раньше — ходил, ездил. «Был = ходил, ездил» deb aytish.`;
const goalEn=`To tell about the past: «Нодира шла в университет», «Ахмад ехал на поезде», «Ахмад ездил в Ташкент», «Мы ходили в парк». To choose the form by the signal: по дороге, в это время — шёл, ехал; каждый день, несколько раз, раньше — ходил, ездил. To say «был = ходил, ездил».`;
const compUz=[`Oʻzbek tilida «bormoq/ketmoq» piyoda yurish bilan transportda yurishni ajratmaydi, «идти/ходить» juftligi ham yoʻq. «Bordi» ikkala holatni qoplaydi. Rus tilida ikki xil: «шёл» — yoʻlda, bir tomonga; «ходил» — borib keldi yoki doim borardi. Qaysi biri kerakligini gapdagi signal koʻrsatadi.`,`Oʻzbek tilida jins yoʻq: «bordi» — u ham, ular ham. Rus tilida feʼl jinsga va songa moslashadi: он шёл, она шла, они шли.`];
const compEn=[`English says «went» both for a trip on the way and for a trip there and back. Russian chooses: «шёл» — on the way, one direction; «ходил» — went and came back, or went regularly. The signal in the sentence shows which one you need.`,`English «was going» is «шёл», «ехал»: a process. English «went (and came back)» and «used to go» are «ходил», «ездил». The Russian verb also agrees with gender: он шёл, она шла, они шли.`];
const compare=ru?"":NOTE(BT("Если сравнить с вашим языком","Ona tilingiz bilan solishtirsak","Compared with your language"),`<ul style="margin:6px 0 0 18px;padding:0">${(S.lang==="uz"?compUz:compEn).map(t=>`<li>${fmt(t)}</li>`).join("")}</ul>`);
const FORMULA_RU="Иду́, е́ду — сейчас, в одну сторону. Хожу́, е́зжу — всегда, туда́ и обра́тно. Пошёл, пое́хал — отпра́вился.";
const FORMULA_TR_UZ="Иду́, е́ду = hozir, bir tomonga. Хожу́, е́зжу = doim, borib-kelaman. Пошёл, пое́хал = yoʻlga chiqdi.";
const FORMULA_TR_EN="Иду́, е́ду = now, one direction. Хожу́, е́зжу = regularly, there and back. Пошёл, пое́хал = set off.";
return `<h1>${esc(nat(L.title.uz,L.title.en,L.title.ru))}</h1>
<div class="goal"><b>${BT("Цель урока","Darsning maqsadi","Aim of the lesson")}.</b> ${NT(goalRu,goalUz,goalEn)} ${NT(`Слова урока: вкладка «${tabN("voc")}».`,`Dars soʻzlari: «${tabN("voc")}» boʻlimi.`,`The words of the lesson: the «${tabN("voc")}» tab.`)}</div>
${HD("h2","part","Часть 1. Читаем","1-qism. Oʻqiymiz","Part 1. Reading")}${HD("h3","","Диалоги","Dialoglar","Dialogues")}${dlg}
${NOTE(BT("Поезд и автобус","Poyezd va avtobus","Train and bus"),NT("Из Ташкента в Самарканд ездят на поезде; в самом Самарканде метро нет — там ездят на автобусе или ходят пешком. Метро есть в Ташкенте. Поэтому в уроке Нодира, Алишер и Ахмад едут на автобусе или на поезде, а Кейт, Анна и Реза — ещё и на метро.","Toshkentdan Samarqandga poyezdda boradilar; Samarqandning oʻzida metro yoʻq — u yerda avtobusda yoki piyoda yuradilar. Metro Toshkentda bor. Shuning uchun darsda Nodira, Alisher va Ahmad avtobusda yoki poyezdda, Keyt, Anna va Reza esa metroda ham yuradi.","People go from Tashkent to Samarkand by train; Samarkand itself has no metro — there people go by bus or on foot. The metro is in Tashkent. That is why in the lesson Nodira, Alisher and Ahmad go by bus or by train, and Kate, Anna and Reza go by metro as well."))}
${HD("h3","","Слова урока","Dars soʻzlari","Words of the lesson")}
${grid}
${HD("h3","","Как читать","Qanday oʻqiladi","How to read")}
<ul>
<li>${NT("Ударение: е́хал, е́хала, е́хали; ходи́л, ходи́ла, ходи́ли; е́здил, е́здила, е́здили. Слова шёл, шла, шли — односложные: знака ударения нет. «По дороге», «в это время» читаются как одно слово.","Urgʻu: е́хал, е́хала, е́хали; ходи́л, ходи́ла, ходи́ли; е́здил, е́здила, е́здили. Шёл, шла, шли — bir boʻgʻinli: urgʻu belgisi yoʻq. «По дороге», «в это время» — bitta soʻz kabi oʻqiladi.","Stress: е́хал, е́хала, е́хали; ходи́л, ходи́ла, ходи́ли; е́здил, е́здила, е́здили. The words шёл, шла, шли have one syllable: no stress mark. «По дороге», «в это время» are read like one word.")}</li>
</ul>
${HD("h3","","Текст","Matn","Text")}${textB}
${HD("h2","part","Часть 2. Правила","2-qism. Qoidalar","Part 2. The rules")}
${HD("h3","","1. Идти, ехать, ходить, ездить: формула","1. Идти, ехать, ходить, ездить: formula","1. Идти, ехать, ходить, ездить: the formula")}
<div class="note"><b>${BT("Правило","Qoida","The rule")}.</b> ${fmt(FORMULA_RU)}${ru?"":trF(FORMULA_TR_UZ,FORMULA_TR_EN)}</div>
${P("В этом уроке — прошедшее время. Из формулы: иду́ → он шёл, она шла, они шли; е́ду → он е́хал, она е́хала, они е́хали; хожу́ → он ходи́л, она ходи́ла, они ходи́ли; е́зжу → он е́здил, она е́здила, они е́здили.","Bu darsda — oʻtgan zamon. Formuladan: иду́ → он шёл, она шла, они шли; е́ду → он е́хал, она е́хала, они е́хали; хожу́ → он ходи́л, она ходи́ла, они ходи́ли; е́зжу → он е́здил, она е́здила, они е́здили.","This lesson is about the past tense. From the formula: иду́ → он шёл, она шла, они шли; е́ду → он е́хал, она е́хала, они е́хали; хожу́ → он ходи́л, она ходи́ла, они ходи́ли; е́зжу → он е́здил, она е́здила, они е́здили.")}
${HD("h3","","2. Формы: он, она, они","2. Shakllar: он, она, они","2. The forms: он, она, они")}
${TBL([["Кто?","Kim?","Who?"],["идти","идти","идти"],["ехать","ехать","ехать"],["ходить","ходить","ходить"],["ездить","ездить","ездить"]],[[["он","u (erkak)","he"],"шёл","ехал","ходил","ездил"],[["она","u (ayol)","she"],"шла","ехала","ходила","ездила"],[["они","ular","they"],"шли","ехали","ходили","ездили"]])}
${P("Глагол согласуется с тем, кто идёт или едет: Алишер шёл, Нодира шла, Анна и Саша шли. «Мы», «вы», «они» — одна форма: мы шли, вы шли, они шли.","Feʼl kim ketayotganiga mos boʻladi: Алишер шёл, Нодира шла, Анна и Саша шли. «Мы», «вы», «они» — bir xil shakl: мы шли, вы шли, они шли.","The verb agrees with the person: Алишер шёл, Нодира шла, Анна и Саша шли. «Мы», «вы», «они» take one form: мы шли, вы шли, они шли.")}
${HD("h3","","3. Один раз или туда и обратно?","3. Bir marta yoki borib-kelish?","3. One trip or there and back?")}
${P("Шёл, ехал — человек был в пути и шёл в одну сторону. Ходил, ездил — человек несколько раз был там и вернулся, или делал это часто. Подсказки — слова в предложении.","Шёл, ехал — odam oʻtmishda yoʻlda edi, bir tomonga ketayotgan edi. Ходил, ездил — odam bir necha marta boʻlgan va qaytgan, yoki buni tez-tez qilgan. Maslahat — gapdagi soʻzlar.","Шёл, ехал — the person was on the way, going in one direction. Ходил, ездил — the person went there several times and came back, or did it often. The hints are the words in the sentence.")}
${TBL([["Подсказка","Maslahat","Hint"],["Форма","Shakl","Form"]],[["по дороге, в это время, и вдруг, и встретил","шёл, шла, шли, ехал, ехала, ехали"],["каждый день, часто, иногда, раньше, несколько раз, и вернулся","ходил, ходила, ходили, ездил, ездила, ездили"]])}
${TBL([["Один раз (в пути)","Bir marta (yoʻlda)","One trip (on the way)"],["Туда и обратно","Borib-kelish","There and back"]],[["Алишер шёл домой и по дороге встретил Ахмада.","Алишер ходил в школу каждый день."],["В это время Ахмад ехал на поезде.","Ахмад ездил в Ташкент."],["Нодира шла пешком.","Нодира ходила в университет."]])}
${HD("h3","","4. Был = ходил, ездил","4. Был = ходил, ездил","4. Был = ходил, ездил")}
${P("«Я был в Ташкенте» = «я ездил в Ташкент»: человек ездил и вернулся. «Нодира была в парке» = «Нодира ходила в парк». Рядом: в парке, в Ташкенте — где был; в парк, в Ташкент — куда ходил, ездил.","«Я был в Ташкенте» = «я ездил в Ташкент»: odam borib qaytgan. «Нодира была в парке» = «Нодира ходила в парк». Yonma-yon: в парке, в Ташкенте — qayerda boʻldi; в парк, в Ташкент — qayerga bordi.","«Я был в Ташкенте» = «я ездил в Ташкент»: the person went and came back. «Нодира была в парке» = «Нодира ходила в парк». Side by side: в парке, в Ташкенте — where the person was; в парк, в Ташкент — where the person went.")}
${HD("h3","","5. Пешком или на транспорте","5. Piyoda yoki transportda","5. On foot or by transport")}
${P("Идти и ходить — пешком. Ехать и ездить — на транспорте: на автобусе, на метро, на поезде. Нельзя сказать «ехала пешком» и «шла на автобусе».","Идти va ходить — piyoda. Ехать va ездить — transportda: на автобусе, на метро, на поезде. «Ехала пешком» va «шла на автобусе» deb boʻlmaydi.","Идти and ходить are for walking. Ехать and ездить are for transport: на автобусе, на метро, на поезде. You cannot say «ехала пешком» or «шла на автобусе».")}
${HD("h3","","6. Шёл дождь, шёл снег","6. Шёл дождь, шёл снег","6. Шёл дождь, шёл снег")}
${P("Дождь и снег тоже «идут»: шёл дождь, шёл снег. Вечером шёл дождь, и я ехала домой на автобусе.","Yomgʻir va qor ham «идут»: шёл дождь, шёл снег. Вечером шёл дождь, и я ехала домой на автобусе.","Rain and snow also «go»: шёл дождь, шёл снег. Вечером шёл дождь, и я ехала домой на автобусе.")}
${compare}
${HD("h3","","Пишем правильно","Toʻgʻri yozamiz","Writing correctly")}
<ul>
<li>${NT("Шёл пишется с «ё»: шёл, но шла, шли. Ехал пишется с «е»: ехал, ехала, ехали.","Шёл «ё» bilan yoziladi: шёл, lekin шла, шли. Ехал «е» bilan yoziladi: ехал, ехала, ехали.","Шёл is written with «ё»: шёл, but шла, шли. Ехал is written with «е»: ехал, ехала, ехали.")}</li>
<li>${NT("«Туда и обратно», «в одну сторону» — три слова, пишутся отдельно.","«Туда и обратно», «в одну сторону» — alohida yoziladigan soʻzlar.","«Туда и обратно», «в одну сторону» are written as separate words.")}</li>
</ul>
${HD("h2","part","Часть 3. Образцы","3-qism. Namunalar","Part 3. Models")}
${MODELS.map(m=>`<div class="card"><p class="ru">${fmt(m.ru)}</p>${trF(m.uz,m.en)}</div>`).join("")}
${HD("h2","part","Часть 4. Проверьте себя","4-qism. Oʻzingizni tekshiring","Part 4. Check yourself")}
<ul>
<li>${NT("Я говорю: «Нодира шла в университет», «Ахмад ехал на поезде», «Анна и Саша шли в парк».","Men aytaman: «Нодира шла в университет», «Ахмад ехал на поезде», «Анна и Саша шли в парк».","I say: «Нодира шла в университет», «Ахмад ехал на поезде», «Анна и Саша шли в парк».")}</li>
<li>${NT("Я выбираю по сигналу: по дороге, в это время — шёл, ехал; каждый день, несколько раз, раньше — ходил, ездил.","Men signal boʻyicha tanlayman: по дороге, в это время — шёл, ехал; каждый день, несколько раз, раньше — ходил, ездил.","I choose by the signal: по дороге, в это время — шёл, ехал; каждый день, несколько раз, раньше — ходил, ездил.")}</li>
<li>${NT("Я говорю «был = ходил, ездил»: «Я был в Ташкенте» = «Я ездил в Ташкент».","Men «был = ходил, ездил» deyman: «Я был в Ташкенте» = «Я ездил в Ташкент».","I say «был = ходил, ездил»: «Я был в Ташкенте» = «Я ездил в Ташкент».")}</li>
<li>${NT("Я не говорю «ехала пешком» и «шла на автобусе».","Men «ехала пешком» va «шла на автобусе» demayman.","I do not say «ехала пешком» or «шла на автобусе».")}</li>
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
