import { Method, Complexity, CreditTier } from '../../types'

// ── Method Badge ──
const methodColors: Record<Method, { bg: string; text: string }> = {
  GET:    { bg: 'rgba(0,229,255,0.12)',  text: '#00e5ff' },
  POST:   { bg: 'rgba(0,255,136,0.12)', text: '#00ff88' },
  PUT:    { bg: 'rgba(255,179,64,0.12)', text: '#ffb340' },
  PATCH:  { bg: 'rgba(168,85,247,0.12)', text: '#c084fc' },
  DELETE: { bg: 'rgba(255,77,109,0.12)', text: '#ff4d6d' },
}

export function MethodBadge({ method }: { method: Method }) {
  const c = methodColors[method]
  return (
    <span style={{
      background: c.bg, color: c.text,
      fontFamily: 'var(--font-mono)',
      fontSize: '0.65rem', fontWeight: 500,
      letterSpacing: '1px', padding: '3px 8px',
      borderRadius: '4px', flexShrink: 0,
    }}>
      {method}
    </span>
  )
}

// ── Complexity Badge ──
const complexityColors: Record<Complexity, { bg: string; text: string; label: string }> = {
  low:  { bg: 'rgba(0,255,136,0.12)',  text: '#00ff88', label: 'LOW' },
  mid:  { bg: 'rgba(255,179,64,0.12)', text: '#ffb340', label: 'MID' },
  high: { bg: 'rgba(255,77,109,0.12)', text: '#ff4d6d', label: 'HIGH' },
}

export function ComplexityBadge({ complexity }: { complexity: Complexity }) {
  const c = complexityColors[complexity]
  return (
    <span style={{
      background: c.bg, color: c.text,
      fontFamily: 'var(--font-mono)',
      fontSize: '0.6rem', fontWeight: 500,
      letterSpacing: '1.5px', padding: '3px 8px',
      borderRadius: '4px',
    }}>
      {c.label}
    </span>
  )
}

// ── Model Badge ──
export function ModelBadge({ model }: { model: string }) {
  const color = model.includes('claude') ? '#c084fc'
    : model.includes('gemini') ? '#00e5ff'
    : '#00ff88'
  return (
    <span style={{
      background: `${color}15`, color,
      fontFamily: 'var(--font-mono)',
      fontSize: '0.62rem', padding: '3px 8px',
      borderRadius: '4px', letterSpacing: '0.5px',
    }}>
      {model}
    </span>
  )
}

// ── Status Badge ──
export function StatusBadge({ status }: { status: number }) {
  const isOk = status >= 200 && status < 300
  const isWarn = status >= 300 && status < 400
  const color = isOk ? '#00ff88' : isWarn ? '#ffb340' : '#ff4d6d'
  return (
    <span style={{
      background: `${color}15`, color,
      fontFamily: 'var(--font-mono)',
      fontSize: '0.72rem', fontWeight: 500,
      padding: '4px 10px', borderRadius: '4px',
    }}>
      {status}
    </span>
  )
}

// ── Tier Badge ──
const tierColors: Record<CreditTier, { color: string; label: string }> = {
  free:  { color: '#4a6080', label: 'FREE'  },
  dev:   { color: '#00e5ff', label: 'DEV'   },
  pro:   { color: '#c084fc', label: 'PRO'   },
  scale: { color: '#ffd166', label: 'SCALE' },
}

export function TierBadge({ tier }: { tier: CreditTier }) {
  const t = tierColors[tier]
  return (
    <span style={{
      background: `${t.color}15`,
      border: `1px solid ${t.color}40`,
      color: t.color,
      fontFamily: 'var(--font-mono)',
      fontSize: '0.6rem', fontWeight: 500,
      letterSpacing: '2px', padding: '3px 8px',
      borderRadius: '4px',
    }}>
      {t.label}
    </span>
  )
}

// ── Credit Display ──
export function CreditDisplay({ credits, tier }: { credits: number; tier: CreditTier }) {
  const t = tierColors[tier]
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: '8px',
      background: 'var(--bg3)', border: '1px solid var(--border)',
      borderRadius: '8px', padding: '6px 12px',
    }}>
      <div style={{
        width: '6px', height: '6px', borderRadius: '50%',
        background: t.color, boxShadow: `0 0 8px ${t.color}`,
      }} className="animate-pulse" />
      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: t.color }}>
        {credits.toLocaleString()}
      </span>
      <TierBadge tier={tier} />
    </div>
  )
}