/**
 * Sketch 3, Shows its work: an index, set like a catalogue. Type carries the first screen,
 * then a wall of real screens, every one of them Lumovi's own; then the three ways Lumovi
 * shows its work (the kubectl, the approval, the record) at their own size, an index of what
 * it does by job, and the facts as a specification. The one motion is the brand's Sweep: the
 * wall lights up once, from the bottom-left corner, as the mark's light does.
 */
import { icon } from '../lucide.ts'
import { logo, page, shot } from './shared.ts'

const CSS = `
.wrap { max-width: 1320px; margin: 0 auto; padding: 0 max(3vw, 20px); }
nav { border-bottom: 1px solid var(--line); }
nav .wrap { display: flex; align-items: center; height: 60px; gap: 32px; }
nav .links { display: flex; gap: 28px; font-size: 14px; color: var(--ink-3); margin-left: auto; }
nav .links a:hover { color: var(--ink); }
nav .dl { font-size: 14px; font-weight: 500; color: var(--blue-text); display: inline-flex; gap: 6px; align-items: center; }
.logo svg { height: 20px; width: auto; }
.phone-only, .wall.phone-only { display: none; }

.mast { display: grid; grid-template-columns: minmax(0, 8fr) minmax(0, 4fr); gap: 48px; align-items: end; padding-top: 88px; padding-bottom: 56px; }
.mast h1 { font-size: clamp(48px, 6.6vw, 100px); letter-spacing: -0.055em; line-height: 0.96; }
.mast p { font-size: 18px; color: var(--ink-3); }
.mast .ctas { display: flex; gap: 16px; align-items: center; margin-top: 24px; flex-wrap: wrap; }

.wall { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 10px; padding: 0 10px; }
.wall .shot { border-radius: 8px; overflow: hidden; box-shadow: 0 0 0 1px var(--line); }
.wall-note { display: flex; justify-content: space-between; gap: 24px; padding-top: 16px; font-size: 13px; color: var(--ink-3); }
/* The Sweep: each screen lights up once, later the further it is from the bottom-left corner. */
.wall .shot { animation: lit 900ms var(--ease) both; animation-delay: calc(var(--d) * 55ms); }
@keyframes lit { from { opacity: 0; filter: brightness(1.6) saturate(0.6); } }
[data-still] .wall .shot { animation: none; }

section.wrap { margin-top: 128px; }
.sec-head { display: grid; grid-template-columns: minmax(0, 4fr) minmax(0, 8fr); gap: 48px; padding-bottom: 40px; border-bottom: 1px solid var(--ink); }
.sec-head h2 { font-size: clamp(32px, 3.6vw, 52px); }
.sec-head p { font-size: 19px; color: var(--ink-3); max-width: 640px; align-self: end; }

.proofs { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 0; }
.proof { padding: 32px 32px 0 0; border-right: 1px solid var(--line); }
.proof + .proof { padding-left: 32px; }
.proof:last-child { border-right: 0; padding-right: 0; }
.proof h3 { font-size: 22px; letter-spacing: -0.02em; }
.proof p { color: var(--ink-3); font-size: 15px; margin-top: 8px; min-height: 4.5em; }
.proof .shot { margin-top: 24px; border-radius: 10px; overflow: hidden; box-shadow: 0 0 0 1px var(--line); }

.index { list-style: none; margin: 0; padding: 0; }
.index li { border-bottom: 1px solid var(--line); }
.index summary { list-style: none; display: grid; grid-template-columns: minmax(0, 4fr) minmax(0, 6fr) minmax(0, 2fr); gap: 48px; padding: 26px 0; cursor: pointer; align-items: baseline; }
.index summary::-webkit-details-marker { display: none; }
.index summary b { font-size: 26px; font-weight: 600; letter-spacing: -0.03em; }
.index summary span { color: var(--ink-3); font-size: 16px; }
.index summary i { font-style: normal; font-family: var(--mono); font-size: 12px; color: var(--ink-3); text-align: right; display: flex; gap: 8px; justify-content: flex-end; align-items: center; }
.index summary:hover b { color: var(--blue-text); }
.index details[open] summary i .i { transform: rotate(180deg); }
.index .open { display: grid; grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); gap: 24px; padding: 0 0 40px; }
.index .open .shot { border-radius: 10px; overflow: hidden; box-shadow: 0 0 0 1px var(--line); }

.spec { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: 48px; margin: 0; }
.spec div { display: grid; grid-template-columns: minmax(0, 2fr) minmax(0, 5fr); gap: 24px; padding: 18px 0; border-bottom: 1px solid var(--line); }
.spec dt { color: var(--ink-3); font-size: 15px; }
.spec dd { margin: 0; font-size: 16px; }
.spec code { font-size: 13px; overflow-wrap: anywhere; }

.get { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 0; }
.get a { padding: 28px 28px 32px 0; border-right: 1px solid var(--line); display: block; }
.get a + a { padding-left: 28px; }
.get a:last-child { border-right: 0; }
.get b { display: flex; justify-content: space-between; align-items: center; font-size: 22px; letter-spacing: -0.02em; font-weight: 600; }
.get b .i { color: var(--blue-text); }
.get span { display: block; color: var(--ink-3); font-size: 15px; margin-top: 8px; }
.get a:hover b { color: var(--blue-text); }

footer { margin-top: 128px; border-top: 1px solid var(--ink); padding: 32px 0 56px; font-size: 14px; color: var(--ink-3); }
footer .wrap { display: flex; gap: 32px; align-items: center; flex-wrap: wrap; }
footer .links { display: flex; gap: 24px; margin-left: auto; flex-wrap: wrap; }
footer a:hover { color: var(--ink); }

@media (max-width: 760px) {
  nav .links { display: none; }
  nav .wrap { justify-content: space-between; }
  .mast { grid-template-columns: 1fr; gap: 20px; padding-top: 48px; padding-bottom: 32px; }
  .mast h1 { font-size: 46px; }
  .mast p { font-size: 17px; }
  .desk-only { display: none !important; }
  .phone-only, .wall.phone-only { display: grid; }
  .wall { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; padding: 0 8px; }
  .wall .shot { border-radius: 14px; }
  .wall-note { flex-direction: column; gap: 4px; }
  section.wrap { margin-top: 80px; }
  .sec-head { grid-template-columns: 1fr; gap: 16px; padding-bottom: 28px; }
  .sec-head p { font-size: 17px; }
  .proofs, .get { grid-template-columns: 1fr; }
  .proof, .proof + .proof, .get a, .get a + a { padding: 28px 0; border-right: 0; border-bottom: 1px solid var(--line); }
  .proof p { min-height: 0; }
  .index summary { grid-template-columns: 1fr; gap: 6px; padding: 22px 0; }
  .index summary b { font-size: 22px; }
  .index summary i { justify-content: flex-start; }
  .index .open { grid-template-columns: 1fr; }
  .spec { grid-template-columns: 1fr; }
  .spec div { grid-template-columns: minmax(0, 2fr) minmax(0, 3fr); gap: 16px; }
}
`

