import AdUnit from './AdUnit'

interface Props { slot?: string }

export default function AdLeaderboard({ slot = '0000000000' }: Props) {
  return (
    <div style={{ margin: '1rem 0', textAlign: 'center' }}>
      <AdUnit
        slot={slot}
        format="horizontal"
        style={{ minHeight: 90, maxWidth: 728, margin: '0 auto' }}
      />
    </div>
  )
}
