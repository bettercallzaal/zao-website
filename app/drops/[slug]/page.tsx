import type { Metadata } from 'next'
import Pic, { Whole } from '@/components/z/Pic'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Shell, ext } from '@/components/z/kit'
import { WEBFLOW_DROPS, dropBySlug } from '@/lib/webflowDrops'
import '@/components/z/music.css'

// Only the 17 carried-over releases render; everything else 404s. This matters
// more than usual here: before the port these paths were redirects, and a
// catch-all would have quietly turned every mistyped /drops/* URL into a 200.
export const dynamicParams = false

export function generateStaticParams() {
  return WEBFLOW_DROPS.map((d) => ({ slug: d.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const d = dropBySlug(slug)
  if (!d) return {}
  const description =
    d.body[0] ?? `${d.title} - a release by Jango UU, ${d.date}.`
  return {
    alternates: { canonical: `/drops/${d.slug}` },
    title: `${d.title} - Jango UU - The ZAO`,
    description,
    openGraph: {
      title: `${d.title} - Jango UU`,
      description,
      url: `https://thezao.com/drops/${d.slug}`,
      siteName: 'The ZAO',
      type: 'article',
      images: [{ url: d.cover }],
    },
  }
}

export default async function DropPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const d = dropBySlug(slug)
  if (!d) notFound()
  const i = WEBFLOW_DROPS.indexOf(d)
  const others = [1, 2, 3, 4].map((n) => WEBFLOW_DROPS[(i + n) % WEBFLOW_DROPS.length])

  return (
    <Shell
      name="drop"
      head={
        <>
          <Pic className="wash" src={d.cover} alt="" width={512} height={512} sizes="100vw" />
          <div className="w top">
            <div className="sleeve big">
              <i aria-hidden="true" />
              <Whole square src={d.cover} alt={`${d.title} cover`} width={512} height={512} sizes="(min-width: 901px) 380px, 70vw" priority />
            </div>
            <div>
              <Link className="u" href="/music-releases">All releases</Link>
              <h1>{d.title}</h1>
              <p className="lead">
                <Link className="u" href="/community/jango-uu">Jango UU</Link>, {d.date}{d.category && `, ${d.category}`}
              </p>
              {d.links.length > 0 && (
                <div className="bs">
                  {d.links.map((l, k) => <a key={l.url} className={k ? 'b o' : 'b'} href={l.url} {...ext}>{l.platform}</a>)}
                </div>
              )}
            </div>
          </div>
        </>
      }
    >
      {d.body.length > 0 && (
        <section className="light sec words">
          <div className="w">{d.body.map((paragraph, k) => <p key={k}>{paragraph}</p>)}</div>
        </section>
      )}
      <section className="crate">
        <div className="w">
          <h2>Next</h2>
          <ul>
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`/drops/${o.slug}`}>
                  <span className="sleeve"><i aria-hidden="true" /><Whole square src={o.cover} alt="" width={512} height={512} sizes="(min-width: 901px) 220px, 44vw" /></span>
                  <b>{o.title}</b>
                  <span>{o.date}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </Shell>
  )
}
