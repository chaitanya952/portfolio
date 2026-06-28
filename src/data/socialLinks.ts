import type { HighlightStat, NavItem, SocialLink } from '../types/common'

export const navItems: NavItem[] = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
]

export const heroStats: HighlightStat[] = [
  { value: '11+', label: 'Core technologies used across shipping work' },
  { value: '5', label: 'Flagship product builds highlighted in this portfolio' },
  { value: 'E2E', label: 'Delivery mindset from concept through deployment' },
]

export const socialLinks: SocialLink[] = [
  { label: 'Email', href: 'mailto:bunnychaitanya839@gmail.com' },
  { label: 'GitHub', href: 'https://github.com/chaitanya952' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
]
