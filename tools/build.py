#!/usr/bin/env python3
"""Сборка учебника в один файл. Две версии (решение владельца, 04.11.2026):
  ученик  — dist/index.html и www/index.html (Pages, Android): ключей к упражнениям в тетрадь НЕТ в файле вообще;
  учитель — dist/teacher.html (полная страница): те же упражнения с ответами. В www/ (Pages, Android) не попадает.

Порядок файлов важен: всё исполняется внутри одной функции (()=>{ ... })(),
поэтому позже объявленное может использовать раньше объявленное.
Новую главу добавляйте в CHAPTERS (lessons → bank → classic → index → labs).
"""
import os, re, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CSS = ['src/css/base.css', 'src/css/nav.css', 'src/css/dictionary.css', 'src/css/home.css', 'src/css/wide.css', 'src/css/steps.css', 'src/css/shell.css', 'src/css/novyj.css', 'src/css/end.css']
JS = [
    'src/js/core/store.js',            # хранилище, PARTS (оглавление курса)
    'src/data/corpus/levels.js',        # общий корпус: порядок изучения тем, уровни доступа, разборы
    'src/data/corpus/orthograms.js',    # ORTHO_R — правила орфограмм для разметки слов
    'src/data/corpus/sentences.js',     # CORPUS_S — предложения с полной разметкой
    'src/data/corpus/words.js',         # CORPUS_W — слова
    'src/data/corpus/texts.js',         # CORPUS_T — связные тексты (отрывки классики)
    'src/chapters/nn/lessons.js',       # глава «Н и НН»: теория
    'src/chapters/nn/bank.js',          #   тренажёр
    'src/chapters/nn/classic.js',       #   упражнения в тетрадь
    'src/js/core/trainer.js',           # общий тренажёр
    'src/js/core/classic.js',           # общий вывод упражнений
    'src/chapters/nn/index.js',         #   сборка главы «Н и НН»
    'src/chapters/nn/workshop.js',      #   механики тренажёра «Н и НН»
    'src/chapters/nn/tests.js',         #   тесты «Н и НН»
    'src/chapters/prichastie/lessons.js',
    'src/chapters/prichastie/bank.js',
    'src/chapters/prichastie/classic.js',
    'src/chapters/prichastie/tests.js', #   тесты «Причастия»
    'src/chapters/prichastie/workshop.js', # размеченный материал для механик тренажёра
    'src/chapters/prichastie/index.js',
    'src/chapters/deeprich/lessons.js',  # глава «Деепричастие»: теория
    'src/chapters/deeprich/bank.js',     #   тренажёр
    'src/chapters/deeprich/classic.js',  #   упражнения в тетрадь
    'src/chapters/deeprich/tests.js',    #   тесты
    'src/chapters/deeprich/index.js',    #   подключение
    'src/chapters/zvuki/lessons.js',
    'src/chapters/zvuki/bank.js',
    'src/chapters/zvuki/classic.js',
    'src/chapters/zvuki/tests.js',
    'src/chapters/zvuki/index.js',
    'src/chapters/slog/lessons.js',
    'src/chapters/slog/bank.js',
    'src/chapters/slog/classic.js',
    'src/chapters/slog/tests.js',
    'src/chapters/slog/index.js',
    'src/chapters/udar/lessons.js',
    'src/chapters/udar/bank.js',
    'src/chapters/udar/classic.js',
    'src/chapters/udar/tests.js',
    'src/chapters/udar/index.js',
    'src/chapters/proizn/lessons.js',
    'src/chapters/proizn/bank.js',
    'src/chapters/proizn/classic.js',
    'src/chapters/proizn/tests.js',
    'src/chapters/proizn/index.js',
    'src/chapters/koren/lessons.js',
    'src/chapters/koren/bank.js',
    'src/chapters/koren/classic.js',
    'src/chapters/koren/tests.js',
    'src/chapters/koren/index.js',
    'src/chapters/soglas/lessons.js',
    'src/chapters/soglas/bank.js',
    'src/chapters/soglas/classic.js',
    'src/chapters/soglas/tests.js',
    'src/chapters/soglas/index.js',
    'src/chapters/pristavki/lessons.js',
    'src/chapters/pristavki/bank.js',
    'src/chapters/pristavki/classic.js',
    'src/chapters/pristavki/tests.js',
    'src/chapters/pristavki/index.js',
    'src/chapters/shipyashie/lessons.js',
    'src/chapters/shipyashie/bank.js',
    'src/chapters/shipyashie/classic.js',
    'src/chapters/shipyashie/tests.js',
    'src/chapters/shipyashie/index.js',
    'src/chapters/znaki/lessons.js',
    'src/chapters/znaki/bank.js',
    'src/chapters/znaki/classic.js',
    'src/chapters/znaki/tests.js',
    'src/chapters/znaki/index.js',
    'src/chapters/leks/lessons.js',
    'src/chapters/leks/bank.js',
    'src/chapters/leks/classic.js',
    'src/chapters/leks/tests.js',
    'src/chapters/leks/index.js',
    'src/chapters/omon/lessons.js',
    'src/chapters/omon/bank.js',
    'src/chapters/omon/classic.js',
    'src/chapters/omon/tests.js',
    'src/chapters/omon/index.js',
    'src/chapters/fraz/lessons.js',
    'src/chapters/fraz/bank.js',
    'src/chapters/fraz/classic.js',
    'src/chapters/fraz/tests.js',
    'src/chapters/fraz/index.js',
    'src/chapters/sush/lessons.js',
    'src/chapters/sush/bank.js',
    'src/chapters/sush/classic.js',
    'src/chapters/sush/tests.js',
    'src/chapters/sush/index.js',
    'src/chapters/pril/lessons.js',
    'src/chapters/pril/bank.js',
    'src/chapters/pril/classic.js',
    'src/chapters/pril/tests.js',
    'src/chapters/pril/index.js',
    'src/chapters/ne/lessons.js',
    'src/chapters/ne/bank.js',
    'src/chapters/ne/classic.js',
    'src/chapters/ne/tests.js',
    'src/chapters/ne/index.js',
    'src/chapters/stili/lessons.js',   # глава «Стили речи»
    'src/chapters/stili/bank.js',
    'src/chapters/stili/classic.js',
    'src/chapters/stili/tests.js',
    'src/chapters/stili/index.js',
    'src/chapters/normy/lessons.js',   # глава «Грамматические нормы»
    'src/chapters/normy/bank.js',
    'src/chapters/normy/classic.js',
    'src/chapters/normy/tests.js',
    'src/chapters/normy/index.js',
    'src/chapters/leknorm/lessons.js',   # глава «Лексические нормы» (в DRAFT, пока не проверена)
    'src/chapters/leknorm/bank.js',
    'src/chapters/leknorm/classic.js',
    'src/chapters/leknorm/tests.js',
    'src/chapters/leknorm/index.js',
    'src/chapters/slozhnoe/lessons.js', # глава «Сложное предложение»
    'src/chapters/slozhnoe/bank.js',
    'src/chapters/slozhnoe/classic.js',
    'src/chapters/slozhnoe/tests.js',
    'src/chapters/slozhnoe/index.js',
    'src/chapters/rech/lessons.js',     # глава «Прямая речь и цитаты»
    'src/chapters/rech/bank.js',
    'src/chapters/rech/classic.js',
    'src/chapters/rech/tests.js',
    'src/chapters/rech/index.js',
    'src/chapters/tekst/lessons.js',   # глава «Текст»
    'src/chapters/tekst/bank.js',
    'src/chapters/tekst/classic.js',
    'src/chapters/tekst/tests.js',
    'src/chapters/tekst/index.js',
    'src/chapters/tipy/lessons.js',   # глава «Типы речи»
    'src/chapters/tipy/bank.js',
    'src/chapters/tipy/classic.js',
    'src/chapters/tipy/tests.js',
    'src/chapters/tipy/index.js',
    'src/chapters/vyraz/lessons.js',   # глава «Выразительные средства»
    'src/chapters/vyraz/bank.js',
    'src/chapters/vyraz/classic.js',
    'src/chapters/vyraz/tests.js',
    'src/chapters/vyraz/index.js',
    'src/chapters/sostav/lessons.js',   # глава «Морфемика» (проверена 13.11.2026)
    'src/chapters/sostav/bank.js',
    'src/chapters/sostav/classic.js',
    'src/chapters/sostav/tests.js',
    'src/chapters/sostav/index.js',
    'src/chapters/slovoobr/lessons.js',
    'src/chapters/slovoobr/bank.js',
    'src/chapters/slovoobr/classic.js',
    'src/chapters/slovoobr/tests.js',
    'src/chapters/slovoobr/index.js',
    'src/chapters/raznye/lessons.js',
    'src/chapters/raznye/bank.js',
    'src/chapters/raznye/classic.js',
    'src/chapters/raznye/tests.js',
    'src/chapters/raznye/index.js',
    'src/chapters/znakisvod/lessons.js',
    'src/chapters/znakisvod/bank.js',
    'src/chapters/znakisvod/classic.js',
    'src/chapters/znakisvod/tests.js',
    'src/chapters/znakisvod/index.js',
    'src/chapters/slovosoch/lessons.js',
    'src/chapters/slovosoch/bank.js',
    'src/chapters/slovosoch/classic.js',
    'src/chapters/slovosoch/tests.js',
    'src/chapters/slovosoch/index.js',
    'src/chapters/vtor/lessons.js',
    'src/chapters/vtor/bank.js',
    'src/chapters/vtor/classic.js',
    'src/chapters/vtor/tests.js',
    'src/chapters/vtor/index.js',
    'src/chapters/prostoe/lessons.js',
    'src/chapters/prostoe/bank.js',
    'src/chapters/prostoe/classic.js',
    'src/chapters/prostoe/tests.js',
    'src/chapters/prostoe/index.js',
    'src/chapters/odnosost/lessons.js',
    'src/chapters/odnosost/bank.js',
    'src/chapters/odnosost/classic.js',
    'src/chapters/odnosost/tests.js',
    'src/chapters/odnosost/index.js',
    'src/chapters/odnor/lessons.js',
    'src/chapters/odnor/bank.js',
    'src/chapters/odnor/classic.js',
    'src/chapters/odnor/tests.js',
    'src/chapters/odnor/index.js',
    'src/chapters/obos/lessons.js',
    'src/chapters/obos/bank.js',
    'src/chapters/obos/classic.js',
    'src/chapters/obos/tests.js',
    'src/chapters/obos/index.js',
    'src/chapters/obos2/lessons.js',
    'src/chapters/obos2/bank.js',
    'src/chapters/obos2/classic.js',
    'src/chapters/obos2/tests.js',
    'src/chapters/obos2/index.js',
    'src/chapters/vvod/lessons.js',
    'src/chapters/vvod/bank.js',
    'src/chapters/vvod/classic.js',
    'src/chapters/vvod/tests.js',
    'src/chapters/vvod/index.js',
    'src/chapters/spp/lessons.js',
    'src/chapters/spp/bank.js',
    'src/chapters/spp/classic.js',
    'src/chapters/spp/tests.js',
    'src/chapters/spp/index.js',
    'src/chapters/spp2/lessons.js',     # глава «СПП с несколькими придаточными»
    'src/chapters/spp2/bank.js',
    'src/chapters/spp2/classic.js',
    'src/chapters/spp2/tests.js',
    'src/chapters/spp2/index.js',
    'src/chapters/bsp/lessons.js',      # глава «Бессоюзное сложное предложение»
    'src/chapters/bsp/bank.js',
    'src/chapters/bsp/classic.js',
    'src/chapters/bsp/tests.js',
    'src/chapters/bsp/index.js',
    'src/chapters/ssp/lessons.js',
    'src/chapters/ssp/bank.js',
    'src/chapters/ssp/classic.js',
    'src/chapters/ssp/tests.js',
    'src/chapters/ssp/index.js',
    'src/chapters/glavn/lessons.js',
    'src/chapters/glavn/bank.js',
    'src/chapters/glavn/classic.js',
    'src/chapters/glavn/tests.js',
    'src/chapters/glavn/index.js',
    'src/chapters/mezhdom/lessons.js',
    'src/chapters/mezhdom/bank.js',
    'src/chapters/mezhdom/classic.js',
    'src/chapters/mezhdom/tests.js',
    'src/chapters/mezhdom/index.js',
    'src/chapters/sluzh/lessons.js',
    'src/chapters/sluzh/bank.js',
    'src/chapters/sluzh/classic.js',
    'src/chapters/sluzh/tests.js',
    'src/chapters/sluzh/index.js',
    'src/chapters/slitno/lessons.js',
    'src/chapters/slitno/bank.js',
    'src/chapters/slitno/classic.js',
    'src/chapters/slitno/tests.js',
    'src/chapters/slitno/index.js',
    'src/chapters/propisn/lessons.js',
    'src/chapters/propisn/bank.js',
    'src/chapters/propisn/classic.js',
    'src/chapters/propisn/tests.js',
    'src/chapters/propisn/index.js',
    'src/chapters/glag/lessons.js',
    'src/chapters/glag/bank.js',
    'src/chapters/glag/classic.js',
    'src/chapters/glag/tests.js',
    'src/chapters/glag/index.js',
    'src/chapters/chisl/lessons.js',
    'src/chapters/chisl/bank.js',
    'src/chapters/chisl/classic.js',
    'src/chapters/chisl/tests.js',
    'src/chapters/chisl/index.js',
    'src/chapters/mest/lessons.js',
    'src/chapters/mest/bank.js',
    'src/chapters/mest/classic.js',
    'src/chapters/mest/tests.js',
    'src/chapters/mest/index.js',
    'src/chapters/narech/lessons.js',
    'src/chapters/narech/bank.js',
    'src/chapters/narech/classic.js',
    'src/chapters/narech/tests.js',
    'src/chapters/narech/index.js',
    'src/chapters/nn/labs.js',          # интерактивные схемы «Н и НН» + реестр LABS
    'src/chapters/prichastie/labs.js',  # схемы «Причастия»
    'src/chapters/zvuki/labs.js',       # схемы «Звуков и букв»
    'src/chapters/slog/labs.js',        # схемы «Слога и переноса»
    'src/chapters/udar/labs.js',        # схемы «Ударения»
    'src/chapters/proizn/labs.js',
    'src/chapters/koren/labs.js',
    'src/chapters/soglas/labs.js',
    'src/chapters/pristavki/labs.js',
    'src/chapters/shipyashie/labs.js',
    'src/chapters/znaki/labs.js',
    'src/chapters/leks/labs.js',
    'src/chapters/omon/labs.js',
    'src/chapters/fraz/labs.js',
    'src/chapters/sush/labs.js',
    'src/chapters/pril/labs.js',
    'src/chapters/ne/labs.js',
    'src/chapters/deeprich/labs.js',    # схемы «Деепричастия»
    'src/chapters/stili/labs.js',       # схемы «Стилей речи»
    'src/chapters/normy/labs.js',       # схемы «Грамматических норм»
    'src/chapters/leknorm/labs.js',     # схемы «Лексических норм»
    'src/chapters/slozhnoe/labs.js',    # схемы «Сложного предложения»
    'src/chapters/rech/labs.js',        # схемы «Прямой речи и цитат»
    'src/chapters/tekst/labs.js',       # схемы «Текста»
    'src/chapters/tipy/labs.js',        # схемы «Типов речи»
    'src/chapters/vyraz/labs.js',       # схемы «Выразительных средств»
    'src/chapters/sostav/labs.js',      # схемы «Морфемики»
    'src/chapters/slovoobr/labs.js',
    'src/chapters/glag/labs.js',
    'src/chapters/chisl/labs.js',
    'src/chapters/mest/labs.js',
    'src/chapters/narech/labs.js',
    'src/chapters/raznye/labs.js',
    'src/chapters/znakisvod/labs.js',
    'src/chapters/slovosoch/labs.js',
    'src/chapters/vtor/labs.js',
    'src/chapters/prostoe/labs.js',
    'src/chapters/odnosost/labs.js',
    'src/chapters/odnor/labs.js',
    'src/chapters/obos/labs.js',
    'src/chapters/obos2/labs.js',
    'src/chapters/vvod/labs.js',
    'src/chapters/spp/labs.js',
    'src/chapters/spp2/labs.js',
    'src/chapters/bsp/labs.js',
    'src/chapters/ssp/labs.js',
    'src/chapters/glavn/labs.js',
    'src/chapters/mezhdom/labs.js',
    'src/chapters/sluzh/labs.js',
    'src/chapters/slitno/labs.js',
    'src/chapters/propisn/labs.js',
    'src/js/core/tests.js',             # тесты: сборка вариантов, прохождение, оценка
    'src/js/core/mech.js',              # механики тренажёра: выделить, подчеркнуть, собрать, разобрать…
    'src/js/core/inline-ex.js',
    'src/js/core/cards.js',             # карточки (интервальное повторение)
    'src/data/glossary.js',             # GLOSS — глоссарий
    'src/data/spelling-words.js',       # WORDS — словарик правописания
    'src/js/core/nav.js',               # термины, ссылки, оглавление, глоссарий, словарик
    'src/data/dictionary/forms.js',     # FORMS — формы слов (OpenCorpora)
    'src/data/dictionary/entries-1.js', # DICT1 — статьи умного словаря
    'src/data/dictionary/entries-2.js', # DICT2
    'src/js/core/dictionary.js',        # карточка слова
    'src/data/dictionary/big.js',       # BIG — большой школьный словарь (краткие статьи)
    'src/js/core/bigdict.js',           # поиск и карточка большого словаря
    'src/js/core/stats.js',             # статистика на устройстве: ступени уроков, слабые места, время, копия данных
    'src/js/core/home.js',              # главная (#home) и кабинет «Мои результаты» (#me)
    'src/js/core/steps.js',             # маршрут: ступени, «Следующая по маршруту», плашка опор, «Повторение ступени»
    'src/js/core/printhook.js',         # печать из приложения: раскрыть все блоки перед печатью
    'src/js/core/advmode.js',           # режим «Углублённо»: подмена данных главы, блок теории (после всех глав и их adv.js)
    'src/js/core/lp.js',                # слова в тексте — долгим нажатием
    'src/js/core/screens.js',           # экраны, маршруты, обработчики
]
# главы, которые ещё проходят проверки (PRINCIPLES §8, §9.3): в сборку не входят, пока не пройдут проверку и исправление;
# так законченная тема уходит на сайт сразу, а незаконченная — не раньше времени
DRAFT = set()
JS = [p for p in JS if not (p.startswith('src/chapters/') and p.split('/')[2] in DRAFT)]
# углублённый материал главы (режим «Углублённо»): src/chapters/<id>/adv.js (если файл есть) подключается перед advmode.js — ему нужен только реестр CHAPTERS_ADV из store.js
_adv = sorted(os.path.join('src/chapters', d, 'adv.js') for d in os.listdir(os.path.join(ROOT, 'src/chapters'))
              if d not in DRAFT and os.path.exists(os.path.join(ROOT, 'src/chapters', d, 'adv.js')))
