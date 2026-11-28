/**
 * The new site's link preview (og.png, 1200 × 630), from Home's hero: the two-tone headline,
 * the product line, and the overview, on Paper. `LUMOVI_SHOTS=<docs/screenshots> node
 * src/newsite/site/og.ts <out.png>`
 */
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { join } from 'node:path'
import { gray, INK, PAPER } from '../../colors.ts'
import { document as logoSvg, horizontal, VARIANTS } from '../../logo.ts'

const require = createRequire(import.meta.url)
const { chromium } = require('playwright')
const OUT = process.argv[2]
const SHOTS = process.env.LUMOVI_SHOTS!
if (!OUT || !SHOTS)
  throw new Error('Usage: LUMOVI_SHOTS=<docs/screenshots> node src/newsite/site/og.ts <out.png>')

const b64 = (path: string) => readFileSync(path).toString('base64')
const font = (path: string) => b64(require.resolve(path))
const logo = logoSvg(horizontal(VARIANTS.find((v) => v.name === 'on-light')!), 30)

const html = `<!DOCTYPE html><html><head><style>
@font-face { font-family: Inter; src: url(data:font/woff2;base64,${font('@fontsource-variable/inter/files/inter-latin-opsz-normal.woff2')}) format('woff2'); font-weight: 100 900; }
* { box-sizing: border-box; }
body { margin: 0; width: 1200px; height: 630px; overflow: hidden; background: ${PAPER}; font-family: Inter; font-optical-sizing: auto; color: ${INK}; position: relative; }
.logo { position: absolute; left: 64px; top: 56px; }
h1 { position: absolute; left: 64px; top: 150px; margin: 0; font-size: 66px; line-height: 1.02; font-weight: 600; letter-spacing: -0.05em; width: 560px; }
h1 span { color: ${gray[600]}; }
p { position: absolute; left: 64px; bottom: 60px; margin: 0; font-size: 22px; color: ${gray[650]}; width: 520px; line-height: 1.35; }
.stage { position: absolute; left: 0; right: 0; bottom: 0; height: 250px; background: ${gray[100]}; }
.shot { position: absolute; left: 660px; top: 120px; width: 900px; border-radius: 14px; overflow: hidden; box-shadow: 0 0 0 1px ${gray[200]}, 0 40px 80px -30px rgb(0 0 0 / 0.3); }
.shot img { display: block; width: 100%; }
</style></head><body>
<div class="stage"></div>
<div class="logo">${logo}</div>
<h1>Your clusters, clear.<br><span>Your assistants, on the record.</span></h1>
<p>A Kubernetes dashboard with a built-in MCP server, on your desktop or in your cluster.</p>
<div class="shot"><img src="data:image/webp;base64,${b64(join(SHOTS, 'overview-light.webp'))}"></div>
</body></html>`

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 })
await page.setContent(html)
await page.evaluate(() => document.fonts.ready)
await page.screenshot({ path: OUT })
await browser.close()
