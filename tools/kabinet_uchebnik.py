#!/usr/bin/env python3
"""Достаёт из учебника уроки и номера упражнений для демо «Natija» (kabinet/uchebnik.js)."""
import re, json, os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CH=['zvuki','sostav','koren','pristavki','glag','prichastie','deeprich','narech','nn','ne','slitno','slovosoch','prostoe','glavn','vtor','odnor','obos','obos2','vvod','slozhnoe','ssp','spp','bsp','rech','tekst']
store=open(ROOT+'/src/js/core/store.js',encoding='utf-8').read()
out={}
for c in CH:
    d=ROOT+'/src/chapters/'+c
    m=re.search(r"\{id:'%s',t:'([^']+)'"%c,store)
    title=m.group(1) if m else c
    les=[]
    try:
        t=open(d+'/lessons.js',encoding='utf-8').read()
        for i,mm in enumerate(re.finditer(r"^ \{id:'(\w+)',t:'([^']+)'",t,re.M),1):
            les.append([i,mm.group(2)])
    except Exception as e: pass
    ex=[]
    try:
        t=open(d+'/classic.js',encoding='utf-8').read()
        for mm in re.finditer(r"\{n:(\d+),l:(\d+),(?:g:'([^']*)',)?st:(\d)",t):
            ex.append([int(mm.group(1)),int(mm.group(2)),mm.group(3) or '',int(mm.group(4))])
    except Exception as e: pass
    if les and ex: out[c]={'t':title,'les':les,'ex':ex}
js='// Создано tools/kabinet_uchebnik.py из исходников учебника. Не править руками.\nwindow.UCH='+json.dumps(out,ensure_ascii=False,separators=(',',':'))+';\n'
open(ROOT+'/kabinet/uchebnik.js','w',encoding='utf-8').write(js)
print({k:(len(v['les']),len(v['ex'])) for k,v in out.items()}, len(js))
