/**
 * Desktop (/desktop): the dashboard itself, job by job, on macOS, Windows and Linux. Each
 * section has an anchor the rest of the site links to (#map, #logs, #helm…), a heading in two
 * tones, plain words and real screens. Today’s /dashboard and /tour redirect here.
 */
import { icon } from '../../lucide.ts'
import { PATHS, pic, type Pic, type SitePage } from './chrome.ts'

const CSS = `
.hero-pic { margin: 72px auto 0; max-width: 1100px; }
.hero-pic .shot.desk-only { border-radius: 14px; overflow: hidden; box-shadow: 0 0 0 1px var(--line), 0 50px 100px -30px rgb(0 0 0 / 0.28); animation: settle 1100ms var(--ease) 150ms both; }
@keyframes settle { from { opacity: 0; transform: translateY(32px) scale(0.985); } }
[data-still] .hero-pic .shot { animation: none; }
.jump { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; margin-top: 40px; }
.jump a { padding: 8px 14px; border-radius: 999px; background: var(--bg-2); font-size: 14px; color: var(--ink); }
.jump a:hover { background: var(--bg-3); }
.job { padding: 128px 0; border-top: 1px solid var(--line); scroll-margin-top: 56px; }
.job .row { display: grid; grid-template-columns: minmax(0, 4fr) minmax(0, 8fr); gap: 64px; align-items: center; }
.job.flip .row { grid-template-columns: minmax(0, 8fr) minmax(0, 4fr); }
.job.flip .txt { order: 2; }
.job h2 { font-size: clamp(32px, 3.4vw, 48px); }
.job p { margin-top: 20px; font-size: 18px; color: var(--ink-3); }
.job .pics { display: grid; gap: 20px; }
.job .pics .shot.desk-only { border-radius: 12px; overflow: hidden; box-shadow: 0 0 0 1px var(--line), 0 30px 60px -30px rgb(0 0 0 / 0.25); }
.job .go { display: inline-flex; gap: 6px; align-items: center; margin-top: 20px; font-weight: 500; color: var(--blue-text); }
.end { text-align: center; padding: 140px 0; border-top: 1px solid var(--line); }
.end h2 { font-size: clamp(36px, 4.4vw, 60px); }
.end p { margin: 20px auto 0; max-width: 600px; color: var(--ink-3); font-size: 19px; }
@media (max-width: 760px) {
  .hero-pic { margin-top: 48px; }
  .jump { justify-content: flex-start; }
  .job { padding: 80px 0; }
  .job .row, .job.flip .row { grid-template-columns: 1fr; gap: 32px; }
  .job.flip .txt { order: 0; }
  .job p { font-size: 17px; }
  .end { padding: 88px 0; }
}
`

interface Job {
  id: string
  title: string
  dim: string
  text: string
  pics: Pic[]
  link?: [string, string]
  flip?: boolean
}

const job = (
  j: Job,
) => `<section class="job${j.flip ? ' flip' : ''}" id="${j.id}"><div class="wrap row">
  <div class="txt"><h2>${j.title}<br><span class="dim">${j.dim}</span></h2><p>${j.text}</p>${j.link ? `<a class="go" href="${j.link[0]}">${j.link[1]} ${icon('arrow-right', 15)}</a>` : ''}</div>
  <div class="pics rise">${j.pics.map(pic).join('')}</div>
</div></section>`

const FULL = { x: 0, y: 0, w: 1440, h: 848 }

