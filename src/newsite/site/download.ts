/**
 * Download (/download): every way to get Lumovi, one step from any page. The version and its
 * date, each system with its files, the cluster’s install, then every file of the release and
 * how to check it, what Lumovi won’t do, and the specification (both from the LMV-415
 * sketches, as cleared). The version, dates, file names and sizes are 1.24.0's; the site
 * fills them from the release.
 */
import { icon } from '../../lucide.ts'
import { EXTERNAL, PATHS, type SitePage } from './chrome.ts'

const V = '1.24.0'
const REL = `https://github.com/Lumovi/Lumovi/releases/tag/v${V}`
const file = (name: string) => `https://github.com/Lumovi/Lumovi/releases/download/v${V}/${name}`

const CSS = `
.head .ver { margin-top: 20px; font-size: 15px; color: var(--ink-3); }
.head .ver a { color: var(--blue-text); }
.oses { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 24px; margin-top: 80px; }
.os { background: var(--bg-2); border-radius: 22px; padding: 40px; display: flex; flex-direction: column; gap: 14px; scroll-margin-top: 80px; }
.os h2 { font-size: 34px; display: flex; align-items: center; gap: 12px; }
.os h2 .i { color: var(--ink-3); }
.os p { color: var(--ink-3); font-size: 17px; max-width: 460px; }
.os .row { display: flex; gap: 12px; flex-wrap: wrap; margin-top: 8px; }
.os .btn { background: var(--bg); color: var(--ink); box-shadow: 0 0 0 1px var(--line); }
.os .btn.btn-primary { background: var(--blue); color: #fff; box-shadow: none; }
.os .btn small { font-weight: 400; opacity: 0.75; }
.os .quiet { font-size: 15px; color: var(--ink-3); }
.os .quiet a { color: var(--blue-text); }
.os .cmd { margin-top: 6px; align-self: flex-start; background: var(--bg); box-shadow: 0 0 0 1px var(--line); white-space: normal; overflow-wrap: anywhere; align-items: flex-start; }
.os .tip { font-size: 14px; color: var(--ink-3); margin-top: auto; padding-top: 10px; }
.files { width: 100%; border-collapse: collapse; margin-top: 6px; font-size: 15px; }
.files th { text-align: left; font-weight: 500; color: var(--ink-3); font-size: 13px; padding: 8px 0; border-bottom: 1px solid var(--line); }
.files td { padding: 12px 0; border-bottom: 1px solid var(--line); }
.files td:first-child { font-weight: 600; width: 22%; }
.files a { color: var(--blue-text); font-weight: 500; white-space: nowrap; }
.files small { color: var(--ink-3); font-size: 13px; }

.band { padding: 120px 0 0; }
.band .hd2 { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); gap: 48px; padding-bottom: 32px; border-bottom: 1px solid var(--ink); }
.band .hd2 h2 { font-size: clamp(30px, 3.4vw, 44px); }
.band .hd2 p { color: var(--ink-3); font-size: 17px; align-self: end; max-width: 560px; }
.every { list-style: none; margin: 0; padding: 0; }
.every li { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); gap: 48px; padding: 20px 0; border-bottom: 1px solid var(--line); align-items: baseline; }
.every li b { font-weight: 600; }
.every li a { color: var(--blue-text); font-weight: 500; }
.every li span { color: var(--ink-3); font-size: 15px; }
.check { margin-top: 28px; display: grid; gap: 10px; }
.check p { color: var(--ink-3); font-size: 15px; }
.never { list-style: none; padding: 0; margin: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0 48px; }
.never li { padding: 22px 0; border-bottom: 1px solid var(--line); font-size: 18px; font-weight: 600; letter-spacing: -0.01em; }
.never li span { display: block; color: var(--ink-3); font-size: 16px; font-weight: 400; letter-spacing: 0; margin-top: 4px; }
.spec { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: 48px; margin: 0; }
.spec div { display: grid; grid-template-columns: minmax(0, 2fr) minmax(0, 5fr); gap: 24px; padding: 18px 0; border-bottom: 1px solid var(--line); }
.spec dt { color: var(--ink-3); font-size: 15px; }
.spec dd { margin: 0; font-size: 16px; }
.last { padding: 120px 0 140px; }
.after { text-align: center; color: var(--ink-3); font-size: 15px; margin-top: 28px; }

@media (max-width: 760px) {
  .oses { grid-template-columns: 1fr; gap: 16px; margin-top: 48px; }
  .os { padding: 28px; }
  .os h2 { font-size: 28px; }
  .os .btn { width: 100%; justify-content: center; }
  .files td:first-child { width: 22%; }
  .files small { display: block; }
  .band { padding-top: 80px; }
  .band .hd2, .every li { grid-template-columns: 1fr; gap: 8px; }
  .never, .spec { grid-template-columns: 1fr; }
  .spec div { grid-template-columns: minmax(0, 2fr) minmax(0, 3fr); gap: 16px; }
  .last { padding: 80px 0 96px; }
}
`

