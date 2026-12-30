/* Značky u nadpisů: ? = není mi to jasné, ! = chci se k tomu vrátit. Na učební stránce přidá tlačítka ke každému h2 a h3 v <main>,
   na slabiny.html a prenos.html jen poskytuje funkce (window.ZNACKY). Vkládá ho nastroje/navigace.py.
   Ukládá se do localStorage „mlr-x-znacky“: {klíč: {tema:'A01', cast:'3 · Vzdálenosti', pod:'text h3' nebo '', id, idc, typ:'?'|'!', pozn, t}}.
   Nadpis se hledá podle textu, teprve pak podle vlastního id, takže značka přežije úpravy stránky. */
(()=>{
const KLIC='mlr-x-znacky',WEB='https://kafcoo.github.io/mlr-zkouska/uceni/';
const TYPY={'?':'Není mi to jasné','!':'Chci se k tomu vrátit'};
const el=(t,tr,obsah)=>{const e=document.createElement(t);if(tr)e.className=tr;if(obsah!=null)e.textContent=obsah;return e};
const cisty=s=>String(s||'').replace(/\s+/g,' ').trim();
/* název bez čísla části, háčků a interpunkce: na porovnávání i do adresy */
const norm=s=>cisty(s).replace(/^\d+\s*·\s*/,'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,'-').replace(/^-|-$/g,'');

/* ---- ukládání ---- */
let pamet=null; // náhrada, když prohlížeč nedovolí ukládat
const jeMapa=v=>!!v&&typeof v=='object'&&!Array.isArray(v);
const nacti=()=>{if(pamet)return pamet;try{const v=JSON.parse(localStorage.getItem(KLIC));return jeMapa(v)?v:{}}catch(e){return{}}};
const zmena=()=>document.dispatchEvent(new Event('znacky'));
function uloz(d){try{localStorage.setItem(KLIC,JSON.stringify(d));pamet=null}catch(e){pamet=d}zmena();return!pamet}
const platna=m=>jeMapa(m)&&/^[AB]\d\d$/.test(m.tema)&&m.typ in TYPY&&[m.cast,m.pod,m.pozn].every(x=>typeof x=='string')&&!!(m.cast||m.pod);
const platne=v=>Object.fromEntries(Object.entries(jeMapa(v)?v:{}).filter(([,m])=>platna(m)));
const klic=m=>[m.tema,norm(m.cast),norm(m.pod)].join('|');

/* ---- slučování: žádná poznámka se neztratí ---- */
const spojPozn=(a,b)=>{a=a.trim();b=b.trim();return!b||a.includes(b)?a:b.includes(a)?b:a+' / '+b};
const sluc=(a,b)=>({...b,...a,pozn:spojPozn(a.pozn,b.pozn)});
/* přidá značky z „nove“ k „ted“; kde se liší druh, rozhodne přednost ('n' nové, 't' tohle zařízení) */
function spoj(ted,nove,prednost){const o={...ted},podle=new Map(Object.entries(platne(ted)).map(([k,m])=>[klic(m),k]));
 for(const m of Object.values(platne(nove))){const kk=klic(m),k=podle.get(kk);
  if(k==null){o[kk]=m;podle.set(kk,kk)}else o[k]=prednost=='n'?sluc(m,o[k]):sluc(o[k],m)}
 return o}

/* ---- nadpisy stránky a hledání podle uloženého textu ---- */
function nadpisy(doc){let c='',ic=null;return[...doc.querySelectorAll('main h2,main h3')].map(h=>{
 const id=h.id&&!/^(postup|pod)-\d/.test(h.id)?h.id:null,t=cisty(h.textContent);
 if(h.tagName=='H2'){c=t;ic=id;return{h,cast:t,pod:'',id,idc:id}}return{h,cast:c,pod:t,id,idc:ic}})}
function najdi(m,N){const p=norm(m.pod),c=norm(m.cast);
 const l=N.map((n,i)=>i).filter(i=>p?N[i].pod&&norm(N[i].pod)==p:!N[i].pod&&norm(N[i].cast)==c);
 if(l.length)return l.find(i=>norm(N[i].cast)==c)??l[0];
 return m.id?N.findIndex(n=>n.id==m.id&&!n.pod==!p):-1}
const najdiCast=(m,N)=>{const i=najdi({cast:m.cast,pod:'',id:null},N);return i>=0||!m.idc?i:N.findIndex(n=>!n.pod&&n.id==m.idc)};
/* kotva do adresy: vlastní id, jinak n-<část>--<podkapitola> z textu (rozumí jí postup.js) */
const kotva=n=>n.id||'n-'+norm(n.cast)+(n.pod?'--'+norm(n.pod):'');
function podleKotvy(id,N,tema){const s=id.match(/^n-(.*?)(?:--(.*))?$/s);
 const m=s?{cast:s[1],pod:s[2]||'',id:null}:Object.values(platne(nacti())).find(m=>m.tema==tema&&(m.id==id||m.idc==id));
 if(!m)return null;let i=!s&&m.id!=id?-1:najdi(m,N);if(i<0)i=najdiCast(m,N);return N[i]?.h||null}
/* značky jednoho tématu v pořadí stránky; bez „N“ (stránku nejde přečíst) se věří tomu, co je uložené */
function polozky(tema,N){const l=[];
 for(const[k,m]of Object.entries(platne(nacti()))){if(m.tema!=tema)continue;
  const i=N?najdi(m,N):-1,c=N&&i<0?najdiCast(m,N):-1,n=N?N[i]||N[c]:m,stejna=i>=0&&l.find(x=>x.i==i);
  if(stejna){const[a,b]=m.t>stejna.m.t?[m,stejna.m]:[stejna.m,m];stejna.m=sluc(a,b);stejna.klice.push(k);continue}
  l.push({klice:[k],m,i,kotva:n?encodeURIComponent(kotva(n)):'',cast:i>=0?N[i].cast:m.cast,pod:i>=0?N[i].pod:m.pod,
   chybi:!N||i>=0?'':c>=0?'cast':'stranka',poradi:i>=0?i:c>=0?c+.5:1e6})}
 return l.sort((a,b)=>a.poradi-b.poradi||(a.m.t||0)-(b.m.t||0))}

/* ---- prompt a schránka ---- */
const nazevCasti=c=>{const m=c.match(/^(\d+)\s*·\s*(.*)$/s);return m?`Část ${m[1]}: ${m[2]}`:c?`Část „${c}“`:'Bez části'};
const cesta=p=>nazevCasti(p.cast)+(p.pod?` → podkapitola „${p.pod}“`:'');
const cisloTematu=t=>t[0]+ +t.slice(1);
/* skupiny: [{tema:'A01', nazev, soubor, polozky}] */
function prompt(skupiny){let n=0;const jedna=skupiny.reduce((s,g)=>s+g.polozky.length,0)==1;
 return `Připravuji se na ústní zkoušku ze strojového učení (vysoká škola, zkouší se jen s papírem a tužkou, bez pomůcek). ${jedna?'Níže je místo, které mi není jasné nebo se k němu chci vrátit.':'Níže jsou místa, která mi nejsou jasná nebo se k nim chci vrátit. Ber je po jednom, začni prvním.'}

Vysvětli mi to od úplných základů, na příkladu z běžného života a krok za krokem. Nepředpokládej, že něco z toho znám: každý odborný pojem a každou značku ve vzorci vysvětli, když je použiješ poprvé. Když mám u místa poznámku, odpověz hlavně na ni. Na konci mi polož jednu kontrolní otázku a počkej na odpověď${jedna?'':', teprve pak přejdi na další místo'}. Piš česky.

Odkazy vedou na stránky, ze kterých se učím. Pokud je neumíš otevřít, vyjdi z názvů a poznámek.
`+skupiny.map(g=>`\nTéma ${cisloTematu(g.tema)}: ${g.nazev}\n`+g.polozky.map(p=>`${++n}. ${cesta(p)}
   Značka: ${p.m.typ} (${p.m.typ=='?'?'není mi to jasné':'chci se k tomu vrátit'})
${p.m.pozn.trim()?`   Moje poznámka: ${cisty(p.m.pozn)}\n`:''}   Odkaz: ${WEB}${g.soubor}.html${p.kotva?'#'+p.kotva:''}
`).join('')).join('')}
const hlas=el('div','zn-sr');hlas.setAttribute('role','status');
const rekni=s=>{if(!hlas.isConnected)document.body.append(hlas);hlas.textContent='';setTimeout(()=>hlas.textContent=s,50)};
function rucne(text){const d=el('dialog','zn-d'),ta=el('textarea'),b=el('button',null,'Zavřít');
 d.setAttribute('aria-label','Text k ručnímu zkopírování');ta.value=text;ta.readOnly=true;ta.setAttribute('aria-label','Prompt');b.type='button';
 b.onclick=()=>d.close();d.onclose=()=>d.remove();d.append(el('p',null,'Prohlížeč nepovolil kopírování. Text je označený, zkopíruj ho ručně (podržet prst, nebo Ctrl/⌘ + C).'),ta,b);
 document.body.append(d);d.showModal();ta.focus();ta.select()}
async function kopiruj(text,tl){let ok=false;
 try{await navigator.clipboard.writeText(text);ok=true}catch(e){
  const ta=el('textarea','zn-sr');ta.value=text;ta.readOnly=true;document.body.append(ta);ta.select();try{ok=document.execCommand('copy')}catch(x){}ta.remove();tl?.focus({preventScroll:true})}
 if(!ok){rucne(text);return false}
 rekni('Zkopírováno. Vlož to do chatu s AI.');
 if(tl&&!tl.dataset.puvodni){tl.dataset.puvodni=tl.textContent;tl.textContent='Zkopírováno ✓';setTimeout(()=>{tl.textContent=tl.dataset.puvodni;delete tl.dataset.puvodni},2200)}
 return true}

const API=window.ZNACKY={KLIC,TYPY,nacti,uloz,platne,spoj,klic,nadpisy,polozky,prompt,kopiruj,rekni,nazevCasti,ukladaSe:()=>!pamet};

document.head.append(Object.assign(el('style'),{textContent:`
:root{--zn-q:#b0420d;--zn-v:#1b5fae;--zn-t:#fff}
@media(prefers-color-scheme:dark){:root{--zn-q:#ff9a62;--zn-v:#7ab8f7;--zn-t:#14161a}}
.zn-sr{position:absolute;width:1px;height:1px;min-height:0;padding:0;border:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.zn-i{display:inline-grid;place-items:center;flex:none;width:28px;height:28px;border-radius:50%;font-size:17px;font-weight:700;line-height:1;background:var(--zc);color:var(--zn-t)}
.zn-d{width:min(680px,92vw);padding:18px;color:var(--ink);background:var(--card);border:1px solid var(--line);border-radius:12px}.zn-d::backdrop{background:rgba(0,0,0,.45)}
.zn-d p{margin:0 0 10px}.zn-d textarea{display:block;width:100%;height:45vh;margin:0 0 12px;padding:10px;font:15px/1.5 system-ui,sans-serif;color:var(--ink);background:var(--soft);border:1px solid var(--line);border-radius:8px}
.zn{position:relative}
.zn-b{position:absolute;right:0;bottom:100%;display:flex}
h2+.zn .zn-b{margin-bottom:5px}
.zn .zn-b button{display:grid;place-items:center;width:44px;height:40px;min-height:40px;margin:0;padding:0;border:0;border-radius:8px;background:none;color:var(--ink2)}
.zn .zn-b button span{display:grid;place-items:center;width:28px;height:28px;border:1.5px solid var(--line);border-radius:50%;font-size:16px;font-weight:600;line-height:1}
.zn .zn-b button:hover span{border-color:var(--ink2);color:var(--ink)}
.zn .zn-b button[aria-pressed=true] span{width:34px;height:34px;border:0;font-size:20px;font-weight:800;background:var(--zc);color:var(--zn-t)}
.zn .zn-b button:focus-visible,.zn textarea:focus-visible{outline:3px solid var(--focus);outline-offset:-1px}
.zn-p{padding:4px 0 8px}.zn-p[hidden]{display:none}
.zn-p textarea{display:block;width:100%;min-height:42px;margin:0;padding:8px 12px;resize:none;overflow:hidden;font:16px/1.5 system-ui,-apple-system,"Segoe UI",sans-serif;color:var(--ink);background:var(--card);border:1px solid var(--line);border-left:4px solid var(--zc);border-radius:8px}
.zn-p textarea::placeholder{color:var(--ink2);opacity:1}
.zn-p p{display:flex;flex-wrap:wrap;gap:6px 12px;align-items:center;margin:0;font-size:15px;color:var(--ink2)}
.zn-q{--zc:var(--zn-q)}.zn-v{--zc:var(--zn-v)}
@media screen{main h2:has(+.zn),main h3:has(+.zn){padding-right:96px}}
@media print{.zn,.zn-sr,.zn-d{display:none!important}}`}));

/* ---- učební stránka ---- */
const soubor=decodeURIComponent(location.pathname).match(/\/uceni\/(([AB]\d\d)-[^/]*?)(?:\.html)?$/);
if(!soubor)return;
const tema=soubor[2],N=nadpisy(document);
const tady=()=>[{tema,nazev:document.title.replace(/^[AB]\d+\s*·\s*/,''),soubor:soubor[1],polozky:polozky(tema,N)}];
function zapis(i,typ,pozn){const d={...nacti()},p=polozky(tema,N).find(p=>p.i==i),n=N[i];p?.klice.forEach(k=>delete d[k]);
 if(typ){const m={tema,cast:n.cast,pod:n.pod,id:n.id,idc:n.idc,typ,pozn:pozn??p?.m.pozn??'',t:Date.now()};d[klic(m)]=m}
 if(!uloz(d))rekni('Prohlížeč nedovolil ukládat. Značky se po zavření stránky ztratí.')}
const vyska=t=>{t.style.height='auto';if(t.scrollHeight)t.style.height=t.scrollHeight+2+'px'};
N.forEach((n,i)=>{const nazev=n.pod||n.cast,z=n.z=el('div','zn'),b=el('div','zn-b');b.setAttribute('role','group');b.setAttribute('aria-label','Značka: '+nazev);
 n.tl=Object.entries(TYPY).map(([typ,popis])=>{const t=el('button',typ=='?'?'zn-q':'zn-v');t.type='button';t.title=popis;t.setAttribute('aria-label',`${popis}: ${nazev}`);t.append(el('span',null,typ));
  t.onclick=()=>{const p=polozky(tema,N).find(p=>p.i==i);
   if(p?.m.typ==typ){n.zrusena=p.m.pozn.trim()?p.m:null;zapis(i,null)}
   else{const z=n.zrusena;n.zrusena=null;zapis(i,typ,p?undefined:z?.pozn)}};
  b.append(t);return t});
 const r=n.r=el('div','zn-p'),ta=n.ta=el('textarea'),pz=n.pz=el('p'),v=el('button',null,'Vrátit');r.hidden=true;
 ta.rows=1;ta.setAttribute('aria-label','Poznámka: '+nazev);
 ta.oninput=()=>{const p=polozky(tema,N).find(p=>p.i==i);if(p)zapis(i,p.m.typ,ta.value);vyska(ta)};
 ta.onkeydown=e=>{if(e.key=='Enter'&&!e.isComposing){e.preventDefault();ta.blur()}};
 v.type='button';v.onclick=()=>{const m=n.zrusena;n.zrusena=null;if(m)zapis(i,m.typ,m.pozn);n.tl[0].focus({preventScroll:true})};
 pz.append(el('span',null,'Značka i s poznámkou je zrušená.'),v);r.append(ta,pz);z.append(b,r);n.h.after(z)});
function obnov(){const P=polozky(tema,N);N.forEach((n,i)=>{const m=P.find(p=>p.i==i)?.m;n.typ=m?.typ||'';
 n.tl.forEach((t,k)=>t.setAttribute('aria-pressed',n.typ=='?!'[k]));
 n.r.hidden=!m&&!n.zrusena;n.ta.hidden=!m;n.pz.hidden=!!m||!n.zrusena;n.pz.style.display=n.pz.hidden?'none':'';n.r.className='zn-p '+(n.typ=='!'?'zn-v':'zn-q');
 if(m){n.ta.placeholder=(m.typ=='?'?'Co přesně ti není jasné?':'Na co se chceš podívat?')+' (nepovinné, uloží se samo)';
  if(document.activeElement!=n.ta&&n.ta.value!=m.pozn)n.ta.value=m.pozn;vyska(n.ta)}else n.ta.value=''})}
Object.assign(API,{tema,
 znacka:h=>N.find(n=>n.h==h)?.typ||'',
 kotva:id=>podleKotvy(id,N,tema),
 pocet:()=>polozky(tema,N).length,
 promptTady:()=>prompt(tady())});
document.addEventListener('znacky',obnov);
addEventListener('storage',e=>{if(e.key===KLIC||e.key===null)zmena()});
addEventListener('pageshow',e=>{if(e.persisted)zmena()});
addEventListener('resize',()=>N.forEach(n=>n.typ&&vyska(n.ta)));
obnov();
})();
