// Метаязык урока A1-0.1 (ступень Л0, решение 63): весь метаязык — на родном языке (uz/en); русский на экране — только изучаемый материал.
// Русские поля (task, ku-источники, TH.*.ru и т. д.) остаются в данных как первоисточник; на экране при LL=0 их нет.
// LL — ступень «языка инструкций»: 0 = только родной; LL>=1 → перед родным текстом ставится русская строка (см. MT в index.html).
const LL=0;
// названия групп упражнений (ключ — русское g из данных)
const GN={
 "Буквы":["Harflar","Letters"],
 "Слоги":["Boʻgʻinlar","Syllables"],
 "Слова и перевод":["Soʻzlar va tarjima","Words and translation"],
 "Заглавные и строчные":["Bosh va kichik harflar","Capital and small letters"],
 "Похожие слова":["Oʻxshash soʻzlar","Similar words"],
 "Пропущенная буква":["Tushib qolgan harf","The missing letter"],
 "Письмо":["Yozuv","Writing"],
 "Вывески и меню":["Peshtaxtalar va menyu","Signs and menus"],
 "Правильное написание":["Toʻgʻri yozilishi","Correct spelling"],
 "Читаем предложения":["Gaplarni oʻqiymiz","Reading sentences"],
 "Устно и в паре":["Ogʻzaki va juftlikda","Spoken and in pairs"],
 "Свои вывески и фразы":["Oʻz peshtaxtalarim va iboralarim","My own signs and phrases"]
};
const TEXTT=["Oʻqiymiz: «Там…»","Reading: «Там…»"];
const SAMPLE=["Namuna javob:","Sample answer:"];
// замены ключей и пояснений, где русский метаязык смешан с материалом (ключ — n упражнения; поле: {uz,en})
const OVR={
 1:{key:{uz:"1) А, К; 2) Е, М; 3) Т, О; 4) К, А, Е; 5) М, О, Т; 6) dars harfi yoʻq.",en:"1) А, К; 2) Е, М; 3) Т, О; 4) К, А, Е; 5) М, О, Т; 6) no letters of the lesson."}},
 6:{key:{uz:"1) ма-ма; 2) те-ма; 3) а-том; 4) ка-ток; 5) ко-ме-та; 6) ка-ка-о; 7) ке-та; 8) кот (1 boʻgʻin).",en:"1) ма-ма; 2) те-ма; 3) а-том; 4) ка-ток; 5) ко-ме-та; 6) ка-ка-о; 7) ке-та; 8) кот (1 syllable)."}},
 14:{key:{uz:"Harflarning namunalari yozuv daftarida (propisda). Oʻz qatoringizni namuna bilan solishtiring: shakl, balandlik, harflar orasidagi masofa.",en:"The models of the letters are in a copybook. Compare your line with the model: the shape, the height, the space between the letters."},ku:{uz:"",en:""}},
 15:{key:{uz:"1) ма'ма; 2) те'ма; 3) а'том; 4) като'к; 5) коме'та; 6) кака'о; 7) кета'; 8) кот (belgi yoʻq).",en:"1) ма'ма; 2) те'ма; 3) а'том; 4) като'к; 5) коме'та; 6) кака'о; 7) кета'; 8) кот (no mark)."},ku:{uz:"Urgʻuni «Lugʻat» boʻlimi yoki soʻzlar jadvalidan tekshiring. Bir boʻgʻinli soʻzda belgi yoʻq.",en:"Check the stress in the «Words» tab or in the word table. A one-syllable word has no mark."}},
 24:{key:{uz:"Namuna: ма, мо, ме, ка, ко, ке, та, то, те; ам, ом, ак, ок, ат, от; мак, кот, там, кто; ма-ма, ка-ток, ко-ме-та. Shubha boʻlsa, nazariyadagi boʻgʻinlar jadvaliga qarang.",en:"Model: ма, мо, ме, ка, ко, ке, та, то, те; ам, ом, ак, ок, ат, от; мак, кот, там, кто; ма-ма, ка-ток, ко-ме-та. If in doubt, look at the table of syllables in the theory."}},
 25:{key:{uz:"Urgʻuli boʻgʻinlar: ма-ма (ма'), те-ма (те'), а-том (а'), ка-ток (то'к), ко-ме-та (ме'), ка-ка-о (ка'), ке-та (та'). кот, кто, как, так, там, мак, ток, том soʻzlarida — bitta boʻgʻin.",en:"Stressed syllables: ма-ма (ма'), те-ма (те'), а-том (а'), ка-ток (то'к), ко-ме-та (ме'), ка-ка-о (ка'), ке-та (та'). The words кот, кто, как, так, там, мак, ток, том have one syllable."}},
 26:{key:{uz:"Nomlar: А — a; Е — ye; К — ka; М — em; О — o (uz: oʻ); Т — te (qattiq).",en:"Names: А — a; Е — ye; К — ka; М — em; О — o (uz: oʻ); Т — te (hard)."}},
 30:{key:{uz:"Namuna: 1) КАТОК; 2) КОМЕТА; 3) АТОМ; 4) КАКАО, КЕТА; 5) Там мама.; 6) Там кот. Dars soʻzlaridan istalgan toʻplam mos keladi.",en:"Model: 1) КАТОК; 2) КОМЕТА; 3) АТОМ; 4) КАКАО, КЕТА; 5) Там мама.; 6) Там кот. Any set of words of the lesson will do."}}
};
