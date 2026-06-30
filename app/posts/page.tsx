import { getAllPosts } from '@/lib/cosmic'
import PostCard from '@/components/PostCard'
import type { Post } from '@/types'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'All Stories — Prachha Journal',
  description: 'Browse all stories from the Prachha Journal.',
}

export default async function PostsPage() {
  const posts: Post[] = await getAllPosts()

  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      <div className="text-center mb-16">
        <p className="text-xs uppercase tracking-[0.35em] text-gold mb-4">The Archive</p>
        <h1 className="font-serif text-5xl text-ink">All Stories</h1>
      </div>

      {posts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      ) : (
        <p className="text-center text-stone-500">No stories published yet.</p>
      )}
    </div>
  )
}