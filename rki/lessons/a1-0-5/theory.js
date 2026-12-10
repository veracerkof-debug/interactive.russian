/* Теория урока A1-0.5: функция (E) => HTML; вызывается при каждой отрисовке вкладки «Теория». */
LESSON.theory=function(E){
const {S,L,esc,fmt,nat,tl,trF,MT,BT,HD,yh,pl,P,findW,isCore,WORDS,ALL,TESTN,tabN,img}=E;
const {rdS,rdW,lname,lsnd}=LESSON.lib(E);
const TH=L.th,SIGNS=L.signs,MENU=L.menu,PH=L.ph,TEXT=L.text,TEXTT=L.textT,LET=L.letters;
const T3p=y=>`<p>${MT(y.ru,y.uz,y.en)}</p>`;
const T3ti=k=>HD("h3","",TH.titles[k].ru,TH.titles[k].uz,TH.titles[k].en);
const T3no=(k,arr)=>`<div class="note"><b>${MT(TH.titles[k].ru,TH.titles[k].uz,TH.titles[k].en)}.</b>${arr.map(T3p).join("")}</div>`;
// иллюстрации: показываем, только если сцена подключена в LESSON.scenes
const pic=k=>(Array.isArray(L.scenes)?L.scenes.includes(k):L.scenes&&L.scenes[k])?E.img(k):"";
function teor(){
 const nW=WORDS.length,nC=WORDS.filter(isCore).length,nX=nW-nC;
 const lang=S.lang;
 const letRows=LET.map((l,i)=>`<tr><td class="bl">${l[0]} ${l[1]}</td><td class="nm">${lname(l)}</td><td>${lsnd(l)}${lang==="ru"?"":`<span class="tr">${esc(lang==="uz"?TH.letHint[i][0]:TH.letHint[i][1])}</span>`}</td></tr>`).join("");
 const sylP=a=>`<div class="card tw"><table class="sy2">${a.map(row=>`<tr><td>${row[0]}<i>${rdS(row[0])}</i></td><td class="ar">→</td><td>${row[1]}<i>${rdS(row[1])}</i></td></tr>`).join("")}</table></div>`;
 const CT=w=>isCore(w)?`<span class="tag core">${lang==="uz"?"asosiy":lang==="en"?"core":"основное"}</span>`:`<span class="tag">${lang==="uz"?"qoʻshimcha":lang==="en"?"extra":"дополнительное"}</span>`;
 const grid=`<div class="wg">${WORDS.map(w=>`<div><b>${fmt(w[0])}</b><em>${esc(rdW(w))} · ${fmt(w[5])}</em>${lang==="ru"?"":`<i>${esc(tl(w))}</i>`}<span>${CT(w)}</span></div>`).join("")}</div>`;
 const signs=(arr)=>`<div class="signs">${arr.map(s=>{const w=findW(s[0].toLowerCase());return `<div class="sg"><span class="sign">${s[0]}</span>${lang==="ru"||!w?"":`<span class="tr">${esc(tl(w))}</span>`}</div>`}).join("")}</div>`;
 const menu=`<div class="menu">${MENU.map(s=>{const w=findW(s[0].toLowerCase());return `<p><b>${s[0]}</b>${lang==="ru"||!w?"":`<span class="tr" style="display:inline">${esc(tl(w))}</span>`}</p>`}).join("")}</div>`;
 const badges=`<p>${L.names.map(n=>`<span class="badge">${n[0].toUpperCase()}</span>`).join(" ")}</p>${lang==="ru"?"":`<p class="tr" style="display:block">${esc(L.names.map(n=>n[0]+" — "+(lang==="uz"?n[1]:n[2])).join("; "))}</p>`}`;
 const phr=`<div class="card">${PH.map(x=>`<p><span class="ru">${fmt(x[0])}</span>${trF(x[1],x[2])}</p>`).join("")}</div>`;
 const caseRow=`<div class="cs">${LET.map(l=>`<span>${l[0]} ${l[1]}</span>`).join("")}</div>`;
 const dbl=`<div class="card tw"><table class="dbl"><tr><th>${BT("Буква","Harf","Letter")}</th><th>${BT("Начало слова, после гласной","Soʻz boshi, unlidan keyin","Start of a word, after a vowel")}</th><th>${BT("После согласной","Undoshdan keyin","After a consonant")}</th></tr>${TH.dblRows.map(r=>{
   const rd=a=>lang==="ru"?"":`<i>${esc(lang==="uz"?a[1]:a[0])}</i>`;
   const st=r[4]==="—"?rd([r[2],r[3]]):`${r[4]}${rd([r[2],r[3]])}`;
   return `<tr><td class="bl">${r[0]} ${r[0].toLowerCase()}<i>${esc(nat("juftlik: ","pair: ","пара: "))}${r[1]}</i></td><td class="ex">${st}</td><td class="ex">${r[5]} · ${r[8]}${rd([r[6],r[7]])}</td></tr>`}).join("")}</table></div>`;
 const mother=lang==="ru"?"":`<div class="note"><b>${esc(nat(TH.titles.mother.uz,TH.titles.mother.en))}.</b>${(lang==="uz"?TH.mother.uz:TH.mother.en).map(t=>`<p>${esc(t)}</p>`).join("")}</div>`;
 const gloss=lang==="ru"?"":`<div class="card tw"><table class="gl"><tr><th>Русский</th><th>${lang==="uz"?"Oʻzbekcha":"English"}</th></tr>${TH.gloss.map(g=>`<tr><td class="ru">${fmt(g[0])}</td><td>${esc(lang==="uz"?g[1]:g[2])}</td></tr>`).join("")}</table></div>`;
 const goalRu=`Прочитать пять русских букв Э, Ю, Я, Й, Ё; понять, как «двойные» гласные Е, Ё, Ю, Я читаются после согласной и в начале слова; читать слоги и ${pl(nW,"слово","слова","слов")} из 30 изученных букв; писать эти буквы; читать вывески и имена на бейджах.`;
 const goalUz=`Beshta rus harfini oʻqish: Э, Ю, Я, Й, Ё; «qoʻsh» unlilar Е, Ё, Ю, Я undoshdan keyin va soʻz boshida qanday oʻqilishini tushunish; 30 ta oʻrganilgan harfdan iborat boʻgʻinlar va ${nW} ta soʻzni oʻqish; bu harflarni yozish; peshlavhalar va nishonlardagi ismlarni oʻqish.`;
 const goalEn=`To read five Russian letters Э, Ю, Я, Й, Ё; to understand how the «double» vowels Е, Ё, Ю, Я are read after a consonant and at the start of a word; to read syllables and ${nW} words made of the 30 letters you know; to write these letters; to read signs and names on badges.`;
 const nR=ALL.filter(e=>e.req).length,mR=ALL.filter(e=>e.req).reduce((a,e)=>a+e.min,0);
 return `<h1>${esc(nat("Э Ю Я Й Ё harflari","The letters Э Ю Я Й Ё","Буквы Э Ю Я Й Ё"))}</h1>
<div class="goal"><b>${esc(nat(TH.titles.goal.uz,TH.titles.goal.en,TH.titles.goal.ru))}.</b> ${MT(goalRu,goalUz,goalEn)}</div>
<div class="goal">${MT(`План на два захода (≈ ${Math.round((45+mR)/5)*5} минут): теория и слова — 25 минут, тренажёр — 10, обязательные упражнения — ${mR} минут, тест — 10. Остальное — по желанию.`,`Ikki marta bajarish rejasi (≈ ${Math.round((45+mR)/5)*5} daqiqa): nazariya va soʻzlar — 25 daqiqa, trenajyor — 10, majburiy mashqlar — ${mR} daqiqa, test — 10. Qolgani — ixtiyoriy.`,`A plan for two sittings (≈ ${Math.round((45+mR)/5)*5} minutes): theory and words — 25 minutes, the trainer — 10, required exercises — ${mR} minutes, the test — 10. The rest is optional.`)}</div>
${pic("cover")}
${E.preface()}
${HD("h2","part","Часть 1. Читаем","1-qism. Oʻqiymiz","Part 1. Reading")}
${T3ti("why")}${TH.why.map(T3p).join("")}
${T3ti("letters")}
<div class="card tw"><table class="lt"><tr><th>${BT("Буква","Harf","Letter")}</th><th>${BT("Название","Nomi","Name")}</th><th>${BT("Звук (латиницей)","Tovush (lotincha)","Sound (in Latin script)")}</th></tr>${letRows}</table></div>
<p class="hint">${MT("Названия и звуки даны латиницей приблизительно: звука в курсе пока нет.","Nomlar va tovushlar lotin harflarida taxminan berilgan: kursda hozircha ovoz yoʻq.","Names and sounds are given approximately in Latin script: the course has no audio yet.")}</p>
${T3ti("e")}${TH.e.map(T3p).join("")}
${T3ti("y")}${TH.y.map(T3p).join("")}
${T3ti("dbl")}${TH.dbl.map(T3p).join("")}${dbl}
${T3ti("soft")}${TH.soft.map(T3p).join("")}
${T3ti("tya")}${TH.tya.map(T3p).join("")}
<div class="card"><p class="sch">ТЯ = Т′ + А</p><p class="sch">ТЁ = Т′ + О</p><p class="sch">ТЮ = Т′ + У</p><p class="sch">ТЕ = Т′ + Э</p></div>
${sylP(L.sylp)}${sylP(L.sylp2)}
<p class="hint">${MT("Под слогом — как он читается латиницей (приблизительно).","Boʻgʻin ostida — uning lotincha oʻqilishi (taxminan).","Under each syllable — how it is read in Latin script (approximately).")}</p>
${T3ti("start")}${TH.start.map(T3p).join("")}
${T3ti("yo")}${TH.yo.map(T3p).join("")}
${T3ti("syl")}${TH.syl.map(T3p).join("")}
${T3ti("words")}
<p>${MT(`Слов: ${nW}. Основных (учите): ${nC}. Дополнительных (читайте, учить по желанию): ${nX}.`,`Soʻzlar: ${nW} ta. Asosiy (yodlang): ${nC} ta. Qoʻshimcha (oʻqing, xohlasangiz yodlang): ${nX} ta.`,`Words: ${nW}. Core (learn them): ${nC}. Extra (read them; learning is optional): ${nX}.`)}</p>
<div class="card">${grid}</div>
<p class="hint">${MT("Под словом: чтение латиницей и слоги; знак ´ — ударный слог. «мой» и «моя»: «мой кот», «моя мама» — запомните пары (почему так — в уроке A1-1.2). «это» — «bu»: так начинаются фразы «Это музей». Остальные слова — названия людей, вещей и мест.","Soʻz ostida: lotincha oʻqilishi va boʻgʻinlar; ´ belgisi — urgʻuli boʻgʻin. «мой» va «моя»: «мой кот», «моя мама» — juftliklarni yodlang (nega bunday — A1-1.2 darsida). «это» — «bu»: «Это музей» kabi iboralar shunday boshlanadi. Qolgan soʻzlar — odamlar, narsalar va joylar nomlari.","Under each word: the reading in Latin script and the syllables; the mark ´ is the stressed syllable. «мой» and «моя»: «мой кот», «моя мама» — remember the pairs (why — in lesson A1-1.2). «это» means «this»: phrases like «Это музей» start with it. The other words are names of people, things and places.")}</p>
<p><button class="btn sec" data-go="voc">${BT("Весь словарь и карточки","Butun lugʻat va kartochkalar","Full word list and flashcards")}</button></p>
${T3ti("read")}${TH.read.map(T3p).join("")}
${T3ti("sit")}
<div class="card"><h3 style="margin-top:0">${MT("В классе","Sinfda","In the class")}</h3><p>${MT("На бейджах написаны имена. Слова класса: эхо, поэт, юмор.","Nishonlarda ismlar yozilgan. Sinf soʻzlari: эхо (aks-sado), поэт (shoir), юмор (yumor).","Names are written on the badges. Words of the class: эхо (echo), поэт (poet), юмор (humour).")}</p>${badges}${pic("klass")}</div>
<div class="card"><h3 style="margin-top:0">${MT("На улице","Koʻchada","In the street")}</h3><p>${MT("На улице вывески пишут заглавными буквами:","Koʻchada peshlavhalar bosh harflar bilan yoziladi:","In the street signs are written in capital letters:")}</p>${signs(SIGNS)}${pic("ulica")}</div>
<div class="card"><h3 style="margin-top:0">${MT("В кафе","Kafeda","In the café")}</h3><p>${MT("В меню слова тоже заглавными:","Menyuda soʻzlar ham bosh harflar bilan:","On the menu the words are in capital letters too:")}</p>${menu}${pic("kafe")}</div>
${T3ti("phr")}${phr}
<div class="card"><h3 style="margin-top:0">${esc(nat(TEXTT[0],TEXTT[1],TEXT.t))}</h3>${TEXT.s.map((x,i)=>`<p><span class="ru">${fmt(x)}</span>${trF(TEXT.u[i],TEXT.e[i])}</p>`).join("")}</div>
${HD("h2","part","Часть 2. Запоминаем","2-qism. Yodlaymiz","Part 2. Remembering")}
${T3ti("stress")}${TH.stress.map(T3p).join("")}<p class="hint">${yh(TH.stressnote)}</p>
${T3ti("case")}${caseRow}${TH.caseTxt.map(T3p).join("")}
${T3ti("hand")}${TH.hand.map(T3p).join("")}
${T3no("punct",TH.punct)}
${mother}
${HD("h2","part","Часть 3. Проверьте себя","3-qism. Oʻzingizni tekshiring","Part 3. Check yourself")}
<ul class="check">${TH.chk.map(r=>`<li>${MT(r.ru,r.uz,r.en)}</li>`).join("")}</ul>
${T3ti("next")}<ol>${TH.next.map(r=>`<li>${MT(r.ru,r.uz,r.en)}</li>`).join("")}</ol>
<div class="note"><b>${esc(nat(TH.titles.kbd.uz,TH.titles.kbd.en,TH.titles.kbd.ru))}.</b> ${MT(TH.kbd.ru,TH.kbd.uz,TH.kbd.en)}</div>
${T3no("nokb",TH.nokb)}
${T3ti("gloss")}${gloss}
<p>${MT(`Сейчас в уроке: ${pl(nW,"слово","слова","слов")} (основных — ${nC}), ${pl(ALL.length,"упражнение","упражнения","упражнений")} (обязательных — ${nR}), ${pl(TESTN,"вопрос","вопроса","вопросов")} в тесте.`,`Darsda: ${nW} ta soʻz (asosiy — ${nC}), ${ALL.length} ta mashq (majburiy — ${nR}), testda ${TESTN} ta savol.`,`In the lesson: ${nW} words (core — ${nC}), ${ALL.length} exercises (required — ${nR}), ${TESTN} questions in the test.`)}</p>
<p><button class="btn" data-go="voc">${BT("К словарю","Lugʻatga","To the words")}</button></p>`;
}
return teor();
};
