import { motion } from 'motion/react'

const experiences = [
  {
    category: 'PRIVATE CHARTER',
    title: 'VESSEL & CREW',
    description:
      'CUSTOM ITINERARIES ACROSS MEDITERRANEAN TO PACIFIC, WITH CAPTAINS, CHEFS, AND CREW WHO READ THE WATER BEFORE THE CHART.',
  },
  {
    category: 'RACING PROGRAM',
    title: 'OFFSHORE & INSHORE',
    description:
      'JOIN OUR COMPETITIVE RACING CALENDAR, FROM CLUB SPRINTS TO OFFSHORE PASSAGES WHERE PRECISION BECOMES PLEASURE.',
  },
  {
    category: 'CONCIERGE',
    title: '24 / 7 ACCESS',
    description:
      'EVERY DETAIL HANDLED — PROVISIONING, BERTHING, CUSTOMS, AND THE QUIET ARRANGEMENTS THAT MAKE TIME FEEL PRIVATE.',
  },
]

export default function Experiences() {
  return (
    <section id="experiences" className="viewport-section" style={{ position: 'relative', overflow: 'hidden', minHeight: '100vh' }}>
      <video
        src="/videos/experiences-bg.mp4"
        autoPlay
        loop
        muted
        playsInline
        style={{ position: 'absolute', inset: 0, opacity: 1, width: '100%', height: '100%', objectFit: 'cover' }}
      />

      <div
        style={{
          position: 'relative',
          zIndex: 10,
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 460px), 1fr))',
          minHeight: '100vh',
          width: '100%',
          maxWidth: 1600,
          margin: '0 auto',
          padding: 'clamp(80px, 10vw, 140px) clamp(24px, 6vw, 96px)',
          gap: '40px 80px',
          alignContent: 'center',
        }}
      >
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 24 }}>
            <div style={{ width: 24, height: 1, background: 'rgba(147,197,253,0.6)' }} />
            <span style={{ fontSize: 10, letterSpacing: '0.3em', color: 'rgba(147,197,253,0.85)' }}>
              CURATED FOR MEMBERS
            </span>
          </div>
          <h2
            style={{
              fontSize: 'clamp(36px, 4.5vw, 72px)',
              fontWeight: 400,
              lineHeight: 0.95,
              color: 'white',
            }}
          >
            LIFE BEYOND
            <br />
            THE HORIZON
          </h2>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {experiences.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.8, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="glass-card"
              style={{ padding: '24px 28px' }}
            >
              <div style={{ fontSize: 8, letterSpacing: '0.3em', color: 'rgba(147,197,253,0.7)', marginBottom: 8 }}>
                {item.category}
              </div>
              <div style={{ fontSize: 18, color: 'white', letterSpacing: '0.05em', marginBottom: 12 }}>
                {item.title}
              </div>
              <p style={{ fontSize: 10, lineHeight: 1.8, letterSpacing: '0.15em', color: 'rgba(255,255,255,0.55)' }}>
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
