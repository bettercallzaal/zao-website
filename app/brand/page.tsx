import type { Metadata } from 'next'
import Pic from '@/components/z/Pic'
import { Btn, End, Shell } from '@/components/z/kit'
import { Copy } from '@/components/z/Interactive'
import { WHAT_IS, BOILERPLATE, GLOSSARY, VOICE, PALETTE, TYPE, PHOTOGRAPHY, HIERARCHY } from '@/lib/brand'
import '@/components/z/more.css'

export const metadata: Metadata = {
  alternates: { canonical: '/brand' },
  title: 'Brand - The ZAO',
  description:
    'The ZAO brand reference: what it is, the boilerplate, the naming glossary, voice, palette, and sub-brand hierarchy. One place to read the whole brand.',
  openGraph: {
    title: 'Brand - The ZAO',
    description: 'The ZAO brand reference - boilerplate, glossary, voice, palette, hierarchy.',
    url: 'https://thezao.com/brand',
    siteName: 'The ZAO',
    type: 'website',
    images: ['https://thezao.com/og-image.png'],
  },
}

function List({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h3>{title}</h3>
      <ul className="pts">{items.map((x) => <li key={x}>{x}</li>)}</ul>
    </div>
  )
}

const TEXTS = [
  { label: 'One line', text: BOILERPLATE.oneLiner },
  { label: 'Short', text: BOILERPLATE.short },
  { label: 'Medium', text: BOILERPLATE.medium },
]

export default function Brand() {
  return (
    <Shell
      name="brand"
      head={
        <div className="w top">
          <div>
            <h1>The ZAO brand, in one place.</h1>
            <p className="lead">{WHAT_IS.oneLine}</p>
          </div>
          <Pic src="/art/logo.webp" alt="The ZAO logo" width={384} height={318} sizes="384px" priority />
        </div>
      }
    >
      <section className="pal" aria-label="Palette">
        {PALETTE.map((c) => (
          <div key={c.hex} style={{ backgroundColor: c.hex, color: ['#fec107', '#eaf0f8'].includes(c.hex) ? '#14120a' : '#fff' }}>
            <h2>{c.role}</h2>
            <p>{c.use}</p>
            <Copy text={c.hex} label={c.hex} />
          </div>
        ))}
      </section>

      <section className="light sec">
        <div className="w">
          <h2>What it is, and what it is not.</h2>
          <p className="wide">{WHAT_IS.longer}</p>
          <div className="c2"><List title="It is" items={WHAT_IS.is} /><List title="It is not" items={WHAT_IS.isNot} /></div>
        </div>
      </section>

      <section className="sec texts">
        <div className="w">
          <h2>Words you can copy.</h2>
          <p className="wide">Use verbatim or trim. No member counts or volume: those drift, so pull the confirmed number at the moment of use.</p>
          {TEXTS.map((x) => (
            <div className="tx" key={x.label}><h3>{x.label}</h3><p>{x.text}</p><Copy text={x.text} /></div>
          ))}
          <div className="c2"><List title="Taglines, one per surface" items={BOILERPLATE.taglines} /><List title="Social bios" items={BOILERPLATE.bios} /></div>
        </div>
      </section>

      <section className="light sec">
        <div className="w">
          <h2>Spell it right.</h2>
          <p className="wide">Exact spellings. Never autocorrect or fix capitalization.</p>
          <div className="tb">
            <table>
              <thead><tr><th>Correct</th><th>Not</th><th>Note</th></tr></thead>
              <tbody>
                {GLOSSARY.map((g) => <tr key={g.correct}><td><b>{g.correct}</b></td><td><s>{g.wrong}</s></td><td>{g.note}</td></tr>)}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="sec voice">
        <div className="w">
          <h2>{VOICE.test}</h2>
          <div className="c3"><List title="Hard rules" items={VOICE.hardRules} /><List title="Register" items={VOICE.register} /><List title="Avoid" items={VOICE.avoid} /></div>
        </div>
      </section>

      <section className="light sec">
        <div className="w">
          <h2>Typography.</h2>
          <p className="wide">{TYPE.intro}</p>
          <div className="tb">
            <table>
              <thead><tr><th>Role</th><th>Size</th><th>Weight</th><th>Notes</th></tr></thead>
              <tbody>
                {TYPE.scale.map((t) => <tr key={t.role}><td><b>{t.role}</b></td><td>{t.size}</td><td>{t.weight}</td><td>{t.note}</td></tr>)}
              </tbody>
            </table>
          </div>
          <ul className="pts">{TYPE.rules.map((r) => <li key={r}>{r}</li>)}</ul>
        </div>
      </section>

      <section className="sec">
        <div className="w">
          <h2>Photography.</h2>
          <p className="wide">{PHOTOGRAPHY.feel}</p>
          <div className="c3"><List title="Favor" items={PHOTOGRAPHY.favor} /><List title="Do" items={PHOTOGRAPHY.dos} /><List title="Don’t" items={PHOTOGRAPHY.donts} /></div>
        </div>
      </section>

      <section className="light sec">
        <div className="w">
          <h2>The family.</h2>
          <p className="wide">
            The ZAO is the umbrella. Do not flatten the sub-brands together, and keep ZAO and ZABAL identity separate.
          </p>
          <div className="c3">
            {[
              { title: 'The umbrella', items: HIERARCHY.umbrella },
              { title: 'Under The ZAO', items: HIERARCHY.under },
              { title: 'Beside it (Zaal’s brands)', items: HIERARCHY.beside },
            ].map((g) => (
              <div key={g.title}>
                <h3>{g.title}</h3>
                <ul className="pts">{g.items.map((it) => <li key={it.name}><b>{it.name}</b> {it.note}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </section>
      <End title="Writing a story?"><Btn href="/press">Press, with proof</Btn></End>
    </Shell>
  )
}
