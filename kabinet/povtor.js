// Повторение на каникулах: какую из пройденных тем предложить сегодня. Одно правило для стола ученика и стола учителя.
// Результаты ученика лежат только на его телефоне (kab_rep); в базу и в журнал ничего не пишется.
(function(){
const KEY='kab_rep',day=d=>Math.round(new Date(d+'T12:00')/864e5),all=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(e){return {}}};
const last=x=>[x&&x.tr&&x.tr.d,x&&x.te&&x.te.d].filter(Boolean).sort().pop()||'';
const weak=x=>!!last(x)&&(!x.te||x.te.ok<x.te.n||!!x.tr&&x.tr.ok<x.tr.n);   // ошибался или не дошёл до теста
window.KabRep={last,
  // темы плана → главы учебника, каждая глава один раз; темы без главы («Итоговый тест») не предлагаются
  list(topics,chap){const was={};return (topics||[]).map(x=>({t:x.t,ch:x.ch||chap(x.t)})).filter(x=>x.ch&&!was[x.ch]&&(was[x.ch]=1))},
  // сначала темы с ошибками, если прошло три дня; потом ещё не тронутые, каждый день другая; когда пройдено всё — самая давняя
  pick(list,log,today){if(!list.length)return null;const c=log._day;if(c&&c.d===today){const x=list.find(x=>x.ch===c.ch);if(x)return x}
    const old=list.filter(x=>last(log[x.ch])).sort((a,b)=>last(log[a.ch]).localeCompare(last(log[b.ch]))),back=old.find(x=>weak(log[x.ch])&&day(today)-day(last(log[x.ch]))>=3),fresh=list.filter(x=>!last(log[x.ch]));
    return back||(fresh.length?fresh[day(today)%fresh.length]:old[0])},
  log:who=>all()[who]||{},
  save(who,f){const a=all(),l=a[who]||(a[who]={});f(l);try{localStorage.setItem(KEY,JSON.stringify(a))}catch(e){}return l}};
})();
