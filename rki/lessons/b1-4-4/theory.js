/* Теория урока B1-4.4 «Приставки пере-, про-, об-, с-» (модуль B1-4 «Приставочные глаголы движения»): функция (E) => HTML; вызывается при каждой отрисовке вкладки «Теория». Ступень Л2: теория — на родном языке (uz / en) с русскими примерами. */
LESSON.theory=function(E){
const {S,L,esc,fmt,nat,tl,trF,pl,WORDS,ALL,TESTN,tabN}=E;
const DLG=L.dlg,SIT=L.sit,TEXT=L.text,DLGT=L.dlgT,SITT=L.sitT,MODELS=L.models;
const ru=S.lang==="ru";
const NT=(a,b,c)=>ru?fmt(a):fmt(nat(b,c));   // длинный текст — только родной язык (русская строка — лишь в заголовках и командах)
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
const goalRu=`Выбирать приставку по пути: пере- (через), про- (мимо, по), об- (вокруг), с- (с автобуса; сходить и съездить — туда и обратно). Знать готовые пары: переходить — перейти, проходить — пройти, обходить — обойти, сходить — сойти, переезжать — переехать.`;
const goalUz=`Qoʻshimchani yoʻlga qarab tanlash: пере- (через), про- (мимо, по), об- (вокруг), с- (с автобуса; сходить va съездить — borib kelish). Tayyor juftlarni bilish: переходить — перейти, проходить — пройти, обходить — обойти, сходить — сойти, переезжать — переехать.`;
const goalEn=`To choose the prefix by the path: пере- (через), про- (мимо, по), об- (вокруг), с- (с автобуса; сходить and съездить — there and back). To know the ready pairs: переходить — перейти, проходить — пройти, обходить — обойти, сходить — сойти, переезжать — переехать.`;
const compUz=[`Oʻzbek tilida bitta feʼl — «oʻtmoq» — koʻp holatni beradi: «koʻchadan oʻtdim» = я перешёл (перешла) через дорогу; «maktabning yonidan oʻtdim» = я прошёл (прошла) мимо школы. Rus tilida qoʻshimcha yoʻlni koʻrsatadi: пере-, про-, об-, с-.`,`«Aylanib oʻtmoq» = обойти вокруг; «avtobusdan tushmoq» = сойти с автобуса; «borib kelmoq» = сходить, съездить (bir marta, qaytib keldi). Predlogni ham oʻzgartiring: через + В.п., мимо + Р.п., вокруг + Р.п., с + Р.п.`];
const compEn=[`English uses different verbs: to cross = перейти через, to pass = пройти мимо, to go around = обойти вокруг, to get off = сойти с. Russian keeps one verb (идти, ехать) and a prefix changes the path.`,`«Go to the shop and come back» = сходить в магазин; «go to Bukhara and come back» = съездить в Бухару (one time, and you are back).`];
const compare=ru?"":NOTE(BT("Если сравнить с вашим языком","Ona tilingiz bilan solishtirsak","Compared with your language"),`<ul style="margin:6px 0 0 18px;padding:0">${(S.lang==="uz"?compUz:compEn).map(t=>`<li>${fmt(t)}</li>`).join("")}</ul>`);
const FORMULA_RU="Приста́вка меня́ет путь: прихо́дишь — ухо́дишь, вхо́дишь — выхо́дишь. Пришёл, ушёл, вошёл, вы́шел.";
const FORMULA_TR_UZ="Приста́вка меня́ет путь = old qoʻshimcha yoʻnalishni oʻzgartiradi: прихо́дишь — ухо́дишь = kelasan — ketasan, вхо́дишь — выхо́дишь = kirasan — chiqasan. Пришёл, ушёл, вошёл, вы́шел = keldi, ketdi, kirdi, chiqdi.";
const FORMULA_TR_EN="Приста́вка меня́ет путь = a prefix changes the path: прихо́дишь — ухо́дишь = you come — you leave, вхо́дишь — выхо́дишь = you enter — you exit. Пришёл, ушёл, вошёл, вы́шел = came, left, went in, went out.";
const H4=[["Приставка","Old qoʻshimcha","Prefix"],["Путь","Yoʻl","The path"],["Предлог","Predlog","Preposition"],["Пример","Misol","Example"]];
const HP=[["Что делать?","Nima qilmoq?","What to do?"],["Что сделать?","Nima qilib boʻlmoq?","What to do (and finish)?"],["Предлог","Predlog","Preposition"]];
const HF=[["Глагол","Feʼl","Verb"],["Я, ты (настоящее)","Men, sen (hozirgi zamon)","I, you (present)"],["Он, она, они (было)","U, ular (boʻlgan)","He, she, they (past)"]];
return `<h1>${esc(nat(L.title.uz,L.title.en,L.title.ru))}</h1>
<div class="goal"><b>${BT("Цель урока","Darsning maqsadi","Aim of the lesson")}.</b> ${NT(goalRu,goalUz,goalEn)} ${NT(`Слова урока: вкладка «${tabN("voc")}».`,`Dars soʻzlari: «${tabN("voc")}» boʻlimi.`,`The words of the lesson: the «${tabN("voc")}» tab.`)}</div>
${HD("h2","part","Часть 1. Читаем","1-qism. Oʻqiymiz","Part 1. Reading")}${HD("h3","","Диалоги","Dialoglar","Dialogues")}${dlg}
${HD("h3","","Слова урока","Dars soʻzlari","Words of the lesson")}
${grid}
${HD("h3","","Как читать","Qanday oʻqiladi","How to read")}
<ul>
<li>${NT("Ударение: перейти́ — перешёл — перешла́ — перешли́; пройти́ — прошёл — прошла́ — прошли́; обойти́ — обошёл — обошла́; сойти́ — сошёл — сошла́. Я перехожу́, ты перехо́дишь; я прохожу́, ты прохо́дишь. Перее́хал, прое́хал, объе́хал, съе́здил.","Urgʻu: перейти́ — перешёл — перешла́ — перешли́; пройти́ — прошёл — прошла́ — прошли́; обойти́ — обошёл — обошла́; сойти́ — сошёл — сошла́. Я перехожу́, ты перехо́дишь; я прохожу́, ты прохо́дишь. Перее́хал, прое́хал, объе́хал, съе́здил.","Stress: перейти́ — перешёл — перешла́ — перешли́; пройти́ — прошёл — прошла́ — прошли́; обойти́ — обошёл — обошла́; сойти́ — сошёл — сошла́. Я перехожу́, ты перехо́дишь; я прохожу́, ты прохо́дишь. Перее́хал, прое́хал, объе́хал, съе́здил.")}</li>
<li>${NT("Пишем ъ: объе́хал, съе́здил. Без ъ: обошёл, сошёл, перее́хал.","Ъ yoziladi: объе́хал, съе́здил. Ъ siz: обошёл, сошёл, перее́хал.","We write ъ: объе́хал, съе́здил. Without ъ: обошёл, сошёл, перее́хал.")}</li>
</ul>
${HD("h3","","Текст","Matn","Text")}${textB}
${HD("h2","part","Часть 2. Правила","2-qism. Qoidalar","Part 2. The rules")}
${HD("h3","","1. Формула модуля","1. Modul formulasi","1. The formula of the module")}
<div class="note"><b>${BT("Правило","Qoida","The rule")}.</b> ${fmt(FORMULA_RU)}${ru?"":trF(FORMULA_TR_UZ,FORMULA_TR_EN)}</div>
${HD("h3","","2. Четыре приставки — четыре пути","2. Toʻrt qoʻshimcha — toʻrt yoʻl","2. Four prefixes — four paths")}
${P("Глагол идти и ехать остаётся тот же. Приставка показывает путь: через что, мимо чего, вокруг чего, с чего.","Feʼl — идти va ехать — oʻsha-oʻsha. Qoʻshimcha yoʻlni koʻrsatadi: nima orqali, nimaning yonidan, nimaning atrofida, nimadan.","The verb идти or ехать stays the same. The prefix shows the path: across what, past what, around what, off what.")}
${TBL(H4,[["пере-",["Bir tomondan ikkinchi tomonga","From one side to the other"],"через + В.п.","перейти через дорогу, переехать через мост"],["про-",["Yonidan, boʻylab","Past, along"],"мимо + Р.п., по + Д.п.","пройти мимо школы, по парку"],["об-",["Atrofidan aylanib","Around"],"вокруг + Р.п.","обойти вокруг озера, объехать вокруг площади"],["с-",["Transportdan tushish","Getting off"],"с + Р.п.","сойти с автобуса"],["с-",["Borib kelish, bir marta","There and back, once"],"в, на + В.п.","сходить в магазин, съездить в Бухару"]])}
${NOTE(BT("Один предлог — одна приставка","Bitta predlog — bitta qoʻshimcha","One preposition — one prefix"),NT("Через дорогу — перейти. Мимо школы — пройти. Вокруг озера — обойти. С автобуса — сойти. Смотрите на предлог и на падеж: мимо и вокруг — родительный (чего?), через — винительный (что?), по — дательный (чему?). Через + дорога, улица, мост, площадь — только пере-.","Через дорогу — перейти. Мимо школы — пройти. Вокруг озера — обойти. С автобуса — сойти. Predlogga va kelishikka qarang: мимо va вокруг — qaratqich (чего?), через — tushum (что?), по — joʻnalish (чему?). Через + дорога, улица, мост, площадь — faqat пере-.","Через дорогу — перейти. Мимо школы — пройти. Вокруг озера — обойти. С автобуса — сойти. Look at the preposition and the case: мимо and вокруг take the genitive (чего?), через the accusative (что?), по the dative (чему?). Через + дорога, улица, мост, площадь — only пере-."))}
${HD("h3","","3. Готовые пары","3. Tayyor juftlar","3. Ready pairs")}
${P("Пары учим готовыми: правила образования нет. Приставка и предлог идут вместе.","Juftlarni tayyor holda oʻrganamiz: yasalish qoidasi yoʻq. Qoʻshimcha va predlog birga keladi.","We learn the pairs ready-made: there is no rule of formation. The prefix and the preposition go together.")}
${TBL(HP,[["переходить","перейти","через + В.п."],["проходить","пройти","мимо + Р.п., по + Д.п."],["обходить","обойти","вокруг + Р.п."],["сходить","сойти","с + Р.п."],["переезжать","переехать","через + В.п."],["проезжать","проехать","мимо + Р.п."],["объезжать","объехать","вокруг + Р.п."],["—","сходить, съездить","в, на + В.п."]])}
${HD("h3","","4. Формы","4. Shakllar","4. Forms")}
${TBL(HF,[["переходить / перейти","я перехожу́, ты перехо́дишь","перешёл, перешла́, перешли́"],["проходить / пройти","я прохожу́, ты прохо́дишь","прошёл, прошла́, прошли́"],["обходить / обойти","я обхожу́, ты обхо́дишь","обошёл, обошла́, обошли́"],["сходить / сойти","я схожу́, ты схо́дишь","сошёл, сошла́, сошли́"],["переехать, проехать, объехать","—","перее́хал, перее́хала, перее́хали"],["сходить, съездить","завтра я схожу́, я съе́зжу","сходи́л, съе́здил, съе́здила"]])}
${P("Род и число — как всегда: он перешёл, она перешла, они перешли. Ударение в женском роде и во множественном числе — на окончании: прошла́, прошли́, обошла́, сошла́.","Jins va son — odatdagidek: он перешёл, она перешла, они перешли. Ayol jinsida va koʻplikda urgʻu qoʻshimchada: прошла́, прошли́, обошла́, сошла́.","Gender and number — as always: он перешёл, она перешла, они перешли. In the feminine and the plural the stress is on the ending: прошла́, прошли́, обошла́, сошла́.")}
${HD("h3","","5. Сходить — два значения","5. «Сходить» — ikki maʼno","5. «Сходить» — two meanings")}
${P("Глагол «сходить» бывает двух видов. «Сходить в магазин» — пойти и вернуться, один раз: Алишер сходил в магазин (он уже дома). «Сходить с автобуса» — сойти: Реза сходит с автобуса. Смотрите на предлог: в, на — туда и обратно; с — с автобуса.","«Сходить» feʼli ikki xil maʼnoda keladi. «Сходить в магазин» — borib qaytish, bir marta: Алишер сходил в магазин (u allaqachon uyda). «Сходить с автобуса» — tushmoq: Реза сходит с автобуса. Predlogga qarang: в, на — borib kelish; с — avtobusdan tushish.","The verb «сходить» has two meanings. «Сходить в магазин» — to go and come back, once: Алишер сходил в магазин (he is already home). «Сходить с автобуса» — to get off: Реза сходит с автобуса. Look at the preposition: в, на — there and back; с — off the bus.")}
${compare}
${HD("h3","","6. Ошибки, которых надо избегать","6. Qochish kerak boʻlgan xatolar","6. Mistakes to avoid")}
${P("✗ «Нодира прошла дорогу» (нужно: перешла через дорогу); ✗ «Мы перешли мимо школы» (нужно: прошли мимо школы); ✗ «Ахмад обошёл через озеро» (нужно: обошёл вокруг озера); ✗ «Реза сошёл из автобуса» (нужно: сошёл с автобуса).","✗ «Нодира прошла дорогу» (kerak: перешла через дорогу); ✗ «Мы перешли мимо школы» (kerak: прошли мимо школы); ✗ «Ахмад обошёл через озеро» (kerak: обошёл вокруг озера); ✗ «Реза сошёл из автобуса» (kerak: сошёл с автобуса).","✗ «Нодира прошла дорогу» (you need: перешла через дорогу); ✗ «Мы перешли мимо школы» (you need: прошли мимо школы); ✗ «Ахмад обошёл через озеро» (you need: обошёл вокруг озера); ✗ «Реза сошёл из автобуса» (you need: сошёл с автобуса).")}
${HD("h2","part","Часть 3. Образцы","3-qism. Namunalar","Part 3. Models")}
${MODELS.map(m=>`<div class="card"><p class="ru">${fmt(m.ru)}</p>${trF(m.uz,m.en)}</div>`).join("")}
${HD("h2","part","Часть 4. Проверьте себя","4-qism. Oʻzingizni tekshiring","Part 4. Check yourself")}
<ul>
<li>${NT("Я знаю четыре пути: через дорогу — перейти, мимо школы — пройти, вокруг озера — обойти, с автобуса — сойти.","Men toʻrt yoʻlni bilaman: через дорогу — перейти, мимо школы — пройти, вокруг озера — обойти, с автобуса — сойти.","I know the four paths: через дорогу — перейти, мимо школы — пройти, вокруг озера — обойти, с автобуса — сойти.")}</li>
<li>${NT("Я смотрю на предлог и падеж: через + В.п., мимо и вокруг + Р.п., по + Д.п.","Men predlog va kelishikka qarayman: через + В.п., мимо va вокруг + Р.п., по + Д.п.","I look at the preposition and the case: через + В.п., мимо and вокруг + Р.п., по + Д.п.")}</li>
<li>${NT("Я помню: сходил в магазин — пошёл и вернулся; съездил в Бухару — поехал и вернулся.","Men eslayman: сходил в магазин — borib qaytdi; съездил в Бухару — borib qaytdi.","I remember: сходил в магазин — went and came back; съездил в Бухару — went and came back.")}</li>
</ul>
${HD("h3","","Что делать дальше","Keyin nima qilish kerak","What to do next")}
<ol>
<li>${NT("«Тренажёр» → «Микс»: 20 заданий; потом режимы по темам.","«Trenajyor» → «Aralash»: 20 ta topshiriq; keyin mavzu rejimlari.","«Trainer» → «Mix»: 20 tasks; then the modes by topic.")}</li>
<li>${NT(`«Упражнения»: обязательные — ${nR} (около ${mR} минут): ${reqNums}. Ключи — под каждым.`,`«Mashqlar»: majburiy — ${nR} ta (≈ ${mR} daqiqa): ${reqNums}. Kalitlar — har birining ostida.`,`«Exercises»: required — ${nR} (about ${mR} minutes): ${reqNums}. The keys are under each one.`)}</li>
<li>${NT("«Тест»: тест урока и «Формат ТРКИ».","«Test»: dars testi va «TRKI formati».","«Test»: the lesson test and the «TRKI format».")}</li></ol>
<div class="note"><b>${BT("Русская клавиатура","Rus klaviaturasi","Russian keyboard")}.</b> ${NT("В тренажёре и тесте нужные буквы есть на экране. Хотите печатать? Добавьте русскую клавиатуру в настройках телефона.","Trenajyor va testda kerakli harflar ekranda bor. Yozmoqchimisiz? Telefon sozlamalarida rus klaviaturasini qoʻshing.","In the trainer and the test the needed letters are on the screen. Want to type? Add the Russian keyboard in your phone settings.")}</div>
<p><button class="btn" data-go="voc">${BT("К словарю","Lugʻatga","To the words")}</button></p>`;
};
