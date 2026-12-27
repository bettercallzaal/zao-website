import type { Metadata } from 'next'
import Pic from '@/components/z/Pic'
import { A, Btn, End, Shell } from '@/components/z/kit'
import { PRESS_COVERAGE, PRESS_EVENTS, PRESS_TALKS, type ProofItem } from '@/lib/press'
import '@/components/z/more.css'

export const metadata: Metadata = {
  alternates: { canonical: '/press' },
  title: 'Press - The ZAO',
  description: 'Events, coverage and talks from The ZAO. Every line links to the recording, the page or the show that proves it.',
  openGraph: {
    title: 'Press - The ZAO',
    description: 'Events, coverage and talks from The ZAO, each with its proof.',
    url: 'https://thezao.com/press',
    siteName: 'The ZAO',
    type: 'website',
    images: ['https://thezao.com/og-image.png'],
  },
}

const day = (date: string) =>
  new Date(`${date}T12:00:00Z`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' })

function Proof({ title, items }: { title: string; items: ProofItem[] }) {
  return (
    <section className="proof">
      <div className="w">
        <h2>{title}</h2>
        <ul className="rows">
          {[...items].sort((a, b) => b.date.localeCompare(a.date)).map((i) => (
            <li key={i.href}>
              <A href={i.href}>
                <time dateTime={i.date}>{day(i.date)}<em>{i.date.slice(0, 4)}</em></time>
                <b>{i.title}</b>
                <span>{i.where}</span>
              </A>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default function Press() {
  return (
    <Shell
      name="press"
      head={
        <div className="w top">
          <div>
            <h1>Don’t take our word for it.</h1>
            <p className="lead">Every line on this page links to the recording, the page or the show that proves it.</p>
          </div>
          <div className="wall" aria-hidden="true">
            <Pic src="/home/chella.webp" alt="" width={900} height={506} sizes="420px" priority />
            <Pic src="/home/battle.webp" alt="" width={760} height={760} sizes="300px" priority />
          </div>
        </div>
      }
    >
      <Proof title="Where we have played" items={PRESS_EVENTS} />
      <Proof title="Where we have been featured" items={PRESS_COVERAGE} />
      <Proof title="Where we have spoken" items={PRESS_TALKS} />
      <End title="Writing about us?" text="Names, boilerplate and colours are ready to copy.">
        <Btn href="/brand">The brand page</Btn>
        <Btn href="https://x.com/TheZAODAO" line>X @TheZAODAO</Btn>
      </End>
    </Shell>
  )
}
