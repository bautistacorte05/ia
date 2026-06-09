import { getPostsByCategory } from '@/lib/posts'
import PostCard from '@/components/blog/PostCard'
import AdLeaderboard from '@/components/ads/AdLeaderboard'
import { generatePageMetadata } from '@/lib/metadata'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'

const CATEGORIES = ['ia', 'software', 'reviews', 'herramientas', 'tutoriales']

export function generateStaticParams() {
  return CATEGORIES.map(cat => ({ cat }))
}

export async function generateMetadata({ params }: { params: Promise<{ cat: string }> }): Promise<Metadata> {
  const { cat } = await params
  const label = cat.charAt(0).toUpperCase() + cat.slice(1)
  return generatePageMetadata(
    `${label} — Artículos`,
    `Todos los artículos de ${label} en español.`,
    `/categoria/${cat}`
  )
}

export default async function CategoryPage({ params }: { params: Promise<{ cat: string }> }) {
  const { cat } = await params

  if (!CATEGORIES.includes(cat)) notFound()

  const posts = getPostsByCategory(cat)
  const label = cat.charAt(0).toUpperCase() + cat.slice(1)

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: '2rem 1.5rem' }}>
      <div style={{ marginBottom: '1.5rem' }}>
        <span style={{ background: 'var(--color-primary-bg)', color: 'var(--color-primary)', fontSize: '0.7rem', fontWeight: 700, padding: '4px 12px', borderRadius: 99 }}>
          Categoría
        </span>
        <h1 style={{ fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', fontWeight: 900, marginTop: '0.5rem', marginBottom: '0.25rem' }}>
          {label}
        </h1>
        <p style={{ color: 'var(--color-text-muted)' }}>{posts.length} artículo{posts.length !== 1 ? 's' : ''}</p>
      </div>

      <AdLeaderboard />

      {posts.length === 0 ? (
        <p style={{ color: 'var(--color-text-muted)', marginTop: '2rem' }}>Próximamente artículos en esta categoría.</p>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', marginTop: '1.5rem' }}>
          {posts.map(post => <PostCard key={post.slug} post={post} variant="medium" />)}
        </div>
      )}

      <style>{`@media(max-width:768px){div[style*="repeat(3"]{grid-template-columns:1fr!important}}`}</style>
    </div>
  )
}
