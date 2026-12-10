/* Теория урока A1-0.9: функция (E) => HTML; вызывается при каждой отрисовке вкладки «Теория». */
LESSON.theory=function(E){
const {S,L,esc,fmt,nat,tl,trF,MT,BT,HD,yh,pl,P,findW,isCore,WORDS,ALL,TESTN}=E;
const {rdS,rdW}=LESSON.lib(E);
const TH=L.th,SIGNS=L.signs,MENU=L.menu,PH=L.ph,TEXT=L.text,TEXTT=L.textT;
const T3p=y=>`<p>${MT(y.ru,y.uz,y.en)}</p>`;
const T3ti=k=>HD("h3","",TH.titles[k].ru,TH.titles[k].uz,TH.titles[k].en);
const T3no=(k,arr)=>`<div class="note"><b>${MT(TH.titles[k].ru,TH.titles[k].uz,TH.titles[k].en)}.</b>${arr.map(T3p).join("")}</div>`;
function teor(){
 const nW=WORDS.length,nC=WORDS.filter(isCore).length,nX=nW-nC;
 const lang=S.lang;
 const U=c=>c.toUpperCase();
 const sy=s=>`<td>${s}<i>${esc(rdS(s,true))}</i></td>`;
 const pairsTbl=`<div class="card tw"><table class="syt"><tr><th>${BT("Звонкая","Jarangli","Voiced")}</th><th>${BT("Глухая","Jarangsiz","Voiceless")}</th><th colspan="2">${BT("Слоги","Boʻgʻinlar","Syllables")}</th></tr>${TH.pairs6.map(r=>`<tr><td class="bl">${U(r[0])} ${r[0]}</td><td class="bl">${U(r[1])} ${r[1]}</td>${sy(r[0]+"а")}${sy(r[1]+"а")}</tr>`).join("")}</table></div>`;
 const nopair=`<div class="cs"><span class="hd">М м</span><span class="hd">Н н</span><span class="hd">Л л</span><span class="hd">Р р</span><span class="hd">Й й</span><span class="sf">Х х</span><span class="sf">Ц ц</span><span class="sf">Ч ч</span><span class="sf">Щ щ</span></div><p class="hint">${MT("Слева (тёмная рамка) — всегда звонкие, справа (светлая рамка) — всегда глухие.","Chapda (qalin ramka) — doim jarangli, oʻngda (ingichka ramka) — doim jarangsiz.","The first five (thick frame) are always voiced, the last four (thin frame) are always voiceless.")}</p>`;
 const sndRow=(r,mark)=>{const w=findW(r[0]);return `<tr><td class="bl">${fmt(w[0])}</td><td>${esc(U(r[2]))} → ${esc(U(r[3]))}</td><td>[${esc(r[1])}]</td><td><i style="display:inline">${esc(rdW(w))}</i></td></tr>`};
 const sndHead=`<tr><th>${BT("Слово","Soʻz","Word")}</th><th>${BT("Пишем → слышим","Yozamiz → eshitamiz","We write → we hear")}</th><th>${BT("Слышим","Eshitiladi","Heard")}</th><th>${BT("Чтение","Oʻqilishi","Reading")}</th></tr>`;
 const endTbl=`<div class="card tw"><table class="syt snd">${sndHead}${TH.endw.map(sndRow).join("")}</table></div>`;
 const beforeTbl=`<div class="card tw"><table class="syt snd">${sndHead}${TH.beforew.map(sndRow).join("")}</table></div>`;
 const cmpTbl=`<div class="card tw"><table class="gl"><tr><th></th><th>${BT("Где стоит","Qayerda turadi","Where it stands")}</th><th>${BT("Что показывает","Nimani koʻrsatadi","What it shows")}</th></tr>${TH.cmp.map(r=>`<tr><td><b>${MT(r[0].ru,r[0].uz,r[0].en)}</b></td><td>${MT(r[1].ru,r[1].uz,r[1].en)}</td><td>${MT(r[2].ru,r[2].uz,r[2].en)}<br><span class="ru">${fmt(r[3])}</span></td></tr>`).join("")}</table></div>`;
 const hsw=[["объект","аб-йэкт"],["въезд","в-йэст"],["подъезд","пад-йэст"],["объём","аб-йом"]];
 const hsTbl=`<div class="card tw"><table class="syt snd"><tr><th>${BT("Слово","Soʻz","Word")}</th><th>${BT("Слоги","Boʻgʻinlar","Syllables")}</th><th>${BT("Слышим","Eshitiladi","Heard")}</th><th>${BT("Чтение","Oʻqilishi","Reading")}</th></tr>${hsw.map(r=>{const w=findW(r[0]);return `<tr><td class="bl">${fmt(w[0])}</td><td class="ru">${fmt(w[5])}</td><td>[${esc(r[1])}]</td><td><i style="display:inline">${esc(rdW(w))}</i></td></tr>`}).join("")}</table></div>`;
 const abc="А Б В Г Д Е Ё Ж З И Й К Л М Н О П Р С Т У Ф Х Ц Ч Ш Щ Ъ Ы Ь Э Ю Я".split(" ");
 const abcB=`<div class="cs">${abc.map(c=>`<span class="${c==="Ъ"?"hd":""}">${c}</span>`).join("")}</div>`;
 const CT=w=>isCore(w)?`<span class="tag core">${lang==="uz"?"asosiy":lang==="en"?"core":"основное"}</span>`:`<span class="tag">${lang==="uz"?"qoʻshimcha":lang==="en"?"extra":"дополнительное"}</span>`;
 const grid=`<div class="wg">${WORDS.map(w=>`<div><b>${fmt(w[0])}</b><em>${esc(rdW(w))} · ${fmt(w[5])}</em>${lang==="ru"?"":`<i>${esc(tl(w))}</i>`}<span>${CT(w)}</span></div>`).join("")}</div>`;
 const signs=arr=>`<div class="signs">${arr.map(s=>{const w=findW(s[0].toLowerCase());return `<div class="sg"><span class="sign">${s[0]}</span>${lang==="ru"||!w?"":`<span class="tr">${esc(tl(w))}</span>`}</div>`}).join("")}</div>`;
 const menu=`<div class="menu">${MENU.map(s=>{const w=findW(s[0].toLowerCase());return `<p><b>${s[0]}</b>${lang==="ru"||!w?"":`<span class="tr" style="display:inline">${esc(tl(w))}</span>`}</p>`}).join("")}</div>`;
 const board=`<div class="signs">${["ДРУГ","СКАЗКА","ОБЪЁМ","ГОД"].map(s=>{const w=findW(s.toLowerCase());return `<div class="sg"><span class="sign">${s}</span>${lang==="ru"||!w?"":`<span class="tr">${esc(tl(w))}</span>`}</div>`}).join("")}</div>`;
 const phr=`<div class="card">${PH.map(x=>`<p><span class="ru">${fmt(x[0])}</span>${trF(x[1],x[2])}</p>`).join("")}</div>`;
 const mother=lang==="ru"?"":`<div class="note"><b>${esc(nat(TH.titles.mother.uz,TH.titles.mother.en))}.</b>${(lang==="uz"?TH.mother.uz:TH.mother.en).map(t=>`<p>${esc(t)}</p>`).join("")}</div>`;
 const gloss=lang==="ru"?"":`<div class="card tw"><table class="gl"><tr><th>Русский</th><th>${lang==="uz"?"Oʻzbekcha":"English"}</th></tr>${TH.gloss.map(g=>`<tr><td class="ru">${fmt(g[0])}</td><td>${esc(lang==="uz"?g[1]:g[2])}</td></tr>`).join("")}</table></div>`;
 const goalRu=`Различать звонкие и глухие согласные (пары Б—П, В—Ф, Г—К, Д—Т, Ж—Ш, З—С); читать слова с оглушением (друг — [друк], ложка — [лошка]); знать, что буква не меняется; понимать Ъ (объект, въезд, подъезд); читать и писать ${pl(nW,"слово","слова","слов")}. Теперь вы знаете все буквы русского алфавита.`;
 const goalUz=`Jarangli va jarangsiz undoshlarni farqlash (Б—П, В—Ф, Г—К, Д—Т, Ж—Ш, З—С juftliklari); jarangsizlanishli soʻzlarni oʻqish (друг — [друк], ложка — [лошка]); harf oʻzgarmasligini bilish; Ъ ni tushunish (объект, въезд, подъезд); ${nW} ta soʻzni oʻqish va yozish. Endi siz rus alifbosining barcha harflarini bilasiz.`;
 const goalEn=`To tell voiced and voiceless consonants apart (the pairs Б—П, В—Ф, Г—К, Д—Т, Ж—Ш, З—С); to read words with devoicing (друг — [друк], ложка — [лошка]); to know that the letter does not change; to understand Ъ (объект, въезд, подъезд); to read and write ${nW} words. Now you know all the letters of the Russian alphabet.`;
 const nR=ALL.filter(e=>e.req).length,mR=ALL.filter(e=>e.req).reduce((a,e)=>a+e.min,0);
 return `<h1>${esc(nat("Jarangli va jarangsiz undoshlar. Oxirida jarangsizlanish. Ъ","Voiced and voiceless consonants. Devoicing. The sign Ъ","Звонкие и глухие. Оглушение. Ъ"))}</h1>
<div class="goal"><b>${esc(nat(TH.titles.goal.uz,TH.titles.goal.en,TH.titles.goal.ru))}.</b> ${MT(goalRu,goalUz,goalEn)}</div>
<div class="goal">${MT(`План на два дня (≈ 90 минут). День 1 — звонкие и глухие, оглушение: теория до блока «Твёрдый знак Ъ», упражнения 1–8, 20, 22, «Тренажёр» → «Звонкие и глухие» и «Оглушение». День 2 — Ъ: остальная теория, ${nC} основных слов в «Словаре», упражнения 9–19, 21, 23–26, «Тренажёр» → «Знак Ъ», тест. Обязательных упражнений — ${nR} (≈ ${mR} минут), остальное — по желанию.`,`Ikki kunlik reja (≈ 90 daqiqa). 1-kun — jarangli va jarangsiz undoshlar, jarangsizlanish: «Qattiq belgi Ъ» blokigacha nazariya, 1–8, 20, 22-mashqlar, «Trenajyor» → «Jarangli va jarangsiz» va «Jarangsizlanish». 2-kun — Ъ: qolgan nazariya, «Lugʻat»da ${nC} ta asosiy soʻz, 9–19, 21, 23–26-mashqlar, «Trenajyor» → «Belgi Ъ», test. Majburiy mashqlar — ${nR} ta (≈ ${mR} daqiqa), qolgani — ixtiyoriy.`,`A plan for two days (≈ 90 minutes). Day 1 — voiced and voiceless consonants, devoicing: the theory up to the block «The hard sign Ъ», exercises 1–8, 20, 22, the «Trainer» → «Voiced and voiceless» and «Devoicing». Day 2 — Ъ: the rest of the theory, ${nC} core words in «Words», exercises 9–19, 21, 23–26, the «Trainer» → «The sign Ъ», the test. Required exercises — ${nR} (≈ ${mR} minutes), the rest is optional.`)}</div>
${E.preface()}
${HD("h2","part","Часть 1. Читаем","1-qism. Oʻqiymiz","Part 1. Reading")}
${T3ti("hear")}${TH.hear.map(T3p).join("")}${pairsTbl}
<p class="hint">${MT("Под слогом — как он читается латиницей (приблизительно). Звука в курсе пока нет.","Boʻgʻin ostida — uning lotincha oʻqilishi (taxminan). Kursda hozircha ovoz yoʻq.","Under each syllable — how it is read in Latin script (approximately). The course has no audio yet.")}</p>
${T3ti("nopair")}${TH.nopair.map(T3p).join("")}${nopair}
${T3ti("end")}${TH.end.map(T3p).join("")}${endTbl}
<p class="hint">${MT("В квадратных скобках — как слово слышится. Безударные о, е читаются по правилу урока A1-0.6 (о → а, е → и).","Kvadrat qavsda — soʻz qanday eshitilishi. Urgʻusiz о, е A1-0.6 darsi qoidasi boʻyicha oʻqiladi (о → а, е → и).","In square brackets — how the word sounds. Unstressed о, е are read by the rule of lesson A1-0.6 (о → а, е → и).")}</p>
${T3ti("before")}${TH.before.map(T3p).join("")}${beforeTbl}
${T3ti("spell")}${TH.spell.map(T3p).join("")}
${T3ti("hs")}${TH.hs.map(T3p).join("")}${hsTbl}
${T3ti("cmp")}${cmpTbl}
${T3ti("how")}${TH.how.map(T3p).join("")}
${T3ti("write")}${TH.write.map(T3p).join("")}<p><span class="cs"><span>Ъ ъ</span><span>Ь ь</span></span></p>
${T3ti("syl")}${TH.syl.map(T3p).join("")}
${T3ti("abc")}<p>${MT("Теперь вы знаете все 33 буквы: 10 гласных, 21 согласную и два знака (Ь, Ъ). Тёмная рамка — новая буква урока.","Endi siz hamma 33 harfni bilasiz: 10 ta unli, 21 ta undosh va ikkita belgi (Ь, Ъ). Qalin ramka — darsning yangi harfi.","Now you know all 33 letters: 10 vowels, 21 consonants and two signs (Ь, Ъ). The thick frame is the new letter of the lesson.")}</p>${abcB}
${T3ti("words")}
<p>${MT(`Слов: ${nW}. Основных (учите): ${nC}. Дополнительных (читайте, учить по желанию): ${nX}.`,`Soʻzlar: ${nW} ta. Asosiy (yodlang): ${nC} ta. Qoʻshimcha (oʻqing, xohlasangiz yodlang): ${nX} ta.`,`Words: ${nW}. Core (learn them): ${nC}. Extra (read them; learning is optional): ${nX}.`)}</p>
<div class="card">${grid}</div>
<p class="hint">${yh(TH.stressnote)}</p>
<p><button class="btn sec" data-go="voc">${BT("Весь словарь и карточки","Butun lugʻat va kartochkalar","Full word list and flashcards")}</button></p>
${T3ti("sit")}
<div class="card"><h3 style="margin-top:0">${MT("В классе","Sinfda","In the class")}</h3><p>${MT("Преподаватель пишет на доске слова. Новичок читает их вслух: так, как они слышатся, и пишет так, как они пишутся.","Oʻqituvchi doskaga soʻzlarni yozadi. Yangi oʻquvchi ularni eshitilgandek ovoz chiqarib oʻqiydi va yozilgandek yozadi.","The teacher writes words on the board. The beginner reads them aloud as they sound and writes them as they are spelled.")}</p>${board}<p>${MT("Слова для класса: друг, год, сказка, объект, объём.","Sinf uchun soʻzlar: друг, год, сказка, объект, объём.","Words for the class: друг, год, сказка, объект, объём.")}</p></div>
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
${T3no("nokb",TH.nokb)}
<p>${MT(`Сейчас в уроке: ${pl(nW,"слово","слова","слов")} (основных — ${nC}), ${pl(ALL.length,"упражнение","упражнения","упражнений")} (обязательных — ${nR}), ${pl(TESTN,"вопрос","вопроса","вопросов")} в тесте.`,`Darsda: ${nW} ta soʻz (asosiy — ${nC}), ${ALL.length} ta mashq (majburiy — ${nR}), testda ${TESTN} ta savol.`,`In the lesson: ${nW} words (core — ${nC}), ${ALL.length} exercises (required — ${nR}), ${TESTN} questions in the test.`)}</p>
<p><button class="btn" data-go="voc">${BT("К словарю","Lugʻatga","To the words")}</button></p>`;
}
return teor();
};
