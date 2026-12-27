import type { Metadata } from 'next'
import type { CSSProperties } from 'react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Btn, End, Shell, ext } from '@/components/z/kit'
import { groundFor } from '@/lib/art'
import { MEMBERS } from '@/lib/members'
import { getFarcasterUsers } from '@/lib/neynar'
import { getMember } from '@/lib/webflowMembers'
import '@/components/z/profile.css'

// Only the registered members render; everything else 404s.
export const dynamicParams = false
export const revalidate = 86400 // refresh Farcaster data daily

export function generateStaticParams() {
  return MEMBERS.map((m) => ({ handle: m.handle }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ handle: string }>
}): Promise<Metadata> {
  const { handle } = await params
  const m = MEMBERS.find((x) => x.handle === handle)
  if (!m) return {}
  // Without its own canonical a page inherits the root layout's '/', which tells
  // search engines it is a copy of the home page. "Living Profile" keeps the title
  // apart from the same member's /community/<slug> page (hurric4n3ike).
  return {
    title: `${m.name} - Living Profile - The ZAO`,
    description: `${m.name} - ${m.role} in The ZAO. A living profile of their work in the community.`,
    alternates: { canonical: `/${m.handle}` },
    openGraph: {
      title: `${m.name} - Living Profile - The ZAO`,
      description: `${m.name} - ${m.role} in The ZAO.`,
      url: `https://thezao.com/${m.handle}`,
      siteName: 'The ZAO',
      type: 'profile',
    images: ['https://thezao.com/og-image.png'],
    },
  }
}

export default async function MemberProfile({
  params,
}: {
  params: Promise<{ handle: string }>
}) {
  const { handle } = await params
  const m = MEMBERS.find((x) => x.handle === handle)
  if (!m) notFound()

  const users = await getFarcasterUsers([m.fid])
  const fc = users[m.fid]
  const name = fc?.display_name || m.name
  // Their Farcaster picture, or their own photo from the community page, or The ZAO's logo.
  const pfp = fc?.pfp_url || getMember(m.handle)?.photo || '/zao-logo-512.png'
  const bio = fc?.bio || ''
  const followers = fc?.follower_count || 0
  const { c, d } = groundFor(m.handle)

  return (
    <Shell
      name="living"
      head={
        <div className="wrap" style={{ '--c': c, '--d': d } as CSSProperties}>
          <div className="w top">
            <figure>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={pfp} alt={name} />
            </figure>
            <div>
              <h1>{name}</h1>
              <p className="lead">
                {m.role}
                {followers > 0 && `. ${followers.toLocaleString('en-US')} followers`}
              </p>
              <div className="bs"><a className="b" href={`https://farcaster.xyz/${m.handle}`} {...ext}>@{m.handle} on Farcaster</a></div>
            </div>
          </div>
        </div>
      }
    >
      <section className="light sec note">
        <div className="w">
          <h2>{name} in The ZAO</h2>
          <div>
            {m.note ? (
              m.note.split('\n\n').map((para, i) => <p key={i}>{para}</p>)
            ) : (
              <p>
                A ZAO community member and Fractal Respect earner. This is a living profile: it is republished each quarter
                with the newest work {name} has shipped in the community. The next update fills in the shows, releases and
                contributions in full.
              </p>
            )}
            {bio && (
              <blockquote>
                <p>{bio}</p>
                <cite>In their words, on Farcaster</cite>
              </blockquote>
            )}
          </div>
        </div>
      </section>
      <section className="sec others">
        <div className="w">
          <h2>More of the people.</h2>
          <ul className="rows">
            <li><Link href="/zaal"><b>Zaal Panthaki</b><span>Founder of The ZAO</span></Link></li>
            <li><Link href="/community/iman-afrikah"><b>IMan Afrikah</b><span>Leads all of ZAO CreatorZ</span></Link></li>
            {MEMBERS.filter((x) => x.handle !== m.handle).map((x) => (
              <li key={x.handle}><Link href={`/${x.handle}`}><b>{x.name}</b><span>{x.role}</span></Link></li>
            ))}
          </ul>
        </div>
      </section>
      <End title="Earn your own place here.">
        <Btn href="/fractal">How the Fractal works</Btn>
        <Btn href="/community" line>Meet the community</Btn>
      </End>
    </Shell>
  )
}
