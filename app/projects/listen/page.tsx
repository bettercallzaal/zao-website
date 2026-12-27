import type { Metadata } from 'next'
import { Btn, Shell } from '@/components/z/kit'
import { Player } from '@/components/listen/Player'
import { getRotation, LISTEN_CLEARED } from '@/components/listen/tracks'
import '@/components/listen/player.css'
import '@/components/z/more.css'

// /projects/listen: a working music player, under the projects. The rotation is the songs fans
// have traded most on WaveWarZ that are public on Audius, one per artist, each with its battle
// record and a visible credit (credit rule).
//
// SWITCHED OFF: music rights are not cleared. While LISTEN_CLEARED is false this page fetches
// nothing from Audius, renders no player, is noindex and is not in the sitemap or linked from
// anywhere. This is a proposal: it waits on Zaal and on Brian (design lead).

export const revalidate = 3600

export const metadata: Metadata = {
  title: 'Listen - The ZAO',
  description:
    "Press play on artists from The ZAO network: songs battled on WaveWarZ, streamed from the artists' own Audius uploads, each credited with its battle record.",
  alternates: { canonical: '/projects/listen' },
  robots: LISTEN_CLEARED ? { index: true, follow: true } : { index: false, follow: false },
}

export default async function ListenPage() {
  const tracks = LISTEN_CLEARED ? await getRotation() : null

  return (
    <Shell
      name="listen"
      head={
        <div className="w top">
          <h1>Press play on The ZAO.</h1>
          <p className="lead">
            Songs artists have put up to battle on WaveWarZ, ranked by how much SOL fans have traded on them. One song per
            artist.
          </p>
          {!tracks && (
            <>
              <p className="lead">{LISTEN_CLEARED ? 'The rotation could not be loaded just now.' : 'The player is not open yet.'} The songs are all on WaveWarZ.</p>
              <div className="bs">
                <Btn href="https://wavewarz.info">Hear them on WaveWarZ</Btn>
                <Btn href="/community" line>Meet the artists</Btn>
              </div>
            </>
          )}
        </div>
      }
    >
      {tracks && <div className="pl"><Player tracks={tracks} /></div>}
    </Shell>
  )
}
