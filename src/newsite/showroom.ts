/**
 * Sketch 1, Showroom: the product, shown large and still. One statement and one real screen
 * per chapter, in the order a visitor asks: what is it, what's wrong, can my agent do it
 * safely, who did what, is it safe for me, where does it run, what else, what does it cost.
 * Paper first; the agents' chapter is the one dark room on the page, in both themes.
 */
import { icon } from '../lucide.ts'
import { logo, page, shot } from './shared.ts'

const CSS = `
.wrap { max-width: 1200px; margin: 0 auto; padding: 0 max(4vw, 20px); }
nav { position: sticky; top: 0; z-index: 10; background: color-mix(in srgb, var(--bg) 82%, transparent); backdrop-filter: saturate(1.4) blur(20px); -webkit-backdrop-filter: saturate(1.4) blur(20px); border-bottom: 1px solid var(--line); }
nav .wrap { display: flex; align-items: center; height: 56px; gap: 32px; }
nav .links { display: flex; gap: 28px; font-size: 14px; color: var(--ink-3); margin-right: auto; }
nav .links a:hover { color: var(--ink); }
nav .btn { height: 32px; padding: 0 14px; font-size: 14px; }
.logo svg { height: 20px; width: auto; }

.hero { padding: 112px 0 0; text-align: center; }
.hero h1 { font-size: clamp(46px, 6.2vw, 88px); letter-spacing: -0.05em; line-height: 0.98; }
.hero p.lead { margin: 28px auto 0; max-width: 680px; font-size: 21px; line-height: 1.45; color: var(--ink-3); }
.ctas { display: flex; gap: 20px; justify-content: center; align-items: center; margin-top: 36px; flex-wrap: wrap; }
.note { margin-top: 14px; font-size: 14px; color: var(--ink-3); }
.stage { position: relative; margin-top: 72px; }
.stage::before { content: ''; position: absolute; inset: 38% 0 0; background: var(--bg-2); }
.stage .wrap { position: relative; padding-bottom: 96px; }
.desk { border-radius: 14px; overflow: hidden; box-shadow: 0 0 0 1px var(--line), 0 50px 100px -30px rgb(0 0 0 / 0.28), 0 20px 40px -20px rgb(0 0 0 / 0.18); }
.pocket { position: absolute; right: max(1vw, 8px); bottom: 48px; width: 23%; max-width: 270px; border-radius: 38px; padding: 9px; background: #0a0a0a; box-shadow: 0 0 0 1px rgb(255 255 255 / 0.08), 0 40px 80px -20px rgb(0 0 0 / 0.45); }
.pocket .shot { border-radius: 30px; overflow: hidden; }

section.ch { padding: 140px 0; }
.ch .head { text-align: center; max-width: 860px; margin: 0 auto; }
h2 { font-size: clamp(36px, 4vw, 56px); }
.phone-only { display: none; }
.ch .head p { margin: 24px auto 0; max-width: 640px; font-size: 19px; color: var(--ink-3); }
.big { margin: 72px auto 0; max-width: 1040px; border-radius: 14px; overflow: hidden; box-shadow: 0 0 0 1px var(--line), 0 40px 80px -40px rgb(0 0 0 / 0.25); }
.big.attention { max-width: 860px; }
.facts { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 40px; margin: 72px auto 0; max-width: 1040px; }
.facts b { display: block; font-size: 17px; font-weight: 600; letter-spacing: -0.01em; margin-bottom: 6px; }
.facts p { color: var(--ink-3); font-size: 16px; }

.room { background: #0a0a0a; color: #fafafa; --ink: #fafafa; --ink-2: #8f8f8f; --ink-3: #a3a3a3; --line: #262626; }
@media (prefers-color-scheme: dark) { :root:not([data-theme='light']) .room { background: #161616; } }
:root[data-theme='dark'] .room { background: #161616; }
.room .pair { position: relative; margin: 80px auto 0; max-width: 1100px; }
.room .dialog { width: 74%; border-radius: 16px; overflow: hidden; box-shadow: 0 0 0 1px #262626, 0 60px 120px -40px rgb(0 0 0 / 0.9); }
.room .pocket { right: 0; bottom: -40px; width: 27%; }
.choices { display: flex; justify-content: center; gap: 12px; margin-top: 120px; flex-wrap: wrap; }
.choices span { padding: 10px 18px; border-radius: 999px; box-shadow: inset 0 0 0 1px #404040; font-size: 15px; color: #d4d4d4; }
.room .under { text-align: center; color: #a3a3a3; margin-top: 16px; font-size: 16px; }

.split { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); gap: 72px; align-items: center; }
.split h2 { font-size: clamp(36px, 4.4vw, 56px); }
.checks { list-style: none; margin: 32px 0 0; padding: 0; display: grid; gap: 14px; }
.checks li { display: flex; gap: 12px; font-size: 17px; color: var(--ink-3); }
.checks li .i { flex: none; margin-top: 4px; color: var(--ink); }
.split .big { width: 100%; margin: 0 auto; max-width: 520px; border-radius: 18px; }

.places { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px; margin-top: 72px; }
.place { background: var(--bg-2); border-radius: 22px; padding: 32px 32px 0; display: flex; flex-direction: column; overflow: hidden; }
.place h3 { font-size: 26px; }
.place p { color: var(--ink-3); margin-top: 10px; font-size: 16px; }
.place code { display: block; margin-top: 16px; font-size: 12.5px; color: var(--ink); overflow-wrap: anywhere; }
.place .pic { margin-top: auto; padding-top: 32px; }
.place .pic .shot { border-radius: 10px 10px 0 0; overflow: hidden; box-shadow: 0 0 0 1px var(--line); }
.place .phonepic { width: 58%; margin: auto auto 0; padding-top: 32px; }
.place .phonepic .shot { border-radius: 24px 24px 0 0; overflow: hidden; box-shadow: 0 0 0 1px var(--line); }

.grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px; margin-top: 72px; }
.tile { border-radius: 18px; background: var(--bg-2); padding: 28px; }
.tile .shot { border-radius: 8px; overflow: hidden; box-shadow: 0 0 0 1px var(--line); }
.tile h3 { font-size: 20px; letter-spacing: -0.02em; margin-top: 22px; }
.tile p { color: var(--ink-3); font-size: 15px; margin-top: 6px; }

.end { text-align: center; padding: 160px 0 140px; border-top: 1px solid var(--line); }
.end h2 { font-size: clamp(40px, 4.6vw, 64px); }
.end p { margin: 24px auto 0; max-width: 620px; color: var(--ink-3); font-size: 19px; }
.oses { display: flex; justify-content: center; gap: 12px; margin-top: 40px; flex-wrap: wrap; }
.oses .btn { background: var(--bg-2); color: var(--ink); }
.oses .btn-primary { background: var(--blue); color: #fff; }
.cmd { display: inline-flex; gap: 12px; align-items: center; margin-top: 28px; padding: 12px 16px; border-radius: 12px; background: var(--bg-2); font-family: var(--mono); font-size: 13px; color: var(--ink); max-width: 100%; overflow-x: auto; white-space: nowrap; }
.cmd .i { color: var(--ink-3); flex: none; }

footer { border-top: 1px solid var(--line); padding: 56px 0 72px; font-size: 14px; color: var(--ink-3); }
footer .wrap { display: grid; grid-template-columns: 2fr repeat(3, 1fr); gap: 32px; }
footer b { display: block; color: var(--ink); font-weight: 600; margin-bottom: 12px; }
footer a { display: block; margin-bottom: 8px; }
footer a:hover { color: var(--ink); }
footer .fine { grid-column: 1 / -1; margin-top: 32px; padding-top: 24px; border-top: 1px solid var(--line); }

/* Motion: the hero's screen settles once; each chapter's picture fades up once, as it arrives. */
.hero .desk { animation: settle 1100ms var(--ease) 150ms both; }
@keyframes settle { from { opacity: 0; transform: translateY(32px) scale(0.985); } }
.rise { opacity: 0; transform: translateY(24px); transition: opacity 900ms var(--ease), transform 900ms var(--ease); }
.rise.in, [data-still] .rise { opacity: 1; transform: none; }
[data-still] .hero .desk { animation: none; }

@media (max-width: 760px) {
  body { font-size: 16px; }
  nav .links { display: none; }
  nav .wrap { justify-content: space-between; }
  .hero { padding-top: 64px; }
  .hero h1 { font-size: 46px; }
  .hero p.lead { font-size: 18px; }
  .stage { margin-top: 48px; }
  .pocket { width: 44%; right: 20px; bottom: 24px; border-radius: 28px; padding: 6px; }
  .pocket .shot { border-radius: 22px; }
  section.ch { padding: 88px 0; }
  .ch .head p { font-size: 17px; }
  .big { margin-top: 44px; border-radius: 10px; }
  .facts, .places, .grid { grid-template-columns: 1fr; gap: 24px; margin-top: 44px; }
  .desk-only { display: none !important; }
  .phone-only { display: block; }
  .stage .wrap { padding-bottom: 64px; }
  .hero .pocket, .room .pocket { position: static; width: 74%; max-width: 300px; margin: 0 auto; }
  .room .pair { margin-top: 48px; }
  .place .pic, .tile .shot { display: none; }
  .tile h3 { margin-top: 0; }
  .big.attention { max-width: 100%; }
  .choices { margin-top: 48px; }
  .split { grid-template-columns: 1fr; gap: 40px; }
  .end { padding: 96px 0; }
  .cmd { font-size: 12px; }
  footer .wrap { grid-template-columns: 1fr 1fr; }
  footer .wrap > div:first-child { grid-column: 1 / -1; }
}
`

