import { useAuth } from '../context/AuthContext'
import DashboardNav from '../components/dashboard/DashboardNav'
import { motion } from 'framer-motion'
import { Activity, Users, ShieldCheck, TrendingUp, Presentation, AlertCircle, Zap, Send, Sparkles } from 'lucide-react'
import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'
import { useNavigate } from 'react-router-dom'

export default function Dashboard() {
  const { profile } = useAuth()
  
  // A generic layout wrapper that includes the DashboardNav
  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)', color: 'var(--text)' }}>
      <DashboardNav />
      
      <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '48px 24px' }}>
        <header style={{ marginBottom: '48px' }}>
          <h1 className="font-display" style={{ fontSize: '2.5rem', color: 'var(--text)', lineHeight: 1 }}>
            WELCOME BACK,<br/>
            <span style={{ color: 'var(--accent)' }}>{profile?.full_name?.toUpperCase() || 'CHAMPION'}</span>
          </h1>
          <p className="font-label" style={{ fontSize: '1rem', color: 'var(--text-muted)', marginTop: '8px' }}>
            YOUR ROLE: {profile?.role || 'STUDENT'}
          </p>
        </header>

        {/* Render child dashboard based on role */}
        {(profile?.role === 'ADMIN' || profile?.role === 'TEACHER') ? (
          <AdminDashboard profile={profile} />
        ) : (
          <StudentDashboard profile={profile} />
        )}
      </main>
    </div>
  )
}

function AIBroadcastWriter() {
  const [prompt, setPrompt] = useState('')
  const [announcement, setAnnouncement] = useState('')
  const [loading, setLoading] = useState(false)
  const [publishing, setPublishing] = useState(false)
  const [published, setPublished] = useState(false)

  const handlePublish = async () => {
    setPublishing(true)
    await supabase.from('announcements').insert({ content: announcement })
    setPublished(true)
    setPublishing(false)
    setTimeout(() => {
      setAnnouncement('')
      setPrompt('')
      setPublished(false)
    }, 4000)
  }

  const handleGenerate = async () => {
    if (!prompt.trim() || loading) return
    setLoading(true)
    
    const apiKey = import.meta.env.VITE_GROQ_API_KEY
    if (!apiKey) {
      setTimeout(() => {
        setAnnouncement("URGENT: " + prompt.toUpperCase() + ". Please proceed to your designated assembly points immediately.")
        setLoading(false)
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
            { role: 'system', content: 'You are an emergency response coordinator for a school. Take the user\'s prompt and generate a calm, clear, and professional emergency announcement (SMS/Email template) to be sent to all students and staff. Keep it under 3 sentences. Do not use hashtags or placeholder brackets.' },
            { role: 'user', content: prompt }
          ],
          temperature: 0.5,
          max_tokens: 150
        })
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error?.message || 'API Error')
      setAnnouncement(data.choices[0].message.content)
    } catch (e) {
      console.error(e)
      setAnnouncement("URGENT: " + prompt + ". Please follow emergency protocols immediately.")
    }
    setLoading(false)
  }

  return (
    <div style={{ background: 'var(--bg-card)', padding: '32px', borderRadius: '24px', border: '1px solid var(--border)', display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
        <div style={{ padding: '8px', background: 'var(--accent)', borderRadius: '50%', color: '#fff', display: 'flex' }}>
          <Sparkles size={20} />
        </div>
        <h2 className="font-display" style={{ fontSize: '1.5rem', margin: 0, color: 'var(--accent)' }}>
          AI BROADCAST WRITER
        </h2>
      </div>
      <p style={{ color: 'var(--text-muted)', marginBottom: '24px', fontSize: '0.95rem' }}>
        Generate a clear, NDMA-compliant emergency announcement template to broadcast to the campus.
      </p>
      
      <div style={{ display: 'flex', gap: '8px', marginBottom: '24px', flexDirection: 'column' }}>
        <input 
          type="text"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="e.g. Tell everyone there is a fire drill in 10 mins"
          style={{
            width: '100%',
            background: 'var(--bg-section)',
            border: '1px solid var(--border)',
            padding: '16px',
            borderRadius: '12px',
            color: 'var(--text)',
            outline: 'none',
            fontSize: '1rem'
          }}
          onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
        />
        <button 
          onClick={handleGenerate}
          disabled={loading || !prompt.trim()}
          className="btn-primary"
          style={{ padding: '12px 24px', borderRadius: '12px', fontSize: '1rem', width: '100%', justifyContent: 'center' }}
        >
          {loading ? 'GENERATING...' : 'GENERATE ANNOUNCEMENT'}
        </button>
      </div>

      {announcement && (
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            marginTop: 'auto',
            background: 'rgba(var(--accent-rgb, 227, 54, 33), 0.1)',
            border: '1px dashed var(--accent)',
            padding: '24px',
            borderRadius: '12px'
          }}
        >
          <h4 className="font-label" style={{ color: 'var(--accent)', marginBottom: '8px', fontSize: '0.85rem', letterSpacing: '0.05em' }}>PREVIEW TEMPLATE:</h4>
          <p style={{ margin: 0, fontSize: '1.05rem', lineHeight: 1.5, fontWeight: 500 }}>
            {announcement}
          </p>
          <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
            <button className="btn-ghost" style={{ padding: '8px 16px', fontSize: '0.8rem' }} onClick={() => navigator.clipboard.writeText(announcement)}>
              COPY
            </button>
            <button 
              className="btn-primary" 
              style={{ padding: '8px 16px', fontSize: '0.8rem', background: 'var(--accent)' }} 
              onClick={handlePublish}
              disabled={publishing || published}
            >
              <Send size={14} />
              {published ? 'SENT!' : (publishing ? 'SENDING...' : 'BROADCAST ALERT')}
            </button>
          </div>
        </motion.div>
      )}
    </div>
  )
}

