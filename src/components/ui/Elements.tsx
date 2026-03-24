import React from 'react'
import { Loader2 } from 'lucide-react'

// ── Button ──
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'ghost' | 'danger'
  size?: 'sm' | 'md' | 'lg'
  loading?: boolean
  children: React.ReactNode
}

export function Button({
  variant = 'ghost', size = 'md', loading, children, style, ...props
}: ButtonProps) {
  const styles: Record<string, React.CSSProperties> = {
    primary: {
      background: 'var(--cyan)', color: 'var(--bg)',
      border: '1px solid var(--cyan)',
    },
    ghost: {
      background: 'transparent', color: 'var(--text)',
      border: '1px solid var(--border)',
    },
    danger: {
      background: 'rgba(255,77,109,0.1)', color: '#ff4d6d',
      border: '1px solid rgba(255,77,109,0.3)',
    },
  }
  const sizes: Record<string, React.CSSProperties> = {
    sm: { padding: '5px 12px', fontSize: '0.72rem' },
    md: { padding: '8px 18px', fontSize: '0.82rem' },
    lg: { padding: '11px 24px', fontSize: '0.9rem' },
  }

  return (
    <button
      {...props}
      style={{
        fontFamily: 'var(--font-mono)',
        letterSpacing: '1px',
        borderRadius: 'var(--radius)',
        cursor: props.disabled || loading ? 'not-allowed' : 'pointer',
        opacity: props.disabled || loading ? 0.5 : 1,
        display: 'inline-flex', alignItems: 'center', gap: '6px',
        transition: 'all 0.2s',
        whiteSpace: 'nowrap',
        ...styles[variant],
        ...sizes[size],
        ...style,
      }}
    >
      {loading && <Loader2 size={13} className="animate-spin" />}
      {children}
    </button>
  )
}

// ── Input ──
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
}

export function Input({ label, style, ...props }: InputProps) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
      {label && (
        <label style={{
          fontFamily: 'var(--font-mono)', fontSize: '0.68rem',
          letterSpacing: '1.5px', textTransform: 'uppercase',
          color: 'var(--muted)',
        }}>
          {label}
        </label>
      )}
      <input
        {...props}
        style={{
          background: 'var(--bg3)',
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius)',
          color: 'var(--text)',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.85rem',
          padding: '9px 12px',
          outline: 'none',
          width: '100%',
          transition: 'border-color 0.2s',
          ...style,
        }}
        onFocus={e => e.target.style.borderColor = 'var(--cyan)'}
        onBlur={e => e.target.style.borderColor = 'rgba(0,229,255,0.1)'}
      />
    </div>
  )
}

// ── Textarea ──
interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
}

export function Textarea({ label, style, ...props }: TextareaProps) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', height: '100%' }}>
      {label && (
        <label style={{
          fontFamily: 'var(--font-mono)', fontSize: '0.68rem',
          letterSpacing: '1.5px', textTransform: 'uppercase',
          color: 'var(--muted)',
        }}>
          {label}
        </label>
      )}
      <textarea
        {...props}
        style={{
          background: 'var(--bg3)',
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius)',
          color: 'var(--text)',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.82rem',
          padding: '10px 12px',
          outline: 'none',
          resize: 'none',
          flex: 1,
          lineHeight: 1.6,
          transition: 'border-color 0.2s',
          ...style,
        }}
        onFocus={e => e.target.style.borderColor = 'var(--cyan)'}
        onBlur={e => e.target.style.borderColor = 'rgba(0,229,255,0.1)'}
      />
    </div>
  )
}

// ── Card ──
export function Card({
  children, style, className
}: {
  children: React.ReactNode
  style?: React.CSSProperties
  className?: string
}) {
  return (
    <div
      className={className}
      style={{
        background: 'var(--bg2)',
        border: '1px solid var(--border)',
        borderRadius: '10px',
        ...style,
      }}
    >
      {children}
    </div>
  )
}