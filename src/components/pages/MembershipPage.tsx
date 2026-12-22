import { AnimatePresence, motion } from 'motion/react'

interface MembershipPageProps {
  isOpen: boolean
  onClose: () => void
}

const tiers = [
  {
    name: 'SIGNATURE',
    badge: 'ENTRY LEVEL',
    price: '$24,000',
    period: '/ YEAR',
    features: [
      'DEDICATED BERTH ACCESS',
      'RACE ENTRY DISCOUNTS',
      'CONCIERGE HOTLINE',
      '2 GUEST PASSES / YEAR',
    ],
    popular: false,
  },
  {
    name: 'COMMODORE',
    badge: 'MOST POPULAR',
    price: '$48,000',
    period: '/ YEAR',
    features: [
      'PRIORITY VESSEL BOOKING',
      'ALL RACE PROGRAMMES',
      'DEDICATED CONCIERGE',
      '6 GUEST PASSES / YEAR',
    ],
    popular: true,
  },
  {
    name: "FOUNDERS' CIRCLE",
    badge: 'INVITATION ONLY',
    price: 'BY INVITATION',
    period: 'ONLY',
    features: [
      'UNLIMITED FLEET ACCESS',
      'PRIVATE YACHT CONSULTATION',
      'FOUNDER EVENTS',
      'LEGACY MEMBERSHIP RIGHTS',
    ],
    popular: false,
  },
]

const perks = [
  { label: 'PRIVATE BERTHS', description: 'DEDICATED BERTHING AT SELECT MARINAS, WITH PRIORITY ACCESS AND QUIET ARRIVALS.' },
  { label: 'CAPTAIN ON CALL', description: 'A CREW THAT KNOWS THE MEMBER, THE VESSEL, AND THE STANDARD OF SERVICE.' },
  { label: 'RACE ENTRIES', description: 'PRIORITY ACCESS TO OFFSHORE, INSHORE, AND CLUB RACING CALENDARS.' },
  { label: 'PROVISIONING', description: 'EVERY DETAIL FROM PROVISIONING TO CUSTOMS HANDLED BEFORE THE LINE IS CAST.' },
]

