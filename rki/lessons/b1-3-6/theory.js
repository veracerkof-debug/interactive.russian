/* Теория урока B1-3.6 «Образование пар: приставки и суффиксы; контроль» (итог модуля B1-3 «Вид глагола в контексте»): функция (E) => HTML; вызывается при каждой отрисовке вкладки «Теория». Ступень Л2: теория — на родном языке (uz / en) с русскими примерами. */
LESSON.theory=function(E){
const {S,L,esc,fmt,nat,tl,trF,pl,WORDS,ALL,TESTN,tabN}=E;
const DLG=L.dlg,SIT=L.sit,TEXT=L.text,DLGT=L.dlgT,SITT=L.sitT,MODELS=L.models;
const ru=S.lang==="ru";
const NT=(a,b,c)=>ru?fmt(a):fmt(nat(b,c));   // дли́нный текст — то́лько родно́й язы́к (ру́сская строка́ — лишь в заголо́вках и кома́ндах)
const P=(a,b,c)=>`<p>${NT(a,b,c)}</p>`;
const BT=(a,b,c)=>NT(a,b,c),MT=NT;
const HD=(tag,cls,a,b,c)=>`<${tag}${cls?` class="${cls}"`:""}>${NT(a,b,c)}</${tag}>`;
// таблица: head — [ru,uz,en] столбцов; rows — [ячейка, …], ячейка — строка (русский материал) или [ru,uz,en] (метаязык)
const cell=c=>typeof c==="string"?`<td class="ru">${fmt(c)}</td>`:`<td>${ru?fmt(c[0]):fmt(nat(c[1],c[2],""))}</td>`;
const TBL=(head,rows)=>`<div class="card tw"><table>${head?`<tr>${head.map(h=>`<th>${typeof h==="string"?fmt(h):BT(h[0],h[1],h[2])}</th>`).join("")}</tr>`:""}${rows.map(r=>`<tr>${r.map(cell).join("")}</tr>`).join("")}</table></div>`;
// пары: по две в строке
const PAIRS=(head,list)=>{const rows=[];for(let i=0;i<list.length;i+=2)rows.push(list.slice(i,i+2).concat(list.length-i<2?[""]:[]));return TBL(head,rows)};
const NOTE=(title,body)=>`<div class="note"><b>${/[?!]$/.test(title)?title:title+"."}</b> ${body}</div>`;
const nR=ALL.filter(e=>e.req).length,mR=ALL.filter(e=>e.req).reduce((a,e)=>a+(e.min||0),0);
const reqNums=ALL.filter(e=>e.req).map(e=>e.n).join(", ");
// слова «повторите» остаются во вкладке «Словарь» (теория короче)
const grid=`<div class="wg">${WORDS.filter(w=>w[4]===0).map(w=>`<div><b>${fmt(w[0])}</b>${ru?"":`<i>${esc(tl(w))}</i>`}</div>`).join("")}</div>`;
const dlg=DLG.map((d,i)=>`<h3>${fmt(nat(DLGT[i][0],DLGT[i][1],d.t))}</h3><div class="card dlg">${d.l.map(r=>`<p><span class="who">${r[0]}</span><span><span class="ru">${fmt(r[1])}</span>${trF(r[2],r[3])}</span></p>`).join("")}</div>`).join("");
const textB=`<div class="card"><h3 style="margin-top:0">${fmt(nat(L.textT[0],L.textT[1],TEXT.t))}</h3>${TEXT.s.map((s,i)=>`<p><span class="ru">${fmt(s)}</span>${trF(TEXT.u[i],TEXT.e[i])}</p>`).join("")}</div>`;
const goalRu=`Узна́ть 36 гото́вых видо́вых пар: с приста́вкой (де́лать — сде́лать), с суффи́ксом (реши́ть — реша́ть) и осо́бые (брать — взять). Повтори́ть табли́цу мо́дуля (уро́ки 3.1–3.5) и написа́ть те́ксты: расска́з и письмо́. Пройти́ контро́льный тест мо́дуля B1-3 (36 вопро́сов).`;
const goalUz=`36 ta tayyor juftni bilish: prefiksli (де́лать — сде́лать), suffiksli (реши́ть — реша́ть) va maxsus (брать — взять). Modul jadvalini (3.1–3.5 darslari) takrorlash va bogʻlanishli matn yozish: hikoya va xat. B1-3 modulining nazorat testini (36 ta savol) topshirish.`;
const goalEn=`To know 36 ready aspect pairs: with a prefix (де́лать — сде́лать), with a suffix (реши́ть — реша́ть) and special ones (брать — взять). To review the table of the module (lessons 3.1–3.5) and to write connected texts: a story and a letter. To take the control test of module B1-3 (36 questions).`;
const compUz=[`Oʻzbek tilida feʼlning turi alohida shaklda ifodalanmaydi, ammo maʼno bor: «oʻqib chiqdim», «yozib boʻldim» — natija (= прочита́л, написа́л); «oʻqib turdim», «oʻqirdim» — jarayon (= чита́л, писа́л). Rus tilida esa ikkita alohida feʼl bor: «чита́ть» va «прочита́ть».`,`Juftni butunlay yod oling: «реши́ть — реша́ть», «купи́ть — покупа́ть». Bu ikki soʻz bitta maʼnoni anglatadi, faqat jarayon yoki natija farq qiladi.`];
const compEn=[`English says “I was reading” (process) and “I read it through” (result) with one verb. Russian has two separate verbs: «чита́ть» and «прочита́ть». A pair is learned as a pair.`,`Learn the pair as a whole: «реши́ть — реша́ть», «купи́ть — покупа́ть». The two words mean the same thing; only the process or the result is different.`];
const compare=ru?"":NOTE(BT("Е́сли сравни́ть с ва́шим языко́м","Ona tilingiz bilan solishtirsak","Compared with your language"),`<ul style="margin:6px 0 0 18px;padding:0">${(S.lang==="uz"?compUz:compEn).map(t=>`<li>${fmt(t)}</li>`).join("")}</ul>`);
const FORMULA_RU="Что́ де́лал? — чита́л (проце́сс, повто́р). Что́ сде́лал? — прочита́л (результа́т). Бу́ду чита́ть — проце́сс, прочита́ю — результа́т.";
const FORMULA_TR_UZ="Что́ де́лал? = nima qilgan? — чита́л (jarayon, takror). Что́ сде́лал? = nima qilib boʻlgan? — прочита́л (natija). Бу́ду чита́ть = oʻqiyman (jarayon), прочита́ю = oʻqib chiqaman (natija).";
const FORMULA_TR_EN="Что́ де́лал? = what was he doing? — чита́л (process, repetition). Что́ сде́лал? = what did he do (and finish)? — прочита́л (result). Бу́ду чита́ть = I will be reading (process), прочита́ю = I will read through (result).";
const HP=["Что де́лать? — что сде́лать?","Что де́лать? — что сде́лать?"];
const HP2=["Что сде́лать? — что де́лать?","Что сде́лать? — что де́лать?"];
const HM=[["Уро́к","Dars","Lesson"],["Что выбира́ем","Nimani tanlaymiz","What we choose"],["Приме́р","Misol","Example"]];
return `<style>.tw th,.tw td{padding:7px 5px;font-size:14px}</style><h1>${esc(nat(L.title.uz,L.title.en,L.title.ru))}</h1>
<div class="goal"><b>${BT("Цель уро́ка","Darsning maqsadi","Aim of the lesson")}.</b> ${NT(goalRu,goalUz,goalEn)} ${NT(`Слова́ уро́ка: вкла́дка «${tabN("voc")}».`,`Dars soʻzlari: «${tabN("voc")}» boʻlimi.`,`The words of the lesson: the «${tabN("voc")}» tab.`)}</div>
${HD("h2","part","Часть 1. Чита́ем","1-qism. Oʻqiymiz","Part 1. Reading")}${HD("h3","","Диало́ги","Dialoglar","Dialogues")}${dlg}
${HD("h3","","Слова́ уро́ка","Dars soʻzlari","Words of the lesson")}
${grid}
${HD("h3","","Текст","Matn","Text")}${textB}
${HD("h2","part","Часть 2. Видо́вые па́ры","2-qism. Tur juftlari","Part 2. Aspect pairs")}
<div class="note"><b>${BT("Пра́вило","Qoida","The rule")}.</b> ${fmt(FORMULA_RU)}${ru?"":trF(FORMULA_TR_UZ,FORMULA_TR_EN)}</div>
${P("Видо́вые па́ры ну́жно знать гото́выми: сло́во «что де́лать?» и сло́во «что сде́лать?». В э́том уро́ке — 36 пар в трёх гру́ппах.","Tur juftlarini tayyor holda bilish kerak: «что де́лать?» soʻzi va «что сде́лать?» soʻzi. Bu darsda — uch guruhda 36 ta juft.","Aspect pairs must be known as ready pairs: the word «что де́лать?» and the word «что сде́лать?». This lesson has 36 pairs in three groups.")}
${HD("h3","","1. Сло́во «что сде́лать?» с приста́вкой","1. «что сде́лать?» soʻzi prefiks bilan","1. The word «что сде́лать?» has a prefix")}
${PAIRS(HP,["де́лать — сде́лать","писа́ть — написа́ть","чита́ть — прочита́ть","стро́ить — постро́ить","гото́вить — пригото́вить","смотре́ть — посмотре́ть","учи́ть — вы́учить","мыть — помы́ть","плати́ть — заплати́ть","проси́ть — попроси́ть","звони́ть — позвони́ть","кра́сить — покра́сить","вари́ть — свари́ть","благодари́ть — поблагодари́ть","лечи́ть — вы́лечить","ремонти́ровать — отремонти́ровать"])}
${HD("h3","","2. Сло́во «что де́лать?» с суффи́ксом","2. «что де́лать?» soʻzi suffiks bilan","2. The word «что де́лать?» has a suffix")}
${PAIRS(HP2,["реши́ть — реша́ть","купи́ть — покупа́ть","показа́ть — пока́зывать","встре́тить — встреча́ть","рассказа́ть — расска́зывать","откры́ть — открыва́ть","встать — встава́ть","забы́ть — забыва́ть","получи́ть — получа́ть","прове́рить — проверя́ть","собра́ть — собира́ть","прода́ть — продава́ть","наде́ть — надева́ть","отда́ть — отдава́ть","объясни́ть — объясня́ть"])}
${HD("h3","","3. Сто́ит запо́мнить","3. Yodlab olish kerak","3. Worth remembering")}
${PAIRS(HP,["брать — взять","говори́ть — сказа́ть","класть — положи́ть","ложи́ться — лечь","сади́ться — сесть"])}
${compare}
${HD("h2","part","Часть 3. Табли́ца мо́дуля B1-3","3-qism. B1-3 modul jadvali","Part 3. The table of module B1-3")}
${TBL(HM,[
 [["3.1 проше́дшее","3.1 oʻtgan zamon","3.1 the past"],["проце́сс, повто́р — «что де́лал?»; результа́т — «что сде́лал?»","jarayon, takror — «что де́лал?»; natija — «что сде́лал?»","process, repetition — «что де́лал?»; result — «что сде́лал?»"],"весь ве́чер чита́л · ка́ждый день чита́л · наконе́ц прочита́л"],
 [["3.2 бу́дущее","3.2 kelasi zamon","3.2 the future"],["проце́сс — «бу́ду» + инфинити́в; результа́т — одно́ сло́во","jarayon — «бу́ду» + infinitiv; natija — bitta soʻz","process — «бу́ду» + infinitive; result — one word"],"бу́ду звони́ть ка́ждый день · позвоню́ за́втра"],
 [["3.3 нача́ть, зако́нчить…","3.3 boshlamoq, tugatmoq…","3.3 begin, finish…"],["по́сле «нача́ть, продолжа́ть, переста́ть, зако́нчить» — «что де́лать?»; «на́до, ну́жно» — по смы́слу: оди́н раз — «что сде́лать?», повто́р — «что де́лать?»; «нельзя́» — запре́т («что де́лать?») и́ли невозмо́жность («что сде́лать?»)","«нача́ть, продолжа́ть, переста́ть, зако́нчить»dan keyin — «что де́лать?»; «на́до, ну́жно» — maʼnoga qarab: bir marta — «что сде́лать?», takror — «что де́лать?»; «нельзя́» — taqiq («что де́лать?») yoki imkonsizlik («что сде́лать?»)","after «нача́ть, продолжа́ть, переста́ть, зако́нчить» — «что де́лать?»; «на́до, ну́жно» — by the meaning: once — «что сде́лать?», repetition — «что де́лать?»; «нельзя́» — a ban («что де́лать?») or impossibility («что сде́лать?»)"],"нача́л чита́ть · продолжа́ю писа́ть · на́до позвони́ть сейча́с · на́до звони́ть ка́ждый день · нельзя́ ку́рить"],
 [["3.4 императи́в","3.4 buyruq shakli","3.4 the imperative"],["оди́н раз — «что сде́лать?»; приглаше́ние, повто́р, запре́т — «что де́лать?»","bir marta — «что сде́лать?»; taklif, takror, taqiq — «что де́лать?»","once — «что сде́лать?»; an invitation, repetition, a ban — «что де́лать?»"],"позвони́те мне · звони́те мне · не закрыва́йте"],
 [["3.5 отрица́ние","3.5 inkor","3.5 negation"],["не бы́ло де́йствия (никогда́, весь день) — «что де́лал?»; нет результа́та (ещё не, так и не) — «что сде́лал?»","harakat boʻlmagan (никогда́, весь день) — «что де́лал?»; natija yoʻq (ещё не, так и не) — «что сде́лал?»","no action (никогда́, весь день) — «что де́лал?»; no result (ещё не, так и не) — «что сде́лал?»"],"никогда́ не чита́л · ещё не прочита́л · так и не прочита́л"]
])}
${P("Оши́бки, кото́рых на́до избега́ть: ✗ «Вчера́ весь ве́чер я прочита́л кни́гу» (ну́жно: чита́л); ✗ «Ка́ждый день я купи́л хлеб» (ну́жно: покупа́л); ✗ «Я нача́л прочита́ть письмо́» (ну́жно: нача́л чита́ть).","Qochish kerak boʻlgan xatolar: ✗ «Вчера́ весь ве́чер я прочита́л кни́гу» (kerak: чита́л); ✗ «Ка́ждый день я купи́л хлеб» (kerak: покупа́л); ✗ «Я нача́л прочита́ть письмо́» (kerak: нача́л чита́ть).","Mistakes to avoid: ✗ «Вчера́ весь ве́чер я прочита́л кни́гу» (you need: чита́л); ✗ «Ка́ждый день я купи́л хлеб» (you need: покупа́л); ✗ «Я нача́л прочита́ть письмо́» (you need: нача́л чита́ть).")}
${HD("h2","part","Часть 4. Образцы́","4-qism. Namunalar","Part 4. Models")}
${MODELS.map(m=>`<div class="card"><p class="ru">${fmt(m.ru)}</p>${trF(m.uz,m.en)}</div>`).join("")}
${HD("h2","part","Часть 5. Прове́рьте себя́","5-qism. Oʻzingizni tekshiring","Part 5. Check yourself")}
<ul>
<li>${NT("Я зна́ю па́ры: «де́лать — сде́лать», «писа́ть — написа́ть», «реши́ть — реша́ть», «купи́ть — покупа́ть», «брать — взять», «говори́ть — сказа́ть».","Men juftlarni bilaman: «де́лать — сде́лать», «писа́ть — написа́ть», «реши́ть — реша́ть», «купи́ть — покупа́ть», «брать — взять», «говори́ть — сказа́ть».","I know the pairs: «де́лать — сде́лать», «писа́ть — написа́ть», «реши́ть — реша́ть», «купи́ть — покупа́ть», «брать — взять», «говори́ть — сказа́ть».")}</li>
<li>${NT("Я различа́ю: «весь ве́чер писа́л» — «наконе́ц написа́л», «бу́ду звони́ть» — «позвоню́», «звони́те» — «позвони́те», «не чита́л» — «ещё не прочита́л».","Men farqlayman: «весь ве́чер писа́л» — «наконе́ц написа́л», «бу́ду звони́ть» — «позвоню́», «звони́те» — «позвони́те», «не чита́л» — «ещё не прочита́л».","I can tell apart: «весь ве́чер писа́л» — «наконе́ц написа́л», «бу́ду звони́ть» — «позвоню́», «звони́те» — «позвони́те», «не чита́л» — «ещё не прочита́л».")}</li>
</ul>
${HD("h3","","Что де́лать да́льше","Keyin nima qilish kerak","What to do next")}
<ol>
<li>${NT("«Тренажёр» → «Микс»: 20 зада́ний; пото́м режи́мы по те́мам.","«Trenajyor» → «Aralash»: 20 ta topshiriq; keyin mavzu rejimlari.","«Trainer» → «Mix»: 20 tasks; then the modes by topic.")}</li>
<li>${NT(`«Упражне́ния»: обяза́тельные — ${nR} (о́коло ${mR} мину́т): ${reqNums}. Ключи́ — под ка́ждым.`,`«Mashqlar»: majburiy — ${nR} ta (≈ ${mR} daqiqa): ${reqNums}. Kalitlar — har birining ostida.`,`«Exercises»: required — ${nR} (about ${mR} minutes): ${reqNums}. The keys are under each one.`)}</li>
<li>${NT("«Тест»: тест уро́ка, «Контро́льный тест мо́дуля» (36 вопро́сов по урока́м 3.1 … 3.5) и «Форма́т ТРКИ» — без подска́зок.","«Test»: dars testi, «Контро́льный тест мо́дуля» (3.1 … 3.5 darslari boʻyicha 36 ta savol) va «TRKI formati» — maslahatsiz.","«Test»: the lesson test, the «Control test of the module» (36 questions on lessons 3.1 … 3.5) and the «TRKI format», without hints.")}</li></ol>
<div class="note"><b>${BT("Ру́сская клавиату́ра","Rus klaviaturasi","Russian keyboard")}.</b> ${NT("В тренажёре и те́сте ну́жные бу́квы есть на экра́не. Хоти́те печа́тать? Доба́вьте ру́сскую клавиату́ру в настро́йках телефо́на.","Trenajyor va testda kerakli harflar ekranda bor. Yozmoqchimisiz? Telefon sozlamalarida rus klaviaturasini qoʻshing.","In the trainer and the test the needed letters are on the screen. Want to type? Add the Russian keyboard in your phone settings.")}</div>
<p><button class="btn" data-go="voc">${BT("К словарю́","Lugʻatga","To the words")}</button></p>`;
};
