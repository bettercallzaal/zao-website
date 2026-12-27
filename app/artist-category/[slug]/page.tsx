import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Btn, End, Shell } from '@/components/z/kit'
import { MemberCard } from '@/components/MemberCard'
import { ARTIST_CATEGORIES } from '@/lib/webflowMembers'
import '@/components/z/people.css'

// These paths existed on the Webflow site and are live today. They are rebuilt
// here so inbound links keep resolving after the switch instead of 404ing.
export const dynamicParams = false

export function generateStaticParams() {
  return ARTIST_CATEGORIES.map((c) => ({ slug: c.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const category = ARTIST_CATEGORIES.find((c) => c.slug === slug)
  if (!category) return {}
  const description = `${category.members.length} ${category.name} ${
    category.members.length === 1 ? 'member' : 'members'
  } of The ZAO.`
  return {
    alternates: { canonical: `/artist-category/${category.slug}` },
    title: `${category.name} - The ZAO`,
    description,
    openGraph: {
      title: `${category.name} - The ZAO`,
      description,
      url: `https://thezao.com/artist-category/${category.slug}`,
      siteName: 'The ZAO',
      type: 'website',
      images: ['https://thezao.com/og-image.png'],
    },
  }
}

export default async function ArtistCategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const category = ARTIST_CATEGORIES.find((c) => c.slug === slug)
  if (!category) notFound()
  const n = category.members.length

  return (
    <Shell
      name="category"
      head={
        <div className="w top">
          <h1>{category.name}</h1>
          <p className="lead">{n} {n === 1 ? 'member' : 'members'} of The ZAO.</p>
          <nav aria-label="Other roles">
            {ARTIST_CATEGORIES.map((c) => (
              <Link key={c.slug} href={`/artist-category/${c.slug}`} aria-current={c.slug === slug ? 'page' : undefined}>
                {c.name} <span>{c.members.length}</span>
              </Link>
            ))}
          </nav>
        </div>
      }
    >
      <section className="light sec">
        <div className="w">
          <div className="tiles">
            {category.members.map((member) => <MemberCard key={member.slug} member={member} />)}
          </div>
        </div>
      </section>
      <End title="See everyone.">
        <Btn href="/community">The whole community</Btn>
      </End>
    </Shell>
  )
}
