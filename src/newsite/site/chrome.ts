/**
 * The new lumovi.dev (LMV-416), from the Showroom sketch Péter picked (LMV-415): what every
 * page shares. That’s the nav (with a menu on a phone), the footer, a page’s heading, a
 * chapter, and the product’s screens.
 *
 * Screens are the product’s own. On a phone, the site shows no picture of Lumovi on a phone
 * (Péter, 2026-11-28), and a desktop screen never shrinks below its own size. Instead it
 * becomes a window onto the screen at 1×, anchored at its useful corner and running off the
 * right edge (`pic`'s `phone`).
 */
import { icon } from '../../lucide.ts'
import { logo, page, shot, type Shot } from '../shared.ts'

export type PageId =
  | 'home'
  | 'desktop'
  | 'teams'
  | 'assistants'
  | 'plugins'
  | 'download'
  | 'whats-new'
  | 'security'
  | 'sponsor'
  | 'privacy'

/** Where each page lives on the site, and its file in these frames. */
export const PATHS: Record<PageId, { path: string; file: string; name: string }> = {
  home: { path: '/', file: 'home.html', name: 'Home' },
  desktop: { path: '/desktop', file: 'desktop.html', name: 'Desktop' },
  teams: { path: '/teams', file: 'teams.html', name: 'For teams' },
  assistants: { path: '/assistants', file: 'assistants.html', name: 'AI assistants' },
  plugins: { path: '/plugins', file: 'plugins.html', name: 'Plugins' },
  download: { path: '/download', file: 'download.html', name: 'Download' },
  'whats-new': { path: '/whats-new', file: 'whats-new.html', name: 'What’s new' },
  security: { path: '/security', file: 'security.html', name: 'Security' },
  sponsor: { path: '/sponsor', file: 'sponsor.html', name: 'Sponsor' },
  privacy: { path: '/privacy', file: 'privacy.html', name: 'Privacy' },
}
export const EXTERNAL = {
  docs: 'https://docs.lumovi.dev',
  github: 'https://github.com/Lumovi/Lumovi',
  brand: 'https://github.com/Lumovi/Lumovi-design/tree/main/guidelines',
}
const href = (id: PageId) => PATHS[id].file

