/** Every page of the new lumovi.dev (LMV-416), in the order design hands them over. */
import { site, type SitePage } from './chrome.ts'
import { assistants } from './assistants.ts'
import { download } from './download.ts'
import { home } from './home.ts'

const PAGES: SitePage[] = [home, download, assistants]

export const SITE = PAGES.map((p) => ({ id: p.id, name: p.title, html: () => site(p) }))
