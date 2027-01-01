/* Теория урока B1-4.5 «Идти, ехать, ходить в переносных значениях и идиомах» (модуль B1-4 «Приставочные глаголы движения»): функция (E) => HTML; вызывается при каждой отрисовке вкладки «Теория». Ступень Л2: теория — на родном языке (uz / en) с русскими примерами. */
LESSON.theory=function(E){
const {S,L,esc,fmt,nat,tl,trF,pl,WORDS,ALL,TESTN,tabN}=E;
const DLG=L.dlg,SIT=L.sit,TEXT=L.text,DLGT=L.dlgT,SITT=L.sitT,MODELS=L.models;
const ru=S.lang==="ru";
const NT=(a,b,c)=>ru?fmt(a):fmt(nat(b,c));   // дли́нный текст — то́лько родно́й язы́к (ру́сская строка́ — лишь в заголо́вках и кома́ндах)
const P=(a,b,c)=>`<p>${NT(a,b,c)}</p>`;
const BT=(a,b,c)=>NT(a,b,c),MT=NT;
const HD=(tag,cls,a,b,c)=>`<${tag}${cls?` class="${cls}"`:""}>${NT(a,b,c)}</${tag}>`;
// таблица: head — [ru,uz,en] столбцов; rows — [ячейка, …], ячейка — строка (русский материал), [uz,en] (метаязык) или [ru,uz,en]
const cell=(c,st)=>typeof c==="string"?`<td class="ru"${st}>${fmt(c)}</td>`:c.length===3?`<td${st}>${ru?fmt(c[0]):fmt(nat(c[1],c[2],""))}</td>`:`<td${st}>${ru?"":fmt(nat(c[0],c[1],""))}</td>`;
const TBL=(head,rows,compact=1)=>{const st=compact?' style="padding:5px 2px"':"";return `<div class="card tw"${compact?' style="padding:4px 4px"':""}><table${compact?` style="font-size:${compact===2?12:12.5}px"`:""}>${head?`<tr>${head.map(h=>`<th${st}>${BT(h[0],h[1],h[2])}</th>`).join("")}</tr>`:""}${rows.map(r=>`<tr>${r.map(c=>cell(c,st)).join("")}</tr>`).join("")}</table></div>`};
const NOTE=(title,body)=>`<div class="note"><b>${/[?!]$/.test(title)?title:title+"."}</b> ${body}</div>`;
const nW=WORDS.length;
const nR=ALL.filter(e=>e.req).length,mR=ALL.filter(e=>e.req).reduce((a,e)=>a+(e.min||0),0);
const reqNums=ALL.filter(e=>e.req).map(e=>e.n).join(", ");
// слова «повторите» остаются во вкладке «Словарь» (теория короче)
const grid=`<div class="wg">${WORDS.filter(w=>w[4]===0).map(w=>`<div><b>${fmt(w[0])}</b>${ru?"":`<i>${esc(tl(w).replace(/\s*\(.*\)\s*$/,""))}</i>`}</div>`).join("")}</div>`;
const dlg=DLG.map((d,i)=>`<h3>${fmt(nat(DLGT[i][0],DLGT[i][1],d.t))}</h3><div class="card dlg">${d.l.map(r=>`<p><span class="who">${r[0]}</span><span><span class="ru">${fmt(r[1])}</span>${trF(r[2],r[3])}</span></p>`).join("")}</div>`).join("");
const textB=`<div class="card"><h3 style="margin-top:0">${fmt(nat(L.textT[0],L.textT[1],TEXT.t))}</h3>${TEXT.s.map((s,i)=>`<p><span class="ru">${fmt(s)}</span>${trF(TEXT.u[i],TEXT.e[i])}</p>`).join("")}</div>`;
const goalRu=`Понима́ть и испо́льзовать гото́вые сочета́ния с глаго́лами идти́, е́хать, ходи́ть, е́здить в перено́сном значе́нии: идёт дождь, идёт уро́к, идёт фильм, вре́мя идёт, дела́ иду́т хорошо́, мне идёт. Выбира́ть: идёт и́ли хо́дит, шёл и́ли пошёл.`;
const goalUz=`«Идти́», «е́хать», «ходи́ть», «е́здить» feʼllarining koʻchma maʼnodagi tayyor birikmalarini tushunish va ishlatish: идёт дождь, идёт уро́к, идёт фильм, вре́мя идёт, дела́ иду́т хорошо́, мне идёт. Tanlash: идёт yoki хо́дит, шёл yoki пошёл.`;
const goalEn=`To understand and use the ready phrases with the verbs идти́, е́хать, ходи́ть, е́здить in a figurative meaning: идёт дождь, идёт уро́к, идёт фильм, вре́мя идёт, дела́ иду́т хорошо́, мне идёт. To choose: идёт or хо́дит, шёл or пошёл.`;
const compUz=[`Oʻzbek tilida har xil feʼl ishlatiladi: «yomgʻir yogʻyapti», «dars ketyapti», «film qoʻyilyapti», «vaqt oʻtyapti», «ishlar ketyapti», «senga yarashadi». Rus tilida bularning hammasida bitta feʼl — «идти́»: идёт дождь, идёт уро́к, идёт фильм, вре́мя идёт, дела́ иду́т, тебе́ идёт. Tarjima qilmang, birikmani butunicha yodlang.`,`«Yurmoq» ruschada ikkita feʼl: «идти́» (hozir, bir marta) va «ходи́ть» (doim, takror). «Avtobus qatnaydi» = авто́бус хо́дит; «doʻkonma-doʻkon yurmoq» = ходи́ть по магази́нам.`];
const compEn=[`English uses different words: it is raining, a lesson is going on, a film is on, time is passing, things are going well, it suits you. Russian uses one verb «идти́» in all of them: идёт дождь, идёт уро́к, идёт фильм, вре́мя идёт, дела́ иду́т, тебе́ идёт. Do not translate word by word: learn the ready phrases.`,`English «the bus runs» is авто́бус хо́дит (always, regularly), and «the bus is coming» is авто́бус идёт (now). «Go round the shops» is ходи́ть по магази́нам.`];
const compare=ru?"":NOTE(BT("Е́сли сравни́ть с ва́шим языко́м","Ona tilingiz bilan solishtirsak","Compared with your language"),`<ul style="margin:6px 0 0 18px;padding:0">${(S.lang==="uz"?compUz:compEn).map(t=>`<li>${fmt(t)}</li>`).join("")}</ul>`);
const FORMULA_RU="Приста́вка меня́ет путь: прихо́дишь — ухо́дишь, вхо́дишь — выхо́дишь. Пришёл, ушёл, вошёл, вы́шел.";
const FORMULA_TR_UZ="Приста́вка меня́ет путь = old qoʻshimcha yoʻnalishni oʻzgartiradi: прихо́дишь — ухо́дишь = kelasan — ketasan, вхо́дишь — выхо́дишь = kirasan — chiqasan. Пришёл, ушёл, вошёл, вы́шел = keldi, ketdi, kirdi, chiqdi.";
const FORMULA_TR_EN="Приста́вка меня́ет путь = a prefix changes the path: прихо́дишь — ухо́дишь = you come — you leave, вхо́дишь — выхо́дишь = you enter — you exit. Пришёл, ушёл, вошёл, вы́шел = came, left, went in, went out.";
const H2=[["Прямо́е значе́ние","Toʻgʻri maʼno","Direct meaning"],["Перено́сное значе́ние","Koʻchma maʼno","Figurative meaning"]];
const H3=[["Что?","Nima?","What?"],["Гото́вые сочета́ния","Tayyor birikmalar","Ready phrases"]];
const H4=[["Когда́?","Qachon?","When?"],["Пешко́м","Piyoda","On foot"],["На тра́нспорте","Transportda","By transport"]];
const H5=[["Шёл (до́лго)","Шёл (uzoq)","Шёл (for a long time)"],["Пошёл (нача́л идти́)","Пошёл (boshlandi)","Пошёл (began)"]];
return `<h1>${esc(nat(L.title.uz,L.title.en,L.title.ru))}</h1>
<div class="goal"><b>${BT("Цель уро́ка","Darsning maqsadi","Aim of the lesson")}.</b> ${NT(goalRu,goalUz,goalEn)} ${NT(`Слова́ уро́ка: вкла́дка «${tabN("voc")}».`,`Dars soʻzlari: «${tabN("voc")}» boʻlimi.`,`The words of the lesson: the «${tabN("voc")}» tab.`)}</div>
${HD("h2","part","Часть 1. Чита́ем","1-qism. Oʻqiymiz","Part 1. Reading")}${HD("h3","","Диало́ги","Dialoglar","Dialogues")}${dlg}
${HD("h3","","Слова́ уро́ка","Dars soʻzlari","Words of the lesson")}
${grid}
${HD("h3","","Как чита́ть","Qanday oʻqiladi","How to read")}
<ul>
<li>${NT("Ударе́ние: иду́т, хо́дит, е́здит, е́дет, иди́, иди́те, поезжа́й, поезжа́йте. Проше́дшее: шёл — шла — шли; пошёл — пошла́ — пошли́. Бу́ква «ё» всегда́ уда́рная: идёт, шёл, пошёл.","Urgʻu: иду́т, хо́дит, е́здит, е́дет, иди́, иди́те, поезжа́й, поезжа́йте. Oʻtgan zamon: шёл — шла — шли; пошёл — пошла́ — пошли́. «Ё» harfi doim urgʻuli: идёт, шёл, пошёл.","Stress: иду́т, хо́дит, е́здит, е́дет, иди́, иди́те, поезжа́й, поезжа́йте. Past: шёл — шла — шли; пошёл — пошла́ — пошли́. The letter «ё» is always stressed: идёт, шёл, пошёл.")}</li>
</ul>
${HD("h3","","Текст","Matn","Text")}${textB}
${HD("h2","part","Часть 2. Пра́вила","2-qism. Qoidalar","Part 2. The rules")}
${HD("h3","","1. Фо́рмула мо́дуля","1. Modul formulasi","1. The formula of the module")}
<div class="note"><b>${BT("Пра́вило","Qoida","The rule")}.</b> ${fmt(FORMULA_RU)}${ru?"":trF(FORMULA_TR_UZ,FORMULA_TR_EN)}</div>
${HD("h3","","2. Прямо́е и перено́сное значе́ние","2. Toʻgʻri va koʻchma maʼno","2. Direct and figurative meaning")}
${P("Глаго́л «идти́» — не то́лько «идти́ по у́лице». Когда́ челове́к идёт в шко́лу — э́то прямо́е значе́ние. Когда́ в шко́ле идёт уро́к — э́то перено́сное значе́ние. Таки́е сочета́ния не перево́дим сло́во в сло́во: у́чим гото́выми.","«Идти́» feʼli faqat «piyoda yurmoq» emas. Inson maktabga ketayotgan boʻlsa — toʻgʻri maʼno. Maktabda dars ketyapti desak — koʻchma maʼno. Bunday birikmalarni soʻzma-soʻz tarjima qilmaymiz: tayyor holda yodlaymiz.","The verb «идти́» is not only «to walk». When a person goes to school — it is the direct meaning. When a lesson is going on at school — it is the figurative meaning. We do not translate such phrases word by word: we learn them ready-made.")}
${TBL(H2,[["Алише́р идёт в шко́лу.","В шко́ле идёт уро́к."],["Кейт идёт на остано́вку.","Идёт дождь."],["Ре́за е́дет на рабо́ту.","Вре́мя идёт бы́стро."]])}
${HD("h3","","3. Гото́вые сочета́ния","3. Tayyor birikmalar","3. Ready phrases")}
${TBL(H3,[[["Что идёт?","Nima boryapti?","What is going on?"],"идёт дождь · идёт снег · идёт уро́к · идёт ле́кция · идёт фильм · идёт спекта́кль · идёт конце́рт · идёт разгово́р · иду́т перегово́ры · идёт стро́йка · идёт подгото́вка к экза́мену"],[["Вре́мя, дела́, часы́","Vaqt, ishlar, soat","Time, business, clocks"],"вре́мя идёт · дела́ иду́т хорошо́ · часы́ иду́т пра́вильно"],[["Кому́ идёт?","Kimga yarashadi?","Who does it suit?"],"тебе́ идёт э́тот цвет · мне идёт си́няя ку́ртка · Ноди́ре идёт э́та ша́пка"],[["Тра́нспорт","Transport","Transport"],"авто́бус идёт в центр · авто́бус хо́дит ча́сто · по́езд идёт по расписа́нию · по́езд хо́дит по расписа́нию"],[["Идти́, ходи́ть, е́здить","Идти́, ходи́ть, е́здить","Идти́, ходи́ть, е́здить"],"идти́ на экза́мен · идти́ на уро́к · ходи́ть в го́сти · ходи́ть в шко́лу · ходи́ть по магази́нам · е́здить на рабо́ту"],[["Иди́! Поезжа́й!","Иди́! Поезжа́й!","Иди́! Поезжа́й!"],"иди́ сюда́ · иди́те сюда́ · поезжа́й домо́й · поезжа́йте домо́й"]])}
${P("«Дела́», «перегово́ры», «часы́» — то́лько мно́жественное число́: дела́ иду́т, перегово́ры иду́т, часы́ иду́т. «Тебе́ идёт» — э́то да́тельный паде́ж: кому́? тебе́, мне, Ноди́ре.","«Дела́», «перегово́ры», «часы́» — faqat koʻplikda: дела́ иду́т, перегово́ры иду́т, часы́ иду́т. «Тебе́ идёт» — dativ: кому́? тебе́, мне, Ноди́ре.","«Дела́», «перегово́ры», «часы́» are plural only: дела́ иду́т, перегово́ры иду́т, часы́ иду́т. «Тебе́ идёт» is the dative case: кому́? тебе́, мне, Ноди́ре.")}
${HD("h3","","4. Идёт и́ли хо́дит?","4. Идёт yoki хо́дит?","4. Идёт or хо́дит?")}
${P("Сейча́с, оди́н раз — идёт, е́дет. Всегда́, ка́ждый день — хо́дит, е́здит. Пешко́м — ходи́ть и идти́; на тра́нспорте — е́здить и е́хать.","Hozir, bir marta — идёт, е́дет. Doim, har kuni — хо́дит, е́здит. Piyoda — ходи́ть va идти́; transportda — е́здить va е́хать.","Now, one time — идёт, е́дет. Always, every day — хо́дит, е́здит. On foot — ходи́ть and идти́; by transport — е́здить and е́хать.")}
${TBL(H4,[[["Сейча́с","Hozir","Now"],"Алише́р идёт в шко́лу.","Ноди́ра е́дет на авто́бусе."],[["Всегда́","Doim","Always"],"Алише́р хо́дит в шко́лу.","Ре́за е́здит на рабо́ту."]])}
${P("Авто́бус и по́езд: сейча́с — идёт («смотри́, авто́бус идёт»); всегда́ — хо́дит («авто́бус хо́дит ча́сто»).","Avtobus va poyezd: hozir — идёт («смотри́, авто́бус идёт»); doim — хо́дит («авто́бус хо́дит ча́сто»).","A bus and a train: now — идёт («смотри́, авто́бус идёт»); always — хо́дит («авто́бус хо́дит ча́сто»).")}
${HD("h3","","5. Шёл и пошёл","5. Шёл va пошёл","5. Шёл and пошёл")}
${TBL(H5,[["Весь ве́чер шёл дождь.","В де́сять часо́в пошёл дождь."],["Два часа́ шла ле́кция.","Вдруг пошёл снег."],["До́лго шли перегово́ры.","Мы вы́шли, и пошёл дождь."]])}
${P("Шёл — до́лго; пошёл — нача́л идти́: снача́ла не бы́ло. Род и число́: дождь шёл, ле́кция шла, перегово́ры шли; пошёл, пошла́, пошли́.","Шёл — uzoq davom etdi; пошёл — avval yoʻq edi, keyin boshlandi. Jins va son: дождь шёл, ле́кция шла, перегово́ры шли; пошёл, пошла́, пошли́.","Шёл — it went on for a long time; пошёл — at first there was nothing, then it began. Gender and number: дождь шёл, ле́кция шла, перегово́ры шли; пошёл, пошла́, пошли́.")}
${compare}
${HD("h3","","6. Оши́бки, кото́рых на́до избега́ть","6. Qochish kerak boʻlgan xatolar","6. Mistakes to avoid")}
${P("✗ «Дождь хо́дит» (ну́жно: идёт); ✗ «Вре́мя е́дет бы́стро» (ну́жно: идёт); ✗ «Тебе́ е́дет э́тот цвет» (ну́жно: идёт); ✗ «Ре́за хо́дит на рабо́ту на метро́» (ну́жно: е́здит); ✗ «Вчера́ весь ве́чер идёт дождь» (ну́жно: шёл); ✗ «Дела́ идёт хорошо́» (ну́жно: иду́т).","✗ «Дождь хо́дит» (kerak: идёт); ✗ «Вре́мя е́дет бы́стро» (kerak: идёт); ✗ «Тебе́ е́дет э́тот цвет» (kerak: идёт); ✗ «Ре́за хо́дит на рабо́ту на метро́» (kerak: е́здит); ✗ «Вчера́ весь ве́чер идёт дождь» (kerak: шёл); ✗ «Дела́ идёт хорошо́» (kerak: иду́т).","✗ «Дождь хо́дит» (you need: идёт); ✗ «Вре́мя е́дет бы́стро» (you need: идёт); ✗ «Тебе́ е́дет э́тот цвет» (you need: идёт); ✗ «Ре́за хо́дит на рабо́ту на метро́» (you need: е́здит); ✗ «Вчера́ весь ве́чер идёт дождь» (you need: шёл); ✗ «Дела́ идёт хорошо́» (you need: иду́т).")}
${HD("h2","part","Часть 3. Образцы́","3-qism. Namunalar","Part 3. Models")}
${MODELS.map(m=>`<div class="card"><p class="ru">${fmt(m.ru)}</p>${trF(m.uz,m.en)}</div>`).join("")}
${HD("h2","part","Часть 4. Прове́рьте себя́","4-qism. Oʻzingizni tekshiring","Part 4. Check yourself")}
<ul>
<li>${NT("Я зна́ю гото́вые сочета́ния: идёт дождь, идёт уро́к, идёт фильм, вре́мя идёт, дела́ иду́т хорошо́, тебе́ идёт.","Men tayyor birikmalarni bilaman: идёт дождь, идёт уро́к, идёт фильм, вре́мя идёт, дела́ иду́т хорошо́, тебе́ идёт.","I know the ready phrases: идёт дождь, идёт уро́к, идёт фильм, вре́мя идёт, дела́ иду́т хорошо́, тебе́ идёт.")}</li>
<li>${NT("Я различа́ю: сейча́с — идёт, е́дет; всегда́ — хо́дит, е́здит; шёл — до́лго, пошёл — нача́л идти́.","Men farqlayman: hozir — идёт, е́дет; doim — хо́дит, е́здит; шёл — uzoq, пошёл — boshlandi.","I tell them apart: now — идёт, е́дет; always — хо́дит, е́здит; шёл — for a long time, пошёл — it began.")}</li>
<li>${NT("Я по́мню: дела́, перегово́ры, часы́ — то́лько «иду́т»; «иди́» — одному́ челове́ку, «иди́те» — мно́гим.","Men eslayman: дела́, перегово́ры, часы́ — faqat «иду́т»; «иди́» — bitta odamga, «иди́те» — koʻpchilikka.","I remember: дела́, перегово́ры, часы́ — only «иду́т»; «иди́» — to one person, «иди́те» — to many.")}</li>
</ul>
${HD("h3","","Что де́лать да́льше","Keyin nima qilish kerak","What to do next")}
<ol>
<li>${NT("«Тренажёр» → «Микс»: 20 зада́ний; пото́м режи́мы по те́мам.","«Trenajyor» → «Aralash»: 20 ta topshiriq; keyin mavzu rejimlari.","«Trainer» → «Mix»: 20 tasks; then the modes by topic.")}</li>
<li>${NT(`«Упражне́ния»: обяза́тельные — ${nR} (о́коло ${mR} мину́т): ${reqNums}. Ключи́ — под ка́ждым.`,`«Mashqlar»: majburiy — ${nR} ta (≈ ${mR} daqiqa): ${reqNums}. Kalitlar — har birining ostida.`,`«Exercises»: required — ${nR} (about ${mR} minutes): ${reqNums}. The keys are under each one.`)}</li>
<li>${NT("«Тест»: тест уро́ка и «Форма́т ТРКИ».","«Test»: dars testi va «TRKI formati».","«Test»: the lesson test and the «TRKI format».")}</li></ol>
<div class="note"><b>${BT("Ру́сская клавиату́ра","Rus klaviaturasi","Russian keyboard")}.</b> ${NT("В тренажёре и те́сте ну́жные бу́квы есть на экра́не. Хоти́те печа́тать? Доба́вьте ру́сскую клавиату́ру в настро́йках телефо́на.","Trenajyor va testda kerakli harflar ekranda bor. Yozmoqchimisiz? Telefon sozlamalarida rus klaviaturasini qoʻshing.","In the trainer and the test the needed letters are on the screen. Want to type? Add the Russian keyboard in your phone settings.")}</div>
<p><button class="btn" data-go="voc">${BT("К словарю́","Lugʻatga","To the words")}</button></p>`;
};
