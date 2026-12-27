import type { Metadata } from 'next'
import { A, Btn, End, Shell } from '@/components/z/kit'
import '@/components/z/more.css'

export const metadata: Metadata = {
  alternates: { canonical: '/zao-token' },
  title: 'Token - The ZAO',
  description:
    'The ZAO is community-first, not token-first. Standing is earned through Respect, not bought. How value and contribution work across the ecosystem.',
  openGraph: {
    title: 'Token - The ZAO',
    description: 'Community-first, not token-first. How value and contribution work in The ZAO.',
    url: 'https://thezao.com/zao-token',
    siteName: 'The ZAO',
    type: 'website',
    images: ['https://thezao.com/og-image.png'],
  },
}

export default function Token() {
  return (
    <Shell
      name="token"
      head={
        <div className="w top">
          <h1>Community first, not token first.</h1>
          <p className="lead">The community and the work come before any token. Standing is earned, not purchased.</p>
        </div>
      }
    >
      <section className="split">
        <div className="res">
          <div>
            <h2>Respect</h2>
            <p>
              An onchain reputation earned by showing up and contributing, ranked by peers each week. It is how you earn a
              voice in how The ZAO is run.
            </p>
            <dl>
              <div><dt>How you get it</dt><dd>Earned, every week</dd></div>
              <div><dt>Can it be bought or sold?</dt><dd>No</dd></div>
              <div><dt>What it does</dt><dd>Weighs your vote</dd></div>
            </dl>
            <Btn href="/zao-leaderboard">See how Respect works</Btn>
          </div>
        </div>
        <div className="zab">
          <div>
            <h2>ZABAL</h2>
            <p>
              The ecosystem token, on Base. It is closely linked to The ZAO and tied to the ZABAL Gamez builder program.
            </p>
            <dl>
              <div><dt>How you get it</dt><dd>Tradable, on Base</dd></div>
              <div><dt>Can it be bought or sold?</dt><dd>Yes</dd></div>
              <div><dt>What it does</dt><dd>The ecosystem token, distinct from Respect</dd></div>
            </dl>
            <Btn href="https://zabalgamez.com" line>See ZABAL Gamez</Btn>
          </div>
        </div>
      </section>
      <section className="slides sec">
        <div className="w">
          <div className="t">
            <h2>The ZAO Fractal, in slides.</h2>
            <p>
              The full walkthrough of how earned governance actually works.{' '}
              <A className="u" href="https://www.canva.com/design/DAGJEYekuOI/ZvdyNadI2tWagbIjZuzx0g/view">Open the full presentation</A>
            </p>
          </div>
          <iframe
            loading="lazy"
            title="The ZAO Fractal presentation"
            src="https://www.canva.com/design/DAGJEYekuOI/ZvdyNadI2tWagbIjZuzx0g/view?embed"
            allowFullScreen
          />
        </div>
      </section>
      <End title="Earn your standing." text="The way in is the same as it has always been: show up, build and contribute.">
        <Btn href="/zao-leaderboard">How Respect works</Btn>
        <Btn href="https://farcaster.xyz/~/channel/zao" line>Join on Farcaster</Btn>
      </End>
    </Shell>
  )
}
