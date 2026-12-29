import type { Metadata } from 'next'
import { A, Btn, Shell } from '@/components/z/kit'
import { DateSheet } from '@/components/z/Interactive'
import { parseIcs, splitEventsByTime } from '@/lib/api/ics-parser'
import '@/components/z/more.css'

export const revalidate = 900

export const metadata: Metadata = {
  alternates: { canonical: '/calendar' },
  title: 'Calendar - The ZAO',
  description:
    'What is happening in The ZAO - shows, sessions, and events. The community calendar, live on Luma.',
  openGraph: {
    title: 'Calendar - The ZAO',
    description: 'Shows, sessions, and events across The ZAO community.',
    url: 'https://thezao.com/calendar',
    siteName: 'The ZAO',
    type: 'website',
    images: ['https://thezao.com/og-image.png'],
  },
}

const LUMA_CALENDAR = 'https://luma.com/zao'
const LUMA_EMBED = 'https://lu.ma/embed/calendar/cal-jPH4al7AMlXzdNN/events'

const LUMA_ICS = 'https://api.lu.ma/ics/get?entity=calendar&id=cal-jPH4al7AMlXzdNN'

// The Luma embed is a tall empty box when nothing is listed, so it shows only when
// something is. Otherwise the page lists the sessions that just happened.
async function lumaEvents() {
  try {
    const res = await fetch(LUMA_ICS, { signal: AbortSignal.timeout(8000), next: { revalidate: 900 } })
    if (!res.ok) return null
    return splitEventsByTime(parseIcs(await res.text()))
  } catch {
    return null
  }
}

const day = (iso: string) =>
  new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'America/New_York' })

export default async function Calendar() {
  const events = await lumaEvents()
  const past = events && events.upcoming.length === 0 ? events.recent.slice(0, 7) : []

  return (
    <Shell
      name="calendar"
      head={
        <div className="w top">
          <div>
            <h1>What is happening.</h1>
            <p className="lead">
              Shows, sessions and events across the community. The two weekly Fractals are always on. Add them once and every session lands in your calendar.
            </p>
            <div className="bs">
              <Btn href="/zao-fractals.ics">Add the Fractals to your calendar</Btn>
              <Btn href={LUMA_CALENDAR} line>Every event on Luma</Btn>
              <Btn href="https://farcaster.xyz/~/channel/zao" line>Get updates on Farcaster</Btn>
            </div>
          </div>
          <DateSheet />
        </div>
      }
    >
      <section className="light sec luma">
        <div className="w">
          {past.length > 0 ? (
            <div className="lately">
              <h2>Just happened.</h2>
              <ul>
                {past.map((e) => (
                  <li key={e.url ?? e.title + e.start}>
                    <A href={e.url ?? LUMA_CALENDAR}><time dateTime={e.start}>{day(e.start)}</time><b>{e.title}</b></A>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <iframe src={LUMA_EMBED} title="The ZAO events calendar" loading="lazy" allowFullScreen />
          )}
          <ul className="rows">
            <li><A href="/fractal"><b>The Fractal</b><span>Monday 6pm Eastern with Zaal, Tuesday 11am Eastern (6pm CAT) with IMan Afrikah.</span></A></li>
            <li><A href="https://cocconcertz.com"><b>COC Concertz</b><span>The recurring metaverse concert series.</span></A></li>
            <li><A href="https://wavewarz.com"><b>WaveWarZ</b><span>Live-traded music battles.</span></A></li>
            <li><A href="https://zaostock.com"><b>ZAOstock</b><span>Next: Fall 2027, place to be announced.</span></A></li>
          </ul>
        </div>
      </section>
    </Shell>
  )
}
