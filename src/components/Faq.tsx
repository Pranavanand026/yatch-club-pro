import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'

const faqs = [
  {
    question: 'HOW DOES MEMBERSHIP WORK?',
    answer:
      'MEMBERSHIP IS ANNUAL AND AVAILABLE IN THREE TIERS. SIGNATURE OFFERS BERTH ACCESS AND CONCIERGE SUPPORT, COMMODORE ADDS PRIORITY FLEET BOOKING AND RACE PROGRAMMES, WHILE FOUNDERS\' CIRCLE REMAINS BY INVITATION.',
  },
  {
    question: 'WHAT VESSELS ARE IN THE FLEET?',
    answer:
      'THE FLEET COMPRISES OCEAN ECLIPSE, BLACK SOVEREIGN, AND AZURE HORIZON — THREE EXTRAORDINARY YACHTS BUILT FOR LONG PASSAGES, PRIVATE ENTERTAINING, AND THE DISCIPLINE OF OPEN WATER.',
  },
  {
    question: 'CAN I CHARTER FOR CORPORATE EVENTS?',
    answer:
      'YES. YORCH REGULARLY HOSTS BOARD MEETINGS, CLIENT RETREATS, AND PRIVATE CELEBRATIONS WITH FULL SERVICE, INCLUDING CREW, CATERING, SECURITY COORDINATION, AND ITINERARY DESIGN.',
  },
  {
    question: 'IS YORCH AVAILABLE INTERNATIONALLY?',
    answer:
      'YES. OPERATIONS SPAN THE MEDITERRANEAN, CARIBBEAN, AND PACIFIC, WITH CUSTOM VOYAGES AVAILABLE TO MEMBERS WHO REQUEST A PRIVATE PASSAGE.',
  },
  {
    question: 'HOW DO I JOIN THE RACING PROGRAMME?',
    answer:
      'THE RACING PROGRAMME IS OPEN FROM THE COMMODORE TIER UPWARD, WITH ENTRIES, COACHING, AND CREW SUPPORT AVAILABLE THROUGH THE ACADEMY AND CLUB CALENDAR.',
  },
  {
    question: 'WHAT DOES THE CONCIERGE SERVICE COVER?',
    answer:
      'EVERYTHING FROM PROVISIONING AND BERTHING TO CUSTOMS, TENDER LOGISTICS, PRIVATE CHEFS, AND THE QUIET ARRANGEMENTS THAT MAKE A VOYAGE FEEL EFFORTLESS.',
  },
]

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section style={{ backgroundColor: 'var(--bg-base)', maxWidth: 800, margin: '0 auto', padding: 'clamp(80px, 10vw, 140px) clamp(24px, 6vw, 96px)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 24 }}>
        <div style={{ width: 40, height: 2, background: 'var(--accent)' }} />
        <span style={{ fontSize: 10, letterSpacing: '0.3em', color: 'rgba(12,12,14,0.5)' }}>FAQ</span>
      </div>
      <h2 style={{ fontSize: 'clamp(32px, 4vw, 56px)', fontWeight: 400, lineHeight: 0.95, color: '#0c0c0e', marginBottom: 48 }}>
        WHAT YOU NEED TO KNOW.
      </h2>

      <div>
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index
          return (
            <div key={faq.question}>
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : index)}
                style={{
                  width: '100%',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  cursor: 'pointer',
                  padding: '24px 0',
                  border: 'none',
                  borderBottom: '1px solid rgba(12,12,14,0.08)',
                  background: 'none',
                  fontFamily: 'inherit',
                }}
              >
                <span style={{ fontSize: 12, letterSpacing: '0.12em', color: isOpen ? '#0c0c0e' : 'rgba(12,12,14,0.6)', textAlign: 'left' }}>
                  {faq.question}
                </span>
                <span
                  style={{
                    fontSize: 14,
                    color: 'rgba(12,12,14,0.45)',
                    transition: 'transform 0.4s ease',
                    transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                  }}
                >
                  ↓
                </span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    style={{ overflow: 'hidden' }}
                  >
                    <p style={{ fontSize: 10, lineHeight: 1.9, letterSpacing: '0.15em', color: 'rgba(12,12,14,0.52)', padding: '0 0 24px', margin: 0 }}>
                      {faq.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )
        })}
      </div>
    </section>
  )
}
