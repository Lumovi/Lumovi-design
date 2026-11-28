/**
 * Security (/security): what Lumovi does with access, and what it doesn't. Permissions and
 * nothing more, the record, Secrets, releases you can check, the desktop app's own model, a
 * company's computers, and how to report a vulnerability. From the README's "Security and
 * privacy" and SECURITY.md at 1.24.0.
 */
import { icon } from '../../lucide.ts'
import { check, PATHS, pic, type SitePage } from './chrome.ts'

const SEC = 'https://github.com/Lumovi/Lumovi/blob/main/SECURITY.md'

const CSS = `
.toc { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; margin-top: 40px; }
.toc a { padding: 8px 14px; border-radius: 999px; background: var(--bg-2); font-size: 14px; }
.toc a:hover { background: var(--bg-3); }
.part { padding: 120px 0; border-top: 1px solid var(--line); scroll-margin-top: 56px; }
.part .row { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); gap: 64px; align-items: start; }
.part h2 { font-size: clamp(32px, 3.4vw, 48px); }
.part .lede { margin-top: 18px; font-size: 18px; color: var(--ink-3); }
.part .checks { margin-top: 0; }
.part .pics { display: grid; gap: 20px; margin-top: 40px; }
.part .pics .shot.desk-only { border-radius: 12px; overflow: hidden; box-shadow: 0 0 0 1px var(--line), 0 30px 60px -30px rgb(0 0 0 / 0.25); }
.part .cmd { margin-top: 20px; }
.part .lede a { color: var(--blue-text); }
.steps { list-style: none; margin: 0; padding: 0; display: grid; gap: 0; }
.steps li { display: grid; grid-template-columns: 180px minmax(0, 1fr); gap: 24px; padding: 18px 0; border-bottom: 1px solid var(--line); }
.steps li:first-child { border-top: 1px solid var(--line); }
.steps b { font-weight: 600; }
.steps span { color: var(--ink-3); }
.mail { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 24px; }
@media (max-width: 760px) {
  .toc { justify-content: flex-start; }
  .part { padding: 80px 0; }
  .part .row { grid-template-columns: 1fr; gap: 28px; }
  .steps li { grid-template-columns: 1fr; gap: 4px; }
}
`

interface Part {
  id: string
  title: string
  dim: string
  lede: string
  body: string
}

const part = (p: Part) => `<section class="part" id="${p.id}"><div class="wrap row">
  <div><h2>${p.title}<br><span class="dim">${p.dim}</span></h2><p class="lede">${p.lede}</p></div>
  <div class="rise">${p.body}</div>
</div></section>`

