import type { ReactNode, CSSProperties } from 'react'
import Link from 'next/link'
import { Nav } from '@/components/Nav'
import { Footer } from '@/components/Footer'
import './site.css'
import './motion.css'
import './whole.css'
import './phone.css'

export const ext = { target: '_blank', rel: 'noopener noreferrer' } as const

/** A link that knows whether it leaves the site. */
export function A({ href, children, className, style }: { href: string; children: ReactNode; className?: string; style?: CSSProperties }) {
  if (/^https?:/.test(href)) return <a href={href} {...ext} className={className} style={style}>{children}</a>
  // A calendar file is a download, not a page, so the router must not try to open it.
  if (href.endsWith('.ics')) return <a href={href} download className={className} style={style}>{children}</a>
  return <Link href={href} className={className} style={style}>{children}</Link>
}

export function Btn({ href, children, line }: { href: string; children: ReactNode; line?: boolean }) {
  return <A href={href} className={line ? 'b o' : 'b'}>{children}</A>
}

/** Page frame. `head` is the coloured top; the menu sits inside it so it takes the same ground. */
export function Shell({ name, head, children }: { name: string; head: ReactNode; children?: ReactNode }) {
  return (
    <main className={`z p-${name}`}>
      <header className="hd">
        <Nav />
        {head}
      </header>
      {children}
      <Footer />
    </main>
  )
}

export function End({ title, text, children }: { title: string; text?: string; children: ReactNode }) {
  return (
    <section className="end">
      <div className="w">
        <div>
          <h2>{title}</h2>
          {text && <p>{text}</p>}
        </div>
        <div className="bs">{children}</div>
      </div>
    </section>
  )
}
