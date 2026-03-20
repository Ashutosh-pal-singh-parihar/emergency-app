import { useRef, useState } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { PROCESS_CARDS } from '../../lib/landingContent'
import FlipCard from './FlipCard'
import { BookOpen, Users, Award } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

// Custom SVG illustrations for each step
function StepIllustration({ step }) {
  const illustrations = {
    '01': (
      <svg viewBox="0 0 200 160" fill="none" style={{ width: '100%', maxWidth: '180px' }}>
        {/* Computer/register */}
        <rect x="40" y="40" width="120" height="80" rx="8" fill="var(--accent)" opacity="0.1" stroke="var(--accent)" strokeWidth="1.5" strokeOpacity="0.3"/>
        <rect x="52" y="52" width="96" height="56" rx="4" fill="var(--bg)" opacity="0.5"/>
        <rect x="62" y="62" width="40" height="6" rx="3" fill="var(--accent)" opacity="0.3"/>
        <rect x="62" y="74" width="60" height="6" rx="3" fill="var(--text-muted)" opacity="0.2"/>
        <rect x="62" y="86" width="50" height="6" rx="3" fill="var(--text-muted)" opacity="0.2"/>
        <rect x="62" y="98" width="30" height="10" rx="5" fill="var(--accent)" opacity="0.5"/>
        {/* Keyboard */}
        <rect x="70" y="126" width="60" height="8" rx="4" fill="var(--decor-circle)" opacity="0.6"/>
        {/* Person */}
        <circle cx="160" cy="65" r="10" fill="var(--accent)" opacity="0.15" stroke="var(--accent)" strokeWidth="1" strokeOpacity="0.3"/>
        <rect x="153" y="78" width="14" height="20" rx="7" fill="var(--accent)" opacity="0.1"/>
        {/* Checkmark */}
        <circle cx="130" cy="72" r="8" fill="var(--accent-safe)" opacity="0.2"/>
        <path d="M126 72 L129 75 L134 69" stroke="var(--accent-safe)" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.6"/>
      </svg>
    ),
    '02': (
      <svg viewBox="0 0 200 160" fill="none" style={{ width: '100%', maxWidth: '180px' }}>
        {/* Map */}
        <rect x="30" y="30" width="140" height="100" rx="10" fill="var(--accent)" opacity="0.08" stroke="var(--accent)" strokeWidth="1.5" strokeOpacity="0.2"/>
        {/* Map lines */}
        <path d="M50 60 Q100 40 150 70" stroke="var(--accent)" strokeWidth="1.5" opacity="0.2" fill="none"/>
        <path d="M40 90 Q80 70 130 85 Q160 95 170 80" stroke="var(--accent)" strokeWidth="1" opacity="0.15" fill="none"/>
        {/* Location pins */}
        <g transform="translate(80, 55)">
          <path d="M0 -12 C-8 -12 -12 -6 -12 0 C-12 8 0 18 0 18 C0 18 12 8 12 0 C12 -6 8 -12 0 -12 Z" fill="var(--accent)" opacity="0.6"/>
          <circle cx="0" cy="-2" r="4" fill="var(--bg-card)" opacity="0.8"/>
        </g>
        <g transform="translate(130, 70)">
          <path d="M0 -10 C-6 -10 -10 -5 -10 0 C-10 6 0 14 0 14 C0 14 10 6 10 0 C10 -5 6 -10 0 -10 Z" fill="var(--decor-yellow)" opacity="0.7"/>
          <circle cx="0" cy="-2" r="3" fill="var(--bg-card)" opacity="0.8"/>
        </g>
        {/* Region label */}
        <rect x="60" y="110" width="80" height="14" rx="7" fill="var(--accent)" opacity="0.12"/>
        <rect x="68" y="114" width="64" height="6" rx="3" fill="var(--accent)" opacity="0.2"/>
      </svg>
    ),
    '03': (
      <svg viewBox="0 0 200 160" fill="none" style={{ width: '100%', maxWidth: '180px' }}>
        {/* Drill scenario card */}
        <rect x="30" y="20" width="140" height="120" rx="12" fill="var(--accent)" opacity="0.08" stroke="var(--accent)" strokeWidth="1.5" strokeOpacity="0.2"/>
        {/* Alert icon */}
        <g transform="translate(100, 50)">
          <polygon points="0,-18 16,12 -16,12" fill="var(--accent-amber)" opacity="0.2" stroke="var(--accent-amber)" strokeWidth="1.5" strokeOpacity="0.4"/>
          <text textAnchor="middle" dy="8" fontSize="14" fill="var(--accent-amber)" fontWeight="bold" opacity="0.6">!</text>
        </g>
        {/* Decision branches */}
        <line x1="100" y1="70" x2="60" y2="100" stroke="var(--accent-safe)" strokeWidth="2" opacity="0.3"/>
        <line x1="100" y1="70" x2="140" y2="100" stroke="var(--accent)" strokeWidth="2" opacity="0.3"/>
        <circle cx="60" cy="105" r="10" fill="var(--accent-safe)" opacity="0.15" stroke="var(--accent-safe)" strokeWidth="1.5" strokeOpacity="0.4"/>
        <path d="M56 105 L59 108 L64 102" stroke="var(--accent-safe)" strokeWidth="1.5" strokeLinecap="round" opacity="0.5"/>
        <circle cx="140" cy="105" r="10" fill="var(--accent)" opacity="0.1" stroke="var(--accent)" strokeWidth="1.5" strokeOpacity="0.3"/>
        <path d="M136 101 L144 109 M144 101 L136 109" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" opacity="0.4"/>
      </svg>
    ),
    '04': (
      <svg viewBox="0 0 200 160" fill="none" style={{ width: '100%', maxWidth: '180px' }}>
        {/* Dashboard */}
        <rect x="25" y="25" width="150" height="110" rx="10" fill="var(--accent)" opacity="0.06" stroke="var(--accent)" strokeWidth="1.5" strokeOpacity="0.2"/>
        {/* bars */}
        {[0,1,2,3,4].map(i => (
          <g key={i}>
            <rect x={45 + i * 26} y={100 - [40,55,35,65,50][i]} width="16" height={[40,55,35,65,50][i]} rx="4"
                  fill={i === 3 ? 'var(--accent)' : 'var(--accent-safe)'} opacity={i === 3 ? 0.5 : 0.15}/>
          </g>
        ))}
        {/* Progress ring */}
        <circle cx="155" cy="55" r="18" fill="none" stroke="var(--decor-circle)" strokeWidth="4" opacity="0.3"/>
        <circle cx="155" cy="55" r="18" fill="none" stroke="var(--accent-safe)" strokeWidth="4" opacity="0.4"
                strokeDasharray="85 113" strokeLinecap="round" transform="rotate(-90 155 55)"/>
        <text x="155" y="58" textAnchor="middle" fontSize="10" fill="var(--accent-safe)" fontWeight="bold" opacity="0.6">75%</text>
        {/* Trophy */}
        <g transform="translate(155, 100)" opacity="0.3">
          <rect x="-6" y="0" width="12" height="4" rx="2" fill="var(--decor-yellow)"/>
          <rect x="-8" y="-14" width="16" height="14" rx="4" fill="var(--decor-yellow)" opacity="0.5"/>
        </g>
      </svg>
    ),
  }
  return illustrations[step] || null
}

