'use client'

import Link from 'next/link'
import { useEffect } from 'react'

interface Props {
  open: boolean
  onClose: () => void
  categories: { label: string; href: string }[]
}

export default function MobileMenu({ open, onClose, categories }: Props) {
  useEffect(() => {
    if (open) document.body.style.overflow = 'hidden'
    else document.body.style.overflow = ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  if (!open) return null

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 100, background: 'rgba(0,0,0,0.5)' }} onClick={onClose}>
      <nav
        style={{ position: 'absolute', top: 0, right: 0, bottom: 0, width: 280, background: '#fff', padding: '2rem 1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}
        onClick={e => e.stopPropagation()}
      >
        <button onClick={onClose} style={{ alignSelf: 'flex-end', background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.5rem' }}>✕</button>
        {categories.map(cat => (
          <Link
            key={cat.href}
            href={cat.href}
            onClick={onClose}
            style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--color-text)', textDecoration: 'none', padding: '0.5rem 0', borderBottom: '1px solid var(--color-border)' }}
          >
            {cat.label}
          </Link>
        ))}
        <Link href="/blog" onClick={onClose} style={{ marginTop: '1rem', background: 'var(--color-primary)', color: '#fff', textAlign: 'center', padding: '0.75rem', borderRadius: 8, textDecoration: 'none', fontWeight: 700 }}>
          Ver todos los artículos
        </Link>
      </nav>
    </div>
  )
}
