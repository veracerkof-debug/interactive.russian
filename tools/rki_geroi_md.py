#!/usr/bin/env python3
"""docs/rki-geroi/geroi.json → docs/rki-geroi/geroi.md (карточки героев). Запуск: python3 tools/rki_geroi_md.py"""
import json, os
D = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'docs', 'rki-geroi')
doc = json.load(open(os.path.join(D, 'geroi.json'), encoding='utf-8'))
H = doc['heroes']
out = ['# Герои РКИ-курса (фиксированный состав)', '',
       f"Версия {doc['version']} от {doc['date']}. {doc['note']}", '',
       'Источник данных — `geroi.json`; этот файл собирается скриптом `tools/rki_geroi_md.py`, руками не править.', '',
       '## Сводная таблица', '',
       '| Герой | Возраст | Народ | Город | Роль |', '|---|---|---|---|---|']
for h in sorted(H, key=lambda x: x['age']):
    out.append(f"| {h['full']} | {h['age']} | {h['narod']} | {h['city']} | {h['tier']} |")
out += ['', '## Карточки', '']
for h in sorted(H, key=lambda x: (x['tier'] != 'ядро', x['age'])):
    out += [f"### {h['full']} ({h['tier']})", '',
            f"- **Возраст:** {h['age']}; **народ:** {h['narod']}; **город:** {h['city']}",
            f"- **Язык дома:** {h['lang_home']}; **ещё:** {h['lang_other']}",
            *( [f"- **Отчество:** {h['otch']}"] if h.get('otch') else [] ),
            f"- **Занятие:** {h['job']}",
            f"- **Семья:** {h['family']}",
            f"- **Характер:** {h['traits']}; **увлечения:** {h['hobbies']}",
            f"- **Состояние в курсе:** {h['status']}",
            f"- **Рисунок:** `{json.dumps(h['draw'], ensure_ascii=False)}` (параметры `tools/illustr/people.py`)", '']
open(os.path.join(D, 'geroi.md'), 'w', encoding='utf-8').write('\n'.join(out))
print('geroi.md', len(H))
