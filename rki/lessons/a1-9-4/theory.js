/* Теория урока A1-9.4 (из, без, для, около, после): функция (E) => HTML; вызывается при каждой отрисовке вкладки «Теория». Ступень Л2: теория — на родном языке (uz / en) с русскими примерами; русские инструкции — со словарём-переводом. */
LESSON.theory=function(E){
const {S,L,esc,fmt,nat,tl,trF,pl,WORDS,ALL,TESTN,tabN}=E;
const DLG=L.dlg,SIT=L.sit,TEXT=L.text,DLGT=L.dlgT,SITT=L.sitT,MODELS=L.models;
const ru=S.lang==="ru";
const NT=(a,b,c)=>ru?fmt(a):fmt(nat(b,c));   // дли́нный текст — то́лько родно́й язы́к (ру́сская строка́ — лишь в заголо́вках и кома́ндах)
const P=(a,b,c)=>`<p>${NT(a,b,c)}</p>`;
const BT=(a,b,c)=>NT(a,b,c),MT=NT;
const HD=(tag,cls,a,b,c)=>`<${tag}${cls?` class="${cls}"`:""}>${NT(a,b,c)}</${tag}>`;
// табли́ца: head — [ru,uz,en] столбцо́в; rows — [яче́йка, …], яче́йка — строка́ (ру́сский материа́л), [uz,en] (метаязы́к) и́ли [ru,uz,en]
const cell=c=>typeof c==="string"?`<td class="ru">${fmt(c)}</td>`:c.length===3?`<td>${ru?fmt(c[0]):fmt(nat(c[1],c[2],""))}</td>`:`<td>${ru?"":fmt(nat(c[0],c[1],""))}</td>`;
const TBL=(head,rows)=>`<div class="card tw"><table>${head?`<tr>${head.map(h=>`<th>${BT(h[0],h[1],h[2])}</th>`).join("")}</tr>`:""}${rows.map(r=>`<tr>${r.map(cell).join("")}</tr>`).join("")}</table></div>`;
const NOTE=(title,body)=>`<div class="note"><b>${/[?!]$/.test(title)?title:title+"."}</b> ${body}</div>`;
const nW=WORDS.length;
const nR=ALL.filter(e=>e.req).length,mR=ALL.filter(e=>e.req).reduce((a,e)=>a+(e.min||0),0);
const reqNums=ALL.filter(e=>e.req).map(e=>e.n).join(", ");
const grid=`<div class="wg">${WORDS.map(w=>`<div><b>${fmt(w[0])}</b>${ru?"":`<i>${esc(tl(w))}</i>`}</div>`).join("")}</div>`;
const dlg=DLG.map((d,i)=>`<h3>${fmt(nat(DLGT[i][0],DLGT[i][1],d.t))}</h3><div class="card dlg">${d.l.map(r=>`<p><span class="who">${r[0]}</span><span><span class="ru">${fmt(r[1])}</span>${trF(r[2],r[3])}</span></p>`).join("")}</div>`).join("");
const textB=`<div class="card"><h3 style="margin-top:0">${fmt(nat(L.textT[0],L.textT[1],TEXT.t))}</h3>${TEXT.s.map((s,i)=>`<p><span class="ru">${fmt(s)}</span>${trF(TEXT.u[i],TEXT.e[i])}</p>`).join("")}</div>`;

const goalRu=`Сказа́ть, отку́да вы («Я из Самарка́нда»), и испо́льзовать предло́ги из, без, для, о́коло, по́сле: «Чай без са́хара», «Пода́рок для дру́га», «Шко́ла о́коло до́ма», «По́сле уро́ка я до́ма». Сло́во по́сле предло́га меня́ется: са́хар → са́хара, шко́ла → шко́лы, окно́ → окна́.`;
const goalUz=`Qayerdanligingizni aytish («Я из Самарка́нда») va из, без, для, о́коло, по́сле predloglaridan foydalanish: «Чай без са́хара», «Пода́рок для дру́га», «Шко́ла о́коло до́ма», «По́сле уро́ка я до́ма». Predlogdan keyingi soʻz oʻzgaradi: са́хар → са́хара, шко́ла → шко́лы, окно́ → окна́.`;
const goalEn=`To say where you are from («Я из Самарка́нда») and to use the prepositions из, без, для, о́коло, по́сле: «Чай без са́хара», «Пода́рок для дру́га», «Шко́ла о́коло до́ма», «По́сле уро́ка я до́ма». The word after the preposition changes: са́хар → са́хара, шко́ла → шко́лы, окно́ → окна́.`;
const compUz=[`Oʻzbek tilida soʻz oldin keladi, qoʻshimcha esa oxirida: Samarqand-dan, shakar-siz, doʻst uchun, uy-ning yonida, dars-dan keyin. Ruscha esa predlog soʻzdan oldin turadi, soʻzning oʻzi esa oʻzgaradi: из Самарка́нда, без са́хара, для дру́га, о́коло до́ма, по́сле уро́ка.`,`Oʻzbekcha «doʻst uchun» da «doʻst» oʻzgarmaydi. Ruscha «для дру́га» da esa soʻz oʻzgaradi: друг → дру́га.`,`Xato: «из Самарка́нд», «без са́хар», «для друг», «по́сле уро́к», «о́коло дом». Toʻgʻri: из Самарка́нда, без са́хара, для дру́га, по́сле уро́ка, о́коло до́ма.`];
const compEn=[`In Uzbek the word comes first and the ending last: Samarqand-dan, shakar-siz, doʻst uchun, uy-ning yonida, dars-dan keyin. In Russian the preposition stands before the word, and the word itself changes: из Самарка́нда, без са́хара, для дру́га, о́коло до́ма, по́сле уро́ка.`,`In English «for a friend» the word «friend» does not change. In Russian «для дру́га» the word changes: друг → дру́га.`,`Common mistakes: «из Самарка́нд», «без са́хар», «для друг», «по́сле уро́к», «о́коло дом». Correct: из Самарка́нда, без са́хара, для дру́га, по́сле уро́ка, о́коло до́ма.`];
const compare=ru?"":NOTE(BT("Е́сли сравни́ть с ва́шим языко́м","Ona tilingiz bilan solishtirsak","Compared with your language"),`<ul style="margin:6px 0 0 18px;padding:0">${(S.lang==="uz"?compUz:compEn).map(t=>`<li>${fmt(t)}</li>`).join("")}</ul>`);
// ру́сские слова́ инстру́кций с перево́дом: [ru, uz, en]
const CMD=[["Чита́йте","Oʻqing","Read"],["Выбери́те","Tanlang","Choose"],["Вста́вьте","Qoʻying","Insert"],["Напиши́те","Yozing","Write"],["Соедини́те","Bogʻlang","Match"],["Найди́те","Toping","Find"],["Закончи́те","Tugating","Finish"],["Соста́вьте","Tuzing","Make (a sentence)"],["Сравни́те","Solishtiring","Compare"],["Отве́тьте","Javob bering","Answer"],["Расскажи́те","Gapirib bering","Tell"],["Повтори́те вслух","Ovoz chiqarib takrorlang","Repeat aloud"],["Поменя́йтесь ро́лями","Rollarni almashtiring","Swap roles"],["пра́вильно","toʻgʻri","correctly"],["оши́бка","xato","a mistake"],["предложе́ние","gap","a sentence"],["предло́г","predlog","a preposition"],["в ско́бках","qavs ichida","in brackets"],["в па́ре","juftlikda","in pairs"],["у́стно","ogʻzaki","aloud (spoken)"],["ка́ждое сло́во — оди́н раз","har bir soʻz — bir marta","each word once"],["Напиши́те слова́ со зна́ком ударе́ния","Soʻzlarni urgʻu belgisi bilan yozing","Write the words with the stress mark"],["Вопро́с к сло́ву","Soʻzga savol","A question to the word"],["Найди́те оши́бку","Xatoni toping","Find the mistake"],["Закончи́те диало́г","Dialogni tugating","Finish the dialogue"]];
const cmdT=`<div class="wg">${CMD.map(c=>`<div><b>${fmt(c[0])}</b>${ru?"":`<i>${esc(nat(c[1],c[2],""))}</i>`}</div>`).join("")}</div>`;
const FRM_RU=`По́сле «нет», «мно́го», «ма́ло», «ско́лько» и предлого́в — роди́тельный паде́ж: -а/-я (стол → стола́, брат → бра́та) · -ы/-и (кни́га → кни́ги, неде́ля → неде́ли) · -а/-я (окно́ → окна́)`;
const FRM_UZ=`«нет», «мно́го», «ма́ло», «ско́лько» va predloglardan keyin — qaratqich kelishigi (роди́тельный паде́ж): -а/-я (стол → стола́, брат → бра́та) · -ы/-и (кни́га → кни́ги, неде́ля → неде́ли) · -а/-я (окно́ → окна́)`;
const FRM_EN=`After «нет», «мно́го», «ма́ло», «ско́лько» and prepositions — the genitive case (роди́тельный паде́ж): -а/-я (стол → стола́, брат → бра́та) · -ы/-и (кни́га → кни́ги, неде́ля → неде́ли) · -а/-я (окно́ → окна́)`;
return `<h1>${esc(nat(L.title.uz,L.title.en,L.title.ru))}</h1>
<div class="goal"><b>${BT("Цель уро́ка","Darsning maqsadi","Aim of the lesson")}.</b> ${NT(goalRu,goalUz,goalEn)} ${NT(`Слова́ вы уже́ зна́ете; но́вое здесь — фо́рма слова́ по́сле предло́га (вкла́дка «${tabN("voc")}»).`,`Soʻzlarni bilasiz; yangisi — predlogdan keyingi soʻz shakli («${tabN("voc")}» boʻlimi).`,`You already know the words; what is new is the form of the word after the preposition (the «${tabN("voc")}» tab).`)}</div>
${HD("h2","part","Часть 1. Чита́ем","1-qism. Oʻqiymiz","Part 1. Reading")}${HD("h3","","Диало́ги","Dialoglar","Dialogues")}${dlg}
${HD("h3","","Слова́ уро́ка","Dars soʻzlari","Words of the lesson")}
${P("Пять предлого́в и де́сять слов. У ка́ждого слова́ две фо́рмы: нача́льная (стол) и фо́рма по́сле предло́га (стола́).","Beshta predlog va oʻnta soʻz. Har bir soʻzning ikki shakli bor: boshlangʻich (стол) va predlogdan keyingi shakl (стола́).","Five prepositions and ten words. Each word has two forms: the first form (стол) and the form after the preposition (стола́).")}
${grid}
${HD("h3","","Как чита́ть","Qanday oʻqiladi","How to read")}
<ul>
<li>${NT("Ударе́ние в фо́рме по́сле предло́га. У мно́гих слов оно́ там же, где в нача́льной фо́рме: са́хар — са́хара, друг — дру́га, шко́ла — шко́лы, кни́га — кни́ги. Но не у всех: сестра́ — сестры́, окно́ — окна́, молоко́ — молока́ (ударе́ние на конце́). Чита́йте слова́ со зна́ком ударе́ния.","Predlogdan keyingi shaklda urgʻu. Koʻp soʻzda u boshlangʻich shakldagi joyida: са́хар — са́хара, друг — дру́га, шко́ла — шко́лы, кни́га — кни́ги. Lekin hammasida emas: сестра́ — сестры́, окно́ — окна́, молоко́ — молока́ (urgʻu oxirida). Soʻzlarni urgʻu belgisi bilan oʻqing.","The stress in the form after the preposition. In many words it stays where it is in the first form: са́хар — са́хара, друг — дру́га, шко́ла — шко́лы, кни́га — кни́ги. But not in all: сестра́ — сестры́, окно́ — окна́, молоко́ — молока́ (the stress is at the end). Read the words with the stress mark.")}</li>
</ul>
${HD("h3","","Кома́нды по-ру́сски","Ruscha buyruqlar","Commands in Russian")}
${P("В зада́ниях ру́сская инстру́кция стои́т пе́рвой, а перево́д — ни́же. Вот слова́ из инстру́кций э́того уро́ка.","Topshiriqlarda ruscha koʻrsatma birinchi, tarjimasi esa pastda turadi. Mana shu darsdagi koʻrsatmalarning soʻzlari.","In the tasks the Russian instruction comes first and the translation is below it. Here are the words of this lesson's instructions.")}
${cmdT}
${HD("h3","","Текст","Matn","Text")}${textB}
${HD("h2","part","Часть 2. Пра́вила","2-qism. Qoidalar","Part 2. The rules")}
${HD("h3","","1. Сло́во по́сле предло́га меня́ется","1. Predlogdan keyin soʻz oʻzgaradi","1. The word after the preposition changes")}
${P("Вы уже́ зна́ете: рубль → рубля́, час → часа́, год → го́да. По́сле предлого́в из, без, для, о́коло, по́сле так же.","Bilasiz: рубль → рубля́, час → часа́, год → го́да. Из, без, для, о́коло, по́сле predloglaridan keyin ham shunday.","You already know: рубль → рубля́, час → часа́, год → го́да. After the prepositions из, без, для, о́коло, по́сле it is the same.")}
<div class="note"><b>${BT("Пра́вило","Qoida","The rule")}.</b> ${NT(FRM_RU,FRM_UZ,FRM_EN)}</div>
${TBL([["Кто и́ли что?","Kim yoki nima?","Who or what?"],["По́сле предло́га","Predlogdan keyin","After the preposition"],["Оконча́ние","Qoʻshimcha","Ending"]],[["стол · брат · друг · са́хар · уро́к",["-а / -я","-а / -я"],"стола́ · бра́та · дру́га · са́хара · уро́ка"],["кни́га · неде́ля · шко́ла · сестра́",["-ы / -и","-ы / -и"],"кни́ги · неде́ли · шко́лы · сестры́"],["окно́ · молоко́",["-а / -я","-а / -я"],"окна́ · молока́"]])}
${NOTE(BT("Не меня́ются","Oʻzgarmaydi","Do not change"),NT("Слова́ кафе́, метро́, кино́, ко́фе не меня́ются: о́коло метро́, о́коло кафе́, по́сле кино́.","кафе́, метро́, кино́, ко́фе soʻzlari oʻzgarmaydi: о́коло метро́, о́коло кафе́, по́сле кино́.","The words кафе́, метро́, кино́, ко́фе do not change: о́коло метро́, о́коло кафе́, по́сле кино́."))}
${HD("h3","","2. Пять предлого́в","2. Beshta predlog","2. Five prepositions")}
${P("Ка́ждый предло́г — своя́ гото́вая мо́дель. Бери́те мо́дель и ста́вьте своё сло́во.","Har bir predlog — oʻz tayyor modeli. Modelni oling va oʻz soʻzingizni qoʻying.","Each preposition has its own ready model. Take the model and put in your own word.")}
${TBL([["Предло́г","Predlog","Preposition"],["Что зна́чит","Maʼnosi","Meaning"],["Мо́дель","Model","Model"]],[["из",["-dan; qayerdan? (отку́да?)","from; where from? (отку́да?)"],"Я из Самарка́нда. Кейт из Ло́ндона."],["без",["-siz; nima yoʻq","without; what is missing"],"Чай без са́хара. Ко́фе без молока́."],["для",["uchun; kim uchun?","for; for whom?"],"Пода́рок для дру́га. Кни́га для сестры́."],["о́коло",["yonida; qayerda? (где?)","near; where? (где?)"],"Шко́ла о́коло до́ма. Кре́сло о́коло окна́."],["по́сле",["keyin; qachon? (когда́?)","after; when? (когда́?)"],"По́сле уро́ка я до́ма. По́сле ле́кции я в библиоте́ке."]])}
${HD("h3","","3. Отку́да? Куда́? Где?","3. Qayerdan? Qayerga? Qayerda?","3. Отку́да? Куда́? Где?")}
${P("«Отку́да?» — из + сло́во: из шко́лы. «Куда́?» — в + сло́во: в шко́лу. «Где?» — в + сло́во: в шко́ле. Э́то три ра́зные фо́рмы: не пута́йте их.","«Отку́да?» — из + soʻz: из шко́лы. «Куда́?» — в + soʻz: в шко́лу. «Где?» — в + soʻz: в шко́ле. Bu uchta turli shakl: ularni adashtirmang.","«Отку́да?» — из + a word: из шко́лы. «Куда́?» — в + a word: в шко́лу. «Где?» — в + a word: в шко́ле. These are three different forms: do not mix them up.")}
${TBL([["Вопро́с","Savol","Question"],["Мо́дель","Model","Model"]],[["Отку́да?","Ноди́ра идёт из библиоте́ки."],["Куда́?","Ноди́ра идёт в библиоте́ку."],["Где?","Ноди́ра в библиоте́ке."]])}
${compare}
${HD("h3","","Пи́шем пра́вильно","Toʻgʻri yozamiz","Writing correctly")}
<ul>
<li>${NT("Предло́г пи́шем отде́льно: из шко́лы, без са́хара, для дру́га, о́коло до́ма, по́сле уро́ка.","Predlog alohida yoziladi: из шко́лы, без са́хара, для дру́га, о́коло до́ма, по́сле уро́ка.","The preposition is written separately: из шко́лы, без са́хара, для дру́га, о́коло до́ма, по́сле уро́ка.")}</li>
<li>${NT("Назва́ния городо́в и имена́ — с большо́й бу́квы: из Самарка́нда, из Ло́ндона, для Ноди́ры.","Shahar nomlari va ismlar bosh harf bilan: из Самарка́нда, из Ло́ндона, для Ноди́ры.","City names and names of people start with a capital letter: из Самарка́нда, из Ло́ндона, для Ноди́ры.")}</li>
</ul>
${HD("h2","part","Часть 3. Образцы́","3-qism. Namunalar","Part 3. Models")}
${MODELS.map(m=>`<div class="card"><p class="ru">${fmt(m.ru)}</p>${trF(m.uz,m.en)}</div>`).join("")}
${HD("h2","part","Часть 4. Прове́рьте себя́","4-qism. Oʻzingizni tekshiring","Part 4. Check yourself")}
<ul>
<li>${NT("Я говорю́, отку́да я: «Я из Самарка́нда».","Men qayerdanligimni aytaman: «Я из Самарка́нда».","I say where I am from: «Я из Самарка́нда».")}</li>
<li>${NT("Я меня́ю сло́во по́сле предло́га: са́хар → са́хара, шко́ла → шко́лы, окно́ → окна́.","Men predlogdan keyingi soʻzni oʻzgartiraman: са́хар → са́хара, шко́ла → шко́лы, окно́ → окна́.","I change the word after the preposition: са́хар → са́хара, шко́ла → шко́лы, окно́ → окна́.")}</li>
<li>${NT("Я говорю́: чай без са́хара, пода́рок для дру́га, шко́ла о́коло до́ма, по́сле уро́ка.","Men aytaman: чай без са́хара, пода́рок для дру́га, шко́ла о́коло до́ма, по́сле уро́ка.","I say: чай без са́хара, пода́рок для дру́га, шко́ла о́коло до́ма, по́сле уро́ка.")}</li>
</ul>
${HD("h3","","Что де́лать да́льше","Keyin nima qilish kerak","What to do next")}
<ol>
<li>${NT(`Повтори́те слова́: «${tabN("voc")}» → «Учи́ть» (10 мину́т в день).`,`Soʻzlarni takrorlang: «${tabN("voc")}» → «Oʻrganish» (kuniga 10 daqiqa).`,`Review the words: «${tabN("voc")}» → «Learn» (10 minutes a day).`)}</li>
<li>${NT("«Тренажёр» → «Микс»: 20 зада́ний; пото́м режи́мы по те́мам.","«Trenajyor» → «Aralash»: 20 ta topshiriq; keyin mavzu rejimlari.","«Trainer» → «Mix»: 20 tasks; then the modes by topic.")}</li>
<li>${NT(`«Упражне́ния»: обяза́тельные — ${nR} (о́коло ${mR} мину́т): ${reqNums}. Ключи́ — под ка́ждым.`,`«Mashqlar»: majburiy — ${nR} ta (≈ ${mR} daqiqa): ${reqNums}. Kalitlar — har birining ostida.`,`«Exercises»: required — ${nR} (about ${mR} minutes): ${reqNums}. The keys are under each one.`)}</li>
<li>${NT("«Тест»: тест уро́ка и «Форма́т ТРКИ» — без подска́зок.","«Test»: dars testi va «TRKI formati» — maslahatsiz.","«Test»: the lesson test and the «TRKI format», without hints.")}</li></ol>
<div class="note"><b>${BT("Ру́сская клавиату́ра","Rus klaviaturasi","Russian keyboard")}.</b> ${NT("В тренажёре и те́сте ну́жные бу́квы есть на экра́не. Для упражне́ний в тетра́дь клавиату́ра не нужна́. Е́сли хоти́те печа́тать, доба́вьте ру́сскую клавиату́ру: Настро́йки → Язы́к и ввод → Доба́вить клавиату́ру → «Ру́сский».","Trenajyor va testda kerakli harflar ekranda bor. Daftarga mashqlar uchun klaviatura kerak emas. Yozmoqchi boʻlsangiz, rus klaviaturasini qoʻshing: Sozlamalar → Til va kiritish → Klaviatura qoʻshish → «Ру́сский».","In the trainer and the test the letters you need are on the screen. For the notebook exercises you do not need a keyboard. If you want to type, add the Russian keyboard: Settings → Language and input → Add keyboard → «Ру́сский».")}</div>
<p><button class="btn" data-go="voc">${BT("К словарю́","Lugʻatga","To the words")}</button></p>`;
};
