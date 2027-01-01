import type { Metadata } from 'next'
import { A, Btn, End, Shell } from '@/components/z/kit'
import { Paths } from '@/components/z/Interactive'
import { NEXUS, ONBOARDING } from '@/lib/nexus'
import { MEMBERS } from '@/lib/members'
import '@/components/z/more.css'

export const metadata: Metadata = {
  alternates: { canonical: '/nexus' },
  title: 'Nexus - The ZAO',
  description:
    'Every ZAO project in one place. Music, events, build tools, governance, and community - browse it all, or follow a path to what you came for.',
  openGraph: {
    title: 'Nexus - The ZAO',
    description: 'Every ZAO project in one place. Browse it all, or find your path in.',
    url: 'https://thezao.com/nexus',
    siteName: 'The ZAO',
    type: 'website',
    images: ['https://thezao.com/og-image.png'],
  },
}

const tidy = (s: string) => s.replace(' - ', ': ')

export default function Nexus() {
  return (
    <Shell
      name="nexus"
      head={
        <div className="w top">
          <h1>What did you come for?</h1>
          <Paths paths={ONBOARDING} />
        </div>
      }
    >
      <section className="light sec all">
        <div className="w">
          <div className="t">
            <h2>Everything The ZAO builds, in one place.</h2>
            <p>
              Looking for the original links hub? <A className="u" href="https://nexus.thezao.com">Open ZAO NEXUS</A>.
            </p>
          </div>
          {NEXUS.map((s) => (
            <div className="grp" key={s.id} id={s.id}>
              <h3>{s.group}</h3>
              <ul className="rows">
                {s.projects.map((p) => <li key={p.name}><A href={p.href}><b>{p.name}</b><span>{tidy(p.blurb)}</span></A></li>)}
              </ul>
            </div>
          ))}
        </div>
      </section>
      <section className="ppl sec">
        <div className="w">
          <h2>The people.</h2>
          <p>The people leading it, and living profiles of Fractal Respect earners, refreshed with their work.</p>
          <ul>
            <li><A href="/zaal"><b>Zaal Panthaki</b><span>Open-source builder. Founder of The ZAO.</span></A></li>
            {/* AttaBotty, first in MEMBERS, comes straight after Zaal (Zaal, 2027-01-01). */}
            {MEMBERS.slice(0, 1).map((m) => <li key={m.handle}><A href={`/${m.handle}`}><b>{m.name}</b><span>{m.role}</span></A></li>)}
            <li><A href="/community/iman-afrikah"><b>IMan Afrikah</b><span>Musician. Leads all of ZAO CreatorZ.</span></A></li>
            {MEMBERS.slice(1).map((m) => <li key={m.handle}><A href={`/${m.handle}`}><b>{m.name}</b><span>{m.role}</span></A></li>)}
          </ul>
        </div>
      </section>
      <End title="Still not sure? Just come."><Btn href="/fractal">Join the next room</Btn><Btn href="/links" line>Every link</Btn></End>
    </Shell>
  )
}