const JOBS: Job[] = [
  {
    id: 'clusters',
    title: 'Every cluster you have.',
    dim: 'In your kubeconfig, ready to open.',
    text: 'Add one by pasting a kubeconfig. Give clusters a color, a group and labels, mark production so deleting asks you to type the object’s name, or make one read-only. Lumovi never writes your kubeconfig.',
    pics: [
      {
        name: 'clusters',
        alt: 'The clusters page: every cluster in the kubeconfig, grouped, with each one’s version and latency, or what went wrong.',
        box: { x: 330, y: 80, w: 780, h: 690 },
        phone: { x: 372, y: 250, h: 400 },
      },
    ],
  },
  {
    id: 'problems',
    title: 'What’s wrong, as it happens.',
    dim: 'Alerts, warnings, events.',
    text: 'Prometheus’s alerts, firing and pending, with what each says and its runbook. Lumovi tells you of new warnings while it runs, in the namespaces it watches. The cluster’s events as a list, or on a timeline.',
    pics: [
      {
        name: 'alerts',
        alt: 'Alerts, firing and pending, with one opened beside the list: what it says, since when, and its runbook.',
        box: FULL,
        phone: { x: 262, y: 210, h: 360 },
      },
    ],
    flip: true,
  },
  {
    id: 'map',
    title: 'The Map.',
    dim: 'What leads where.',
    text: 'From a gateway to its services, to the workload, and what it uses and runs on, down to the node under memory pressure. For one object, or the whole cluster.',
    pics: [
      {
        name: 'map',
        alt: 'The Map of a deployment: its gateway and services, the ConfigMap and service account it uses, and the nodes it runs on, one under memory pressure.',
        box: { x: 300, y: 56, w: 1140, h: 760 },
        phone: { x: 700, y: 380, h: 360 },
      },
    ],
  },
  {
    id: 'logs',
    title: 'Logs, shells, terminals.',
    dim: 'Without leaving the page.',
    text: 'The logs of a workload’s pods, merged as they happened, with search. A shell in a container or on its node, or attach to the container’s process. Only on the desktop: terminals with kubectl already pointed at the cluster, and port forwards.',
    pics: [
      {
        name: 'logs',
        alt: 'The logs of every pod of a deployment, merged, beside the list.',
        box: FULL,
        phone: { x: 850, y: 340, h: 320 },
      },
      {
        name: 'terminal',
        alt: 'A terminal under the cluster’s pages, with kubectl pointed at the cluster.',
        box: { x: 244, y: 600, w: 1196, h: 248 },
        density: '1x',
        phone: { x: 250, y: 610, h: 230 },
      },
    ],
    flip: true,
  },
  {
    id: 'changes',
    title: 'Change it, and see the change.',
    dim: 'Checked by the cluster first.',
    text: 'Edit YAML and see the diff, accepted by the cluster, before it’s saved. Find in any YAML with ⌘F. Or create from a form, with the YAML it writes beside it and the kubectl that does the same.',
    pics: [
      {
        name: 'yaml',
        alt: 'A change to a ConfigMap’s YAML: the cluster accepts it, and the diff before it’s saved.',
        box: { x: 830, y: 60, w: 610, h: 420 },
        phone: { x: 840, y: 70, h: 380 },
      },
      {
        name: 'create',
        alt: 'Creating a Deployment from a form, with the YAML it writes beside it.',
        box: { x: 232, y: 52, w: 996, h: 796 },
        density: '1x',
        phone: { x: 252, y: 150, h: 420 },
      },
    ],
  },
  {
    id: 'capacity',
    title: 'Capacity.',
    dim: 'What it uses, and what it should ask for.',
    text: 'Usage over time from Prometheus, by namespace. What each workload should request, from a week of usage, with its reasons. No metrics yet? Lumovi can install a metrics stack for you.',
    pics: [
      {
        name: 'right-sizing',
        alt: 'Right-sizing: what each workload should request from a week of usage, with its week against the request, the recommendation and the limit.',
        box: FULL,
        phone: { x: 262, y: 140, h: 300 },
      },
      {
        name: 'metrics',
        alt: 'Usage over the last six hours, by namespace.',
        box: FULL,
        density: '1x',
        phone: { x: 262, y: 100, h: 330 },
      },
    ],
    flip: true,
  },
  {
    id: 'helm',
    title: 'Helm, built in.',
    dim: 'No Helm of your own needed.',
    text: 'Every release with its chart, version and status. Its history, ready to roll back. Upgrades with new values, dry-run by the cluster first. Charts to install from Artifact Hub.',
    pics: [
      {
        name: 'helm-releases',
        alt: 'Every Helm release, its chart, version and status.',
        box: FULL,
        density: '1x',
        phone: { x: 262, y: 80, h: 380 },
      },
      {
        name: 'helm-upgrade',
        alt: 'Upgrading a release with new values, and the helm command that does the same.',
        box: { x: 420, y: 100, w: 600, h: 690 },
        phone: { x: 430, y: 110, h: 520 },
      },
    ],
  },
  {
    id: 'plugins',
    title: 'The tools your cluster runs.',
    dim: '32 plugins, each tool in its place.',
    text: 'Lumovi reads the custom resources of the tools you already run, and plugins give them their own lists and pages, failing first.',
    pics: [
      {
        name: 'plugin',
        alt: 'A plugin’s page: everything it runs in one list, what’s failing first, and a tab for each of its kinds.',
        box: FULL,
        density: '1x',
      },
    ],
    link: [PATHS.plugins.file, 'Every plugin'],
    flip: true,
  },
  {
    id: 'keyboard',
    title: 'The keyboard.',
    dim: 'Anything, from ⌘K.',
    text: 'Anything in the cluster, or anything to do, from ⌘K (Ctrl+K on Windows and Linux). Every shortcut on one sheet, and yours to change.',
    pics: [
      {
        name: 'command-palette',
        alt: 'The command palette: finding anything in the cluster, or anything to do, from the keyboard.',
        box: FULL,
        density: '1x',
      },
    ],
  },
]

const BODY = `
<header class="head"><div class="wrap">
  <h1><span class="ph">Every cluster,</span> <span class="ph">on your desktop.</span><br><span class="dim"><span class="ph">What’s wrong first,</span> <span class="ph">then</span> <span class="ph">everything else.</span></span></h1>
  <p class="lead">Lumovi on macOS, Windows and Linux reads every cluster in your kubeconfig, as kubectl does, with nothing to install in them. Every change shows its kubectl, and your team’s Lumovi has the same pages, in a browser.</p>
  <div class="ctas"><a class="btn btn-primary" href="${PATHS.download.file}">Download for macOS</a><a class="btn btn-quiet" href="${PATHS.teams.file}">For your whole team ${icon('arrow-right', 16)}</a></div>
  <div class="hero-pic">${pic({ name: 'pod', alt: 'Pods, failing first, with one pod’s details beside the list: its containers, their usage and state.', box: FULL, eager: true, phone: { x: 262, y: 110, h: 400 } })}</div>
  <nav class="jump" aria-label="On this page">${JOBS.map((j) => `<a href="#${j.id}">${j.title.replace(/\.$/, '')}</a>`).join('')}</nav>
</div></header>

${JOBS.map(job).join('\n')}

<section class="end"><div class="wrap">
  <h2>Free, on macOS, Windows and Linux.</h2>
  <p>The desktop app keeps itself up to date, and brings Helm and the kubectl each cluster needs.</p>
  <div class="ctas"><a class="btn btn-primary" href="${PATHS.download.file}">Download Lumovi</a><a class="btn btn-quiet" href="${PATHS.assistants.file}">With your AI assistant ${icon('arrow-right', 16)}</a></div>
</div></section>
`

export const desktop: SitePage = { id: 'desktop', title: 'Desktop', css: CSS, body: BODY }
