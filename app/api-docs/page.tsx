import type { Metadata } from 'next'
import { Btn, End, Shell } from '@/components/z/kit'
import { Copy } from '@/components/z/Interactive'
import '@/components/z/more.css'

export const metadata: Metadata = {
  alternates: { canonical: '/api-docs' },
  title: 'API Documentation - The ZAO',
  description:
    'ZAO Public API - access ZAO ecosystem data: events, WaveWarZ battles, and community stats.',
  openGraph: {
    title: 'API Documentation - The ZAO',
    description: 'Public API for ZAO ecosystem data',
    url: 'https://thezao.com/api-docs',
    siteName: 'The ZAO',
    type: 'website',
    images: ['https://thezao.com/og-image.png'],
  },
}

interface Endpoint {
  path: string
  method: string
  description: string
  example: {
    request: string
    responseFields: Record<string, string>
  }
}

const ENDPOINTS: Endpoint[] = [
  {
    path: '/api/public',
    method: 'GET',
    description:
      'Get the API directory with a list of all available endpoints.',
    example: {
      request: 'https://thezao.com/api/public',
      responseFields: {
        name: 'Name of the API',
        description: 'API description',
        endpoints: 'Array of available endpoints',
        updatedAt: 'ISO 8601 timestamp of last update',
      },
    },
  },
  {
    path: '/api/public/events',
    method: 'GET',
    description:
      'Get upcoming and recent ZAO events from the community calendar.',
    example: {
      request: 'https://thezao.com/api/public/events',
      responseFields: {
        updatedAt: 'ISO 8601 timestamp',
        upcoming: 'Array of future events (sorted by start time)',
        recent: 'Array of past events (sorted by start time descending)',
        'event.title': 'Event name',
        'event.start': 'Event start time (ISO 8601)',
        'event.end': 'Event end time (ISO 8601)',
        'event.url': 'Calendar event URL',
        'event.location': 'Event location (nullable)',
      },
    },
  },
  {
    path: '/api/public/wavewarz',
    method: 'GET',
    description:
      'Get current WaveWarZ data: live battle, recent battles, top artists, and songs.',
    example: {
      request: 'https://thezao.com/api/public/wavewarz',
      responseFields: {
        updatedAt: 'ISO 8601 timestamp',
        volume: 'Total trading volume (Solana)',
        solPriceUsd: 'Current SOL price in USD',
        liveBattle: 'Currently active battle object (nullable)',
        latestBattles: 'Array of recent battles (up to 5)',
        topArtists: 'Array of top artists (up to 5)',
        topSongs: 'Array of top songs (up to 5)',
      },
    },
  },
  {
    path: '/api/public/stats',
    method: 'GET',
    description:
      'Get ZAO-wide headline stats: aggregated WaveWarZ and event metrics.',
    example: {
      request: 'https://thezao.com/api/public/stats',
      responseFields: {
        updatedAt: 'ISO 8601 timestamp',
        'wavewarz.volume': 'Total trading volume (Solana)',
        'wavewarz.solPriceUsd': 'Current SOL price in USD',
        'wavewarz.activeBattles': 'Number of active battles',
        'events.upcomingCount': 'Count of upcoming events',
      },
    },
  },
]

export default function ApiDocs() {
  return (
    <Shell
      name="api"
      head={
        <div className="w top">
          <div>
            <h1>ZAO Public API</h1>
            <p className="lead">
              Current ZAO ecosystem data: events, WaveWarZ battles and community metrics. Public endpoints, no authentication
              required.
            </p>
          </div>
          <pre>{`{
  "updatedAt": "2024-07-20T15:30:00Z",
  // ... endpoint-specific data
}`}</pre>
        </div>
      }
    >
      <section className="light sec">
        <div className="w">
          {ENDPOINTS.map((e) => (
            <article key={e.path} id={e.path.split('/').pop()}>
              <div>
                <h2><span>{e.method}</span> {e.path}</h2>
                <p>{e.description}</p>
                <p className="rq"><code>{e.example.request}</code> <Copy text={e.example.request} /></p>
              </div>
              <div className="tb">
                <table>
                  <thead><tr><th>Field</th><th>What it holds</th></tr></thead>
                  <tbody>
                    {Object.entries(e.example.responseFields).map(([f, x]) => <tr key={f}><td><code>{f}</code></td><td>{x}</td></tr>)}
                  </tbody>
                </table>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="sec notes">
        <div className="w">
          <h2>Good to know.</h2>
          <ul className="pts">
            <li>The API powers thezao.com and can be used by agents, partner services and community dashboards.</li>
            <li>Every response is JSON with an <code>updatedAt</code> ISO 8601 timestamp, in UTC.</li>
            <li>All endpoints support CORS for browser requests.</li>
            <li>Responses are cached: 60 seconds hard cache, then 5 minutes stale-while-revalidate.</li>
            <li>If an upstream source is unavailable, endpoints still answer, with zero or empty values for the missing fields.</li>
            <li>The API is versioned at <code>/api/public</code>. Future versions may be at <code>/api/v2/public</code>.</li>
          </ul>
        </div>
      </section>
      <End title="Pointing an AI at us instead?"><Btn href="/ai">AI context boxes</Btn></End>
    </Shell>
  )
}
