import { AnimatePresence, motion } from 'motion/react'
import { yachts } from '../data/yachts'

interface SpecDrawerProps {
  yachtId: string | null
  onClose: () => void
}

export default function SpecDrawer({ yachtId, onClose }: SpecDrawerProps) {
  const yacht = yachts.find((item) => item.id === yachtId)

  return (
    <>
      <AnimatePresence>
        {yacht && (
          <motion.div
            key="spec-drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 199,
              background: 'rgba(0,0,0,0.4)',
            }}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {yacht && (
          <motion.div
            key="spec-drawer-panel"
            initial={{ x: 400 }}
            animate={{ x: 0 }}
            exit={{ x: 400 }}
            transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1] }}
            className="spec-drawer"
            style={{
              position: 'fixed',
              top: 0,
              right: 0,
              width: 440,
              height: '100vh',
              zIndex: 200,
              overflowY: 'auto',
              padding: 40,
            }}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close specifications"
              style={{
                position: 'absolute',
                top: 24,
                right: 24,
                width: 34,
                height: 34,
                borderRadius: '50%',
                background: 'none',
                border: '1px solid rgba(12,12,14,0.15)',
                color: '#0c0c0e',
                fontSize: 18,
                lineHeight: 1,
                cursor: 'pointer',
                fontFamily: 'inherit',
              }}
            >
              ×
            </button>

            <div style={{ marginBottom: 36 }}>
              <div style={{ fontSize: 8, letterSpacing: '0.3em', color: 'rgba(12,12,14,0.45)', marginBottom: 10 }}>
                {yacht.tagline}
              </div>
              <h3 style={{ fontSize: 32, fontWeight: 400, letterSpacing: '-0.01em', color: '#0c0c0e', marginBottom: 12 }}>
                {yacht.name}
              </h3>
              <p style={{ fontSize: 10, lineHeight: 1.9, letterSpacing: '0.14em', color: 'rgba(12,12,14,0.55)' }}>
                FULL SPECIFICATION SHEET FOR MEMBER REVIEW.
              </p>
            </div>

            {yacht.fullSpecs.map((category) => (
              <div key={category.title} style={{ marginBottom: 32 }}>
                <div style={{ fontSize: 10, letterSpacing: '0.3em', color: 'var(--accent)', marginBottom: 16 }}>
                  {category.title}
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '14px 24px' }}>
                  {category.specs.map((spec) => (
                    <div key={spec.label}>
                      <div style={{ fontSize: 8, letterSpacing: '0.22em', color: 'rgba(12,12,14,0.38)', marginBottom: 3 }}>
                        {spec.label}
                      </div>
                      <div style={{ fontSize: 11, letterSpacing: '0.08em', color: '#0c0c0e' }}>{spec.value}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
