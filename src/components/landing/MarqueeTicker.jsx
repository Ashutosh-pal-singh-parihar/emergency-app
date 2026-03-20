import { MARQUEE_ITEMS } from '../../lib/landingContent'

export default function MarqueeTicker() {
  const items = MARQUEE_ITEMS

  return (
    <div style={{
      overflow: 'hidden',
      background: 'var(--accent)',
      padding: '14px 0',
    }}>
      <div className="marquee-track">
        {items.concat(items).map((item, i) => (
          <span
            key={i}
            className="font-display"
            style={{
              color: '#fff',
              fontSize: '1.2rem',
              margin: '0 32px',
              letterSpacing: '0.04em',
              lineHeight: 1.2,
            }}
          >
            {item} •
          </span>
        ))}
      </div>
    </div>
  )
}
