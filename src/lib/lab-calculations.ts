export type ConfusionCounts = { tp: number; fp: number; tn: number; fn: number }

const ratio = (top: number, bottom: number) =>
  bottom === 0 ? null : top / bottom

export function classificationMetrics({ tp, fp, tn, fn }: ConfusionCounts) {
  const accuracy = ratio(tp + tn, tp + fp + tn + fn)
  const precision = ratio(tp, tp + fp)
  const recall = ratio(tp, tp + fn)
  const f1 = ratio(2 * tp, 2 * tp + fp + fn)
  const falsePositiveRate = ratio(fp, fp + tn)
  return { accuracy, precision, recall, f1, falsePositiveRate }
}

export type PortfolioInputs = {
  returnA: number
  returnB: number
  volatilityA: number
  volatilityB: number
  correlation: number
  weightA: number
}

export function portfolioMetrics(input: PortfolioInputs) {
  const a = input.weightA / 100
  const b = 1 - a
  const returnA = input.returnA / 100
  const returnB = input.returnB / 100
  const volatilityA = input.volatilityA / 100
  const volatilityB = input.volatilityB / 100
  const expectedReturn = a * returnA + b * returnB
  const variance =
    a * a * volatilityA * volatilityA +
    b * b * volatilityB * volatilityB +
    2 * a * b * input.correlation * volatilityA * volatilityB
  return {
    expectedReturn,
    variance: Math.max(0, variance),
    volatility: Math.sqrt(Math.max(0, variance)),
  }
}
