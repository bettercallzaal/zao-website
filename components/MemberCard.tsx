import { Whole } from '@/components/z/Pic'
import Link from 'next/link'
import { LEADS } from '@/lib/memberOrder'
import type { WebflowMember } from '@/lib/webflowMembers'

export function MemberCard({ member, line }: { member: WebflowMember; line?: string | null }) {
  const role = LEADS.find((l) => l.slug === member.slug)?.role ?? member.category
  return (
    <Link href={`/community/${member.slug}`} className="tile">
      <Whole square src={member.photo} alt="" width={480} height={480} sizes="(min-width: 901px) 230px, 45vw" />
      <b>{member.name}</b>
      {role && <span>{role}</span>}
      {line && <span>{line}</span>}
    </Link>
  )
}
