import { getAllAuthors } from '@/lib/cosmic'
import AuthorCard from '@/components/AuthorCard'
import type { Author } from '@/types'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Writers — Prachha Journal',
  description: 'Meet the writers behind our stories.',
}

export default async function AuthorsPage() {
  const authors: Author[] = await getAllAuthors()

  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      <div className="text-center mb-16">
        <p className="text-xs uppercase tracking-[0.35em] text-gold mb-4">Our Community</p>
        <h1 className="font-serif text-5xl text-ink">Writers</h1>
      </div>

      {authors.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
          {authors.map((author) => (
            <AuthorCard key={author.id} author={author} />
          ))}
        </div>
      ) : (
        <p className="text-center text-stone-500">No writers yet.</p>
      )}
    </div>
  )
}