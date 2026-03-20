import { useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { STATS } from '../../lib/landingContent'
import FlipCard from './FlipCard'
import { School, Users, Zap } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

export default function StatsSection() {
  const sectionRef = useRef(null)
  const countRefs = useRef([])
  const navigate = useNavigate()
  const { user } = useAuth()

  useGSAP(() => {
    // Count-up animation for stats
    STATS.forEach((stat, i) => {
      const el = countRefs.current[i]
      if (!el) return

      gsap.from({ val: 0 }, {
        val: stat.value,
        duration: 2,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
        },
        onUpdate() {
          const current = Math.round(this.targets()[0].val)
          el.textContent = current.toLocaleString() + stat.suffix
        },
      })
    })
  }, { scope: sectionRef })

  return (
    <div
      ref={sectionRef}
      className="stats-section"
      style={{
        background: 'var(--bg-section)',
        padding: '120px 0',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Decorative SVG pattern */}
      <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <circle cx="20" cy="20" r="1" fill="var(--accent)" opacity="0.05"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)"/>
      </svg>

      <div className="container" style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
        {/* Question headline */}
        <h2 className="font-display text-section" style={{
          color: 'var(--text)',
          marginBottom: '16px',
        }}>
          HAVE<br />QUESTIONS?
        </h2>
        <p className="font-label" style={{
          fontSize: '0.85rem',
          color: 'var(--accent)',
          marginBottom: '32px',
        }}>
          CONTACT US AT SCHOOLS@SAFECAMPUS.IN.
        </p>
        <motion.button
          className="btn-primary"
          whileHover={{ scale: 1.05, boxShadow: '0 12px 40px rgba(227,54,33,0.3)' }}
          whileTap={{ scale: 0.97 }}
          style={{ marginBottom: '80px' }}
          onClick={() => user ? navigate('/dashboard') : navigate('/auth')}
        >
          {user ? 'ENTER COMMAND CENTER' : 'REGISTER NOW'} <span className="dot"></span>
        </motion.button>

        {/* Stat cards with flip effect */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '24px',
        }}>
          {STATS.map((stat, i) => {
            const statIcons = [School, Users, Zap]
            const statFeatures = [
              ['Partner institutions', 'Across 15+ states', 'Growing network'],
              ['Trained & certified', 'Disaster ready', 'Safety champions'],
              ['Earthquake drills', 'Flood simulations', 'Fire safety training'],
            ]
            const statDescriptions = [
              'Schools across India trust SafeCampus for disaster preparedness training.',
              'Students trained in disaster safety protocols and emergency response.',
              'Comprehensive drill scenarios covering all major disaster types.',
            ]
            
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
              >
                <div style={{ position: 'relative' }}>
                  {/* Animated counter display */}
                  <div
                    ref={el => countRefs.current[i] = el}
                    className="font-display"
                    style={{
                      position: 'absolute',
                      top: '24px',
                      left: '24px',
                      fontSize: '2.5rem',
                      color: 'var(--accent)',
                      lineHeight: 1,
                      zIndex: 10,
                      fontWeight: 700,
                    }}
                  >
                    0{stat.suffix}
                  </div>
                  <FlipCard
                    title={stat.label.toUpperCase()}
                    subtitle={`${stat.value}${stat.suffix}+ ${stat.label}`}
                    description={statDescriptions[i]}
                    features={statFeatures[i]}
                    icon={statIcons[i]}
                    variant="outlined"
                    accentColor="var(--accent)"
                    ctaText="View Details"
                    height={200}
                  />
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>

      {/* Responsive */}
      <style>{`
        @media (max-width: 768px) {
          .stats-section .container > div:last-child {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  )
}
