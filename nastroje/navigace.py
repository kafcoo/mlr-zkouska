#!/usr/bin/env python3
"""Vloží do stránek v uceni/ horní řádek (zpět, co se hodí předem) a dolní navigaci (předchozí, další, procvičování) a připojí stav z plánu plan.js, značky znacky.js a panel postup.js.
Do všech stránek včetně kořene vloží odkazy na ikony a manifest (verzi bere ze souborů v ikony/).
Pořadí a návaznosti bere z index.html (DNY a PREDEM). Dá se pouštět opakovaně."""
import glob, json, os, re
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ix = open(R + '/index.html', encoding='utf8').read()
PREDEM = json.loads(re.search(r'const PREDEM=(\{.*?\});', ix)[1])
OT = re.findall(r"\['([AB]\d+)','([^']+)','([^']+)'\]", ix)
SOUB = {i: (f, n) for i, f, n in OT}
STYL = ('<style data-nav>.nv{font-size:15px;display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 22px;margin-bottom:14px;color:var(--ink2)}.nv a{color:inherit;padding:4px 0}'
        '.nd{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:52px}.nd a{color:inherit;text-decoration:none;background:var(--card);border:1px solid var(--line);border-radius:10px;padding:12px 14px;min-height:60px}'
        '.nd a:hover{background:var(--soft)}.nd small{display:block;color:var(--ink2);font-size:13.5px}.nd .r{text-align:right;grid-column:2}@media print{.nv,.nd{display:none}}</style>')
ZNACKY = '<script src="znacky.js" defer></script>'
PLAN = '<script src="../plan.js" defer></script>'
PANEL = '<script src="postup.js" defer></script>'
for k, (i, f, n) in enumerate(OT):
    p = f'{R}/uceni/{f}.html'; t = open(p, encoding='utf8').read()
    t = re.sub(r'<nav class="n[vdp]".*?</nav>|<nav style="margin-bottom:14px.*?</nav>', '', t, flags=re.S)
    odk = lambda j, extra='': f'<a href="{SOUB[j][0]}.html"{extra} title="{SOUB[j][1]}">{j}</a>'
    pr = PREDEM.get(i, [])
    predem = f'<span>Předem se hodí: {", ".join(map(odk, pr))}</span>' if pr else ''
    hore = f'<nav class="nv" aria-label="Navigace"><a href="../index.html">← Všechny otázky</a>{predem}</nav>'
    cv = ''.join(f'<a href="../{s}.html#{i}">{x}</a>' for s, x in (('opakovani', 'otázky od přednášejících'), ('tahaky', 'tahák na jednu stranu'), ('vzorce', 'vzorce'), ('kresleni', 'kreslení zpaměti')) if os.path.exists(f'{R}/{s}.html'))
    cv = f'<nav class="nv" style="margin-top:44px" aria-label="Procvičování"><span>Procvičit {i}:</span>{cv}</nav>'
    dole = '<nav class="nd" style="margin-top:14px" aria-label="Předchozí a další otázka">'
    if k: a, b, c = OT[k-1]; dole += f'<a href="{b}.html"><small>← Předchozí</small>{a} · {c}</a>'
    if k < len(OT) - 1: a, b, c = OT[k+1]; dole += f'<a class="r" href="{b}.html"><small>Další →</small>{a} · {c}</a>'
    dole += '</nav>'
    assert t.count('<main>') == t.count('</main>') == 1, f
    # styl se přepíše na svém místě, aby opakované spuštění neměnilo pořadí stylů
    if '<style data-nav>' in t: t = re.sub(r'<style data-nav>.*?</style>', lambda m: STYL, t, count=1, flags=re.S)
    else: t = t.replace('</head>', STYL + '</head>', 1)
    # panel s postupem v tématu (uceni/postup.js)
    if PANEL not in t: t, n = re.subn(r'(<title>.*?</title>\n)', lambda m: m[1] + PANEL + '\n', t, count=1); assert n == 1, f
    # značky u nadpisů (uceni/znacky.js), musí se načíst před panelem
    if ZNACKY not in t: t = t.replace(PANEL, ZNACKY + '\n' + PANEL, 1)
    # stav z plánu učení v adrese (plan.js), musí ji uklidit dřív, než ji čtou ostatní
    if PLAN not in t: t = t.replace(ZNACKY, PLAN + '\n' + ZNACKY, 1)
    t = t.replace('<main>', '<main>' + hore, 1).replace('</main>', cv + dole + '</main>', 1)
    open(p, 'w', encoding='utf8').write(t)
# ikony a manifest (vyrábí je nastroje/ikony.mjs)
IK = os.path.basename(glob.glob(R + '/ikony/ikona-*.svg')[0])[:-4]
for p in sorted(glob.glob(R + '/*.html') + glob.glob(R + '/uceni/*.html')):
    k = '../' if os.path.dirname(p) == R + '/uceni' else ''
    t = open(p, encoding='utf8').read()
    radek = (f'<link data-ikona rel="icon" href="{k}ikony/{IK}-192.png" sizes="192x192" type="image/png"><link data-ikona rel="icon" href="{k}ikony/{IK}.svg" sizes="any" type="image/svg+xml">'
             f'<link data-ikona rel="apple-touch-icon" href="{k}ikony/{IK}-apple.png"><link data-ikona rel="manifest" href="{k}manifest.webmanifest">\n')
    t = re.sub(r'(?:<link data-ikona [^>]*>)+\n', '', t)
    t, n = re.subn(r'<title>', lambda m: radek + m[0], t, count=1); assert n == 1, p
    open(p, 'w', encoding='utf8').write(t)
print(len(OT), 'stránek')
