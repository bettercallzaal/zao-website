import Pic, { Whole } from '@/components/z/Pic'
import { A, Btn } from '@/components/z/kit'
import { ProjectLogo } from '@/components/z/ProjectLogo'
import { getTopSongs, getZoostrLikes, otherBuilds } from '@/lib/builds'
import type { Pulses } from '@/lib/frontdoor'
import './builds.css'

// Logos that take turns on the hat, and the projects round the Sparkz fire.
const PATCHES = ['/zao-logo-512.png', '/logos/fractal.webp', '/logos/zoostr.webp']
const ROUND = ['fractal', 'newsletter', 'zoostr', 'zabal', 'coc', 'zabal-gamez']

export async function Builds({ pulses }: { pulses: Pulses }) {
  const [songs, likes] = await Promise.all([getTopSongs(), getZoostrLikes()])
  return (
    <section className="made sec">
      <div className="w">
        <h2>Built by the community.</h2>
        <ul className="big">
          <li className="m-sc">
            <A href="https://www.songchainn.com">
              <Pic className="art" src="/art/sc.webp" alt="" width={1000} height={1000} sizes="(min-width: 901px) 420px, 70vw" />
              <span className="tx">
                <h3>SONGCHAINN</h3>
                <span>Free music streaming, artists paid direct.</span>
                {songs.length > 0 && (
                  <span className="top">
                    <small>Most played this week</small>
                    {songs.map((s) => (
                      <span key={`${s.title} ${s.artist}`}><i aria-hidden="true"><u /><u /><u /></i><b>{s.title}</b> {s.artist}</span>
                    ))}
                  </span>
                )}
              </span>
            </A>
          </li>
          <li className="m-hat">
            <A href="https://snapback.thezao.com">
              <span className="hat" aria-hidden="true">
                <Pic src="/builds/hat.webp" alt="" width={820} height={760} sizes="(min-width: 901px) 380px, 76vw" />
                {PATCHES.map((p) => <Pic key={p} className="patch" src={p} alt="" width={192} height={192} sizes="96px" />)}
              </span>
              <span className="tx"><h3>SnapBack</h3><span>Put your logo on the hat and mint it on Base. You only pay the gas.</span></span>
            </A>
          </li>
          <li className="m-dj">
            <A href="https://dj.thezao.com">
              <span className="decks" aria-hidden="true">
                <Pic src="/builds/deck-a.webp" alt="" width={522} height={522} sizes="(min-width: 901px) 250px, 120px" />
                <Pic src="/builds/fader.webp" alt="" width={654} height={135} sizes="200px" />
                <Pic src="/builds/deck-b.webp" alt="" width={522} height={522} sizes="(min-width: 901px) 250px, 120px" />
              </span>
              <span className="tx"><h3>DJ ZAO</h3><span>The DJ that only plays ZAO artists. Or mix it yourself on two decks.</span></span>
            </A>
          </li>
          <li className="m-zoo">
            <A href="https://trysparkz.com/c/zoostr">
              <Pic className="bolt" src="/logos/zoostr.webp" alt="" width={192} height={192} sizes="150px" />
              <span className="tx">
                {likes && <strong>{likes.toLocaleString('en-US')} <small>likes so far</small></strong>}
                <h3>Zoostr</h3>
                <span>Switch it on once and it likes Farcaster posts that mention The ZAO. Runs on Boostr.</span>
              </span>
            </A>
          </li>
          <li className="m-wwa">
            <A href="https://www.songchainn.com/wavewarz-africa">
              <Whole src="/art/wwa-bg.webp" alt="" sizes="(min-width: 901px) 480px, 92vw" />
              <span className="tx"><h3>WaveWarZ Africa</h3><span>The hottest artists across Africa in real-time live battle rooms.</span></span>
            </A>
          </li>
          <li className="m-spk">
            <A href="https://trysparkz.com">
              <span className="orbit" aria-hidden="true">
                <Pic className="core" src="/home/f-sparkz.webp" alt="" width={420} height={420} sizes="200px" />
                {ROUND.map((f, i) => (
                  <span key={f} style={{ animationDelay: `${(-24 / ROUND.length) * i}s` }}><Pic src={`/logos/${f}.webp`} alt="" width={192} height={192} sizes="64px" /></span>
                ))}
              </span>
              <span className="tx"><h3>Sparkz</h3><span>Where The ZAO’s projects live. Everyone who helps, person or agent, gets fair credit.</span></span>
            </A>
          </li>
        </ul>
        <ul className="more">
          {otherBuilds(pulses).map((p) => (
            <li key={p.name}>
              <A href={p.href}>
                <ProjectLogo name={p.name} />
                <span><b>{p.name}</b>{p.signal ? <em>{p.signal}</em> : p.what}</span>
              </A>
            </li>
          ))}
        </ul>
        <Btn href="/projects" line>All projects</Btn>
      </div>
    </section>
  )
}
