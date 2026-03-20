import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuth } from '../../context/AuthContext'
import { LogOut, Home, BookOpen, ShieldAlert, Activity } from 'lucide-react'
import AIChatbot from './AIChatbot'

export default function DashboardNav() {
  const { profile, signOut } = useAuth()
  const location = useLocation()
  
  const navItems = [
    { path: '/', label: 'HOME', icon: Home },
    { path: '/dashboard', label: 'OVERVIEW', icon: Activity },
    { path: '/learn', label: 'MODULES', icon: BookOpen },
    { path: '/drill', label: 'VIRTUAL DRILLS', icon: ShieldAlert },
    { path: '/emergency', label: 'EMERGENCY', icon: ShieldAlert },
  ]

  return (
    <>
      <nav style={{
        background: 'var(--bg-card)',
        borderBottom: '1px solid var(--border)',
      padding: '0 24px',
      position: 'sticky',
      top: 0,
      zIndex: 50
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        height: '72px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        {/* Brand */}
        <Link to="/dashboard" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ width: 24, height: 24, borderRadius: '50%', background: 'var(--accent)' }} className="decor-ball" />
          <span className="font-display" style={{ fontSize: '1.5rem', color: 'var(--text)' }}>
            SAFE<span style={{ color: 'var(--accent)' }}>CAMPUS</span>
          </span>
        </Link>
        
        {/* Links */}
        <div style={{ display: 'flex', gap: '32px' }}>
          {navItems.map((item) => {
            const isActive = location.pathname === item.path
            const Icon = item.icon
            return (
              <Link
                key={item.path}
                to={item.path}
                style={{
                  textDecoration: 'none',
                  position: 'relative',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '24px 0',
                  color: isActive ? 'var(--accent)' : 'var(--text-muted)',
                  fontFamily: '"Barlow Condensed", sans-serif',
                  fontWeight: 700,
                  fontSize: '1.1rem',
                  letterSpacing: '0.05em',
                  transition: 'color 0.2s',
                }}
              >
                <Icon size={18} />
                {item.label}
                {isActive && (
                  <motion.div
                    layoutId="nav-indicator"
                    style={{
                      position: 'absolute',
                      bottom: 0,
                      left: 0,
                      right: 0,
                      height: '3px',
                      background: 'var(--accent)',
                      borderRadius: '3px 3px 0 0'
                    }}
                  />
                )}
              </Link>
            )
          })}
        </div>

        {/* User / Sign Out */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column' }}>
            <span className="font-label" style={{ fontSize: '0.9rem', color: 'var(--text)' }}>
              {profile?.full_name?.toUpperCase() || 'USER'}
            </span>
            <span style={{ fontSize: '0.75rem', color: 'var(--accent)', fontWeight: 'bold' }}>
              {profile?.role || 'STUDENT'}
            </span>
          </div>
          <button 
            onClick={signOut}
            className="btn-ghost"
            style={{ padding: '8px 16px', fontSize: '0.85rem' }}
          >
            <LogOut size={14} /> SIGN OUT
          </button>
        </div>
      </div>
      </nav>
      {/* Global AI Chatbot for authenticated users */}
      <AIChatbot />
    </>
  )
}
