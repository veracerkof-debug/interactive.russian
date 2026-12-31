/* Теория урока B1-1.1 «Таблица шести падежей: вопросы и окончания» (модуль B1-1 «Падежи: система»): функция (E) => HTML; вызывается при каждой отрисовке вкладки «Теория». Ступень Л2: теория — на родном языке (uz / en) с русскими примерами. */
LESSON.theory=function(E){
const {S,L,esc,fmt,nat,tl,trF,pl,WORDS,ALL,TESTN,tabN}=E;
const DLG=L.dlg,SIT=L.sit,TEXT=L.text,DLGT=L.dlgT,SITT=L.sitT,MODELS=L.models;
const ru=S.lang==="ru";
const NT=(a,b,c)=>ru?fmt(a):fmt(nat(b,c));   // длинный текст — только родной язык (русская строка — лишь в заголовках и командах)
const P=(a,b,c)=>`<p>${NT(a,b,c)}</p>`;
const BT=(a,b,c)=>NT(a,b,c),MT=NT;
const HD=(tag,cls,a,b,c)=>`<${tag}${cls?` class="${cls}"`:""}>${NT(a,b,c)}</${tag}>`;
// таблица: head — [ru,uz,en] столбцов; rows — [ячейка, …], ячейка — строка (русский материал), [uz,en] (метаязык) или [ru,uz,en]
const cell=c=>typeof c==="string"?`<td class="ru">${fmt(c)}</td>`:c.length===3?`<td>${ru?fmt(c[0]):fmt(nat(c[1],c[2],""))}</td>`:`<td>${ru?"":fmt(nat(c[0],c[1],""))}</td>`;
const TBL=(head,rows)=>`<div class="card tw"><table>${head?`<tr>${head.map(h=>`<th>${BT(h[0],h[1],h[2])}</th>`).join("")}</tr>`:""}${rows.map(r=>`<tr>${r.map(cell).join("")}</tr>`).join("")}</table></div>`;
const NOTE=(title,body)=>`<div class="note"><b>${/[?!]$/.test(title)?title:title+"."}</b> ${body}</div>`;
const nW=WORDS.length;
const nR=ALL.filter(e=>e.req).length,mR=ALL.filter(e=>e.req).reduce((a,e)=>a+(e.min||0),0);
const reqNums=ALL.filter(e=>e.req).map(e=>e.n).join(", ");
// слова «повторите» остаются во вкладке «Словарь» (теория короче)
const grid=`<div class="wg">${WORDS.filter(w=>w[4]===0).map(w=>`<div><b>${fmt(w[0])}</b>${ru?"":`<i>${esc(tl(w).replace(/\s*\(.*\)\s*$/,""))}</i>`}</div>`).join("")}</div>`;
const dlg=DLG.map((d,i)=>`<h3>${fmt(nat(DLGT[i][0],DLGT[i][1],d.t))}</h3><div class="card dlg">${d.l.map(r=>`<p><span class="who">${r[0]}</span><span><span class="ru">${fmt(r[1])}</span>${trF(r[2],r[3])}</span></p>`).join("")}</div>`).join("");
const textB=`<div class="card"><h3 style="margin-top:0">${fmt(nat(L.textT[0],L.textT[1],TEXT.t))}</h3>${TEXT.s.map((s,i)=>`<p><span class="ru">${fmt(s)}</span>${trF(TEXT.u[i],TEXT.e[i])}</p>`).join("")}</div>`;
const goalRu=`Выбрать падеж и окончание: сначала вопрос и предлог, потом слово (на что оно оканчивается). Прочитать таблицу шести падежей: стол, студент, женщина, окно.`;
const goalUz=`Kelishikni va oxirini (qoʻshimchani) tanlash: avval savol va predlog, keyin soʻz (u nima bilan tugaydi). Oltita kelishik jadvalini oʻqish.`;
const goalEn=`To choose the case and the ending: first the question and the preposition, then the word (what it ends in). To read the table of six cases on the models (стол, студент, женщина, окно).`;
const compUz=[`Oʻzbek tilida ham oltita kelishik bor, lekin ular rus kelishiklariga bir-bir mos kelmaydi. Oʻzbekcha qoʻshimcha hamma soʻzda bir xil («-ga»: direktorga, daftarga), ruscha oxiri soʻzga bogʻliq: кому? — директору, тетради, окну.`];
const compEn=[`English nouns do not change by case; in Russian the ending shows the role: «Сотрудник даёт отчёт директору» — отчёт is the thing, директору is the receiver. The ending also depends on the word: директору, тетради, окну. One English «to» is two Russian cases: «в отдел» (accusative) and «директору» (dative).`];
const compare=ru?"":NOTE(BT("Если сравнить с вашим языком","Ona tilingiz bilan solishtirsak","Compared with your language"),`<ul style="margin:6px 0 0 18px;padding:0">${(S.lang==="uz"?compUz:compEn).map(t=>`<li>${fmt(t)}</li>`).join("")}</ul>`);
const FORMULA_RU="Кто́? Кого́? Кому́? Кем? О ком? — шесть падежей. Мой, э́тот, весь, все меняются, как существи́тельное. Двадцать, пятьдеся́т, сто тоже склоняются.";
const FORMULA_TR_UZ="Кто́? Кого́? Кому́? Кем? О ком? = kim? kimni? kimga? kim bilan? kim haqida? — oltita kelishik. Мой, э́тот, весь, все = ot kabi o‘zgaradi. Двадцать, пятьдеся́т, сто = ular ham o‘zgaradi.";
const FORMULA_TR_EN="Кто́? Кого́? Кому́? Кем? О ком? = who? whom? to whom? with whom? about whom? — six cases. Мой, э́тот, весь, все = change like a noun. Двадцать, пятьдеся́т, сто = also change.";
return `<h1>${esc(nat(L.title.uz,L.title.en,L.title.ru))}</h1>
<div class="goal"><b>${BT("Цель урока","Darsning maqsadi","Aim of the lesson")}.</b> ${NT(goalRu,goalUz,goalEn)} ${NT(`Слова урока: вкладка «${tabN("voc")}».`,`Dars soʻzlari: «${tabN("voc")}» boʻlimi.`,`The words of the lesson: the «${tabN("voc")}» tab.`)}</div>
${HD("h2","part","Часть 1. Читаем","1-qism. Oʻqiymiz","Part 1. Reading")}${HD("h3","","Диалоги","Dialoglar","Dialogues")}${dlg}
${HD("h3","","Слова урока","Dars soʻzlari","Words of the lesson")}
${grid}
${HD("h3","","Как читать","Qanday oʻqiladi","How to read")}
<ul>
<li>${NT("Ударение: склоня́ться, оконча́ние, семина́р, конспе́кт, уче́бник, докуме́нт, отде́л, сотру́дник, дире́ктор.","Urgʻu: склоня́ться, оконча́ние, семина́р, конспе́кт, уче́бник, докуме́нт, отде́л, сотру́дник, дире́ктор.","Stress: склоня́ться, оконча́ние, семина́р, конспе́кт, уче́бник, докуме́нт, отде́л, сотру́дник, дире́ктор.")}</li>
</ul>
${HD("h3","","Текст","Matn","Text")}${textB}
${HD("h2","part","Часть 2. Правила","2-qism. Qoidalar","Part 2. The rules")}
${HD("h3","","1. Формула модуля","1. Modul formulasi","1. The formula of the module")}
<div class="note"><b>${BT("Правило","Qoida","The rule")}.</b> ${fmt(FORMULA_RU)}${ru?"":trF(FORMULA_TR_UZ,FORMULA_TR_EN)}</div>
${HD("h3","","2. Шесть падежей и их вопросы","2. Oltita kelishik va ularning savollari","2. Six cases and their questions")}
${TBL([["Падеж","Kelishik","Case"],["Вопрос","Savol","Question"],["Пример","Misol","Example"]],[["именительный","кто? что?","Это студент."],["винительный","кого? что?","Я вижу студента."],["родительный","кого? чего?","Нет студента."],["дательный","кому? чему?","Я звоню студенту."],["творительный","кем? чем?","Я говорю со студентом."],["предложный","о ком? о чём?","Я думаю о студенте."]])}
${compare}
${HD("h3","","3. Таблица окончаний","3. Oxirlar (qoʻshimchalar) jadvali","3. The table of endings")}
${TBL([["Вопрос","Savol","Question"],["мужской","erkak","masc."],["средний","oʻrta","neuter"],["-а, -я","-а, -я","-а, -я"],["-ь","-ь","-ь"]],[["кто? что?","—","-о, -е","-а, -я","-ь"],["кого? что?","— / -а","-о, -е","-у, -ю","-ь"],["кого? чего?","-а, -я","-а, -я","-ы, -и","-и"],["кому? чему?","-у, -ю","-у, -ю","-е","-и"],["кем? чем?","-ом, -ем","-ом, -ем","-ой, -ей","-ью"],["о ком? о чём?","-е","-е","-е","-и"]])}
${P("Мягкое слово: -я, -ю, -ем, -ей (учитель — учителя; неделя — недели).","Yumshoq soʻz: -я, -ю, -ем, -ей (учитель — учителя; неделя — недели).","A soft word: -я, -ю, -ем, -ей (учитель — учителя; неделя — недели).")}
${HD("h3","","4. Образцы: мужской род","4. Namunalar: erkak jinsi","4. Models: masculine")}
${TBL([["Вопрос","Savol","Question"],["стол","stol","table"],["студент","talaba","student"],["учитель","oʻqituvchi","teacher"]],[["кто? что?","стол","студент","учитель"],["кого? что?","стол","студента","учителя"],["кого? чего?","стола","студента","учителя"],["кому? чему?","столу","студенту","учителю"],["кем? чем?","столом","студентом","учителем"],["о ком? о чём?","о столе","о студенте","об учителе"]])}
${NOTE(BT("Живое и неживое","Jonli va jonsiz","Living and non-living"),NT("Винительный (кого? что?): живое (кто?) — как родительный: вижу студента, учителя; неживое (что?) — как именительный: вижу стол, окно; слова на -а, -я — всегда -у, -ю: женщину, неделю.","Винительный (кого? что?): jonli (кто?) — qaratqichdagidek: вижу студента, учителя; jonsiz (что?) — bosh kelishikdagidek: вижу стол, окно; -а, -я bilan tugagan soʻzlar — doim -у, -ю: женщину, неделю.","Accusative (кого? что?): living (кто?) — like the genitive: вижу студента, учителя; non-living (что?) — like the nominative: вижу стол, окно; words in -а, -я — always -у, -ю: женщину, неделю."))}
${HD("h3","","5. Образцы: средний и женский род","5. Namunalar: oʻrta va ayol jinsi","5. Models: neuter and feminine")}
${TBL([["Вопрос","Savol","Question"],["окно","deraza","window"],["женщина","ayol","woman"],["тетрадь","daftar","notebook"]],[["кто? что?","окно","женщина","тетрадь"],["кого? что?","окно","женщину","тетрадь"],["кого? чего?","окна","женщины","тетради"],["кому? чему?","окну","женщине","тетради"],["кем? чем?","окном","женщиной","тетрадью"],["о ком? о чём?","об окне","о женщине","о тетради"]])}
${P("Ещё: неделя — недели, неделе, неделей; море — моря, морю, морем, о море; дверь — как тетрадь: двери, дверью.","Yana: неделя — недели, неделе, неделей; море — моря, морю, морем, о море; дверь — «тетрадь» kabi: двери, дверью.","Also: неделя — недели, неделе, неделей; море — моря, морю, морем, о море; дверь is like тетрадь: двери, дверью.")}
${HD("h3","","6. Образцы: множественное число","6. Namunalar: koʻplik","6. Models: the plural")}
${P("Во множественном числе — три модели. Винительный: неживое — как именительный, живое — как родительный (студентов, женщин).","Koʻplikda — uchta namuna. Винительный: jonsiz — bosh kelishikdagidek, jonli — qaratqichdagidek (студентов, женщин).","In the plural there are three models. Accusative: non-living — like the nominative, living — like the genitive (студентов, женщин).")}
${TBL([["Вопрос","Savol","Question"],["студенты","talabalar","students"],["женщины","ayollar","women"]],[["кто? что?","студенты","женщины"],["кого? чего?","студентов","женщин"],["кому? чему?","студентам","женщинам"],["кем? чем?","студентами","женщинами"],["о ком? о чём?","о студентах","о женщинах"]])}
${P("Ещё: тетради — тетрадей, тетрадям, тетрадями, о тетрадях.","Yana: тетради — тетрадей, тетрадям, тетрадями, о тетрадях.","Also: тетради — тетрадей, тетрадям, тетрадями, о тетрадях.")}
${HD("h3","","7. Предлоги и падежи","7. Predloglar va kelishiklar","7. Prepositions and cases")}
${P("Предлог и вопрос — вместе: куда? — в отдел, где? — в отделе, откуда? — из отдела. Два «с»: с семинара (откуда?) и с директором (с кем?).","Predlog va savol — birga: куда? — в отдел, где? — в отделе, откуда? — из отдела. Ikkita «с»: с семинара (откуда?) va с директором (с кем?).","Preposition and question go together: куда? — в отдел, где? — в отделе, откуда? — из отдела. Two «с»: с семинара (откуда?) and с директором (с кем?).")}
${TBL([["Предлог","Predlog","Preposition"],["Падеж и пример","Kelishik va misol","Case and example"]],[["в, на (куда?)","винительный: Я иду в отдел. Я иду на семинар."],["в, на (где?), о","предложный: Я в отделе. Я на семинаре. Мы говорим о зачёте."],["из, с (откуда?), у, от, до, без, для","родительный: из отдела, с семинара, у директора, до зачёта, без конспекта"],["к","дательный: Я иду к директору."],["с (с кем?), над, под, перед, за (где?)","творительный: с директором, над столом, под окном, перед отделом"]])}
${HD("h3","","8. Как выбрать падеж","8. Kelishikni qanday tanlash","8. How to choose the case")}
${P("Три шага: 1) вопрос; 2) предлог; 3) глагол. «Я звоню … (директор)»: кому? — директору. Видеть, любить, ждать — кого? Звонить, писать, помогать, давать — кому? Работать, быть — кем? Думать, говорить — о ком? о чём?","Uch qadam: 1) savol; 2) predlog; 3) fe'l. «Я звоню … (директор)»: кому? — директору. Видеть, любить, ждать — кого? Звонить, писать, помогать, давать — кому? Работать, быть — кем? Думать, говорить — о ком? о чём?","Three steps: 1) the question; 2) the preposition; 3) the verb. «Я звоню … (директор)»: кому? — директору. Видеть, любить, ждать — кого? Звонить, писать, помогать, давать — кому? Работать, быть — кем? Думать, говорить — о ком? о чём?")}
${HD("h3","","9. Ошибки, которых надо избегать","9. Qochish kerak boʻlgan xatolar","9. Mistakes to avoid")}
${P("✗ «Я звоню директор» (нужно: директору — кому?); ✗ «Я пишу студента» (нужно: студенту — кому?); ✗ «Мы говорим о зачёт» (нужно: о зачёте — о чём?); ✗ «Я иду в отделе» (нужно: в отдел — куда?); ✗ «Нет тетрадь» (нужно: тетради — чего?). Слово после предлога не стоит в именительном падеже.","✗ «Я звоню директор» (kerak: директору — кому?); ✗ «Я пишу студента» (kerak: студенту — кому?); ✗ «Мы говорим о зачёт» (kerak: о зачёте — о чём?); ✗ «Я иду в отделе» (kerak: в отдел — куда?); ✗ «Нет тетрадь» (kerak: тетради — чего?). Predlogdan keyin soʻz bosh kelishikda turmaydi.","✗ «Я звоню директор» (you need: директору — кому?); ✗ «Я пишу студента» (you need: студенту — кому?); ✗ «Мы говорим о зачёт» (you need: о зачёте — о чём?); ✗ «Я иду в отделе» (you need: в отдел — куда?); ✗ «Нет тетрадь» (you need: тетради — чего?). After a preposition the word is not in the nominative.")}
${HD("h2","part","Часть 3. Образцы","3-qism. Namunalar","Part 3. Models")}
${MODELS.map(m=>`<div class="card"><p class="ru">${fmt(m.ru)}</p>${trF(m.uz,m.en)}</div>`).join("")}
${HD("h2","part","Часть 4. Проверьте себя","4-qism. Oʻzingizni tekshiring","Part 4. Check yourself")}
<ul>
<li>${NT("Я знаю шесть падежей и их вопросы: кто? кого? кому? кем? о ком?","Men oltita kelishikni va ularning savollarini bilaman: кто? кого? кому? кем? о ком?","I know the six cases and their questions: кто? кого? кому? кем? о ком?")}</li>
<li>${NT("Я читаю таблицу окончаний: студент — студенту, женщина — женщине, окно — окну, тетрадь — тетради.","Men oxirlar jadvalini oʻqiyman: студент — студенту, женщина — женщине, окно — окну, тетрадь — тетради.","I read the table of endings: студент — студенту, женщина — женщине, окно — окну, тетрадь — тетради.")}</li>
<li>${NT("Я выбираю падеж по вопросу, по предлогу и по глаголу: звоню директору, думаю о директоре.","Men kelishikni savol, predlog va fe'l boʻyicha tanlayman: звоню директору, думаю о директоре.","I choose the case by the question, the preposition and the verb: звоню директору, думаю о директоре.")}</li>
</ul>
${HD("h3","","Что делать дальше","Keyin nima qilish kerak","What to do next")}
<ol>
<li>${NT("«Тренажёр» → «Микс»: 20 заданий; потом режимы по темам.","«Trenajyor» → «Aralash»: 20 ta topshiriq; keyin mavzu rejimlari.","«Trainer» → «Mix»: 20 tasks; then the modes by topic.")}</li>
<li>${NT(`«Упражнения»: обязательные — ${nR} (около ${mR} минут): ${reqNums}. Ключи — под каждым.`,`«Mashqlar»: majburiy — ${nR} ta (≈ ${mR} daqiqa): ${reqNums}. Kalitlar — har birining ostida.`,`«Exercises»: required — ${nR} (about ${mR} minutes): ${reqNums}. The keys are under each one.`)}</li>
<li>${NT("«Тест»: тест урока и «Формат ТРКИ».","«Test»: dars testi va «TRKI formati».","«Test»: the lesson test and the «TRKI format».")}</li></ol>
<div class="note"><b>${BT("Русская клавиатура","Rus klaviaturasi","Russian keyboard")}.</b> ${NT("В тренажёре и тесте нужные буквы есть на экране. Хотите печатать? Добавьте русскую клавиатуру в настройках телефона.","Trenajyor va testda kerakli harflar ekranda bor. Yozmoqchimisiz? Telefon sozlamalarida rus klaviaturasini qoʻshing.","In the trainer and the test the needed letters are on the screen. Want to type? Add the Russian keyboard in your phone settings.")}</div>
<p><button class="btn" data-go="voc">${BT("К словарю","Lugʻatga","To the words")}</button></p>`;
};
