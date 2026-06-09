import Link from 'next/link'
import type React from 'react'

interface Props {
  currentPage: number
  totalPages: number
  basePath?: string
}

export default function Pagination({ currentPage, totalPages, basePath = '/blog/page' }: Props) {
  if (totalPages <= 1) return null

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1)

  return (
    <nav aria-label="Paginación" style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', marginTop: '3rem', flexWrap: 'wrap' }}>
      {currentPage > 1 && (
        <Link
          href={currentPage === 2 ? '/blog' : `${basePath}/${currentPage - 1}`}
          style={linkStyle(false)}
          rel="prev"
        >
          ← Anterior
        </Link>
      )}

      {pages.map(page => (
        <Link
          key={page}
          href={page === 1 ? '/blog' : `${basePath}/${page}`}
          style={linkStyle(page === currentPage)}
          aria-current={page === currentPage ? 'page' : undefined}
        >
          {page}
        </Link>
      ))}

      {currentPage < totalPages && (
        <Link
          href={`${basePath}/${currentPage + 1}`}
          style={linkStyle(false)}
          rel="next"
        >
          Siguiente →
        </Link>
      )}
    </nav>
  )
}

function linkStyle(active: boolean): React.CSSProperties {
  return {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 40,
    height: 40,
    padding: '0 0.75rem',
    borderRadius: 8,
    fontSize: '0.85rem',
    fontWeight: active ? 700 : 500,
    textDecoration: 'none',
    background: active ? 'var(--color-primary)' : 'var(--color-surface)',
    color: active ? '#fff' : 'var(--color-text-secondary)',
    border: `1px solid ${active ? 'var(--color-primary)' : 'var(--color-border)'}`,
  }
}
