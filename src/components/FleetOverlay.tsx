import { AnimatePresence, motion } from 'motion/react'
import FleetVideo from './FleetVideo'

interface FleetOverlayProps {
  isOpen: boolean
  onClose: () => void
}

const fleet = [
  {
    name: 'OCEAN ECLIPSE',
    videoSrc: '/videos/fleet-ocean-eclipse.mp4',
    delay: 0,
    specs: [
      { label: 'LENGTH', value: '162FT' },
      { label: 'CRUISING SPEED', value: '14 KNOTS' },
      { label: 'GUESTS UP TO', value: '12' },
      { label: 'CABINS', value: '7 STATEROOMS' },
    ],
  },
  {
    name: 'BLACK SOVEREIGN',
    videoSrc: '/videos/fleet-black-sovereign.mp4',
    delay: 0.12,
    specs: [
      { label: 'LENGTH', value: '138FT' },
      { label: 'TOP SPEED', value: '19 KNOTS' },
      { label: 'HULL', value: 'STEEL & ALUMINIUM' },
      { label: 'ENGINES', value: '2×MTU 12V 4000' },
    ],
  },
  {
    name: 'AZURE HORIZON',
    videoSrc: '/videos/fleet-azure-horizon.mp4',
    delay: 0.24,
    specs: [
      { label: 'LENGTH', value: '120FT' },
      { label: 'RANGE', value: '4100NM' },
      { label: 'GUESTS', value: '8 + 12 CREW' },
      { label: 'DECK', value: 'SUN DECK WITH JACUZZI' },
    ],
  },
]

export default function FleetOverlay({ isOpen, onClose }: FleetOverlayProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="fleet-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { duration: 0.3 } }}
          exit={{ opacity: 0, transition: { duration: 0.5, delay: 0.3 } }}
          className="fleet-overlay"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 110,
            display: 'flex',
            flexDirection: 'row',
            background: '#000',
          }}
        >
          {fleet.map((yacht) => (
            <FleetVideo
              key={yacht.name}
              videoSrc={yacht.videoSrc}
              name={yacht.name}
              specs={yacht.specs}
              delay={yacht.delay}
              isOpen={isOpen}
            />
          ))}

          <motion.button
            type="button"
            onClick={onClose}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0, transition: { delay: 0.5 } }}
            style={{
              position: 'fixed',
              top: 'calc(32px + env(safe-area-inset-top, 0px))',
              right: 'calc(32px + env(safe-area-inset-right, 0px))',
              zIndex: 120,
              border: '1px solid rgba(255,255,255,0.2)',
              borderRadius: 100,
              padding: '12px 28px',
              color: 'white',
              background: 'transparent',
              fontSize: 10,
              letterSpacing: '0.22em',
              cursor: 'pointer',
              fontFamily: 'inherit',
            }}
          >
            × CLOSE
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
