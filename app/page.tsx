import Link from 'next/link'
import { getAllPosts, getAllCategories } from '@/lib/cosmic'
import PostCard from '@/components/PostCard'
import CategoryCard from '@/components/CategoryCard'
import type { Post, Category } from '@/types'

export default async function HomePage() {
  const posts: Post[] = await getAllPosts()
  const categories: Category[] = await getAllCategories()

  const featuredPost = posts[0]
  const recentPosts = posts.slice(1, 7)

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-b from-stone-50 to-cream">
        <div className="max-w-4xl mx-auto px-6 py-24 text-center">
          <p className="text-xs uppercase tracking-[0.35em] text-gold mb-6">The Prachha Journal</p>
          <h1 className="font-serif text-5xl md:text-6xl leading-tight text-ink text-balance">
            Stories of Craft, Artistry &amp; Timeless Elegance
          </h1>
          <p className="mt-6 text-lg text-stone-600 max-w-2xl mx-auto leading-relaxed">
            A curated journal exploring the beauty of fine craftsmanship, the makers behind it,
            and the inspiration that brings every creation to life.
          </p>
          <Link
            href="/posts"
            className="inline-block mt-10 px-8 py-3 bg-ink text-cream text-sm uppercase tracking-widest hover:bg-gold transition-colors rounded-sm"
          >
            Explore Stories
          </Link>
        </div>
      </section>

      {/* Featured Post */}
      {featuredPost && (
        <section className="max-w-6xl mx-auto px-6 py-16">
          <div className="flex items-center gap-4 mb-10">
            <span className="text-xs uppercase tracking-[0.3em] text-gold">Featured</span>
            <span className="flex-1 h-px bg-stone-200" />
          </div>
          <PostCard post={featuredPost} featured />
        </section>
      )}

      {/* Recent Posts */}
      {recentPosts.length > 0 && (
        <section className="max-w-6xl mx-auto px-6 py-16">
          <div className="flex items-center justify-between mb-10">
            <h2 className="font-serif text-3xl text-ink">Latest Stories</h2>
            <Link href="/posts" className="text-sm uppercase tracking-widest text-gold hover:text-gold-dark transition-colors">
              View All
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {recentPosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        </section>
      )}

      {/* Categories */}
      {categories.length > 0 && (
        <section className="bg-stone-50 py-20">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-12">
              <p className="text-xs uppercase tracking-[0.3em] text-gold mb-3">Explore</p>
              <h2 className="font-serif text-3xl text-ink">Browse by Topic</h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {categories.map((category) => (
                <CategoryCard key={category.id} category={category} />
              ))}
            </div>
          </div>
        </section>
      )}

      {posts.length === 0 && (
        <div className="max-w-4xl mx-auto px-6 py-24 text-center">
          <p className="text-stone-500">No stories published yet. Check back soon.</p>
        </div>
      )}
    </div>
  )
}