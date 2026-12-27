'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

// Progressive enhancement: adds the reveal class via JS, so no-JS visitors
// always see everything. Skips the first section so the above-fold hero
// never hides. Respects prefers-reduced-motion (handled in CSS).
export function Reveal() {
  // Runs again on every page, not only the first one opened.
  const path = usePathname()
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const sections = Array.from(document.querySelectorAll('main section')).slice(1)
    sections.forEach((el) => el.classList.add('zao-reveal'))
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('zao-in')
            io.unobserve(entry.target)
          }
        })
      },
      // A share of the section's height would never be reached on a very tall one on a phone.
      { rootMargin: '0px 0px -60px 0px' },
    )
    sections.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [path])

  return null
}
