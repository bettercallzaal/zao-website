import type { Metadata } from 'next'
import Pic from '@/components/z/Pic'
import Link from 'next/link'
import { Btn, End, Shell } from '@/components/z/kit'
import { CommunityDirectory } from '@/components/CommunityDirectory'
import { CUTS, LINE, cutSrc } from '@/lib/art'
import { WEBFLOW_MEMBERS } from '@/lib/webflowMembers'
import { publicOrigins } from '@/lib/communityDetail'
import '@/components/z/people.css'

export const metadata: Metadata = {
  alternates: { canonical: '/community' },
  title: 'Community - The ZAO',
  description:
    'The ZAO is a decentralized impact network - artists, builders, and creators who ship together and own their work. Meet some of the community and find the door in.',
  openGraph: {
    title: 'Community - The ZAO',
    description: 'Artists, builders, and creators who ship together and own their work.',
    url: 'https://thezao.com/community',
    siteName: 'The ZAO',
    type: 'website',
    images: ['https://thezao.com/og-image.png'],
  },
}

// The group photo, left to right. Heights differ the way people do.
// Seven, so that every one of them stands whole on the first screen. Everyone else is in the directory below.
const GROUP: [string, number][] = [
  ['losi', 84], ['nessytherilla', 100], ['clejan', 98], ['timi-wale-lomo', 90],
  ['cristal-maze', 97], ['brook-x-koda', 92], ['jango-uu', 96],
]

export default function Community() {
  return (
    <Shell
      name="community"
      head={
        <>
          <div className="w top">
            <h1>A home for artists and builders.</h1>
            <p className="lead">
              The ZAO is community first. Everything we build, the tools, the events, the music, serves the same idea:
              artists and creators who own their work and grow on their own terms.
            </p>
          </div>
          <div className="group">
            {GROUP.map(([slug, h], i) => (
              <Link key={slug} href={`/community/${slug}`} style={{ height: `${h}%`, zIndex: i % 2 ? 1 : 2 }}>
                <Pic src={cutSrc(slug)} alt="" width={CUTS[slug].w} height={CUTS[slug].h} sizes="380px" priority={i < 6} eager />
                <b>{LINE.find((l) => l.slug === slug)?.name}</b>
              </Link>
            ))}
          </div>
        </>
      }
    >
      <section className="light sec">
        <div className="w">
          <div className="intro">
            <h2>{WEBFLOW_MEMBERS.length} members, in their own words.</h2>
            <p>
              The community is bigger than any one list. Members holding OG Respect or ZOR can sign in to order it by who
              is most active and filter by role and activity.
            </p>
          </div>
          <CommunityDirectory
            members={WEBFLOW_MEMBERS}
            origins={publicOrigins(WEBFLOW_MEMBERS.map((m) => m.slug))}
          />
        </div>
      </section>

      <section className="how sec">
        <div className="w">
          <h2>A label and an incubator at once.</h2>
          <p>
            The ZAO runs in the open. Members prototype projects side by side, and when something is ready it graduates:
            its own home, its own users.
          </p>
          <p>
            Governance is earned, not bought. Every week the community meets, shares what it worked on and earns Respect
            through participation. Show up consistently and your voice grows.
          </p>
        </div>
      </section>

      <End title="Find the door in." text="If you make music, build tools or just want to be part of it, you are welcome. The door is open.">
        <Btn href="https://farcaster.xyz/~/channel/zao">Join on Farcaster</Btn>
        <Btn href="https://paragraph.com/@thezao" line>Read the newsletter</Btn>
      </End>
    </Shell>
  )
}