function AnchorLogo() {
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <circle cx="10" cy="5" r="2.4" stroke="#1c3557" strokeWidth="1.5" />
      <line x1="10" y1="7.4" x2="10" y2="16" stroke="#1c3557" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M5 11 Q10 14 15 11" stroke="#1c3557" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="7" y1="16" x2="13" y2="16" stroke="#1c3557" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

export default function MembershipPage({ isOpen, onClose }: MembershipPageProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="page-overlay"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
          style={{ position: 'fixed', inset: 0, zIndex: 200, backgroundColor: 'var(--bg-base)', overflowY: 'auto' }}
        >
          <div
            style={{
              position: 'sticky',
              top: 0,
              zIndex: 10,
              height: 72,
              backgroundColor: 'rgba(248,246,242,0.92)',
              backdropFilter: 'blur(24px) saturate(180%)',
              borderBottom: '1px solid rgba(12,12,14,0.07)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0 clamp(24px, 6vw, 80px)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <AnchorLogo />
              <span style={{ fontSize: 'clamp(14px, 1.5vw, 16px)', letterSpacing: '0.28em', color: '#0c0c0e' }}>YORCH</span>
              <span style={{ color: 'rgba(12,12,14,0.3)', fontSize: 12 }}>/</span>
              <span style={{ fontSize: 10, letterSpacing: '0.2em', color: 'rgba(12,12,14,0.5)' }}>MEMBERSHIP</span>
            </div>
            <button
              type="button"
              onClick={onClose}
              style={{
                padding: '9px 22px',
                fontSize: 10,
                letterSpacing: '0.2em',
                color: 'rgba(12,12,14,0.6)',
                background: 'transparent',
                border: '1px solid rgba(12,12,14,0.1)',
                borderRadius: 100,
                cursor: 'pointer',
                fontFamily: 'var(--font-serif)',
                transition: 'all 0.3s ease',
              }}
            >
              × CLOSE
            </button>
          </div>

          <section
            style={{
              padding: 'clamp(48px, 6vw, 80px) clamp(24px, 6vw, 96px) clamp(32px, 4vw, 48px)',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 460px), 1fr))',
              gap: 80,
              alignItems: 'start',
            }}
          >
            <div>
              <h2 style={{ fontSize: 'clamp(36px, 5vw, 72px)', fontWeight: 400, lineHeight: 0.95, color: '#0c0c0e', marginBottom: 24 }}>
                THREE TIERS.
                <br />
                ONE STANDARD.
              </h2>
              <p style={{ fontSize: 11, lineHeight: 1.9, letterSpacing: '0.14em', color: 'rgba(12,12,14,0.65)', marginBottom: 28, maxWidth: 520 }}>
                MEMBERSHIP IS AN ANNUAL RELATIONSHIP WITH THE CLUB, THE FLEET, AND THE CALENDAR OF VOYAGES
                THAT DEFINE PRIVATE LIFE AT SEA.
              </p>
              <button
                type="button"
                style={{
                  background: 'var(--accent)',
                  color: 'white',
                  padding: '14px 28px',
                  fontSize: 10,
                  letterSpacing: '0.22em',
                  border: 'none',
                  borderRadius: 2,
                  cursor: 'pointer',
                  fontFamily: 'inherit',
                }}
              >
                APPLY NOW
              </button>
            </div>
            <div style={{ fontSize: 11, lineHeight: 1.9, letterSpacing: '0.14em', color: 'rgba(12,12,14,0.6)' }}>
              FROM BERTH ACCESS TO UNLIMITED FLEET AVAILABILITY, EACH TIER IS DESIGNED AROUND THE WAY A
              MEMBER WANTS TO LIVE AT SEA — QUIETLY, PRECISELY, AND WITHOUT COMPROMISE.
            </div>
          </section>

          <section style={{ padding: '0 clamp(24px, 6vw, 96px)' }}>
            <div style={{ padding: 'clamp(32px, 4vw, 48px) 0' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 300px), 1fr))', gap: 24 }}>
                {tiers.map((tier) => {
                  const isPopular = tier.popular
                  return (
                    <div
                      key={tier.name}
                      className={isPopular ? undefined : 'card'}
                      style={{
                        padding: 40,
                        borderRadius: 3,
                        background: isPopular ? '#1c3557' : 'white',
                        color: isPopular ? 'white' : '#0c0c0e',
                        border: isPopular ? 'none' : '1px solid rgba(12,12,14,0.06)',
                        boxShadow: isPopular ? '0 8px 48px rgba(28,53,87,0.3)' : '0 2px 20px rgba(0,0,0,0.05)',
                      }}
                    >
                      <div
                        style={{
                          display: 'inline-block',
                          fontSize: 8,
                          letterSpacing: '0.3em',
                          padding: '4px 12px',
                          borderRadius: 2,
                          marginBottom: 20,
                          background: isPopular ? 'rgba(147,197,253,0.18)' : 'rgba(28,53,87,0.08)',
                          color: isPopular ? '#93c5fd' : 'var(--accent)',
                        }}
                      >
                        {tier.badge}
                      </div>
                      <div style={{ fontSize: 8, letterSpacing: '0.3em', color: isPopular ? 'rgba(255,255,255,0.5)' : 'rgba(12,12,14,0.4)', marginBottom: 12 }}>
                        {tier.name}
                      </div>
                      <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 24 }}>
                        <span style={{ fontSize: tier.price === 'BY INVITATION' ? 26 : 40, color: isPopular ? 'white' : '#0c0c0e', fontWeight: 400 }}>
                          {tier.price}
                        </span>
                        {tier.period && (
                          <span style={{ fontSize: 9, color: isPopular ? 'rgba(255,255,255,0.45)' : 'rgba(12,12,14,0.4)' }}>{tier.period}</span>
                        )}
                      </div>
                      <ul style={{ listStyle: 'none', margin: '0 0 32px', padding: 0, display: 'grid', gap: 12 }}>
                        {tier.features.map((feature) => (
                          <li key={feature} style={{ fontSize: 9, letterSpacing: '0.18em', color: isPopular ? 'rgba(255,255,255,0.72)' : 'rgba(12,12,14,0.62)', display: 'flex', gap: 10 }}>
                            <span style={{ color: isPopular ? '#93c5fd' : 'var(--accent)' }}>—</span>
                            {feature}
                          </li>
                        ))}
                      </ul>
                      <button
                        type="button"
                        style={{
                          width: '100%',
                          padding: 12,
                          fontSize: 9,
                          letterSpacing: '0.2em',
                          borderRadius: 2,
                          cursor: 'pointer',
                          fontFamily: 'inherit',
                          background: isPopular ? 'transparent' : 'var(--accent)',
                          color: 'white',
                          border: isPopular ? '1px solid rgba(255,255,255,0.45)' : 'none',
                        }}
                      >
                        {tier.price === 'BY INVITATION' ? 'ENQUIRE' : 'APPLY'}
                      </button>
                    </div>
                  )
                })}
              </div>
            </div>
          </section>

          <section
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 180px), 1fr))',
              gap: 24,
              padding: 'clamp(32px, 4vw, 48px) clamp(24px, 6vw, 96px)',
              borderTop: '1px solid rgba(12,12,14,0.07)',
            }}
          >
            {perks.map((perk) => (
              <div key={perk.label}>
                <div style={{ fontSize: 28, color: 'var(--accent)', marginBottom: 12, lineHeight: 1 }}>·</div>
                <div style={{ fontSize: 10, letterSpacing: '0.2em', color: '#0c0c0e', marginBottom: 6 }}>{perk.label}</div>
                <p style={{ fontSize: 10, lineHeight: 1.7, letterSpacing: '0.08em', color: 'rgba(12,12,14,0.55)', margin: 0 }}>
                  {perk.description}
                </p>
              </div>
            ))}
          </section>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