export default function HowItWorksSection() {
  const sectionRef = useRef(null)
  const [activeCard, setActiveCard] = useState(0)

  useGSAP(() => {
    const totalCards = PROCESS_CARDS.length

    ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top top',
      end: `+=${totalCards * 400}`,
      pin: true,
      scrub: 0.5,
      onUpdate: (self) => {
        const prog = self.progress
        const idx = Math.min(Math.floor(prog * totalCards), totalCards - 1)
        setActiveCard(idx)
      }
    })
  }, { scope: sectionRef })

  return (
    <div
      ref={sectionRef}
      className="how-it-works-section"
      style={{
        background: 'var(--bg-section)',
        padding: '80px 0',
        minHeight: '100vh',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div className="container" style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '60px',
        alignItems: 'center',
        minHeight: '80vh',
      }}>
        {/* LEFT — Single visible card with smooth crossfade */}
        <div style={{
          position: 'relative',
          height: '540px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          {PROCESS_CARDS.map((card, i) => (
            <div
              key={i}
              style={{
                position: 'absolute',
                width: '380px',
                height: '520px',
                background: 'var(--bg-card)',
                borderRadius: '24px',
                boxShadow: activeCard === i
                  ? '0 20px 60px rgba(0,0,0,0.12), 0 8px 24px rgba(0,0,0,0.08)'
                  : '10px 10px 0px rgba(0,0,0,0.04)',
                padding: '36px 28px',
                display: 'flex',
                flexDirection: 'column',
                overflow: 'hidden',
                border: activeCard === i ? '2px solid var(--accent)' : '1px solid var(--border)',
                // Smooth transitions
                opacity: activeCard === i ? 1 : (Math.abs(activeCard - i) === 1 ? 0.3 : 0),
                transform: activeCard === i
                  ? 'translateX(0) scale(1) rotate(-1deg)'
                  : (i < activeCard
                    ? 'translateX(-120px) scale(0.88) rotate(-6deg)'
                    : 'translateX(60px) scale(0.92) rotate(2deg)'),
                transition: 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)',
                zIndex: activeCard === i ? 10 : (Math.abs(activeCard - i) === 1 ? 5 : 1),
                pointerEvents: activeCard === i ? 'auto' : 'none',
              }}
            >
              {/* Step label */}
              <span className="font-label" style={{
                fontSize: '0.7rem',
                color: 'var(--text-muted)',
              }}>STEP</span>

              {/* Card title */}
              <div className="font-display" style={{
                fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)',
                color: 'var(--text)',
                marginTop: '16px',
                lineHeight: 0.95,
                whiteSpace: 'pre-line',
              }}>
                {card.title}
              </div>

              {/* Step number */}
              <div className="font-display" style={{
                fontSize: '4.5rem',
                color: 'var(--accent)',
                lineHeight: 1,
                marginTop: '16px',
                opacity: 0.8,
              }}>
                {card.step}.
              </div>

              {/* Description */}
              <p className="font-label" style={{
                fontSize: '0.72rem',
                color: 'var(--text-muted)',
                maxWidth: '280px',
                lineHeight: 1.6,
                marginTop: '12px',
              }}>
                {card.description}
              </p>

              {/* SVG illustration */}
              <div style={{
                marginTop: 'auto',
                display: 'flex',
                justifyContent: 'center',
                opacity: 0.9,
              }}>
                <StepIllustration step={card.step} />
              </div>

              {/* Floating step number bubble */}
              <div style={{
                position: 'absolute',
                top: '-10px',
                right: '20px',
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                background: activeCard === i ? 'var(--accent)' : 'var(--decor-circle)',
                color: activeCard === i ? '#fff' : 'var(--text)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 'bold',
                fontSize: '0.9rem',
                transition: 'all 0.4s ease',
                boxShadow: activeCard === i ? '0 4px 16px rgba(227,54,33,0.3)' : 'none',
              }}>
                {Number(card.step)}
              </div>
            </div>
          ))}
        </div>

        {/* RIGHT — Section title + step indicators */}
        <div style={{ position: 'relative' }}>
          <h2 className="font-display" style={{
            fontSize: 'clamp(3.5rem, 9vw, 9rem)',
            color: 'var(--accent)',
            lineHeight: 0.88,
            marginBottom: '24px',
          }}>
            HOW IT<br />WORKS?
          </h2>
          <p className="font-label" style={{
            fontSize: '0.75rem',
            color: 'var(--text-muted)',
            maxWidth: '300px',
            lineHeight: 1.7,
          }}>
            JUST REGISTER YOUR INSTITUTION AND WE'LL TAKE CARE OF THE REST.
          </p>

          {/* Step indicator circles */}
          <div style={{
            position: 'absolute',
            right: '0',
            top: '50%',
            transform: 'translateY(-50%)',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
          }}>
            {PROCESS_CARDS.map((_, n) => (
              <div key={n} style={{
                width: activeCard === n ? '44px' : '32px',
                height: activeCard === n ? '44px' : '32px',
                borderRadius: '50%',
                background: activeCard === n ? 'var(--accent)' : 'transparent',
                color: activeCard === n ? '#fff' : 'var(--text-muted)',
                border: activeCard === n ? 'none' : '2px solid var(--border-strong)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '0.85rem',
                fontWeight: 700,
                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                boxShadow: activeCard === n ? '0 4px 16px rgba(227,54,33,0.25)' : 'none',
                cursor: 'pointer',
              }}>
                {n + 1}
              </div>
            ))}

            {/* Progress line */}
            <div style={{
              position: 'absolute',
              left: '50%',
              top: '22px',
              transform: 'translateX(-50%)',
              width: '2px',
              height: 'calc(100% - 44px)',
              background: 'var(--border)',
              zIndex: -1,
            }}>
              <div style={{
                width: '100%',
                height: `${(activeCard / (PROCESS_CARDS.length - 1)) * 100}%`,
                background: 'var(--accent)',
                transition: 'height 0.5s ease',
                borderRadius: '1px',
              }} />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom info cards with flip effect */}
      <div className="container" style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '16px',
        marginTop: '48px',
      }}>
        {[
          { 
            num: '02', 
            title: 'COMPLETE MODULES', 
            desc: 'Study disaster safety content for your region',
            icon: BookOpen,
            features: ['Region-specific content', 'NDMA aligned materials', 'Interactive quizzes'],
          },
          { 
            num: '03', 
            title: 'JOIN DRILLS', 
            desc: 'Virtual scenario drills for your region',
            icon: Users,
            features: ['Real-time scenarios', 'Class-wide participation', 'Instant feedback'],
          },
          { 
            num: '04', 
            title: 'EARN BADGES', 
            desc: 'Track scores, build resilient campus',
            icon: Award,
            features: ['Achievement system', 'Progress tracking', 'School rankings'],
          },
        ].map((item, i) => (
          <FlipCard
            key={i}
            title={item.title}
            subtitle={item.desc}
            description={`Step ${item.num}: ${item.desc}`}
            features={item.features}
            icon={item.icon}
            variant="default"
            accentColor="var(--accent)"
            ctaText="Learn More"
            height={220}
          />
        ))}
      </div>

      {/* Responsive */}
      <style>{`
        @media (max-width: 900px) {
          .how-it-works-section .container:first-child {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
          .how-it-works-section .container:first-child > div:first-child div[style*="position: absolute"][style*="width: 380px"] {
            width: 300px !important;
            height: 450px !important;
          }
        }
        @media (max-width: 640px) {
          .how-it-works-section .container:last-child {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  )
}
