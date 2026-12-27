import Pic from '@/components/z/Pic'
import Link from 'next/link'
import { NAV_LINKS } from '@/lib/constants'
import '@/components/z/nav.css'

const COLS = [
  ['/community', '/projects', '/calendar', '/fractal', '/zao-leaderboard'],
  ['/papers', '/press', '/blog', '/nexus', '/ai'],
  ['/about', '/links', '/zao-token'],
]
const label = (href: string) => NAV_LINKS.find((l) => l.href === href)?.label
const ext = { target: '_blank', rel: 'noopener noreferrer' } as const

export function Footer() {
  return (
    <footer className="zf">
      <div className="g">
        <div>
          <Pic src="/art/logo.webp" alt="The ZAO" width={384} height={318} sizes="84px" />
          <p>The ZAO, a decentralized impact network bringing profit margin, data and IP rights back to artists.</p>
          {/* Cross-link, not a redirect: thezao.com and thezao.xyz are deliberately separate products. */}
          <p>
            Looking for the coworking space? <a href="https://thezao.xyz">The ZAO Co-Works</a> is at thezao.xyz.
          </p>
        </div>
        {COLS.map((c, i) => (
          <ul key={c[0]}>
            {c.map((href) => (
              <li key={href}><Link href={href}>{label(href)}</Link></li>
            ))}
            {i === 2 && (
              <>
                <li><a href="https://x.com/TheZAODAO" {...ext}>X @TheZAODAO</a></li>
                <li><a href="https://www.instagram.com/zaofestivals" {...ext}>Instagram @zaofestivals</a></li>
                <li><a href="https://context.thezao.com">context.thezao.com, for AI</a></li>
              </>
            )}
          </ul>
        ))}
      </div>
    </footer>
  )
}