const linux = (arch: string, a: string, d: string, r: string, sizes: [number, number, number]) =>
  `<tr><td>${arch}</td><td><a href="${file(a)}">AppImage</a> <small>${sizes[0]} MB</small></td><td><a href="${file(d)}">.deb</a> <small>${sizes[1]} MB</small></td><td><a href="${file(r)}">.rpm</a> <small>${sizes[2]} MB</small></td></tr>`

const never = (title: string, text: string) => `<li>${title}<span>${text}</span></li>`
const SPEC: [string, string][] = [
  ['What it is', 'A Kubernetes dashboard with a built-in MCP server'],
  ['On the desktop', 'macOS 13 or later, Windows 10 or later, a recent 64-bit Linux'],
  ['In a cluster', 'A container image and a Helm chart, for one cluster or a fleet'],
  [
    'On a phone',
    'Your team’s Lumovi in a phone’s browser. It reads, and approves, scales, restarts and cordons.',
  ],
  ['Kubernetes', '1.25 or later, and every custom resource it serves'],
  [
    'Installs in your cluster',
    'Nothing you didn’t ask for (a node shell, the metrics stack), and the team server only where you run it',
  ],
  ['Needs', 'Nothing else: no kubectl or Helm of your own'],
  ['AI assistants', 'Any MCP client, 14 tools, as you, within your RBAC'],
  [
    'Each change',
    'Its kubectl shown; permissions checked first; an assistant’s waits for you by default',
  ],
  ['The record', 'Hash-chained: an edit or a gap shows, checked with jq and sha256sum'],
  ['Telemetry', 'None, and no account'],
  ['License and price', 'Apache 2.0, free. Releases signed, with SBOMs'],
]

