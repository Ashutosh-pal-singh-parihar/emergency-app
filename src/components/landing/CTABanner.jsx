import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

export default function CTABanner() {
  const navigate = useNavigate()
  const { user } = useAuth()
  return (
    <div style={{
      background: 'var(--accent)',
      padding: '100px 0',
      position: 'relative',
      overflow: 'hidden',
      textAlign: 'center',
    }}>
      {/* Watermark text */}
      <div style={{
        position: 'absolute',
        inset: 0,
        fontFamily: 'Impact, sans-serif',
        fontSize: '20vw',
        color: 'rgba(255,255,255,0.06)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        pointerEvents: 'none',
        userSelect: 'none',
        overflow: 'hidden',
        lineHeight: 1,
        textTransform: 'uppercase',
        whiteSpace: 'nowrap',
      }}>
        SAFE CAMPUS
      </div>

      {/* SVG decorative pattern */}
      <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
        <defs>
          <pattern id="cta-dots" width="30" height="30" patternUnits="userSpaceOnUse">
            <circle cx="15" cy="15" r="1.5" fill="rgba(255,255,255,0.08)"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#cta-dots)"/>
      </svg>

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-display text-section"
          style={{
            color: '#fff',
            marginBottom: '16px',
          }}
        >
          IS YOUR CAMPUS<br />PREPARED?
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.5 }}
          style={{
            color: 'rgba(255,255,255,0.85)',
            fontSize: '1.1rem',
            marginBottom: '32px',
            lineHeight: 1.5,
          }}
        >
          Join thousands of institutions building a<br />
          culture of safety across India.
        </motion.p>
        <motion.button
          className="btn-primary-inverted"
          whileHover={{ scale: 1.06, boxShadow: '0 12px 40px rgba(0,0,0,0.2)' }}
          whileTap={{ scale: 0.97 }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.5 }}
          onClick={() => user ? navigate('/dashboard') : navigate('/auth')}
        >
          {user ? 'ENTER COMMAND CENTER' : 'REGISTER YOUR INSTITUTION'} →
        </motion.button>
      </div>
    </div>
  )
}
