#!/usr/bin/env python3
"""Stáhne oficiální přednášky MLR 2026/27 do podklady/ a vytáhne z nich text po snímcích.

Použití (z kořene repozitáře): python3 nastroje/stahni-prednasky.py
Stačí standardní knihovna a příkaz curl. Složka podklady/ se do repozitáře nenahrává.
"""
import re
import subprocess
from html.parser import HTMLParser
from pathlib import Path

ZDROJ='https://tomasvicar.github.io/MLR-public/'
VOID={'img','br','hr','input','meta','link','source','col','wbr','area','embed','track','param'}
class P(HTMLParser):
    def __init__(s):
        super().__init__(convert_charrefs=True); s.stack=[];s.slides=[];s.cur=None;s.skip=0
    def handle_starttag(s,t,a):
        a=dict(a);c=a.get('class') or ''
        if t in VOID:
            if s.cur is not None and not s.skip:
                if t=='img': s.cur[s.mode()].append(f"\n[IMG alt={ (a.get('alt') or '')[:300]}]\n")
                elif t=='br': s.cur[s.mode()].append('\n')
            return
        sk=t in('script','style') or (t=='svg')
        s.stack.append((t,c,sk))
        if sk: s.skip+=1
        if t=='section' and s.cur is None:
            s.cur={'id':a.get('id',''),'body':[],'notes':[],'depth':len(s.stack),'cls':c}
        if s.cur is not None and not s.skip:
            if t in('p','div','li','tr','h1','h2','h3','h4','figcaption'): s.cur[s.mode()].append('\n'+({'h1':'# ','h2':'## ','h3':'### ','li':'- '}.get(t,'')))
            if t in('td','th'): s.cur[s.mode()].append(' | ')
        if t=='svg' and s.cur is not None: s.cur[s.mode()].append(f"\n[SVG {a.get('aria-label','')[:300]}]\n")
    def mode(s): return 'notes' if any('notes' in c.split() for t,c,k in s.stack) else 'body'
    def handle_endtag(s,t):
        if t in VOID: return
        while s.stack:
            d=len(s.stack);x=s.stack.pop()
            if x[2]: s.skip-=1
            if s.cur is not None and d==s.cur['depth']: s.slides.append(s.cur); s.cur=None
            if x[0]==t: break
    def handle_data(s,d):
        if s.cur is not None and not s.skip: s.cur[s.mode()].append(d)

def text(n,t):
    t=re.sub(r'data:[a-z]+/[^"\')\s]{200,}','data:X',t)
    p=P();p.feed(t)
    c=lambda l:re.sub(r'\n\s*\n+','\n',re.sub(r'[ \t]+',' ',''.join(l))).strip()
    out=[f'# {n}\n']
    for i,sl in enumerate(p.slides,1):
        out.append(f"\n---\n## {n} · snímek {i} ({sl['id']})\n{c(sl['body'])}\n")
        if c(sl['notes']): out.append(f"\n> NOTES: {c(sl['notes'])}\n")
    return '\n'.join(out),len(p.slides)

def stahni(cesta):
    return subprocess.run(['curl','-fsSL',ZDROJ+cesta],check=True,capture_output=True).stdout

if __name__=='__main__':
    cil=Path('podklady')
    for d in ('html','text'): (cil/d).mkdir(parents=True,exist_ok=True)
    (cil/'exam.html').write_bytes(stahni('exam.html'))
    for i in range(1,13):
        b=stahni(f'lectures/L{i}.html');(cil/'html'/f'L{i}.html').write_bytes(b)
        t,k=text(f'L{i}',b.decode('utf8'));(cil/'text'/f'L{i}.md').write_text(t,encoding='utf8')
        print(f'L{i}: {k} snímků')
