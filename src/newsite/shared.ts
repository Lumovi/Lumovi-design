/**
 * A new lumovi.dev from zero (LMV-415): what the three sketches share. That's the brand (its
 * grays, blue, status colors, Inter and JetBrains Mono, the logo) and the product's own
 * screenshots, never anything of today's site. Each sketch is a whole page that follows the
 * reader's theme, or `?theme=light|dark`, and works from a phone's 360 px up.
 *
 * Screens are Lumovi's own, from its repository (docs/screenshots on main, taken by
 * `npm run screenshots` of the mock clusters). They're served beside the page as
 * `shots/<name>-<theme>[-1x].webp`, which is how the built site would serve them.
 */
import { blue, gray, INK, PAPER, status } from '../colors.ts'
import { document, horizontal, mark, VARIANTS } from '../logo.ts'

/** The brand's tokens for a page: Paper and Ink, true grays, blue only for what you act on. */
export const TOKENS = `
:root {
  color-scheme: light dark;
  --bg: light-dark(${PAPER}, ${INK});
  --bg-2: light-dark(${gray[100]}, ${gray[925]});
  --bg-3: light-dark(${gray[150]}, ${gray[900]});
  --ink: light-dark(${INK}, ${gray[50]});
  --ink-2: light-dark(${gray[600]}, ${gray[500]});
  --ink-3: light-dark(${gray[650]}, ${gray[400]});
  --line: light-dark(${gray[200]}, ${gray[800]});
  --line-2: light-dark(${gray[300]}, ${gray[750]});
  --blue: ${blue[600]};
  --blue-hover: ${blue[700]};
  --blue-text: light-dark(${blue[700]}, ${blue[400]});
  --good: ${status.light.good};
  --warn: light-dark(${status.light.warn}, ${status.dark.warn});
  --critical: ${status.light.critical};
  --ease: cubic-bezier(0.16, 1, 0.3, 1);
  --sans: 'Inter', system-ui, sans-serif;
  --mono: 'JetBrains Mono', ui-monospace, monospace;
}
:root[data-theme='light'] { color-scheme: light; }
:root[data-theme='dark'] { color-scheme: dark; }
*, *::before, *::after { box-sizing: border-box; min-width: 0; }
html { -webkit-text-size-adjust: 100%; }
body { margin: 0; background: var(--bg); color: var(--ink); font: 17px/1.5 var(--sans); font-optical-sizing: auto; overflow-x: clip; -webkit-font-smoothing: antialiased; }
a { color: inherit; text-decoration: none; }
img, svg { display: block; max-width: 100%; height: auto; }
.shot { display: block; }
code, .mono { font-family: var(--mono); font-size: 0.88em; }
h1, h2, h3 { margin: 0; font-weight: 600; letter-spacing: -0.045em; line-height: 1.04; text-wrap: balance; }
p { margin: 0; text-wrap: pretty; }
.dim { color: var(--ink-2); }
/* A picture in the reader's theme: the light one, unless the page is dark. */
.on-dark { display: none !important; }
@media (prefers-color-scheme: dark) {
  :root:not([data-theme='light']) .on-light { display: none !important; }
  :root:not([data-theme='light']) .on-dark { display: block !important; }
}
:root[data-theme='dark'] .on-light { display: none !important; }
:root[data-theme='dark'] .on-dark { display: block !important; }
.btn { display: inline-flex; align-items: center; gap: 8px; height: 44px; padding: 0 20px; border-radius: 999px; font-weight: 500; font-size: 16px; white-space: nowrap; transition: background 150ms; }
.btn-primary { background: var(--blue); color: #fff; }
.btn-primary:hover { background: var(--blue-hover); }
.btn-quiet { color: var(--blue-text); padding: 0 4px; }
.btn-quiet:hover { text-decoration: underline; text-underline-offset: 4px; }
:focus-visible { outline: 2px solid var(--blue); outline-offset: 2px; border-radius: 6px; }
@media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation: none !important; transition: none !important; } }
`

