// Бот кабинета: входящие сообщения Telegram (/hook), расписание (/tick), страница внутри Telegram (/app), первая настройка (/setup).
// Всё внешнее приходит через env, поэтому проверяется без сети. В журнал ошибок пишется только место и код, никогда текст сообщений и не ключ.
import * as T from './text.js';
import {plan,sig,local} from './plan.js';
import {build,find,wantsAnswer} from './find.js';
import {KabCal} from './kalendar.js';
const enc=new TextEncoder(),hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
const hmac=async(k,d)=>crypto.subtle.sign('HMAC',await crypto.subtle.importKey('raw',typeof k==='string'?enc.encode(k):k,{name:'HMAC',hash:'SHA-256'},false,['sign']),enc.encode(d));
export const same=(a,b)=>{a=String(a||'');b=String(b||'');let r=a.length^b.length;for(let i=0;i<b.length;i++)r|=a.charCodeAt(i)^b.charCodeAt(i);return !r&&b.length>0};
// подпись запуска: кто открыл страницу, знает только Telegram и ключ бота; старше часа не годится
export async function checkInit(init,token,now){const p=new URLSearchParams(String(init||'').slice(0,4096)),h=p.get('hash');p.delete('hash');if(!h)return null;
  const s=[...p].map(([k,v])=>k+'='+v).sort().join('\n');if(!same(h,hex(await hmac(await hmac('WebAppData',token),s))))return null;
  const age=now/1e3-+p.get('auth_date');if(!(age>-300&&age<3600))return null;try{const u=JSON.parse(p.get('user'));return Number.isSafeInteger(u.id)&&!u.is_bot?{id:u.id,start:p.get('start_param')||''}:null}catch(e){return null}}
