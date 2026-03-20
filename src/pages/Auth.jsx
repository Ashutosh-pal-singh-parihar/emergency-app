import { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useAuth } from '../context/AuthContext'
import { ArrowLeft, Loader2, AlertCircle } from 'lucide-react'

export default function Auth() {
  const [isLogin, setIsLogin] = useState(false)
  
  // Form State
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [fullName, setFullName] = useState('')
  const [role, setRole] = useState('STUDENT')
  
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  
  const { signIn, signUp, user, signInWithGoogle } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  
  // If already logged in, redirect to dashboard or where they came from
  useEffect(() => {
    if (user) {
      const from = location.state?.from?.pathname || '/dashboard'
      navigate(from, { replace: true })
    }
  }, [user, navigate, location])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)
    setLoading(true)

    try {
      if (isLogin) {
        const { error: signInError } = await signIn(email, password)
        if (signInError) throw signInError
      } else {
        const { error: signUpError } = await signUp(email, password, fullName, role)
        if (signUpError) throw signUpError
      }
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'var(--bg-section)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '24px',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Decorative background elements */}
      <div className="decor-circle" style={{ width: '80vw', height: '80vw', maxWidth: '800px', maxHeight: '800px', top: '-20%', left: '-10%', opacity: 0.5 }} />
      <div className="decor-circle" style={{ width: '60vw', height: '60vw', maxWidth: '600px', maxHeight: '600px', bottom: '-15%', right: '-5%', opacity: 0.5 }} />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        style={{
          width: '100%',
          maxWidth: '500px',
          background: 'var(--bg-card)',
          borderRadius: '24px',
          padding: '40px',
          boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
          border: '1px solid var(--border)',
          position: 'relative',
          zIndex: 10
        }}
      >
        <button 
          onClick={() => navigate('/')}
          style={{
            position: 'absolute', top: '24px', left: '24px',
            background: 'none', border: 'none', cursor: 'pointer',
            color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '8px',
            fontFamily: 'var(--font-label)', letterSpacing: '0.05em'
          }}
        >
          <ArrowLeft size={16} /> BACK
        </button>

        <div style={{ textAlign: 'center', marginBottom: '32px', marginTop: '16px' }}>
          <h2 className="font-display" style={{ fontSize: '3rem', color: 'var(--text)' }}>
            {isLogin ? 'WELCOME BACK' : 'JOIN SAFE CAMPUS'}
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1rem', marginTop: '8px' }}>
            {isLogin ? 'Enter your credentials to access your dashboard.' : 'Register to start building a resilient campus.'}
          </p>
        </div>

        {error && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}
            style={{ 
              background: 'var(--bg-danger, #FDE8E8)', color: '#BF2A18', 
              padding: '12px 16px', borderRadius: '8px', marginBottom: '24px',
              display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem',
              border: '1px solid rgba(191,42,24,0.2)'
            }}
          >
            <AlertCircle size={18} />
            <span>{error}</span>
          </motion.div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <AnimatePresence mode="popLayout">
            {!isLogin && (
              <motion.div
                initial={{ opacity: 0, height: 0, overflow: 'hidden' }}
                animate={{ opacity: 1, height: 'auto', overflow: 'visible' }}
                exit={{ opacity: 0, height: 0, overflow: 'hidden' }}
                transition={{ duration: 0.3 }}
                style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}
              >
                <div>
                  <label className="font-label" style={{ display: 'block', marginBottom: '8px', fontSize: '0.85rem' }}>FULL NAME</label>
                  <input
                    type="text"
                    required={!isLogin}
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    style={{
                      width: '100%', padding: '14px', borderRadius: '8px',
                      background: 'var(--bg)', border: '1px solid var(--border)',
                      color: 'var(--text)', fontSize: '1rem', outline: 'none'
                    }}
                    placeholder="e.g. Rahul Sharma"
                  />
                </div>
                <div>
                  <label className="font-label" style={{ display: 'block', marginBottom: '8px', fontSize: '0.85rem' }}>YOUR ROLE</label>
                  <select
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    style={{
                      width: '100%', padding: '14px', borderRadius: '8px',
                      background: 'var(--bg)', border: '1px solid var(--border)',
                      color: 'var(--text)', fontSize: '1rem', outline: 'none',
                      appearance: 'none'
                    }}
                  >
                    <option value="STUDENT">Student</option>
                    <option value="TEACHER">Teacher</option>
                    <option value="ADMIN">School Admin</option>
                    <option value="PARENT">Parent</option>
                  </select>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div>
            <label className="font-label" style={{ display: 'block', marginBottom: '8px', fontSize: '0.85rem' }}>EMAIL ADDRESS</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{
                width: '100%', padding: '14px', borderRadius: '8px',
                background: 'var(--bg)', border: '1px solid var(--border)',
                color: 'var(--text)', fontSize: '1rem', outline: 'none'
              }}
              placeholder="you@school.edu.in"
            />
          </div>

          <div>
            <label className="font-label" style={{ display: 'block', marginBottom: '8px', fontSize: '0.85rem' }}>PASSWORD</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              minLength={6}
              style={{
                width: '100%', padding: '14px', borderRadius: '8px',
                background: 'var(--bg)', border: '1px solid var(--border)',
                color: 'var(--text)', fontSize: '1rem', outline: 'none'
              }}
              placeholder="••••••••"
            />
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            disabled={loading}
            className="btn-primary"
            style={{ width: '100%', justifyContent: 'center', marginTop: '8px', position: 'relative' }}
          >
            {loading ? <Loader2 className="animate-spin" size={24} /> : (isLogin ? 'SIGN IN' : 'CREATE ACCOUNT')}
          </motion.button>
        </form>

        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', margin: '24px 0' }}>
          <div style={{ flex: 1, height: '1px', background: 'var(--border)' }} />
          <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }} className="font-label">OR</span>
          <div style={{ flex: 1, height: '1px', background: 'var(--border)' }} />
        </div>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => signInWithGoogle(!isLogin ? role : null)}
          disabled={loading}
          style={{
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '12px',
            padding: '16px',
            borderRadius: '9999px',
            background: 'var(--bg)',
            border: '2px solid var(--border)',
            color: 'var(--text)',
            fontSize: '1.1rem',
            fontFamily: '"Barlow Condensed", sans-serif',
            fontWeight: 700,
            cursor: 'pointer',
            transition: 'border-color 0.2s',
            letterSpacing: '0.05em'
          }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
          </svg>
          CONTINUE WITH GOOGLE
        </motion.button>

        <div style={{ textAlign: 'center', marginTop: '32px' }}>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            {isLogin ? "Don't have an account?" : "Already have an account?"}
            <button
              onClick={() => setIsLogin(!isLogin)}
              style={{
                background: 'none', border: 'none', color: 'var(--accent)',
                fontFamily: 'var(--font-label)', cursor: 'pointer', marginLeft: '8px',
                textDecoration: 'underline'
              }}
            >
              {isLogin ? 'SIGN UP NOW' : 'SIGN IN INSTEAD'}
            </button>
          </p>
        </div>
      </motion.div>
    </div>
  )
}
