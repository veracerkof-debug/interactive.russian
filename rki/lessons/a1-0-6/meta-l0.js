LESSON.vocab=LESSON.vocab||{};
// Метаязык урока A1-0.6 (ступень Л0, решение 63): весь метаязык — на родном языке (uz/en); русский на экране — только изучаемый материал.
// Режим «Русский» (ru) оставлен для преподавателя; русские поля (task, key, th.*.ru) — первоисточник.
LESSON.LL=0;
// названия групп упражнений (ключ — русское g из данных)
LESSON.gn={
 "Слоги и ударный слог":["Boʻgʻinlar va urgʻuli boʻgʻin","Syllables and the stressed syllable"],
 "Ставим ударение":["Urgʻu qoʻyamiz","Marking the stress"],
 "Читаем по правилу":["Qoida boʻyicha oʻqiymiz","Reading by the rule"],
 "Слова и перевод":["Soʻzlar va tarjima","Words and translation"],
 "Фразы и ловушки":["Iboralar va tuzoqlar","Phrases and traps"],
 "Устно и в паре":["Ogʻzaki va juftlikda","Spoken and in pairs"],
 "Свои слова и фразы":["Oʻz soʻzlarim va iboralarim","My own words and phrases"]
};
LESSON.sample=["Namuna javob:","Sample answer:"];
// замены ключей и пояснений, где русский метаязык смешан с материалом (ключ — n упражнения; поле: {uz,en})
LESSON.ovr={
 15:{key:{uz:"1) U yerda suv. 2) U yerda it. 3) — Kim u yerda? — U yerda opa yoki singil. 4) U yerda deraza. 5) — Kim u yerda? — U yerda ona.",en:"1) There is water there. 2) There is a dog there. 3) — Who is there? — A sister is there. 4) There is a window there. 5) — Who is there? — Mum is there."}},
 20:{key:{uz:"Urgʻuli boʻgʻin raqami: вода — 2; ма-ма — 1; молоко — 3; соба-ка — 2; голова — 3; сестра — 2.",en:"Number of the stressed syllable: вода — 2; ма-ма — 1; молоко — 3; соба-ка — 2; голова — 3; сестра — 2."}},
 24:{key:{uz:"Namuna: 1) молоко' [малако'] — sut; 2) вода' [вада'] — suv; 3) окно' [акно'] — deraza; 4) река' [рика'] — daryo; 5) весна' [висна'] — bahor; 6) соба'ка [саба'ка] — it; 7) сестра' [систра'] — opa yoki singil; 8) яйцо' [йийцо'] — tuxum; 9) шко'ла [шко'ла] — maktab; 10) трава' [трава'] — oʻt.",en:"Model: 1) молоко' [малако'] — milk; 2) вода' [вада'] — water; 3) окно' [акно'] — window; 4) река' [рика'] — river; 5) весна' [висна'] — spring; 6) соба'ка [саба'ка] — dog; 7) сестра' [систра'] — sister; 8) яйцо' [йийцо'] — egg; 9) шко'ла [шко'ла] — school; 10) трава' [трава'] — grass."}},
 26:{key:{uz:"Namuna: «Urgʻusiz «о» [а] ga oʻxshab ketadi: молоко' — [малако']; вода' — [вада']. Urgʻusiz «е» [и] ga oʻxshab ketadi: река' — [рика']; весна' — [висна']. Oʻzbek tilida «о» har doim «oʻ».»",en:"Model: «Unstressed «о» turns into [а]: молоко' — [малако']; вода' — [вада']. Unstressed «е» turns into [и]: река' — [рика']; весна' — [висна']. In Uzbek «о» is always «oʻ».»"}}
};
/* ---------- настройки урока для движка ---------- */
// инструкции к заданиям [uz, en, ru]
(function(){
const INS={choice:["Toʻgʻri javobni tanlang.","Choose the correct answer."],order:["Qismlarni toʻgʻri tartibga qoʻying.","Put the parts in the right order."],type:["Javobni klaviaturada yozing.","Type the answer on the keyboard."],many:["Bir nechta javob boʻlishi mumkin.","More than one answer is possible."],tr:["Tarjimani tanlang.","Choose the translation."]};
const INSR={choice:"Выберите правильный ответ.",order:"Расставьте части в правильном порядке.",type:"Впишите ответ на клавиатуре.",many:"Возможно несколько ответов.",tr:"Выберите перевод."};
 LESSON.ins={};Object.keys(INS).forEach(k=>{LESSON.ins[k]=[INS[k][0],INS[k][1],INSR[k]]});
})();
// вводный абзац вкладки «Упражнения»
LESSON.exIntro=(E,c)=>`<p class="tr" style="display:block">${E.esc(E.nat(`${E.ALL.length} ta mashq. Majburiy — ${c.nR} ta (≈ ${c.mR} daqiqa), qolganlari — ixtiyoriy. Daftarga yozma bajaring; ogʻzaki mashqlar ovoz chiqarib. Har birining tagida kalit bor. Yulduzchalar — murakkablik (★ — eng oson). Raqam boʻyicha berilganmi? Yozing: 1–2, 10.`,`${E.ALL.length} exercises. Required — ${c.nR} (≈ ${c.mR} minutes), the others are optional. Do them in writing; the spoken ones aloud. A key is under each one. Stars show difficulty (★ is the easiest). Given by number? Type: 1–2, 10.`,`${E.ALL.length} упражнений. Обязательных — ${c.nR} (≈ ${c.mR} минут), остальные — по желанию. Письменные — в тетрадь, устные — вслух. Ключ — под каждым. Звёзды — сложность (★ — самое лёгкое). Задали по номеру? Впишите: 1–2, 10.`))}</p>`;
