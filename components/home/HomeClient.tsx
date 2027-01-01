'use client'

import { useEffect, useRef, useState, type CSSProperties } from 'react'
import Pic, { Whole } from '@/components/z/Pic'
import Link from 'next/link'
import { CUTS, LINE, cutSrc } from '@/lib/art'
import { LEADS } from '@/lib/memberOrder'
import { useTurn } from '@/components/z/useTurn'
import { easternTime, nextFractal, SESSION_MINUTES } from '@/lib/nextFractal'

const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** The artists, one open at a time, starting with the first in LINE. Moves by itself until someone points at it. */
export function LineUp({ title }: { title: string }) {
  const [cur, setCur] = useState(0)
  const held = useRef(false)

  useEffect(() => {
    if (calm()) return
    const t = setInterval(() => {
      if (!held.current && !document.hidden && window.scrollY < 400) setCur((c) => (c + 1) % LINE.length)
    }, 4200)
    return () => clearInterval(t)
  }, [])

  const open = (i: number) => {
    held.current = true
    setCur(i)
  }
  const free = () => {
    held.current = false
  }
  const now = LINE[cur]

  return (
    <div className="hero">
      <div className="line" onMouseLeave={free} onBlur={free}>
        {LINE.map((a, i) => {
          const cut = CUTS[a.slug]
          return (
            <Link
              key={a.slug}
              href={`/community/${a.slug}`}
              className={`sl${i === cur ? ' on' : ''}${i === (cur + 1) % LINE.length ? ' nx' : ''}`}
              style={{ '--c': a.c, '--d': a.d, '--x': cut.x, '--r': cut.w / cut.h } as CSSProperties}
              onMouseEnter={() => open(i)}
              onFocus={() => open(i)}
            >
              <span className="un">
                <Pic src={cutSrc(a.slug)} alt="" width={cut.w} height={cut.h} sizes="(min-width: 901px) 420px, 260px" priority={i === 0} eager />
              </span>
              <span className="tag">{a.name}</span>
            </Link>
          )
        })}
      </div>
      <div className="low">
        <h1>{title}</h1>
        <div className="who" style={{ '--k': now.c } as CSSProperties}>
          <b>{now.name}</b>
          <span>{now.place}</span>
          <p>{now.line}</p>
        </div>
        <div className="go">
          <Link className="b" href="/community">Meet the artists</Link>
        </div>
      </div>
    </div>
  )
}

const ACTS = [
  ['crown', 'The Crown Vics'], ['grassrug', 'Grass Rug'], ['openx', 'OPEN X'], ['lyonsden', 'LyonsDen Rez Muzik'],
  ['fellenz', 'Tom Fellenz'], ['dcoop', 'DCoop'], ['anderson', 'Michael Anderson'],
] as const

/** Silent web copies of the ZAOstock clips (IMan cleared them for this site, 2026-12-26). A clip is
 *  fetched only when the screen is in view, one at a time. With reduced motion it waits for a tap. */
