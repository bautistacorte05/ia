import Image from 'next/image'

interface Props {
  src: string
  alt: string
  caption?: string
  width?: number
  height?: number
}

export default function MDXImage({ src, alt, caption, height = 450 }: Props) {
  return (
    <figure style={{ margin: '2rem 0', textAlign: 'center' }}>
      <div style={{ position: 'relative', width: '100%', height: height, borderRadius: 8, overflow: 'hidden' }}>
        <Image src={src} alt={alt} fill style={{ objectFit: 'cover' }} />
      </div>
      {caption && (
        <figcaption style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginTop: '0.5rem', fontStyle: 'italic' }}>
          {caption}
        </figcaption>
      )}
    </figure>
  )
}
