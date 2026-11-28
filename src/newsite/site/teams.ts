/**
 * For teams (/teams): Lumovi run in a cluster, for everyone. Signing in, Access (which only
 * narrows RBAC), a fleet, the phone in words, the record, and a chart that keeps to itself.
 */
import { icon } from '../../lucide.ts'
import { check, EXTERNAL, PATHS, pic, type SitePage } from './chrome.ts'

const CSS = `
.hero-pic { margin: 72px auto 0; max-width: 1100px; }
.hero-pic .shot.desk-only { border-radius: 14px; overflow: hidden; box-shadow: 0 0 0 1px var(--line), 0 50px 100px -30px rgb(0 0 0 / 0.28); animation: settle 1100ms var(--ease) 150ms both; }
@keyframes settle { from { opacity: 0; transform: translateY(32px) scale(0.985); } }
[data-still] .hero-pic .shot { animation: none; }
.head .cmd { margin-top: 32px; }
.duo { display: grid; grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); gap: 24px; margin-top: 64px; align-items: start; }
.duo .shot.desk-only, .solo .shot.desk-only { border-radius: 12px; overflow: hidden; box-shadow: 0 0 0 1px var(--line), 0 30px 60px -30px rgb(0 0 0 / 0.25); }
.duo figcaption, .solo figcaption { margin-top: 12px; font-size: 15px; color: var(--ink-3); }
.solo { max-width: 560px; margin: 64px auto 0; }
.four { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 24px; margin: 64px auto 0; max-width: 1040px; }
.four div { border-top: 1px solid var(--ink); padding-top: 16px; }
.four b { display: block; font-size: 17px; font-weight: 600; }
.four span { display: block; color: var(--ink-3); font-size: 15px; margin-top: 6px; }
.band-phone { text-align: center; padding: 96px 0; background: var(--bg-2); }
.band-phone h2 { font-size: clamp(30px, 3.4vw, 44px); }
.band-phone p { margin: 18px auto 0; max-width: 620px; color: var(--ink-3); font-size: 18px; }
.split .checks { margin-top: 28px; }
.end { text-align: center; padding: 140px 0; border-top: 1px solid var(--line); }
.end h2 { font-size: clamp(36px, 4.4vw, 60px); }
.end p { margin: 20px auto 0; max-width: 600px; color: var(--ink-3); font-size: 19px; }
.end .cmd { margin-top: 32px; }
@media (max-width: 760px) {
  .hero-pic { margin-top: 48px; }
  .duo { grid-template-columns: 1fr; margin-top: 40px; }
  .solo { margin-top: 40px; }
  .four { grid-template-columns: 1fr 1fr; gap: 20px; margin-top: 40px; }
  .band-phone { padding: 72px 0; }
  .end { padding: 88px 0; }
}
`

const HELM = 'helm install lumovi oci://ghcr.io/lumovi/charts/lumovi -n lumovi --create-namespace'
const FULL = { x: 0, y: 0, w: 1440, h: 848 }

