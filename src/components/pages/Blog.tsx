import { AnimatePresence, motion } from 'motion/react'

interface BlogProps {
  isOpen: boolean
  onClose: () => void
}

const featured = {
  badge: 'FEATURED',
  date: 'FEBRUARY 2025',
  category: 'VOYAGE NOTES',
  title: 'THE PRIVATE PASSAGE',
  excerpt:
    'A winter crossing becomes a study in stillness, timing, and the architecture of a voyage designed around the guest rather than the itinerary.',
  quote:
    '“THE OCEAN DOES NOT IMPRESS YOU. IT SIMPLY ALLOWS YOU TO BECOME QUIETER.”',
}

const articles = [
  {
    category: 'FLEET',
    number: '01',
    date: 'FEBRUARY 2025',
    title: 'THE AMALFI CORRIDOR',
    excerpt: 'FROM CAPRI TO POSITANO, THE COASTLINE REWARDS SLOWNESS, PRECISION, AND A CREW WHO KNOWS WHEN NOT TO ARRIVE.',
    gradient: 'linear-gradient(135deg, #1c2d45 0%, #2a4a73 100%)',
  },
  {
    category: 'ACADEMY',
    number: '02',
    date: 'JANUARY 2025',
    title: 'ON STILL WATER',
    excerpt: 'WHAT THE CALMEST SEAS TEACH ABOUT ATTENTION, RESTRAINT, AND THE DISCIPLINE OF NOTHING.',
    gradient: 'linear-gradient(135deg, #14263d 0%, #31537d 100%)',
  },
  {
    category: 'VOYAGES',
    number: '03',
    date: 'DECEMBER 2024',
    title: 'THE AEGEAN REWRITTEN',
    excerpt: 'ISLANDS THAT HAVE BEEN SAILORS’ REFUGE FOR CENTURIES, SEEN THROUGH THE EYES OF A MODERN PRIVATE CLUB.',
    gradient: 'linear-gradient(135deg, #1c2d45 0%, #2a4a73 100%)',
  },
  {
    category: 'CRAFT',
    number: '04',
    date: 'NOVEMBER 2024',
    title: 'HULL DESIGN IN THE AGE OF SILENCE',
    excerpt: 'HOW ACOUSTIC COMFORT, ELECTRIC PROPULSION, AND RESTRAINT ARE REDRAWING THE LINE BETWEEN POWER AND PEACE.',
    gradient: 'linear-gradient(135deg, #14263d 0%, #31537d 100%)',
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

export default function Blog({ isOpen, onClose }: BlogProps) {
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
              <span style={{ fontSize: 10, letterSpacing: '0.2em', color: 'rgba(12,12,14,0.5)' }}>JOURNAL</span>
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

          <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 460px), 1fr))', minHeight: 480, marginBottom: 0 }}>
            <div
              style={{
                background: 'linear-gradient(135deg, #1c2d45, #2a4a73)',
                padding: 'clamp(48px, 6vw, 80px)',
                color: 'white',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
              }}
            >
              <div
                style={{
                  display: 'inline-block',
                  alignSelf: 'flex-start',
                  border: '1px solid rgba(255,255,255,0.3)',
                  padding: '6px 12px',
                  fontSize: 8,
                  letterSpacing: '0.3em',
                  marginBottom: 24,
                }}
              >
                {featured.badge}
              </div>
              <div style={{ fontSize: 9, letterSpacing: '0.25em', color: 'rgba(255,255,255,0.55)', marginBottom: 20 }}>
                {featured.date}
              </div>
              <div style={{ width: 40, height: 1, background: 'rgba(255,255,255,0.3)', marginBottom: 20 }} />
              <h2 style={{ fontSize: 'clamp(28px, 3vw, 44px)', fontWeight: 400, lineHeight: 1.05, marginBottom: 20 }}>
                {featured.title}
              </h2>
              <p style={{ fontSize: 11, lineHeight: 1.9, letterSpacing: '0.14em', color: 'rgba(255,255,255,0.65)', textTransform: 'none', margin: 0 }}>
                {featured.excerpt}
              </p>
            </div>

            <div
              style={{
                background: 'white',
                padding: 'clamp(48px, 6vw, 80px)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
              }}
            >
              <p
                style={{
                  fontStyle: 'italic',
                  fontSize: 'clamp(18px, 2vw, 28px)',
                  lineHeight: 1.6,
                  color: 'rgba(12,12,14,0.75)',
                  textTransform: 'none',
                  marginBottom: 32,
                }}
              >
                {featured.quote}
              </p>
              <a
                href="#"
                onClick={(event) => event.preventDefault()}
                style={{
                  alignSelf: 'flex-start',
                  fontSize: 10,
                  letterSpacing: '0.2em',
                  color: 'var(--accent)',
                  textDecoration: 'none',
                  borderBottom: '1px solid rgba(28,53,87,0.4)',
                  paddingBottom: 4,
                }}
              >
                CONTINUE READING →
              </a>
            </div>
          </section>

          <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: 24, padding: 'clamp(40px, 5vw, 64px)' }}>
            {articles.map((article, index) => (
              <motion.article
                key={article.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.7, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="card"
                style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}
              >
                <div style={{ height: 180, background: article.gradient, position: 'relative', padding: 24, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <div style={{ fontSize: 8, letterSpacing: '0.3em', color: 'rgba(147,197,253,0.85)' }}>{article.category}</div>
                  <div style={{ fontSize: 28, color: 'rgba(255,255,255,0.18)', textAlign: 'right' }}>{article.number}</div>
                </div>
                <div style={{ background: 'white', padding: 24, flex: 1, display: 'flex', flexDirection: 'column' }}>
                  <div style={{ fontSize: 8, letterSpacing: '0.25em', color: 'rgba(12,12,14,0.38)', marginBottom: 12 }}>{article.date}</div>
                  <h3 style={{ fontSize: 16, fontWeight: 400, letterSpacing: '0.04em', color: '#0c0c0e', marginBottom: 12 }}>
                    {article.title}
                  </h3>
                  <p style={{ fontSize: 10, lineHeight: 1.8, letterSpacing: '0.1em', color: 'rgba(12,12,14,0.55)', textTransform: 'none', marginBottom: 20, flex: 1 }}>
                    {article.excerpt}
                  </p>
                  <a
                    href="#"
                    onClick={(event) => event.preventDefault()}
                    style={{ fontSize: 9, letterSpacing: '0.2em', color: 'var(--accent)', textDecoration: 'none', alignSelf: 'flex-start' }}
                  >
                    READ MORE →
                  </a>
                </div>
              </motion.article>
            ))}
          </section>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
