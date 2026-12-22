import { useEffect, useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import RippleTrail from './components/RippleTrail'
import StaggeredMenu from './components/StaggeredMenu'
import FleetOverlay from './components/FleetOverlay'
import BrandManifesto from './components/BrandManifesto'
import Experiences from './components/Experiences'
import YachtSpecs from './components/YachtSpecs'
import Testimonials from './components/Testimonials'
import Membership from './components/Membership'
import Academy from './components/Academy'
import ConciergeForm from './components/ConciergeForm'
import Faq from './components/Faq'
import PressStrip from './components/PressStrip'
import Footer from './components/Footer'
import CookieConsent from './components/CookieConsent'
import Blog from './components/pages/Blog'
import JourneysPage from './components/pages/JourneysPage'
import MembershipPage from './components/pages/MembershipPage'
import AboutPage from './components/pages/AboutPage'

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [fleetOpen, setFleetOpen] = useState(false)
  const [blogOpen, setBlogOpen] = useState(false)
  const [journeysOpen, setJourneysOpen] = useState(false)
  const [membershipOpen, setMembershipOpen] = useState(false)
  const [aboutOpen, setAboutOpen] = useState(false)

  const anyOverlayOpen = menuOpen || fleetOpen || blogOpen || journeysOpen || membershipOpen || aboutOpen

  useEffect(() => {
    document.body.style.overflow = anyOverlayOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [anyOverlayOpen])

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      if (aboutOpen) setAboutOpen(false)
      else if (blogOpen) setBlogOpen(false)
      else if (journeysOpen) setJourneysOpen(false)
      else if (membershipOpen) setMembershipOpen(false)
      else if (fleetOpen) setFleetOpen(false)
      else if (menuOpen) setMenuOpen(false)
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [aboutOpen, blogOpen, journeysOpen, membershipOpen, fleetOpen, menuOpen])

  return (
    <>
      <a href="#main-content" className="skip-link">
        SKIP TO CONTENT
      </a>
      <Header
        menuOpen={menuOpen}
        onBlogOpen={() => setBlogOpen(true)}
        onFleetOpen={() => {
          setFleetOpen(true)
          setMenuOpen(false)
        }}
        onJourneysOpen={() => setJourneysOpen(true)}
        onMembershipOpen={() => setMembershipOpen(true)}
        onAboutOpen={() => setAboutOpen(true)}
      />
      <Hero fleetOpen={fleetOpen} menuOpen={menuOpen} />
      <RippleTrail />
      <StaggeredMenu
        isOpen={menuOpen}
        onToggle={() => setMenuOpen((open) => !open)}
        onFleetOpen={() => setFleetOpen(true)}
        onMembershipOpen={() => setMembershipOpen(true)}
      />
      <FleetOverlay isOpen={fleetOpen} onClose={() => setFleetOpen(false)} />

      <div style={{ position: 'relative', zIndex: 25 }}>
        <div style={{ height: '100vh' }} />
        <div id="main-content" tabIndex={-1} style={{ backgroundColor: 'var(--bg-base)' }}>
          <BrandManifesto />
          <Experiences />
          <YachtSpecs />
          <Testimonials />
          <Membership />
          <Academy />
          <ConciergeForm />
          <Faq />
          <PressStrip />
          <Footer />
        </div>
      </div>

      <CookieConsent />
      <Blog isOpen={blogOpen} onClose={() => setBlogOpen(false)} />
      <JourneysPage isOpen={journeysOpen} onClose={() => setJourneysOpen(false)} />
      <MembershipPage isOpen={membershipOpen} onClose={() => setMembershipOpen(false)} />
      <AboutPage isOpen={aboutOpen} onClose={() => setAboutOpen(false)} />
    </>
  )
}