const BODY = `
<header class="head"><div class="wrap">
  <h1><span class="ph">Lumovi</span> <span class="ph">for your team.</span><br><span class="dim"><span class="ph">One address,</span> <span class="ph">each person</span> <span class="ph">as themselves.</span></span></h1>
  <p class="lead">Run Lumovi in your cluster with its Helm chart, and your team opens it in a browser. Everyone signs in and works with their own RBAC. Access narrows what Lumovi lets each person do, a fleet brings every cluster to one place, and every change is on the record.</p>
  <span class="cmd">${icon('square-terminal', 16)}${HELM}</span>
  <div class="ctas"><a class="btn btn-quiet" href="${EXTERNAL.docs}">Running Lumovi in a cluster, in the docs ${icon('arrow-right', 16)}</a></div>
  <div class="hero-pic">${pic({ name: 'fleet', alt: 'A fleet of five clusters, three needing attention: each summed up with its nodes, pods, workloads, warnings, CPU and memory.', box: FULL, eager: true, phone: { x: 160, y: 70, h: 520 } })}</div>
</div></header>

<section class="ch" id="sign-in"><div class="wrap split">
  <div><h2>Everyone signs in as themselves.</h2>
  <ul class="checks">${check('With single sign-on, a token (Kubernetes 1.28 or later), or your proxy.')}${check('Groups follow your identity provider.')}${check('The browser holds no token, only a session cookie.')}${check('Lumovi never acts as Kubernetes’ own system users or groups.')}</ul></div>
  <div class="big rise">${pic({ name: 'server-single-sign-on', alt: 'Lumovi served from a cluster: signing in with single sign-on.', box: { x: 470, y: 250, w: 500, h: 360 }, phone: { x: 520, y: 280, h: 290 } })}</div>
</div></section>

<section class="ch tint" id="access"><div class="wrap">
  <div class="hd"><h2>Access: who may do what.<br><span class="dim">Never more than RBAC allows.</span></h2>
  <p>Profiles say what each group may do, grants give them where, and limits hold anyone back wherever they match. Check anyone, and see which grant or limit says so. Each person allows their own AI assistant, within the limits you set, and a cluster made read-only holds for the whole team.</p></div>
  <div class="duo">
    <figure class="rise" style="margin:0">${pic({ name: 'access-profiles', alt: 'Profiles side by side: what everyone signed in gets, and what developers, operators and auditors get where grants give it.', box: FULL, phone: { x: 130, y: 300, h: 470 } })}<figcaption>Profiles: what everyone gets, and what grants add.</figcaption></figure>
    <figure class="rise" style="margin:0">${pic({ name: 'access-check', alt: 'Checking an on-call developer in the shop namespace on production: what they may do, and which grant or limit says so.', box: { x: 600, y: 300, w: 840, h: 480 }, phone: { x: 480, y: 350, h: 400 } })}<figcaption>Check someone: what they may do here, and why.</figcaption></figure>
  </div>
  <div class="four">
    <div><b>Groups</b><span>From your identity provider, or people by name.</span></div>
    <div><b>Profiles</b><span>What a group may do: changes, shells, logs, Secrets, Helm, assistants.</span></div>
    <div><b>Grants</b><span>Where a profile applies: clusters and namespaces.</span></div>
    <div><b>Limits</b><span>What no one may do somewhere, whatever else they’re given.</span></div>
  </div>
</div></section>

<section class="ch" id="fleet"><div class="wrap">
  <div class="hd"><h2>Every cluster, in one place.<br><span class="dim">What needs attention first.</span></h2>
  <p>A fleet sums up every cluster on one page, the ones that need attention first. Private clusters join through an agent that dials out, so nothing opens a way in. Find a workload in every cluster at once.</p></div>
  <div class="solo rise">${pic({ name: 'fleet-search', alt: 'Finding a workload by name in every cluster of the fleet: shop’s deployments in production, with their status.', box: { x: 360, y: 60, w: 720, h: 330 }, phone: { x: 380, y: 80, h: 280 } })}<figcaption>Finding a workload in every cluster.</figcaption></div>
</div></section>

<section class="band-phone"><div class="wrap">
  <h2>On your phone, too.</h2>
  <p>Your team’s Lumovi works in a phone’s browser. It reads, approves an assistant’s change, and makes the few changes that can’t wait: scale, restart, cordon.</p>
</div></section>

<section class="ch" id="record"><div class="wrap split">
  <div><h2>On the record.<br><span class="dim">And off the server, too.</span></h2>
  <ul class="checks">${check('Every change and how it was approved, shells, logs and Secrets read, and sign-ins.')}${check('Each entry holds the hash of the one before it, so an edit or a gap shows.')}${check('On a team server, it also goes to your log collector and a webhook.')}</ul>
  <a class="btn btn-quiet" style="margin-top:20px;padding:0" href="${PATHS.security.file}">Security and the record ${icon('arrow-right', 16)}</a></div>
  <div class="big rise">${pic({ name: 'audit-checked', alt: 'The audit log, checked: all 14 events hold, each following from the one before it, with the newest’s hash to compare with a copy kept elsewhere.', box: { x: 0, y: 60, w: 1440, h: 690 }, phone: { x: 24, y: 205, h: 115 } })}</div>
</div></section>

<section class="ch tint" id="chart"><div class="wrap">
  <div class="hd"><h2>A chart that keeps to itself.</h2>
  <p>Kubernetes 1.25 or later, Helm 3.8 or later, on linux/amd64 or linux/arm64 nodes. The image includes everything else.</p></div>
  <div class="four">
    <div><b>Non-root</b><span>Lumovi runs as non-root, with a read-only file system.</span></div>
    <div><b>OpenShift</b><span>It runs under OpenShift’s restricted SCC.</span></div>
    <div><b>Signed</b><span>The image and the chart are signed with cosign, with SBOMs.</span></div>
    <div><b>One version</b><span>The same Lumovi, at the same version, as the desktop app.</span></div>
  </div>
</div></section>

<section class="end"><div class="wrap">
  <h2>Run it for your team.</h2>
  <p>One line to install. Then set up sign-in, and your team opens it.</p>
  <span class="cmd">${icon('square-terminal', 16)}${HELM}</span>
  <div class="ctas"><a class="btn btn-quiet" href="${PATHS.download.file}#cluster">Everything about installing ${icon('arrow-right', 16)}</a></div>
</div></section>
`

export const teams: SitePage = { id: 'teams', title: 'For teams', css: CSS, body: BODY }
