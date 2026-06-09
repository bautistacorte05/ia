import AdUnit from './AdUnit'

interface Props {
  slot?: string
  size?: '300x250' | '300x600'
}

export default function AdSidebar({ slot = '2222222222', size = '300x250' }: Props) {
  const height = size === '300x600' ? 600 : 250
  return (
    <AdUnit
      slot={slot}
      format="rectangle"
      style={{ width: 300, minHeight: height }}
    />
  )
}
