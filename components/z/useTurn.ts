'use client'

import { useEffect, useMemo, useRef, useState } from 'react'

/** Moves a highlight along by itself while it is on screen. Pointing, tapping or tabbing in holds it;
 *  with reduced motion it stays where it is. */
export function useTurn<T extends HTMLElement>(count: number, ms: number) {
  const ref = useRef<T>(null)
  const held = useRef(false)
  const [on, setOn] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el || count < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let seen = false
    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting
    }, { threshold: 0.2 })
    io.observe(el)
    const t = setInterval(() => {
      if (seen && !held.current && !document.hidden) setOn((n) => (n + 1) % count)
    }, ms)
    return () => {
      io.disconnect()
      clearInterval(t)
    }
  }, [count, ms])

  const hold = useMemo(() => {
    const stop = () => {
      held.current = true
    }
    const go = () => {
      held.current = false
    }
    return { onMouseEnter: stop, onTouchStart: stop, onFocus: stop, onMouseLeave: go, onBlur: go }
  }, [])
  return { ref, on, setOn, hold }
}
