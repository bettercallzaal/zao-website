import type { Metadata } from 'next'
import { A, Btn, Shell } from '@/components/z/kit'
import { getEditions } from '@/lib/paragraphFeed'
import '@/components/z/more.css'

// There is no post content on this site: every edition below comes from the newsletter's public Paragraph feed and links out to
// Paragraph. If the feed is down the page says so instead of printing a guess.
// This is a proposal: it waits on Zaal and on Brian (design lead).

export const revalidate = 900 // matches REVALIDATE in lib/paragraphFeed.ts; Next needs a literal here

export const metadata: Metadata = {
  title: 'Blog - The ZAO',
  description:
    'The ZAO Newsletter: the daily build log from The ZAO, a decentralized impact network for artists. Every edition is read on Paragraph.',
  alternates: { canonical: '/blog' },
  openGraph: {
    title: 'Blog - The ZAO',
    description: 'The ZAO Newsletter: the daily build log, on Paragraph.',
    url: 'https://thezao.com/blog',
    images: ['https://thezao.com/og-image.png'],
  },
}

const fmt = (iso: string, o: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', ...o }).format(new Date(iso))

export default async function BlogPage() {
  const editions = await getEditions()
  const latest = editions?.[0]
  const earlier = editions?.slice(1, 25) ?? []

  return (
    <Shell
      name="blog"
      head={
        <div className="w top">
          {latest ? (
            <A href={latest.link} className="latest">
              <time dateTime={latest.date}>{fmt(latest.date, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}</time>
              <h1>{latest.title}</h1>
              <p className="lead">{latest.excerpt}</p>
              <span className="b">Read it on Paragraph</span>
            </A>
          ) : (
            <div className="latest">
              <h1>The daily build log.</h1>
              <p className="lead">The newsletter feed did not come in just now. The editions are all on Paragraph.</p>
              <Btn href="https://paragraph.com/@thezao">Open Paragraph</Btn>
            </div>
          )}
        </div>
      }
    >
      <section className="light sec">
        <div className="w past">
          <div>
            <h2>The ZAO Newsletter</h2>
            <p>The daily build log from The ZAO. Every edition is read on Paragraph.</p>
            <Btn href="https://paragraph.com/@thezao">paragraph.com/@thezao</Btn>
          </div>
          {earlier.length > 0 ? (
            <ol className="rows">
              {earlier.map((e) => (
                <li key={e.link}>
                  <A href={e.link}><span>{fmt(e.date, { month: 'short', day: 'numeric' })}</span><b>{e.title}</b></A>
                </li>
              ))}
            </ol>
          ) : (
            <p>No earlier editions to list.</p>
          )}
        </div>
      </section>
    </Shell>
  )
}
