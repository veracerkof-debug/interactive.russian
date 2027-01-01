// Повторение на каникулах: какую тему предложить, и есть ли у каждой пройденной темы тренажёр и тест.
// Сначала node tools/kabinet_zadaniya.js и node tools/kabinet_kniga.js. Запуск: node tools/test/kabinet-povtor.js
const fs=require('fs'),path=require('path'),R=path.join(__dirname,'../..'),js=f=>JSON.parse(fs.readFileSync(path.join(R,f),'utf8'));
let bad=0;const ok=(c,m)=>{console.log((c?'ok: ':'ОШИБКА: ')+m);if(!c)bad++};
const M={};global.localStorage={getItem:k=>M[k]??null,setItem:(k,v)=>{M[k]=String(v)},removeItem:k=>delete M[k]};
global.window=global;global.document={currentScript:{src:'x/kniga.js'},addEventListener(){}};global.addEventListener=()=>{};
global.fetch=async u=>({ok:true,json:async()=>js('kabinet/'+u.replace(/^x\//,''))});
for(const f of ['povtor.js','kniga.js'])(0,eval)(fs.readFileSync(path.join(R,'kabinet',f),'utf8'));
const DONE=['Фонетика: звуки и буквы','Имя существительное','Имя прилагательное','Имя числительное','Местоимение','Глагол','Причастие','Деепричастие','Наречие','Предлог, союз, частица','Междометия и звукоподражания'],
  AHEAD=['Простое и сложное предложение','Сложносочинённое предложение','Сложноподчинённое предложение','Бессоюзное сложное предложение','Предложения со смешанной связью'];
(async()=>{await KabBook.ready();
  const want='zvuki sush pril chisl mest glag prichastie deeprich narech sluzh mezhdom'.split(' '),l=KabRep.list(DONE.map(t=>({t,ch:null})),KabBook.chap);
  ok(l.map(x=>x.ch).join()===want.join(),'каждая из 11 пройденных тем нашла свою главу');
  ok(AHEAD.map(KabBook.chap).join()==='slozhnoe,ssp,spp,bsp,raznye','темы впереди тоже найдут свои главы');
  ok(!KabBook.chap('Итоговый тест за четверть')&&KabRep.list([{t:'Итоговый тест за четверть'}],KabBook.chap).length===0,'тема без главы не предлагается');
  for(const x of l)for(const[k,n,min]of[['tr','тренажёр',10],['te','тест',8]]){const Q=await KabBook._q.quiz(x.ch+'_r:'+k),b=Q.q.filter(B=>!(B.q||/_/.test(B.w))||B.a==null||B.a===''||(B.k==='one'&&(!B.o.includes(B.a)||new Set(B.o).size!==B.o.length||B.o.length<2))||(B.k==='many'&&!B.a.every(a=>B.o.includes(a))));ok(Q.q.length===min&&!b.length,x.t+': '+n+', вопросов '+Q.q.length+(b.length?' '+JSON.stringify(b[0]):''))}
  // порядок предложений
  const P=(log,d)=>KabRep.pick(l,log,d).ch,seen=new Set();for(let i=1;i<=11;i++)seen.add(P({},'2027-01-'+String(i).padStart(2,'0')));ok(seen.size===11,'каждый день другая тема');
  ok(P({_day:{d:'2027-01-05',ch:'glag'}},'2027-01-05')==='glag','в течение дня тема не меняется');
  const e={glag:{tr:{d:'2027-01-02',ok:10,n:10},te:{d:'2027-01-02',ok:6,n:8}}};ok(P(e,'2027-01-04')!=='glag','ошибки не возвращаются сразу');ok(P(e,'2027-01-05')==='glag','тема с ошибками вернулась через три дня');
  const c={glag:{tr:{d:'2027-01-02',ok:10,n:10},te:{d:'2027-01-02',ok:8,n:8}}};let z=0;for(let i=3;i<18;i++)if(P(c,'2027-01-'+String(i).padStart(2,'0'))==='glag')z++;ok(!z,'тема без ошибок не возвращается, пока есть новые');
  const a={};l.forEach((x,i)=>a[x.ch]={tr:{d:'2027-01-'+String(i+1).padStart(2,'0'),ok:10,n:10},te:{d:'2027-01-'+String(i+1).padStart(2,'0'),ok:8,n:8}});ok(P(a,'2027-01-14')==='zvuki','всё пройдено: предлагается самая давняя');
  ok(KabRep.pick([],{},'2027-01-05')===null,'нет пройденных тем: ничего не предлагается');
  KabRep.save('B|А',x=>{x.glag=1});KabRep.save('B|Б',x=>{x.mest=1});ok(!KabRep.log('B|Б').glag&&KabRep.log('B|А').glag===1,'у двух учеников на одном телефоне результаты раздельно');
  process.exit(bad?1:0)})();
