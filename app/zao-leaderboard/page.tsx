import type { Metadata } from 'next'
import { Btn, End, Shell } from '@/components/z/kit'
import { TwelveWeeks } from '@/components/z/Interactive'
import '@/components/z/more.css'

export const metadata: Metadata = {
  alternates: { canonical: '/zao-leaderboard' },
  title: 'Leaderboard - The ZAO',
  description:
    'Contribution in The ZAO is measured by Respect - an onchain reputation earned through weekly participation, not bought. How the leaderboard works and how to climb it.',
  openGraph: {
    title: 'Leaderboard - The ZAO',
    description: 'Respect is earned, not bought. How contribution is measured in The ZAO.',
    url: 'https://thezao.com/zao-leaderboard',
    siteName: 'The ZAO',
    type: 'website',
    images: ['https://thezao.com/og-image.png'],
  },
}

export default function Leaderboard() {
  return (
    <Shell
      name="board"
      head={
        <div className="w top">
          <div>
            <h1>Respect is earned, not bought.</h1>
            <p className="lead">
              Standing in The ZAO is a reputation earned through showing up and contributing, recorded onchain. This is how it
              grows.
            </p>
          </div>
          <TwelveWeeks />
        </div>
      }
    >
      <section className="light sec pair">
        <div className="w">
          <div>
            <h2>Ranked by the people in the room.</h2>
            <p>
              Every week the community meets and members share what they worked on. In small groups, people rank each other on
              who contributed most. Those rankings mint Respect onchain. Show up consistently, do the work, and your Respect
              grows, and with it your voice in how The ZAO is run.
            </p>
          </div>
          <div>
            <h2>It stays with you.</h2>
            <p>
              Respect is non-transferable. You cannot sell it or send it: it is a record of contribution, not a currency. That
              is the point, reputation that cannot be bought.
            </p>
          </div>
        </div>
      </section>
      <section className="where2">
        <div className="w">
          <div>
            <h2>Where the standings live.</h2>
            <p>
              The standings are settled onchain and in the weekly sessions. The most reliable way to see where things stand,
              and to start earning, is to show up to a session and follow along in the community.
            </p>
          </div>
          <div>
            <p>
              The fractal has its own site, with how the weekly meeting works, the whitepaper and the research behind Respect.
            </p>
            <Btn href="https://fractal.thezao.com">Read how the fractal works</Btn>
          </div>
        </div>
      </section>
      <End title="Start earning." text="The door is open. Come to a session and share what you are building.">
        <Btn href="https://farcaster.xyz/~/channel/zao">Join on Farcaster</Btn>
        <Btn href="/calendar" line>See the calendar</Btn>
      </End>
    </Shell>
  )
}
