import type { IconMap, SocialLink, Site } from '@/types'

export const SITE: Site = {
  title: "Rabi's Blog",
  description: "Rabi's Blog is a collection of his thoughts and experiences.",
  href: 'https://rabisg.github.io',
  author: 'Rabi Shankar Guha',
  locale: 'en-US',
  featuredPostCount: 2,
  postsPerPage: 3,
}

export const NAV_LINKS: SocialLink[] = [
  {
    href: '/blog',
    label: 'blog',
  },
]

export const SOCIAL_LINKS: SocialLink[] = [
  {
    href: 'https://github.com/rabisg',
    label: 'GitHub',
  },
  {
    href: 'https://twitter.com/rabi_guha',
    label: 'Twitter',
  },
  {
    href: '/rss.xml',
    label: 'RSS',
  },
]

export const ICON_MAP: IconMap = {
  Website: 'lucide:globe',
  GitHub: 'lucide:github',
  LinkedIn: 'lucide:linkedin',
  Twitter: 'lucide:twitter',
  Email: 'lucide:mail',
  RSS: 'lucide:rss',
}
