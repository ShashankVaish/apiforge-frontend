import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Zap } from 'lucide-react'
import { Input, Button } from '../ui/Elements'
import { useStore } from '../../store'
import { mockUser } from '../../lib/api'

export default function RegisterPage() {
  const navigate = useNavigate()
  const { setToken, setUser } = useStore()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    await new Promise(r => setTimeout(r, 800))
    setToken('mock_jwt_token')
    setUser({ ...mockUser, name, email })
    navigate('/dashboard')
    setLoading(false)
  }

  return (
    <div style={{
      minHeight: '100vh', background: 'var(--bg)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '1rem', position: 'relative',
    }}>
      <div className="grid-bg" />
      <div style={{ width: '100%', maxWidth: '400px', position: 'relative', zIndex: 1 }} className="animate-fade-up">
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', marginBottom: '0.5rem' }}>
            <Zap size={28} color="var(--cyan)" />
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2.8rem', letterSpacing: '4px', color: 'var(--cyan)' }}>
              APIforge
            </h1>
          </div>
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', letterSpacing: '2px', color: 'var(--muted)', textTransform: 'uppercase' }}>
            Create your account
          </p>
        </div>

        <div style={{
          background: 'var(--bg2)', border: '1px solid var(--border)',
          borderRadius: '12px', padding: '2rem',
        }}>
          <form onSubmit={handleRegister} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <Input label="Full Name" value={name} onChange={e => setName(e.target.value)} placeholder="Shashank Vaish" required />
            <Input label="Email" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" required />
            <Input label="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Min 6 characters" required />
            <Button variant="primary" size="lg" loading={loading} style={{ width: '100%', justifyContent: 'center', marginTop: '0.5rem' }}>
              Create Account
            </Button>
          </form>
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: 'var(--muted)', textAlign: 'center', marginTop: '1.2rem' }}>
            Already have an account?{' '}
            <span style={{ color: 'var(--cyan)', cursor: 'pointer' }} onClick={() => navigate('/login')}>
              Sign In
            </span>
          </p>
        </div>
      </div>
    </div>
  )
}