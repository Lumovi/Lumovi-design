/**
 * Sketch 2, A day in production: one day on the mock cluster the screenshots show, told by the
 * clock. Every time and every name comes from the screens themselves: the credentials that
 * rotate at 11:58 and the restart approved at 12:10 are the audit log's; the slowdown since
 * 14:00 is the assistant's own reason. Time is the page's structure and its one motion: the
 * hour you're reading lights up on the rail.
 */
import { icon } from '../lucide.ts'
import { logo, page, shot } from './shared.ts'

const CSS = `
:root { --rail: 200px; }
.wrap { max-width: 1240px; margin: 0 auto; padding: 0 max(4vw, 20px); }
nav .wrap { display: flex; align-items: center; height: 64px; gap: 28px; }
nav .links { display: flex; gap: 24px; font-size: 14px; color: var(--ink-3); margin-left: auto; }
nav .links a:hover { color: var(--ink); }
nav .btn { height: 34px; padding: 0 16px; font-size: 14px; }
.logo svg { height: 20px; width: auto; }
.phone-only { display: none; }

.hero { padding: 96px 0 120px; display: grid; grid-template-columns: var(--rail) minmax(0, 1fr); }
.hero .when { font-family: var(--mono); font-size: 15px; color: var(--ink-3); padding-top: 22px; }
.hero h1 { font-size: clamp(44px, 6vw, 84px); max-width: 15ch; }
.hero p { font-size: 20px; color: var(--ink-3); max-width: 600px; margin-top: 28px; }
.ctas { display: flex; gap: 20px; align-items: center; margin-top: 36px; flex-wrap: wrap; }

.day { position: relative; }
.beat { display: grid; grid-template-columns: var(--rail) minmax(0, 1fr); padding: 0 0 120px; position: relative; }
.beat::before { content: ''; position: absolute; left: 9px; top: 64px; bottom: 16px; width: 1px; background: var(--line); }
.beat:last-child::before { display: none; }
.time { position: sticky; top: 96px; align-self: start; font-family: var(--mono); font-weight: 500; font-size: 40px; letter-spacing: -0.03em; line-height: 1; color: var(--ink); transition: color 400ms var(--ease); }
.time::before { content: ''; display: block; width: 19px; height: 19px; border-radius: 50%; margin-bottom: 20px; background: var(--bg); box-shadow: inset 0 0 0 1px var(--line-2); }
.beat.now .time::before { box-shadow: inset 0 0 0 6px var(--ink); }
.js .beat .time { color: var(--ink-3); }
.js .beat.now .time { color: var(--ink); }
.beat h2 { font-size: clamp(30px, 3.4vw, 46px); max-width: 22ch; }
.beat p { margin-top: 18px; font-size: 19px; color: var(--ink-3); max-width: 620px; }
.beat .pic { margin-top: 48px; border-radius: 14px; overflow: hidden; box-shadow: 0 0 0 1px var(--line), 0 30px 60px -30px rgb(0 0 0 / 0.3); }
.beat .pic.narrow { max-width: 520px; }
.beat .pic.mid { max-width: 760px; }
.beat .pair { display: flex; gap: 40px; align-items: flex-end; margin-top: 48px; }
.beat .pair .pic { margin: 0; }
.beat .phone { width: 300px; flex: none; border-radius: 40px; padding: 9px; background: #0a0a0a; box-shadow: 0 0 0 1px var(--line-2), 0 40px 80px -30px rgb(0 0 0 / 0.5); }
.beat .phone .shot { border-radius: 32px; overflow: hidden; }
.beat.quiet h2 { color: var(--ink-3); }

.never { border-top: 1px solid var(--line); padding: 120px 0; display: grid; grid-template-columns: var(--rail) minmax(0, 1fr); }
.never h2 { font-size: clamp(34px, 4vw, 56px); }
.never ul { list-style: none; padding: 0; margin: 48px 0 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0 48px; }
.never li { padding: 22px 0; border-top: 1px solid var(--line); font-size: 18px; }
.never li span { display: block; color: var(--ink-3); font-size: 16px; margin-top: 4px; }

.where { border-top: 1px solid var(--line); padding: 120px 0; display: grid; grid-template-columns: var(--rail) minmax(0, 1fr); }
.where h2 { font-size: clamp(34px, 4vw, 56px); }
.rows { margin-top: 48px; }
.row { display: grid; grid-template-columns: 220px minmax(0, 1fr) auto; gap: 24px; align-items: center; padding: 22px 0; border-top: 1px solid var(--line); }
.row:last-child { border-bottom: 1px solid var(--line); }
.row b { font-size: 18px; font-weight: 600; }
.row p { color: var(--ink-3); font-size: 16px; }
.row code { display: block; margin-top: 6px; color: var(--ink); font-size: 13px; overflow-wrap: anywhere; }
.row .btn { height: 38px; font-size: 15px; }

footer { border-top: 1px solid var(--line); padding: 48px 0 64px; color: var(--ink-3); font-size: 14px; }
footer .wrap { display: flex; gap: 32px; align-items: center; flex-wrap: wrap; }
footer .links { display: flex; gap: 24px; flex-wrap: wrap; margin-left: auto; }
footer a:hover { color: var(--ink); }

@media (max-width: 760px) {
  :root { --rail: 0px; }
  nav .links { display: none; }
  nav .wrap { justify-content: space-between; }
  .hero { display: block; padding: 48px 0 72px; }
  .hero .when { padding: 0 0 16px; }
  .hero h1 { font-size: 44px; }
  .hero p { font-size: 18px; }
  .beat { display: block; padding: 0 0 72px 36px; }
  .beat::before { left: 9px; top: 0; }
  .time { position: static; font-size: 28px; margin-bottom: 14px; }
  .time::before { position: absolute; left: 0; top: 4px; margin: 0; }
  .js .beat .time { color: var(--ink); }
  .beat h2 { font-size: 28px; }
  .beat p { font-size: 17px; }
  .beat .pic { margin-top: 28px; border-radius: 10px; }
  .beat .pair { display: block; margin-top: 28px; }
  .beat .phone { width: 82%; max-width: 300px; border-radius: 34px; padding: 7px; }
  .beat .phone .shot { border-radius: 28px; }
  .desk-only { display: none !important; }
  .phone-only { display: block; }
  .never, .where { display: block; padding: 72px 0; }
  .never ul { grid-template-columns: 1fr; margin-top: 28px; }
  .row { grid-template-columns: 1fr; gap: 10px; }
  .row .btn { justify-self: start; }
  footer .links { margin-left: 0; }
}
`

