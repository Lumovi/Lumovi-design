/**
 * Writes the sketches (LMV-415) as a folder you can open or publish: each home page as HTML,
 * the screens it uses, the logo's fonts inline, and full-page stills of each at 1440 and 390,
 * light and dark. `node src/newsite/export.ts <out> [sketch…]`
 */
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { join } from 'node:path'
import sharp from 'sharp'
import { shotsIn } from './shared.ts'
import { SITE } from './site/pages.ts'
import { SKETCHES } from './sketches.ts'

const require = createRequire(import.meta.url)
const { chromium } = require('playwright')
const OUT = process.argv[2]
// `--site` writes the site's pages (LMV-416) in place of the sketches (LMV-415).
const IS_SITE = process.argv.includes('--site')
const ONLY = process.argv.slice(3).filter((a) => a !== '--site')
/** Lumovi's screenshots: a copy of docs/screenshots from its main. */
const SHOTS = process.env.LUMOVI_SHOTS!
if (!OUT || !SHOTS || !existsSync(SHOTS))
  throw new Error(
    'Usage: LUMOVI_SHOTS=<docs/screenshots> node src/newsite/export.ts <out> [sketch…]',
  )

const woff2 = (path: string) => readFileSync(require.resolve(path)).toString('base64')
const FONTS_CSS = `@font-face { font-family: 'Inter'; src: url(data:font/woff2;base64,${woff2('@fontsource-variable/inter/files/inter-latin-opsz-normal.woff2')}) format('woff2'); font-weight: 100 900; font-display: block; }
@font-face { font-family: 'JetBrains Mono'; src: url(data:font/woff2;base64,${woff2('@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2')}) format('woff2'); font-weight: 100 800; font-display: block; }
`

for (const dir of ['shots', 'stills']) mkdirSync(join(OUT, dir), { recursive: true })
writeFileSync(join(OUT, 'fonts.css'), FONTS_CSS)

const MANIFEST = join(OUT, 'stills.json')
const stills: Record<string, { file: string; width: number; height: number }> = existsSync(MANIFEST)
  ? JSON.parse(readFileSync(MANIFEST, 'utf8'))
  : {}
const browser = await chromium.launch()
for (const s of (IS_SITE ? SITE : SKETCHES).filter((s) => !ONLY.length || ONLY.includes(s.id))) {
  const html = s.html()
  writeFileSync(join(OUT, `${s.id}.html`), html)
  for (const f of shotsIn(html)) copyFileSync(join(SHOTS, f), join(OUT, 'shots', f))
  for (const [dev, width, height, scale] of [
    ['desktop', 1440, 900, 1],
    ['phone', 390, 844, 2],
  ] as const)
    for (const theme of ['light', 'dark'] as const) {
      const p = await browser.newPage({
        viewport: { width, height },
        deviceScaleFactor: scale,
        colorScheme: theme,
      })
      await p.goto(`file://${join(OUT, s.id)}.html?theme=${theme}&still`)
      await p.evaluate(async () => {
        // Lazy pictures load when they near the screen: bring them all in first.
        for (const img of document.querySelectorAll('img')) img.loading = 'eager'
        await Promise.all([...document.images].map((i) => i.decode().catch(() => {})))
        await document.fonts.ready
      })
      const wide = await p.evaluate(() => document.documentElement.scrollWidth)
      if (wide > width) console.log(`${s.id} ${dev} ${theme}: ${wide} px wide, past ${width}`)
      // A whole page in one capture repeats itself past about 16,000 device pixels, so it's
      // taken in bands and put back together.
      const full = await p.evaluate(() => document.documentElement.scrollHeight)
      const BAND = 3000
      const bands: { input: Buffer; top: number; left: number }[] = []
      for (let y = 0; y < full; y += BAND) {
        const input = await p.screenshot({
          fullPage: true,
          clip: { x: 0, y, width, height: Math.min(BAND, full - y) },
        })
        bands.push({ input, top: y * scale, left: 0 })
      }
      // WebP stops at 16,383 px: a taller still is a JPEG.
      const ext = full * scale > 16383 ? 'jpg' : 'webp'
      const name = `${s.id}-${dev}-${theme}.${ext}`
      const img = sharp({
        create: { width: width * scale, height: full * scale, channels: 3, background: '#000' },
        limitInputPixels: false,
      }).composite(bands)
      await (
        ext === 'webp' ? img.webp({ quality: 86 }) : img.jpeg({ quality: 84, mozjpeg: true })
      ).toFile(join(OUT, 'stills', name))
      stills[`${s.id}-${dev}-${theme}`] = {
        file: `stills/${name}`,
        width: width * scale,
        height: full * scale,
      }
      console.log(`${name}: ${width * scale} × ${full * scale}`)
      await p.close()
    }
}
await browser.close()
writeFileSync(MANIFEST, JSON.stringify(stills, null, 1))