/** The page's theme from `?theme=`, before it paints, so a still or a frame can choose one. */
const THEME = `<script>{const q=new URLSearchParams(location.search),t=q.get('theme'),r=document.documentElement;if(t==='light'||t==='dark')r.dataset.theme=t;if(q.has('still'))r.dataset.still=''}</script>`

export function page({
  title,
  css,
  body,
  script = '',
}: {
  title: string
  css: string
  body: string
  script?: string
}): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
${THEME}
<link rel="stylesheet" href="fonts.css">
<style>${TOKENS}${css}</style>
</head>
<body>
${body}
${script ? `<script>{${script}}</script>` : ''}
</body>
</html>`
}

/** The logo for the reader's theme, `height` px tall: both versions, one shown. */
export function logo(height: number, label = 'Lumovi'): string {
  const v = (name: string) => VARIANTS.find((x) => x.name === name)!
  const one = (name: string, cls: string) =>
    document(horizontal(v(name)), height).replace(
      '<svg ',
      `<svg class="${cls}" role="img" aria-label="${label}" `,
    )
  return `<span class="logo">${one('on-light', 'on-light')}${one('on-dark', 'on-dark')}</span>`
}

/** The mark alone, as the logo's mark for the theme. */
export function markOnly(size: number): string {
  const v = (name: string) => VARIANTS.find((x) => x.name === name)!
  const one = (name: string, cls: string) =>
    document(mark(v(name)), size).replace('<svg ', `<svg class="${cls}" aria-hidden="true" `)
  return `${one('on-light', 'on-light')}${one('on-dark', 'on-dark')}`
}

export interface Shot {
  /** A screen's name in docs/screenshots/screenshots.json. */
  name: string
  /** What it shows, for people who can't see it. */
  alt: string
  /** Shown at about its own size (1440 wide, or 390 for a phone) or smaller: '1x'. Larger: '2x'. */
  density?: '1x' | '2x'
  cls?: string
  /** Part of the screen only, in its own pixels (1440 × 900, or 390 × 844 for a phone). */
  box?: { x: number; y: number; w: number; h: number }
  eager?: boolean
  /** One theme's picture whatever the page's theme, for a band that is always dark. */
  only?: 'light' | 'dark'
}

/** A real screen of Lumovi, in the reader's theme. */
export function shot({ name, alt, density = '2x', cls = '', box, eager, only }: Shot): string {
  const phone = name.startsWith('phone-')
  const [w, h] = phone ? [390, 844] : [1440, 900]
  const src = (theme: string) => `shots/${name}-${theme}${density === '1x' ? '-1x' : ''}.webp`
  const pct = (v: number) => `${+v.toFixed(4)}%`
  // A part of the screen: the picture scaled so the part fills the box, and moved to it.
  const style = box
    ? ` style="position:absolute;max-width:none;width:${pct((w / box.w) * 100)};left:${pct((-box.x / box.w) * 100)};top:${pct((-box.y / box.h) * 100)}"`
    : ''
  const frame = box
    ? ` style="position:relative;overflow:hidden;aspect-ratio:${box.w}/${box.h}"`
    : ''
  const img = (theme: string, a: string, cl = ` class="on-${theme}"`) =>
    `<img${cl} src="${src(theme)}" width="${w}" height="${h}" alt="${a}"${style}${eager ? '' : ' loading="lazy"'} decoding="async">`
  const imgs = only ? img(only, alt, '') : img('light', alt) + img('dark', alt)
  return `<span class="shot ${cls}"${frame}>${imgs}</span>`
}

/** Every screen a sketch uses, so the export copies only those. */
export function shotsIn(html: string): string[] {
  return [...new Set([...html.matchAll(/shots\/([a-z0-9-]+\.webp)/g)].map((m) => m[1]!))]
}
