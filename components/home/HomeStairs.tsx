'use client'

import { useEffect, useState, type CSSProperties, type ReactNode } from 'react'
import { nextFractal } from '@/lib/nextFractal'

// Respect earned by rank in a room of six.
const STEPS = [
  { rank: '6th', word: 'Sixth', respect: 10 },
  { rank: '5th', word: 'Fifth', respect: 16 },
  { rank: '4th', word: 'Fourth', respect: 26 },
  { rank: '3rd', word: 'Third', respect: 42 },
  { rank: '2nd', word: 'Second', respect: 68 },
  { rank: '1st', word: 'First', respect: 110 },
]

// Worked out in the visitor's browser, like components/NextFractal.tsx, so it is never stale.
function roomLine(now: Date): string {
  const { start, live } = nextFractal(now)
  if (live) return 'The room is open now, until about 7:30pm Eastern.'
  const eastern = new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', weekday: 'long', month: 'long', day: 'numeric' }).format(start)
  const local = new Intl.DateTimeFormat('en-US', { weekday: 'long', hour: 'numeric', minute: '2-digit' }).format(start)
  return `Next room: ${eastern}, 6pm Eastern. That is ${local} where you are.`
}

export function HomeStairs({ children }: { children: ReactNode }) {
  const [me, setMe] = useState<number | null>(null)
  const [room, setRoom] = useState('Every Monday at 6pm Eastern.')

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
      <div className="w">
        <div className="st" id="st" role="group" aria-label="Respect earned by each rank in a room of six">
          {STEPS.map((s, i) => (
            <button
              key={s.rank}
              type="button"
              className={i === (me ?? 0) ? 'me' : undefined}
              aria-pressed={i === (me ?? 0)}
              onClick={() => setMe(i)}
              style={{ '--h': s.respect / 110 } as CSSProperties}
            >
              <b>{s.respect}</b>
              <span>{s.rank}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="next">
        <div className="w">
          <div>
            <strong id="rk" aria-live="polite">
              {me === null
                ? 'Six people in a room. Last place still earns 10 Respect.'
                : `${STEPS[me].word} in the room earns ${STEPS[me].respect} Respect.`}
            </strong>
            <span id="nx">{room}</span>
          </div>
          <div>{children}</div>
        </div>
      </div>
    </>
  )
}
