import type { Metadata } from 'next'
import { A, Shell } from '@/components/z/kit'
import { LINK_GROUPS, LINKS_VERIFIED_ON } from '@/lib/links'
import '@/components/z/more.css'

export const metadata: Metadata = {
  alternates: { canonical: '/links' },
  title: 'Everything in one place - The ZAO',
  description:
    'Every public surface in the ZAO ecosystem: the network, what we build, where to collect and support, and where to follow along.',
  openGraph: {
    title: 'Everything in one place - The ZAO',
    description: 'Every public surface in the ZAO ecosystem, in one page.',
    url: 'https://thezao.com/links',
    siteName: 'The ZAO',
    type: 'website',
    images: ['https://thezao.com/og-image.png'],
  },
}

const tidy = (s: string) => s.replace(' - ', ': ')
const bare = (href: string) => href.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')

export default function Links() {
  const total = LINK_GROUPS.reduce((n, g) => n + g.links.length, 0)

  return (
    <Shell
      name="links"
      head={
        <div className="w top">
          <h1>{total} places to find us.</h1>
          <p className="lead">
            The ZAO is a lot of things at once: a network, a festival, a battle platform, a build-a-thon, a label. All of it,
            in one page.
          </p>
        </div>
      }
    >
      {LINK_GROUPS.map((group, i) => (
        <section key={group.heading} className={`lk g${i % 4}`}>
          <div className="w">
            <div>
              <h2>{group.heading}</h2>
              {group.note && <p>{group.note}</p>}
            </div>
            <ul>
              {group.links.map((l) => (
                <li key={l.href}>
                  <A href={l.href}>
                    <b>{l.name}</b>
                    <span>{tidy(l.blurb)}</span>
                    <em>{bare(l.href)}{l.offsite && ', offsite'}</em>
                  </A>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}
      <p className="w checked">Every link on this page was fetched and confirmed working on {LINKS_VERIFIED_ON}.</p>
    </Shell>
  )
}
