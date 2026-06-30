import Link from 'next/link'
import type { Category } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function CategoryCard({ category }: { category: Category }) {
  const image = category.metadata?.image
  const name = getMetafieldValue(category.metadata?.name) || category.title
  const description = getMetafieldValue(category.metadata?.description)

  return (
    <Link href={`/categories/${category.slug}`} className="group block">
      <div className="relative overflow-hidden rounded-lg aspect-[4/5] bg-stone-100">
        {image ? (
          <img
            src={`${image.imgix_url}?w=600&h=750&fit=crop&auto=format,compress`}
            alt={name}
            width={300}
            height={375}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-stone-400 font-serif text-xl">
            {name}
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <h3 className="font-serif text-2xl text-cream">{name}</h3>
          {description && (
            <p className="mt-1 text-cream/80 text-sm line-clamp-2">{description}</p>
          )}
        </div>
      </div>
    </Link>
  )
}