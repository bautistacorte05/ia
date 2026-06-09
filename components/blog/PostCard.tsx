'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import type { PostMeta } from '@/lib/posts'

interface Props {
  post: PostMeta
  variant?: 'large' | 'medium' | 'list'
}

const CATEGORY_COLORS: Record<string, string> = {
  ia: '#7c3aed',
  software: '#4f46e5',
  reviews: '#0ea5e9',
  herramientas: '#059669',
  tutoriales: '#d97706',
}

export default function PostCard({ post, variant = 'medium' }: Props) {
  const color = CATEGORY_COLORS[post.category] ?? 'var(--color-primary)'
  const isLarge = variant === 'large'
  const isList = variant === 'list'

  if (isList) {
    return (
      <motion.div whileHover={{ x: 4 }} transition={{ duration: 0.15 }}>
        <Link href={`/blog/${post.slug}`} style={{ display: 'flex', gap: '0.75rem', padding: '0.75rem', background: 'var(--color-surface)', borderRadius: 8, border: '1px solid var(--color-border)', textDecoration: 'none', alignItems: 'center' }}>
          <div style={{ width: 56, height: 56, borderRadius: 6, background: 'var(--color-primary-bg)', flexShrink: 0, overflow: 'hidden', position: 'relative' }}>
            {post.image && <Image src={post.image} alt={post.title} fill style={{ objectFit: 'cover' }} />}
          </div>
          <div>
            <p style={{ margin: 0, fontSize: '0.82rem', fontWeight: 700, color: 'var(--color-text)', lineHeight: 1.35 }}>{post.title}</p>
            <p style={{ margin: '0.2rem 0 0', fontSize: '0.68rem', color: 'var(--color-text-muted)' }}>{post.readTime} min · {post.date}</p>
          </div>
        </Link>
      </motion.div>
    )
  }

  return (
    <motion.div
      whileHover={{ scale: 1.02, boxShadow: '0 8px 24px rgba(124,58,237,0.12)' }}
      transition={{ duration: 0.2 }}
      style={{ background: 'var(--color-surface)', borderRadius: 10, overflow: 'hidden', border: '1px solid var(--color-border)' }}
    >
      <Link href={`/blog/${post.slug}`} style={{ textDecoration: 'none', display: 'block' }}>
        <div style={{ position: 'relative', height: isLarge ? 180 : 110, background: 'var(--color-primary-bg)', overflow: 'hidden' }}>
          {post.image && <Image src={post.image} alt={post.title} fill style={{ objectFit: 'cover' }} />}
        </div>

        <div style={{ padding: isLarge ? '1rem' : '0.75rem' }}>
          <span style={{ background: color, color: '#fff', fontSize: '0.6rem', fontWeight: 700, padding: '2px 8px', borderRadius: 99, display: 'inline-block', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.4rem' }}>
            {post.category}
          </span>
          <h3 style={{ margin: 0, fontSize: isLarge ? '1rem' : '0.82rem', fontWeight: 700, color: 'var(--color-text)', lineHeight: 1.3, marginBottom: '0.3rem' }}>
            {post.title}
          </h3>
          {isLarge && (
            <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--color-text-muted)', lineHeight: 1.5, marginBottom: '0.4rem' }}>
              {post.description}
            </p>
          )}
          <p style={{ margin: 0, fontSize: '0.65rem', color: 'var(--color-text-muted)' }}>
            {post.readTime} min · {post.date}
          </p>
        </div>
      </Link>
    </motion.div>
  )
}
