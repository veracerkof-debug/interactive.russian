#!/usr/bin/env python3
"""Печатная книга → FB2 (для читалок). Вход — DOM книги (tools/print-export.js --dom), собранной tools/print.py.
  python3 tools/fb2.py dom.html out.fb2 [--title "…"]
Схемы (svg, интерактив) в FB2 не входят — на их месте пометка. Таблицы — таблицами FB2. Блоки «Главное», «Тонкости» — цитатами."""
import sys, re, datetime
from bs4 import BeautifulSoup, NavigableString, Tag
from xml.sax.saxutils import escape
NS = 'http://www.gribuser.ru/xml/fictionbook/2.0'
BLOCKS = {'p', 'div', 'section', 'article', 'header', 'ul', 'ol', 'table', 'h1', 'h2', 'h3', 'h4', 'li', 'figure', 'nav', 'aside'}
SKIP = {'script', 'style', 'svg', 'canvas', 'button', 'input', 'select', 'textarea'}

def clean(t): return re.sub(r'\s+', ' ', t.replace(' ', ' '))
def inline(node):
    """Содержимое как FB2-встроенный текст: strong/emphasis/sub/sup и текст."""
    out = []
    for c in node.children:
        if isinstance(c, NavigableString): out.append(escape(clean(str(c))))
        elif isinstance(c, Tag):
            n = c.name
            if n in SKIP: continue
            if n == 'br': out.append(' '); continue
            inner = inline(c)
            if not inner.strip(): out.append(inner); continue
            if n in ('b', 'strong') or (n == 'span' and 'm' in (c.get('class') or [])): out.append(f'<strong>{inner}</strong>')
            elif n in ('i', 'em'): out.append(f'<emphasis>{inner}</emphasis>')
            elif n == 'sub': out.append(f'<sub>{inner}</sub>')
            elif n == 'sup': out.append(f'<sup>{inner}</sup>')
            else: out.append(inner)
    return ''.join(out)
def has_block(n): return any(isinstance(c, Tag) and (c.name in BLOCKS) for c in n.descendants)
def para(txt):
    txt = re.sub(r'\s+', ' ', txt).strip()
    return f'<p>{txt}</p>' if re.sub(r'<[^>]+>', '', txt).strip() else ''

def blocks(node):
    """Список элементов: ('p', xml) | ('sub', xml) | ('sec', title, [..]) | ('cite', [..]) | ('table', xml)."""
    out = []; buf = []
    def flush():
        nonlocal buf
        s = para(''.join(buf)); buf = []
        if s: out.append(('p', s))
    for c in node.children:
        if isinstance(c, NavigableString):
            buf.append(escape(clean(str(c)))); continue
        if not isinstance(c, Tag) or c.name in SKIP:
            continue
        cls = set(c.get('class') or [])
        n = c.name
        if n in ('b', 'strong', 'i', 'em', 'span', 'a', 'sub', 'sup', 'br', 'mark', 'small', 'u', 'code') and not has_block(c):
            buf.append(inline_el(c)); continue
        flush()
        if 'prlab' in cls:
            if c.find('table'): out += blocks(c)
            else: out.append(('p', '<p><emphasis>[Схема — в электронной версии учебника]</emphasis></p>'))
            continue
        if n in ('h1', 'h2', 'h3', 'h4'):
            t = para(inline(c))
            if t: out.append(('sub', t.replace('<p>', '<subtitle>').replace('</p>', '</subtitle>')))
        elif n == 'p': s = para(inline(c)); out.append(('p', s)) if s else None
        elif n in ('ul', 'ol'):
            for i, li in enumerate(c.find_all('li', recursive=False), 1):
                if has_block(li): out += blocks(li)
                else:
                    s = para(('• ' if n == 'ul' else f'{i}. ') + inline(li)); out.append(('p', s)) if s else None
        elif n == 'table':
            rows = []
            for tr in c.find_all('tr'):
                cells = ''.join(f'<{"th" if td.name == "th" else "td"}>{inline(td).strip()}</{"th" if td.name == "th" else "td"}>' for td in tr.find_all(['th', 'td']))
                if cells: rows.append(f'<tr>{cells}</tr>')
            if rows: out.append(('table', '<table>' + ''.join(rows) + '</table>'))
        elif n in ('section', 'article') and ({'prpart', 'prch', 'prles', 'prsec', 'prtest', 'prtitle', 'prtoc'} & cls):
            out.append(sec_of(c))
        elif {'prbox', 'bins', 'prex', 'prq', 'prtest'} & cls and n == 'div':
            inner = blocks(c)
            if 'prex' in cls or 'prq' in cls: out += inner
            else: out.append(('cite', inner))
        elif n == 'li': out += blocks(c)
        else: out += blocks(c)
    flush()
    return out
