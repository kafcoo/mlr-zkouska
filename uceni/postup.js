/* Panel „kde v tématu jsem“. Staví se z h2 a h3 v <main>, nic neukládá. Vkládá ho nastroje/navigace.py.
   Značky ? a ! u částí bere ze znacky.js (window.ZNACKY); bez něj funguje dál, jen je neukáže. */
(()=>{
const H=[...document.querySelectorAll('main h2')];
if(H.length<2)return;
const vse=[...document.querySelectorAll('main h2,main h3')];
const casti=H.map((h,i)=>{
 const m=h.textContent.trim().match(/^(\d+)\s*·\s*(.*)$/s),c=m?+m[1]:i+1;
 let n=(m?m[2]:h.textContent).trim().replace(/\s*\([^)]*\)\s*$/,'');
 const d=n.indexOf(':');if(d>0&&(n.startsWith('Příběh')||d>=10&&!n.startsWith('Vyzkoušej')))n=n.slice(0,d);
 if(!h.id)h.id='postup-'+c;
 const pod=[];for(let k=vse.indexOf(h)+1;k<vse.length&&vse[k].tagName==='H3';k++)pod.push(vse[k]);
 return{h,c,n,pod}});
const N=casti[casti.length-1].c,nula=casti[0].c===0,Z=window.ZNACKY;
/* id podnadpisů se doplní až při zobrazení, aby se zbytečně neměnil obsah stránky */
const idPod=i=>casti[i].pod.forEach((h,k)=>{if(!h.id)h.id=`pod-${i}-${k}`});

const css=`
#postup,.pp-clona{display:none}
@media screen and (min-width:700px){
main h2,main h3{scroll-margin-top:16px}
body{padding-left:56px}
#postup{display:flex;flex-direction:column;position:fixed;z-index:30;left:0;top:0;bottom:0;width:56px;background:var(--card);border-right:1px solid var(--line);font-size:14.5px;line-height:1.3}
#postup ol{list-style:none;margin:0;padding:0}
#postup li{margin:0}
#postup .pp-hlava{flex:none;padding:8px 6px;border-bottom:1px solid var(--line);text-align:center}
#postup .pp-tl{display:block;width:44px;min-height:40px;padding:0;margin:0 0 4px;font-size:20px;line-height:1}
#postup .pp-kde{display:none;font-size:15px}
#postup .pp-kratce{display:block;font-size:13px;font-weight:700;font-variant-numeric:tabular-nums}
#postup .pp-pruh{height:4px;margin-top:7px;background:var(--soft);border-radius:2px;overflow:hidden;box-shadow:inset 0 0 0 1px var(--line)}
#postup .pp-pruh i{display:block;height:100%;width:100%;background:var(--ink);transform-origin:0 0;transform:scaleX(0)}
#postup .pp-seznam{position:relative;flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:4px 0 12px}
#postup a{display:flex;align-items:center;gap:9px;min-height:36px;padding:4px 8px 4px 11px;border-left:4px solid transparent;color:var(--ink2);text-decoration:none}
#postup a:hover{background:var(--soft)}
#postup a:focus-visible,#postup .pp-tl:focus-visible{outline:3px solid var(--focus);outline-offset:-3px}
#postup .pp-c{position:relative;flex:none;display:grid;place-items:center;width:27px;height:27px;border:1.5px solid transparent;border-radius:50%;font-size:13.5px;font-variant-numeric:tabular-nums}
#postup .pp-n{min-width:0;overflow-wrap:break-word}
#postup .pp-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
#postup .prosla>a{color:var(--ink)}
#postup .prosla>a .pp-c{border-color:var(--ink2);background:var(--soft)}
#postup .prosla>a .pp-c::after{content:"✓";position:absolute;right:-7px;top:-6px;font-size:11px;font-weight:700;line-height:1;background:var(--card);border-radius:50%;padding:1px}
#postup .ted>a{color:var(--ink);font-weight:700;background:var(--soft);border-left-color:var(--focus)}
#postup .ted>a .pp-c{background:var(--ink);color:var(--card);border-radius:7px}
#postup .pp-pod a{min-height:30px;padding:3px 8px 3px 40px;gap:6px;border-left:0;font-size:13.5px}
#postup .pp-pod a::before{content:"○";flex:none;width:11px;font-size:10px;text-align:center}
#postup .pp-pod .prosla a::before{content:"✓";font-size:11px}
#postup .pp-pod .ted a{color:var(--ink);font-weight:700;background:none}
#postup .pp-pod .ted a::before{content:"▶";color:var(--focus)}
#postup .pp-z{display:flex;gap:3px;margin-left:auto}
#postup .pp-z i{display:grid;place-items:center;flex:none;min-width:20px;height:20px;padding:0 3px;border:1.5px solid var(--zc);border-radius:10px;font:800 13px/1 system-ui,sans-serif;background:var(--zc);color:var(--zn-t)}
#postup .pp-z i.pp-uvnitr{background:var(--card);color:var(--zc);border-style:dashed}
#postup .pp-pata{flex:none;padding:8px 10px;border-top:1px solid var(--line)}
#postup .pp-pata a,#postup .pp-kop{display:flex;align-items:center;gap:8px;width:100%;min-height:42px;margin:0;padding:4px 8px;border:1px solid var(--line);border-radius:8px;font-size:14.5px;line-height:1.25;text-align:left;color:var(--ink);background:var(--soft)}
#postup .pp-pata a{border-color:transparent;background:none}
#postup .pp-pata a:hover{background:var(--soft)}
#postup .pp-pata a b{flex:none;font-size:16px;letter-spacing:1px}
#postup .pp-kop[hidden]{display:none}
}
@media screen and (min-width:700px) and (pointer:coarse){#postup a{min-height:40px}}
@media screen and (min-width:700px) and (max-width:1049.98px){
#postup a{min-height:42px}
#postup:not(.pp-otevreny) a{justify-content:center;padding-left:0;padding-right:4px}
#postup:not(.pp-otevreny) .pp-n{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
#postup:not(.pp-otevreny) .pp-pod{display:none}
#postup:not(.pp-otevreny) li>a{position:relative}
#postup:not(.pp-otevreny) .pp-z{display:contents}
#postup:not(.pp-otevreny) .pp-z i{position:absolute;right:1px;bottom:1px;min-width:16px;height:16px;padding:0 2px;font-size:11px}
#postup:not(.pp-otevreny) .pp-z i.pp-uvnitr{right:auto;left:1px}
#postup:not(.pp-otevreny) .pp-kop,#postup:not(.pp-otevreny) .pp-pata a span{display:none}
#postup:not(.pp-otevreny) .pp-pata{padding:6px 5px}
#postup:not(.pp-otevreny) .pp-pata a{padding:0}
#postup.pp-otevreny{width:min(300px,80vw);box-shadow:4px 0 24px rgba(0,0,0,.25)}
#postup.pp-otevreny .pp-hlava{text-align:left;padding:8px 10px}
#postup.pp-otevreny .pp-kde{display:block}
#postup.pp-otevreny .pp-kratce{display:none}
#postup.pp-otevreny+.pp-clona{display:block;position:fixed;inset:0;z-index:29;background:rgba(0,0,0,.25)}
}
@media screen and (min-width:1050px){
body{padding-left:248px}
#postup{width:248px}
#postup .pp-hlava{text-align:left;padding:14px 14px 12px}
#postup .pp-tl,#postup .pp-kratce{display:none}
#postup .pp-kde{display:block}
}
@media screen and (min-width:1380px){body{padding-left:0}}
@media screen and (min-width:700px) and (prefers-reduced-motion:no-preference){#postup .pp-pruh i{transition:transform .15s linear}}
@media print{#postup,.pp-clona{display:none!important}}`;
document.head.append(Object.assign(document.createElement('style'),{textContent:css}));

const el=(t,tr,obsah)=>{const e=document.createElement(t);if(tr)e.className=tr;if(obsah!=null)e.textContent=obsah;return e};
const odkaz=(cil,cislo,nazev)=>{const a=el('a');a.href='#'+cil.id;a.title=nazev;
 if(cislo!=null)a.append(el('span','pp-c',cislo));
 a.append(el('span','pp-n',nazev),el('span','pp-sr'));if(Z)a.append(el('span','pp-z'));return a};
const nav=el('nav');nav.id='postup';nav.setAttribute('aria-label','Postup v tématu');
const hlava=el('div','pp-hlava'),tl=el('button','pp-tl','☰'),kde=el('b','pp-kde'),kratce=el('span','pp-kratce'),pruh=el('div','pp-pruh'),vypln=el('i'),seznam=el('ol','pp-seznam');
tl.type='button';tl.setAttribute('aria-expanded','false');tl.setAttribute('aria-controls','pp-seznam');tl.setAttribute('aria-label','Názvy částí');
seznam.id='pp-seznam';pruh.setAttribute('aria-hidden','true');pruh.append(vypln);hlava.append(tl,kde,kratce,pruh);nav.append(hlava,seznam);
casti.forEach(x=>{x.li=el('li');x.li.append(odkaz(x.h,x.c,x.n));seznam.append(x.li)});
/* značky: plná = přímo u nadpisu, čárkovaná = u některé podkapitoly uvnitř */
const oznac=(li,sam,uvnitr)=>{const z=li.firstChild.querySelector('.pp-z');z.textContent='';
 const pridej=(t,tr,popis)=>{const i=el('i',tr+(t[0]==='?'?' zn-q':' zn-v'),t);i.setAttribute('aria-hidden','true');z.append(i,el('span','pp-sr',popis))};
 if(uvnitr)pridej(uvnitr,'pp-uvnitr',', uvnitř označená podkapitola');
 if(sam)pridej(sam,'pp-sam',', značka: '+Z.TYPY[sam])};
let kop=null;
function znacky(){if(!Z)return;
 casti.forEach(x=>{const T=x.pod.map(Z.znacka);oznac(x.li,Z.znacka(x.h),'?!'.replace(/[?!]/g,t=>T.includes(t)?t:''))});
 if(podOl)casti[cast].pod.forEach((h,k)=>oznac(podOl.children[k],Z.znacka(h),''));
 const n=Z.pocet();kop.hidden=!n;if(!kop.dataset.puvodni)kop.textContent=`Zkopírovat jako prompt (${n})`}
if(Z){const pata=el('div','pp-pata'),a=el('a');a.href='../slabiny.html#znacky';a.title='Přehled značek ze všech témat';a.setAttribute('aria-label',a.title);
 a.append(el('b',null,'?!'),el('span',null,'Přehled všech značek'));
 kop=el('button','pp-kop');kop.type='button';kop.onclick=()=>Z.kopiruj(Z.promptTady(),kop);
 pata.append(kop,a);nav.append(pata);document.addEventListener('znacky',znacky)}
const clona=el('div','pp-clona');
document.body.prepend(nav,clona);

const otevri=o=>{nav.classList.toggle('pp-otevreny',o);tl.setAttribute('aria-expanded',o)};
tl.onclick=()=>otevri(!nav.classList.contains('pp-otevreny'));
clona.onclick=()=>otevri(false);
addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('pp-otevreny')){otevri(false);tl.focus()}});
matchMedia('(min-width:1050px)').addEventListener('change',()=>otevri(false));

