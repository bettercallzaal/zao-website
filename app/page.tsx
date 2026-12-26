import type { CSSProperties } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Rubik } from 'next/font/google'
import { ECOSYSTEM } from '@/lib/constants'
import { DOORS, getPulses, type Door, type Pulses } from '@/lib/frontdoor'
import { STORY } from '@/lib/press'
import { getWaveWarZStats, getTopArtists, fmtNum } from '@/lib/wavewarz'
import { WEBFLOW_MEMBERS } from '@/lib/webflowMembers'
import { ED_PHOTOS } from '@/components/home/edPhotos'
import { FACES } from '@/components/home/doorFaces'
import { HomeDoors, type HomeDoor } from '@/components/home/HomeDoors'
import { HomeNav } from '@/components/home/HomeNav'
import { HomeStairs } from '@/components/home/HomeStairs'
import '@/components/home/home.css'

// The home page is a building: every brand in lib/frontdoor.ts is a door that opens onto its own
// site. Look approved by IMan, 2026-12-26. This is a proposal: it waits on Zaal and on Brian
// (design lead) before it ships. Copy is limited to what is already on the live site or on
// https://context.thezao.com/thezao.

const rubik = Rubik({ subsets: ['latin'] })

const PEOPLE = [
  'brook-x-koda', 'clejan', 'daniel-obute', 'songs-of-eden', 'jadyn-violet', 'erin-hyvin', 'nessytherilla', 'iamthanos',
  'jango-uu', 'cristal-maze', 'hurric4n3ike', 'joseph-goats', 'grl-krash', 'timi-wale-lomo', 'the-gx-universe', 'goldilox',
].flatMap((slug) => WEBFLOW_MEMBERS.find((m) => m.slug === slug) ?? [])
const RISE = [70, 20, 110, 46, 92, 30, 120, 56]

const external = { target: '_blank', rel: 'noopener noreferrer' } as const

function toDoor(d: Door, pulses: Pulses): HomeDoor {
  const f = FACES[d.name]
  const pulse = d.pulse && pulses[d.pulse]
  return {
    name: d.name,
    what: d.what,
    href: d.href,
    signal: pulse?.text,
    live: pulse?.live,
    color: f?.color ?? '#0b3a6e',
    face: f?.face ?? <b style={{ fontSize: '13cqw' }}>{d.name}</b>,
    inside: f?.inside ? <Image src={f.inside} alt="" width={280} height={336} /> : <strong>{d.what}</strong>,
    picture: f?.picture,
    shut: f?.shut,
  }
}

function StoryPicture({ step }: { step: string }) {
  if (step === '01')
    return (
      <span className="ty">
        <span aria-hidden="true">ZAO-<br />PA<br />LOO<br />ZA</span>
        <small>12 artists. 6 of them new to Web3.</small>
      </span>
    )
  if (step === '02') return <Image src="/home/chella.webp" alt="ZAO-CHELLA countdown" width={900} height={506} sizes="(min-width: 900px) 360px, 50vw" />
  if (step === '03')
    return <Image src="/home/battle.webp" alt="A WaveWarZ community battle poster, Stilo against Stilo" width={760} height={760} sizes="(min-width: 900px) 250px, 50vw" />
  if (step === '04')
    return ED_PHOTOS ? (
      <Image src={ED_PHOTOS.festival} alt="A young guitarist laughing with a white guitar, the band behind." width={760} height={1140} />
    ) : (
      <span className="logo-card">
        <Image src="/home/f-stock.webp" alt="ZAOstock 2026" width={420} height={396} sizes="180px" />
      </span>
    )
  return null
}

