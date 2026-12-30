// Vytáhne ze stránek v uceni/ otázky, osnovy ústní odpovědi a kresby po tazích do data/stranky.js.
// Po každé změně těchto částí stránky spusť: node nastroje/vytahni-data.mjs
import {open} from './prohlizec.mjs';import fs from 'fs';import path from 'path';import {fileURLToPath} from 'url';
const R=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const D=fs.readFileSync(R+'/index.html','utf8').match(/const DNY=(\[[\s\S]*?\]\]\]\]);/)[1];
const DNY=new Function('return '+D)(),VEN=[];
const CTI=`(()=>{const f=h=>h.replace(/href="#/g,'href="uceni/'+decodeURIComponent(location.pathname.split('/').pop())+'#').replace(/href="(?=[AB]\\d\\d-)/g,'href="uceni/');
const o=[...document.querySelectorAll('#cards details')].map(d=>{const c=d.cloneNode(true);c.querySelector('.rate')?.remove();const s=c.querySelector('summary'),p=c.querySelector('p.small');s.remove();p?.remove();return{q:f(s.innerHTML),a:f(c.innerHTML),kde:p?f(p.innerHTML):''}});
const h=[...document.querySelectorAll('h2')].find(h=>/Jak to říct/.test(h.textContent));let os='',e=h?.nextElementSibling;for(;e&&e.tagName!='H2';e=e.nextElementSibling){const c=e.cloneNode(true);c.querySelectorAll('.slo,.zn').forEach(x=>x.remove());if(!c.matches('.slo,.zn'))os+=c.outerHTML}
const px=()=>document.querySelectorAll('#draw text').forEach(x=>{if(!x.hasAttribute('font-size'))x.setAttribute('style',(x.getAttribute('style')||'').replace(/font-size:[^;]*;?/,'')+';font-size:'+getComputedStyle(x).fontSize)});
const k=[],q=s=>document.querySelector(s);for(const b of document.querySelectorAll('#tabs button')){b.click();const v=[];for(let i=0;i<40&&!q('#prev').disabled;i++)q('#prev').click();for(;;){v.push(q('#dsay').innerHTML);if(q('#next').disabled)break;q('#next').click()}
 px();const g=[...q('#draw').children].map(x=>x.innerHTML);k.push({nazev:b.textContent,viewBox:q('#draw').getAttribute('viewBox'),tahy:v.map((t,i)=>[g[i],f(t)])});if(g.length!=v.length)throw new Error('tahy '+g.length+' x '+v.length)}
return{lead:q('.lead').innerHTML,otazky:o,osnova:f(os),kresby:k}})()`;
const ulohy=DNY.flatMap(([den,l])=>l.map(x=>[den,...x]));
await Promise.all([0,1,2,3].map(async n=>{for(let i=n;i<ulohy.length;i+=4){const [den,id,soubor,nazev]=ulohy[i];
 const p=await open(`${R}/uceni/${soubor}.html`);const d=await p.ev(CTI);if(p.errs.length)throw new Error(id+': '+p.errs);p.close();
 if(!d.otazky.length||!d.osnova||!d.kresby.length)throw new Error(id+': něco chybí');VEN[i]={id,klic:'mlr-'+id[0]+id.slice(1).padStart(2,'0'),soubor,nazev,den,...d}}}));
fs.mkdirSync(R+'/data',{recursive:true});fs.writeFileSync(R+'/data/stranky.js','// Vytvořil nastroje/vytahni-data.mjs ze stránek v uceni/, neupravovat ručně.\nconst STRANKY='+JSON.stringify(VEN,null,0).replace(/<\/script/g,'<\\/script')+';\n');
for(const s of VEN)console.log(s.id,'otázek',s.otazky.length,'kreseb',s.kresby.length,'tahů',s.kresby.map(k=>k.tahy.length).join('+'),'osnova',s.osnova.length);
process.exit(0);
