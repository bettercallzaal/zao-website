import type { Metadata } from 'next'
import Pic from '@/components/z/Pic'
import { Btn, End, Shell } from '@/components/z/kit'
import { CUTS, cutSrc } from '@/lib/art'
import './about.css'

export const metadata: Metadata = {
  alternates: { canonical: '/about' },
  title: 'About - The ZAO',
  description:
    'The ZAO (ZTalent Artist Organization) is a decentralized impact network founded in 2024 - a home where members build, ship, and graduate real products together, and where artists own their margin, data, and IP.',
  openGraph: {
    title: 'About - The ZAO',
    description: 'A decentralized impact network. A home where members build, ship, and graduate real products together.',
    url: 'https://thezao.com/about',
    siteName: 'The ZAO',
    type: 'website',
    images: ['https://thezao.com/og-image.png'],
  },
}

const STEPS = [
  { year: '2017', title: 'Two people meet', text: 'Founder Zaal Panthaki meets the artist JANGOUU FOREVER.' },
  { year: '2019', title: 'Paths cross again', text: 'Two years later they find each other a second time.' },
  { year: '2020', title: 'The moment it clicked', text: 'They start working together. Around a song release that year, an artist gets heard by a room of friends. This was worth building around.' },
  { year: '2024', title: 'The ZAO is founded', text: 'A home where artists and builders ship together and keep what they make.' },
]

export default function About() {
  const cut = CUTS['jango-uu']
  return (
    <Shell
      name="about"
      head={
        <div className="w top">
          <div>
            <h1>It started with getting one artist heard.</h1>
            <p className="lead">
              The ZAO (ZTalent Artist Organization) is a decentralized impact network: a home where members build, ship and
              graduate real products together, and where artists keep their margin, their data and their IP.
            </p>
            <div className="bs">
              <Btn href="/community">Meet the community</Btn>
              <Btn href="https://farcaster.xyz/~/channel/zao" line>Join on Farcaster</Btn>
            </div>
          </div>
          <figure>
            <Pic src={cutSrc('jango-uu')} alt="Jango UU, the artist JANGOUU FOREVER" width={cut.w} height={cut.h} sizes="460px" priority />
          </figure>
        </div>
      }
    >
      <section className="story">
        <div className="w">
          <ol>
            {STEPS.map((s) => (
              <li key={s.year}>
                <time>{s.year}</time>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
          <p className="line">The through-line has not changed: get the artist heard, and let them own their margin, data and IP.</p>
        </div>
      </section>

      <section className="light sec what">
        <div className="w">
          <h2>A community that operates like a label and an incubator at once.</h2>
          <div>
            <p>
              It started as a gated social client for its own community and grew into a lab. Members prototype ecosystem
              projects side by side; when a project is ready for production and new users, it graduates to its own repo and
              its own home.
            </p>
            <p>
              A community first, a home for a specific group of people. A place that ships: real products, built in public,
              that leave the nest when ready. Web3-native and music-rooted, but not limited to either.
            </p>
            <p>
              It is not a platform play chasing generic scale, and it is not token-first. The community and the work come
              before any token.
            </p>
            <Btn href="/projects">See what we build</Btn>
          </div>
        </div>
      </section>

      <section className="bill sec">
        <div className="w">
          <div className="twelve" role="img" aria-label="12 artists, 6 of them new to Web 3">
            {Array.from({ length: 12 }, (_, i) => <i key={i} className={i > 5 ? 'new' : undefined} />)}
          </div>
          <div>
            <h2>Half the bill had never touched the technology.</h2>
            <p>
              ZAO-PALOOZA, held during NFT NYC, featured <b>12 artists, 6 of whom were new to Web 3</b>.
            </p>
            <p>
              That ratio is the work: not an audience discovering crypto, but artists onboarded by doing a show.
            </p>
          </div>
        </div>
      </section>

      <End title="Come build with us." text="Artists, builders and creators are all welcome. The door is open.">
        <Btn href="https://luma.com/zao">Join the next room</Btn>
        <Btn href="/press" line>Press, with proof</Btn>
      </End>
    </Shell>
  )
}
