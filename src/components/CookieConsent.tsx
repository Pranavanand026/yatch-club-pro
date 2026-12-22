import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'

export default function CookieConsent() {
  const [visible, setVisible] = useState(true)

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          className="glass-mid"
          style={{
            position: 'fixed',
            bottom: 'calc(24px + env(safe-area-inset-bottom, 0px))',
            left: 'calc(24px + env(safe-area-inset-left, 0px))',
            zIndex: 999,
            borderRadius: 4,
            padding: '20px 24px',
            maxWidth: 320,
          }}
        >
          <p style={{ fontSize: 9, letterSpacing: '0.2em', color: 'rgba(255,255,255,0.7)', margin: '0 0 16px' }}>
            THIS SITE USES COOKIES TO IMPROVE YOUR EXPERIENCE.
          </p>
          <div style={{ display: 'flex', gap: 8 }}>
            <button
              type="button"
              onClick={() => setVisible(false)}
              style={{
                background: 'var(--accent)',
                color: 'white',
                fontSize: 8,
                padding: '8px 16px',
                borderRadius: 2,
                border: 'none',
                cursor: 'pointer',
                fontFamily: 'inherit',
                letterSpacing: '0.15em',
              }}
            >
              ACCEPT
            </button>
            <button
              type="button"
              onClick={() => setVisible(false)}
              style={{
                background: 'transparent',
                color: 'white',
                fontSize: 8,
                padding: '8px 16px',
                borderRadius: 2,
                border: '1px solid rgba(255,255,255,0.2)',
                cursor: 'pointer',
                fontFamily: 'inherit',
                letterSpacing: '0.15em',
              }}
            >
              DECLINE
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
