import Pic, { Whole } from '@/components/z/Pic'
import { Btn, Shell, ext } from '@/components/z/kit'
import { LineUp, Loop, RespectBar, Roster, StageScreen, Where, type Venue } from '@/components/home/HomeClient'
import { Board } from '@/components/home/Board'
import { Builds } from '@/components/home/Builds'
import { CUTS, cutSrc } from '@/lib/art'
import { getPulses } from '@/lib/frontdoor'
import { STORY } from '@/lib/press'
import { fmtNum, getTopArtists, getLatestBattle, getResults, getWaveWarZStats } from '@/lib/wavewarz'
import { WEBFLOW_MEMBERS } from '@/lib/webflowMembers'
import '@/components/home/home.css'

// The home page leads with the artists. Look approved by IMan, 2026-12-26. It waits on Zaal and
// on Brian (design lead) before it ships.
//
// WaveWarZ Africa and SONGCHAINN are not ZAO products: they are described in their own words
// and linked, nothing more.
const VENUES: Venue[] = [
  { name: 'WaveWarZ', text: 'Song against song on Solana. Fans trade the result and the artists get paid, automatically, on every battle.', href: 'https://wavewarz.com', art: '/art/ww.webp', ground: '#0b1440', key: '#7ef0a8' },
  { name: 'WaveWarZ Africa', text: 'The hottest artists across Africa in real-time live battle rooms. Compete, vote, host, discover.', href: 'https://www.songchainn.com/wavewarz-africa', art: '/art/wwa-bg.webp', ground: '#14062b', key: '#ffb52e' },
  { name: 'SONGCHAINN', text: 'Free music streaming where artists are paid direct. Press play: no account and no wallet needed.', href: 'https://www.songchainn.com', art: '/art/sc.webp', ground: '#03172a', key: '#4db8ff' },
  { name: 'COC Concertz', text: 'A recurring concert series in the metaverse.', href: 'https://cocconcertz.com', art: '/art/coc.webp', ground: '#111203', key: '#d9dd2b' },
  { name: 'ZAOstock', text: 'A free, artist-run festival in Ellsworth, Maine. Held October 3, 2026. Next: Fall 2027, place to be announced.', href: 'https://zaostock.com', art: '/home/f-stock.webp', ground: '#8f2a0b', key: '#ffd08a' },
]

// A picture for each step of the road, in STORY order. The poster is ZAO-PALOOZA's own, from its
// event page; the last one is real footage from the ZAOstock stage.
const ROAD = ['/road/palooza.webp', '/home/chella.webp', '/art/ww.webp', null]
// Three of our artists, for the closing invitation.
const CREW = ['timi-wale-lomo', 'nessytherilla', 'losi']

const plain = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, '')
// WaveWarZ battle names that differ from the member's name here.
const BATTLE_NAMES: Record<string, string> = { r3plic4nt: 'shawnsporter', aporkalypse: 'aporkalypse78' }
// Battle artists who are not on our members page, with the picture WaveWarZ shows for them.
const PICS: Record<string, string> = { one: '/home/one.webp' }
const photoOf = (name: string) =>
  WEBFLOW_MEMBERS.find((m) => m.slug === BATTLE_NAMES[plain(name)] || plain(m.name) === plain(name) || plain(m.slug) === plain(name))?.photo

export default async function Home() {
  const [ww, everyone, pulses, battle, results] = await Promise.all([getWaveWarZStats(), getTopArtists(200), getPulses(), getLatestBattle((n) => !!photoOf(n)), getResults()])
  const top = everyone.slice(0, 5)
  const venues = VENUES.map((v) => (v.name === 'WaveWarZ' ? { ...v, signal: pulses.wavewarz?.text } : v))
  const pfps = new Map(everyone.map((a) => [plain(a.name), a.pfp]))
  const faceOf = (name: string, pfp?: string | null) => PICS[plain(name)] ?? photoOf(name) ?? pfp ?? pfps.get(plain(name)) ?? null

  return (
    <Shell name="home" head={<LineUp title="A home where artists own their work." />}>
      <section className="live sec">
        <div className="w">
          <div className="hd">
            <h2>Live, on our own stage.</h2>
            <p>ZAOstock, Ellsworth, Maine, October 3, 2026. Seven acts, one street, streamed all day.</p>
          </div>
          <StageScreen />
        </div>
      </section>

      <Where venues={venues} battle={battle?.map((f) => ({ ...f, photo: photoOf(f.name)! })) ?? null} />

      {(ww || top.length > 0) && (
        <section className="brd sec">
          <div className="w">
            <h2>Top of the WaveWarZ board right now.</h2>
            {ww && (
              <p className="nums">
                <span><b>{fmtNum(ww.battles)}</b>battles</span>
                <span><b>{fmtNum(ww.volumeSol)} SOL</b>traded</span>
                <span><b>{fmtNum(ww.artists)}</b>artists</span>
                <span><b>{fmtNum(ww.songs)}</b>songs</span>
              </p>
            )}
            {top.length > 0 && (
              <Board
                rows={top.map((a) => ({ name: a.name, wins: a.wins, losses: a.losses, photo: faceOf(a.name, a.pfp) }))}
                results={results.map((r) => ({ ...r, photo: faceOf(r.winner) }))}
              />
            )}
            <div className="full"><Btn href="https://wavewarz.info">Full board</Btn></div>
          </div>
        </section>
      )}

      <section className="res sec">
        <div className="w">
          <div className="t">
            <h2>Here a vote is earned. Nobody can buy one.</h2>
            <p>
              Every week members meet in small rooms and rank each other’s work. The ranking pays Respect, an onchain
              reputation on Optimism that cannot be bought, sold or transferred.
            </p>
          </div>
          <RespectBar />
        </div>
      </section>

      <section className="ros sec">
        <Roster people={WEBFLOW_MEMBERS.map(({ slug, name, photo }) => ({ slug, name, photo }))} />
      </section>

      <section className="road sec">
        <div className="w">
          <h2>The road so far.</h2>
          <ol>
            {STORY.map((s, i) => (
              <li key={s.step}>
                <a href={s.href} {...ext}>
                  <span className="ph">
                    {ROAD[i] ? <Whole src={ROAD[i]!} alt="" width={720} height={720} sizes="(min-width: 901px) 280px, 90vw" /> : <Loop clip="crown" />}
                  </span>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                  <u>{s.proof}</u>
                </a>
              </li>
            ))}
          </ol>
          <Btn href="/press">Press, with proof</Btn>
        </div>
      </section>

      <Builds pulses={pulses} />

      <section className="fin">
        <div className="w">
          <div className="crew">
            {CREW.map((slug) => <Pic key={slug} src={cutSrc(slug)} alt="" width={CUTS[slug].w} height={CUTS[slug].h} sizes="340px" />)}
          </div>
          <h2>There is a seat for you.</h2>
          <div className="bs">
            <Btn href="https://luma.com/zao">Join the next room</Btn>
            <Btn href="https://farcaster.xyz/~/channel/zao" line>Say hi on /zao</Btn>
          </div>
        </div>
      </section>
    </Shell>
  )
}
