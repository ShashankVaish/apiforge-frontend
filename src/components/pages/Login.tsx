import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Zap, Lock, Mail } from 'lucide-react'
import { Input, Button } from '../ui/Elements'
import { useStore } from '../../store'
import { login } from '../../lib/api'

export default function LoginPage() {
  const navigate = useNavigate()
  const { setToken, setUser } = useStore()
  const [email, setEmail] = useState('vaishshashank3@gmail.com')
  const [password, setPassword] = useState('password123')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true); setError('')
    try {
      const { token, user } = await login(email, password)
      setToken(token); setUser(user)
      navigate('/dashboard')
    } catch {
      setError('Invalid credentials. Try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{
      minHeight: '100vh', background: 'var(--bg)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '1rem', position: 'relative',
    }}>
      <div className="grid-bg" />

      {/* glow orb */}
      <div style={{
        position: 'absolute', width: '400px', height: '400px',
        borderRadius: '50%', background: 'radial-gradient(circle, rgba(0,229,255,0.06) 0%, transparent 70%)',
        top: '20%', left: '50%', transform: 'translateX(-50%)',
        pointerEvents: 'none',
      }} />

      <div style={{ width: '100%', maxWidth: '400px', position: 'relative', zIndex: 1 }}
        className="animate-fade-up">

        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', marginBottom: '0.5rem' }}>
            <Zap size={28} color="var(--cyan)" />
            <h1 style={{
              fontFamily: 'var(--font-display)',
              fontSize: '2.8rem', letterSpacing: '4px', color: 'var(--cyan)',
            }}>
              APIforge
            </h1>
          </div>
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', letterSpacing: '2px', color: 'var(--muted)', textTransform: 'uppercase' }}>
            AI-Native API Platform
          </p>
        </div>

        {/* Card */}
        <div style={{
          background: 'var(--bg2)', border: '1px solid var(--border)',
          borderRadius: '12px', padding: '2rem',
          boxShadow: '0 0 40px rgba(0,229,255,0.05)',
        }}>
          <h2 style={{
            fontFamily: 'var(--font-mono)', fontSize: '0.8rem',
            letterSpacing: '3px', textTransform: 'uppercase',
            color: 'var(--muted)', marginBottom: '1.5rem',
            display: 'flex', alignItems: 'center', gap: '8px',
          }}>
            <Lock size={13} /> Sign In
          </h2>

          <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ position: 'relative' }}>
              <Mail size={14} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--muted)', zIndex: 1 }} />
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="Email address"
                required
                style={{
                  width: '100%',
                  background: 'var(--bg3)', border: '1px solid var(--border)',
                  borderRadius: 'var(--radius)', color: 'var(--text)',
                  fontFamily: 'var(--font-mono)', fontSize: '0.85rem',
                  padding: '9px 12px 9px 36px', outline: 'none',
                }}
                onFocus={e => e.target.style.borderColor = 'var(--cyan)'}
                onBlur={e => e.target.style.borderColor = 'rgba(0,229,255,0.1)'}
              />
            </div>

            <Input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="Password"
              required
            />

            {error && (
              <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: '#ff4d6d' }}>
                {error}
              </p>
            )}

            <Button variant="primary" size="lg" loading={loading} style={{ width: '100%', justifyContent: 'center', marginTop: '0.5rem' }}>
              Sign In
            </Button>
          </form>

          <p style={{
            fontFamily: 'var(--font-mono)', fontSize: '0.68rem',
            color: 'var(--muted)', textAlign: 'center', marginTop: '1.2rem',
          }}>
            Don't have an account?{' '}
            <span style={{ color: 'var(--cyan)', cursor: 'pointer' }}
              onClick={() => navigate('/register')}>
              Register
            </span>
          </p>
        </div>

        {/* demo hint */}
        <p style={{
          fontFamily: 'var(--font-mono)', fontSize: '0.62rem',
          color: 'var(--muted)', textAlign: 'center', marginTop: '1rem',
          letterSpacing: '1px',
        }}>
          Demo: any email + any password
        </p>
      </div>
    </div>
  )
}