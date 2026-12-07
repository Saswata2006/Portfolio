/** Repository-reported held-out results; not independently reproduced here. */
export const fraudResults = {
  transactions: 56962,
  fraudCases: 75,
  detected: 53,
  missed: 22,
  falsePositives: 6,
  trueNegatives: 56881,
  precision: 0.8983050847457628,
  recall: 0.7066666666666667,
  rocAuc: 0.9662127844088572,
  prAuc: 0.7917122934504183,
  f1: 0.7910447761194029,
  threshold: 0.39,
  source:
    'https://github.com/Saswata2006/Fraud-Risk-Intelligence/blob/main/reports/final_test_metrics.json',
} as const
