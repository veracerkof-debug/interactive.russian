// Метаязык урока A1-0.9 (ступень Л0, решение 63): весь метаязык — на родном языке (uz/en); русский на экране — только изучаемый материал.
// Русские поля (task, ключи-источники, TH.*.ru и т. д.) остаются в данных как первоисточник; на экране при LL=0 их нет.
LESSON.LL=0;
// названия групп упражнений (ключ — русское g из данных)
LESSON.gn={
 "Звонкие и глухие":["Jarangli va jarangsiz","Voiced and voiceless"],
 "Оглушение":["Oxirida jarangsizlanish","Devoicing"],
 "Знак Ъ":["Ъ belgisi","The sign Ъ"],
 "Слова и перевод":["Soʻzlar va tarjima","Words and translation"],
 "Слоги и ударение":["Boʻgʻinlar va urgʻu","Syllables and stress"],
 "Письмо":["Yozuv","Writing"],
 "Вывески":["Peshlavhalar","Signs"],
 "Читаем предложения":["Gaplarni oʻqiymiz","Reading sentences"],
 "Устно и в паре":["Ogʻzaki va juftlikda","Spoken and in pairs"],
 "Свои вывески и фразы":["Oʻz peshlavhalarim va iboralarim","My own signs and phrases"]
};
// переводы слов-вариантов ответа рядом с вариантом
LESSON.optTr={"Да":["ha","yes"],"Нет":["yoʻq","no"],"Звонкая":["jarangli","voiced"],"Глухая":["jarangsiz","voiceless"],"Твёрдая":["qattiq","hard"],"Мягкая":["yumshoq","soft"]};
LESSON.textT=["Oʻqiymiz: «Там…»","Reading: «Там…»"];
LESSON.sample=["Namuna javob:","Sample answer:"];
// замены ключей и пояснений, где русский метаязык смешан с материалом (ключ — n упражнения; поле: {uz,en})
LESSON.ovr={
 12:{key:{uz:"1) объ-ект; 2) подъ-езд; 3) объ-ём; 4) въезд (1 boʻgʻin); 5) лож-ка; 6) зав-трак; 7) пись-мо; 8) маль-чик.",en:"1) объ-ект; 2) подъ-езд; 3) объ-ём; 4) въезд (1 syllable); 5) лож-ка; 6) зав-трак; 7) пись-мо; 8) маль-чик."}},
 15:{key:{uz:"1) въезд — kirish (transport uchun); 2) подъезд — podyezd (uyning kirish qismi); 3) объект — obyekt; 4) хлеб — non; 5) сад — bogʻ; 6) завтрак — nonushta.",en:"1) въезд — way in (for vehicles); 2) подъезд — entrance (of a block of flats); 3) объект — site, facility, object; 4) хлеб — bread; 5) сад — garden; 6) завтрак — breakfast."}},
 16:{key:{uz:"Harflarning namunalari yozuv daftarida (propisda). Oʻz qatoringizni namuna bilan solishtiring: shakl, balandlik, harflar orasidagi masofa.",en:"The models of the letters are in a copybook. Compare your line with the model: the shape, the height, the space between the letters."},ku:{uz:"",en:""}},
 20:{key:{uz:"Namuna: ба — па, ва — фа, га — ка, да — та, жа — ша, за — са. Ikkinchi boʻgʻinda halqum titramaydi.",en:"Model: ба — па, ва — фа, га — ка, да — та, жа — ша, за — са. In the second syllable the throat does not vibrate."}},
 21:{key:{uz:"Namuna: друг [друк], хлеб [хл′еп], сад [сат], нож [нош], зуб [зуп], глаз [глас]; ложка [лошка], сказка [скаска], лодка [лотка], завтрак [зафтрак]; объект, въезд, подъезд, объём.",en:"Model: друг [друк], хлеб [хл′еп], сад [сат], нож [нош], зуб [зуп], глаз [глас]; ложка [лошка], сказка [скаска], лодка [лотка], завтрак [зафтрак]; объект, въезд, подъезд, объём."}},
 22:{key:{uz:"Sherik juftlikdan boʻgʻinni tanlaydi; siz uni yozasiz. Juftliklar: ба/па, ва/фа, га/ка, да/та, жа/ша, за/са.",en:"The partner chooses a syllable from the pair; you write it. The pairs: ба/па, ва/фа, га/ка, да/та, жа/ша, за/са."},ku:{uz:"Juftlikdagi mashq: avtomatik tekshiruv yoʻq.",en:"A pair exercise: there is no automatic check."}}
};

/* ---------- настройки урока для движка ---------- */
// инструкции к заданиям [uz, en, ru]
(function(){
const INS={choice:["Toʻgʻri javobni tanlang.","Choose the correct answer."],order:["Qismlarni toʻgʻri tartibga qoʻying.","Put the parts in the right order."],type:["Javobni klaviaturada yozing.","Type the answer on the keyboard."],many:["Bir nechta javob boʻlishi mumkin.","More than one answer is possible."],tr:["Tarjimani tanlang.","Choose the translation."]};
const INSR={choice:"Выберите правильный ответ.",order:"Расставьте части в правильном порядке.",type:"Впишите ответ на клавиатуре.",many:"Возможно несколько ответов.",tr:"Выберите перевод."};
 LESSON.ins={};Object.keys(INS).forEach(k=>{LESSON.ins[k]=[INS[k][0],INS[k][1],INSR[k]]});
})();
// вводный абзац вкладки «Упражнения»
LESSON.exIntro=(E,c)=>`<p class="tr" style="display:block">${E.esc(E.nat(`${E.ALL.length} ta mashq. Majburiy — ${c.nR} ta (≈ ${c.mR} daqiqa), qolganlari — ixtiyoriy. Daftarga yozma bajaring. Har birining tagida kalit bor. Yulduzchalar — murakkablik (★ — eng oson). Raqam boʻyicha berilganmi? Yozing: 1–2, 10. Tushunarsiz soʻz — nazariyada, «Topshiriqlardagi soʻzlar».`,`${E.ALL.length} exercises. Required — ${c.nR} (≈ ${c.mR} minutes), the others are optional. Do them in writing. A key is under each one. Stars show difficulty (★ is the easiest). Given by number? Type: 1–2, 10. An unknown word in a task — see the theory, «Words from the tasks».`,`${E.ALL.length} упражнений. Обязательных — ${c.nR} (≈ ${c.mR} минут), остальные — по желанию. Выполняйте письменно. Ключ — под каждым. Звёзды — сложность (★ — самое лёгкое). Задали по номеру? Впишите: 1–2, 10. Непонятное слово в задании — в теории, «Слова из заданий».`))}</p>`;
