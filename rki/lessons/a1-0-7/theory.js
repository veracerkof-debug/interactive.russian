/* Теория урока A1-0.7: функция (E) => HTML; вызывается при каждой отрисовке вкладки «Теория». */
LESSON.theory=function(E){
const {S,L,esc,fmt,nat,tl,trF,MT,BT,HD,yh,pl,P,findW,isCore,WORDS,ALL,TESTN}=E;
const {rdS,rdW}=LESSON.lib(E);
const TH=L.th,SIGNS=L.signs,MENU=L.menu,PH=L.ph,TEXT=L.text,TEXTT=L.textT;
const T3p=y=>`<p>${MT(y.ru,y.uz,y.en)}</p>`;
const T3ti=k=>HD("h3","",TH.titles[k].ru,TH.titles[k].uz,TH.titles[k].en);
const T3no=(k,arr)=>`<div class="note"><b>${MT(TH.titles[k].ru,TH.titles[k].uz,TH.titles[k].en)}.</b>${arr.map(T3p).join("")}</div>`;
// иллюстрации: показываем, только если сцена подключена в LESSON.scenes
const pic=k=>(Array.isArray(L.scenes)?L.scenes.includes(k):L.scenes&&L.scenes[k])?E.img(k):"";
function teor(){
 const nW=WORDS.length,nC=WORDS.filter(isCore).length,nX=nW-nC;
 const lang=S.lang;
 const sy=s=>`<td>${s}<i>${esc(rdS(s,true))}</i></td>`;
 const pairsTbl=`<div class="card tw"><table class="syt"><tr><th>${BT("Согласная","Undosh","Consonant")}</th><th>${BT("Твёрдая","Qattiq","Hard")}</th><th>${BT("Мягкая","Yumshoq","Soft")}</th><th>${BT("Звуки","Tovushlar","Sounds")}</th></tr>${TH.pairs5.map(r=>`<tr><td class="bl">${r[0].toUpperCase()} ${r[0]}</td>${sy(r[1])}${sy(r[2])}<td>[${r[0]}] — [${r[0]}′]</td></tr>`).join("")}</table></div>`;
 const vowTbl=`<div class="card tw"><table class="syt"><tr><th>${BT("После твёрдой","Qattiqdan keyin","After hard")}</th><th>${BT("После мягкой","Yumshoqdan keyin","After soft")}</th></tr>${TH.vows.map(r=>`<tr>${r[0]?sy(r[0]):`<td class="no">—</td>`}${sy(r[1])}</tr>`).join("")}</table></div>`;
 const alw=`<div class="cs"><span class="hd">Ж ж</span><span class="hd">Ш ш</span><span class="hd">Ц ц</span><span class="sf">Ч ч</span><span class="sf">Щ щ</span><span class="sf">Й й</span></div><p class="hint">${MT("Слева (тёмная рамка) — всегда твёрдые, справа (светлая рамка) — всегда мягкие.","Chapda (qalin ramka) — doim qattiq, oʻngda (ingichka ramka) — doim yumshoq.","The first three (thick frame) are always hard, the last three (thin frame) are always soft.")}</p>`;
 const sndTbl=`<div class="card tw"><table class="syt"><tr><th>${BT("Слово","Soʻz","Word")}</th><th>${BT("Букв","Harflar","Letters")}</th><th>${BT("Звуков","Tovushlar","Sounds")}</th><th>${BT("Чтение","Oʻqilishi","Reading")}</th></tr>${TH.snd.map(r=>{const w=findW(r[0]);return `<tr><td class="bl">${fmt(w[0])}</td><td>${[...r[0]].length}</td><td>${r[1]}</td><td><i style="display:inline">${esc(rdW(w))}</i></td></tr>`}).join("")}</table></div>`;
 const CT=w=>isCore(w)?`<span class="tag core">${lang==="uz"?"asosiy":lang==="en"?"core":"основное"}</span>`:`<span class="tag">${lang==="uz"?"qoʻshimcha":lang==="en"?"extra":"дополнительное"}</span>`;
 const grid=`<div class="wg">${WORDS.map(w=>`<div><b>${fmt(w[0])}</b><em>${esc(rdW(w))} · ${fmt(w[5])}</em>${lang==="ru"?"":`<i>${esc(tl(w))}</i>`}<span>${CT(w)}</span></div>`).join("")}</div>`;
 const signs=arr=>`<div class="signs">${arr.map(s=>{const w=findW(s[0].toLowerCase());return `<div class="sg"><span class="sign">${s[0]}</span>${lang==="ru"||!w?"":`<span class="tr">${esc(tl(w))}</span>`}</div>`}).join("")}</div>`;
 const menu=`<div class="menu">${MENU.map(s=>{const w=findW(s[0].toLowerCase());return `<p><b>${s[0]}</b>${lang==="ru"||!w?"":`<span class="tr" style="display:inline">${esc(tl(w))}</span>`}</p>`}).join("")}</div>`;
 const board=`<div class="signs">${["ДЕНЬ","ПЯТЬ","СЕМЬ","ВОСЕМЬ"].map(s=>{const w=findW(s.toLowerCase());return `<div class="sg"><span class="sign">${s}</span>${lang==="ru"||!w?"":`<span class="tr">${esc(tl(w))}</span>`}</div>`}).join("")}</div>`;
 const phr=`<div class="card">${PH.map(x=>`<p><span class="ru">${fmt(x[0])}</span>${trF(x[1],x[2])}</p>`).join("")}</div>`;
 const mother=lang==="ru"?"":`<div class="note"><b>${esc(nat(TH.titles.mother.uz,TH.titles.mother.en))}.</b>${(lang==="uz"?TH.mother.uz:TH.mother.en).map(t=>`<p>${esc(t)}</p>`).join("")}</div>`;
 const gloss=lang==="ru"?"":`<div class="card tw"><table class="gl"><tr><th>Русский</th><th>${lang==="uz"?"Oʻzbekcha":"English"}</th></tr>${TH.gloss.map(g=>`<tr><td class="ru">${fmt(g[0])}</td><td>${esc(lang==="uz"?g[1]:g[2])}</td></tr>`).join("")}</table></div>`;
 const goalRu=`Различать твёрдые и мягкие согласные (т — тя, н — ня, л — ля, д — дя, р — ря); знать, что мягкость показывают буквы Я, Ё, Ю, Е, И и мягкий знак Ь; читать и писать ${pl(nW,"слово","слова","слов")} с Ь.`;
 const goalUz=`Qattiq va yumshoq undoshlarni farqlash (т — тя, н — ня, л — ля, д — дя, р — ря); yumshoqlikni Я, Ё, Ю, Е, И harflari va yumshoq belgi Ь koʻrsatishini bilish; Ь li ${nW} ta soʻzni oʻqish va yozish.`;
 const goalEn=`To tell hard and soft consonants apart (т — тя, н — ня, л — ля, д — дя, р — ря); to know that softness is shown by the letters Я, Ё, Ю, Е, И and by the soft sign Ь; to read and write ${nW} words with Ь.`;
 const nR=ALL.filter(e=>e.req).length,mR=ALL.filter(e=>e.req).reduce((a,e)=>a+e.min,0);
 return `<h1>${esc(nat("Qattiq va yumshoq undoshlar. Yumshoq belgi","Hard and soft consonants. The soft sign","Твёрдые и мягкие согласные. Мягкий знак"))}</h1>
<div class="goal"><b>${esc(nat(TH.titles.goal.uz,TH.titles.goal.en,TH.titles.goal.ru))}.</b> ${MT(goalRu,goalUz,goalEn)}</div>
<div class="goal">${MT(`План на два дня (≈ 90 минут). День 1 — твёрдые и мягкие согласные: теория до блока «Мягкий знак Ь», упражнения 1–5, 20, 22, «Тренажёр» → «Твёрдые и мягкие». День 2 — Ь: остальная теория, ${nC} основных слов в «Словаре», упражнения 6–19, 21, 23–26, «Тренажёр» → «Знак Ь», тест. Обязательных упражнений — ${nR} (≈ ${mR} минут), остальное — по желанию.`,`Ikki kunlik reja (≈ 90 daqiqa). 1-kun — qattiq va yumshoq undoshlar: «Yumshoq belgi Ь» blokigacha nazariya, 1–5, 20, 22-mashqlar, «Trenajyor» → «Qattiq va yumshoq». 2-kun — Ь: qolgan nazariya, «Lugʻat»da ${nC} ta asosiy soʻz, 6–19, 21, 23–26-mashqlar, «Trenajyor» → «Belgi Ь», test. Majburiy mashqlar — ${nR} ta (≈ ${mR} daqiqa), qolgani — ixtiyoriy.`,`A plan for two days (≈ 90 minutes). Day 1 — hard and soft consonants: the theory up to the block «The soft sign Ь», exercises 1–5, 20, 22, the «Trainer» → «Hard and soft». Day 2 — Ь: the rest of the theory, ${nC} core words in «Words», exercises 6–19, 21, 23–26, the «Trainer» → «The sign Ь», the test. Required exercises — ${nR} (≈ ${mR} minutes), the rest is optional.`)}</div>
${E.preface()}
${HD("h2","part","Часть 1. Читаем","1-qism. Oʻqiymiz","Part 1. Reading")}
${T3ti("hs")}${TH.hs.map(T3p).join("")}${pairsTbl}
<p class="hint">${MT("Под слогом — как он читается латиницей (приблизительно): y после согласной — мягкость. Звука в курсе пока нет.","Boʻgʻin ostida — uning lotincha oʻqilishi (taxminan): undoshdan keyingi y — yumshoqlik. Kursda hozircha ovoz yoʻq.","Under each syllable — how it is read in Latin script (approximately): y after a consonant means softness. The course has no audio yet.")}</p>
${T3ti("vow")}${TH.vow.map(T3p).join("")}${vowTbl}
${T3ti("always")}${TH.always.map(T3p).join("")}${alw}
${T3ti("soft")}${TH.soft.map(T3p).join("")}${sndTbl}
<p class="hint">${MT("Знак ′ в чтении — мягкая согласная. Ь в чтении — это знак ′, а не звук.","Oʻqilishdagi ′ belgisi — yumshoq undosh. Ь oʻqilishda ′ belgisi, tovush emas.","The mark ′ in a reading means a soft consonant. Ь in a reading is the mark ′, not a sound.")}</p>
<p class="hint">${MT("Безударные о, е читаются по правилу урока A1-0.6 (о → а, е → и): угол — [у́гал], учитель — [учи́тил′].","Urgʻusiz о, е A1-0.6 darsi qoidasi boʻyicha oʻqiladi (о → а, е → и): угол — [у́гал], учитель — [учи́тил′].","Unstressed о, е are read by the rule of lesson A1-0.6 (о → а, е → и): угол — [у́гал], учитель — [учи́тил′].")}</p>
${TH.pairsT.map(T3p).join("")}
${T3ti("how")}${TH.how.map(T3p).join("")}
${T3ti("write")}${TH.write.map(T3p).join("")}${pic("pismo")}<p><span class="cs"><span>Ь ь</span></span></p>
${T3ti("syl")}${TH.syl.map(T3p).join("")}
${T3ti("words")}
<p>${MT(`Слов: ${nW}. Основных (учите): ${nC}. Дополнительных (читайте, учить по желанию): ${nX}.`,`Soʻzlar: ${nW} ta. Asosiy (yodlang): ${nC} ta. Qoʻshimcha (oʻqing, xohlasangiz yodlang): ${nX} ta.`,`Words: ${nW}. Core (learn them): ${nC}. Extra (read them; learning is optional): ${nX}.`)}</p>
<div class="card">${grid}</div>
<p class="hint">${yh(TH.stressnote)}</p>
<p><button class="btn sec" data-go="voc">${BT("Весь словарь и карточки","Butun lugʻat va kartochkalar","Full word list and flashcards")}</button></p>
${T3ti("sit")}
<div class="card"><h3 style="margin-top:0">${MT("В классе","Sinfda","In the class")}</h3><p>${MT("Преподаватель пишет на доске слова. Новичок читает их вслух.","Oʻqituvchi doskaga soʻzlarni yozadi. Yangi oʻquvchi ularni ovoz chiqarib oʻqiydi.","The teacher writes words on the board. The beginner reads them aloud.")}</p>${board}<p>${MT("Слова для класса: учитель, мальчик, словарь, письмо.","Sinf uchun soʻzlar: учитель, мальчик, словарь, письмо.","Words for the class: учитель, мальчик, словарь, письмо.")}</p>${pic("klass")}</div>
<div class="card"><h3 style="margin-top:0">${MT("На улице","Koʻchada","In the street")}</h3><p>${MT("На улице вывески пишут заглавными буквами:","Koʻchada peshlavhalar bosh harflar bilan yoziladi:","In the street signs are written in capital letters:")}</p>${signs(SIGNS)}${pic("ulica")}</div>
<div class="card"><h3 style="margin-top:0">${MT("В кафе","Kafeda","In the café")}</h3><p>${MT("В меню слова тоже заглавными:","Menyuda soʻzlar ham bosh harflar bilan:","On the menu the words are in capital letters too:")}</p>${menu}${pic("kafe")}</div>
${T3ti("phr")}${phr}
<div class="card"><h3 style="margin-top:0">${esc(nat(TEXTT[0],TEXTT[1],TEXT.t))}</h3>${TEXT.s.map((x,i)=>`<p><span class="ru">${fmt(x)}</span>${trF(TEXT.u[i],TEXT.e[i])}</p>`).join("")}</div>
${HD("h2","part","Часть 2. Запоминаем","2-qism. Yodlaymiz","Part 2. Remembering")}
${mother}
${T3ti("gloss")}${gloss}
${HD("h2","part","Часть 3. Проверьте себя","3-qism. Oʻzingizni tekshiring","Part 3. Check yourself")}
<ul class="check">${TH.chk.map(r=>`<li>${MT(r.ru,r.uz,r.en)}</li>`).join("")}</ul>
${T3ti("next")}<ol>${TH.next.map(r=>`<li>${MT(r.ru,r.uz,r.en)}</li>`).join("")}</ol>
<div class="note"><b>${esc(nat(TH.titles.kbd.uz,TH.titles.kbd.en,TH.titles.kbd.ru))}.</b> ${MT(TH.kbd.ru,TH.kbd.uz,TH.kbd.en)}</div>
${T3no("nokb",TH.nokb)}
<p>${MT(`Сейчас в уроке: ${pl(nW,"слово","слова","слов")} (основных — ${nC}), ${pl(ALL.length,"упражнение","упражнения","упражнений")} (обязательных — ${nR}), ${pl(TESTN,"вопрос","вопроса","вопросов")} в тесте.`,`Darsda: ${nW} ta soʻz (asosiy — ${nC}), ${ALL.length} ta mashq (majburiy — ${nR}), testda ${TESTN} ta savol.`,`In the lesson: ${nW} words (core — ${nC}), ${ALL.length} exercises (required — ${nR}), ${TESTN} questions in the test.`)}</p>
<p><button class="btn" data-go="voc">${BT("К словарю","Lugʻatga","To the words")}</button></p>`;
}
return teor();
};
