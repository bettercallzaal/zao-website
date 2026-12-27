import type { Metadata } from 'next'
import type { CSSProperties } from 'react'
import Pic, { Whole } from '@/components/z/Pic'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Shell, ext } from '@/components/z/kit'
import { CUTS, cutSrc, groundFor } from '@/lib/art'
import { WEBFLOW_MEMBERS, categorySlug } from '@/lib/webflowMembers'
import { WEBFLOW_DROPS, hasDrops } from '@/lib/webflowDrops'
import { ORIGINS, activityFor } from '@/lib/communityActivity'
import '@/components/z/people.css'

// Only the public carried-over profiles render (drafts redirect, see next.config.ts); everything else 404s.
export const dynamicParams = false

// dd9 #18: a bio line that is a bare URL or a stub ("management -") is not a description, and
// search results cut long ones, so fall back to a plain sentence and trim at a word boundary.
function memberDescription(name: string, bio: string | undefined): string {
  const fallback = `${name} is part of The ZAO community.`
  const text = bio?.trim() ?? ''
  if (text.length < 20 || /^https?:\/\/\S+$/i.test(text) || /^[\w.-]+\.[a-z]{2,}(\/\S*)?$/i.test(text) || /[-:]$/.test(text)) {
    return fallback
  }
  if (text.length <= 160) return text
  const cut = text.slice(0, 157)
  return `${cut.slice(0, cut.lastIndexOf(' ') > 100 ? cut.lastIndexOf(' ') : 157).replace(/[\s,;:.-]+$/, '')}...`
}

export function generateStaticParams() {
  return WEBFLOW_MEMBERS.map((m) => ({ slug: m.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const m = WEBFLOW_MEMBERS.find((x) => x.slug === slug)
  if (!m) return {}
  const description = memberDescription(m.name, m.bio[0])
  return {
    alternates: { canonical: `/community/${m.slug}` },
    title: `${m.name} - The ZAO`,
    description,
    openGraph: {
      title: `${m.name} - The ZAO`,
      description,
      url: `https://thezao.com/community/${m.slug}`,
      siteName: 'The ZAO',
      type: 'profile',
      images: [{ url: m.photo }],
    },
  }
}

const bare = (url: string) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')

export default async function CommunityProfile({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const i = WEBFLOW_MEMBERS.findIndex((x) => x.slug === slug)
  if (i < 0) notFound()
  const m = WEBFLOW_MEMBERS[i]
  const next = [1, 2, 3, 4].map((n) => WEBFLOW_MEMBERS[(i + n) % WEBFLOW_MEMBERS.length])
  const cut = CUTS[m.slug]
  const { c, d } = groundFor(m.slug)
  // Public: where the member came in, nothing more. Battle counts, last battle and shows played
  // are the gated detail (Zaal, 13 Dec 2026: "the fractal tokens unlock the thezao.com community
  // page detail"), served only by /api/gate.
  const from = ORIGINS.filter((o) => activityFor(m.slug).origins.includes(o.key) && o.key !== 'friends')
    .map((o) => o.title)
    .join(', ')
  const longest = Math.max(...m.name.split(/\s+/).map((x) => x.length))

  return (
    <Shell
      name="member"
      head={
        <div className="poster" style={{ '--c': c, '--d': d } as CSSProperties}>
          <div className="w">
            <div className="say">
              <Link href="/community" className="u">All artists</Link>
              <h1 style={{ '--n': Math.max(longest, 6) } as CSSProperties}>{m.name}</h1>
              <p>
                {m.category && <Link className="u" href={`/artist-category/${categorySlug(m.category)}`}>{m.category}</Link>}
                {from && <span>Came in through {from}</span>}
              </p>
              <div className="bs">
                {m.website && <a className="b" href={m.website} {...ext}>{bare(m.website)}</a>}
                {hasDrops(m.slug) && <Link className="b o" href="/music-releases">{WEBFLOW_DROPS.length} releases</Link>}
              </div>
            </div>
            <figure className={cut ? 'cut' : 'pic'}>
              {cut ? (
                <Pic src={cutSrc(m.slug)} alt={m.name} width={cut.w} height={cut.h} sizes="(min-width: 901px) 520px, 90vw" priority />
              ) : (
                <Pic src={m.photo} alt={m.name} width={480} height={480} sizes="(min-width: 901px) 400px, 90vw" priority />
              )}
              {m.photoCredit && (
                <figcaption>
                  Photo: {m.photoCredit.by} (<a className="u" href={m.photoCredit.url} {...ext}>{m.photoCredit.source}</a>)
                </figcaption>
              )}
            </figure>
          </div>
        </div>
      }
    >
      {(m.bio.length > 0 || m.socials.length > 0) && (
        <section className="light sec bio">
          <div className="w">
            <div className="txt">
              {m.bio.map((paragraph, k) => <p key={k}>{paragraph}</p>)}
            </div>
            {m.socials.length > 0 && (
              <div className="soc">
                <h2>Listen and follow</h2>
                <ul className="rows">
                  {m.socials.map((s) => (
                    <li key={s.url}><a href={s.url} {...ext}><b>{s.label}</b></a></li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>
      )}
      <section className="next sec">
        <div className="w">
          <h2>Meet someone else.</h2>
          <ul>
            {next.map((x) => (
              <li key={x.slug}>
                <Link href={`/community/${x.slug}`}>
                  <Whole square src={x.photo} alt="" width={480} height={480} sizes="(min-width: 901px) 270px, 45vw" />
                  <b>{x.name}</b>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </Shell>
  )
}
