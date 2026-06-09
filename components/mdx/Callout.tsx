import type React from 'react'

interface Props {
  type?: 'tip' | 'warning' | 'info' | 'danger'
  children: React.ReactNode
}

const CONFIG = {
  tip: { label: 'TIP', bg: '#f0fdf4', border: '#22c55e', color: '#166534' },
  warning: { label: 'ADVERTENCIA', bg: '#fffbeb', border: '#f59e0b', color: '#92400e' },
  info: { label: 'NOTA', bg: '#eff6ff', border: '#3b82f6', color: '#1e40af' },
  danger: { label: 'IMPORTANTE', bg: '#fef2f2', border: '#ef4444', color: '#991b1b' },
}

export default function Callout({ type = 'tip', children }: Props) {
  const { label, bg, border, color } = CONFIG[type]
  return (
    <div style={{ background: bg, borderLeft: `3px solid ${border}`, borderRadius: '0 8px 8px 0', padding: '0.875rem 1rem', margin: '1.5rem 0' }}>
      <p style={{ margin: '0 0 0.35rem', fontSize: '0.65rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em', color }}>{label}</p>
      <div style={{ fontSize: '0.875rem', color, lineHeight: 1.6 }}>{children}</div>
    </div>
  )
}
