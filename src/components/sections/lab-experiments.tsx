'use client'

import { useState } from 'react'
import { classificationMetrics, portfolioMetrics } from '@/lib/lab-calculations'
import type { ConfusionCounts, PortfolioInputs } from '@/lib/lab-calculations'

const fraudPreset: ConfusionCounts = { tp: 53, fp: 6, tn: 56881, fn: 22 }
const example: ConfusionCounts = { tp: 42, fp: 8, tn: 90, fn: 10 }
const financeExample: PortfolioInputs = {
  returnA: 8,
  returnB: 5,
  volatilityA: 16,
  volatilityB: 8,
  correlation: 0.2,
  weightA: 50,
}
const percent = (value: number | null) =>
  value === null ? 'Undefined' : `${(value * 100).toFixed(2)}%`

function NumberField({
  label,
  value,
  min,
  max,
  step = 1,
  onChange,
}: {
  label: string
  value: number
  min: number
  max: number
  step?: number
  onChange: (value: number) => void
}) {
  return (
    <label className="flex flex-col gap-2 text-sm font-medium">
      <span>{label}</span>
      <input
        type="number"
        inputMode="decimal"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => {
          const next = event.currentTarget.valueAsNumber
          if (Number.isFinite(next))
            onChange(Math.min(max, Math.max(min, next)))
        }}
        className="border-border bg-background w-full rounded-xl border px-4 py-3"
      />
    </label>
  )
}

export function ClassificationExplorer() {
  const [counts, setCounts] = useState(example)
  const metrics = classificationMetrics(counts)
  const update = (key: keyof ConfusionCounts) => (value: number) =>
    setCounts((current) => ({ ...current, [key]: Math.floor(value) }))
  const values = [
    ['Accuracy', metrics.accuracy, 'Correct predictions / all examples'],
    [
      'Precision',
      metrics.precision,
      'Correct positive predictions / predicted positives',
    ],
    ['Recall', metrics.recall, 'Detected positives / actual positives'],
    ['F1 score', metrics.f1, 'Harmonic mean of precision and recall'],
    [
      'False-positive rate',
      metrics.falsePositiveRate,
      'False alarms / actual negatives',
    ],
  ] as const
  const positives = counts.tp + counts.fn
  return (
    <section
      aria-labelledby="classification-title"
      className="border-border bg-surface rounded-[2rem] border p-6 md:p-10"
    >
      <p className="eyebrow text-accent">Experiment 01 / Machine learning</p>
      <h2
        id="classification-title"
        className="mt-4 text-3xl font-semibold tracking-tight md:text-4xl"
      >
        Classification metrics explorer
      </h2>
      <p className="text-muted-foreground mt-4 max-w-3xl leading-relaxed">
        Change the four outcomes to see how false alarms and missed positives
        affect evaluation. Inputs are illustrative unless you load the
        repository preset.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => setCounts(fraudPreset)}
          className="bg-accent text-accent-foreground rounded-full px-5 py-3 text-sm font-medium"
        >
          Load fraud research preset
        </button>
        <button
          type="button"
          onClick={() => setCounts(example)}
          className="border-border rounded-full border px-5 py-3 text-sm font-medium"
        >
          Reset example
        </button>
      </div>
      <div className="mt-9 grid gap-8 lg:grid-cols-2">
        <div className="grid grid-cols-2 gap-4">
          <NumberField
            label="True positives"
            value={counts.tp}
            min={0}
            max={1000000}
            onChange={update('tp')}
          />
          <NumberField
            label="False positives"
            value={counts.fp}
            min={0}
            max={1000000}
            onChange={update('fp')}
          />
          <NumberField
            label="True negatives"
            value={counts.tn}
            min={0}
            max={1000000}
            onChange={update('tn')}
          />
          <NumberField
            label="False negatives"
            value={counts.fn}
            min={0}
            max={1000000}
            onChange={update('fn')}
          />
        </div>
        <div>
          <h3 className="font-semibold">Confusion matrix</h3>
          <div
            className="mt-4 grid grid-cols-2 gap-2"
            role="group"
            aria-label="Confusion matrix"
          >
            {(
              [
                ['True positive', counts.tp, 'bg-mint/40'],
                ['False negative', counts.fn, 'bg-peach/50'],
                ['False positive', counts.fp, 'bg-peach/50'],
                ['True negative', counts.tn, 'bg-lavender/40'],
              ] as const
            ).map(([label, count, tone]) => (
              <div key={label} className={`${tone} rounded-2xl p-4`}>
                <p className="text-muted-foreground text-xs">{label}</p>
                <p className="mt-2 text-2xl font-semibold tabular-nums">
                  {count.toLocaleString()}
                </p>
              </div>
            ))}
          </div>
          <div
            className="mt-5"
            role="img"
            aria-label={`Of ${positives} actual positives, ${counts.tp} were detected and ${counts.fn} missed`}
          >
            <div className="bg-peach/70 flex h-5 overflow-hidden rounded-full">
              <span
                className="bg-accent h-full"
                style={{
                  width: `${positives ? (counts.tp / positives) * 100 : 0}%`,
                }}
              />
            </div>
            <p className="text-muted-foreground mt-2 text-xs">
              Detected {counts.tp} · Missed {counts.fn} actual positives
            </p>
          </div>
        </div>
      </div>
      <div
        aria-live="polite"
        className="mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-5"
      >
        {values.map(([name, value, explanation]) => (
          <div key={name} className="border-border rounded-xl border p-4">
            <p className="text-muted-foreground text-sm">{name}</p>
            <p className="mt-2 text-2xl font-semibold tabular-nums">
              {percent(value)}
            </p>
            <p className="text-muted-foreground mt-3 text-xs leading-relaxed">
              {explanation}
            </p>
          </div>
        ))}
      </div>
      <p className="text-muted-foreground mt-6 text-sm">
        The preset copies repository-reported held-out counts. Changing any
        input creates an illustrative scenario, not a new model evaluation. A
        zero denominator is shown as undefined.
      </p>
    </section>
  )
}

