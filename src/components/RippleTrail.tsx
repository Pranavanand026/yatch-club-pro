import { useEffect, useRef } from 'react'

interface Ripple {
  element: HTMLDivElement
  age: number
  active: boolean
}

export default function RippleTrail() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const ripples: Ripple[] = Array.from({ length: 80 }, () => {
      const element = document.createElement('div')
      element.style.position = 'absolute'
      element.style.borderRadius = '50%'
      element.style.opacity = '0'
      element.style.pointerEvents = 'none'
      element.style.willChange = 'transform, opacity'
      element.style.backdropFilter = 'url(#liquid-trail) blur(1px)'
      element.style.setProperty('-webkit-backdrop-filter', 'url(#liquid-trail) blur(1px)')
      element.style.boxShadow =
        'inset 0 0 30px rgba(255,255,255,0.1), 0 0 15px rgba(147,197,253,0.15)'
      container.appendChild(element)
      return { element, age: 0, active: false }
    })

    let lastX = 0
    let lastY = 0
    let hasLastPoint = false
    let frame = 0

    const spawnRipple = (x: number, y: number) => {
      const ripple = ripples.find((item) => !item.active)
      if (!ripple) return

      ripple.active = true
      ripple.age = 0
      ripple.element.style.left = `${x}px`
      ripple.element.style.top = `${y}px`
      ripple.element.style.width = '20px'
      ripple.element.style.height = '20px'
      ripple.element.style.opacity = '1'
    }

    const handleMouseMove = (event: MouseEvent) => {
      if (!hasLastPoint) {
        lastX = event.clientX
        lastY = event.clientY
        hasLastPoint = true
        return
      }

      const distance = Math.hypot(event.clientX - lastX, event.clientY - lastY)
      if (distance > 25) {
        spawnRipple(event.clientX, event.clientY)
        lastX = event.clientX
        lastY = event.clientY
      }
    }

    const tick = () => {
      ripples.forEach((ripple) => {
        if (!ripple.active) return

        ripple.age += 0.012
        if (ripple.age >= 1) {
          ripple.active = false
          ripple.element.style.opacity = '0'
          return
        }

        const size = 20 + ripple.age * (300 - 20)
        const opacity = 1 - Math.pow(ripple.age, 1.2)
        ripple.element.style.width = `${size}px`
        ripple.element.style.height = `${size}px`
        ripple.element.style.opacity = `${opacity}`
        ripple.element.style.transform = 'translate(-50%, -50%)'
      })
      frame = requestAnimationFrame(tick)
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    frame = requestAnimationFrame(tick)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      cancelAnimationFrame(frame)
      ripples.forEach((ripple) => ripple.element.remove())
    }
  }, [])

  return (
    <>
      <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
        <filter id="liquid-trail">
          <feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="2" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="30" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>
      <div ref={containerRef} style={{ position: 'fixed', inset: 0, zIndex: 30, pointerEvents: 'none' }} />
    </>
  )
}
