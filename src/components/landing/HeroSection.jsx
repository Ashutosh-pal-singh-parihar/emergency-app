import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { motion } from 'framer-motion'
import { ArrowRight, Shield, Zap, Users, BookOpen } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { getLenis } from '../../lib/scroll'
import { useAuth } from '../../context/AuthContext'

// Custom 3D Campus SVG Illustration — Bold & Visible
function CampusIllustration() {
  return (
    <svg viewBox="0 0 500 500" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%' }}>
      {/* Ground plane */}
      <ellipse cx="250" cy="430" rx="220" ry="35" fill="var(--accent)" opacity="0.08" />
      <ellipse cx="250" cy="430" rx="160" ry="22" fill="var(--accent)" opacity="0.05" />

      {/* Main building body */}
      <rect x="130" y="180" width="240" height="220" rx="12" fill="var(--bg-card)" stroke="var(--accent)" strokeWidth="1.5" strokeOpacity="0.3"/>
      
      {/* Roof */}
      <path d="M115 185 L250 100 L385 185" fill="var(--accent)" opacity="0.2" stroke="var(--accent)" strokeWidth="2" strokeOpacity="0.6"/>
      
      {/* Flag */}
      <line x1="250" y1="100" x2="250" y2="55" stroke="var(--accent)" strokeWidth="2.5" strokeOpacity="0.8"/>
      <rect x="252" y="57" width="32" height="20" rx="3" fill="var(--accent)" opacity="0.9"/>
      
      {/* Windows grid - 3x4 with accent glow on one */}
      {[0,1,2].map(row => [0,1,2,3].map(col => {
        const isHighlighted = row === 0 && col === 2
        return (
          <rect key={`${row}-${col}`} 
            x={152 + col * 52} y={210 + row * 60} width="36" height="40" rx="6"
            fill={isHighlighted ? 'var(--accent)' : 'var(--bg-section)'}
            opacity={isHighlighted ? 0.7 : 0.8}
            stroke={isHighlighted ? 'var(--accent)' : 'var(--border-strong)'}
            strokeWidth="1"
          />
        )
      }))}
      
      {/* Door */}
      <rect x="225" y="345" width="50" height="55" rx="25" fill="var(--accent)" opacity="0.25" stroke="var(--accent)" strokeWidth="1.5" strokeOpacity="0.4"/>
      <circle cx="260" cy="375" r="3" fill="var(--accent)" opacity="0.6"/>

      {/* Shield overlay (main visual) */}
      <g className="shield-glow">
        <path d="M250 40 L190 75 L190 150 C190 205 220 245 250 265 C280 245 310 205 310 150 L310 75 Z"
              fill="var(--accent)" opacity="0.12" stroke="var(--accent)" strokeWidth="2.5" strokeOpacity="0.5"/>
        <path d="M235 135 L248 150 L270 122" stroke="var(--accent)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" opacity="0.8"/>
      </g>

      {/* Seismic waves */}
      {[1,2,3].map(i => (
        <circle key={i} cx="250" cy="430" r={70 + i * 50} fill="none"
                stroke="var(--accent)" strokeWidth="1.5" opacity={0.2 - i * 0.05}
                strokeDasharray="10 8" className={`wave-ring wave-${i}`}/>
      ))}

      {/* People silhouettes - stronger */}
      <g opacity="0.7">
        <circle cx="95" cy="378" r="9" fill="var(--text)"/>
        <rect x="88" y="389" width="14" height="28" rx="7" fill="var(--text)"/>
        <circle cx="405" cy="380" r="8" fill="var(--accent)"/>
        <rect x="399" y="390" width="12" height="25" rx="6" fill="var(--accent)"/>
        <circle cx="135" cy="395" r="7" fill="var(--text-muted)"/>
        <rect x="129" y="404" width="12" height="20" rx="6" fill="var(--text-muted)"/>
      </g>

      {/* Floating particles */}
      <circle cx="80" cy="140" r="5" fill="var(--decor-yellow)" opacity="0.8" className="particle p1"/>
      <circle cx="420" cy="110" r="6" fill="var(--decor-yellow)" opacity="0.7" className="particle p2"/>
      <circle cx="390" cy="270" r="4" fill="var(--accent)" opacity="0.6" className="particle p3"/>
      <circle cx="110" cy="240" r="4" fill="var(--accent)" opacity="0.5" className="particle p4"/>

      {/* Alert badge */}
      <g className="alert-icon" transform="translate(380, 130)">
        <circle r="20" fill="var(--accent)" opacity="0.15"/>
        <circle r="13" fill="var(--accent)" opacity="0.3"/>
        <text textAnchor="middle" dy="5" fontSize="16" fill="var(--accent)" fontWeight="bold" opacity="0.9">!</text>
      </g>

      {/* Book badge */}
      <g className="book-icon" transform="translate(100, 120)">
        <rect x="-16" y="-12" width="32" height="24" rx="4" fill="var(--accent-safe)" opacity="0.2" stroke="var(--accent-safe)" strokeWidth="1.5" strokeOpacity="0.6"/>
        <line x1="0" y1="-10" x2="0" y2="10" stroke="var(--accent-safe)" strokeWidth="1.5" opacity="0.6"/>
      </g>
    </svg>
  )
}

