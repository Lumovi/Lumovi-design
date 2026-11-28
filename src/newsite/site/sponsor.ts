/**
 * Sponsor (/sponsor): an invitation, and what a sponsor’s card is. Lumovi has no sponsors yet
 * (2026-11-28), so nothing here says or implies it has: no "our sponsors", no "join". The card’s
 * facts are the brand guidelines' and Lumovi/main-sponsor’s.
 */
import { icon } from '../../lucide.ts'
import { check, pic, type SitePage } from './chrome.ts'

const GH = 'https://github.com/sponsors/Lumovi'
const MAIN = 'https://github.com/Lumovi/main-sponsor'

const CSS = `
.head .ctas { margin-top: 32px; }
.card-pic { max-width: 360px; margin: 0 auto; }
.card-pic .shot.desk-only { border-radius: 14px; overflow: hidden; box-shadow: 0 0 0 1px var(--line), 0 30px 60px -30px rgb(0 0 0 / 0.25); }
.card-pic figcaption { margin-top: 12px; font-size: 15px; color: var(--ink-3); text-align: center; }
.specs { list-style: none; margin: 28px 0 0; padding: 0; }
.specs li { display: grid; grid-template-columns: 140px minmax(0, 1fr); gap: 24px; padding: 16px 0; border-bottom: 1px solid var(--line); }
.specs li:first-child { border-top: 1px solid var(--line); }
.specs b { font-weight: 600; }
.specs span { color: var(--ink-3); }
.end { text-align: center; padding: 140px 0; border-top: 1px solid var(--line); }
.end h2 { font-size: clamp(36px, 4.4vw, 60px); }
.end p { margin: 20px auto 0; max-width: 560px; color: var(--ink-3); font-size: 19px; }
@media (max-width: 760px) {
  .specs li { grid-template-columns: 1fr; gap: 4px; }
  .end { padding: 88px 0; }
}
`

const BODY = `
<header class="head"><div class="wrap">
  <h1>Help keep Lumovi free.<br><span class="dim">Sponsor it on GitHub.</span></h1>
  <p class="lead">Lumovi is free and open source, with no account, no telemetry and no paid edition. If it's useful to you or your team, sponsoring it helps keep it that way.</p>
  <div class="ctas"><a class="btn btn-primary" href="${GH}">Sponsor on GitHub</a></div>
</div></header>

<section class="ch"><div class="wrap split">
  <div><h2>One card, in the sidebar.<br><span class="dim">For a company that sponsors.</span></h2>
  <p style="margin-top:20px;font-size:18px;color:var(--ink-3)">Lumovi has one sponsor slot: a card at the bottom of the sidebar, in the desktop app, the team server and the fleet hub. It’s built from the sidebar’s own parts, so it looks like the rest of Lumovi. Until a sponsor’s card is there, it’s Lumovi’s own, asking for help.</p>
  <ul class="checks">${check('A picture, one line, and a link.')}${check('It changes without a release, from one file in Lumovi/main-sponsor.')}${check('Fetching it sends nothing about anyone: no cookies, no IDs.')}${check('Hidden on short windows, so the sidebar keeps its room.')}</ul></div>
  <figure class="card-pic rise" style="margin:0 auto">${pic({ name: 'overview', alt: 'The bottom of Lumovi’s sidebar: the Sponsor label, and Lumovi’s own card, asking to help keep Lumovi free.', box: { x: 0, y: 700, w: 245, h: 150 }, phone: { x: 0, y: 700, h: 150 } })}<figcaption>Lumovi’s own card, as it is today.</figcaption></figure>
</div></section>

<section class="ch tint"><div class="wrap split">
  <div><h2>What a card needs.</h2>
  <p style="margin-top:20px;font-size:18px;color:var(--ink-3)">The template and the full spec are in <a style="color:var(--blue-text)" href="${MAIN}">Lumovi/main-sponsor</a>.</p></div>
  <ul class="specs">
    <li><b>A picture</b><span>One for light mode and one for dark, 408 × 136, with logos and words inside the middle 360 × 88.</span></li>
    <li><b>Its file</b><span>PNG, WebP, GIF or animated WebP, up to 150 KB still or 500 KB animated. An animation plays once, for 5 seconds at most.</span></li>
    <li><b>A line</b><span>Up to 32 characters.</span></li>
    <li><b>A link</b><span>An https address. People see its domain before they click.</span></li>
  </ul>
</div></section>

<section class="end"><div class="wrap">
  <h2>Thank you for thinking of it.</h2>
  <p>Any amount helps.</p>
  <div class="ctas"><a class="btn btn-primary" href="${GH}">Sponsor on GitHub</a><a class="btn btn-quiet" href="${MAIN}">The card’s spec ${icon('arrow-right', 16)}</a></div>
</div></section>
`

export const sponsor: SitePage = { id: 'sponsor', title: 'Sponsor', css: CSS, body: BODY }
