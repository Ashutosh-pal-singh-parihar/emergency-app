import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageSquareText, X, Send, Sparkles } from 'lucide-react'

export default function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Hi! I am your AI Safety Guide. Have any questions about disaster preparedness or campus safety?' }
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    if (isOpen) scrollToBottom()
  }, [messages, isOpen])

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!input.trim() || loading) return

    const userMessage = { role: 'user', content: input.trim() }
    setMessages(prev => [...prev, userMessage])
    setInput('')
    setLoading(true)

    const apiKey = import.meta.env.VITE_GROQ_API_KEY
    if (!apiKey) {
      setTimeout(() => {
        setMessages(prev => [...prev, { role: 'assistant', content: "Please configure your Groq API key to chat with me!" }])
        setLoading(false)
      }, 1000)
      return
    }

    try {
      // Don't send the initial greeting to the API to avoid 400 errors about conversation role order
      const conversationHistory = messages.length > 1 ? messages.slice(1) : []
      const apiMessages = [
        { role: 'system', content: 'You are a disaster preparedness expert assisting students and teachers in a school setting in India (following NDMA guidelines). Keep your answers concise, practical, and highly relevant to school safety. Limit responses to 2 or 3 sentences max.' },
        ...conversationHistory.map(m => ({ role: m.role, content: m.content })),
        userMessage
      ]

      const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          model: 'llama-3.1-8b-instant',
          messages: apiMessages,
          temperature: 0.7,
          max_tokens: 150
        })
      })
      
      const data = await res.json()
      if (!res.ok) throw new Error(data.error?.message || 'API Error')
      
      setMessages(prev => [...prev, { role: 'assistant', content: data.choices[0].message.content }])
    } catch (e) {
      console.error(e)
      setMessages(prev => [...prev, { role: 'assistant', content: "I'm having trouble connecting right now. Remember: Drop, Cover, and Hold On!" }])
    }
    setLoading(false)
  }

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            style={{
              position: 'fixed',
              bottom: '90px',
              right: '24px',
              width: '350px',
              height: '500px',
              background: 'var(--bg-card)',
              borderRadius: '24px',
              border: '2px solid var(--border)',
              boxShadow: '0 24px 48px rgba(0,0,0,0.2)',
              display: 'flex',
              flexDirection: 'column',
              zIndex: 9999,
              overflow: 'hidden'
            }}
          >
            {/* Header */}
            <div style={{
              background: 'var(--accent)',
              padding: '16px 20px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              color: '#fff'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Sparkles size={18} />
                <span className="font-label" style={{ fontSize: '1.2rem', letterSpacing: '0.05em' }}>AI SAFETY COACH</span>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer', display: 'flex' }}
              >
                <X size={20} />
              </button>
            </div>

            {/* Messages */}
            <div style={{
              flex: 1,
              overflowY: 'auto',
              padding: '20px',
              display: 'flex',
              flexDirection: 'column',
              gap: '16px'
            }}>
              {messages.map((msg, idx) => (
                <div key={idx} style={{
                  alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start',
                  background: msg.role === 'user' ? 'var(--bg-section)' : 'rgba(var(--accent-rgb, 227, 54, 33), 0.1)',
                  color: msg.role === 'user' ? 'var(--text)' : 'var(--text)',
                  border: msg.role === 'assistant' ? '1px solid var(--accent)' : '1px solid var(--border)',
                  padding: '12px 16px',
                  borderRadius: msg.role === 'user' ? '16px 16px 16px 0' : '16px 16px 0 16px',
                  maxWidth: '85%',
                  fontSize: '0.95rem',
                  lineHeight: 1.4
                }}>
                  {msg.content}
                </div>
              ))}
              {loading && (
                <div style={{
                  alignSelf: 'flex-start',
                  background: 'rgba(var(--accent-rgb, 227, 54, 33), 0.1)',
                  color: 'var(--accent)',
                  padding: '12px 16px',
                  borderRadius: '16px 16px 16px 0',
                  fontSize: '0.9rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}>
                  <div className="animate-spin" style={{ display: 'flex', alignItems: 'center' }}>
                    <Sparkles size={14} />
                  </div>
                  Thinking...
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <form onSubmit={handleSubmit} style={{
              padding: '16px',
              borderTop: '1px solid var(--border)',
              background: 'var(--bg)',
              display: 'flex',
              gap: '8px'
            }}>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask a safety question..."
                style={{
                  flex: 1,
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border)',
                  borderRadius: '999px',
                  padding: '10px 16px',
                  color: 'var(--text)',
                  outline: 'none',
                  fontSize: '0.95rem'
                }}
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                style={{
                  background: 'var(--accent)',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '50%',
                  width: '40px',
                  height: '40px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: (loading || !input.trim()) ? 'default' : 'pointer',
                  opacity: (loading || !input.trim()) ? 0.5 : 1
                }}
              >
                <Send size={18} style={{ marginLeft: '-2px' }} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        style={{
          position: 'fixed',
          bottom: '24px',
          right: '24px',
          width: '60px',
          height: '60px',
          borderRadius: '50%',
          background: 'var(--accent)',
          color: '#fff',
          border: 'none',
          boxShadow: '0 8px 32px rgba(227,54,33,0.4)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          zIndex: 9999
        }}
      >
        {isOpen ? <X size={28} /> : <MessageSquareText size={28} />}
      </motion.button>
    </>
  )
}
