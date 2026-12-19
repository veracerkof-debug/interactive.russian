// «Natija» — кликабельное демо (без сервера). Все данные вымышлены и порождаются из seed: одни и те же при каждом открытии.
// Содержание ДЗ и плана берётся из настоящих глав учебника (uchebnik.js, tools/kabinet_uchebnik.py).
(()=>{
const NT=window.Natija,CALC=NT.calc,SETD=NT.defaultSettings(); // ядро: kabinet/core/natija-core.js (расчёты, настройки, CSV, хранилище)
const I18=window.NatijaI18n||{t:k=>k,has:()=>false,months:()=>['янв','фев','мар','апр','мая','июн','июл','авг','сен','окт','ноя','дек'],lang:()=>'ru',setLang(){},langs:['ru']}; // строки интерфейса: kabinet/i18n.js
const T=(k,p)=>I18.t(k,p);
let SETT=()=>SETD,storeCell=()=>null; // настройки школы и оценка из store — переопределяются ниже, когда хранилище готово
const TODAY='2026-12-18';
const hs=s=>{s=String(s);let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0};
const rng=seed=>{let a=hs(seed);return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
const gauss=r=>(r()+r()+r()+r()-2)/0.577;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const D=s=>new Date(s+'T00:00:00Z'), iso=d=>d.toISOString().slice(0,10);
const addDays=(s,n)=>{const d=D(s);d.setUTCDate(d.getUTCDate()+n);return iso(d)};
const dow=s=>D(s).getUTCDay();
const fd=s=>{const d=D(s);return d.getUTCDate()+' '+I18.months()[d.getUTCMonth()]};
const fds=s=>s.slice(8,10)+'.'+s.slice(5,7);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const f1=CALC.f1;
const BREAKS=[['2026-10-26','2026-11-01'],['2026-12-28','2027-01-10'],['2027-03-15','2027-03-21']];
const HOLI=new Set(['2026-10-01','2026-12-08','2026-12-31','2027-03-08','2027-03-21','2027-03-22']);
const isHol=s=>HOLI.has(s)||BREAKS.some(([a,b])=>s>=a&&s<=b);
const slotDates=(days,from,to)=>{const o=[];for(let d=from;d<=to;d=addDays(d,1))if(days.includes(dow(d))&&!isHol(d))o.push(d);return o};
const qOf=d=>NT.date.quarterOf(d,SETT()); // четверти — из настроек школы (по умолчанию как раньше)
const QN={1:'I четверть',2:'II четверть',3:'III четверть',4:'IV четверть'};

// ── предметы
const SUBJ=[['rus','Русский язык'],['lit','Литература'],['mat','Математика'],['eng','Английский язык'],['his','История'],['fiz','Физика'],['bio','Биология'],['him','Химия'],['inf','Информатика']];
const SUBJN=Object.fromEntries(SUBJ);
const STUB={lit:['Лирика Пушкина','Басни Крылова','Повесть Гоголя','Рассказ Чехова','Поэма Лермонтова'],mat:['Дроби','Уравнения','Пропорции','Многоугольники','Степени'],eng:['Present Perfect','My town','Modal verbs','Travelling','Reading'],his:['Древний мир','Великий шёлковый путь','Эпоха Тимуридов','Новое время','Реформы'],fiz:['Механика','Давление','Тепловые явления','Электричество','Оптика'],bio:['Клетка','Растения','Животные','Человек','Экосистемы'],him:['Атомы','Оксиды','Кислоты','Растворы','Реакции'],inf:['Алгоритмы','Таблицы','Python','Сети','Графика']};

// ── учебник: последовательность глав, уроков и упражнений
const CHSEQ=['sostav','koren','pristavki','prichastie','deeprich','nn','ne','slitno','slovosoch','glavn','vtor','obos','ssp','spp','bsp'].filter(c=>UCH[c]);
const REVT={sostav:'контрольная',koren:'диктант',pristavki:'контрольная',prichastie:'тест',deeprich:'сочинение',nn:'диктант',ne:'тест',slitno:'диктант',slovosoch:'контрольная',glavn:'контрольная',vtor:'тест',obos:'диктант',ssp:'контрольная',spp:'тест',bsp:'контрольная'};
const DIFF={sostav:.3,koren:.35,pristavki:.35,prichastie:.65,deeprich:.5,nn:.7,ne:.55,slitno:.6,slovosoch:.4,glavn:.5,vtor:.5,obos:.7,ssp:.5,spp:.65,bsp:.7};
const TYP={'ответ':.15,'самостоятельная':0,'контрольная':-.3,'диктант':-.25,'тест':-.05,'сочинение':-.2,'диагностика':-.1};
const PLAN=(()=>{const a=[{k:'rev',title:'Повторение: входная диагностика',type:'диагностика'}];
 CHSEQ.forEach(c=>{const u=UCH[c];u.les.forEach(([n,t])=>a.push({k:'les',ch:c,l:n,title:t}));a.push({k:'rev',ch:c,title:'Повторение и проверка: '+u.t,type:REVT[c]||'контрольная'})});return a})();
const chT=c=>UCH[c]?UCH[c].t:c;

// ── люди (вымышленные)
const POOLS=[
 {w:48,m:['Азиз','Жасур','Бекзод','Достон','Сардор','Мирзо','Рустам','Шохрух','Умар','Хасан','Нодир','Фарход','Отабек','Зафар','Алишер','Эльдор'],f:['Мадина','Малика','Зарина','Лола','Нигора','Дилноза','Шахноза','Мохира','Гулнора','Севара','Фарида','Феруза','Саида','Камила'],s:['Каримов','Рахимов','Абдуллаев','Юсупов','Исмаилов','Хасанов','Турсунов','Мирзаев','Сафаров','Расулов','Назаров','Умаров','Саидов','Курбанов']},
 {w:14,m:['Фируз','Рустам','Парвиз','Сухроб','Анвар'],f:['Нилуфар','Мехри','Зулфия','Гулрухсор','Ширин'],s:['Рахмонов','Шарипов','Саидов','Бобоев','Назаров']},
 {w:16,m:['Артём','Максим','Кирилл','Даниил','Андрей','Егор','Владимир'],f:['Ольга','Анастасия','Елена','Вера','Полина','Дарья','Ксения'],s:['Соколов','Орлов','Васильев','Морозов','Кузнецов','Лебедев','Фёдоров']},
 {w:8,m:['Игорь','Денис','Виктор','Эдуард'],f:['Лилия','Эльвира','Алина','Яна'],s:['Цой','Пак','Ли','Тен','Хан','Ан']},
 {w:6,m:['Арам','Ашот','Левон','Грант'],f:['Нарине','Ануш','Лилит','Седа'],s:['Саркисян','Акопян','Геворкян','Мкртчян']},
 {w:5,m:['Ильдар','Рамиль','Булат','Тимур'],f:['Альбина','Гузель','Розалия','Лейла'],s:['Гафуров','Хакимов','Закиров','Салихов']},
 {w:3,m:['Нурлан','Бахтияр','Серик'],f:['Айгуль','Динара','Асель'],s:['Омаров','Сулейменов','Бектуров']}];
const fem=s=>/(ов|ев|ин)$/.test(s)?s+'а':s;
const SPECIAL={'0-0':{n:'Мадина Тургунова',sex:'f',ab:.58,slope:-.62,stab:.55,abs:.03,eff:.62,win:['2026-12-07','2026-12-18']},
 '0-1':{n:'Азиз Расулов',sex:'m',ab:.42,slope:.85,stab:.5,abs:.02,eff:.95}};
const initials='АБВГДЕИКЛМНОРСТ';
const stCache={};
function student(gi,si){const key=gi+'-'+si;if(stCache[key])return stCache[key];
 const r=rng('st'+key);const sp=SPECIAL[key];
 let pool=POOLS[0],x=r()*100;for(const p of POOLS){if(x<p.w){pool=p;break}x-=p.w}
 const sex=sp?sp.sex:r()<.5?'m':'f';
 const first=(sex==='m'?pool.m:pool.f)[Math.floor(r()*(sex==='m'?pool.m:pool.f).length)];
 const sn=pool.s[Math.floor(r()*pool.s.length)];
 const name=sp?sp.n:first+' '+(sex==='f'?fem(sn):sn);
 const ab=sp?sp.ab:clamp(.5+gauss(r)*.2,.05,.97),eff=sp?sp.eff:clamp(.8+(ab-.5)*.4+gauss(r)*.1,.3,.99);
 const st={id:'g'+gi+'s'+si,gi,si,name,sex,first:name.split(' ')[0],ab,eff,stab:sp?sp.stab:.3+.6*r(),slope:sp?sp.slope:gauss(r)*.25,abs:sp?sp.abs:.01+.1*r()*r(),win:sp&&sp.win||null,pseudo:PSEUDO[hs(key)%PSEUDO.length]+' '+(hs(key+'p')%90+10)};
 return stCache[key]=st}
const PSEUDO=['Колибри','Тюльпан','Сокол','Айва','Ласточка','Барс','Гранат','Дельфин','Кедр','Орёл','Лотос','Рубин','Тополь','Яхонт','Зебра','Лис'];
const absent=(st,d)=>{if(st.win&&d>=st.win[0]&&d<=st.win[1]&&dow(d)!==0)return true;return hs(st.id+d)/4294967296<st.abs};

// ── группы по масштабам
const LET='БЦАДЕЖКЛМНОПРТ';
const SCALES={bs:'Группы Б и Ц (20 учеников)',center:'Репетиторский центр (≈ 220 учеников, 14 групп)',school:'Школа (≈ 800 учеников, 30 классов)'};
const SCH_LAB=['8 «Б»','8 «В»'];for(let g=5;g<=11;g++)['А','Б','В','Г'].forEach(l=>{const lab=g+' «'+l+'»';if(!SCH_LAB.includes(lab)&&SCH_LAB.length<30)SCH_LAB.push(lab)});
const TEACH=['Л. Р. Каримова','Е. С. Лим','Д. А. Юсупова','М. К. Орлов','Н. Т. Саидова'];
function groupsFor(sc){const n=sc==='bs'?2:sc==='center'?14:30;const o=[];
 for(let gi=0;gi<n;gi++){const r=rng('gr'+gi);const size=gi<2?(sc==='school'?26:10):(sc==='center'?12+Math.floor(r()*8):24+Math.floor(r()*7));
  const grade=gi<2?9:5+Math.floor(r()*7);
  o.push({gi,id:'g'+gi,size,label:sc==='school'?SCH_LAB[gi]:'Группа '+LET[gi],grade,teacher:TEACH[gi%TEACH.length],days:gi<2?[1,3,5]:[[1,3,5],[2,4,6],[1,4,5],[2,3,6]][gi%4],off:gi<2?0:(hs('off'+gi)%7)-3})}
 return o}
const CF={bs:{noun:'группа',nouns:'группы'},center:{noun:'группа',nouns:'группы'},school:{noun:'класс',nouns:'классы'}};

// ── работы и оценки
const wCache={};
function slotsOf(g){const k='sl'+g.id;return wCache[k]||(wCache[k]=slotDates(g.days,'2026-09-01','2027-05-25'))}
function planAt(g,i){const j=i+g.off;return PLAN[Math.max(0,Math.min(PLAN.length-1,j))]}
function worksOf(g,subj){const k='w'+g.id+subj;if(wCache[k])return wCache[k];
 const sl=slotsOf(g),w=[];
 if(subj==='rus'){sl.forEach((d,i)=>{if(d>TODAY)return;const p=planAt(g,i);
   const type=p.k==='rev'?p.type:i%6===5?'самостоятельная':'ответ';
   w.push({id:g.id+'r'+i,date:d,type,ch:p.ch||null,l:p.l||null,title:p.title,q:qOf(d)})})}
 else{const si=SUBJ.findIndex(x=>x[0]===subj),days=g.days.map(x=>((x+si)%6)+1),ds=slotDates(days,'2026-09-01',TODAY);
   ds.forEach((d,i)=>{if(i%2)return;const type=i%10===8?'контрольная':i%5===4?'самостоятельная':'ответ';w.push({id:g.id+subj+i,date:d,type,ch:null,l:null,title:STUB[subj][Math.floor(i/6)%5],q:qOf(d)})})}
 return wCache[k]=w}
const DIFFD=c=>c in DIFF?DIFF[c]:.45;
function gradeFor(st,w,subj){if(absent(st,w.date))return 'н';
 const r=rng(st.id+'|'+w.id);if(w.type==='ответ'&&r()>.38)return null;
 const si=SUBJ.findIndex(x=>x[0]===subj),bias=si?gauss(rng(st.id+subj))*.35:0;
 const prog=(D(w.date)-D('2026-09-01'))/(108*864e5);
 const v=3.9+(st.ab-.5)*3.5+bias+st.slope*(prog-.5)*2-(DIFFD(w.ch)-.45)*1.4+(TYP[w.type]||0)+(r()+r()-1)*(1.2-st.stab)*1.4;
 return clamp(Math.round(v),2,5)}
const gcache={};
function students(g){const k='st'+g.id+g.size;return wCache[k]||(wCache[k]=Array.from({length:g.size},(_,i)=>student(g.gi,i)))}
function gradesRow(st,g,subj){const k='gr'+st.id+subj+g.size;return gcache[k]||(gcache[k]=worksOf(g,subj).map(w=>gradeFor(st,w,subj)))}
const S0={role:'me',mod:{funnel:false,billing:false,access:false,notify:false,multiorg:false},pcard:null,pgrp:null,pq:'',pf:'all',crmTab:'x',mark:null,scale:'bs',tab:{me:'today',dir:'svod',tea:'jour',stu:'today',par:'child'},vis:{mode:'own',pseudo:false,journal:false},ed:{},addW:{},hw:{},done:{},grp:'g0',subj:'rus',stu:'g0s1',kid:'g0s0',qtr:2,hours:3,att:'g0',dirSubj:'rus',guide:true,kg:'g0',kq:2,lang:null,backup:{remind:false,last:null},edMigrated:false};
let S=JSON.parse(JSON.stringify(S0));
const LS=(()=>{try{return window.localStorage}catch(e){return undefined}})(); // хранилище страницы (может быть недоступно — тогда данные живут только в памяти)
const STORE=NT.adapters.localStorage('natija-demo-v1',{storage:LS}); // тот же ключ и формат {v:1,s}, что и раньше
{const x=STORE.load();if(x)S=Object.assign(S,x)}
const save=()=>STORE.save(S);
let GR=groupsFor(S.scale);
const gById=id=>GR.find(g=>g.id===id)||GR[0];
function stG(id){const m=/^g(\d+)s(\d+)$/.exec(id);const g=gById('g'+m[1]);return {g,st:student(+m[1],+m[2])}}
// итоговые оценки с учётом правок учителя
function cell(st,g,subj,wi){const w=worksOf(g,subj)[wi];
 if(subj==='rus'&&usePS())return storeCell(w.id,st.id); // русский язык «Моих групп» — оценки живут в store (с аудитом)
 const k=subj+'|'+g.id+'|'+st.id+'|'+w.id;return k in S.ed?S.ed[k]:gradesRow(st,g,subj)[wi]}
function items(st,g,subj,filter){const w=worksOf(g,subj),o=[];w.forEach((x,i)=>{if(filter&&!filter(x))return;const v=cell(st,g,subj,i);if(typeof v==='number')o.push({value:v,type:x.type})});return o}
function nums(st,g,subj,filter){const w=worksOf(g,subj),o=[];w.forEach((x,i)=>{if(filter&&!filter(x))return;const v=cell(st,g,subj,i);if(typeof v==='number')o.push(v)});return o}
const mean=CALC.mean;
const avg=(st,g,subj,q)=>CALC.weightedMean(items(st,g,subj,q?x=>x.q===q:null),SETT().weights);
const fin=v=>CALC.finalGrade(v,SETT().scale);
function hwPct(st,g){const hw=hwList(g).filter(h=>h.due<=TODAY);if(!hw.length)return st.eff;return hw.filter(h=>hwDone(h,st)).length/hw.length}
function hwDone(h,st){const k=h.id+'|'+st.id;if(k in S.done)return S.done[k];if(h.fresh)return false;
 const p=h.due>TODAY?.12:h.due===TODAY?st.eff*.7:st.eff;return rng(k)()<p}
const attPct=(st,g)=>{const ds=slotsOf(g).filter(d=>d<=TODAY);return 1-ds.filter(d=>absent(st,d)).length/ds.length};
// ── домашние задания из учебника
function runs(a){a=[...a].sort((x,y)=>x-y);const o=[];let s=a[0],p=a[0];for(let i=1;i<=a.length;i++){if(i<a.length&&a[i]===p+1){p=a[i];continue}o.push(s===p?String(s):s+'-'+p);s=a[i];p=a[i]}return o}
const numsLabel=a=>runs(a).map(x=>x.replace('-','–')).join(', ');
const hwT=h=>esc(h.topic)+(h.ch?` <span class="small mut">(${esc(chT(h.ch))})</span>`:'');
const hwLink=h=>h.ch&&h.nums.length?'../#ex-'+h.ch+'-'+runs(h.nums).join(','):h.ch?'../#ch-'+h.ch:'';
function pickNums(ch,l,seed,k){const ex=(UCH[ch]?UCH[ch].ex:[]).filter(e=>e[1]===l&&e[3]<=4&&e[0]<300).map(e=>e[0]).sort((a,b)=>a-b);if(!ex.length)return [];
 const st=hs(seed)%Math.max(1,ex.length-k+1);return ex.slice(st,st+k)}
function hwList(g){const k='hw'+g.id;let base=wCache[k];
 if(!base){base=[];const sl=slotsOf(g);sl.forEach((d,i)=>{if(d>TODAY||i<sl.filter(x=>x<=TODAY).length-9)return;const p=planAt(g,i);if(p.k!=='les')return;
   const nx=sl[i+1]||addDays(d,3);base.push({id:g.id+'h'+i,date:d,due:nx,ch:p.ch,l:p.l,topic:p.title,nums:pickNums(p.ch,p.l,g.id+i,3+(i%2)),test:i%4===3})});wCache[k]=base}
 return base.concat(S.hw[g.id]||[])}
// ── пропуски, внимание
const lastN=(st,g,n)=>{const ds=slotsOf(g).filter(d=>d<=TODAY).slice(-n);return ds.filter(d=>absent(st,d)).length};
function weakTopic(st,g){const m={};worksOf(g,'rus').forEach((w,i)=>{if(w.q!==2||!w.ch)return;const v=cell(st,g,'rus',i);if(typeof v==='number')(m[w.ch]=m[w.ch]||[]).push(v)});
 let best=null,bv=9;for(const c in m){const a=mean(m[c]);if(m[c].length>=2&&a<bv){bv=a;best=c}}return best&&bv<3.6?best:null}
function attention(g,subj){const sts=students(g);
  const ent=sts.map(st=>{const a1=avg(st,g,subj,1),a2=avg(st,g,subj,2),wt=weakTopic(st,g);return {st,g,a1,a2,miss:lastN(st,g,8),hw:hwPct(st,g),topic:wt&&subj==='rus'?chT(wt):null}});
  return CALC.attention(ent,SETT()).map(x=>({st:x.st,g:x.g,score:x.score,d:x.d,why:x.why,a2:x.a2}))}
// ── рейтинги
function scoreList(subj){const o=[];GR.forEach(g=>students(g).forEach(st=>{const a=avg(st,g,subj,2);if(a!=null)o.push({st,g,a,e:CALC.effort(hwPct(st,g),attPct(st,g),SETT())})}));return o}
function rankAt(list,sid,key,desc=true){return CALC.rank(list.map(x=>Object.assign({id:x.st.id},x)),sid,key,desc)}
function avgBefore(st,g,date){const a=[];worksOf(g,'rus').forEach((w,i)=>{if(w.date<=date){const v=cell(st,g,'rus',i);if(typeof v==='number')a.push(v)}});return mean(a)}
function growth(st,g){const list=students(g).map(s=>({id:s.id,a:avg(s,g,'rus',2)||0}));
 const old=students(g).map(s=>({id:s.id,a:avgBefore(s,g,'2026-11-18')||0}));return CALC.growth(list,old,st.id)}
const nm=(x,me,pseudo)=>x.st.id===me?'<b>Вы</b>':esc(pseudo?x.st.pseudo:x.st.name);
function ratingHTML(st,g,vis){const sc=S.scale,mode=vis.mode,ps=vis.pseudo;let h='';
 const a1=avg(st,g,'rus',1),a2=avg(st,g,'rus',2),gr=growth(st,g);
 h+=`<div class="card"><h3>Мой прогресс</h3><div class="grid g4"><div class="kpi"><b>${f1(a1)} → ${f1(a2)}</b><span>средний балл, I → II четверть</span></div><div class="kpi"><b class="${gr>=0?'up':'dn'}">${gr>0?'+':''}${gr}</b><span>мест в группе за месяц</span></div><div class="kpi"><b>${Math.round(hwPct(st,g)*100)}%</b><span>домашки сдано</span></div><div class="kpi"><b>${Math.round(attPct(st,g)*100)}%</b><span>посещаемость</span></div></div></div>`;
 if(mode==='own')return h+`<div class="card mut small">Школа выбрала режим «только свой прогресс»: рейтингов других учеников здесь нет.</div>`;
 const gl=students(g).map(s=>({st:s,g,a:avg(s,g,'rus',2)||0,e:CALC.effort(hwPct(s,g),attPct(s,g),SETT())}));
 const top=(l,key,n,title,flip)=>{const r=rankAt(l,st.id,key,!flip);const rows=r.s.slice(0,n).map((x,i)=>`<tr><td>${i+1}</td><td>${nm(x,st.id,ps)}</td><td>${key==='a'?f1(x[key]):Math.round(x[key]*100)+'%'}</td></tr>`).join('');
  const mine=r.i>n?`<tr><td>${r.i}</td><td><b>Вы</b></td><td>${key==='a'?f1(l.find(x=>x.st.id===st.id)[key]):Math.round(l.find(x=>x.st.id===st.id)[key]*100)+'%'}</td></tr>`:'';
  return `<div class="card"><h3>${title}</h3><table><tbody>${rows}${mine}</tbody></table><div class="small mut">Ваше место: ${r.i} из ${r.n}</div></div>`};
 h+=`<div class="grid g2">`+top(gl,'a',5,'Рейтинг '+(sc==='school'?'класса':'группы')+': по оценкам')+top(gl,'e',5,'Рейтинг '+(sc==='school'?'класса':'группы')+': по старанию')+`</div>`;
 if(mode==='school_best'||mode==='school_both'){const all=scoreList('rus');h+=`<div class="grid g2">`+top(all,'a',10,'Лучшие '+(sc==='school'?'школы':'центра'))+(mode==='school_both'?top(all,'a',10,'Зона внимания: самые низкие средние баллы',true).replace('Ваше место: ','Ваше место с конца: '):'')+`</div>`;
  if(mode==='school_both')h+=`<div class="card small" style="border-color:var(--g2)">⚠ Этот список видят все ученики. Режим включает школа: решение директора и совета, не системы.</div>`}
 if(vis.journal)h+=`<div class="card"><h3>Журнал ${g.label} (открыт участникам)</h3>${journalTable(g,'rus',2,true,st.id)}</div>`;
 return h}

// ── интерфейс
const $=s=>document.querySelector(s);
const toast=t=>{let e=document.createElement('div');e.className='toast';e.textContent=t;document.body.appendChild(e);setTimeout(()=>e.remove(),2800)};
const gcl=v=>v==null?'g0':v==='н'?'gn':'g'+v;
const gcell=(v,attrs='')=>`<span class="gr ${gcl(v)}" ${attrs}>${v==null?'·':v}</span>`;
const spark=(a,w=120,h=34)=>{if(a.length<2)return '';const p=a.map((v,i)=>(i/(a.length-1)*(w-6)+3).toFixed(1)+','+(h-3-(v-2)/3*(h-6)).toFixed(1)).join(' ');return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><polyline fill="none" stroke="var(--acc)" stroke-width="2" points="${p}"/></svg>`};
const TABS={me:[['today'],['groups'],['asg'],['stats'],['roster'],['jour'],['people'],['set']],dir:[['svod','Сводка'],['vis','Как показывать успехи?'],['rate','Рейтинги'],['safe','Данные и безопасность'],['kund','Выгрузка в Kundalik']],tea:[['jour','Журнал'],['hw','Домашка'],['ktp','План (КТП)'],['mat','Материалы'],['rep','Отчёт по группе']],stu:[['today','Сегодня'],['grades','Мои оценки'],['rank','Рейтинг']],par:[['child','Мой ребёнок'],['tg','Telegram']]};
const ROLES=()=>({me:T('role.me'),dir:T('role.dir'),tea:T('role.tea'),stu:T('role.stu'),par:T('role.par')});
const tabsFor=r=>r==='dir'&&(S.mod.funnel||S.mod.billing)?TABS.dir.concat([['crm','CRM']]):TABS[r];
const GUIDE={
 'me.today':'Личный режим: <b>что у меня сегодня?</b> Занятия дня с темой и номерами из учебника, отметка посещаемости в одно касание, мои задачи и те, кому пора позвонить.',
 'me.groups':'Мои группы Б и С: ученики, баллы, посещаемость, план и ДЗ из учебника.',
 'me.people':'Ученики и родители с историей общения: заметки, звонки, задачи. Откройте карточку.',
 'me.set':'Воронка, деньги, права, уведомления и несколько школ — выключены по умолчанию. Включите, чтобы показать директору.',
 'dir.crm':'Для директора/владельца: воронка, контакты, задачи, долги. Появляется, когда включены модули.',
 'dir.svod':'Вопрос 1: <b>что я вижу о школе утром за 30 секунд?</b> Покажите сводку и «Список внимания»: нажмите на Мадину Т. — видно причину (провал по теме, пропуски), можно написать родителю.',
 'dir.vis':'Вопрос директору: <b>как показывать успехи?</b> Переключайте варианты — справа сразу видно, что увидит ученик (возьмите Мадину: так виден смысл «топа худших»). Решение за школой.',
 'dir.rate':'Рейтинги школы целиком — только директору. Ученики видят лишь то, что школа включила.',
 'dir.safe':'Вопрос 4: <b>безопасно ли это для данных детей?</b> Где хранятся, когда копия, кто и что менял, согласия родителей, «что будет без интернета».',
 'dir.kund':'Не заменяем Kundalik: итоговые оценки — одной таблицей. Нажмите «Скачать» — откроется в Excel.',
 'tea.jour':'Вопрос 2: <b>как учитель тратит меньше времени?</b> Нажмите на ячейку — оценка меняется (5→4→3→2→н). Итог четверти считается сам. Внизу можно переключить предмет.',
 'tea.hw':'ДЗ за 20 секунд: глава → урок → «Подобрать упражнения» → «Задать». Номера — настоящие из учебника; ученик откроет их ссылкой.',
 'tea.ktp':'План (КТП) строится из структуры учебника. Поменяйте часы в неделю — будущие даты пересчитаются.',
 'tea.mat':'Материалы: главы учебника и свои файлы привязываются к группе.',
 'tea.rep':'Отчёт по группе: где проседают (данные тренажёра) и кто нуждается во внимании.',
 'stu.today':'Вопрос 3: <b>что видит ученик?</b> ДЗ на завтра с кнопкой «Открыть в учебнике» — сразу на нужных упражнениях.',
 'stu.grades':'Оценки по всем предметам, динамика, посещаемость.',
 'stu.rank':'Вид зависит от выбора школы. Смените режим у директора — здесь всё изменится.',
 'par.child':'Родитель видит оценки, ДЗ, замечания. Данные о ребёнке прозрачны: можно выгрузить или удалить.',
 'par.tg':'Личные оценки приходят только в личный чат бота; в общем канале группы — ДЗ и объявления, без оценок.'};

function render(){S.mod=Object.assign({funnel:false,billing:false,access:false,notify:false,multiorg:false},S.mod);S.tab=Object.assign({me:'today'},S.tab);if(!S.mod.multiorg)S.scale='bs';GR=groupsFor(S.scale);
 if(!GR.find(g=>g.id===S.grp))S.grp='g0';if(!GR.find(g=>g.id===S.att))S.att='g0';if(!GR.find(g=>g.id===S.kg))S.kg='g0';
 for(const k of ['stu','kid']){const m=/^g(\d+)s(\d+)$/.exec(S[k]);if(!GR.find(g=>g.id==='g'+m[1])||+m[2]>=gById('g'+m[1]).size)S[k]=k==='stu'?'g0s1':'g0s0'}
 $('#roles').innerHTML=Object.entries(ROLES()).map(([k,v])=>`<button data-role="${k}" aria-pressed="${S.role===k}">${v}</button>`).join('');
 $('#scale').innerHTML=Object.entries(SCALES).map(([k,v])=>`<option value="${k}" ${S.scale===k?'selected':''}>${v}</option>`).join('');
 const tl=tabsFor(S.role);if(!tl.some(x=>x[0]===S.tab[S.role]))S.tab[S.role]=tl[0][0];const t=S.tab[S.role];
 $('#scale').classList.toggle('hide',!S.mod.multiorg);
 $('#tabs').innerHTML=tl.map(([k,v])=>`<button data-tab="${k}" aria-selected="${t===k}">${S.role==='me'?T('tab.'+k):v}</button>`).join('');
 $('#view').innerHTML=VIEWS[S.role+'.'+t]();
 const gd=S.role==='me'&&I18.has('guide.me.'+t)?T('guide.me.'+t):GUIDE[S.role+'.'+t];$('#guide').innerHTML=S.guide?`<div class="sp"><b>${T('guide.h')}</b><button class="btn sec right" data-act="guide0" style="padding:2px 8px">×</button></div><div>${gd||''}</div>`:`<button class="btn sec" data-act="guide1" style="padding:2px 8px">${T('guide.btn')}</button>`;
 chrome();
 save()}

// журнал
function journalTable(g,subj,q,ro,hl){const ws=worksOf(g,subj).map((w,i)=>({w,i})).filter(x=>x.w.q===q);const add=extraWorks(g,subj).filter(a=>a.q===q);
 const rows=students(g).map(st=>{const cells=ws.map(({w,i})=>{const v=cell(st,g,subj,i);return `<td style="text-align:center">${ro?gcell(v):gcell(v,`data-act="cyc" data-k="${subj}|${g.id}|${st.id}|${w.id}" data-i="${i}" data-s="${st.id}"`)}</td>`}).join('');
  const extra=add.map(a=>{const k='x|'+a.id+'|'+st.id,v=xval(a,st);return `<td style="text-align:center">${ro?gcell(v):gcell(v,`data-act="cycx" data-k="${k}" data-w="${a.id}" data-s="${st.id}"`)}</td>`}).join('');
  const a=avg(st,g,subj,q),f=fin(a);return `<tr${hl===st.id?' style="background:var(--tint)"':''}><td style="position:sticky;left:0;background:var(--card)"><a href="#" data-act="stud" data-id="${st.id}" style="color:inherit;text-decoration:none">${esc(st.name)}</a></td>${cells}${extra}<td><b>${f1(a)}</b></td><td><b>${f?gcell(f):'—'}</b></td></tr>`}).join('');
 const hd=ws.map(({w})=>`<th title="${esc(w.title)}" style="text-align:center">${fds(w.date)}<br><span style="font-weight:400">${w.type.slice(0,5)}.</span></th>`).join('')+add.map(a=>`<th style="text-align:center">${fds(a.date)}<br><span style="font-weight:400">${a.type.slice(0,5)}.</span></th>`).join('');
 return `<div class="scroll"><table><thead><tr><th style="position:sticky;left:0;background:var(--card)">${T('th.student')}</th>${hd}<th>${T('th.avg')}</th><th>${T('th.final')}</th></tr></thead><tbody>${rows}</tbody></table></div>`}
const grpSel=(id,act)=>`<select data-sel="${act}">${GR.map(g=>`<option value="${g.id}" ${g.id===id?'selected':''}>${esc(g.label)}</option>`).join('')}</select>`;
const stuSel=(id,act)=>{const g=stG(id).g;return grpSel(g.id,act+'g')+`<select data-sel="${act}">${students(g).map(s=>`<option value="${s.id}" ${s.id===id?'selected':''}>${esc(s.name)}</option>`).join('')}</select>`};
function studCard(id){const {g,st}=stG(id);const a1=avg(st,g,'rus',1),a2=avg(st,g,'rus',2),ser=nums(st,g,'rus').slice(-14);const al=attention(g,'rus').find(x=>x.st.id===id);
 const wk=weakTopic(st,g);
 return `<div class="card"><div class="sp"><h3 style="margin:0">${esc(st.name)}</h3><span class="chip">${esc(g.label)}</span>${al?'<span class="chip w">нужно внимание</span>':'<span class="chip ok">в норме</span>'}<button class="btn sec right" data-act="close">Закрыть</button></div>
 <div class="grid g4" style="margin-top:10px"><div class="kpi"><b>${f1(a1)} → ${f1(a2)}</b><span>русский, I → II четверть</span></div><div class="kpi"><b>${Math.round(hwPct(st,g)*100)}%</b><span>ДЗ сдано</span></div><div class="kpi"><b>${lastN(st,g,8)} из 8</b><span>пропуски, последние занятия</span></div><div class="kpi">${spark(ser)}<span>динамика оценок</span></div></div>
 <p>${al?'<b>Причины:</b> '+al.why.join('; ')+'.':'Без тревожных признаков.'}${wk?' Повторить: <a href="../#ch-'+wk+'">глава «'+esc(chT(wk))+'»</a>.':''}</p>
 <div class="sp"><button class="btn" data-act="msg" data-id="${id}">Написать родителю</button><button class="btn sec" data-act="toastp">Печать табеля</button></div></div>`}

const VIEWS={
'dir.svod'(){const sub=S.dirSubj;let all=[];GR.forEach(g=>students(g).forEach(st=>all.push({st,g})));
 const a2=all.map(x=>avg(x.st,x.g,sub,2)).filter(v=>v!=null),a1=all.map(x=>avg(x.st,x.g,sub,1)).filter(v=>v!=null);
 const q=a=>a.filter(v=>v>=3.5).length/a.length,ok=a=>a.filter(v=>v>=2.5).length/a.length;
 const present=all.filter(x=>!absent(x.st,TODAY)).length;const hw=all.reduce((s,x)=>s+hwPct(x.st,x.g),0)/all.length;
 const att=[];GR.forEach(g=>attention(g,sub).forEach(x=>att.push(x)));att.sort((x,y)=>y.score-x.score);
 const grows=GR.map(g=>{const ss=students(g);const m=mean(ss.map(s=>avg(s,g,sub,2)).filter(v=>v!=null));const m1=mean(ss.map(s=>avg(s,g,sub,1)).filter(v=>v!=null));const qq=ss.map(s=>avg(s,g,sub,2)).filter(v=>v!=null);
  return `<tr><td>${esc(g.label)}</td><td>${esc(g.teacher)}</td><td>${ss.length}</td><td>${f1(m)}</td><td class="${m-m1<-.2?'dn':m-m1>.2?'up':''}">${m-m1>0?'+':''}${f1(m-m1)}</td><td>${Math.round(q(qq)*100)}%</td><td>${Math.round(ss.reduce((s,x)=>s+hwPct(x,g),0)/ss.length*100)}%</td></tr>`}).join('');
 return `<div class="sp"><h2 style="margin:0">Школа сегодня · пт, 18 декабря</h2><select data-sel="dsub" class="right">${SUBJ.map(([k,v])=>`<option value="${k}" ${k===sub?'selected':''}>${v}</option>`).join('')}</select></div>
 <div class="grid g4" style="margin:12px 0"><div class="kpi"><b>${f1(mean(a2))}</b><span>средний балл, ${SUBJN[sub].toLowerCase()} <span class="${mean(a2)-mean(a1)<0?'dn':'up'}">(${mean(a2)-mean(a1)>0?'+':''}${f1(mean(a2)-mean(a1))} к I четв.)</span></span></div><div class="kpi"><b>${Math.round(q(a2)*100)}%</b><span>качество знаний (4 и 5)</span></div><div class="kpi"><b>${Math.round(ok(a2)*100)}%</b><span>успеваемость (без двоек)</span></div><div class="kpi"><b>${Math.round(present/all.length*100)}%</b><span>на занятиях сегодня (${present} из ${all.length})</span></div><div class="kpi"><b>${Math.round(hw*100)}%</b><span>домашних заданий сдано</span></div></div>
 <div class="card"><h3>Список внимания <span class="chip">${att.length}</span></h3><p class="small mut">Чей балл падает, растут пропуски, не сдаётся ДЗ. Нажмите на ученика.</p>
 ${att.slice(0,8).map(x=>`<div class="sp" style="padding:8px 0;border-top:1px solid var(--sep)"><a href="#" data-act="stud" data-id="${x.st.id}"><b>${esc(x.st.name)}</b></a><span class="chip">${esc(x.g.label)}</span><span class="small mut">${esc(x.why.join(' · '))}</span><span class="right ${x.d<0?'dn':''}">${x.d?((x.d>0?'+':'')+f1(x.d)):''}</span></div>`).join('')||'<span class="mut">Все в норме</span>'}</div>
 <div id="sc">${S.card?studCard(S.card):''}</div>
 <div class="card"><h3>По ${S.scale==='school'?'классам':'группам'}</h3><div class="scroll" style="max-height:340px"><table><thead><tr><th>${S.scale==='school'?'Класс':'Группа'}</th><th>Учитель</th><th>Учеников</th><th>Средн.</th><th>Δ к I четв.</th><th>Качество</th><th>ДЗ</th></tr></thead><tbody>${grows}</tbody></table></div></div>`},
'dir.vis'(){const v=S.vis;const opt=(k,t,d)=>`<label class="opt"><input type="radio" name="vm" value="${k}" ${v.mode===k?'checked':''}><span><b>${t}</b><br><span class="small mut">${d}</span></span></label>`;
 const {g,st}=stG(S.stu);
 return `<h2>Как показывать успехи?</h2><p class="mut">Школа вправе выбрать. Одни считают, что открытый рейтинг мотивирует, другие — что видимость двоек стыдит. Система поддерживает оба подхода; выбор за вами. Справа — что увидит ученик.</p>
 <div class="grid g2"><div>${opt('own','Только свой прогресс','Ученик видит свой путь: балл, рост, цели. Чужих оценок нет.')}${opt('group','Рейтинг группы','Топ группы по оценкам и по старанию; своё место.')}${opt('school_best','Рейтинг школы: топ лучших','Публично чествуем лучших; худших не показываем.')}${opt('school_both','Рейтинг школы: лучшие и самые низкие','Максимальная открытость; риск стыда у слабых учеников.')}
 <label class="opt"><input type="checkbox" data-opt="pseudo" ${v.pseudo?'checked':''}><span><b>Показывать без имён (псевдонимы)</b><br><span class="small mut">Ученик видит своё место, чужие — как «Колибри 12».</span></span></label>
 <label class="opt"><input type="checkbox" data-opt="journal" ${v.journal?'checked':''}><span><b>Журнал группы открыт участникам группы</b><br><span class="small mut">Каждый видит оценки всех в своей группе.</span></span></label>
 <div class="card small" style="background:var(--tint)"><b>За и против.</b> Открытость: прозрачно, соревновательно, «двойка видна — значит, её хочется исправить». Закрытость: меньше стресса, но слабым не видно ориентира. Компромисс: рейтинг по старанию, а не по оценкам; псевдонимы; «зона внимания» только классному руководителю. Выбор можно менять в любой момент.</div></div>
 <div><div class="sp small"><span>Показать как у:</span>${stuSel(S.stu,'stu')}<button class="btn sec" data-act="stuset" data-id="g0s0">Мадина (балл падает)</button><button class="btn sec" data-act="stuset" data-id="g0s1">Азиз (растёт)</button></div><div style="margin-top:10px">${ratingHTML(st,g,v)}</div></div></div>`},
'dir.rate'(){const all=scoreList('rus');const ps=S.vis.pseudo;const s=[...all].sort((x,y)=>y.a-x.a);
 const tbl=(l,key)=>`<table><tbody>${l.map((x,i)=>`<tr><td>${i+1}</td><td>${esc(ps?x.st.pseudo:x.st.name)}</td><td class="mut small">${esc(x.g.label)}</td><td>${key==='a'?f1(x.a):Math.round(x.e*100)+'%'}</td></tr>`).join('')}</tbody></table>`;
 return `<h2>Рейтинги ${S.scale==='school'?'школы':S.scale==='center'?'центра':'групп'} (видны директору)</h2><p class="mut small">Ученики видят только то, что включено во вкладке «Как показывать успехи?».</p>
 <div class="grid g2"><div class="card"><h3>Топ-10 по оценкам</h3>${tbl(s.slice(0,10),'a')}</div><div class="card"><h3>Зона внимания: 10 самых низких</h3>${tbl(s.slice(-10).reverse(),'a')}</div><div class="card"><h3>Топ-10 по старанию</h3>${tbl([...all].sort((x,y)=>y.e-x.e).slice(0,10),'e')}</div></div>`},
'dir.safe'(){const n=GR.reduce((s,g)=>s+g.size,0);const lg=[['08:12','Директор','вход','ноутбук в школе'],['08:31','Л. Р. Каримова','вход','телефон'],['08:47','Л. Р. Каримова','журнал: оценка ставит','Группа Б, диктант'],['09:05','Родитель','вход','телефон, дом'],['09:20','Е. С. Лим','журнал: оценка изменена','4 → 5, комментарий'],['09:41','Система','резервная копия','на второй сервер'],['10:02','Ученик','ДЗ сдано','тренажёр'],['10:15','Неизвестный','вход отклонён','3 неверных пароля']];
 return `<h2>Данные и безопасность</h2><div class="grid g2">
 <div class="card"><h3>Где хранятся данные</h3><p>Основной сервер — <b>в здании школы</b>, в защищённом помещении. Резервная копия — второй сервер (дома у администратора), <b>шифруется до отправки</b>. Данные детей не покидают страну.</p><div class="sp"><span class="chip ok">диск зашифрован</span><span class="chip ok">HTTPS</span><span class="chip ok">пароли — только хеши</span></div></div>
 <div class="card"><h3>Резервные копии</h3><p>Последняя: <b>18.12 · 03:00</b>, 412 МБ, проверена. Тест восстановления: 12.12 ✓. Хранится 30 дней.</p></div>
 <div class="card"><h3>Согласия родителей</h3><div class="bar"><i style="width:97%"></i></div><p class="small">${Math.round(n*.97)} из ${n} получено. <span class="mut">Без согласия — только имя и класс.</span></p><div class="sp"><button class="btn sec" data-act="t" data-m="Выгрузка данных ребёнка: файл JSON с оценками, посещаемостью и сообщениями.">Выгрузить данные ребёнка</button><button class="btn sec" data-act="t" data-m="Удаление: данные ребёнка удаляются в течение 30 дней, копии — в следующем цикле.">Удалить</button></div></div>
 <div class="card"><h3>Что будет без интернета</h3><p>Сайт работает в локальной сети школы: журнал и ДЗ открываются с телефонов в школьном Wi-Fi. Когда интернет вернётся, родители увидят всё. Свет отключили — ИБП держит сервер ~ 30 минут и корректно выключает его.</p></div>
 <div class="card" style="grid-column:1/-1"><h3>Журнал действий (кто и что менял)</h3><div class="scroll"><table><tbody>${lg.map(r=>`<tr><td>${r[0]}</td><td>${esc(r[1])}</td><td>${esc(r[2])}</td><td class="mut small">${esc(r[3])}</td></tr>`).join('')}</tbody></table></div><p class="small mut">Любое изменение оценки сохраняется: кто, когда, что было. Откатить можно.</p></div></div>`},
'dir.kund'(){const g=gById(S.att),q=S.kq;const rows=students(g).map((st,i)=>[i+1,st.name,...SUBJ.map(([k])=>{const f=fin(avg(st,g,k,q));return f==null?'':f})]);
 return `<h2>Выгрузка для Kundalik</h2><p class="mut">Natija не заменяет официальный журнал, а помогает его вести. Итоговые оценки четверти — одной таблицей: вставьте в Kundalik или загрузите в Excel.</p>
 <div class="sp">${grpSel(g.id,'att')}<select data-sel="kq">${[1,2].map(x=>`<option value="${x}" ${q===x?'selected':''}>${QN[x]}</option>`).join('')}</select><button class="btn" data-act="csv">Скачать CSV</button><button class="btn sec" data-act="tsv">Копировать таблицу</button></div>
 <div class="card scroll" style="margin-top:12px"><table><thead><tr><th>№</th><th>ФИО</th>${SUBJ.map(s=>`<th>${s[1]}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map((c,i)=>`<td>${i>1&&c?gcell(c):c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`},
'tea.jour'(){const g=gById(S.grp),subj=S.subj,q=S.qtr;
 return `<div class="sp"><h2 style="margin:0">${T('jour.h')}</h2>${grpSel(g.id,'grp')}<select data-sel="subj">${SUBJ.map(([k,v])=>`<option value="${k}" ${k===subj?'selected':''}>${v}</option>`).join('')}</select><select data-sel="qtr">${[1,2].map(x=>`<option value="${x}" ${q===x?'selected':''}>${QN[x]}</option>`).join('')}</select><button class="btn right" data-act="addw">${T('jour.addw')}</button></div>
 <p class="small mut">${T('jour.hint')} ${subj==='rus'?T('jour.hint.rus'):T('jour.hint.other')}</p>
 <div class="card">${journalTable(g,subj,q,false)}</div><div id="sc">${S.card?studCard(S.card):''}</div>`},
'tea.hw'(){const g=gById(S.grp),L=hwList(g).slice().reverse();const ch=S.hch||'prichastie',u=UCH[ch],l=S.hl||1;const picked=S.hn!=null?S.hn:numsLabel(pickNums(ch,l,'p'+(S.hs||0),4));
 const ss=students(g);
 return `<div class="sp"><h2 style="margin:0">Домашка из учебника</h2>${grpSel(g.id,'grp')}</div>
 <div class="card"><h3>Задать новое</h3><div class="grid g2"><div class="sp"><label>Глава<br><select data-sel="hch" style="max-width:100%">${CHSEQ.map(c=>`<option value="${c}" ${c===ch?'selected':''}>${esc(UCH[c].t)}</option>`).join('')}</select></label>
 <label>Урок<br><select data-sel="hl" style="max-width:100%">${u.les.map(([n,t])=>`<option value="${n}" ${n===l?'selected':''}>${n}. ${esc(t)}</option>`).join('')}</select></label></div>
 <div class="sp"><label>Упражнения (номера)<br><input type="text" id="hn" value="${esc(picked)}" size="14"></label><button class="btn sec" data-act="pick">Подобрать упражнения</button><label>Срок<br><input type="date" id="hd" value="${addDays(TODAY,3)}"></label><label><input type="checkbox" id="ht"> + тест главы</label><button class="btn" data-act="giveHw">Задать группе</button></div></div></div>
 <div id="tgp"></div>
 <div class="card"><h3>Выдано (последние)</h3><div class="scroll"><table><thead><tr><th>Дата</th><th>Тема</th><th>Упражнения</th><th>Срок</th><th>Сдали</th></tr></thead><tbody>${L.slice(0,9).map(h=>{const d=ss.filter(s=>hwDone(h,s)).length,no=ss.filter(s=>!hwDone(h,s)&&rng(h.id+s.id)()<.6);return `<tr><td>${fds(h.date)}</td><td>${hwT(h)}</td><td>${h.nums.length?`<a href="${hwLink(h)}" target="_blank">${numsLabel(h.nums)}</a>`:'—'}${h.test?' + тест':''}</td><td>${fds(h.due)}</td><td><div class="bar" style="width:90px"><i style="width:${d/ss.length*100}%"></i></div><span class="small">${d} из ${ss.length}</span>${no.length?`<details class="small"><summary>не открывали (${no.length})</summary>${no.map(s=>esc(s.name)).join(', ')}</details>`:''}</td></tr>`}).join('')}</tbody></table></div></div>`},
'tea.ktp'(){const g=gById(S.grp),h=S.hours,days=h===2?[2,4]:h===4?[1,2,4,5]:[1,3,5];
 const past=slotsOf(g).map((d,i)=>({d,i})).filter(x=>x.d<=TODAY);const fut=slotDates(days,'2026-12-21','2027-05-25');
 const n0=past.length;const rows=[];past.slice(-4).forEach(x=>rows.push({d:x.d,p:planAt(g,x.i),past:1}));fut.slice(0,28).forEach((d,j)=>rows.push({d,p:planAt(g,n0+j),past:0}));
 return `<div class="sp"><h2 style="margin:0">Календарно-тематический план</h2>${grpSel(g.id,'grp')}<label class="small">Часов в неделю <select data-sel="hours">${[2,3,4].map(x=>`<option ${x===h?'selected':''}>${x}</option>`).join('')}</select></label></div>
 <p class="small mut">План собирается автоматически из структуры учебника: темы уроков и упражнения подставлены. ${fut.length>=100?'':''}Учитель может править. Сегодня — урок №${n0}. Год заканчивается на теме «${esc(planAt(g,n0+fut.length-1).title)}».</p>
 <div class="card scroll"><table><thead><tr><th>Дата</th><th>Тема урока</th><th>Глава</th><th>Задание</th></tr></thead><tbody>${rows.map(r=>{const nm=r.p.ch?pickNums(r.p.ch,r.p.l,g.id+r.d,3):[];return `<tr style="${r.past?'opacity:.6':''}"><td>${fd(r.d)} ${['вс','пн','вт','ср','чт','пт','сб'][dow(r.d)]}</td><td>${esc(r.p.title)}</td><td class="small mut">${r.p.ch?esc(chT(r.p.ch)):'—'}</td><td class="small">${nm.length?`<a href="../#ex-${r.p.ch}-${runs(nm).join(',')}" target="_blank">упр. ${numsLabel(nm)}</a>`:r.p.type?esc(r.p.type):''}</td></tr>`}).join('')}</tbody></table></div>`},
'tea.mat'(){const g=gById(S.grp);const mats=S.mats||['prichastie','deeprich'];
 return `<div class="sp"><h2 style="margin:0">Материалы</h2>${grpSel(g.id,'grp')}</div>
 <div class="card"><h3>Прикреплено к ${esc(g.label)}</h3>${mats.map(c=>`<div class="sp" style="padding:6px 0;border-top:1px solid var(--sep)"><b>Глава «${esc(chT(c))}»</b><span class="chip">учебник</span><a class="right" href="../#ch-${c}" target="_blank">Открыть</a></div>`).join('')}
 <div class="sp" style="padding:6px 0;border-top:1px solid var(--sep)"><b>Памятка: причастный оборот</b><span class="chip">файл PDF</span><span class="right mut small">пример</span></div>
 <div class="sp" style="margin-top:12px"><select data-sel="mat">${CHSEQ.map(c=>`<option value="${c}">${esc(UCH[c].t)}</option>`).join('')}</select><button class="btn" data-act="addmat">Прикрепить главу</button><button class="btn sec" data-act="t" data-m="В рабочей версии: загрузка своих файлов (PDF, фото).">Загрузить файл</button></div></div>`},
'tea.rep'(){const g=gById(S.grp),ss=students(g);const ch=['prichastie','deeprich','nn'];
 const tp=ch.map(c=>{const a=[];ss.forEach(st=>worksOf(g,'rus').forEach((w,i)=>{if(w.ch===c){const v=cell(st,g,'rus',i);if(typeof v==='number')a.push(v)}}));return [c,mean(a)]}).filter(x=>x[1]!=null);
 const at=attention(g,'rus').slice(0,5);
 return `<div class="sp"><h2 style="margin:0">Отчёт по группе</h2>${grpSel(g.id,'grp')}</div>
 <div class="grid g2"><div class="card"><h3>Где проседают (по оценкам и тренажёру)</h3>${tp.map(([c,m])=>`<div style="margin:8px 0"><div class="sp"><b>${esc(chT(c))}</b><span class="right small">${f1(m)}</span></div><div class="bar"><i style="width:${(m-2)/3*100}%;background:${m<3.4?'var(--g2)':'var(--acc2)'}"></i></div></div>`).join('')}<p class="small mut">Тренажёр показывает, на каком шаге ошибаются чаще: есть данные об ошибках по орфограммам.</p></div>
 <div class="card"><h3>Кому помочь</h3>${at.map(x=>`<div style="padding:6px 0;border-top:1px solid var(--sep)"><a href="#" data-act="stud" data-id="${x.st.id}"><b>${esc(x.st.name)}</b></a><br><span class="small mut">${esc(x.why.join(' · '))}</span></div>`).join('')||'Все в норме'}</div></div><div id="sc">${S.card?studCard(S.card):''}</div>`},
'stu.today'(){const {g,st}=stG(S.stu);const H=hwList(g).filter(h=>h.due>=TODAY).sort((a,b)=>a.due<b.due?-1:1);const ser=nums(st,g,'rus').slice(-12);const last=[];worksOf(g,'rus').forEach((w,i)=>{const v=cell(st,g,'rus',i);if(typeof v==='number')last.push([w,v])});
 return `<div class="sp"><h2 style="margin:0">Привет, ${esc(st.first)}!</h2><span class="right small">Показать как у: ${stuSel(S.stu,'stu')}</span></div>
 <div class="card"><h3>Домашка на ближайшие дни</h3>${H.map(h=>{const d=hwDone(h,st);return `<div class="sp" style="padding:8px 0;border-top:1px solid var(--sep)"><input type="checkbox" data-act="tgl" data-k="${h.id}|${st.id}" ${d?'checked':''}><div><b>${esc(h.topic)}</b> <span class="small mut">(${esc(chT(h.ch))})</span><br><span class="small mut">${h.nums.length?'Упражнения '+numsLabel(h.nums):'Прочитать тему'}${h.test?' + тест':''} · до ${fd(h.due)}</span></div>${h.ch?`<a class="btn right" href="${hwLink(h)}" target="_blank">Открыть в учебнике</a>`:''}</div>`}).join('')||'<span class="mut">Домашки нет</span>'}</div>
 <div class="grid g2"><div class="card"><h3>Последние оценки</h3>${last.slice(-6).reverse().map(([w,v])=>`<div class="sp" style="padding:4px 0">${gcell(v)}<span>${esc(w.type)} · ${esc(w.title)}</span><span class="right small mut">${fds(w.date)}</span></div>`).join('')}</div>
 <div class="card"><h3>Динамика</h3>${spark(ser,260,60)}<p class="small mut">Средний балл за II четверть: <b>${f1(avg(st,g,'rus',2))}</b></p></div></div>`},
'stu.grades'(){const {g,st}=stG(S.stu);
 return `<div class="sp"><h2 style="margin:0">Мои оценки</h2><span class="right small">${stuSel(S.stu,'stu')}</span></div><div class="card scroll"><table><thead><tr><th>Предмет</th><th>I чт.</th><th>II чт.</th><th>Последние</th></tr></thead><tbody>${SUBJ.map(([k,v])=>{const n=nums(st,g,k).slice(-8);return `<tr><td>${v}</td><td>${f1(avg(st,g,k,1))}</td><td><b>${f1(avg(st,g,k,2))}</b></td><td>${n.map(x=>gcell(x)).join(' ')}</td></tr>`}).join('')}</tbody></table></div>`},
'stu.rank'(){const {g,st}=stG(S.stu);return `<div class="sp"><h2 style="margin:0">Рейтинг</h2><span class="right small">${stuSel(S.stu,'stu')}</span></div><p class="small mut">Режим выбирает школа (сейчас: «${{own:'только свой прогресс',group:'рейтинг группы',school_best:'топ лучших школы',school_both:'лучшие и самые низкие'}[S.vis.mode]}»).</p>`+ratingHTML(st,g,S.vis)},
'par.child'(){const {g,st}=stG(S.kid);const L=[];worksOf(g,'rus').forEach((w,i)=>{const v=cell(st,g,'rus',i);if(v!=null)L.push([w,v])});const a1=avg(st,g,'rus',1),a2=avg(st,g,'rus',2);const H=hwList(g).filter(h=>h.due>=addDays(TODAY,-3));const miss=lastN(st,g,8),al=attention(g,'rus').find(x=>x.st.id===st.id);
 return `<div class="sp"><h2 style="margin:0">${esc(st.name)}</h2><span class="right small">Мой ребёнок: ${stuSel(S.kid,'kid')}</span></div>
 <div class="grid g4" style="margin:12px 0"><div class="kpi"><b>${f1(a2)}</b><span>русский, II четверть (${f1(a1)} в I)</span></div><div class="kpi"><b>${Math.round(attPct(st,g)*100)}%</b><span>посещаемость</span></div><div class="kpi"><b>${Math.round(hwPct(st,g)*100)}%</b><span>ДЗ сдано</span></div><div class="kpi"><b>${miss} из 8</b><span>пропуски недавно</span></div></div>
 ${al?`<div class="card" style="border-color:var(--g3)"><b>Сообщение учителя (Л. Р. Каримова):</b> «${esc(st.first)} ${al.d<-.4?'стала хуже справляться с причастиями и пропустила несколько занятий. Давайте обсудим: предлагаю дополнительные упражнения (глава «Причастие», урок 4).':'нуждается в поддержке по ДЗ.'}»</div>`:''}
 <div class="grid g2"><div class="card"><h3>Последние оценки</h3>${L.slice(-7).reverse().map(([w,v])=>`<div class="sp" style="padding:4px 0">${gcell(v)}<span>${esc(w.type)} · ${esc(w.title)}</span><span class="right small mut">${fds(w.date)}</span></div>`).join('')}</div>
 <div class="card"><h3>Домашнее задание</h3>${H.map(h=>`<div style="padding:5px 0;border-top:1px solid var(--sep)"><b>${esc(h.topic)}</b><br><span class="small mut">${h.nums.length?'Упр. '+numsLabel(h.nums):'—'} · до ${fd(h.due)} · ${hwDone(h,st)?'<span class="up">сдано</span>':'не сдано'}</span></div>`).join('')}</div></div>
 <div class="card small"><h3>Какие данные о ребёнке хранятся</h3>Имя, группа, оценки, посещаемость, результаты тренажёра. Без паспортных данных, адресов и фото. <a href="#" data-act="t" data-m="Файл с данными ребёнка будет создан и отправлен вам.">Скачать данные</a> · <a href="#" data-act="t" data-m="Запрос на удаление данных отправлен администратору.">Запросить удаление</a>.</div>`},
'par.tg'(){const {g,st}=stG(S.kid);const ms=[];worksOf(g,'rus').forEach((w,i)=>{const v=cell(st,g,'rus',i);if(typeof v==='number'&&w.type!=='ответ')ms.push([w,v])});const mes=ms.slice(-3);
 const H=hwList(g).slice(-3);
 return `<div class="sp"><h2 style="margin:0">Telegram</h2><span class="right small">${stuSel(S.kid,'kid')}</span></div><p class="mut small">Система + бот: личные оценки — только в личном чате; в общем канале группы — ДЗ и объявления, без оценок.</p>
 <div class="grid g2"><div class="card"><h3>Личный чат с ботом (родитель)</h3><div class="grid">${mes.map(([w,v])=>`<div class="tg">${v>=4?'🟢':v===3?'🟡':'🔴'} <b>${esc(st.name)}</b>: ${esc(w.type)} — <b>${v}</b><br><span class="small">Русский язык · ${fds(w.date)} · ${esc(w.title)}</span></div>`).join('')}<div class="tg">📚 ДЗ: ${esc(H[H.length-1].topic)}${H[H.length-1].nums.length?', упр. '+numsLabel(H[H.length-1].nums):''}, до ${fds(H[H.length-1].due)}</div></div></div>
 <div class="card"><h3>Общий канал группы (все видят)</h3><div class="grid"><div class="tg">📣 <b>Объявление:</b> в пятницу контрольная по теме «${esc(chT(planAt(g,slotsOf(g).filter(d=>d<=TODAY).length+2).ch||'prichastie'))}»</div>${H.map(h=>`<div class="tg">📚 ДЗ на ${fds(h.due)}: ${esc(h.topic)}${h.nums.length?', упр. '+numsLabel(h.nums):''}</div>`).join('')}</div><p class="small mut">Оценок и имён нет.</p></div></div>`}};

// ═══ Личный режим (по умолчанию): «Сегодня», «Мои группы», «Журнал», «Люди», карточка, «Настройки». Данные — хранилище ядра (store): оно сохраняется в localStorage ('natija-store-v1').
// Модули funnel/billing/access/notify/multiorg выключены по умолчанию (S.mod) и включаются в «Настройках».
const MODS=NT.modules.NAMES;
const myGroups=()=>GR.slice(0,2);
const PHONE=k=>'+998 9'+(hs(k)%10)+' '+String(100+hs(k+'a')%900)+'-'+String(10+hs(k+'b')%90)+'-'+String(10+hs(k+'c')%90);

// ── хранилище: начальные данные строятся из seed один раз, дальше живут только в store
let SEEDING=false,PSTORE=null,GIDX=null,_SET=null;
const EPH={}; // демонстрационные хранилища масштабов «центр» и «школа» (в памяти, не сохраняются)
function buildSeed(sc){SEEDING=true;try{
 const GRs=groupsFor(sc),gs=GRs.slice(0,2),gB=id=>GRs.find(g=>g.id===id);
 let n=0;const store=NT.createStore({adapter:NT.adapters.memory(),now:()=>new Date(Date.UTC(2026,10,30,8,0,0)+(n++)*1000).toISOString()});const A='seed';
 store.add('orgs',{id:'main',name:'Мои группы Б и Ц'},A);store.add('subjects',{id:'rus',name:'Русский язык'},A);
 store.add('people',{id:'me',name:'Вы (учитель)',roles:[{role:'teacher'},{role:'owner'}]},A);
 gs.forEach(g=>{const ss=students(g);ss.forEach(st=>store.add('people',{id:st.id,name:st.name,roles:[{role:'student',groupId:g.id}]},A));
  store.add('groups',{id:g.id,name:g.label,grade:9,teacherId:'me',days:[1,3,5],studentIds:ss.map(s=>s.id)},A);
  [1,3,5].forEach(d=>{const start=g.gi===0?'09:00':'10:30',end=g.gi===0?'10:00':'11:30';const sl=NT.schedule.addSlot(store,{groupId:g.id,dow:d,start,end,teacherId:'me',room:'1'},A);NT.schedule.generateLessons(store,sl.id,'2026-12-01','2026-12-31',A)})});
 // работы и оценки по русскому языку — напрямую в состояние (без записи в аудит и без сохранения на каждую оценку)
 gs.forEach(g=>{const ws=worksOf(g,'rus'),ss=students(g);ws.forEach((w,wi)=>{store.state.works.push({id:w.id,org:'main',deletedAt:null,groupId:g.id,subjectId:'rus',date:w.date,type:w.type,title:w.title});
   ss.forEach(st=>{const v=gradesRow(st,g,'rus')[wi];if(v!=null)store.state.grades.push({id:store.nextId('g'),org:'main',deletedAt:null,workId:w.id,studentId:st.id,value:v})})})});
 const CR=NT.crm;
 gs.forEach(g=>students(g).forEach(st=>{const sc2=CR.ensureStudentContact(store,st.id,A);const sn=st.name.split(' ')[1];const mom=(st.sex==='f'||!/(ов|ев|ин)$/.test(sn)?sn:fem(sn));
  const pn=['Гулнора','Дилором','Шахло','Нигина','Ольга','Елена','Мунира','Зухра','Лола','Мехри'][hs(st.id+'m')%10]+' '+mom;
  const pc=CR.addContact(store,{name:pn,phone:PHONE(st.id),telegram:'',tags:['родитель'],stage:null},A);CR.addLink(store,pc.id,'parent_of',sc2.id,A);
  CR.updateContact(store,sc2.id,{phone:PHONE(st.id+'s')},A);
  // история общения: у ≈ 35 % — давно ничего (пора позвонить), у остальных звонок/сообщение в декабре
  const r=rng('ev'+st.id);if(r()>.35){const d=2+Math.floor(r()*14);const txts=['Позвонила маме: договорились о ДЗ','Написал в Telegram: напомнил о контрольной','Мама сообщила, что ребёнок болел','Обсудили оценки: просит больше упражнений'];{const ty=r()<.5?'call':'message',tx=txts[Math.floor(r()*4)],at='2026-12-'+String(d).padStart(2,'0')+'T10:00:00Z';CR.logEvent(store,pc.id,ty,tx,A,{at});CR.logEvent(store,sc2.id,ty,tx+' ('+pn.split(' ')[0]+')',A,{at})}}
  if(r()>.6)CR.logEvent(store,sc2.id,'note',['Хорошо читает вслух, пишет с ошибками в безударных','Нужна помощь с запятыми при причастных оборотах','Быстро решает, но торопится — внимательнее с условием','Стесняется отвечать у доски'][Math.floor(r()*4)],A,{at:'2026-12-0'+(2+Math.floor(r()*7))+'T11:00:00Z'});
  const dl=CR.addDeal(store,{contactId:sc2.id,title:'Абонемент, декабрь',amount:g.gi===0?600000:800000,from:'2026-12-01',to:'2026-12-31'},A);const q=r();
  if(q<.65)CR.addPayment(store,{dealId:dl.id,date:'2026-12-0'+(1+Math.floor(r()*5)),amount:dl.amount,method:['cash','card','payme'][Math.floor(r()*3)]},A);else if(q<.85)CR.addPayment(store,{dealId:dl.id,date:'2026-12-10',amount:dl.amount/2,method:'transfer'},A)}));
 // посещаемость до сегодняшнего дня (сегодняшние занятия — не отмечены; по модели демо пропуски совпадают с журналом)
 store.list('lessons').forEach(l=>{if(l.date>=TODAY)return;const g=gB(l.groupId);students(g).forEach(st=>{const a=absent(st,l.date);NT.attendance.mark(store,{lessonId:l.id,studentId:st.id,status:a?'absent':'present'},A,{feed:a})})});
 // задачи: по ученикам из «списка внимания», по группам
 gs.forEach(g=>{attention(g,'rus').slice(0,3).forEach((x,i)=>{const sc2=CR.contactForPerson(store.state,x.st.id);const par=CR.parentsOf(store.state,sc2.id)[0];
   CR.addTask(store,{contactId:sc2.id,title:'Написать родителю ('+(par?par.name:'—')+'): '+x.why[0],due:i===0?'2026-12-17':TODAY,assignee:'me'},A);
   CR.logEvent(store,sc2.id,'note','Обратить внимание: '+x.why.join('; '),A,{at:'2026-12-14T12:00:00Z'})});
  CR.addTask(store,{title:'Проверить ДЗ группы «'+g.label+'»',due:TODAY,assignee:'me',org:'main'},A)});
 CR.addTask(store,{title:'Подобрать упражнения на понедельник',due:'2026-12-21',assignee:'me'},A);
 // лиды — видны, если включена воронка
 const nL=sc==='bs'?5:sc==='center'?30:60;const POOL=POOLS[0];
 for(let i=0;i<nL;i++){const r=rng('lead'+i);const sex=r()<.5?'m':'f';const fn=(sex==='m'?POOL.m:POOL.f)[Math.floor(r()*(sex==='m'?POOL.m:POOL.f).length)],sn=POOL.s[Math.floor(r()*POOL.s.length)];
  const c=CR.addContact(store,{name:fn+' '+(sex==='f'?fem(sn):sn),phone:PHONE('l'+i),source:['Рекомендация','Instagram','Telegram','Сайт'][Math.floor(r()*4)],stage:r()<.6?'lead':'trial',tags:['9 класс'],cls:''},A);
  if(r()<.7)CR.logEvent(store,c.id,'call','Первый звонок: интересуется подготовкой к сертификату',A,{at:'2026-12-1'+(Math.floor(r()*8))+'T09:30:00Z'})}
 store.state.audit.length=0; // начальные данные — не «правки учителя»
 return store}finally{SEEDING=false}}
// переносим правки прежнего формата (S.ed, S.addW) в store: один раз, с записью в аудит (actor «migration»)
function migrateLegacy(P){if(S.edMigrated)return;const A='migration';
 ['g0','g1'].forEach(gid=>(S.addW[gid+'rus']||[]).forEach(a=>{try{if(!P.find('works',a.id))P.add('works',{id:a.id,groupId:gid,subjectId:'rus',date:a.date||TODAY,type:a.type||'самостоятельная',title:'Работа'},A)}catch(e){}}));
 Object.keys(S.ed||{}).forEach(k=>{const p=k.split('|');let wid,sid;
  if(p[0]==='rus'&&(p[1]==='g0'||p[1]==='g1')){sid=p[2];wid=p[3]}else if(p[0]==='x'&&P.find('works',p[1])){wid=p[1];sid=p[2]}else return;
  try{if(P.find('works',wid)&&P.find('people',sid)){P.setGrade(wid,sid,S.ed[k],A);delete S.ed[k]}}catch(e){}});
 delete S.addW.g0rus;delete S.addW.g1rus;S.edMigrated=true;save()}
function persistStore(){if(PSTORE)return PSTORE;
 const ad=NT.adapters.localStorage('natija-store-v1',{storage:LS});const loaded=ad.load();
 if(loaded)PSTORE=NT.createStore({adapter:ad});
 else{const seed=buildSeed('bs');PSTORE=NT.createStore({adapter:ad});PSTORE.replace(seed.state)}
 PSTORE.subscribe(()=>{GIDX=null;_SET=null});migrateLegacy(PSTORE);return PSTORE}
const ephStore=sc=>EPH[sc]||(EPH[sc]=buildSeed(sc));
const PS=()=>{const st=S.scale==='bs'?persistStore():ephStore(S.scale);
 if(JSON.stringify(st.settings().modules)!==JSON.stringify(S.mod))Object.keys(S.mod).forEach(k=>{if(st.settings().modules[k]!==S.mod[k])NT.modules.set(st,k,S.mod[k],'me')});return st};
const ST=()=>PS().state;
const CRM=()=>NT.crm;
// настройки школы (шкала, веса, четверти): из хранилища, кэш сбрасывается при любой правке
SETT=()=>{if(SEEDING)return SETD;if(!_SET)_SET=persistStore().settings();return _SET};
const usePS=()=>S.scale==='bs'&&!SEEDING;
function gidx(){if(!GIDX){GIDX=new Map();persistStore().state.grades.forEach(g=>{if(!g.deletedAt)GIDX.set(g.workId+'|'+g.studentId,g.value)})}return GIDX}
storeCell=(wid,sid)=>{const v=gidx().get(wid+'|'+sid);return v===undefined?null:v};
// поставить оценку в store (аудит + правило «оценка 2 → уведомление»)
function putGrade(w,st,value){const P=persistStore();
 try{P.setGrade(w.id,st.id,value,'me')}catch(e){toast(e.message);return}
 if(value===2){const made=NT.notify.scan(P,w.date,'me');if(made.length)toast(T('toast.notify',{n:made.length}))}}
// лишние (добавленные учителем) работы группы
function extraWorks(g,subj){if(usePS()&&subj==='rus'){const seed=new Set(worksOf(g,'rus').map(w=>w.id));
  return persistStore().list('works').filter(w=>w.groupId===g.id&&w.subjectId==='rus'&&!seed.has(w.id)).map(w=>({id:w.id,date:w.date,type:w.type,q:qOf(w.date),ps:true}))}
 return S.addW[g.id+subj]||[]}
const xval=(a,st)=>a.ps?storeCell(a.id,st.id):S.ed['x|'+a.id+'|'+st.id];
const nextGrade=cur=>cur==null?5:cur===5?4:cur===4?3:cur===3?2:cur===2?'н':null;
function clearCaches(){for(const k in wCache)delete wCache[k];for(const k in gcache)delete gcache[k]}

const EVN=()=>{const o={};Object.keys(NT.crm.EVENT_NAMES).forEach(k=>o[k]=T('ev.'+k));return o};
const fdt=a=>fd(a.slice(0,10));
const moneyF=v=>String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g,'\u00a0')+'\u00a0'+T('cur');
const stOfContact=c=>c&&c.personId?student(...c.personId.slice(1).split('s').map(Number)):null;
const gOfContact=c=>{const p=ST().people.find(x=>x.id===c.personId);const gid=p&&p.roles[0].groupId;return gid?gById(gid):null};
function feedHTML(cid,n){const ev=CRM().feed(ST(),cid,{limit:n||12,types:S.mod.billing?null:CRM().EVENT_TYPES.filter(t=>t!=='payment')});const nm=EVN();return ev.length?ev.map(e=>`<div class="sp" style="padding:5px 0;border-top:1px solid var(--sep);align-items:flex-start"><span class="chip">${nm[e.type]}</span><span style="flex:1;min-width:150px">${esc(e.text)}</span><span class="small mut">${fdt(e.at)}</span></div>`).join(''):`<span class="mut small">${T('feed.empty')}</span>`}
function taskRows(list){return list.map(t=>{const c=t.contactId?ST().contacts.find(x=>x.id===t.contactId):null;const over=t.due<TODAY;
 return `<div class="sp" style="padding:7px 0;border-top:1px solid var(--sep)"><button class="btn sec" style="padding:2px 9px" data-act="taskdone" data-id="${t.id}">${T('btn.done')}</button><span style="flex:1;min-width:150px">${esc(t.title)}${c?` · <a href="#" data-act="pcard" data-id="${c.id}">${esc(c.name)}</a>`:''}</span><span class="chip ${over?'w':''}">${over?T('task.over')+' · ':''}${fd(t.due)}</span></div>`}).join('')||`<span class="mut small">${T('task.none')}</span>`}
const SNAME=()=>({present:T('att.present'),absent:T('att.absent'),late:T('att.late'),excused:T('att.excused')});
function lessonBlock(l){const g=gById(l.groupId),ss=students(g);const idx=slotsOf(g).filter(d=>d<l.date).length,p=planAt(g,idx);const nm=p.ch?pickNums(p.ch,p.l,g.id+l.date,3):[];
 const marked=ss.filter(s=>ST().attendance.some(a=>!a.deletedAt&&a.lessonId===l.id&&a.studentId===s.id)).length;const open=S.mark===l.id;const SN=SNAME();
 return `<div class="card" style="margin:0"><div class="sp"><b>${l.start}–${l.end}</b><span class="chip">${esc(g.label)}</span><span class="chip ${marked===ss.length?'ok':''}">${T('les.marked',{a:marked,b:ss.length})}</span><button class="btn sec right" data-act="mark" data-id="${l.id}" style="padding:3px 10px">${open?T('btn.collapse'):T('btn.mark')}</button></div>
 <div style="margin:6px 0"><b>${esc(p.title)}</b>${p.ch?` <span class="small mut">(${esc(chT(p.ch))})</span>`:''}</div>
 <div class="small">${nm.length?`${T('les.hw')}: <a href="../#ex-${p.ch}-${runs(nm).join(',')}" target="_blank">${T('ex.short')} ${numsLabel(nm)}</a>`:p.type?esc(p.type):''}</div>
 ${open?`<div class="sp" style="margin-top:10px;gap:6px">${ss.map(s=>{const a=ST().attendance.find(x=>!x.deletedAt&&x.lessonId===l.id&&x.studentId===s.id);const v=a?a.status:null;return `<button class="chip" style="cursor:pointer;border:1px solid var(--sep);${v==='absent'?'background:#f8d9d3;color:#8a2b20':v==='present'?'background:#d6ecdf;color:#1f6b40':v?'background:#fbe9b7;color:#6b4a00':''}" data-act="cyc2" data-l="${l.id}" data-s="${s.id}">${esc(s.name.split(' ')[0])}: ${v?SN[v]:'—'}</button>`}).join('')}</div><div class="small mut" style="margin-top:6px">${T('les.markhint')}</div>`:''}</div>`}

// напоминание о резервной копии (раз в неделю, если включено в настройках)
const backupDue=()=>{const b=S.backup;if(!b||!b.remind)return false;const last=b.last||0;return Date.now()-last>=7*864e5};
VIEWS['me.today']=function(){const ls=NT.schedule.timetable(ST(),'main',{from:TODAY,to:TODAY});const me=NT.crm.tasks(ST(),'main',{status:'open',assignee:'me'}).filter(t=>t.due<=addDays(TODAY,7));
 const call=NT.crm.whoToCall(ST(),'main',TODAY).filter(x=>x.contact.personId&&(x.why.some(w=>w.kind==='stale'||w.kind==='overdue')||(S.mod.billing&&x.why.some(w=>w.kind==='debt')))).slice(0,6);
 return `${backupDue()?`<div class="card" style="border-color:var(--g3)"><div class="sp"><b>${T('backup.remind')}</b><button class="btn right" data-act="export">${T('btn.export')}</button><button class="btn sec" data-act="snooze">${T('btn.later')}</button></div></div>`:''}
 <div class="sp"><h2 style="margin:0">${T('today.h')}</h2></div>
 <h3 style="margin-top:12px">${T('today.lessons')}</h3><div class="grid g2">${ls.map(lessonBlock).join('')||`<div class="card mut">${T('today.nolessons')}</div>`}</div>
 <div class="card" style="margin-top:14px"><h3>${T('today.tasks')} <span class="chip">${me.length}</span></h3>${taskRows(me)}
 <div class="sp" style="margin-top:10px"><input type="text" id="tnew" placeholder="${T('task.new')}" style="flex:1;min-width:150px"><input type="date" id="tdue" value="${addDays(TODAY,1)}"><button class="btn" data-act="taskadd">${T('btn.add')}</button></div></div>
 <div class="card"><h3>${T('today.call')} <span class="chip">${call.length}</span></h3><p class="small mut">${T('today.callhint')}${S.mod.billing?T('today.callhint.debt'):''}.</p>
 ${call.map(x=>{const c=x.contact,par=NT.crm.parentsOf(ST(),c.id)[0];return `<div class="sp" style="padding:7px 0;border-top:1px solid var(--sep)"><a href="#" data-act="pcard" data-id="${c.id}"><b>${esc(c.name)}</b></a><span class="chip">${esc(c.cls)}</span><span class="small mut" style="flex:1;min-width:140px">${par?esc(par.name)+' · '+esc(par.phone):''}</span>${x.why.filter(w=>w.kind!=='debt'||S.mod.billing).map(w=>`<span class="chip w">${w.kind==='stale'?(w.never?T('call.never'):T('call.days',{n:w.days})):w.kind==='overdue'?T('call.over',{n:w.count}):T('call.debt',{x:moneyF(w.amount)})}</span>`).join('')}${par?`<button class="btn sec" style="padding:2px 9px" data-act="callnow" data-id="${par.id}">${T('btn.logcall')}</button>`:''}</div>`}).join('')||`<span class="mut small">${T('today.allok')}</span>`}</div>`};

function grpStats(g){const ss=students(g);const a=mean(ss.map(s=>avg(s,g,'rus',2)).filter(v=>v!=null));const att=mean(ss.map(s=>NT.attendance.stats(ST(),s.id,{groupId:g.id}).pct).filter(v=>v!=null));return{n:ss.length,a,att}}
const schedTxt=g=>T('days.mwf')+', '+(g.gi===0?'09:00–10:00':'10:30–11:30');
VIEWS['me.groups']=function(){if(S.pgrp&&myGroups().some(g=>g.id===S.pgrp))return groupDetail(gById(S.pgrp));
 return `<h2>${T('groups.h')}</h2><div class="grid g2">${myGroups().map(g=>{const s=grpStats(g);const nx=NT.schedule.timetable(ST(),'main',{groupId:g.id,from:TODAY}).slice(0,1)[0];
 return `<div class="card" style="margin:0"><div class="sp"><h3 style="margin:0">${esc(g.label)}</h3><span class="chip">9 ${T('grade.cls')}</span><span class="chip">${g.gi===0?T('grp.weaker'):T('grp.stronger')}</span></div>
 <div class="grid g4" style="margin:10px 0"><div class="kpi"><b>${s.n}</b><span>${T('kpi.students')}</span></div><div class="kpi"><b>${f1(s.a)}</b><span>${T('kpi.avg2')}</span></div><div class="kpi"><b>${s.att==null?'—':Math.round(s.att*100)+'%'}</b><span>${T('kpi.att')}</span></div></div>
 <div class="small mut">${schedTxt(g)}${nx?' · '+T('grp.next')+': '+fd(nx.date):''}</div><div class="sp" style="margin-top:10px"><button class="btn" data-act="pgrp" data-id="${g.id}">${T('btn.opengrp')}</button></div></div>`}).join('')}</div>`};
function groupDetail(g){const ss=students(g);const idx=slotsOf(g).filter(d=>d<=TODAY).length;const plan=[0,1,2,3,4].map(j=>planAt(g,idx+j));const H=hwList(g).slice().reverse().slice(0,3);const al=attention(g,'rus').map(x=>x.st.id);
 return `<div class="sp"><button class="btn sec" data-act="pgrp0">${T('btn.allgroups')}</button><h2 style="margin:0">${esc(g.label)}</h2><span class="chip">${schedTxt(g).split(',')[0]}, ${g.gi===0?'09:00':'10:30'}</span></div>
 <div class="card" style="margin-top:12px"><h3>${T('grp.students')}</h3><div class="scroll" style="max-height:360px"><table><thead><tr><th>${T('th.student')}</th><th>${T('th.score')}</th><th>${T('th.att')}</th><th>${T('th.hw')}</th><th></th></tr></thead><tbody>${ss.map(s=>{const c=NT.crm.contactForPerson(ST(),s.id),a=avg(s,g,'rus',2),at=NT.attendance.stats(ST(),s.id,{groupId:g.id}).pct;
 return `<tr><td><a href="#" data-act="pcard" data-id="${c.id}">${esc(s.name)}</a></td><td>${f1(a)}</td><td>${at==null?'—':Math.round(at*100)+'%'}</td><td>${Math.round(hwPct(s,g)*100)}%</td><td>${al.includes(s.id)?`<span class="chip w">${T('chip.attention')}</span>`:''}</td></tr>`}).join('')}</tbody></table></div></div>
 <div class="grid g2"><div class="card"><h3>${T('grp.plan')}</h3>${plan.map((p,j)=>{const nm=p.ch?pickNums(p.ch,p.l,g.id+'plan'+j,3):[];return `<div style="padding:6px 0;border-top:1px solid var(--sep)"><b>${esc(p.title)}</b><br><span class="small mut">${p.ch?esc(chT(p.ch))+' · ':''}${nm.length?`<a href="../#ex-${p.ch}-${runs(nm).join(',')}" target="_blank">${T('ex.short')} ${numsLabel(nm)}</a>`:p.type||''}</span></div>`}).join('')}</div>
 <div class="card"><h3>${T('grp.hw')}</h3>${H.map(h=>`<div style="padding:6px 0;border-top:1px solid var(--sep)"><b>${hwT(h)}</b><br><span class="small mut">${h.nums.length?`<a href="${hwLink(h)}" target="_blank">${T('ex.short')} ${numsLabel(h.nums)}</a>`:T('hw.read')} · ${T('hw.until')} ${fd(h.due)}</span></div>`).join('')}
 <div class="sp" style="margin-top:10px"><button class="btn sec" data-act="goto" data-tab="hw" data-g="${g.id}">${T('btn.givehw')}</button><button class="btn sec" data-act="goto" data-tab="jour" data-g="${g.id}">${T('btn.journal')}</button><button class="btn sec" data-act="goto" data-tab="ktp" data-g="${g.id}">${T('btn.ktp')}</button></div></div></div>`}

// «Журнал»: таблица оценок группы + последние правки с откатом (из журнала аудита ядра)
const AUDIT_KINDS=['grades','attendance','settings','orgs'];
function auditText(e){const st=ST(),sh=v=>v==null?'—':v;
 if(e.kind==='grades'){const g=st.grades.find(x=>x.id===e.entityId);const w=g&&st.works.find(x=>x.id===g.workId),p=g&&st.people.find(x=>x.id===g.studentId);
  const gv=o=>o&&o.value!==undefined?o.value:o&&'deletedAt' in o?(o.deletedAt?null:g&&g.value):null;
  return (p?p.name:'?')+' · '+(w?esc(w.type)+' '+fds(w.date):'')+': '+sh(gv(e.before))+' → '+sh(gv(e.after))}
 if(e.kind==='attendance'){const a=st.attendance.find(x=>x.id===e.entityId),p=a&&st.people.find(x=>x.id===a.studentId),SN=SNAME();
  const b=e.before&&e.before.status,n=e.after&&e.after.status;return (p?p.name:'?')+' · '+(a?fds(a.date):'')+': '+(b?SN[b]:'—')+' → '+(n?SN[n]:'—')}
 if(e.kind==='settings'){const k=e.entityId.split('/')[1];return T('set.changed')+': '+(I18.has('setkey.'+k)?T('setkey.'+k):k)}
 return T('set.changed')+': '+esc(e.kind)}
function auditCard(){const h=persistStore().history().filter(e=>AUDIT_KINDS.includes(e.kind)).slice(0,14);
 return `<div class="card"><h3>${T('audit.h')}</h3><p class="small mut">${T('audit.hint')}</p>${h.map(e=>{const can=!e.rolledBack&&['create','update','delete','restore'].includes(e.action);
  return `<div class="sp" style="padding:5px 0;border-top:1px solid var(--sep)" data-aud="${e.id}"><span class="small mut">${esc(e.at.slice(5,16).replace('T',' '))}</span><span class="chip">${T('act.'+e.action)}</span><span class="small" style="flex:1;min-width:160px">${auditText(e)}</span>${can?`<button class="btn sec" style="padding:2px 9px" data-act="rollback" data-id="${e.id}">${T('btn.rollback')}</button>`:e.rolledBack?`<span class="small mut">${T('audit.rolled')}</span>`:''}</div>`}).join('')||`<span class="mut small">${T('audit.none')}</span>`}</div>`}
VIEWS['me.jour']=function(){return VIEWS['tea.jour']()+(usePS()?auditCard():'')};

function peopleList(opts){opts=opts||{};const st=ST(),f=S.pf||'all',q=S.pq||'';const flt={q};
 let list=NT.crm.search(st,'main',flt,TODAY).filter(c=>c.type==='person');
 if(!S.mod.funnel&&!opts.all)list=list.filter(c=>c.stage!=='lead'&&c.stage!=='trial');
 if(f==='students')list=list.filter(c=>c.personId);else if(f==='parents')list=list.filter(c=>c.tags.includes('родитель'));else if(f!=='all'&&f[0]==='g')list=list.filter(c=>c.personId&&c.cls===gById(f).label);else if(f.indexOf('st:')===0)list=list.filter(c=>c.stage===f.slice(3));
 const stages=NT.crm.cfg(st).pipeline;
 return `<div class="sp"><input type="text" data-sel="pq" value="${esc(q)}" placeholder="${T('ppl.search')}" style="flex:1;min-width:160px"><select data-sel="pf"><option value="all">${T('ppl.all')}</option><option value="students" ${f==='students'?'selected':''}>${T('ppl.students')}</option><option value="parents" ${f==='parents'?'selected':''}>${T('ppl.parents')}</option>${myGroups().map(g=>`<option value="${g.id}" ${f===g.id?'selected':''}>${esc(g.label)}</option>`).join('')}${S.mod.funnel?stages.map(s=>`<option value="st:${s.id}" ${f==='st:'+s.id?'selected':''}>${T('ppl.stage')}: ${esc(s.name)}</option>`).join(''):''}</select></div>
 <div class="small mut" style="margin:6px 0">${T('ppl.found')}: ${list.length}</div>
 <div class="card" style="padding:4px 14px">${list.slice(0,60).map(c=>{const s=NT.crm.summary(st,c,TODAY);const kids=NT.crm.childrenOf(st,c.id);
 return `<div class="sp" style="padding:8px 0;border-top:1px solid var(--sep)"><a href="#" data-act="pcard" data-id="${c.id}"><b>${esc(c.name)}</b></a>${c.cls?`<span class="chip">${esc(c.cls)}</span>`:''}${kids.length?`<span class="chip">${T('ppl.parent')}: ${esc(kids[0].name.split(' ')[0])}</span>`:''}${S.mod.funnel&&c.stage?`<span class="chip">${esc((stages.find(x=>x.id===c.stage)||{}).name||'')}</span>`:''}${S.mod.billing&&s.debt>0?`<span class="chip w">${T('call.debt',{x:moneyF(s.debt)})}</span>`:''}${s.overdue?`<span class="chip w">${T('ppl.taskover')}</span>`:''}<span class="small mut right">${esc(c.phone||'')}</span></div>`}).join('')||`<span class="mut small">${T('ppl.none')}</span>`}${list.length>60?`<div class="small mut" style="padding:8px 0">${T('ppl.first60')}</div>`:''}</div>`}
VIEWS['me.people']=function(){return `<h2>${T('ppl.h')}</h2><p class="small mut">${T('ppl.hint')} ${S.mod.funnel?'':T('ppl.funneloff')}</p>`+peopleList()+`<div id="sc">${S.pcard?contactCard(S.pcard):''}</div>`};

function contactCard(id){const st=ST(),c=st.contacts.find(x=>x.id===id&&!x.deletedAt);if(!c)return '';const sObj=stOfContact(c);const g=c.personId?gOfContact(c):null;const stages=NT.crm.cfg(st).pipeline;
 const parents=NT.crm.parentsOf(st,c.id),kids=NT.crm.childrenOf(st,c.id);const tasks=NT.crm.tasks(st,'main',{status:'open',contactId:c.id});
 let h=`<div class="card"><div class="sp"><h3 style="margin:0">${esc(c.name)}</h3>${c.cls?`<span class="chip">${esc(c.cls)}</span>`:''}${c.tags.map(t=>`<span class="chip">${esc(t)}</span>`).join('')}<button class="btn sec right" data-act="pclose">${T('btn.close')}</button></div>
 <div class="small mut" style="margin-top:4px">${esc(c.phone||T('card.nophone'))}</div>`;
 if(S.mod.funnel&&c.stage!=null)h+=`<div class="sp" style="margin-top:8px"><span class="small">${T('ppl.stage')}:</span><select data-sel="cstage" data-id="${c.id}">${stages.map(s=>`<option value="${s.id}" ${s.id===c.stage?'selected':''}>${esc(s.name)}</option>`).join('')}</select></div>`;
 if(sObj&&g){const a=avg(sObj,g,'rus',2),a1=avg(sObj,g,'rus',1),at=NT.attendance.stats(st,sObj.id,{groupId:g.id}),al=attention(g,'rus').find(x=>x.st.id===sObj.id),wk=weakTopic(sObj,g);const last=[];worksOf(g,'rus').forEach((w,i)=>{const v=cell(sObj,g,'rus',i);if(typeof v==='number')last.push([w,v])});
  h+=`<div class="grid g4" style="margin:10px 0"><div class="kpi"><b>${f1(a1)} → ${f1(a)}</b><span>${T('kpi.rus12')}</span></div><div class="kpi"><b>${at.pct==null?'—':Math.round(at.pct*100)+'%'}</b><span>${T('kpi.att')} (${T('kpi.misses',{n:at.absent})})</span></div><div class="kpi"><b>${Math.round(hwPct(sObj,g)*100)}%</b><span>${T('kpi.hw')}</span></div><div class="kpi">${spark(nums(sObj,g,'rus').slice(-14))}<span>${T('kpi.dyn')}</span></div></div>
  <p><b>${T('card.attn')}:</b> ${al?esc(al.why.join('; ')):T('card.noalarm')}${wk?` · ${T('card.repeat')} <a href="../#ch-${wk}" target="_blank">«${esc(chT(wk))}»</a>`:''}</p>
  <p><b>${T('card.handed')}:</b> ${last.slice(-8).reverse().map(([w,v])=>`<span title="${esc(w.type+' · '+w.title)}">${gcell(v)}</span>`).join(' ')||'—'}</p>`}
 if(parents.length)h+=`<div style="margin:6px 0"><b>${T('card.parents')}:</b> ${parents.map(p=>`<a href="#" data-act="pcard" data-id="${p.id}">${esc(p.name)}</a> <span class="small mut">${esc(p.phone)}</span> <button class="btn sec" style="padding:1px 8px" data-act="callnow" data-id="${p.id}">${T('btn.logcall')}</button>`).join('<br>')}</div>`;
 if(kids.length)h+=`<div style="margin:6px 0"><b>${T('card.kids')}:</b> ${kids.map(k=>`<a href="#" data-act="pcard" data-id="${k.id}">${esc(k.name)}</a>`).join(', ')}</div>`;
 if(S.mod.billing){const d=NT.crm.debt(st,c.id,TODAY);const deals=st.deals.filter(x=>!x.deletedAt&&x.contactId===c.id);
  if(deals.length)h+=`<div class="card" style="background:var(--tint)"><b>${T('card.pay')}:</b> ${deals.map(x=>{const b=NT.crm.dealBalance(st,x.id);return `${esc(x.title)} — ${moneyF(x.amount)}, ${T('card.paid')} ${moneyF(b.paid)}`}).join('; ')}<div class="sp" style="margin-top:6px">${d.debt>0?`<span class="chip w">${T('call.debt',{x:moneyF(d.debt)})}</span><button class="btn sec" data-act="payfull" data-id="${c.id}">${T('btn.payfull')}</button>`:`<span class="chip ok">${T('card.nodebt')}</span>`}</div></div>`}
 h+=`<div class="sp" style="margin-top:8px"><input type="text" id="nt" placeholder="${T('card.notephd')}" style="flex:1;min-width:160px"><button class="btn" data-act="addnote" data-id="${c.id}">${T('btn.note')}</button><button class="btn sec" data-act="addcall" data-id="${c.id}">${T('btn.call')}</button><button class="btn sec" data-act="addmsg" data-id="${c.id}">${T('btn.msg')}</button></div>
 <h3 style="margin-top:14px">${T('card.tasks')}</h3>${taskRows(tasks)}<div class="sp" style="margin-top:8px"><input type="text" id="tt" placeholder="${T('card.taskphd')}" style="flex:1;min-width:160px"><input type="date" id="td" value="${addDays(TODAY,1)}"><button class="btn sec" data-act="addtask" data-id="${c.id}">${T('btn.addtask')}</button></div>
 <h3 style="margin-top:14px">${T('card.hist')}</h3>${feedHTML(c.id,15)}</div>`;return h}

// «Настройки»: язык, школа (название, шкала, веса, четверти, каникулы), «Где хранятся данные», модули, очередь уведомлений, права
const LANG_NAMES={ru:'Русский',uz:'Ўзбекча'};
function schoolCard(){const P=persistStore(),s=P.settings(),org=P.find('orgs','main');
 const num=(id,v,step)=>`<input type="number" id="${id}" value="${v}" step="${step||1}" style="width:78px">`;
 return `<div class="card"><h3>${T('sch.h')}</h3><p class="small mut">${T('sch.hint')}</p>
 <div class="sp" style="margin-bottom:10px"><label class="small">${T('sch.orgname')}<br><input type="text" id="s-org" value="${esc(org?org.name:'')}" style="min-width:220px"></label><button class="btn sec" data-act="setsave" data-k="org">${T('btn.save')}</button></div>
 <div class="sp" style="margin-bottom:10px"><label class="small">${T('sch.min')}<br>${num('s-min',s.scale.min)}</label><label class="small">${T('sch.max')}<br>${num('s-max',s.scale.max)}</label><label class="small">${T('sch.pass')}<br>${num('s-pass',s.scale.pass)}</label><button class="btn sec" data-act="setsave" data-k="scale">${T('btn.save')}</button></div>
 <div style="margin-bottom:10px"><div class="small mut">${T('sch.weights')}</div><div class="sp">${Object.keys(s.weights).map(k=>`<label class="small">${esc(k)}<br>${num('s-w-'+k,s.weights[k],.5)}</label>`).join('')}<button class="btn sec" data-act="setsave" data-k="weights">${T('btn.save')}</button></div></div>
 <div style="margin-bottom:10px"><div class="small mut">${T('sch.quarters')}</div>${s.quarters.map(q=>`<div class="sp" style="margin:3px 0"><b>${q.n}</b><input type="date" id="s-q${q.n}a" value="${q.from}"><span>—</span><input type="date" id="s-q${q.n}b" value="${q.to}"></div>`).join('')}<button class="btn sec" data-act="setsave" data-k="quarters">${T('btn.save')}</button></div>
 <div><div class="small mut">${T('sch.breaks')}</div><textarea id="s-br" rows="4" style="width:100%;max-width:420px;font:inherit;font-size:13px;border:1px solid var(--sep);border-radius:9px;padding:7px;background:var(--card);color:var(--ink)">${esc(s.breaks.map(b=>b.join(' ')).join('\n'))}</textarea><div class="small mut">${T('sch.holidays')}</div><textarea id="s-hol" rows="3" style="width:100%;max-width:420px;font:inherit;font-size:13px;border:1px solid var(--sep);border-radius:9px;padding:7px;background:var(--card);color:var(--ink)">${esc(s.holidays.join('\n'))}</textarea><div><button class="btn sec" data-act="setsave" data-k="breaks">${T('btn.save')}</button></div></div></div>`}
function dataCard(){const P=persistStore(),n=P.state,sz=Math.round(JSON.stringify(n).length/1024);const b=S.backup||{};
 return `<div class="card" id="datacard"><h3>${T('data.h')}</h3>
 <p class="small">${T('data.p1')}</p><ul class="small" style="margin:6px 0 10px 18px;padding:0"><li>${T('data.l1')}</li><li>${T('data.l2')}</li><li>${T('data.l3')}</li><li>${T('data.l4')}</li></ul>
 <p class="small mut">${T('data.size',{kb:sz,n:n.people.length,g:n.grades.filter(x=>!x.deletedAt).length,a:n.audit.length})}</p>
 <div class="sp"><button class="btn" data-act="export">${T('btn.export')}</button><label class="btn sec" style="cursor:pointer">${T('btn.import')}<input type="file" id="impfile" accept=".json,application/json" class="hide"></label><button class="btn sec" data-act="reset">${T('btn.reset')}</button></div>
 <label class="opt" style="margin-top:10px"><input type="checkbox" data-act="remind" ${b.remind?'checked':''}><span><b>${T('backup.set')}</b><br><span class="small mut">${b.last?T('backup.last')+': '+new Date(b.last).toISOString().slice(0,10):T('backup.never')}</span></span></label>
 <div class="small mut" id="netinfo">${T('data.net')}</div><div class="sp" style="margin-top:6px"><button class="btn sec hide" id="installbtn" data-act="install">${T('btn.install')}</button></div></div>`}
VIEWS['me.set']=function(){const q=NT.notify.queue(ST(),'main');
 return `<h2>${T('set.h')}</h2><p class="mut small">${T('set.hint')}</p>
 <div class="card"><h3>${T('lang.h')}</h3><div class="seg" role="group">${I18.langs.map(l=>`<button data-act="lang" data-l="${l}" aria-pressed="${I18.lang()===l}">${LANG_NAMES[l]}</button>`).join('')}</div><p class="small mut" style="margin:8px 0 0">${T('lang.note')}</p></div>
 ${schoolCard()}
 ${dataCard()}
 <div class="card"><h3>${T('mod.h')}</h3>${Object.keys(MODS).map(k=>`<label class="opt"><input type="checkbox" data-act="mod" data-m="${k}" ${S.mod[k]?'checked':''}><span><b>${T('mod.'+k)}</b><br><span class="small mut">${T('moddesc.'+k)}</span></span></label>`).join('')}</div>
 ${S.mod.notify?`<div class="card"><h3>${T('q.h')}</h3><p class="small mut">${T('q.hint')}${S.mod.billing?T('q.hint.debt'):''}). ${T('q.hint2')}</p><div class="sp"><button class="btn" data-act="scan">${T('q.scan')}</button><button class="btn sec" data-act="dispatch">${T('q.dispatch')}</button></div>
 <div class="scroll" style="max-height:300px;margin-top:8px"><table><tbody>${q.slice(-30).reverse().map(n=>`<tr><td><span class="chip ${n.status==='failed'?'w':n.status==='sent'?'ok':''}">${n.status==='sent'?T('q.sent'):n.status==='queued'?T('q.queued'):n.status==='failed'?T('q.failed'):T('q.cancelled')}</span></td><td class="small">${esc(n.recipientName)} · ${n.channel} · ${n.lang}</td><td class="small">${esc(n.text)}${n.error?` <span class="dn">(${esc(n.error)})</span>`:''}</td></tr>`).join('')||`<tr><td class="mut small">${T('q.empty')}</td></tr>`}</tbody></table></div></div>`:''}
 ${S.mod.access?`<div class="card"><h3>${T('acc.h')}</h3><p class="small mut">${T('acc.hint')}</p><div class="scroll" style="max-height:260px"><table><thead><tr><th>${T('acc.role')}</th><th>${T('acc.reads')}</th></tr></thead><tbody>${['owner','director','deputy','teacher','homeroom','parent','student'].map(r=>`<tr><td>${NT.ROLE_NAMES[r]}</td><td class="small">${NT.access.ENTITIES.filter(e=>{const v=NT.access.defaultAccess()[r][e].read;return v}).map(e=>NT.access.ENTITY_NAMES[e]+(NT.access.defaultAccess()[r][e].read==='own'?T('acc.own'):'')).join(', ')}</td></tr>`).join('')}</tbody></table></div></div>`:''}`};

VIEWS['dir.crm']=function(){const st=ST(),tab=S.crmTab&&S.crmTab!=='x'?S.crmTab:(S.mod.funnel?'funnel':'list');const tabs=[...(S.mod.funnel?[['funnel',T('crm.funnel')]]:[]),['list',T('crm.contacts')],['tasks',T('crm.tasks')],...(S.mod.billing?[['debts',T('crm.debts')]]:[])];
 const cur=tabs.some(x=>x[0]===tab)?tab:tabs[0][0];let body='';
 if(cur==='funnel'){const f=NT.crm.funnel(st,'main');body=`<div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(min(150px,100%),1fr))">${f.map(x=>`<div class="card" style="margin:0"><div class="sp"><b>${esc(x.stage.name)}</b><span class="chip right">${x.count}</span></div>${x.ids.slice(0,6).map(id=>{const c=st.contacts.find(k=>k.id===id);return `<div class="small" style="padding:3px 0;border-top:1px solid var(--sep)"><a href="#" data-act="pcard" data-id="${id}">${esc(c.name)}</a></div>`}).join('')}${x.count>6?`<div class="small mut">${T('crm.more',{n:x.count-6})}</div>`:''}</div>`).join('')}</div>`}
 else if(cur==='list')body=peopleList({all:true});
 else if(cur==='tasks'){const t=NT.crm.tasks(st,'main',{status:'open'}).filter(x=>x.due<=TODAY);body=`<div class="card"><h3>${T('crm.tasktoday')} <span class="chip">${t.length}</span></h3>${taskRows(t)}</div>`}
 else{const d=NT.crm.debtors(st,'main',TODAY);body=`<div class="card"><h3>${T('crm.debts')} <span class="chip">${d.length}</span></h3>${d.slice(0,40).map(x=>`<div class="sp" style="padding:6px 0;border-top:1px solid var(--sep)"><a href="#" data-act="pcard" data-id="${x.contact.id}"><b>${esc(x.contact.name)}</b></a><span class="chip">${esc(x.contact.cls)}</span><span class="right dn"><b>${moneyF(x.debt)}</b></span></div>`).join('')||`<span class="mut small">${T('crm.nodebts')}</span>`}</div>`}
 return `<div class="sp"><h2 style="margin:0">CRM</h2><div class="seg right">${tabs.map(([k,v])=>`<button data-act="crmtab" data-k="${k}" aria-pressed="${cur===k}">${v}</button>`).join('')}</div></div><div style="margin-top:12px">${body}</div><div id="sc">${S.pcard?contactCard(S.pcard):''}</div>`};

let evSeq=0;const evAt=()=>TODAY+'T18:'+String(Math.min(59,++evSeq)).padStart(2,'0')+':00Z';
function logTalk(cid,type,text){const st=PS(),kids=NT.crm.childrenOf(st.state,cid);NT.crm.logEvent(st,cid,type,text,'me',{at:evAt()});kids.forEach(k=>NT.crm.logEvent(st,k.id,type,text+' ('+(st.state.contacts.find(c=>c.id===cid).name.split(' ')[0])+')','me',{at:evAt()}))}

// ── резервная копия: всё состояние ядра + вид экранов одним файлом
function exportText(){return NT.backup.toJSON(persistStore(),{ui:S})}
function download(name,text,type){const b=new Blob([text],{type:type||'application/json'}),u=URL.createObjectURL(b),l=document.createElement('a');l.href=u;l.download=name;document.body.appendChild(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(u),2000)}
function doExport(){download('natija-'+new Date().toISOString().slice(0,10)+'.json',exportText());S.backup=Object.assign({remind:false,last:null},S.backup,{last:Date.now()});save();toast(T('toast.exported'));render()}
function doImport(text){const r=NT.backup.parse(text);if(!r.ok){toast(r.error);return}
 if(!confirm(T('imp.confirm',{n:r.counts.people,g:r.counts.grades,at:(r.at||'').slice(0,10)})))return;
 persistStore();NT.backup.apply(PSTORE,text,'me');
 if(r.extra&&r.extra.ui)S=Object.assign(JSON.parse(JSON.stringify(S0)),r.extra.ui,{edMigrated:true});
 clearCaches();GIDX=null;_SET=null;S.pcard=null;S.card=null;render();toast(T('toast.imported'))}
function resetAll(){if(!confirm(T('reset.confirm')))return;
 const lang=I18.lang();persistStore();PSTORE.replace(buildSeed('bs').state);STORE.clear();S=JSON.parse(JSON.stringify(S0));S.edMigrated=true;S.lang=lang;
 for(const k in EPH)delete EPH[k];clearCaches();GIDX=null;_SET=null;render();toast(T('toast.reset'))}
function saveSettings(k){const P=persistStore(),A='me',v=id=>document.getElementById(id);
 try{
  if(k==='org'){const nm=v('s-org').value.trim();if(!nm)throw new Error(T('err.name'));P.update('orgs','main',{name:nm},A)}
  else if(k==='scale'){const min=+v('s-min').value,max=+v('s-max').value,pass=+v('s-pass').value;if(!(Number.isInteger(min)&&Number.isInteger(max)&&min>=0&&max>min&&max<=100))throw new Error(T('err.scale'));if(!(pass>=min&&pass<=max))throw new Error(T('err.pass'));
   P.setSetting('main','scale',Object.assign({},P.settings().scale,{min,max,pass}),A)}
  else if(k==='weights'){const w={};Object.keys(P.settings().weights).forEach(t=>{const x=+v('s-w-'+t).value;if(!(x>=0&&x<=10))throw new Error(T('err.weight'));w[t]=x});P.setSetting('main','weights',w,A)}
  else if(k==='quarters'){const q=[1,2,3,4].map(n=>({n,from:NT.date.normDate(v('s-q'+n+'a').value),to:NT.date.normDate(v('s-q'+n+'b').value)}));
   if(q.some(x=>!x.from||!x.to||x.from>x.to)||q.some((x,i)=>i&&x.from<=q[i-1].to))throw new Error(T('err.quarters'));P.setSetting('main','quarters',q,A);clearCaches()}
  else if(k==='breaks'){const rows=v('s-br').value.split('\n').map(s=>s.trim()).filter(Boolean).map(s=>s.split(/\s+/).map(NT.date.normDate));
   const hol=v('s-hol').value.split('\n').map(s=>s.trim()).filter(Boolean).map(NT.date.normDate);
   if(rows.some(r=>r.length!==2||!r[0]||!r[1]||r[0]>r[1])||hol.some(x=>!x))throw new Error(T('err.breaks'));P.setSetting('main','breaks',rows,A);P.setSetting('main','holidays',hol,A)}
 }catch(e){toast(e.message);return}
 GIDX=null;_SET=null;render();toast(T('toast.saved'))}


// ── события

// ── «Задания»: выдать задание по ссылке (zadanie/), посмотреть результаты ──
const ZS=window.ZS,AZ={idx:null,loading:false,remote:{},msg:''};
function azLoad(){if(AZ.idx||AZ.loading)return;AZ.loading=true;fetch('zadanie/data/index.json').then(r=>r.json()).then(j=>{AZ.idx=j.chapters;AZ.loading=false;if(S.role==='me'&&S.tab.me==='asg')render()}).catch(()=>{AZ.loading=false;AZ.idx=[];AZ.err=true;if(S.role==='me'&&S.tab.me==='asg')render()})}
const azS=()=>S.az=S.az||{ch:'zvuki',ls:[1],steps:{theory:true,train:true,test:true},qSec:45,totalMin:0,nTest:8,nTrain:10,cheat:'warn',maxWarn:2,fs:false,acc:false,due:'',grp:'Б',title:'',open:null,link:'',linkCode:''};
function azRead(){const z=azS(),v=id=>document.getElementById(id);if(!v('az-title'))return;
 z.title=v('az-title').value;['qSec','totalMin','nTest','nTrain','maxWarn'].forEach(k=>{const e=v('az-'+k);if(e)z[k]=+e.value});
 z.cheat=v('az-cheat').value;z.fs=v('az-fs').checked;z.acc=v('az-acc').checked;z.due=v('az-due').value;z.grp=v('az-grp').value;
 ['theory','train','test'].forEach(k=>{z.steps[k]=v('az-s-'+k).checked})}
const azCh=()=>(AZ.idx||[]).find(c=>c.id===azS().ch);
function azStatus(a){if(a.status==='done')return ['ok',T('asg.st.done')];if(a.status==='ended_by_rule')return ['w',T('asg.st.ended')];if(a.status==='aborted')return ['w',T('asg.st.aborted')];if(a.status==='test')return ['',T('asg.st.test')];return ['',T('asg.st.started')]}
function azRows(asg){const m={};ZS.localResults(asg.code).forEach(o=>m[o.a.id]=o);(AZ.remote[asg.code]||[]).forEach(o=>m[o.a.id]=o);return Object.values(m)}
function azResults(asg){const rows=azRows(asg),names=new Set(rows.map(o=>ZS.nname(o.a.name)));
 const cur=asg.group_name?window.NatijaRoster.students(asg.group_name).map(x=>x.name):[],missing=(cur.length?cur:asg.students||[]).filter(n=>!names.has(ZS.nname(n)));
 const tr=rows.sort((a,b)=>String(a.a.name).localeCompare(b.a.name,'ru')).map(o=>{const a=o.a,[c,t]=azStatus(a),vi=(a.violations||[]).length,st=a.steps||{};
  const lv=(a.violations||[]).map(v=>v.type).reduce((m,x)=>(m[x]=(m[x]||0)+1,m),{});
  return `<tr><td><b>${esc(a.name)}</b></td><td><span class="chip ${c}">${esc(t)}</span></td><td>${st.theory&&st.theory.done?'✓':'—'}</td><td>${st.train&&st.train.tot?st.train.ok+'/'+st.train.tot:'—'}</td><td>${a.score==null?'—':a.score+'/'+a.max}</td><td>${a.grade||'—'}</td><td>${a.time_ms?Math.round(a.time_ms/1000)+' c':'—'}</td><td>${vi?`<span class="chip w" title="${esc(Object.entries(lv).map(([k,n])=>k+'×'+n).join(', '))}">${vi}</span>`:'0'}</td></tr>`}).join('');
 return `<div class="scroll" style="max-height:none"><table><thead><tr><th>${T('asg.col.name')}</th><th>${T('asg.st')}</th><th>${T('asg.sTheory')}</th><th>${T('asg.sTrain')}</th><th>${T('asg.col.res')}</th><th>${T('asg.col.gr')}</th><th>${T('asg.col.time')}</th><th>${T('asg.col.viol')}</th></tr></thead><tbody>${tr||`<tr><td colspan="8" class="mut">—</td></tr>`}</tbody></table></div>
 ${missing.length?`<p class="small mut" style="margin-top:8px">${T('asg.notopen')}: ${missing.map(esc).join(', ')}</p>`:''}`}
VIEWS['me.asg']=function(){azLoad();const z=azS(),ch=azCh(),remote=ZS.remoteOn(),ses=ZS.teacher.session();
 const RO=window.NatijaRoster,gl=RO.GROUPS.map(n=>({id:n,label:n,n:RO.students(n).length}));if(!gl.some(g=>g.id===z.grp)&&z.grp!=='')z.grp='Б';
 const form=!AZ.idx?`<p class="mut">…</p>`:AZ.err?`<p class="chip w">zadanie/data/index.json</p>`:`
 <div class="grid g2"><div><label class="small">${T('asg.title')}<br><input type="text" id="az-title" value="${esc(z.title)}" placeholder="${esc(ch?ch.t:'')}" style="width:100%"></label></div>
 <div><label class="small">${T('asg.chapter')}<br><select data-sel="azch" style="width:100%">${AZ.idx.map(c=>`<option value="${c.id}" ${c.id===z.ch?'selected':''}>${esc(c.t)}</option>`).join('')}</select></label></div></div>
 <div class="small" style="margin:10px 0 4px">${T('asg.lessons')}</div><div class="sp" style="gap:6px">${ch?ch.les.map(([n,t],i)=>`<label class="chip" style="cursor:pointer;padding:6px 10px"><input type="checkbox" data-az="les" data-n="${n}" ${z.ls.includes(n)?'checked':''}> ${n}. ${esc(t)} <span class="mut">(${ch.tpl[i]})</span></label>`).join(''):''}</div>
 <div class="sp" style="margin:12px 0;gap:14px">${['theory','train','test'].map(k=>`<label><input type="checkbox" id="az-s-${k}" ${z.steps[k]?'checked':''}> ${T('asg.s'+k[0].toUpperCase()+k.slice(1))}</label>`).join('')}</div>
 <div class="grid g4"><label class="small">${T('asg.qsec')}<br><input type="number" id="az-qSec" value="${z.qSec}" min="10" max="600" style="width:100%"></label>
 <label class="small">${T('asg.total')}<br><input type="number" id="az-totalMin" value="${z.totalMin}" min="0" max="180" style="width:100%"></label>
 <label class="small">${T('asg.nTest')}<br><input type="number" id="az-nTest" value="${z.nTest}" min="1" max="60" style="width:100%"></label>
 <label class="small">${T('asg.nTrain')}<br><input type="number" id="az-nTrain" value="${z.nTrain}" min="1" max="60" style="width:100%"></label></div>
 <div class="grid g4" style="margin-top:10px"><label class="small">${T('asg.cheat')}<br><select id="az-cheat" style="width:100%">${['warn','end','log'].map(k=>`<option value="${k}" ${z.cheat===k?'selected':''}>${T('asg.c.'+k)}</option>`).join('')}</select></label>
 <label class="small">${T('asg.maxWarn')}<br><input type="number" id="az-maxWarn" value="${z.maxWarn}" min="0" max="10" style="width:100%"></label>
 <label class="small">${T('asg.due')}<br><input type="date" id="az-due" value="${esc(z.due)}" style="width:100%"></label>
 <label class="small">${T('asg.group')}<br><select id="az-grp" style="width:100%">${gl.map(g=>`<option value="${g.id}" ${z.grp===g.id?'selected':''}>${esc(g.label)} (${g.n})</option>`).join('')}<option value="" ${z.grp===''?'selected':''}>${T('asg.nogroup')}</option></select></label></div>
 ${z.grp&&!gl.find(g=>g.id===z.grp).n?`<p class="small mut" style="margin:8px 0 0">${T('asg.empty.group')} <button class="btn sec" data-tab="roster" style="padding:2px 10px">${T('tab.roster')}</button></p>`:''}
 <div class="sp" style="margin:10px 0;gap:14px"><label><input type="checkbox" id="az-fs" ${z.fs?'checked':''}> ${T('asg.fs')}</label><label><input type="checkbox" id="az-acc" ${z.acc?'checked':''}> ${T('asg.acc')}</label></div>
 <button class="btn" data-az="create">${T('asg.create')}</button>`;
 const link=z.link?`<div class="card" style="background:var(--tint)"><b>${T('asg.link')}</b><div class="small" style="word-break:break-all;margin:6px 0;max-height:5.5em;overflow:auto" id="az-linktx">${esc(z.link)}</div><button class="btn" data-az="copylink">${T('asg.copy')}</button> <button class="btn sec" data-az="testlink">${T('asg.try')}</button>${remote&&!(ses&&AZ.pub===z.linkCode)?`<p class="small mut" style="margin-top:8px">${T('asg.needpub')}</p>`:''}</div>`:'';
 const list=ZS.listAsg();
 const rows=list.map(a=>{const c=(AZ.idx||[]).find(x=>x.id===a.chapter),open=z.open===a.code;return `<div class="card" style="margin-bottom:10px"><div class="sp"><b>${esc(a.title)}</b><span class="chip">${esc(c?c.t:a.chapter)}</span>${a.group_name?`<span class="chip">${esc(a.group_name)}</span>`:''}${a.due?`<span class="chip">${esc(T('asg.due'))}: ${esc(a.due)}</span>`:''}<span class="right sp"><button class="btn sec" data-az="res" data-c="${a.code}">${open?T('btn.collapse'):T('asg.open')}</button><button class="btn sec" data-az="link" data-c="${a.code}">${T('asg.copy')}</button>${remote&&ses?`<button class="btn sec" data-az="pub" data-c="${a.code}">${T('asg.pub')}</button>`:''}<button class="btn sec" data-az="del" data-c="${a.code}">${T('asg.del')}</button></span></div>
  ${open?`<div style="margin-top:10px">${azResults(a)}<div class="sp" style="margin-top:10px">${remote&&ses?`<button class="btn sec" data-az="refresh" data-c="${a.code}">${T('asg.refresh')}</button>`:''}</div></div>`:''}</div>`}).join('');
 const acc=remote?`<div class="card"><h3>${T('asg.login')}</h3>${ses?`<p>${T('asg.as',{e:esc(ses.email)})} <button class="btn sec" data-az="logout">${T('asg.logout')}</button></p>`:`<div class="sp"><input type="text" id="az-em" placeholder="e-mail" autocomplete="username"><input type="password" id="az-pw" placeholder="${T('asg.pass')}" autocomplete="current-password" style="font:inherit;padding:7px 9px;border:1px solid var(--sep);border-radius:9px;background:var(--card);color:var(--ink)"><button class="btn" data-az="login">${T('asg.login.btn')}</button></div>`}</div>`:`<div class="card"><p class="small mut">${T('asg.login.off')}</p></div>`;
 return `<h2>${T('asg.h')}</h2><p class="small mut">${T(remote?'asg.mode.remote':'asg.mode.stub')}</p>${AZ.msg?`<p class="chip ok">${esc(AZ.msg)}</p>`:''}
 <div class="card"><h3>${T('asg.new')}</h3>${form}</div>${link}
 <h3>${T('asg.list')}</h3>${rows||`<p class="mut">${T('asg.none')}</p>`}
 <div class="card"><h3>${T('asg.paste')}</h3><textarea id="az-paste" style="width:100%;min-height:70px;font:12px ui-monospace,monospace;border:1px solid var(--sep);border-radius:10px;background:var(--card);color:var(--ink)" placeholder="NR1.…"></textarea><div class="sp" style="margin-top:6px"><button class="btn sec" data-az="paste">${T('asg.paste.btn')}</button></div></div>${acc}`};
const azBase=()=>location.href.replace(/[#?].*$/,'').replace(/[^/]*$/,'')+'zadanie/';
function azCopy(t,msg){const done=()=>{AZ.msg=msg;render();setTimeout(()=>{AZ.msg='';if(S.role==='me'&&S.tab.me==='asg')render()},2500)};(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(done,()=>{done()})}
document.addEventListener('click',async e=>{const el=e.target.closest('[data-az]');if(!el)return;const a=el.dataset.az,z=azS(),code=el.dataset.c;
 if(a==='les'){azRead();const n=+el.dataset.n;z.ls=el.checked?[...new Set([...z.ls,n])].sort((x,y)=>x-y):z.ls.filter(x=>x!==n);render();return}
 if(a==='create'){azRead();const ch=azCh();if(!z.ls.length){toast(T('asg.nolessons'));return}if(!['theory','train','test'].some(k=>z.steps[k])){toast(T('asg.nosteps'));return}
  const asg=ZS.saveAsg({title:z.title.trim()||(ch?ch.t:''),chapter:z.ch,lessons:z.ls.slice(),steps:Object.assign({},z.steps),due:z.due,group_name:z.grp||'',students:z.grp?window.NatijaRoster.students(z.grp).map(x=>x.name):[],
   rules:{qSec:z.qSec||45,totalMin:z.totalMin||0,nTest:z.nTest||8,nTrain:z.nTrain||10,cheat:z.cheat,maxWarn:z.maxWarn,fs:z.fs,accessible:z.acc}});
  z.link=ZS.linkFor(asg,azBase());z.linkCode=asg.code;z.title='';render();return}
 if(a==='copylink'){azCopy(z.link,T('asg.copied'));return}
 if(a==='testlink'){window.open(z.link,'_blank');return}
 if(a==='link'){const x=ZS.listAsg().find(q=>q.code===code);if(x){z.link=ZS.linkFor(x,azBase());z.linkCode=code;azCopy(z.link,T('asg.copied'))}return}
 if(a==='res'){z.open=z.open===code?null:code;render();return}
 if(a==='del'){if(confirm(T('asg.delconfirm'))){ZS.delAsg(code);if(z.open===code)z.open=null;render()}return}
 if(a==='paste'){const ta=document.getElementById('az-paste');try{const r=ZS.importResult(ta.value);AZ.msg=T('asg.pasteok',{n:r.name});render();setTimeout(()=>{AZ.msg='';render()},2500)}catch(err){toast(err.message)}return}
 if(a==='login'){try{await ZS.teacher.login(document.getElementById('az-em').value.trim(),document.getElementById('az-pw').value);AZ.msg='OK';render()}catch(err){toast(err.message)}return}
 if(a==='logout'){ZS.teacher.logout();render();return}
 if(a==='pub'){const x=ZS.listAsg().find(q=>q.code===code);try{await ZS.teacher.publish(x);AZ.pub=code;AZ.msg=T('asg.pubok');render()}catch(err){toast(err.message)}return}
 if(a==='refresh'){try{AZ.remote[code]=await ZS.teacher.results(code);render()}catch(err){toast(err.message)}return}
});
document.addEventListener('change',e=>{const t=e.target;if(t.dataset&&t.dataset.sel==='azch'){azRead();const z=azS();z.ch=t.value;z.ls=[1];render()}});
document.addEventListener('click',e=>{const el=e.target.closest('[data-role],[data-tab],[data-act]');if(!el)return;
 if(el.dataset.role){S.role=el.dataset.role;S.card=null;S.pcard=null;render();return}
 if(el.dataset.tab){S.tab[S.role]=el.dataset.tab;S.card=null;S.pcard=null;render();return}
 const a=el.dataset.act;if(a!=='tgl')e.preventDefault();
 if(a==='guide0'){S.guide=false;render()}else if(a==='guide1'){S.guide=true;render()}
 else if(a==='stud'){S.card=el.dataset.id;render();setTimeout(()=>{const s=$('#sc');s&&s.scrollIntoView({behavior:'smooth',block:'center'})},50)}
 else if(a==='stuset'){S.stu=el.dataset.id;render()}
 else if(a==='close'){S.card=null;render()}
 else if(a==='msg'){const {st}=stG(el.dataset.id);toast('Родителю: «'+st.first+' — обратите внимание на причастия. Предлагаем доп. упражнения.» (Telegram, личное сообщение)')}
 else if(a==='toastp')toast('В рабочей версии: печать табеля / PDF.');
 else if(a==='t')toast(el.dataset.m);
 else if(a==='cyc'){const k=el.dataset.k,i=+el.dataset.i,g=gById(S.grp),st=student(...el.dataset.s.slice(1).split('s').map(Number));const nx=nextGrade(cell(st,g,S.subj,i));
  if(S.subj==='rus'&&usePS())putGrade(worksOf(g,'rus')[i],st,nx);else S.ed[k]=nx;render()}
 else if(a==='cycx'){const k=el.dataset.k,wid=el.dataset.w,sid=el.dataset.s,x=extraWorks(gById(S.grp),S.subj).find(e=>e.id===wid);
  if(x&&x.ps)putGrade({id:wid,date:x.date},{id:sid},nextGrade(storeCell(wid,sid)));else S.ed[k]=nextGrade(S.ed[k]);render()}
 else if(a==='addw'){const g=gById(S.grp);if(S.subj==='rus'&&usePS()){const P=persistStore();P.add('works',{id:P.nextId('w'),groupId:g.id,subjectId:'rus',date:TODAY,type:'самостоятельная',title:'Работа'},'me')}
  else{const key=g.id+S.subj;(S.addW[key]=S.addW[key]||[]).push({id:'a'+Date.now(),date:TODAY,type:'самостоятельная',q:2})}render();toast(T('toast.addw'))}
 else if(a==='pick'){S.hs=(S.hs||0)+1;S.hn=null;render()}
 else if(a==='giveHw'){const g=gById(S.grp),ch=S.hch||'prichastie',l=S.hl||1,txt=$('#hn').value;const ns=[];txt.split(',').forEach(p=>{const m=/^\s*(\d+)\s*[–-]\s*(\d+)\s*$/.exec(p);if(m)for(let i=+m[1];i<=+m[2];i++)ns.push(i);else if(/^\s*\d+\s*$/.test(p))ns.push(+p)});
  const u=UCH[ch];const rec={id:g.id+'new'+Date.now(),date:TODAY,due:$('#hd').value||addDays(TODAY,3),ch,l,topic:u.les.find(x=>x[0]===l)[1],nums:ns,test:$('#ht').checked,fresh:1};(S.hw[g.id]=S.hw[g.id]||[]).push(rec);save();render();
  $('#tgp').innerHTML=`<div class="card"><b>✓ Отправлено группе ${esc(g.label)}.</b> Ученики и родители получили сообщение:<div class="tg" style="margin-top:8px">📚 Новое ДЗ: ${esc(rec.topic)}${ns.length?', упр. '+numsLabel(ns):''}${rec.test?' + тест':''}, до ${fds(rec.due)}</div></div>`}
 else if(a==='tgl'){S.done[el.dataset.k]=el.checked;save()}
 else if(a==='addmat'){const sel=$('[data-sel=mat]').value;S.mats=(S.mats||['prichastie','deeprich']).concat(sel);render()}
 else if(a==='pcard'){S.pcard=el.dataset.id;render();setTimeout(()=>{const x=$('#sc');x&&x.scrollIntoView({behavior:'smooth',block:'start'})},50)}
 else if(a==='pclose'){S.pcard=null;render()}
 else if(a==='pgrp'){S.pgrp=el.dataset.id;render()}else if(a==='pgrp0'){S.pgrp=null;render()}
 else if(a==='goto'){S.grp=el.dataset.g;S.role=el.dataset.tab==='jour'?'me':'tea';S.tab[S.role]=el.dataset.tab;S.pcard=null;render()}
 else if(a==='mark'){S.mark=S.mark===el.dataset.id?null:el.dataset.id;render()}
 else if(a==='cyc2'){const O=['present','absent','late','excused'],st=PS(),cur=st.state.attendance.find(x=>!x.deletedAt&&x.lessonId===el.dataset.l&&x.studentId===el.dataset.s);const nx=cur?O[(O.indexOf(cur.status)+1)%4]:'present';NT.attendance.mark(st,{lessonId:el.dataset.l,studentId:el.dataset.s,status:nx},'me',{feed:nx!=='present'});render()}
 else if(a==='taskdone'){NT.crm.doneTask(PS(),el.dataset.id,'me');render()}
 else if(a==='taskadd'){const v=$('#tnew').value.trim();if(!v){toast(T('task.empty'));return}NT.crm.addTask(PS(),{title:v,due:$('#tdue').value||addDays(TODAY,1),assignee:'me',org:'main'},'me');render()}
 else if(a==='addtask'){const v=$('#tt').value.trim();if(!v){toast(T('task.empty'));return}NT.crm.addTask(PS(),{contactId:el.dataset.id,title:v,due:$('#td').value||addDays(TODAY,1),assignee:'me'},'me');render()}
 else if(a==='addnote'||a==='addcall'||a==='addmsg'){const v=$('#nt').value.trim(),ty=a==='addnote'?'note':a==='addcall'?'call':'message';if(!v&&ty==='note'){toast(T('note.empty'));return}logTalk(el.dataset.id,ty,v||(ty==='call'?'Звонок':'Сообщение'));render()}
 else if(a==='callnow'){logTalk(el.dataset.id,'call','Позвонил: договорились (записано из «Сегодня»)');render();toast(T('toast.callok'))}
 else if(a==='payfull'){const st=PS(),d=st.state.deals.find(x=>!x.deletedAt&&x.contactId===el.dataset.id&&NT.crm.dealBalance(st.state,x.id).debt>0);if(d)NT.crm.addPayment(st,{dealId:d.id,date:TODAY,amount:NT.crm.dealBalance(st.state,d.id).debt,method:'cash'},'me');render()}
 else if(a==='mod'){const m=el.dataset.m;S.mod[m]=!S.mod[m];if(m==='multiorg'&&!S.mod[m])S.scale='bs';render()}
 else if(a==='scan'){let n=0;['2026-12-16','2026-12-17','2026-12-18'].forEach(d=>{n+=NT.notify.scan(PS(),d,'me').length});render();toast(T('toast.queued',{n}))}
 else if(a==='dispatch'){const r=NT.notify.dispatch(PS(),'me');render();toast(T('toast.stub',{a:r.sent,b:r.failed}))}
 else if(a==='lang'){I18.setLang(el.dataset.l);S.lang=el.dataset.l;render()}
 else if(a==='setsave')saveSettings(el.dataset.k)
 else if(a==='export')doExport()
 else if(a==='reset')resetAll()
 else if(a==='snooze'){S.backup=Object.assign({remind:true,last:null},S.backup,{last:Date.now()});render()}
 else if(a==='remind'){S.backup=Object.assign({remind:false,last:null},S.backup);S.backup.remind=!S.backup.remind;if(S.backup.remind&&!S.backup.last)S.backup.last=Date.now();render()}
 else if(a==='rollback'){try{persistStore().rollback(el.dataset.id,'me');clearCaches()}catch(err){toast(err.message)}render();toast(T('toast.rolled'))}
 else if(a==='install'){if(window.__bip){window.__bip.prompt();window.__bip=null;render()}}
 else if(a==='crmtab'){S.crmTab=el.dataset.k;S.pcard=null;render()}
 else if(a==='csv'||a==='tsv'){const g=gById(S.att),q=S.kq;const rows=[['№','ФИО',...SUBJ.map(s=>s[1])],...students(g).map((st,i)=>[i+1,st.name,...SUBJ.map(([k])=>{const f=fin(avg(st,g,k,q));return f==null?'':f})])];
  if(a==='csv'){const csv=NT.csv.toCSV(rows);const b=new Blob([csv],{type:'text/csv'}),u=URL.createObjectURL(b),l=document.createElement('a');l.href=u;l.download='natija-'+g.label.replace(/[^\wА-я]+/g,'_')+'-'+q+'.csv';l.click();toast('Файл скачан: откройте в Excel.')}
  else{const t=rows.map(r=>r.join('\t')).join('\n');navigator.clipboard&&navigator.clipboard.writeText(t).then(()=>toast('Таблица скопирована — вставьте в Kundalik или Excel.'),()=>toast('Не удалось скопировать.'))}}
});
document.addEventListener('change',e=>{const t=e.target;
 if(t.id==='impfile'){const f=t.files&&t.files[0];if(f){const r=new FileReader();r.onload=()=>doImport(String(r.result));r.readAsText(f)}t.value='';return}
 if(t.id==='scale'){S.scale=t.value;S.card=null;render();return}
 if(t.name==='vm'){S.vis.mode=t.value;render();return}
 if(t.dataset.opt){S.vis[t.dataset.opt]=t.checked;render();return}
 const s=t.dataset.sel;if(!s)return;const v=t.value;
 if(s==='cstage'){NT.crm.setStage(PS(),t.dataset.id,v,'me');render();return}
 const map={grp:()=>{S.grp=v},subj:()=>{S.subj=v},qtr:()=>{S.qtr=+v},stu:()=>{S.stu=v},stug:()=>{S.stu=v+'s0'},kid:()=>{S.kid=v},kidg:()=>{S.kid=v+'s0'},att:()=>{S.att=v},kq:()=>{S.kq=+v},hch:()=>{S.hch=v;S.hl=1;S.hn=null},hl:()=>{S.hl=+v;S.hn=null},hours:()=>{S.hours=+v},dsub:()=>{S.dirSubj=v},mat:()=>{},pq:()=>{S.pq=v},pf:()=>{S.pf=v}};
 if(map[s]){map[s]();if(s!=='mat')render()}});
// шапка и общие надписи (язык, индикатор «офлайн»)
function chrome(){document.documentElement.lang=I18.lang();const sm=document.querySelector('.logo small');
 if(sm&&S.role==='me'){const o=persistStore().find('orgs','main');sm.textContent=o?o.name:'Istiqbol Natija'}else if(sm)sm.textContent='Istiqbol Natija · учебный слой к Kundalik';
 const r=$('#reset');if(r)r.textContent=T('btn.reset');const d=$('.demo');if(d)d.textContent=T('demo.banner');const g=$('#guide');if(g)g.setAttribute('aria-label',T('guide.h'));
 const n=$('#net');if(n){n.textContent=T('net.off');n.classList.toggle('hide',navigator.onLine!==false)}
 const ib=$('#installbtn');if(ib)ib.classList.toggle('hide',!window.__bip)}
function init(){$('#reset').onclick=resetAll;
 window.addEventListener('online',chrome);window.addEventListener('offline',chrome);
 window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();window.__bip=e;chrome()});
 if('serviceWorker' in navigator&&/^https?:$/.test(location.protocol))navigator.serviceWorker.register('sw.js').catch(()=>{});
 render()}
if(S.lang)I18.setLang(S.lang);
if(typeof document!=='undefined'&&document.getElementById('view'))init();
window.NATAPP={VIEWS,render,S:()=>S,T,esc,toast,I18,TODAY,UCH:window.UCH,azBase,azLoad,AZ,azRows,
 hasPerson:pid=>!!NT.crm.contactForPerson(persistStore().state,pid),
 demoStudents(){const o=[];groupsFor('bs').slice(0,2).forEach((g,i)=>students(g).forEach(st=>o.push({id:st.id,name:st.name,group:LET[i],ab:st.ab,eff:st.eff,slope:st.slope})));return o},
 openPerson(pid){const c=NT.crm.contactForPerson(persistStore().state,pid);if(!c)return false;S.tab.me='people';S.pcard=c.id;render();setTimeout(()=>{const x=$('#sc');x&&x.scrollIntoView({behavior:'smooth',block:'start'})},50);return true},
 go(tab,patch){S.tab.me=tab;if(patch)Object.assign(azS(),patch);S.card=null;S.pcard=null;render();window.scrollTo(0,0)}};
window.NAT={pstore:()=>PS(),persistStore,exportText,buildSeed,clearCaches,storeCell,I18,student,groupsFor,students,worksOf,avg:(a,b,c,d)=>avg(a,b,c,d),gradesRow,attention,PLAN,pickNums,SCALES,S:()=>S,setScale:s=>{S.scale=s;GR=groupsFor(s)},scoreList,hwList,fin};
})();
