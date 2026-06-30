import { getAllCategories } from '@/lib/cosmic'
import CategoryCard from '@/components/CategoryCard'
import type { Category } from '@/types'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Topics — Prachha Journal',
  description: 'Browse stories by topic.',
}

export default async function CategoriesPage() {
  const categories: Category[] = await getAllCategories()

  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      <div className="text-center mb-16">
        <p className="text-xs uppercase tracking-[0.35em] text-gold mb-4">Explore</p>
        <h1 className="font-serif text-5xl text-ink">Topics</h1>
      </div>

      {categories.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {categories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      ) : (
        <p className="text-center text-stone-500">No topics yet.</p>
      )}
    </div>
  )
}