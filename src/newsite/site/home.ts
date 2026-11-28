/**
 * Home (/): Showroom, as Péter picked it, with no picture of Lumovi on a phone. The product,
 * shown large and still: one statement and one real screen per chapter, in the order a
 * visitor asks. The assistants' chapter is the one dark room on the page.
 */
import { icon } from '../../lucide.ts'
import { check, fact, PATHS, pic, type SitePage } from './chrome.ts'

const CSS = `
.hero { padding: 112px 0 0; text-align: center; }
.hero h1 { font-size: clamp(46px, 6.2vw, 88px); letter-spacing: -0.05em; line-height: 0.98; }
.note a { color: var(--blue-text); }
.hero .lead { margin: 28px auto 0; max-width: 680px; font-size: 21px; line-height: 1.45; color: var(--ink-3); }
.stage { position: relative; margin-top: 72px; }
.stage::before { content: ''; position: absolute; inset: 38% 0 0; background: var(--bg-2); }
.stage .wrap { position: relative; padding-bottom: 96px; }
.stage .shot.desk-only { border-radius: 14px; overflow: hidden; box-shadow: 0 0 0 1px var(--line), 0 50px 100px -30px rgb(0 0 0 / 0.28), 0 20px 40px -20px rgb(0 0 0 / 0.18); animation: settle 1100ms var(--ease) 150ms both; }
@keyframes settle { from { opacity: 0; transform: translateY(32px) scale(0.985); } }
[data-still] .stage .shot { animation: none; }

.room .dialog { margin: 80px auto 0; max-width: 780px; }
.room .dialog .shot.desk-only { border-radius: 16px; overflow: hidden; box-shadow: 0 0 0 1px #262626, 0 60px 120px -40px rgb(0 0 0 / 0.9); }
.choices { display: flex; justify-content: center; gap: 12px; margin-top: 64px; flex-wrap: wrap; }
.choices span { padding: 10px 18px; border-radius: 999px; box-shadow: inset 0 0 0 1px #404040; font-size: 15px; color: #d4d4d4; }
.room .under { text-align: center; color: #a3a3a3; margin: 16px auto 0; font-size: 16px; max-width: 560px; }
.room .more { display: flex; justify-content: center; align-items: center; gap: 6px; margin-top: 28px; font-weight: 500; color: var(--blue-text); }

.split .big .shot.desk-only { max-width: 520px; margin: 0 auto; border-radius: 18px; }

.places { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 24px; margin-top: 72px; }
.place { background: var(--bg-2); border-radius: 22px; padding: 36px 36px 0; display: flex; flex-direction: column; overflow: hidden; }
.place h3 { font-size: 28px; }
.place p { color: var(--ink-3); margin-top: 10px; font-size: 17px; max-width: 440px; }
.place code { display: block; margin-top: 16px; font-size: 13px; color: var(--ink); overflow-wrap: anywhere; }
.place .pic { margin-top: auto; padding-top: 36px; }
.place .pic .shot { border-radius: 10px 10px 0 0; overflow: hidden; box-shadow: 0 0 0 1px var(--line); }
.place .go { margin-top: 14px; font-weight: 500; color: var(--blue-text); display: inline-flex; gap: 6px; align-items: center; }
.pocket-line { text-align: center; max-width: 640px; margin: 40px auto 0; font-size: 17px; color: var(--ink-3); }
.pocket-line b { color: var(--ink); font-weight: 600; }

.grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px; margin-top: 72px; }
.tile { border-radius: 18px; background: var(--bg-2); padding: 28px; display: block; }
.tile .shot { border-radius: 8px; overflow: hidden; box-shadow: 0 0 0 1px var(--line); margin-bottom: 22px; }
.tile h3 { font-size: 20px; letter-spacing: -0.02em; }
.tile p { color: var(--ink-3); font-size: 15px; margin-top: 6px; }

.end { text-align: center; padding: 160px 0 140px; border-top: 1px solid var(--line); }
.end h2 { font-size: clamp(40px, 4.6vw, 64px); }
.end p { margin: 24px auto 0; max-width: 620px; color: var(--ink-3); font-size: 19px; }
.oses { display: flex; justify-content: center; gap: 12px; margin-top: 40px; flex-wrap: wrap; }
.oses .btn { background: var(--bg-2); color: var(--ink); }
.oses .btn-primary { background: var(--blue); color: #fff; }
.end .cmd { margin-top: 28px; }
.end .all { display: inline-flex; gap: 6px; align-items: center; margin-top: 24px; font-weight: 500; color: var(--blue-text); }

@media (max-width: 760px) {
  .hero { padding-top: 64px; }
  .hero h1 { font-size: 46px; }
  .hero .lead { font-size: 18px; }
  .stage { margin-top: 48px; }
  .stage .wrap { padding-bottom: 56px; }
  .room .dialog { margin-top: 40px; }
  .choices { margin-top: 40px; }
  .places, .grid { grid-template-columns: 1fr; gap: 16px; margin-top: 40px; }
  .place { padding: 28px; }
  .place .pic { display: none; }
  .tile .shot { display: none; }
  .end { padding: 96px 0; }
}
@media (max-width: 359px) {
  .hero h1 { font-size: 38px; }
}
`

