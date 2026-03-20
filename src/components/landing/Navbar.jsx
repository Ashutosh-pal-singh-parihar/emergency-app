import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { getLenis } from '../../lib/scroll'
import ToggleTheme from './ToggleTheme'
import { useAuth } from '../../context/AuthContext'

const NAV_LINKS = [
  { label: 'How It Works', target: 'how-it-works' },
  { label: 'Features', target: 'features' },
  { label: 'For Schools', target: 'roles' },
]

export default function Navbar({ onNavClick }) {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const navigate = useNavigate()
  const { user, signOut } = useAuth()

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleLinkClick = (target) => {
    if (onNavClick) {
      onNavClick(target)
    } else {
      getLenis()?.scrollTo(`#${target}`, { duration: 1.4, offset: -80 })
    }
    setMobileOpen(false)
  }

  return (
    <>
      <nav style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: '72px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 32px',
        zIndex: 1000,
        background: isScrolled ? 'rgba(var(--bg-rgb, 12, 9, 8), 0.8)' : 'transparent',
        backdropFilter: isScrolled ? 'blur(12px)' : 'none',
        WebkitBackdropFilter: isScrolled ? 'blur(12px)' : 'none',
        transition: 'background 0.3s ease, backdrop-filter 0.3s ease',
        borderBottom: isScrolled ? '1px solid var(--border)' : 'none',
      }}>
        {/* Logo */}
        <motion.div
          whileHover={{ scale: 1.02 }}
          style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}
          onClick={() => getLenis()?.scrollTo(0, { duration: 1.2 })}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0 }}>
            <path d="M12 2L3 7v7c0 5.25 3.83 10.17 9 11.38 5.17-1.21 9-6.13 9-11.38V7l-9-5z"
                  fill="var(--accent)" opacity="0.2" stroke="var(--accent)" strokeWidth="1.5"/>
            <path d="M9 12l2 2 4-4" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <span className="font-display" style={{ fontSize: '1.6rem', letterSpacing: '0.02em' }}>
            <span style={{ color: 'var(--accent)' }}>SAFE</span>
            <span style={{ color: 'var(--text)' }}>CAMPUS</span>
          </span>
        </motion.div>

        {/* Desktop Nav Links */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '32px',
        }} className="nav-desktop">
          {NAV_LINKS.map((link) => (
            <button
              key={link.target}
              onClick={() => handleLinkClick(link.target)}
              className="font-label nav-link-btn"
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                color: 'var(--text)',
                fontSize: '0.85rem',
                padding: '8px 0',
                position: 'relative',
              }}
            >
              {link.label}
            </button>
          ))}
        </div>

        {/* Right side actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          {/* Custom Theme Toggle with View Transitions */}
          <ToggleTheme animationType="circle-spread" duration={500} />

          {/* Desktop buttons */}
          <div className="nav-desktop" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            {user ? (
              <>
                <motion.button
                  className="btn-ghost"
                  style={{ fontSize: '0.85rem', padding: '10px 20px' }}
                  whileHover={{ scale: 1.03, borderColor: 'var(--accent)' }}
                  onClick={async () => { await signOut(); navigate('/'); }}
                >
                  Sign Out
                </motion.button>
                <motion.button
                  className="btn-primary"
                  style={{ fontSize: '1rem', padding: '10px 24px' }}
                  whileHover={{ scale: 1.05, boxShadow: '0 8px 32px rgba(227,54,33,0.3)' }}
                  onClick={() => navigate('/dashboard')}
                >
                  Dashboard <span style={{ fontSize: '1.2em' }}>→</span>
                </motion.button>
              </>
            ) : (
              <>
                <motion.button
                  className="btn-ghost"
                  style={{ fontSize: '0.85rem', padding: '10px 20px' }}
                  whileHover={{ scale: 1.03, borderColor: 'var(--accent)' }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => navigate('/auth')}
                >
                  Sign In
                </motion.button>
                <motion.button
                  className="btn-primary"
                  style={{ fontSize: '1rem', padding: '10px 24px' }}
                  whileHover={{ scale: 1.05, boxShadow: '0 8px 32px rgba(227,54,33,0.3)' }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => navigate('/auth')}
                >
                  Get Started <span style={{ fontSize: '1.2em' }}>→</span>
                </motion.button>
              </>
            )}
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="nav-mobile-toggle"
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: 'var(--text)',
              display: 'none',
              padding: '4px',
            }}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            style={{
              position: 'fixed',
              top: '72px',
              left: 0,
              right: 0,
              bottom: 0,
              background: 'var(--bg)',
              zIndex: 999,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              paddingTop: '40px',
              gap: '24px',
            }}
          >
            {NAV_LINKS.map((link, i) => (
              <motion.button
                key={link.target}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                onClick={() => handleLinkClick(link.target)}
                className="font-label"
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  color: 'var(--text)',
                  fontSize: '1.2rem',
                  padding: '12px',
                }}
              >
                {link.label}
              </motion.button>
            ))}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              style={{ display: 'flex', flexDirection: 'column', gap: '16px', alignItems: 'center', marginTop: '16px' }}
            >
              {user ? (
                <>
                  <button onClick={async () => { await signOut(); navigate('/'); }} className="btn-ghost" style={{ fontSize: '1rem' }}>Sign Out</button>
                  <button onClick={() => { setMobileOpen(false); navigate('/dashboard'); }} className="btn-primary" style={{ fontSize: '1.1rem' }}>
                    Dashboard <span>→</span>
                  </button>
                </>
              ) : (
                <>
                  <button onClick={() => { setMobileOpen(false); navigate('/auth'); }} className="btn-ghost" style={{ fontSize: '1rem' }}>Sign In</button>
                  <button onClick={() => { setMobileOpen(false); navigate('/auth'); }} className="btn-primary" style={{ fontSize: '1.1rem' }}>
                    Get Started <span>→</span>
                  </button>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Nav link hover underline animation + responsive */}
      <style>{`
        .nav-link-btn {
          position: relative;
          overflow: hidden;
        }
        .nav-link-btn::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 0;
          height: 2px;
          background: var(--accent);
          transition: width 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .nav-link-btn:hover::after {
          width: 100%;
        }
        .nav-link-btn:hover {
          color: var(--accent) !important;
        }
        @media (max-width: 768px) {
          .nav-desktop { display: none !important; }
          .nav-mobile-toggle { display: flex !important; }
        }
      `}</style>
    </>
  )
}
