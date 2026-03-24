import { Outlet, Navigate } from 'react-router-dom'
import { Sidebar } from './Sidebar'
import { useStore } from '../../store'

export function AppLayout() {
  const { token } = useStore()
  if (!token) return <Navigate to="/login" replace />

  return (
    <div style={{ display: 'flex', minHeight: '100vh', position: 'relative' }}>
      <div className="grid-bg" />
      <Sidebar />
      <main style={{
        flex: 1, overflow: 'auto', position: 'relative', zIndex: 1,
        display: 'flex', flexDirection: 'column',
      }}>
        <Outlet />
      </main>
    </div>
  )
}