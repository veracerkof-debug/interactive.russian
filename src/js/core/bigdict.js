// ---------- большой школьный словарь: краткие статьи (данные — src/data/dictionary/big.js) ----------
const BIGL=typeof BIG!=='undefined'?BIG:[];
const BW={};BIGL.forEach(e=>{BW[e.w]=e});
// в сборке с постепенной загрузкой словарь приходит отдельным файлом (lazy.js)
function bigInit(a){BIGL.length=0;a.forEach(e=>{BIGL.push(e);BW[e.w]=e})}
let BQ='';
const bigNorm=s=>String(s||'').toLowerCase().replace(/ё/g,'е').replace(/́/g,'');
const bigPmarks=e=>(e.p&&e.p.length)?`<span class="bpm">${e.p.map(esc).join(', ')}</span> `:'';
function bigFind(q){
 q=bigNorm(q.trim());if(!q)return [];
 const stem=q.length>5?q.slice(0,q.length-2):q;// «кафтанов» → «кафтан»
 const a=[],b=[];
 BIGL.forEach(e=>{const w=bigNorm(e.w);if(w===q||w===stem)a.unshift(e);else if(w.startsWith(q)||(stem.length>3&&w.startsWith(stem)))a.push(e);else if(q.length>2&&w.includes(q))b.push(e)});
 return [...a,...b].slice(0,80);
}
function bigList(){
 const q=BQ.trim();
 if(!q)return `<div class="note">Введите слово или его начало: например, «кафтан», «подпоруч», «коммюнике».</div>`;
 const L=bigFind(q);
 if(!L.length)return '<div class="note">Такого слова пока нет. Словарь дополняется.</div>';
 return `<div class="dlist">${L.map(e=>`<div class="dw"><div class="dmain"><span class="dword">${stressHTML(e.s||e.w)}</span><span class="dnote">${bigPmarks(e)}${esc(e.d[0])}</span></div><div class="dside"><span class="dtag t-запомнить">${esc(e.o)}</span><button class="dcard" data-word="${esc(e.w)}">статья</button></div></div>`).join('')}</div>`;
}
function bigBlock(){
 if(!BIGL.length)return KZ_LAZY&&KZ_META.big.n?`<div class="kick" style="margin-top:4px">Большой школьный словарь · ${KZ_META.big.n} слов</div><p class="note">Словарь загружается…</p>`:'';
 return `<div class="kick" style="margin-top:4px">Большой школьный словарь · ${BIGL.length} слов</div>
 <p class="note">Слова из художественной литературы и школьных текстов: значение простыми словами и пример из классики.</p>
 <input class="bsearch" id="bq" type="search" placeholder="Найти слово" value="${esc(BQ)}" autocomplete="off" aria-label="Поиск по большому словарю">
 <div id="blist">${bigList()}</div>`;
}
function bigWordHTML(e,back){
 let h=back+`<div class="wrap wpage"><header class="whead"><div class="kick">${esc(e.o)}${e.p&&e.p.length?' · '+e.p.map(esc).join(', '):''}</div><h2 class="wtitle">${stressHTML(e.s||e.w)}</h2></header>
 <section class="wsec"><h3>Значение</h3><ol class="wmean">${e.d.map(d=>`<li><span>${esc(d)}</span></li>`).join('')}</ol></section>`;
 if(e.e)h+=`<section class="wsec"><h3>Пример из книги</h3><p class="bex">${esc(e.e[0])}</p><div class="bsrc">${esc(e.e[1])}, «${esc(e.e[2])}»</div></section>`;
 if(e.y&&e.y.length)h+=`<section class="wsec"><h3>Близкие по смыслу</h3><div class="wrel"><div>${e.y.map(wlink).join(', ')}</div></div></section>`;
 if(e.n)h+=`<div class="bins btip"><div class="h">Интересно</div><p>${esc(e.n)}</p></div>`;
 return h+`<div class="bsrc">Значения написаны на основе материалов Русского Викисловаря (CC BY-SA); примеры — из произведений русской классики (общественное достояние).</div></div>`;
}