/** The wall: screens in rows, and how far each is from the bottom-left corner, for the Sweep. */
const WALL: [string, string][] = [
  ['overview', 'A cluster’s overview'],
  ['map', 'The Map, from a gateway to a node'],
  ['logs', 'Logs of every pod, merged'],
  ['events-timeline', 'Events on a timeline'],
  ['right-sizing', 'Right-sizing from a week of usage'],
  ['helm', 'A Helm release’s history'],
  ['assistant-approval', 'An AI assistant’s change, waiting for approval'],
  ['workloads', 'Every workload, with its health'],
  ['fleet', 'A fleet of clusters'],
  ['access-profiles', 'Access profiles for a team'],
  ['create', 'Creating a Deployment from a form'],
  ['argo-cd', 'A plugin’s page for Argo CD'],
  ['audit', 'The audit log'],
  ['metrics', 'Usage over six hours'],
  ['karpenter', 'A plugin’s page for Karpenter'],
  ['command-palette', 'The command palette'],
  ['assistant-permissions', 'What AI assistants may do'],
  ['nodes', 'Nodes, one under memory pressure'],
]
const COLS = 6
const ROWS = WALL.length / COLS
const wall = WALL.map(([name, alt], i) => {
  const row = Math.floor(i / COLS)
  const d = (i % COLS) + (ROWS - 1 - row)
  return shot({ name, alt, density: '1x', cls: '', eager: true }).replace(
    '<span class="shot ',
    `<span style="--d:${d}" class="shot `,
  )
}).join('')
const PHONES = ['phone-overview', 'phone-pods', 'phone-approval', 'phone-pod']
const phoneWall = PHONES.map((name, i) =>
  shot({
    name,
    alt: name.replace('phone-', 'Lumovi on a phone: '),
    density: '1x',
    eager: true,
  }).replace(
    '<span class="shot ',
    `<span style="--d:${(i % 2) + (1 - Math.floor(i / 2))}" class="shot `,
  ),
).join('')

