import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { FolderOpen, Plus, ChevronRight, Trash2 } from 'lucide-react'
import { mockCollections } from '../../lib/api'
import { Collection } from '../../types'
import { Button, Card } from '../ui/Elements'

export default function CollectionsPage() {
  const navigate = useNavigate()
  const [collections, setCollections] = useState<Collection[]>(mockCollections)
  const [showCreate, setShowCreate] = useState(false)
  const [newName, setNewName] = useState('')
  const [newDesc, setNewDesc] = useState('')

  const handleCreate = () => {
    if (!newName.trim()) return
    const nc: Collection = {
      id: Date.now().toString(),
      name: newName, description: newDesc,
      requestCount: 0, createdAt: new Date().toISOString().split('T')[0],
    }
    setCollections([nc, ...collections])
    setNewName(''); setNewDesc(''); setShowCreate(false)
  }

  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation()
    setCollections(collections.filter(c => c.id !== id))
  }

  return (
    <div style={{ padding: '2rem', maxWidth: '1000px' }} className="animate-fade-up">

      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '2rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '0.3rem' }}>
            <FolderOpen size={20} color="var(--cyan)" />
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', letterSpacing: '2px', color: '#fff' }}>
              Collections
            </h1>
          </div>
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--muted)' }}>
            {collections.length} collections · Group your API requests
          </p>
        </div>
        <Button variant="primary" onClick={() => setShowCreate(!showCreate)}>
          <Plus size={14} /> New Collection
        </Button>
      </div>

      {/* Create form */}
      {showCreate && (
        <Card style={{ padding: '1.5rem', marginBottom: '1.5rem' }} className="animate-fade-up">
          <h3 style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '1rem' }}>
            New Collection
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
            <input
              value={newName}
              onChange={e => setNewName(e.target.value)}
              placeholder="Collection name"
              style={{
                background: 'var(--bg3)', border: '1px solid var(--border)',
                borderRadius: 'var(--radius)', color: 'var(--text)',
                fontFamily: 'var(--font-mono)', fontSize: '0.85rem',
                padding: '9px 12px', outline: 'none', width: '100%',
              }}
              onFocus={e => e.target.style.borderColor = 'var(--cyan)'}
              onBlur={e => e.target.style.borderColor = 'rgba(0,229,255,0.1)'}
            />
            <input
              value={newDesc}
              onChange={e => setNewDesc(e.target.value)}
              placeholder="Description (optional)"
              style={{
                background: 'var(--bg3)', border: '1px solid var(--border)',
                borderRadius: 'var(--radius)', color: 'var(--text)',
                fontFamily: 'var(--font-mono)', fontSize: '0.85rem',
                padding: '9px 12px', outline: 'none', width: '100%',
              }}
              onFocus={e => e.target.style.borderColor = 'var(--cyan)'}
              onBlur={e => e.target.style.borderColor = 'rgba(0,229,255,0.1)'}
            />
            <div style={{ display: 'flex', gap: '0.8rem' }}>
              <Button variant="primary" onClick={handleCreate}>Create</Button>
              <Button variant="ghost" onClick={() => setShowCreate(false)}>Cancel</Button>
            </div>
          </div>
        </Card>
      )}

      {/* Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1rem' }}>
        {collections.map(c => (
          <Card
            key={c.id}
            style={{ padding: '1.4rem', cursor: 'pointer', transition: 'all 0.2s', position: 'relative', overflow: 'hidden' }}
            className="animate-fade-in"
          >
            {/* top glow line */}
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '2px', background: 'linear-gradient(90deg, transparent, var(--cyan), transparent)', opacity: 0 }}
              onMouseEnter={e => (e.currentTarget.style.opacity = '1')}
              onMouseLeave={e => (e.currentTarget.style.opacity = '0')}
            />
            <div
              onClick={() => navigate(`/collections/${c.id}`)}
              onMouseEnter={e => {
                const el = e.currentTarget.parentElement!
                el.style.borderColor = 'var(--cyan-border)'
                el.style.transform = 'translateY(-2px)'
                el.style.boxShadow = '0 8px 24px rgba(0,229,255,0.08)'
              }}
              onMouseLeave={e => {
                const el = e.currentTarget.parentElement!
                el.style.borderColor = 'var(--border)'
                el.style.transform = 'none'
                el.style.boxShadow = 'none'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.8rem' }}>
                <FolderOpen size={22} color="var(--cyan)" />
                <div style={{ display: 'flex', gap: '4px' }}>
                  <button
                    onClick={e => handleDelete(c.id, e)}
                    style={{ background: 'none', border: 'none', color: 'var(--muted)', cursor: 'pointer', padding: '2px', borderRadius: '4px' }}
                    onMouseEnter={e => (e.currentTarget.style.color = '#ff4d6d')}
                    onMouseLeave={e => (e.currentTarget.style.color = 'var(--muted)')}
                  >
                    <Trash2 size={13} />
                  </button>
                  <ChevronRight size={14} color="var(--muted)" />
                </div>
              </div>
              <h3 style={{ fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: '1rem', color: '#fff', marginBottom: '0.3rem' }}>
                {c.name}
              </h3>
              {c.description && (
                <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: 'var(--muted)', marginBottom: '1rem', lineHeight: 1.5 }}>
                  {c.description}
                </p>
              )}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1rem' }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--muted)' }}>
                  {c.requestCount} requests
                </span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.62rem', color: 'var(--muted)' }}>
                  {c.createdAt}
                </span>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}