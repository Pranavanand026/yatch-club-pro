import { motion } from 'motion/react'

const tiers = [
  {
    name: 'SIGNATURE',
    level: 'ENTRY LEVEL',
    price: '$24,000',
    period: '/ YEAR',
    description: 'A PRIVATE INTRODUCTION TO THE YORCH CIRCLE.',
    features: [
      'DEDICATED BERTH ACCESS',
      'RACE ENTRY DISCOUNTS',
      'CONCIERGE HOTLINE',
      '2 GUEST PASSES / YEAR',
    ],
  },
  {
    name: 'COMMODORE',
    level: 'MOST POPULAR',
    price: '$48,000',
    period: '/ YEAR',
    description: 'FULL ACCESS TO THE FLEET, CALENDAR, AND CLUB PROGRAMMES.',
    features: [
      'PRIORITY VESSEL BOOKING',
      'ALL RACE PROGRAMMES',
      'DEDICATED CONCIERGE',
      '6 GUEST PASSES / YEAR',
    ],
  },
  {
    name: "FOUNDERS' CIRCLE",
    level: 'INVITATION ONLY',
    price: 'BY INVITATION',
    period: '',
    description: 'A CURATED CIRCLE FOR THOSE WHO DEFINE THE STANDARD.',
    features: [
      'UNLIMITED FLEET ACCESS',
      'PRIVATE YACHT CONSULTATION',
      'FOUNDER EVENTS',
      'LEGACY MEMBERSHIP RIGHTS',
    ],
  },
]

export default function Membership() {
  return (
    <section
      style={{
        backgroundColor: 'var(--bg-base)',
        width: '100%',
        maxWidth: 1600,
        margin: '0 auto',
        padding: 'clamp(80px, 10vw, 140px) clamp(24px, 6vw, 96px)',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 24 }}>
        <div style={{ width: 40, height: 2, background: 'var(--accent)' }} />
        <span style={{ fontSize: 10, letterSpacing: '0.3em', color: 'rgba(12,12,14,0.5)' }}>MEMBERSHIP</span>
      </div>
      <h2 style={{ fontSize: 'clamp(36px, 5vw, 72px)', fontWeight: 400, lineHeight: 0.95, color: '#0c0c0e', marginBottom: 56 }}>
        SELECT YOUR TIER.
      </h2>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 460px), 1fr))', gap: '40px 80px', alignItems: 'start' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {tiers.map((tier, index) => {
            const isPopular = tier.name === 'COMMODORE'
            return (
              <motion.div
                key={tier.name}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.8, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className={isPopular ? 'card-accent' : 'card'}
                style={{ padding: 32, position: 'relative' }}
              >
                {isPopular && (
                  <div
                    style={{
                      background: 'var(--accent)',
                      color: 'white',
                      fontSize: 8,
                      letterSpacing: '0.3em',
                      padding: '4px 12px',
                      borderRadius: 2,
                      marginBottom: 16,
                      display: 'inline-block',
                    }}
                  >
                    MOST POPULAR
                  </div>
                )}
                <div style={{ fontSize: 8, letterSpacing: '0.3em', color: 'rgba(12,12,14,0.4)', marginBottom: 6 }}>
                  {tier.name}
                </div>
                <div style={{ fontSize: 9, letterSpacing: '0.25em', color: 'var(--accent)', marginBottom: 16 }}>
                  {tier.level}
                </div>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 12 }}>
                  <span style={{ fontSize: tier.price === 'BY INVITATION' ? 24 : 40, color: isPopular ? 'var(--accent)' : '#0c0c0e', fontWeight: 400 }}>
                    {tier.price}
                  </span>
                  {tier.period && (
                    <span style={{ fontSize: 9, color: 'rgba(12,12,14,0.4)' }}>{tier.period}</span>
                  )}
                </div>
                <p style={{ fontSize: 10, lineHeight: 1.8, letterSpacing: '0.14em', color: 'rgba(12,12,14,0.55)', marginBottom: 24 }}>
                  {tier.description}
                </p>
                <ul style={{ listStyle: 'none', margin: '0 0 28px', padding: 0, display: 'grid', gap: 10 }}>
                  {tier.features.map((feature) => (
                    <li key={feature} style={{ fontSize: 9, letterSpacing: '0.18em', color: 'rgba(12,12,14,0.62)', display: 'flex', gap: 10 }}>
                      <span style={{ color: 'var(--accent)' }}>—</span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  style={{
                    width: '100%',
                    background: 'var(--accent)',
                    color: 'white',
                    padding: 12,
                    fontSize: 9,
                    letterSpacing: '0.2em',
                    border: 'none',
                    borderRadius: 2,
                    cursor: 'pointer',
                    fontFamily: 'inherit',
                  }}
                >
                  APPLY NOW
                </button>
              </motion.div>
            )
          })}
        </div>

        <div style={{ position: 'sticky', top: 120 }}>
          <div style={{ position: 'relative' }}>
            <video
              src="/videos/interior-tour.mp4"
              autoPlay
              loop
              muted
              playsInline
              style={{ width: '100%', height: 560, objectFit: 'cover', display: 'block' }}
            />
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background:
                  'linear-gradient(to top, rgba(5,10,20,0.9) 0%, rgba(5,10,20,0.6) 40%, transparent 80%)',
              }}
            />
            <div style={{ position: 'absolute', bottom: 0, left: 0, padding: 32 }}>
              <div style={{ fontSize: 8, letterSpacing: '0.3em', color: 'rgba(147,197,253,0.85)', marginBottom: 12 }}>
                OCEAN ECLIPSE — MAIN SALON
              </div>
              <p style={{ fontSize: 11, lineHeight: 1.8, color: 'rgba(255,255,255,0.7)', maxWidth: 280, marginBottom: 0 }}>
                LIGHT MOVES THROUGH TEAK, BRASS, AND STILL WATER. EVERY VOYAGE BEGINS IN A ROOM BUILT FOR
                STILLNESS.
              </p>
              <button
                type="button"
                className="glass-mid"
                style={{
                  marginTop: 20,
                  padding: '12px 28px',
                  color: 'white',
                  fontSize: 9,
                  letterSpacing: '0.2em',
                  border: 'none',
                  cursor: 'pointer',
                  fontFamily: 'inherit',
                }}
              >
                APPLY FOR MEMBERSHIP
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
