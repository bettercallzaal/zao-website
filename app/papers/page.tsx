import type { Metadata } from 'next'
import { A, Btn, End, Shell } from '@/components/z/kit'
import { WHITEPAPER, chapterUrl } from '@/lib/papers'
import { TryToBuy } from './TryToBuy'
import './papers.css'

export const metadata: Metadata = {
  alternates: { canonical: '/papers' },
  title: 'Papers - The ZAO',
  description:
    'The ZAO Fractal Whitepaper: earned governance, verified on-chain. Read the full paper and its twelve chapters - the theory, the mechanics, and the on-chain architecture behind a vote you earn, not buy.',
  openGraph: {
    title: 'Papers - The ZAO',
    description: 'The ZAO Fractal Whitepaper - earned governance, verified on-chain.',
    url: 'https://thezao.com/papers',
    siteName: 'The ZAO',
    type: 'website',
    images: ['https://thezao.com/og-image.png'],
  },
}

const tidy = (s: string) => s.replace(' - ', ': ')

export default function Papers() {
  return (
    <Shell
      name="papers"
      head={
        <div className="w open">
          <div>
            <h1>A vote is something you <em>earn</em>, not something you buy.</h1>
            <p>
              That is the core of The ZAO. The whitepaper argues it in full: the theory, the mechanics and the verifiable
              on-chain architecture.
            </p>
            <div className="bs">
              <Btn href={WHITEPAPER.readUrl}>Read the full whitepaper</Btn>
              <a className="b o" href="#chapters">See the {WHITEPAPER.chapters.length} chapters</a>
            </div>
          </div>
          <a className="cv" href={WHITEPAPER.readUrl} target="_blank" rel="noopener noreferrer" aria-label={`Read ${WHITEPAPER.title}`}>
            <div className="p3" />
            <div className="p2" />
            <div className="p1">
              <b>{WHITEPAPER.title}</b>
              <div className="ring" aria-hidden="true"><i /><i /><i /><i /><i /><i /></div>
              <small><span>{WHITEPAPER.subtitle}</span><span>{WHITEPAPER.version}</span></small>
            </div>
          </a>
        </div>
      }
    >
      <section className="arg">
        <div className="w">
          <div className="no">
            <h2>Tokens are capital. Capital is voting power.</h2>
            <p>
              In most decentralized organizations a vote is something you buy, and governance drifts toward whoever holds
              the most.
            </p>
          </div>
          <div>
            <h2>Contribution is standing.</h2>
            <p>
              Here members rank each other’s contribution in small circles every week. Those rankings mint Respect, a
              reputation that cannot be bought, sold or transferred.
            </p>
          </div>
          <TryToBuy />
        </div>
      </section>

      <section className="week sec">
        <div className="w">
          <h2>How it holds up on-chain.</h2>
          <div><h3>Respect</h3><p>Soulbound. It records what you did, so it stays with you.</p></div>
          <div><h3>ORDAO</h3><p>Governance runs on an optimistic, Respect-weighted system on Optimism.</p></div>
          <div><h3>Open to anyone</h3><p>Every award and every vote is verifiable on-chain.</p></div>
        </div>
      </section>

      <section className="ch sec" id="chapters">
        <div className="w">
          <h2>Twelve chapters. Start anywhere.</h2>
          <ol>
            {WHITEPAPER.chapters.map((c) => (
              <li key={c.n}>
                <A href={chapterUrl(c.slug)}>
                  <i>{c.n}</i>
                  <b>{tidy(c.title)}</b>
                  <span>{tidy(c.blurb)}</span>
                </A>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <End title="See the vote being earned.">
        <Btn href="/zao-leaderboard">How Respect works</Btn>
        <Btn href="https://luma.com/zao" line>Join the next room</Btn>
      </End>
    </Shell>
  )
}