export function FinanceExplorer() {
  const [inputs, setInputs] = useState(financeExample)
  const update = (key: keyof PortfolioInputs) => (value: number) =>
    setInputs((current) => ({ ...current, [key]: value }))
  const result = portfolioMetrics(inputs)
  const scenarios = [0, 25, 50, 75, 100].map((weightA) => ({
    weightA,
    ...portfolioMetrics({ ...inputs, weightA }),
  }))
  const maxRisk = Math.max(0.01, ...scenarios.map((point) => point.volatility))
  const minReturn = Math.min(
    0,
    ...scenarios.map((point) => point.expectedReturn),
  )
  const maxReturn = Math.max(
    0.01,
    ...scenarios.map((point) => point.expectedReturn),
  )
  return (
    <section
      aria-labelledby="finance-title"
      className="border-border bg-surface rounded-[2rem] border p-6 md:p-10"
    >
      <p className="eyebrow text-accent">Experiment 02 / Financial analytics</p>
      <h2
        id="finance-title"
        className="mt-4 text-3xl font-semibold tracking-tight md:text-4xl"
      >
        Risk and return explorer
      </h2>
      <p className="text-muted-foreground mt-4 max-w-3xl leading-relaxed">
        Explore a two-asset portfolio using illustrative annual assumptions.
        This is an educational calculator, not market data or investment advice.
      </p>
      <div className="mt-9 grid gap-8 lg:grid-cols-2">
        <div className="grid gap-4 sm:grid-cols-2">
          <NumberField
            label="Asset A expected return (%)"
            value={inputs.returnA}
            min={-100}
            max={100}
            step={0.1}
            onChange={update('returnA')}
          />
          <NumberField
            label="Asset B expected return (%)"
            value={inputs.returnB}
            min={-100}
            max={100}
            step={0.1}
            onChange={update('returnB')}
          />
          <NumberField
            label="Asset A volatility (%)"
            value={inputs.volatilityA}
            min={0}
            max={100}
            step={0.1}
            onChange={update('volatilityA')}
          />
          <NumberField
            label="Asset B volatility (%)"
            value={inputs.volatilityB}
            min={0}
            max={100}
            step={0.1}
            onChange={update('volatilityB')}
          />
          <NumberField
            label="Correlation (−1 to 1)"
            value={inputs.correlation}
            min={-1}
            max={1}
            step={0.05}
            onChange={update('correlation')}
          />
          <NumberField
            label="Allocation to Asset A (%)"
            value={inputs.weightA}
            min={0}
            max={100}
            onChange={update('weightA')}
          />
          <label className="text-sm font-medium sm:col-span-2">
            Allocation slider: {inputs.weightA}% A / {100 - inputs.weightA}% B
            <input
              type="range"
              min={0}
              max={100}
              value={inputs.weightA}
              onChange={(event) =>
                update('weightA')(Number(event.target.value))
              }
              className="accent-accent mt-3 w-full"
            />
          </label>
        </div>
        <div>
          <div aria-live="polite" className="grid grid-cols-3 gap-3">
            {(
              [
                ['Expected return', result.expectedReturn * 100, '%'],
                ['Variance', result.variance, ''],
                ['Volatility', result.volatility * 100, '%'],
              ] as const
            ).map(([name, value, unit]) => (
              <div key={name} className="bg-lavender/25 rounded-2xl p-4">
                <p className="text-muted-foreground text-xs">{name}</p>
                <p className="mt-3 text-xl font-semibold tabular-nums md:text-2xl">
                  {value.toFixed(unit ? 2 : 5)}
                  {unit}
                </p>
              </div>
            ))}
          </div>
          <div
            className="mt-7"
            role="img"
            aria-label={`${inputs.weightA}% Asset A and ${100 - inputs.weightA}% Asset B`}
          >
            <div className="bg-mint flex h-7 overflow-hidden rounded-full">
              <span
                className="bg-accent h-full"
                style={{ width: `${inputs.weightA}%` }}
              />
            </div>
            <p className="text-muted-foreground mt-2 text-xs">
              Indigo: Asset A · Mint: Asset B
            </p>
          </div>
          <h3 className="mt-8 font-semibold">Allocation scenarios</h3>
          <svg
            role="img"
            aria-label="Illustrative risk and return across five allocations"
            viewBox="0 0 320 190"
            className="border-border bg-background mt-3 w-full rounded-xl border p-3"
          >
            <path
              d="M35 12V160H310"
              fill="none"
              stroke="currentColor"
              opacity=".35"
            />
            <polyline
              fill="none"
              stroke="var(--accent)"
              strokeWidth="3"
              points={scenarios
                .map(
                  (point) =>
                    `${35 + (point.volatility / maxRisk) * 260},${160 - ((point.expectedReturn - minReturn) / (maxReturn - minReturn)) * 140}`,
                )
                .join(' ')}
            />
            {scenarios.map((point) => (
              <circle
                key={point.weightA}
                cx={35 + (point.volatility / maxRisk) * 260}
                cy={
                  160 -
                  ((point.expectedReturn - minReturn) /
                    (maxReturn - minReturn)) *
                    140
                }
                r="4"
                fill="var(--accent)"
              />
            ))}
            <text x="225" y="182" fontSize="10" fill="currentColor">
              Volatility →
            </text>
            <text x="2" y="12" fontSize="10" fill="currentColor">
              Return ↑
            </text>
          </svg>
          <ul className="sr-only" aria-label="Allocation scenario values">
            {scenarios.map((point) => (
              <li key={point.weightA}>
                {point.weightA}% Asset A:{' '}
                {(point.expectedReturn * 100).toFixed(2)}% expected return and{' '}
                {(point.volatility * 100).toFixed(2)}% volatility.
              </li>
            ))}
          </ul>
          <p className="text-muted-foreground mt-3 text-xs">
            Five illustrative allocations: 0%, 25%, 50%, 75%, and 100% Asset A.
          </p>
        </div>
      </div>
      <p className="text-muted-foreground mt-7 text-sm leading-relaxed">
        Expected return is the weighted average. Variance combines weighted
        individual variances and twice the weighted covariance. Volatility is
        the square root of variance. Assumes constant annual inputs, with no
        fees or rebalancing effects.
      </p>
    </section>
  )
}
