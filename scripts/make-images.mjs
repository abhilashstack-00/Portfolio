// Makes the two images the site needs for sharing, by opening a small HTML page in
// Microsoft Edge (already on every Windows PC) without a window and saving a screenshot:
//   scripts/og-card.html -> public/og.png              (1200 x 630, the link preview card)
//   scripts/icon.html    -> public/apple-touch-icon.png (180 x 180, iPhone home-screen icon)
// Run it with: npm run images   (only needed after you change one of those HTML files)

import { execFileSync } from 'node:child_process'
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const edgePaths = [
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
]
const edge = edgePaths.find(existsSync)
if (!edge) throw new Error('Microsoft Edge not found. Install it, or update the paths in scripts/make-images.mjs.')

// "scale" shrinks the screenshot: Edge won't open a window smaller than about 500 px,
// so the icon is drawn in a 540 px window at one third size, giving 180 x 180 pixels.
const jobs = [
  { page: 'scripts/og-card.html', out: 'public/og.png', width: 1200, height: 630, scale: 1 },
  { page: 'scripts/icon.html', out: 'public/apple-touch-icon.png', width: 180, height: 180, scale: 1 / 3 },
]

for (const job of jobs) {
  // A throwaway browser profile, so this never touches (or waits for) your open Edge windows.
  const profile = mkdtempSync(join(tmpdir(), 'edge-shot-'))
  try {
    execFileSync(edge, [
      '--headless=new',
      '--disable-gpu',
      '--hide-scrollbars',
      '--allow-file-access-from-files', // lets the page load the font and screenshots from this folder
      `--force-device-scale-factor=${job.scale}`,
      '--virtual-time-budget=4000', // give fonts and images time to load
      `--user-data-dir=${profile}`,
      `--window-size=${Math.round(job.width / job.scale)},${Math.round(job.height / job.scale)}`,
      `--screenshot=${resolve(job.out)}`,
      pathToFileURL(resolve(job.page)).href,
    ], { stdio: 'ignore' })
  } finally {
    rmSync(profile, { recursive: true, force: true })
  }

  // Read the real size from the PNG header, to be sure it came out right.
  const png = readFileSync(job.out)
  const w = png.readUInt32BE(16)
  const h = png.readUInt32BE(20)
  const ok = w === job.width && h === job.height
  console.log(`${ok ? 'ok  ' : 'BAD '} ${job.out}  ${w} x ${h}${ok ? '' : `  (expected ${job.width} x ${job.height})`}`)
  if (!ok) process.exitCode = 1
}
