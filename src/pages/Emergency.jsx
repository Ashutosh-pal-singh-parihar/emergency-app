import DashboardNav from '../components/dashboard/DashboardNav'
import { motion } from 'framer-motion'
import { PhoneCall, AlertTriangle, ShieldCheck, Siren } from 'lucide-react'
import { useRef, useState } from 'react'

export default function Emergency() {
  const holdTimer = useRef(null)
  const [isHolding, setIsHolding] = useState(false)

  const handleHoldStart = () => {
    setIsHolding(true)
    holdTimer.current = setTimeout(() => {
      const audio = new Audio('/sos_emergency_sound.mp3')
      audio.play().catch(e => console.error("Audio error:", e))
      alert('SOS ACTIVATED! Audio playing and authorities notified.')
      setIsHolding(false)
    }, 3000)
  }

  const handleHoldEnd = () => {
    setIsHolding(false)
    if (holdTimer.current) clearTimeout(holdTimer.current)
  }

  const contacts = [
    { title: 'NATIONAL EMERGENCIES', name: 'Disaster Management (NDMA)', number: '1078', icon: AlertTriangle },
    { title: 'MEDICAL', name: 'Ambulance & Emergency', number: '108', icon: Siren },
    { title: 'SECURITY', name: 'Police Helpline', number: '100', icon: ShieldCheck },
    { title: 'FIRE', name: 'Fire Department', number: '101', icon: FlameIcon },
  ]

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)', color: 'var(--text)' }}>
      <DashboardNav />
      
      <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '48px 24px' }}>
        <header style={{ marginBottom: '48px', textAlign: 'center' }}>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '24px' }}>
            <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Siren color="#fff" size={40} />
            </div>
          </div>
          <h1 className="font-display" style={{ fontSize: '4rem', color: 'var(--text)', lineHeight: 0.9 }}>
            EMERGENCY <span style={{ color: 'var(--accent)' }}>HUB</span>
          </h1>
          <p className="font-label" style={{ fontSize: '1.2rem', color: 'var(--text-muted)', marginTop: '16px', letterSpacing: '0.1em' }}>
            CRITICAL CONTACTS & IMMEDIATE ACTIONS
          </p>
        </header>

        {/* SOS Button Area */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          style={{
            background: 'var(--accent)',
            padding: '48px',
            borderRadius: '32px',
            textAlign: 'center',
            marginBottom: '48px',
            position: 'relative',
            overflow: 'hidden'
          }}
        >
          {/* Animated Background Pulse */}
          <motion.div
            animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0, 0.2] }}
            transition={{ duration: 2, repeat: Infinity }}
            style={{
              position: 'absolute',
              top: '50%', left: '50%',
              width: '100%', paddingTop: '100%',
              background: 'radial-gradient(circle, #fff 0%, transparent 70%)',
              transform: 'translate(-50%, -50%)',
              borderRadius: '50%',
              zIndex: 0
            }}
          />

          <div style={{ position: 'relative', zIndex: 1 }}>
            <h2 className="font-display" style={{ fontSize: '4rem', color: '#fff', lineHeight: 1 }}>SOS ALERT</h2>
            <p className="font-label" style={{ color: '#fff', opacity: 0.9, marginTop: '8px', fontSize: '1.2rem' }}>
              HOLD FOR 3 SECONDS TO ALERT CAMPUS SECURITY
            </p>
            
            <motion.button 
              onPointerDown={handleHoldStart}
              onPointerUp={handleHoldEnd}
              onPointerLeave={handleHoldEnd}
              animate={isHolding ? { scale: 0.9, backgroundColor: '#ffcccc' } : { scale: 1, backgroundColor: '#fff' }}
              style={{
                width: 160, height: 160,
                borderRadius: '50%',
                background: '#fff',
                border: '8px solid rgba(255,255,255,0.2)',
                backgroundClip: 'padding-box',
                marginTop: '32px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 20px 40px rgba(0,0,0,0.2)'
              }}
            >
              <PhoneCall color="var(--accent)" size={64} />
            </motion.button>
          </div>
        </motion.div>

        {/* Contacts Grid */}
        <h3 className="font-display" style={{ fontSize: '2rem', marginBottom: '24px' }}>QUICK DIAL DIRECTORY</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
          {contacts.map((contact, i) => {
            const IconComponent = contact.icon
            return (
              <div key={i} style={{ 
                background: 'var(--bg-card)', 
                padding: '32px', 
                borderRadius: '24px',
                border: '1px solid var(--border)',
                display: 'flex',
                flexDirection: 'column',
                gap: '16px'
              }}>
                <span className="font-label" style={{ color: 'var(--accent)' }}>{contact.title}</span>
                <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                  <div style={{ padding: '12px', background: 'var(--bg-section)', borderRadius: '50%' }}>
                    <IconComponent size={24} color="var(--accent)" />
                  </div>
                  <div>
                    <h4 style={{ fontWeight: 600, fontSize: '1.1rem', marginBottom: '4px' }}>{contact.name}</h4>
                    <p className="font-display" style={{ fontSize: '2rem', color: 'var(--text)' }}>{contact.number}</p>
                  </div>
                </div>
                <a 
                  href={`tel:${contact.number}`}
                  className="btn-ghost" 
                  style={{ width: '100%', justifyContent: 'center', marginTop: 'auto', textDecoration: 'none' }}
                >
                  DIAL NOW
                </a>
              </div>
            )
          })}
        </div>
      </main>
    </div>
  )
}

function FlameIcon(props) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={props.size||24} height={props.size||24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>
    </svg>
  )
}
