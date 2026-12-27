import type { Metadata } from 'next'
import Pic, { Whole } from '@/components/z/Pic'
import Link from 'next/link'
import { Btn, End, Shell } from '@/components/z/kit'
import { CUTS, cutSrc } from '@/lib/art'
import { WEBFLOW_DROPS } from '@/lib/webflowDrops'
import '@/components/z/music.css'

// /music-releases is a URL the Webflow site answers today, so this is parity as
// well as a new page. It replaces a redirect that sent this index to a single
// artist profile - correct as a soft landing, but the profile lists no releases.
export const metadata: Metadata = {
  alternates: { canonical: '/music-releases' },
  title: 'Releases - The ZAO',
  description:
    "Jango UU's release archive, carried over from the Webflow build of thezao.com - seventeen singles, EPs, albums and videos from 2020 to 2024.",
  openGraph: {
    title: 'Releases - The ZAO',
    description:
      "Jango UU's release archive, carried over from the Webflow build of thezao.com.",
    url: 'https://thezao.com/music-releases',
    siteName: 'The ZAO',
    type: 'website',
    images: [{ url: WEBFLOW_DROPS[0]?.cover ?? '/logo.png' }],
  },
}

const yearOf = (date: string) => date.slice(-4)
const YEARS = [...new Set(WEBFLOW_DROPS.map((d) => yearOf(d.date)))]

export default function MusicReleases() {
  const cut = CUTS['jango-uu']
  return (
    <Shell
      name="releases"
      head={
        <div className="w top">
          <div>
            <h1>Jango UU, 2020 to 2024.</h1>
            <p className="lead">
              {WEBFLOW_DROPS.length} releases, in the original words. The archive was carried over from the earlier build
              of this site.
            </p>
            <div className="bs"><Btn href="/community/jango-uu">Meet Jango UU</Btn></div>
          </div>
          <Pic src={cutSrc('jango-uu')} alt="Jango UU" width={cut.w} height={cut.h} sizes="420px" priority />
        </div>
      }
    >
      {YEARS.map((y) => (
        <section className="crate" key={y}>
          <div className="w">
            <h2>{y}</h2>
            <ul>
              {WEBFLOW_DROPS.filter((d) => yearOf(d.date) === y).map((d) => (
                <li key={d.slug}>
                  <Link href={`/drops/${d.slug}`}>
                    <span className="sleeve">
                      <i aria-hidden="true" />
                      <Whole square src={d.cover} alt="" width={512} height={512} sizes="(min-width: 901px) 220px, 44vw" />
                    </span>
                    <b>{d.title}</b>
                    <span>{d.date.replace(/, \d{4}$/, '')}{d.category && `, ${d.category}`}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}
      <End title="More artists live here.">
        <Btn href="/community">Meet the community</Btn>
        <Btn href="https://wavewarz.com" line>Hear a WaveWarZ battle</Btn>
      </End>
    </Shell>
  )
}
