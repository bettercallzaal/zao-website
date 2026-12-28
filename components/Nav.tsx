'use client'

import { useEffect, useState } from 'react'
import Pic from '@/components/z/Pic'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { NAV_LINKS } from '@/lib/constants'
import '@/components/z/nav.css'

// Six links sit in the bar; More (Menu on a phone) opens every page in NAV_LINKS.
const BAR = [
  { label: 'Artists', href: '/community' },
  { label: 'Projects', href: '/projects' },
  { label: 'Calendar', href: '/calendar' },
  { label: 'Papers', href: '/papers' },
  { label: 'Press', href: '/press' },
  { label: 'About', href: '/about' },
]

export function Nav() {
  const pathname = usePathname()
  // Remember which page the menu was opened on, so it closes by itself when the page changes.
  const [openOn, setOpenOn] = useState<string | null>(null)
  const open = openOn === pathname

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenOn(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const toggle = {
    type: 'button' as const,
    onClick: () => setOpenOn(open ? null : pathname),
    'aria-expanded': open,
    'aria-controls': 'all-pages',
  }

  return (
    <nav className="zn" aria-label="Main">
      <Link href="/" className="logo" aria-label="The ZAO home">
        <Pic src="/art/logo.webp" alt="" width={384} height={318} sizes="116px" priority />
      </Link>
      {BAR.map((l) => (
        <Link key={l.href} href={l.href} className="l" aria-current={pathname === l.href ? 'page' : undefined}>
          {l.label}
        </Link>
      ))}
      <button {...toggle} className="l">{open ? 'Close' : 'More'}</button>
      <button {...toggle} className="m">{open ? 'Close' : 'Menu'}</button>
      <span className="sp" />
      {pathname === '/fractal' ? (
        <a href="https://discord.thezao.com" target="_blank" rel="noopener noreferrer" className="go">Join on Discord</a>
      ) : (
        <Link href="/fractal" className="go">Join the next room</Link>
      )}
      <div id="all-pages" className="all" hidden={!open}>
        {NAV_LINKS.map((l) => (
          <Link key={l.href} href={l.href} aria-current={pathname === l.href ? 'page' : undefined} onClick={() => setOpenOn(null)}>
            {l.label}
          </Link>
        ))}
      </div>
    </nav>
  )
}
