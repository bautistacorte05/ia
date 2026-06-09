import AdUnit from './AdUnit'

interface Props { slot?: string }

export default function AdInArticle({ slot = '1111111111' }: Props) {
  return (
    <div style={{ margin: '2rem 0' }}>
      <AdUnit
        slot={slot}
        format="auto"
        fullWidthResponsive
        style={{ minHeight: 100 }}
      />
    </div>
  )
}