function AdminDashboard({ profile }) {
  const [data, setData] = useState({
    totalStudents: 0,
    avgScore: 0,
    activeModules: 0,
    upcomingDrills: 0,
    recentActivity: []
  })

  useEffect(() => {
    async function fetchStats() {
      try {
        const [{ count: studentCount }, { count: modulesCount }, { count: drillsCount }, { data: progressData }] = await Promise.all([
          supabase.from('profiles').select('*', { count: 'exact', head: true }).eq('role', 'STUDENT'),
          supabase.from('modules').select('*', { count: 'exact', head: true }).eq('category', 'LEARN'),
          supabase.from('modules').select('*', { count: 'exact', head: true }).eq('category', 'SIMULATE'),
          supabase.from('user_progress').select('score, completed_at, profiles(full_name), modules(title)').order('completed_at', { ascending: false }).limit(5)
        ])

        const totalScore = progressData?.reduce((acc, curr) => acc + (curr.score || 0), 0) || 0
        const avg = progressData?.length ? Math.round(totalScore / progressData.length) : 0

        setData({
          totalStudents: studentCount || 0,
          avgScore: avg,
          activeModules: modulesCount || 0,
          upcomingDrills: drillsCount || 0,
          recentActivity: progressData || []
        })
      } catch (err) {
        console.error('Error fetching admin stats', err)
      }
    }
    fetchStats()
  }, [])

  const stats = [
    { label: 'TOTAL STUDENTS', value: data.totalStudents, icon: Users, color: 'var(--accent-amber)' },
    { label: 'AVG PREPAREDNESS', value: `${data.avgScore}%`, icon: TrendingUp, color: 'var(--accent-safe)' },
    { label: 'ACTIVE MODULES', value: data.activeModules, icon: Presentation, color: 'var(--accent)' },
    { label: 'UPCOMING DRILLS', value: data.upcomingDrills, icon: Activity, color: 'var(--decor-yellow)' },
  ]

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      {/* Stats Grid */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', 
        gap: '24px', 
        marginBottom: '48px' 
      }}>
        {stats.map((stat, i) => {
          const Icon = stat.icon
          return (
            <div key={i} style={{ 
              background: 'var(--bg-card)', 
              padding: '24px', 
              borderRadius: '24px',
              border: '1px solid var(--border)',
              display: 'flex',
              flexDirection: 'column',
              gap: '16px'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="font-label" style={{ color: 'var(--text-muted)' }}>{stat.label}</span>
                <div style={{ padding: '8px', background: `${stat.color}22`, color: stat.color, borderRadius: '50%' }}>
                  <Icon size={20} />
                </div>
              </div>
              <span className="font-display" style={{ fontSize: '2.5rem', color: 'var(--text)', lineHeight: 0.9 }}>
                {stat.value}
              </span>
            </div>
          )
        })}
      </div>

      <div className="dashboard-grid" style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
        gap: '24px' 
      }}>
        {/* Student Progress Tracker */}
        <div style={{ background: 'var(--bg-card)', padding: '32px', borderRadius: '24px', border: '1px solid var(--border)', height: '100%' }}>
          <h2 className="font-display" style={{ fontSize: '1.5rem', marginBottom: '24px', color: 'var(--accent)' }}>
            {profile?.role === 'TEACHER' ? 'STUDENT PROGRESS TRACKER' : 'CAMPUS ACTIVITY LOG'}
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {data.recentActivity.length === 0 ? (
              <p style={{ color: 'var(--text-muted)' }}>No recent activity found.</p>
            ) : data.recentActivity.map((log, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '16px', paddingBottom: '16px', borderBottom: '1px solid var(--border)' }}>
                <div style={{ minWidth: '40px', height: '40px', background: 'var(--bg-section)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <ShieldCheck size={18} color="var(--accent-safe)" />
                </div>
                <div style={{ flex: 1 }}>
                  <p style={{ fontWeight: 600 }}>{log.profiles?.full_name || 'Student'} completed "{log.modules?.title}"</p>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                    {new Date(log.completed_at).toLocaleDateString()}
                  </p>
                </div>
                <div style={{ marginLeft: 'auto', fontWeight: 700, color: 'var(--accent-safe)' }}>Score: {log.score}/100</div>
              </div>
            ))}
          </div>
        </div>

        {/* AI Broadcast Writer */}
        <AIBroadcastWriter />
        
        {/* Module Creator */}
        <CreateModuleForm />
      </div>

    </motion.div>
  )
}