_k = JS.index('src/js/core/advmode.js')
JS = JS[:_k] + _adv + ['src/js/core/lazy.js'] + JS[_k:]
def read(p):
    with open(os.path.join(ROOT, p), encoding='utf-8') as f: return f.read()
# ключи упражнений в тетрадь: поле key:'…' в src/chapters/*/classic.js
KEY_RE = re.compile(r"""\s*key:(?:'(?:[^'\\]|\\.)*'|"(?:[^"\\]|\\.)*")""")
VARIANT = 'kurs' if '--variant=kurs' in sys.argv or ('--variant' in sys.argv and sys.argv[sys.argv.index('--variant') + 1:][:1] == ['kurs']) else 'ucheb'
if VARIANT == 'kurs':   # «Курс»: тот же материал, другая оболочка (src/js/core/kurs.js, src/css/kurs.css)
    JS.insert(JS.index('src/js/core/screens.js'), 'src/js/core/kurs.js')
    CSS.insert(CSS.index('src/css/end.css'), 'src/css/kurs.css')
import hashlib, json, subprocess
CLASSIC_NAME_RE = re.compile(r'^const (\w*CLASSIC\w*)=\[', re.M)
LNAMES_RE = re.compile(r'^const \w*LNAMES\b', re.M)
def lazy_split(files, teacher):
    """Постепенная загрузка (версия ученика): упражнения в тетрадь, «Углублённо» и большой словарь уходят в отдельные файлы chunks/*.js,
    в основной файл остаются названия уроков и ссылки на книги (lnames, bookref). Возвращает (тексты файлов для основной сборки, чанки)."""
    texts, chunks, names = {}, {}, {}
    for p in files:
        t = read(p)
        if p.startswith('src/chapters/') and (p.endswith('/classic.js') or p.endswith('/adv.js')):
            t, n = KEY_RE.subn('', t)
            t = re.sub(r",(\s*)\}", r"\1}", t)
            assert "key:" not in t, p + ': ключ не вырезан'
        texts[p] = t
    for p in files:
        if p.startswith('src/chapters/') and p.endswith('/classic.js'):
            cid = p.split('/')[2]
            t = texts[p]
            m = LNAMES_RE.search(t)
            lazy_part, eager_part = (t[:m.start()], t[m.start():]) if m else (t, '')
            name = CLASSIC_NAME_RE.search(lazy_part).group(1)
            names[cid] = name
            chunks[cid + '.classic'] = lazy_part + '\nreturn ' + name + ';\n'
            texts[p] = eager_part
        elif p.startswith('src/chapters/') and p.endswith('/adv.js'):
            cid = p.split('/')[2]
            chunks[cid + '.adv'] = 'const CHAPTERS_ADV={};\n' + texts[p] + '\nreturn CHAPTERS_ADV[Object.keys(CHAPTERS_ADV)[0]];\n'
            texts[p] = ''
        elif p == 'src/data/dictionary/big.js':
            chunks['big.big'] = texts[p] + '\nreturn BIG;\n'
            texts[p] = ''
    for p, t in list(texts.items()):     # связка «Object.assign(X,{…classic:X_CLASSIC…})» больше не видит упражнений
        if p.startswith('src/chapters/'):
            cid = p.split('/')[2]
            if cid in names:
                texts[p] = re.sub(r'classic:\s*%s\s*,?' % re.escape(names[cid]), '', t)
    return texts, chunks