interface Beat {
  time: string
  title: string
  text: string
  pic?: string
  quiet?: boolean
}

const beat = (b: Beat) =>
  `<article class="beat${b.quiet ? ' quiet' : ''}"><div class="time">${b.time}</div><div><h2>${b.title}</h2><p>${b.text}</p>${b.pic ?? ''}</div></article>`

const pic = (cls: string, desk: string, phone?: string) =>
  phone
    ? `<div class="pic ${cls} desk-only">${desk}</div><div class="pic phone-only">${phone}</div>`
    : `<div class="pic ${cls}">${desk}</div>`

const BEATS: Beat[] = [
  {
    time: '11:58',
    title: 'The database’s credentials rotate.',
    text: 'Nothing looks different yet. Checkout’s pods read the credentials only as they start.',
    quiet: true,
  },
  {
    time: '12:04',
    title: 'Checkout starts crash-looping, and it’s already at the top.',
    text: 'Lists of things with a status put the worst first, with its reason beside it. Every status in lists and details has its icon and its word.',
    pic: pic(
      'mid',
      shot({
        name: 'overview-attention',
        alt: 'Needs attention: checkout’s pods in CrashLoopBackOff, among the six worst objects, each with its status and reason.',
        box: { x: 270, y: 86, w: 650, h: 420 },
      }),
      shot({
        name: 'overview-attention',
        alt: 'Needs attention, worst first.',
        box: { x: 280, y: 130, w: 330, h: 370 },
      }),
    ),
  },
  {
    time: '12:06',
    title: 'Two of its three pods have restarted fourteen times.',
    text: 'The deployment, its pods, their restarts, logs, events and audit: one click from the list, without losing your place.',
    pic: pic(
      '',
      shot({
        name: 'deployment',
        alt: 'Deployment checkout in shop, degraded: two pods in CrashLoopBackOff with 14 and 13 restarts, one running.',
        box: { x: 244, y: 60, w: 1196, h: 360 },
      }),
      shot({
        name: 'phone-pods',
        alt: 'Pods on a phone, failing first: two of checkout’s pods in CrashLoopBackOff.',
        box: { x: 0, y: 150, w: 390, h: 420 },
      }),
    ),
  },
  {
    time: '12:10',
    title: 'Your assistant finds why, and asks to restart it. You say yes.',
    text: 'It works through Lumovi’s built-in MCP server, as you, inside your RBAC. The change waited for Jane for 18 seconds, and the record keeps its reason and the kubectl that does the same.',
    pic: pic(
      'narrow',
      shot({
        name: 'audit',
        alt: 'The record of the restart: made through an AI assistant acting as jane@example.com, approved by her after 18 seconds, with kubectl rollout restart and the assistant’s reason: the pods can’t reach the database since its credentials rotated at 11:58.',
        box: { x: 1001, y: 52, w: 439, h: 760 },
      }),
    ),
  },
  {
    time: '14:06',
    title: 'After lunch, checkout slows down.',
    text: 'Four alerts are firing. The overview has the cluster at a glance: nodes, pods, workloads and warnings, with CPU and memory over the last hour.',
    pic: pic(
      '',
      shot({
        name: 'overview',
        alt: 'The overview: 3 of 4 nodes ready, 28 pods running with 8 unhealthy, 8 of 12 workloads healthy, 12 warnings and 4 alerts firing; CPU 41%, memory 52%.',
        box: { x: 254, y: 72, w: 1160, h: 410 },
      }),
      shot({
        name: 'phone-overview',
        alt: 'The overview on a phone: nodes, pods, workloads, warnings, CPU.',
        box: { x: 0, y: 60, w: 390, h: 560 },
      }),
    ),
  },
  {
    time: '14:11',
    title: 'Your assistant asks to scale storefront to five. It waits for you.',
    text: 'Its reason, the diff it makes, and the kubectl command, checked by the cluster before you see it. Nothing changes until someone answers, and a change nobody answers expires.',
    pic: `<div class="pic mid desk-only">${shot({ name: 'assistant-approval', alt: 'An AI assistant asks to scale storefront to 5 replicas: checkout latency has doubled since 14:00 and storefront\u2019s pods are at 95% CPU. The diff, the kubectl, Reject and Approve.', box: { x: 380, y: 72, w: 680, h: 613 } })}</div>`,
  },
  {
    time: '14:12',
    title: 'You’re away from your desk. You approve it from your phone.',
    text: 'Your team’s Lumovi works in a phone’s browser. On a phone it reads, and makes only the few changes that can’t wait: an assistant’s change, scale, restart, cordon.',
    pic: `<div class="pair"><div class="phone">${shot({ name: 'phone-approval', alt: 'The same change waiting on a phone, with Reject and Approve.' })}</div></div>`,
  },
  {
    time: '18:00',
    title: 'At the end of the day, it’s all on the record.',
    text: 'Every change and how it was approved, every shell, logs and Secrets read, and sign-ins on a team server. Each entry follows from the one before, so an edit or a gap shows.',
    pic: pic(
      '',
      shot({
        name: 'audit',
        alt: 'The audit log, a day at a time: a shell on a node, an assistant reading logs as Jane, staging made read-only, a scale that failed, a Secret read, a delete refused, the restart approved at 12:10.',
        box: { x: 0, y: 52, w: 1000, h: 820 },
      }),
      shot({
        name: 'audit',
        alt: 'The audit log, a day at a time.',
        box: { x: 0, y: 290, w: 560, h: 600 },
      }),
    ),
  },
]

