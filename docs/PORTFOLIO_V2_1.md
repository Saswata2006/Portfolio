# Portfolio 2.1

## Implemented

The homepage now leads with a data and finance focus, clearer internship-relevant interests, stronger project CTA, repository links, and a compact, source-linked fraud evaluation. The existing colourful design, Bento skills grid, motion, themes, secure contact path, and both personal photographs remain. Case studies add concise lessons and future work without claiming unconfirmed personal contributions. The screenshot gallery supports optional browser frames while retaining typographic covers until genuine assets arrive.

## Verified project results

The public Fraud Risk Intelligence [held-out artifact](https://github.com/Saswata2006/Fraud-Risk-Intelligence/blob/main/reports/final_test_metrics.json) reports 56,962 test transactions, 75 fraud cases, 53 detected, 22 missed, 6 false positives, precision 89.83%, recall 70.67%, ROC-AUC 0.9662, PR-AUC 0.7917, F1 0.7910, and threshold 0.390. These values were checked against the artifact, not independently reproduced. The short observation window and small positive class limit generalization. No production banking outcome is claimed. Khoj and Advocate Portfolio have no published outcome metrics.

## Lab methodology

Classification metrics derive from TP, FP, TN, and FN. A zero denominator yields an undefined result. The fraud preset copies the repository-reported confusion counts; edited inputs are illustrative. The finance calculator uses `E[R] = wA rA + wB rB`, `variance = wA² σA² + wB² σB² + 2 wA wB ρ σA σB`, and `volatility = √variance`. Annual inputs are illustrative, without fees, rebalancing, predictions, or recommendations. Deterministic unit tests cover formulas and edge cases.

## Performance and accessibility

The Lab uses lightweight SVG and CSS visuals with no new project dependencies or backend calls. Inputs have labels and bounds; charts have text alternatives. Existing reduced-motion and focus styles remain. Lighthouse 13.7.0 on the stable local production homepage measured mobile **99 Performance / 100 Accessibility / 100 Best Practices / 100 SEO** and desktop **100 / 100 / 100 / 100**. Mobile LCP was **2.2 s**, CLS **0**, and total blocking time **40 ms**; desktop LCP was **0.4 s**, CLS **0**, and total blocking time **0 ms**. Lighthouse reported **567 KiB** total transferred and an estimated **111 KiB** of unused JavaScript; the existing motion and navigation features remain intact. These are local synthetic measurements, not field Core Web Vitals or INP. JSON reports and 36 updated screenshots are in `tests/artifacts/`.

Axe-core scanned Home, Projects, Fraud case study, About, Lab, and Contact at 390 px in both themes. Confirmed Lab markup and theme contrast issues were fixed. The final pass found no violations on 11 of 12 route/theme combinations; one light-theme homepage contrast report appeared during an animated state and did not reproduce in a focused rerun. Manual screen-reader review remains outstanding.

The initial `npm run build` passed before the final cover contrast adjustment. A later Turbopack rebuild failed because its worker could not bind a local port, including on an unrestricted retry. The documented `npm run build -- --webpack` fallback passed after all changes. The stable browser suite passed 108 route checks and all Lab interactions with no console errors or external requests.

## Remaining assets and release checklist

Await approved project screenshots, résumé PDF, LinkedIn and LeetCode URLs, professional email, and Resend/Upstash credentials. Keep contact delivery unavailable until configured. Before release, review screenshots and copy, run all checks in README, measure Lighthouse and accessibility, verify preview indexing and production logs, then obtain deployment approval.
