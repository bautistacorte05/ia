'use client'

import { useEffect } from 'react'
import type React from 'react'

interface Props {
  slot: string
  format?: 'auto' | 'rectangle' | 'horizontal' | 'vertical'
  fullWidthResponsive?: boolean
  style?: React.CSSProperties
}

declare global {
  interface Window {
    adsbygoogle: unknown[]
  }
}

export default function AdUnit({ slot, format = 'auto', fullWidthResponsive = true, style }: Props) {
  const adsenseId = process.env.NEXT_PUBLIC_ADSENSE_ID
  const isProd = process.env.NODE_ENV === 'production'

  useEffect(() => {
    if (!isProd || !adsenseId || adsenseId === 'ca-pub-XXXXXXXXXX') return
    try {
      window.adsbygoogle = window.adsbygoogle || []
      window.adsbygoogle.push({})
    } catch {
      // AdSense no disponible
    }
  }, [isProd, adsenseId])

  if (!isProd || !adsenseId || adsenseId === 'ca-pub-XXXXXXXXXX') {
    return (
      <div style={{ background: '#f9fafb', border: '1px dashed #d1d5db', borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#9ca3af', fontSize: '0.7rem', ...style }}>
        AD — slot: {slot}
      </div>
    )
  }

  return (
    <ins
      className="adsbygoogle"
      style={{ display: 'block', ...style }}
      data-ad-client={adsenseId}
      data-ad-slot={slot}
      data-ad-format={format}
      data-full-width-responsive={fullWidthResponsive ? 'true' : 'false'}
    />
  )
}
