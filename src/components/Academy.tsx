import { motion } from 'motion/react'

const modules = [
  { number: '01', title: 'OCEAN NAVIGATION', description: 'READING TIDES, CHARTS, AND THE LANGUAGE OF OPEN WATER.', progress: 75 },
  { number: '02', title: 'METEOROLOGY', description: 'ANTICIPATING WEATHER BEFORE IT BECOMES A VOYAGE.', progress: 60 },
  { number: '03', title: 'SEAMANSHIP', description: 'THE DISCIPLINE OF HANDS, ROPE, AND QUIET COMMAND.', progress: 85 },
  { number: '04', title: 'RACE TACTICS', description: 'STRATEGY, TIMING, AND THE ART OF THE CLEAN LINE.', progress: 50 },
  { number: '05', title: 'ENGINEERING SYSTEMS', description: 'POWER, PROPULSION, AND THE MACHINE ROOM MINDSET.', progress: 40 },
  { number: '06', title: 'LEADERSHIP AT SEA', description: 'COMMAND WITHOUT NOISE IN AN ENVIRONMENT THAT DEMANDS TRUST.', progress: 70 },
]

export default function Academy() {
  return (
    <section id="academy" className="viewport-section" style={{ position: 'relative', overflow: 'hidden', minHeight: '100vh' }}>
      <video
        src="/videos/academy-bg.mp4"
        autoPlay
        loop
        muted
        playsInline
        style={{ position: 'absolute', inset: 0, opacity: 1, width: '100%', height: '100%', objectFit: 'cover' }}
      />

      <div style={{ position: 'relative', zIndex: 10, width: '100%', maxWidth: 1600, margin: '0 auto', padding: 'clamp(80px, 10vw, 140px) clamp(24px, 6vw, 96px)' }}>
        <div style={{ marginBottom: 60 }}>
          <div style={{ fontSize: 10, letterSpacing: '0.3em', color: 'rgba(147,197,253,0.85)', marginBottom: 16 }}>
            YORCH ACADEMY
          </div>
          <h2
            style={{
              fontSize: 'clamp(40px, 6vw, 80px)',
              fontWeight: 400,
              lineHeight: 0.9,
              color: 'white',
              maxWidth: 600,
            }}
          >
            MASTER THE
            <br />
            SEA.
            <br />
            <em>MASTER</em>
            <br />
            YOURSELF.
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: 16, marginTop: 48 }}>
          {modules.map((module, index) => (
            <motion.div
              key={module.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.8, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="glass-mid"
              style={{ padding: '28px 28px 24px', borderRadius: 4 }}
            >
              <div style={{ fontSize: 64, color: 'rgba(255,255,255,0.08)', lineHeight: 1, marginBottom: -8 }}>
                {module.number}
              </div>
              <div style={{ fontSize: 8, letterSpacing: '0.35em', color: 'rgba(147,197,253,0.6)', marginBottom: 10 }}>
                MODULE
              </div>
              <div style={{ fontSize: 13, letterSpacing: '0.12em', color: 'white', marginBottom: 8 }}>
                {module.title}
              </div>
              <p style={{ fontSize: 9, lineHeight: 1.8, color: 'rgba(255,255,255,0.5)', marginBottom: 0 }}>
                {module.description}
              </p>
              <div style={{ marginTop: 16, height: 2, background: 'rgba(255,255,255,0.08)', borderRadius: 1, overflow: 'hidden' }}>
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${module.progress}%` }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 1.2, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  style={{ height: '100%', background: 'var(--accent)', borderRadius: 1 }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
