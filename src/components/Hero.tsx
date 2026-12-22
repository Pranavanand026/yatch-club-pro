import { useEffect, useRef, useState } from 'react'
import { motion, type Variants } from 'motion/react'

interface HeroProps {
  fleetOpen: boolean
  menuOpen: boolean
}

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
}

const textVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.96, ease: [0.22, 1, 0.36, 1] },
  },
}

const headlineLines = [
  { text: 'THE OCEAN', italic: false },
  { text: 'IS YOURS.', italic: true },
  { text: 'CLAIM IT', italic: false },
  { text: 'NOW.', italic: true },
]

export default function Hero({ fleetOpen, menuOpen }: HeroProps) {
  const [scrolled, setScrolled] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = videoRef.current
    const handleScroll = () => {
      const pastHero = window.scrollY > window.innerHeight * 0.75
      setScrolled(window.scrollY > 100)
      if (!video) return
      if (pastHero || fleetOpen || menuOpen) {
        video.pause()
      } else {
        video.play().catch(() => {})
      }
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [fleetOpen, menuOpen])

  return (
    <>
      <div
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 0,
          overflow: 'hidden',
          filter: fleetOpen ? 'blur(100px)' : 'blur(0px)',
          transition: fleetOpen
            ? 'filter 1.56s cubic-bezier(0.19,1,0.22,1)'
            : 'filter 1.3s cubic-bezier(0.19,1,0.22,1)',
        }}
      >
        <video
          ref={videoRef}
          src="/videos/hero-bg.mp4"
          autoPlay
          loop
          muted
          playsInline
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center center',
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(to bottom, rgba(0,0,0,0.18) 0%, rgba(0,0,0,0.05) 50%, rgba(0,0,0,0.45) 100%)',
          }}
        />
      </div>

      <div
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 20,
          pointerEvents: 'none',
        }}
      >
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={fleetOpen ? 'hidden' : 'visible'}
          style={{
            position: 'absolute',
            top: '50%',
            left: 'clamp(24px, 6vw, 96px)',
            transform: 'translateY(-52%)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            textAlign: 'left',
            maxWidth: 'clamp(340px, 48vw, 640px)',
          }}
        >
          <motion.div
            variants={textVariants}
            style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 24 }}
          >
            <div style={{ width: 28, height: 1, background: 'rgba(255,255,255,0.5)' }} />
            <span style={{ fontSize: 9, letterSpacing: '0.35em', color: 'rgba(255,255,255,0.7)' }}>
              PRIVATE MEMBERSHIP · EST. 1975
            </span>
          </motion.div>

          {headlineLines.map((line) => (
            <div key={line.text} style={{ overflow: 'hidden' }}>
              <motion.div
                variants={textVariants}
                style={{
                  fontSize: 'clamp(48px, 9.5vw, 130px)',
                  fontWeight: 400,
                  lineHeight: 0.91,
                  letterSpacing: '-0.01em',
                  textTransform: 'uppercase',
                  color: 'white',
                  textShadow: '0 4px 32px rgba(0,0,0,0.35)',
                  fontStyle: line.italic ? 'italic' : 'normal',
                }}
              >
                {line.text}
              </motion.div>
            </div>
          ))}

          <motion.div
            variants={textVariants}
            style={{
              marginTop: 28,
              fontSize: 'clamp(10px, 1vw, 11px)',
              letterSpacing: '0.2em',
              maxWidth: 340,
              lineHeight: 1.9,
              color: 'rgba(255,255,255,0.6)',
              textShadow: '0 2px 8px rgba(0,0,0,0.3)',
            }}
          >
            A PRIVATE WORLD ON OPEN WATER. CURATED VOYAGES, THREE EXTRAORDINARY VESSELS, AND A CIRCLE OF
            MEMBERS WHO UNDERSTAND THAT TRUE LUXURY HAS NO HORIZON.
          </motion.div>
        </motion.div>

        {!scrolled && (
          <div
            style={{
              position: 'absolute',
              bottom: 'calc(40px + env(safe-area-inset-bottom, 0px))',
              left: '50%',
              transform: 'translateX(-50%)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 12,
            }}
          >
            <div style={{ position: 'relative', width: 1, height: 48, background: 'rgba(255,255,255,0.2)', overflow: 'hidden' }}>
              <div
                className="scroll-dot"
                style={{
                  position: 'absolute',
                  top: 0,
                  left: '50%',
                  width: 3,
                  height: 3,
                  borderRadius: '50%',
                  background: 'rgba(255,255,255,0.6)',
                  transform: 'translateX(-50%)',
                }}
              />
            </div>
            <span style={{ fontSize: 9, letterSpacing: '0.3em', color: 'rgba(255,255,255,0.3)' }}>SCROLL</span>
          </div>
        )}
      </div>

      <button
        type="button"
        className="glass-mid"
        style={{
          position: 'fixed',
          bottom: 'calc(32px + env(safe-area-inset-bottom, 0px))',
          right: 'calc(32px + env(safe-area-inset-right, 0px))',
          zIndex: 50,
          padding: 'clamp(12px, 1.2vw, 16px) clamp(24px, 3vw, 40px)',
          fontSize: 'clamp(11px, 1vw, 14px)',
          letterSpacing: '0.2em',
          color: 'white',
          border: 'none',
          cursor: 'pointer',
          fontFamily: 'inherit',
          transform: menuOpen
            ? 'translateX(calc(-1 * clamp(260px, 38vw, 420px)))'
            : fleetOpen
              ? 'translateX(200px)'
              : 'none',
          opacity: fleetOpen ? 0 : 1,
          transition: 'transform 0.8s cubic-bezier(0.16,1,0.3,1), opacity 0.5s ease',
        }}
      >
        JOIN THE CLUB
      </button>
    </>
  )
}
