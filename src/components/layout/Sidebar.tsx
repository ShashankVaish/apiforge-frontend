import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard, FolderOpen, History,
  CreditCard, Settings, LogOut, Menu, X, Zap,
} from 'lucide-react'
import { useStore } from '../../store'
import { CreditDisplay } from '../ui/Badges'

const navItems = [
  { to: '/dashboard',   label: 'Dashboard',    icon: LayoutDashboard },
  { to: '/collections', label: 'Collections',  icon: FolderOpen },
  { to: '/history',     label: 'History',      icon: History },
  { to: '/credits',     label: 'Credits',      icon: CreditCard },
  { to: '/settings',    label: 'Settings',     icon: Settings },
]

export function Sidebar() {
  const { user, logout } = useStore()
  const navigate = useNavigate()
  const [collapsed, setCollapsed] = useState(false)

  const handleLogout = () => { logout(); navigate('/login') }

  return (
    <aside style={{
      width: collapsed ? '64px' : '220px',
      minHeight: '100vh',
      background: 'var(--bg2)',
      borderRight: '1px solid var(--border)',
      display: 'flex',
      flexDirection: 'column',
      transition: 'width 0.3s ease',
      flexShrink: 0,
      position: 'relative',
      zIndex: 10,
    }}>

      {/* Logo */}
      <div style={{
        padding: '1.2rem 1rem',
        borderBottom: '1px solid var(--border)',
        display: 'flex', alignItems: 'center',
        justifyContent: collapsed ? 'center' : 'space-between',
        gap: '0.5rem',
      }}>
        {!collapsed && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Zap size={18} color="var(--cyan)" />
            <span style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.4rem', letterSpacing: '3px', color: 'var(--cyan)',
            }}>
              APIforge
            </span>
          </div>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          style={{
            background: 'transparent', border: 'none',
            color: 'var(--muted)', cursor: 'pointer',
            display: 'flex', padding: '4px',
            borderRadius: '4px',
          }}
        >
          {collapsed ? <Menu size={16} /> : <X size={16} />}
        </button>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: '0.8rem 0.5rem', display: 'flex', flexDirection: 'column', gap: '2px' }}>
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            style={({ isActive }) => ({
              display: 'flex', alignItems: 'center',
              gap: collapsed ? 0 : '10px',
              justifyContent: collapsed ? 'center' : 'flex-start',
              padding: '9px 10px',
              borderRadius: '8px',
              textDecoration: 'none',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.75rem',
              letterSpacing: '0.5px',
              color: isActive ? 'var(--cyan)' : 'var(--muted)',
              background: isActive ? 'var(--cyan-glow)' : 'transparent',
              border: isActive ? '1px solid var(--cyan-border)' : '1px solid transparent',
              transition: 'all 0.2s',
              overflow: 'hidden',
              whiteSpace: 'nowrap',
            })}
          >
            <Icon size={15} style={{ flexShrink: 0 }} />
            {!collapsed && label}
          </NavLink>
        ))}
      </nav>

      {/* User info */}
      {user && (
        <div style={{
          padding: '0.8rem',
          borderTop: '1px solid var(--border)',
          display: 'flex', flexDirection: 'column', gap: '8px',
        }}>
          {!collapsed && (
            <>
              <CreditDisplay credits={user.credits} tier={user.creditTier} />
              <div style={{ paddingLeft: '4px' }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text)' }}>
                  {user.name}
                </div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.62rem', color: 'var(--muted)', marginTop: '2px' }}>
                  {user.email}
                </div>
              </div>
            </>
          )}
          <button
            onClick={handleLogout}
            style={{
              display: 'flex', alignItems: 'center',
              gap: '6px', justifyContent: collapsed ? 'center' : 'flex-start',
              background: 'transparent', border: 'none',
              color: '#ff4d6d', cursor: 'pointer',
              fontFamily: 'var(--font-mono)', fontSize: '0.72rem',
              padding: '6px 8px', borderRadius: '6px',
              width: '100%',
            }}
          >
            <LogOut size={14} />
            {!collapsed && 'Logout'}
          </button>
        </div>
      )}
    </aside>
  )
}