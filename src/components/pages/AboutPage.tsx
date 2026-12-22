import { AnimatePresence, motion } from 'motion/react'

interface AboutPageProps {
  isOpen: boolean
  onClose: () => void
}

const stats = [
  { value: '50+', label: 'YEARS' },
  { value: '3', label: 'VESSELS' },
  { value: '12', label: 'COUNTRIES' },
  { value: '1,400+', label: 'MEMBERS' },
]

const values = [
  {
    title: 'DISCRETION',
    description: 'PRIVACY IS NOT A FEATURE. IT IS THE FOUNDATION OF EVERY VOYAGE, EVERY CREW BRIEFING, AND EVERY MEMBER RELATIONSHIP.',
  },
  {
    title: 'PRECISION',
    description: 'FROM ROUTING TO PROVISIONING, THE DETAILS ARE HANDLED WITH THE SAME STANDARD EXPECTED OF A WELL-BUILT HULL.',
  },
  {
    title: 'HERITAGE',
    description: 'SINCE 1975, YORCH HAS PRESERVED THE DISCIPLINE OF CLASSIC SEAMANSHIP WHILE EMBRACING MODERN COMFORT.',
  },
  {
    title: 'ADVENTURE',
    description: 'THE CLUB EXISTS FOR THOSE WHO BELIEVE THE BEST LIVES ARE LIVED A LITTLE FARTHER FROM SHORE.',
  },
]

const timeline = [
  { year: '1975', event: 'FOUNDED IN MONACO BY ÉDOUARD MARCHETTI WITH A SINGLE VESSEL AND A BELIEF THAT PRIVATE LIFE AT SEA SHOULD FEEL EFFORTLESS.' },
  { year: '1981', event: 'EXPANDED TO A THREE-VESSEL FLEET SERVING THE MEDITERRANEAN EXCLUSIVELY, WITH MEMBERSHIP BY INVITATION ONLY.' },
  { year: '1994', event: 'TRANSATLANTIC OPERATIONS LAUNCHED; THE INAUGURAL CARIBBEAN SEASON ESTABLISHED YORCH AS A PASSAGE CLUB.' },
  { year: '2003', event: 'PACIFIC PROGRAMME INTRODUCED; POLYNESIA AND NEW ZEALAND ROUTES BECAME PART OF THE MEMBER CALENDAR.' },
  { year: '2012', event: 'ACADEMY PROGRAMME LAUNCHED, FORMALISING SAILING EDUCATION, RACE TRAINING, AND LEADERSHIP AT SEA.' },
  { year: '2025', event: 'CELEBRATING FIFTY YEARS, YORCH CONTINUES TO DEFINE PRIVATE MARITIME EXCELLENCE FOR A NEW GENERATION OF MEMBERS.' },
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

export default function AboutPage({ isOpen, onClose }: AboutPageProps) {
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
              <span style={{ fontSize: 10, letterSpacing: '0.2em', color: 'rgba(12,12,14,0.5)' }}>ABOUT</span>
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
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 420px), 1fr))',
              gap: 80,
              alignItems: 'start',
            }}
          >
            <h2 style={{ fontSize: 'clamp(36px, 5vw, 72px)', fontWeight: 400, lineHeight: 0.95, color: '#0c0c0e', marginBottom: 24 }}>
              FIFTY YEARS AT SEA.
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32 }}>
              {stats.map((stat) => (
                <div key={stat.label}>
                  <div style={{ fontSize: 'clamp(28px, 3vw, 44px)', color: 'var(--accent)', fontWeight: 400 }}>{stat.value}</div>
                  <div style={{ fontSize: 9, letterSpacing: '0.25em', color: 'rgba(12,12,14,0.45)', marginTop: 6 }}>{stat.label}</div>
                </div>
              ))}
            </div>
          </section>

          <section
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 200px), 1fr))',
              gap: 24,
              padding: 'clamp(32px, 4vw, 48px) clamp(24px, 6vw, 96px)',
              borderTop: '1px solid rgba(12,12,14,0.07)',
            }}
          >
            {values.map((value) => (
              <div key={value.title} style={{ borderTop: '2px solid var(--accent)', paddingTop: 20 }}>
                <div style={{ fontSize: 11, letterSpacing: '0.18em', color: '#0c0c0e', marginBottom: 10 }}>{value.title}</div>
                <p style={{ fontSize: 10, lineHeight: 1.8, letterSpacing: '0.08em', color: 'rgba(12,12,14,0.6)', margin: 0 }}>
                  {value.description}
                </p>
              </div>
            ))}
          </section>

          <section style={{ maxWidth: 720, margin: '0 auto', padding: 'clamp(32px, 4vw, 48px) clamp(24px, 6vw, 96px)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 32 }}>
              <div style={{ width: 40, height: 2, background: 'var(--accent)' }} />
              <span style={{ fontSize: 10, letterSpacing: '0.3em', color: 'rgba(12,12,14,0.5)' }}>OUR HISTORY</span>
            </div>
            {timeline.map((item) => (
              <div
                key={item.year}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '100px 1fr',
                  gap: 24,
                  borderBottom: '1px solid rgba(12,12,14,0.08)',
                  padding: '20px 0',
                }}
              >
                <div style={{ fontSize: 13, letterSpacing: '0.1em', color: 'var(--accent)' }}>{item.year}</div>
                <p style={{ fontSize: 11, lineHeight: 1.8, letterSpacing: '0.08em', color: 'rgba(12,12,14,0.7)', margin: 0 }}>
                  {item.event}
                </p>
              </div>
            ))}
          </section>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