def chunk_files(chunks):
    """чанк → (имя файла с хэшем, текст файла)"""
    out = {}
    for key, code in chunks.items():
        body = '(window.__KZ=window.__KZ||{})["%s"]=(function(){\n%s})();\n' % (key.replace('.', ':', 1), code)
        h = hashlib.sha1(body.encode('utf-8')).hexdigest()[:8]
        out[key] = ('%s.%s.js' % (key, h), body, h)
    return out
META_JS = r"""
const fs=require('fs'),vm=require('vm'),path=require('path');const dir=process.argv[1];const out={};
for(const f of fs.readdirSync(dir)){if(!f.endsWith('.js'))continue;const m=f.match(/^(.+)\.(classic|adv|big)\.[0-9a-f]+\.js$/);if(!m)continue;
 const w={};vm.runInNewContext(fs.readFileSync(path.join(dir,f),'utf8').replace(/\u00a4/g,'\u0301'),{window:w},{timeout:20000});
 const d=w.__KZ[m[1]+':'+m[2]];(out[m[1]]=out[m[1]]||{})[m[2]]=m[2]==='classic'?d.length:m[2]==='big'?d.length:1}
process.stdout.write(JSON.stringify(out));
"""
def kz_meta(files):
    """число упражнений у главы, есть ли «Углублённо», число слов большого словаря; хэши файлов — для адресов"""
    import tempfile
    with tempfile.TemporaryDirectory() as d:
        for k, (fn, body, h) in files.items():
            open(os.path.join(d, fn), 'w', encoding='utf-8').write(body)
        raw = subprocess.run(['node', '-e', META_JS, d], capture_output=True, text=True)
        if raw.returncode: sys.exit('Ошибка метаданных чанков:\n' + raw.stderr[:800])
        counts = json.loads(raw.stdout)
    meta = {'ch': {}, 'big': {}}
    for k, (fn, body, h) in files.items():
        cid, kind = k.split('.', 1)
        if kind == 'big':
            meta['big'] = {'n': counts['big']['big'], 'h': h}
        else:
            e = meta['ch'].setdefault(cid, {})
            if kind == 'classic': e['nc'] = counts[cid]['classic']; e['hc'] = h
            else: e['adv'] = 1; e['ha'] = h
    return meta