function CreateModuleForm() {
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    category: 'LEARN',
    disaster_type: 'EARTHQUAKE',
    duration_minutes: 10,
    content: ''
  })
  const [message, setMessage] = useState('')

  const inputStyle = { padding: '12px 16px', borderRadius: '12px', border: '1px solid var(--border)', background: 'var(--bg)', color: 'var(--text)', outline: 'none', fontFamily: 'inherit', fontSize: '1rem', width: '100%', boxSizing: 'border-box' }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setMessage('')
    
    try {
      const { error } = await supabase.from('modules').insert({
        title: formData.title,
        category: formData.category,
        disaster_type: formData.disaster_type,
        target_region: 'ALL',
        content: { 
          description: formData.content,
          duration_minutes: parseInt(formData.duration_minutes),
          sections: [{ title: 'Overview', body: formData.content }]
        }
      })
      if (error) throw error
      setMessage('✅ Successfully created!')
      setFormData({ title: '', category: 'LEARN', disaster_type: 'EARTHQUAKE', duration_minutes: 10, content: '' })
    } catch (err) {
      console.error(err)
      setMessage('❌ Error creating module')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ background: 'var(--bg-card)', padding: '32px', borderRadius: '24px', border: '1px solid var(--border)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
        <Presentation size={24} color="var(--accent)" />
        <h2 className="font-display" style={{ fontSize: '1.5rem', color: 'var(--accent)', margin: 0 }}>
          CREATE MODULE / DRILL
        </h2>
      </div>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <input 
          required
          placeholder="Module Title (e.g. Chemical Spill Response)" 
          style={inputStyle}
          value={formData.title}
          onChange={e => setFormData({...formData, title: e.target.value})}
        />
        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
          <select 
            style={{ ...inputStyle, flex: '1 1 120px' }}
            value={formData.category}
            onChange={e => setFormData({...formData, category: e.target.value})}
          >
            <option value="LEARN">Learning Module</option>
            <option value="SIMULATE">Virtual Drill</option>
          </select>
          <select 
            style={{ ...inputStyle, flex: '1 1 120px' }}
            value={formData.disaster_type}
            onChange={e => setFormData({...formData, disaster_type: e.target.value})}
          >
            <option value="EARTHQUAKE">Earthquake</option>
            <option value="FIRE">Fire Emergency</option>
            <option value="FLOOD">Flood Safety</option>
            <option value="CHEMICAL">Chemical Spill</option>
            <option value="CYBER">Cyber Incident</option>
          </select>
        </div>
        <input 
          required type="number" min="1"
          placeholder="Duration (minutes)" 
          style={inputStyle}
          value={formData.duration_minutes}
          onChange={e => setFormData({...formData, duration_minutes: e.target.value})}
        />
        <textarea
          required
          placeholder="Content Details or Simulation Scenario..."
          style={{ ...inputStyle, minHeight: '100px', resize: 'vertical' }}
          value={formData.content}
          onChange={e => setFormData({...formData, content: e.target.value})}
        />
        <button type="submit" disabled={loading} className="btn-primary" style={{ fontSize: '1rem', padding: '14px 24px', width: '100%', justifyContent: 'center' }}>
          {loading ? 'PUBLISHING...' : 'PUBLISH TO ALL STUDENTS'}
        </button>
        {message && <p style={{ color: message.includes('Error') ? 'var(--accent)' : 'var(--accent-safe)', textAlign: 'center', marginTop: '8px', fontWeight: 'bold' }}>{message}</p>}
      </form>
    </div>
  )
}


