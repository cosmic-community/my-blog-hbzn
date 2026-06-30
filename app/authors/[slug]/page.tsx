// app/authors/[slug]/page.tsx
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getAuthorBySlug, getPostsByAuthor, getAllAuthors, getMetafieldValue } from '@/lib/cosmic'
import PostCard from '@/components/PostCard'
import type { Author, Post } from '@/types'
import type { Metadata } from 'next'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const author = await getAuthorBySlug(slug)
  if (!author) {
    return { title: 'Writer Not Found' }
  }
  const name = getMetafieldValue(author.metadata?.name) || author.title
  return {
    title: `${name} — Prachha Journal`,
    description: getMetafieldValue(author.metadata?.bio) || `Stories by ${name}.`,
  }
}

export default async function AuthorPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const author: Author | null = await getAuthorBySlug(slug)

  if (!author) {
    notFound()
  }

  const posts: Post[] = await getPostsByAuthor(author.id)
  const name = getMetafieldValue(author.metadata?.name) || author.title
  const role = getMetafieldValue(author.metadata?.role)
  const bio = getMetafieldValue(author.metadata?.bio)
  const avatar = author.metadata?.avatar

  return (
    <div>
      {/* Author header */}
      <section className="bg-stone-50 py-20">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <div className="mx-auto w-32 h-32 overflow-hidden rounded-full bg-stone-100 ring-2 ring-gold">
            {avatar ? (
              <img
                src={`${avatar.imgix_url}?w=256&h=256&fit=crop&auto=format,compress`}
                alt={name}
                width={128}
                height={128}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-stone-400 font-serif text-3xl">
                {name.charAt(0)}
              </div>
            )}
          </div>
          <h1 className="font-serif text-4xl text-ink mt-6">{name}</h1>
          {role && <p className="text-xs uppercase tracking-[0.25em] text-gold mt-2">{role}</p>}
          {bio && <p className="mt-6 text-stone-600 leading-relaxed">{bio}</p>}
        </div>
      </section>

      {/* Author's posts */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="font-serif text-3xl text-ink mb-10 text-center">Stories by {name}</h2>
        {posts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <p className="text-center text-stone-500">No stories by this writer yet.</p>
        )}
        <div className="text-center mt-16">
          <Link href="/authors" className="text-sm uppercase tracking-widest text-gold hover:text-gold-dark transition-colors">
            ← All writers
          </Link>
        </div>
      </section>
    </div>
  )
}

export async function generateStaticParams() {
  const authors = await getAllAuthors()
  return authors.map((author) => ({ slug: author.slug }))
}