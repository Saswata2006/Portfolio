export default function HomePage() {
  return (
    <main className="container-page flex min-h-screen flex-col justify-between py-8 md:py-12">
      <div className="border-stone flex items-center justify-between border-b pb-4">
        <span className="eyebrow">Saswata / Portfolio 2.0</span>
        <span className="eyebrow text-muted">Foundation</span>
      </div>
      <div className="py-24 md:py-32">
        <p className="eyebrow text-forest mb-8">The Minimalist Engineer</p>
        <h1 className="display measure">Ideas, built with intention.</h1>
        <p className="body-large measure text-muted mt-10">
          A new portfolio for a Computer Science engineering student exploring
          data science, machine learning, artificial intelligence, finance, and
          full-stack engineering.
        </p>
      </div>
      <div className="eyebrow border-stone text-muted flex flex-wrap gap-4 border-t pt-4">
        <span>Next.js / TypeScript</span>
        <span>Design foundation</span>
      </div>
    </main>
  )
}