const PARTS: Part[] = [
  {
    id: 'permissions',
    title: 'Your permissions.',
    dim: 'Nothing more.',
    lede: 'Lumovi asks the cluster what you may do before it offers it. It never gives anyone more than their RBAC allows.',
    body: `<ul class="checks">${check('In a cluster, everyone signs in and works with their own RBAC. Lumovi never acts as Kubernetes’ own system users or groups.')}${check('Access, on a team server, only narrows what RBAC allows.')}${check('An AI assistant acts as the person it works for, within the rules you set. By default its changes wait for you, and deleting always does.')}${check('In production, deleting asks you to type the object’s name.')}${check('A cluster made read-only takes no changes through Lumovi until it’s allowed again. On a team server, that holds for the whole team.')}</ul>`,
  },
  {
    id: 'record',
    title: 'The record.',
    dim: 'An edit or a gap shows.',
    lede: 'What was done through Lumovi, by whom, through what, and how it went.',
    body: `<ul class="checks">${check('Every change and how it was approved, every shell opened, logs and Secrets read, sign-ins on a team server, and every call an AI assistant makes, its reads too.')}${check('Each entry holds the hash of the one before it, so an edit or a gap shows. Keep a copy of the newest entry\u2019s hash elsewhere, and entries removed from the end show too.')}${check('On a team server it also goes to your log collector and a webhook. A team server can be set to keep changes only.')}${check('Export it, and check it with jq and sha256sum.')}</ul>
    <div class="pics">${pic({ name: 'audit-checked', alt: 'The audit log, checked: all 14 events hold, each following from the one before it, with the newest’s hash to compare with a copy kept elsewhere.', box: { x: 0, y: 60, w: 1440, h: 690 }, phone: { x: 24, y: 205, h: 115 } })}</div>`,
  },
  {
    id: 'secrets',
    title: 'Secrets stay hidden.',
    dim: 'Until someone asks.',
    lede: 'On a Secret’s page, its keys show; its values stay hidden until someone with the right to see them asks, and by default the asking is recorded.',
    body: `<ul class="checks">${check('For AI assistants, a Secret shows its values, its keys only, or nothing, namespace by namespace.')}${check('Sensitive environment values are hidden from assistants by default.')}${check('Kubeconfig credentials, tokens and keys stay in the desktop app’s main process. The app’s interface never sees them.')}</ul>
    <div class="pics">${pic({ name: 'secret', alt: 'A Secret’s keys, its values hidden until asked for.', box: { x: 0, y: 0, w: 1440, h: 848 }, density: '1x' })}</div>`,
  },
  {
    id: 'releases',
    title: 'Releases you can check.',
    dim: 'Built in the open, signed.',
    lede: 'Every installer, the image and the chart are built by Lumovi’s release workflow from the release’s commit, and the workflow signs a record of each.',
    body: `<ul class="checks">${check('A signed build provenance attestation for each, and a software bill of materials.')}${check('The image and the chart are signed with cosign.')}${check('Each release lists its installers’ SHA-256 checksums.')}</ul>
    <span class="cmd">${icon('square-terminal', 16)}gh attestation verify Lumovi-1.24.0-mac-arm64.dmg --repo Lumovi/Lumovi</span>
    <p class="lede" style="font-size:16px"><a href="${SEC}#checking-a-release">Checking a release</a> has every command.</p>`,
  },
  {
    id: 'server',
    title: 'The team server.',
    dim: 'What it runs as, and what it reaches.',
    lede: 'Where a team works, and where audits look.',
    body: `<ul class="checks">${check('Lumovi runs as non-root, with a read-only file system, and under OpenShift\u2019s restricted SCC.')}${check('The image and the chart are signed with cosign, with SBOMs.')}${check('The browser holds no token, only a session cookie.')}${check('Private clusters join a fleet through an agent that dials out, so nothing opens a way in.')}${check('The record also goes to your log collector and a webhook.')}</ul>
    <p class="lede" style="font-size:16px"><a href="https://docs.lumovi.dev">What the server can and never does</a>, in the docs.</p>`,
  },
  {
    id: 'desktop',
    title: 'The desktop app.',
    dim: 'Built to keep credentials in.',
    lede: 'Lumovi handles cluster credentials, so the app is built to keep them contained.',
    body: `<ul class="checks">${check('The app\u2019s interface runs sandboxed, with context isolation, no Node.js integration and a strict Content Security Policy.')}${check('The main process answers only the app’s own interface, and checks every argument it sends.')}${check('For a company’s computers: its proxy and certificate authorities, and a policy that locks what IT sets on every desktop.')}${check('No telemetry and no account.')}</ul>
    <p class="lede" style="font-size:16px"><a href="${PATHS.privacy.file}">What the app connects to</a>, in full.</p>`,
  },
  {
    id: 'report',
    title: 'Found something?',
    dim: 'Tell us privately.',
    lede: 'Please don’t open a public issue. Write to us, with what you found, how to reproduce it, and the impact you expect.',
    body: `<ol class="steps">
      <li><b>In 3 working days</b><span>We acknowledge your report.</span></li>
      <li><b>In 10 working days</b><span>We tell you whether we can reproduce it, and how serious we think it is.</span></li>
      <li><b>In 90 days</b><span>A release with the fix, and an advisory, with a CVE where it warrants one, that credits you unless you’d rather it didn’t. Sooner for what’s being exploited.</span></li>
    </ol>
    <div class="mail"><a class="btn btn-primary" href="mailto:security@lumovi.dev">security@lumovi.dev</a><a class="btn btn-quiet" href="https://github.com/Lumovi/Lumovi/security/advisories/new">Or a GitHub security advisory ${icon('arrow-right', 16)}</a></div>
    <p class="lede" style="font-size:16px">We won’t take action against research done in good faith: on your own clusters and data, without disrupting others. Fixes go into a new release of the latest version, so stay on the latest version.</p>`,
  },
]

const BODY = `
<header class="head"><div class="wrap">
  <h1><span class="ph">Security.</span><br><span class="dim"><span class="ph">What Lumovi does</span> <span class="ph">with access,</span> <span class="ph">and what</span> <span class="ph">it doesn’t.</span></span></h1>
  <p class="lead">Lumovi works with your permissions and nothing more, keeps a record of every change, and ships releases you can check. Here is how. The <a href="${SEC}">security policy</a> has the rest.</p>
  <nav class="toc" aria-label="On this page">${PARTS.map((p) => `<a href="#${p.id}">${p.title.replace(/[.?]$/, '')}</a>`).join('')}</nav>
</div></header>
<div style="height:96px"></div>
${PARTS.map(part).join('\n')}
`

export const security: SitePage = { id: 'security', title: 'Security', css: CSS, body: BODY }
