// Makes small, fast copies of the screenshots for the website.
// The originals in assets-src/shots/ are big (1440 px wide) but the page shows them at
// 100 to 540 px, so phones would download far more than they display.
// This writes WebP copies at the widths the page needs into public/shots/:
//   <name>-560.webp and <name>-1080.webp   for the wide screenshots
//   <name>-300.webp                        for the tall phone screenshots
// The browser picks the right one using srcset (see DeskObjects.tsx and Projects.tsx).
// Run it with: npm run shots   (only after adding or changing a screenshot)

import { mkdirSync } from 'node:fs'
import sharp from 'sharp'

const jobs = [
  { file: 'lobby-light.webp', widths: [560, 1080] },
  { file: 'auction-dark.webp', widths: [560, 1080] },
  { file: 'envault-board.webp', widths: [560, 1080] },
  { file: 'krikbuzz-wide.webp', widths: [560] },
  { file: 'phone-auction-dark.webp', widths: [300] },
  { file: 'phone-krikbuzz.webp', widths: [300] },
]

mkdirSync('public/shots', { recursive: true })

for (const job of jobs) {
  const name = job.file.replace(/\.\w+$/, '')
  for (const width of job.widths) {
    const out = `public/shots/${name}-${width}.webp`
    const info = await sharp(`assets-src/shots/${job.file}`)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 78 })
      .toFile(out)
    console.log(`${out}  ${info.width} x ${info.height}  ${Math.round(info.size / 1024)} KB`)
  }
}
