import { useEffect, useRef } from 'react'
import { motion } from 'motion/react'

interface FleetSpec {
  label: string
  value: string
}

interface FleetVideoProps {
  videoSrc: string
  name: string
  specs: FleetSpec[]
  delay: number
  isOpen: boolean
}

export default function FleetVideo({ videoSrc, name, specs, delay, isOpen }: FleetVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (isOpen && entry.isIntersecting) {
          video.play().catch(() => undefined)
        } else {
          video.pause()
        }
      },
      { threshold: 0.35 },
    )

    observer.observe(video)
    return () => observer.disconnect()
  }, [isOpen])

  return (
    <motion.div
      initial={{ y: '100%' }}
      animate={{ y: 0 }}
      transition={{ duration: 0.9 + delay, ease: [0.19, 1, 0.22, 1] }}
      className="fleet-video-panel"
      style={{ width: '33.333%', height: '100%', position: 'relative', overflow: 'hidden', flexShrink: 0 }}
    >
      <video
        ref={videoRef}
        src={videoSrc}
        preload="metadata"
        loop
        muted
        playsInline
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, transparent 55%)',
        }}
      />
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: 40 }}>
        <div style={{ fontSize: 'clamp(28px, 2.5vw, 44px)', color: 'white', letterSpacing: '-0.01em', marginBottom: 20 }}>
          {name}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '18px 24px' }}>
          {specs.map((spec) => (
            <div key={spec.label}>
              <div style={{ fontSize: 8, color: 'rgba(255,255,255,0.4)', letterSpacing: '0.3em', marginBottom: 4 }}>
                {spec.label}
              </div>
              <div style={{ fontSize: 13, color: 'white', letterSpacing: '0.1em' }}>{spec.value}</div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}
