import { useState } from 'react'
import { Settings, User, Lock, Key, Copy, Check } from 'lucide-react'
import { useStore } from '../../store'
import { Input, Button, Card } from '../ui/Elements'
import { TierBadge } from '../ui/Badges'

export default function SettingsPage() {
  const { user, setUser } = useStore()
  const [name, setName] = useState(user?.name ?? '')
  const [email, setEmail] = useState(user?.email ?? '')
  const [saved, setSaved] = useState(false)
  const [copied, setCopied] = useState(false)

  const apiKey = 'af_sk_live_7f3a9b2e1c4d8f6a0e5b3c7d9a2f4e8b1c6d0a3f'

  const handleSave = () => {
    if (!user) return
    setUser({ ...user, name, email })
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(apiKey)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const sections = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'security', label: 'Security', icon: Lock },
    { id: 'api', label: 'API Keys', icon: Key },
  ]

  const [activeSection, setActiveSection] = useState('profile')

  return (
    <div style={{ padding: '2rem', maxWidth: '800px' }} className="animate-fade-up">
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '0.4rem' }}>
        <Settings size={20} color="var(--cyan)" />
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', letterSpacing: '2px', color: '#fff' }}>
          Settings
        </h1>
      </div>
      <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--muted)', marginBottom: '2rem' }}>
        Manage your account preferences
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: '180px 1fr', gap: '1.5rem' }}>
        {/* Section nav */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          {sections.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveSection(id)}
              style={{
                display: 'flex', alignItems: 'center', gap: '8px',
                padding: '9px 12px', borderRadius: '8px',
                background: activeSection === id ? 'var(--cyan-glow)' : 'transparent',
                border: activeSection === id ? '1px solid var(--cyan-border)' : '1px solid transparent',
                color: activeSection === id ? 'var(--cyan)' : 'var(--muted)',
                fontFamily: 'var(--font-mono)', fontSize: '0.75rem',
                cursor: 'pointer', transition: 'all 0.15s', textAlign: 'left',
              }}
            >
              <Icon size={14} /> {label}
            </button>
          ))}
        </div>

        {/* Section content */}
        <div>
          {activeSection === 'profile' && (
            <Card style={{ padding: '1.8rem' }}>
              <h2 style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '1.5rem' }}>
                Profile Information
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <Input label="Full Name" value={name} onChange={e => setName(e.target.value)} />
                <Input label="Email Address" type="email" value={email} onChange={e => setEmail(e.target.value)} />
                <div style={{ padding: '0.8rem', background: 'var(--bg3)', borderRadius: 'var(--radius)', border: '1px solid var(--border)' }}>
                  <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', letterSpacing: '1.5px', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '0.4rem' }}>
                    Current Plan
                  </p>
                  {user && <TierBadge tier={user.creditTier} />}
                </div>
                <div style={{ display: 'flex', gap: '0.8rem', alignItems: 'center', marginTop: '0.5rem' }}>
                  <Button variant="primary" onClick={handleSave}>
                    {saved ? <><Check size={13} /> Saved!</> : 'Save Changes'}
                  </Button>
                  {saved && (
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--green)' }}>
                      Profile updated successfully
                    </span>
                  )}
                </div>
              </div>
            </Card>
          )}

          {activeSection === 'security' && (
            <Card style={{ padding: '1.8rem' }}>
              <h2 style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '1.5rem' }}>
                Change Password
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <Input label="Current Password" type="password" placeholder="••••••••" />
                <Input label="New Password" type="password" placeholder="••••••••" />
                <Input label="Confirm New Password" type="password" placeholder="••••••••" />
                <Button variant="primary" style={{ alignSelf: 'flex-start', marginTop: '0.5rem' }}>
                  Update Password
                </Button>
              </div>
            </Card>
          )}

          {activeSection === 'api' && (
            <Card style={{ padding: '1.8rem' }}>
              <h2 style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '1.5rem' }}>
                API Keys
              </h2>
              <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--muted)', marginBottom: '1.2rem', lineHeight: 1.6 }}>
                Use this key to authenticate requests to the APIforge API from your own applications.
              </p>
              <div style={{
                display: 'flex', alignItems: 'center', gap: '0.8rem',
                background: 'var(--bg3)', border: '1px solid var(--border)',
                borderRadius: 'var(--radius)', padding: '10px 14px',
                marginBottom: '1rem',
              }}>
                <code style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--cyan)', flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {apiKey}
                </code>
                <button
                  onClick={handleCopy}
                  style={{ background: 'none', border: 'none', color: copied ? 'var(--green)' : 'var(--muted)', cursor: 'pointer', flexShrink: 0 }}
                >
                  {copied ? <Check size={15} /> : <Copy size={15} />}
                </button>
              </div>
              <div style={{ display: 'flex', gap: '0.8rem' }}>
                <Button variant="ghost" size="sm">Regenerate Key</Button>
                <Button variant="danger" size="sm">Revoke Key</Button>
              </div>
              <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.62rem', color: 'var(--muted)', marginTop: '1rem' }}>
                ⚠ Keep your API key secret. Never expose it in client-side code.
              </p>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}