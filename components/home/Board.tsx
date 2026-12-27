'use client'

import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { useTurn } from '@/components/z/useTurn'

export type Row = { name: string; wins: number; losses: number; photo: string | null }
export type Result = { winner: string; loser: string; photo: string | null }

const LOGO = '/home/f-wavewarz.webp'

/** A real picture, or the WaveWarZ mark if that picture will not load. Never a letter. */
function Face({ src, back, now }: { src: string | null; back?: boolean; now?: boolean }) {
  const [bad, setBad] = useState(false)
  const img = useRef<HTMLImageElement>(null)
  useEffect(() => {
    // It can fail before React is listening.
    const i = img.current
    if (i?.complete && !i.naturalWidth) queueMicrotask(() => setBad(true))
  }, [])
  const none = bad || !src
  return (
    <>
      {/* the same picture, blurred, fills the card above and below the whole one */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {back && !none && <img className="bk" src={src} alt="" loading="lazy" decoding="async" />}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img ref={img} className={none ? 'mk' : undefined} src={none ? LOGO : src} alt="" loading={now ? 'eager' : 'lazy'} decoding="async" onError={() => setBad(true)} />
    </>
  )
}

function Wave({ c, up, len, k }: { c: string; up: number; len: number; k: string }) {
  let d = `M0 60`
  for (let x = 0; x < 2400; x += len) d += ` q${len / 4} ${-up} ${len / 2} 0 t${len / 2} 0`
  return <svg className={`wv ${k}`} style={{ '--len': `${(len / 2400) * 100}%` } as CSSProperties} viewBox="0 0 2400 120" preserveAspectRatio="none" aria-hidden="true"><path d={d} fill="none" stroke={c} strokeWidth="3" vectorEffect="non-scaling-stroke" /></svg>
}

/** The top five, standing in the wave. The light goes from one to the next until someone points. */
export function Board({ rows, results }: { rows: Row[]; results: Result[] }) {
  const { ref, on, hold } = useTurn<HTMLOListElement>(rows.length, 2600)
  const most = Math.max(1, ...rows.map((r) => r.wins))
  return (
    <>
      <div className="stand">
        <Wave c="#7ef0a8" up={74} len={600} k="w1" />
        <Wave c="#4d8dff" up={52} len={400} k="w2" />
        <ol className="top5" ref={ref} {...hold}>
          {rows.map((r, i) => (
            <li key={r.name} className={i === on ? 'on' : undefined} style={{ '--w': r.wins / most, '--i': i } as CSSProperties}>
              <Face src={r.photo} back />
              <strong>{r.wins}<small>won</small></strong>
              <p><b>{r.name}</b>{r.losses > 0 && <span>{r.losses} lost</span>}</p>
            </li>
          ))}
        </ol>
      </div>
      {results.length > 3 && (
        <div className="tape">
          <div>
            {[0, 1].map((n) => (
              <ul key={n} aria-hidden={n === 1}>
                {results.map((r, i) => (
                  <li key={i}><Face src={r.photo} now /><span><b>{r.winner}</b> beat {r.loser}</span></li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      )}
    </>
  )
}
