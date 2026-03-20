import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Repeat2 } from 'lucide-react'

/**
 * FlipCard Component - SafeCampus Theme
 * A reusable card with 3D flip animation on hover
 */
export default function FlipCard({
  title = 'Card Title',
  subtitle = '',
  description = '',
  features = [],
  icon: Icon,
  visual: Visual,
  accentColor = 'var(--accent)',
  variant = 'default',
  onClick,
  ctaText = 'Learn More',
  height = 320,
}) {
  const [isFlipped, setIsFlipped] = useState(false)

  // Theme colors based on variant
  const getTheme = () => {
    switch (variant) {
      case 'accent':
        return {
          frontBg: 'var(--accent)',
          frontText: '#fff',
          frontSubtext: 'rgba(255,255,255,0.85)',
          backBg: 'var(--bg-card)',
          backText: 'var(--text)',
          border: 'none',
          shadow: '0 20px 60px rgba(227,54,33,0.2)',
        }
      case 'outlined':
        return {
          frontBg: 'var(--bg-card)',
          frontText: 'var(--text)',
          frontSubtext: 'var(--text-muted)',
          backBg: 'var(--bg-section)',
          backText: 'var(--text)',
          border: '2px solid var(--border-strong)',
          shadow: '0 20px 60px rgba(0,0,0,0.1)',
        }
      default:
        return {
          frontBg: 'var(--bg-card)',
          frontText: 'var(--text)',
          frontSubtext: 'var(--text-muted)',
          backBg: 'var(--bg-card)',
          backText: 'var(--text)',
          border: '1px solid var(--border)',
          shadow: '0 20px 60px rgba(0,0,0,0.1)',
        }
    }
  }

  const theme = getTheme()

  // Container styles
  const containerStyle = {
    position: 'relative',
    width: '100%',
    height: `${height}px`,
    perspective: '2000px',
  }

  // Inner wrapper styles
  const innerStyle = {
    position: 'relative',
    width: '100%',
    height: '100%',
    transformStyle: 'preserve-3d',
  }

  // Card face common styles
  const cardFaceStyle = {
    position: 'absolute',
    inset: '0',
    width: '100%',
    height: '100%',
    backfaceVisibility: 'hidden',
    WebkitBackfaceVisibility: 'hidden',
    borderRadius: '16px',
    padding: '24px',
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
  }

  // Front card styles
  const frontStyle = {
    ...cardFaceStyle,
    transform: 'rotateY(0deg)',
    background: theme.frontBg,
    border: theme.border,
    boxShadow: isFlipped ? 'none' : theme.shadow,
    transition: 'box-shadow 0.3s ease',
  }

  // Back card styles
  const backStyle = {
    ...cardFaceStyle,
    transform: 'rotateY(180deg)',
    background: theme.backBg,
    border: theme.border,
    boxShadow: isFlipped ? theme.shadow : 'none',
    transition: 'box-shadow 0.3s ease',
  }

  return (
    <div
      style={containerStyle}
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
    >
      <motion.div
        style={innerStyle}
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
      >
        {/* FRONT of card */}
        <div style={frontStyle}>
          {/* Top section with icon/visual */}
          <div style={{ flex: '1 1 0%', display: 'flex', flexDirection: 'column' }}>
            {/* Icon row */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
              {Icon && (
                <div
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '12px',
                    background: variant === 'accent' 
                      ? 'rgba(255,255,255,0.15)' 
                      : 'rgba(227,54,33,0.08)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Icon size={20} color={variant === 'accent' ? '#fff' : 'var(--accent)'} />
                </div>
              )}
              
              {/* Flip indicator */}
              <div style={{ position: 'relative' }}>
                <div
                  style={{
                    position: 'absolute',
                    inset: '-8px',
                    borderRadius: '8px',
                    background: `linear-gradient(135deg, ${accentColor}33, ${accentColor}1A, transparent)`,
                    transition: 'opacity 0.3s',
                  }}
                />
                <Repeat2 
                  style={{ 
                    position: 'relative', 
                    zIndex: 10, 
                    width: '16px', 
                    height: '16px', 
                    color: accentColor,
                    transition: 'transform 0.3s',
                  }}
                />
              </div>
            </div>

            {/* Visual content */}
            {Visual && (
              <div style={{ flex: '1 1 0%', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
                <Visual />
              </div>
            )}
          </div>

          {/* Bottom content */}
          <div style={{ marginTop: 'auto' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <h3
                className="font-display"
                style={{ 
                  fontSize: '1.25rem', 
                  lineHeight: '1.25', 
                  letterSpacing: '-0.025em',
                  color: theme.frontText,
                  margin: 0,
                }}
              >
                {title}
              </h3>
              {subtitle && (
                <p
                  style={{ 
                    fontSize: '0.875rem', 
                    lineHeight: '1.25', 
                    letterSpacing: '-0.025em',
                    color: theme.frontSubtext,
                    margin: 0,
                  }}
                >
                  {subtitle}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* BACK of card */}
        <div style={backStyle}>
          <div style={{ flex: '1 1 0%', display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {/* Title & Description */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <h3
                className="font-display"
                style={{ 
                  fontSize: '1.125rem', 
                  lineHeight: '1.375', 
                  letterSpacing: '-0.025em',
                  color: theme.backText,
                  margin: 0,
                }}
              >
                {title}
              </h3>
              {description && (
                <p
                  style={{ 
                    fontSize: '0.875rem', 
                    lineHeight: '1.25', 
                    letterSpacing: '-0.025em',
                    color: 'var(--text-muted)',
                    margin: 0,
                  }}
                >
                  {description}
                </p>
              )}
            </div>

            {/* Features list */}
            {features.length > 0 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {features.map((feature, index) => (
                  <motion.div
                    key={feature}
                    style={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      gap: '8px', 
                      fontSize: '0.875rem',
                      color: 'var(--text)',
                    }}
                    initial={{ x: -10, opacity: 0 }}
                    animate={{ 
                      x: isFlipped ? 0 : -10, 
                      opacity: isFlipped ? 1 : 0 
                    }}
                    transition={{ 
                      delay: isFlipped ? index * 0.1 + 0.2 : 0,
                      duration: 0.4 
                    }}
                  >
                    <ArrowRight 
                      style={{ 
                        width: '12px', 
                        height: '12px', 
                        flexShrink: 0,
                        color: accentColor,
                      }}
                    />
                    <span>{feature}</span>
                  </motion.div>
                ))}
              </div>
            )}
          </div>

          {/* CTA Button */}
          {onClick && (
            <div 
              style={{ 
                marginTop: '24px', 
                paddingTop: '20px', 
                borderTop: '1px solid var(--border)',
                cursor: 'pointer',
              }}
              onClick={onClick}
            >
              <div
                style={{
                  position: 'relative',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  margin: '-12px',
                  padding: '12px',
                  borderRadius: '12px',
                  background: `linear-gradient(90deg, ${accentColor}1A, ${accentColor}0D, transparent)`,
                  transition: 'transform 0.3s',
                }}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.02)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
              >
                <span
                  style={{ 
                    fontWeight: 500, 
                    fontSize: '0.875rem',
                    color: theme.backText,
                  }}
                >
                  {ctaText}
                </span>
                <div style={{ position: 'relative' }}>
                  <ArrowRight 
                    style={{ 
                      position: 'relative',
                      zIndex: 10,
                      width: '16px', 
                      height: '16px',
                      color: accentColor,
                    }}
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  )
}
