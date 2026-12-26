'use client'

import { useState, type CSSProperties, type ReactNode } from 'react'

export type HomeDoor = {
  name: string
  what: string
  href: string
  signal?: string
  live?: boolean
  color: string
  face: ReactNode
  inside: ReactNode
  picture?: boolean
  shut?: boolean
}

// The doors, and the sign above them. Reaching for a door (mouse or keyboard) puts its line on
// the sign; plain links underneath, so it all works without script.
export function HomeDoors({ ground, upper, children }: { ground: HomeDoor[]; upper: HomeDoor[]; children: ReactNode }) {
  const [at, setAt] = useState<HomeDoor | null>(null)
  let order = 0

  const door = (d: HomeDoor) => (
    <li key={d.name}>
      <a
        className={`door${d.picture ? ' pic' : ''}${d.shut ? ' shut' : ''}`}
        style={{ '--n': order++ } as CSSProperties}
        href={d.href}
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setAt(d)}
        onMouseLeave={() => setAt(null)}
        onFocus={() => setAt(d)}
        onBlur={() => setAt(null)}
      >
        <span className="arch" aria-hidden="true">
          <span className="in">{d.inside}</span>
          <span className="leaf" style={{ '--c': d.color } as CSSProperties}>{d.face}</span>
        </span>
        <span className="nm">
          {d.live && <i aria-hidden="true" />}
          {d.name}
        </span>
        <span className="wh">
          {d.what} {d.signal}
        </span>
      </a>
    </li>
  )

  return (
    <>
      <div className="sky">
        <h1>Walk in.</h1>
        <p className="sign">
          {at ? (
            <>
              <b>{at.name}</b>
              {at.what}
              {at.signal && <u>{at.signal}</u>}
            </>
          ) : (
            children
          )}
        </p>
      </div>
      <div className="house">
        <ul className="floor g">{ground.map(door)}</ul>
        <ul className="floor">{upper.map(door)}</ul>
      </div>
    </>
  )
}
