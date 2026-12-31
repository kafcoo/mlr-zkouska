# Pokyny pro úpravy (lidé i libovolný AI model)

Statický web bez buildu. `index.html` je rozcestník, `uceni/<ID>-<nazev>.html` je jedna zkoušková otázka. Pushnutí do `main` změnu zveřejní přes GitHub Pages.

**Účel:** student, který si z látky nic nepamatuje, se ze stránky naučí otázku tak, aby ji uměl 5 minut ústně vykládat s kresbou na papír. Zkouška je ústní, bez přípravy a pomůcek. Vzorce se neučí zpaměti, ale každý vzorec z přednášek musí umět vysvětlit.

## Zdroje

- Pravda jsou oficiální přednášky 2026/27 (varianta **Slides**, ne archiv) a znění otázek. Odkazy jsou v `README.md`, snímky ke každé otázce v `OTAZKY.md`.
- `python3 nastroje/stahni-prednasky.py` stáhne přednášky do `podklady/` a vytáhne z nich text po snímcích včetně poznámek přednášejícího. Složka `podklady/` je v `.gitignore` a **nesmí se nahrát**, materiály patří autorům.

## Stavba stránky (vzor: `uceni/B01-bias-variance.html`)

1. Jeden příběh z běžného života přes celou stránku a tabulka „v příběhu × v ML“. Bez vzorců.
2. Pojmy po jednom: obrázek → co na něm vidím → tučná definice. Pomůcka k zapamatování, 2–3 otázky „Zkus si“.
3. Interaktivní ukázka, která počítá doopravdy, s návodem, co zmáčknout a čeho si všimnout.
4. Vzorec po kouscích: jak značku přečíst, co znamená v příběhu, příklad na malých číslech. Odvození jako „Navíc“, pokud se na ně u zkoušky výslovně neptají.
5. Jak to poznám v praxi, kresby na papír po tazích, osnova ústní odpovědi s ukázkou, jak to říct.
6. Až nakonec otázky zkoušejících, každá s odkazem na část s vysvětlením. Potom „Kde se dá uklouznout“ a zdroje.

## Pravidla

- Česky, krátké věty, tykání. Anglický termín vysvětlit. Žádný pojem nepoužít dřív, než je vysvětlený.
- Značení a definice podle přednášek, stejné na všech stránkách. Rozpor nebo zjednodušení v přednášce na stránce pojmenovat.
- Vlastní příklady a simulace na konci stránky přiznat. Co není ověřené, netvrdit.
- Jeden soubor na stránku (výjimky jsou jen sdílené `uceni/postup.js`, panel s postupem, `uceni/znacky.js`, značky u nadpisů, a `plan.js`, stav z plánu učení), bez externích zdrojů, světlý i tmavý motiv, vzorce v MathML nebo HTML, barvy a CSS podle vzoru.
- Hodnocení se ukládá do `localStorage` pod klíčem `mlr-<písmeno><dvě číslice>` jako `{index otázky: 0|1|2}` (Umím, Váhám, Nevím). Rozcestník ho čte, formát neměnit.

## Pomocné stránky a nástroje

