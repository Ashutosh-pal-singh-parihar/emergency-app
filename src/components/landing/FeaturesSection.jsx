import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { FEATURES } from '../../lib/landingContent'
import { useAuth } from '../../context/AuthContext'
import FlipCard from './FlipCard'
import { MapPin, Gamepad2, Bot, LayoutDashboard } from 'lucide-react'

// Custom SVG illustration components for each feature
const FEATURE_VISUALS = [
  // Feature 1: Region-Specific Modules
  () => (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px', padding: '20px' }}>
      <svg viewBox="0 0 280 200" fill="none" style={{ width: '100%', maxWidth: '260px' }}>
        {/* India map outline (simplified) */}
        <path d="M140 20 C120 25 95 40 80 60 C65 80 60 100 65 120 C70 140 80 155 95 165 C105 172 115 178 125 190 C130 195 135 200 140 200 C145 200 150 195 155 190 C165 178 175 172 185 165 C200 155 210 140 215 120 C220 100 215 80 200 60 C185 40 160 25 140 20 Z"
              fill="var(--accent)" opacity="0.06" stroke="var(--accent)" strokeWidth="1.5" strokeOpacity="0.2"/>
        {/* State regions */}
        <circle cx="100" cy="80" r="14" fill="var(--accent)" opacity="0.12" stroke="var(--accent)" strokeWidth="1" strokeOpacity="0.25"/>
        <circle cx="170" cy="90" r="12" fill="var(--decor-yellow)" opacity="0.15" stroke="var(--decor-yellow)" strokeWidth="1" strokeOpacity="0.3"/>
        <circle cx="130" cy="130" r="16" fill="var(--accent-safe)" opacity="0.1" stroke="var(--accent-safe)" strokeWidth="1" strokeOpacity="0.25"/>
        {/* Disaster type icons */}
        <text x="96" y="84" fontSize="12" textAnchor="middle">🌊</text>
        <text x="166" y="94" fontSize="10" textAnchor="middle">🌍</text>
        <text x="126" y="134" fontSize="12" textAnchor="middle">🔥</text>
        {/* Connection lines */}
        <line x1="112" y1="85" x2="120" y2="120" stroke="var(--accent)" strokeWidth="1" opacity="0.15" strokeDasharray="4 4"/>
        <line x1="160" y1="95" x2="142" y2="122" stroke="var(--accent)" strokeWidth="1" opacity="0.15" strokeDasharray="4 4"/>
      </svg>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', justifyContent: 'center' }}>
        {['🌊 Flood', '🌍 Earthquake', '🔥 Fire', '🌪️ Cyclone', '⚡ Lightning'].map(badge => (
          <motion.span
            key={badge}
            whileHover={{ scale: 1.08, y: -2 }}
            style={{
              background: 'rgba(255,255,255,0.2)',
              color: '#fff',
              padding: '6px 14px',
              borderRadius: '9999px',
              fontSize: '0.8rem',
              fontWeight: 600,
              cursor: 'default',
              backdropFilter: 'blur(4px)',
            }}
          >{badge}</motion.span>
        ))}
      </div>
    </div>
  ),
  // Feature 2: Virtual Drill Simulator
  () => (
    <div style={{ width: '100%', display: 'flex', justifyContent: 'center', padding: '20px' }}>
      <svg viewBox="0 0 260 220" fill="none" style={{ width: '100%', maxWidth: '240px' }}>
        {/* Drill card */}
        <rect x="30" y="20" width="200" height="180" rx="16" fill="var(--bg-card)" stroke="var(--border)" strokeWidth="1.5"/>
        {/* Header */}
        <rect x="40" y="30" width="80" height="6" rx="3" fill="var(--accent)" opacity="0.5"/>
        <text x="44" y="56" fontSize="11" fill="var(--text)" fontWeight="bold" opacity="0.7">SCENARIO: FLASH FLOOD</text>
        {/* Question */}
        <text x="44" y="80" fontSize="10" fill="var(--text-muted)" opacity="0.6">Water is rising rapidly.</text>
        <text x="44" y="94" fontSize="10" fill="var(--text-muted)" opacity="0.6">What do you do?</text>
        {/* Choice A - correct */}
        <rect x="44" y="110" width="172" height="32" rx="8" fill="var(--accent-safe)" opacity="0.08" stroke="var(--accent-safe)" strokeWidth="1.5" strokeOpacity="0.3"/>
        <text x="54" y="130" fontSize="9" fill="var(--accent-safe)" opacity="0.7">✅ Move to higher ground immediately</text>
        {/* Choice B - wrong */}
        <rect x="44" y="150" width="172" height="32" rx="8" fill="none" stroke="var(--border)" strokeWidth="1"/>
        <text x="54" y="170" fontSize="9" fill="var(--text-muted)" opacity="0.4">Try to cross the water</text>
        {/* Alert triangle */}
        <g transform="translate(200, 40)">
          <polygon points="0,-12 10,8 -10,8" fill="var(--accent-amber)" opacity="0.2" stroke="var(--accent-amber)" strokeWidth="1.5" strokeOpacity="0.5"/>
          <text textAnchor="middle" dy="5" fontSize="10" fill="var(--accent-amber)" fontWeight="bold" opacity="0.6">!</text>
        </g>
      </svg>
    </div>
  ),
  // Feature 3: AI Safety Assistant
  () => (
    <div style={{ width: '100%', display: 'flex', justifyContent: 'center', padding: '20px' }}>
      <svg viewBox="0 0 260 220" fill="none" style={{ width: '100%', maxWidth: '240px' }}>
        {/* Chat container */}
        <rect x="20" y="10" width="220" height="200" rx="16" fill="var(--bg-section)" opacity="0.5"/>
        {/* User message */}
        <rect x="80" y="30" width="148" height="36" rx="12" fill="var(--bg-card)" stroke="var(--border)" strokeWidth="1"/>
        <text x="92" y="50" fontSize="9" fill="var(--text)" opacity="0.7">What should I do during</text>
        <text x="92" y="62" fontSize="9" fill="var(--text)" opacity="0.7">an earthquake? 🤔</text>
        {/* AI avatar */}
        <circle cx="42" cy="110" r="14" fill="var(--accent)" opacity="0.15" stroke="var(--accent)" strokeWidth="1.5" strokeOpacity="0.3"/>
        <text x="42" y="114" textAnchor="middle" fontSize="12">🤖</text>
        {/* AI message */}
        <rect x="62" y="85" width="168" height="50" rx="12" fill="var(--accent)" opacity="0.1" stroke="var(--accent)" strokeWidth="1" strokeOpacity="0.2"/>
        <text x="74" y="103" fontSize="8.5" fill="var(--text)" opacity="0.7">Drop, Cover, and Hold On!</text>
        <text x="74" y="115" fontSize="8.5" fill="var(--text)" opacity="0.7">Move away from windows 🛡️</text>
        <text x="74" y="127" fontSize="8.5" fill="var(--text)" opacity="0.5">Stay calm until shaking stops.</text>
        {/* Typing indicator */}
        <g transform="translate(70, 155)">
          <rect x="0" y="0" width="50" height="20" rx="10" fill="var(--bg-card)" stroke="var(--border)" strokeWidth="1"/>
          <circle cx="14" cy="10" r="3" fill="var(--text-muted)" opacity="0.3"/>
          <circle cx="25" cy="10" r="3" fill="var(--text-muted)" opacity="0.4"/>
          <circle cx="36" cy="10" r="3" fill="var(--text-muted)" opacity="0.5"/>
        </g>
      </svg>
    </div>
  ),
  // Feature 4: Admin Dashboard
  () => (
    <div style={{ width: '100%', display: 'flex', justifyContent: 'center', padding: '20px' }}>
      <svg viewBox="0 0 280 220" fill="none" style={{ width: '100%', maxWidth: '260px' }}>
        {/* Dashboard frame */}
        <rect x="15" y="15" width="250" height="190" rx="12" fill="var(--bg-card)" stroke="var(--border)" strokeWidth="1.5"/>
        {/* Nav sidebar */}
        <rect x="15" y="15" width="50" height="190" rx="12" fill="var(--bg-section)" opacity="0.5"/>
        <circle cx="40" cy="40" r="8" fill="var(--accent)" opacity="0.15"/>
        <rect x="30" y="58" width="20" height="4" rx="2" fill="var(--text-muted)" opacity="0.15"/>
        <rect x="30" y="70" width="20" height="4" rx="2" fill="var(--accent)" opacity="0.3"/>
        <rect x="30" y="82" width="20" height="4" rx="2" fill="var(--text-muted)" opacity="0.15"/>
        {/* Stats cards row */}
        {[0,1,2].map(i => (
          <g key={i}>
            <rect x={75 + i * 62} y={25} width="52" height="40" rx="6" fill="var(--bg-section)" opacity="0.5" stroke="var(--border)" strokeWidth="0.5"/>
            <text x={101 + i * 62} y={42} textAnchor="middle" fontSize="12" fontWeight="bold" fill={i === 0 ? 'var(--accent)' : 'var(--text)'} opacity="0.6">
              {['85%', '247', '12'][i]}
            </text>
            <text x={101 + i * 62} y={56} textAnchor="middle" fontSize="6" fill="var(--text-muted)" opacity="0.4">
              {['Ready', 'Active', 'Drills'][i]}
            </text>
          </g>
        ))}
        {/* Bar chart */}
        {[0,1,2,3,4,5,6].map(i => (
          <rect key={i} x={80 + i * 24} y={160 - [35,48,28,55,40,52,45][i]} width="14" height={[35,48,28,55,40,52,45][i]} rx="3"
                fill={i === 3 ? 'var(--accent)' : 'var(--accent-safe)'} opacity={i === 3 ? 0.4 : 0.12}/>
        ))}
        {/* Trend line */}
        <path d="M87 128 Q105 108 128 118 Q150 128 170 105 Q190 82 230 88"
              stroke="var(--accent)" strokeWidth="2" opacity="0.3" fill="none" strokeLinecap="round"/>
      </svg>
    </div>
  ),
]

