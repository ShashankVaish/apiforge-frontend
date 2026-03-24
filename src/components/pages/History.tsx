import { History } from 'lucide-react'
import { mockHistory } from '../../lib/api'
import { MethodBadge, StatusBadge, ModelBadge, ComplexityBadge } from '../ui/Badges'
import { Card } from '../ui/Elements'

export default function HistoryPage() {
  return (
    <div style={{ padding: '2rem', maxWidth: '1100px' }} className="animate-fade-up">
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '0.4rem' }}>
        <History size={20} color="var(--cyan)" />
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', letterSpacing: '2px', color: '#fff' }}>
          Request History
        </h1>
      </div>
      <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--muted)', marginBottom: '2rem' }}>
        {mockHistory.length} requests · Full audit trail with model routing info
      </p>

      <Card>
        {/* Table header */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '80px 1fr 1fr 80px 80px 90px 80px',
          gap: '1rem', padding: '0.8rem 1.2rem',
          borderBottom: '1px solid var(--border)',
        }}>
          {['Method', 'Request', 'Model', 'Complexity', 'Status', 'Latency', 'Credits'].map(h => (
            <span key={h} style={{ fontFamily: 'var(--font-mono)', fontSize: '0.62rem', letterSpacing: '1.5px', textTransform: 'uppercase', color: 'var(--muted)' }}>
              {h}
            </span>
          ))}
        </div>

        {/* Rows */}
        {mockHistory.map((h, i) => (
          <div
            key={h.id}
            style={{
              display: 'grid',
              gridTemplateColumns: '80px 1fr 1fr 80px 80px 90px 80px',
              gap: '1rem', padding: '0.9rem 1.2rem',
              borderBottom: i < mockHistory.length - 1 ? '1px solid var(--border)' : 'none',
              alignItems: 'center', transition: 'background 0.15s',
              cursor: 'pointer',
            }}
            onMouseEnter={e => (e.currentTarget.style.background = 'var(--bg3)')}
            onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
          >
            <MethodBadge method={h.method} />
            <div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text)' }}>{h.requestName}</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.62rem', color: 'var(--muted)', marginTop: '2px' }} className="truncate">
                {new Date(h.createdAt).toLocaleTimeString()}
              </div>
            </div>
            <ModelBadge model={h.modelUsed} />
            <ComplexityBadge complexity={h.complexity} />
            <StatusBadge status={h.responseStatus} />
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--muted)' }}>{h.latencyMs}ms</span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: '#ff4d6d' }}>-{h.creditsDeducted}</span>
          </div>
        ))}
      </Card>
    </div>
  )
}