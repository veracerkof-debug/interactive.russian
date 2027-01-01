/* Теория урока B1-2.3 «Причина и цель: из-за', благодаря, для, ради, по» (модуль B1-2 «Предлоги и значения падежей»): функция (E) => HTML; вызывается при каждой отрисовке вкладки «Теория». Ступень Л2: теория — на родном языке (uz / en) с русскими примерами. */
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
const goalRu=`Понимать, почему и для чего что-то происходит: из-за' (плохая причина), благодаря (хорошая причина), для и ради (цель), по болезни, по просьбе, по приглашению — готовые сочетания.`;
const goalUz=`Nima uchun va nima maqsadda biror narsa boʻlayotganini tushunish: из-за' (yomon sabab), благодаря (yaxshi sabab), для va ради (maqsad), по болезни, по просьбе, по приглашению — tayyor birikmalar.`;
const goalEn=`To understand why and what for something happens: из-за' (a bad cause), благодаря (a good cause), для and ради (an aim), по болезни, по просьбе, по приглашению — ready phrases.`;
const compUz=[`Oʻzbek tilida «tufayli» ham yaxshi, ham yomon sabab uchun aytiladi: «yomgʻir tufayli», «doʻstim tufayli». Ruscha esa tanlash kerak: «из-за'» = sababli (yomon sabab: авария, болезнь), «благодаря» = tufayli, yordami bilan (yaxshi sabab: помощь, друг).`,`«Uchun» — ham «для», ham «ради»: «для мамы» = onam uchun; «ради детей» = bolalari yoʻlida, xotiri uchun (muhim maqsad). «Uchun» + feʼl = «чтобы» (ishlash uchun = чтобы работать). «Для» + feʼl boʻlmaydi: «для работать» — xato; kerak: «чтобы работать» yoki «для работы».`],compEn=[`In English «because of» is one phrase; in Russian choose: «из-за'» — a bad cause (авария, болезнь), «благодаря» — a good cause (помощь, друг). «For» is «для» (a purpose: для мамы, для работы) or «ради» (an important aim: ради детей).`,`«Для» goes with a noun only: «для работы». With a verb use «чтобы»: «чтобы работать». Not «для работать».`];
const compare=ru?"":NOTE(BT("Если сравнить с вашим языком","Ona tilingiz bilan solishtirsak","Compared with your language"),`<ul style="margin:6px 0 0 18px;padding:0">${(S.lang==="uz"?compUz:compEn).map(t=>`<li>${fmt(t)}</li>`).join("")}</ul>`);
const FORMULA_RU="Где́? Куда́? Отку́да? — в, на, из, с, у, к, от. Когда́? — че́рез, за, до, по́сле. Почему́? — из-за́, благодаря́, для.";
const FORMULA_TR_UZ="Где́? Куда́? Отку́да? = qayerda? qayerga? qayerdan? — в, на, из, с, у, к, от. Когда́? = qachon? — че́рез, за, до, по́сле. Почему́? = nega? — из-за́, благодаря́, для.";
const FORMULA_TR_EN="Где́? Куда́? Отку́да? = where? where to? from where? — в, на, из, с, у, к, от. Когда́? = when? — че́рез, за, до, по́сле. Почему́? = why? — из-за́, благодаря́, для.";
return `<h1>${esc(nat(L.title.uz,L.title.en,L.title.ru))}</h1>
<div class="goal"><b>${BT("Цель урока","Darsning maqsadi","Aim of the lesson")}.</b> ${NT(goalRu,goalUz,goalEn)} ${NT(`Слова урока: вкладка «${tabN("voc")}».`,`Dars soʻzlari: «${tabN("voc")}» boʻlimi.`,`The words of the lesson: the «${tabN("voc")}» tab.`)}</div>
${HD("h2","part","Часть 1. Читаем","1-qism. Oʻqiymiz","Part 1. Reading")}${HD("h3","","Диалоги","Dialoglar","Dialogues")}${dlg}
${HD("h3","","Слова урока","Dars soʻzlari","Words of the lesson")}
${grid}
${HD("h3","","Текст","Matn","Text")}${textB}
${HD("h2","part","Часть 2. Правила","2-qism. Qoidalar","Part 2. The rules")}
${HD("h3","","1. Формула модуля","1. Modul formulasi","1. The formula of the module")}
<div class="note"><b>${BT("Правило","Qoida","The rule")}.</b> ${fmt(FORMULA_RU)}${ru?"":trF(FORMULA_TR_UZ,FORMULA_TR_EN)}</div>
${HD("h3","","2. Почему? Из-за' и благодаря","2. Nega? Из-за' va благодаря","2. Why? Из-за' and благодаря")}
${TBL([["Предлог","Predlog","Preposition"],["Падеж","Kelishik","Case"],["Смысл","Maʼno","Meaning"],["Пример","Misol","Example"]],[["из-за'",["родительный","qaratqich kelishigi","genitive"],["плохая причина","yomon sabab","a bad cause"],"из-за' дождя, из-за' аварии"],["благодаря",["дательный","joʻnalish kelishigi","dative"],["хорошая причина","yaxshi sabab","a good cause"],"благодаря помощи, благодаря другу"],["по",["дательный","joʻnalish kelishigi","dative"],["причина: готовые сочетания","sabab: tayyor birikmalar","a cause: ready phrases"],"по болезни, по просьбе, по приглашению"]])}
${P("Вопрос — почему? Из-за' — то, что плохо: из-за' дождя мы дома. Благодаря — то, что хорошо: благодаря другу я знаю город.","Savol — почему? Из-за' — yomon narsa: из-за' дождя мы дома. Благодаря — yaxshi narsa: благодаря другу я знаю город.","The question is почему? Из-за' — something bad: из-за' дождя мы дома. Благодаря — something good: благодаря другу я знаю город.")}
${HD("h3","","3. Для чего? Для кого? Ради кого?","3. Nima uchun? Kim uchun? Kim yoʻlida?","3. What for? For whom? For the sake of whom?")}
${TBL([["Предлог","Predlog","Preposition"],["Падеж","Kelishik","Case"],["Смысл","Maʼno","Meaning"],["Пример","Misol","Example"]],[["для",["родительный","qaratqich kelishigi","genitive"],["цель, адресат","maqsad, kim uchun","an aim, a receiver"],"для работы, для мамы"],["ради",["родительный","qaratqich kelishigi","genitive"],["важная цель","muhim maqsad","an important aim"],"ради детей, ради семьи"]])}
${P("Для — цель: подарок для мамы, компьютер для работы. Ради — важная цель, главное в жизни: ради детей, ради семьи, ради здоровья. В заданиях: (цель) + ради — семья, дети, здоровье; (цель) + для — работа, поездка.","Для — maqsad: подарок для мамы, компьютер для работы. Ради — muhim maqsad, hayotdagi asosiy narsa: ради детей, ради семьи, ради здоровья. Topshiriqlarda: (цель) + ради — oila, bolalar, sogʻliq; (цель) + для — ish, safar.","Для — an aim: подарок для мамы, компьютер для работы. Ради — an important aim, the main thing in life: ради детей, ради семьи, ради здоровья. In the tasks: (цель) + ради — family, children, health; (цель) + для — work, a trip.")}
${HD("h3","","4. По болезни, по просьбе, по приглашению","4. По болезни, по просьбе, по приглашению","4. По болезни, по просьбе, по приглашению")}
${P("Только три готовых сочетания: по болезни (я дома по болезни), по просьбе (по просьбе директора), по приглашению (по приглашению друга). Других не берём.","Faqat uchta tayyor birikma: по болезни (я дома по болезни), по просьбе (по просьбе директора), по приглашению (по приглашению друга). Boshqalarini olmaymiz.","Only three ready phrases: по болезни (я дома по болезни), по просьбе (по просьбе директора), по приглашению (по приглашению друга). No others.")}
${HD("h3","","5. Формы после предлогов","5. Predloglardan keyingi shakllar","5. Forms after the prepositions")}
${TBL([["Кто? Что?","Kim? Nima?","Who? What?"],["из-за', для, ради","из-за', для, ради","из-за', для, ради"],["благодаря, по","благодаря, по","благодаря, по"]],[["дождь","дождя","—"],["авария","аварии","—"],["ремонт","ремонта","—"],["болезнь","болезни","болезни"],["друг","друга","другу"],["мама","мамы","маме"],["помощь","помощи","помощи"],["работа","работы","работе"],["семья","семьи","семье"],["дети","детей","детям"]])}
${HD("h3","","6. Для или чтобы? Из-за' или потому что?","6. Для yoki чтобы? Из-за' yoki потому что?","6. Для or чтобы? Из-за' or потому что?")}
${TBL([["С существительным","Ot bilan","With a noun"],["С глаголом или предложением","Feʼl yoki gap bilan","With a verb or a clause"]],[["для работы","чтобы работать"],["для поездки","чтобы ехать"],["из-за' дождя","потому что идёт дождь"],["из-за' аварии","потому что на дороге авария"]])}
${compare}
${HD("h3","","7. Ошибки, которых надо избегать","7. Qochish kerak boʻlgan xatolar","7. Mistakes to avoid")}
${P("✗ «из-за' авария» (нужно: из-за' аварии); ✗ «благодаря помощь» (нужно: благодаря помощи); ✗ «для работать» (нужно: чтобы работать или для работы); ✗ «ради дети» (нужно: ради детей); ✗ «по болезнь» (нужно: по болезни). После предлога слово — не в именительном падеже.","✗ «из-за' авария» (kerak: из-за' аварии); ✗ «благодаря помощь» (kerak: благодаря помощи); ✗ «для работать» (kerak: чтобы работать yoki для работы); ✗ «ради дети» (kerak: ради детей); ✗ «по болезнь» (kerak: по болезни). Predlogdan keyin soʻz bosh kelishikda turmaydi.","✗ «из-за' авария» (you need: из-за' аварии); ✗ «благодаря помощь» (you need: благодаря помощи); ✗ «для работать» (you need: чтобы работать or для работы); ✗ «ради дети» (you need: ради детей); ✗ «по болезнь» (you need: по болезни). After a preposition the word is not in the nominative.")}
${HD("h2","part","Часть 3. Проверьте себя","3-qism. Oʻzingizni tekshiring","Part 3. Check yourself")}
<ul>
<li>${NT("Я говорю: из-за' дождя (плохо), благодаря помощи (хорошо).","Men aytaman: из-за' дождя (yomon), благодаря помощи (yaxshi).","I say: из-за' дождя (bad), благодаря помощи (good).")}</li>
<li>${NT("Я выбираю: для мамы, для работы; ради детей, ради семьи.","Men tanlayman: для мамы, для работы; ради детей, ради семьи.","I choose: для мамы, для работы; ради детей, ради семьи.")}</li>
<li>${NT("Я знаю три сочетания: по болезни, по просьбе, по приглашению.","Men uchta birikmani bilaman: по болезни, по просьбе, по приглашению.","I know three phrases: по болезни, по просьбе, по приглашению.")}</li>
</ul>
${HD("h3","","Что делать дальше","Keyin nima qilish kerak","What to do next")}
<ol>
<li>${NT("«Тренажёр» → «Микс»: 20 заданий; потом режимы по темам.","«Trenajyor» → «Aralash»: 20 ta topshiriq; keyin mavzu rejimlari.","«Trainer» → «Mix»: 20 tasks; then the modes by topic.")}</li>
<li>${NT(`«Упражнения»: обязательные — ${nR} (около ${mR} минут): ${reqNums}. Ключи — под каждым.`,`«Mashqlar»: majburiy — ${nR} ta (≈ ${mR} daqiqa): ${reqNums}. Kalitlar — har birining ostida.`,`«Exercises»: required — ${nR} (about ${mR} minutes): ${reqNums}. The keys are under each one.`)}</li>
<li>${NT("«Тест»: тест урока и «Формат ТРКИ».","«Test»: dars testi va «TRKI formati».","«Test»: the lesson test and the «TRKI format».")}</li></ol>
<div class="note"><b>${BT("Русская клавиатура","Rus klaviaturasi","Russian keyboard")}.</b> ${NT("В тренажёре и тесте нужные буквы есть на экране. Хотите печатать? Добавьте русскую клавиатуру в настройках телефона.","Trenajyor va testda kerakli harflar ekranda bor. Yozmoqchimisiz? Telefon sozlamalarida rus klaviaturasini qoʻshing.","In the trainer and the test the needed letters are on the screen. Want to type? Add the Russian keyboard in your phone settings.")}</div>
<p><button class="btn" data-go="voc">${BT("К словарю","Lugʻatga","To the words")}</button></p>`;
};
