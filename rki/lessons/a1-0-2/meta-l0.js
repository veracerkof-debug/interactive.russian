LESSON.vocab=LESSON.vocab||{};
// Метаязык урока A1-0.2 (ступень Л0, решение 63): весь метаязык — на родном языке (uz/en); русский на экране — только изучаемый материал.
// Русские поля (task, ku-источники, TH.*.ru и т. д.) остаются в данных как первоисточник; на экране при LL=0 их нет.
LESSON.LL=0;
// названия групп упражнений (ключ — русское g из данных)
LESSON.gn={
 "Буквы":["Harflar","Letters"],
 "Письмо":["Yozuv","Writing"],
 "Слоги":["Boʻgʻinlar","Syllables"],
 "Слова и перевод":["Soʻzlar va tarjima","Words and translation"],
 "Похожие слова":["Oʻxshash soʻzlar","Similar words"],
 "Пропущенная буква":["Tushib qolgan harf","The missing letter"],
 "Вывески и меню":["Peshlavhalar va menyu","Signs and menus"],
 "Заглавные и строчные":["Bosh va kichik harflar","Capital and small letters"],
 "Правильное написание":["Toʻgʻri yozilishi","Correct spelling"],
 "Читаем предложения":["Gaplarni oʻqiymiz","Reading sentences"],
 "Устно и в паре":["Ogʻzaki va juftlikda","Spoken and in pairs"],
 "Свои вывески и фразы":["Oʻz peshlavhalarim va iboralarim","My own signs and phrases"],
 "Записать русскими буквами":["Rus harflari bilan yozing","Write in Russian letters"]
};
LESSON.sample=["Namuna javob:","Sample answer:"];
// замены ключей и пояснений, где русский метаязык смешан с материалом (ключ — n упражнения; поле: {uz,en})
LESSON.ovr={
 1:{key:{uz:"1) В; 2) Н; 3) Р, У; 4) С, Х; 5) В, Н; 6) — (dars harfi yoʻq).",en:"1) В; 2) Н; 3) Р, У; 4) С, Х; 5) В, Н; 6) — (no letters of the lesson)."}},
 4:{key:{uz:"Harflarning namunalari yozuv daftarida (propisda). Oʻz qatoringizni namuna bilan solishtiring: shakl, balandlik, «р» va «у» ning dumi.",en:"The models of the letters are in a copybook. Compare your line with the model: the shape, the height, the «tails» of «р» and «у»."},ku:{uz:"Namunalarni yozuv daftaridan (propisdan) koʻring. Kichik «н» kichik lotincha «n» ga oʻxshamaydi: u kichraytirilgan bosh «Н» kabi. «р» va «у» qator ostiga tushadi.",en:"Look at the models in a copybook. Small «н» does not look like the Latin «n»: it looks like a small capital «Н». «р» and «у» go below the line."}},
 13:{key:{uz:"1) метро — metro; 2) ресторан — restoran; 3) сок — sharbat; 4) каток — konkida uchish maydoni; 5) какао — kakao; 6) кета — keta (baliq turi).",en:"1) метро — metro; 2) ресторан — restaurant; 3) сок — juice; 4) каток — skating rink; 5) какао — cocoa; 6) кета — chum salmon (a fish)."}},
 19:{key:{uz:"Oʻqing: В — «v», Н — «n», Р — «r», С — «s», У — «u», Х — «x». Boʻgʻin va soʻzlar: ва, но, ру, се, хо, ву; он, нос, сок, хор, вот, нет.",en:"Read: В — «v», Н — «n», Р — «r», С — «s», У — «oo», Х — «kh». Syllables and words: ва, но, ру, се, хо, ву; он, нос, сок, хор, вот, нет."}},
 20:{key:{uz:"Oʻqing: ра, ро, ру, ре; ха, хо, ху, хе; рука, урок, хор; утро, метро, ресторан; стра, тро, кто.",en:"Read: ра, ро, ру, ре; ха, хо, ху, хе; рука, урок, хор; утро, метро, ресторан; стра, тро, кто."}},
 21:{key:{uz:"Namuna: В — вот; Н — нос; Р — рука; С — сок; У — урок; Х — хор. Dars soʻzlaridan boshqalari ham mos keladi: В — ветер; Н — нет; Р — ресторан; У — утро, ухо.",en:"Model: В — вот; Н — нос; Р — рука; С — сок; У — урок; Х — хор. Other words of the lesson will do as well: В — ветер; Н — нет; Р — ресторан; У — утро, ухо."}}
};

/* ---------- настройки урока для движка ---------- */
// инструкции к заданиям [uz, en, ru]
(function(){
const INS={choice:["Toʻgʻri javobni tanlang.","Choose the correct answer."],order:["Qismlarni toʻgʻri tartibga qoʻying.","Put the parts in the right order."],type:["Javobni klaviaturada yozing.","Type the answer on the keyboard."],many:["Bir nechta javob boʻlishi mumkin.","More than one answer is possible."],tr:["Tarjimani tanlang.","Choose the translation."]};
const INSR={choice:"Выберите правильный ответ.",order:"Расставьте части в правильном порядке.",type:"Впишите ответ на клавиатуре.",many:"Возможно несколько ответов.",tr:"Выберите перевод."};
 LESSON.ins={};Object.keys(INS).forEach(k=>{LESSON.ins[k]=[INS[k][0],INS[k][1],INSR[k]]});
})();
// вводный абзац вкладки «Упражнения» (о обязательных упражнениях)
LESSON.exIntro=(E,c)=>`<p class="tr" style="display:block">${E.esc(E.nat(`${E.ALL.length} ta mashq. Majburiy — ${c.nR} ta (≈ ${c.mR} daqiqa), qolganlari — ixtiyoriy. Daftarga yozma bajaring. Har birining tagida kalit bor. Yulduzchalar — murakkablik (★ — eng oson). Raqam boʻyicha berilganmi? Yozing: 1–2, 10.`,`${E.ALL.length} exercises. Required — ${c.nR} (≈ ${c.mR} minutes), the others are optional. Do them in writing. A key is under each one. Stars show difficulty (★ is the easiest). Given by number? Type: 1–2, 10.`,`${E.ALL.length} упражнений. Обязательных — ${c.nR} (≈ ${c.mR} минут), остальные — по желанию. Выполняйте письменно. Ключ — под каждым. Звёзды — сложность (★ — самое лёгкое). Задали по номеру? Впишите: 1–2, 10.`))}</p>`;
