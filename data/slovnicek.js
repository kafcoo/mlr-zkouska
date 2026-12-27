// Slovníček pojmů pro slovnicek.html. Řádek: [pojem česky, anglicky, zkratka, jedna věta, 'stránka#kotva', další štítky]
// Stránka: A1–A12, B1–B13 = otázka v uceni/, L1 = pravdepodobnost.html. Kotvu po změně ověř.
const SLOVNICEK=[
// ---------- A1 ----------
['umělá inteligence','artificial intelligence','AI','Cokoli, co plní úkoly, na které je u člověka potřeba inteligence, včetně ručně psaných pravidel.','A1#s1'],
['strojové učení','machine learning','ML','Způsob, jak dělat umělou inteligenci tak, že si počítač pravidla odvodí sám z dat.','A1#s1'],
['hluboké učení','deep learning','DL','Strojové učení s neuronovými sítěmi o mnoha vrstvách, které si ze surových dat samy najdou, čeho si všímat.','A1#s1'],
['úzká a obecná umělá inteligence','narrow AI, artificial general intelligence','AGI','Úzká umí jeden úkol (například filtrovat spam) a je to všechno v tomhle předmětu; obecná, která by zvládla libovolný duševní úkol jako člověk, zatím neexistuje.','A1#s1'],
['učení s učitelem a bez učitele','supervised, unsupervised learning','','S učitelem se model učí z příkladů se správnou odpovědí, bez učitele hledá strukturu v datech bez odpovědí.','A1#s2'],
['posilované učení','reinforcement learning','RL','Program zkouší akce a učí se z odměn, které za ně dostává.','A1#s2'],
['učení se samodohledem','self-supervised learning','','Správnou odpověď si úloha vyrobí z dat sama, například schová slovo a chce ho uhodnout.','A1#s2',['B12']],
['shlukování','clustering','','Rozdělení vzorků do skupin podobných si, bez předem daných názvů skupin.','A1#s2'],
['klasifikace a regrese','classification, regression','','Klasifikace vybírá jednu z předem daných tříd, regrese předpovídá číslo.','A1#s2'],
['vzdálenost eukleidovská, manhattanská, Čebyševova','Euclidean, Manhattan, Chebyshev distance','L2, L1, L∞','Tři způsoby měření: vzdušnou čarou, po pravoúhlých ulicích (součet rozdílů) a podle největšího z rozdílů.','A1#s3'],
['kosinová vzdálenost','cosine distance','','Měří jen úhel mezi dvěma šipkami, ne jejich délku, proto se hodí například na texty.','A1#s3'],
['skalární součin','dot product','','Čísla na stejných místech dvou seznamů vynásobím a sečtu; velký kladný výsledek znamená, že šipky míří podobně.','A1#s4',['B11']],
['gradient','gradient','','Seznam sklonů, jeden pro každou proměnnou, který ukazuje směr, kde funkce nejrychleji roste.','A1#s4',['A2','B5']],
['vlastní vektor a vlastní číslo','eigenvector, eigenvalue','','Šipka, kterou tabulka čísel neotočí, jen natáhne, a číslo, které říká kolikrát.','A7#cast-3-2',['A1']],
['k nejbližších sousedů','k-nearest neighbors','k-NN','Nový vzorek dostane odpověď podle většiny (nebo průměru) z k nejpodobnějších známých vzorků.','A1#s5'],
['k-means (k průměrů)','k-means clustering','','Rozdělí data do k skupin: každý bod dá k nejbližšímu středu, středy přepočítá jako průměry a opakuje.','A1#s6'],
['UPGMA','unweighted pair group method with arithmetic mean','UPGMA','Postupně spojuje vždy dvě nejbližší skupiny (vzdálenost je průměr přes všechny dvojice), až vznikne strom.','A1#upgma'],
['příznak','feature','','Jedna vlastnost vzorku, kterou model dostane na vstupu, tedy jeden sloupec tabulky.','A1#s1',['A5']],

// ---------- A2 ----------
['optimalizace','optimization','','Hledání takových hodnot, pro které je výsledek co nejlepší, tedy nejmenší cena nebo největší zisk.','A2#s2'],
['minimum a bod minima','minimum, minimizer','min, arg min','Minimum je číslo (nejmenší hodnota funkce), bod minima je místo, kde ji funkce má.','A2#s2'],
['gradientní sestup','gradient descent','GD','Opakovaně udělám malý krok proti směru největšího růstu chyby, dokud chyba klesá.','A2#s3',['B5']],
['délka kroku učení','learning rate','η','Číslo, které určuje, jak velký krok se při učení udělá: malé je pomalé, velké může minimum přeskakovat.','A2#s4',['B4','B5']],
['sedlový bod','saddle point','','Místo s nulovým sklonem, které je v jednom směru dnem a v jiném vrcholem.','A2#s4',['B5']],
['aktivní omezení','active constraint','','Omezení, které v nejlepším bodě platí přesně na hraně, takže právě ono brání jít dál.','A2#s5'],
['konvexní úloha, lokální a globální minimum','convex problem, local and global minimum','','Lokální minimum je nejnižší v okolí, globální ze všech; u konvexní úlohy (jedna mísa bez děr) je každé lokální i globální.','A2#s6'],

// ---------- A3 ----------
['matice záměn','confusion matrix','','Tabulka, která počítá, kolik vzorků z každé skutečné třídy model zařadil do které třídy.','A3#s2'],
['správně, falešný poplach, přehlédnutí','true positive, false positive, false negative, true negative','TP, FP, FN, TN','Čtyři políčka matice záměn: správně nahlášené, planě nahlášené, přehlédnuté a správně nenahlášené případy.','A3#s2'],
['accuracy (podíl správných)','accuracy','','Jaký podíl všech vzorků model zařadil správně.','A3#s2'],
['precision (přesnost poplachů)','precision, positive predictive value','PPV','Z toho, co model označil jako pozitivní, jaký podíl je opravdu pozitivní.','A3#s2'],
['recall (citlivost)','recall, sensitivity, true positive rate','TPR','Z toho, co je opravdu pozitivní, jaký podíl model zachytil.','A3#s2'],
['specificita a podíl planých poplachů','specificity, false positive rate','TNR, FPR','Ze skutečně negativních vzorků: specificita je podíl správně ponechaných a zbytek do 1 jsou plané poplachy.','A3#s2'],
['F1 skóre','F1 score','F1','Jedno číslo z přesnosti poplachů (precision) a citlivosti (recall), které je vysoké jen tehdy, když jsou vysoké obě (harmonický průměr).','A3#s2'],
['prevalence','prevalence','','Jaký podíl všech případů je opravdu pozitivních.','A3#s7'],
['rozhodovací práh','decision threshold','','Hranice, od jak vysokého skóre model vzorek označí jako pozitivní.','A3#s3'],
['ROC křivka','receiver operating characteristic','ROC','Graf, který pro všechny prahy ukazuje podíl zachycených pozitivních proti podílu planých poplachů.','A3#s4'],
['plocha pod ROC křivkou','area under the curve','AUC','Pravděpodobnost, že náhodný pozitivní vzorek dostane vyšší skóre než náhodný negativní.','A3#s4'],
['kalibrace','calibration','','Model je kalibrovaný, když se z případů s odhadem 80 % opravdu stane asi 80 %.','A3#s4'],
['střední kvadratická a absolutní chyba','mean squared error, mean absolute error, root mean squared error','MSE, MAE, RMSE','Průměr druhých mocnin chyb (velké váží mnohem víc) a průměr velikostí chyb (odolnější vůči divokým hodnotám); RMSE je odmocnina z prvního.','A3#s5',['A8','B4']],
['koeficient determinace','coefficient of determination','R²','Říká, o kolik je model lepší než hádat pořád průměr: 1 je dokonalé, 0 stejné jako průměr, záporné horší.','A3#s5'],
['multiclass a multilabel','multiclass, multilabel classification','','Multiclass: z více tříd platí u vzorku právě jedna; multilabel: může platit žádná, jedna i několik.','A3#s6'],
['průměrování macro, weighted, micro','macro, weighted, micro averaging','','Tři způsoby, jak z výsledků po třídách udělat jedno číslo: prostý průměr, průměr vážený velikostí třídy, nebo součet všech případů dohromady.','A3#s6'],
['nevyvážené třídy','class imbalance, oversampling, undersampling, class weights','','Některé třídy je mnohem méně než jiné; pomáhá vzácné vzorky přidat, časté ubrat, nebo chybu na vzácné třídě počítat víckrát.','A3#s7'],
['ztrátová funkce a metrika','loss function and metric','loss','Ztrátou se model učí (musí jít derivovat), metrikou se hodnotí, jestli je k něčemu.','A3#s8'],

// ---------- A4 ----------
['trénovací, validační a testovací sada','training, validation and test set','','Na první se model učí, na druhé vybírám nastavení, třetí použiji jednou na konci k poctivému odhadu.','A4#s2',['A5']],
['k-násobná křížová validace','k-fold cross-validation, hold-out, leave-one-out','CV, LOO','Data rozdělím na k dílů a k-krát učím na všech kromě jednoho, na kterém zkouším; výsledky zprůměruji.','A4#s3'],
['stratifikace','stratification','','Data se dělí tak, aby v každé části zůstal stejný poměr tříd.','A4#s3'],
['standardizace (z-score) a škálování min–max','standardization, min-max normalization','','Standardizace dá sloupci průměr 0 a směrodatnou odchylku 1, min–max ho přepočítá do rozmezí od 0 do 1.','A4#s4',['A5']],
['doplnění chybějících hodnot','imputation','','Prázdné políčko v datech nahradím odhadem, například průměrem nebo mediánem sloupce.','A4#s5'],
['odlehlá hodnota','outlier, winsorization, interquartile range (IQR)','','Hodnota daleko od ostatních; může to být chyba i nejzajímavější případ, a když ji jen oříznu na zvolenou mez, je to winsorizace.','A4#s6'],
['kód jedna z mnoha (one-hot)','one-hot encoding','','Kategorie se zapíše jako samé nuly s jedinou jedničkou na jejím místě.','A4#s7',['B4','B12']],

// ---------- A5 ----------
['parametr','parameter','','Číslo, které se model naučí sám z dat, například váha u vstupu.','A5#cast-2-1'],
['hyperparametr','hyperparameter','','Nastavení, které volím zvenku před učením a učení ho samo nemění, například k u sousedů.','A5#cast-2-1',['A1']],
['hledání v mřížce a náhodné hledání','grid search, random search','','Dva způsoby hledání nastavení: vyzkoušet všechny kombinace z mřížky, nebo daný počet náhodných.','A5#cast-2-3'],
['únik dat','data leakage','','Do učení se dostane informace, kterou model neměl mít, takže výsledek vypadá lépe, než je pravda.','A5#cast-2-4'],
['prokletí dimenzionality (Hughesův jev)','curse of dimensionality, Hughes phenomenon','','S dalšími vlastnostmi data v prostoru řídnou, takže při stejném počtu vzorků se výsledek může nejdřív zlepšovat a pak zhoršovat (Hughesův jev; není to zákon).','A5#cast-2-5'],

// ---------- A6 ----------
['výběr příznaků','feature selection','','Nechám jen část původních sloupců, které mají pro předpověď smysl.','A6#cast-2-1'],
['filtrovací, obalové a vestavěné metody','filter, wrapper, embedded methods','','Tři způsoby výběru sloupců: známka bez modelu, zkoušení sad pomocí modelu, nebo výběr přímo během učení.','A6#cast-2-2'],
['korelace Pearsonova a Spearmanova','Pearson, Spearman correlation','r, ρ','Obě jdou od −1 do 1: Pearsonova měří, jak těsně body leží na přímce, Spearmanova pracuje s pořadím, takže zachytí každý stále rostoucí nebo klesající vztah.','A6#cast-4-1'],
['vzájemná informace','mutual information','MI','O kolik se zmenší nejistota o cíli, když znám hodnotu vstupu; zachytí i vztahy, které nejsou přímkou.','A6#cast-4-3'],
['minimální nadbytečnost, maximální důležitost','minimum redundancy maximum relevance','mRMR','Vybírá sloupce, které o cíli řeknou hodně a přitom se s už vybranými málo překrývají.','A6#cast-4-4'],

// ---------- A7 ----------
['redukce příznaků','feature reduction, extraction, nonnegative matrix factorization (NMF)','','Z původních sloupců vyrobím menší počet nových, které nesou co nejvíc informace.','A7#cast-2-1'],
['analýza hlavních komponent','principal component analysis, principal component, scree plot','PCA, PC','Otočí souřadnice do kolmých směrů (hlavních komponent) seřazených podle toho, jak moc se v nich data liší, a nechá jen prvních několik.','A7#cast-2-4'],
['lineární diskriminační analýza','linear discriminant analysis','LDA','Promítne data tak, aby průměry tříd byly daleko od sebe a každá třída byla sevřená.','A7#cast-2-8',['A10']],
['t-SNE','t-distributed stochastic neighbor embedding','t-SNE','Kreslí mapu dat, na které zůstanou blízcí sousedé blízko; vzdálenosti mezi shluky na ní nic neznamenají.','A7#cast-2-9'],
['UMAP','uniform manifold approximation and projection','UMAP','Nejdřív spojí blízké body do sítě a tu pak rozloží do roviny, aby sousedé zůstali u sebe.','A7#cast-2-10'],
['kovarianční matice','covariance matrix','','Tabulka, která pro každou dvojici sloupců říká, jak moc se mění společně, a na úhlopříčce má jejich rozptyly.','A7#cast-4-3',['A1']],

// ---------- A8 ----------
['lineární regrese','linear regression','','Předpovídá číslo jako součet vstupů vynásobených vahami plus posun.','A8#cast-1'],
['váha modelu','weight','w','Číslo, kterým model násobí vstup; učením se mění.','A8#cast-1',['B4']],
['metoda nejmenších čtverců','ordinary least squares','OLS','Hledá váhy, pro které je součet druhých mocnin chyb nejmenší.','A8#cast-2'],
['hřebenová regrese (ridge)','ridge regression','','Nejmenší čtverce s pokutou za druhé mocniny vah, která váhy zmenší, ale nevynuluje.','A8#cast-2'],
['LASSO','least absolute shrinkage and selection operator, elastic net','LASSO','Nejmenší čtverce s pokutou za velikosti vah, která některé váhy srazí přesně na nulu; elastic net ji spojuje s pokutou za čtverce vah.','A8#cast-2',['A6']],

// ---------- A9 ----------
['polynomiální regrese (rozšíření příznaků)','polynomial regression, feature expansion','','Ke vstupu se dopočítají jeho mocniny a na nich se učí obyčejný lineární model, takže výsledkem je křivka.','A9#cast-2'],
['primární a duální tvar','primal and dual form','','Buď se učí jedna váha na každý vstup, nebo jedno číslo na každý vzorek.','A9#krok-2',['A11']],
['jádro (kernel) a jádrový trik','kernel, kernel trick','','Jádro spočítá podobnost dvou vzorků, jako by byly v bohatším prostoru; trik je, že se tam vzorky opravdu převádět nemusí.','A9#cast-2',['A11','A7']],
['Gaussovo jádro','radial basis function kernel','RBF','Podobnost dvou vzorků, která je 1 pro stejné a se vzdáleností klesá k nule podle zvonové křivky.','A9#krok-6',['A11']],
['jádrová hřebenová regrese','kernel ridge regression','KRR','Hřebenová regrese, která se místo váhy na každý vstup učí číslo na každý vzorek a podobnost vzorků měří jádrem.','A9#krok-7'],

// ---------- A10 ----------
['rozhodovací hranice a lineární separabilita','decision boundary, linear separability','','Hranice jsou místa, kde model mezi třídami neví; data jsou lineárně separabilní, když je jedna přímka (rovina) oddělí bez chyby.','A10#cast-2',['A11']],
['logistická regrese','logistic regression','','Vážený součet vstupů stlačený funkcí ve tvaru S na pravděpodobnost třídy; navzdory jménu jde o zařazování do tříd.','A10#cast-2'],
['sigmoida','sigmoid, logistic function','σ','Křivka tvaru S, která z libovolného čísla udělá číslo mezi 0 a 1.','A10#krok-3',['L1','B4']],
['logaritmická ztráta','log loss, binary cross-entropy','','Minus logaritmus pravděpodobnosti, kterou model dal skutečné třídě, takže sebejistý omyl stojí hodně.','A10#krok-4',['B4']],
['maximální věrohodnost','maximum likelihood','','Vybírám parametry, při kterých je to, co se v datech opravdu stalo, nejpravděpodobnější.','A10#krok-4'],
['perceptron','perceptron','','Nejjednodušší model dělící dvě třídy přímkou, který upraví váhy jen tehdy, když se u vzorku splete.','A10#krok-7',['B4']],

// ---------- A11 ----------
['metoda podpůrných vektorů','support vector machine','SVM','Hledá hranici mezi třídami, kolem které je co nejširší prázdný pruh.','A11#cast-2'],
['odstup (margin) a podpůrné vektory','margin, support vectors','SV','Odstup je vzdálenost hranice od nejbližšího bodu; body na kraji prázdného pruhu, uvnitř něj a na špatné straně jako jediné určují, kde hranice vede.','A11#cast-2'],
['parametr C (a ν)','regularization parameter C, nu-SVM','C, ν','Cena za porušení pruhu (velké C hlídá každý bod, malé dá přednost širokému pruhu); varianta ν-SVM místo ní nastavuje ν, které omezuje podíl porušitelů.','A11#cast-2'],
['pantová ztráta','hinge loss','','Chyba je nula pro body správně a dost daleko od hranice a jinak roste přímo se vzdáleností.','A11#krok-4'],

// ---------- A12 ----------
['kontextové okno','context window','','Kolik textu dokáže jazykový model najednou přečíst, včetně souborů a dřívější konverzace.','A12#cast-2-1',['B11','B12']],
['agent a subagent','AI agent, subagent','','Agent je program, který modelu dovolí opakovaně spouštět příkazy a reagovat na výsledky; subagent je další instance pro vedlejší úkol.','A12#cast-2-2'],
['volání nástrojů','tool use, function calling','','Model napíše příkaz v pevném tvaru, okolní program ho provede a výsledek mu vrátí.','A12#cast-2-3',['B12']],
['podstrčený příkaz','prompt injection','','Text schovaný v tom, co model čte, který se tváří jako pokyn a má ho přimět udělat něco jiného.','A12#cast-2-8'],

// ---------- B1 ----------
['bias modelu (vychýlení)','bias','','O kolik je průměr modelů naučených z různých dat vedle pravdy; vzniká, když je model moc jednoduchý.','B1#cast-2'],
['variance modelu (rozptyl)','variance','','Jak moc se liší modely naučené z různých dat; je velká, když je model moc složitý.','B1#cast-2'],
['šum','noise','','Náhodná chyba přímo v datech, kterou žádný model neodstraní.','B1#cast-2'],
['podučení a přeučení','underfitting, overfitting','','Podučený model je moc jednoduchý a plete se už na datech k učení; přeučený se naučil i náhodné chyby a selhává na nových.','B1#cast-5',['A11','B6']],
['kompromis bias–variance','bias–variance tradeoff','','Složitější model snižuje vychýlení, ale zvyšuje rozptyl, takže nejmenší chyba je někde uprostřed.','B1#cast-3'],
['křivky učení','learning curves','','Chyba na datech k učení a na nových datech vynesená proti množství dat nebo délce učení.','B1#cast-5'],

// ---------- B2 ----------
['bootstrap (výběr s vracením)','bootstrap sampling','','Z n vzorků n-krát losuji a vylosovaný pokaždé vrátím, takže některé se opakují a jiné chybí.','B2#s3'],
['bagging','bootstrap aggregating','','Mnoho modelů se naučí nezávisle na různých výběrech dat a jejich odpovědi se zprůměrují, čímž klesne rozptyl.','B2#s4'],
['boosting','boosting','','Slabé modely se skládají za sebe a každý další se soustředí na to, co ty předchozí pokazily.','B2#s7'],
['AdaBoost','adaptive boosting','','Po každém kole zvedne důležitost špatně zařazených vzorků a lepším slabým modelům dá při hlasování větší slovo.','B2#ada'],

// ---------- B3 ----------
['rozhodovací strom','decision tree','','Řada otázek typu ano, nebo ne nad vstupy, na jejímž konci je odpověď.','B3#s2'],
['nečistota uzlu a Giniho index','impurity, Gini index','','Číslo, které říká, jak moc jsou ve skupině namíchané třídy; Giniho index je pravděpodobnost, že dva náhodně vytažené vzorky (s vracením) jsou z různých tříd.','B3#s3'],
['informační zisk','information gain','','O kolik po rozdělení otázkou klesne nejistota o třídě.','B3#algs'],
['prořezávání','pruning','','Větve, které na datech stranou nepomáhají, se ze stromu odstraní a nahradí listem.','B3#prune'],
['CART, ID3, C4.5','classification and regression trees, iterative dichotomiser 3','CART, ID3','Algoritmy stavby stromu: CART dělí vždy na dvě větve, ID3 a jeho nástupce C4.5 vybírají otázku podle úbytku nejistoty.','B3#algs'],
['náhodný les','random forest','RF','Mnoho hlubokých stromů na různých výběrech dat, z nichž každý v každé otázce smí vybírat jen z náhodné části vstupů.','B3#rf',['B2']],
['vzorky mimo výběr','out-of-bag','OOB','Vzorky, které se do výběru pro daný strom nedostaly, takže na nich jde strom poctivě vyzkoušet.','B3#oob'],

// ---------- B4 ----------
['neuron','neuron','','Sečte vstupy vynásobené vahami, přičte posun a výsledek pošle přes funkci, která není přímka.','B4#cast-2'],
['bias neuronu (posun)','bias (intercept)','b','Číslo, které neuron přičte k váženému součtu a tím posune místo, kde začne reagovat.','B4#krok-1'],
['aktivační funkce','activation function, tanh','','Funkce za součtem v neuronu, která není přímka, například ReLU, sigmoida nebo tanh; bez ní by se i hluboká síť chovala jako jediná vrstva.','B4#cast-2'],
['ReLU','rectified linear unit','ReLU','Záporné číslo změní na nulu a kladné nechá, jak je.','B4#krok-2',['B7']],
['softmax a logity','softmax, logits','','Softmax udělá z libovolných čísel na konci sítě (logitů) pravděpodobnosti, které dají dohromady 1.','B4#krok-5',['L1','B11']],
['plně propojená vrstva','fully connected layer, multilayer perceptron','FC, MLP','Vrstva, kde každý neuron dostává všechny výstupy předchozí vrstvy; několik takových za sebou je vícevrstvá síť.','B4#cast-2',['B7','B11']],
['zpětné šíření chyby','backpropagation','','Od chyby na konci se sítí zpátky spočítá, jak moc a kterým směrem ji každá váha ovlivňuje (gradient); váhy pak mění až gradientní sestup.','B4#cast-2',['B5']],
['mizející gradient','vanishing gradient','','Sklon chyby cestou zpátky sítí slábne skoro na nulu, takže první vrstvy se přestanou učit.','B4#cast-2',['B8']],

// ---------- B5 ----------
['numerický gradient a automatické derivování','numerical gradient, automatic differentiation','autograd','Sklon jde odhadnout malým posunutím každé váhy, nebo ho program spočítá přesně po jednotlivých krocích výpočtu zpátky.','B5#krok-2'],
['stochastický gradientní sestup, dávka, epocha','stochastic gradient descent, mini-batch, epoch','SGD','Krok se počítá z jednoho vzorku nebo z malé skupinky (dávky); epocha je jedno projití všech dat.','B5#cast-2'],
['setrvačnost (momentum, Nesterov)','momentum, Nesterov accelerated gradient','NAG','Krok jde podle nasčítaných minulých sklonů; Nesterovova varianta měří sklon až tam, kam by ji setrvačnost donesla.','B5#krok-3'],
['AdaGrad, RMSprop, Adam','adaptive gradient, root mean square propagation, adaptive moment estimation','','Dávají každé váze vlastní délku kroku podle minulých sklonů; Adam k tomu přidává setrvačnost.','B5#krok-5'],

// ---------- B6 ----------
['regularizace','regularization','','Jakýkoli zásah, který modelu ztíží učení nazpaměť, aby byl lepší na nových datech.','B6#cast-1',['A8']],
['pokuta L1 a L2 (zmenšování vah)','L1, L2 regularization, weight decay','','K chybě se přičte součet velikostí (L1, část vah vynuluje) nebo druhých mocnin vah (L2, váhy jen zmenší).','B6#krok-1'],
['vypínání neuronů (dropout)','dropout','','Při učení se náhodně vypínají některé neurony, aby se síť nespoléhala na jediný.','B6#krok-2'],
['dávková normalizace','batch normalization','BN','Výstupy neuronu se v každé dávce srovnají na průměr 0 a rozptyl 1 a pak naučeně roztáhnou a posunou.','B6#krok-3'],
['včasné zastavení','early stopping','','Učení skončí, když se chyba na datech stranou přestane zlepšovat, a vrátí se nejlepší váhy.','B6#krok-4'],
['umělé rozšiřování dat','data augmentation','','Z existujících příkladů se vyrobí další drobnými úpravami, které nezmění správnou odpověď.','B6#cast-2',['B10']],

// ---------- B7 ----------
['konvoluční neuronová síť','convolutional neural network','CNN','Síť, která po obrázku posouvá malá okénka s váhami a hledá stejné vzory na všech místech.','B7#s21'],
['konvoluce a konvoluční filtr (kernel)','convolution, filter, kernel','','Filtr je malá tabulka naučených vah; konvoluce ji posouvá po obrázku a na každém místě vynásobí a sečte, co je pod ní.','B7#s22',['B9']],
['aktivační mapa','activation map, feature map','','Tabulka výstupů jednoho filtru přes celý obrázek, tedy kde filtr něco našel.','B7#s23'],
['krok a okraj (stride, padding)','stride, padding','','Krok říká, o kolik políček se filtr posune, a okraj jsou nuly přidané kolem obrázku, aby se výstup nezmenšoval.','B7#s25'],
['zmenšování výběrem (pooling)','pooling','','Z malého okénka nechá jedno číslo (největší nebo průměr) a tím obrázek zmenší bez učených vah.','B7#s27'],
['receptivní pole','receptive field','','Kolik pixelů původního obrázku ovlivňuje jeden neuron.','B7#s210',['B9']],

// ---------- B8 ----------
['zkratkové spojení a reziduální blok','skip connection, residual block','','Cesta, která data pošle kolem několika vrstev; v reziduálním bloku se s jejich výstupem sečte, takže se učí jen oprava.','B8#s22'],
['spojení vedle sebe (konkatenace)','concatenation','','Dvě sady map se položí za sebe do hloubky, takže se nic nesmíchá a hloubka naroste.','B8#s23'],
['konvoluce 1 × 1','1×1 convolution, pointwise convolution','','Okénko jednoho pixelu, které míchá jen kanály (vrstvy mapy ležící nad sebou) a mění jejich počet.','B8#s26'],
['úzké hrdlo','bottleneck','','Místo v síti, kde se počet čísel zmenší, aby se ušetřilo nebo aby se data zhustila.','B8#s27'],
['autoencoder, kodér a dekodér','autoencoder, encoder, decoder','','Autoencoder má zopakovat vstup přes úzké hrdlo: kodér ho stlačí do krátkého popisu a dekodér z něj vyrobí zpátky.','B8#s28',['B10','B11','B13']],
['U-Net','U-Net','','Síť, která obrázek zmenší a zase zvětší a mezi stejně velkými patry si zkratkami předává detaily.','B8#s210',['B10']],
['mechanismus pozornosti','attention','','Naučené váhy spočítané ze vstupu, které říkají, na co se v něm soustředit.','B11#cast-2',['B8']],

// ---------- B9 ----------
['roztažená (dilatovaná) konvoluce','dilated convolution, à trous','','Okénko s mezerami mezi vahami, které vidí širší okolí se stejným počtem vah.','B9#s22'],
['mřížkový a šachovnicový artefakt','gridding, checkerboard artifact','','Dvě vady: díry v tom, co vidí roztažené konvoluce, a kostkovaný vzor po naučeném zvětšení.','B9#s29'],
['zvětšování obrázku a transponovaná konvoluce','up-sampling, transposed convolution','','Zvětšit mapu jde pevným pravidlem (dopočítat ze sousedů) nebo naučeně: každé vstupní číslo přičte do výstupu kopii filtru jím vynásobenou.','B9#s25'],

// ---------- B10 ----------
['segmentace a detekce','image segmentation, object detection, Faster R-CNN, you only look once (YOLO)','','Segmentace určí třídu každého pixelu, detekce dá každému objektu rámeček, název a jistotu (YOLO to udělá v jednom kroku).','B10#cast-2'],
['překryv oblastí: IoU a Diceův koeficient','intersection over union, Dice coefficient','IoU','IoU je společná plocha dělená sjednocenou; Dice počítá společnou plochu dvakrát a dělí součtem obou ploch.','B10#cast-4'],
['potlačení ne-maxim','non-maximum suppression','NMS','Z rámečků, které se hodně překrývají, nechá jen ten s nejvyšší jistotou.','B10#cast-4'],
['přenesené učení','transfer learning','','Síť naučená na velkých datech se upraví na nový úkol, takže stačí mnohem méně příkladů.','B10#cast-5'],

// ---------- B11 ----------
['vlastní pozornost','self-attention','','Každé slovo se podívá na všechna slova téže věty a složí si z nich vážený průměr.','B11#cast-2'],
['dotaz, klíč, hodnota','query, key, value','Q, K, V','Tři seznamy čísel pro každé slovo: co hledám, co nabízím a co předám.','B11#cast-2'],
['pozornost s více hlavami','multi-head attention','','Několik pozorností vedle sebe, z nichž každá si může všímat jiné souvislosti.','B11#cast-2'],
['poziční kódování','positional encoding','','Čísla přičtená ke slovu, která mu říkají, kolikáté v pořadí je.','B11#cast-2'],
['transformer','transformer','','Síť poskládaná z opakovaných bloků, v nichž si prvky nejdřív vymění informace pozorností a pak se každý zpracuje zvlášť.','B11#cast-5'],
['vrstvová normalizace','layer normalization','','Čísla jednoho slova se srovnají na průměr 0 a rozptyl 1, nezávisle na ostatních vzorcích v dávce.','B11#cast-5'],
['obrazový transformer','vision transformer','ViT','Transformer, který obrázek rozřeže na čtverečky a zachází s nimi jako se slovy.','B11#cast-5'],

// ---------- B12 ----------
['token a tokenizace','token, tokenization','','Tokenizace rozseká text na kousky (slova, části slov, čárky), kterým se říká tokeny, a každému dá číslo.','B12#cast-2',['A12']],
['párové kódování bajtů','byte-pair encoding','BPE','Slovník kousků vzniká tak, že se pořád dokola slepí nejčastější dvojice sousedů.','B12#ukazka-A'],
['vektorové vyjádření (embedding)','embedding, word2vec (Skip-Gram, CBOW)','','Seznam čísel, který slovu dává místo v prostoru tak, aby podobná slova ležela blízko; word2vec se ho učí hádáním sousedních slov.','B12#cast-2',['B11']],
['velký jazykový model','large language model','LLM','Velká síť naučená na obrovském množství textu předpovídat další kousek textu.','B12#cast-2',['A12']],
['předtrénování','pretraining','','První fáze učení: model na obrovském množství textu hádá, co následuje.','B12#cast-2'],
['doučení na pokynech a na preferencích','supervised fine-tuning, reinforcement learning from human feedback, direct preference optimization','SFT, RLHF, DPO','Model se nejdřív doučí na ukázkách dobrých odpovědí a potom se posouvá k těm, které lidé v porovnání dvojic označí za lepší.','B12#cast-5'],
['doladění a LoRA','fine-tuning, low-rank adaptation','LoRA','Hotový model se dál učí na vlastních datech; úsporná varianta nechá původní váhy být a učí jen malý přídavek.','B12#cast-5',['B10']],
['teplota a top-p při výběru tokenu','temperature, top-p (nucleus) sampling','τ, top-p','Teplota určuje, jak často model sáhne po méně pravděpodobném slově, a top-p vybírá jen z nejpravděpodobnějších, které dohromady pokrývají zvolený podíl.','B12#ukazka-C'],
['halucinace','hallucination','','Tvrzení modelu, které zní jistě, ale není pravdivé.','B12#cast-2',['A12']],
['vyhledávání s doplněním do zadání','retrieval-augmented generation','RAG','K otázce se nejdřív najdou související dokumenty a model odpovídá s nimi před sebou.','B12#cast-5'],

// ---------- B13 ----------
['generativní model','generative model','','Naučí se, jak data vypadají, a umí z nich vytvořit nový příklad.','B13#cast-2',['A1']],
['VAE a GAN','variational autoencoder, generative adversarial network','VAE, GAN','Starší generátory: VAE kóduje do malého obláčku, ze kterého jde losovat; v GAN jedna síť vyrábí padělky a druhá je odhaluje.','B13#cast-2'],
['přiřazování toků','flow matching','','Data a šum se spojí přímkou a síť se učí směr a rychlost pohybu po ní od dat k šumu; při generování se jde po malých krocích opačně, od šumu k datům.','B13#krok-2'],
['difuzní model','diffusion model, denoising diffusion probabilistic model','DDPM','Data se postupně zašumí a síť se učí šum po krocích zase odebírat.','B13#krok-6'],

['rekurentní neuronová síť','recurrent neural network','RNN','Síť, která čte posloupnost krok po kroku a nese si s sebou paměť.','B11#cast-5',['B10']],
['řízení podle zadání','classifier-free guidance','CFG','Zesílí rozdíl mezi odhadem se zadáním a bez něj, aby se obrázek zadání víc držel.','B13#krok-7'],
['skrytý (latentní) prostor','latent space','','Stlačený popis dat, ve kterém je generování mnohem levnější než po pixelech.','B13#cast-5',['B8']],
// ---------- pravděpodobnost (L1) ----------
['pravděpodobnost','probability','P','Číslo od 0 do 1, které říká, jak moc s událostí počítat.','L1#p-pravdepodobnost'],
['pravděpodobnostní funkce a hustota','probability mass function, probability density function','PMF, PDF','U vyjmenovatelných hodnot dostane každá svou pravděpodobnost; u spojitých je pravděpodobností plocha pod křivkou, takže výška může být i větší než 1.','L1#p-pdf'],
['sdružená, marginální a podmíněná pravděpodobnost','joint, marginal, conditional probability','P(A|B)','Sdružená: nastanou obě věci; marginální: jedna bez ohledu na druhou; podmíněná: jedna, když už vím, že nastala druhá.','L1#p-sdruzena'],
['nezávislost','independence','','Dvě věci jsou nezávislé, když vědět o jedné nic nemění na pravděpodobnosti druhé.','L1#p-sdruzena'],
['Bayesovo pravidlo','Bayes’ rule','','Vzorec, který z pravděpodobnosti pozorování za dané příčiny spočítá pravděpodobnost příčiny po pozorování, a to s ohledem na to, jak častá byla příčina předem.','L1#p-bayes'],
['střední hodnota, rozptyl, směrodatná odchylka','expected value, variance, standard deviation','E[X], σ','Průměr vážený pravděpodobnostmi, průměrný čtverec vzdálenosti od něj a odmocnina z toho (typická vzdálenost).','L1#p-stredni',['B1','A4']],
['kovariance a korelace','covariance and correlation','cov, r','Říkají, jestli se dvě veličiny mění spolu; korelace je kovariance přepočtená do rozmezí od −1 do 1.','L1#v-kov',['A6']],
['normální (Gaussovo) rozdělení','normal (Gaussian) distribution','𝒩','Zvonová křivka určená středem a šířkou, které se blíží průměr mnoha drobných nezávislých vlivů.','L1#p-normalni'],
['entropie','entropy','H','Míra nejistoty o výsledku: nula, když je jistý, a nejvyšší, když jsou všechny možnosti stejně pravděpodobné.','L1#p-entropie',['A6','B3']],
['křížová entropie','cross-entropy','CE','Průměrné překvapení, když věci chodí podle jednoho rozdělení a já čekám podle jiného; při zařazování do tříd je to minus logaritmus pravděpodobnosti dané správné třídě.','L1#p-entropie',['B4','B10']],
['KL divergence','Kullback–Leibler divergence','KL','O kolik víc překvapení způsobí, že používám model místo pravého rozdělení; nula jen když se shodují.','L1#p-entropie',['A7','B12']]
];
// Dvojice, které se snadno pletou: [první, jeho věta, druhý, jeho věta, odkaz prvního, odkaz druhého]
const NEPLEST=[
['accuracy','podíl správných ze všech vzorků','precision','podíl správných jen mezi tím, co model nahlásil','A3#s2','A3#s2'],
['precision','kolik z poplachů je pravých','recall','kolik z pravých případů jsem zachytil','A3#s2','A3#s2'],
['bias modelu','průměr mnoha naučených modelů je vedle pravdy','bias neuronu','jedno naučené číslo, které neuron přičítá','B1#cast-2','B4#krok-1'],
['validační data','na nich vybírám nastavení, i mnohokrát','testovací data','jen jednou na konci, podle nich nic neměním','A5#cast-2-2','A5#cast-2-2'],
['parametr','naučí se ho model (váha)','hyperparametr','volím ho já před učením (k, C, délka kroku)','A5#cast-2-1','A5#cast-2-1'],
['jádro (kernel) v SVM a regresi','funkce měřící podobnost dvou vzorků','konvoluční kernel','malá tabulka vah, která jezdí po obrázku','A9#cast-2','B7#s22'],
['k-NN','s učitelem, k je počet sousedů','k-means','bez učitele, k je počet skupin','A1#s5','A1#s6'],
['výběr příznaků','nechám část původních sloupců','redukce příznaků','vyrobím nové sloupce z původních','A6#cast-2-1','A7#cast-2-1'],
['ztráta (loss)','podle ní se model učí','metrika','podle ní ho hodnotím','A3#s8','A3#s8'],
['bagging','modely nezávisle, pak průměr; snižuje rozptyl','boosting','modely za sebou, opravují chyby; snižuje hlavně vychýlení','B2#s4','B2#s7'],
['zpětné šíření chyby','jak spočítat sklony','gradientní sestup','co se sklony udělat: krok','B4#cast-2','A2#s3'],
['sigmoida','každý výstup zvlášť, i víc pravd naráz','softmax','výstupy dohromady 1, právě jedna třída','A10#krok-3','B4#krok-5'],
['sčítání ve zkratce','hloubka zůstane (ResNet)','konkatenace','hloubka naroste (U-Net)','B8#s23','B8#s23'],
['dávková normalizace','počítá přes vzorky v dávce, pro každý neuron','vrstvová normalizace','počítá uvnitř jednoho vzorku, pro každé slovo','B6#krok-3','B11#cast-5'],
['P(A | B)','dělím těmi, u kterých nastalo B','P(B | A)','dělím těmi, u kterých nastalo A','L1#p-sdruzena','L1#p-sdruzena']
];
