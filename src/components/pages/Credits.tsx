import { CreditCard, TrendingUp, TrendingDown, Zap } from 'lucide-react'
import { useStore } from '../../store'
import { mockTransactions } from '../../lib/api'
import { TierBadge, ComplexityBadge, ModelBadge } from '../ui/Badges'
import { Card, Button } from '../ui/Elements'
import { CreditTier } from '../../types'

const tiers: { tier: CreditTier; credits: string; price: string; models: string; color: string }[] = [
  { tier: 'free',  credits: '500/mo',    price: '₹0',     models: 'Gemini Flash only',         color: '#4a6080' },
  { tier: 'dev',   credits: '5,000/mo',  price: '₹499',   models: 'All models',                 color: 'var(--cyan)' },
  { tier: 'pro',   credits: '25,000/mo', price: '₹1,999', models: 'All + Priority routing',     color: '#c084fc' },
  { tier: 'scale', credits: '150,000/mo',price: '₹7,999', models: 'All + Custom routing rules', color: 'var(--gold)' },
]

export default function CreditsPage() {
  const { user } = useStore()
  if (!user) return null

  const currentTierData = tiers.find(t => t.tier === user.creditTier)!

  return (
    <div style={{ padding: '2rem', maxWidth: '1000px' }} className="animate-fade-up">

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '0.4rem' }}>
        <CreditCard size={20} color="var(--cyan)" />
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', letterSpacing: '2px', color: '#fff' }}>
          Credits
        </h1>
      </div>
      <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--muted)', marginBottom: '2rem' }}>
        Manage your credit balance and tier
      </p>

      {/* Balance card */}
      <div style={{
        background: 'var(--bg2)',
        border: `1px solid ${currentTierData.color}40`,
        borderRadius: '12px', padding: '2rem',
        marginBottom: '2rem',
        boxShadow: `0 0 40px ${currentTierData.color}08`,
        display: 'flex', alignItems: 'center',
        justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem',
      }}>
        <div>
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', letterSpacing: '3px', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '0.5rem' }}>
            Current Balance
          </p>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '12px' }}>
            <span style={{
              fontFamily: 'var(--font-display)',
              fontSize: '3.5rem', color: currentTierData.color,
              letterSpacing: '2px', lineHeight: 1,
            }}>
              {user.credits.toLocaleString()}
            </span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--muted)' }}>credits</span>
          </div>
          <div style={{ marginTop: '0.8rem' }}>
            <TierBadge tier={user.creditTier} />
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', alignItems: 'flex-end' }}>
          <Button variant="primary">
            <Zap size={13} /> Top Up Credits
          </Button>
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--muted)' }}>
            Top-up bundles: ₹99 → 1K · ₹399 → 5K · ₹1,299 → 20K
          </p>
        </div>
      </div>

      {/* Credit cost table */}
      <Card style={{ padding: '1.5rem', marginBottom: '2rem' }}>
        <h3 style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '1.2rem' }}>
          Credit Cost Per Request
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
          {[
            { complexity: 'low' as const,  model: 'Gemini Flash',     cost: '0.5 credits' },
            { complexity: 'mid' as const,  model: 'GPT-4o Mini',      cost: '1.0 credit'  },
            { complexity: 'high' as const, model: 'Claude Sonnet',    cost: '3.0 credits' },
          ].map(row => (
            <div key={row.complexity} style={{
              background: 'var(--bg3)', border: '1px solid var(--border)',
              borderRadius: '8px', padding: '1rem', textAlign: 'center',
            }}>
              <ComplexityBadge complexity={row.complexity} />
              <div style={{ margin: '0.6rem 0' }}>
                <ModelBadge model={row.model} />
              </div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', color: 'var(--text)', letterSpacing: '1px' }}>
                {row.cost}
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Tier comparison */}
      <h2 style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', letterSpacing: '3px', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '1rem' }}>
        Plan Comparison
      </h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem', marginBottom: '2rem' }}>
        {tiers.map(t => (
          <div key={t.tier} style={{
            background: t.tier === user.creditTier ? `${t.color}08` : 'var(--bg2)',
            border: `1px solid ${t.tier === user.creditTier ? t.color : 'var(--border)'}`,
            borderRadius: '10px', padding: '1.2rem',
            transition: 'all 0.2s',
          }}>
            <TierBadge tier={t.tier} />
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', color: t.color, marginTop: '0.8rem', letterSpacing: '1px' }}>
              {t.price}
            </div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--muted)', margin: '0.4rem 0' }}>
              /month
            </div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text)', margin: '0.6rem 0' }}>
              {t.credits}
            </div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--muted)', lineHeight: 1.5 }}>
              {t.models}
            </div>
            {t.tier === user.creditTier && (
              <div style={{ marginTop: '0.8rem', fontFamily: 'var(--font-mono)', fontSize: '0.6rem', color: t.color, letterSpacing: '1px' }}>
                ✓ Current plan
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Transaction history */}
      <h2 style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', letterSpacing: '3px', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '1rem' }}>
        Transaction History
      </h2>
      <Card>
        {mockTransactions.map((t, i) => (
          <div key={t.id} style={{
            display: 'flex', alignItems: 'center', gap: '1rem',
            padding: '0.9rem 1.2rem',
            borderBottom: i < mockTransactions.length - 1 ? '1px solid var(--border)' : 'none',
          }}>
            <div style={{
              width: '32px', height: '32px', borderRadius: '50%', flexShrink: 0,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              background: t.amount > 0 ? 'rgba(0,255,136,0.1)' : 'rgba(255,77,109,0.1)',
            }}>
              {t.amount > 0
                ? <TrendingUp size={14} color="var(--green)" />
                : <TrendingDown size={14} color="var(--red)" />
              }
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text)', textTransform: 'capitalize' }}>
                {t.reason.replace('_', ' ')}
              </div>
              {t.modelUsed && (
                <div style={{ marginTop: '3px' }}>
                  <ModelBadge model={t.modelUsed} />
                </div>
              )}
            </div>
            {t.complexity && <ComplexityBadge complexity={t.complexity} />}
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', color: t.amount > 0 ? 'var(--green)' : 'var(--red)', letterSpacing: '1px' }}>
                {t.amount > 0 ? '+' : ''}{t.amount}
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6rem', color: 'var(--muted)' }}>
                {new Date(t.createdAt).toLocaleDateString()}
              </div>
            </div>
          </div>
        ))}
      </Card>
    </div>
  )
}