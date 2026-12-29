'use client'

import { useEffect, useState, type CSSProperties } from 'react'
import Link from 'next/link'
import { easternTime, fractalNumber, fractalNumberAt, nextFractal } from '@/lib/nextFractal'
import type { ONBOARDING } from '@/lib/nexus'

const NY = 'America/New_York'
const part = (d: Date, o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat('en-US', { timeZone: NY, ...o }).format(d)

function relative(ms: number): string {
  const hours = Math.round(ms / 3_600_000)
  if (hours < 1) return 'Starts within the hour'
  if (hours < 24) return `In ${hours} hour${hours === 1 ? '' : 's'}`
  const days = Math.round(hours / 24)
  return `In ${days} day${days === 1 ? '' : 's'}`
}

/** The next Fractal session as a tear-off calendar sheet, worked out in the visitor's browser. */
export function DateSheet() {
  const [now, setNow] = useState<Date | null>(null)
  useEffect(() => {
    const tick = () => setNow(new Date())
    const first = setTimeout(tick, 0)
    const t = setInterval(tick, 60_000)
    return () => {
      clearTimeout(first)
      clearInterval(t)
    }
  }, [])

  if (!now) {
    return (
      <div className="sheet">
        <span>Every week</span>
        <b className="two">Mon Tue</b>
        <p><strong>Two Fractals, on Discord</strong>Monday 6pm Eastern with Zaal<br />Tuesday 11am Eastern (6pm CAT) with IMan Afrikah</p>
      </div>
    )
  }
  const { start, live, session } = nextFractal(now)
  const justHeld = fractalNumberAt(now) < fractalNumber(start)
  const local = new Intl.DateTimeFormat(undefined, { weekday: 'short', hour: 'numeric', minute: '2-digit', timeZoneName: 'short' }).format(start)
  return (
    <div className="sheet">
      <span>{part(start, { month: 'long' })}</span>
      <b>{part(start, { day: 'numeric' })}</b>
      <p>
        <strong>{live ? 'Live now. Join on Discord.' : `${session.day}, ${easternTime(start)} Eastern`}</strong>
        With {session.host}
        <br />
        {live ? `Fractal, meeting ${fractalNumber(start)}` : `Your time: ${local}`}
        <br />
        {!live && `${relative(start.getTime() - now.getTime())}. ${justHeld ? `Last held: meeting ${fractalNumberAt(now)}` : `Meeting ${fractalNumberAt(now)}`}`}
      </p>
    </div>
  )
}

const AWARDS = [110, 68, 42, 26, 16, 10]
const PLACE = ['First', 'Second', 'Third', 'Fourth', 'Fifth', 'Sixth']

/** A round table of six. Take a seat to see what the room pays. */
export function RoomTable() {
  const [me, setMe] = useState(3)
  return (
    <div className="room" role="group" aria-label="Respect earned by each rank in a room of six">
      <div className="mid" aria-live="polite">
        <b>{AWARDS[me]}</b>
        <span>{PLACE[me]} place earns {AWARDS[me]} Respect</span>
      </div>
      {AWARDS.map((a, i) => (
        <button key={a} type="button" aria-pressed={me === i} onClick={() => setMe(i)} style={{ '--t': `${i * 60 - 90}deg` } as CSSProperties} aria-label={`${PLACE[i]} place`}>
          {i + 1}
        </button>
      ))}
    </div>
  )
}

/** Twelve Mondays. Press a week to change how it went and watch the total move. */
export function TwelveWeeks() {
  const [weeks, setWeeks] = useState([5, 4, 5, 3, -1, 4, 3, 2, 3, 1, 2, 0])
  const total = weeks.reduce((n, r) => n + (r < 0 ? 0 : AWARDS[r]), 0)
  const step = (i: number) => setWeeks((w) => w.map((r, k) => (k === i ? (r === -1 ? 5 : r - 1) : r)))
  return (
    <div className="weeks">
      <div className="sum">
        <b aria-live="polite">{total}</b>
        <p>Respect after twelve Mondays. Press any week to change how it went. This is an example, not a real member.</p>
      </div>
      <div className="cols" role="group" aria-label="Twelve weeks of rankings">
        {weeks.map((r, i) => (
          <button key={i} type="button" onClick={() => step(i)} aria-label={`Week ${i + 1}: ${r < 0 ? 'missed, 0 Respect' : `${PLACE[r]} place, ${AWARDS[r]} Respect`}. Press to change.`}>
            <i style={{ height: r < 0 ? 4 : `${12 + (AWARDS[r] / 110) * 88}%` }} className={r < 0 ? 'off' : undefined}>
              <em>{r < 0 ? '0' : AWARDS[r]}</em>
            </i>
            <span>{i + 1}</span>
          </button>
        ))}
      </div>
    </div>
  )
}

export function Paths({ paths }: { paths: typeof ONBOARDING }) {
  const [on, setOn] = useState(0)
  const p = paths[on]
  return (
    <div className="paths">
      <div className="wants" role="group" aria-label="What did you come for?">
        {paths.map((x, i) => (
          <button key={x.want} type="button" aria-pressed={i === on} onClick={() => setOn(i)}>{x.want}</button>
        ))}
      </div>
      <div className="steps" aria-live="polite">
        <p>{p.blurb.replace(' - ', ': ')}</p>
        <ol>
          {p.steps.map((s, i) => (
            <li key={s.text}>
              <i>{i + 1}</i>
              {s.external ? (
                <a href={s.href} target="_blank" rel="noopener noreferrer">{s.text.replace(' - ', ': ')}</a>
              ) : (
                <Link href={s.href}>{s.text.replace(' - ', ': ')}</Link>
              )}
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}

export function Copy({ text, label = 'Copy' }: { text: string; label?: string }) {
  const [state, setState] = useState<'idle' | 'done' | 'failed'>('idle')
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setState('done')
    } catch {
      setState('failed')
    }
    setTimeout(() => setState('idle'), 1800)
  }
  return (
    <button type="button" className="copy" onClick={copy} aria-live="polite">
      {state === 'done' ? 'Copied' : state === 'failed' ? 'Copy failed' : label}
    </button>
  )
}
