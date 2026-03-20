import { useCallback, useRef } from 'react'
import { Sun, Moon } from 'lucide-react'
import { useTheme } from '../../context/ThemeContext'

export default function ToggleTheme({ animationType = 'circle-spread', duration = 400 }) {
  const { theme, toggleTheme: toggleThemeContext } = useTheme()
  const buttonRef = useRef(null)
  const isDark = theme === 'dark'

  const handleToggle = useCallback(async () => {
    if (!buttonRef.current) return

    // Check if View Transitions API is available
    if (!document.startViewTransition) {
      toggleThemeContext()
      return
    }

    try {
      const transition = document.startViewTransition(() => {
        toggleThemeContext()
      })

      await transition.ready

      const { top, left, width, height } = buttonRef.current.getBoundingClientRect()
      const x = left + width / 2
      const y = top + height / 2
      const maxRadius = Math.hypot(
        Math.max(left, window.innerWidth - left),
        Math.max(top, window.innerHeight - top)
      )

      switch (animationType) {
        case 'circle-spread':
          document.documentElement.animate(
            {
              clipPath: [
                `circle(0px at ${x}px ${y}px)`,
                `circle(${maxRadius}px at ${x}px ${y}px)`,
              ],
            },
            {
              duration,
              easing: 'ease-in-out',
              pseudoElement: '::view-transition-new(root)',
            }
          )
          break

        case 'shrink-grow':
          document.documentElement.animate(
            [
              { transform: 'scale(0.9)', opacity: 0 },
              { transform: 'scale(1)', opacity: 1 },
            ],
            {
              duration: duration * 1.2,
              easing: 'cubic-bezier(0.19, 1, 0.22, 1)',
              pseudoElement: '::view-transition-new(root)',
            }
          )
          document.documentElement.animate(
            [
              { transform: 'scale(1)', opacity: 1 },
              { transform: 'scale(1.05)', opacity: 0 },
            ],
            {
              duration: duration * 1.2,
              easing: 'cubic-bezier(0.19, 1, 0.22, 1)',
              pseudoElement: '::view-transition-old(root)',
            }
          )
          break

        case 'wave-ripple':
          document.documentElement.animate(
            {
              clipPath: [
                `circle(0% at 50% 50%)`,
                `circle(${maxRadius}px at 50% 50%)`,
              ],
            },
            {
              duration: duration * 1.5,
              easing: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
              pseudoElement: '::view-transition-new(root)',
            }
          )
          break

        default:
          break
      }
    } catch {
      // Fallback if View Transitions fails
      toggleThemeContext()
    }
  }, [isDark, duration, animationType, toggleThemeContext])

  return (
    <>
      <button
        ref={buttonRef}
        onClick={handleToggle}
        style={{
          background: 'none',
          border: '1px solid var(--border-strong)',
          borderRadius: '50%',
          width: '40px',
          height: '40px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          color: isDark ? 'var(--decor-yellow)' : 'var(--text)',
          transition: 'color 0.3s, border-color 0.3s, transform 0.2s',
        }}
        onMouseEnter={e => {
          e.currentTarget.style.borderColor = 'var(--accent)'
          e.currentTarget.style.transform = 'scale(1.1)'
        }}
        onMouseLeave={e => {
          e.currentTarget.style.borderColor = 'var(--border-strong)'
          e.currentTarget.style.transform = 'scale(1)'
        }}
        aria-label="Toggle theme"
      >
        {isDark ? <Sun size={18} /> : <Moon size={18} />}
      </button>

      {/* Override default view transition animation */}
      <style dangerouslySetInnerHTML={{ __html: `
        ::view-transition-old(root),
        ::view-transition-new(root) {
          animation: none;
          mix-blend-mode: normal;
        }
      `}} />
    </>
  )
}
