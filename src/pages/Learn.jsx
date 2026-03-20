import DashboardNav from '../components/dashboard/DashboardNav'
import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'
import { BookOpen, Compass, Flame, Droplets, Wind, Activity } from 'lucide-react'

const ICONS = {
  EARTHQUAKE: Compass,
  FIRE: Flame,
  FLOOD: Droplets,
  CYCLONE: Wind,
  DEFAULT: Activity
}

export default function Learn() {
  const [modules, setModules] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchModules() {
      const { data } = await supabase.from('modules').select('*')
      if (data) setModules(data)
      setLoading(false)
    }
    fetchModules()
  }, [])

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)', color: 'var(--text)' }}>
      <DashboardNav />
      
      <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '48px 24px' }}>
        <header style={{ marginBottom: '48px' }}>
          <h1 className="font-display" style={{ fontSize: '4rem', color: 'var(--text)', lineHeight: 0.9 }}>
            LEARN & <br/>
            <span style={{ color: 'var(--accent)' }}>PREPARE.</span>
          </h1>
          <p className="font-label" style={{ fontSize: '1.2rem', color: 'var(--text-muted)', marginTop: '16px' }}>
            MASTER DISASTER SCENARIOS AT YOUR OWN PACE.
          </p>
        </header>

        {loading ? (
          <p>Loading modules...</p>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '32px' }}>
            {modules.map((mod, i) => {
              const Icon = ICONS[mod.disaster_type] || ICONS.DEFAULT
              return (
                <motion.div 
                  key={mod.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="tilt-card"
                  style={{
                    background: 'var(--bg-card)',
                    padding: '32px',
                    borderRadius: '24px',
                    border: '1px solid var(--border)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '24px',
                    cursor: 'pointer'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div style={{ 
                      width: 56, height: 56, 
                      borderRadius: '50%', 
                      background: 'var(--bg-section)', 
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'center' 
                    }}>
                      <Icon size={28} color="var(--accent)" />
                    </div>
                    <span className="font-label" style={{ 
                      padding: '4px 12px', 
                      background: 'var(--accent)', 
                      color: '#fff', 
                      borderRadius: '99px',
                      fontSize: '0.8rem'
                    }}>
                      {mod.category === 'SIMULATE' ? 'DRILL' : 'MODULE'}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display" style={{ fontSize: '2.5rem', lineHeight: 1, marginBottom: '8px' }}>
                      {mod.title.toUpperCase()}
                    </h3>
                    <p style={{ color: 'var(--text-muted)', lineHeight: 1.5 }}>
                      {mod.content?.description || 'Learn how to stay safe during this disaster scenario.'}
                    </p>
                  </div>

                  <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span className="font-label" style={{ fontSize: '0.9rem', color: 'var(--text)' }}>
                      {mod.content?.duration_minutes || 10} MINS
                    </span>
                    <button 
                      className="btn-ghost" 
                      style={{ padding: '8px 20px', fontSize: '0.9rem' }}
                      onClick={() => window.location.href = '/drill'}
                    >
                      START →
                    </button>
                  </div>
                </motion.div>
              )
            })}
          </div>
        )}
      </main>
    </div>
  )
}