export default function FeaturesSection() {
  const navigate = useNavigate()
  const { user } = useAuth()
  return (
    <div style={{
      background: 'var(--bg)',
      padding: '120px 0',
    }}>
      <div className="container">
        {/* Section headline */}
        <div style={{ marginBottom: '80px', position: 'relative' }}>
          <span className="font-label" style={{
            fontSize: '0.7rem',
            color: 'var(--text-muted)',
          }}>02</span>
          <h2 className="font-display text-section" style={{
            color: 'var(--accent)',
            marginTop: '8px',
          }}>
            OUR{' '}
            <span style={{ position: 'relative', display: 'inline' }}>
              FEATURES
              <div style={{
                position: 'absolute',
                top: '-8px',
                left: '12px',
                width: 'clamp(28px, 4vw, 52px)',
                height: 'clamp(28px, 4vw, 52px)',
                background: 'var(--decor-yellow)',
                borderRadius: '50%',
                border: '2px solid var(--accent)',
                pointerEvents: 'none',
              }} />
            </span>
          </h2>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            style={{
              marginTop: '16px',
              fontSize: '1.5rem',
              color: 'var(--accent)',
            }}
          >↓</motion.div>
        </div>

        {/* Feature rows — alternating left/right */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '80px' }}>
          {FEATURES.map((feature, index) => {
            const isOdd = index % 2 === 0
            const VisualComponent = FEATURE_VISUALS[index]

            return (
              <motion.div
                key={feature.number}
                className="feature-row"
                initial={{ x: isOdd ? -60 : 60, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '48px',
                  alignItems: 'center',
                  direction: isOdd ? 'ltr' : 'rtl',
                }}
              >
                {/* Visual card with flip effect */}
                <motion.div
                  initial={{ opacity: 0, x: isOdd ? -40 : 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 0.6, ease: 'easeOut' }}
                  style={{ direction: 'ltr' }}
                >
                  <FlipCard
                    title={feature.title}
                    subtitle={feature.category}
                    description={feature.description}
                    features={feature.bullets}
                    visual={VisualComponent}
                    icon={[MapPin, Gamepad2, Bot, LayoutDashboard][index]}
                    variant={index === 0 ? 'accent' : 'default'}
                    accentColor="var(--accent)"
                    onClick={() => user ? navigate('/dashboard') : navigate('/auth')}
                    ctaText={user ? 'ENTER COMMAND CENTER' : feature.cta}
                    height={320}
                  />
                </motion.div>

                {/* Text content */}
                <div style={{ direction: 'ltr' }}>
                  <span className="font-label" style={{
                    fontSize: '0.7rem',
                    color: 'var(--accent)',
                  }}>{feature.number} / {feature.category}</span>
                  <h3 className="font-display" style={{
                    fontSize: 'clamp(2rem, 4vw, 3.5rem)',
                    color: 'var(--text)',
                    marginTop: '8px',
                    lineHeight: 0.95,
                  }}>{feature.title}</h3>
                  <p style={{
                    fontSize: '1rem',
                    color: 'var(--text-muted)',
                    marginTop: '16px',
                    lineHeight: 1.5,
                  }}>{feature.description}</p>

                  {/* Bullet points with hover effect */}
                  <ul style={{
                    marginTop: '16px',
                    listStyle: 'none',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '8px',
                  }}>
                    {feature.bullets.map((bullet, bi) => (
                      <motion.li
                        key={bi}
                        whileHover={{ x: 6, color: 'var(--accent)' }}
                        style={{
                          fontSize: '0.9rem',
                          color: 'var(--text)',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                          cursor: 'default',
                          transition: 'color 0.2s',
                        }}
                      >
                        <span style={{
                          width: '6px',
                          height: '6px',
                          borderRadius: '50%',
                          background: 'var(--accent)',
                          flexShrink: 0,
                          transition: 'transform 0.2s',
                        }} />
                        {bullet}
                      </motion.li>
                    ))}
                  </ul>

                  {/* CTA button */}
                  <motion.button
                    className="btn-primary"
                    whileHover={{ scale: 1.05, boxShadow: '0 10px 40px rgba(227,54,33,0.25)' }}
                    whileTap={{ scale: 0.97 }}
                    style={{
                      marginTop: '24px',
                      fontSize: '1.1rem',
                      padding: '14px 32px',
                    }}
                    onClick={() => user ? navigate('/dashboard') : navigate('/auth')}
                  >
                    {user ? 'ENTER COMMAND CENTER' : feature.cta} <span className="dot"></span>
                  </motion.button>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>

      {/* Responsive */}
      <style>{`
        @media (max-width: 768px) {
          .feature-row {
            grid-template-columns: 1fr !important;
            direction: ltr !important;
          }
        }
      `}</style>
    </div>
  )
}