interface Entry {
  job: string
  what: string
  screens: string[]
  open?: string
}
const INDEX: Entry[] = [
  {
    job: 'See what’s wrong',
    what: 'An overview with what needs attention first, alerts, warning notifications, and events as a list or a timeline.',
    screens: ['overview', 'alerts', 'events-timeline'],
  },
  {
    job: 'Find and understand',
    what: 'A list for every kind, 26 built in and every custom resource, the Map of what leads where, search and ⌘K.',
    screens: ['workloads', 'map', 'command-palette'],
  },
  {
    job: 'Debug',
    what: 'A workload’s logs merged across its pods, a shell, attach, a node shell, and on the desktop, terminals and port forwards.',
    screens: ['logs', 'shell', 'terminal'],
  },
  {
    job: 'Change safely',
    what: 'Every change shows its kubectl, checks your permissions first, offers undo, and asks for the name in production.',
    screens: ['scale', 'create', 'delete'],
  },
  {
    job: 'Let an assistant help',
    what: 'The built-in MCP server: any MCP client works as you, and each change waits for your answer, on your desk or your phone.',
    screens: ['assistant-approval', 'assistant-permissions', 'phone-approval'],
    open: `<div class="open">${shot({ name: 'assistant-approval', alt: 'An assistant’s change waiting: its reason, the diff and the kubectl.', density: '1x', box: { x: 380, y: 72, w: 680, h: 613 } })}${shot({ name: 'assistant-permissions', alt: 'What AI assistants may do, and where: defaults, rules for some clusters and namespaces.', density: '1x', box: { x: 245, y: 0, w: 1195, h: 900 } })}</div>`,
  },
  {
    job: 'Capacity',
    what: 'Usage over time, right-sizing from a week of usage, and a metrics stack installed where there’s none.',
    screens: ['metrics', 'right-sizing', 'pod-metrics'],
  },
  {
    job: 'Helm and plugins',
    what: 'Releases, history, rollback and dry-run upgrades. 32 plugins for the tools your cluster already runs.',
    screens: ['helm', 'plugin', 'argo-cd'],
  },
  {
    job: 'Your team',
    what: 'One address with single sign-on, Access on top of RBAC, a fleet of clusters, and a phone’s browser.',
    screens: ['access-profiles', 'fleet', 'phone-overview'],
  },
  {
    job: 'The record',
    what: 'Everything done through Lumovi, by whom and how it was approved, hash-chained, so an edit or a gap shows.',
    screens: ['audit', 'audit-checked'],
  },
]
const entry = (e: Entry) =>
  `<li><details${e.open ? ' open' : ''}><summary><b>${e.job}</b><span>${e.what}</span><i>${e.screens.length} screens ${icon('chevron-down', 14)}</i></summary>${e.open ?? ''}</details></li>`

const SPEC: [string, string][] = [
  ['What it is', 'A Kubernetes dashboard with a built-in MCP server'],
  ['On the desktop', 'macOS 13 or later, Windows 10 or later, 64-bit Linux'],
  ['In a cluster', 'A container image and a Helm chart, for one cluster or a fleet'],
  [
    'On a phone',
    'The team server in a phone’s browser: reads; approves, scales, restarts, cordons',
  ],
  ['Kubernetes', '1.25 or later, and every custom resource it serves'],
  ['Installs in your cluster', 'Nothing, unless you run the team server there'],
  ['AI assistants', 'Any MCP client, 14 tools, as you, within your RBAC'],
  ['Each change', 'Its kubectl shown; permissions checked first; an assistant’s waits for you'],
  ['The record', 'Hash-chained: an edit or a gap shows, checked with jq and sha256sum'],
  ['Plugins', '32, for the tools your cluster already runs'],
  ['Telemetry', 'None. No account, and no analytics on this site'],
  ['Licence and price', 'Apache 2.0, free. Releases signed, with SBOMs'],
]

