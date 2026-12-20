import { useEffect, useRef } from 'react'

interface HeaderProps {
  menuOpen: boolean
  onBlogOpen: () => void
  onFleetOpen: () => void
  onJourneysOpen: () => void
  onMembershipOpen: () => void
  onAboutOpen: () => void
}

const navLinks = [
  { label: 'JOURNEYS', onClick: 'journeys' },
  { label: 'FLEET', onClick: 'fleet' },
  { label: 'MEMBERSHIP', onClick: 'membership' },
  { label: 'ABOUT US', onClick: 'about' },
  { label: 'BLOG', onClick: 'blog' },
] as const

export default function Header({
  menuOpen,
  onBlogOpen,
  onFleetOpen,
  onJourneysOpen,
  onMembershipOpen,
  onAboutOpen,
}: HeaderProps) {
  const pillRef = useRef<HTMLDivElement>(null)

  const handlers = {
    journeys: onJourneysOpen,
    fleet: onFleetOpen,
    membership: onMembershipOpen,
    about: onAboutOpen,
    blog: onBlogOpen,
  } as const

  useEffect(() => {
    const handleScroll = () => {
      pillRef.current?.classList.toggle('scrolled', window.scrollY > 50)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div ref={pillRef} className="navbar-pill">
      <div
        style={{
          borderRight: '1px solid rgba(12,12,14,0.08)',
          padding: '0 20px 0 14px',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          gap: 10,
        }}
      >
        <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <circle cx="10" cy="5" r="2.4" stroke="#1c3557" strokeWidth="1.5" />
          <line x1="10" y1="7.4" x2="10" y2="16" stroke="#1c3557" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M5 11 Q10 14 15 11" stroke="#1c3557" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="7" y1="16" x2="13" y2="16" stroke="#1c3557" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
        <span style={{ fontSize: 16, letterSpacing: '0.28em', color: '#0c0c0e' }}>YORCH</span>
      </div>

      <nav style={{ display: 'flex', alignItems: 'center', height: '100%' }}>
        {navLinks.map((link) => (
          <a
            key={link.label}
            href="#"
            onClick={(event) => {
              event.preventDefault()
              handlers[link.onClick]()
            }}
            onMouseEnter={(event) => {
              event.currentTarget.style.color = '#0c0c0e'
            }}
            onMouseLeave={(event) => {
              event.currentTarget.style.color = 'rgba(12,12,14,0.55)'
            }}
            style={{
              padding: '0 16px',
              height: '100%',
              display: 'flex',
              alignItems: 'center',
              fontSize: 10,
              letterSpacing: '0.18em',
              color: 'rgba(12,12,14,0.55)',
              textDecoration: 'none',
            }}
          >
            {link.label}
          </a>
        ))}
      </nav>

      <button
        type="button"
        onMouseEnter={(event) => {
          event.currentTarget.style.background = '#253f63'
        }}
        onMouseLeave={(event) => {
          event.currentTarget.style.background = '#1c3557'
        }}
        style={{
          background: '#1c3557',
          borderRadius: '100px',
          padding: '9px 22px',
          fontSize: 10,
          color: 'white',
          border: 'none',
          cursor: 'pointer',
          fontFamily: 'inherit',
          letterSpacing: '0.18em',
          marginLeft: 'auto',
          transform: menuOpen ? 'translateX(calc(-1 * clamp(280px, 40vw, 440px)))' : 'none',
          transition: 'background 0.3s ease, transform 0.3s ease',
        }}
      >
        JOIN THE CLUB
      </button>
    </div>
  )
}
