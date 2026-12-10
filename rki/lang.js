// Общий выбор языка метаязыка для уроков РКИ (решение владельца 10.12.2026: ступень Л0 — метаязык на родном языке; уточнение: режим «Русский» оставлен — для учителя, который не знает uz/en).
// Язык хранится один на все уроки: localStorage["rki-lang"] = "uz" | "en" | "ru". Пусто = «язык не выбран»: показывается первый экран с тремя кнопками.
// Старое значение S.lang="ru" в состоянии урока без флага S.langSet считается «не выбрано» (миграция).
(function(){
 var K="rki-lang";
 function get(){try{var v=localStorage.getItem(K);return v==="uz"||v==="en"||v==="ru"?v:""}catch(e){return ""}}
 function set(l){try{localStorage.setItem(K,l)}catch(e){}}
 // экран выбора: подписи на обоих языках, без русского
 function pickerHTML(){
  return '<div class="card lpick"><h1>Tilni tanlang · Choose your language</h1>'
   +'<p>Darslik ona tilingizda yoziladi. · The lessons are written in your language.</p>'
   +'<div class="opts"><button class="btn" data-lp="uz">Oʻzbekcha</button><button class="btn" data-lp="en">English</button><button class="btn" data-lp="ru">Русский</button></div>'
   +'<p class="hint">Keyin tilni tepada oʻzgartirish mumkin. · You can change the language later at the top.</p></div>';
 }
 window.RKI_LANG={get:get,set:set,pickerHTML:pickerHTML};
})();
