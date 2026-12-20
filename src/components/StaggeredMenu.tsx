import { useEffect, useRef } from 'react'
import gsap from 'gsap'

interface StaggeredMenuProps {
  isOpen: boolean
  onToggle: () => void
  onFleetOpen: () => void
  onMembershipOpen: () => void
}

const navItems = ['HOME', 'OUR FLEET', 'MEMBERSHIP', 'REGATTAS & EVENTS', 'ACADEMY', 'CONTACT']

export default function StaggeredMenu({ isOpen, onToggle, onFleetOpen, onMembershipOpen }: StaggeredMenuProps) {
  const panelRef = useRef<HTMLDivElement>(null)
  const prelayer1Ref = useRef<HTMLDivElement>(null)
  const prelayer2Ref = useRef<HTMLDivElement>(null)
  const navItemsRef = useRef<(HTMLLIElement | null)[]>([])
  const socialsRef = useRef<HTMLDivElement>(null)
  const menuLabelRef = useRef<HTMLSpanElement>(null)
  const closeLabelRef = useRef<HTMLSpanElement>(null)
  const timelineRef = useRef<ReturnType<typeof gsap.timeline> | null>(null)
  const didMountRef = useRef(false)

  const handleFleetClick = () => {
    onFleetOpen()
    onToggle()
  }

  const scrollToSection = (id: string) => {
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 650)
  }

  const handleNavClick = (item: string) => {
    if (item === 'OUR FLEET') {
      handleFleetClick()
      return
    }

    if (item === 'MEMBERSHIP') {
      onMembershipOpen()
      onToggle()
      return
    }

    onToggle()

    if (item === 'HOME') {
      setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 650)
      return
    }
    if (item === 'REGATTAS & EVENTS') scrollToSection('experiences')
    if (item === 'ACADEMY') scrollToSection('academy')
    if (item === 'CONTACT') scrollToSection('concierge')
  }

  useEffect(() => {
    if (!didMountRef.current) {
      didMountRef.current = true
      if (!isOpen) return
    }

    const panel = panelRef.current
    const prelayer1 = prelayer1Ref.current
    const prelayer2 = prelayer2Ref.current
    const menuLabel = menuLabelRef.current
    const closeLabel = closeLabelRef.current
    const navLinks = navItemsRef.current
      .map((item) => item?.firstElementChild)
      .filter((item): item is HTMLElement => item instanceof HTMLElement)

    if (!panel || !prelayer1 || !prelayer2 || !menuLabel || !closeLabel) return

    timelineRef.current?.kill()
    const timeline = gsap.timeline()
    timelineRef.current = timeline
    const offscreenLeft = -window.innerWidth

    if (isOpen) {
      gsap.set([prelayer1, prelayer2], { x: '100%' })
      gsap.set(panel, { x: '100%' })
      gsap.set(navLinks, { x: -40, opacity: 0 })

      timeline
        .to(menuLabel, { y: '-100%', duration: 0.4, ease: 'power3.inOut' }, 0)
        .to(closeLabel, { y: '0%', duration: 0.4, ease: 'power3.inOut' }, 0)
        .to(prelayer1, { x: 0, duration: 0.6, ease: 'power4.out' }, 0)
        .to(prelayer2, { x: 0, duration: 0.6, ease: 'power4.out' }, 0.08)
        .to(panel, { x: 0, duration: 0.8, ease: 'power4.out' }, 0.15)
        .to([prelayer1, prelayer2], { x: offscreenLeft, duration: 0.5, ease: 'power3.in' }, 0.5)
        .fromTo(
          navLinks,
          { x: -40, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.5, ease: 'power3.out', stagger: 0.06 },
          0.6,
        )
    } else {
      timeline
        .to(navLinks, { x: 40, opacity: 0, duration: 0.3, ease: 'power3.in', stagger: 0.04 }, 0)
        .to(panel, { x: '100%', duration: 0.6, ease: 'power4.in' }, 0.1)
        .to(menuLabel, { y: '0%', duration: 0.4, ease: 'power3.inOut' }, 0.2)
        .to(closeLabel, { y: '100%', duration: 0.4, ease: 'power3.inOut' }, 0.2)
    }

    return () => {
      timeline.kill()
    }
  }, [isOpen])

  return (
    <div className="staggered-menu">
      <button type="button" onClick={onToggle} className={`menu-toggle${isOpen ? ' is-open' : ''}`}>
        <span className="menu-toggle-label">
          <span ref={menuLabelRef}>MENU</span>
          <span ref={closeLabelRef} style={{ transform: 'translateY(100%)' }}>
            CLOSE
          </span>
        </span>
        <span className="menu-toggle-icon">+</span>
      </button>

      <div ref={prelayer1Ref} className="menu-prelayer menu-prelayer-1" />
      <div ref={prelayer2Ref} className="menu-prelayer menu-prelayer-2" />

      <div ref={panelRef} className="menu-panel">
        <ul className="menu-nav">
          {navItems.map((item, index) => (
            <li key={item} ref={(element) => { navItemsRef.current[index] = element }}>
              <a
                href="#"
                onClick={(event) => {
                  event.preventDefault()
                  handleNavClick(item)
                }}
              >
                <span>{item}</span>
              </a>
            </li>
          ))}
        </ul>

        <div ref={socialsRef} className="menu-socials">
          <span className="menu-socials-title">FOLLOW</span>
          <div className="menu-socials-links">
            {[
              { label: 'INSTAGRAM', href: 'https://www.instagram.com/yorch/' },
              { label: 'FACEBOOK', href: 'https://www.facebook.com/yorch/' },
              { label: 'TWITTER', href: 'https://twitter.com/yorch' },
            ].map((social) => (
              <a key={social.label} href={social.href} target="_blank" rel="noreferrer">
                {social.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