def js_for(teacher, files=None, lazy=False):
    """lazy=True — версия ученика с постепенной загрузкой: возвращает (JS, файлы чанков)"""
    files = files or JS
    chunks, meta = {}, None
    if lazy:
        texts, chunks = lazy_split(files, teacher)
        cf = chunk_files(chunks)
        meta = kz_meta(cf)
        prelude = 'const KZ_LAZY=true;const KZ_META=%s;\n' % json.dumps(meta, separators=(',', ':'))
    else:
        texts = {}
        for p in files:
            t = read(p)
            if not teacher and (p.endswith('/classic.js') or p.endswith('/adv.js')) and p.startswith('src/chapters/'):
                t, n = KEY_RE.subn('', t)
                t = re.sub(r",(\s*)\}", r"\1}", t)        # хвостовая запятая перед } после вырезанного key
                assert "key:" not in t, p + ': ключ не вырезан'
            texts[p] = t
        cf = {}
        prelude = 'const KZ_LAZY=false;const KZ_META={ch:{},big:{}};\n'
    out = ['const TEACHER=%s;\nconst VARIANT=\'%s\';\n%s' % ('true' if teacher else 'false', VARIANT, prelude)]
    for p in files:
        t = texts[p]
        if t: out.append(t if t.endswith('\n') else t + '\n')
    return (''.join(out), cf) if lazy else ''.join(out)
