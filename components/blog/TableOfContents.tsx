'use client'

import { useEffect, useState } from 'react'

interface Heading {
  id: string
  text: string
  level: number
}

interface Props {
  headings: Heading[]
}

export default function TableOfContents({ headings }: Props) {
  const [active, setActive] = useState<string>('')

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-80px 0px -70% 0px' }
    )

    headings.forEach(h => {
      const el = document.getElementById(h.id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [headings])

  if (headings.length === 0) return null

  return (
    <nav aria-label="Tabla de contenidos" style={{ background: '#fff', border: '1px solid var(--color-border)', borderRadius: 10, padding: '1rem' }}>
      <p style={{ margin: '0 0 0.75rem', fontSize: '0.65rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--color-text-muted)' }}>
        Contenido
      </p>
      <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
        {headings.map(h => (
          <li key={h.id} style={{ paddingLeft: h.level === 3 ? '0.75rem' : 0 }}>
            <a
              href={`#${h.id}`}
              style={{
                fontSize: '0.75rem',
                color: active === h.id ? 'var(--color-primary)' : 'var(--color-text-secondary)',
                textDecoration: 'none',
                fontWeight: active === h.id ? 700 : 400,
                transition: 'color 0.15s',
              }}
            >
              {h.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
