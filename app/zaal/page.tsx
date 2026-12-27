import type { Metadata } from 'next'
import { Btn, End, Shell, ext } from '@/components/z/kit'
import { PROFILE, TIERS, FEATURED_REPOS } from '@/lib/zaal'
import '@/components/z/profile.css'

export const metadata: Metadata = {
  alternates: { canonical: '/zaal' },
  title: 'Zaal Panthaki (BetterCallZaal) - The ZAO',
  description:
    'Zaal Panthaki - open-source builder, founder of The ZAO, co-founder of WaveWarZ. Book a Build Session and browse the open-source work. A ZAO profile.',
  openGraph: {
    title: 'Zaal Panthaki (BetterCallZaal) - The ZAO',
    description: 'Open-source builder. Founder of The ZAO. Book a Build Session.',
    url: 'https://thezao.com/zaal',
    siteName: 'The ZAO',
    type: 'profile',
    images: ['https://thezao.com/og-image.png'],
  },
}

const tidy = (s: string) => s.replace(/ - /g, ': ')

export default function ZaalProfile() {
  return (
    <Shell
      name="zaal"
      head={
        <div className="w top">
          <div>
            <h1>Got a problem? BetterCallZaal.</h1>
            <p className="lead"><b>{PROFILE.name}</b>, @{PROFILE.handle}. {PROFILE.tagline}</p>
            <div className="bs">
              <a className="b" href="#work">Book a Build Session</a>
              <a className="b o" href="#open-source">See the open-source work</a>
            </div>
            <p className="soc">
              {PROFILE.socials.map((s) => <a key={s.label} className="u" href={s.href} {...ext}>{s.label}</a>)}
            </p>
          </div>
          <figure>
            {PROFILE.avatar ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={PROFILE.avatar} alt={PROFILE.name} />
            ) : (
              <span>{PROFILE.initials}</span>
            )}
          </figure>
        </div>
      }
    >
      <section className="facts">
        <ul className="w">
          {PROFILE.stats.map((s) => <li key={s.label}><b>{s.value}</b><span>{s.label}</span></li>)}
        </ul>
      </section>

      <section className="light sec" id="work">
        <div className="w">
          <div className="two">
            <h2>Work with me: the Build Session.</h2>
            <p>
              A working session where I sit with you, find one real problem in your business or your virtual-world presence,
              and leave you with something working by the end. Not a report: a fix you can use tomorrow, shipped open
              source, while your data stays yours.
            </p>
          </div>
          <ul className="tiers">
            {TIERS.map((t) => (
              <li key={t.name} className={t.featured ? 'hot' : undefined}>
                <h3>{t.name}</h3>
                <span>{t.who}</span>
                <p>{tidy(t.get)}</p>
                <b>{t.price}{t.unit && <small> {t.unit}</small>}</b>
              </li>
            ))}
          </ul>
          <div className="after">
            <p>
              Inclusion at the floor, boost at the ceiling. Everyone gets in; capital accelerates, and pays for the free
              work. You always leave with something working.
            </p>
            <Btn href={PROFILE.bookUrl}>Book a Build Session</Btn>
          </div>
        </div>
      </section>

      <section className="sec repos" id="open-source">
        <div className="w">
          <div className="two">
            <h2>Open-source work.</h2>
            <p>
              Everything is built in the open and kept forkable. A few of the {PROFILE.stats[0].value} repos. The full set
              is on <a className="u" href="https://github.com/bettercallzaal" {...ext}>GitHub</a>.
            </p>
          </div>
          <ul className="rows">
            {FEATURED_REPOS.map((r) => (
              <li key={r.name}><a href={r.href} {...ext}><b>{r.name}</b><span>{tidy(r.blurb)}</span><span>{r.tag}</span></a></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="says">
        <p className="w">{PROFILE.bio}</p>
      </section>

      <End title="Bring the one thing eating your time." text="Or the one blocking your virtual-world presence. Walk away with it working.">
        <Btn href={PROFILE.bookUrl}>Book a Build Session</Btn>
        <Btn href="https://farcaster.xyz/bettercallzaal" line>DM on Farcaster</Btn>
      </End>
    </Shell>
  )
}
