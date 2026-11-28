/**
 * What's new (/whats-new): releases as people read them. The newest large, then the ones before
 * it, each with its version, date and the opening of its CHANGELOG entry, word for word, and a
 * link to every change. The site builds it from the CHANGELOG of the release it's pointed at;
 * these are 1.24.0's and the four before it.
 */
import { icon } from '../../lucide.ts'
import { PATHS, type SitePage } from './chrome.ts'

const REL = (v: string) => `https://github.com/Lumovi/Lumovi/releases/tag/v${v}`

const CSS = `
.latest { margin: 80px auto 0; max-width: 880px; padding: 48px; border-radius: 24px; background: var(--bg-2); }
.latest .when { font-size: 15px; color: var(--ink-3); }
.latest h2 { font-size: clamp(40px, 5vw, 64px); margin-top: 6px; }
.latest p { margin-top: 20px; font-size: 18px; max-width: 680px; }
.latest .row { display: flex; gap: 16px; flex-wrap: wrap; margin-top: 28px; align-items: center; }
.latest ul { list-style: none; margin: 32px 0 0; padding: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0 32px; }
.latest li { padding: 16px 0; border-top: 1px solid var(--line); font-size: 16px; }
.latest li b { display: block; font-weight: 600; }
.latest li span { color: var(--ink-3); font-size: 15px; }
.earlier { margin: 96px auto 0; max-width: 880px; }
.earlier h2 { font-size: clamp(28px, 3vw, 40px); padding-bottom: 20px; border-bottom: 1px solid var(--ink); }
.rel { display: grid; grid-template-columns: 180px minmax(0, 1fr); gap: 32px; padding: 32px 0; border-bottom: 1px solid var(--line); }
.rel b { font-size: 24px; font-weight: 600; letter-spacing: -0.03em; display: block; }
.rel .date { color: var(--ink-3); font-size: 14px; }
.rel p { font-size: 16px; color: var(--ink-3); }
.rel p + p { margin-top: 10px; }
.rel a { display: inline-flex; gap: 6px; align-items: center; margin-top: 12px; font-weight: 500; font-size: 15px; color: var(--blue-text); }
.all { text-align: center; padding: 72px 0 140px; }
.all a { color: var(--blue-text); font-weight: 500; }
@media (max-width: 760px) {
  .latest { padding: 28px; margin-top: 48px; border-radius: 20px; }
  .latest p { font-size: 17px; }
  .latest ul { grid-template-columns: 1fr; }
  .earlier { margin-top: 64px; }
  .rel { grid-template-columns: 1fr; gap: 10px; }
  .all { padding: 56px 0 96px; }
}
`

const EARLIER: [v: string, date: string, paras: string[]][] = [
  [
    '1.23.2',
    'October 25, 2026',
    [
      '1.23.2 has one security fix, for Lumovi on a server: where a server fetches charts from public addresses alone, it now connects only to the addresses it checked, and fetches every chart itself. A chart from a repository whose index lists no digest is refused there.',
    ],
  ],
  [
    '1.23.1',
    'October 24, 2026',
    [
      '1.23.1 makes Lumovi for Linux start again. From 1.18.0 to 1.23.0, three to five of each version’s six Linux downloads were packed with the other architecture’s terminals, and stopped as they started. It also keeps a log you’re following at its newest line.',
    ],
  ],
  [
    '1.23.0',
    'October 22, 2026',
    [
      '1.23.0 has two security fixes: every object’s name and namespace is checked before the cluster is asked, and an answer that isn’t the object asked for is refused; and on a server, people’s groups follow the sign-in provider, and someone it disables is signed out.',
      'It also adds a Search page, a Settings screen with keyboard shortcuts of your own, several clusters in one list, a Map of the whole cluster, Helm repositories with a chart browser and Update available, Compare with…, certificates in Secrets, quotas that show how full they are, links to what you’re looking at, tabs that move to a window of their own, and adding EKS clusters from AWS.',
    ],
  ],
  [
    '1.22.1',
    'October 15, 2026',
    [
      '1.22.1 makes the pages Lumovi’s plugins draw look and work like Lumovi’s own: a page that is one list, such as Argo CD’s Applications, is drawn as Lumovi’s lists are, with their count, chips, filter and pages of rows, and every plugin’s page is framed as Lumovi’s are.',
    ],
  ],
]

const BODY = `
<header class="head"><div class="wrap">
  <h1>What’s new.<br><span class="dim">Every release, as it came.</span></h1>
  <p class="lead">Lumovi is released as one version, on your desktop and in your cluster. The desktop app updates itself; in a cluster, helm upgrade brings the same version.</p>
</div></header>

<div class="wrap">
<article class="latest rise">
  <span class="when">The latest · November 28, 2026</span>
  <h2>Lumovi 1.24.0</h2>
  <p>1.24.0 has one security update: the desktop app runs on Electron 44.9.3.</p>
  <p>It adds ⌘F (Ctrl+F) in every YAML view and diff: one find bar, which the editors share, and a Find button over YAML. A plugin can now list its objects in the detail of what they point at, and count its reports against workloads in a new Findings column; Trivy Operator’s plugin does both, and draws a Security page of what to fix first. An install’s or upgrade’s review hides Secrets’ values until asked. It’s built with Lumovi-plugins 1.7.0.</p>
  <ul>
    <li><b>Find in YAML</b><span>⌘F in every YAML view and diff, with a Find button over YAML.</span></li>
    <li><b>Objects that point here</b><span>A plugin lists its objects in the detail of what they point at.</span></li>
    <li><b>Findings</b><span>A new column on workload lists, showing the worst a scanner found in each.</span></li>
    <li><b>Trivy’s Security page</b><span>What to fix first, from what Trivy Operator found.</span></li>
  </ul>
  <div class="row"><a class="btn btn-primary" href="${PATHS.download.file}">Download 1.24.0</a><a class="btn btn-quiet" href="${REL('1.24.0')}">Every change in 1.24.0 ${icon('arrow-right', 16)}</a></div>
</article>

<section class="earlier">
  <h2>Before it</h2>
  ${EARLIER.map(([v, date, paras]) => `<div class="rel"><div><b>${v}</b><span class="date">${date}</span></div><div>${paras.map((p) => `<p>${p}</p>`).join('')}<a href="${REL(v)}">Every change in ${v} ${icon('arrow-right', 15)}</a></div></div>`).join('')}
</section>
<p class="all"><a href="https://github.com/Lumovi/Lumovi/blob/main/CHANGELOG.md">Every release since 1.0, in the changelog</a></p>
</div>
`

export const whatsNew: SitePage = { id: 'whats-new', title: 'What’s new', css: CSS, body: BODY }
