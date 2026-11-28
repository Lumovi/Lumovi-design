/**
 * AI assistants (/assistants): the reason Lumovi exists, in full. Connect once; what an
 * assistant can do (the MCP server’s fourteen tools, from mcp/tools.ts); what you let it do,
 * namespace by namespace; the change that waits (the dark room); and the record.
 */
import { icon } from '../../lucide.ts'
import { check, EXTERNAL, PATHS, pic, type SitePage } from './chrome.ts'

const CSS = `
.hero-pic { margin: 72px auto 0; max-width: 880px; }
.hero-pic .shot.desk-only { border-radius: 16px; overflow: hidden; box-shadow: 0 0 0 1px var(--line), 0 50px 100px -30px rgb(0 0 0 / 0.28); animation: settle 1100ms var(--ease) 150ms both; }
@keyframes settle { from { opacity: 0; transform: translateY(32px) scale(0.985); } }
[data-still] .hero-pic .shot { animation: none; }
.tools { display: grid; grid-template-columns: minmax(0, 9fr) minmax(0, 4fr); gap: 24px; margin-top: 72px; }
.group { background: var(--bg-2); border-radius: 22px; padding: 32px; }
.group h3 { font-size: 15px; font-weight: 600; letter-spacing: 0; color: var(--ink-3); margin-bottom: 16px; }
.group ul { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px 24px; }
.group.changes ul { grid-template-columns: 1fr; }
.group li { font-size: 17px; font-weight: 500; padding: 10px 0; border-bottom: 1px solid var(--line); }
.group p { margin-top: 18px; font-size: 15px; color: var(--ink-3); }
.sets { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 24px; margin: 64px auto 0; max-width: 1040px; }
.sets div { border-top: 1px solid var(--ink); padding-top: 16px; }
.sets b { display: block; font-size: 17px; font-weight: 600; }
.sets span { display: block; color: var(--ink-3); font-size: 15px; margin-top: 6px; }
.room .checks { max-width: 720px; margin: 56px auto 0; gap: 18px; }
.room .checks li { color: #d4d4d4; font-size: 21px; }
.room .checks li .i { color: #fafafa; margin-top: 7px; }
.pair { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 6fr); gap: 32px; margin-top: 72px; align-items: start; }
.pair .shot.desk-only { border-radius: 14px; overflow: hidden; box-shadow: 0 0 0 1px var(--line), 0 30px 60px -30px rgb(0 0 0 / 0.25); }
.pair figcaption { margin-top: 14px; font-size: 15px; color: var(--ink-3); }
.end { text-align: center; padding: 140px 0; border-top: 1px solid var(--line); }
.end h2 { font-size: clamp(36px, 4.4vw, 60px); }
.end p { margin: 20px auto 0; max-width: 600px; color: var(--ink-3); font-size: 19px; }
@media (max-width: 760px) {
  .hero-pic { margin-top: 48px; }
  .tools, .pair { grid-template-columns: 1fr; gap: 16px; margin-top: 40px; }
  .group { padding: 24px; }
  .group ul { grid-template-columns: 1fr 1fr; }
  .sets { grid-template-columns: 1fr 1fr; gap: 20px; margin-top: 40px; }
  .room .checks { margin-top: 40px; }
  .room .checks li { font-size: 18px; }
  .room .checks li .i { margin-top: 5px; }
  .end { padding: 88px 0; }
}
`

const READ = [
  'List clusters',
  'List kinds',
  'List resources',
  'Get a resource',
  'Get events',
  'Get logs',
  'Get rollout history',
  'Find in every cluster',
  'Find problems',
]
const CHANGE = ['Apply a manifest', 'Scale', 'Restart', 'Delete a resource']

