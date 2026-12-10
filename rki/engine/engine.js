/* Общий движок уроков РКИ «Интерактивный Русский (как иностранный)».
   Урок = папка rki/lessons/<id>/ с данными (объект LESSON) и своими генераторами; движка в уроке нет.
   Подключение из урока: <script src="../../engine/engine.js"></script> (стили, «Предисловие» и язык подключаются сами).
   Формат урока и порядок работы автора — engine/README.md. Без сборки: статичные файлы, публикуются копированием папки rki/. */
(function(){
"use strict";
var SCR=document.currentScript;
var ENGINE=new URL("./",SCR.src).href;          // …/rki/engine/
var BASE=new URL("../",SCR.src).href;           // …/rki/
document.write('<link rel="stylesheet" href="'+ENGINE+'engine.css">');
document.write('<script src="'+BASE+'preface.js"><\/script>');   // слот «Предисловие» (PREFACE), владелец вставляет текст в rki/preface.js

/* ---------- выбор языка метаязыка: один на все уроки (localStorage["rki-lang"] = uz | en | ru; пусто = не выбран) ---------- */
var RKI_LANG=(function(){
 var K="rki-lang";
 function get(){try{var v=localStorage.getItem(K);return v==="uz"||v==="en"||v==="ru"?v:""}catch(e){return ""}}
 function set(l){try{localStorage.setItem(K,l)}catch(e){}}
 function pickerHTML(){
  return '<div class="card lpick"><h1>Tilni tanlang · Choose your language</h1>'
   +'<p>Darslik ona tilingizda yoziladi. · The lessons are written in your language.</p>'
   +'<div class="opts"><button class="btn" data-lp="uz">Oʻzbekcha</button><button class="btn" data-lp="en">English</button><button class="btn" data-lp="ru">Русский</button></div>'
   +'<p class="hint">Keyin tilni tepada oʻzgartirish mumkin. · You can change the language later at the top.</p></div>';
 }
 return {get:get,set:set,pickerHTML:pickerHTML};
})();
window.RKI_LANG=RKI_LANG;

/* ---------- публичный объект: файлы данных урока регистрируются через него ---------- */
var RKI=window.RKI={
 base:BASE,
 lang:RKI_LANG,
 add:function(key,arr){var L=window.LESSON;L[key]=(L[key]||[]).concat(arr)},   // RKI.add("exercises",[…]) — дописать упражнения из очередного файла
 gen:function(fn){window.LESSON._gen=fn}                                          // RKI.gen(E=>({trainer:{…},test:{…}})) — генераторы урока
};

var SHELL_ICONS={
 teor:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5M8 7h7"/></svg>',
 voc:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="5" width="17" height="14" rx="2.5"/><text x="12" y="15.5" text-anchor="middle" font-size="9.5" font-weight="700" fill="currentColor" stroke="none" font-family="Georgia,serif">Аа</text></svg>',
 trn:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M13 3L5 14h6l-1 7 8-11h-6z"/></svg>',
 exr:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 20l1-4 10-10 3 3-10 10zM14 8l3 3"/></svg>',
 tst:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="4" width="14" height="16" rx="2"/><path d="M9 9l2 2 4-4M9 15h6"/></svg>'
};
var TABS=[
 ["teor","Теория","Nazariya","Theory",SHELL_ICONS.teor],
 ["voc","Словарь","Lugʻat","Words",SHELL_ICONS.voc],
 ["trn","Тренажёр","Trenajyor","Trainer",SHELL_ICONS.trn],
 ["exr","Упражнения","Mashqlar","Exercises",SHELL_ICONS.exr],
 ["tst","Тест","Test","Test",SHELL_ICONS.tst]
];

var $=function(s){return document.querySelector(s)};
var esc=function(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")};

/* каркас страницы: шапка (название, язык), хлебные крошки, содержимое, подвал, нижняя панель */
function shell(){
 if(!document.head.querySelector('link[href$="engine.css"]')){var lk0=document.createElement("link");lk0.rel="stylesheet";lk0.href=ENGINE+"engine.css";document.head.appendChild(lk0)}
 document.body.innerHTML='<div class="wrap">'
  +'<header><div class="logo" aria-hidden="true">ё</div>'
  +'<div class="hbt"><div class="wordmark">Интерактивный Русский</div><div class="oldsub" id="oldsub"></div></div>'
  +'<div class="lang" role="group" aria-label="Language · Til">'
  +'<button data-l="uz" aria-pressed="false" aria-label="Oʻzbekcha" title="Oʻzbekcha">UZ</button>'
  +'<button data-l="en" aria-pressed="false" aria-label="English" title="English">EN</button>'
  +'<button data-l="ru" aria-pressed="false" aria-label="Русский" title="Русский">RU</button></div></header>'
  +'<div class="crumb" id="crumb"></div><main id="app"></main><div class="foot" id="foot"></div></div>'
  +'<div class="tabbar"><nav id="tabs"></nav></div>';
}

/* ---------- оглавление курса (страница rki/index.html: window.RKI_COURSE) ---------- */
function tocPage(){
 var C=window.RKI_COURSE;var lang=RKI_LANG.get();
 shell();
 var nat=function(u,e,r){return lang==="uz"?u:(lang==="ru"&&r!==undefined?r:e)};
 var pick=function(y){return y?(y[lang]||y.en||y.ru||""):""};
 function render(){
  document.documentElement.lang=lang||"en";
  document.querySelectorAll(".lang button").forEach(function(b){b.setAttribute("aria-pressed",String(b.dataset.l===lang))});
  var tb=document.querySelector(".tabbar");tb.style.display="none";
  $("#foot").innerHTML="";$("#crumb").innerHTML="";
  if(!lang){$("#oldsub").textContent="";$("#app").innerHTML=RKI_LANG.pickerHTML();return}
  $("#oldsub").textContent=nat("rus tili chet til sifatida · kurs","Russian as a foreign language · course","как иностранный · курс");
  var mods={};C.lessons.forEach(function(l){(mods[l.module]=mods[l.module]||[]).push(l)});
  var pre=(typeof PREFACE!=="undefined"&&PREFACE)?preface(lang,esc,function(r,u,e){return nat(u,e,r)}):"";
  $("#app").innerHTML='<div class="toc"><h1>'+esc(nat("Kurs darslari","Course lessons","Уроки курса"))+'</h1>'
   +'<p class="hint">'+esc(nat("Sinov darslari. Darsni tanlang — har bir dars alohida sahifa.","Trial lessons. Choose a lesson: each lesson is a separate page.","Пробные уроки. Выберите урок: каждый урок — отдельная страница."))+'</p>'
   +pre
   +Object.keys(mods).map(function(m){
     var h=C.modules&&C.modules[m];
     return '<h3>'+esc(m+(h?" · "+pick(h):""))+'</h3><div class="tocl">'+mods[m].map(function(l){
      return '<a class="card" href="lessons/'+l.id+'/index.html"><div class="tn">'+esc(l.n+" · "+pick(l.title))+'</div><div class="tc">'+esc(pick(l.sub))+'</div></a>';
     }).join("")+'</div>';
    }).join("")+'</div>';
  $("#foot").innerHTML=esc(nat("Sinov nusxasi. Ovoz hozircha yoʻq. Muallif — Aleksandr Kim.","Trial version. No sound yet. Author — Alexander Kim.","Пробная версия. Звука пока нет. Автор — Александр Ким."));
 }
 document.addEventListener("click",function(e){
  var lp=e.target.closest("[data-lp]");if(lp){lang=lp.dataset.lp;RKI_LANG.set(lang);render();return}
  var lb=e.target.closest(".lang button");if(lb){lang=lb.dataset.l;RKI_LANG.set(lang);render()}
 });
 render();
}

/* «Предисловие» автора: PREFACE — строка, массив строк или {ru,uz,en}; пусто — блока нет */
function preface(lang,esc,nat){
 if(typeof PREFACE==="undefined"||!PREFACE)return "";
 var v=PREFACE,body="";
 var para=function(x){return typeof x==="string"?"<p>"+esc(x)+"</p>":(x&&typeof x==="object"?"<p>"+esc(x.uz!=null&&lang!=="ru"?nat(x.ru,x.uz,x.en):(x.ru||x.t||""))+"</p>":"")};
 if(typeof v==="string")body=v.split(/\n+/).map(para).join("");
 else if(Array.isArray(v))body=v.map(para).join("");
 else if(typeof v==="object")body=Array.isArray(v.items)?v.items.map(para).join(""):para(v);
 if(!body)return "";
 var title=lang==="uz"?"Soʻzboshi":lang==="en"?"Preface":"Предисловие";
 return '<div class="card pre" id="preface"><h2>'+title+'</h2>'+body+'</div>';
}

/* ======================================================================================================
   Урок
   ====================================================================================================== */
function run(L){
"use strict";
const ac=s=>String(s).replace(/([А-Яа-яЁё])'/g,"$1́");
const plain=s=>String(s).replace(/['́]/g,"");
const SK=L.storageKey||("rki-"+L.id);
let S={lang:"",tab:"teor",done:{},vocab:{},exf:[],exn:"",exq:false};
try{Object.assign(S,JSON.parse(localStorage.getItem(SK)||"{}"))}catch(e){}
{const g=RKI_LANG.get();S.lang=g||((S.lang==="uz"||S.lang==="en"||(S.lang==="ru"&&S.langSet))?S.lang:"");}   // старое "ru" без флага langSet и пусто = язык не выбран
const save=()=>{try{localStorage.setItem(SK,JSON.stringify(S))}catch(e){}};

/* ---------- сравнение ответов: без регистра, без «ё», без знаков препинания и ударения; латинские «двойники» читаем как русские ---------- */
const norm=s=>String(s).trim().toLowerCase().replace(/ё/g,"е").replace(/['́]/g,"").replace(/[.,!?;:«»"“”()—–]/g,"").replace(/\s+/g," ").trim();
const LAT={a:"а",c:"с",e:"е",k:"к",m:"м",o:"о",p:"р",t:"т",x:"х",y:"у",b:"в",h:"н"};
const cyr=s=>String(s).replace(/[a-z]/gi,ch=>LAT[ch.toLowerCase()]||ch);
const hasLat=s=>/[a-z]/i.test(String(s));
const norm2=s=>norm(cyr(s));
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const shufNI=n=>{const id=[...Array(n).keys()];let a=shuffle(id);for(let k=0;k<20&&n>1&&a.every((v,i)=>v===i);k++)a=shuffle(id);return a};
const rnd=a=>a[Math.floor(Math.random()*a.length)];
const sample=(a,n)=>shuffle(a).slice(0,n);
/* генератор случайных чисел с зерном (воспроизводимые наборы заданий) */
const rng=seed=>{let s=(seed>>>0)||1;return()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
const shR=(r,a)=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const pkR=(r,a)=>a[Math.floor(r()*a.length)];
const mkO=(r,o,right)=>{const s=shR(r,o);return {o:s,a:s.indexOf(right)}};          // перемешать варианты, найти верный

/* ---------- слова урока ---------- */
const V0=L.vocab||{};
const WORDS=V0.words||[];
const tl=w=>S.lang==="uz"?w[1]:w[2];                      // перевод слова на родном языке
const nat=(u,e,r)=>S.lang==="uz"?u:(S.lang==="ru"&&r!==undefined?r:e);
const stars=n=>"★".repeat(n)+"☆".repeat(5-n);
const P=w=>plain(w[0]);                                   // слово без знака ударения
const findW=id=>WORDS.find(w=>P(w)===id);
const idxW=id=>WORDS.findIndex(w=>P(w)===id);
const pl=(n,a,b,c)=>{const m=n%100,k=n%10;return n+" "+((m>10&&m<20)?c:k===1?a:(k>1&&k<5)?b:c)};
const CORESET=new Set((Array.isArray(V0.core)?V0.core:[]).map(x=>plain(x).toLowerCase()));
const HASCORE=CORESET.size>0;
const isCore=w=>CORESET.has(P(w).toLowerCase());
const sitOf=V0.sitOf||(w=>w[3]);
const SITS=V0.sits||[];
const sitN=i=>nat(V0.sitN&&V0.sitN[0]?V0.sitN[0][i]:SITS[i],V0.sitN&&V0.sitN[1]?V0.sitN[1][i]:SITS[i],SITS[i]);

/* ---------- ударения: знак ставится при показе (по словарю урока), исходники упражнений не меняются ---------- */
const STR=new Map();
if(L.stress){
 WORDS.forEach(w=>{if(/'/.test(w[0]))STR.set(P(w).toLowerCase(),w[0])});
 (L.stress.extra||[]).forEach(([k,v])=>STR.set(k,v));
}
// целые слова; слово, в котором уже есть знак, не трогаем
const stressify=s=>L.stress?String(s).replace(/[А-ЯЁа-яё́]{2,}/g,t=>{if(t.indexOf("́")>=0)return t;const a=STR.get(t.toLowerCase());if(!a)return t;const i=a.indexOf("'");return t.slice(0,i)+"́"+t.slice(i)}):String(s);
const fmt=s=>stressify(ac(esc(s)));
const fmtN=s=>ac(esc(s));                                 // без подстановки ударений (пропуски букв, задания на ударение, упражнения)
const fmtH=s=>stressify(ac(s));                           // строка уже HTML (например, с <b>)
const trF=(u,e,f)=>{const t=S.lang==="ru"?"":nat(u,e);return t?`<span class="tr">${(f||fmt)(t)}</span>`:""};   // перевод к русскому МАТЕРИАЛУ (родной язык)

/* ---------- метаязык: LL=0 — только родной; при LL>=1 перед родным текстом ставится русская строка ---------- */
const LLv=L.LL||0;
const MT=(ru,u,e,f)=>S.lang==="ru"&&ru?(f||fmt)(ru):(LLv>=1&&ru?`<span class="ru">${(f||fmt)(ru)}</span> `:"")+(f||fmt)(nat(u,e));
const BT=(ru,uz,en)=>MT(ru,uz,en);
const inl=BT;
const HD=(tag,cls,ru,uz,en)=>`<${tag}${cls?` class="${cls}"`:""}>${MT(ru,uz,en)}</${tag}>`;
const Y=(ru,uz,en)=>({ru,uz,en});
const I=(uz,en,ru)=>({n:[uz,en,ru]});
const yh=(y,f)=>{f=f||fmt;if(typeof y==="string")return f(y);return y.uz&&S.lang!=="ru"?f(nat(y.uz,y.en)):f(y.ru)};
const tabN=id=>{const x=TABS.find(y=>y[0]===id);return nat(x[2],x[3],x[1])};

/* ---------- слова-варианты ответов: рядом даём перевод ---------- */
const OPTTR=L.optTr||{},OPTN=L.optN||{};
const opH=(o,f)=>{f=f||fmt;if(S.lang==="ru")return f(o);if(OPTN[o])return esc(nat(OPTN[o][0],OPTN[o][1]));const t=OPTTR[o];return f(o)+(t?` <span class="o2">— ${esc(nat(t[0],t[1]))}</span>`:"")};

/* ---------- вопрос: строка, массив (строка + I(…)) или формат qu/qe/qm ---------- */
const qh=(q,F)=>{F=F||fmt;if(q==null||q==="")return "";const one=x=>x&&typeof x==="object"&&x.n?`<p class="qn">${esc(nat(x.n[0],x.n[1],x.n[2]))}</p>`:`<div class="q">${F(x)}</div>`;return Array.isArray(q)?q.map(one).join(""):one(q)};
const qHead=(q,F)=>q.qu!==undefined&&S.lang!=="ru"?`${q.qm?`<div class="q">${F(q.qm)}</div>`:""}<p class="qn">${(F===fmtN?fmt:F)(nat(q.qu,q.qe))}</p>`:(q.qu!==undefined?`<div class="q">${F(q.q)}</div>`:qh(q.q,F));
/* инструкция к заданию («Выберите правильный ответ.»): только там, где вопрос — русская строка */
const INS=Object.assign({
 choice:["Toʻgʻri javobni tanlang.","Choose the correct answer.","Выберите правильный ответ."],
 order:["Soʻzlarni toʻgʻri tartibga qoʻying.","Put the words in the right order.","Расставьте слова в правильном порядке."],
 type:["Javobni yozing.","Type the answer.","Впишите ответ."],
 many:["Bir nechta javob boʻlishi mumkin.","More than one answer is possible.","Возможно несколько ответов."],
 tr:["Tarjimani tanlang.","Choose the translation.","Выберите перевод."]
},L.ins||{});
const ins=k=>{const x=INS[k];return x?`<p class="ins">${esc(nat(x[0],x[1],x[2]))}</p>`:""};
const qIns=(q,k)=>q.qu!==undefined?(S.lang!=="ru"?"":ins(k)):(typeof q.q==="string"?ins(k):"");

/* ---------- экранная мини-клавиатура (L.keyboard={letters:[[Прописная,строчная,…]]}) или подсказка про русскую клавиатуру ---------- */
const KBM=!!(L.keyboard&&L.keyboard.letters);
let CAPS=false;
const KB=()=>KBM?`<div class="mkb" role="group" aria-label="${nat("Klaviatura","Keyboard","Клавиатура")}">${L.keyboard.letters.map(l=>{const c=CAPS?l[0]:l[1];return `<button class="mk" data-a="key" data-k="${c}">${c}</button>`}).join("")}<button class="mk ${CAPS?"on":""}" data-a="caps" aria-pressed="${CAPS}" aria-label="${nat("Bosh harf","Capital","Заглавная")}">⇧</button><button class="mk" data-a="bks" aria-label="${nat("Oʻchirish","Delete","Стереть")}">⌫</button></div><p class="kb">${MT("Нажимайте буквы на экране или печатайте на клавиатуре.","Harflarni ekranda bosing yoki klaviaturada yozing.","Tap the letters on the screen or type on the keyboard.")}</p>`
 :`<p class="kb">${esc(nat("Rus klaviaturasi kerak (telefon sozlamalarida «Русский» tilini qoʻshing).","You need the Russian keyboard (add «Русский» in the phone settings).","Нужна русская клавиатура."))}</p>`;
const latMsg=()=>KBM?MT("Вы набрали латинские буквы. Лучше включить русскую раскладку или нажимать буквы на экране.","Siz lotin harflarini yozdingiz. Rus klaviaturasini yoqing yoki ekrandagi harflarni bosing.","You typed Latin letters. Switch to the Russian layout or tap the letters on the screen.")
 :MT("Вы набрали латинские буквы. Включите русскую клавиатуру.","Siz lotin harflarini yozdingiz. Rus klaviaturasini yoqing.","You typed Latin letters. Switch on the Russian keyboard.");

/* ---------- иллюстрации: rki/img/index.json (alt по языку); <img loading=lazy>, riddle:true — alt="" (картинка-загадка) ---------- */
let IMGIDX=null;
const imgFile=key=>(L.scenes&&!Array.isArray(L.scenes)&&L.scenes[key])||("img/"+L.id+"/"+key+".svg");
const imgAlt=file=>{if(!IMGIDX)return "";const e=IMGIDX[file];return e&&e.alt?(e.alt[S.lang]||e.alt.en||""):""};
const img=(key,o)=>{o=o||{};const f=imgFile(key);return `<figure class="fig"><img class="pic" data-img="${esc(f)}"${o.riddle?' data-riddle="1"':""} src="${BASE+f}" width="800" height="520" loading="lazy" alt="${o.riddle?"":esc(imgAlt(f))}"></figure>`};
const fixAlts=()=>document.querySelectorAll("img[data-img]").forEach(i=>{i.alt=i.dataset.riddle?"":imgAlt(i.dataset.img)});
try{fetch(BASE+"img/index.json").then(r=>r.ok?r.json():null).then(j=>{if(!j)return;IMGIDX={};(j.images||[]).forEach(x=>{IMGIDX[x.file]=x});fixAlts()}).catch(()=>{})}catch(e){}

/* ---------- упражнения ---------- */
const ALL=[].concat(L.exercises||[]).sort((a,b)=>a.n-b.n);
const HASREQ=ALL.some(e=>e.req),HASCX=ALL.some(e=>e.cx);

/* ---------- публичные помощники для теории и генераторов ---------- */
const E={L,S,esc,ac,plain,norm,norm2,cyr,hasLat,shuffle,shufNI,rnd,sample,rng,shR,pkR,mkO,tl,nat,stars,P,findW,idxW,pl,
 WORDS,CORESET,HASCORE,isCore,SITS,sitN,stressify,fmt,fmtN,fmtH,trF,MT,BT,inl,HD,Y,I,yh,tabN,opH,qh,ins,img,ALL,
 BASE,
 preface:()=>preface(S.lang,esc,nat),
 TESTN:0};

/* ---------- генераторы урока ---------- */
const G=(typeof L._gen==="function"?L._gen(E):{})||{};
const TRN=Object.assign({modes:[],mixN:20},L.trainer||{},G.trainer||{});
const TEST=Object.assign({shuffle:false},L.test||{},G.test||{});
const TMODES=TEST.modes&&TEST.modes.length?TEST.modes:[{id:"lesson",build:TEST.build}];
const buildMode=id=>{const m=TMODES.find(x=>x.id===id)||TMODES[0];return m.build(E)};
let TR_ALL=TRN.build?TRN.build(E):[];
const MODES=TRN.modes;
const modeTasks=m=>m==="mix"?(TRN.mix?TRN.mix(E,TR_ALL):sample(TR_ALL,TRN.mixN)):shuffle(TR_ALL.filter(q=>q.g===m));
const cnt=m=>m==="mix"?TRN.mixN:TR_ALL.filter(q=>q.g===m).length;
E.TESTN=buildMode(TMODES[0].id).length;

/* канонический вид задания: тип t (choice, many, order, type, sort) */
const KMAP={one:"choice",many:"many",type:"type"};
function qOf(raw){
 let q=raw;
 if(q.qf)q=Object.assign({},q,q.qf());           // вопрос строится при показе: язык подсказок может меняться
 if(TRN.resolve)q=TRN.resolve(q,E)||q;           // задания «слово → перевод» и т. п. (свои типы урока)
 if(!q.t&&q.k)q=Object.assign({},q,{t:KMAP[q.k]});
 if(q.isTr&&!q.pl)q=Object.assign({},q,{pl:1});
 return q;
}

/* ---------- вкладки ---------- */
function drawTabs(){$("#tabs").innerHTML=TABS.map(t=>`<button role="tab" data-t="${t[0]}" aria-selected="${S.tab===t[0]}">${t[4]}<span>${esc(nat(t[2],t[3],t[1]))}</span></button>`).join("")}

/* ---------- теория: функция (E)=>html или массив блоков ---------- */
const bl=y=>y;   // блок: {h1|h2|h3|p|hint|goal|note|card|dialog|table|words|img|check|next|html}
function blocksHTML(arr){
 const T=y=>MT(y.ru,y.uz,y.en);
 return arr.map(b=>{
  if(typeof b==="string")return b;
  if(b.h1)return HD("h1","",b.h1.ru,b.h1.uz,b.h1.en);
  if(b.h2)return HD("h2","part",b.h2.ru,b.h2.uz,b.h2.en);
  if(b.h3)return HD("h3","",b.h3.ru,b.h3.uz,b.h3.en);
  if(b.p)return `<p>${typeof b.p==="string"?fmt(b.p):T(b.p)}</p>`;
  if(b.hint)return `<p class="hint">${T(b.hint)}</p>`;
  if(b.goal)return `<div class="goal">${b.title?`<b>${T(b.title)}.</b> `:""}${T(b.goal)}</div>`;
  if(b.note)return `<div class="note">${b.title?`<b>${T(b.title)}.</b> `:""}${T(b.note)}</div>`;
  if(b.card)return `<div class="card">${b.card.title?`<h3 style="margin-top:0">${T(b.card.title)}</h3>`:""}${b.card.lines.map(r=>`<p><span class="ru">${fmt(r[0])}</span>${trF(r[1],r[2])}</p>`).join("")}</div>`;
  if(b.dialog)return `<div class="card dlg">${b.dialog.map(r=>`<p><span class="who">${esc(r[0])}</span><span><span class="ru">${fmt(r[1])}</span>${trF(r[2],r[3])}</span></p>`).join("")}</div>`;
  if(b.table)return `<div class="card tw"><table>${b.table.head?`<tr>${b.table.head.map(h=>`<th>${T(h)}</th>`).join("")}</tr>`:""}${b.table.rows.map(r=>`<tr>${r.map(c=>typeof c==="string"?`<td class="ru">${fmt(c)}</td>`:`<td>${T(c)}</td>`).join("")}</tr>`).join("")}</table></div>`;
  if(b.words)return `<div class="card"><div class="wg">${(b.words==="core"&&HASCORE?WORDS.filter(isCore):WORDS).map(w=>`<div><b>${fmt(w[0])}</b>${S.lang==="ru"?"":`<i>${esc(tl(w))}</i>`}</div>`).join("")}</div></div>`;
  if(b.img)return img(b.img,{riddle:b.riddle});
  if(b.check)return `<ul class="check">${b.check.map(r=>`<li>${T(r)}</li>`).join("")}</ul>`;
  if(b.next)return `<ol>${b.next.map(r=>`<li>${T(r)}</li>`).join("")}</ol>`;
  if(b.html)return typeof b.html==="function"?b.html(E):b.html;
  return "";
 }).join("\n");
}
function teor(){
 const t=L.theory;
 if(typeof t==="function")return t(E);
 return Array.isArray(t)?blocksHTML(t):"";
}

/* ---------- словарь и карточки ---------- */
const today=()=>Math.floor(Date.now()/864e5);
const GAP=[0,1,3,7,16];
const vs=w=>S.vocab[P(w)]||null;
const stOf=w=>{const v=vs(w);return !v?"new":(v.b>=4?"done":"learn")};
let V={q:null,i:0,flip:false,dir:"ru",known:0,miss:0,open:null,find:""};
const NEWPER=V0.newPer||8;
function vStart(){
 const t=today();const due=WORDS.filter(w=>{const v=vs(w);return v&&v.d<=t&&v.b<4});
 const nw=WORDS.filter(w=>!vs(w));
 const nwo=[...nw.filter(isCore),...nw.filter(w=>!isCore(w))].slice(0,NEWPER);   // сначала основные слова
 const q=[...shuffle(due).slice(0,20),...nwo];
 if(!q.length){V.q=[];return}
 V.q=shuffle(q).map(w=>P(w));V.i=0;V.flip=false;V.known=0;V.miss=0;
}
function vAnswer(ok){
 const x=V.q[V.i];const t=today();const v=S.vocab[x]||{b:0,d:t};
 if(ok){v.b=Math.min(v.b+1,4);v.d=t+GAP[v.b];V.known++}
 else{v.b=1;v.d=t;V.miss++;V.q.push(x)}
 S.vocab[x]=v;save();V.i++;V.flip=false;
}
function voc(){
 const t=today();const total=WORDS.length;
 const nNew=WORDS.filter(w=>stOf(w)==="new").length,nDone=WORDS.filter(w=>stOf(w)==="done").length,nLearn=total-nNew-nDone;
 const nDue=WORDS.filter(w=>{const v=vs(w);return v&&v.d<=t&&v.b<4}).length;
 if(V.q){ // сессия карточек
  if(V.i>=V.q.length){return `<h1>${BT("Карточки","Kartochkalar","Flashcards")}</h1><div class="card"><div class="big">${V.known}</div><p>${MT(`Знаю: ${V.known} · Повторить: ${V.miss}. Слова вернутся в нужный день: через 1, 3, 7 и 16 дней.`,`Bilaman: ${V.known} · Takrorlash: ${V.miss}. Soʻzlar kerakli kuni qaytadi: 1, 3, 7 va 16 kundan keyin.`,`Known: ${V.known} · To repeat: ${V.miss}. The words come back on the right day: after 1, 3, 7 and 16 days.`)}</p><p><button class="btn" data-a="vstart">${BT(`Ещё ${NEWPER} слов`,`Yana ${NEWPER} ta soʻz`,`${NEWPER} more words`)}</button> <button class="btn sec" data-a="vexit">${BT("К словарю","Lugʻatga","To the words")}</button></p></div>`}
  const w=WORDS.find(w=>P(w)===V.q[V.i]);const front=V.dir==="ru"?`<div class="vword">${fmt(w[0])}</div>`:`<div class="vword v2">${esc(tl(w))}</div>`;
  const back=V.dir==="ru"?`<div class="vword v2">${esc(tl(w))}</div>`:`<div class="vword">${fmt(w[0])}</div>`;
  const ext=V0.card?V0.card(w,E):"";
  return `<h1>${BT("Карточки","Kartochkalar","Flashcards")}</h1><div class="meta"><span>${esc(nat(`Kartochka ${V.i+1} / ${V.q.length}`,`Card ${V.i+1} of ${V.q.length}`,`Карточка ${V.i+1} из ${V.q.length}`))}</span><span>${esc(nat(`Bilaman: ${V.known}`,`Known: ${V.known}`,`Знаю: ${V.known}`))}</span></div><div class="bar"><i style="width:${V.i/V.q.length*100}%"></i></div>
  <div class="card vcard">${front}${V.flip?`<hr style="border:0;border-top:1px solid var(--sep);margin:14px 0">${back}${ext}`:""}</div>
  <p>${V.flip?`<button class="btn sec" data-a="vno">${BT("Не знаю","Bilmayman","I don't know")}</button> <button class="btn" data-a="vyes">${BT("Знаю","Bilaman","I know")}</button>`:`<button class="btn" data-a="vflip">${BT("Показать","Koʻrsatish","Show")}</button>`} <button class="btn sec" data-a="vexit">${BT("Выйти","Chiqish","Exit")}</button></p>`}
 const f=norm(V.find);
 const stName={learn:nat("oʻrganmoqda","learning","учу"),done:nat("oʻrganilgan","learned","выучено")};
 const coreTag=w=>isCore(w)?`<span class="tag core">${nat("asosiy","core","основное")}</span>`:(V0.extraTag&&HASCORE?`<span class="tag">${nat("qoʻshimcha","extra","дополнительное")}</span>`:"");
 const hit=w=>!f||[P(w),tl(w)].concat(V0.search?V0.search(w,E):[]).some(x=>norm(x).includes(f));
 const list=SITS.map((s,i)=>{let ws=WORDS.filter(w=>sitOf(w)===i&&hit(w));if(!ws.length)return"";
  if(V0.coreFirst&&HASCORE)ws=[...ws.filter(isCore),...ws.filter(w=>!isCore(w))];
  return `<h3>${esc(sitN(i))} <span class="tr" style="display:inline">${ws.length}</span></h3><div class="card vlist">${ws.map(w=>`<div class="vrow" data-a="vopen" data-w="${P(w)}"><span class="vru">${fmt(w[0])}</span><span class="vtr">${S.lang==="ru"?"":esc(tl(w))}</span>${coreTag(w)}${V0.tags?V0.tags(w,E):""}${stOf(w)!=="new"?`<span class="tag st ${stOf(w)}">${stName[stOf(w)]}</span>`:""}${V.open===P(w)&&V0.example?`<div class="vex ru">${V0.example(w,E)}</div>`:""}</div>`).join("")}</div>`}).join("");
 return `<h1>${BT("Словарь урока","Dars lugʻati","Lesson words")}</h1>
 <div class="goal">${MT(`<b>Слов: ${total}.</b>${HASCORE?` Основных: ${CORESET.size}.`:""} Новых ${nNew} · учу ${nLearn} · выучено ${nDone}${nDue?` · на повторение сегодня ${nDue}`:""}.`,`<b>${total} ta soʻz.</b>${HASCORE?` Asosiylari: ${CORESET.size}.`:""} Yangi ${nNew} · oʻrganilmoqda ${nLearn} · oʻrganilgan ${nDone}${nDue?` · bugun takrorlash: ${nDue}`:""}.`,`<b>${total} words.</b>${HASCORE?` Core: ${CORESET.size}.`:""} New ${nNew} · learning ${nLearn} · learned ${nDone}${nDue?` · to repeat today: ${nDue}`:""}.`,h=>h)}
 <span class="tr" style="display:block">${MT("Карточка показывает слово, потом перевод. «Знаю» — слово вернётся через 1, 3, 7 и 16 дней.","Kartochka avval soʻzni, keyin tarjimani koʻrsatadi. «Bilaman» — soʻz 1, 3, 7 va 16 kundan keyin qaytadi.","A card shows the word first, then the translation. «I know» — the word comes back after 1, 3, 7 and 16 days.")}</span></div>
 <p><button class="btn" data-a="vstart">${BT("Учить","Oʻrganish","Learn")}</button> <button class="btn sec" data-a="vdir">${V.dir==="ru"?BT("Показывать сначала перевод","Avval tarjimani koʻrsatish","Show translation first"):BT("Показывать сначала русское слово","Avval ruscha soʻzni koʻrsatish","Show the Russian word first")}</button></p>
 <p class="hint">${MT(`Учить: ${pl(NEWPER,"новое слово","новых слова","новых слов")} за раз${HASCORE?" — сначала основные":""}. Сейчас карточка начинается ${V.dir==="ru"?"с русского слова":"с перевода"}.`,`Bir martada ${NEWPER} ta yangi soʻz${HASCORE?" — avval asosiylari":""}. Hozir kartochka ${V.dir==="ru"?"ruscha soʻzdan":"tarjimadan"} boshlanadi.`,`${NEWPER} new words at a time${HASCORE?" — core words first":""}. Now a card starts with ${V.dir==="ru"?"the Russian word":"the translation"}.`)}</p>
 <input class="txt" style="max-width:100%" data-a="vfind" id="vfind" placeholder="${nat("Soʻz yoki tarjima boʻyicha qidirish","Search by word or translation","Поиск по слову или переводу")}" value="${esc(V.find)}" aria-label="${nat("Qidiruv","Search","Поиск")}">${list}`;
}

/* ---------- тренажёр ---------- */
let T=null;
const rfmt=q=>q.ns?fmtN:fmt;
const hintHTML=q=>q.hi!=null?`<p class="hint">${esc(nat("Maslahat — tarjima:","Hint — the translation:","Подсказка — перевод:"))} <b>${esc(tl(WORDS[q.hi]))}</b></p>`:"";
const maxLen=q=>Math.max(...q.a.map(x=>String(x).length));
const KT=L.cats||["Кто","Что"];
const rightH=(q,F,r)=>OPTN[r]&&S.lang!=="ru"?esc(nat(OPTN[r][0],OPTN[r][1])):((q.t==="choice"&&q.pl)?esc(r):F(r));
function qBody(q,o,st){ // общий показ вопроса (тренажёр и тест)
 const F=rfmt(q);let body="",ready=false;
 const pas=q.p?`<div class="card ru pas">${fmt(q.p)}</div>`:"";
 if(q.t==="choice"||q.t==="many"){
  const cor=j=>q.t==="many"?q.a.includes(j):j===(q.a===null||q.a===undefined?q.o.indexOf(q.right):q.a);
  const items=st.opt?st.opt:q.o.map((_,j)=>j);
  body=`${pas}${qIns(q,q.tr?"tr":q.t==="many"?"many":"choice")}${qHead(q,F)}<div class="opts">${items.map(j=>`<button class="opt ${o.res?(cor(j)?"ok":(o.sel.includes(j)?"bad":"")):(o.sel.includes(j)?"sel":"")}" data-a="${st.pick}" data-j="${j}">${q.pl?esc(q.o[j]):opH(q.o[j],F)}</button>`).join("")}</div>`;ready=o.sel.length>0}
 else if(q.t==="sort"){
  const cats=q.cats||KT;
  body=`${qHead(q,fmt)}`+q.items.map((it,j)=>{const c=o.sorted[j];const cls=o.res?(c===it[1]?"ok":"bad"):"";return `<div class="sortrow ${cls}"><span class="w">${fmt(it[0])}</span>${cats.map((k,m)=>`<button class="${c===m?"sel":""}" data-a="srt" data-j="${j}" data-m="${m}" ${o.res?"disabled":""}>${k}?</button>`).join("")}</div>`}).join("");ready=Object.keys(o.sorted).length===q.items.length}
 else if(q.t==="order"){
  body=`${qIns(q,"order")}${qHead(q,fmt)}${hintHTML(q)}<div class="ans">${o.ord.map(j=>`<button class="chip" data-a="unord" data-j="${j}" ${o.res?"disabled":""}>${fmt(q.w[j])}</button>`).join("")}</div><div class="chips">${o.pool.map(j=>`<button class="chip ${o.ord.includes(j)?"used":""}" data-a="ord" data-j="${j}" ${o.ord.includes(j)||o.res?"disabled":""}>${fmt(q.w[j])}</button>`).join("")}</div>`;ready=o.ord.length===q.w.length}
 else if(q.t==="type"){
  body=`${qIns(q,"type")}${qHead(q,F)}${hintHTML(q)}<input class="txt" id="tin"${KBM?` inputmode="none" maxlength="${maxLen(q)}"`:""} autocomplete="off" autocapitalize="off" spellcheck="false" value="${esc(o.val)}" ${o.res?"disabled":""} aria-label="${nat("Javob","Answer","Ответ")}">${KBM&&o.res?"":KB()}`;ready=o.val.trim().length>0}
 return {body,ready};
}
function checkQ(q,o){
 let ok=false,right="",lat=false;
 if(q.t==="choice"){const c=q.a===null||q.a===undefined?q.o.indexOf(q.right):q.a;ok=o.sel[0]===c;right=q.o[c]}
 else if(q.t==="many"){ok=o.sel.length===q.a.length&&q.a.every(j=>o.sel.includes(j));right=q.a.map(j=>q.o[j]).join(", ")}
 else if(q.t==="sort"){ok=q.items.every((it,j)=>o.sorted[j]===it[1])}
 else if(q.t==="order"){const s=o.ord.map(j=>q.pl?q.pl[j]:q.w[j]).join(q.join==null?" ":q.join);const A=[].concat(q.a);ok=A.some(a=>norm(a)===norm(s));right=A[0]+(q.end||"")}
 else if(q.t==="type"){ok=q.a.map(norm).includes(norm2(o.val));right=q.a[0];lat=hasLat(o.val)}
 return {ok,right:ok?"":right,lat};
}
const resultMsg=good=>good?MT("Хорошо! Идите дальше.","Yaxshi! Davom eting.","Good! Go on."):MT("Повторите слова и теорию, потом ещё раз.","Soʻzlar va nazariyani takrorlang, keyin yana urinib koʻring.","Repeat the words and the theory, then try again.");
const OKH=ok=>esc(ok?nat("Toʻgʻri","Correct","Верно"):nat("Notoʻgʻri","Wrong","Неверно"));
const fbHTML=(q,res,showRight)=>{const F=rfmt(q);return `<div class="fb ${res.ok?"ok":"bad"}"><b>${OKH(res.ok)}</b>${res.right&&showRight&&!q.nr?`${inl("Правильно:","Toʻgʻrisi:","Correct:")} <span class="ru">${rightH(q,F,res.right)}</span><br>`:""}${yh(q.why,F)}${res.lat?`<br>${latMsg()}`:""}</div>`};
function tMenu(){return `<h1>${BT("Тренажёр","Trenajyor","Trainer")}</h1><p class="hint">${MT(`Начните с «Микса» — ${TRN.mixN} заданий${TRN.mixAll?" из всех тем":" "+"в случайном порядке"}. В темах задания идут подряд.`,`«Aralash» dan boshlang — ${TRN.mixN} ta topshiriq${TRN.mixAll?" barcha mavzulardan":" tasodifiy tartibda"}. Mavzularda topshiriqlar ketma-ket keladi.`,`Start with «Mix» — ${TRN.mixN} tasks${TRN.mixAll?" from all topics":" in random order"}. In a topic the tasks go one after another.`)}</p><div class="opts">${MODES.map(m=>`<button class="opt" data-a="tmode" data-m="${m[0]}">${esc(nat(m[2],m[3],m[1]))} <span class="tr" style="display:inline">· ${cnt(m[0])}</span></button>`).join("")}</div>`}
function tStart(m){T={m,list:modeTasks(m),i:0,ok:0,res:null,sel:[],ord:[],val:"",sorted:{},init:0}}
function tView(){
 if(!T)return tMenu();
 const n=T.list.length;
 if(T.i>=n){const pct=Math.round(T.ok/n*100);S.done.trn=Math.max(S.done.trn||0,pct);save();
  return `<h1>${BT("Тренажёр","Trenajyor","Trainer")}</h1><div class="card"><div class="big">${T.ok} / ${n}</div><p>${resultMsg(pct>=80)}</p><p><button class="btn" data-a="trs">${BT("Ещё раз","Yana bir marta","Again")}</button> <button class="btn sec" data-a="trm">${BT("Темы","Mavzular","Topics")}</button> <button class="btn sec" data-go="exr">${BT("К упражнениям","Mashqlarga","To exercises")}</button></p></div>`}
 const q=qOf(T.list[T.i]);
 if(q.t==="order"&&!T.init){T.pool=shufNI(q.w.length);T.init=1}
 const {body,ready}=qBody(q,T,{pick:"pick"});
 const fb=T.res?fbHTML(q,T.res,true):"";
 const btn=T.res?`<button class="btn" data-a="next">${T.i===n-1?BT("Результат","Natija","Result"):BT("Дальше","Keyingi","Next")}</button>`:`<button class="btn" data-a="chk" ${ready?"":"disabled"}>${BT("Проверить","Tekshirish","Check")}</button>`;
 return `<h1>${BT("Тренажёр","Trenajyor","Trainer")}</h1><div class="meta"><span>${esc(nat(`Topshiriq ${T.i+1} / ${n}`,`Task ${T.i+1} of ${n}`,`Задание ${T.i+1} из ${n}`))}</span><span>${esc(nat(`Toʻgʻri: ${T.ok}`,`Correct: ${T.ok}`,`Верно: ${T.ok}`))}</span></div><div class="bar"><i style="width:${T.i/n*100}%"></i></div><div class="card">${body}${fb}<p>${btn} <button class="btn sec" data-a="trm">${BT("Темы","Mavzular","Topics")}</button></p></div>`;
}
function tCheck(){const q=qOf(T.list[T.i]);const r=checkQ(q,T);if(r.ok)T.ok++;T.res=r}

/* ---------- упражнения в тетрадь ---------- */
function parseNums(s){const set=new Set();String(s).split(/[,;\s]+/).forEach(p=>{const m=p.match(/^(\d+)(?:[–-](\d+))?$/);if(m){const a=+m[1],b=+(m[2]||m[1]);for(let i=a;i<=b&&i<500;i++)set.add(i)}});return set}
function skipNums(){const have=new Set(ALL.map(e=>e.n));const max=Math.max(...have);const miss=[];for(let i=1;i<=max;i++)if(!have.has(i))miss.push(i);return miss}
const REQT=r=>r?nat("majburiy","required","обязательно"):nat("ixtiyoriy","optional","по желанию");
const GN=L.gn||{};
const SAMPLE=L.sample||["Namuna javob:","Sample answer:"];
const OVR=L.ovr||{};
// поле упражнения с учётом переопределения OVR (родной язык / русский материал)
const ovf=(e,f,d)=>{if(S.lang==="ru")return d;const o=OVR[e.n];if(!o||o[f]===undefined)return d;const v=o[f];return (v&&typeof v==="object"&&!Array.isArray(v)&&v.uz!==undefined)?nat(v.uz,v.en):v};
function exIntro(ctx){
 if(L.exIntro)return L.exIntro(E,ctx);
 return `<p>${MT(`${ALL.length} упражнений. ${HASREQ?`Обязательных — ${ctx.nR} (≈ ${ctx.mR} минут), остальные — по желанию. `:""}Выполняйте письменно. Ключ — под каждым. Звёзды — сложность (★ — самое лёгкое). Задали по номеру? Впишите: 1–2, 10.`,`${ALL.length} ta mashq. ${HASREQ?`Majburiy — ${ctx.nR} ta (≈ ${ctx.mR} daqiqa), qolganlari — ixtiyoriy. `:""}Daftarga yozma bajaring. Har birining tagida kalit bor. Yulduzchalar — murakkablik (★ — eng oson). Raqam boʻyicha berilganmi? Yozing: 1–2, 10.`,`${ALL.length} exercises. ${HASREQ?`Required — ${ctx.nR} (≈ ${ctx.mR} minutes), the others are optional. `:""}Do them in writing. A key is under each one. Stars show difficulty (★ is the easiest). Given by number? Type: 1–2, 10.`)}</p>`;
}
function exr(){
 const nums=parseNums(S.exn);const sf=S.exf||[];
 const list=ALL.filter(e=>(!nums.size||nums.has(e.n))&&(!sf.length||sf.includes(e.st)||(sf.includes(0)&&e.cx))&&(!S.exq||e.req));
 const chips=[1,2,3,4,5].map(i=>`<button class="chip ${sf.includes(i)?"sel":""}" data-a="exf" data-s="${i}">${"★".repeat(i)}</button>`).join("")
  +(HASCX?`<button class="chip ${sf.includes(0)?"sel":""}" data-a="exf" data-s="0">${nat("murakkab","complex","комплексное")}</button>`:"")
  +(HASREQ?`<button class="chip ${S.exq?"sel":""}" data-a="exq">${esc(nat("majburiy","required","обязательно"))}</button>`:"");
 const miss=skipNums();
 const nR=ALL.filter(e=>e.req).length,mR=ALL.filter(e=>e.req).reduce((a,e)=>a+(e.min||0),0);
 const sp=L.special||{};
 const body=list.map(e=>{
  const F=fmtN;            // знаки ударения уже стоят в данных упражнений: подстановку не применяем
  const nl=s=>F(s).replace(/\\n|\n/g,"<br>");
  let it0=ovf(e,"items",e.items);
  if(typeof it0==="string"&&sp[it0])it0=sp[it0](E);
  const li=(i,k)=>`<li class="ru">${e.iu&&S.lang!=="ru"?F(nat(e.iu[k],e.ie[k])):nl(i)}</li>`;
  const self=Array.isArray(it0)&&it0.length&&it0.every(i=>/^\d+[).]\s/.test(String(i)));   // номера уже в тексте пунктов
  const items=e.cols?`<div class="cols2">${e.cols.map(c=>`<ul>${c.map(i=>`<li class="ru">${nl(i)}</li>`).join("")}</ul>`).join("")}</div>`:(it0&&it0.length?`<ol${self?' class="self"':""}>${it0.map(li).join("")}</ol>`:"");
  const solo=(e.fmt==="pair"&&e.solo)?`<p class="solo">${F(nat(e.solo.uz,e.solo.en,e.solo.ru))}</p>`:"";
  const task=ovf(e,"task",nat(e.tu,e.te,e.task));
  const mat=ovf(e,"mat","");
  const obr=ovf(e,"obr",e.ou&&S.lang!=="ru"?nat(e.ou,e.oe):e.obr);
  let key=ovf(e,"key",e.key),klab="",kcls=(L.keyRu||!(OVR[e.n]&&OVR[e.n].key))?"ru":"";
  const sm=/^Образец ответа[^:.]{0,20}[:.]\s*|^Образец[:.]\s*/;if(S.lang!=="ru"&&typeof key==="string"&&sm.test(key)){key=key.replace(sm,"");klab=`<b>${esc(nat(SAMPLE[0],SAMPLE[1]))}</b> `}
  const ku=ovf(e,"ku",nat(e.ku,e.ke,""));
  const gname=GN[e.g]?nat(GN[e.g][0],GN[e.g][1],e.g):e.g;
  const chk=e.check?e.check.map((c,k)=>nat(e.cu&&e.cu[k]!=null?e.cu[k]:c,e.ce&&e.ce[k]!=null?e.ce[k]:c,c)):null;
  return `<div class="ex"><h3>№ ${e.n} <span class="stars">${stars(e.st)}</span> <span class="tag">${esc(gname)}</span>${HASREQ?` <span class="tag ${e.req?"req":""}">${esc(REQT(e.req))}</span>`:""}${e.cx?` <span class="tag">${nat("murakkab","complex","комплексное")}</span>`:""}${e.fmt?` <span class="tag">${e.fmt==="oral"?nat("ogʻzaki","spoken","устно"):nat("juftlikda","in pairs","в паре")}</span>`:""}</h3><p>${nl(task)}</p>${mat?`<div class="mat">${nl(mat)}</div>`:""}${obr?`<div class="obr">${esc(nat("Namuna","Model","Образец"))}: ${nl(obr)}</div>`:""}${items}${chk?`<p>${esc(nat("Oʻzingizni tekshiring:","Check yourself:","Проверьте себя:"))}</p><ul class="check">${chk.map(c=>`<li>${F(c)}</li>`).join("")}</ul>`:""}${e.fmt?`<p class="hint">${MT("Автоматической проверки нет: сверьте с образцом и чек-листом.","Avtomatik tekshiruv yoʻq: namuna va roʻyxat bilan solishtiring.","There is no automatic check: compare with the model and the checklist.")}</p>`:""}${solo}<details class="key"><summary>${BT("Проверить по ключу","Kalit bilan tekshirish","Check with the key")}</summary><div>${klab}<span class="${kcls}">${nl(key)}</span>${ku?`<span class="tr">${F(ku)}</span>`:""}</div></details></div>`}).join("");
 return `<h1>${BT("Упражнения в тетрадь","Daftarga mashqlar","Exercises for your notebook")}</h1>${exIntro({nR,mR})}
 <div class="chips">${chips}</div><input class="txt" style="max-width:220px" id="exn" placeholder="${nat("№ (masalan, 1–2, 10)","№ (for example 1–2, 10)","№ (например, 1–2, 10)")}" value="${esc(S.exn||"")}" aria-label="${nat("Mashq raqamlari","Exercise numbers","Номера упражнений")}">
 <p class="tr" style="display:block">${esc(nat(`Koʻrsatilgan: ${list.length}`,`Shown: ${list.length}`,`Показано: ${list.length}`))}${miss.length?` · ${esc(nat(`${miss.join(", ")}-raqamlar ataylab oʻtkazib yuborilgan: raqamlar qayta ishlatilmaydi.`,`Numbers ${miss.join(", ")} are skipped on purpose: numbers are never reused.`,`Номера ${miss.join(", ")} пропущены намеренно: номера не используются повторно.`))}`:""}</p>${body||`<div class="card">${MT("Нет упражнений по этому фильтру.","Bu filtr boʻyicha mashq yoʻq.","No exercises for this filter.")}</div>`}`;
}

/* ---------- тест ---------- */
let TE=[],TS=null;
const tmodeOf=id=>TMODES.find(x=>x.id===id)||TMODES[0];
function ts0(m){m=m||(TS&&TS.mode)||TMODES[0].id;TE=buildMode(m);TS={mode:m,i:0,pts:0,res:null,sel:[],ord:[],val:"",wrong:[],opt:TE.map(raw=>{const q=qOf(raw);return (TEST.shuffle&&q.o)?shuffle(q.o.map((_,j)=>j)):null})}}
function tsView(){
 if(!TS)ts0();const n=TE.length;const md=tmodeOf(TS.mode);
 const title=TEST.title?MT(TEST.title.ru,TEST.title.uz,TEST.title.en):BT("Тест","Test","Test");
 if(TS.i>=n){const p=TS.pts/n*100;const g=p>=90?5:p>=75?4:p>=50?3:2;if(md.record!==false){S.done.tst=Math.max(S.done.tst||0,g);save()}
  const msg=g>=4?["Урок сдан.","Dars topshirildi.","Lesson passed."]:g===3?["Хорошо. Повторите ошибки и попробуйте ещё раз.","Yaxshi. Xatolarni takrorlang va yana urinib koʻring.","Good. Review your mistakes and try again."]:["Повторите урок и попробуйте снова.","Darsni takrorlang va yana urinib koʻring.","Repeat the lesson and try again."];
  const wr=TS.wrong.length?`<h3>${esc(nat("Nimani takrorlash kerak","What to review","Что повторить"))}</h3><ul>${TS.wrong.slice(0,8).map(q=>`<li>${yh(qOf(q).why)}</li>`).join("")}</ul>`:"";
  return `<h1>${title}</h1><div class="card"><div class="big">${g}</div><p>${MT(`Верно ${TS.pts} из ${n} (${Math.round(p)} %).`,`Toʻgʻri: ${TS.pts} / ${n} (${Math.round(p)} %).`,`Correct: ${TS.pts} of ${n} (${Math.round(p)} %).`)}</p><p>${MT(msg[0],msg[1],msg[2])}</p>${wr}<p><button class="btn" data-a="tsr">${BT("Ещё раз","Yana bir marta","Again")}</button> <button class="btn sec" data-go="teor">${BT("К теории","Nazariyaga","To the theory")}</button></p></div>`}
 const q=qOf(TE[TS.i]);
 if(q.t==="order"&&!TS.init){TS.pool=shufNI(q.w.length);TS.init=1}
 const {body,ready}=qBody(q,TS,{pick:"tpick",opt:TS.opt[TS.i]});
 const sw=TMODES.length>1?`<p class="mode">${TMODES.map(x=>`<button class="btn ${x.id===TS.mode?"":"sec"}" data-a="tmode" data-m="${x.id}">${BT(x.label.ru,x.label.uz,x.label.en)}</button>`).join(" ")}</p>`:"";
 const note=md.note?`<p class="hint">${MT(md.note.ru,md.note.uz,md.note.en)}</p>`:"";
 const meta=md.meta||{ru:"без подсказок до ответа",uz:"javobgacha maslahatsiz",en:"no hints before the answer"};
 const fb=TS.res?fbHTML(q,TS.res,q.t==="type"):"";
 const btn=TS.res?`<button class="btn" data-a="tnext">${TS.i===n-1?BT("Результат","Natija","Result"):BT("Дальше","Keyingi","Next")}</button>`:`<button class="btn" data-a="tchk" ${ready?"":"disabled"}>${BT("Ответить","Javob berish","Answer")}</button>`;
 return `<h1>${title}</h1>${sw}${note}<div class="meta"><span>${esc(nat(`Savol ${TS.i+1} / ${n}`,`Question ${TS.i+1} of ${n}`,`Вопрос ${TS.i+1} из ${n}`))}</span><span>${inl(meta.ru,meta.uz,meta.en)}</span></div><div class="bar"><i style="width:${TS.i/n*100}%"></i></div><div class="card">${body}${fb}<p>${btn}</p></div>`;
}
function tsCheck(){const q=qOf(TE[TS.i]);const r=checkQ(q,TS);if(r.ok)TS.pts++;else TS.wrong.push(TE[TS.i]);TS.res=r}

/* ---------- отрисовка и события ---------- */
const subTxt=()=>L.sub?nat(L.sub.uz,L.sub.en,L.sub.ru):"";
function render(keepFocus){
 const chosen=S.lang==="uz"||S.lang==="en"||S.lang==="ru";
 document.documentElement.lang=chosen?S.lang:"en";
 document.querySelectorAll(".lang button").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.l===S.lang)));
 const tb=document.querySelector(".tabbar");
 if(!chosen){if(tb)tb.style.display="none";$("#tabs").innerHTML="";$("#crumb").innerHTML="";$("#foot").innerHTML="";$("#oldsub").textContent="";$("#app").innerHTML=RKI_LANG.pickerHTML();return}
 if(tb)tb.style.display="";
 drawTabs();
 $("#oldsub").textContent=subTxt();
 const cr=$("#crumb");if(cr)cr.textContent=L.crumb?nat(L.crumb.uz,L.crumb.en,L.crumb.ru):"";
 const ft=$("#foot");
 if(ft){
  const lk=(L.links||[]).map(x=>`<a href="${x.href}">${esc(nat(x.uz,x.en,x.ru))}</a>`).concat([`<a href="${BASE}index.html">${esc(nat("Barcha darslar","All lessons","Все уроки"))}</a>`]);
  ft.innerHTML=`${L.foot?esc(nat(L.foot.uz,L.foot.en,L.foot.ru)):""} ${esc(nat("Muallif — Aleksandr Kim.","Author — Alexander Kim.","Автор — Александр Ким."))}<br>${lk.join(" · ")}`;
 }
 const v={teor,voc,trn:tView,exr,tst:tsView}[S.tab];
 $("#app").innerHTML=v();
 fixAlts();
 const inp=keepFocus&&($("#vfind")||$("#exn"));
 if(inp){inp.focus();const l=inp.value.length;try{inp.setSelectionRange(l,l)}catch(e){}}
 else{const ti=$("#tin");if(ti&&!ti.disabled&&!/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)){try{ti.focus({preventScroll:true})}catch(e){}}}
}
function go(t){S.tab=t;save();history.replaceState(null,"","#"+t);render();window.scrollTo(0,0)}
const curQ=()=>{const o=S.tab==="trn"?T:(S.tab==="tst"?TS:null);if(!o||o.res)return null;const raw=S.tab==="trn"?(T.list&&T.list[T.i]):(TE&&TE[TS.i]);if(!raw)return null;return {o,q:qOf(raw)}};
const setBtn=v=>{const bt=document.querySelector('[data-a="chk"],[data-a="tchk"]');if(bt)bt.disabled=!v.trim()};
function addCh(o,q,ch){if(o.val.length>=maxLen(q))return;o.val+=ch}
function keyIn(a,k){const c=curQ();if(!c||c.q.t!=="type")return;const {o,q}=c;if(a==="bks")o.val=o.val.slice(0,-1);else addCh(o,q,k);const wasCaps=CAPS;if(a==="key")CAPS=false;if(wasCaps&&!CAPS){render(false);return}const inp=$("#tin");if(inp)inp.value=o.val;setBtn(o.val)}
document.addEventListener("click",e=>{
 const lp=e.target.closest("[data-lp]");if(lp){S.lang=lp.dataset.lp;S.langSet=true;RKI_LANG.set(S.lang);save();render();return}
 const lb=e.target.closest(".lang button");if(lb){S.lang=lb.dataset.l;S.langSet=true;RKI_LANG.set(S.lang);save();render();return}
 const tb=e.target.closest("#tabs button");if(tb){go(tb.dataset.t);return}
 const g=e.target.closest("[data-go]");if(g){go(g.dataset.go);return}
 const b=e.target.closest("[data-a]");if(!b||b.tagName==="INPUT")return;
 const a=b.dataset.a,j=+b.dataset.j;
 if(KBM&&(a==="key"||a==="bks")){keyIn(a,b.dataset.k);return}
 if(KBM&&a==="caps"){CAPS=!CAPS;render(false);return}
 if(S.tab==="voc"){
  if(a==="vstart"){vStart()}else if(a==="vexit"){V.q=null}else if(a==="vflip"){V.flip=true}
  else if(a==="vyes"){vAnswer(true)}else if(a==="vno"){vAnswer(false)}
  else if(a==="vdir"){V.dir=V.dir==="ru"?"tr":"ru"}
  else if(a==="vopen"){V.open=V.open===b.dataset.w?null:b.dataset.w}
  render(false);
 }else if(S.tab==="exr"){
  if(a==="exf"){const s=+b.dataset.s;S.exf=(S.exf||[]).includes(s)?S.exf.filter(x=>x!==s):[...(S.exf||[]),s];save();render(false)}
  else if(a==="exq"){S.exq=!S.exq;save();render(false)}
 }else if(S.tab==="trn"){
  if(a==="tmode"){tStart(b.dataset.m)}
  else if(a==="trs"){tStart(T.m)}
  else if(a==="trm"){T=null}
  else if(a==="pick"&&!T.res){T.sel=[j]}
  else if(a==="srt"&&!T.res){T.sorted[j]=+b.dataset.m}
  else if(a==="ord"&&!T.res){T.ord.push(j)}
  else if(a==="unord"&&!T.res){T.ord=T.ord.filter(x=>x!==j)}
  else if(a==="chk"){tCheck()}
  else if(a==="next"){T.i++;T.res=null;T.sel=[];T.ord=[];T.val="";T.sorted={};T.init=0}
  render(false);
 }else if(S.tab==="tst"){
  if(a==="tsr"){ts0()}
  else if(a==="tmode"){ts0(b.dataset.m)}
  else if(a==="tpick"&&!TS.res){const q=qOf(TE[TS.i]);if(q.t==="many")TS.sel=TS.sel.includes(j)?TS.sel.filter(x=>x!==j):[...TS.sel,j];else TS.sel=[j]}
  else if(a==="ord"&&!TS.res){TS.ord.push(j)}
  else if(a==="unord"&&!TS.res){TS.ord=TS.ord.filter(x=>x!==j)}
  else if(a==="tchk"){tsCheck()}
  else if(a==="tnext"){TS.i++;TS.res=null;TS.sel=[];TS.ord=[];TS.val="";TS.init=0}
  render(false);
 }
});
document.addEventListener("input",e=>{
 const id=e.target.id;
 if(id==="vfind"){V.find=e.target.value;render(true);return}
 if(id==="exn"){S.exn=e.target.value;save();render(true);return}
 if(id!=="tin")return;
 if(S.tab==="trn"){T.val=e.target.value}else if(S.tab==="tst"){TS.val=e.target.value}
 setBtn(e.target.value);
});
document.addEventListener("keydown",e=>{
 if(e.key==="Enter"&&e.target.id==="tin"){const bt=document.querySelector('[data-a="chk"]:not([disabled]),[data-a="tchk"]:not([disabled])');if(bt)bt.click();return}
 if(!KBM||e.ctrlKey||e.metaKey||e.altKey||e.target.tagName==="INPUT"||e.target.tagName==="BUTTON"&&e.key==="Enter")return;
 const c=curQ();if(!c||c.q.t!=="type")return;
 if(e.key==="Backspace"){e.preventDefault();keyIn("bks");return}
 if(e.key.length===1&&/[A-Za-zЁёА-я]/.test(e.key)){e.preventDefault();addCh(c.o,c.q,e.key);const inp=$("#tin");if(inp)inp.value=c.o.val;setBtn(c.o.val)}
});

shell();
const h=location.hash.slice(1);if(["teor","voc","trn","exr","tst"].includes(h))S.tab=h;
/* отладка и автопроверки (Playwright): window.__rki */
window.__rki=Object.assign({E,L,G,ALL,WORDS,qOf,checkQ,setLang:l=>{S.lang=l},get S(){return S},get TR_ALL(){return TR_ALL},
 buildTR:(...a)=>TRN.build(E,...a),buildTE:(m,...a)=>tmodeOf(m).build(E,...a),testModes:()=>TMODES.map(x=>x.id),modeTasks,render},G.debug||{});
render();
}   // run

function boot(){
 if(!document.querySelector('link[href$="engine.css"]')){var lk=document.createElement("link");lk.rel="stylesheet";lk.href=ENGINE+"engine.css";document.head.appendChild(lk)}   // shell() перезаписывает body: ссылка, записанная document.write, могла пропасть
 if(window.LESSON)run(window.LESSON);else if(window.RKI_COURSE)tocPage()}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot);else boot();
})();
