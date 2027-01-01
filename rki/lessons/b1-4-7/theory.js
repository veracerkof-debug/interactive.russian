/* Теория урока B1-4.7 «Контроль: маршрут и рассказ о поездке» (итог модуля B1-4 «Приставочные глаголы движения»): функция (E) => HTML; вызывается при каждой отрисовке вкладки «Теория». Ступень Л2: теория — на родном языке (uz / en) с русскими примерами. */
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
const nR=ALL.filter(e=>e.req).length,mR=ALL.filter(e=>e.req).reduce((a,e)=>a+(e.min||0),0);
const reqNums=ALL.filter(e=>e.req).map(e=>e.n).join(", ");
// слова «повторите» остаются во вкладке «Словарь» (теория короче)
const grid=`<div class="wg">${WORDS.filter(w=>w[4]===0).map(w=>`<div><b>${fmt(w[0])}</b>${ru?"":`<i>${esc(tl(w).replace(/\s*\(.*\)\s*$/,""))}</i>`}</div>`).join("")}</div>`;
const dlg=DLG.map((d,i)=>`<h3>${fmt(nat(DLGT[i][0],DLGT[i][1],d.t))}</h3><div class="card dlg">${d.l.map(r=>`<p><span class="who">${r[0]}</span><span><span class="ru">${fmt(r[1])}</span>${trF(r[2],r[3])}</span></p>`).join("")}</div>`).join("");
const textB=`<div class="card"><h3 style="margin-top:0">${fmt(nat(L.textT[0],L.textT[1],TEXT.t))}</h3>${TEXT.s.map((s,i)=>`<p><span class="ru">${fmt(s)}</span>${trF(TEXT.u[i],TEXT.e[i])}</p>`).join("")}</div>`;
const goalRu=`Повтори́ть табли́цу мо́дуля «Приста́вочные глаго́лы движе́ния» (уро́ки 4.1–4.6): выбира́ть глаго́л по предло́гу и по сигна́лу. Прочита́ть и написа́ть свя́зные те́ксты: расска́з о пое́здке, письмо́ дру́гу, объясне́ние доро́ги. Пройти́ контро́льный тест мо́дуля B1-4 (36 вопро́сов).`;
const goalUz=`«Приста́вочные глаго́лы движе́ния» modulining jadvalini (4.1–4.6 darslari) takrorlash: feʼlni predlog, yoʻnalish va signal boʻyicha tanlash. Bogʻlanishli matnlarni oʻqish va yozish: sayohat haqida hikoya, doʻstga xat, yoʻlni tushuntirish. B1-4 modulining nazorat testini (36 ta savol) topshirish.`;
const goalEn=`To review the table of the module «Приста́вочные глаго́лы движе́ния» (lessons 4.1–4.6): to choose a verb by the preposition, the direction and the signal. To read and write connected texts: a story about a trip, a letter to a friend, directions for the way. To take the control test of module B1-4 (36 questions).`;
const compUz=[`Oʻzbek tilida yoʻnalish alohida feʼllar bilan beriladi: kirmoq, chiqmoq, kelmoq, ketmoq. Rus tilida esa ildiz bitta, yoʻnalishni old qoʻshimcha (приста́вка) va predlog bildiradi: вошёл в дом, вы́шел из до́ма, пришёл к дру́гу, ушёл от дру́га.`,`«Aylanib oʻtmoq», «yonidan oʻtmoq», «koʻchadan oʻtmoq» — ruschada uch xil: обойти́ вокру́г, пройти́ ми́мо, перейти́ че́рез. Predlogni va feʼlni birga yodlang.`];
const compEn=[`English uses separate words (enter, leave, arrive) or «past», «round», «across». Russian keeps one root: the prefix and the preposition show the direction: вошёл в дом, вы́шел из до́ма, пришёл к дру́гу, ушёл от дру́га.`,`«Walk round», «walk past», «cross» are three different pairs in Russian: обойти́ вокру́г, пройти́ ми́мо, перейти́ че́рез. Learn the verb together with its preposition.`];
const compare=ru?"":NOTE(BT("Е́сли сравни́ть с ва́шим языко́м","Ona tilingiz bilan solishtirsak","Compared with your language"),fmt((S.lang==="uz"?compUz:compEn)[0]));
const FORMULA_RU="Приста́вка меня́ет путь: прихо́дишь — ухо́дишь, вхо́дишь — выхо́дишь. Пришёл, ушёл, вошёл, вы́шел.";
const FORMULA_TR_UZ="Приста́вка меня́ет путь = old qoʻshimcha yoʻnalishni oʻzgartiradi: прихо́дишь — ухо́дишь = kelasan — ketasan, вхо́дишь — выхо́дишь = kirasan — chiqasan. Пришёл, ушёл, вошёл, вы́шел = keldi, ketdi, kirdi, chiqdi.";
const FORMULA_TR_EN="Приста́вка меня́ет путь = a prefix changes the path: прихо́дишь — ухо́дишь = you come — you leave, вхо́дишь — выхо́дишь = you enter — you exit. Пришёл, ушёл, вошёл, вы́шел = came, left, went in, went out.";
const HM=[["Уро́к","Dars","Lesson"],["Что выбира́ем","Nimani tanlaymiz","What we choose"],["Приме́р","Misol","Example"]];
const HS=[["Шаг","Qadam","Step"],["Что сде́лал","Nima qildi","What he did"],["Предло́г","Predlog","Preposition"]];
return `<h1>${esc(nat(L.title.uz,L.title.en,L.title.ru))}</h1>
<div class="goal"><b>${BT("Цель уро́ка","Darsning maqsadi","Aim of the lesson")}.</b> ${NT(goalRu,goalUz,goalEn)} ${NT(`Слова́ уро́ка: вкла́дка «${tabN("voc")}».`,`Dars soʻzlari: «${tabN("voc")}» boʻlimi.`,`The words of the lesson: the «${tabN("voc")}» tab.`)}</div>
${HD("h2","part","Часть 1. Чита́ем","1-qism. Oʻqiymiz","Part 1. Reading")}${HD("h3","","Диало́ги","Dialoglar","Dialogues")}${dlg}
${HD("h3","","Слова́ уро́ка","Dars soʻzlari","Words of the lesson")}
${grid}
${HD("h3","","Текст","Matn","Text")}${textB}
${HD("h2","part","Часть 2. Табли́ца мо́дуля B1-4","2-qism. B1-4 modul jadvali","Part 2. The table of module B1-4")}
<div class="note"><b>${BT("Пра́вило","Qoida","The rule")}.</b> ${fmt(FORMULA_RU)}${ru?"":trF(FORMULA_TR_UZ,FORMULA_TR_EN)}</div>
${TBL(HM,[
 [["4.1 систе́ма","4.1 tizim","4.1 the system"],["сейча́с, в одну́ сто́рону — идти́, е́хать, нести́; всегда́, туда́ и обра́тно — ходи́ть, е́здить, носи́ть","hozir, bir tomonga — идти́, е́хать, нести́; doim, borib-kelib — ходи́ть, е́здить, носи́ть","now, one way — идти́, е́хать, нести́; always, there and back — ходи́ть, е́здить, носи́ть"],"идёт — хо́дит · е́дет — е́здит · несёт — но́сит · везёт — во́зит · ведёт — во́дит · нёс — носи́л"],
 ["4.2 в-, вы-, при-, у-","в дом — из до́ма; к дру́гу — от дру́га","вошёл — вы́шел · пришёл — ушёл · въе́хал — вы́ехал · прие́хал — уе́хал · войду́ — вы́йду"],
 ["4.3 под-, от-, до-, за-","к — подойти́; от — отойти́; до — дойти́; в, к — зайти́","подошёл к ка́ссе · отошёл от окна́ · дошёл до вокза́ла · зашёл в магази́н · подъе́хал · отъе́хал · дое́хал · зае́хал"],
 ["4.4 пере-, про-, об-, с-","че́рез — перейти́; ми́мо — пройти́; вокру́г — обойти́; с — сойти́","перешёл че́рез у́лицу · прошёл ми́мо ба́нка · обошёл вокру́г пло́щади · сошёл с авто́буса · прое́хал · объе́хал"],
 ["4.5 идёт, хо́дит",["гото́вые сочета́ния — не перево́дим по слова́м","tayyor birikmalar — soʻzma-soʻz tarjima qilmaymiz","ready phrases — we do not translate word by word"],"идёт дождь · идёт уро́к · вре́мя идёт · дела́ иду́т · тебе́ идёт"],
 ["4.6 нести́, везти́, вести́","принести́ — отнести́ — унести́ — занести́; привезти́ — отвезти́ — увезти́; привести́ — отвести́ — увести́","принёс цветы́ · отнёс письмо́ · унёс · занёс · привёз · увёз · отвёз · привёл · увёл"]
],2)}
${P("Как вы́брать глаго́л: 1) найди́те предло́г (в, из, к, от, до, че́рез, ми́мо, вокру́г, с); 2) посмотри́те, кто говори́т и где он (ко мне — пришёл, от меня́ — ушёл); 3) посмотри́те на сигна́л: сейча́с, всегда́, вчера́, за́втра.","Feʼlni qanday tanlash kerak: 1) predlogni toping (в, из, к, от, до, че́рез, ми́мо, вокру́г, с); 2) kim gapirayotganiga va u qayerdaligiga qarang (ко мне — пришёл, от меня́ — ушёл); 3) signalga qarang: сейча́с, всегда́, вчера́, за́втра.","How to choose the verb: 1) find the preposition (в, из, к, от, до, че́рез, ми́мо, вокру́г, с); 2) look at who is speaking and where he is (ко мне — пришёл, от меня́ — ушёл); 3) look at the signal: сейча́с, всегда́, вчера́, за́втра.")}
${compare}
${HD("h2","part","Часть 3. Схе́мы маршру́тов","3-qism. Yoʻl sxemalari","Part 3. Route schemes")}
${HD("h3","","Схе́ма 1. По го́роду: от гости́ницы до вокза́ла","1-sxema. Shahar boʻylab: mehmonxonadan vokzalgacha","Scheme 1. Through the city: from the hotel to the station")}
${TBL(HS,[
 ["1","вы́шел из гости́ницы","из"],
 ["2","перешёл че́рез у́лицу","че́рез"],
 ["3","прошёл ми́мо ба́нка","ми́мо"],
 ["4","дошёл до пло́щади","до"],
 ["5","зашёл в кафе́","в"]
])}
${HD("h3","","Схе́ма 2. По вокза́лу: от ка́ссы до ваго́на","2-sxema. Vokzalda: kassadan vagongacha","Scheme 2. At the station: from the ticket office to the carriage")}
${TBL(HS,[
 ["1","подошёл к ка́ссе","к"],
 ["2","отошёл от ка́ссы","от"],
 ["3","вошёл в ваго́н","в"],
 ["4","по́езд отошёл от платфо́рмы","от"],
 ["5","вы́шел из ваго́на","из"]
])}
${HD("h3","","Кома́нды маршру́та","Yoʻl buyruqlari","Route commands")}
${P("Когда́ объясня́ем доро́гу, говори́м «вы»: «Вы́йдите из гости́ницы. Перейди́те че́рез у́лицу. Пройди́те ми́мо ба́нка. Дойди́те до пло́щади. Зайди́те в кафе́». Дру́гу — «ты»: вы́йди, перейди́, пройди́, дойди́, зайди́. ","Yoʻlni tushuntirganda «вы» deymiz: «Вы́йдите из гости́ницы. Перейди́те че́рез у́лицу. Пройди́те ми́мо ба́нка. Дойди́те до пло́щади. Зайди́те в кафе́». Doʻstga — «ты»: вы́йди, перейди́, пройди́, дойди́, зайди́.","When we explain the way, we say «вы»: «Вы́йдите из гости́ницы. Перейди́те че́рез у́лицу. Пройди́те ми́мо ба́нка. Дойди́те до пло́щади. Зайди́те в кафе́». To a friend — «ты»: вы́йди, перейди́, пройди́, дойди́, зайди́.")}
${P("Оши́бки, кото́рых на́до избега́ть: ✗ «Он вы́шел в дом» (ну́жно: вошёл в дом); ✗ «Я дошёл к вокза́лу» (ну́жно: до вокза́ла); ✗ «Он перешёл ми́мо магази́на» (ну́жно: прошёл ми́мо); ✗ «Я до́ма. Ахма́д ушёл ко мне» (ну́жно: пришёл ко мне).","Qochish kerak boʻlgan xatolar: ✗ «Он вы́шел в дом» (kerak: вошёл в дом); ✗ «Я дошёл к вокза́лу» (kerak: до вокза́ла); ✗ «Он перешёл ми́мо магази́на» (kerak: прошёл ми́мо); ✗ «Я до́ма. Ахма́д ушёл ко мне» (kerak: пришёл ко мне).","Mistakes to avoid: ✗ «Он вы́шел в дом» (you need: вошёл в дом); ✗ «Я дошёл к вокза́лу» (you need: до вокза́ла); ✗ «Он перешёл ми́мо магази́на» (you need: прошёл ми́мо); ✗ «Я до́ма. Ахма́д ушёл ко мне» (you need: пришёл ко мне).")}
${HD("h2","part","Часть 4. Свя́зные те́ксты","4-qism. Bogʻlanishli matnlar","Part 4. Connected texts")}
${MODELS.map((m,i)=>`${HD("h3","",...[["Письмо́ Ре́зе","Rezaga xat","A letter to Reza"],["Письмо́ Кейт: как дойти́","Keytga xat: qanday borish","A letter to Kate: the way"]][i])}<div class="card"><p class="ru">${fmt(m.ru)}</p>${trF(m.uz,m.en)}</div>`).join("")}
${HD("h2","part","Часть 5. Прове́рьте себя́","5-qism. Oʻzingizni tekshiring","Part 5. Check yourself")}
<ul>
<li>${NT("Я различа́ю: вошёл в дом — вы́шел из до́ма, пришёл ко мне — ушёл от меня́, подошёл к ка́ссе — отошёл от ка́ссы.","Men farqlayman: вошёл в дом — вы́шел из до́ма, пришёл ко мне — ушёл от меня́, подошёл к ка́ссе — отошёл от ка́ссы.","I can tell apart: вошёл в дом — вы́шел из до́ма, пришёл ко мне — ушёл от меня́, подошёл к ка́ссе — отошёл от ка́ссы.")}</li>
<li>${NT("Я зна́ю: перешёл че́рез у́лицу, прошёл ми́мо ба́нка, обошёл вокру́г пло́щади, дошёл до вокза́ла.","Men bilaman: перешёл че́рез у́лицу, прошёл ми́мо ба́нка, обошёл вокру́г пло́щади, дошёл до вокза́ла.","I know: перешёл че́рез у́лицу, прошёл ми́мо ба́нка, обошёл вокру́г пло́щади, дошёл до вокза́ла.")}</li>
<li>${NT("Я могу́ написа́ть расска́з о пое́здке и объясни́ть доро́гу.","Men sayohat haqida hikoya yoza olaman va yoʻlni tushuntira olaman.","I can write a story about a trip and explain the way.")}</li>
</ul>
${HD("h3","","Что де́лать да́льше","Keyin nima qilish kerak","What to do next")}
<ol>
<li>${NT("«Тренажёр» → «Микс»: 20 зада́ний; пото́м режи́мы по те́мам.","«Trenajyor» → «Aralash»: 20 ta topshiriq; keyin mavzu rejimlari.","«Trainer» → «Mix»: 20 tasks; then the modes by topic.")}</li>
<li>${NT(`«Упражне́ния»: обяза́тельные — ${nR} (о́коло ${mR} мину́т): ${reqNums}. Ключи́ — под ка́ждым.`,`«Mashqlar»: majburiy — ${nR} ta (≈ ${mR} daqiqa): ${reqNums}. Kalitlar — har birining ostida.`,`«Exercises»: required — ${nR} (about ${mR} minutes): ${reqNums}. The keys are under each one.`)}</li>
<li>${NT("«Тест»: тест уро́ка, «Контро́льный тест мо́дуля» (36 вопро́сов по урока́м 4.1 … 4.6) и «Форма́т ТРКИ» — без подска́зок.","«Test»: dars testi, «Контро́льный тест мо́дуля» (4.1 … 4.6 darslari boʻyicha 36 ta savol) va «TRKI formati» — maslahatsiz.","«Test»: the lesson test, the «Control test of the module» (36 questions on lessons 4.1 … 4.6) and the «TRKI format», without hints.")}</li></ol>
<div class="note"><b>${BT("Ру́сская клавиату́ра","Rus klaviaturasi","Russian keyboard")}.</b> ${NT("В тренажёре и те́сте ну́жные бу́квы есть на экра́не. Хоти́те печа́тать? Доба́вьте ру́сскую клавиату́ру в настро́йках телефо́на.","Trenajyor va testda kerakli harflar ekranda bor. Yozmoqchimisiz? Telefon sozlamalarida rus klaviaturasini qoʻshing.","In the trainer and the test the needed letters are on the screen. Want to type? Add the Russian keyboard in your phone settings.")}</div>
<p><button class="btn" data-go="voc">${BT("К словарю́","Lugʻatga","To the words")}</button></p>`;
};
