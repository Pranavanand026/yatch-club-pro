import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'

interface JourneysPageProps {
  isOpen: boolean
  onClose: () => void
}

const destinations = [
  {
    region: 'MEDITERRANEAN',
    title: 'ITALIAN RIVIERA',
    subtitle: 'MONACO — PORTOFINO — CINQUE TERRE',
    duration: '10 DAYS',
    season: 'SUMMER',
    description:
      'monaco to portofino via the ligurian coastline, with anchorages chosen for privacy, light, and the slow reveal of the sea.',
  },
  {
    region: 'CARIBBEAN',
    title: 'LESSER ANTILLES',
    subtitle: 'ANTIGUA — GRENADINES — ST. BARTH',
    duration: '14 DAYS',
    season: 'WINTER',
    description:
      'from antigua through the grenadines to st. barth, timed around light winds, clear water, and quiet anchorages.',
  },
  {
    region: 'PACIFIC',
    title: 'FRENCH POLYNESIA',
    subtitle: 'TAHITI — MOOREA — BORA BORA',
    duration: '21 DAYS',
    season: 'YEAR-ROUND',
    description:
      'tahiti, moorea, bora bora and beyond, arranged as a passage of blue horizons and deliberate stillness.',
  },
  {
    region: 'ATLANTIC',
    title: 'ARC TRANSATLANTIC',
    subtitle: 'LAS PALMAS — BARBADOS',
    duration: '18 DAYS',
    season: 'NOVEMBER',
    description:
      'the grand ocean passage from las palmas to barbados, with watch routines, weather routing, and landfall ceremony.',
  },
  {
    region: 'ADRIATIC',
    title: 'DALMATIAN ISLANDS',
    subtitle: 'HVAR — KORČULA — KOTOR',
    duration: '7 DAYS',
    season: 'SPRING',
    description:
      'croatia’s hidden islands and montenegro’s bay of kotor, where old stone meets modern seamanship.',
  },
  {
    region: 'SCANDINAVIA',
    title: 'NORWEGIAN FJORDS',
    subtitle: 'GEIRANGERFJORD — NÆRØYFJORD — TROMSØ',
    duration: '12 DAYS',
    season: 'SUMMER',
    description:
      'geirangerfjord, nærøyfjord, and the arctic circle, with light that lingers and water that turns to glass.',
  },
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

export default function JourneysPage({ isOpen, onClose }: JourneysPageProps) {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null)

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
              <span style={{ fontSize: 10, letterSpacing: '0.2em', color: 'rgba(12,12,14,0.5)' }}>JOURNEYS</span>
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
              padding: 'clamp(48px, 6vw, 80px) clamp(24px, 6vw, 96px)',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 460px), 1fr))',
              gap: 80,
              alignItems: 'center',
            }}
          >
            <h2 style={{ fontSize: 'clamp(36px, 5vw, 72px)', fontWeight: 400, lineHeight: 0.95, color: '#0c0c0e' }}>
              THE WORLD'S FINEST WATERS.
              <br />
              YOUR ITINERARY.
            </h2>
            <div>
              <p style={{ fontSize: 11, lineHeight: 1.9, letterSpacing: '0.14em', color: 'rgba(12,12,14,0.65)', marginBottom: 28 }}>
                YORCH VOYAGES ARE BUILT AROUND PRIVACY, SEA STATE, AND THE QUIET PLEASURE OF A WELL-TIMED
                ANCHORAGE. EVERY ROUTE CAN BE SHAPED TO THE MEMBER, THE SEASON, AND THE HORIZON THEY WANT
                TO CLAIM.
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
                REQUEST A CUSTOM VOYAGE
              </button>
            </div>
          </section>

          <section style={{ padding: '0 clamp(24px, 6vw, 96px) clamp(48px, 6vw, 80px)' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 320px), 1fr))', gap: 2 }}>
              {destinations.map((destination, index) => (
                <article key={destination.title} className="card" style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                  <div
                    style={{
                      height: 200,
                      background: 'linear-gradient(135deg, #1c2d45 0%, #2a4a73 100%)',
                      position: 'relative',
                    }}
                  >
                    <div
                      style={{
                        position: 'absolute',
                        top: 24,
                        left: 32,
                        fontSize: 8,
                        letterSpacing: '0.35em',
                        color: 'rgba(147,197,253,0.85)',
                      }}
                    >
                      {destination.region}
                    </div>
                    <div style={{ position: 'absolute', bottom: 28, left: 32, right: 32 }}>
                      <div style={{ fontSize: 'clamp(20px, 3vw, 32px)', color: 'white', lineHeight: 1.05 }}>
                        {destination.title}
                      </div>
                      <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.6)', marginTop: 8, letterSpacing: '0.12em' }}>
                        {destination.subtitle}
                      </div>
                    </div>
                  </div>

                  <div style={{ padding: '28px 32px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                    <div style={{ display: 'flex', gap: 32, marginBottom: 16 }}>
                      <div>
                        <div style={{ fontSize: 8, letterSpacing: '0.25em', color: 'rgba(12,12,14,0.38)', marginBottom: 4 }}>DURATION</div>
                        <div style={{ fontSize: 11, letterSpacing: '0.1em', color: '#0c0c0e' }}>{destination.duration}</div>
                      </div>
                      <div>
                        <div style={{ fontSize: 8, letterSpacing: '0.25em', color: 'rgba(12,12,14,0.38)', marginBottom: 4 }}>SEASON</div>
                        <div style={{ fontSize: 11, letterSpacing: '0.1em', color: '#0c0c0e' }}>{destination.season}</div>
                      </div>
                    </div>
                    <p style={{ fontSize: 11, lineHeight: 1.9, letterSpacing: '0.08em', color: 'rgba(12,12,14,0.7)', marginBottom: 24, textTransform: 'lowercase', flex: 1 }}>
                      {destination.description}
                    </p>
                    <button
                      type="button"
                      onMouseEnter={() => setHoveredCard(index)}
                      onMouseLeave={() => setHoveredCard(null)}
                      style={{
                        position: 'relative',
                        alignSelf: 'flex-start',
                        background: 'none',
                        border: 'none',
                        padding: 0,
                        cursor: 'pointer',
                        fontFamily: 'inherit',
                        fontSize: 9,
                        letterSpacing: '0.2em',
                        color: 'var(--accent)',
                      }}
                    >
                      REQUEST ITINERARY
                      <motion.span
                        initial={false}
                        animate={{ scaleX: hoveredCard === index ? 1 : 0 }}
                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        style={{
                          position: 'absolute',
                          left: 0,
                          right: 0,
                          bottom: -4,
                          height: 1,
                          background: 'var(--accent)',
                          transformOrigin: 'left',
                        }}
                      />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
