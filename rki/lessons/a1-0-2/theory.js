/* Теория урока A1-0.2: функция (E) => HTML; вызывается при каждой отрисовке вкладки «Теория». */
LESSON.theory=function(E){
const {S,L,esc,fmt,nat,tl,trF,MT,BT,HD,yh,pl,P,findW,isCore,WORDS,ALL,TESTN,img}=E;
const {rdS,rdW,lname,lsnd,lfake}=LESSON.lib(E);
const TH=L.th,SYL1=L.syl1,SYL2=L.syl2,SYL3=L.syl3,SYL4=L.syl4,SIGNS=L.signs,MENU=L.menu,PH=L.ph,DLG=L.dlg,NEWL=L.NEWL;
/* иллюстрации: картинки сцен добавит иллюстратор (карточки сцен — в отчёте автора); пока флаг выключен, место пустое */
const ill=(key,o)=>L.scenesReady?img(key,o):"";
const T3p=y=>`<p>${MT(y.ru,y.uz,y.en)}</p>`;
const T3ti=k=>HD("h3","",TH.titles[k].ru,TH.titles[k].uz,TH.titles[k].en);
const T3no=(k,arr)=>`<div class="note"><b>${MT(TH.titles[k].ru,TH.titles[k].uz,TH.titles[k].en)}.</b>${arr.map(T3p).join("")}</div>`;
function teor(){
 const nW=WORDS.length,nC=WORDS.filter(isCore).length,nX=nW-nC;
 const lang=S.lang;
 const hint=i=>lang==="ru"?"":esc(lang==="uz"?TH.letHint[i][0]:TH.letHint[i][1]);
 const noT=l=>lang==="uz"?`[${lfake(l)}] emas`:`not [${lfake(l)}]`;
 const letRows=NEWL.map((l,i)=>`<tr><td class="bl">${l[0]} ${l[1]}</td><td class="nm">${lang==="ru"?"":esc(nat("lotincha ","Latin ",""))}${l[8]}<br><small>${esc(nat("nomi","name","название"))}: ${esc(lname(l))}</small></td><td><b>[${esc(lsnd(l))}]</b>${lang==="ru"?"":` <span class="no">${esc(noT(l))}</span>`}${lang==="ru"?"":`<span class="tr">${hint(i)}</span>`}</td></tr>`).join("");
 const sylT=a=>`<div class="card tw"><table class="syt">${a.map(row=>`<tr>${row.map(s=>`<td>${s}<i>${rdS(s,true)}</i></td>`).join("")}</tr>`).join("")}</table></div>`;
 const CT=w=>isCore(w)?`<span class="tag core">${lang==="uz"?"asosiy":lang==="en"?"core":"основное"}</span>`:`<span class="tag">${lang==="uz"?"qoʻshimcha":lang==="en"?"extra":"дополнительное"}</span>`;
 const grid=`<div class="wg">${WORDS.map(w=>`<div><b>${fmt(w[0])}</b><em>${esc(rdW(w))} · ${fmt(w[5])}</em>${lang==="ru"?"":`<i>${esc(tl(w))}</i>`}<span>${CT(w)}</span></div>`).join("")}</div>`;
 const badges=`<div class="signs">${L.badges.map(b=>`<span class="badge">${b}</span>`).join("")}</div>`;
 const signs=(arr)=>`<div class="signs">${arr.map(s=>{const w=findW(s[0].toLowerCase())||L.prev.find(x=>x[0].replace(/'/g,"")===s[0].toLowerCase());return `<div class="sg"><span class="sign">${s[0]}</span>${lang==="ru"||!w?"":`<span class="tr">${esc(tl(w))}</span>`}</div>`}).join("")}</div>`;
 const menu=`<div class="menu">${MENU.map(s=>{const w=findW(s[0].toLowerCase())||L.prev.find(x=>x[0].replace(/'/g,"")===s[0].toLowerCase());return `<p><b>${s[0]}</b>${lang==="ru"||!w?"":`<span class="tr" style="display:inline">${esc(tl(w))}</span>`}</p>`}).join("")}</div>`;
 const phr=`<div class="card">${PH.map(x=>`<p><span class="ru">${fmt(x[0])}</span>${trF(x[1],x[2])}</p>`).join("")}</div>`;
 const dlg=d=>`<div class="card"><h3 style="margin-top:0">${esc(nat(d.t.uz,d.t.en,d.t.ru))}</h3>${d.s.map((x,i)=>`<p><span class="ru">${fmt(x)}</span>${trF(d.u[i],d.e[i])}</p>`).join("")}</div>`;
 const caseRow=`<div class="cs">${NEWL.map(l=>`<span>${l[0]} ${l[1]}</span>`).join("")}</div>`;
 const handT=`<div class="card tw"><table class="gl"><tr><th>${BT("Буква","Harf","Letter")}</th><th>${BT("Как писать","Qanday yozish kerak","How to write")}</th></tr>${TH.handRows.map(r=>`<tr><td class="ru"><b>${r[0]}</b></td><td>${lang==="ru"?"":esc(lang==="uz"?r[1]:r[2])}</td></tr>`).join("")}</table></div>`;
 const mother=lang==="ru"?"":`<div class="note"><b>${esc(nat(TH.titles.mother.uz,TH.titles.mother.en,TH.titles.mother.ru))}.</b>${(lang==="uz"?TH.mother.uz:TH.mother.en).map(t=>`<p>${esc(t)}</p>`).join("")}</div>`;
 const goalRu=`Прочитать шесть русских букв В, Н, Р, С, У, Х, которые выглядят как латинские, но читаются иначе; читать слоги и ${pl(nW,"слово","слова","слов")} из двенадцати букв двух уроков; писать новые буквы; читать вывески и имена на бейджах.`;
 const goalUz=`Lotin harflariga oʻxshaydigan, lekin boshqacha oʻqiladigan oltita rus harfini oʻqish: В, Н, Р, С, У, Х; ikki dars oʻn ikki harfidan iborat boʻgʻinlar va ${nW} ta soʻzni oʻqish; yangi harflarni yozish; peshlavhalar va nishonlardagi ismlarni oʻqish.`;
 const goalEn=`To read six Russian letters В, Н, Р, С, У, Х that look like Latin ones but are read differently; to read syllables and ${nW} words made of the twelve letters of two lessons; to write the new letters; to read signs and names on badges.`;
 const nR=ALL.filter(e=>e.req).length,mR=ALL.filter(e=>e.req).reduce((a,e)=>a+e.min,0);
 return `<h1>${esc(nat("Aldamchi harflar: В Н Р С У Х","False friends: В Н Р С У Х","Ложные друзья: В Н Р С У Х"))}</h1>
<div class="goal"><b>${esc(nat(TH.titles.goal.uz,TH.titles.goal.en,TH.titles.goal.ru))}.</b> ${MT(goalRu,goalUz,goalEn)}</div>
<div class="goal">${MT(`План: теория, ${nC} основных слов в «Словаре», «Тренажёр», ${nR} обязательных упражнений (≈ ${mR} минут), тест. Остальное — по желанию.`,`Reja: nazariya, «Lugʻat»da ${nC} ta asosiy soʻz, «Trenajyor», ${nR} ta majburiy mashq (≈ ${mR} daqiqa), test. Qolgani — ixtiyoriy.`,`The plan: the theory, ${nC} core words in «Words», the «Trainer», ${nR} required exercises (≈ ${mR} minutes), the test. The rest is optional.`)}</div>
${E.preface()}
${HD("h2","part","Часть 1. Читаем","1-qism. Oʻqiymiz","Part 1. Reading")}
${T3ti("rev")}${TH.rev.map(T3p).join("")}<div class="card"><p class="ru">${TH.revWords.map(w=>fmt(w)).join(" · ")}</p></div>
${T3ti("why")}${TH.why.map(T3p).join("")}
${T3ti("letters")}
<div class="card tw"><table class="lt"><tr><th>${BT("Буква","Harf","Letter")}</th><th>${BT("Выглядит как","Qanday koʻrinadi","Looks like")}</th><th>${BT("Читается","Qanday oʻqiladi","It is read")}</th></tr>${letRows}</table></div>
<p class="hint">${MT("Звуки даны латиницей приблизительно: звука в курсе пока нет. Знак «не» показывает, как читать НЕЛЬЗЯ.","Tovushlar lotin harflarida taxminan berilgan: kursda hozircha ovoz yoʻq. «emas» belgisi qanday oʻqish MUMKIN EMASligini koʻrsatadi.","The sounds are given approximately in Latin script: the course has no audio yet. «not» shows how NOT to read.")}</p>
${T3no("snd",TH.snd)}
${T3ti("syl")}${TH.syl.map(T3p).join("")}${sylT(SYL1)}${sylT(SYL2)}
<p class="hint">${MT("Под слогом — как он читается латиницей (приблизительно).","Boʻgʻin ostida — uning lotincha oʻqilishi (taxminan).","Under each syllable — how it is read in Latin script (approximately).")}</p>
${T3ti("closed")}${TH.closed.map(T3p).join("")}${sylT(SYL3)}${sylT(SYL4)}
${T3ti("words")}
<p>${MT(`Слов: ${nW}. Основных (учите): ${nC}. Дополнительных (читайте, учить по желанию): ${nX}. Слова урока A1-0.1 тоже остаются с вами: кто, как, так, там, мама, кот…`,`Soʻzlar: ${nW} ta. Asosiy (yodlang): ${nC} ta. Qoʻshimcha (oʻqing, xohlasangiz yodlang): ${nX} ta. A1-0.1 dars soʻzlari ham siz bilan qoladi: кто, как, так, там, мама, кот…`,`Words: ${nW}. Core (learn them): ${nC}. Extra (read them; learning is optional): ${nX}. The words of lesson A1-0.1 stay with you too: кто, как, так, там, мама, кот…`)}</p>
<div class="card">${grid}</div>
<p class="hint">${MT("Под словом: чтение латиницей и слоги; знак ´ — ударный слог. «он», «она» — слова про человека: «он» — мальчик, мужчина; «она» — девочка, женщина. «вот» и «нет» — маленькие слова. Латиница под словом — чтение по буквам, как оно написано; о безударных «о» и «е» — урок A1-0.6.","Soʻz ostida: lotincha oʻqilishi va boʻgʻinlar; ´ belgisi — urgʻuli boʻgʻin. «он», «она» — inson haqidagi soʻzlar: «он» — oʻgʻil bola, erkak; «она» — qiz bola, ayol. «вот» va «нет» — kichik soʻzlar. Soʻz ostidagi lotincha yozuv — harflar boʻyicha oʻqilishi, yozilganidek; urgʻusiz «о» va «е» haqida — A1-0.6 darsi.","Under each word: the reading in Latin script and the syllables; the mark ´ is the stressed syllable. «он», «она» are words about a person: «он» is a boy or a man; «она» is a girl or a woman. «вот» and «нет» are small words. The Latin under a word is a letter-by-letter reading, as it is written; about unstressed «о» and «е» — lesson A1-0.6.")}</p>
<p><button class="btn sec" data-go="voc">${BT("Весь словарь и карточки","Butun lugʻat va kartochkalar","Full word list and flashcards")}</button></p>
${T3ti("read")}${TH.read.map(T3p).join("")}
${T3ti("sit")}
<div class="card"><h3 style="margin-top:0">${MT("В классе","Sinfda","In the class")}</h3><p>${MT("На бейджах написаны имена. Вова, Рома, Макс — мальчики. Вера, Ната — девочки.","Nishonlarda ismlar yozilgan. Вова, Рома, Макс — oʻgʻil bolalar. Вера, Ната — qiz bolalar.","Names are written on the badges. Вова, Рома, Макс are boys. Вера, Ната are girls.")}</p>${badges}${ill("bejdzhi2")}${L.names.map(n=>`<p class="tr" style="display:block">${esc(nat(n[1],n[2]))}</p>`).join("")}${dlg(DLG[0])}</div>
<div class="card"><h3 style="margin-top:0">${MT("На улице","Koʻchada","In the street")}</h3><p>${MT("На улице вывески пишут заглавными буквами:","Koʻchada peshlavhalar bosh harflar bilan yoziladi:","In the street signs are written in capital letters:")}</p>${signs(SIGNS)}${ill("ulica")}<p><span class="ru">${fmt("Там метро.")}</span>${trF(PH[8][1],PH[8][2])}</p><p><span class="ru">${fmt("Там ресторан.")}</span>${trF(PH[9][1],PH[9][2])}</p></div>
<div class="card"><h3 style="margin-top:0">${MT("В кафе","Kafeda","In the café")}</h3><p>${MT("В меню слова тоже заглавными:","Menyuda soʻzlar ham bosh harflar bilan:","On the menu the words are in capital letters too:")}</p>${menu}${ill("kafe2")}${dlg(DLG[1])}</div>
${T3ti("phr")}${phr}
${HD("h2","part","Часть 2. Запоминаем","2-qism. Yodlaymiz","Part 2. Remembering")}
${T3ti("stress")}${TH.stress.map(T3p).join("")}<p class="hint">${yh(TH.stressnote)}</p>
${T3no("unstr",TH.unstr)}
${T3ti("hand")}${TH.hand.map(T3p).join("")}${handT}${TH.handNote.map(T3p).join("")}
${T3ti("case")}${caseRow}${TH.caseTxt.map(T3p).join("")}
${T3no("punct",TH.punct)}
${mother}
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
