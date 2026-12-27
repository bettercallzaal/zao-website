import type { Metadata } from 'next'
import type { CSSProperties } from 'react'
import Pic, { Whole } from '@/components/z/Pic'
import { ProjectLogo } from '@/components/z/ProjectLogo'
import { A, Btn, End, Shell } from '@/components/z/kit'
import { LINK_GROUPS } from '@/lib/links'
import '@/components/z/more.css'

// Projects: what The ZAO builds, from the one list the site already keeps (lib/links.ts).
// The Player lives at /projects/listen, switched off until music rights are cleared
// (LISTEN_CLEARED in components/listen/tracks.ts), so it is deliberately not listed here yet.

export const metadata: Metadata = {
  title: 'Projects - The ZAO',
  description:
    'What The ZAO builds: WaveWarZ, COC Concertz, ZAOstock, ZAO OS, ZABAL Gamez, FISHBOWLZ (ended May 4, 2026) and more. Projects that started in the community and graduated to their own home.',
  alternates: { canonical: '/projects' },
  openGraph: {
    title: 'Projects - The ZAO',
    description: 'What The ZAO builds, each project at its own home.',
    url: 'https://thezao.com/projects',
    images: ['https://thezao.com/og-image.png'],
  },
}

// The projects with their own artwork get a poster; the rest are rows. Every project in the
// list shows, whichever way.
const POSTERS: Record<string, { art: string; ground: string; ink?: string; pad?: boolean }> = {
  WaveWarZ: { art: '/art/ww.webp', ground: '#0b1440', pad: true },
  'COC Concertz': { art: '/art/coc.webp', ground: '#000' },
  ZAOstock: { art: '/home/f-stock.webp', ground: '#8f2a0b', pad: true },
  Sparkz: { art: '/home/f-sparkz.webp', ground: '#17121f', pad: true },
  'ZABAL Gamez': { art: '/logos/zabal-gamez.webp', ground: '#123f38', pad: true },
}
const tidy = (s: string) => s.replace(' - ', ': ')

export default function ProjectsPage() {
  const projects = LINK_GROUPS.find((g) => g.heading === 'What we build')?.links ?? []
  const posters = projects.filter((p) => POSTERS[p.name])
  const rest = projects.filter((p) => !POSTERS[p.name])

  return (
    <Shell
      name="projects"
      head={
        <div className="w top">
          <h1>Started in the community. Now standing on their own.</h1>
          <p className="lead">What The ZAO builds. When a project is ready for new users it graduates to its own home.</p>
        </div>
      }
    >
      <section className="posters">
        <ul className="w">
          {posters.map((p) => {
            const s = POSTERS[p.name]
            return (
              <li key={p.name} style={{ '--g': s.ground } as CSSProperties}>
                <A href={p.href}>
                  {s.pad ? <span className="im pad"><Pic src={s.art} alt="" width={900} height={774} sizes="(min-width: 901px) 560px, 92vw" /></span> : <Whole className="im" src={s.art} alt="" sizes="(min-width: 901px) 560px, 92vw" />}
                  <h2>{p.name}</h2>
                  <p>{tidy(p.blurb)}</p>
                </A>
              </li>
            )
          })}
        </ul>
      </section>

      <section className="light sec">
        <div className="w">
          <h2>And the rest of the workshop.</h2>
          <ul className="rows">
            {rest.map((p) => <li key={p.name}><A href={p.href}><ProjectLogo name={p.name} /><b>{p.name}</b><span>{tidy(p.blurb)}</span></A></li>)}
          </ul>
        </div>
      </section>

      {/* Neither of these is a ZAO project. They are where the music also plays, in their own words. */}
      <section className="near">
        <div className="w">
          <h2>Playing next door.</h2>
          <A href="https://www.songchainn.com/wavewarz-africa">
            <Whole src="/art/wwa-bg.webp" alt="" width={900} height={774} sizes="(min-width: 901px) 380px, 92vw" />
            <b>WaveWarZ Africa</b>
            <span>The hottest artists across Africa in real-time live battle rooms.</span>
          </A>
          <A href="https://www.songchainn.com">
            <Whole src="/art/sc.webp" alt="" width={900} height={774} sizes="(min-width: 901px) 380px, 92vw" />
            <b>SONGCHAINN</b>
            <span>Free music streaming where artists are paid direct.</span>
          </A>
        </div>
      </section>

      <End title="Bring yours." text="Members prototype side by side, in the open.">
        <Btn href="/nexus">Find your way in</Btn>
        <Btn href="https://github.com/bettercallzaal" line>Browse the code</Btn>
      </End>
    </Shell>
  )
}