const BODY = `
<header class="head"><div class="wrap">
  <h1><span class="ph">Download Lumovi.</span><br><span class="dim"><span class="ph">Free,</span> <span class="ph">on your desktop</span> <span class="ph">or</span> <span class="ph">in your cluster.</span></span></h1>
  <p class="lead">The same app and the same version on macOS, Windows and Linux, and in your cluster for your team. The desktop app keeps itself up to date.</p>
  <p class="ver">Version ${V} · November 28, 2026 · <a href="${PATHS['whats-new'].file}">What’s new</a></p>
</div></header>

<div class="wrap">
<div class="oses">
  <section class="os" id="mac">
    <h2>${icon('app-window', 28)}macOS</h2>
    <p>macOS 13 or later.</p>
    <div class="row"><a class="btn btn-primary" href="${file(`Lumovi-${V}-mac-arm64.dmg`)}">${icon('arrow-down', 16)}Apple silicon <small>194 MB</small></a><a class="btn" href="${file(`Lumovi-${V}-mac-x64.dmg`)}">${icon('arrow-down', 16)}Intel <small>204 MB</small></a></div>
    <p class="quiet">Or as a .zip: <a href="${file(`Lumovi-${V}-mac-arm64.zip`)}">Apple silicon</a> · <a href="${file(`Lumovi-${V}-mac-x64.zip`)}">Intel</a></p>
    <span class="cmd">${icon('square-terminal', 16)}brew install --cask lumovi/tap/lumovi</span>
    <p class="tip">Not sure which? In the Apple menu, About This Mac says “Chip” for Apple silicon and “Processor” for Intel.</p>
  </section>
  <section class="os" id="windows">
    <h2>${icon('app-window', 28)}Windows</h2>
    <p>Windows 10 or later, on x64 or Arm. One installer sets up the right one for your computer.</p>
    <div class="row"><a class="btn btn-primary" href="${file(`Lumovi-${V}-win.exe`)}">${icon('arrow-down', 16)}Download for Windows <small>344 MB</small></a></div>
  </section>
  <section class="os" id="linux">
    <h2>${icon('app-window', 28)}Linux</h2>
    <p>A recent 64-bit Linux, on x64 or arm64.</p>
    <table class="files"><thead><tr><th></th><th>AppImage</th><th>Debian, Ubuntu</th><th>Fedora, RHEL</th></tr></thead><tbody>
      ${linux('x64', `Lumovi-${V}-linux-x86_64.AppImage`, `Lumovi-${V}-linux-amd64.deb`, `Lumovi-${V}-linux-x86_64.rpm`, [191, 155, 138])}
      ${linux('arm64', `Lumovi-${V}-linux-arm64.AppImage`, `Lumovi-${V}-linux-arm64.deb`, `Lumovi-${V}-linux-aarch64.rpm`, [190, 147, 132])}
    </tbody></table>
  </section>
  <section class="os" id="cluster">
    <h2>${icon('server-cog', 28)}In your cluster</h2>
    <p>For your team, at one address, with single sign-on. Kubernetes 1.25 or later, Helm 3.8 or later, and linux/amd64 or linux/arm64 nodes.</p>
    <span class="cmd">${icon('square-terminal', 16)}helm install lumovi oci://ghcr.io/lumovi/charts/lumovi -n lumovi --create-namespace</span>
    <p class="quiet"><a href="${PATHS.teams.file}">Lumovi for teams</a> · <a href="${EXTERNAL.docs}">Running it in a cluster, in the docs</a></p>
  </section>
</div>

<p class="after">Lumovi brings Helm, and gets the kubectl each cluster needs. You don’t need either.</p>

<section class="band">
  <div class="hd2"><h2>Every file of ${V}.</h2><p>Every installer, the image and the chart are built by Lumovi’s release workflow from the release’s commit, and the workflow signs a record of each.</p></div>
  <ul class="every">
    <li><b>Checksums</b><span><a href="${file('SHA256SUMS.txt')}">SHA256SUMS.txt</a>: the SHA-256 of every installer.</span></li>
    <li><b>What it’s made of</b><span><a href="${file(`Lumovi-${V}.cdx.json`)}">Lumovi-${V}.cdx.json</a>: the software bill of materials, CycloneDX.</span></li>
    <li><b>Every file, and the notes</b><span><a href="${REL}">The release on GitHub</a>, with all of the above.</span></li>
  </ul>
  <div class="check"><p>To check that an installer was built there, with the GitHub CLI:</p><span class="cmd">${icon('square-terminal', 16)}gh attestation verify Lumovi-${V}-mac-arm64.dmg --repo Lumovi/Lumovi</span><p>The image and the chart are signed with cosign too. <a href="https://github.com/Lumovi/Lumovi/blob/main/SECURITY.md#checking-a-release">Checking a release</a> has every command.</p></div>
</section>

<section class="band">
  <div class="hd2"><h2>What Lumovi won’t do.</h2><p>Wherever it runs.</p></div>
  <ul class="never">
    ${never('Install anything you didn’t ask for in your cluster.', 'The desktop app reads your clusters as kubectl does. What it puts there, like a node shell’s pod or the metrics stack, is only what you ask for, and the team server runs only where you put it.')}
    ${never('Send anything home.', 'No account, no telemetry.')}
    ${never('Let an assistant do more than you can.', 'It acts as you, inside your RBAC, and Lumovi’s rules can only narrow that.')}
    ${never('Change a cluster made read-only.', 'Not a person’s change through Lumovi, and not an assistant’s, until it’s allowed again. On a team server, that holds for the whole team.')}
    ${never('Hide what it’s about to do.', 'Every change shows the kubectl that does the same, before it’s made.')}
    ${never('Cost anything.', 'Apache 2.0, and free.')}
  </ul>
</section>

<section class="band last">
  <div class="hd2"><h2>Specification.</h2><p>The facts, as plainly as they can be put.</p></div>
  <dl class="spec">${SPEC.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl>
</section>
</div>
`

export const download: SitePage = { id: 'download', title: 'Download', css: CSS, body: BODY }
