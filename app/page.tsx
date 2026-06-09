import { getAllPosts, getFeaturedPost, getPaginatedPosts } from '@/lib/posts'
import PostGrid from '@/components/blog/PostGrid'
import PostCard from '@/components/blog/PostCard'
import AdLeaderboard from '@/components/ads/AdLeaderboard'
import AdSidebar from '@/components/ads/AdSidebar'
import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: process.env.NEXT_PUBLIC_SITE_NAME,
  description: 'El mejor blog de tecnología, IA y software en español. Reviews, tutoriales y herramientas para developers.',
}

export default function HomePage() {
  const featured = getFeaturedPost()
  const { posts: recent } = getPaginatedPosts(1, 6)
  const morePosts = getAllPosts().slice(6, 12)

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 1.5rem' }}>

      {featured && (
        <section style={{ background: 'linear-gradient(135deg, var(--color-primary) 0%, var(--color-accent-2) 100%)', borderRadius: 12, padding: '2.5rem 2rem', color: '#fff', marginTop: '2rem', marginBottom: '1.5rem' }}>
          <p style={{ margin: '0 0 0.5rem', fontSize: '0.65rem', fontWeight: 800, letterSpacing: '0.15em', opacity: 0.8 }}>ARTÍCULO DESTACADO</p>
          <h1 style={{ margin: '0 0 1rem', fontSize: 'clamp(1.4rem, 3vw, 2rem)', fontWeight: 900, lineHeight: 1.15, maxWidth: 600 }}>
            <Link href={`/blog/${featured.slug}`} style={{ color: '#fff', textDecoration: 'none' }}>
              {featured.title}
            </Link>
          </h1>
          <div style={{ display: 'flex', gap: '0.75rem', fontSize: '0.75rem', opacity: 0.85, flexWrap: 'wrap' }}>
            <span style={{ background: 'rgba(255,255,255,0.2)', padding: '2px 10px', borderRadius: 99 }}>{featured.category}</span>
            <span>{featured.readTime} min de lectura</span>
            <span>·</span>
            <time>{new Date(featured.date).toLocaleDateString('es-AR', { year: 'numeric', month: 'long', day: 'numeric' })}</time>
          </div>
        </section>
      )}

      <AdLeaderboard />

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: '2rem', marginTop: '1.5rem' }}>

        <div>
          <h2 style={{ fontSize: '0.65rem', fontWeight: 800, letterSpacing: '0.12em', color: 'var(--color-text-muted)', marginBottom: '1rem', paddingBottom: '0.5rem', borderBottom: '2px solid var(--color-primary)', textTransform: 'uppercase' }}>
            Lo más reciente
          </h2>
          <PostGrid posts={recent.slice(0, 3)} />

          {morePosts.length > 0 && (
            <div style={{ marginTop: '2rem' }}>
              <h2 style={{ fontSize: '0.65rem', fontWeight: 800, letterSpacing: '0.12em', color: 'var(--color-text-muted)', marginBottom: '1rem', paddingBottom: '0.5rem', borderBottom: '1px solid var(--color-border)', textTransform: 'uppercase' }}>
                Más artículos
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {morePosts.map(post => <PostCard key={post.slug} post={post} variant="list" />)}
              </div>
            </div>
          )}
        </div>

        <aside>
          <h2 style={{ fontSize: '0.65rem', fontWeight: 800, letterSpacing: '0.12em', color: 'var(--color-text-muted)', marginBottom: '1rem', paddingBottom: '0.5rem', borderBottom: '1px solid var(--color-border)', textTransform: 'uppercase' }}>
            Categorías
          </h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.5rem' }}>
            {['ia', 'software', 'reviews', 'herramientas', 'tutoriales'].map(cat => (
              <Link key={cat} href={`/categoria/${cat}`} style={{ background: 'var(--color-primary-bg)', color: 'var(--color-primary)', fontSize: '0.75rem', fontWeight: 700, padding: '4px 12px', borderRadius: 99, textDecoration: 'none', textTransform: 'capitalize' }}>
                {cat}
              </Link>
            ))}
          </div>
          <AdSidebar size="300x250" />
        </aside>
      </div>

      <style>{`
        @media (max-width: 900px) {
          div[style*="300px"] { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  )
}
