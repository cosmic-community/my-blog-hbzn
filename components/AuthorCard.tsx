import Link from 'next/link'
import type { Author } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function AuthorCard({ author }: { author: Author }) {
  const avatar = author.metadata?.avatar
  const name = getMetafieldValue(author.metadata?.name) || author.title
  const role = getMetafieldValue(author.metadata?.role)
  const bio = getMetafieldValue(author.metadata?.bio)

  return (
    <Link href={`/authors/${author.slug}`} className="group block text-center">
      <div className="mx-auto w-28 h-28 overflow-hidden rounded-full bg-stone-100 ring-2 ring-stone-200 group-hover:ring-gold transition-colors">
        {avatar ? (
          <img
            src={`${avatar.imgix_url}?w=224&h=224&fit=crop&auto=format,compress`}
            alt={name}
            width={112}
            height={112}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-stone-400 font-serif text-2xl">
            {name.charAt(0)}
          </div>
        )}
      </div>
      <h3 className="mt-4 font-serif text-xl text-ink group-hover:text-gold transition-colors">{name}</h3>
      {role && <p className="text-xs uppercase tracking-widest text-gold mt-1">{role}</p>}
      {bio && <p className="mt-3 text-stone-600 text-sm leading-relaxed line-clamp-3 px-2">{bio}</p>}
    </Link>
  )
}