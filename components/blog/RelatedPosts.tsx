import Link from 'next/link'
import type { PostMeta } from '@/lib/posts'

interface Props {
  posts: PostMeta[]
}

export default function RelatedPosts({ posts }: Props) {
  if (posts.length === 0) return null

  return (
    <section style={{ marginTop: '3rem', paddingTop: '1.5rem', borderTop: '1px solid var(--color-border)' }}>
      <h3 style={{ fontSize: '0.7rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--color-text-muted)', marginBottom: '1rem' }}>
        Artículos relacionados
      </h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '0.75rem' }}>
        {posts.slice(0, 2).map(post => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            style={{ padding: '0.875rem', background: 'var(--color-surface)', borderRadius: 8, border: '1px solid var(--color-border)', textDecoration: 'none', display: 'block' }}
          >
            <p style={{ margin: '0 0 0.3rem', fontSize: '0.82rem', fontWeight: 700, color: 'var(--color-text)', lineHeight: 1.35 }}>{post.title}</p>
            <p style={{ margin: 0, fontSize: '0.68rem', color: 'var(--color-text-muted)' }}>{post.readTime} min · {post.category}</p>
          </Link>
        ))}
      </div>
    </section>
  )
}
