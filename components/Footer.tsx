import Link from 'next/link'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="bg-ink text-cream mt-24">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <h3 className="font-serif text-2xl mb-3">Prachha Journal</h3>
            <p className="text-stone-300 text-sm leading-relaxed max-w-xs">
              Stories of craft, artistry, and timeless elegance — curated with care for the curious mind.
            </p>
          </div>
          <div>
            <h4 className="text-xs uppercase tracking-[0.25em] text-gold mb-4">Explore</h4>
            <ul className="space-y-2 text-sm text-stone-300">
              <li><Link href="/posts" className="hover:text-gold transition-colors">All Stories</Link></li>
              <li><Link href="/categories" className="hover:text-gold transition-colors">Topics</Link></li>
              <li><Link href="/authors" className="hover:text-gold transition-colors">Writers</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs uppercase tracking-[0.25em] text-gold mb-4">Stay Connected</h4>
            <p className="text-stone-300 text-sm leading-relaxed">
              Join our community and never miss a new story.
            </p>
          </div>
        </div>
        <div className="border-t border-stone-700 mt-12 pt-8 text-center text-xs text-stone-400">
          © {year} Prachha Journal. Crafted with care.
        </div>
      </div>
    </footer>
  )
}