export const CSS = `
:root { --gutter: max(4vw, 20px); }
.wrap { max-width: 1200px; margin: 0 auto; padding: 0 var(--gutter); }
/* A heading breaks between its phrases, never inside one (the brand's line breaks by meaning). */
.ph { white-space: nowrap; }
.phone-only { display: none; }

/* Nav: 56 px, sticky, the page showing through. Links at 14 px; the Download button 32 px. */
nav.top { position: sticky; top: 0; z-index: 20; background: color-mix(in srgb, var(--bg) 82%, transparent); backdrop-filter: saturate(1.4) blur(20px); -webkit-backdrop-filter: saturate(1.4) blur(20px); border-bottom: 1px solid var(--line); }
nav.top .wrap { display: flex; align-items: center; height: 56px; gap: 32px; }
nav.top .links { display: flex; gap: 28px; font-size: 14px; color: var(--ink-3); margin-right: auto; }
nav.top .links a:hover, nav.top .links a[aria-current] { color: var(--ink); }
nav.top .btn { height: 32px; padding: 0 14px; font-size: 14px; }
nav.top .logo svg { height: 20px; width: auto; }
.menu-btn { display: none; font: inherit; font-size: 15px; font-weight: 500; color: var(--ink); background: none; border: 0; height: 44px; padding: 0 4px; cursor: pointer; }
.menu { display: none; }

/* A page’s heading: centered, as the home page’s hero. */
.head { text-align: center; padding: 104px 0 0; }
.head h1 { font-size: clamp(42px, 5.6vw, 80px); letter-spacing: -0.05em; line-height: 1; }
.head .lead { margin: 24px auto 0; max-width: 680px; font-size: 21px; line-height: 1.45; color: var(--ink-3); }
.head .lead a { color: var(--blue-text); }
.ctas { display: flex; gap: 20px; justify-content: center; align-items: center; margin-top: 36px; flex-wrap: wrap; }
.note { margin-top: 14px; font-size: 14px; color: var(--ink-3); }

/* Chapters: 140 px apart, a centered heading of two lines, the second quieter. */
section.ch { padding: 140px 0; }
section.ch.tint { background: var(--bg-2); }
.ch .hd { text-align: center; max-width: 860px; margin: 0 auto; }
h2 { font-size: clamp(34px, 4vw, 56px); }
.ch .hd p { margin: 24px auto 0; max-width: 640px; font-size: 19px; color: var(--ink-3); }
.big { margin: 72px auto 0; max-width: 1040px; }
.big .shot.desk-only { border-radius: 14px; overflow: hidden; box-shadow: 0 0 0 1px var(--line), 0 40px 80px -40px rgb(0 0 0 / 0.25); }
.facts { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 40px; margin: 72px auto 0; max-width: 1040px; }
.facts b { display: block; font-size: 17px; font-weight: 600; letter-spacing: -0.01em; margin-bottom: 6px; }
.facts p { color: var(--ink-3); font-size: 16px; }
.split { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); gap: 72px; align-items: center; }
.split h2 { font-size: clamp(34px, 4vw, 52px); }
.split .big { margin: 0; width: 100%; }
.checks { list-style: none; margin: 32px 0 0; padding: 0; display: grid; gap: 14px; }
.checks li { display: flex; align-items: flex-start; gap: 12px; font-size: 17px; color: var(--ink-3); }
.checks li .i { flex: none; margin-top: 4px; color: var(--ink); }

/* The dark room: one chapter that’s dark in both themes, a step above the page in dark. */
.room { background: #0a0a0a; color: #fafafa; --ink: #fafafa; --ink-2: #8f8f8f; --ink-3: #a3a3a3; --line: #262626; --blue-text: #5ea2f0; }
@media (prefers-color-scheme: dark) { :root:not([data-theme='light']) .room { background: #161616; } }
:root[data-theme='dark'] .room { background: #161616; }

/* On a phone, a screen is a window onto it at 1×, running off the right edge. */
.win { display: block; position: relative; overflow: hidden; margin-right: calc(-1 * var(--gutter)); border-radius: 12px 0 0 12px; background: var(--bg-2); }
.win img { position: absolute; width: 1440px; max-width: none; height: auto; }
.win::after { content: ''; position: absolute; inset: 0; border-radius: inherit; box-shadow: inset 0 0 0 1px var(--line); pointer-events: none; }
.win.phone-only { display: none; }

.cmd { display: inline-flex; gap: 12px; align-items: center; padding: 12px 16px; border-radius: 12px; background: var(--bg-2); font-family: var(--mono); font-size: 13px; color: var(--ink); max-width: 100%; overflow-x: auto; white-space: nowrap; }
.cmd .i { color: var(--ink-3); flex: none; }

footer.bottom { border-top: 1px solid var(--line); padding: 56px 0 72px; font-size: 14px; color: var(--ink-3); }
footer.bottom .wrap { display: grid; grid-template-columns: 2fr repeat(3, 1fr); gap: 32px; }
footer.bottom b { display: block; color: var(--ink); font-weight: 600; margin-bottom: 12px; }
footer.bottom a { display: block; margin-bottom: 8px; }
footer.bottom a:hover { color: var(--ink); }
footer.bottom .logo svg { height: 18px; width: auto; }
footer.bottom .fine { grid-column: 1 / -1; margin-top: 32px; padding-top: 24px; border-top: 1px solid var(--line); display: flex; gap: 24px; align-items: center; justify-content: space-between; flex-wrap: wrap; }
.theme { display: inline-flex; padding: 3px; border-radius: 999px; background: var(--bg-2); }
.theme button { font: inherit; font-size: 13px; color: var(--ink-3); background: none; border: 0; height: 32px; padding: 0 12px; border-radius: 999px; cursor: pointer; }
.theme button[aria-pressed='true'] { background: var(--bg); color: var(--ink); box-shadow: 0 0 0 1px var(--line); }

/* Motion: pictures fade up once as they arrive. [data-still] is for stills. */
.rise { opacity: 0; transform: translateY(24px); transition: opacity 900ms var(--ease), transform 900ms var(--ease); }
.rise.in, [data-still] .rise { opacity: 1; transform: none; }

@media (max-width: 760px) {
  body { font-size: 16px; }
  nav.top .links { display: none; }
  nav.top .wrap { gap: 16px; }
  nav.top .btn { margin-left: auto; }
  .menu-btn { display: block; }
  .menu { position: fixed; inset: 57px 0 0; z-index: 19; background: var(--bg); padding: 16px var(--gutter); flex-direction: column; overflow-y: auto; }
  .menu.open { display: flex; animation: menu-in 160ms var(--ease); }
  @keyframes menu-in { from { opacity: 0; } }
  .menu a { display: flex; align-items: center; min-height: 52px; font-size: 22px; font-weight: 600; letter-spacing: -0.02em; border-bottom: 1px solid var(--line); }
  .menu a.ext { font-size: 17px; font-weight: 500; color: var(--ink-3); }
  .desk-only { display: none !important; }
  .phone-only, .win.phone-only { display: block; }
  .head { padding-top: 64px; }
  .head h1 { font-size: 42px; }
  .head .lead { font-size: 18px; }
  section.ch { padding: 88px 0; }
  .ch .hd p { font-size: 17px; }
  .big { margin-top: 40px; }
  .facts { grid-template-columns: 1fr; gap: 24px; margin-top: 40px; }
  .split { grid-template-columns: 1fr; gap: 40px; }
  .cmd { display: block; font-size: 12px; white-space: normal; overflow-wrap: anywhere; text-align: left; }
  .cmd .i { display: none; }
  .btn-quiet { white-space: normal; height: auto; min-height: 44px; }
  footer.bottom .wrap { grid-template-columns: 1fr 1fr; }
  footer.bottom .wrap > div:first-child { grid-column: 1 / -1; }
}
/* The narrowest phones: a heading's phrases still fit whole. */
@media (max-width: 374px) {
  .head h1 { font-size: min(36px, 11vw); }
}
`