def inline_el(c):
    """Встроенный элемент как фрагмент: обернуть в временный родитель."""
    wrap = BeautifulSoup('<x></x>', 'lxml').x
    wrap.append(c.__copy__())
    return inline(wrap)
def sec_of(el):
    """Раздел: заголовок из h1/h2/h3 (+kick), остальное — содержимое."""
    title = ''
    cls = set(el.get('class') or [])
    kick = el.select_one('header.prchh .prkick') if 'prch' in cls else (el.select_one('.prparttitle .prkick') if 'prpart' in cls else None)
    head = None
    if 'prles' in cls: head = el.find('h2', recursive=False)
    elif 'prch' in cls: head = el.select_one('header.prchh h1')
    elif 'prpart' in cls: head = el.select_one('.prparth')
    elif 'prtest' in cls or 'prsec' in cls: head = el.find(['h3', 'h4'])
    if head is None: head = el.find(['h1', 'h2', 'h3'])
    if head is not None:
        t = clean(head.get_text(' ', strip=True))
        k = clean(kick.get_text(' ', strip=True)) if kick is not None else ''
        title = (k + ': ' + t) if (k and 'prch' in cls) else t
        if kick is not None and 'prpart' in cls: title = clean(kick.get_text(' ', strip=True)) + '. ' + t
        head.decompose()
    if kick is not None: kick.decompose()
    return ('sec', escape(title), blocks(el))

def norm(items):
    """FB2: раздел содержит либо подразделы, либо блоки. Смешанное — блоки заворачиваем в безымянные подразделы."""
    has_sec = any(i[0] == 'sec' for i in items)
    if not has_sec: return items
    res, run = [], []
    for i in items:
        if i[0] == 'sec':
            if run: res.append(('sec', '', run)); run = []
            res.append(('sec', i[1], norm(i[2])))
        else: run.append(i)
    if run: res.append(('sec', '', run))
    return res
def render(items):
    o = []
    for i in items:
        k = i[0]
        if k in ('p', 'sub', 'table'): o.append(i[1])
        elif k == 'cite':
            inner = render(i[1])
            if inner.strip(): o.append('<cite>' + inner + '</cite>')
        elif k == 'sec':
            body = render(i[2])
            if not body.strip() and not i[1]: continue
            o.append('<section>' + (f'<title><p>{i[1]}</p></title>' if i[1] else '') + (body if body.strip() else '<empty-line/>') + '</section>')
    return ''.join(o)

def main():
    src, dst = sys.argv[1], sys.argv[2]
    title = 'Интерактивный русский: печатная версия'
    if '--title' in sys.argv: title = sys.argv[sys.argv.index('--title') + 1]
    soup = BeautifulSoup(open(src, encoding='utf-8').read(), 'lxml')
    root = soup.body or soup
    items = norm(blocks(root))
    today = datetime.date.today().isoformat()
    xml = ('<?xml version="1.0" encoding="UTF-8"?>\n<FictionBook xmlns="%s" xmlns:l="http://www.w3.org/1999/xlink"><description><title-info>'
           '<genre>ref_ref</genre><author><first-name>Александр</first-name><last-name>Ким</last-name></author><book-title>%s</book-title>'
           '<annotation><p>Теория, упражнения и тесты по русскому языку для школьников 5–11 классов; глоссарий и школьный словарь. Содержание — CC BY 4.0. Источник: интерактивный учебник «Интерактивный русский».</p></annotation>'
           '<date value="%s">%s</date><lang>ru</lang></title-info><document-info><author><nickname>Claude</nickname></author><program-used>tools/fb2.py</program-used>'
           '<date value="%s">%s</date><id>interaktivnyj-russkij-%s</id><version>1.0</version></document-info></description><body><title><p>%s</p></title>%s</body></FictionBook>'
           % (NS, escape(title), today, today, today, today, today, escape(title), render(items)))
    open(dst, 'w', encoding='utf-8').write(xml)
    from lxml import etree
    etree.fromstring(xml.encode('utf-8'))   # well-formed
    print(dst, len(xml) // 1024, 'КБ')
main()
