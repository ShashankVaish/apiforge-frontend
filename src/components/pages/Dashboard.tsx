import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Zap, FolderOpen, Activity, CreditCard, TrendingUp, ArrowRight } from 'lucide-react'
import { useStore } from '../../store'
import { mockCollections, mockHistory } from '../../lib/api'
import { TierBadge, MethodBadge, ComplexityBadge, ModelBadge } from '../ui/Badges'
import { Card } from '../ui/Elements'

export default function DashboardPage() {
  const { user, setCollections } = useStore()
  const navigate = useNavigate()

  useEffect(() => { setCollections(mockCollections) }, [])

  if (!user) return null

  const stats = [
    { label: 'Collections',     value: mockCollections.length,                        icon: FolderOpen,  color: 'var(--cyan)' },
    { label: 'Total Requests',  value: mockCollections.reduce((a, c) => a + c.requestCount, 0), icon: Activity,    color: 'var(--green)' },
    { label: 'Credits Left',    value: user.credits.toLocaleString(),                 icon: CreditCard,  color: 'var(--gold)' },
    { label: 'Requests Today',  value: mockHistory.length,                            icon: TrendingUp,  color: '#c084fc' },
  ]

  return (
    <div style={{ padding: '2rem', maxWidth: '1200px' }} className="animate-fade-up">

      {/* Header */}
      <div style={{ marginBottom: '2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '0.4rem' }}>
          <Zap size={20} color="var(--cyan)" />
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', letterSpacing: '2px', color: '#fff' }}>
            Dashboard
          </h1>
        </div>
        <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--muted)', letterSpacing: '1px' }}>
          Welcome back, <span style={{ color: 'var(--cyan)' }}>{user.name}</span> — <TierBadge tier={user.creditTier} />
        </p>
      </div>

      {/* Stats grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem', marginBottom: '2rem' }}>
        {stats.map(({ label, value, icon: Icon, color }) => (
          <Card key={label} style={{ padding: '1.4rem' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
              <div>
                <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '0.5rem' }}>
                  {label}
                </p>
                <p style={{ fontFamily: 'var(--font-display)', fontSize: '2.2rem', color, letterSpacing: '1px' }}>
                  {value}
                </p>
              </div>
              <div style={{ background: `${color}15`, padding: '10px', borderRadius: '8px' }}>
                <Icon size={18} color={color} />
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* 2 column grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>

        {/* Recent Collections */}
        <Card>
          <div style={{ padding: '1.2rem 1.4rem', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--muted)' }}>
              Collections
            </span>
            <button onClick={() => navigate('/collections')} style={{ background: 'none', border: 'none', color: 'var(--cyan)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px', fontFamily: 'var(--font-mono)', fontSize: '0.68rem' }}>
              View all <ArrowRight size={12} />
            </button>
          </div>
          <div style={{ padding: '0.5rem' }}>
            {mockCollections.slice(0, 4).map(c => (
              <div
                key={c.id}
                onClick={() => navigate(`/collections/${c.id}`)}
                style={{
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  padding: '0.8rem 0.9rem', borderRadius: '8px', cursor: 'pointer',
                  transition: 'background 0.2s',
                }}
                onMouseEnter={e => (e.currentTarget.style.background = 'var(--bg3)')}
                onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <FolderOpen size={14} color="var(--cyan)" />
                  <div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: 'var(--text)' }}>{c.name}</div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.62rem', color: 'var(--muted)' }}>{c.description}</div>
                  </div>
                </div>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--muted)', background: 'var(--bg3)', padding: '3px 8px', borderRadius: '4px' }}>
                  {c.requestCount} req
                </span>
              </div>
            ))}
          </div>
        </Card>

        {/* Recent History */}
        <Card>
          <div style={{ padding: '1.2rem 1.4rem', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--muted)' }}>
              Recent Requests
            </span>
            <button onClick={() => navigate('/history')} style={{ background: 'none', border: 'none', color: 'var(--cyan)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px', fontFamily: 'var(--font-mono)', fontSize: '0.68rem' }}>
              View all <ArrowRight size={12} />
            </button>
          </div>
          <div style={{ padding: '0.5rem' }}>
            {mockHistory.slice(0, 4).map(h => (
              <div key={h.id} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '0.7rem 0.9rem', borderRadius: '8px' }}>
                <MethodBadge method={h.method} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text)' }} className="truncate">{h.requestName}</div>
                  <div style={{ display: 'flex', gap: '6px', marginTop: '3px', alignItems: 'center', flexWrap: 'wrap' }}>
                    <ModelBadge model={h.modelUsed} />
                    <ComplexityBadge complexity={h.complexity} />
                  </div>
                </div>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.62rem', color: 'var(--muted)', flexShrink: 0 }}>
                  -{h.creditsDeducted}cr
                </span>
              </div>
            ))}
          </div>
        </Card>

      </div>
    </div>
  )
}