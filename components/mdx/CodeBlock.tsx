import type React from 'react'

interface Props {
  children: React.ReactNode
  className?: string
}

export default function CodeBlock({ children, className }: Props) {
  const language = className?.replace('language-', '') ?? ''
  return (
    <div style={{ position: 'relative', margin: '1.5rem 0' }}>
      {language && (
        <span style={{ position: 'absolute', top: '0.5rem', right: '0.75rem', fontSize: '0.65rem', color: '#6b7280', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          {language}
        </span>
      )}
      <pre className={className} style={{ background: '#1e1e2e', borderRadius: 8, padding: '1.25rem', overflowX: 'auto', margin: 0 }}>
        <code style={{ fontSize: '0.875rem', color: '#cdd6f4', fontFamily: 'monospace' }}>{children}</code>
      </pre>
    </div>
  )
}
