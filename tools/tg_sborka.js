#!/usr/bin/env node
// Функция бота: календарь берётся из кабинета (kabinet/kalendar.js), чтобы даты каникул были одни. node tools/tg_sborka.js
const fs=require('fs'),path=require('path'),R=path.resolve(__dirname,'..'),O=path.join(R,'supabase/functions/tg/kalendar.js');
const src=fs.readFileSync(path.join(R,'kabinet/kalendar.js'),'utf8'),txt='// Собрано tools/tg_sborka.js из kabinet/kalendar.js. Руками не править.\nconst window={};\n'+src.trimEnd()+'\nexport const KabCal=window.KabCal;\n';
if(process.argv[2]==='--check'){if(fs.readFileSync(O,'utf8')!==txt){console.error('календарь бота отстал: node tools/tg_sborka.js');process.exit(1)}}else fs.writeFileSync(O,txt);
