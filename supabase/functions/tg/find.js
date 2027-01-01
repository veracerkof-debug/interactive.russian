// Помощник ученика: тема или вопрос → правило, тренажёр и тест из учебника. Без ИИ: только поиск по kabinet/tg/spravka.json,
// поэтому выдуманных правил не бывает. Ничего похожего нет — честно «не нашёл».
const norm=s=>String(s||'').toLowerCase().replace(/ё/g,'е').replace(/\u0301/g,'');
// основа слова: алгоритм Портера для русского языка (Snowball)
const V='аеиоуыэюя',R=(s)=>new RegExp('('+s+')$');
const GER=/((?<=[ая])(в|вши|вшись)|ив|ивши|ившись|ыв|ывши|ывшись)$/,REF=/(ся|сь)$/,ADJ=R('ее|ие|ые|ое|ими|ыми|ей|ий|ый|ой|ем|им|ым|ом|его|ого|ему|ому|их|ых|ую|юю|ая|яя|ою|ею'),PRT=/((?<=[ая])(ем|нн|вш|ющ|щ)|ивш|ывш|ующ)$/,
  VRB=/((?<=[ая])(ла|на|ете|йте|ли|й|л|ем|н|ло|но|ет|ют|ны|ть|ешь|нно)|ила|ыла|ена|ейте|уйте|ите|или|ыли|ей|уй|ил|ыл|им|ым|ен|ило|ыло|ено|ят|ует|уют|ит|ыт|ены|ить|ыть|ишь|ую|ю)$/,NOU=R('а|ев|ов|ие|ье|е|иями|ями|ами|еи|ии|и|ией|ей|ой|ий|й|иям|ям|ием|ем|ам|ом|о|у|ах|иях|ях|ы|ь|ию|ью|ю|ия|ья|я');
export function stem(w){w=norm(w);let i=0;while(i<w.length&&!V.includes(w[i]))i++;i++;if(i>=w.length)return w;const a=w.slice(0,i);let r=w.slice(i),x=r.replace(GER,'');
  if(x===r){x=r.replace(REF,'');const y=x.replace(ADJ,'');if(y!==x)x=y.replace(PRT,'');else{const z=x.replace(VRB,'');x=z!==x?z:x.replace(NOU,'')}}
  x=x.replace(/и$/,'');if(/[^аеиоуыэюя][аеиоуыэюя]+[^аеиоуыэюя]+[аеиоуыэюя].*ость?$/.test(a+x))x=x.replace(/ость?$/,'');
  return a+x.replace(/(ейше|ейш)$/,'').replace(/нн$/,'н').replace(/ь$/,'')}
// служебные слова вопроса; «не», «ни», «н», «нн» и буквы остаются: о них и спрашивают
const STOP=new Set('и в во на к ко по из от до за у о об обо для при про через под над без же бы ли а но или то что чтобы как какой какая какие какое каком какого кто где когда куда зачем почему сколько это этот эта эти тот та те такое такой такая такие мне мы ты вы он она они я меня нам тебе мой моя есть был была быть будет нужно надо можно ли объясни обьясни объяснить расскажи рассказать скажи дай покажи хочу понять понимаю помоги помогите пожалуйста правило правила правописание писать пишется пишутся пиши слово слова слов тема тему теме темы урок напиши определить определи найти найди русский русского язык языку значит правильно чем чего всё все еще уже сегодня привет здравствуйте спасибо отличить отличается разница между дела дело делаешь зовут бот'.split(' '));
// как спрашивают ученики → как это называется в учебнике
// третье — глава, где это разобрано: её уроки идут первыми
const SYN=[[/тся\b.*ться|ться\b.*тся|(^| )-?ться( |$)|(^| )-?тся( |$)/,'ь в глаголах правописание глагола','glag'],[/жи[ ,/-]*ши|ча[ ,/-]*ща|чу[ ,/-]*щу/,'гласные после шипящих','zvuki'],[/сложноподчин|(^| )спп( |$)/,'сложноподчиненное предложение','spp'],[/сложносочин|(^| )ссп( |$)/,'сложносочиненное предложение','ssp'],[/(^| )бсп( |$)|бессоюзн/,'бессоюзное сложное предложение','bsp'],
  [/больш\S* букв|заглавн/,'прописные буквы','propisn'],[/мягк\S* знак/,'ь','znaki'],[/тверд\S* знак/,'ъ','znaki'],[/част\S* речи/,'части речи обзор','sush'],[/по составу|морфемн/,'разбор слова по составу морфема','sostav'],[/фонетич\S* разбор|звуко-?букв/,'фонетический разбор','zvuki'],[/слитн\S* (и|или) раздельн/,'слитно дефисно раздельно','slitno'],
  [/(^| )н (и|или) нн|(^| )нн( |$)|две н|дв\S* н( |$)|удвоенн/,'н и нн','nn'],[/(перед|с союзом) как( |$)|сравнительн\S* оборот/,'сравнительный оборот','obos2'],[/сложносокр|аббревиатур/,'аббревиатура'],[/пре[ -]*(и|или|\/)?[ -]*при( |$|-)/,'пре- и при- приставки','pristavki']];
