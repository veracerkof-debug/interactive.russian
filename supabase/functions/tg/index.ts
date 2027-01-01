// Supabase Edge Function «tg»: …/functions/v1/tg/<test|main>/<hook|tick|app|setup>. Проверка JWT выключена: у каждого входа своя проверка (app.js).
// Ключи ботов: секреты TG_TOKEN_TEST и TG_TOKEN_MAIN, их вводит владелец в панели Supabase.
import {make} from './app.js';
const E=(k: string)=>Deno.env.get(k)||'',url=E('SUPABASE_URL'),SITE='https://veracerkof-debug.github.io';
const key=JSON.parse(E('SUPABASE_SECRET_KEYS')||'{}').default||E('SUPABASE_SERVICE_ROLE_KEY');   // новый ключ идёт только в apikey, старый (JWT) Supabase отключает в 2027 году
const run=make({url,key,tokens:{test:E('TG_TOKEN_TEST'),main:E('TG_TOKEN_MAIN')},base:SITE+'/interactive.russian/kabinet/tg/',fn:url+'/functions/v1/tg',quick:true,
  fetch:(u: string,o: RequestInit)=>fetch(u,o),now:()=>Date.now(),sleep:(n: number)=>new Promise(r=>setTimeout(r,n))});
const cors={'Access-Control-Allow-Origin':SITE,'Access-Control-Allow-Headers':'content-type','Access-Control-Allow-Methods':'POST','Vary':'Origin'};
Deno.serve(async(req: Request)=>{
  if(req.method==='OPTIONS')return new Response(null,{status:204,headers:cors});
  const m=/\/tg\/(test|main)\/(hook|tick|app|setup)$/.exec(new URL(req.url).pathname);
  if(req.method!=='POST'||!m||+(req.headers.get('content-length')||0)>200000)return new Response(null,{status:404});
  const r: {status?: number,body?: unknown}=await run(m[1],req,m[2]);
  return new Response(JSON.stringify(r.body??{}),{status:r.status||200,headers:{...cors,'Content-Type':'application/json'}});
});