const never = (title: string, text: string) => `<li>${title}<span>${text}</span></li>`
const row = (title: string, text: string, code: string, cta: string) =>
  `<div class="row"><b>${title}</b><p>${text}${code ? `<code>${code}</code>` : ''}</p>${cta ? `<a class="btn ${cta.startsWith('Download') ? 'btn-primary' : 'btn-quiet'}" href="#">${cta}</a>` : ''}</div>`

const BODY = `
<nav><div class="wrap">
  <a href="#">${logo(20)}</a>
  <div class="links"><a href="#">The dashboard</a><a href="#">Assistants</a><a href="#">For teams</a><a href="#">Docs</a><a href="#">GitHub</a></div>
  <a class="btn btn-primary" href="#download">Download</a>
</div></nav>

<div class="wrap">
<header class="hero">
  <div class="when"></div>
  <div>
    <h1>When something breaks, Lumovi is the calm one.</h1>
    <p>A Kubernetes dashboard with a built-in MCP server, on your desktop or in your cluster. What's wrong comes first, your AI assistant does the work as you, and by default each change waits for you. This is one day on a production cluster.</p>
    <div class="ctas"><a class="btn btn-primary" href="#download">Download for Mac</a><a class="btn btn-quiet" href="#day">Start at 11:58 ${icon('arrow-down', 16)}</a></div>
  </div>
</header>

<section class="day" id="day">${BEATS.map(beat).join('')}</section>

<section class="never">
  <div></div>
  <div><h2>What Lumovi won't do.</h2>
  <ul>
    ${never('Install anything in your cluster.', 'The desktop app reads your clusters as kubectl does. The team server runs only where you put it.')}
    ${never('Send anything home.', 'No account, no telemetry. The website has no analytics either.')}
    ${never('Let an assistant do more than you can.', 'It acts as you, inside your RBAC, and Lumovi’s rules can only narrow that.')}
    ${never('Change a cluster made read-only.', 'Not a person’s change through Lumovi, and not an assistant’s, until it’s allowed again. On a team server, that holds for the whole team.')}
    ${never('Hide what it’s about to do.', 'Every change shows the kubectl that does the same, before it’s made.')}
    ${never('Cost anything.', 'Apache 2.0, kept free by its sponsors. Releases are signed, with SBOMs.')}
  </ul></div>
</section>

<section class="where" id="download">
  <div></div>
  <div><h2>The same app, wherever you are.</h2>
  <div class="rows">
    ${row('macOS', 'macOS 13 or later, Apple silicon and Intel.', 'brew install --cask lumovi/tap/lumovi', 'Download for Mac')}
    ${row('Windows', 'Windows 10 or later.', '', 'Download for Windows')}
    ${row('Linux', '64-bit, x64 and arm64: AppImage, .deb or .rpm.', '', 'Download for Linux')}
    ${row('In your cluster', 'For your team: single sign-on, Access on top of RBAC, one cluster or a fleet, and a phone’s browser.', 'helm install lumovi oci://ghcr.io/lumovi/charts/lumovi -n lumovi --create-namespace', 'How it works')}
  </div></div>
</section>
</div>

<footer><div class="wrap">
  ${logo(18)}<span>Free and open source. Every screen on this page is Lumovi's own.</span>
  <div class="links"><a href="#">Docs</a><a href="#">GitHub</a><a href="#">Releases</a><a href="#">Security</a><a href="#">Sponsor</a><a href="#">Privacy</a></div>
</div></footer>
`

// The one motion: the hour you're reading lights up on the rail.
const SCRIPT = `if(!document.documentElement.hasAttribute('data-still')){document.documentElement.classList.add('js');const io=new IntersectionObserver(es=>{for(const e of es)e.target.classList.toggle('now',e.isIntersecting)},{rootMargin:'-45% 0px -45% 0px'});for(const b of document.querySelectorAll('.beat'))io.observe(b)}else{for(const b of document.querySelectorAll('.beat'))b.classList.add('now')}`

export const day = {
  id: 'day',
  name: 'A day in production',
  html: () => page({ title: 'Lumovi', css: CSS, body: BODY, script: SCRIPT }),
}