- Stránky v kořeni (`zkouska.html` a další) mají společný vzhled v `pomucky.css` a čtou `data/stranky.js`: otázky, osnovy a kresby vytažené z `uceni/`. Po změně těchto částí stránky spusť `node nastroje/vytahni-data.mjs` (potřebuje Chromium od Playwrightu), soubor ručně neupravuj.
- Odkazy na snímky („Na snímcích: L7/6“) vkládá `nastroje/prokliky.py` podle `nastroje/prokliky.json`. Ručně je do stránek nepiš, skript by je smazal.
- `DNY` v `index.html` je pořadí učení po dnech. Určuje mapu, předchozí a další stránku i pořadí v `data/stranky.js`. Po změně spusť `nastroje/navigace.py` a `nastroje/vytahni-data.mjs`. V `PREDEM` má být u každé otázky jen to, co je v pořadí dřív.
- `plan.js` převezme z odkazu soukromého plánu učení stav témat (`#plan-A1h-A3hs`, tvar popisuje hlavička souboru), uloží ho do `mlr-x-plan` a adresu uklidí. Ukazuje ho rozcestník, odděleně od hodnocení otázek. Na plán ani jeho databázi web neodkazuje a nesmí. `prenos.html` tenhle klíč nepřenáší.
- Horní a dolní navigaci stránek vkládá `python3 nastroje/navigace.py` podle `DNY` a `PREDEM` v `index.html`.
- Panel vlevo („Část 3 z 9“) dělá `uceni/postup.js` i se svým stylem. Staví se sám z nadpisů v `<main>`: `h2` ve tvaru „číslo · název“ je část, `h3` pod ní podkapitola. Nic neukládá. Stránky ho připojují jedním řádkem, který vkládá `nastroje/navigace.py`.
- Značky **?** (není mi to jasné) a **!** (chci se k tomu vrátit) u každého `h2` a `h3` v `<main>` dělá `uceni/znacky.js`. Stránky ho připojují řádkem před `postup.js`, který taky vkládá `nastroje/navigace.py`. Stejný soubor používá panel (stejné značky, kopírování promptu), `slabiny.html` (přehled) a `prenos.html`.
  - Data jsou v `localStorage` pod `mlr-x-znacky`, tvar popisuje hlavička souboru. Formát neměnit, jen rozšiřovat. Nadpis se hledá podle textu, pak podle vlastního `id`. Když nadpis přejmenuješ, nech mu `id`, jinak značka spadne jen na svou část.
  - Odkaz na `h3` bez `id` má tvar `#n-<část>--<podkapitola>` (texty bez háčků) a rozumí mu `postup.js`. Texty `h3` proto na jedné stránce neopakuj.
  - Tlačítka jsou v prvku `.zn` hned za nadpisem, ne v nadpisu, aby se nedostala do názvů. `vytahni-data.mjs` prvky `.zn` vynechává.
- Ikonu webu a `manifest.webmanifest` vyrábí `node nastroje/ikony.mjs`, odkazy do hlaviček všech stránek vkládá `nastroje/navigace.py`. Po změně ikony zvyš v `ikony.mjs` `VERZE`. Jméno manifestu, `start_url`, `scope` a `display` neměnit, web už je přidaný na plochu tabletu.
- `data/tahaky.js`, `data/vzorce.js`, `data/kresleni.js`, `data/slovnicek.js` a `data/opakovani.js` jsou psané ručně podle učebních stránek a přednášek. Když změníš tvrzení, vzorec, název kresby nebo `id` nadpisu na stránce, uprav je taky.
- `mlr-skripta.pdf` je hotový výstup z LaTeXu a zdroje v repu nejsou. Když změníš tvrzení nebo vzorec na stránce, napiš do zprávy commitu, že PDF je potřeba srovnat.
- Vlastní data pomocných stránek jsou v `localStorage` pod `mlr-x-…`.

## Kontrola před nahráním

1. Každý číselný příklad přepočítat skriptem, simulaci ověřit jinou cestou.
2. Projít podotázky z oficiálního seznamu a ukázat, kde na stránce jsou zodpovězené.
3. V prohlížeči proklikat ukázky a kresby po tazích na šířkách 820, 1180 a 1440 px (tablet a notebook). Konzole bez chyb. Ovládání nesmí záviset jen na najetí myší.
4. Hlídat popisky přes křivky, tiše oříznuté hodnoty a chybějící popisky os.
5. Stránku, kterou proti přednáškám nezávisle zkontroloval někdo jiný než autor, přidat do `ZKONTROLOVANO` v `index.html`.

Do repozitáře nepatří osobní údaje, zadání testů ani materiály vyučujících.
