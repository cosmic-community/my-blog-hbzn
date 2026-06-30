import Link from 'next/link'
import type { Post } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

interface PostCardProps {
  post: Post
  featured?: boolean
}

export default function PostCard({ post, featured = false }: PostCardProps) {
  const image = post.metadata?.featured_image
  const category = post.metadata?.category
  const author = post.metadata?.author
  const excerpt = getMetafieldValue(post.metadata?.excerpt)
  const title = getMetafieldValue(post.metadata?.title) || post.title

  return (
    <article className="group">
      <Link href={`/posts/${post.slug}`} className="block">
        <div className={`overflow-hidden rounded-lg bg-stone-100 ${featured ? 'aspect-[16/9]' : 'aspect-[4/3]'}`}>
          {image ? (
            <img
              src={`${image.imgix_url}?w=${featured ? 1200 : 700}&h=${featured ? 675 : 525}&fit=crop&auto=format,compress`}
              alt={title}
              width={featured ? 600 : 350}
              height={featured ? 338 : 263}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-stone-400 font-serif text-2xl">
              Prachha
            </div>
          )}
        </div>
      </Link>
      <div className="mt-5">
        {category && (
          <Link
            href={`/categories/${category.slug}`}
            className="text-xs uppercase tracking-[0.2em] text-gold hover:text-gold-dark transition-colors"
          >
            {getMetafieldValue(category.metadata?.name) || category.title}
          </Link>
        )}
        <Link href={`/posts/${post.slug}`}>
          <h3 className={`font-serif text-ink mt-2 leading-snug group-hover:text-gold transition-colors ${featured ? 'text-3xl' : 'text-xl'}`}>
            {title}
          </h3>
        </Link>
        {excerpt && (
          <p className="mt-3 text-stone-600 text-sm leading-relaxed line-clamp-2">
            {excerpt}
          </p>
        )}
        {author && (
          <p className="mt-4 text-xs uppercase tracking-widest text-stone-500">
            By {getMetafieldValue(author.metadata?.name) || author.title}
          </p>
        )}
      </div>
    </article>
  )
}