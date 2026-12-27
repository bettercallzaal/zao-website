import type { Metadata } from 'next'
import Pic from '@/components/z/Pic'
import { Btn, Shell } from '@/components/z/kit'
import { CUTS, cutSrc } from '@/lib/art'
import '@/components/z/more.css'

// A ZAO 404 instead of the bare Next.js one. Matters once thezao.com moves off Webflow: old
// links people saved will land here, so it points them to the pages most people want.
export const metadata: Metadata = { title: 'Page not found - The ZAO' }

export default function NotFound() {
  const cut = CUTS['clejan']
  return (
    <Shell
      name="lost"
      head={
        <div className="w top">
          <div>
            <h1>This page moved or never existed.</h1>
            <p className="lead">The ZAO has a new home. Here is where most people are headed.</p>
            <div className="bs">
              <Btn href="/">Home</Btn>
              <Btn href="/community" line>The artists and builders</Btn>
              <Btn href="/calendar" line>Calendar</Btn>
              <Btn href="/zao-token" line>$ZAO</Btn>
              <Btn href="/links" line>All links</Btn>
            </div>
          </div>
          <Pic src={cutSrc('clejan')} alt="" width={cut.w} height={cut.h} sizes="480px" priority />
        </div>
      }
    />
  )
}
