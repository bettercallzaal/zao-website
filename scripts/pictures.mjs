// Makes every size of every picture ahead of time, so no visitor waits while the server makes one.
//   node scripts/pictures.mjs          after adding or changing a picture
// Reads public/{art,home,members,logos,builds,road,stage,drops}, writes public/pic and lib/pictures.json.
// lib/pictures.test.mjs fails when this was not run after a picture changed.
import { createHash } from 'node:crypto'
import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import sharp from 'sharp'

const FOLDERS = ['art', 'home', 'members', 'logos', 'builds', 'road', 'stage', 'drops']
const STEPS = [96, 192, 384, 640]
// the pictures on a first screen also carry a tiny blurred copy of themselves, shown until they arrive
const soft = (src) => /^\/art\/c-|^\/home\/(chella|battle)\./.test(src)

sharp.concurrency(1)
rmSync('public/pic', { recursive: true, force: true })
mkdirSync('public/pic', { recursive: true })
const all = {}
const files = FOLDERS.flatMap((d) => readdirSync(`public/${d}`).filter((f) => /\.(webp|png|jpe?g)$/.test(f)).map((f) => `/${d}/${f}`))
for (const src of [...files.sort(), '/zao-logo-512.png']) {
  const raw = readFileSync(`public${src}`)
  const h = createHash('sha256').update(raw).digest('hex').slice(0, 8)
  const { width, height } = await sharp(raw).metadata()
  const w = [...STEPS.filter((s) => s < width * 0.9), width]
  const name = src.slice(1).replace(/\.\w+$/, '').replace(/\//g, '-')
  for (const s of w) await sharp(raw).resize(s).webp({ quality: 78, alphaQuality: 85, effort: 5 }).toFile(`public/pic/${name}-${h}-${s}.webp`)
  all[src] = { h, w: width }
  // r is width over height, kept only for pictures that are not square
  if (Math.abs(width / height - 1) > 0.02) all[src].r = +(width / height).toFixed(3)
  if (soft(src)) all[src].b = (await sharp(raw).resize(32).webp({ quality: 40, alphaQuality: 50 }).toBuffer()).toString('base64')
}
writeFileSync('lib/pictures.json', JSON.stringify(all, null, 1) + '\n')
console.log(Object.keys(all).length, 'pictures')
