import Link from 'next/link'

const SITE_NAME = process.env.NEXT_PUBLIC_SITE_NAME ?? 'ByteHub'
const prefix = SITE_NAME.slice(0, -3)
const suffix = SITE_NAME.slice(-3)

export default function Footer() {
  return (
    <footer style={{ background: 'var(--color-footer-bg)', color: 'var(--color-footer-text)', marginTop: '4rem' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '2rem 1.5rem', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
        <Link href="/" style={{ textDecoration: 'none' }}>
          <span style={{ fontFamily: 'var(--font-heading)', fontSize: '1.1rem', fontWeight: 900, color: '#fff' }}>
            {prefix}<span style={{ color: 'var(--color-primary-light)' }}>{suffix}</span>
          </span>
        </Link>

        <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
          {[
            { label: 'Sobre nosotros', href: '/sobre-nosotros' },
            { label: 'Privacidad', href: '/privacidad' },
            { label: 'Contacto', href: '/contacto' },
            { label: 'Blog', href: '/blog' },
          ].map(link => (
            <Link key={link.href} href={link.href} style={{ fontSize: '0.8rem', color: '#9ca3af', textDecoration: 'none' }}>
              {link.label}
            </Link>
          ))}
        </div>

        <p style={{ fontSize: '0.75rem', color: '#6b7280', margin: 0 }}>
          © {new Date().getFullYear()} {SITE_NAME} · Blog de tecnología en español
        </p>
      </div>
    </footer>
  )
}
