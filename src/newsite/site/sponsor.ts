/**
 * Sponsor (/sponsor): an invitation to sponsor Lumovi on GitHub, and other ways to help.
 * Lumovi has no sponsors yet (2026-11-28), so nothing here says or implies it has. The sidebar
 * card's offer to companies waits for Péter to say how a company gets it (PM, 2026-11-28).
 */
import { icon } from '../../lucide.ts'
import { EXTERNAL, type SitePage } from './chrome.ts'

const GH = 'https://github.com/sponsors/Lumovi'

const CSS = `
.head .ctas { margin-top: 32px; }
.ways { list-style: none; margin: 0 auto; padding: 0; max-width: 760px; }
.ways li { display: grid; grid-template-columns: minmax(0, 4fr) minmax(0, 7fr); gap: 32px; padding: 22px 0; border-bottom: 1px solid var(--line); align-items: baseline; }
.ways li:first-child { border-top: 1px solid var(--line); }
.ways b { font-size: 18px; font-weight: 600; }
.ways span { color: var(--ink-3); }
.ways a { color: var(--blue-text); font-weight: 500; }
@media (max-width: 760px) {
  .ways li { grid-template-columns: 1fr; gap: 4px; }
}
`

const BODY = `
<header class="head"><div class="wrap">
  <h1><span class="ph">Help keep</span> <span class="ph">Lumovi free.</span><br><span class="dim"><span class="ph">Sponsor it</span> <span class="ph">on GitHub.</span></span></h1>
  <p class="lead">Lumovi is free and open source, with no account, no telemetry and no paid edition. If it’s useful to you or your team, sponsoring it helps keep it that way.</p>
  <div class="ctas"><a class="btn btn-primary" href="${GH}">Sponsor on GitHub</a></div>
</div></header>

<section class="ch"><div class="wrap">
  <div class="hd" style="margin-bottom:56px"><h2>Other ways to help.</h2></div>
  <ul class="ways">
    <li><b>Tell us what’s wrong</b><span>A bug, a rough edge, or something it should do. <a href="${EXTERNAL.github}/issues">Open an issue</a>.</span></li>
    <li><b>Star it</b><span>It helps others find Lumovi. <a href="${EXTERNAL.github}">Lumovi on GitHub</a>.</span></li>
    <li><b>Write a plugin</b><span>For a tool your cluster runs that Lumovi doesn’t know yet. <a href="https://github.com/Lumovi/Lumovi-plugins">The template</a>.</span></li>
    <li><b>Tell a colleague</b><span>Especially one who’s on call this week.</span></li>
  </ul>
</div></section>

<section class="ch tint" style="text-align:center"><div class="wrap">
  <h2>Thank you for thinking of it.</h2>
  <p style="margin:20px auto 0;max-width:560px;color:var(--ink-3);font-size:19px">Any amount helps.</p>
  <div class="ctas"><a class="btn btn-primary" href="${GH}">Sponsor on GitHub</a><a class="btn btn-quiet" href="${EXTERNAL.github}">Lumovi on GitHub ${icon('arrow-right', 16)}</a></div>
</div></section>
`

export const sponsor: SitePage = { id: 'sponsor', title: 'Sponsor', css: CSS, body: BODY }