export function StageScreen() {
  const [act, setAct] = useState(0)
  const [seen, setSeen] = useState(false)
  const [still, setStill] = useState(false)
  const video = useRef<HTMLVideoElement>(null)
  const [id, name] = ACTS[act]

  useEffect(() => {
    const v = video.current
    if (!v) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true)
          if (calm()) setStill(true)
          else v.play().catch(() => {})
        } else v.pause()
      },
      { threshold: 0.35 },
    )
    io.observe(v)
    return () => io.disconnect()
  }, [])

  const pick = (i: number) => {
    setSeen(true)
    setAct(i)
  }

  return (
    <div className="tv">
      <div className={still ? 'scr still' : 'scr'}>
        <video
          ref={video}
          src={seen ? `/stage/${id}.mp4` : undefined}
          poster={`/stage/${id}.jpg`}
          muted
          loop
          playsInline
          controls={still}
          preload="none"
          onLoadStart={(e) => {
            if (seen && !calm()) e.currentTarget.play().catch(() => {})
          }}
        />
        <p>
          <b>{name}</b>
          <span>{id === 'fellenz' ? 'All music 100% original, written and performed by Tom Fellenz.' : 'Live at ZAOstock 2026'}</span>
        </p>
      </div>
      <ul>
        {ACTS.map(([a, n], i) => (
          <li key={a}>
            <button type="button" aria-pressed={i === act} onClick={() => pick(i)}>
              <Whole src={`/stage/${a}.jpg`} alt="" sizes="240px" />
              <span>{n}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

/** One silent stage clip as a moving picture. Fetched when it comes into view; a still with reduced motion. */
export function Loop({ clip }: { clip: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  useEffect(() => {
    const v = ref.current
    if (!v || calm()) return
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        if (!v.src) v.src = `/stage/${clip}.mp4`
        v.play().catch(() => {})
      } else v.pause()
    }, { threshold: 0.3 })
    io.observe(v)
    return () => io.disconnect()
  }, [clip])
  return (
    <span className="wh">
      <Pic src={`/stage/${clip}.jpg`} alt="" sizes="96px" className="bk" />
      <video ref={ref} poster={`/stage/${clip}.jpg`} muted loop playsInline preload="none" aria-hidden="true" />
    </span>
  )
}

export type Venue = { name: string; text: string; signal?: string; href: string; art: string; ground: string; key: string }

type Corner = { name: string; song: string; sol: number; won: boolean; photo: string }

// The newest settled battle, face to face. The bar is what fans traded on each song.
function Battle({ corners, on }: { corners: Corner[] | null; on: boolean }) {
  const total = corners ? corners[0].sol + corners[1].sol : 0
  return (
    <div className={`fight${on ? ' on' : ''}`} aria-hidden={!on}>
      {corners?.map((c, i) => (
        <div key={c.name} className={`cn c${i}`}>
          <Pic src={c.photo} alt="" width={640} height={640} sizes="(min-width: 901px) 420px, 70vw" />
        </div>
      ))}
      <Pic className="ml" src="/home/f-wavewarz.webp" alt="WaveWarZ" width={420} height={192} sizes="260px" />
      {corners && (
        <div className="card">
          <div className="nm">
            {corners.map((c) => (
              <p key={c.name}><b>{c.name}</b><span>{c.song}</span>{c.won && <em>Won</em>}</p>
            ))}
          </div>
          <div className="tr">{corners.map((c, i) => <i key={c.name} className={`t${i}`} style={{ flexGrow: Math.max(c.sol / total, 0.04) }} />)}</div>
          <small>Latest battle. {total.toLocaleString('en-US', { maximumFractionDigits: 2 })} SOL traded.</small>
        </div>
      )}
    </div>
  )
}

export function Where({ venues, battle }: { venues: Venue[]; battle: Corner[] | null }) {
  const { ref, on, setOn, hold } = useTurn<HTMLDivElement>(venues.length, 4600)
  return (
    <section className="where sec" style={{ background: venues[on].ground }}>
      <div className="w" ref={ref} {...hold}>
        <div>
          <h2>Where the music plays.</h2>
          <ul>
            {venues.map((v, i) => (
              <li key={v.name}>
                <a
                  className={`sr${i === on ? ' on' : ''}`}
                  href={v.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ '--k': v.key } as CSSProperties}
                  onMouseEnter={() => setOn(i)}
                  onFocus={() => setOn(i)}
                >
                  <h3>{v.name}</h3>
                  <div>
                    <p>{v.text}</p>
                    {v.signal && <b>{v.signal}</b>}
                    <span>{v.href.replace(/^https?:\/\/(www\.)?/, '')}</span>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="art">
          <Battle corners={battle} on={venues[on].name === 'WaveWarZ'} />
          {venues.map((v, i) => v.name !== 'WaveWarZ' && (
            <Whole key={v.name} src={v.art} alt="" sizes="(min-width: 901px) 560px, 92vw" className={i === on ? 'on' : undefined} />
          ))}
        </div>
      </div>
    </section>
  )
}

// Six real finishes from rooms of six, read from the onchain Respect awards: the first three
// share a room in June 2026, the last three a room in November 2026. The month is when the
// Respect was minted. Never fill a seat with a finish that did not happen.
const RANKS = [
  { rank: '1st', word: 'first', respect: 110, name: 'IMan Afrikah', photo: '/members/iman-afrikah-sc.jpg', when: 'June 2026', at: '0% 50%' },
  { rank: '2nd', word: 'second', respect: 68, name: 'Hurric4n3Ike', photo: '/members/hurric4n3ike.png', when: 'June 2026', at: '50% 0%' },
  { rank: '3rd', word: 'third', respect: 42, name: 'Joseph Goats', photo: '/members/joseph-goats.png', when: 'June 2026', at: '58% 50%' },
  { rank: '4th', word: 'fourth', respect: 26, name: 'DCoop', photo: '/members/dcoop.png', when: 'November 2026', at: '50% 50%' },
  { rank: '5th', word: 'fifth', respect: 16, name: 'LUI', photo: '/members/luiwrites.jpg', when: 'November 2026', at: '60% 50%' },
  { rank: '6th', word: 'sixth', respect: 10, name: 'BetterCallZaal', photo: '/members/bettercallzaal.png', when: 'November 2026', at: '50% 50%' },
]

function roomLine(now: Date): string {
  const { start, live, session } = nextFractal(now)
  if (live) return `The room is open now with ${session.host}, until about ${easternTime(new Date(start.getTime() + SESSION_MINUTES * 60_000))} Eastern.`
  const eastern = new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', weekday: 'long', month: 'long', day: 'numeric' }).format(start)
  const local = new Intl.DateTimeFormat('en-US', { weekday: 'long', hour: 'numeric', minute: '2-digit' }).format(start)
  return `Next room: ${eastern}, ${easternTime(start)} Eastern, with ${session.host}. That is ${local} where you are.`
}

export function RespectBar() {
  const [me, setMe] = useState<number | null>(null)
  const [room, setRoom] = useState('Every Monday at 6pm Eastern with Zaal, and Tuesday at 11am Eastern (6pm CAT) with IMan Afrikah.')
  useEffect(() => {
    const tick = () => setRoom(roomLine(new Date()))
    const first = setTimeout(tick, 0)
    const t = setInterval(tick, 60_000)
    return () => {
      clearTimeout(first)
      clearInterval(t)
    }
  }, [])

  return (
    <>
      <div className="bar" role="group" aria-label="Respect earned by each rank in a room of six">
        {RANKS.map((r, i) => (
          <button key={r.rank} type="button" className={me === i ? 'me' : undefined} aria-pressed={me === i} onClick={() => setMe(i)} style={{ flex: `${r.respect + 60} 1 0` }}>
            <Pic src={r.photo} alt="" width={420} height={420} sizes="(min-width: 901px) 340px, 96px" style={{ objectPosition: r.at }} />
            <b>{r.respect}</b>
            <span><strong>{r.name}</strong>{r.rank}</span>
          </button>
        ))}
      </div>
      <div className="u2">
        <div>
          <strong aria-live="polite">
            {me === null ? 'Real finishes from 2026.' : `${RANKS[me].name} finished ${RANKS[me].word} and earned ${RANKS[me].respect} Respect, ${RANKS[me].when}.`}
          </strong>
          <span>{room}</span>
        </div>
        <div className="bs">
          <Link className="b" href="/zao-leaderboard">How Respect works</Link>
          <Link className="b o" href="/papers">Read the whitepaper</Link>
        </div>
      </div>
    </>
  )
}

export function Roster({ people }: { people: { slug: string; name: string; photo: string }[] }) {
  // The list arrives in rank order: Zaal, IMan Afrikah, then A to Z.
  const { ref, on: at, setOn: setAt, hold } = useTurn<HTMLDivElement>(people.length, 2400)
  const on = people[at].slug
  const setOn = (slug: string) => setAt(people.findIndex((m) => m.slug === slug))
  const p = people.find((m) => m.slug === on) ?? people[0]
  const show = (slug: string) => ({ onMouseEnter: () => setOn(slug), onFocus: () => setOn(slug), className: slug === on ? 'on' : undefined })
  const leads = LEADS.flatMap((l) => {
    const m = people.find((x) => x.slug === l.slug)
    return m ? [{ ...m, role: l.role }] : []
  })
  const rest = people.filter((m) => !LEADS.some((l) => l.slug === m.slug))
  return (
    <div className="w" ref={ref} {...hold}>
      <div>
        <h2>The people in the room.</h2>
        <ul className="lead2">
          {leads.map((m) => (
            <li key={m.slug}>
              <Link href={`/community/${m.slug}`} {...show(m.slug)}>
                <Pic src={m.photo} alt="" width={128} height={128} sizes="64px" />
                <span><b>{m.name}</b>{m.role}</span>
              </Link>
            </li>
          ))}
        </ul>
        <ul className="names">
          {rest.map((m) => (
            <li key={m.slug}><Link href={`/community/${m.slug}`} {...show(m.slug)}>{m.name}</Link></li>
          ))}
        </ul>
      </div>
      <div className="pic">
        <Whole square key={p.slug} src={p.photo} alt="" sizes="300px" />
        <div>
          <b>{p.name}</b>
          <Link className="b" href="/community">Meet the community</Link>
        </div>
      </div>
    </div>
  )
}
