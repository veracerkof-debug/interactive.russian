// Все слова бота в одном месте. Строки — HTML Telegram: всё чужое (темы, домашка, имена) проходит через e().
// Правило: в группу — только общее, без имён и чужих отметок; личное — только лично, суть не в первой строке (её видно на закрытом экране).
export const e=s=>String(s??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const MON=['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'];
const WD=['воскресенье','понедельник','вторник','среда','четверг','пятница','суббота'],WTO=['воскресенью','понедельнику','вторнику','среде','четвергу','пятнице','субботе'],WTILL=['воскресенья','понедельника','вторника','среды','четверга','пятницы','субботы'];
const dow=d=>new Date(d+'T12:00Z').getUTCDay();
export const day=d=>+d.slice(8)+' '+MON[+d.slice(5,7)-1],full=d=>WD[dow(d)]+', '+day(d),to=d=>(dow(d)===2?'ко ':'к ')+WTO[dow(d)]+', '+day(d),till=d=>'до '+WTILL[dow(d)]+', '+day(d),cap=s=>s?s[0].toUpperCase()+s.slice(1):s;
export const first=n=>{const p=String(n||'').trim().split(/\s+/);return p[1]||p[0]||''};   // в журнале «Фамилия Имя»
export const pl=(n,a,b,c)=>{const x=n%100,y=n%10;return x>10&&x<20?c:y===1?a:y>1&&y<5?b:c};
const WAS={sr:'Была самостоятельная.',kr:'Была контрольная.',t:'Был тест.',d:'Был диктант.',s:'Было сочинение.',z:'Был зачёт.'};
const WT={sr:'самостоятельная',kr:'контрольная',t:'тест',d:'диктант',s:'сочинение',z:'зачёт'};
const dot=s=>{s=String(s||'').trim();return s&&!/[.!?…]$/.test(s)?s+'.':s};
const b=s=>'<b>'+s+'</b>',lines=a=>a.filter(Boolean).join('\n'),blocks=a=>a.filter(Boolean).join('\n\n');
// домашка по уроку: свой текст учителя и выбранное из учебника
export function hwItem(I,it){const l=it.lid&&I.les(it.lid),c=I.S.ch[it.ch],p=[];if(it.th)p.push('правило');if(it.ex&&it.ex.length)p.push('упр. '+it.ex.join(', '));
  return (c?c.t:'Учебник')+(l?', «'+l.t+'»':'')+(p.length?': '+p.join(', '):'')}
export const hwBtns=(I,items)=>(items||[]).filter(i=>i.lid).slice(0,3).map(i=>{const c=I.S.ch[i.ch];return[{t:(i.ex&&i.ex.length?'Упражнения':'Правило')+(c?': '+c.t:''),go:'u_'+i.lid+(i.ex&&i.ex.length?'-e'+i.ex[0]:'')}]});
const hwText=(I,l)=>lines([l.hw&&e(dot(l.hw)),...(l.items||[]).map(i=>e(dot(hwItem(I,i))))]);
const steps=s=>{const a=[s&&s.theory&&'правило',s&&s.train&&'тренировка',s&&s.test&&'тест'].filter(Boolean);return a.length?cap(a.length>1?a.slice(0,-1).join(', ')+' и '+a[a.length-1]:a[0])+'.':''};

// ───── группе ─────
export const grTask=t=>({t:lines([b('Новое задание: '+e(t.title)),t.due&&'Сдать '+till(t.due)+'.',steps(t.steps)]),b:[[{t:'Открыть задание',go:'z_'+t.code}]]});
export const grHw=(I,l,next)=>({t:lines([b(next?'Домашка '+to(next):'Домашка'),hwText(I,l)]),b:[...hwBtns(I,l.items),...((l.items||[]).some(i=>i.lid)?[]:[[{t:'Открыть кабинет',go:'home'}]])]});
// told — домашка уже ушла отдельным сообщением: в итогах не повторяется
export function grDay(I,g,l,prev,tasks,next,told){const was=prev&&(prev.hw||(prev.items||[]).length)?prev.yes+prev.no:0;
  return{t:blocks([b(e(g.name)+', '+full(l.d)),lines([l.topic&&'Тема: '+e(dot(l.topic)),WAS[l.wt]]),
    (l.hw||(l.items||[]).length)&&(told?b(next?'Домашка '+to(next):'Домашка')+': в сообщении выше.':lines([b(next?'Домашка '+to(next):'Домашка'),hwText(I,l)])),
    lines([was>=Math.max(2,g.size/2)&&'Прошлую домашку сдали '+(prev.yes===was?'все':prev.yes+' из '+was)+'.',...tasks.map(t=>'Задание «'+e(t.title)+'»'+(t.due?' '+till(t.due):'')+': '+(t.done>=g.size?'сдали все':'сдали '+t.done+' из '+g.size)+'.')])]),
    b:[...tasks.slice(0,2).map(t=>[{t:'Задание: '+t.title.slice(0,40),go:'z_'+t.code}]),[{t:'Открыть кабинет',go:'home'}]]}}
// ───── ученику ─────
export function meDay(I,g,l,prev,p,left,next){const t=p.today||{},bad=[p.prev===false&&'домашка с прошлого урока',...left.map(x=>'«'+e(x.title)+'»'+(x.due?', срок '+till(x.due):''))].filter(Boolean);
  return{t:blocks([b(cap(full(l.d))),lines([t.ab?'На уроке тебя не было.':t.m?'Отметка: '+b(t.m)+(WT[l.wt]?', '+WT[l.wt]:'')+'.':'',l.topic&&'Тема: '+e(dot(l.topic)),p.prev===true&&'Домашка сдана.']),
    (l.hw||(l.items||[]).length)&&lines([b(next?'Домашка '+to(next):'Домашка'),hwText(I,l)]),bad.length&&lines([b('Не сдано'),...bad.map(x=>cap(x)+'.')])]),
    b:[...left.slice(0,1).map(x=>[{t:'Сделать задание',go:'z_'+x.code}]),...hwBtns(I,l.items).slice(0,1),[{t:'Открыть кабинет',go:'home'}]]}}
export const meRem=x=>({t:lines([b('Завтра последний день'),'Задание «'+e(x.title)+'» ещё не сдано.']),b:[[{t:'Сделать',go:'z_'+x.code}],[{t:'Не напоминать',cb:'m:rem:0'}]]});
export const meRep=(t,ch)=>({t:lines([b('Повторение на каникулах: '+e(t)),'Тренажёр и короткий тест. По желанию и без отметок.']),b:[[{t:'Повторить',go:'p_'+ch}],[{t:'Не присылать',cb:'m:rep:0'}]]});
// личное дополнительное задание. Слабая тема — словами помощи. За поведение причина указана всегда (слово владельца), но под «шторкой»:
// на закрытом экране её не видно, в чате открывается нажатием
const whatW={tr:'Тренажёр.',te:'Тест.',ex:'Упражнения.',txt:''};
const xb=x=>[[{t:'Открыть',go:x.what==='txt'?'home':'x_'+x.id}]];
export const meExtra=x=>x.kind==='weak'
  ?{t:lines([b('Потренируйся в теме «'+e(x.title)+'»'),[whatW[x.what],x.due&&'Сделать '+till(x.due)+'.'].filter(Boolean).join(' ')]),b:xb(x)}
  :{t:blocks([b('Дополнительное задание'),lines([e(dot(x.title)),[whatW[x.what],x.due&&'Сдать '+till(x.due)+'.'].filter(Boolean).join(' ')]),'Причина: <tg-spoiler>'+e(dot(x.reason))+'</tg-spoiler>']),b:xb(x)};
export const meExtraRem=x=>({t:lines([b('Завтра последний день'),(x.kind==='weak'?'Тренировка «':'Дополнительное задание «')+e(x.title)+'» ещё не сделано.']),b:xb(x)});
// ───── учителю ─────
export const tPre=(g,k,body,edit,name)=>({t:blocks([name&&'В тексте есть имя ученика: '+e(name)+'. Его увидит вся группа.',(edit?'Домашка изменилась. Исправить в чате группы?':k==='day'?'Итоги дня для '+e(g.name.replace(/^Группа/,'группы'))+'. Отправить?':'Домашка для '+e(g.name.replace(/^Группа/,'группы'))+'. Отправить?'),'<blockquote>'+body.t+'</blockquote>']),ask:1,edit:edit?1:0});
export const tExtraOut=(n,x)=>({t:lines([b('Уведомление не дошло'),e(n)+': бот ещё не подключён. Задание «'+e(x.title)+'» видно в кабинете, но лучше сказать о нём и на словах.'])});
export const tExtraDone=(n,x)=>({t:lines([b('Дополнительное задание сделано'),e(n)+': «'+e(x.title)+'»'+(x.res&&x.res.n?', верно '+x.res.ok+' из '+x.res.n:'')+'.'])});
export const tGone=n=>({t:'Бота удалили из чата: '+e(n)+'. Домашка туда больше не уходит. Вернуть: «Группы», потом «Подключить чат».'});
export const tFail=(n,k)=>({t:lines([b('Проверь чат: '+e(n)),(k==='day'?'Итоги дня':'Домашка')+': связь оборвалась, и я не знаю, дошло ли. Сам повторять не буду, чтобы не пришло дважды.'])});
// ───── разговор с учеником ─────
export const KEYS=['Что задано','Мои отметки','Повторить тему'];
export const hello=n=>({t:n?'С возвращением, '+e(first(n))+'. Кабинет открывается кнопкой слева внизу. Или напиши тему, например «причастный оборот», и я пришлю правило.'
  :blocks(['Привет! Это кабинет по русскому языку.','Нажми «Открыть кабинет» и войди один раз: логин и пароль дал учитель. После этого сюда будут приходить твои отметки, домашка и напоминания.']),b:[[{t:'Открыть кабинет',go:'home'}]]});
export const linked=n=>({t:blocks([e(first(n))+', готово: этот Telegram подключён.','Вечером после урока пришлю отметку и домашку, накануне срока напомню о несданном. Отключить можно в любой момент: команда /nastrojki.']),keys:1});
export const needLink={t:'Сначала открой кабинет и войди: логин и пароль дал учитель. Это нужно один раз.',b:[[{t:'Открыть кабинет',go:'home'}]]};
export function todo(I,v,extras,next){const l=[...v.lessons].reverse().find(x=>x.hw),a=v.tasks.filter(t=>!t.done);
  return a.length||l||extras.length?{t:blocks([...a.slice(0,4).map(t=>lines([b(e(t.title)),t.due?'Сдать '+till(t.due)+'.':'Без срока.'])),...extras.slice(0,3).map(x=>lines([b(e(x.title)),'Личное задание'+(x.due?', сделать '+till(x.due):'')+'.'])),l&&lines([b('Домашка с урока '+day(l.d)),e(dot(l.hw)),l.done===true?'Сдана.':l.done===false?'Не сдана.':''])]),
    b:[...a.slice(0,3).map(t=>[{t:'Сделать: '+t.title.slice(0,40),go:'z_'+t.code}]),[{t:'Открыть кабинет',go:'home'}]]}:{t:'Сейчас ничего не задано.',b:[[{t:'Открыть кабинет',go:'home'}]]}}
export function marks(v){const a=v.lessons.filter(x=>x.m||x.ab).slice(-8).reverse();return{t:a.length?lines([b('Последние отметки'),...a.map(x=>day(x.d)+': '+(x.ab?'не было на уроке':x.m+(WT[x.wt]?', '+WT[x.wt]:'')))]):'Отметок пока нет.',b:[[{t:'Открыть дневник',go:'d'}]]}}
export function rule(I,r,ask){const l=r.les,c=I.S.ch[l.c],g=r.term,one=g&&g.t===l.t;return{t:blocks([ask&&'Готовых ответов не даю, зато вот правило.',g&&lines([b(e(g.t)),e(g.d),g.x&&'<i>'+e(dot(g.x))+'</i>']),lines([!one&&b(e(l.t)),e(l.s)]),'Глава «'+e(c.t)+'», урок '+l.i+'.']),
  b:[[{t:'Правило',go:'u_'+l.id},...(l.tr?[{t:'Тренажёр',go:'u_'+l.id+'-tr'}]:[]),...(l.te?[{t:'Тест',go:'u_'+l.id+'-te'}]:[])],...r.more.map(x=>[{t:x.t.slice(0,60),cb:'f:'+x.id}])]}}
export const nothing=ask=>({t:ask?'Готовых ответов я не даю. Напиши тему задания, например «причастный оборот», и я пришлю правило и тренажёр.':'В учебнике такого не нашёл. Напиши короче, одной темой: «причастный оборот», «не с глаголами», «тире». Или спроси учителя.',b:[[{t:'Открыть учебник',go:'u'}]]});
export const askTopic={t:'Какую тему повторим? Напиши её словами, например «вводные слова».'};
export const settings=p=>({t:lines([b('Что присылать'),'Нажми, чтобы включить или выключить.']),b:[['day','Отметка и домашка после урока'],['rem','Напоминание накануне срока'],['rep','Повторение на каникулах']].map(([k,t])=>[{t:t+': '+(p[k]===false?'выключено':'включено'),cb:'m:'+k+':'+(p[k]===false?1:0)+':s'}]).concat([[{t:'Отключить этот Telegram',cb:'m:out'}]])});
export const outAsk={t:'Отключить этот Telegram от кабинета? Сообщений больше не будет, а кабинет останется на сайте.',b:[[{t:'Отключить',cb:'m:out:1'}],[{t:'Оставить',cb:'m:set'}]]},outDone={t:'Готово, этот Telegram отключён, его номер из базы удалён. Вернуться можно в любой момент: «Открыть кабинет».',b:[[{t:'Открыть кабинет',go:'home'}]],nokeys:1};
export const only='Я понимаю только текст. Напиши тему словами.';
// ───── разговор с учителем ─────
const MODE={ask:'сначала покажи мне',auto:'сразу',off:'не присылать'};
export const tHello=n=>({t:e(n)+', этот Telegram подключён как учительский. Теперь подключи чаты групп.'});
const say=g=>g.chat==='on'?'чат подключён':g.chat==='gone'?'бота убрали из чата':'чат не подключён';
export const panel=p=>({t:lines([b('Кабинет в Telegram'),...p.groups.map(g=>e(g.name)+': '+say(g)+', в боте '+(g.size-g.out.length)+' из '+g.size),'Итоги дня в '+p.day_at]),
  b:[[{t:'Открыть кабинет',go:'t'}],...p.groups.map(g=>[{t:g.name,cb:'p:g:'+g.key}]),[{t:'Кто не подключился',cb:'p:w'},{t:'Время итогов',cb:'p:t'}]]});
export const group=(g,url)=>({t:lines([b(e(g.name)),cap(say(g))+'.','Домашка: '+MODE[g.hw]+'.','Итоги дня: '+MODE[g.day]+'.',g.chat==='on'?'':'Ссылка подключения работает 15 минут и один раз.']),
  b:[[{t:g.chat==='on'?'Подключить другой чат':'Подключить чат',url}],...['hw','day'].map(k=>{const o=['ask','auto','off'],n=o[(o.indexOf(g[k])+1)%3];return[{t:(k==='hw'?'Домашка: ':'Итоги: ')+MODE[g[k]],cb:'p:r:'+g.key+':'+k+':'+n}]}),[{t:'Назад',cb:'p:h'}]]});
export const times=p=>({t:'Во сколько присылать итоги дня? После 21:00 бот молчит.',b:[['17:00','18:00','19:00'],['20:00','20:30']].map(r=>r.map(x=>({t:x===p.day_at?x+', сейчас':x,cb:'p:t:'+x}))).concat([[{t:'Назад',cb:'p:h'}]])});
export const who=p=>({t:blocks([b('Кто ещё не подключил бота'),...p.groups.map(g=>lines([e(g.name)+(g.out.length?': '+g.out.length+' из '+g.size:': подключились все'),...g.out.map(e)]))]),b:[[{t:'Назад',cb:'p:h'}]]});
export const bound=n=>({t:lines([b(e(n)+': чат подключён'),'Сюда будут приходить домашка и итоги дня. Отметки придут каждому лично.'])}),boundT=n=>({t:e(n)+': чат подключён. Первую домашку сначала покажу тебе.'});
export const badCode='Код чата не подошёл или устарел. Возьми новый: «Группы», потом «Подключить чат».';
export const DEC={send:'Отправлено.',auto:'Отправлено. Дальше буду отправлять сразу, изменить можно в настройках группы.',skip:'Не отправлено.',old:'Это старый вариант, новый ниже.',already:'Уже отправлено.',late:'Время прошло, не отправлено.',none:'Это сообщение уже недоступно.'};