const tile = (name: string, alt: string, title: string, text: string) =>
  `<a class="tile rise" href="${PATHS.desktop.file}">${pic({ name, alt, density: '1x', box: { x: 245, y: 0, w: 1195, h: 747 } })}<h3>${title}</h3><p>${text}</p></a>`

const BODY = `
<header class="hero">
  <div class="wrap">
    <h1><span class="ph">Your clusters,</span> <span class="ph">clear.</span><br><span class="dim"><span class="ph">Your assistants,</span> <span class="ph">on the record.</span></span></h1>
    <p class="lead">Lumovi is a Kubernetes dashboard with a built-in MCP server. It shows what’s wrong first. Your AI assistant can do the work, and by default each change waits for you. Every change is on the record.</p>
    <div class="ctas"><a class="btn btn-primary" href="${PATHS.download.file}">Download for macOS</a><a class="btn btn-quiet" href="${PATHS.teams.file}">Install in your cluster ${icon('arrow-right', 16)}</a></div>
    <p class="note">Free and open source, for <a href="${PATHS.download.file}">macOS, Windows and Linux</a>.</p>
  </div>
  <div class="stage"><div class="wrap">
    ${pic({ name: 'overview', alt: 'A cluster’s overview in Lumovi: nodes, pods, workloads and warnings, CPU and memory, and pod health by namespace.', box: { x: 0, y: 0, w: 1440, h: 848 }, eager: true, phone: { x: 262, y: 108, h: 390 } })}
  </div></div>
</header>

<section class="ch"><div class="wrap">
  <div class="hd"><h2>What’s wrong comes first.<br><span class="dim">Then everything else.</span></h2>
  <p>Lists of things with a status put the worst first, so a crash loop is at the top before you go looking for it. Every status in lists and details has its icon and its word, never color alone.</p></div>
  <div class="big rise" style="max-width:860px">${pic({ name: 'overview-attention', alt: 'Needs attention: six objects, worst first, each with its status and why.', box: { x: 270, y: 86, w: 650, h: 420 }, phone: { x: 276, y: 96, h: 410 } })}</div>
  <div class="facts">${fact('Alerts, too', 'Alerts sort by severity.')}${fact('Thousands of pods', 'Lists of thousands of pods stay smooth.')}${fact('Calm when the cluster isn’t', 'If the connection drops, the last data stays on screen, and Lumovi says so.')}</div>
</div></section>

<section class="ch room"><div class="wrap">
  <div class="hd"><h2>Your assistant does the work.<br><span class="dim">You decide what it may change.</span></h2>
  <p>Connect any MCP client to Lumovi. It reads the cluster as you, inside your RBAC. When it wants to change something, by default the change waits for you, with its reason, its diff and the kubectl that does the same.</p></div>
  <div class="dialog rise">${pic({ name: 'assistant-approval', alt: 'An AI assistant asks to scale a deployment to 5 replicas: its reason, the diff and the kubectl command, with Reject and Approve.', box: { x: 380, y: 72, w: 680, h: 613 }, only: 'dark', phone: { x: 396, y: 84, h: 540 } })}</div>
  <div class="choices"><span>Ask you</span><span>Without asking</span><span>Never</span></div>
  <p class="under">What assistants may do, for each cluster and namespace. Answer at your desk, or from your phone on your team’s Lumovi. A change nobody answers expires.</p>
  <a class="more" href="${PATHS.assistants.file}">How assistants work with Lumovi ${icon('arrow-right', 15)}</a>
</div></section>

<section class="ch"><div class="wrap">
  <div class="hd"><h2>Everything done, on the record.<br><span class="dim">Who, through what, and how it went.</span></h2>
  <p>Every change and how it was approved. Every shell opened, logs and Secrets read, and sign-ins on a team server. Each entry holds the hash of the one before it, so an edit or a gap shows.</p></div>
  <div class="big rise">${pic({ name: 'audit', alt: 'The audit log: what was done through Lumovi, by whom and how it went; one entry open, a restart an AI assistant made as Jane, as she approved it.', phone: { x: 0, y: 296, h: 560 } })}</div>
</div></section>

<section class="ch tint"><div class="wrap split">
  <div><h2>Every change shows its kubectl.<br><span class="dim">And checks first.</span></h2>
  <ul class="checks">${check('Your permissions, checked before you act.')}${check('The cluster’s own dry run before right-sizing and Helm upgrades.')}${check('Undo, where it makes sense.')}${check('In production, deleting asks you to type its name.')}${check('Read-only clusters, until you allow changes.')}</ul></div>
  <div class="big rise">${pic({ name: 'scale', alt: 'Scaling storefront from 3 to 5 in production: the pods it adds, the autoscaler that may change it again, and the kubectl command.', box: { x: 470, y: 98, w: 500, h: 533 }, phone: { x: 480, y: 108, h: 520 } })}</div>
</div></section>

<section class="ch"><div class="wrap">
  <div class="hd"><h2>One app, wherever you work.</h2>
  <p>The same Lumovi, at the same version, for one person or the whole team.</p></div>
  <div class="places">
    <div class="place rise"><h3>On your desktop</h3><p>macOS, Windows and Linux. Every cluster in your kubeconfig, and nothing to install in them.</p><code>brew install --cask lumovi/tap/lumovi</code><a class="go" href="${PATHS.desktop.file}">The desktop app ${icon('arrow-right', 15)}</a><div class="pic">${pic({ name: 'clusters', alt: 'The clusters page: every cluster in the kubeconfig, grouped.', density: '1x', box: { x: 0, y: 0, w: 1100, h: 700 } })}</div></div>
    <div class="place rise"><h3>In your cluster</h3><p>One address for the team, with single sign-on, and rules that narrow what RBAC allows. One cluster, or a fleet.</p><code>helm install lumovi oci://ghcr.io/lumovi/charts/lumovi -n lumovi --create-namespace</code><a class="go" href="${PATHS.teams.file}">Lumovi for teams ${icon('arrow-right', 15)}</a><div class="pic">${pic({ name: 'access-profiles', alt: 'Access profiles: what everyone gets, and what developers, operators and auditors get.', density: '1x', box: { x: 0, y: 0, w: 1100, h: 700 } })}</div></div>
  </div>
  <p class="pocket-line"><b>And on your phone.</b> Your team’s Lumovi works in a phone’s browser. It reads, approves an assistant’s change, and makes the few changes that can’t wait: scale, restart, cordon.</p>
</div></section>

<section class="ch" style="padding-top:40px"><div class="wrap">
  <div class="hd"><h2>Everything else you reach for.</h2></div>
  <div class="grid">
    ${tile('logs', 'The logs of every pod of a deployment, merged.', 'Logs, merged', 'Every pod of a workload, as it happened, with search.')}
    ${tile('map', 'A map from a gateway to the node under memory pressure.', 'The Map', 'What leads to a workload, and what it uses and runs on.')}
    ${tile('helm', 'A Helm release’s history.', 'Helm', 'Releases, their history and rollback, upgrades dry-run first.')}
    ${tile('right-sizing', 'Right-sizing: what each workload should request.', 'Right-sizing', 'What each workload should request, from a week of usage.')}
    ${tile('plugin', 'A plugin’s page: everything it runs, failing first.', 'Plugins', '32 plugins for the tools your cluster already runs.')}
    ${tile('command-palette', 'The command palette.', 'The keyboard', 'Anything in the cluster, or anything to do, from ⌘K (Ctrl+K on Windows and Linux).')}
  </div>
</div></section>

<section class="end"><div class="wrap">
  <h2>Free, and yours.<br><span class="dim">No account. Nothing sent home.</span></h2>
  <p>Apache 2.0, with no telemetry. Nothing runs in your cluster that you didn’t put there. Releases are signed, with SBOMs.</p>
  <div class="oses"><a class="btn btn-primary" href="${PATHS.download.file}#mac">Download for macOS</a><a class="btn" href="${PATHS.download.file}#windows">Windows</a><a class="btn" href="${PATHS.download.file}#linux">Linux</a></div>
  <div><span class="cmd">${icon('square-terminal', 16)}helm install lumovi oci://ghcr.io/lumovi/charts/lumovi -n lumovi --create-namespace</span></div>
  <a class="all" href="${PATHS.download.file}">Everything about installing ${icon('arrow-right', 15)}</a>
</div></section>
`

export const home: SitePage = { id: 'home', title: 'Lumovi', css: CSS, body: BODY }
