import { getPaginatedPosts } from '@/lib/posts'
import PostCard from '@/components/blog/PostCard'
import Pagination from '@/components/blog/Pagination'
import AdLeaderboard from '@/components/ads/AdLeaderboard'
import { generatePageMetadata } from '@/lib/metadata'

export const metadata = generatePageMetadata(
  'Blog — Todos los artículos',
  'Explorá todos los artículos de tecnología, IA y software.',
  '/blog'
)

const PER_PAGE = 9

export default function BlogPage() {
  const { posts, totalPages } = getPaginatedPosts(1, PER_PAGE)

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: '2rem 1.5rem' }}>
      <h1 style={{ fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', fontWeight: 900, marginBottom: '0.5rem' }}>Todos los artículos</h1>
      <p style={{ color: 'var(--color-text-muted)', marginBottom: '1.5rem' }}>Tecnología, IA, software y herramientas para developers</p>

      <AdLeaderboard />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', marginTop: '1.5rem' }}>
        {posts.map(post => <PostCard key={post.slug} post={post} variant="medium" />)}
      </div>

      <Pagination currentPage={1} totalPages={totalPages} />

      <style>{`@media(max-width:768px){div[style*="repeat(3"]{grid-template-columns:1fr!important}}`}</style>
    </div>
  )
}
