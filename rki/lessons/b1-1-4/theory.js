/* Теория урока B1-1.4 «Числительные в падежах» (модуль B1-1 «Падежи: система»): функция (E) => HTML; вызывается при каждой отрисовке вкладки «Теория». Ступень Л2: теория — на родном языке (uz / en) с русскими примерами. */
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
const grid=`<div class="wg">${WORDS.filter(w=>w[4]===0).map(w=>`<div><b>${fmt(w[0])}</b>${ru?"":`<i>${esc(tl(w))}</i>`}</div>`).join("")}</div>`;
const dlg=DLG.map((d,i)=>`<h3>${fmt(nat(DLGT[i][0],DLGT[i][1],d.t))}</h3><div class="card dlg">${d.l.map(r=>`<p><span class="who">${r[0]}</span><span><span class="ru">${fmt(r[1])}</span>${trF(r[2],r[3])}</span></p>`).join("")}</div>`).join("");
const textB=`<div class="card"><h3 style="margin-top:0">${fmt(nat(L.textT[0],L.textT[1],TEXT.t))}</h3>${TEXT.s.map((s,i)=>`<p><span class="ru">${fmt(s)}</span>${trF(TEXT.u[i],TEXT.e[i])}</p>`).join("")}</div>`;
const goalRu=`Сказать число в нужном падеже: «с двумя друзьями», «о трёх друзьях», «около двадцати человек», «до ста рублей», «с девяти до пяти», «к пяти часам». Знать готовые формы чисел 2–10, 20, 30, 50, 100, 200, 500 и слово «тысяча». Повторить формулу модуля.`;
const goalUz=`Sonni kerakli kelishikda aytish: «с двумя друзьями», «о трёх друзьях», «около двадцати человек», «до ста рублей», «с девяти до пяти», «к пяти часам». 2–10, 20, 30, 50, 100, 200, 500 sonlarining tayyor shakllarini va «тысяча» soʻzini bilish. Modul formulasini takrorlash.`;
const goalEn=`To say a number in the right case: «с двумя друзьями», «о трёх друзьях», «около двадцати человек», «до ста рублей», «с девяти до пяти», «к пяти часам». To know the ready forms of the numbers 2–10, 20, 30, 50, 100, 200, 500 and the word «тысяча». To review the formula of the module.`;
const compUz=[`Oʻzbek tilida son oʻzgarmaydi, faqat ot oʻzgaradi: «ikki doʻst bilan», «uch doʻst haqida». Ruscha sonning oʻzi ham kelishikda oʻzgaradi: «с двумя друзьями», «о трёх друзьях».`];
const compEn=[`In English a number never changes: “with two friends”, “about three friends”. In Russian the number changes too: «с двумя друзьями», «о трёх друзьях».`];
const compare=ru?"":NOTE(BT("Если сравнить с вашим языком","Ona tilingiz bilan solishtirsak","Compared with your language"),`<ul style="margin:6px 0 0 18px;padding:0">${(S.lang==="uz"?compUz:compEn).map(t=>`<li>${fmt(t)}</li>`).join("")}</ul>`);
const FORMULA_RU="Кто́? Кого́? Кому́? Кем? О ком? — шесть падеже́й. Мой, э́тот, весь, все меняются, как существи́тельное. Двадцать, пятьдеся́т, сто то́же склоня́ются.";
const FORMULA_TR_UZ="Кто́? Кого́? Кому́? Кем? О ком? = kim? kimni? kimga? kim bilan? kim haqida? — oltita kelishik. Мой, э́тот, весь, все = ot kabi oʻzgaradi. Двадцать, пятьдеся́т, сто = ular ham oʻzgaradi.";
const FORMULA_TR_EN="Кто́? Кого́? Кому́? Кем? О ком? = who? whom? to whom? with whom? about whom? — six cases. Мой, э́тот, весь, все = change like a noun. Двадцать, пятьдеся́т, сто = also change.";
return `<h1>${esc(nat(L.title.uz,L.title.en,L.title.ru))}</h1>
<div class="goal"><b>${BT("Цель урока","Darsning maqsadi","Aim of the lesson")}.</b> ${NT(goalRu,goalUz,goalEn)} ${NT(`Слова урока: вкладка «${tabN("voc")}».`,`Dars soʻzlari: «${tabN("voc")}» boʻlimi.`,`The words of the lesson: the «${tabN("voc")}» tab.`)}</div>
${HD("h2","part","Часть 1. Читаем","1-qism. Oʻqiymiz","Part 1. Reading")}${HD("h3","","Диалоги","Dialoglar","Dialogues")}${dlg}
${HD("h3","","Слова урока","Dars soʻzlari","Words of the lesson")}
${grid}
${HD("h3","","Как читать","Qanday oʻqiladi","How to read")}
<ul>
<li>${NT("Ударение: пяти, десяти, двадцати, тридцати, пятидесяти, двумя, тремя, четырьмя, пятью, десятью, двухсот, пятисот, тысяча. Слова двух, сто, ста, зал — односложные: знака нет. В словах трёх, четырёх ударение — на «ё».","Urgʻu: пяти, десяти, двадцати, тридцати, пятидесяти, двумя, тремя, четырьмя, пятью, десятью, двухсот, пятисот, тысяча. «Двух», «сто», «ста», «зал» — bir boʻgʻinli: urgʻu belgisi yoʻq. «Трёх», «четырёх» da urgʻu «ё» harfida.","Stress: пяти, десяти, двадцати, тридцати, пятидесяти, двумя, тремя, четырьмя, пятью, десятью, двухсот, пятисот, тысяча. The words двух, сто, ста, зал have one syllable: no mark. In трёх, четырёх the stress is on «ё».")}</li>
</ul>
${HD("h3","","Текст","Matn","Text")}${textB}
${HD("h2","part","Часть 2. Правила","2-qism. Qoidalar","Part 2. The rules")}
${HD("h3","","1. Формула модуля","1. Modul formulasi","1. The formula of the module")}
<div class="note"><b>${BT("Правило","Qoida","The rule")}.</b> ${fmt(FORMULA_RU)}${ru?"":trF(FORMULA_TR_UZ,FORMULA_TR_EN)}</div>
${P("Числа тоже меняются по падежам, как существительные. Здесь — готовые формы: учите их вместе со словом. Составные числа (сто двадцать пять) — только в именительном падеже: «сто двадцать пять рублей».","Sonlar ham ot kabi kelishiklarda oʻzgaradi. Bu yerda — tayyor shakllar: ularni soʻz bilan birga yodlang. Qoʻshma sonlar (сто двадцать пять) — faqat bosh kelishikda: «сто двадцать пять рублей».","Numbers also change by case, like nouns. Here are ready forms: learn them with the word. Compound numbers (сто двадцать пять) are given only in the nominative: «сто двадцать пять рублей».")}
${HD("h3","","2. Два, три, четыре во всех падежах","2. Ikki, uch, toʻrt barcha kelishiklarda","2. Two, three, four in all the cases")}
${TBL([["Падеж","Kelishik","Case"],["2","2","2"],["3","3","3"],["4","4","4"]],[[["И. кто?","Bosh: kim?","Nom.: who?"],"два","три","четыре"],[["Р. кого?","Qaratqich: kimning?","Gen.: of whom?"],"двух","трёх","четырёх"],[["Д. кому?","Joʻnalish: kimga?","Dat.: to whom?"],"двум","трём","четырём"],[["Т. кем?","Vosita: kim bilan?","Instr.: with whom?"],"двумя","тремя","четырьмя"],[["П. о ком?","Oʻrin-payt: kim haqida?","Prep.: about whom?"],"двух","трёх","четырёх"]])}
${P("Винительный падеж: неодушевлённое — как именительный (вижу два дома), одушевлённое — как родительный (вижу двух друзей).","Tushum kelishigi: jonsiz — bosh kelishikdagidek (вижу два дома), jonli — qaratqichdagidek (вижу двух друзей).","The accusative: non-living — like the nominative (вижу два дома); living — like the genitive (вижу двух друзей).")}
${HD("h3","","3. Пять, десять, двадцать, тридцать, пятьдесят","3. Besh, oʻn, yigirma, oʻttiz, ellik","3. Five, ten, twenty, thirty, fifty")}
${P("У чисел 5–10 в родительном, дательном и предложном падежах одна форма на «-и»; творительный — на «-ью». Двадцать, тридцать, пятьдесят — только готовое «около … человек».","5–10 sonlarida qaratqich, joʻnalish va oʻrin-payt kelishiklarida bitta shakl bor — «-и» bilan; vosita kelishigi — «-ью» bilan. Yigirma, oʻttiz, ellik — faqat tayyor ibora: «около … человек».","The numbers 5–10 have one form in the genitive, dative and prepositional: ending «-и»; the instrumental ends in «-ью». Twenty, thirty, fifty: only the ready phrase «около … человек».")}
${TBL([["И.","Bosh","Nom."],["Р., Д., П.","Qar., Joʻn., Oʻrin-payt","Gen., Dat., Prep."],["Т.","Vosita","Instr."]],[["пять","пяти","пятью"],["десять","десяти","десятью"],["шесть, семь","шести, семи","—"],["восемь, девять","восьми, девяти","—"],["двадцать, тридцать","двадцати, тридцати","—"],["пятьдесят","пятидесяти","—"]])}
${HD("h3","","4. Сто, двести, пятьсот, тысяча","4. Yuz, ikki yuz, besh yuz, ming","4. A hundred, two hundred, five hundred, a thousand")}
${TBL([["И.","Bosh","Nom."],["Р.","Qaratqich","Gen."],["Пример","Misol","Example"]],[["сто","ста","до ста рублей"],["двести","двухсот","около двухсот мест"],["пятьсот","пятисот","до пятисот рублей"],["тысяча","тысячи","до тысячи рублей"]])}
${P("«Тысяча» — женский род: 1 тысяча, 2–4 тысячи, 5 и больше тысяч (две тысячи рублей, около пяти тысяч рублей).","«Тысяча» — ayol jinsi: 1 тысяча, 2–4 тысячи, 5 va undan koʻp тысяч (две тысячи рублей, около пяти тысяч рублей).","«Тысяча» is feminine: 1 тысяча, 2–4 тысячи, 5 and more тысяч (две тысячи рублей, около пяти тысяч рублей).")}
${HD("h3","","5. Какой падеж? Предлог и вопрос","5. Qaysi kelishik? Predlog va savol","5. Which case? Preposition and question")}
${TBL([["Падеж","Kelishik","Case"],["Слово","Soʻz","The word"],["Пример","Misol","Example"]],[[["Р.","Qaratqich","Gen."],"около, до, из, для, у, после, с … до","около двух часов, до ста рублей, для трёх студентов, с девяти до пяти"],[["Д.","Joʻnalish","Dat."],"к; звонить, помогать, писать кому?","к двум часам, звонить четырём клиентам, писать трём друзьям"],[["Т.","Vosita","Instr."],"с","с двумя друзьями, с пятью подругами"],[["П.","Oʻrin-payt","Prep."],"о, в","о трёх друзьях, в четырёх комнатах"]])}
${HD("h3","","6. Число и слово: один падеж","6. Son va soʻz: bir kelishik","6. The number and the word: one case")}
${P("Число и слово стоят в одном падеже. В именительном падеже: 1 → единственное число (один студент); 2, 3, 4 → родительный падеж единственного числа (два студента); 5–20 → родительный падеж множественного числа (пять студентов). Но 11–14 — всегда как 5 и больше: двенадцать студентов, 112 рублей. В составных числах (101, 122) слово зависит от последнего числа: 101 рубль, 102 рубля, 105 рублей. В остальных падежах слово — во множественном числе: с двумя студентами, о трёх друзьях, к пяти часам.","Son va soʻz bir kelishikda turadi. Bosh kelishikda: 1 → birlik (один студент); 2, 3, 4 → birlikdagi qaratqich kelishigi (два студента); 5–20 → koʻplikdagi qaratqich kelishigi (пять студентов). Lekin 11–14 doim 5 va undan koʻp kabi: двенадцать студентов, 112 рублей. Qoʻshma sonlarda (101, 122) soʻz oxirgi songa qarab oʻzgaradi: 101 рубль, 102 рубля, 105 рублей. Boshqa kelishiklarda soʻz koʻplikda: с двумя студентами, о трёх друзьях, к пяти часам.","The number and the word stand in the same case. In the nominative: 1 → singular (один студент); 2, 3, 4 → the genitive singular (два студента); 5–20 → the genitive plural (пять студентов). But 11–14 are always like 5 and more: двенадцать студентов, 112 рублей. In compound numbers (101, 122) the word depends on the last number: 101 рубль, 102 рубля, 105 рублей. In the other cases the word is plural: с двумя студентами, о трёх друзьях, к пяти часам.")}
${compare}
${HD("h2","part","Часть 3. Образцы","3-qism. Namunalar","Part 3. Models")}
${MODELS.map(m=>`<div class="card"><p class="ru">${fmt(m.ru)}</p>${trF(m.uz,m.en)}</div>`).join("")}
${HD("h2","part","Часть 4. Проверьте себя","4-qism. Oʻzingizni tekshiring","Part 4. Check yourself")}
<ul>
<li>${NT("Я говорю: «с двумя подругами», «о трёх друзьях», «к пяти часам», «около двадцати человек».","Men aytaman: «с двумя подругами», «о трёх друзьях», «к пяти часам», «около двадцати человек».","I say: «с двумя подругами», «о трёх друзьях», «к пяти часам», «около двадцати человек».")}</li>
<li>${NT("Я читаю: «до ста рублей», «около двухсот мест», «с девяти до пяти», «около пяти тысяч рублей».","Men oʻqiyman: «до ста рублей», «около двухсот мест», «с девяти до пяти», «около пяти тысяч рублей».","I read: «до ста рублей», «около двухсот мест», «с девяти до пяти», «около пяти тысяч рублей».")}</li>
<li>${NT("Я пишу короткое письмо: с кем иду, сколько мест, сколько стоит, когда мы будем у зала.","Men qisqa xat yozaman: kim bilan boraman, nechta oʻrin, qancha turadi, qachon zal oldida boʻlamiz.","I write a short letter: who I am going with, how many seats, the price, when we shall be at the hall.")}</li>
</ul>
${HD("h3","","Что делать дальше","Keyin nima qilish kerak","What to do next")}
<ol>
<li>${NT("«Тренажёр» → «Микс»: 20 заданий; потом режимы по темам.","«Trenajyor» → «Aralash»: 20 ta topshiriq; keyin mavzu rejimlari.","«Trainer» → «Mix»: 20 tasks; then the modes by topic.")}</li>
<li>${NT(`«Упражнения»: обязательные — ${nR} (около ${mR} минут): ${reqNums}. Ключи — под каждым.`,`«Mashqlar»: majburiy — ${nR} ta (≈ ${mR} daqiqa): ${reqNums}. Kalitlar — har birining ostida.`,`«Exercises»: required — ${nR} (about ${mR} minutes): ${reqNums}. The keys are under each one.`)}</li>
<li>${NT("«Тест»: тест урока и «Формат ТРКИ» — без подсказок.","«Test»: dars testi va «TRKI formati» — maslahatsiz.","«Test»: the lesson test and the «TRKI format», without hints.")}</li></ol>
<div class="note"><b>${BT("Русская клавиатура","Rus klaviaturasi","Russian keyboard")}.</b> ${NT("В тренажёре и тесте нужные буквы есть на экране. Хотите печатать? Добавьте русскую клавиатуру в настройках телефона.","Trenajyor va testda kerakli harflar ekranda bor. Yozmoqchimisiz? Telefon sozlamalarida rus klaviaturasini qoʻshing.","In the trainer and the test the needed letters are on the screen. Want to type? Add the Russian keyboard in your phone settings.")}</div>
<p><button class="btn" data-go="voc">${BT("К словарю","Lugʻatga","To the words")}</button></p>`;
};
