import { Instagram, Twitter, Linkedin } from 'lucide-react'

export default function Footer() {
  return (
    <footer style={{
      background: 'var(--bg)',
      borderTop: '1px solid var(--border)',
      padding: '60px 0 24px',
    }}>
      <div className="container" style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '48px',
      }}>
        {/* Brand */}
        <div>
          <div className="font-display" style={{ fontSize: '2rem', marginBottom: '8px' }}>
            <span style={{ color: 'var(--accent)' }}>SAFE</span>
            <span style={{ color: 'var(--text)' }}>CAMPUS</span>
          </div>
          <p style={{
            color: 'var(--text-muted)',
            fontSize: '0.9rem',
            marginBottom: '16px',
          }}>
            Prepare your campus. Save lives.
          </p>
          <div style={{ display: 'flex', gap: '12px' }}>
            {[Instagram, Twitter, Linkedin].map((Icon, i) => (
              <a
                key={i}
                href="#"
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  border: '1px solid var(--border-strong)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--text-muted)',
                  transition: 'color 0.2s, border-color 0.2s',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.color = 'var(--accent)'
                  e.currentTarget.style.borderColor = 'var(--accent)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.color = 'var(--text-muted)'
                  e.currentTarget.style.borderColor = 'var(--border-strong)'
                }}
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-label" style={{
            fontSize: '0.75rem',
            color: 'var(--text-muted)',
            marginBottom: '16px',
          }}>QUICK LINKS</h4>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {['How It Works', 'Features', 'For Schools', 'Sign In'].map(link => (
              <li key={link}>
                <a href="#" style={{
                  color: 'var(--text)',
                  fontSize: '0.9rem',
                  transition: 'color 0.2s',
                }}
                  onMouseEnter={e => e.target.style.color = 'var(--accent)'}
                  onMouseLeave={e => e.target.style.color = 'var(--text)'}
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Legal */}
        <div>
          <h4 className="font-label" style={{
            fontSize: '0.75rem',
            color: 'var(--text-muted)',
            marginBottom: '16px',
          }}>LEGAL</h4>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {['Privacy Policy', 'Terms of Service', 'Contact'].map(link => (
              <li key={link}>
                <a href="#" style={{
                  color: 'var(--text)',
                  fontSize: '0.9rem',
                  transition: 'color 0.2s',
                }}
                  onMouseEnter={e => e.target.style.color = 'var(--accent)'}
                  onMouseLeave={e => e.target.style.color = 'var(--text)'}
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="container" style={{
        marginTop: '48px',
        paddingTop: '16px',
        borderTop: '1px solid var(--border)',
        textAlign: 'center',
      }}>
        <span className="font-label" style={{
          fontSize: '0.7rem',
          color: 'var(--text-muted)',
        }}>
          © 2025 SAFECAMPUS. ALL RIGHTS RESERVED. BACKED BY NDMA GUIDELINES.
        </span>
      </div>

      {/* Responsive */}
      <style>{`
        @media (max-width: 768px) {
          footer .container:first-child {
            grid-template-columns: 1fr !important;
            gap: 32px !important;
          }
        }
      `}</style>
    </footer>
  )
}
