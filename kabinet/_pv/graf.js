// Графика данных кабинета: одна семья знаков. Знаки школьного журнала (5 4 3 2, н, ✓, ✗) одной толщины и высоты, как цифры шрифта,
// и стоят на одинаковых плашках по общей сетке в 12 колонок. Поэтому легенда не нужна:
//   серая плашка — обычное: отметка, сданная работа, человек, пройденная тема. Норма говорит тихо: галочка за сданное серая, как «н».
//   бронзовая плашка со светлым знаком — «нужно внимание»: двойка, ✗ не сдано, средний ниже 3. Больше нигде бронзы нет.
//   плашки нет — в ряду дыра: н (не был), ? (ещё не проверено). Тёмная плашка — «сейчас» или выбрано. Выше плашка — лучше отметка или больше число.
// Подробность по нажатию — data-tip: нажатие, наведение или фокус пишет её в строку [data-tipout] ближайшего [data-graf].
(function(){
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const num=v=>v.toFixed(1).replace('.',',');
const pl=(n,a,b,c)=>n%10===1&&n%100!==11?a:n%10>1&&n%10<5&&(n%100<11||n%100>14)?b:c;
const pen=k=>`<svg class="pm ${k}" viewBox="0 0 24 24" aria-hidden="true"><path d="${k==='y'?'M2.4 12.4l6.9 6.9L21.6 5':k==='go'?'M7.5 3.5L16 12l-8.5 8.5':'M4.6 4.6l14.8 14.8M19.4 4.6L4.6 19.4'}"/></svg>`;
// средний ниже 3: то же число на бронзовой плашке
const avg=v=>v?(v<3?`<span class="att">${num(v)}</span>`:num(v)):'–';
// отметки плашками: высота — сама отметка, под плашкой вид работы, если это не обычный урок
function wave(c,o){o=o||{};const a=c.filter(x=>x.m||x.ab);let mon='';if(!a.length)return '';
  return `<div class="wv${o.big?' big':''}"${o.big?` role="group" aria-label="${esc(o.label||'')}"`:' aria-hidden="true"'}>${a.map((x,i)=>{const nm=o.big&&x.mon&&x.mon!==mon?(mon=x.mon):'',
    d=`<b class="${x.ab?'ab':x.m<=2?'lo':''}" style="--v:${x.ab?0:x.m-2};--i:${i%12}">${x.ab?'н':x.m}</b><small>${esc(x.w||'')}</small>${o.big?`<small class="mo">${nm}</small>`:''}`;
    return o.big?`<button type="button" data-tip="${esc(x.tip)}" aria-label="${esc(x.tip)}">${d}</button>`:`<span>${d}</span>`}).join('')}</div>`}
// прошлые отметки строкой у имени
const line=(a,cap)=>a.length?`<span class="ln">${cap?esc(cap)+' ':''}${a.map(m=>`<b class="${m<=2?'lo':''}">${m}</b>`).join(' ')}</span>`:'';
// счёт: по плашке на человека или на работу; 'y' — серая с тихой галочкой, 'n' — бронзовая с ✗, '' — ещё не проверено
const hwt=v=>`<i class="${v||'u'}">${v?pen(v):'?'}</i>`;
const tally=(a,label)=>`<div class="tl" style="--n:${a.length>12&&a.length<16?a.length:12}" role="img" aria-label="${esc(label||'')}">${a.map(hwt).join('')}</div>`;
// каких отметок больше: над цифрой плашка, высота — строго число отметок, оно же подписано (так же стоят фамилии в stand)
function sizes(c,label){const mx=Math.max(1,...c.map(x=>x.n));
  return `<div class="sz" role="img" aria-label="${esc(label)}">${c.map(x=>`<div class="${x.n?(x.k===2?'lo':''):'no'}"><small>${x.n} ${pl(x.n,'раз','раза','раз')}</small><i style="height:${Math.round(x.n/mx*120)}px"></i><b>${x.k}</b></div>`).join('')}</div>`}
// кто на какой оценке: плашки с фамилиями стоят стопкой над цифрой
const stand=(c,label)=>`<div class="sd4" role="group" aria-label="${esc(label||'')}">${c.map(x=>`<div><ul>${x.a.map(p=>`<li><button type="button"${p.n.length>8?' class="ln"':''} data-tip="${esc(p.tip)}" aria-label="${esc(p.tip)}">${esc(p.n)}</button></li>`).join('')}</ul><b class="${x.a.length?(x.k===2?'lo':''):'no'}">${x.k}</b></div>`).join('')}</div>`;
// путь по плану: пройденные темы на плашках, нынешняя на высокой тёмной, впереди — одни номера
const path=(a,label)=>`<div class="ph${a.length>18?' w':''}" role="img" aria-label="${esc(label)}">${a.map((s,i)=>`<b class="${s}">${i+1}</b>`).join(' ')}</div>`;
// фамилии; у однофамильцев добавлена буква имени, у полных тёзок по букве — имя целиком
function short(names){const p=names.map(n=>String(n).trim().split(/\s+/)),c=(f,t)=>p.filter(x=>f(x)===t).length,f0=x=>x[0],f1=x=>x[0]+' '+(x[1]||'')[0];
  return p.map(x=>c(f0,x[0])<2||!x[1]?x[0]:c(f1,f1(x))<2?f1(x)+'.':x.join(' '))}
// четверть ученика: c — уроки {d,mon,m,ab,w,wl,hw,hwt,tip}; одинаково у учителя и у самого ученика
function quarter(c,o){o=o||{};const ms=c.filter(x=>x.m),hw=c.filter(x=>x.hw),no=hw.filter(x=>x.hw==='n'),ab=c.filter(x=>x.ab),last=ms[ms.length-1];
  let h=`<section data-graf><h3>Отметки</h3>${ms.length||ab.length?wave(c,{big:true,label:'Отметки по урокам'})+`<p data-tipout>${last?'Последняя отметка: '+esc(last.tip):''}</p>`:'<p class="mut">В этой четверти отметок пока нет.</p>'}</section>`;
  if(hw.length){let mon='';const ht=x=>(x.hwt||'Домашнее')+', задано '+x.d+': '+(x.hw==='n'?'не сдано':'сдано');h+=`<section data-graf><h3>Домашнее: сдано ${hw.length-no.length} из ${hw.length}</h3><div class="tl big" role="group" aria-label="Домашнее по урокам">${hw.map(x=>`<button type="button" data-tip="${esc(ht(x))}" aria-label="${esc(ht(x))}">${hwt(x.hw)}<small>${x.mon&&x.mon!==mon?(mon=x.mon):''}</small></button>`).join('')}</div><p data-tipout>${esc('Последнее: '+hw[hw.length-1].d+', '+(hw[hw.length-1].hw==='n'?'не сдано':'сдано'))}</p>${no.length?`<p>Не сдано:</p><ul class="ow">${no.slice().reverse().map(x=>`<li>${pen('n')}<span>${esc(x.hwt||'Домашнее')}<small>задано ${esc(x.d)}</small></span></li>`).join('')}</ul>`:''}</section>`}
  if(c.length)h+=`<section><h3>${ab.length?'Пропусков: '+ab.length:'Без пропусков'}</h3>${ab.length?`<p class="mut">${ab.map(x=>esc(x.d)).join(', ')}</p>`:''}</section>`;
  return h}
// округлённый балл и сколько пятёрок до следующего: чистый счёт, без обещаний
function up(m){const n=m.length,s=m.reduce((a,b)=>a+b,0),v=n?s/n:0;if(!n)return '';if(v>=4.5)return 'Округлённо это 5.';const r='Округлённо это '+Math.round(v+1e-9)+'.',t=v>=3.5?4.5:v>=2.5?3.5:2.5,k=Math.ceil((t*n-s)/(5-t)-1e-9);if(k<1||k>9)return r;
  return `${r} Ещё ${k===1?'одна пятёрка':k+' '+pl(k,'пятёрка','пятёрки','пятёрок')}, и будет ${t+.5}.`}
function tip(e){const b=e.target.closest&&e.target.closest('[data-tip]');if(!b)return;const g=b.closest('[data-graf]'),o=g&&g.querySelector('[data-tipout]');if(!o)return;
  if(e.type==='pointerover'&&e.pointerType!=='mouse')return;
  g.querySelectorAll('.cur').forEach(x=>x.classList.remove('cur'));b.classList.add('cur');o.textContent=b.dataset.tip;o.classList.add('on')}
['click','focusin','pointerover'].forEach(t=>document.addEventListener(t,tip));
window.KabGraf={num,pl,pen,avg,wave,line,tally,sizes,stand,path,short,quarter,up};
})();