/* stav: cast = index části (-1 úvod), pod = index podnadpisu */
let cast=null,pod=null,cil=null,cilY=0,ceka=false,podOl=null;
const stav=(li,i,ted)=>{const s=i<ted?'prosla':i===ted?'ted':'';li.className=s;const a=li.firstChild;
 if(s==='ted')a.setAttribute('aria-current',a.getAttribute('href').startsWith('#pod-')?'location':'step');else a.removeAttribute('aria-current');
 a.querySelector('.pp-sr').textContent=s==='prosla'?' (prošlá)':''};
const vidim=a=>{const h=a.offsetHeight,y=a.getBoundingClientRect().top-seznam.getBoundingClientRect().top;
 if(y<0)seznam.scrollTop+=y-8;else if(y+h>seznam.clientHeight)seznam.scrollTop+=y+h-seznam.clientHeight+8};
function prepocti(){
 ceka=false;
 const cara=Math.min(innerHeight*.3,220),top=h=>h.getClientRects().length?h.getBoundingClientRect().top:null;
 const konec=scrollY>0&&scrollY+innerHeight>=document.documentElement.scrollHeight-3;
 if(cil&&Math.abs(scrollY-cilY)>40)cil=null;
 /* po skoku platí cíl, i kdyby byl hned pod ním další krátký oddíl nebo stránka už nešla posunout */
 let t=null;if(cil){const y=top(cil);if(y!==null&&y>-8&&(y<=cara||konec&&y<innerHeight))t=cil}
 let i=-1;casti.forEach((x,k)=>{if(top(x.h)<=cara)i=k});
 if(konec)i=casti.length-1;
 if(t){const k=casti.findIndex(x=>x.h===t||x.pod.includes(t));if(k>=0)i=k}
 let j=-1;
 if(i>=0){const P=casti[i].pod;P.forEach((h,k)=>{const y=top(h);if(y!==null&&(konec||y<=cara))j=k});if(t)j=P.indexOf(t)}
 const zmenaCasti=i!==cast;
 if(zmenaCasti){
  cast=i;pod=null;casti.forEach((x,k)=>stav(x.li,k,i));
  podOl?.remove();podOl=null;
  if(i>=0&&casti[i].pod.length){idPod(i);podOl=el('ol','pp-pod');
   casti[i].pod.forEach(h=>{const li=el('li');li.append(odkaz(h,null,h.textContent.trim()));podOl.append(li)});casti[i].li.append(podOl);znacky()}
  const x=casti[i];
  kde.textContent=!x?`Úvod · ${N} částí`:x.c===0?`Příprava · ${N} částí`:`Část ${x.c} z ${N}`;
  kratce.textContent=x&&!(nula&&x.c===0)?`${x.c}/${N}`:'Úvod';
 }
 if(zmenaCasti||j!==pod){
  pod=j;if(podOl)[...podOl.children].forEach((li,k)=>stav(li,k,j));
  if(i>=0)vidim((j>=0&&podOl&&podOl.getClientRects().length?podOl.children[j]:casti[i].li).firstChild);else seznam.scrollTop=0;
 }
 const od=casti[0].h.getBoundingClientRect().top+scrollY-cara,po=document.documentElement.scrollHeight-innerHeight;
 vypln.style.transform=`scaleX(${konec?1:Math.max(0,Math.min(1,(scrollY-od)/Math.max(1,po-od)))})`;
}
const chci=()=>{if(!ceka){ceka=true;requestAnimationFrame(prepocti)}};

