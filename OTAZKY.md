# MLR · Zkouškové otázky 2026/27

Zdroj: [exam.html](https://tomasvicar.github.io/MLR-public/exam.html), stav k 2026-12-26. Úplné znění podotázek je tam. 

**Obtížnost** je odhad AI podle množství vzorců a návazností (● lehká, ●● střední, ●●● těžká).

## Oblast A · Vičar (přednášky 1–5)

| ID | Otázka | Snímky | Obt. | Stránka |
|---|---|---|---|---|
| A1 | Základy ML, vzdálenosti, k-NN, k-means | L1: 10–26, 49–57, 66–75 | ●● | [A01](uceni/A01-zaklady-vzdalenosti-knn-kmeans.html) |
| A2 | Optimalizace (gradient descent, omezení, konvexita) | L1: 27–48; L4: 6, 48 | ●● | [A02](uceni/A02-optimalizace.html) |
| A3 | Metriky, ROC/AUC, nevyvážené třídy | L2: 12–28 | ●● | [A03](uceni/A03-metriky-roc-nevyvazene-tridy.html) |
| A4 | Validace a předzpracování | L2: 3–11, 28–40 | ● | [A04](uceni/A04-validace-predzpracovani.html) |
| A5 | Hyperparametry, data leakage, prokletí dimenzionality | L2: 9–11, 28–40; L3: 2–3; L7: 54 | ● | [A05](uceni/A05-hyperparametry-leakage-dimenzionalita.html) |
| A6 | Výběr příznaků | L3: 4–22, 56–58 | ●● | [A06](uceni/A06-vyber-priznaku.html) |
| A7 | Redukce příznaků (PCA, LDA, t-SNE, UMAP) | L3: 23–48, 53, 59–72, 75–76 | ●●● | [A07](uceni/A07-redukce-priznaku.html) |
| A8 | Lineární regrese (OLS, MAE, ridge, LASSO) | L4: 2–13, 48, 50–51, 53–57 | ●● | [A08](uceni/A08-linearni-regrese.html) |
| A9 | Polynomiální a kernelová regrese | L4: 14–22, 48, 51–52, 58–61; L3: 49–52, 73–74 | ●●● | [A09](uceni/A09-polynomialni-kernelova-regrese.html) |
| A10 | Lineární klasifikace, logistická regrese, perceptron | L4: 2–6, 23–34, 48–50, 52, 62–65 | ●● | [A10](uceni/A10-linearni-klasifikace.html) |
| A11 | SVM | L4: 24, 35–46, 48–49, 52, 66–69 | ●●● | [A11](uceni/A11-svm.html) |
| A12 | Vibecoding | L5: celá | ● | [A12](uceni/A12-vibecoding.html) |

## Oblast B · Chmelík (přednášky 6–12)

| ID | Otázka | Snímky | Obt. | Stránka |
|---|---|---|---|---|
| B1 | Bias–variance tradeoff | L6: 3–10, 26–28 | ●● | [B01](uceni/B01-bias-variance.html) |
| B2 | Bagging a boosting | L6: 24–29, 34–44 | ●● | [B02](uceni/B02-bagging-boosting.html) |
| B3 | Rozhodovací stromy a random forest | L6: 11–23, 30–33, 45–47 | ●● | [B03](uceni/B03-stromy-random-forest.html) |
| B4 | Neuronové sítě (neuron, aktivace, forward/backward, loss) | L7: 3–14, 33–35 | ●●● | [B04](uceni/B04-neuronove-site.html) |
| B5 | Optimalizátory, výpočet gradientu, autograd | L7: 5, 14–32 | ●●● | [B05](uceni/B05-optimalizatory-autograd.html) |
| B6 | Regularizace sítí | L7: 36–52 | ●● | [B06](uceni/B06-regularizace-siti.html) |
| B7 | CNN: konvoluce, pooling, receptivní pole | L8: 3–41 | ●● | [B07](uceni/B07-konvolucni-site.html) |
| B8 | Skip connections, bottleneck, 1×1, autoencoder | L9: 3–19, 25–31, 47 | ●● | [B08](uceni/B08-skip-bottleneck-autoencoder.html) |
| B9 | Dilatovaná konvoluce a up-sampling | L9: 20–24, 32–46; L8: 38–39 | ●●● | [B09](uceni/B09-dilatace-up-sampling.html) |
| B10 | Architektury podle úlohy (segmentace, detekce…) | L10: 3–33, 53–55 | ●● | [B10](uceni/B10-architektury-podle-ulohy.html) |
| B11 | Transformery, self-attention, ViT | L11: 10–46, 49–51 | ●●● | [B11](uceni/B11-transformery.html) |
| B12 | Tokenizace, embeddingy, trénování LLM | L11: 3–9, 36–39, 47, 50; L12: 31–45, 59; L5: 6–8 | ●● | [B12](uceni/B12-tokenizace-embeddingy-llm.html) |
| B13 | Difuzní modely a flow matching | L12: 3–30, 32, 49, 56, 58 | ●●● | [B13](uceni/B13-difuzni-modely-flow-matching.html) |

## Tipy přímo od vyučujících (poznámky ve Slides)

- **OLS:** odvození uzavřeného řešení je „the most frequent exam question“ (L4, snímek 51). Patří do A8.
- **UPGMA na papíře:** „exactly this may come up in the exam“ (L1, snímek 74). V seznamu témat ale UPGMA výslovně není, dát stručně do A1.
- **Minimum × minimizer:** „classic exam trap“, hodnota funkce × místo, kde nastává (L1, blok optimalizace). Patří do A2.

## Přednášené, ale v seznamu témat výslovně nejsou

RNN a LSTM (L10: 45–51), attention moduly CBAM (L9: 48–53), transfer learning a augmentace (L10: 34–44). Zpracovat nejvýš krátce v příbuzné otázce.
