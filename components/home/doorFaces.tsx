import type { ReactNode } from 'react'
import Image from 'next/image'
import { ED_PHOTOS } from './edPhotos'

// How each door in lib/frontdoor.ts is painted. A door with no entry here still shows: its
// name on navy, on the upper floor.
export type Face = {
  color: string
  face: ReactNode
  /** What you see behind the door when it opens. Without one, the door's own line is shown. */
  inside?: string
  /** On the ground floor (the front row on a phone). */
  ground?: true
  /** The face is a picture, so no door knob is drawn over it. */
  picture?: true
  /** Closed for good. */
  shut?: true
}

const pic = (file: string, className?: string) => (
  <Image src={`/home/${file}.webp`} alt="" width={280} height={336} className={className} />
)

export const FACES: Record<string, Face> = {
  WaveWarZ: { color: '#0a1a52', face: pic('f-wavewarz'), inside: '/home/in-wavewarz.webp', ground: true, picture: true },
  'COC Concertz': { color: '#000', face: pic('f-coc', 'big fit'), inside: '/home/in-coc.webp', ground: true, picture: true },
  ZAOstock: { color: '#b7360f', face: pic('f-stock'), inside: ED_PHOTOS?.door, ground: true, picture: true },
  'The ZAO Newsletter': {
    color: '#f4efe2',
    face: <b style={{ color: '#022449', fontSize: '14cqw', marginRight: '8%', textAlign: 'left' }}>The daily build log</b>,
    inside: '/home/in-news.webp',
    ground: true,
  },
  BetterCallZaal: { color: '#0d2430', face: pic('f-bcz', 'big'), inside: '/home/in-bcz.webp', ground: true, picture: true },
  // Zocial has no logo of its own: its site and app icon carry The ZAO's.
  Zocial: { color: '#032449', face: <span className="duo">{pic('logo')}<b>Zocial</b></span>, ground: true, picture: true },
  'The Fractal': {
    color: '#0e6fae',
    face: <span className="six"><i /><i /><i /><i /><i /><i /></span>,
    inside: '/home/in-fractal.webp',
  },
  Zuke: { color: '#6a41c4', face: <b>Zuke.</b>, inside: '/home/in-zuke.webp' },
  FISHBOWLZ: {
    color: '#16283d',
    face: <><b style={{ color: '#8fa0b6', fontSize: '13cqw' }}>FISH<br />BOWLZ</b><em>Ended</em></>,
    inside: '/home/in-fish.webp',
    shut: true,
  },
  'The ZAO Co-Works': { color: '#0b5b57', face: <b style={{ fontSize: '15cqw' }}>Co-<br />Works</b>, inside: '/home/in-cowork.webp' },
  zlank: { color: '#e9e4d6', face: <b style={{ color: '#17181c' }}>zlank</b> },
  ZABAL: { color: '#1d0a55', face: pic('f-zabal', 'wide'), inside: '/home/in-zabal.webp', picture: true },
  Sparkz: { color: '#0c0d0f', face: pic('f-sparkz', 'big'), inside: '/home/in-sparkz.webp', picture: true },
}