/** The nav, with the menu a phone opens. */
export function nav(active?: PageId): string {
  const link = (id: PageId) =>
    `<a href="${href(id)}"${active === id ? ' aria-current="page"' : ''}>${PATHS[id].name}</a>`
  const main: PageId[] = ['desktop', 'teams', 'assistants', 'plugins']
  return `<nav class="top" aria-label="Lumovi"><div class="wrap">
  <a href="${href('home')}" class="logo">${logo(20)}</a>
  <div class="links">${main.map(link).join('')}<a href="${EXTERNAL.docs}">Docs</a><a href="${EXTERNAL.github}">GitHub</a></div>
  <a class="btn btn-primary" href="${href('download')}">Download</a>
  <button class="menu-btn" type="button" aria-expanded="false" aria-controls="menu">Menu</button>
</div></nav>
<div class="menu" id="menu">${[...main, 'download' as PageId].map(link).join('')}<a class="ext" href="${EXTERNAL.docs}">Docs</a><a class="ext" href="${EXTERNAL.github}">GitHub</a></div>`
}

export function footer(): string {
  const a = (id: PageId) => `<a href="${href(id)}">${PATHS[id].name}</a>`
  return `<footer class="bottom"><div class="wrap">
  <div><a href="${href('home')}" class="logo">${logo(18)}</a><p style="margin-top:16px;max-width:300px">A Kubernetes dashboard with a built-in MCP server, on your desktop or in your cluster.</p></div>
  <div><b>Lumovi</b>${a('desktop')}${a('teams')}${a('assistants')}${a('plugins')}${a('whats-new')}</div>
  <div><b>Help</b><a href="${EXTERNAL.docs}">Docs</a>${a('download')}${a('security')}<a href="${EXTERNAL.github}">GitHub</a></div>
  <div><b>Project</b>${a('sponsor')}${a('privacy')}<a href="${EXTERNAL.brand}">Brand</a></div>
  <div class="fine"><span>Free and open source. Every screen on this site is Lumovi’s own.</span><div class="theme" role="group" aria-label="Theme"><button type="button" data-t="system" aria-pressed="true">System</button><button type="button" data-t="light" aria-pressed="false">Light</button><button type="button" data-t="dark" aria-pressed="false">Dark</button></div></div>
</div></footer>`
}

export interface Pic extends Shot {
  /** On a phone: the window’s top-left corner in the screen’s own pixels, and its height. */
  phone?: { x: number; y: number; h: number }
}

/** A screen: as `shot` on a desktop, and on a phone a 1× window onto it (or nothing). */
export function pic(p: Pic): string {
  const desk = shot({ ...p, cls: `${p.cls ?? ''} desk-only` })
  if (!p.phone) return desk
  const { x, y, h } = p.phone
  const img = (theme: string, cls = ` class="on-${theme}"`) =>
    `<img${cls} src="shots/${p.name}-${theme}.webp" width="1440" height="900" alt="${p.alt}" style="left:-${x}px;top:-${y}px" loading="lazy" decoding="async">`
  const imgs = p.only ? img(p.only, '') : img('light') + img('dark')
  return `${desk}<span class="win phone-only" style="height:${h}px">${imgs}</span>`
}

export const fact = (title: string, text: string) => `<div><b>${title}</b><p>${text}</p></div>`
export const check = (text: string) => `<li>${icon('circle-check', 18)}<span>${text}</span></li>`

/** The phone’s menu, and pictures that fade up once as they arrive. */
const SCRIPT = `
const b=document.querySelector('.menu-btn'),m=document.getElementById('menu');
b.addEventListener('click',()=>{const o=m.classList.toggle('open');b.setAttribute('aria-expanded',o);b.textContent=o?'Close':'Menu'});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&m.classList.contains('open')){m.classList.remove('open');b.setAttribute('aria-expanded','false');b.textContent='Menu';b.focus()}});
const io=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}},{rootMargin:'0px 0px -12% 0px'});
for(const el of document.querySelectorAll('.rise'))io.observe(el);
const r=document.documentElement,tb=[...document.querySelectorAll('.theme button')];
const setT=t=>{if(t==='system')delete r.dataset.theme;else r.dataset.theme=t;for(const x of tb)x.setAttribute('aria-pressed',x.dataset.t===t)};
let saved=null;try{saved=localStorage.getItem('theme')}catch{}
if(!new URLSearchParams(location.search).has('theme')&&saved)setT(saved);else setT(r.dataset.theme||'system');
for(const x of tb)x.addEventListener('click',()=>{setT(x.dataset.t);try{localStorage.setItem('theme',x.dataset.t)}catch{}})`

export interface SitePage {
  id: PageId
  title: string
  css?: string
  body: string
  script?: string
}

export function site(p: SitePage): string {
  return page({
    title:
      p.id === 'home'
        ? 'Lumovi · A Kubernetes dashboard with a built-in MCP server'
        : `${p.title} · Lumovi`,
    css: CSS + (p.css ?? ''),
    body: `${nav(p.id)}\n<main>${p.body}</main>\n${footer()}`,
    script: SCRIPT + (p.script ?? ''),
  })
}