const fact = (title: string, text: string) => `<div><b>${title}</b><p>${text}</p></div>`
const check = (text: string) => `<li>${icon('circle-check', 18)}<span>${text}</span></li>`
const tile = (name: string, alt: string, title: string, text: string) =>
  `<div class="tile rise">${shot({ name, alt, density: '1x', box: { x: 245, y: 0, w: 1195, h: 747 } })}<h3>${title}</h3><p>${text}</p></div>`

const BODY = `
<nav><div class="wrap">
  <a href="#" class="home">${logo(20)}</a>
  <div class="links"><a href="#">Desktop</a><a href="#">For teams</a><a href="#">AI assistants</a><a href="#">Plugins</a><a href="#">Docs</a><a href="#">GitHub</a></div>
  <a class="btn btn-primary" href="#download">Download</a>
</div></nav>

<header class="hero">
  <div class="wrap">
    <h1>Your clusters, clear.<br><span class="dim">Your agents, on the record.</span></h1>
    <p class="lead">Lumovi is a Kubernetes dashboard with a built-in MCP server. It shows what's wrong first, lets your AI assistant do the work with each change waiting for you, and keeps a record of everything done.</p>
    <div class="ctas"><a class="btn btn-primary" href="#download">Download for Mac</a><a class="btn btn-quiet" href="#download">Install in your cluster ${icon('arrow-right', 16)}</a></div>
    <p class="note">Free and open source. Also for Windows and Linux.</p>
  </div>
  <div class="stage"><div class="wrap">
    <div class="desk desk-only">${shot({ name: 'overview', alt: "A cluster's overview in Lumovi: nodes, pods, workloads and warnings, CPU and memory, and pod health by namespace.", eager: true })}</div>
    <div class="pocket">${shot({ name: 'phone-overview', alt: 'The same overview on a phone.', eager: true })}</div>
  </div></div>
</header>

<section class="ch"><div class="wrap">
  <div class="head"><h2>What's wrong comes first.<br><span class="dim">Then everything else.</span></h2>
  <p>Lists of things with a status put the worst first, so a crash loop is at the top before you go looking for it. Every status in lists and details has its icon and its word, never colour alone.</p></div>
  <div class="big attention rise"><div class="desk-only">${shot({ name: 'overview-attention', alt: 'Needs attention: six objects, worst first, each with its status and why.', box: { x: 270, y: 86, w: 650, h: 420 } })}</div><div class="phone-only">${shot({ name: 'overview-attention', alt: 'Needs attention: objects, worst first, each with its status.', box: { x: 280, y: 130, w: 330, h: 370 } })}</div></div>
  <div class="facts">${fact('Problems at the top', 'The overview, and every list of things with a status, put the worst first. Alerts sort by severity.')}${fact('Thousands of pods', 'Lists of thousands of pods stay smooth.')}${fact('Calm when the cluster isn’t', 'If the connection drops, the last data stays on screen, and Lumovi says so.')}</div>
</div></section>

<section class="ch room"><div class="wrap">
  <div class="head"><h2>Your assistant does the work.<br><span class="dim">You decide what it may change.</span></h2>
  <p>Connect any MCP client to Lumovi. It reads the cluster as you, inside your RBAC. When it wants to change something, the change waits for you, with its reason, its diff and the kubectl that does the same.</p></div>
  <div class="pair rise">
    <div class="dialog desk-only">${shot({ name: 'assistant-approval', alt: 'An AI assistant asks to scale a deployment to 5 replicas: its reason, the diff and the kubectl command, with Reject and Approve.', box: { x: 380, y: 72, w: 680, h: 613 }, only: 'dark' })}</div>
    <div class="pocket">${shot({ name: 'phone-approval', alt: 'The same change, waiting on a phone.', only: 'dark' })}</div>
  </div>
  <div class="choices"><span>Ask you</span><span>Without asking</span><span>Never</span></div>
  <p class="under">What assistants may do, for each cluster and namespace. A change nobody answers expires.</p>
</div></section>

<section class="ch"><div class="wrap">
  <div class="head"><h2>Everything done, on the record.<br><span class="dim">Who, through what, and how it went.</span></h2>
  <p>Every change and how it was approved. Every shell opened, logs and Secrets read, and sign-ins on a team server. Each entry follows from the one before, so an edit or a gap shows.</p></div>
  <div class="big rise"><div class="desk-only">${shot({ name: 'audit', alt: 'The audit log: what was done through Lumovi, by whom and how it went; one entry open, a restart an AI assistant made as Jane, as she approved it.' })}</div><div class="phone-only">${shot({ name: 'audit', alt: 'One entry of the audit log: a restart an AI assistant made as Jane, who approved it after 18 seconds, with the kubectl that does the same and its reason.', box: { x: 1001, y: 52, w: 439, h: 848 } })}</div></div>
</div></section>

<section class="ch" style="background:var(--bg-2)"><div class="wrap split">
  <div><h2>Every change shows its kubectl.<br><span class="dim">And checks first.</span></h2>
  <ul class="checks">${check('Your permissions, checked before you act.')}${check('The cluster’s own dry run before right-sizing and Helm upgrades.')}${check('Undo, where it makes sense.')}${check('In production, deleting asks you to type its name.')}${check('Read-only clusters, until you allow changes.')}</ul></div>
  <div class="big rise">${shot({ name: 'scale', alt: 'Scaling storefront from 3 to 5 in production: the pods it adds, the autoscaler that may change it again, and the kubectl command.', box: { x: 470, y: 98, w: 500, h: 533 } })}</div>
</div></section>

<section class="ch"><div class="wrap">
  <div class="head"><h2>One app, wherever you work.</h2>
  <p>The same Lumovi, at the same version, for one person or the whole team.</p></div>
  <div class="places">
    <div class="place rise"><h3>On your desktop</h3><p>macOS, Windows and Linux. Every cluster in your kubeconfig, and nothing to install in them.</p><code>brew install --cask lumovi/tap/lumovi</code><div class="pic">${shot({ name: 'clusters', alt: 'The clusters page: every cluster in the kubeconfig, grouped.', density: '1x', box: { x: 0, y: 0, w: 1100, h: 760 } })}</div></div>
    <div class="place rise"><h3>In your cluster</h3><p>One address for the team, with single sign-on, and rules on top of RBAC. One cluster or a fleet.</p><code>helm install lumovi oci://ghcr.io/lumovi/charts/lumovi -n lumovi --create-namespace</code><div class="pic">${shot({ name: 'access-profiles', alt: 'Access profiles: what everyone gets, and what developers, operators and auditors get.', density: '1x', box: { x: 0, y: 0, w: 1100, h: 760 } })}</div></div>
    <div class="place rise"><h3>On your phone</h3><p>Your team's Lumovi in the phone's browser. It reads, and makes the few changes that can't wait: an assistant's change, scale, restart, cordon.</p><div class="phonepic">${shot({ name: 'phone-pods', alt: 'Pods on a phone, failing ones first.', density: '1x', box: { x: 0, y: 0, w: 390, h: 620 } })}</div></div>
  </div>
</div></section>

<section class="ch" style="padding-top:40px"><div class="wrap">
  <div class="head"><h2>Everything else you reach for.</h2></div>
  <div class="grid">
    ${tile('logs', 'The logs of every pod of a deployment, merged.', 'Logs, merged', 'Every pod of a workload, as it happened, with search.')}
    ${tile('map', 'A map from a gateway to the node under memory pressure.', 'The Map', 'What leads to a workload, and what it uses and runs on.')}
    ${tile('helm', 'A Helm release’s history.', 'Helm', 'Releases, their history and rollback, upgrades dry-run first.')}
    ${tile('right-sizing', 'Right-sizing: what each workload should request.', 'Right-sizing', 'What each workload should request, from a week of usage.')}
    ${tile('plugin', 'A plugin’s page: everything it runs, failing first.', 'Plugins', '32 plugins for the tools your cluster already runs.')}
    ${tile('command-palette', 'The command palette.', 'The keyboard', 'Anything in the cluster, or anything to do, from ⌘K.')}
  </div>
</div></section>

<section class="end" id="download"><div class="wrap">
  <h2>Free, and yours.<br><span class="dim">Nothing installed. Nothing sent home.</span></h2>
  <p>Apache 2.0, with no account and no telemetry. Nothing runs in your cluster that you didn't put there. Releases are signed, with SBOMs.</p>
  <div class="oses"><a class="btn btn-primary" href="#">Download for Mac</a><a class="btn" href="#">Windows</a><a class="btn" href="#">Linux</a></div>
  <div><span class="cmd">${icon('square-terminal', 16)}helm install lumovi oci://ghcr.io/lumovi/charts/lumovi -n lumovi --create-namespace</span></div>
</div></section>

<footer><div class="wrap">
  <div>${logo(18)}<p style="margin-top:16px;max-width:280px">A Kubernetes dashboard with a built-in MCP server, on your desktop or in your cluster.</p></div>
  <div><b>Lumovi</b><a href="#">Desktop</a><a href="#">For teams</a><a href="#">AI assistants</a><a href="#">Plugins</a><a href="#">What's new</a></div>
  <div><b>Help</b><a href="#">Docs</a><a href="#">Download</a><a href="#">Security</a><a href="#">GitHub</a></div>
  <div><b>Project</b><a href="#">Sponsor</a><a href="#">Privacy</a><a href="#">Brand</a></div>
  <p class="fine">Free and open source, kept free by its sponsors. Every screen on this page is Lumovi's own.</p>
</div></footer>
`

const SCRIPT = `const io=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}},{rootMargin:'0px 0px -12% 0px'});for(const el of document.querySelectorAll('.rise'))io.observe(el)`

export const showroom = {
  id: 'showroom',
  name: 'Showroom',
  html: () => page({ title: 'Lumovi', css: CSS, body: BODY, script: SCRIPT }),
}
