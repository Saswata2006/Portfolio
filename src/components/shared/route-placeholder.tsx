import Link from 'next/link'

type RoutePlaceholderProps = { label: string; title: string }

export function RoutePlaceholder({ label, title }: RoutePlaceholderProps) {
  return (
    <main className="container-page min-h-screen py-12">
      <Link
        className="eyebrow text-forest underline underline-offset-4"
        href="/"
      >
        ← Home
      </Link>
      <div className="border-stone border-b py-24">
        <p className="eyebrow text-muted mb-8">{label}</p>
        <h1 className="heading">{title}</h1>
        <p className="body-large text-muted mt-8">
          Content will be added in a later phase.
        </p>
      </div>
    </main>
  )
}
