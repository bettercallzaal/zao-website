'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { NAV_LINKS } from '@/lib/constants'

// Six links sit in the bar; "All pages" (Menu on a phone) opens every one in NAV_LINKS.
const BAR = ['/community', '/fractal', '/calendar', '/papers', '/press', '/about']

export function HomeNav() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const toggle = { type: 'button' as const, onClick: () => setOpen(!open), 'aria-expanded': open, 'aria-controls': 'all-pages' }

  return (
    <nav aria-label="Main">
      <Link href="/" className="logo" aria-label="The ZAO home">
        <Image src="/home/logo.webp" alt="" width={124} height={103} priority />
      </Link>
      {BAR.map((href) => (
        <Link key={href} href={href} className="l">
          {NAV_LINKS.find((l) => l.href === href)?.label}
        </Link>
      ))}
      <button {...toggle} className="l">{open ? 'Close' : 'All pages'}</button>
      <button {...toggle} className="m">{open ? 'Close' : 'Menu'}</button>
      <span className="sp" />
      <a href="https://luma.com/zao" target="_blank" rel="noopener noreferrer" className="go">
        Join the next room
      </a>
      <div id="all-pages" className="all" hidden={!open}>
        {NAV_LINKS.map((l) => (
          <Link key={l.href} href={l.href} onClick={() => setOpen(false)}>
            {l.label}
          </Link>
        ))}
      </div>
    </nav>
  )
}
