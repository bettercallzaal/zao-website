import type { Metadata } from 'next'
import { A, Btn, End, Shell } from '@/components/z/kit'
import { DateSheet, RoomTable } from '@/components/z/Interactive'
import Pic from '@/components/z/Pic'
import '@/components/z/more.css'

// The ZAO Fractal: the weekly Respect Game, as a page on thezao.com.
// Facts come from ZAODEVZ/ZAOfractal (CLAUDE.md, dao/src/lib/constants.ts).
// No member data on this page: the people with Respect come in a later PR,
// after each of them has had a heads-up.

const AWARDS = [110, 68, 42, 26, 16, 10]

export const metadata: Metadata = {
  alternates: { canonical: '/fractal' },
  title: 'The Fractal - The ZAO',
  description:
    'Every Monday at 6pm Eastern and Tuesday at 11am Eastern (6pm CAT), ZAO members meet in small rooms, share what they built, and rank each other. The rankings mint Respect on Optimism.',
  openGraph: {
    title: 'The Fractal - The ZAO',
    description: 'The weekly Respect Game of The ZAO, Mondays at 6pm Eastern and Tuesdays at 11am Eastern (6pm CAT).',
    url: 'https://thezao.com/fractal',
    siteName: 'The ZAO',
    type: 'website',
    images: ['https://thezao.com/og-image.png'],
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Event',
  name: 'The ZAO Fractal (weekly Respect Game)',
  description:
    'A weekly meeting where ZAO members share their work in rooms of up to six and rank each other. Rankings mint Respect on Optimism.',
  eventSchedule: [
    {
      '@type': 'Schedule',
      repeatFrequency: 'P1W',
      byDay: 'https://schema.org/Monday',
      startTime: '18:00',
      scheduleTimezone: 'America/New_York',
    },
    {
      '@type': 'Schedule',
      repeatFrequency: 'P1W',
      byDay: 'https://schema.org/Tuesday',
      startTime: '18:00',
      scheduleTimezone: 'Africa/Lusaka',
    },
  ],
  eventAttendanceMode: 'https://schema.org/OnlineEventAttendanceMode',
  location: { '@type': 'VirtualLocation', url: 'https://discord.thezao.com' },
  organizer: { '@type': 'Organization', name: 'The ZAO', url: 'https://thezao.com' },
}

export default function Fractal() {
  return (
    <Shell
      name="fractal"
      head={
        <>
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
          <div className="w top">
            <div>
              <h1>Two rooms a week. Show what you built.</h1>
              <p className="lead">
                The Fractal is the weekly Respect Game of The ZAO. Members meet in small rooms, share what they worked on and
                rank each other. Those rankings mint Respect on Optimism, and Respect is the vote in how The ZAO is run.
              </p>
              <ul className="hosts">
                <li><Pic src="/members/bettercallzaal-face.jpg" alt="" width={144} height={144} sizes="72px" eager /><p><b>Monday, 6pm Eastern</b><span>Hosted by Zaal</span></p></li>
                <li><Pic src="/members/iman-afrikah-face.jpg" alt="" width={144} height={144} sizes="72px" eager /><p><b>Tuesday, 11am Eastern (6pm CAT)</b><span>Hosted by IMan Afrikah</span></p></li>
              </ul>
              <div className="bs">
                <Btn href="https://discord.thezao.com">Join on Discord</Btn>
                <Btn href="/zao-fractals.ics" line>Add to your calendar</Btn>
              </div>
            </div>
            <RoomTable />
          </div>
        </>
      }
    >
      <section className="light sec how">
        <div className="w">
          <h2>How a session works.</h2>
          <ol>
            <li><h3>Sit down</h3><p>Everyone who shows up is split into breakout rooms of up to six people.</p></li>
            <li><h3>Share</h3><p>Each person gets a few minutes on what they did for The ZAO and for their own work since the last session.</p></li>
            <li><h3>Rank</h3><p>The room agrees on a ranking from first to sixth.</p></li>
            <li><h3>Mint</h3><p>The rankings are submitted and minted onchain. Every rank earns, so showing up and sharing always counts.</p></li>
          </ol>
          <p className="fine">
            The awards, {AWARDS.join(', ')}, follow a doubled Fibonacci scale. A room of fewer than six uses the top awards
            only. Respect cannot be bought, sold or sent: it is a record of contribution, held on Optimism, and it weighs your
            vote on proposals.
          </p>
        </div>
      </section>
      <section className="deep sec">
        <div className="w">
          <DateSheet />
          <div>
            <h2>Every week since 2024.</h2>
            <p>The full record is public. Read how it works, or check every run of the game yourself.</p>
            <ul className="rows">
              <li><A href="https://fractal.thezao.com"><b>fractal.thezao.com</b><span>The whitepaper and the research behind fractal democracy</span></A></li>
              <li><A href="https://fractal.thezao.com/runs"><b>Every onchain run</b><span>Each game, as it was settled</span></A></li>
              <li><A href="/zao-leaderboard"><b>Leaderboard</b><span>How standing adds up</span></A></li>
            </ul>
          </div>
        </div>
      </section>
      <End title="Your seat is open.">
        <Btn href="https://discord.thezao.com">Join on Discord</Btn>
        <Btn href="/papers" line>Read the whitepaper</Btn>
      </End>
    </Shell>
  )
}
