// Vyrobí ikony webu do ikony/ a manifest.webmanifest: node nastroje/ikony.mjs (potřebuje Chromium od Playwrightu).
// Motiv: dva shluky bodů a rozhodovací hranice mezi nimi, barvy oblastí A a B.
// Když ikonu změníš, zvyš VERZE a pusť i nastroje/navigace.py, jinak prohlížeče ukážou starou z mezipaměti.
import fs from 'fs';import path from 'path';import {fileURLToPath} from 'url';import {open} from './prohlizec.mjs';
const VERZE=1,R=path.dirname(path.dirname(fileURLToPath(import.meta.url))),D=R+'/ikony';
const BODY=[[122,134],[240,112],[120,254],[392,258],[272,400],[390,378]];
const CARA='M392 -120V-20C392 150 340 190 256 256S120 362 120 532V640';
// a, b = plochy, c = hranice, p, q = body
const styl=(a,b,c,p,q)=>`.a{fill:${a}}.b{fill:${b}}.c{fill:none;stroke:${c};stroke-width:34}.p{fill:${p}}.q{fill:${q}}`;
const SVETLA=styl('#257de0','#e8651c','#fff','#fff','#fff'),TMAVA=styl('#12315a','#5a2a10','#e9edf2','#5aa6ff','#ff8a45');
const body=(k,b)=>`<g class="${k}">${b.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="46"/>`).join('')}</g>`;
// kresba přesahuje čtverec, aby hranice došla až k okraji i po zmenšení na maskable
const kresba=(s=1)=>`<rect class="a" width="512" height="512"/><g transform="translate(256 256) scale(${s}) translate(-256 -256)"><path class="b" d="${CARA}H700V-120Z"/><path class="c" d="${CARA}"/>${body('p',BODY.slice(0,3))}${body('q',BODY.slice(3))}</g>`;
const svg=(st,v)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><style>${st}</style>${v}</svg>\n`;
fs.rmSync(D,{recursive:true,force:true});fs.mkdirSync(D);
// favicon má vlastní zaoblené rohy a tmavou verzi. Ostatní jsou plné čtverce, ořízne je systém a tmavou verzi z webu neumí převzít.
fs.writeFileSync(`${D}/ikona-${VERZE}.svg`,svg(`${SVETLA}@media(prefers-color-scheme:dark){${TMAVA}}`,`<clipPath id="r"><rect width="512" height="512" rx="112"/></clipPath><g clip-path="url(#r)">${kresba()}</g>`));
const b=await open(`${D}/ikona-${VERZE}.svg`,{w:600,h:600});
await b.send('Page.navigate',{url:'about:blank'});await new Promise(r=>setTimeout(r,200));
for(const [jm,px,s] of [['apple',180,1],['192',192,1],['512',512,1],['maskable-512',512,.88]]){ // .88: body se vejdou do kruhu o poloměru 40 %
 await b.size(px,px);
 await b.ev(`document.body.style.margin=0,document.body.innerHTML=${JSON.stringify(svg(SVETLA,kresba(s)).replace('<svg ',`<svg style="display:block;width:${px}px;height:${px}px" `))},1`);
 await b.shot(`${D}/ikona-${VERZE}-${jm}.png`,{x:0,y:0,width:px,height:px});}
b.close();
// Jméno manifestu, start_url, scope a display neměnit, web už je přidaný na plochu tabletu. Cesty jsou vůči manifestu.
const ik=(jm,sizes,purpose)=>({src:`ikony/ikona-${VERZE}-${jm}.png`,sizes,type:'image/png',purpose});
fs.writeFileSync(R+'/manifest.webmanifest',JSON.stringify({name:'MLR · příprava na zkoušku',short_name:'MLR zkouška',lang:'cs',start_url:'./',scope:'./',display:'standalone',background_color:'#f4f6f8',theme_color:'#257de0',
 icons:[ik('192','192x192','any'),ik('512','512x512','any'),ik('maskable-512','512x512','maskable')]},null,1)+'\n');
console.log(fs.readdirSync(D).join('\n'));process.exit();
