/* Теория урока A1-0.3: функция (E) => HTML; вызывается при каждой отрисовке вкладки «Теория». */
LESSON.theory=function(E){
const {S,L,esc,fmt,nat,tl,trF,MT,BT,HD,yh,pl,P,findW,isCore,WORDS,ALL,TESTN}=E;
const {rdS,rdW,lname,lsnd}=LESSON.lib(E);
const TH=L.th,SYL3=L.syl3,SIGNS=L.signs,MENU=L.menu,PH=L.ph,TEXT=L.text,TEXTT=L.textT,LET=L.letters,OLD=L.oldLetters;
const T3p=y=>`<p>${MT(y.ru,y.uz,y.en)}</p>`;
const T3ti=k=>HD("h3","",TH.titles[k].ru,TH.titles[k].uz,TH.titles[k].en);
const T3no=(k,arr)=>`<div class="note"><b>${MT(TH.titles[k].ru,TH.titles[k].uz,TH.titles[k].en)}.</b>${arr.map(T3p).join("")}</div>`;
// иллюстрации: показываем, только если сцена подключена в LESSON.scenes (картинки делает иллюстратор позже)
const pic=k=>(Array.isArray(L.scenes)?L.scenes.includes(k):L.scenes&&L.scenes[k])?E.img(k):"";
function teor(){
 const nW=WORDS.length,nC=WORDS.filter(isCore).length,nX=nW-nC;
 const lang=S.lang;
 const letRows=LET.map((l,i)=>`<tr><td class="bl">${l[0]} ${l[1]}</td><td class="nm">${lname(l)}</td><td>${lsnd(l)}${lang==="ru"?"":`<span class="tr">${esc(lang==="uz"?TH.letHint[i][0]:TH.letHint[i][1])}</span>`}</td><td>${lang==="ru"?"":esc(lang==="uz"?TH.letHint[i][2]:TH.letHint[i][3])}</td></tr>`).join("");
 const oldRow=`<div class="cs">${OLD.map(l=>`<span>${l[0]} ${l[1]}</span>`).join("")}</div>`;
 const sylG=`<div class="card tw"><table class="syt">${L.sylCons.map(c=>`<tr>${L.sylVows.map(v=>`<td>${c+v}<i>${rdS(c+v,true)}</i></td>`).join("")}</tr>`).join("")}</table></div>`;
 const sylT=a=>`<div class="card tw"><table class="syt">${a.map(row=>`<tr>${row.map(s=>`<td>${s}<i>${esc(LESSON.lib(E).FIN[s]||rdS(s,true))}</i></td>`).join("")}</tr>`).join("")}</table></div>`;
 const CT=w=>isCore(w)?`<span class="tag core">${lang==="uz"?"asosiy":lang==="en"?"core":"основное"}</span>`:`<span class="tag">${lang==="uz"?"qoʻshimcha":lang==="en"?"extra":"дополнительное"}</span>`;
 const grid=`<div class="wg">${WORDS.map(w=>`<div><b>${fmt(w[0])}</b><em>${esc(rdW(w))} · ${fmt(w[5])}</em>${lang==="ru"?"":`<i>${esc(tl(w))}</i>`}<span>${CT(w)}</span></div>`).join("")}</div>`;
 const signs=arr=>`<div class="signs">${arr.map(s=>{const w=findW(s[0].toLowerCase());return `<div class="sg"><span class="sign">${s[0]}</span>${lang==="ru"||!w?"":`<span class="tr">${esc(tl(w))}</span>`}</div>`}).join("")}</div>`;
 const menu=`<div class="menu">${MENU.map(s=>{const w=findW(s[0].toLowerCase());return `<p><b>${s[0]}</b>${lang==="ru"||!w?"":`<span class="tr" style="display:inline">${esc(tl(w))}</span>`}</p>`}).join("")}</div>`;
 const badges=`<p>${L.badges.map(b=>`<span class="badge">${b}</span>`).join(" ")}</p>`;
 const phr=`<div class="card">${PH.filter(x=>!/^Там [а-я]+\.$/.test(x[0])).map(x=>`<p><span class="ru">${fmt(x[0])}</span>${trF(x[1],x[2])}</p>`).join("")}</div>`;
 const dlgC=`<div class="card">${L.dlgClass.map(d=>{const r=L.roles.cls[d[0]];return `<p><span class="tag">${MT(r[0],r[1],r[2])}</span> <span class="ru">${fmt(d[1])}</span>${trF(d[2],d[3])}</p>`}).join("")}</div>`;
 const dlgK=`<div class="card">${L.dlgCafe.map(d=>`<p><span class="ru">${fmt(d[0])}</span>${trF(d[1],d[2])}</p>`).join("")}</div>`;
 const caseRow=`<div class="cs">${LET.map(l=>`<span>${l[0]} ${l[1]}</span>`).join("")}</div>`;
 const mother=lang==="ru"?"":`<div class="note"><b>${esc(nat(TH.titles.mother.uz,TH.titles.mother.en))}.</b>${(lang==="uz"?TH.mother.uz:TH.mother.en).map(t=>`<p>${esc(t)}</p>`).join("")}</div>`;
 const goalRu=`Прочитать шесть новых букв Б, Г, Д, Л, П, И (всего вы знаете 18 букв); читать слоги и ${pl(nW,"слово","слова","слов")}; писать новые буквы прописными и строчными; читать вывески, меню и имена на бейджах; спросить «Кто он?» и ответить.`;
 const goalUz=`Oltita yangi rus harfini oʻqish: Б, Г, Д, Л, П, И (jami 18 ta harfni bilasiz); boʻgʻinlarni va ${nW} ta soʻzni oʻqish; yangi harflarni bosh va kichik shaklda yozish; peshlavhalar, menyu va nishonlardagi ismlarni oʻqish; «Кто он?» deb soʻrash va javob berish.`;
 const goalEn=`To read six new Russian letters Б, Г, Д, Л, П, И (you will know 18 letters in all); to read syllables and ${nW} words; to write the new letters in capital and small forms; to read signs, menus and names on badges; to ask «Кто он?» and answer.`;
 const nR=ALL.filter(e=>e.req).length,mR=ALL.filter(e=>e.req).reduce((a,e)=>a+e.min,0),tot=Math.round((25+10+mR+10)/5)*5;
 return `<h1>${esc(nat("Yangi harflar: Б Г Д Л П И","New letters: Б Г Д Л П И","Новые буквы: Б Г Д Л П И"))}</h1>
<div class="goal"><b>${esc(nat(TH.titles.goal.uz,TH.titles.goal.en,TH.titles.goal.ru))}.</b> ${MT(goalRu,goalUz,goalEn)}</div>
<div class="goal">${MT(`План на два захода (≈ ${tot} минут): теория и слова — 25 минут, «Тренажёр» — 10, ${nR} обязательных упражнений — ≈ ${mR} минут, тест — 10. Основных слов в «Словаре»: ${nC}. Остальное — по желанию.`,`Ikki bosqichli reja (≈ ${tot} daqiqa): nazariya va soʻzlar — 25 daqiqa, «Trenajyor» — 10, ${nR} ta majburiy mashq — ≈ ${mR} daqiqa, test — 10. «Lugʻat»da ${nC} ta asosiy soʻz. Qolgani — ixtiyoriy.`,`A plan in two sittings (≈ ${tot} minutes): theory and words — 25 minutes, the «Trainer» — 10, ${nR} required exercises — ≈ ${mR} minutes, the test — 10. Core words in «Words»: ${nC}. The rest is optional.`)}</div>
${pic("cover")}
${E.preface()}
${HD("h2","part","Часть 1. Читаем","1-qism. Oʻqiymiz","Part 1. Reading")}
${T3ti("review")}${oldRow}${TH.review.map(T3p).join("")}
${T3ti("letters")}
${pic("klass")}
<div class="card tw"><table class="lt"><tr><th>${BT("Буква","Harf","Letter")}</th><th>${BT("Название","Nomi","Name")}</th><th>${BT("Звук (латиницей)","Tovush (lotincha)","Sound (in Latin script)")}</th><th>${BT("Как запомнить","Qanday yodlash","How to remember")}</th></tr>${letRows}</table></div>
<p class="hint">${MT("Названия и звуки даны латиницей приблизительно: звука в курсе пока нет.","Nomlar va tovushlar lotin harflarida taxminan berilgan: kursda hozircha ovoz yoʻq.","Names and sounds are given approximately in Latin script: the course has no audio yet.")}</p>
${T3ti("pairs")}${TH.pairs.map(T3p).join("")}
<div class="cs"><span>ба — па</span><span>да — та</span><span>га — ка</span></div>
${T3ti("syl")}${TH.syl.map(T3p).join("")}${sylG}
<p class="hint">${MT("Под слогом — как он читается латиницей (приблизительно).","Boʻgʻin ostida — uning lotincha oʻqilishi (taxminan).","Under each syllable — how it is read in Latin script (approximately).")}</p>
${T3ti("closed")}${TH.closed.map(T3p).join("")}${sylT(SYL3)}
${T3ti("words")}
<p>${MT(`Слов: ${nW}. Основных (учите): ${nC}. Дополнительных (читайте, учить по желанию): ${nX}.`,`Soʻzlar: ${nW} ta. Asosiy (yodlang): ${nC} ta. Qoʻshimcha (oʻqing, xohlasangiz yodlang): ${nX} ta.`,`Words: ${nW}. Core (learn them): ${nC}. Extra (read them; learning is optional): ${nX}.`)}</p>
<div class="card">${grid}</div>
<p class="hint">${MT("Под словом: чтение латиницей и слоги; знак ´ — ударный слог. «он, она, они» — маленькие слова (он — мужчина или мальчик, она — женщина или девочка), «да» и «нет» — ответы, остальные — названия людей и вещей. Латиница — чтение по буквам; о безударных «о» и «е» — в уроке A1-0.6.","Soʻz ostida: lotincha oʻqilishi va boʻgʻinlar; ´ belgisi — urgʻuli boʻgʻin. «он, она, они» — kichik soʻzlar (он — erkak yoki oʻgʻil bola, она — ayol yoki qiz bola), «да» va «нет» — javoblar, qolganlari — odamlar va narsalarning nomlari. Lotincha yozuv — harflar boʻyicha oʻqilishi; urgʻusiz «о» va «е» haqida — A1-0.6 darsida.","Under each word: the reading in Latin script and the syllables; the mark ´ is the stressed syllable. «он, она, они» are small words (он is a man or a boy, она is a woman or a girl), «да» and «нет» are answers, the rest are names of people and things. The Latin is a letter-by-letter reading; about unstressed «о» and «е» — in lesson A1-0.6.")}</p>
<p><button class="btn sec" data-go="voc">${BT("Весь словарь и карточки","Butun lugʻat va kartochkalar","Full word list and flashcards")}</button></p>
${T3ti("read")}${TH.read.map(T3p).join("")}
${T3ti("sit")}
<div class="card"><h3 style="margin-top:0">${MT("В классе","Sinfda","In the class")}</h3><p>${MT("На бейджах написаны имена. Дима и Тимур — мальчики, Лида и Дилдора — девочки.","Nishonlarda ismlar yozilgan. Dima va Timur — oʻgʻil bolalar, Lida va Dildora — qiz bolalar.","Names are written on the badges. Dima and Timur are boys, Lida and Dildora are girls.")}</p>${badges}${pic("bejdzhi")}${dlgC}</div>
<div class="card"><h3 style="margin-top:0">${MT("На улице","Koʻchada","In the street")}</h3><p>${MT("На улице вывески пишут заглавными буквами:","Koʻchada peshlavhalar bosh harflar bilan yoziladi:","In the street signs are written in capital letters:")}</p>${signs(SIGNS)}${pic("vyveski")}<p><span class="ru">${fmt("Там банк. Там город.")}</span></p></div>
<div class="card"><h3 style="margin-top:0">${MT("В кафе","Kafeda","In the café")}</h3><p>${MT("В меню слова тоже заглавными:","Menyuda soʻzlar ham bosh harflar bilan:","On the menu the words are in capital letters too:")}</p>${menu}${pic("kafe")}${dlgK}</div>
${T3ti("phr")}${phr}
<div class="card"><h3 style="margin-top:0">${esc(nat(TEXTT[0],TEXTT[1],TEXT.t))}</h3>${TEXT.s.map((x,i)=>`<p><span class="ru">${fmt(x)}</span>${trF(TEXT.u[i],TEXT.e[i])}</p>`).join("")}</div>
${HD("h2","part","Часть 2. Запоминаем","2-qism. Yodlaymiz","Part 2. Remembering")}
${T3ti("stress")}${TH.stress.map(T3p).join("")}<p class="hint">${yh(TH.stressnote)}</p>
${T3ti("fin")}${TH.fin.map(T3p).join("")}
${T3ti("hand")}${TH.hand.map(T3p).join("")}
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