DECL_RE = re.compile(r'^(?:const|let|var|function|class)\s+([A-Za-z_$][\w$]*)', re.M)
def check_js():
    """Защита от поломки всего учебника: одно имя верхнего уровня в двух файлах и синтаксические ошибки."""
    seen, errs = {}, []
    for p in JS:
        for m in DECL_RE.finditer(read(p)):
            n = m.group(1)
            if n in seen and seen[n] != p: errs.append(f'имя {n} объявлено и в {seen[n]}, и в {p}')
            seen.setdefault(n, p)
    if errs: sys.exit('Ошибка сборки:\n  ' + '\n  '.join(errs))
    import shutil, subprocess
    if shutil.which('node'):
        for p in JS:   # каждый файл — отдельно, чтобы ошибка указывала на файл
            r = subprocess.run(['node', '--check', os.path.join(ROOT, p)], capture_output=True, text=True)
            if r.returncode: sys.exit(f'Синтаксическая ошибка в {p}:\n{r.stderr.strip()[:600]}')
def write(path, text):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, 'w', encoding='utf-8') as f: f.write(text)
def page(t):
    return ('<!doctype html><html lang="ru"><head><meta charset="utf-8">'
            '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">'
            '</head><body>' + t + '</body></html>\n')
def write_chunks(cf, *dirs):
    for d in dirs:
        full = os.path.join(ROOT, d, 'chunks')
        if os.path.isdir(full):
            for f in os.listdir(full):
                if f.endswith('.js'): os.remove(os.path.join(full, f))
        os.makedirs(full, exist_ok=True)
        for k, (fn, body, h) in cf.items():
            open(os.path.join(full, fn), 'w', encoding='utf-8').write(body)
