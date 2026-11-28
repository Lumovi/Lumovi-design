/**
 * Privacy (/privacy): what this site keeps (nothing), and what the app connects to, from the
 * README’s "No telemetry, no accounts" at 1.24.0. Today’s /privacy keeps its address.
 */
import { EXTERNAL, type SitePage } from './chrome.ts'

const CSS = `
.doc { max-width: 760px; margin: 80px auto 0; padding-bottom: 140px; }
.doc h2 { font-size: clamp(28px, 3vw, 40px); margin-top: 72px; }
.doc h2:first-child { margin-top: 0; }
.doc p { margin-top: 16px; font-size: 18px; color: var(--ink-3); }
.doc p b { color: var(--ink); font-weight: 600; }
.doc a { color: var(--blue-text); }
.conn { list-style: none; margin: 28px 0 0; padding: 0; }
.conn li { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); gap: 32px; padding: 18px 0; border-bottom: 1px solid var(--line); }
.conn li:first-child { border-top: 1px solid var(--line); }
.conn b { font-weight: 600; }
.conn span { color: var(--ink-3); font-size: 16px; }
.updated { margin-top: 72px; font-size: 14px; color: var(--ink-3); }
@media (max-width: 760px) {
  .doc { margin-top: 48px; padding-bottom: 96px; }
  .doc p { font-size: 17px; }
  .conn li { grid-template-columns: 1fr; gap: 4px; }
}
`

const CONN: [string, string][] = [
  ['Your clusters', 'What you open, as kubectl would, and through them Prometheus.'],
  ['Chart repositories and registries', 'Those you install or upgrade from.'],
  ['Artifact Hub', 'When you search it for charts.'],
  [
    'AWS, through your aws CLI',
    'When you add clusters from AWS, your own aws CLI asks AWS. Lumovi doesn\u2019t.',
  ],
  ['dl.k8s.io', 'For the kubectl each terminal gets. You can turn it off.'],
  ['GitHub, for new versions', 'To look for a newer Lumovi. You can turn it off.'],
  [
    'GitHub, for newer plugins',
    'Only when you open Plugins or press Check now. An organization’s policy can turn it off.',
  ],
  [
    'GitHub, for the sponsor card',
    'A few seconds after it starts, and every hour. It sends nothing but the request: no cookies, no IDs, nothing about you or your clusters.',
  ],
]

const BODY = `
<header class="head"><div class="wrap">
  <h1><span class="ph">Privacy.</span><br><span class="dim"><span class="ph">What’s kept,</span> <span class="ph">and what isn’t.</span></span></h1>
  <p class="lead">Lumovi has no telemetry and no accounts. This website runs no analytics code; it keeps only the daily totals its host counts anyway.</p>
</div></header>

<div class="wrap"><article class="doc">
  <h2>This website</h2>
  <p>Its pages run no analytics code and set no cookies of their own. Cloudflare, which serves the site, adds four things to it:</p>
  <ul class="conn host">
    <li><b>A bot check\u2019s cookie</b><span>__cf_bm, kept for 30 minutes, to tell people from bots.</span></li>
    <li><b>A bot check\u2019s script</b><span>It runs in your browser for the same reason. It comes from lumovi.dev, but isn\u2019t part of the site\u2019s own code.</span></li>
    <li><b>Network-error reports</b><span>If a page or file fails to load, your browser may report the failure, with its address and the error, to Cloudflare. Pages that load are never reported.</span></li>
    <li><b>Email addresses, rewritten</b><span>An address on a page is replaced, and a script puts it back, against address harvesting.</span></li>
  </ul>
  <p>To know how many people visit, Lumovi keeps the daily totals Cloudflare counts for the domain anyway: requests, page views, approximate visitors, the countries requests come from, and the most visited pages. Nothing is added to the pages for them, and they’re kept in a private repository, for the project’s own use.</p>
  <p>The download page asks GitHub for the latest release, and so does a download button when you click it, from your browser. GitHub sees those requests, and the files you download come from GitHub too. If you choose a theme at the bottom of a page, your browser remembers it, and nothing else.</p>

  <h2>The desktop app</h2>
  <p>It has no telemetry and no account. It connects only to these:</p>
  <ul class="conn">${CONN.map(([what, why]) => `<li><b>${what}</b><span>${why}</span></li>`).join('')}</ul>
  <p>The docs list <a href="${EXTERNAL.docs}">what it connects to</a>, in full.</p>

  <h2>The team server</h2>
  <p>It runs where you put it, and keeps its state there: who’s signed in, each person’s settings, and the record. It sends nothing about you or your clusters to the Lumovi project. It reads the sidebar\u2019s sponsor card from GitHub, sending nothing but the request.</p>

  <h2>Questions</h2>
  <p>Ask on <a href="${EXTERNAL.github}">GitHub</a>. For anything about security, write to <a href="mailto:security@lumovi.dev">security@lumovi.dev</a>.</p>
  <p class="updated">Last changed November 28, 2026.</p>
</article></div>
`

export const privacy: SitePage = { id: 'privacy', title: 'Privacy', css: CSS, body: BODY }