// Floating feature cards around the illustration
const FLOATING_FEATURES = [
  { icon: Shield, label: 'NDMA Certified', x: '65%', y: '10%', delay: 0 },
  { icon: Zap, label: 'AI-Powered', x: '75%', y: '55%', delay: 0.2 },
  { icon: Users, label: '50K+ Students', x: '5%', y: '65%', delay: 0.4 },
  { icon: BookOpen, label: '5 Drill Types', x: '0%', y: '25%', delay: 0.6 },
]

export default function HeroSection() {
  const sectionRef = useRef(null)
  const navigate = useNavigate()
  const { user } = useAuth()

  useGSAP(() => {
    // 3D perspective text reveal
    gsap.from('.hero-line', {
      y: 60,
      opacity: 0,
      stagger: 0.12,
      duration: 0.9,
      ease: 'power3.out',
      delay: 0.3,
    })
    gsap.from('.hero-sub', {
      y: 30,
      opacity: 0,
      duration: 0.7,
      delay: 0.8,
      ease: 'power2.out',
    })
    gsap.from('.hero-cta', {
      y: 20,
      opacity: 0,
      stagger: 0.1,
      duration: 0.5,
      delay: 1.0,
      ease: 'power2.out',
    })

    // SVG entrance animations
    gsap.from('.building-main', { y: 40, opacity: 0, duration: 1, delay: 0.5, ease: 'power2.out' })
    gsap.from('.shield-glow', { scale: 0, opacity: 0, transformOrigin: 'center', duration: 0.8, delay: 1.2, ease: 'back.out(1.5)' })

    // Continuous particle float
    gsap.to('.particle', {
      y: -12,
      duration: 2.5,
      ease: 'sine.inOut',
      yoyo: true,
      repeat: -1,
      stagger: 0.5,
    })

    // Wave ring pulsing
    gsap.to('.wave-ring', {
      scale: 1.08,
      opacity: 0.05,
      transformOrigin: '250px 420px',
      duration: 3,
      ease: 'sine.inOut',
      yoyo: true,
      repeat: -1,
      stagger: 0.6,
    })
  }, { scope: sectionRef })

  return (
    <section ref={sectionRef} style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      position: 'relative',
      overflow: 'hidden',
      padding: '100px 0 60px',
      perspective: '1200px',
    }}>
      {/* Background gradient accents */}
      <div style={{
        position: 'absolute',
        top: '-20%',
        right: '-10%',
        width: '60%',
        height: '80%',
        background: 'radial-gradient(ellipse, var(--accent) 0%, transparent 70%)',
        opacity: 0.04,
        pointerEvents: 'none',
      }} />

      <div className="container hero-grid" style={{
        position: 'relative',
        zIndex: 1,
        padding: '0 48px',
      }}>
        {/* Left — Text with 3D depth */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <span className="font-label" style={{
              fontSize: '0.7rem',
              color: 'var(--accent)',
              border: '1px solid var(--accent)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '6px 14px',
              borderRadius: '9999px',
              background: 'rgba(227,54,33,0.05)',
            }}>
              🛡️ NDMA GUIDELINES ALIGNED
            </span>
          </motion.div>

          {/* Headline with 3D perspective */}
          <div style={{
            transformStyle: 'preserve-3d',
          }}>
            {[
              { text: 'PREPARE YOUR', z: 0, color: 'var(--text)' },
              { text: 'CAMPUS.', z: 10, color: 'var(--text)' },
              { text: 'SAVE LIVES.', z: 20, color: 'var(--accent)' },
            ].map((line, i) => (
              <div key={i} className="hero-line" style={{
                overflow: 'hidden',
                transform: `translateZ(${line.z}px)`,
              }}>
                <span className="font-display" style={{
                  display: 'block',
                  fontSize: 'clamp(3rem, 7vw, 7rem)',
                  color: line.color,
                  lineHeight: 0.92,
                  textShadow: line.color === 'var(--accent)'
                    ? '0 4px 30px rgba(227,54,33,0.15)'
                    : 'none',
                }}>
                  {line.text}
                </span>
              </div>
            ))}
          </div>

          {/* Subtitle */}
          <p className="hero-sub" style={{
            fontSize: '1.05rem',
            color: 'var(--text-muted)',
            maxWidth: '440px',
            lineHeight: 1.65,
          }}>
            Interactive disaster education, virtual drills,
            and real-time AI alerts — built for Indian
            schools and colleges.
          </p>

          {/* CTA Buttons */}
          <div className="hero-buttons" style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
            <motion.button
              className="hero-cta"
              whileHover={{ scale: 1.03, boxShadow: '0 8px 30px rgba(227,54,33,0.25)' }}
              whileTap={{ scale: 0.97 }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                background: 'var(--accent)',
                color: '#fff',
                fontFamily: 'Impact, sans-serif',
                textTransform: 'uppercase',
                fontSize: '0.9rem',
                padding: '12px 24px',
                borderRadius: '9999px',
                border: 'none',
                cursor: 'pointer',
                letterSpacing: '0.04em',
                height: '44px',
              }}
              onClick={() => user ? navigate('/dashboard') : navigate('/auth')}
            >
              {user ? 'ENTER COMMAND CENTER' : 'GET STARTED FREE'} <ArrowRight size={16} />
            </motion.button>
            <motion.button
              className="hero-cta"
              whileHover={{ scale: 1.03, borderColor: 'var(--accent)', color: 'var(--accent)' }}
              whileTap={{ scale: 0.97 }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                background: 'transparent',
                color: 'var(--text)',
                fontFamily: 'Barlow Condensed, sans-serif',
                fontWeight: 700,
                textTransform: 'uppercase',
                fontSize: '0.9rem',
                padding: '12px 24px',
                borderRadius: '9999px',
                border: '2px solid var(--border-strong)',
                cursor: 'pointer',
                letterSpacing: '0.08em',
                height: '44px',
              }}
              onClick={() => getLenis()?.scrollTo('#how-it-works', { duration: 1.4, offset: -80 })}
            >
              HOW IT WORKS <span style={{ fontSize: '0.8rem' }}>↓</span>
            </motion.button>
          </div>

          {/* Trust badges */}
          <div className="hero-sub" style={{
            display: 'flex',
            gap: '24px',
            marginTop: '8px',
            alignItems: 'center',
          }}>
            {[
              { val: '500+', label: 'Schools' },
              { val: '50K+', label: 'Students' },
              { val: '98%', label: 'Satisfaction' },
            ].map((stat, i) => (
              <div key={i} style={{ textAlign: 'center' }}>
                <div className="font-display" style={{
                  fontSize: '1.4rem',
                  color: 'var(--text)',
                  lineHeight: 1.2,
                }}>{stat.val}</div>
                <div className="font-label" style={{
                  fontSize: '0.6rem',
                  color: 'var(--text-muted)',
                }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right — 3D SVG Illustration with floating cards */}
        <div className="hero-illustration" style={{
          position: 'relative',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          minHeight: '480px',
          perspective: '800px',
        }}>
          {/* Subtle rotating background glow */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
            style={{
              position: 'absolute',
              width: '400px',
              height: '400px',
              background: 'conic-gradient(from 0deg, transparent, var(--accent), transparent, var(--decor-yellow), transparent)',
              opacity: 0.06,
              borderRadius: '50%',
              filter: 'blur(40px)',
            }}
          />

          {/* Main SVG illustration */}
          <motion.div
            initial={{ opacity: 0, rotateY: -15 }}
            animate={{ opacity: 1, rotateY: 0 }}
            transition={{ duration: 1.2, delay: 0.4, ease: 'easeOut' }}
            style={{
              width: '100%',
              maxWidth: '420px',
              transformStyle: 'preserve-3d',
            }}
          >
            <CampusIllustration />
          </motion.div>

          {/* Floating feature cards */}
          {FLOATING_FEATURES.map((feat, i) => {
            const Icon = feat.icon
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.8, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ delay: 1 + feat.delay, duration: 0.5, ease: 'backOut' }}
                whileHover={{ scale: 1.1, y: -4, boxShadow: '0 12px 32px rgba(0,0,0,0.15)' }}
                style={{
                  position: 'absolute',
                  top: feat.y,
                  left: feat.x,
                  background: 'var(--bg-card)',
                  borderRadius: '14px',
                  padding: '10px 16px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  boxShadow: '0 6px 24px rgba(0,0,0,0.08)',
                  border: '1px solid var(--border)',
                  cursor: 'default',
                  zIndex: 5,
                  backdropFilter: 'blur(8px)',
                }}
              >
                <div style={{
                  width: '28px',
                  height: '28px',
                  borderRadius: '8px',
                  background: 'rgba(227,54,33,0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                  <Icon size={14} color="var(--accent)" />
                </div>
                <span className="font-label" style={{
                  fontSize: '0.65rem',
                  color: 'var(--text)',
                  whiteSpace: 'nowrap',
                }}>{feat.label}</span>
              </motion.div>
            )
          })}
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="bob-down"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        style={{
          position: 'absolute',
          bottom: '32px',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '4px',
        }}
      >
        <span className="font-label" style={{
          fontSize: '0.65rem',
          color: 'var(--text-muted)',
          letterSpacing: '0.15em',
        }}>SCROLL</span>
        <div style={{
          width: '1px',
          height: '24px',
          background: 'var(--text-muted)',
          opacity: 0.3,
        }} />
      </motion.div>

      {/* Responsive rules moved to index.css */}
    </section>
  )
}