CYR = 'U+0301,U+0400-045F,U+0490-0491,U+2116'
CYR_EXT = 'U+0460-0489'   # ять (ѣ), фита, ижица и другие буквы старой кириллицы
FONTS = [('ost-normal-400', 'normal', 400, CYR), ('ost-normal-700', 'normal', 700, CYR), ('ost-italic-400', 'italic', 400, CYR), ('ost-ext-italic-400', 'italic', 400, CYR_EXT)]
def fonts_css():
    """Old Standard TT (кириллица, OFL): шрифт названия в духе дореволюционных книг — встроен в файл, сети не нужно"""
    import base64
    out = []
    for name, style, weight, rng in FONTS:
        with open(os.path.join(ROOT, 'assets', 'fonts', name + '.woff2'), 'rb') as f: b = base64.b64encode(f.read()).decode()
        out.append("@font-face{font-family:'Old Standard TT';font-style:%s;font-weight:%d;font-display:swap;src:url(data:font/woff2;base64,%s) format('woff2');unicode-range:%s}\n" % (style, weight, b, rng))
    return ''.join(out)
def build():
    check_js()
    tpl = read('src/index.html').replace('/*@CSS*/\n', fonts_css() + ''.join(read(p) for p in CSS))
    if VARIANT == 'kurs':
        tpl = tpl.replace('<title>Интерактивный русский</title>', '<title>Интерактивный курсъ</title>').replace('Интерактивный <em>русский</em>', 'Интерактивный <em>курсъ</em>').replace('Учебникъ и справочникъ русскаго языка', 'Курсъ русскаго языка: урокъ за урокомъ')
        js, cf = js_for(False, lazy=True)
        t = tpl.replace('/*@JS*/\n', js)
        write(os.path.join(ROOT, 'dist', 'kurs.html'), t)
        write(os.path.join(ROOT, 'www-kurs', 'index.html'), page(t))   # для Pages второго репозитория
        write_chunks(cf, 'dist', 'www-kurs')
        print('dist/kurs.html', len(t.encode('utf-8')) // 1024, 'КБ', '(Курс, без ответов; чанков: %d)' % len(cf))
        return
    for teacher, name in ((False, 'index'), (True, 'teacher')):
        if teacher:
            t = tpl.replace('/*@JS*/\n', js_for(True))            # версия учителя — одним файлом, всё сразу
            write(os.path.join(ROOT, 'dist', 'teacher.html'), page(t))
        else:
            js, cf = js_for(False, lazy=True)
            t = tpl.replace('/*@JS*/\n', js)
            write(os.path.join(ROOT, 'dist', 'index.html'), t)
            write(os.path.join(ROOT, 'www', 'index.html'), page(t))   # полная страница для Pages и Android (рядом — www/chunks)
            write_chunks(cf, 'dist', 'www')
        print('dist/%s.html' % name, len(t.encode('utf-8')) // 1024, 'КБ', '(учитель, с ответами)' if teacher else '(ученик, без ответов; чанков: %d)' % len(cf))
if __name__ == '__main__': build()