function AITip() {
  const [tip, setTip] = useState('FETCHING AI SAFETY ANALYSIS...')
  
  useEffect(() => {
    async function fetchTip() {
      try {
        const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${import.meta.env.VITE_GROQ_API_KEY}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            model: "llama-3.1-8b-instant",
            messages: [{
              role: "system",
              content: "You are a disaster preparedness expert. Provide a one-sentence, highly actionable safety tip for a school student. Be concise and impactful."
            }],
            temperature: 0.7,
            max_tokens: 60
          })
        })
        const data = await response.json()
        setTip(data.choices[0].message.content.toUpperCase())
      } catch (err) {
        setTip("DURING AN EARTHQUAKE, DROP, COVER, AND HOLD ON UNTIL THE SHAKING STOPS.")
      }
    }
    fetchTip()
  }, [])

  return (
    <div style={{
      background: 'rgba(var(--accent-rgb, 227, 54, 33), 0.1)',
      border: '1px solid var(--accent)',
      padding: '16px 24px',
      borderRadius: '16px',
      marginBottom: '32px',
      display: 'flex',
      alignItems: 'center',
      gap: '16px'
    }}>
      <div style={{ padding: '8px', background: 'var(--accent)', borderRadius: '50%', color: '#fff' }}>
        <Zap size={18} fill="currentColor" />
      </div>
      <div>
        <span className="font-label" style={{ fontSize: '0.75rem', color: 'var(--accent)', letterSpacing: '0.1em' }}>AI SAFETY INSIGHT</span>
        <p style={{ margin: 0, fontSize: '0.95rem', fontWeight: 600 }}>{tip}</p>
      </div>
    </div>
  )
}

