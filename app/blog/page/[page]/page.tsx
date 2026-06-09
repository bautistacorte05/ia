import { getPaginatedPosts, getAllPosts } from '@/lib/posts'
import PostCard from '@/components/blog/PostCard'
import Pagination from '@/components/blog/Pagination'
import AdLeaderboard from '@/components/ads/AdLeaderboard'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'

const PER_PAGE = 9

export async function generateStaticParams() {
  const total = getAllPosts().length
  const totalPages = Math.ceil(total / PER_PAGE)
  return Array.from({ length: totalPages - 1 }, (_, i) => ({ page: String(i + 2) }))
}

export async function generateMetadata({ params }: { params: Promise<{ page: string }> }): Promise<Metadata> {
  const { page } = await params
  return {
    title: `Blog — Página ${page}`,
    description: `Artículos de tecnología, IA y software — página ${page}.`,
    alternates: { canonical: `${process.env.NEXT_PUBLIC_SITE_URL}/blog/page/${page}` },
  }
}

export default async function BlogPageN({ params }: { params: Promise<{ page: string }> }) {
  const { page } = await params
  const pageNum = parseInt(page, 10)

  if (isNaN(pageNum) || pageNum < 2) notFound()

  const { posts, totalPages } = getPaginatedPosts(pageNum, PER_PAGE)

  if (posts.length === 0) notFound()

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: '2rem 1.5rem' }}>
      <h1 style={{ fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', fontWeight: 900, marginBottom: '0.5rem' }}>Todos los artículos</h1>
      <p style={{ color: 'var(--color-text-muted)', marginBottom: '1.5rem' }}>Página {pageNum} de {totalPages}</p>

      <AdLeaderboard />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', marginTop: '1.5rem' }}>
        {posts.map(post => <PostCard key={post.slug} post={post} variant="medium" />)}
      </div>

      <Pagination currentPage={pageNum} totalPages={totalPages} />

      <style>{`@media(max-width:768px){div[style*="repeat(3"]{grid-template-columns:1fr!important}}`}</style>
    </div>
  )
}