const najdi=hash=>{if(hash.length<2)return null;let id;try{id=decodeURIComponent(hash.slice(1))}catch{return null}
 const m=id.match(/^pod-(\d+)-\d+$/);if(m&&casti[m[1]])idPod(+m[1]);return document.getElementById(id)||Z?.kotva(id)||null};
const otevriDetails=e=>{for(let d=e.closest('details');d;d=d.parentElement.closest('details'))d.open=true};
const zamer=e=>{cil=e;cilY=scrollY;chci()};
document.addEventListener('click',e=>{const a=e.target.closest?.('a[href^="#"]');if(!a)return;const c=najdi(a.getAttribute('href'));if(!c)return;
 if(nav.contains(a)){otevri(false);otevriDetails(c)}
 setTimeout(()=>zamer(c))});
addEventListener('hashchange',()=>{const c=najdi(location.hash);if(!c)return;
 if('#'+c.id!==decodeURIComponent(location.hash)){otevriDetails(c);c.scrollIntoView()}zamer(c)});
addEventListener('scroll',chci,{passive:true});
addEventListener('resize',chci);
document.addEventListener('toggle',chci,true);
new ResizeObserver(chci).observe(document.body);
addEventListener('load',()=>{
 const c=najdi(location.hash),typ=performance.getEntriesByType('navigation')[0]?.type;
 if(c&&typ==='navigate'){otevriDetails(c);c.scrollIntoView();zamer(c)}else chci()});
prepocti();znacky();
})();
