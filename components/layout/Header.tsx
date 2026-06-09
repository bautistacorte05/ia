'use client'

import Link from 'next/link'
import { useState } from 'react'
import MobileMenu from './MobileMenu'

const CATEGORIES = [
  { label: 'IA', href: '/categoria/ia' },
  { label: 'Software', href: '/categoria/software' },
  { label: 'Reviews', href: '/categoria/reviews' },
  { label: 'Herramientas', href: '/categoria/herramientas' },
  { label: 'Tutoriales', href: '/categoria/tutoriales' },
]

const SITE_NAME = process.env.NEXT_PUBLIC_SITE_NAME ?? 'ByteHub'
const prefix = SITE_NAME.slice(0, -3)
const suffix = SITE_NAME.slice(-3)

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header style={{ background: '#fff', borderBottom: '2px solid var(--color-primary)', position: 'sticky', top: 0, zIndex: 50 }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 1.5rem', height: 60, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Link href="/" style={{ textDecoration: 'none' }}>
          <span style={{ fontFamily: 'var(--font-heading)', fontSize: '1.25rem', fontWeight: 900, color: 'var(--color-text)', letterSpacing: '-0.02em' }}>
            {prefix}<span style={{ color: 'var(--color-primary)' }}>{suffix}</span>
          </span>
        </Link>

        <nav style={{ display: 'flex', gap: '1.5rem' }} aria-label="Categorías" className="hidden-mobile">
          {CATEGORIES.map(cat => (
            <Link
              key={cat.href}
              href={cat.href}
              style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-text-secondary)', textDecoration: 'none', letterSpacing: '0.03em' }}
            >
              {cat.label}
            </Link>
          ))}
        </nav>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <Link
            href="/blog"
            style={{ background: 'var(--color-primary)', color: '#fff', fontSize: '0.75rem', fontWeight: 700, padding: '6px 14px', borderRadius: 6, textDecoration: 'none' }}
          >
            Ver todo
          </Link>
          <button
            onClick={() => setMenuOpen(true)}
            aria-label="Abrir menú"
            style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4, display: 'none' }}
            className="show-mobile"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
        </div>
      </div>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} categories={CATEGORIES} />

      <style>{`
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: block !important; }
        }
      `}</style>
    </header>
  )
}