const BODY = `
<header class="head"><div class="wrap">
  <h1><span class="ph">Your assistant</span> <span class="ph">works as you.</span><br><span class="dim"><span class="ph">You decide</span> <span class="ph">what it</span> <span class="ph">may change.</span></span></h1>
  <p class="lead">Lumovi has a built-in MCP server. Connect any AI assistant that speaks MCP, and it works on your clusters through Lumovi: as you, inside your RBAC, within the rules you set. By default, each change it asks for waits for your answer, and what it changes is on the record.</p>
  <div class="ctas"><a class="btn btn-primary" href="${PATHS.download.file}">Download for macOS</a><a class="btn btn-quiet" href="${EXTERNAL.docs}">Connect an assistant, in the docs ${icon('arrow-right', 16)}</a></div>
  <div class="hero-pic">${pic({ name: 'assistant-approval', alt: 'An AI assistant asks to scale storefront to 5 replicas, because checkout latency has doubled and its pods are at 95% CPU: the diff, the kubectl command, how long it still waits, Reject and Approve.', box: { x: 380, y: 72, w: 680, h: 613 }, eager: true, phone: { x: 396, y: 84, h: 540 } })}</div>
</div></header>

<section class="ch"><div class="wrap">
  <div class="hd"><h2>Connect it once.<br><span class="dim">Then it reads your clusters through Lumovi.</span></h2>
  <p>Turn on AI assistants in Lumovi, and connect your assistant with the line Lumovi gives you. Your assistant then uses Lumovi’s token, and reaches only what Lumovi lets it.</p></div>
  <div class="big rise" style="max-width:1000px">${pic({ name: 'assistants', alt: 'AI assistants, on this computer: listening at a local address, the line to connect an assistant, and the assistants connected now.', box: { x: 120, y: 238, w: 1200, h: 467 }, phone: { x: 130, y: 250, h: 330 } })}</div>
</div></section>

<section class="ch tint"><div class="wrap">
  <div class="hd"><h2>Fourteen tools.<br><span class="dim">Nine to read, four to change, one to wait.</span></h2>
  <p>What an assistant can do through Lumovi, in the words it’s given. Each change it asks for shows the kubectl that does the same.</p></div>
  <div class="tools">
    <div class="group"><h3>To read</h3><ul>${READ.map((t) => `<li>${t}</li>`).join('')}</ul><p>Find problems starts where you would: what’s failing, worst first.</p></div>
    <div class="group changes"><h3>To change, and wait</h3><ul>${CHANGE.map((t) => `<li>${t}</li>`).join('')}<li>Wait for a change</li></ul><p>Deleting always waits for you, whatever else you’ve allowed.</p></div>
  </div>
</div></section>

<section class="ch"><div class="wrap">
  <div class="hd"><h2>You decide, namespace by namespace.</h2>
  <p>Set what assistants may do by default, then rules for clusters and namespaces, by name, pattern or label. Where rules overlap, the strictest wins. Assistants are told their limits as they start, so they don’t try what they can’t.</p></div>
  <div class="big rise" style="max-width:900px">${pic({ name: 'assistant-permissions', alt: 'What AI assistants may do by default: changes ask you, Secrets keys only, sensitive env values hidden, logs read.', box: { x: 115, y: 205, w: 860, h: 295 }, phone: { x: 590, y: 262, h: 232 } })}</div>
  <div class="sets">
    <div><b>Changes</b><span>Ask you, without asking, or never.</span></div>
    <div><b>Secrets</b><span>Their values, their keys only, or hidden.</span></div>
    <div><b>Env values</b><span>Shown, sensitive ones hidden, or all hidden.</span></div>
    <div><b>Logs</b><span>Read, or not.</span></div>
  </div>
</div></section>

<section class="ch room"><div class="wrap">
  <div class="hd"><h2>A change waits, with its reason.<br><span class="dim">Nothing happens until you answer.</span></h2></div>
  
  <ul class="checks">${check('Why it wants the change, in its own words.')}${check('The diff it makes, already accepted by the cluster’s dry run.')}${check('The kubectl that does the same.')}${check('Answer at your desk, or from your phone on your team’s Lumovi.')}${check('A change nobody answers expires after five minutes. Nothing happens on its own.')}</ul>
</div></section>

<section class="ch"><div class="wrap">
  <div class="hd"><h2>What it changed, on the record.<br><span class="dim">As the person it worked for.</span></h2>
  <p>What an assistant changed and how each change was answered, and the logs and Secrets it read, are in the audit log, under your name, through the assistant. When you reject a change, your note goes back to it.</p></div>
  <div class="pair">
    <figure class="rise" style="margin:0">${pic({ name: 'assistant-activity', alt: 'Changes this session: cart scaled to 4 replicas through an assistant; a restart of postgres rejected, with the note “Not during the sale: tonight, after 22:00.”', box: { x: 920, y: 58, w: 420, h: 310 }, phone: { x: 922, y: 60, h: 305 } })}<figcaption>A change made, and one rejected with a note.</figcaption></figure>
    <figure class="rise" style="margin:0">${pic({ name: 'audit', alt: 'The record of a restart: through an AI assistant acting as jane@example.com, approved by her after 18 seconds, with the kubectl that does the same.', box: { x: 1001, y: 52, w: 439, h: 640 }, phone: { x: 1006, y: 150, h: 420 } })}<figcaption>In the audit log: who, through what, and how it was approved.</figcaption></figure>
  </div>
</div></section>

<section class="end"><div class="wrap">
  <h2>Try it on your own clusters.</h2>
  <p>On your desktop, there’s nothing to set up but Lumovi. On your team’s Lumovi, each person allows their own assistant, within limits its admins set.</p>
  <div class="ctas"><a class="btn btn-primary" href="${PATHS.download.file}">Download Lumovi</a><a class="btn btn-quiet" href="${PATHS.teams.file}">Lumovi for teams ${icon('arrow-right', 16)}</a></div>
</div></section>
`

export const assistants: SitePage = {
  id: 'assistants',
  title: 'AI assistants',
  css: CSS,
  body: BODY,
}
