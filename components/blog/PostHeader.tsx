import Link from 'next/link'
import type { PostMeta } from '@/lib/posts'

interface Props {
  post: PostMeta
}

const CATEGORY_COLORS: Record<string, string> = {
  ia: '#7c3aed',
  software: '#4f46e5',
  reviews: '#0ea5e9',
  herramientas: '#059669',
  tutoriales: '#d97706',
}

export default function PostHeader({ post }: Props) {
  const color = CATEGORY_COLORS[post.category] ?? 'var(--color-primary)'

  return (
    <div>
      <nav style={{ fontSize: '0.72rem', color: 'var(--color-text-muted)', marginBottom: '1rem', display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
        <Link href="/" style={{ color: 'var(--color-primary)', textDecoration: 'none' }}>Inicio</Link>
        <span>/</span>
        <Link href={`/categoria/${post.category}`} style={{ color: 'var(--color-primary)', textDecoration: 'none', textTransform: 'capitalize' }}>{post.category}</Link>
        <span>/</span>
        <span style={{ maxWidth: 300, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{post.title}</span>
      </nav>

      <span style={{ background: color, color: '#fff', fontSize: '0.65rem', fontWeight: 700, padding: '3px 10px', borderRadius: 99, display: 'inline-block', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.75rem' }}>
        {post.category}
      </span>
      <h1 style={{ fontSize: 'clamp(1.5rem, 4vw, 2.25rem)', fontWeight: 900, color: 'var(--color-text)', lineHeight: 1.15, marginBottom: '1rem', letterSpacing: '-0.02em' }}>
        {post.title}
      </h1>

      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.75rem', color: 'var(--color-text-muted)', paddingBottom: '1.25rem', borderBottom: '1px solid var(--color-border)', flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <div style={{ width: 28, height: 28, borderRadius: '50%', background: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '0.7rem', fontWeight: 700 }}>
            {(process.env.NEXT_PUBLIC_SITE_NAME ?? 'B')[0]}
          </div>
          <span style={{ color: 'var(--color-text-secondary)', fontWeight: 600 }}>{process.env.NEXT_PUBLIC_SITE_NAME ?? 'ByteHub'} Editorial</span>
        </div>
        <span>·</span>
        <time dateTime={post.date}>{new Date(post.date).toLocaleDateString('es-AR', { year: 'numeric', month: 'long', day: 'numeric' })}</time>
        <span>·</span>
        <span>{post.readTime} min de lectura</span>
      </div>
    </div>
  )
}
