import { useState } from 'react'
import { motion } from 'motion/react'
import { yachts } from '../data/yachts'
import SpecDrawer from './SpecDrawer'

export default function YachtSpecs() {
  const [selectedYacht, setSelectedYacht] = useState<string | null>(null)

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
        <span style={{ fontSize: 10, letterSpacing: '0.3em', color: 'rgba(12,12,14,0.5)' }}>THE FLEET</span>
      </div>

      <h2
        style={{
          fontSize: 'clamp(40px, 6vw, 80px)',
          fontWeight: 400,
          lineHeight: 0.95,
          letterSpacing: '-0.01em',
          color: '#0c0c0e',
          marginBottom: 56,
        }}
      >
        THREE VESSELS.
        <br />
        ONE STANDARD.
      </h2>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))', gap: 16 }}>
        {yachts.map((yacht, index) => (
          <motion.div
            key={yacht.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -4, boxShadow: '0 12px 48px rgba(0,0,0,0.12)' }}
            className="yacht-card"
            style={{
              position: 'relative',
              overflow: 'hidden',
              borderRadius: 4,
              border: '1px solid rgba(12,12,14,0.06)',
              background: 'white',
              boxShadow: '0 2px 20px rgba(0,0,0,0.05)',
            }}
          >
            <div style={{ aspectRatio: '9/16', overflow: 'hidden', position: 'relative', background: '#0b1220' }}>
              <video
                className="yacht-card-video"
                src={`/videos/fleet-${yacht.id}.mp4`}
                autoPlay
                loop
                muted
                playsInline
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  transition: 'transform 0.8s var(--ease-luxury)',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background:
                    'linear-gradient(to top, rgba(10,15,26,0.85) 0%, rgba(0,0,0,0.1) 60%, transparent 100%)',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  top: 16,
                  right: 16,
                  background: 'rgba(0,0,0,0.2)',
                  backdropFilter: 'blur(8px)',
                  borderRadius: 100,
                  padding: '6px 14px',
                  fontSize: 8,
                  letterSpacing: '0.3em',
                  color: 'white',
                  border: '1px solid rgba(255,255,255,0.15)',
                }}
              >
                PRIVATE
              </div>
              <div style={{ position: 'absolute', bottom: 20, left: 20 }}>
                <div style={{ fontSize: 8, letterSpacing: '0.25em', color: 'rgba(255,255,255,0.5)', marginBottom: 4 }}>
                  {yacht.tagline}
                </div>
                <div style={{ fontSize: 17, letterSpacing: '0.08em', color: 'white' }}>{yacht.name}</div>
              </div>
            </div>

            <div style={{ background: 'white', padding: '24px 24px 28px' }}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(4, 1fr)',
                  gap: '8px 4px',
                  marginBottom: 20,
                }}
              >
                {yacht.quickSpecs.map((spec) => (
                  <div key={spec.label}>
                    <div style={{ fontSize: 8, letterSpacing: '0.25em', color: 'rgba(12,12,14,0.38)', marginBottom: 2 }}>
                      {spec.label}
                    </div>
                    <div style={{ fontSize: 12, letterSpacing: '0.1em', color: 'var(--accent)', fontWeight: 400 }}>
                      {spec.value}
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', gap: 8 }}>
                <button
                  type="button"
                  onClick={() => setSelectedYacht(yacht.id)}
                  style={{
                    background: 'var(--accent)',
                    color: 'white',
                    padding: '10px 0',
                    flex: 1,
                    fontSize: 9,
                    letterSpacing: '0.2em',
                    borderRadius: 2,
                    border: 'none',
                    cursor: 'pointer',
                    fontFamily: 'inherit',
                  }}
                >
                  QUICK SPECS
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedYacht(yacht.id)}
                  style={{
                    background: 'transparent',
                    border: '1px solid rgba(12,12,14,0.5)',
                    color: 'rgba(12,12,14,0.5)',
                    padding: '10px 0',
                    flex: 1,
                    fontSize: 9,
                    letterSpacing: '0.2em',
                    borderRadius: 2,
                    cursor: 'pointer',
                    fontFamily: 'inherit',
                  }}
                >
                  FULL SHEET
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <button
        type="button"
        style={{
          display: 'block',
          margin: '48px auto 0',
          background: 'var(--accent)',
          color: 'white',
          padding: '14px 40px',
          fontSize: 10,
          letterSpacing: '0.22em',
          borderRadius: 2,
          border: 'none',
          cursor: 'pointer',
          fontFamily: 'inherit',
        }}
      >
        COMPARE ALL THREE
      </button>

      <SpecDrawer yachtId={selectedYacht} onClose={() => setSelectedYacht(null)} />
    </section>
  )
}