function StudentDashboard({ profile }) {
  const [modules, setModules] = useState([])
  const [announcements, setAnnouncements] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    async function fetchLatestModules() {
      const { data } = await supabase.from('modules').select('*').limit(3)
      if (data) setModules(data)
    }
    async function fetchAnnouncements() {
      const { data } = await supabase.from('announcements').select('*').order('created_at', { ascending: false }).limit(1)
      if (data) setAnnouncements(data)
    }
    fetchLatestModules()
    fetchAnnouncements()
  }, [])

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      {/* AI Intelligence Layer */}
      <AITip />

      {/* Latest Broadcast */}
      {announcements.length > 0 && (
        <motion.div 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          style={{
            background: 'var(--accent)',
            color: '#fff',
            padding: '24px',
            borderRadius: '16px',
            marginBottom: '32px',
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
            boxShadow: '0 8px 32px rgba(227, 54, 33, 0.2)'
          }}
        >
          <div style={{ padding: '8px', background: '#fff', borderRadius: '50%', color: 'var(--accent)', display: 'flex', flexShrink: 0 }}>
            <AlertCircle size={24} />
          </div>
          <div style={{ flex: 1 }}>
            <span className="font-label" style={{ fontSize: '0.8rem', letterSpacing: '0.1em', opacity: 0.9 }}>CAMPUS EMERGENCY BROADCAST</span>
            <p style={{ margin: 0, fontSize: '1.1rem', fontWeight: 600, lineHeight: 1.4 }}>{announcements[0].content}</p>
          </div>
          <p style={{ fontSize: '0.75rem', opacity: 0.8, alignSelf: 'flex-start', whiteSpace: 'nowrap' }}>
            {new Date(announcements[0].created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </p>
        </motion.div>
      )}

      {/* Action Banner */}
      <div style={{
        background: 'var(--accent)',
        padding: '32px',
        borderRadius: '24px',
        color: '#fff',
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: '24px',
        marginBottom: '48px',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
            <AlertCircle size={20} />
            <span className="font-label" style={{ fontSize: '1rem', letterSpacing: '0.1em' }}>NEXT REQUIRED MODULE</span>
          </div>
          <h2 className="font-display" style={{ fontSize: '3rem', margin: 0, lineHeight: 1 }}>EARTHQUAKE SAFETY 101</h2>
          <p style={{ marginTop: '8px', opacity: 0.9 }}>Due in 3 days. Estimated time: 15 mins.</p>
        </div>
        <button 
          onClick={() => navigate('/drill')}
          className="btn-primary" 
          style={{ background: '#fff', color: 'var(--accent)', zIndex: 1 }}
        >
          START NOW →
        </button>
        {/* Decor */}
        <div className="decor-ball" style={{ position: 'absolute', right: '-10%', top: '-20%', width: '300px', height: '300px', background: 'rgba(0,0,0,0.1)' }} />
      </div>

      <h2 className="font-display" style={{ fontSize: '2rem', marginBottom: '24px' }}>RECOMMENDED FOR YOU</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '24px' }}>
        {modules.map((mod) => (
          <div 
            key={mod.id} 
            className="tilt-card" 
            onClick={() => navigate('/learn')}
            style={{
              background: 'var(--bg-card)',
              padding: '24px',
              borderRadius: '24px',
              border: '2px solid var(--border)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              height: '240px',
              cursor: 'pointer',
              transition: 'transform 0.3s ease, border-color 0.3s ease'
            }}
          >
            <div>
              <span className="font-label" style={{ color: 'var(--accent)' }}>{mod.category}</span>
              <h3 className="font-display" style={{ fontSize: '2rem', marginTop: '8px', lineHeight: 1 }}>{mod.title.toUpperCase()}</h3>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{mod.disaster_type} • {mod.duration_minutes || 10} MINS</span>
              <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'var(--bg-section)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Activity size={20} color="var(--accent)" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  )
}
