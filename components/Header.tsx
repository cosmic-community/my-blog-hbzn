import Link from 'next/link'

export default function Header() {
  return (
    <header className="sticky top-0 z-40 bg-cream/90 backdrop-blur-md border-b border-stone-200">
      <div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">
        <Link href="/" className="flex flex-col items-start">
          <span className="font-serif text-2xl tracking-wide text-ink">Prachha</span>
          <span className="text-[0.65rem] uppercase tracking-[0.3em] text-gold">Journal</span>
        </Link>
        <nav className="flex items-center gap-8 text-sm uppercase tracking-widest text-stone-600">
          <Link href="/" className="hover:text-gold transition-colors">Home</Link>
          <Link href="/posts" className="hover:text-gold transition-colors">Stories</Link>
          <Link href="/categories" className="hover:text-gold transition-colors">Topics</Link>
          <Link href="/authors" className="hover:text-gold transition-colors">Writers</Link>
        </nav>
      </div>
    </header>
  )
}