export default async function Home() {
  const [ww, topArtists, pulses] = await Promise.all([getWaveWarZStats(), getTopArtists(5), getPulses()])
  const ground = DOORS.filter((d) => FACES[d.name]?.ground).map((d) => toDoor(d, pulses))
  const upper = DOORS.filter((d) => !FACES[d.name]?.ground).map((d) => toDoor(d, pulses))
  const live = [...ground, ...upper].filter((d) => d.live).length
  // The brands already on a door are not listed a second time.
  const more = ECOSYSTEM.filter((p) => !DOORS.some((d) => d.name === p.name))

  return (
    <main className={`zh ${rubik.className}`}>
      <header>
        <div className="w">
          <HomeNav />
          <HomeDoors ground={ground} upper={upper}>
            <b>Pick a door.</b>
            {DOORS.length} of them{live > 0 ? `, ${live} with something on right now` : ''}. Each one opens its own site.
          </HomeDoors>
        </div>
        <div className="base" />
      </header>

      <section className="gold">
        <div className="w">
          <div className="t">
            <h2>A home where artists own their work.</h2>
            <p>
              The ZAO hands artists back their profit margin, their data and their IP, and governs itself with a vote
              you earn, not one you buy. These are some of the people in the room.
            </p>
          </div>
          <div className="arc">
            {PEOPLE.map((m, i) => (
              <Link key={m.slug} href={`/community/${m.slug}`} style={{ '--b': `${RISE[i % 8]}px` } as CSSProperties}>
                <Image src={m.photo} alt="" width={280} height={280} sizes="(min-width: 900px) 140px, 25vw" />
                <b>{m.name}</b>
              </Link>
            ))}
          </div>
        </div>
        <Link className="meet" href="/community">Meet the community</Link>
      </section>

      <section className="climb">
        <div className="w">
          <h2>Earned, not bought.</h2>
          <div className="three">
            <div>
              <b>Show up</b>
              <p>Weekly rooms where members rank each other&apos;s work.</p>
            </div>
            <div>
              <b>Get ranked by peers</b>
              <p>Reputation is built weekly by peers, based on real contribution.</p>
            </div>
            <div>
              <b>Earn Respect</b>
              <p>Respect is an onchain reputation on Optimism. It cannot be bought, sold, or transferred.</p>
            </div>
          </div>
        </div>
        <HomeStairs>
          <div>
            <Link className="btn" href="/zao-leaderboard">How Respect works</Link>
            <Link className="btn o" href="/papers">Read the whitepaper</Link>
          </div>
        </HomeStairs>
      </section>

      <section className="wall">
        <div className="w">
          <h2>The story so far.</h2>
          <div className="rail">
            {STORY.map((s) => (
              <a key={s.step} className="fr" href={s.href} {...external}>
                <span className="p"><StoryPicture step={s.step} /></span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
                <em>{s.proof}</em>
                {ED_PHOTOS && s.step === '04' && <p className="cr">Photo: Ed Pinkham</p>}
              </a>
            ))}
          </div>
          <Link className="btn pp" href="/press">Press, with proof</Link>
        </div>
      </section>

      <section className="war">
        <div className="w">
          <div className="sp">
            <div>
              <h2><Image className="lg" src="/home/f-wavewarz.webp" alt="WaveWarZ" width={380} height={174} /></h2>
              {ww ? (
                <>
                  <p className="big">
                    <i>{fmtNum(ww.battles)}</i> battles. <i className="b">{fmtNum(ww.volumeSol)} SOL</i> traded.{' '}
                    <i>{fmtNum(ww.artists)}</i> artists. <i className="b">{fmtNum(ww.songs)}</i> songs.
                  </p>
                  <p>
                    Receipts, not vanity. WaveWarZ runs entirely on-chain, on Solana. These figures are pulled live from
                    its API.
                  </p>
                </>
              ) : (
                <p className="big">Live battle data at wavewarz.info.</p>
              )}
            </div>
            {topArtists.length > 0 && (
              <ol className="bd" aria-label="Top of the leaderboard right now">
                {topArtists.map((a) => (
                  <li key={a.name}>
                    <b>{a.name}</b>
                    <span aria-hidden="true">
                      {a.wins + a.losses <= 10 &&
                        Array.from({ length: a.wins + a.losses }, (_, i) => <i key={i} className={i < a.wins ? undefined : 'l'} />)}
                    </span>
                    <em>{a.wins}W {a.losses}L</em>
                  </li>
                ))}
              </ol>
            )}
          </div>
          <div className="also">
            <a className="btn" href="https://wavewarz.info" {...external}>Full board</a>
            {more.map((p) => (
              <a key={p.name} className="btn o" href={p.href} title={p.blurb} {...external}>{p.name}</a>
            ))}
            <Link className="btn o" href="/projects">All projects</Link>
          </div>
        </div>
      </section>

      <section className="end">
        <div className="w">
          <h2>There is a seat for you.</h2>
          <div className="bt">
            <a className="btn" href="https://luma.com/zao" {...external}>Join the next room</a>
            <a className="btn o" href="https://farcaster.xyz/~/channel/zao" {...external}>Say hi on /zao</a>
          </div>
        </div>
        {ED_PHOTOS ? (
          <div className="last">
            <Image src={ED_PHOTOS.street} alt="Franklin Street in autumn sun, the crowd in chairs and on the planters." width={1400} height={933} sizes="460px" />
          </div>
        ) : (
          <div className="arch-end"><Image src="/home/logo.webp" alt="" width={384} height={318} /></div>
        )}
      </section>

      <footer>
        <div className="w">
          The ZAO, a decentralized impact network bringing profit margin, data and IP rights back to artists.
          <br />
          Follow on <a href="https://x.com/TheZAODAO" {...external}>X @TheZAODAO</a> and{' '}
          <a href="https://www.instagram.com/zaofestivals" {...external}>Instagram @zaofestivals</a>. The coworking space
          is at <a href="https://thezao.xyz">thezao.xyz</a>. AI-readable context:{' '}
          <a href="https://context.thezao.com">context.thezao.com</a>.
          {ED_PHOTOS && <><br />ZAOstock photos: Ed Pinkham</>}
        </div>
      </footer>
    </main>
  )
}
