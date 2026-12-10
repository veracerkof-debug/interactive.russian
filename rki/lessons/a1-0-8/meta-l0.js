// Метаязык урока A1-0.8 (ступень Л0, решение 63): весь метаязык — на родном языке (uz/en); русский на экране — только изучаемый материал.
// Русские поля (task, ключи-источники, TH.*.ru и т. д.) остаются в данных как первоисточник; на экране при LL=0 их нет.
LESSON.LL=0;
// названия групп упражнений (ключ — русское g из данных)
LESSON.gn={
 "Ы и И":["Ы va И","Ы and И"],
 "Жи, ши, ци":["Жи, ши, ци","Жи, ши, ци"],
 "Ы и Ь":["Ы va Ь","Ы and Ь"],
 "Пары слов":["Soʻz juftliklari","Pairs of words"],
 "Слоги":["Boʻgʻinlar","Syllables"],
 "Правильное написание":["Toʻgʻri yozilishi","Correct spelling"],
 "Письмо":["Yozuv","Writing"],
 "Вывески и меню":["Peshlavhalar va menyu","Signs and menus"],
 "Слова и перевод":["Soʻzlar va tarjima","Words and translation"],
 "Читаем предложения":["Gaplarni oʻqiymiz","Reading sentences"],
 "Устно и в паре":["Ogʻzaki va juftlikda","Spoken and in pairs"],
 "Свои вывески и фразы":["Oʻz peshlavhalarim va iboralarim","My own signs and phrases"]
};
// переводы слов-вариантов ответа (Да/Нет) рядом с вариантом
LESSON.optTr={"Да":["ha","yes"],"Нет":["yoʻq","no"],"Кто":["kim","who"],"Как":["qanday","how"],"Так":["shunday","so"],"Там":["u yerda","there"]};
LESSON.textT=["Oʻqiymiz: «Вы там?»","Reading: «Вы там?»"];
LESSON.sample=["Namuna javob:","Sample answer:"];
// замены ключей и пояснений, где русский метаязык смешан с материалом (ключ — n упражнения; поле: {uz,en})
LESSON.ovr={
 11:{key:{uz:"1) ма-ши-на; 2) циф-ра; 3) ры-ба; 4) лы-жи; 5) у-жин; 6) жи-раф; 7) цирк (1 boʻgʻin); 8) дым (1 boʻgʻin).",en:"1) ма-ши-на; 2) циф-ра; 3) ры-ба; 4) лы-жи; 5) у-жин; 6) жи-раф; 7) цирк (1 syllable); 8) дым (1 syllable)."}},
 12:{key:{uz:"1) маши'на; 2) ци'фра; 3) ры'ба; 4) жира'ф; 5) у'жин; 6) мы'ло; 7) цирк (belgi yoʻq); 8) мы (belgi yoʻq).",en:"1) маши'на; 2) ци'фра; 3) ры'ба; 4) жира'ф; 5) у'жин; 6) мы'ло; 7) цирк (no mark); 8) мы (no mark)."}},
 13:{key:{uz:"1) цирк — sirk; 2) лыжи — changʻi; 3) сыр — pishloq; 4) рыба — baliq; 5) мыло — sovun; 6) ужин — kechki ovqat.",en:"1) цирк — circus; 2) лыжи — skis; 3) сыр — cheese; 4) рыба — fish; 5) мыло — soap; 6) ужин — supper."}},
 15:{key:{uz:"Harflarning namunalari yozuv daftarida (propisda). Oʻz qatoringizni namuna bilan solishtiring: shakl, balandlik, harflar orasidagi masofa.",en:"The models of the letters are in a copybook. Compare your line with the model: the shape, the height, the space between the letters."},ku:{uz:"",en:""}},
 20:{key:{uz:"Namuna: ты — ти, мы — ми, сы — си, ры — ри; бы — би, вы — ви, пы — пи, лы — ли; жи — [жы], ши — [шы], ци — [цы]. Shubha boʻlsa, nazariyadagi jadvalga qarang.",en:"Model: ты — ти, мы — ми, сы — си, ры — ри; бы — би, вы — ви, пы — пи, лы — ли; жи — [жы], ши — [шы], ци — [цы]. If in doubt, look at the table in the theory."}},
 21:{key:{uz:"Namuna: сын, сыр, дым, мы, вы, ты; рыба, лыжи, мыло, крыша; машина, жираф, цифра, цирк, ужин; быть — бить, был — бил, мыло — мило. Oʻqilishi — soʻzlar jadvalida (lotincha).",en:"Model: сын, сыр, дым, мы, вы, ты; рыба, лыжи, мыло, крыша; машина, жираф, цифра, цирк, ужин; быть — бить, был — бил, мыло — мило. The reading is in the word table (in Latin script)."}},
 22:{key:{uz:"Sherik juftlikdan boʻgʻinni tanlaydi; siz uni yozasiz. Juftliklar: ты/ти, мы/ми, сы/си, ры/ри, бы/би, вы/ви.",en:"The partner chooses a syllable from the pair; you write it. The pairs: ты/ти, мы/ми, сы/си, ры/ри, бы/би, вы/ви."},ku:{uz:"Juftlikdagi mashq: avtomatik tekshiruv yoʻq.",en:"A pair exercise: there is no automatic check."}}
};

/* ---------- настройки урока для движка ---------- */
// инструкции к заданиям [uz, en, ru]
(function(){
const INS={choice:["Toʻgʻri javobni tanlang.","Choose the correct answer."],order:["Qismlarni toʻgʻri tartibga qoʻying.","Put the parts in the right order."],type:["Javobni klaviaturada yozing.","Type the answer on the keyboard."],many:["Bir nechta javob boʻlishi mumkin.","More than one answer is possible."],tr:["Tarjimani tanlang.","Choose the translation."]};
const INSR={choice:"Выберите правильный ответ.",order:"Расставьте части в правильном порядке.",type:"Впишите ответ на клавиатуре.",many:"Возможно несколько ответов.",tr:"Выберите перевод."};
 LESSON.ins={};Object.keys(INS).forEach(k=>{LESSON.ins[k]=[INS[k][0],INS[k][1],INSR[k]]});
})();
// вводный абзац вкладки «Упражнения» (о словах из заданий и обязательных упражнениях)
LESSON.exIntro=(E,c)=>`<p class="tr" style="display:block">${E.esc(E.nat(`${E.ALL.length} ta mashq. Majburiy — ${c.nR} ta (≈ ${c.mR} daqiqa), qolganlari — ixtiyoriy. Daftarga yozma bajaring. Har birining tagida kalit bor. Yulduzchalar — murakkablik (★ — eng oson). Raqam boʻyicha berilganmi? Yozing: 1–2, 10. Tushunarsiz soʻz — nazariyada, «Topshiriqlardagi soʻzlar».`,`${E.ALL.length} exercises. Required — ${c.nR} (≈ ${c.mR} minutes), the others are optional. Do them in writing. A key is under each one. Stars show difficulty (★ is the easiest). Given by number? Type: 1–2, 10. An unknown word in a task — see the theory, «Words from the tasks».`,`${E.ALL.length} упражнений. Обязательных — ${c.nR} (≈ ${c.mR} минут), остальные — по желанию. Выполняйте письменно. Ключ — под каждым. Звёзды — сложность (★ — самое лёгкое). Задали по номеру? Впишите: 1–2, 10. Непонятное слово в задании — в теории, «Слова из заданий».`))}</p>`;
