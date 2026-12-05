import Link from 'next/link'
export default function NotFound() {
  return (
    <main
      id="main-content"
      className="soft-gradient flex min-h-[65vh] items-center"
    >
      <div className="container-page py-24">
        <p className="eyebrow text-accent mb-8">404 / A different path</p>
        <h1 className="heading max-w-3xl">This page isn’t here yet.</h1>
        <p className="text-muted-foreground mt-6 max-w-xl">
          The address may have changed, or the story may still be taking shape.
        </p>
        <Link
          href="/"
          className="bg-accent text-accent-foreground mt-9 inline-block rounded-full px-7 py-4 font-medium"
        >
          Return home →
        </Link>
      </div>
    </main>
  )
}
