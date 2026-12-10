/* Теория урока A1-0.8: функция (E) => HTML; вызывается при каждой отрисовке вкладки «Теория». */
LESSON.theory=function(E){
const {S,L,esc,fmt,nat,tl,trF,MT,BT,HD,yh,pl,P,findW,isCore,WORDS,ALL,TESTN}=E;
const {rdS,rdW}=LESSON.lib(E);
const TH=L.th,SIGNS=L.signs,MENU=L.menu,PH=L.ph,TEXT=L.text,TEXTT=L.textT;
const T3p=y=>`<p>${MT(y.ru,y.uz,y.en)}</p>`;
const T3ti=k=>HD("h3","",TH.titles[k].ru,TH.titles[k].uz,TH.titles[k].en);
function teor(){
 const nW=WORDS.length,nC=WORDS.filter(isCore).length,nX=nW-nC;
 const lang=S.lang;
 const sy=(s,zh)=>`<td${zh?' class="zh"':""}>${s}<i>${esc(rdS(s,true))}</i></td>`;
 const pairsTbl=`<div class="card tw"><table class="syt"><tr><th>${BT("Согласная","Undosh","Consonant")}</th><th>${BT("Твёрдая + Ы","Qattiq + Ы","Hard + Ы")}</th><th>${BT("Мягкая + И","Yumshoq + И","Soft + И")}</th><th>${BT("Звуки","Tovushlar","Sounds")}</th></tr>${TH.pairs6.map(r=>`<tr><td class="bl">${r[0].toUpperCase()} ${r[0]}</td>${sy(r[1])}${sy(r[2])}<td>[${r[0]}] — [${r[0]}′]</td></tr>`).join("")}</table></div>`;
 const hardChips=`<div class="cs"><span class="hd">Ж ж</span><span class="hd">Ш ш</span><span class="hd">Ц ц</span></div>`;
 const zhTbl=`<div class="card tw"><table class="syt"><tr><th>${BT("Пишем","Yozamiz","We write")}</th><th>${BT("Читаем","Oʻqiymiz","We read")}</th><th>${BT("Латиницей","Lotincha","In Latin script")}</th></tr>${TH.zhT.map((r,i)=>`<tr><td class="bl${i<3?" zh":""}">${r[0]}</td><td class="bl${i<3?" zh":""}">[${r[1]}]</td><td class="${i<3?"zh":""}"><i style="display:inline">${esc(r[2])}</i></td></tr>`).join("")}</table></div>`;
 const ybTbl=`<div class="card tw"><table class="syt"><tr><th></th><th>${BT("Что это","Bu nima","What it is")}</th><th>${BT("Звук","Tovush","Sound")}</th><th>${BT("Пример","Misol","Example")}</th></tr>
  <tr><td class="bl">Ы ы</td><td>${BT("гласная буква","unli harf","a vowel letter")}</td><td>[ы]</td><td class="bl">${fmt("сын")}</td></tr>
  <tr><td class="bl">Ь ь</td><td>${BT("знак","belgi","a sign")}</td><td>${BT("нет","yoʻq","none")}</td><td class="bl">${fmt("соль")}</td></tr></table></div>`;
 const CT=w=>isCore(w)?`<span class="tag core">${lang==="uz"?"asosiy":lang==="en"?"core":"основное"}</span>`:`<span class="tag">${lang==="uz"?"qoʻshimcha":lang==="en"?"extra":"дополнительное"}</span>`;
 const grid=`<div class="wg">${WORDS.map(w=>`<div><b>${fmt(w[0])}</b><em>${esc(rdW(w))} · ${fmt(w[5])}</em>${lang==="ru"?"":`<i>${esc(tl(w))}</i>`}<span>${CT(w)}</span></div>`).join("")}</div>`;
 const signRow=arr=>`<div class="signs">${arr.map(s=>{const w=findW(s.toLowerCase());return `<div class="sg"><span class="sign">${s}</span>${lang==="ru"||!w?"":`<span class="tr">${esc(tl(w))}</span>`}</div>`}).join("")}</div>`;
 const signs=arr=>signRow(arr.map(x=>x[0]));
 const menu=`<div class="menu">${MENU.map(s=>{const w=findW(s[0].toLowerCase());return `<p><b>${s[0]}</b>${lang==="ru"||!w?"":`<span class="tr" style="display:inline">${esc(tl(w))}</span>`}</p>`}).join("")}</div>`;
 const board=signRow(["МЫ","ВЫ","ТЫ","СЫН"]);
 const phr=`<div class="card">${PH.map(x=>`<p><span class="ru">${fmt(x[0])}</span>${trF(x[1],x[2])}</p>`).join("")}</div>`;
 const mother=lang==="ru"?"":`<div class="note"><b>${esc(nat(TH.titles.mother.uz,TH.titles.mother.en))}.</b>${(lang==="uz"?TH.mother.uz:TH.mother.en).map(t=>`<p>${esc(t)}</p>`).join("")}</div>`;
 const gloss=lang==="ru"?"":`<div class="card tw"><table class="gl"><tr><th>Русский</th><th>${lang==="uz"?"Oʻzbekcha":"English"}</th></tr>${TH.gloss.map(g=>`<tr><td class="ru">${fmt(g[0])}</td><td>${esc(lang==="uz"?g[1]:g[2])}</td></tr>`).join("")}</table></div>`;
 const goalRu=`Узнать новую гласную Ы и различать Ы и И (ты — ти); знать, что после Ж, Ш, Ц буква И читается [ы] (жи, ши, ци); читать и писать ${pl(nW,"слово","слова","слов")} урока.`;
 const goalUz=`Yangi unli Ы ni bilib olish va Ы bilan И ni farqlash (ты — ти); Ж, Ш, Ц dan keyin И harfi [ы] deb oʻqilishini bilish (жи, ши, ци); dars soʻzlaridan ${nW} tasini oʻqish va yozish.`;
 const goalEn=`To meet the new vowel Ы and tell Ы from И (ты — ти); to know that after Ж, Ш, Ц the letter И is read [ы] (жи, ши, ци); to read and write ${nW} words of the lesson.`;
 const nR=ALL.filter(e=>e.req).length,mR=ALL.filter(e=>e.req).reduce((a,e)=>a+e.min,0);
 const reqNums=ALL.filter(e=>e.req).map(e=>e.n).join(", ");
 return `<h1>${esc(nat("Ы va И harflari. Ж, Ш, Ц","Ы and И. Ж, Ш, Ц","Ы и И. Ж, Ш, Ц"))}</h1>
<div class="goal"><b>${esc(nat(TH.titles.goal.uz,TH.titles.goal.en,TH.titles.goal.ru))}.</b> ${MT(goalRu,goalUz,goalEn)}</div>
<div class="goal">${MT(`План (≈ 90 минут, можно в два дня). День 1 — теория до блока «Ж, Ш, Ц», упражнения 1–5, 20, «Тренажёр» → «Ы и И». День 2 — остальная теория, ${nC} основных слов в «Словаре», упражнения 6–19, 21–26, «Тренажёр» → «Жи, ши, ци», тест. Обязательных упражнений — ${nR} (≈ ${mR} минут), остальное — по желанию.`,`Reja (≈ 90 daqiqa, ikki kunga boʻlish mumkin). 1-kun — «Ж, Ш, Ц» blokigacha nazariya, 1–5, 20-mashqlar, «Trenajyor» → «Ы va И». 2-kun — qolgan nazariya, «Lugʻat»da ${nC} ta asosiy soʻz, 6–19, 21–26-mashqlar, «Trenajyor» → «Жи, ши, ци», test. Majburiy mashqlar — ${nR} ta (≈ ${mR} daqiqa), qolgani — ixtiyoriy.`,`A plan (≈ 90 minutes, it can be split over two days). Day 1 — the theory up to the block «Ж, Ш, Ц», exercises 1–5, 20, the «Trainer» → «Ы and И». Day 2 — the rest of the theory, ${nC} core words in «Words», exercises 6–19, 21–26, the «Trainer» → «Жи, ши, ци», the test. Required exercises — ${nR} (≈ ${mR} minutes), the rest is optional.`)}</div>
${E.preface()}
${HD("h2","part","Часть 1. Читаем","1-qism. Oʻqiymiz","Part 1. Reading")}
${T3ti("y")}${TH.ys.map(T3p).join("")}<p><span class="cs"><span class="ys">Ы ы</span></span></p>
${T3ti("pair")}${TH.pair.map(T3p).join("")}${pairsTbl}
<p class="hint">${MT("Под слогом — как он читается латиницей (приблизительно): ï — это звук [ы]. Звука в курсе пока нет.","Boʻgʻin ostida — uning lotincha oʻqilishi (taxminan): ï — [ы] tovushi. Kursda hozircha ovoz yoʻq.","Under each syllable — how it is read in Latin script (approximately): ï is the sound [ы]. The course has no audio yet.")}</p>
${TH.pairsT.map(T3p).join("")}
${T3ti("yb")}${TH.yb.map(T3p).join("")}${ybTbl}
${T3ti("zh")}${hardChips}<p class="hint">${MT("Ж, Ш, Ц — всегда твёрдые (урок A1-0.7).","Ж, Ш, Ц — doim qattiq (A1-0.7 darsi).","Ж, Ш, Ц are always hard (lesson A1-0.7).")}</p>${TH.zh.map(T3p).join("")}${zhTbl}
<p class="hint">${MT("Закрашенные ряды — И читается [ы]; остальные — [и].","Rangli qatorlarda — И [ы] deb oʻqiladi; qolganlarida — [и].","In the shaded rows И is read [ы]; in the others [и].")}</p>
${T3ti("how")}${TH.how.map(T3p).join("")}
<p class="hint">${MT("Безударные о, е читаются по правилу урока A1-0.6.","Urgʻusiz о, е A1-0.6 darsi qoidasi boʻyicha oʻqiladi.","Unstressed о, е are read by the rule of lesson A1-0.6.")}</p>
${T3ti("write")}${TH.write.map(T3p).join("")}
${T3ti("syl")}${TH.syl.map(T3p).join("")}
${T3ti("words")}
<p>${MT(`Слов: ${nW}. Основных (учите): ${nC}. Дополнительных (читайте, учить по желанию): ${nX}.`,`Soʻzlar: ${nW} ta. Asosiy (yodlang): ${nC} ta. Qoʻshimcha (oʻqing, xohlasangiz yodlang): ${nX} ta.`,`Words: ${nW}. Core (learn them): ${nC}. Extra (read them; learning is optional): ${nX}.`)}</p>
<div class="card">${grid}</div>
<p class="hint">${yh(TH.stressnote)}</p>
<p><button class="btn sec" data-go="voc">${BT("Весь словарь и карточки","Butun lugʻat va kartochkalar","Full word list and flashcards")}</button></p>
${T3ti("sit")}
<div class="card"><h3 style="margin-top:0">${MT("В классе","Sinfda","In the class")}</h3><p>${MT("Преподаватель пишет на доске слова. Новичок читает их вслух.","Oʻqituvchi doskaga soʻzlarni yozadi. Yangi oʻquvchi ularni ovoz chiqarib oʻqiydi.","The teacher writes words on the board. The beginner reads them aloud.")}</p>${board}<p>${MT("Слова для класса: мы, вы, ты, сын, цифра.","Sinf uchun soʻzlar: мы, вы, ты, сын, цифра.","Words for the class: мы, вы, ты, сын, цифра.")}</p></div>
<div class="card"><h3 style="margin-top:0">${MT("На улице","Koʻchada","In the street")}</h3><p>${MT("На улице вывески пишут заглавными буквами:","Koʻchada peshlavhalar bosh harflar bilan yoziladi:","In the street signs are written in capital letters:")}</p>${signs(SIGNS)}</div>
<div class="card"><h3 style="margin-top:0">${MT("В кафе","Kafeda","In the café")}</h3><p>${MT("В меню слова тоже заглавными:","Menyuda soʻzlar ham bosh harflar bilan:","On the menu the words are in capital letters too:")}</p>${menu}</div>
${T3ti("phr")}${phr}
<div class="card"><h3 style="margin-top:0">${esc(nat(TEXTT[0],TEXTT[1],TEXT.t))}</h3>${TEXT.s.map((x,i)=>`<p><span class="ru">${fmt(x)}</span>${trF(TEXT.u[i],TEXT.e[i])}</p>`).join("")}</div>
${HD("h2","part","Часть 2. Запоминаем","2-qism. Yodlaymiz","Part 2. Remembering")}
${mother}
${T3ti("gloss")}${gloss}
${HD("h2","part","Часть 3. Проверьте себя","3-qism. Oʻzingizni tekshiring","Part 3. Check yourself")}
<ul class="check">${TH.chk.map(r=>`<li>${MT(r.ru,r.uz,r.en)}</li>`).join("")}</ul>
${T3ti("next")}<ol>${TH.next.map(r=>`<li>${MT(r.ru,r.uz,r.en)}</li>`).join("")}</ol>
<div class="note"><b>${esc(nat(TH.titles.kbd.uz,TH.titles.kbd.en,TH.titles.kbd.ru))}.</b> ${MT(TH.kbd.ru,TH.kbd.uz,TH.kbd.en)}</div>
<div class="note"><b>${MT(TH.titles.nokb.ru,TH.titles.nokb.uz,TH.titles.nokb.en)}.</b>${TH.nokb.map(T3p).join("")}</div>
<p>${MT(`Сейчас в уроке: ${pl(nW,"слово","слова","слов")} (основных — ${nC}), ${pl(ALL.length,"упражнение","упражнения","упражнений")} (обязательных — ${nR}), ${pl(TESTN,"вопрос","вопроса","вопросов")} в тесте.`,`Darsda: ${nW} ta soʻz (asosiy — ${nC}), ${ALL.length} ta mashq (majburiy — ${nR}), testda ${TESTN} ta savol.`,`In the lesson: ${nW} words (core — ${nC}), ${ALL.length} exercises (required — ${nR}), ${TESTN} questions in the test.`)}</p>
<p><button class="btn" data-go="voc">${BT("К словарю","Lugʻatga","To the words")}</button></p>`;
}
return teor();
};
