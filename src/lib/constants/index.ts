import type { ExternalLink } from '#/types'

export const profile = {
  name: 'Kanishk Valechha',
  intro:
    'I like building real-world applications, experimenting with new technologies, and improving things I use in my day-to-day life.',
  description: 'Kanishk Valechha, founding engineer at ReferRush.',
}

export const contactLinks: ExternalLink[] = [
  { label: 'Email', url: 'mailto:kanishkvalecha09@gmail.com' },
  { label: 'GitHub', url: 'https://github.com/KanishkValechha' },
  {
    label: 'LinkedIn',
    url: 'https://www.linkedin.com/in/kanishk-valechha/',
  },
  { label: 'X', url: 'https://x.com/kanishkvalecha' },
]

export function pageTitle(page: string) {
  return `${page}, ${profile.name}`
}
