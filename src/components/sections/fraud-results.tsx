import { fraudResults as result } from '@/content/fraud-results'

export function FraudResults({ compact = false }: { compact?: boolean }) {
  const metrics = compact
    ? [
        ['Fraud detected', `${result.detected} / ${result.fraudCases}`],
        ['Precision', '89.83%'],
        ['PR-AUC', '0.7917'],
      ]
    : [
        ['Transactions', result.transactions.toLocaleString()],
        ['Fraud cases', String(result.fraudCases)],
        ['Detected', String(result.detected)],
        ['Missed', String(result.missed)],
        ['False positives', String(result.falsePositives)],
        ['Precision', '89.83%'],
        ['Recall', '70.67%'],
        ['ROC-AUC', '0.9662'],
        ['PR-AUC', '0.7917'],
        ['F1 score', '0.7910'],
        ['Threshold', '0.390'],
      ]
  return (
    <div className="border-border bg-surface rounded-[1.75rem] border p-6 shadow-sm md:p-8">
      <p className="eyebrow text-accent">
        Repository-reported held-out evaluation
      </p>
      <div
        className={`mt-5 grid gap-3 ${compact ? 'sm:grid-cols-3' : 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4'}`}
      >
        {metrics.map(([label, value]) => (
          <div key={label} className="bg-lavender/20 rounded-xl p-4">
            <p className="text-muted-foreground text-xs">{label}</p>
            <p className="mt-2 text-2xl font-semibold tabular-nums">{value}</p>
          </div>
        ))}
      </div>
      <div
        className="mt-6"
        role="img"
        aria-label="Of 75 actual fraud cases, 53 were detected and 22 were missed"
      >
        <div className="bg-peach/60 flex h-5 overflow-hidden rounded-full">
          <span
            className="bg-accent h-full"
            style={{ width: `${(result.detected / result.fraudCases) * 100}%` }}
          />
        </div>
        <p className="text-muted-foreground mt-2 text-xs">
          53 detected · 22 missed of 75 fraud cases
        </p>
      </div>
      <p className="text-muted-foreground mt-5 text-sm leading-relaxed">
        Held-out chronological test partition. A short observation window and 75
        positive cases limit generalization. These are research results, not
        independently reproduced here or evidence of production banking
        performance.{' '}
        <a
          href={result.source}
          target="_blank"
          rel="noopener noreferrer"
          className="text-accent underline underline-offset-4"
        >
          View source artifact
        </a>
        .
      </p>
    </div>
  )
}
