/* Теория урока A1-0.10: функция (E) => HTML; вызывается при каждой отрисовке вкладки «Теория». */
LESSON.theory=function(E){
const {S,L,esc,fmt,nat,tl,trF,MT,BT,HD,yh,pl,P,findW,isCore,WORDS,ALL,TESTN}=E;
const lib=LESSON.lib(E);
const {rdW,rdP,melody,OLD}=lib;
const TH=L.th,SIGNS=L.signs,MENU=L.menu,PH=L.ph,TEXT=L.text,TEXT2=L.text2;
const T3p=y=>`<p>${MT(y.ru,y.uz,y.en)}</p>`;
const T3ti=k=>HD("h3","",TH.titles[k].ru,TH.titles[k].uz,TH.titles[k].en);
const T3no=(k,arr)=>`<div class="note"><b>${MT(TH.titles[k].ru,TH.titles[k].uz,TH.titles[k].en)}.</b>${arr.map(T3p).join("")}</div>`;
// слово со знаком ударения: из словаря урока или из накопленных слов
const stW=p=>{const w=findW(p);if(w)return w[0];const o=OLD.find(x=>lib.plainW(x[0])===p);return o?o[0]:p};
function teor(){
 const nW=WORDS.length,nC=WORDS.filter(isCore).length,nX=nW-nC;
 const lang=S.lang;
 const lab=(k,ex)=>nat(`${k} ohang rasmi: ${ex}`,`Melody picture ${k}: ${ex}`,`Рисунок мелодии ${k}: ${ex}`);
 const mf=(kind,syl,peak,ex)=>`<div class="melc">${melody(kind,syl,peak,lab("ИК-"+kind,ex))}<div class="ru">${fmt(ex)}</div></div>`;
 const stepsOl=`<ol class="stp">${TH.steps.map(s=>`<li><span class="tag">A1-${esc(s[0])}</span> ${MT(s[1].ru,s[1].uz,s[1].en)}</li>`).join("")}</ol>`;
 const TRS={молоко:"[малако']",письмо:"[пис′мо']",машина:"[машына]",друг:"[друк]",подъезд:"[падйэ'ст]",обед:"[аб′е'т]"};
 const workTbl=`<div class="card tw"><table class="syt snd"><tr><th>${BT("Слово","Soʻz","Word")}</th><th>${BT("Что смотреть","Nimaga qarash kerak","What to look at")}</th><th>${BT("Слышим","Eshitiladi","Heard")}</th><th>${BT("Чтение","Oʻqilishi","Reading")}</th></tr>${TH.work.map(r=>`<tr><td class="bl">${fmt(stW(r[0]))}</td><td>${MT(r[1].ru,r[1].uz,r[1].en)}<br><i style="display:inline">A1-${esc(r[2])}</i></td><td class="ru">${fmt(TRS[r[0]])}</td><td><i style="display:inline">${esc(rdP(r[0]))}</i></td></tr>`).join("")}</table></div>`;
 const chtoRow=`<div class="card tw"><table class="syt snd"><tr><th>${BT("Слово","Soʻz","Word")}</th><th>${BT("Слышим","Eshitiladi","Heard")}</th><th>${BT("Чтение","Oʻqilishi","Reading")}</th></tr><tr><td class="bl">${fmt("что")}</td><td class="ru">[што]</td><td><i style="display:inline">${esc(rdP("что"))}</i></td></tr></table></div>`;
 const abc=lib.ALPHA;
 const abcB=`<div class="cs">${abc.map(c=>`<span class="${lib.KIND[c]===3?"hd":""}">${c}</span>`).join("")}</div>`;
 const CT=w=>isCore(w)?`<span class="tag core">${lang==="uz"?"asosiy":lang==="en"?"core":"основное"}</span>`:`<span class="tag">${lang==="uz"?"qoʻshimcha":lang==="en"?"extra":"дополнительное"}</span>`;
 const grid=`<div class="wg">${WORDS.map(w=>`<div><b>${fmt(w[0])}</b><em>${esc(rdW(w))} · ${fmt(w[5])}</em>${lang==="ru"?"":`<i>${esc(tl(w))}</i>`}<span>${CT(w)}</span></div>`).join("")}</div>`;
 const signs=arr=>`<div class="signs">${arr.map(s=>{const w=findW(s[0].toLowerCase());return `<div class="sg"><span class="sign">${s[0]}</span>${lang==="ru"||!w?"":`<span class="tr">${esc(tl(w))}</span>`}</div>`}).join("")}</div>`;
 const menu=`<div class="menu">${MENU.map(s=>{const w=findW(s[0].toLowerCase());const o=OLD.find(x=>lib.plainW(x[0]).toUpperCase()===s[0]);const t=w?tl(w):o?(lang==="uz"?o[1]:o[2]):"";return `<p><b>${s[0]}</b>${lang==="ru"||!t?"":`<span class="tr" style="display:inline">${esc(t)}</span>`}</p>`}).join("")}</div>`;
 const cmpTbl=`<div class="card tw"><table class="gl"><tr><th></th><th>${BT("Когда","Qachon","When")}</th><th>${BT("Голос","Ovoz","Voice")}</th><th>${BT("Пример","Misol","Example")}</th></tr>${TH.cmp.map(r=>`<tr><td><b>${esc(r[0])}</b></td><td>${MT(r[1].ru,r[1].uz,r[1].en)}</td><td>${MT(r[2].ru,r[2].uz,r[2].en)}</td><td class="ru">${fmt(r[3])}</td></tr>`).join("")}</table></div>`;
 const phr=`<div class="card">${PH.map(x=>`<p><span class="ru">${fmt(x[0])}</span>${trF(x[1],x[2])}</p>`).join("")}</div>`;
 const txt=(T,tt)=>`<div class="card"><h3 style="margin-top:0">${esc(nat(tt[0],tt[1],T.t))}</h3>${T.s.map((x,i)=>`<p><span class="ik">ИК-${T.k[i]}</span> <span class="ru">${fmt(x)}</span>${trF(T.u[i],T.e[i])}</p>`).join("")}</div>`;
 const recap=`<div class="card tw"><table class="gl"><tr><th>${BT("Урок","Dars","Lesson")}</th><th>${BT("Что вы узнали","Nimalarni bildingiz","What you learned")}</th><th>${BT("Пример","Misol","Example")}</th></tr>${TH.recap.map(r=>`<tr><td><b>A1-${esc(r[0])}</b></td><td>${MT(r[1].ru,r[1].uz,r[1].en)}</td><td class="ru">${fmt(r[2])}</td></tr>`).join("")}</table></div>`;
 const mother=lang==="ru"?"":`<div class="note"><b>${esc(nat(TH.titles.mother.uz,TH.titles.mother.en))}.</b>${(lang==="uz"?TH.mother.uz:TH.mother.en).map(t=>`<p>${esc(t)}</p>`).join("")}</div>`;
 const gloss=lang==="ru"?"":`<div class="card tw"><table class="gl"><tr><th>Русский</th><th>${lang==="uz"?"Oʻzbekcha":"English"}</th></tr>${TH.gloss.map(g=>`<tr><td class="ru">${fmt(g[0])}</td><td>${esc(lang==="uz"?g[1]:g[2])}</td></tr>`).join("")}</table></div>`;
 const goalRu=`Читать слова по шести шагам (слоги, ударение, безударные гласные, мягкость, оглушение, Ь и Ъ); знать три мелодии голоса — ИК-1 (точка), ИК-2 (вопрос со словом кто, что, где), ИК-3 (вопрос без такого слова); повторить весь модуль A1-0; читать и писать ${pl(nW,"слово","слова","слов")}. Это последний урок модуля: следующий — A1-1.1.`;
 const goalUz=`Soʻzlarni olti qadam boʻyicha oʻqish (boʻgʻinlar, urgʻu, urgʻusiz unlilar, yumshoqlik, jarangsizlanish, Ь va Ъ); ovozning uch ohangini bilish — ИК-1 (nuqta), ИК-2 (кто, что, где bilan savol), ИК-3 (bunday soʻzsiz savol); butun A1-0 modulini takrorlash; ${nW} ta soʻzni oʻqish va yozish. Bu modulning oxirgi darsi: keyingisi — A1-1.1.`;
 const goalEn=`To read words by six steps (syllables, stress, unstressed vowels, softness, devoicing, Ь and Ъ); to know three melodies of the voice — ИК-1 (a full stop), ИК-2 (a question with кто, что, где), ИК-3 (a question without such a word); to review the whole module A1-0; to read and write ${nW} words. This is the last lesson of the module: the next one is A1-1.1.`;
 const nR=ALL.filter(e=>e.req).length,mR=ALL.filter(e=>e.req).reduce((a,e)=>a+e.min,0);
 return `<h1>${esc(nat("Soʻzlarni oʻqish va ohang. Modul yakuni","Reading words and intonation. Module review","Чтение слов и интонация. Итог модуля"))}</h1>
<div class="goal"><b>${esc(nat(TH.titles.goal.uz,TH.titles.goal.en,TH.titles.goal.ru))}.</b> ${MT(goalRu,goalUz,goalEn)}</div>
<div class="goal">${MT(`План на два дня (≈ 90 минут). День 1 — чтение: теория до блока «Мелодия голоса», ${nC} основных слов в «Словаре», упражнения 1–16, «Тренажёр» → «Алфавит и буквы», «Читаем слова», «Правила чтения». День 2 — интонация: остальная теория, упражнения 17–27, «Тренажёр» → «Интонация», тест. Обязательных упражнений — ${nR} (≈ ${mR} минут), остальное — по желанию.`,`Ikki kunlik reja (≈ 90 daqiqa). 1-kun — oʻqish: «Ovoz ohangi» blokigacha nazariya, «Lugʻat»da ${nC} ta asosiy soʻz, 1–16-mashqlar, «Trenajyor» → «Alifbo va harflar», «Soʻzlarni oʻqiymiz», «Oʻqish qoidalari». 2-kun — intonatsiya: qolgan nazariya, 17–27-mashqlar, «Trenajyor» → «Intonatsiya», test. Majburiy mashqlar — ${nR} ta (≈ ${mR} daqiqa), qolgani — ixtiyoriy.`,`A plan for two days (≈ 90 minutes). Day 1 — reading: the theory up to the block «The melody of the voice», ${nC} core words in «Words», exercises 1–16, the «Trainer» → «Alphabet and letters», «Reading words», «Reading rules». Day 2 — intonation: the rest of the theory, exercises 17–27, the «Trainer» → «Intonation», the test. Required exercises — ${nR} (≈ ${mR} minutes), the rest is optional.`)}</div>
${E.preface()}
${HD("h2","part","Часть 1. Читаем слова","1-qism. Soʻzlarni oʻqiymiz","Part 1. Reading words")}
${T3ti("steps")}${stepsOl}
${T3ti("work")}${workTbl}
<p class="hint">${MT("В квадратных скобках — как слово слышится; под ним — чтение латиницей (приблизительно). Звука в курсе пока нет.","Kvadrat qavsda — soʻz qanday eshitilishi; ostida — lotincha oʻqilishi (taxminan). Kursda hozircha ovoz yoʻq.","In square brackets — how the word sounds; next to it — the reading in Latin script (approximately). The course has no audio yet.")}</p>
${T3ti("chto")}${TH.chto.map(T3p).join("")}${chtoRow}
${T3ti("words")}
<p>${MT(`Слов: ${nW}. Основных (учите): ${nC}. Дополнительных (читайте, учить по желанию): ${nX}.`,`Soʻzlar: ${nW} ta. Asosiy (yodlang): ${nC} ta. Qoʻshimcha (oʻqing, xohlasangiz yodlang): ${nX} ta.`,`Words: ${nW}. Core (learn them): ${nC}. Extra (read them; learning is optional): ${nX}.`)}</p>
<div class="card">${grid}</div>
<p class="hint">${yh(TH.stressnote)}</p>
<p><button class="btn sec" data-go="voc">${BT("Весь словарь и карточки","Butun lugʻat va kartochkalar","Full word list and flashcards")}</button></p>
${HD("h2","part","Часть 2. Мелодия голоса","2-qism. Ovoz ohangi","Part 2. The melody of the voice")}
${T3ti("mel")}${TH.mel.map(T3p).join("")}
${T3ti("ik1")}${TH.ik1.map(T3p).join("")}
<div class="melrow">${mf(1,["Там","ма","ма"],1,"Там ма'ма.")}${mf(1,["Э","то","сло","во"],2,"Э'то сло'во.")}</div>
${T3ti("ik2")}${TH.ik2.map(T3p).join("")}
<div class="melrow">${mf(2,["Кто","там"],0,"Кто там?")}${mf(2,["Что","э","то"],0,"Что э'то?")}${mf(2,["Где","дом"],0,"Где дом?")}</div>
${T3ti("ik3")}${TH.ik3.map(T3p).join("")}
<div class="melrow">${mf(3,["Там","ма","ма"],1,"Там ма'ма?")}${mf(3,["Э","то","бук","ва"],2,"Э'то бу'ква?")}</div>
${T3ti("cmp")}${cmpTbl}
<p class="hint">${MT("Слова не меняются: «Там мама.» и «Там мама?» пишутся одинаково, различает их только голос и знак в конце.","Soʻzlar oʻzgarmaydi: «Там мама.» va «Там мама?» bir xil yoziladi, ularni faqat ovoz va oxiridagi belgi ajratadi.","The words do not change: «Там мама.» and «Там мама?» are written the same; only the voice and the mark at the end tell them apart.")}</p>
${T3ti("how")}${TH.how.map(T3p).join("")}
${T3ti("texts")}${txt(TEXT,L.textT)}${txt(TEXT2,L.text2T)}
${T3ti("sit")}
<div class="card"><h3 style="margin-top:0">${MT("В классе","Sinfda","In the class")}</h3><p>${MT("Преподаватель пишет на доске слова. Новичок читает их по шести шагам и отвечает на вопросы.","Oʻqituvchi doskaga soʻzlarni yozadi. Yangi oʻquvchi ularni olti qadam boʻyicha oʻqiydi va savollarga javob beradi.","The teacher writes words on the board. The beginner reads them by the six steps and answers questions.")}</p><div class="signs">${["СЛОВО","БУКВА","ВОПРОС","ОТВЕТ"].map(s=>{const w=findW(s.toLowerCase());return `<div class="sg"><span class="sign">${s}</span>${lang==="ru"||!w?"":`<span class="tr">${esc(tl(w))}</span>`}</div>`}).join("")}</div></div>
<div class="card"><h3 style="margin-top:0">${MT("На улице","Koʻchada","In the street")}</h3><p>${MT("На улице вывески пишут заглавными буквами:","Koʻchada peshlavhalar bosh harflar bilan yoziladi:","In the street signs are written in capital letters:")}</p>${signs(SIGNS)}</div>
<div class="card"><h3 style="margin-top:0">${MT("В кафе","Kafeda","In the café")}</h3><p>${MT("В меню слова тоже заглавными:","Menyuda soʻzlar ham bosh harflar bilan:","On the menu the words are in capital letters too:")}</p>${menu}</div>
${T3ti("phr")}${phr}
${HD("h2","part","Часть 3. Итог модуля A1-0","3-qism. A1-0 moduli yakuni","Part 3. Module A1-0 in review")}
${T3ti("recap")}${recap}
${T3ti("abc")}<p>${MT("Теперь вы знаете все 33 буквы: 10 гласных, 21 согласную и два знака (Ь, Ъ). Тёмная рамка — знаки.","Endi siz hamma 33 harfni bilasiz: 10 ta unli, 21 ta undosh va ikkita belgi (Ь, Ъ). Qalin ramka — belgilar.","Now you know all 33 letters: 10 vowels, 21 consonants and two signs (Ь, Ъ). The thick frame marks the signs.")}</p>${abcB}
${HD("h2","part","Часть 4. Запоминаем и проверяем себя","4-qism. Yodlaymiz va oʻzimizni tekshiramiz","Part 4. Remembering and checking yourself")}
${mother}
${T3ti("gloss")}${gloss}
<ul class="check">${TH.chk.map(r=>`<li>${MT(r.ru,r.uz,r.en)}</li>`).join("")}</ul>
${T3ti("next")}<ol>${TH.next.map(r=>`<li>${MT(r.ru,r.uz,r.en)}</li>`).join("")}</ol>
<div class="note"><b>${esc(nat(TH.titles.kbd.uz,TH.titles.kbd.en,TH.titles.kbd.ru))}.</b> ${MT(TH.kbd.ru,TH.kbd.uz,TH.kbd.en)}</div>
${T3no("nokb",TH.nokb)}
<p>${MT(`Сейчас в уроке: ${pl(nW,"слово","слова","слов")} (основных — ${nC}), ${pl(ALL.length,"упражнение","упражнения","упражнений")} (обязательных — ${nR}), ${pl(TESTN,"вопрос","вопроса","вопросов")} в тесте.`,`Darsda: ${nW} ta soʻz (asosiy — ${nC}), ${ALL.length} ta mashq (majburiy — ${nR}), testda ${TESTN} ta savol.`,`In the lesson: ${nW} words (core — ${nC}), ${ALL.length} exercises (required — ${nR}), ${TESTN} questions in the test.`)}</p>
<p><button class="btn" data-go="voc">${BT("К словарю","Lugʻatga","To the words")}</button></p>`;
}
return teor();
};