export const toks=q=>norm(q).replace(/[«»"'„“.,!?;:()\[\]/\\|*_=+<>]/g,' ').split(/[\s–—-]+/).filter(w=>/[а-яa-z]/.test(w)&&!STOP.has(w));
export function build(S){const df={},put=(m,s,w)=>{for(const t of toks(s)){const k=stem(t);if(!(m[k]>=w))m[k]=w}};
  const L=S.les.map(l=>{const m={};put(m,l.w,1);put(m,l.k,2.5);put(m,l.s,2);put(m,S.ch[l.c].t,4);put(m,l.t,6);for(const k in m)df[k]=(df[k]||0)+1;return{l,m,n:toks(l.t).length}});
  const G=S.gl.map(g=>{let re=null;try{re=g.f?new RegExp('(^|[^а-яё])('+norm(g.f)+')(?![а-яё])'):null}catch(e){}return{g,re,k:toks(g.t).map(stem)}});
  const idf=k=>Math.log(1+S.les.length/(df[k]||0.5));
  // тема плана → глава (то же правило, что KabBook.match в kabinet/kniga.js)
  const nn=s=>String(s).toLowerCase().replace(/[^а-яё ]/g,' ').replace(/\s+/g,' ').trim(),names=Object.entries(S.ch).flatMap(([c,x])=>[[nn(x.t),c],...x.l.map(i=>S.les.find(l=>l.id===i)).filter(Boolean).map(l=>[nn(l.t),c])]);
  const chap=t=>{const q=nn(t);let b='';for(const[x,c]of names){if(x===q)return c;if(!b&&x.length>5&&q.includes(x))b=c}return b||(/предлог.*союз|союз.*частиц|служебн/.test(q)?'sluzh':/смешанн|разн\S+ вид\S+ связи/.test(q)?'raznye':'')};
  return{S,L,G,df,idf,chap,les:id=>S.les.find(l=>l.id===id)}}
// просят готовый ответ: длинный текст с пропусками, номер упражнения, «реши», «сделай за меня»
export const wantsAnswer=q=>/упр(ажнени\S*|\.)?\s*№?\s*\d|(реши|сделай|ответ\S* (на|к)|готов\S* ответ|спиши|спишу)/i.test(q)||q.length>220||(q.match(/[а-яё](\.\.|…|_)+[а-яё]/gi)||[]).length>1;
export function find(I,q){let t=' '+norm(q).replace(/[?!.,]/g,' ').trim()+' ';const pref=new Set();for(const[re,s,c]of SYN)if(re.test(t)){t+=' '+s;if(c)pref.add(c)}
  const k=[...new Set(toks(t).map(stem))].slice(0,14);if(!k.length)return null;const all=k.reduce((a,x)=>a+I.idf(x),0);
  let g=null;for(const x of I.G){if(!x.re||!x.k.length)continue;if(!x.re.test(t.trim()))continue;const cov=x.k.filter(y=>k.includes(y)).reduce((a,y)=>a+I.idf(y),0)/all;if(!g||cov>g.cov)g={g:x.g,cov}}
  const term=g&&g.cov>=.55?g.g:null;if(term&&term.c)pref.add(term.c);
  const r=I.L.map(x=>{let s=0,c=0,top=0;for(const y of k){const w=x.m[y];if(w){s+=w*I.idf(y);c+=(w>=2?1:.4)*I.idf(y);top=Math.max(top,w)}}
    const ti=toks(x.l.t).map(stem),all_=k.every(y=>ti.includes(y))?1.15:1;   // все слова вопроса есть в названии урока
    return{l:x.l,s:s/(1+.03*x.n)*all_*(pref.has(x.l.c)?1.7:1),c:c/all,top}}).filter(x=>x.c>=.5&&x.top>=4).sort((a,b)=>b.s-a.s);
  if(!r.length&&!term)return null;
  const best=r[0]?r[0].l:term.at?I.les(term.at):term.c?I.les(I.S.ch[term.c].l[0]):null;
  return{term,les:best,more:r.map(x=>x.l).filter(l=>l!==best).slice(0,2)}}
