import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { supabase } from '../lib/supabase'
import { useAuth } from '../context/AuthContext'
import DashboardNav from '../components/dashboard/DashboardNav'
import { ShieldAlert, CheckCircle2, XCircle, Sparkles } from 'lucide-react'

export default function Drill() {
  const { user } = useAuth()
  const [drill, setDrill] = useState(null)
  const [currentStep, setCurrentStep] = useState(0)
  const [score, setScore] = useState(0)
  const [isFinished, setIsFinished] = useState(false)
  const [feedback, setFeedback] = useState(null)
  const [saving, setSaving] = useState(false)
  const [hint, setHint] = useState(null)
  const [loadingHint, setLoadingHint] = useState(false)
  const [aiReport, setAiReport] = useState(null)
  const [loadingReport, setLoadingReport] = useState(false)

  useEffect(() => {
    async function fetchDrill() {
      const { data } = await supabase.from('modules').select('*').eq('category', 'SIMULATE').limit(1).single()
      if (data) setDrill(data)
    }
    fetchDrill()
  }, [])

  const handleGetHint = async () => {
    if (hint) return;
    setLoadingHint(true)
    
    // Provide a mocked response if Groq API key is missing
    const apiKey = import.meta.env.VITE_GROQ_API_KEY
    if (!apiKey) {
      setTimeout(() => {
        setHint("Look for sturdy furniture to protect your head and neck from falling debris.")
        setLoadingHint(false)
      }, 1000)
      return
    }

    try {
      const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          model: 'llama-3.1-8b-instant',
          messages: [
            { role: 'system', content: 'You are a concise disaster survival AI. Provide a 1-sentence hint for the user scenario without giving the exact answer away. Only output the hint.' },
            { role: 'user', content: `Scenario: ${drill.content.scenarios[currentStep].question}. Options: ${drill.content.scenarios[currentStep].options.map(o => o.text).join(', ')}` }
          ]
        })
      })
      const data = await res.json()
      setHint(data.choices[0].message.content)
    } catch (e) {
      setHint("In an emergency, prioritize protecting your head and neck and finding safe cover.")
    }
    setLoadingHint(false)
  }

  const handleOptionClick = (option) => {
    if (feedback) return // prevent double click

    setFeedback(option)
    if (option.correct) {
      setScore(s => s + option.points)
    }

    setTimeout(() => {
      setFeedback(null)
      setHint(null) // Reset hint on next step
      if (currentStep + 1 < drill.content.scenarios.length) {
        setCurrentStep(s => s + 1)
      } else {
        finishDrill()
      }
    }, 2000)
  }

  const finishDrill = async () => {
    setIsFinished(true)
    setSaving(true)
    
    if (user && drill) {
      await supabase.from('user_progress').insert({
        user_id: user.id,
        module_id: drill.id,
        status: 'COMPLETED',
        score: score,
        completed_at: new Date()
      })
    }
    setSaving(false)

    // Fetch AI Report
    setLoadingReport(true)
    const apiKey = import.meta.env.VITE_GROQ_API_KEY
    if (!apiKey) {
      setTimeout(() => {
        setAiReport("Great job surviving the simulated drill! However, if this were a real scenario, you should focus on reacting faster. Keep practicing your core safety principles.")
        setLoadingReport(false)
      }, 1000)
      return
    }

    try {
      const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          model: 'llama-3.1-8b-instant',
          messages: [
            { role: 'system', content: 'You are a concise disaster survival AI. Provide a 3-sentence encouraging after-action report for the user based on their score out of 100.' },
            { role: 'user', content: `Disaster Scenario: ${drill.title}. Score: ${score}/100.` }
          ]
        })
      })
      const data = await res.json()
      setAiReport(data.choices[0].message.content)
    } catch (e) {
      setAiReport("You have successfully completed the drill. Keep practicing to improve your disaster readiness and reaction times.")
    }
    setLoadingReport(false)
  }

  if (!drill) {
    return (
      <div style={{ minHeight: '100vh', background: 'var(--bg)', color: 'var(--text)' }}>
        <DashboardNav />
        <div style={{ padding: '48px 24px', textAlign: 'center' }}>Loading Virtual Drill Simulator...</div>
      </div>
    )
  }

  const scenario = drill.content.scenarios[currentStep]

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)', color: 'var(--text)', display: 'flex', flexDirection: 'column' }}>
      <DashboardNav />
      
      <main style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px' }}>
        <div style={{ maxWidth: '800px', width: '100%' }}>
          
          {!isFinished ? (
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                style={{
                  background: 'var(--bg-card)',
                  padding: '48px',
                  borderRadius: '32px',
                  border: '2px solid var(--accent)',
                  boxShadow: '0 24px 48px rgba(0,0,0,0.1)',
                  position: 'relative',
                  overflow: 'hidden'
                }}
              >
                {/* Progress Bar */}
                <div style={{ position: 'absolute', top: 0, left: 0, height: 6, background: 'var(--bg-section)', width: '100%' }}>
                  <div style={{ 
                    height: '100%', 
                    background: 'var(--accent)', 
                    width: `${((currentStep + 1) / drill.content.scenarios.length) * 100}%`,
                    transition: 'width 0.3s ease'
                  }} />
                </div>

                <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginBottom: '24px' }}>
                  <ShieldAlert color="var(--accent)" size={28} />
                  <span className="font-label" style={{ color: 'var(--accent)', letterSpacing: '0.1em' }}>
                    SCENARIO {currentStep + 1} OF {drill.content.scenarios.length}
                  </span>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '32px' }}>
                  <h2 className="font-display" style={{ fontSize: '3rem', lineHeight: 1, flex: 1 }}>
                    {scenario.question.toUpperCase()}
                  </h2>
                  <button 
                    onClick={handleGetHint} 
                    disabled={loadingHint || !!hint}
                    className="btn-ghost" 
                    style={{ marginLeft: '24px', whiteSpace: 'nowrap', display: 'flex', alignItems: 'center', gap: '8px' }}
                  >
                    <Sparkles size={18} />
                    {loadingHint ? 'THINKING...' : 'AI HINT'}
                  </button>
                </div>

                {hint && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    style={{ background: '#3b82f622', border: '1px solid #3b82f6', color: '#60a5fa', padding: '16px 24px', borderRadius: '12px', marginBottom: '32px', display: 'flex', gap: '12px', alignItems: 'flex-start' }}
                  >
                    <Sparkles size={24} style={{ flexShrink: 0 }} />
                    <p style={{ fontWeight: 600, fontSize: '1.1rem', margin: 0 }}>{hint}</p>
                  </motion.div>
                )}

                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {scenario.options.map((opt, i) => {
                    let borderClass = '2px solid var(--border)'
                    let bgClass = 'transparent'
                    let textClass = 'var(--text)'
                    
                    if (feedback === opt) {
                      borderClass = opt.correct ? '2px solid var(--accent-safe)' : '2px solid var(--accent)'
                      bgClass = opt.correct ? 'var(--accent-safe)' : 'var(--accent)'
                      textClass = '#fff'
                    }

                    return (
                      <motion.button
                        key={i}
                        whileHover={!feedback ? { scale: 1.02, translateX: 10 } : {}}
                        whileTap={!feedback ? { scale: 0.98 } : {}}
                        onClick={() => handleOptionClick(opt)}
                        disabled={!!feedback}
                        style={{
                          padding: '24px',
                          borderRadius: '16px',
                          border: borderClass,
                          background: bgClass,
                          color: textClass,
                          textAlign: 'left',
                          cursor: feedback ? 'default' : 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '20px',
                          transition: 'all 0.2s',
                          fontFamily: 'var(--font-body)',
                          fontSize: '1.2rem',
                          fontWeight: 600
                        }}
                      >
                        <span className="font-display" style={{ fontSize: '2rem', opacity: 0.5 }}>{opt.id}</span>
                        <span style={{ flex: 1 }}>{opt.text}</span>
                        {feedback === opt && opt.correct && <CheckCircle2 size={28} />}
                        {feedback === opt && !opt.correct && <XCircle size={28} />}
                      </motion.button>
                    )
                  })}
                </div>
              </motion.div>
            </AnimatePresence>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              style={{
                background: 'var(--bg-card)',
                padding: '64px',
                borderRadius: '32px',
                border: '1px solid var(--border)',
                textAlign: 'center'
              }}
            >
              <div className="decor-ball" style={{ width: 80, height: 80, background: 'var(--accent-safe)', borderRadius: '50%', margin: '0 auto 32px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <CheckCircle2 color="#fff" size={40} />
              </div>
              <h2 className="font-display" style={{ fontSize: '4rem', color: 'var(--text)' }}>DRILL COMPLETE</h2>
              <p className="font-label" style={{ fontSize: '1.5rem', color: 'var(--text-muted)', marginTop: '16px', letterSpacing: '0.1em' }}>
                SURVIVAL SCORE: <span style={{ color: 'var(--accent)' }}>{score} POINTS</span>
              </p>
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                style={{
                  marginTop: '32px',
                  background: 'rgba(var(--accent-rgb, 227, 54, 33), 0.1)',
                  border: '1px solid var(--accent)',
                  padding: '24px',
                  borderRadius: '16px',
                  textAlign: 'left',
                  display: 'flex',
                  gap: '16px',
                  alignItems: 'flex-start'
                }}
              >
                <div style={{ padding: '8px', background: 'var(--accent)', borderRadius: '50%', color: '#fff', flexShrink: 0 }}>
                  <Sparkles size={20} fill="currentColor" />
                </div>
                <div>
                  <h3 className="font-label" style={{ fontSize: '0.9rem', color: 'var(--accent)', letterSpacing: '0.1em', marginBottom: '8px' }}>AI AFTER-ACTION REPORT</h3>
                  <p style={{ margin: 0, fontSize: '1.05rem', lineHeight: 1.5, fontWeight: 500 }}>
                    {loadingReport ? 'ANALYZING YOUR PERFORMANCE...' : aiReport}
                  </p>
                </div>
              </motion.div>
              
              <div style={{ marginTop: '48px', display: 'flex', gap: '16px', justifyContent: 'center' }}>
                <button className="btn-primary" onClick={() => window.location.href = '/dashboard'}>
                  RETURN TO DASHBOARD
                </button>
              </div>
            </motion.div>
          )}

        </div>
      </main>
    </div>
  )
}
