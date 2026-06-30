// app/categories/[slug]/page.tsx
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getCategoryBySlug, getPostsByCategory, getAllCategories, getMetafieldValue } from '@/lib/cosmic'
import PostCard from '@/components/PostCard'
import type { Category, Post } from '@/types'
import type { Metadata } from 'next'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const category = await getCategoryBySlug(slug)
  if (!category) {
    return { title: 'Topic Not Found' }
  }
  const name = getMetafieldValue(category.metadata?.name) || category.title
  return {
    title: `${name} — Prachha Journal`,
    description: getMetafieldValue(category.metadata?.description) || `Stories about ${name}.`,
  }
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const category: Category | null = await getCategoryBySlug(slug)

  if (!category) {
    notFound()
  }

  const posts: Post[] = await getPostsByCategory(category.id)
  const name = getMetafieldValue(category.metadata?.name) || category.title
  const description = getMetafieldValue(category.metadata?.description)

  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      <div className="text-center mb-16">
        <p className="text-xs uppercase tracking-[0.35em] text-gold mb-4">Topic</p>
        <h1 className="font-serif text-5xl text-ink">{name}</h1>
        {description && (
          <p className="mt-5 text-stone-600 max-w-2xl mx-auto leading-relaxed">{description}</p>
        )}
      </div>

      {posts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      ) : (
        <p className="text-center text-stone-500">No stories in this topic yet.</p>
      )}

      <div className="text-center mt-16">
        <Link href="/categories" className="text-sm uppercase tracking-widest text-gold hover:text-gold-dark transition-colors">
          ← All topics
        </Link>
      </div>
    </div>
  )
}

export async function generateStaticParams() {
  const categories = await getAllCategories()
  return categories.map((category) => ({ slug: category.slug }))
}