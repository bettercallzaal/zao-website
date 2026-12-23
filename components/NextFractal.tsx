'use client'

import { useEffect, useState } from 'react'
import { fractalNumber, fractalNumberAt, nextFractal } from '@/lib/nextFractal'

// The next Fractal's date and time, worked out in the visitor's browser so it is never
// stale. Before the browser runs it shows the standing rule (every Monday, 6pm ET).
function relative(ms: number): string {
  const hours = Math.round(ms / 3_600_000)
  if (hours < 1) return 'starts within the hour'
  if (hours < 24) return `in ${hours} hour${hours === 1 ? '' : 's'}`
  const days = Math.round(hours / 24)
  return `in ${days} day${days === 1 ? '' : 's'}`
}

export function NextFractal() {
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

  const box = { border: '1px solid var(--zao-border)', background: 'var(--zao-panel)' }
  if (!now) {
    return (
      <div className="rounded-xl px-5 py-4" style={box}>
        <p className="text-sm uppercase tracking-[0.14em]" style={{ color: 'var(--zao-cream)' }}>Next Fractal</p>
        <p className="mt-1 text-xl font-semibold">Every Monday, 6pm Eastern</p>
      </div>
    )
  }

  const { start, live } = nextFractal(now)
  const number = fractalNumberAt(now)
  // After Monday's session and until the number rolls over, `number` is the meeting just held.
  const justHeld = number < fractalNumber(start)
  const eastern = new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', weekday: 'long', month: 'long', day: 'numeric' }).format(start)
  const local = new Intl.DateTimeFormat(undefined, { weekday: 'short', hour: 'numeric', minute: '2-digit', timeZoneName: 'short' }).format(start)

  return (
    <div className="rounded-xl px-5 py-4" style={box}>
      <p className="text-sm uppercase tracking-[0.14em]" style={{ color: 'var(--zao-cream)' }}>
        {live ? 'Live now' : justHeld ? 'Last Fractal' : 'Next Fractal'} · meeting {number}
      </p>
      <p className="mt-1 text-xl font-semibold">
        {live ? 'The Fractal is running now. Join on Discord.' : `${justHeld ? 'Next: ' : ''}${eastern}, 6pm Eastern`}
      </p>
      {!live ? (
        <p className="mt-1 text-sm" style={{ color: 'var(--zao-cream-dim)' }}>
          {relative(start.getTime() - now.getTime())} · your time: {local}
        </p>
      ) : null}
    </div>
  )
}
