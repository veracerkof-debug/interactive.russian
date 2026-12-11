/* Теория урока A1-1.2: функция (E) => HTML; вызывается при каждой отрисовке вкладки «Теория». */
LESSON.theory=function(E){
const {S,L,esc,fmt,nat,tl,trF,MT,BT,HD,pl,P,isCore,WORDS,ALL,TESTN,CORESET}=E;
const TH=L.th,DLG=L.dlg,SIT=L.sit,TEXT=L.text;
const PRON=["Он","Она","Оно"];
const lang=S.lang;
const T3p=y=>`<p>${MT(y.ru,y.uz,y.en)}</p>`;
const T3t=y=>MT(y.ru,y.uz,y.en);
const H3=k=>HD("h3","",TH.titles[k].ru,TH.titles[k].uz,TH.titles[k].en);
function teor(){
 const nW=WORDS.length,nC=WORDS.filter(isCore).length;
 const nR=ALL.filter(e=>e.req).length,mR=ALL.filter(e=>e.req).reduce((a,e)=>a+(e.min||0),0);
 const dlg=DLG.map(d=>`<h3>${T3t(d.t)}</h3><div class="card dlg">${d.l.map(r=>`<p><span class="who">${r[0]}</span><span><span class="ru">${fmt(r[1])}</span>${trF(r[2],r[3])}</span></p>`).join("")}</div>`).join("");
 const group=g=>{const ws=WORDS.filter(w=>w[3]===g);
  return `<div class="gg">${fmt(PRON[g])}</div><div class="card"><div class="wg">${ws.map(w=>`<div><b>${fmt(w[0])}</b>${lang==="ru"?"":`<i>${esc(tl(w))}</i>`}<span>${isCore(w)?`<span class="tag core">${nat("asosiy","core","основное")}</span>`:`<span class="tag">${nat("qoʻshimcha","extra","дополнительное")}</span>`}</span></div>`).join("")}</div></div>`};
 const threeTbl=`<div class="card tw"><table class="gt"><tr><th>${BT("Местоимение","Olmosh","Pronoun")}</th><th>${BT("Слова","Soʻzlar","Words")}</th><th>${BT("На «Где …?»","«Где …?» ga","To «Где …?»")}</th></tr>${TH.three.map(r=>`<tr><td class="bl">${fmt(r[0])}</td><td class="ex">${fmt(r[1])}</td><td class="ex">${fmt(r[2])}</td></tr>`).join("")}</table></div>`;
 const endTbl=`<div class="card tw"><table class="gt"><tr><th>${BT("Последняя буква","Oxirgi harf","Last letter")}</th><th>${BT("Местоимение","Olmosh","Pronoun")}</th><th>${BT("Примеры","Misollar","Examples")}</th></tr>${TH.end.map(r=>`<tr><td class="ex">${T3t(r[0])}</td><td class="bl">${fmt(r[1])}</td><td class="ex">${fmt(r[2])}</td></tr>`).join("")}</table></div>`;
 const sits=SIT.map(x=>`<div class="card"><h3 style="margin-top:0">${T3t(x.t)}</h3>${x.l.map(r=>`<p><span class="ru">${fmt(r[0])}</span>${trF(r[1],r[2])}</p>`).join("")}</div>`).join("");
 const mother=lang==="ru"?"":`<div class="note"><b>${esc(nat(TH.titles.mother.uz,TH.titles.mother.en))}:</b>${(lang==="uz"?TH.mother.uz:TH.mother.en).map(t=>`<p>${fmt(t)}</p>`).join("")}</div>`;
 const gloss=lang==="ru"?"":`<div class="card tw"><table class="gl"><tr><th>Русский</th><th>${lang==="uz"?"Oʻzbekcha":"English"}</th></tr>${TH.gloss.map(g=>`<tr><td class="ru">${fmt(g[0])}</td><td>${esc(lang==="uz"?g[1]:g[2])}</td></tr>`).join("")}</table></div>`;
 const tot=Math.ceil((mR+40)/5)*5;
 const goalPlan=MT(`План (≈ ${tot} минут). Теория, потом ${nC} основных слов в «Словаре» (10 минут), «Тренажёр» → «Микс», обязательные упражнения (${nR}, ≈ ${mR} минут), тест. Остальное — по желанию.`,`Reja (≈ ${tot} daqiqa). Nazariya, soʻng «Lugʻat» da ${nC} ta asosiy soʻz (10 daqiqa), «Trenajyor» → «Aralash», majburiy mashqlar (${nR} ta, ≈ ${mR} daqiqa), test. Qolgani — xohlasangiz.`,`Plan (≈ ${tot} minutes). The theory, then ${nC} core words in «Words» (10 minutes), «Trainer» → «Mix», the required exercises (${nR}, ≈ ${mR} minutes), the test. The rest is optional.`);
 return `<h1>${esc(nat("Он, она, оно: soʻzning jinsi","Он, она, оно: the gender of nouns","Он, она, оно. Род существительных"))}</h1>
<div class="goal"><b>${T3t(TH.titles.goal)}.</b> ${T3t(TH.goal)}</div>
<div class="goal">${goalPlan}</div>
${E.preface()}
${HD("h2","part","Часть 1. Читаем","1-qism. Oʻqiymiz","Part 1. Reading")}
${HD("h3","","Диалоги","Dialoglar","Dialogues")}${dlg}
${H3("words")}
<p>${MT(`Слов: ${nW}. Основных (учите): ${nC}. Остальные — дополнительные. Слова собраны по местоимению: он, она, оно.`,`Soʻzlar: ${nW} ta. Asosiy (yodlang): ${nC} ta. Qolganlari — qoʻshimcha. Soʻzlar olmosh boʻyicha guruhlangan: он, она, оно.`,`Words: ${nW}. Core (learn them): ${nC}. The rest are extra. The words are grouped by pronoun: он, она, оно.`)}</p>
${group(0)}${group(1)}${group(2)}
<p><button class="btn sec" data-go="voc">${BT("Весь словарь и карточки","Butun lugʻat va kartochkalar","Full word list and flashcards")}</button></p>
${HD("h3","","Текст","Matn","Text")}
<div class="card"><h3 style="margin-top:0">${T3t(TEXT.t)}</h3>${TEXT.s.map((x,i)=>`<p><span class="ru">${fmt(x)}</span>${trF(TEXT.u[i],TEXT.e[i])}</p>`).join("")}</div>
${HD("h3","","Три ситуации","Uch vaziyat","Three situations")}
<p>${MT("Сначала примеры, правило — во второй части. Слова разные, а правило одно: у каждого слова свой «он», «она» или «оно».","Avval misollar, qoida — ikkinchi qismda. Soʻzlar boshqa-boshqa, qoida bitta: har bir soʻzning oʻz «он», «она» yoki «оно» si bor.","Examples first, the rule is in part 2. The words differ, the rule is the same: every word has its own «он», «она» or «оно».")}</p>
${sits}
${HD("h2","part","Часть 2. Запоминаем","2-qism. Yodlaymiz","Part 2. Remembering")}
${H3("why")}${TH.why.map(T3p).join("")}
${H3("three")}${threeTbl}${TH.threeT.map(T3p).join("")}
${H3("end")}${TH.endT.map(T3p).join("")}${endTbl}
${H3("soft")}${TH.soft.map(T3p).join("")}
${H3("people")}${TH.people.map(T3p).join("")}
${H3("cafe")}${TH.cafe.map(T3p).join("")}
${H3("where")}${TH.where.map(T3p).join("")}
${H3("read")}${TH.read.map(T3p).join("")}
${H3("write")}${TH.write.map(T3p).join("")}
${mother}
${H3("gloss")}${gloss}
${HD("h2","part","Часть 3. Проверьте себя","3-qism. Oʻzingizni tekshiring","Part 3. Check yourself")}
<ul class="check">${TH.chk.map(r=>`<li>${T3t(r)}</li>`).join("")}</ul>
${H3("next")}<ol>${TH.next.map(r=>`<li>${T3t(r)}</li>`).join("")}</ol>
<div class="note"><b>${T3t(TH.titles.kbd)}.</b> ${T3t(TH.kbd)}</div>
<p>${MT(`Сейчас в уроке: ${pl(nW,"слово","слова","слов")} (основных — ${nC}), ${pl(ALL.length,"упражнение","упражнения","упражнений")} (обязательных — ${nR}), ${pl(TESTN,"вопрос","вопроса","вопросов")} в тесте.`,`Darsda: ${nW} ta soʻz (asosiy — ${nC}), ${ALL.length} ta mashq (majburiy — ${nR}), testda ${TESTN} ta savol.`,`In the lesson: ${nW} words (core — ${nC}), ${ALL.length} exercises (required — ${nR}), ${TESTN} questions in the test.`)}</p>
<p><button class="btn" data-go="voc">${BT("К словарю","Lugʻatga","To the words")}</button></p>`;
}
return teor();
};
