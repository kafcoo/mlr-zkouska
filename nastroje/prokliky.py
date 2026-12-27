#!/usr/bin/env python3
"""Vloží do stránek v uceni/ odkazy na konkrétní snímky oficiálních přednášek.

Zadání je v nastroje/prokliky.json:
  {"B04": {"prednasky": ["L7"], "odkazy": [["<h3>Neuron: ...</h3>", ["L7/5", "L7/6"]], ...]}}
První položka je přesný text ze stránky (musí tam být právě jednou), odkazy se vloží hned za něj.
Skript se dá pouštět opakovaně: staré odkazy smaže a vloží znovu.
Adresy snímků bere z textů přednášek (nastroje/stahni-prednasky.py), jiný adresář jde zadat:
  python3 nastroje/prokliky.py [složka s L1.md až L12.md]
"""
import glob, json, os, re, sys

KOREN = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TEXTY = sys.argv[1] if len(sys.argv) > 1 else None
if not TEXTY:
    n = glob.glob(KOREN + '/podklady/**/L6.md', recursive=True)
    TEXTY = os.path.dirname(n[0]) if n else sys.exit('Chybí texty přednášek, spusť nastroje/stahni-prednasky.py')
WEB = 'https://tomasvicar.github.io/MLR-public/lectures/'
MEDIA = 'https://github.com/tomasvicar/MLR-public/releases/download/'
with open(KOREN + '/nastroje/prokliky.json', encoding='utf8') as f: zadani = json.load(f)
snimky = {}
for f in glob.glob(TEXTY + '/L*.md'):
    for l, c, i in re.findall(r'^## (L\d+) · snímek (\d+) \(([^)]+)\)', open(f, encoding='utf8').read(), re.M):
        snimky[f'{l}/{c}'] = i
STYL = ('<style data-slo>.slo{font-size:14.5px;color:var(--ink2);margin:2px 0 10px}.slo a{display:inline-block;color:inherit;'
        'text-decoration:none;border:1px solid var(--line);border-radius:8px;padding:5px 9px;margin:2px 4px 2px 0;background:var(--card)}'
        '.slo a:hover{background:var(--soft)}@media print{.slo{display:none}}</style>')
def odkaz(url, text): return f'<a href="{url}" target="_blank" rel="noopener">{text}</a>'
def snimek(s): return odkaz(f"{WEB}{s.split('/')[0]}.html#/{snimky[s]}", s)
chyby = []; pocet = 0
for sid, z in sorted(zadani.items()):
    if sid.startswith('_'): continue
    f = glob.glob(f'{KOREN}/uceni/{sid}-*.html')[0]
    t = open(f, encoding='utf8').read()
    t = re.sub(r'<style data-slo>.*?</style>|<p class="slo">.*?</p>', '', t, flags=re.S)
    for kotva, sl in z['odkazy']:
        spatne = [s for s in sl if s not in snimky]
        if spatne: chyby.append(f'{sid}: neexistuje {spatne}'); continue
        if t.count(kotva) != 1: chyby.append(f'{sid}: kotva {t.count(kotva)}×: {kotva[:70]}'); continue
        t = t.replace(kotva, kotva + '<p class="slo">Na snímcích: ' + ''.join(map(snimek, sl)) + '</p>'); pocet += len(sl)
    m = zadani['_media']
    hlava = '<p class="slo">Oficiální přednáška: ' + ' '.join(
        odkaz(f'{WEB}{l}.html', f'{l} Slides') + odkaz(MEDIA + m[l][0], f'{l} česky s komentářem ↓') + odkaz(MEDIA + m[l][1], f'{l} podcast česky ↓')
        for l in z['prednasky']) + '<span style="white-space:nowrap">↓ stáhne se</span></p>'
    t = re.sub(r'(<p class="lead">.*?</p>)', lambda k: k.group(1) + hlava, t, count=1, flags=re.S)
    t = t.replace('</head>', STYL + '</head>', 1)
    assert t.count('<p class="slo">Oficiální') == 1, sid
    if not chyby: open(f, 'w', encoding='utf8').write(t)
print('\n'.join(chyby) or f'OK, {pocet} odkazů na snímky, {len(snimky)} snímků v přednáškách')
sys.exit(bool(chyby))
