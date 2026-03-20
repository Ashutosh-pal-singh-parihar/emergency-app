import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { ROLES } from '../../lib/landingContent'
import { GraduationCap, BookOpen, Settings, Heart } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import FlipCard from './FlipCard'

const ROLE_ICONS = [GraduationCap, BookOpen, Settings, Heart]

const ROLE_SVGS = [
  // Student
  () => (
    <svg viewBox="0 0 80 80" fill="none" style={{ width: '64px', height: '64px' }}>
      <circle cx="40" cy="40" r="36" fill="var(--accent)" opacity="0.08"/>
      <rect x="24" y="35" width="32" height="22" rx="4" fill="var(--accent)" opacity="0.15" stroke="var(--accent)" strokeWidth="1.5" strokeOpacity="0.3"/>
      <rect x="28" y="39" width="12" height="4" rx="2" fill="var(--accent)" opacity="0.3"/>
      <rect x="28" y="46" width="18" height="3" rx="1.5" fill="var(--text-muted)" opacity="0.2"/>
      <path d="M20 35 L40 22 L60 35" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" opacity="0.4"/>
      <circle cx="40" cy="22" r="3" fill="var(--accent)" opacity="0.3"/>
    </svg>
  ),
  // Teacher
  () => (
    <svg viewBox="0 0 80 80" fill="none" style={{ width: '64px', height: '64px' }}>
      <circle cx="40" cy="40" r="36" fill="var(--accent)" opacity="0.08"/>
      <rect x="22" y="28" width="36" height="28" rx="4" fill="var(--accent)" opacity="0.12" stroke="var(--accent)" strokeWidth="1.5" strokeOpacity="0.3"/>
      <line x1="30" y1="36" x2="50" y2="36" stroke="var(--accent)" strokeWidth="1.5" opacity="0.3"/>
      <line x1="30" y1="42" x2="45" y2="42" stroke="var(--text-muted)" strokeWidth="1" opacity="0.2"/>
      <line x1="30" y1="48" x2="42" y2="48" stroke="var(--text-muted)" strokeWidth="1" opacity="0.2"/>
      <circle cx="54" cy="54" r="8" fill="var(--accent-safe)" opacity="0.15" stroke="var(--accent-safe)" strokeWidth="1.5" strokeOpacity="0.4"/>
      <path d="M51 54 L53 56 L57 52" stroke="var(--accent-safe)" strokeWidth="1.5" strokeLinecap="round" opacity="0.5"/>
    </svg>
  ),
  // Admin
  () => (
    <svg viewBox="0 0 80 80" fill="none" style={{ width: '64px', height: '64px' }}>
      <circle cx="40" cy="40" r="36" fill="var(--accent)" opacity="0.08"/>
      <rect x="20" y="30" width="40" height="25" rx="4" fill="var(--accent)" opacity="0.1" stroke="var(--accent)" strokeWidth="1.5" strokeOpacity="0.25"/>
      {[0,1,2,3].map(i => (
        <rect key={i} x={26 + i * 9} y={48 - [12,18,10,16][i]} width="6" height={[12,18,10,16][i]} rx="2"
              fill={i === 1 ? 'var(--accent)' : 'var(--accent-safe)'} opacity={i === 1 ? 0.4 : 0.15}/>
      ))}
      <circle cx="52" cy="60" r="6" fill="var(--accent)" opacity="0.15"/>
      <path d="M49.5 60 L51 61.5 L54.5 58" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" opacity="0.4"/>
    </svg>
  ),
  // Parent
  () => (
    <svg viewBox="0 0 80 80" fill="none" style={{ width: '64px', height: '64px' }}>
      <circle cx="40" cy="40" r="36" fill="var(--accent)" opacity="0.08"/>
      <path d="M40 26 L30 34 v14 c0 6 4.5 11.5 10 13 5.5-1.5 10-7 10-13 V34 Z"
            fill="var(--accent)" opacity="0.1" stroke="var(--accent)" strokeWidth="1.5" strokeOpacity="0.3"/>
      <path d="M36 40 L39 43 L46 36" stroke="var(--accent-safe)" strokeWidth="2" strokeLinecap="round" opacity="0.4"/>
      <circle cx="28" cy="56" r="4" fill="var(--text)" opacity="0.1"/>
      <rect x="25" y="61" width="6" height="8" rx="3" fill="var(--text)" opacity="0.08"/>
      <circle cx="52" cy="56" r="3.5" fill="var(--text)" opacity="0.1"/>
      <rect x="49.5" y="60.5" width="5" height="7" rx="2.5" fill="var(--text)" opacity="0.08"/>
    </svg>
  ),
]

export default function RolesSection() {
  const navigate = useNavigate()
  const { user } = useAuth()
  return (
    <div className="roles-section" style={{
      background: 'var(--bg)',
      padding: '120px 0',
      position: 'relative',
    }}>
      <div className="container">
        {/* Section header */}
        <div style={{ marginBottom: '60px' }}>
          <span className="font-label" style={{
            fontSize: '0.7rem',
            color: 'var(--accent)',
          }}>BUILT FOR EVERYONE</span>
          <h2 className="font-display text-section" style={{
            color: 'var(--text)',
            marginTop: '8px',
          }}>
            DESIGNED FOR<br />
            <span style={{ color: 'var(--accent)' }}>EVERY ROLE</span>
          </h2>
        </div>

        {/* Role cards — 2×2 grid with flip effect */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: '20px',
        }}>
          {ROLES.map((role, i) => {
            const Icon = ROLE_ICONS[i]
            const SvgIcon = ROLE_SVGS[i]
            const isAccent = i === 0

            // Role-specific features for the back of the card
            const roleFeatures = [
              i === 0 && 'Interactive learning modules',
              i === 0 && 'Earn achievement badges',
              i === 0 && 'AI-powered quizzes',
              i === 1 && 'Run class-wide drills',
              i === 1 && 'Monitor student progress',
              i === 1 && 'Real-time participation',
              i === 2 && 'Preparedness dashboard',
              i === 2 && 'Schedule & manage drills',
              i === 2 && 'Export detailed reports',
              i === 3 && 'Instant emergency alerts',
              i === 3 && 'Child safety updates',
              i === 3 && 'School preparedness info',
            ].filter(Boolean)

            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
              >
                <FlipCard
                  title={role.title}
                  subtitle={role.description}
                  description={`${role.title} have access to specialized tools designed for their needs.`}
                  features={roleFeatures.slice(0, 3)}
                  icon={Icon}
                  visual={SvgIcon}
                  variant={isAccent ? 'accent' : 'default'}
                  accentColor="var(--accent)"
                  onClick={() => user ? navigate('/dashboard') : navigate('/auth')}
                  ctaText={user ? 'ENTER COMMAND CENTER' : role.cta}
                  height={280}
                />
              </motion.div>
            )
          })}
        </div>
      </div>

      {/* Responsive */}
      <style>{`
        @media (max-width: 768px) {
          .roles-section .container > div:last-child {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  )
}
