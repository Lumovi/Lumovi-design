/**
 * Plugins (/plugins): the tools a cluster already runs, each in its place. The five with
 * pages of their own, then all 32 by what they’re for, then how plugins work. The list and
 * each line come from Lumovi-plugins v1.7.0 (plugins/<name>/plugin.yaml); the site would read
 * them from the plugins' release, so a new plugin shows up by itself.
 */
import { icon } from '../../lucide.ts'
import { check, PATHS, pic, type SitePage } from './chrome.ts'

const CSS = `
.hero-pic { margin: 72px auto 0; max-width: 1100px; }
.hero-pic .shot.desk-only { border-radius: 14px; overflow: hidden; box-shadow: 0 0 0 1px var(--line), 0 50px 100px -30px rgb(0 0 0 / 0.28); animation: settle 1100ms var(--ease) 150ms both; }
@keyframes settle { from { opacity: 0; transform: translateY(32px) scale(0.985); } }
[data-still] .hero-pic .shot { animation: none; }
.pages { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px; margin-top: 64px; }
.pagecard { background: var(--bg-2); border-radius: 20px; padding: 24px; }
.pagecard .shot { border-radius: 8px; overflow: hidden; box-shadow: 0 0 0 1px var(--line); margin-bottom: 20px; }
.pagecard h3 { font-size: 22px; letter-spacing: -0.02em; }
.pagecard p { color: var(--ink-3); font-size: 15px; margin-top: 6px; }
.also { text-align: center; color: var(--ink-3); margin-top: 28px; font-size: 16px; }
.cats { margin-top: 64px; display: grid; gap: 56px; }
.cat h3 { font-size: 15px; font-weight: 600; letter-spacing: 0; color: var(--ink-3); padding-bottom: 12px; border-bottom: 1px solid var(--ink); }
.cat ul { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 0 40px; }
.cat li { padding: 18px 0; border-bottom: 1px solid var(--line); }
.cat li b { font-weight: 600; font-size: 17px; display: flex; gap: 8px; align-items: center; }
.cat li b small { font-size: 12px; font-weight: 500; color: var(--ink-3); padding: 1px 8px; border-radius: 999px; box-shadow: inset 0 0 0 1px var(--line-2); }
.cat li span { display: block; color: var(--ink-3); font-size: 15px; margin-top: 4px; }
.split .checks { margin-top: 28px; }
.end { text-align: center; padding: 140px 0; border-top: 1px solid var(--line); }
.end h2 { font-size: clamp(36px, 4.4vw, 60px); }
.end p { margin: 20px auto 0; max-width: 600px; color: var(--ink-3); font-size: 19px; }
@media (max-width: 760px) {
  .hero-pic { margin-top: 48px; }
  .pages { grid-template-columns: 1fr; gap: 16px; margin-top: 40px; }
  .pagecard .shot { display: none; }
  .cats { margin-top: 40px; gap: 40px; }
  .cat ul { grid-template-columns: 1fr; }
  .end { padding: 88px 0; }
}
`

type Plugin = [label: string, line: string, pages?: true]
const CATS: [string, Plugin[]][] = [
  [
    'Delivery',
    [
      ['Argo CD', 'Applications, and whether each is synced and healthy.', true],
      ['Argo Rollouts', 'Rollouts, and how each is going.'],
      ['Argo Workflows', 'Workflows, their templates and schedules.'],
      ['Flux', 'What it applies, and where it fetches it from.'],
      ['Tekton', 'Pipelines and tasks, and their runs.'],
    ],
  ],
  [
    'Networking',
    [
      ['Cilium', 'Network policies, endpoints and nodes of the cluster’s network.'],
      ['Gateway API', 'Gateways and the routes attached to them.'],
      [
        'Istio',
        'Virtual services, destination rules and gateways, and the mesh’s security policies.',
      ],
      ['Linkerd', 'The mesh’s policy, and service profiles.'],
      ['Traefik', 'Its routes, and what they pass requests through.'],
    ],
  ],
  [
    'Security and policy',
    [
      ['cert-manager', 'Certificates, their requests, and issuers.'],
      ['External Secrets', 'Secrets kept in sync with a vault or cloud store.'],
      ['Gatekeeper', 'Constraint templates, their constraints, and mutations.'],
      ['Kyverno', 'Policies, and what they found in the cluster.'],
      ['Sealed Secrets', 'Secrets encrypted for the cluster, unsealed into Secrets.'],
      ['Trivy', 'What it found scanning the cluster.', true],
    ],
  ],
  [
    'Scaling',
    [
      ['Karpenter', 'Node pools, and the nodes it launched for them.', true],
      ['KEDA', 'Event-driven autoscaling of workloads and jobs.'],
      ['Knative Serving', 'Services that scale with requests, their revisions and routes.'],
      ['Vertical Pod Autoscaler', 'The requests it recommends, and whether it applies them.'],
    ],
  ],
  [
    'Data and storage',
    [
      ['CloudNativePG', 'PostgreSQL clusters and their backups.', true],
      ['Elastic', 'Elasticsearch, Kibana and the rest of the Elastic Stack, with their health.'],
      ['Longhorn', 'Replicated volumes, their snapshots and backups.'],
      ['Rook Ceph', 'Ceph clusters, and their pools, filesystems and object stores.'],
      ['Strimzi', 'Kafka clusters, their topics and users, and Kafka Connect.'],
      ['Velero', 'Backups of cluster resources and volumes.'],
      ['Volume Snapshots', 'Point-in-time copies of volumes, taken by CSI drivers.'],
    ],
  ],
  [
    'Monitoring',
    [
      ['Prometheus Operator', 'Prometheus, its targets and their health.', true],
      [
        'VictoriaMetrics',
        'VictoriaMetrics and VictoriaLogs, what they scrape, and their alerting rules.',
      ],
    ],
  ],
  [
    'Platform',
    [
      ['Cluster API', 'The clusters this one manages, and their machines.'],
      ['Crossplane', 'Its providers, configurations and functions, and its compositions.'],
      ['KubeVirt', 'Virtual machines, their instances and migrations, and their disks.'],
    ],
  ],
]

