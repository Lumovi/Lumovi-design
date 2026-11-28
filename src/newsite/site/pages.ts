/** Every page of the new lumovi.dev (LMV-416), in the order design hands them over. */
import { site, type SitePage } from './chrome.ts'
import { assistants } from './assistants.ts'
import { desktop } from './desktop.ts'
import { download } from './download.ts'
import { home } from './home.ts'
import { plugins } from './plugins.ts'
import { privacy } from './privacy.ts'
import { security } from './security.ts'
import { sponsor } from './sponsor.ts'
import { teams } from './teams.ts'
import { whatsNew } from './whats-new.ts'

const PAGES: SitePage[] = [
  home,
  download,
  assistants,
  desktop,
  teams,
  plugins,
  security,
  whatsNew,
  privacy,
  sponsor,
]

export const SITE = PAGES.map((p) => ({ id: p.id, name: p.title, html: () => site(p) }))