const BODY = `
<nav><div class="wrap">
  <a href="#">${logo(20)}</a>
  <div class="links"><a href="#">What it does</a><a href="#">How it works</a><a href="#">Security</a><a href="#">Docs</a><a href="#">GitHub</a></div>
  <a class="dl" href="#get">Download ${icon('arrow-down', 15)}</a>
</div></nav>

<header class="wrap mast">
  <h1>A Kubernetes dashboard<br><span class="dim">that shows its work.</span></h1>
  <div><p>Lumovi has a built-in MCP server, so your AI assistant works on your clusters as you, and by default each change waits for you. Every change shows its kubectl. Everything done is on the record.</p>
  <div class="ctas"><a class="btn btn-primary" href="#get">Download for Mac</a><a class="btn btn-quiet" href="#get">Other ways ${icon('arrow-right', 16)}</a></div></div>
</header>
<div class="wall desk-only">${wall}</div>
<div class="wall phone-only">${phoneWall}</div>
<div class="wrap wall-note"><span>Every screen on this page is Lumovi's own, from its repository, in light and dark.</span><span>Free and open source</span></div>

<section class="wrap">
  <div class="sec-head"><h2>Three ways it shows its work.</h2><p>Nothing happens behind your back, whether it's you, your team or an assistant making the change.</p></div>
  <div class="proofs">
    <div class="proof"><h3>The kubectl</h3><p>Every change says what it is in kubectl, before it's made. Copy it, learn from it, or run it yourself.</p>${shot({ name: 'scale', alt: 'Scaling storefront from 3 to 5: the pods it adds, and its kubectl command.', box: { x: 480, y: 108, w: 480, h: 513 } })}</div>
    <div class="proof"><h3>The approval</h3><p>An assistant's change waits with its reason and its diff, checked by the cluster, until you answer.</p>${shot({ name: 'assistant-approval', alt: 'An assistant’s reason and the diff it makes, checked by the cluster.', box: { x: 381, y: 73, w: 678, h: 538 } })}</div>
    <div class="proof"><h3>The record</h3><p>Who did what, through what, and how it was approved. Each entry follows from the one before, so an edit or a gap shows.</p>${shot({ name: 'audit', alt: 'One entry of the record: made through an AI assistant as Jane, approved by her after 18 seconds.', box: { x: 1001, y: 52, w: 439, h: 640 } })}</div>
  </div>
</section>

<section class="wrap">
  <div class="sec-head"><h2>What it does.</h2><p>By the job you came to do. Each line opens to its screens.</p></div>
  <ul class="index">${INDEX.map(entry).join('')}</ul>
</section>

<section class="wrap">
  <div class="sec-head"><h2>Specification.</h2><p>The facts, as plainly as they can be put.</p></div>
  <dl class="spec">${SPEC.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl>
</section>

<section class="wrap" id="get">
  <div class="sec-head"><h2>Get Lumovi.</h2><p>The same app and the same version, wherever it runs.</p></div>
  <div class="get">
    <a href="#"><b>macOS ${icon('arrow-down', 20)}</b><span>Apple silicon and Intel. Or <code>brew install --cask lumovi/tap/lumovi</code></span></a>
    <a href="#"><b>Windows ${icon('arrow-down', 20)}</b><span>Windows 10 or later.</span></a>
    <a href="#"><b>Linux ${icon('arrow-down', 20)}</b><span>AppImage, .deb or .rpm, x64 and arm64.</span></a>
    <a href="#"><b>In your cluster ${icon('arrow-right', 20)}</b><span><code>helm install lumovi oci://ghcr.io/lumovi/charts/lumovi -n lumovi --create-namespace</code></span></a>
  </div>
</section>

<footer><div class="wrap">${logo(18)}<span>A Kubernetes dashboard with a built-in MCP server, on your desktop or in your cluster.</span>
  <div class="links"><a href="#">Docs</a><a href="#">GitHub</a><a href="#">Releases</a><a href="#">Security</a><a href="#">Sponsor</a><a href="#">Privacy</a></div>
</div></footer>
`

export const catalog = {
  id: 'catalog',
  name: 'Shows its work',
  html: () => page({ title: 'Lumovi', css: CSS, body: BODY }),
}
