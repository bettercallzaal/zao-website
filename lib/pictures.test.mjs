import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { existsSync, readFileSync, readdirSync } from 'node:fs'

const all = JSON.parse(readFileSync('lib/pictures.json', 'utf8'))

test('every picture has its ready-made sizes, made from the picture as it is now', () => {
  for (const [src, p] of Object.entries(all)) {
    const h = createHash('sha256').update(readFileSync(`public${src}`)).digest('hex').slice(0, 8)
    assert.equal(p.h, h, `${src} changed: run node scripts/pictures.mjs`)
    const name = src.slice(1).replace(/\.\w+$/, '').replace(/\//g, '-')
    for (const w of [...[96, 192, 384, 640].filter((s) => s < p.w * 0.9), p.w])
      assert.ok(existsSync(`public/pic/${name}-${h}-${w}.webp`), `${name} ${w} is missing`)
  }
})

test('no picture was added without its sizes', () => {
  for (const d of ['art', 'home', 'members', 'logos', 'builds', 'road', 'stage', 'drops'])
    for (const f of readdirSync(`public/${d}`))
      if (/\.(webp|png|jpe?g)$/.test(f)) assert.ok(all[`/${d}/${f}`], `/${d}/${f}: run node scripts/pictures.mjs`)
})
