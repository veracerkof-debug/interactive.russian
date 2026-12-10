// Метаязык урока A1-0.3 (ступень Л0, решение 63): весь метаязык — на родном языке (uz/en); русский на экране — только изучаемый материал.
LESSON.LL=0;
// названия групп упражнений (ключ — русское g из данных)
LESSON.gn={
 "Буквы":["Harflar","Letters"],
 "Слоги":["Boʻgʻinlar","Syllables"],
 "Слова и перевод":["Soʻzlar va tarjima","Words and translation"],
 "Ударение":["Urgʻu","Stress"],
 "Заглавные и строчные":["Bosh va kichik harflar","Capital and small letters"],
 "Похожие слова":["Oʻxshash soʻzlar","Similar words"],
 "Пропущенная буква":["Tushib qolgan harf","The missing letter"],
 "Вывески и меню":["Peshlavhalar va menyu","Signs and menus"],
 "Правильное написание":["Toʻgʻri yozilishi","Correct spelling"],
 "Читаем предложения":["Gaplarni oʻqiymiz","Reading sentences"],
 "Устно и в паре":["Ogʻzaki va juftlikda","Spoken and in pairs"],
 "Свои вывески и фразы":["Oʻz peshlavhalarim va iboralarim","My own signs and phrases"]
};
LESSON.textT=["Oʻqiymiz: «Там…»","Reading: «Там…»"];
LESSON.sample=["Namuna javob:","Sample answer:"];
// замены ключей, пунктов и пояснений, где русский метаязык смешан с материалом (ключ — n упражнения; поле: {uz,en})
LESSON.ovr={};
/* ---------- настройки урока для движка ---------- */
// инструкции к заданиям [uz, en, ru]
(function(){
const INS={choice:["Toʻgʻri javobni tanlang.","Choose the correct answer."],order:["Qismlarni toʻgʻri tartibga qoʻying.","Put the parts in the right order."],type:["Javobni klaviaturada yozing.","Type the answer on the keyboard."],many:["Bir nechta javob boʻlishi mumkin.","More than one answer is possible."],tr:["Tarjimani tanlang.","Choose the translation."]};
const INSR={choice:"Выберите правильный ответ.",order:"Расставьте части в правильном порядке.",type:"Впишите ответ на клавиатуре.",many:"Возможно несколько ответов.",tr:"Выберите перевод."};
 LESSON.ins={};Object.keys(INS).forEach(k=>{LESSON.ins[k]=[INS[k][0],INS[k][1],INSR[k]]});
})();
// вводный абзац вкладки «Упражнения»
LESSON.exIntro=(E,c)=>`<p class="tr" style="display:block">${E.esc(E.nat(`${E.ALL.length} ta mashq. Majburiy — ${c.nR} ta (≈ ${c.mR} daqiqa), qolganlari — ixtiyoriy. Daftarga yozma bajaring. Har birining tagida kalit bor. Yulduzchalar — murakkablik (★ — eng oson). Raqam boʻyicha berilganmi? Yozing: 1–2, 10.`,`${E.ALL.length} exercises. Required — ${c.nR} (≈ ${c.mR} minutes), the others are optional. Do them in writing. A key is under each one. Stars show difficulty (★ is the easiest). Given by number? Type: 1–2, 10.`,`${E.ALL.length} упражнений. Обязательных — ${c.nR} (≈ ${c.mR} минут), остальные — по желанию. Выполняйте письменно. Ключ — под каждым. Звёзды — сложность (★ — самое лёгкое). Задали по номеру? Впишите: 1–2, 10.`))}</p>`;
