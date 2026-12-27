import type { Metadata } from 'next'
import { Shell } from '@/components/z/kit'
import { DropClient } from './DropClient'
import '@/components/z/more.css'

export const metadata: Metadata = {
  alternates: { canonical: '/drop' },
  title: 'Brand Drop - The ZAO',
  description: 'Drop brand assets from any device and organize them into folders.',
  robots: { index: false, follow: false },
}

// This route talks to Supabase at runtime; never prerender it.
export const dynamic = 'force-dynamic'

export default function Drop() {
  return (
    <Shell
      name="upload"
      head={
        <div className="w top">
          <h1>Drop and organize brand assets.</h1>
          <p className="lead">
            Upload from any device, add a caption or dictate one, record a voice memo and sort everything into folders. Files
            sync down for the build.
          </p>
        </div>
      }
    >
      <section className="sec"><div className="w"><DropClient /></div></section>
    </Shell>
  )
}
