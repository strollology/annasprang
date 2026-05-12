'use client'

import Link from 'next/link'

interface Props {
  href?: string
}

export default function BackLink({ href = '/' }: Props) {
  const accentClass =
    href === '/work' ? 'nav-back--work' : href === '/play' ? 'nav-back--play' : 'nav-back--home'

  return (
    <Link
      href={href}
      className={`nav-back ${accentClass}`}
      style={{
        fontFamily: 'var(--font-ibm-mono)',
        fontWeight: 300,
        fontSize: '0.75rem',
        color: 'var(--color-muted)',
        textDecoration: 'none',
        letterSpacing: '0.02em',
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.4rem',
        transition: 'color 0.22s ease',
      }}
    >
      <span aria-hidden="true" style={{ fontSize: '0.85em' }}>←</span>
      {href === '/' ? 'Anna Sprang' : href === '/work' ? 'Work' : 'Play'}
    </Link>
  )
}
