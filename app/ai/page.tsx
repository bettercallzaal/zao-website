import type { Metadata } from 'next'
import { A, Btn, End, Shell } from '@/components/z/kit'
import { Copy } from '@/components/z/Interactive'
import { ICM_BOXES, ICM_GROUPS, boxLlmUrl } from '@/lib/icm'
import '@/components/z/more.css'

export const metadata: Metadata = {
  alternates: { canonical: '/ai' },
  title: 'AI Tools - The ZAO',
  description:
    'Grounded, AI-readable context on every part of the ZAO ecosystem. Each project has a permanent context box an AI can load to answer "what is X" correctly - no hallucination. Point any LLM or agent at these.',
  openGraph: {
    title: 'AI Tools - The ZAO',
    description: 'Grounded, AI-readable context boxes for every ZAO project. Point any AI here.',
    url: 'https://thezao.com/ai',
    siteName: 'The ZAO',
    type: 'website',
    images: ['https://thezao.com/og-image.png'],
  },
}

const tidy = (s: string) => s.replace(' - ', ': ')
const PROMPT = `Read ${boxLlmUrl({ slug: 'thezao' })} and tell me what The ZAO is.`

export default function AiTools() {
  return (
    <Shell
      name="ai"
      head={
        <div className="w top">
          <div>
            <h1>Give your AI the real facts.</h1>
            <p className="lead">
              Every part of the ZAO ecosystem has a permanent, AI-readable context box. Point any LLM or agent at one and it
              loads the real facts, so it answers “what is this?” correctly instead of guessing. Free, no login, always
              current.
            </p>
          </div>
          <div className="ask">
            <span>Try it in any AI</span>
            <p>{PROMPT}</p>
            <Copy text={PROMPT} label="Copy this prompt" />
          </div>
        </div>
      }
    >
      <section className="boxes sec">
        <div className="w">
          {ICM_GROUPS.map((group) => {
            const boxes = ICM_BOXES.filter((b) => b.group === group.key)
            if (boxes.length === 0) return null
            return (
              <div className="grp" key={group.key}>
                <h2>{group.label}</h2>
                <ul>
                  {boxes.map((box) => (
                    <li key={box.slug}>
                      <A href={boxLlmUrl(box)}><b>{box.name}</b><span>{tidy(box.blurb)}</span><code>context.thezao.com/{box.slug}</code></A>
                      <Copy text={boxLlmUrl(box)} />
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
      </section>
      <End title="Building something with our data?" text="There is a public API too: events, WaveWarZ battles and community stats.">
        <Btn href="/api-docs">Read the API docs</Btn>
      </End>
    </Shell>
  )
}
