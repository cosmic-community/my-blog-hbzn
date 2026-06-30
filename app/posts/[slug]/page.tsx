// app/posts/[slug]/page.tsx
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getPostBySlug, getAllPosts, getMetafieldValue } from '@/lib/cosmic'
import type { Post } from '@/types'
import type { Metadata } from 'next'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const post = await getPostBySlug(slug)
  if (!post) {
    return { title: 'Story Not Found' }
  }
  const title = getMetafieldValue(post.metadata?.title) || post.title
  return {
    title: `${title} — Prachha Journal`,
    description: getMetafieldValue(post.metadata?.excerpt) || 'A story from the Prachha Journal.',
  }
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const post: Post | null = await getPostBySlug(slug)

  if (!post) {
    notFound()
  }

  const image = post.metadata?.featured_image
  const category = post.metadata?.category
  const author = post.metadata?.author
  const title = getMetafieldValue(post.metadata?.title) || post.title
  const content = getMetafieldValue(post.metadata?.content)
  const tags = post.metadata?.tags

  return (
    <article>
      {/* Hero */}
      <div className="max-w-3xl mx-auto px-6 pt-16 text-center">
        {category && (
          <Link
            href={`/categories/${category.slug}`}
            className="text-xs uppercase tracking-[0.3em] text-gold hover:text-gold-dark transition-colors"
          >
            {getMetafieldValue(category.metadata?.name) || category.title}
          </Link>
        )}
        <h1 className="font-serif text-4xl md:text-5xl text-ink mt-5 leading-tight text-balance">
          {title}
        </h1>
        {author && (
          <Link
            href={`/authors/${author.slug}`}
            className="inline-flex items-center gap-3 mt-8 group"
          >
            {author.metadata?.avatar && (
              <img
                src={`${author.metadata.avatar.imgix_url}?w=80&h=80&fit=crop&auto=format,compress`}
                alt={getMetafieldValue(author.metadata?.name) || author.title}
                width={40}
                height={40}
                className="w-10 h-10 rounded-full object-cover"
              />
            )}
            <span className="text-sm uppercase tracking-widest text-stone-600 group-hover:text-gold transition-colors">
              {getMetafieldValue(author.metadata?.name) || author.title}
            </span>
          </Link>
        )}
      </div>

      {/* Featured Image */}
      {image && (
        <div className="max-w-5xl mx-auto px-6 mt-12">
          <div className="overflow-hidden rounded-lg aspect-[16/9] bg-stone-100">
            <img
              src={`${image.imgix_url}?w=1600&h=900&fit=crop&auto=format,compress`}
              alt={title}
              width={800}
              height={450}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      )}

      {/* Content */}
      <div className="max-w-3xl mx-auto px-6 py-16">
        {content ? (
          <div
            className="prose prose-stone prose-lg max-w-none prose-headings:font-serif prose-headings:text-ink prose-a:text-gold prose-a:no-underline hover:prose-a:underline"
            dangerouslySetInnerHTML={{ __html: content }}
          />
        ) : (
          <p className="text-stone-500">This story has no content yet.</p>
        )}

        {tags && Array.isArray(tags) && tags.length > 0 && (
          <div className="mt-12 pt-8 border-t border-stone-200 flex flex-wrap gap-3">
            {tags.map((tag, idx) => (
              <span
                key={idx}
                className="text-xs uppercase tracking-widest px-3 py-1.5 bg-stone-100 text-stone-600 rounded-full"
              >
                {getMetafieldValue(tag)}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Back link */}
      <div className="max-w-3xl mx-auto px-6 pb-16 text-center">
        <Link href="/posts" className="text-sm uppercase tracking-widest text-gold hover:text-gold-dark transition-colors">
          ← Back to all stories
        </Link>
      </div>
    </article>
  )
}

export async function generateStaticParams() {
  const posts = await getAllPosts()
  return posts.map((post) => ({ slug: post.slug }))
}