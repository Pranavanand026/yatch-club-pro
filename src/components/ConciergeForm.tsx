import { motion } from 'motion/react'
import type { CSSProperties } from 'react'

const inputStyle: CSSProperties = {
  background: 'rgba(12,12,14,0.04)',
  border: '1px solid rgba(12,12,14,0.1)',
  color: '#0c0c0e',
  fontSize: 16,
  letterSpacing: '0.08em',
  padding: '14px 16px',
  minHeight: 48,
  boxSizing: 'border-box',
  borderRadius: 2,
  width: '100%',
  fontFamily: 'inherit',
  textTransform: 'uppercase' as const,
}

const labelStyle = {
  fontSize: 8,
  letterSpacing: '0.3em',
  color: 'rgba(12,12,14,0.5)',
  marginBottom: 6,
  display: 'block',
}

export default function ConciergeForm() {
  return (
    <section id="concierge" style={{ backgroundColor: 'var(--bg-base)', width: '100%', maxWidth: 1600, margin: '0 auto', padding: 'clamp(80px, 10vw, 140px) clamp(24px, 6vw, 96px)' }}>
      <div style={{ textAlign: 'center', marginBottom: 56 }}>
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 16, marginBottom: 20 }}>
          <div style={{ width: 24, height: 1, background: 'var(--accent)' }} />
          <span style={{ fontSize: 10, letterSpacing: '0.3em', color: 'rgba(12,12,14,0.5)' }}>PRIVATE CONCIERGE</span>
          <div style={{ width: 24, height: 1, background: 'var(--accent)' }} />
        </div>
        <h2 style={{ fontSize: 'clamp(40px, 6vw, 80px)', fontWeight: 400, lineHeight: 0.95, color: '#0c0c0e' }}>
          CHARTER A
          <br />
          MOMENT.
        </h2>
      </div>

      <form
        onSubmit={(event) => {
          event.preventDefault()
        }}
        style={{
          maxWidth: 720,
          margin: '0 auto',
          background: 'white',
          border: '1px solid rgba(12,12,14,0.06)',
          boxShadow: '0 4px 40px rgba(0,0,0,0.06)',
          borderRadius: 4,
          padding: 'clamp(32px, 5vw, 56px)',
        }}
      >
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))', gap: 16, marginBottom: 16 }}>
          <div>
            <label htmlFor="full-name" style={labelStyle}>FULL NAME</label>
            <input id="full-name" name="fullName" type="text" autoComplete="name" required style={inputStyle} placeholder="ENTER YOUR FULL NAME" />
          </div>
          <div>
            <label htmlFor="email" style={labelStyle}>EMAIL ADDRESS</label>
            <input id="email" name="email" type="email" autoComplete="email" required style={inputStyle} placeholder="NAME@EXAMPLE.COM" />
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))', gap: 16, marginBottom: 16 }}>
          <div>
            <label htmlFor="phone" style={labelStyle}>PHONE NUMBER</label>
            <input id="phone" name="phone" type="tel" autoComplete="tel" style={inputStyle} placeholder="+00 0000 000 000" />
          </div>
          <div>
            <label htmlFor="vessel" style={labelStyle}>PREFERRED VESSEL</label>
            <select id="vessel" name="vessel" style={inputStyle} defaultValue="NO PREFERENCE">
              <option>OCEAN ECLIPSE</option>
              <option>BLACK SOVEREIGN</option>
              <option>AZURE HORIZON</option>
              <option>NO PREFERENCE</option>
            </select>
          </div>
        </div>

        <div style={{ marginBottom: 16 }}>
          <label htmlFor="destination" style={labelStyle}>DESTINATION OR REGION</label>
          <input id="destination" name="destination" type="text" autoComplete="off" style={inputStyle} placeholder="MEDITERRANEAN, CARIBBEAN, PACIFIC..." />
        </div>

        <div style={{ marginBottom: 16 }}>
          <label htmlFor="dates" style={labelStyle}>PREFERRED DATES</label>
          <input id="dates" name="dates" type="text" autoComplete="off" style={inputStyle} placeholder="PLEASE SPECIFY OR NOTE FLEXIBILITY" />
        </div>

        <div style={{ marginBottom: 24 }}>
          <label htmlFor="requests" style={labelStyle}>ADDITIONAL REQUESTS</label>
          <textarea
            id="requests"
            name="requests"
            rows={4}
            autoComplete="off"
            style={{ ...inputStyle, resize: 'vertical', minHeight: 120 }}
            placeholder="SHARE ANY PARTICULAR WISHES OR REQUIREMENTS..."
          />
        </div>

        <motion.button
          type="submit"
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
          style={{
            width: '100%',
            background: 'var(--accent)',
            color: 'white',
            padding: 16,
            fontSize: 10,
            letterSpacing: '0.25em',
            borderRadius: 2,
            border: 'none',
            cursor: 'pointer',
            fontFamily: 'inherit',
            marginTop: 8,
          }}
        >
          SUBMIT REQUEST
        </motion.button>

        <div style={{ fontSize: 8, letterSpacing: '0.2em', color: 'rgba(12,12,14,0.35)', textAlign: 'center', marginTop: 16 }}>
          ALL ENQUIRIES ARE HANDLED WITH THE STRICTEST CONFIDENCE.
        </div>
      </form>
    </section>
  )
}
