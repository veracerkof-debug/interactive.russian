/* Теория урока B1-4.6 «Нести, везти, вести с приставками» (модуль B1-4 «Приставочные глаголы движения»): функция (E) => HTML; вызывается при каждой отрисовке вкладки «Теория». Ступень Л2: теория — на родном языке (uz / en) с русскими примерами. */
LESSON.theory=function(E){
const {S,L,esc,fmt,nat,tl,trF,pl,WORDS,ALL,TESTN,tabN}=E;
const DLG=L.dlg,SIT=L.sit,TEXT=L.text,DLGT=L.dlgT,SITT=L.sitT,MODELS=L.models;
const ru=S.lang==="ru";
const NT=(a,b,c)=>ru?fmt(a):fmt(nat(b,c));   // дли'нный текст — то'лько родно'й язы'к (ру'сская строка' — лишь в заголо'вках и кома'ндах)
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
const goalRu=`Выбира'ть глаго'л: ко'рень (нёс, вёз, вёл) — по слова'м «в рука'х», «на маши'не», «за ру'ку»; приста'вку (при-, от-, у-, за-) — по тому', куда' и отку'да. Знать гото'вые па'ры: приноси'ть — принести', привози'ть — привезти', приводи'ть — привести', отводи'ть — отвести'.`;
const goalUz=`Feʼlni tanlash: tubni (нёс, вёз, вёл) usul va obyektga qarab, old qoʻshimchani (при-, от-, у-, за-) yoʻnalishga qarab. Tayyor juftlarni bilish: приноси'ть — принести', привози'ть — привезти', приводи'ть — привести', отводи'ть — отвести'.`;
const goalEn=`To choose the verb: the root (нёс, вёз, вёл) by the way and the object, the prefix (при-, от-, у-, за-) by the direction. To know the ready pairs: приноси'ть — принести', привози'ть — привезти', приводи'ть — привести', отводи'ть — отвести'.`;
const compUz=[`Oʻzbek tilida uchta feʼl bor: «olib kelmoq» (при-), «olib bormoq» (от-), «olib ketmoq» (у-). Rus tilida yana tub tanlanadi: qoʻlda — нести', transportda — везти', boshlab — вести'. Shuning uchun «olib kelmoq» = принести' yoki привезти' yoki привести'.`,`«Yoʻl-yoʻlakay olib kirmoq» — занести'. Oʻzbekcha «olib kelmoq» soʻziga qarab rus feʼlini tanlamang: avval usulga qarang.`];
const compEn=[`English has «bring», «take» and «take away». Russian also chooses the root: in the hands — нести', by vehicle — везти', leading — вести'. «Bring» = принести' / привезти' / привести'; «take» (there) = отнести' / отвезти' / отвести'; «take away» = унести' / увезти' / увести'.`,`«Drop off on the way» — занести'. Do not choose the Russian verb by the English word: look at the way first.`];
const compare=ru?"":NOTE(BT("Е'сли сравни'ть с ва'шим языко'м","Ona tilingiz bilan solishtirsak","Compared with your language"),`<ul style="margin:6px 0 0 18px;padding:0">${(S.lang==="uz"?compUz:compEn).map(t=>`<li>${fmt(t)}</li>`).join("")}</ul>`);
const FORMULA_RU="Приста́вка меня́ет путь: прихо́дишь — ухо́дишь, вхо́дишь — выхо́дишь. Пришёл, ушёл, вошёл, вы́шел.";
const FORMULA_TR_UZ="Приста́вка меня́ет путь = old qoʻshimcha yoʻnalishni oʻzgartiradi: прихо́дишь — ухо́дишь = kelasan — ketasan, вхо́дишь — выхо́дишь = kirasan — chiqasan. Пришёл, ушёл, вошёл, вы́шел = keldi, ketdi, kirdi, chiqdi.";
const FORMULA_TR_EN="Приста́вка меня́ет путь = a prefix changes the path: прихо́дишь — ухо́дишь = you come — you leave, вхо́дишь — выхо́дишь = you enter — you exit. Пришёл, ушёл, вошёл, вы́шел = came, left, went in, went out.";
const H3=[["Ко'рень","Tub","Root"],["Как? Что?","Qanday? Nima?","How? What?"],["Приме'р","Misol","Example"]];
const H4=[["Приста'вка","Old qoʻshimcha","Prefix"],["Направле'ние","Yoʻnalish","Direction"],["Приме'р","Misol","Example"]];
const H5=[["Вид — вид","Tur — tur","Aspect — aspect"],["Он, она', они'","U, ular","He, she, they"],["Я (бу'ду)","Men (kelasi zamon)","I (will)"]];
const H6=[["Вопро'с","Savol","Question"],["Слова'","Soʻzlar","Words"],["Приме'р","Misol","Example"]];
return `<h1>${esc(nat(L.title.uz,L.title.en,L.title.ru))}</h1>
<div class="goal"><b>${BT("Цель уро'ка","Darsning maqsadi","Aim of the lesson")}.</b> ${NT(goalRu,goalUz,goalEn)} ${NT(`Слова' уро'ка: вкла'дка «${tabN("voc")}».`,`Dars soʻzlari: «${tabN("voc")}» boʻlimi.`,`The words of the lesson: the «${tabN("voc")}» tab.`)}</div>
${HD("h2","part","Часть 1. Чита'ем","1-qism. Oʻqiymiz","Part 1. Reading")}${HD("h3","","Диало'ги","Dialoglar","Dialogues")}${dlg}
${HD("h3","","Слова' уро'ка","Dars soʻzlari","Words of the lesson")}
${grid}
${HD("h3","","Как чита'ть","Qanday oʻqiladi","How to read")}
<ul>
<li>${NT("Ударе'ние: приноси'ть — принести', привози'ть — привезти', приводи'ть — привести'. Проше'дшее: принёс — принесла' — принесли'; привёз — привезла' — привезли'; привёл — привела' — привели'.","Urgʻu: приноси'ть — принести', привози'ть — привезти', приводи'ть — привести'. Oʻtgan zamon: принёс — принесла' — принесли'; привёз — привезла' — привезли'; привёл — привела' — привели'.","Stress: приноси'ть — принести', привози'ть — привезти', приводи'ть — привести'. Past: принёс — принесла' — принесли'; привёз — привезла' — привезли'; привёл — привела' — привели'.")}</li>
</ul>
${HD("h3","","Текст","Matn","Text")}${textB}
${HD("h2","part","Часть 2. Пра'вила","2-qism. Qoidalar","Part 2. The rules")}
${HD("h3","","1. Фо'рмула мо'дуля","1. Modul formulasi","1. The formula of the module")}
<div class="note"><b>${BT("Пра'вило","Qoida","The rule")}.</b> ${fmt(FORMULA_RU)}${ru?"":trF(FORMULA_TR_UZ,FORMULA_TR_EN)}</div>
${HD("h3","","2. Ко'рень: что несёт, везёт, ведёт","2. Tub: nimani koʻtaradi, olib boradi, yetaklaydi","2. The root: what is carried, driven, led")}
${P("Ко'рень пока'зывает спо'соб. Ве'щи в рука'х — нести'. Ве'щи и лю'ди на маши'не, на такси' — везти'. Челове'к ря'дом, за ру'ку, пешко'м — вести'.","Tub usulni koʻrsatadi. Qoʻldagi narsalar — нести'. Mashinada, taksida narsalar va odamlar — везти'. Odam yonida, piyoda boshlab (bolani qoʻlidan ushlab) — вести'.","The root shows the way. Things in the hands — нести'. Things and people by car or by taxi — везти'. A person beside you, by the hand, on foot — вести'.")}
${TBL(H3,[["нести' — нёс",["в рука'х: ве'щи","qoʻlda: narsalar","in the hands: things"],"Ахма'д принёс цветы'."],["везти' — вёз",["на маши'не, на такси'","mashinada, taksida","by car, by taxi"],"Курье'р привёз зака'з."],["вести' — вёл",["пешко'м: лю'ди (ребёнка — за ру'ку)","piyoda boshlab: odamlar (bolani qoʻlidan)","on foot: people (a child — by the hand)"],"Ноди'ра привела' Алише'ра."]])}
${HD("h3","","3. Приста'вка: направле'ние","3. Old qoʻshimcha: yoʻnalish","3. The prefix: the direction")}
${TBL(H4,[["при-",["к нам, ко мне, сюда'","bizga, menga, bu yerga","to us, to me, here"],"принёс нам цветы'"],["от-",["от нас; в ме'сто: в шко'лу, на по'чту, к врачу'","bizdan; joyga: maktabga, pochtaga, shifokorga","from us; to a place: to school, to the post office, to a doctor"],"отвёз в шко'лу"],["у-",["прочь, насовсе'м; с ме'ста: со стола', со двора'","uzoqqa, butunlay; joydan: stoldan, hovlidan","away for good; from a place: from the table, from the yard"],"унесли' торт со стола'"],["за-",["по доро'ге (в э'том уро'ке — то'лько нести')","yoʻl-yoʻlakay (bu darsda faqat нести')","on the way (in this lesson only нести')"],"занёс письмо' по доро'ге"]])}
${NOTE(BT("При- — к нам","При- — bizga","При- — to us"),NT("Мы до'ма. Говоря'щий там, куда' несу'т и везу'т: принёс нам, привёз мне. От- — от нас, в ме'сто: отвёз в шко'лу. У- — прочь, насовсе'м: унёс, увёз (то'лько в те'ксте). Приста'вка меня'ет путь.","Biz uydamiz. Gapiruvchi olib kelingan joyda: принёс нам, привёз мне. От- — bizdan, joyga: отвёз в шко'лу. У- — uzoqqa, butunlay: унёс, увёз (faqat matnda). Old qoʻshimcha yoʻnalishni oʻzgartiradi.","We are at home. The speaker is where things and people are brought: принёс нам, привёз мне. От- — away from us, to a place: отвёз в шко'лу. У- — away for good: унёс, увёз (in the text only). The prefix changes the path."))}
${HD("h3","","4. Гото'вые па'ры","4. Tayyor juftlar","4. Ready pairs")}
${P("Па'ры у'чим гото'выми: пра'вила нет. Вид — как в моду'ле про вид: ра'ньше ка'ждый день — приноси'л; наконе'ц — принёс.","Juftlarni tayyor holda oʻrganamiz: qoida yoʻq. Tur — oldingi modulga oʻxshash: ilgari har kuni — приноси'л; nihoyat — принёс.","We learn the pairs ready-made: there is no rule. The aspect is as before: ра'ньше ка'ждый день — приноси'л; наконе'ц — принёс.")}
${TBL(H5,[["приноси'ть — принести'","принёс, принесла', принесли'","принесу'"],["относи'ть — отнести'","отнёс, отнесла', отнесли'","отнесу'"],["уноси'ть — унести'","унёс, унесла', унесли'","унесу'"],["заноси'ть — занести'","занёс, занесла', занесли'","занесу'"],["привози'ть — привезти'","привёз, привезла', привезли'","привезу'"],["отвози'ть — отвезти'","отвёз, отвезла', отвезли'","отвезу'"],["увози'ть — увезти'","увёз, увезла', увезли'","увезу'"],["приводи'ть — привести'","привёл, привела', привели'","приведу'"],["отводи'ть — отвести'","отвёл, отвела', отвели'","отведу'"],["уводи'ть — увести'","увёл, увела', увели'","уведу'"]],2)}
${P("Про'сьба: Принеси'! Приведи'! Обеща'ние: я принесу', я приведу'.","Soʻrov: Принеси'! Приведи'! Vaʼda: я принесу', я приведу'.","A request: Принеси'! Приведи'! A promise: я принесу', я приведу'.")}
${HD("h3","","5. Что? Куда'? Отку'да?","5. Nima? Qayerga? Qayerdan?","5. What? Where to? From where?")}
${TBL(H6,[["что? кого'?",["вин. паде'ж: цветы', дру'га","tushum kelishigi: gullar, doʻst","the accusative: flowers, a friend"],"принёс цветы', привёл дру'га"],["куда'?",["в, на + вин.; к + дат.","в, на + tushum; к + joʻnalish","в, на + acc.; к + dat."],"в шко'лу, на по'чту, к врачу'"],["отку'да?",["из, с, от + род.","из, с, от + qaratqich","из, с, от + gen."],"из магази'на, с вокза'ла, от ба'бушки"]])}
${compare}
${HD("h3","","6. Оши'бки, кото'рых на'до избега'ть","6. Qochish kerak boʻlgan xatolar","6. Mistakes to avoid")}
${P("✗ «Ахма'д принёс дру'га» (ну'жно: привёл дру'га); ✗ «Курье'р принёс зака'з на маши'не» (ну'жно: привёз); ✗ «Па'па привёл Алише'ра в шко'лу на маши'не» (ну'жно: отвёз); ✗ «Го'сти унесли' торт к нам» (ну'жно: принесли'); ✗ «Кейт отнесла' нам кни'ги» (ну'жно: принесла').","✗ «Ахма'д принёс дру'га» (kerak: привёл дру'га); ✗ «Курье'р принёс зака'з на маши'не» (kerak: привёз); ✗ «Па'па привёл Алише'ра в шко'лу на маши'не» (kerak: отвёз); ✗ «Го'сти унесли' торт к нам» (kerak: принесли'); ✗ «Кейт отнесла' нам кни'ги» (kerak: принесла').","✗ «Ахма'д принёс дру'га» (you need: привёл дру'га); ✗ «Курье'р принёс зака'з на маши'не» (you need: привёз); ✗ «Па'па привёл Алише'ра в шко'лу на маши'не» (you need: отвёз); ✗ «Го'сти унесли' торт к нам» (you need: принесли'); ✗ «Кейт отнесла' нам кни'ги» (you need: принесла').")}
${HD("h2","part","Часть 3. Образцы'","3-qism. Namunalar","Part 3. Models")}
${MODELS.map(m=>`<div class="card"><p class="ru">${fmt(m.ru)}</p>${trF(m.uz,m.en)}</div>`).join("")}
${HD("h2","part","Часть 4. Прове'рьте себя'","4-qism. Oʻzingizni tekshiring","Part 4. Check yourself")}
<ul>
<li>${NT("Я смотрю' на спо'соб: в рука'х — нёс, на маши'не — вёз, за ру'ку — вёл.","Men usulga qarayman: в рука'х — нёс, на маши'не — вёз, за ру'ку — вёл.","I look at the way: в рука'х — нёс, на маши'не — вёз, за ру'ку — вёл.")}</li>
<li>${NT("Я смотрю' на направле'ние: к нам — при-, от нас — от-. У- — прочь, насовсе'м.","Men yoʻnalishga qarayman: к нам — при-, от нас — от-. У- — прочь, насовсе'м.","I look at the direction: к нам — при-, от нас — от-. У- — прочь, насовсе'м.")}</li>
<li>${NT("Я по'мню па'ры: приноси'ть — принести', привози'ть — привезти', приводи'ть — привести', отводи'ть — отвести'.","Men juftlarni eslayman: приноси'ть — принести', привози'ть — привезти', приводи'ть — привести', отводи'ть — отвести'.","I remember the pairs: приноси'ть — принести', привози'ть — привезти', приводи'ть — привести', отводи'ть — отвести'.")}</li>
</ul>
${HD("h3","","Что де'лать да'льше","Keyin nima qilish kerak","What to do next")}
<ol>
<li>${NT("«Тренажёр» → «Микс»: 20 зада'ний; пото'м режи'мы по те'мам.","«Trenajyor» → «Aralash»: 20 ta topshiriq; keyin mavzu rejimlari.","«Trainer» → «Mix»: 20 tasks; then the modes by topic.")}</li>
<li>${NT(`«Упражне'ния»: обяза'тельные — ${nR} (о'коло ${mR} мину'т): ${reqNums}. Ключи' — под ка'ждым.`,`«Mashqlar»: majburiy — ${nR} ta (≈ ${mR} daqiqa): ${reqNums}. Kalitlar — har birining ostida.`,`«Exercises»: required — ${nR} (about ${mR} minutes): ${reqNums}. The keys are under each one.`)}</li>
<li>${NT("«Тест»: тест уро'ка и «Форма'т ТРКИ».","«Test»: dars testi va «TRKI formati».","«Test»: the lesson test and the «TRKI format».")}</li></ol>
<div class="note"><b>${BT("Ру'сская клавиату'ра","Rus klaviaturasi","Russian keyboard")}.</b> ${NT("В тренажёре и те'сте ну'жные бу'квы есть на экра'не. Хоти'те печа'тать? Доба'вьте ру'сскую клавиату'ру в настро'йках телефо'на.","Trenajyor va testda kerakli harflar ekranda bor. Yozmoqchimisiz? Telefon sozlamalarida rus klaviaturasini qoʻshing.","In the trainer and the test the needed letters are on the screen. Want to type? Add the Russian keyboard in your phone settings.")}</div>
<p><button class="btn" data-go="voc">${BT("К словарю'","Lugʻatga","To the words")}</button></p>`;
};
