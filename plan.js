/* Stav témat ze soukromého plánu učení. Plán ho přidá do odkazu za „#“ (na server se neposílá):
   #plan-A1h-A3hs-B2r-B4s … h = hotovo, r = rozdělané, s = slabé, samotné #plan = nic není odškrtnuté.
   Uloží se do localStorage „mlr-x-plan“ jako {t: čas, s: {A1:'h', A3:'hs'}} a z adresy zmizí. Cokoli jiného se zahodí a uložený stav zůstane.
   Rozcestník ho ukazuje přes window.PLAN, hodnocení otázek se ho netýká. */
(()=>{
const KLIC='mlr-x-plan',ID=/^(A([1-9]|1[0-2])|B([1-9]|1[0-3]))$/,STAV=/^([hr]s?|s)$/;
function cti(){try{const v=JSON.parse(localStorage.getItem(KLIC));
 if(!v||typeof v.t!='number'||!v.s||typeof v.s!='object')return null;
 return{t:v.t,s:Object.fromEntries(Object.entries(v.s).filter(([k,x])=>ID.test(k)&&STAV.test(x)))}}catch(e){return null}}
function rozbor(h){const s={};for(const x of h.split('-').slice(1)){const m=x.match(/^([AB]\d+)([a-z]+)$/);
 if(!m||!ID.test(m[1])||!STAV.test(m[2])||m[1] in s)return null;s[m[1]]=m[2]}return s}
function prevezmi(){const h=location.hash;if(!/^#plan(-|$)/.test(h))return;
 const s=rozbor(h);if(s)try{localStorage.setItem(KLIC,JSON.stringify({t:Date.now(),s}))}catch(e){}
 history.replaceState(history.state,'',location.pathname+location.search)}
prevezmi();addEventListener('hashchange',prevezmi);
window.PLAN={cti};
})();