let IX=null,IXat=0;
export function make(env){const boots={};
  const db=async(fn,a)=>{const r=await env.fetch(env.url+'/rest/v1/rpc/'+fn,{method:'POST',headers:{apikey:env.key,...(env.key.startsWith('eyJ')?{Authorization:'Bearer '+env.key}:{}),'Content-Type':'application/json'},body:JSON.stringify(a)});if(!r.ok)throw Error('db '+fn+' '+r.status);const t=await r.text();return t?JSON.parse(t):null};
  const log=(m,d)=>db('log_error',{src:'tg',msg:String(m).slice(0,200),detail:d||{}}).catch(()=>{});
  const index=async()=>{if(!IX||env.now()-IXat>36e5){try{const r=await env.fetch(env.base+'spravka.json');if(!r.ok)throw Error(r.status);IX=build(await r.json());IXat=env.now()}catch(e){if(!IX)throw Error('spravka');IXat=env.now()-3e6}}return IX};
  return async function(bot,req,what){const token=env.tokens[bot];if(!token)return{status:404};
    const iso=()=>new Date(env.now()).toISOString(),boot=async()=>boots[bot]||(boots[bot]=await db('tg_boot',{b:bot}));
    const api=async(m,p)=>{const r=await env.fetch('https://api.telegram.org/bot'+token+'/'+m,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(p),signal:AbortSignal.timeout(15000)});return await r.json()};
    // кнопки: в личном чате страница открывается сразу, в группе — только ссылкой (так устроен Telegram)
    const btn=(x,priv,u)=>x.cb?{text:x.t,callback_data:x.cb}:x.url?{text:x.t,url:x.url}:priv?{text:x.t,web_app:{url:env.base+'?b='+bot+(x.go==='home'?'':'&go='+x.go)}}:{text:x.t,url:'https://t.me/'+u+'?startapp='+x.go};
    const pack=async(chat,m)=>{const u=(await boot()).user,o={chat_id:chat,text:m.t.slice(0,4000),parse_mode:'HTML',link_preview_options:{is_disabled:true}};
      if(m.b&&m.b.length)o.reply_markup={inline_keyboard:m.b.map(r=>r.map(x=>btn(x,chat>0,u)))};else if(m.keys)o.reply_markup={keyboard:[T.KEYS.slice(0,2).map(text=>({text})),[{text:T.KEYS[2]}]],resize_keyboard:true,is_persistent:true};return o};
    const say=async(chat,m)=>{const r=await api('sendMessage',await pack(chat,typeof m==='string'?{t:T.e(m)}:m));if(!r.ok&&r.error_code!==403)log('say '+r.error_code);return r};

    // ───────── очередь ─────────
    async function drain(){let n=0;const t0=env.now();
      while(env.now()-t0<45e3){const q=await db('tg_take',{b:bot,lim:20,tm:iso()});if(!q.length)break;
        for(const m of q){const body=m.kind==='pre'?{t:m.body.t,b:[[{t:m.body.edit?'Исправить':'Отправить',cb:`q:send:${m.ref}:${m.sig}`},{t:'Не надо',cb:`q:skip:${m.ref}:${m.sig}`}],...(m.body.edit?[]:[[{t:'Отправить и дальше не спрашивать',cb:`q:auto:${m.ref}:${m.sig}`}]])]}:m.body;let r;
          try{const p=await pack(m.chat,body);if(m.edit)p.message_id=m.edit;r=await api(m.edit?'editMessageText':'sendMessage',p)}catch(e){r={ok:false,error_code:0}}
          const d=(st,mid,err,again)=>db('tg_done',{qid:m.id,st,mid:mid||null,e:err||null,again:again||null}),c=r.error_code,x=String(r.description||''),P=r.parameters||{};
          if(r.ok||/not modified/.test(x)){await d('sent',r.ok&&r.result.message_id);n++}
          else if(c===429)await d('wait',null,'429',(P.retry_after||5)+1);
          else if(P.migrate_to_chat_id){await db('tg_moved',{b:bot,was:m.chat,now_:P.migrate_to_chat_id});await d(m.tries<4?'wait':'failed',null,'чат переехал',1)}
          else if(c===403||/chat not found|kicked|not a member/.test(x)){await d('failed',null,String(c));if(m.chat>0)await db('tg_block',{b:bot,t:m.chat,v:true});else await gone(m.chat)}
          else if(!c||c>=500){await d('unsure',null,'связь');log('send unsure '+(c||'net'),{kind:m.kind});if(m.chat<0&&m.gid)await db('tg_put',{b:bot,items:await failNote(m)})}
          else{await d('failed',null,String(c));log('send '+c,{kind:m.kind})}
          await env.sleep(60)}}
      return n}
    const failNote=async m=>{const g=(await db('tg_snapshot',{b:bot,at:iso()})).find(x=>x.id===m.gid);return g&&g.teacher?[{kind:'note',dedup:'fail:'+m.id,chat:g.teacher,body:T.tFail(g.name,m.kind),gid:g.id}]:[]};
    async function gone(chat){const r=await db('tg_gone',{b:bot,chat});if(r&&r.teacher)await say(r.teacher,T.tGone(r.group))}
    async function tick(){if(!(await boot()).on){boots[bot]=null;return 0}const snap=await db('tg_snapshot',{b:bot,at:iso()}),I=await index(),un=snap.reduce((a,g)=>a+g.unclear,0);if(un)log('unclear assignments: not announced',{n:un});
      const items=plan(I,snap,env.now(),env.quick&&bot==='test');if(items.length)await db('tg_put',{b:bot,items});return drain()}

    // ───────── личный чат ─────────
    async function text(id,t,w){const cmd=(/^\/([a-z_]+)(?:@\w+)?(?:\s+(.*))?$/i.exec(t)||[]),c=(cmd[1]||'').toLowerCase(),S=w.student,v=S&&S.view;
      if(c==='start'){if(w.teacher)await say(id,T.panel(await db('tg_panel',{b:bot,t:id})));if(!w.teacher||S)await say(id,S?{...T.hello(v.name),b:null,keys:1}:T.hello());return}
      if(w.teacher&&(c==='gruppy'||/^(группы|панель|настройки)$/i.test(t)))return say(id,T.panel(await db('tg_panel',{b:bot,t:id})));
      if(c==='privacy')return say(id,{t:'Что хранит кабинет и как это удалить: '+env.base.replace(/tg\/$/,'dokumenty/polozhenie.html')});
      if(c==='nastrojki'||c==='settings')return say(id,S?T.settings(S.prefs):w.teacher?T.panel(await db('tg_panel',{b:bot,t:id})):T.needLink);
      const k=c==='zadano'||t===T.KEYS[0]?'z':c==='otmetki'||t===T.KEYS[1]?'o':c==='tema'||t===T.KEYS[2]?'t':'';
      if(k==='t')return say(id,T.askTopic);
      if(k){if(!S)return say(id,T.needLink);return say(id,k==='z'?T.todo(await index(),v,S.extras||[]):T.marks(v))}
      if(c)return say(id,w.teacher&&!S?T.panel(await db('tg_panel',{b:bot,t:id})):{...T.hello(v&&v.name),...(S?{b:null,keys:1}:{})});
      const I=await index(),a=wantsAnswer(t),r=find(I,a?t.replace(/упр\S*\s*№?\s*[\d,\s–-]+/gi,' ').slice(0,300):t);return say(id,r&&r.les?T.rule(I,r,a):T.nothing(a))}
    async function press(q){const id=q.from.id,d=String(q.data||'').split(':'),M=q.message,chat=M&&M.chat.id,ok=(text,al)=>api('answerCallbackQuery',{callback_query_id:q.id,...(text?{text,show_alert:!!al}:{})});
      if(!M||chat!==id)return ok();const redo=async m=>{const p=await pack(chat,m);return api('editMessageText',{...p,message_id:M.message_id})};
      if(d[0]==='f'){const I=await index(),l=I.les(d[1]);await ok();return l&&say(id,T.rule(I,{les:l,more:[]}))}
      if(d[0]==='m'){const w=await db('tg_who',{b:bot,t:id});if(!w.student)return ok('Этот Telegram уже отключён.');
        if(d[1]==='out'){await ok();if(!d[2])return redo(T.outAsk);await db('tg_unlink',{b:bot,t:id,r:'student'});await redo({t:'Отключено.'});return api('sendMessage',{...(await pack(id,T.outDone))})}
        if(d[1]==='set'){await ok();return redo(T.settings(w.student.prefs))}
        if(!['day','rem','rep'].includes(d[1]))return ok();const p=await db('tg_pref',{b:bot,t:id,k:d[1],v:d[2]==='1'});await ok(d[2]==='1'?'Включено.':'Больше не пришлю. Вернуть: /nastrojki');return d[3]?redo(T.settings(p)):api('editMessageReplyMarkup',{chat_id:chat,message_id:M.message_id,reply_markup:{inline_keyboard:M.reply_markup.inline_keyboard.filter(r=>!r[0].callback_data)}})}
      const P=await db('tg_panel',{b:bot,t:id});if(!P)return ok('Это кнопка учителя.');
      if(d[0]==='q'){const r=await db('tg_decide',{b:bot,t:id,qid:+d[2],s:d[3]||'',act:['send','skip','auto'].includes(d[1])?d[1]:'skip',tm:iso()}),sayR=T.DEC[r]||T.DEC.none;await ok(sayR);
        if(r!=='old'){const i=M.text.indexOf('\n'),rest=i<0?'':M.text.slice(i),sh=sayR.length-(i<0?M.text.length:i);await api('editMessageText',{chat_id:chat,message_id:M.message_id,text:sayR+rest,entities:(M.entities||[]).filter(x=>x.offset>=i).map(x=>({...x,offset:x.offset+sh}))})}
        return r==='send'||r==='auto'?drain():0}
      if(d[0]!=='p')return ok();await ok();const g=P.groups.find(x=>x.key===d[2]);
      if(d[1]==='g'&&g)return redo(T.group(g,'https://t.me/'+(await boot()).user+'?startgroup='+await db('tg_group_code',{b:bot,t:id,gkey:g.key})));
      if(d[1]==='r'&&g&&['hw','day'].includes(d[3])&&['ask','auto','off'].includes(d[4])){await db('tg_rule',{b:bot,t:id,gkey:g.key,k:d[3],m:d[4]});g[d[3]]=d[4];return redo(T.group(g,(M.reply_markup.inline_keyboard[0][0]||{}).url||'https://t.me/'+(await boot()).user))}
      if(d[1]==='t'){if(/^(1[2-9]|20)$/.test(d[2])&&/^(00|30)$/.test(d[3])){await db('tg_time',{b:bot,t:id,v:d[2]+':'+d[3]});P.day_at=d[2]+':'+d[3];return redo(T.panel(P))}return redo(T.times(P))}
      return redo(d[1]==='w'?T.who(P):T.panel(P))}
    async function update(u){if(!Number.isSafeInteger(u.update_id)||!await db('tg_new',{b:bot,u:u.update_id}))return;
      if(u.callback_query){const f=u.callback_query.from.id;if(await db('tg_hit',{b:bot,w:f,k:'press',lim:40,mins:1}))return press(u.callback_query);return}
      const cm=u.my_chat_member;if(cm){const st=cm.new_chat_member.status;if(cm.chat.type==='private')return db('tg_block',{b:bot,t:cm.chat.id,v:st==='kicked'});if(st==='left'||st==='kicked')return gone(cm.chat.id);return}
      const m=u.message;if(!m||!m.chat)return;const chat=m.chat.id;
      if(m.chat.type==='private'){if(!m.from||m.from.is_bot||!await db('tg_hit',{b:bot,w:chat,k:'msg',lim:20,mins:1}))return;if(typeof m.text!=='string')return m.contact||m.photo||m.voice||m.document||m.sticker?say(chat,T.only):0;return text(chat,m.text.trim().slice(0,600),await db('tg_who',{b:bot,t:chat}))}
      if(m.migrate_to_chat_id)return db('tg_moved',{b:bot,was:chat,now_:m.migrate_to_chat_id});
      // в группе бот отвечает только на верный одноразовый код; остальное не читает и молчит
      const code=/^\/start(?:@\w+)?\s+(g_[a-z2-9]{16})$/.exec(m.text||'');if(!code||!await db('tg_hit',{b:bot,w:chat,k:'bind',lim:5,mins:10}))return;
      const r=await db('tg_bind',{b:bot,chat,c:code[1]});
      if(r.err){if(m.from&&(await db('tg_who',{b:bot,t:m.from.id})).teacher)await say(m.from.id,T.badCode);return}
      await say(chat,T.bound(r.group));if(r.teacher)await say(r.teacher,T.boundT(r.group))}

    // ───────── страница внутри Telegram ─────────
    async function app(a){const u=await checkInit(a.init,token,env.now());if(!u)return{status:403,body:{err:'init'}};const t=u.id;
      if(!await db('tg_hit',{b:bot,w:t,k:'app',lim:60,mins:10}))return{status:429,body:{err:'often'}};
      const open=async()=>{const w=await db('tg_who',{b:bot,t});return{start:u.start,teacher:w.teacher,student:w.student&&{code:w.student.code,name:w.student.view.name,group:w.student.view.group,agreed:!!w.student.view.agreed,prefs:w.student.prefs}}};
      if(a.a==='open')return{body:await open()};
      if(a.a==='peek')return{body:{name:await db('tg_peek',{b:bot,c:String(a.code||'')})}};
      if(a.a==='link'){if(!await db('tg_hit',{b:bot,w:t,k:'link',lim:10,mins:10}))return{status:429,body:{err:'often'}};const r=await db('tg_link_student',{b:bot,t,c:String(a.code||''),ver:String(a.ver||'')});if(r.err)return{body:r};await say(t,T.linked(r.name));return{body:await open()}}
      if(a.a==='teacher'){if(!await db('tg_hit',{b:bot,w:t,k:'link',lim:10,mins:10}))return{status:429,body:{err:'often'}};const r=await env.fetch(env.url+'/auth/v1/user',{headers:{apikey:env.key,Authorization:'Bearer '+String(a.token||'')}}),x=r.ok?await r.json():{};
        const l=x.id?await db('tg_link_teacher',{b:bot,t,uid:x.id}):{err:'bad'};if(l.err)return{body:l};await say(t,T.tHello(l.name));await say(t,T.panel(await db('tg_panel',{b:bot,t})));return{body:await open()}}
      if(a.a==='unlink'){await db('tg_unlink',{b:bot,t,r:a.role==='teacher'?'teacher':'student'});return{body:await open()}}
      if(a.a==='pref'&&['day','rem','rep'].includes(a.k)){await db('tg_pref',{b:bot,t,k:a.k,v:!!a.v});return{body:await open()}}
      return{status:400,body:{err:'bad'}}}

    async function setup(){const me=await api('getMe',{});if(!me.ok)return{body:{err:'token'}};await db('tg_named',{b:bot,u:me.result.username});boots[bot]=null;const B=await boot(),r=[];
      r.push(await api('setWebhook',{url:env.fn+'/'+bot+'/hook',secret_token:B.hook,allowed_updates:['message','callback_query','my_chat_member'],max_connections:10,drop_pending_updates:true}));
      r.push(await api('setMyCommands',{scope:{type:'all_private_chats'},commands:[['zadano','Что задано'],['otmetki','Мои отметки'],['tema','Повторить тему'],['nastrojki','Что присылать'],['privacy','Какие данные хранятся']].map(([command,description])=>({command,description}))}));
      r.push(await api('setChatMenuButton',{menu_button:{type:'web_app',text:'Кабинет',web_app:{url:env.base+'?b='+bot}}}));
      r.push(await api('setMyDescription',{description:'Кабинет по русскому языку: отметки, домашка, учебник и тренажёр. Логин и пароль даёт учитель.'}));
      r.push(await api('setMyShortDescription',{short_description:'Кабинет по русскому языку'}));
      return{body:{user:me.result.username,ok:r.every(x=>x.ok),app:!!me.result.has_main_web_app,groups:!!me.result.can_join_groups,reads_groups:!!me.result.can_read_all_group_messages}}}

    try{
      if(what==='hook'){if(!same(req.headers.get('x-telegram-bot-api-secret-token'),(await boot()).hook))return{status:403};await update(await req.json());return{}}
      if(what==='tick'||what==='setup'){if(!same(req.headers.get('x-tick'),(await boot()).tick))return{status:403};return what==='setup'?await setup():{body:{n:await tick()}}}
      if(what==='app')return await app(await req.json());
      return{status:404}
    }catch(e){boots[bot]=null;await log(what+': '+String(e.message||e).replace(/bot\d+:[\w-]+/g,'bot').slice(0,120));return what==='hook'?{}:{status:500,body:{err:'server'}}}
  }}
