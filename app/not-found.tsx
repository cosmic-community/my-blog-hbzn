import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="max-w-2xl mx-auto px-6 py-32 text-center">
      <p className="text-xs uppercase tracking-[0.35em] text-gold mb-6">404</p>
      <h1 className="font-serif text-4xl text-ink">Page Not Found</h1>
      <p className="mt-4 text-stone-600">
        The page you're looking for doesn't exist or has been moved.
      </p>
      <Link
        href="/"
        className="inline-block mt-10 px-8 py-3 bg-ink text-cream text-sm uppercase tracking-widest hover:bg-gold transition-colors rounded-sm"
      >
        Return Home
      </Link>
    </div>
  )
}