const card = (name: string, title: string, text: string) =>
  `<div class="pagecard rise">${pic({ name, alt: text, density: '1x', box: { x: 245, y: 0, w: 1195, h: 747 } })}<h3>${title}</h3><p>${text}</p></div>`

const BODY = `
<header class="head"><div class="wrap">
  <h1><span class="ph">The tools</span> <span class="ph">your cluster runs.</span><br><span class="dim"><span class="ph">32 plugins,</span> <span class="ph">each tool</span> <span class="ph">in its place.</span></span></h1>
  <p class="lead">Lumovi reads the custom resources of the tools you already run. A plugin gives a tool’s kinds their own lists, with what’s failing first, and five tools also get pages of their own.</p>
  <div class="ctas"><a class="btn btn-primary" href="${PATHS.download.file}">Download for macOS</a><a class="btn btn-quiet" href="https://github.com/Lumovi/Lumovi-plugins">Every plugin, on GitHub ${icon('arrow-right', 16)}</a></div>
  <div class="hero-pic">${pic({ name: 'plugin', alt: 'Flux’s plugin: everything Flux runs in one list, what’s failing first, and a tab for each of its kinds.', box: { x: 0, y: 0, w: 1440, h: 848 }, eager: true, phone: { x: 262, y: 100, h: 360 } })}</div>
</div></header>

<section class="ch"><div class="wrap">
  <div class="hd"><h2>Five with pages of their own.</h2>
  <p>Where a tool has more to say than a list, its plugin draws pages for it, in Lumovi’s own look.</p></div>
  <div class="pages">
    ${card('argo-cd', 'Argo CD', 'Applications: whether each is synced and healthy, and what needs attention.')}
    ${card('karpenter', 'Karpenter', 'Node pools against their limits, the nodes they launched, and what’s being replaced.')}
    ${card('prometheus-operator', 'Prometheus Operator', 'Target health: which targets are up, which are down and why, and the scrape pools.')}
  </div>
  <p class="also">And CloudNativePG’s clusters and backups, and Trivy’s Security page.</p>
</div></section>

<section class="ch tint"><div class="wrap">
  <div class="hd"><h2>All 32.<br><span class="dim">By what they’re for.</span></h2></div>
  <div class="cats">${CATS.map(
    ([cat, ps]) =>
      `<div class="cat"><h3>${cat}</h3><ul>${ps.map(([l, line, pages]) => `<li><b>${l}${pages ? ' <small>Pages</small>' : ''}</b><span>${line}</span></li>`).join('')}</ul></div>`,
  ).join('')}</div>
</div></section>

<section class="ch"><div class="wrap split">
  <div><h2>How plugins work.</h2>
  <ul class="checks">${check('A plugin is a file of YAML that Lumovi reads. Any code a plugin brings runs sealed off. What it may read and do is on the Plugins page, where you can turn it off, and one you install shows you that first.')}${check('They come with Lumovi: 1.24.0 brings Lumovi-plugins 1.7.0, on the desktop and on a team server. On the desktop, the Plugins page takes newer ones as they’re released, only if the plugins’ release workflow signed them.')}${check('Lumovi’s own lists show what manages each object, and what a scanner found in it.')}${check('Anyone can write one: the repository has a template.')}</ul></div>
  <div class="big rise">${pic({ name: 'custom-resource', alt: 'A cert-manager certificate, shown with Lumovi’s view of it.', box: { x: 0, y: 0, w: 1440, h: 848 }, density: '1x' })}</div>
</div></section>

<section class="end"><div class="wrap">
  <h2>Your tools, in your dashboard.</h2>
  <p>Every tool your cluster runs, in its place, on your desktop and on your team’s Lumovi.</p>
  <div class="ctas"><a class="btn btn-primary" href="${PATHS.download.file}">Download Lumovi</a><a class="btn btn-quiet" href="${PATHS.desktop.file}#plugins">In the dashboard ${icon('arrow-right', 16)}</a></div>
</div></section>
`

export const plugins: SitePage = { id: 'plugins', title: 'Plugins', css: CSS, body: BODY }
