import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { Plus, Send, ChevronRight, Zap, Clock, Cpu } from 'lucide-react'
import { Method, ApiRequest, ExecuteResponse, TabKey } from '../../types'
import { mockCollections, mockRequests, executeRequest } from '../../lib/api'
import { useStore } from '../../store'
import { MethodBadge, StatusBadge, ModelBadge, ComplexityBadge } from '../ui/Badges'
import { Button, Textarea } from '../ui/Elements'

const METHODS: Method[] = ['GET', 'POST', 'PUT', 'PATCH', 'DELETE']
const methodColor: Record<Method, string> = {
  GET: 'var(--cyan)', POST: 'var(--green)', PUT: 'var(--orange)',
  PATCH: '#c084fc', DELETE: 'var(--red)',
}

export default function CollectionDetailPage() {
  const { id } = useParams<{ id: string }>()
  const { user } = useStore()
  const collection = mockCollections.find(c => c.id === id)

  const [requests, setRequests] = useState<ApiRequest[]>([])
  const [activeReq, setActiveReq] = useState<ApiRequest | null>(null)
  const [method, setMethod] = useState<Method>('GET')
  const [url, setUrl] = useState('')
  const [body, setBody] = useState('')
  const [tab, setTab] = useState<TabKey>('body')
  const [loading, setLoading] = useState(false)
  const [response, setResponse] = useState<ExecuteResponse | null>(null)

  useEffect(() => {
    const reqs = mockRequests.filter(r => r.collectionId === id)
    setRequests(reqs)
    if (reqs.length > 0) selectRequest(reqs[0])
  }, [id])

  const selectRequest = (req: ApiRequest) => {
    setActiveReq(req)
    setMethod(req.method)
    setUrl(req.url)
    setBody(req.body)
    setResponse(null)
  }

  const addNewRequest = () => {
    const nr: ApiRequest = {
      id: Date.now().toString(),
      collectionId: id!,
      name: 'New Request',
      method: 'GET', url: '', headers: {}, body: '',
    }
    setRequests([...requests, nr])
    selectRequest(nr)
  }

  const handleSend = async () => {
    if (!activeReq || !url) return
    setLoading(true); setResponse(null)
    try {
      const updated = { ...activeReq, method, url, body }
      const res = await executeRequest(updated, user?.creditTier ?? 'free')
      setResponse(res as ExecuteResponse)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ display: 'flex', height: '100vh', overflow: 'hidden' }}>

      {/* ── LEFT PANEL: Request list ── */}
      <aside style={{
        width: '240px', flexShrink: 0,
        background: 'var(--bg2)', borderRight: '1px solid var(--border)',
        display: 'flex', flexDirection: 'column', overflow: 'hidden',
      }}>
        {/* collection header */}
        <div style={{ padding: '1rem', borderBottom: '1px solid var(--border)' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', letterSpacing: '2px', color: 'var(--cyan)', marginBottom: '0.2rem' }}>
            {collection?.name ?? 'Collection'}
          </h2>
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.62rem', color: 'var(--muted)' }}>
            {requests.length} requests
          </p>
        </div>

        {/* request list */}
        <div style={{ flex: 1, overflow: 'auto', padding: '0.5rem' }}>
          {requests.map(req => (
            <div
              key={req.id}
              onClick={() => selectRequest(req)}
              style={{
                display: 'flex', alignItems: 'center', gap: '8px',
                padding: '8px 10px', borderRadius: '7px', cursor: 'pointer',
                background: activeReq?.id === req.id ? 'var(--cyan-glow)' : 'transparent',
                border: activeReq?.id === req.id ? '1px solid var(--cyan-border)' : '1px solid transparent',
                transition: 'all 0.15s', marginBottom: '2px',
              }}
            >
              <MethodBadge method={req.method} />
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text)', flex: 1 }} className="truncate">
                {req.name}
              </span>
              {activeReq?.id === req.id && <ChevronRight size={12} color="var(--cyan)" />}
            </div>
          ))}
        </div>

        <div style={{ padding: '0.8rem' }}>
          <Button variant="ghost" size="sm" onClick={addNewRequest} style={{ width: '100%', justifyContent: 'center' }}>
            <Plus size={12} /> Add Request
          </Button>
        </div>
      </aside>

      {/* ── CENTER + RIGHT: Builder + Response ── */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>

        {/* URL bar */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: '0.8rem',
          padding: '0.9rem 1.2rem', borderBottom: '1px solid var(--border)',
          background: 'var(--bg2)',
        }}>
          {/* method select */}
          <select
            value={method}
            onChange={e => setMethod(e.target.value as Method)}
            style={{
              background: 'var(--bg3)', border: '1px solid var(--border)',
              borderRadius: 'var(--radius)', color: methodColor[method],
              fontFamily: 'var(--font-mono)', fontSize: '0.75rem',
              fontWeight: 500, padding: '8px 10px',
              outline: 'none', cursor: 'pointer', flexShrink: 0,
            }}
          >
            {METHODS.map(m => <option key={m} value={m}>{m}</option>)}
          </select>

          {/* URL input */}
          <input
            value={url}
            onChange={e => setUrl(e.target.value)}
            placeholder="https://api.example.com/endpoint"
            style={{
              flex: 1, background: 'var(--bg3)',
              border: '1px solid var(--border)', borderRadius: 'var(--radius)',
              color: 'var(--text)', fontFamily: 'var(--font-mono)',
              fontSize: '0.85rem', padding: '8px 14px', outline: 'none',
            }}
            onFocus={e => e.target.style.borderColor = 'var(--cyan)'}
            onBlur={e => e.target.style.borderColor = 'rgba(0,229,255,0.1)'}
          />

          {/* Send button */}
          <Button
            variant="primary"
            loading={loading}
            onClick={handleSend}
            style={{ flexShrink: 0 }}
          >
            <Send size={13} /> Send
          </Button>
        </div>

        {/* Tabs + body */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          {/* Tab bar */}
          <div style={{ display: 'flex', gap: '0', borderBottom: '1px solid var(--border)', padding: '0 1.2rem', background: 'var(--bg2)' }}>
            {(['params', 'headers', 'body', 'auth'] as TabKey[]).map(t => (
              <button
                key={t}
                onClick={() => setTab(t)}
                style={{
                  background: 'none', border: 'none', cursor: 'pointer',
                  fontFamily: 'var(--font-mono)', fontSize: '0.72rem',
                  letterSpacing: '1px', textTransform: 'uppercase',
                  padding: '10px 14px',
                  color: tab === t ? 'var(--cyan)' : 'var(--muted)',
                  borderBottom: tab === t ? '2px solid var(--cyan)' : '2px solid transparent',
                  transition: 'all 0.15s',
                }}
              >
                {t}
              </button>
            ))}
          </div>

          {/* Tab content */}
          <div style={{ flex: 1, padding: '1rem 1.2rem', overflow: 'auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {tab === 'body' ? (
              <Textarea
                value={body}
                onChange={e => setBody(e.target.value)}
                placeholder={'{\n  "key": "value"\n}'}
                style={{ minHeight: '180px', fontFamily: 'var(--font-mono)', fontSize: '0.8rem' }}
              />
            ) : (
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--muted)', textAlign: 'center', marginTop: '2rem' }}>
                {tab.charAt(0).toUpperCase() + tab.slice(1)} editor coming soon
              </div>
            )}
          </div>
        </div>

        {/* ── RESPONSE PANEL ── */}
        {(response || loading) && (
          <div style={{
            borderTop: '2px solid var(--border)',
            background: 'var(--bg2)',
            height: '280px', flexShrink: 0,
            display: 'flex', flexDirection: 'column', overflow: 'hidden',
          }}>
            {loading ? (
              <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <Zap size={20} color="var(--cyan)" className="animate-pulse" />
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.82rem', color: 'var(--cyan)' }}>
                    Analysing complexity → routing to best model...
                  </span>
                </div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: 'var(--muted)' }}>
                  Credits × Complexity → APIforge Porting Gateway
                </div>
              </div>
            ) : response && (
              <>
                {/* response meta bar */}
                <div style={{
                  display: 'flex', alignItems: 'center', gap: '1rem',
                  padding: '0.7rem 1.2rem', borderBottom: '1px solid var(--border)',
                  flexWrap: 'wrap',
                }}>
                  <StatusBadge status={response.meta.status} />
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: 'var(--muted)' }}>
                    <Clock size={11} /> {response.meta.latencyMs}ms
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Cpu size={11} color="var(--muted)" />
                    <ModelBadge model={response.meta.model} />
                  </div>
                  <ComplexityBadge complexity={response.meta.complexity} />
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--muted)' }}>
                    -{response.meta.creditCost} credits
                  </span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--muted)', marginLeft: 'auto' }}>
                    via {response.meta.provider}
                  </span>
                </div>

                {/* response body */}
                <div style={{ flex: 1, overflow: 'auto', padding: '1rem 1.2rem' }}>
                  <pre style={{
                    fontFamily: 'var(--font-mono)', fontSize: '0.78rem',
                    color: 'var(--text)', lineHeight: 1.7,
                    whiteSpace: 'pre-wrap', wordBreak: 'break-word',
                  }}>
                    {response.data}
                  </pre>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  )
}